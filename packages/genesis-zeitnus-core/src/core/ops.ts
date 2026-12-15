/**
 * Genesis-Zeitnus-Bot Ops — core operations
 */

import { makeId, stableId, slugify, parseDue } from "./model.js";

export class OpError extends Error {
  code: string;
  constructor(code: string, message: string) {
    super(message);
    this.name = "OpError";
    this.code = code;
  }
}

export const humanActor = { kind: "human", name: "you" } as const;

export { makeId, stableId, slugify, parseDue } from "./model.js";