/**
 * Genesis-Zeitnus-Bot Types — adapted from @hscsg/arm-core/types.ts (Apache-2.0)
 * Types for the autonomous assimilation bot with HSCSG kernel
 */

export type MonetaryMode = "postmonetario" | "conectado";

export type Priority = "low" | "medium" | "high" | "urgent";

/** Where a note came from — the source-grounded touchpoint kinds. */
export type NoteSource =
  | "call"
  | "email"
  | "meeting"
  | "note"
  | "support"
  | "community"
  | "review"
  | "github"
  | "usage"
  | "market";

export type Sentiment = "positive" | "mixed" | "negative" | "neutral";

/** The assimilation pipeline stages. */
export type AssimilationStage =
  | "backup"
  | "transduction"
  | "license_audit"
  | "integration"
  | "gamma_carmis_gate"
  | "mj_isomorphism"
  | "limits_scan"
  | "lab_verification"
  | "commit_tag";

/** Task status for autonomous tasks. */
export type TaskStatus = "open" | "waiting" | "done" | "cancelled";

/** Who made a change. People work in the visual CRM; agents work through the orchestration. */
export interface Actor {
  kind: "human" | "agent";
  name: string;
}

/** Contact within an assimilated project. */
export interface Contact {
  id: string;
  name: string;
  role: string;
  influence: "economic" | "champion" | "technical" | "user";
  email?: string;
  lastSeen: string | null;
}

/** Project/Repo being assimilated. */
export interface Project {
  id: string;
  name: string;
  domain: string;
  segment: string;
  stage: AssimilationStage;
  priority: Priority;
  /** Current recurring value (ZNU/CaaS units). */
  arr: number;
  health: number | null;
  fit: number | null;
  sourceConfidence: number | null;
  owner: string;
  tags: string[];
  contacts: Contact[];
  needs: string[];
  risks: string[];
  lastTouch: string | null;
  archivedAt?: string;
  archiveReason?: string;
  createdAt: string;
}

/** Assimilation pipeline task. */
export interface AssimilationTask {
  id: string;
  title: string;
  projectId?: string;
  phaseId?: string;
  due: string;
  owner: string;
  priority: Priority;
  status: TaskStatus;
  createdAt: string;
  completedAt?: string;
  /** Why this task exists, in one sentence. */
  reason?: string;
  /** Ids of the notes that ground this task. Empty means it is a hunch. */
  evidence?: string[];
  /** Set when an agent created the record. */
  origin?: Actor;
}

/** Phase in the 8-phase assimilation pipeline. */
export interface AssimilationPhase {
  id: string;
  name: string;
  order: number;
  description: string;
  gate: "automatic" | "manual" | "triaxial";
  dependencies: string[]; // phase ids
}

/** Who made a change. */
export interface Actor {
  kind: "human" | "agent";
  name: string;
}

/** Note/capture about a project. */
export interface Note {
  id: string;
  projectId: string;
  contactId?: string;
  phaseId?: string;
  source: NoteSource;
  title: string;
  body: string;
  sentiment: Sentiment;
  createdAt: string;
  sourceRef?: string;
  /** Date of the source event, distinct from the capture timestamp. */
  occurredAt?: string;
  /** Explicitly verified contact with the project, never inferred from capture. */
  interaction?: boolean;
  /** Set when an agent created the record. */
  origin?: Actor;
}

/** Where a note came from — the source-grounded touchpoint kinds. */
export type NoteSource =
  | "call"
  | "email"
  | "meeting"
  | "note"
  | "support"
  | "community"
  | "review"
  | "github"
  | "usage"
  | "market";

export type Sentiment = "positive" | "mixed" | "negative" | "neutral";

/** Task status for autonomous tasks. */
export type TaskStatus = "open" | "waiting" | "done" | "cancelled";

/** Priority levels. */
export type Priority = "low" | "medium" | "high" | "urgent";

/** The assimilation pipeline stages. */
export type AssimilationStage =
  | "backup"
  | "transduction"
  | "license_audit"
  | "integration"
  | "gamma_carmis_gate"
  | "mj_isomorphism"
  | "limits_scan"
  | "lab_verification"
  | "commit_tag";

/** Note source types. */
export type NoteSource =
  | "call"
  | "email"
  | "meeting"
  | "note"
  | "support"
  | "community"
  | "review"
  | "github"
  | "usage"
  | "market";

export type Sentiment = "positive" | "mixed" | "negative" | "neutral";

/** Task status for autonomous tasks. */
export type TaskStatus = "open" | "waiting" | "done" | "cancelled";

/** Priority levels. */
export type Priority = "low" | "medium" | "high" | "urgent";

/** Actor types. */
export type ActorKind = "human" | "agent";

/** Actor interface. */
export interface Actor {
  kind: ActorKind;
  name: string;
}

/** Contact interface. */
export interface Contact {
  id: string;
  name: string;
  role: string;
  influence: "economic" | "champion" | "technical" | "user";
  email?: string;
  lastSeen: string | null;
}

/** Project interface. */
export interface Project {
  id: string;
  name: string;
  domain: string;
  segment: string;
  stage: AssimilationStage;
  priority: Priority;
  arr: number;
  health: number | null;
  fit: number | null;
  sourceConfidence: number | null;
  owner: string;
  tags: string[];
  contacts: Contact[];
  needs: string[];
  risks: string[];
  lastTouch: string | null;
  archivedAt?: string;
  archiveReason?: string;
  createdAt: string;
}

/** Assimilation task interface. */
export interface AssimilationTask {
  id: string;
  title: string;
  projectId?: string;
  phaseId?: string;
  due: string;
  owner: string;
  priority: Priority;
  status: TaskStatus;
  createdAt: string;
  completedAt?: string;
  reason?: string;
  evidence?: string[];
  origin?: Actor;
}

/** Note interface. */
export interface Note {
  id: string;
  projectId: string;
  contactId?: string;
  phaseId?: string;
  source: NoteSource;
  title: string;
  body: string;
  sentiment: Sentiment;
  createdAt: string;
  sourceRef?: string;
  occurredAt?: string;
  interaction?: boolean;
  origin?: Actor;
}

/** Contact interface. */
export interface Contact {
  id: string;
  name: string;
  role: string;
  influence: "economic" | "champion" | "technical" | "user";
  email?: string;
  lastSeen: string | null;
}

/** Assimilation phase interface. */
export interface AssimilationPhase {
  id: string;
  name: string;
  order: number;
  description: string;
  gate: "automatic" | "manual" | "triaxial";
  dependencies: string[];
}