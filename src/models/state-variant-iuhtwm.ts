import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current state of the investigation. An archived investigation indicates you have completed
 * reviewing the investigation.
 */
export const StateVariantIuhtwm = {
  Active: "ACTIVE",
  Archived: "ARCHIVED",
} as const;
export type StateVariantIuhtwm = (typeof StateVariantIuhtwm)[keyof typeof StateVariantIuhtwm] | (string & {});

export const stateVariantIuhtwmSchema: EnumSchema<StateVariantIuhtwm> =
  s.enumOf<StateVariantIuhtwm>(StateVariantIuhtwm);
