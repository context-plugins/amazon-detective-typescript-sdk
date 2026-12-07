import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { memberDetailSchema, type MemberDetail } from "./member-detail.js";

export type ListMembersResponse = {
  /**
   * The list of member accounts in the behavior graph. For invited accounts, the results include
   * member accounts that did not pass verification and member accounts that have not yet accepted
   * the invitation to the behavior graph. The results do not include member accounts that were
   * removed from the behavior graph. For the organization behavior graph, the results do not
   * include organization accounts that the Detective administrator account has not enabled as
   * member accounts.
   */
  memberDetails?: MemberDetail[];
  /**
   * If there are more member accounts remaining in the results, then use this pagination token to
   * request the next page of member accounts.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listMembersResponseSchema: Schema<ListMembersResponse> = s.object<ListMembersResponse>(
  {
    memberDetails: s.optional(s.array(s.lazy(() => memberDetailSchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      memberDetails: "MemberDetails",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
