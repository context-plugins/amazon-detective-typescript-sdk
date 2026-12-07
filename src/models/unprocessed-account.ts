import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UnprocessedAccount = {
  /** The Amazon Web Services account identifier of the member account that was not processed. */
  accountId?: string;
  /** The reason that the member account request could not be processed. */
  reason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const unprocessedAccountSchema: Schema<UnprocessedAccount> = s.object<UnprocessedAccount>(
  {
    accountId: s.optional(s.string()),
    reason: s.optional(s.string()),
    _keysMap: {
      accountId: "AccountId",
      reason: "Reason",
    },
  },
  { additionalProperties: s.json() },
);
