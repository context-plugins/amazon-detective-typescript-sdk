import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { unprocessedAccountSchema, type UnprocessedAccount } from "./unprocessed-account.js";

export type DeleteMembersResponse = {
  /**
   * The list of Amazon Web Services account identifiers for the member accounts that Detective
   * successfully removed from the behavior graph.
   */
  accountIds?: string[];
  /**
   * The list of member accounts that Detective was not able to remove from the behavior graph. For
   * each member account, provides the reason that the deletion could not be processed.
   */
  unprocessedAccounts?: UnprocessedAccount[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteMembersResponseSchema: Schema<DeleteMembersResponse> = s.object<DeleteMembersResponse>(
  {
    accountIds: s.optional(s.array(s.string())),
    unprocessedAccounts: s.optional(s.array(s.lazy(() => unprocessedAccountSchema))),
    _keysMap: {
      accountIds: "AccountIds",
      unprocessedAccounts: "UnprocessedAccounts",
    },
  },
  { additionalProperties: s.json() },
);
