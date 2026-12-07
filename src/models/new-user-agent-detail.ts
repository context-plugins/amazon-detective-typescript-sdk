import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NewUserAgentDetail = {
  /** New user agent which accessed the resource. */
  userAgent?: string;
  /** Checks if the user agent is new for the entire account. */
  isNewForEntireAccount?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const newUserAgentDetailSchema: Schema<NewUserAgentDetail> = s.object<NewUserAgentDetail>(
  {
    userAgent: s.optional(s.string()),
    isNewForEntireAccount: s.optional(s.boolean()),
    _keysMap: {
      userAgent: "UserAgent",
      isNewForEntireAccount: "IsNewForEntireAccount",
    },
  },
  { additionalProperties: s.json() },
);
