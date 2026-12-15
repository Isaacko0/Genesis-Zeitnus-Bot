/**
 * Genesis-Zeitnus-Bot Model — core utilities
 */
export const DAY_MS = 24 * 60 * 60 * 1000;
export const ACTIVITY_LIMIT = 200;
export const RESOLVED_PROPOSAL_LIMIT = 100;
export const priorities = ["low", "medium", "high", "urgent"];
export const sentiments = ["positive", "mixed", "negative", "neutral"];
export function isValidDate(value) {
    if (typeof value !== "string")
        return false;
    const match = /^(\d{4})-(\d{2})-(\d{2})(?:T\d{2}:\d{2}(?:\:\d{2}(?:\.\d+)?)?(?:Z|[+-]\d{2}:\d{2}))?$/.exec(value);
    if (!match || !Number.isFinite(Date.parse(value)))
        return false;
    const day = new Date(`${match[1]}-${match[2]}-${match[3]}T00:00:00Z`);
    return day.getUTCFullYear() === Number(match[1]) && day.getUTCMonth() + 1 === Number(match[2]) && day.getUTCDate() === Number(match[3]);
}
export function stableId(prefix, ...parts) {
    let hash = 2166136261;
    for (const char of parts.join("\u0000")) {
        hash ^= char.charCodeAt(0);
        hash = Math.imul(hash, 16777619) >>> 0;
    }
    return `${prefix}_${hash.toString(36).padStart(7, "0").slice(0, 8)}`;
}
export function makeId(prefix) {
    return `${prefix}_${Math.random().toString(36).slice(2, 10)}`;
}
export function slugify(name) {
    return name.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "project";
}
export function parseDue(value) {
    if (typeof value !== "string")
        return null;
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value.trim());
    if (!match)
        return null;
    const y = Number(match[1]);
    const m = Number(match[2]);
    const d = Number(match[3]);
    const date = new Date(y, m - 1, d, 23, 59, 59);
    return Number.isNaN(date.getTime()) ? null : date.toISOString();
}
//# sourceMappingURL=model.js.map