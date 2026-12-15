/**
 * Genesis-Zeitnus-Bot Model — core utilities
 */
export declare const DAY_MS: number;
export declare const ACTIVITY_LIMIT = 200;
export declare const RESOLVED_PROPOSAL_LIMIT = 100;
export declare const priorities: readonly ["low", "medium", "high", "urgent"];
export declare const sentiments: readonly ["positive", "mixed", "negative", "neutral"];
export declare function isValidDate(value: unknown): value is string;
export declare function stableId(prefix: string, ...parts: string[]): string;
export declare function makeId(prefix: string): string;
export declare function slugify(name: string): string;
export declare function parseDue(value: string): string | null;
//# sourceMappingURL=model.d.ts.map