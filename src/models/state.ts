import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current state of the investigation. An archived investigation indicates that you have
 * completed reviewing the investigation.
 */
export const State = {
  Active: "ACTIVE",
  Archived: "ARCHIVED",
} as const;
export type State = (typeof State)[keyof typeof State] | (string & {});

export const stateSchema: EnumSchema<State> = s.enumOf<State>(State);
