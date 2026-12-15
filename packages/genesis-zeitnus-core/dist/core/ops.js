/**
 * Genesis-Zeitnus-Bot Ops — core operations
 */
export class OpError extends Error {
    code;
    constructor(code, message) {
        super(message);
        this.name = "OpError";
        this.code = code;
    }
}
export const humanActor = { kind: "human", name: "you" };
export { makeId, stableId, slugify, parseDue } from "./model.js";
//# sourceMappingURL=ops.js.map