/**
 * Genesis-Zeitnus-Bot Ops — core operations
 */
export declare class OpError extends Error {
    code: string;
    constructor(code: string, message: string);
}
export declare const humanActor: {
    readonly kind: "human";
    readonly name: "you";
};
export { makeId, stableId, slugify, parseDue } from "./model.js";
//# sourceMappingURL=ops.d.ts.map