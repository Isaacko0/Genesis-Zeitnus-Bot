/**
 * Genesis-Zeitnus-Bot Model — adapted from @hscsg/arm-core/core/model.ts (Apache-2.0)
 * Core vocabulary and utilities for the autonomous assimilation bot
 */

import type {
  AssimilationStage,
  Priority,
  NoteSource,
  Sentiment,
  TaskStatus,
  Actor,
  Contact,
  Project,
  AssimilationTask,
  Note,
  AssimilationPhase,
  AssimilationStage,
  Priority,
  NoteSource,
  Sentiment,
  TaskStatus,
  Actor,
  Contact,
  Project,
  AssimilationTask,
  Note,
  AssimilationPhase,
} from "./types.ts";

/** The vocabulary of the assimilation bot, free of any UI or Node dependency. */

export const assimilationStages: AssimilationStage[] = [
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

export const priorities: Priority[] = ["low", "medium", "high", "urgent"];

export const contactInfluences: Contact["influence"][] = [
  "economic",
  "champion",
  "technical",
  "user",
];

export const assimilationStagesList: AssimilationStage[] = [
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

export const noteSources: NoteSource[] = [
  "call",
  "email",
  "meeting",
  "note",
  "support",
  "community",
  "review",
  "github",
  "usage",
  "market",
];

export const sentiments: Sentiment[] = [
  "positive",
  "mixed",
  "negative",
  "neutral",
];

export const taskStatuses: TaskStatus[] = [
  "open",
  "waiting",
  "done",
  "cancelled",
];

export const stageProbability: Record<AssimilationStage, number> = {
  backup: 100,
  transduction: 90,
  license_audit: 80,
  integration: 70,
  gamma_carmis_gate: 60,
  mj_isomorphism: 50,
  limits_scan: 40,
  lab_verification: 30,
  commit_tag: 20,
};

export const isOpenPhase = (stage: AssimilationStage) =>
  stage !== "commit_tag";

export const stageLabel: Record<AssimilationStage, string> = {
  backup: "Backup",
  transduction: "Transducción Epistémica",
  license_audit: "Auditoría de Licencia",
  integration: "Integración por Funtor",
  gamma_carmis_gate: "γ-CARMIS Gate",
  mj_isomorphism: "Isomorfismo Leyes MJ",
  limits_scan: "Escaneo 20-Límites",
  lab_verification: "Verificación Lab (Nodo Piloto)",
  commit_tag: "Commit + Tag + Zenodo",
};

export const noteSourceLabel: Record<NoteSource, string> = {
  call: "Llamada",
  email: "Email",
  meeting: "Reunión",
  note: "Nota",
  support: "Soporte",
  community: "Comunidad",
  review: "Revisión",
  github: "GitHub",
  usage: "Uso",
  market: "Mercado",
};

export const taskStatusLabel: Record<TaskStatus, string> = {
  open: "Abierto",
  waiting: "En espera",
  done: "Completado",
  cancelled: "Cancelado",
};

export const DAY_MS = 24 * 60 * 60 * 1000;

/** Reject calendar rollover and ambiguous locale-dependent date strings. */
export function isValidDate(value: unknown): value is string {
  if (typeof value !== "string") return false;
  const match = /^(\d{4})-(\d{2})-(\d{2})(?:T\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?(?:Z|[+-]\d{2}:\d{2}))?$/.exec(value);
  if (!match || !Number.isFinite(Date.parse(value))) return false;
  const day = new Date(`${match[1]}-${match[2]}-${match[3]}T00:00:00Z`);
  return (
    day.getUTCFullYear() === Number(match[1]) &&
    day.getUTCMonth() + 1 === Number(match[2]) &&
    day.getUTCDate() === Number(match[3])
  );
}

/** A short id derived from its parts, so the same input always names the same record. */
export function stableId(prefix: string, ...parts: string[]) {
  let hash = 2166136261;
  for (const char of parts.join("\u0000")) {
    hash ^= char.charCodeAt(0);
    hash = Math.imul(hash, 16777619) >>> 0;
  }
  return `${prefix}_${hash.toString(36).padStart(7, "0").slice(0, 8)}`;
}

export function makeId(prefix: string) {
  return `${prefix}_${Math.random().toString(36).slice(2, 10)}`;
}

export function slugify(name: string) {
  return name.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "project";
}

/** Read a date the way a person means it. "2026-10-02" is the END of that local day. */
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

const identity = (value: string) => value.trim().toLowerCase().replace(/\s+/g, " ");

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