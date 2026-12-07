import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Administrator = {
  /**
   * The Amazon Web Services account identifier of the Detective administrator account for the
   * organization.
   */
  accountId?: string;
  /** The ARN of the organization behavior graph. */
  graphArn?: string;
  /**
   * The date and time when the Detective administrator account was enabled. The value is an ISO8601
   * formatted string. For example, 2021-08-18T16:35:56.284Z.
   */
  delegationTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const administratorSchema: Schema<Administrator> = s.object<Administrator>(
  {
    accountId: s.optional(s.string()),
    graphArn: s.optional(s.string()),
    delegationTime: s.optional(s.dateTime()),
    _keysMap: {
      accountId: "AccountId",
      graphArn: "GraphArn",
      delegationTime: "DelegationTime",
    },
  },
  { additionalProperties: s.json() },
);
