import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Account = {
  /** The account identifier of the Amazon Web Services account. */
  accountId: string;
  /**
   * The Amazon Web Services account root user email address for the Amazon Web Services account.
   */
  emailAddress: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountSchema: Schema<Account> = s.object<Account>(
  {
    accountId: s.string(),
    emailAddress: s.string(),
    _keysMap: {
      accountId: "AccountId",
      emailAddress: "EmailAddress",
    },
  },
  { additionalProperties: s.json() },
);
