import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TtPsObservedDetail = {
  /** The tactic used, identified by the investigation. */
  tactic?: string;
  /** The technique used, identified by the investigation. */
  technique?: string;
  /** The procedure used, identified by the investigation. */
  procedure?: string;
  /** The IP address where the tactics, techniques, and procedure (TTP) was observed. */
  ipAddress?: string;
  /** The name of the API where the tactics, techniques, and procedure (TTP) was observed. */
  apiName?: string;
  /** The total number of successful API requests. */
  apiSuccessCount?: number;
  /** The total number of failed API requests. */
  apiFailureCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ttPsObservedDetailSchema: Schema<TtPsObservedDetail> = s.object<TtPsObservedDetail>(
  {
    tactic: s.optional(s.string()),
    technique: s.optional(s.string()),
    procedure: s.optional(s.string()),
    ipAddress: s.optional(s.string()),
    apiName: s.optional(s.string()),
    apiSuccessCount: s.optional(s.int()),
    apiFailureCount: s.optional(s.int()),
    _keysMap: {
      tactic: "Tactic",
      technique: "Technique",
      procedure: "Procedure",
      ipAddress: "IpAddress",
      apiName: "APIName",
      apiSuccessCount: "APISuccessCount",
      apiFailureCount: "APIFailureCount",
    },
  },
  { additionalProperties: s.json() },
);
