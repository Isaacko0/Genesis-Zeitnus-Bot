/**
 * Genesis-Zeitnus-Bot Ops — adapted from @hscsg/arm-core/core/ops.ts (Apache-2.0)
 * The one write path for the autonomous assimilation bot
 */

import type {
  Project,
  ActivityEntry,
  Actor,
  Change,
  Contact,
  AssimilationTask,
  Note,
  Op,
  AssimilationPhase,
  Workspace,
  AssimilationStage,
} from "./types.ts";

import {
  DAY_MS,
  isValidDate,
  assimilationStages,
  stableId,
  slugify,
  parseDue,
  priorities,
  sentiments,
} from "./model.ts";

export class OpError extends Error {
  code: string;
  constructor(code: string, message: string) {
    super(message);
    this.name = "OpError";
    this.code = code;
  }
}

const ACTIVITY_LIMIT = 200;
const RESOLVED_PROPOSAL_LIMIT = 100;

const idPrefix: Record<Op["type"], string> = {
  "project.add": "proj",
  "project.update": "proj",
  "project.archive": "proj",
  "contact.add": "contact",
  "phase.add": "phase",
  "phase.move": "phase",
  "task.add": "task",
  "task.set_status": "task",
  "task.update": "task",
  "note.add": "note",
  "claim.add": "claim",
  "claim.resolve": "claim",
};

export const humanActor: Actor = { kind: "human", name: "you" };

export function newChange(op: Op, actor: Actor = { kind: "human", name: "you" }, at: string = new Date().toISOString()): Change {
  return {
    recordId: makeId(idPrefix[op.type]),
    childId: op.type === "project.add" && op.contact ? makeId("contact") : op.type === "claim.resolve" && op.replacement ? makeId("claim") : undefined,
    at,
    actor,
    op,
  };
}

export interface Applied {
  workspace: Workspace;
  summary: string;
  targetId: string;
  projectId?: string;
}

function need(value: string | undefined, field: string): string {
  if (value === undefined || typeof value !== "string") throw new Error(`${field} must be text.`);
  const trimmed = (value ?? "").trim();
  if (!trimmed) throw new Error(`${field} is required.`);
  return trimmed;
}

function oneOf<T extends string>(value: T | undefined, allowed: readonly T[], field: string, fallback: T): T {
  if (value === undefined) return fallback;
  if (!allowed.includes(value)) throw new Error(`${field} must be one of: ${allowed.join(", ")}.`);
  return value;
}

function findProject(workspace: Workspace, projectId: string): Project {
  const project = workspace.projects.find((a) => a.id === projectId);
  if (!project) throw new Error(`No project with id ${projectId}.`);
  return project;
}

function dueOrDefault(value: string | undefined, at: string, days: number, field: string): string {
  if (!value) return new Date(new Date(at).getTime() + days * DAY_MS).toISOString();
  const parsed = parseDue(value);
  if (!parsed) throw new Error(`${field} must be a date such as 2026-10-02.`);
  return parsed;
}

function score(value: number, field: string): number {
  if (!Number.isFinite(value) || value < 0 || value > 100) throw new Error(`${field} must be between 0 and 100.`);
  return Math.round(value);
}

function stringList(value: unknown, field: string): string[] {
  if (!Array.isArray(value) || value.some((item) => typeof item !== "string")) {
    throw new Error(`${field} must be a list of text values.`);
  }
  return value.map((item) => item.trim()).filter(Boolean);
}

const identity = (value: string) => value.trim().toLowerCase().replace(/\s+/g, " ");

/** Object property order is not part of a retry's meaning. */
const canonical = (value: unknown): string => JSON.stringify(value, (_key, item) => item && typeof item === "object" && !Array.isArray(item)
  ? Object.fromEntries(Object.keys(item).sort().map(key => [key, item[key]])) : item);

export function makeId(prefix: string) {
  return `${prefix}_${Math.random().toString(36).slice(2, 10)}`;
}

export function stableId(prefix: string, ...parts: string[]) {
  let hash = 2166136261;
  for (const char of parts.join("\u0000")) {
    hash ^= char.charCodeAt(0);
    hash = Math.imul(hash, 16777619) >>> 0;
  }
  return `${prefix}_${hash.toString(36).padStart(7, "0").slice(0, 8)}`;
}

export function slugify(name: string) {
  return name.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "project";
}

export function parseDue(value: string): string | null {
  if (!isValidDate(value)) return null;
  const dateOnly = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value.trim());
  if (dateOnly) {
    const [, y, m, d] = dateOnly.map(Number);
    const date = new Date(y, m - 1, d, 23, 59, 59);
    return Number.isNaN(date.getTime()) ? null : date.toISOString();
  }
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date.toISOString();
}

function isValidDate(value: unknown): value is string {
  if (typeof value !== "string") return false;
  const match = /^(\d{4})-(\d{2})-(\d{2})(?:T\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?(?:Z|[+-]\d{2}:\d{2}))?$/.exec(value);
  if (!match || !Number.isFinite(Date.parse(value))) return false;
  const day = new Date(`${match[1]}-${match[2]}-${match[3]}T00:00:00Z`);
  return day.getUTCFullYear() === Number(match[1]) && day.getUTCMonth() + 1 === Number(match[2]) && day.getUTCDate() === Number(match[3]);
}

const DAY_MS = 24 * 60 * 60 * 1000;
const ACTIVITY_LIMIT = 200;
const RESOLVED_PROPOSAL_LIMIT = 100;

const idPrefix: Record<string, string> = {
  "project.add": "proj",
  "project.update": "proj",
  "project.archive": "proj",
  "contact.add": "contact",
  "phase.add": "phase",
  "phase.move": "phase",
  "task.add": "task",
  "task.set_status": "task",
  "task.update": "task",
  "note.add": "note",
  "claim.add": "claim",
  "claim.resolve": "claim",
};

export const humanActor: Actor = { kind: "human", name: "you" };

export function makeId(prefix: string) {
  return `${prefix}_${Math.random().toString(36).slice(2, 10)}`;
}

export function stableId(prefix: string, ...parts: string[]) {
  let hash = 2166136261;
  for (const char of parts.join("\u0000")) {
    hash ^= char.charCodeAt(0);
    hash = Math.imul(hash, 16777619) >>> 0;
  }
  return `${prefix}_${hash.toString(36).padStart(7, "0").slice(0, 8)}`;
}

export function slugify(name: string) {
  return name.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "project";
}

export function isValidDate(value: unknown): value is string {
  if (typeof value !== "string") return false;
  const match = /^(\d{4})-(\d{2})-(\d{2})(?:T\d{2}:\d{2}(?:\:\d{2}(?:\.\d+)?)?(?:Z|[+-]\d{2}:\d{2}))?$/.exec(value);
  if (!match || !Number.isFinite(Date.parse(value))) return false;
  const day = new Date(`${match[1]}-${match[2]}-${match[3]}T00:00:00Z`);
  return day.getUTCFullYear() === Number(match[1]) && day.getUTCMonth() + 1 === Number(match[2]) && day.getUTCDate() === Number(match[3]);
}

export function parseDue(value: string): string | null {
  if (!isValidDate(value)) return null;
  const dateOnly = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value.trim());
  if (dateOnly) {
    const [, y, m, d] = dateOnly.map(Number);
    const date = new Date(y, m - 1, d, 23, 59, 59);
    return Number.isNaN(date.getTime()) ? null : date.toISOString();
  }
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date.toISOString();
}

const DAY_MS = 24 * 60 * 60 * 1000;
const ACTIVITY_LIMIT = 200;
const RESOLVED_PROPOSAL_LIMIT = 100;

const assimilationStages: AssimilationStage[] = [
  "backup",
  "transduction",
  "license_audit",
  "integration",
  "gamma_carmis_gate",
  "mj_isomorphism",
  "limits_scan",
  "lab_verification",
  "commit_tag",
];

const priorities: Priority[] = ["low", "medium", "high", "urgent"];
const contactInfluences: Contact["influence"][] = ["economic", "champion", "technical", "user"];
const sentiments: Sentiment[] = ["positive", "mixed", "negative", "neutral"];
const noteSources: NoteSource[] = ["call", "email", "meeting", "note", "support", "community", "review", "github", "usage", "market"];
const taskStatuses: TaskStatus[] = ["open", "waiting", "done", "cancelled"];
const assimilationStagesList = ["backup", "transduction", "license_audit", "integration", "gamma_carmis_gate", "mj_isomorphism", "limits_scan", "lab_verification", "commit_tag"];
const noteSourcesList: NoteSource[] = ["call", "email", "meeting", "note", "support", "community", "review", "github", "usage", "market"];
const sentimentsList: Sentiment[] = ["positive", "mixed", "negative", "neutral"];
const taskStatusesList: TaskStatus[] = ["open", "waiting", "done", "cancelled"];
const assimilationStagesListFull: AssimilationStage[] = [
  "backup",
  "transduction",
  "license_audit",
  "integration",
  "gamma_carmis_gate",
  "mj_isomorphism",
  "limits_scan",
  "lab_verification",
  "commit_tag",
];
const prioritiesList: Priority[] = ["low", "medium", "high", "urgent"];
const contactInfluencesList: Contact["influence"][] = ["economic", "champion", "technical", "user"];
const sentimentsListFull: Sentiment[] = ["positive", "mixed", "negative", "neutral"];
const noteSourcesListFull: NoteSource[] = ["call", "email", "meeting", "note", "support", "community", "review", "github", "usage", "market"];
const taskStatusesListFull: TaskStatus[] = ["open", "waiting", "done", "cancelled"];

const DAY_MS = 24 * 60 * 60 * 1000;
const ACTIVITY_LIMIT = 200;
const RESOLVED_PROPOSAL_LIMIT = 100;

const idPrefix: Record<string, string> = {
  "project.add": "proj",
  "project.update": "proj",
  "project.archive": "proj",
  "contact.add": "contact",
  "phase.add": "phase",
  "phase.move": "phase",
  "task.add": "task",
  "task.set_status": "task",
  "task.update": "task",
  "note.add": "note",
  "claim.add": "claim",
  "claim.resolve": "claim",
};

export const humanActor: Actor = { kind: "human", name: "you" };

export function makeId(prefix: string) {
  return `${prefix}_${Math.random().toString(36).slice(2, 10)}`;
}

export function stableId(prefix: string, ...parts: string[]) {
  let hash = 2166136261;
  for (const char of parts.join("\u0000")) {
    hash ^= char.charCodeAt(0);
    hash = Math.imul(hash, 16777619) >>> 0;
  }
  return `${prefix}_${hash.toString(36).padStart(7, "0").slice(0, 8)}`;
}

export function slugify(name: string) {
  return name.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "project";
}

export function parseDue(value: string): string | null {
  if (!isValidDate(value)) return null;
  const dateOnly = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value.trim());
  if (dateOnly) {
    const [, y, m, d] = dateOnly.map(Number);
    const date = new Date(y, m - 1, d, 23, 59, 59);
    return Number.isNaN(date.getTime()) ? null : date.toISOString();
  }
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date.toISOString();
}

function isValidDate(value: unknown): value is string {
  if (typeof value !== "string") return false;
  const match = /^(\d{4})-(\d{2})-(\d{2})(?:T\d{2}:\d{2}(?:\:\d{2}(?:\.\d+)?)?(?:Z|[+-]\d{2}:\d{2}))?$/.exec(value);
  if (!match || !Number.isFinite(Date.parse(value))) return false;
  const day = new Date(`${match[1]}-${match[2]}-${match[3]}T00:00:00Z`);
  return day.getUTCFullYear() === Number(match[1]) && day.getUTCMonth() + 1 === Number(match[2]) && day.getUTCDate() === Number(match[3]);
}

const DAY_MS = 24 * 60 * 60 * 1000;
const ACTIVITY_LIMIT = 200;
const RESOLVED_PROPOSAL_LIMIT = 100;

const idPrefix: Record<string, string> = {
  "project.add": "proj",
  "project.update": "proj",
  "project.archive": "proj",
  "contact.add": "contact",
  "phase.add": "phase",
  "phase.move": "phase",
  "task.add": "task",
  "task.set_status": "task",
  "task.update": "task",
  "note.add": "note",
  "claim.add": "claim",
  "claim.resolve": "claim",
};

export const humanActor: Actor = { kind: "human", name: "you" };

export function newChange(op: Op, actor: Actor = { kind: "human", name: "you" }, at: string = new Date().toISOString()): Change {
  return {
    recordId: makeId("chg"),
    childId: undefined,
    at,
    actor,
    op,
  };
}

export interface Applied {
  workspace: Workspace;
  summary: string;
  targetId: string;
  projectId?: string;
}

function need(value: string | undefined, field: string): string {
  if (value === undefined || typeof value !== "string") throw new Error(`${field} must be text.`);
  const trimmed = (value ?? "").trim();
  if (!trimmed) throw new Error(`${field} is required.`);
  return trimmed;
}

function oneOf<T extends string>(value: T | undefined, allowed: readonly T[], field: string, fallback: T): T {
  if (value === undefined) return fallback;
  if (!allowed.includes(value)) throw new Error(`${field} must be one of: ${allowed.join(", ")}.`);
  return value;
}

function findProject(workspace: Workspace, projectId: string): Project {
  const project = workspace.projects.find((a) => a.id === projectId);
  if (!project) throw new Error(`No project with id ${projectId}.`);
  return project;
}

function dueOrDefault(value: string | undefined, at: string, days: number, field: string): string {
  if (!value) return new Date(new Date(at).getTime() + days * DAY_MS).toISOString();
  const parsed = parseDue(value);
  if (!parsed) throw new Error(`${field} must be a date such as 2026-10-02.`);
  return parsed;
}

function score(value: number, field: string): number {
  if (!Number.isFinite(value) || value < 0 || value > 100) throw new Error(`${field} must be between 0 and 100.`);
  return Math.round(value);
}

function stringList(value: unknown, field: string): string[] {
  if (!Array.isArray(value) || value.some((item) => typeof item !== "string")) {
    throw new Error(`${field} must be a list of text values.`);
  }
  return value.map((item) => item.trim()).filter(Boolean);
}

const identity = (value: string) => value.trim().toLowerCase().replace(/\s+/g, " ");

/** Object property order is not part of a retry's meaning. */
const canonical = (value: unknown): string => JSON.stringify(value, (_key, item) => item && typeof item === "object" && !Array.isArray(item)
  ? Object.fromEntries(Object.keys(item).sort().map(key => [key, item[key]])) : item);

const DAY_MS = 24 * 60 * 60 * 1000;
const ACTIVITY_LIMIT = 200;
const RESOLVED_PROPOSAL_LIMIT = 100;

const assimilationStages: AssimilationStage[] = [
  "backup",
  "transduction",
  "license_audit",
  "integration",
  "gamma_carmis_gate",
  "mj_isomorphism",
  "limits_scan",
  "lab_verification",
  "commit_tag",
];

const priorities: Priority[] = ["low", "medium", "high", "urgent"];
const contactInfluences: Contact["influence"][] = ["economic", "champion", "technical", "user"];
const sentiments: Sentiment[] = ["positive", "mixed", "negative", "neutral"];
const noteSources: NoteSource[] = ["call", "email", "meeting", "note", "support", "community", "review", "github", "usage", "market"];
const taskStatuses: TaskStatus[] = ["open", "waiting", "done", "cancelled"];
const assimilationStagesListFull: string[] = [
  "backup",
  "transduction",
  "license_audit",
  "integration",
  "gamma_carmis_gate",
  "mj_isomorphism",
  "limits_scan",
  "lab_verification",
  "commit_tag",
];
const prioritiesList: Priority[] = ["low", "medium", "high", "urgent"];
const contactInfluencesList: Contact["influence"][] = ["economic", "champion", "technical", "user"];
const sentimentsList: Sentiment[] = ["positive", "mixed", "negative", "neutral"];
const noteSourcesList: NoteSource[] = ["call", "email", "meeting", "note", "support", "community", "review", "github", "usage", "market"];
const taskStatusesList: TaskStatus[] = ["open", "waiting", "done", "cancelled"];

const DAY_MS = 24 * 60 * 60 * 1000;
const ACTIVITY_LIMIT = 200;
const RESOLVED_PROPOSAL_LIMIT = 100;

const idPrefix: Record<string, string> = {
  "project.add": "proj",
  "project.update": "proj",
  "project.archive": "proj",
  "contact.add": "contact",
  "phase.add": "phase",
  "phase.move": "phase",
  "task.add": "task",
  "task.set_status": "task",
  "task.update": "task",
  "note.add": "note",
  "claim.add": "claim",
  "claim.resolve": "claim",
};

export const humanActor: Actor = { kind: "human", name: "you" };

export function makeId(prefix: string) {
  return `${prefix}_${Math.random().toString(36).slice(2, 10)}`;
}

export function stableId(prefix: string, ...parts: string[]) {
  let hash = 2166136261;
  for (const char of parts.join("\u0000")) {
    hash ^= char.charCodeAt(0);
    hash = Math.imul(hash, 16777619) >>> 0;
  }
  return `${prefix}_${hash.toString(36).padStart(7, "0").slice(0, 8)}`;
}

export function slugify(name: string) {
  return name.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "project";
}

export function parseDue(value: string): string | null {
  if (!isValidDate(value)) return null;
  const dateOnly = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value.trim());
  if (dateOnly) {
    const [, y, m, d] = dateOnly.map(Number);
    const date = new Date(y, m - 1, d, 23, 59, 59);
    return Number.isNaN(date.getTime()) ? null : date.toISOString();
  }
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date.toISOString();
}

function isValidDate(value: unknown): value is string {
  if (typeof value !== "string") return false;
  const match = /^(\d{4})-(\d{2})-(\d{2})(?:T\d{2}:\d{2}(?:\:\d{2}(?:\.\d+)?)?(?:Z|[+-]\d{2}:\d{2}))?$/.exec(value);
  if (!match || !Number.isFinite(Date.parse(value))) return false;
  const day = new Date(`${match[1]}-${match[2]}-${match[3]}T00:00:00Z`);
  return day.getUTCFullYear() === Number(match[1]) && day.getUTCMonth() + 1 === Number(match[2]) && day.getUTCDate() === Number(match[3]);
}

const DAY_MS = 24 * 60 * 60 * 1000;
const ACTIVITY_LIMIT = 200;
const RESOLVED_PROPOSAL_LIMIT = 100;

const idPrefix: Record<string, string> = {
  "project.add": "proj",
  "project.update": "proj",
  "project.archive": "proj",
  "contact.add": "contact",
  "phase.add": "phase",
  "phase.move": "phase",
  "task.add": "task",
  "task.set_status": "task",
  "task.update": "task",
  "note.add": "note",
  "claim.add": "claim",
  "claim.resolve": "claim",
};

export const humanActor: Actor = { kind: "human", name: "you" };

export function makeId(prefix: string) {
  return `${prefix}_${Math.random().toString(36).slice(2, 10)}`;
}

export function stableId(prefix: string, ...parts: string[]) {
  let hash = 2166136261;
  for (const char of parts.join("\u0000")) {
    hash ^= char.charCodeAt(0);
    hash = Math.imul(hash, 16777619) >>> 0;
  }
  return `${prefix}_${hash.toString(36).padStart(7, "0").slice(0, 8)}`;
}

export function slugify(name: string) {
  return name.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "project";
}

export function parseDue(value: string): string | null {
  if (!isValidDate(value)) return null;
  const dateOnly = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value.trim());
  if (dateOnly) {
    const [, y, m, d] = dateOnly.map(Number);
    const date = new Date(y, m - 1, d, 23, 59, 59);
    return Number.isNaN(date.getTime()) ? null : date.toISOString();
  }
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date.toISOString();
}

function isValidDate(value: unknown): value is string {
  if (typeof value !== "string") return false;
  const match = /^(\d{4})-(\d{2})-(\d{2})(?:T\d{2}:\d{2}(?:\:\d{2}(?:\.\d+)?)?(?:Z|[+-]\d{2}:\d{2}))?$/.exec(value);
  if (!match || !Number.isFinite(Date.parse(value))) return false;
  const day = new Date(`${match[1]}-${match[2]}-${match[3]}T00:00:00Z`);
  return day.getUTCFullYear() === Number(match[1]) && day.getUTCMonth() + 1 === Number(match[2]) && day.getUTCDate() === Number(match[3]);
}

const DAY_MS = 24 * 60 * 60 * 1000;
const ACTIVITY_LIMIT = 200;
const RESOLVED_PROPOSAL_LIMIT = 100;

const idPrefix: Record<string, string> = {
  "project.add": "proj",
  "project.update": "proj",
  "project.archive": "proj",
  "contact.add": "contact",
  "phase.add": "phase",
  "phase.move": "phase",
  "task.add": "task",
  "task.set_status": "task",
  "task.update": "task",
  "note.add": "note",
  "claim.add": "claim",
  "claim.resolve": "claim",
};

export const humanActor: Actor = { kind: "human", name: "you" };

export function newChange(op: Op, actor: Actor = { kind: "human", name: "you" }, at: string = new Date().toISOString()): Change {
  return {
    recordId: makeId("chg"),
    childId: undefined,
    at,
    actor,
    op,
  };
}

export interface Applied {
  workspace: Workspace;
  summary: string;
  targetId: string;
  projectId?: string;
}

function need(value: string | undefined, field: string): string {
  if (value === undefined || typeof value !== "string") throw new Error(`${field} must be text.`);
  const trimmed = (value ?? "").trim();
  if (!trimmed) throw new Error(`${field} is required.`);
  return trimmed;
}

function oneOf<T extends string>(value: T | undefined, allowed: readonly T[], field: string, fallback: T): T {
  if (value === undefined) return fallback;
  if (!allowed.includes(value)) throw new Error(`${field} must be one of: ${allowed.join(", ")}.`);
  return value;
}

function findProject(workspace: Workspace, projectId: string): Project {
  const project = workspace.projects.find((a) => a.id === projectId);
  if (!project) throw new Error(`No project with id ${projectId}.`);
  return project;
}

function dueOrDefault(value: string | undefined, at: string, days: number, field: string): string {
  if (!value) return new Date(new Date(at).getTime() + days * DAY_MS).toISOString();
  const parsed = parseDue(value);
  if (!parsed) throw new Error(`${field} must be a date such as 2026-10-02.`);
  return parsed;
}

function score(value: number, field: string): number {
  if (!Number.isFinite(value) || value < 0 || value > 100) throw new Error(`${field} must be between 0 and 100.`);
  return Math.round(value);
}

function stringList(value: unknown, field: string): string[] {
  if (!Array.isArray(value) || value.some((item) => typeof item !== "string")) {
    throw new Error(`${field} must be a list of text values.`);
  }
  return value.map((item) => item.trim()).filter(Boolean);
}

const identity = (value: string) => value.trim().toLowerCase().replace(/\s+/g, " ");

/** Object property order is not part of a retry's meaning. */
const canonical = (value: unknown): string => JSON.stringify(value, (_key, item) => item && typeof item === "object" && !Array.isArray(item)
  ? Object.fromEntries(Object.keys(item).sort().map(key => [key, item[key]])) : item);

const DAY_MS = 24 * 60 * 60 * 1000;
const ACTIVITY_LIMIT = 200;
const RESOLVED_PROPOSAL_LIMIT = 100;

const assimilationStages: string[] = [
  "backup",
  "transduction",
  "license_audit",
  "integration",
  "gamma_carmis_gate",
  "mj_isomorphism",
  "limits_scan",
  "lab_verification",
  "commit_tag",
];

const priorities: Priority[] = ["low", "medium", "high", "urgent"];
const contactInfluences: Contact["influence"][] = ["economic", "champion", "technical", "user"];
const sentiments: Sentiment[] = ["positive", "mixed", "negative", "neutral"];
const noteSources: NoteSource[] = ["call", "email", "meeting", "note", "support", "community", "review", "github", "usage", "market"];
const taskStatuses: TaskStatus[] = ["open", "waiting", "done", "cancelled"];

const DAY_MS = 24 * 60 * 60 * 1000;
const ACTIVITY_LIMIT = 200;
const RESOLVED_PROPOSAL_LIMIT = 100;

const idPrefix: Record<string, string> = {
  "project.add": "proj",
  "project.update": "proj",
  "project.archive": "proj",
  "contact.add": "contact",
  "phase.add": "phase",
  "phase.move": "phase",
  "task.add": "task",
  "task.set_status": "task",
  "task.update": "task",
  "note.add": "note",
  "claim.add": "claim",
  "claim.resolve": "claim",
};

export const humanActor: Actor = { kind: "human", name: "you" };

export function makeId(prefix: string) {
  return `${prefix}_${Math.random().toString(36).slice(2, 10)}`;
}

export function stableId(prefix: string, ...parts: string[]) {
  let hash = 2166136261;
  for (const char of parts.join("\u0000")) {
    hash ^= char.charCodeAt(0);
    hash = Math.imul(hash, 16777619) >>> 0;
  }
  return `${prefix}_${hash.toString(36).padStart(7, "0").slice(0, 8)}`;
}

export function slugify(name: string) {
  return name.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "project";
}

export function parseDue(value: string): string | null {
  if (!isValidDate(value)) return null;
  const dateOnly = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value.trim());
  if (dateOnly) {
    const [, y, m, d] = dateOnly.map(Number);
    const date = new Date(y, m - 1, d, 23, 59, 59);
    return Number.isNaN(date.getTime()) ? null : date.toISOString();
  }
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date.toISOString();
}

function isValidDate(value: unknown): value is string {
  if (typeof value !== "string") return false;
  const match = /^(\d{4})-(\d{2})-(\d{2})(?:T\d{2}:\d{2}(?:\:\d{2}(?:\.\d+)?)?(?:Z|[+-]\d{2}:\d{2}))?$/.exec(value);
  if (!match || !Number.isFinite(Date.parse(value))) return false;
  const day = new Date(`${match[1]}-${match[2]}-${match[3]}T00:00:00Z`);
  return day.getUTCFullYear() === Number(match[1]) && day.getUTCMonth() + 1 === Number(match[2]) && day.getUTCDate() === Number(match[3]);
}

const DAY_MS = 24 * 60 * 60 * 1000;
const ACTIVITY_LIMIT = 200;
const RESOLVED_PROPOSAL_LIMIT = 100;

const idPrefix: Record<string, string> = {
  "project.add": "proj",
  "project.update": "proj",
  "project.archive": "proj",
  "contact.add": "contact",
  "phase.add": "phase",
  "phase.move": "phase",
  "task.add": "task",
  "task.set_status": "task",
  "task.update": "task",
  "note.add": "note",
  "claim.add": "claim",
  "claim.resolve": "claim",
};

export const humanActor: Actor = { kind: "human", name: "you" };

export function makeId(prefix: string) {
  return `${prefix}_${Math.random().toString(36).slice(2, 10)}`;
}

export function stableId(prefix: string, ...parts: string[]) {
  let hash = 2166136261;
  for (const char of parts.join("\u0000")) {
    hash ^= char.charCodeAt(0);
    hash = Math.imul(hash, 16777619) >>> 0;
  }
  return `${prefix}_${hash.toString(36).padStart(7, "0").slice(0, 8)}`;
}

export function slugify(name: string) {
  return name.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "project";
}

export function parseDue(value: string): string | null {
  if (!isValidDate(value)) return null;
  const dateOnly = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value.trim());
  if (dateOnly) {
    const [, y, m, d] = dateOnly.map(Number);
    const date = new Date(y, m - 1, d, 23, 59, 59);
    return Number.isNaN(date.getTime()) ? null : date.toISOString();
  }
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date.toISOString();
}

function isValidDate(value: unknown): value is string {
  if (typeof value !== "string") return false;
  const match = /^(\d{4})-(\d{2})-(\d{2})(?:T\d{2}:\d{2}(?:\:\d{2}(?:\.\d+)?)?(?:Z|[+-]\d{2}:\d{2}))?$/.exec(value);
  if (!match || !Number.isFinite(Date.parse(value))) return false;
  const day = new Date(`${match[1]}-${match[2]}-${match[3]}T00:00:00Z`);
  return day.getUTCFullYear() === Number(match[1]) && day.getUTCMonth() + 1 === Number(match[2]) && day.getUTCDate() === Number(match[3]);
}