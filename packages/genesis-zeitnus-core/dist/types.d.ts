/**
 * Genesis-Zeitnus-Bot Types — core type definitions
 */
export type MonetaryMode = "postmonetario" | "conectado";
export type Priority = "low" | "medium" | "high" | "urgent";
export type NoteSource = "call" | "email" | "meeting" | "note" | "support" | "community" | "review" | "github" | "usage" | "market";
export type Sentiment = "positive" | "mixed" | "negative" | "neutral";
export type AssimilationStage = "backup" | "transduction" | "license_audit" | "integration" | "gamma_carmis_gate" | "mj_isomorphism" | "limits_scan" | "lab_verification" | "commit_tag";
export type TaskStatus = "open" | "waiting" | "done" | "cancelled";
export interface Actor {
    kind: "human" | "agent";
    name: string;
}
export interface Contact {
    id: string;
    name: string;
    role: string;
    influence: "economic" | "champion" | "technical" | "user";
    email?: string;
    lastSeen: string | null;
}
export interface Project {
    id: string;
    name: string;
    domain: string;
    segment: string;
    stage: string;
    priority: "low" | "medium" | "high" | "urgent";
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
export interface AssimilationTask {
    id: string;
    title: string;
    projectId?: string;
    phaseId?: string;
    due: string;
    owner: string;
    priority: "low" | "medium" | "high" | "urgent";
    status: "open" | "waiting" | "done" | "cancelled";
    createdAt: string;
    completedAt?: string;
    reason?: string;
    evidence?: string[];
    origin?: {
        kind: "human" | "agent";
        name: string;
    };
}
export interface Note {
    id: string;
    projectId: string;
    contactId?: string;
    phaseId?: string;
    source: "call" | "email" | "meeting" | "note" | "support" | "community" | "review" | "github" | "usage" | "market";
    title: string;
    body: string;
    sentiment: "positive" | "mixed" | "negative" | "neutral";
    createdAt: string;
    sourceRef?: string;
    occurredAt?: string;
    interaction?: boolean;
    origin?: {
        kind: "human" | "agent";
        name: string;
    };
}
export interface AssimilationPhase {
    id: string;
    name: string;
    order: number;
    description: string;
    gate: "automatic" | "manual" | "triaxial";
    dependencies: string[];
}
//# sourceMappingURL=types.d.ts.map