import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { reasonSchema, type Reason } from "./reason.js";

export type FlaggedIpAddressDetail = {
  /** IP address of the suspicious entity. */
  ipAddress?: string;
  /** Details the reason the IP address was flagged as suspicious. */
  reason?: Reason;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const flaggedIpAddressDetailSchema: Schema<FlaggedIpAddressDetail> = s.object<FlaggedIpAddressDetail>(
  {
    ipAddress: s.optional(s.string()),
    reason: s.optional(s.lazy(() => reasonSchema)),
    _keysMap: {
      ipAddress: "IpAddress",
      reason: "Reason",
    },
  },
  { additionalProperties: s.json() },
);
