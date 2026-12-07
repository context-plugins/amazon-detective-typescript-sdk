import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { memberDetailSchema, type MemberDetail } from "./member-detail.js";
import { unprocessedAccountSchema, type UnprocessedAccount } from "./unprocessed-account.js";

export type CreateMembersResponse = {
  /**
   * The set of member account invitation or enablement requests that Detective was able to process.
   * This includes accounts that are being verified, that failed verification, and that passed
   * verification and are being sent an invitation or are being enabled.
   */
  members?: MemberDetail[];
  /**
   * The list of accounts for which Detective was unable to process the invitation or enablement
   * request. For each account, the list provides the reason why the request could not be processed.
   * The list includes accounts that are already member accounts in the behavior graph.
   */
  unprocessedAccounts?: UnprocessedAccount[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createMembersResponseSchema: Schema<CreateMembersResponse> = s.object<CreateMembersResponse>(
  {
    members: s.optional(s.array(s.lazy(() => memberDetailSchema))),
    unprocessedAccounts: s.optional(s.array(s.lazy(() => unprocessedAccountSchema))),
    _keysMap: {
      members: "Members",
      unprocessedAccounts: "UnprocessedAccounts",
    },
  },
  { additionalProperties: s.json() },
);
