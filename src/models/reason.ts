import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Details the reason the IP address was flagged as suspicious. */
export const Reason = {
  AwsThreatIntelligence: "AWS_THREAT_INTELLIGENCE",
} as const;
export type Reason = (typeof Reason)[keyof typeof Reason] | (string & {});

export const reasonSchema: EnumSchema<Reason> = s.enumOf<Reason>(Reason);
