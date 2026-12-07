import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { memberDetailSchema, type MemberDetail } from "./member-detail.js";
import { unprocessedAccountSchema, type UnprocessedAccount } from "./unprocessed-account.js";

export type GetMembersResponse = {
  /** The member account details that Detective is returning in response to the request. */
  memberDetails?: MemberDetail[];
  /**
   * The requested member accounts for which Detective was unable to return member details. For each
   * account, provides the reason why the request could not be processed.
   */
  unprocessedAccounts?: UnprocessedAccount[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getMembersResponseSchema: Schema<GetMembersResponse> = s.object<GetMembersResponse>(
  {
    memberDetails: s.optional(s.array(s.lazy(() => memberDetailSchema))),
    unprocessedAccounts: s.optional(s.array(s.lazy(() => unprocessedAccountSchema))),
    _keysMap: {
      memberDetails: "MemberDetails",
      unprocessedAccounts: "UnprocessedAccounts",
    },
  },
  { additionalProperties: s.json() },
);
