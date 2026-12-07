import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { memberDetailSchema, type MemberDetail } from "./member-detail.js";

export type ListInvitationsResponse = {
  /** The list of behavior graphs for which the member account has open or accepted invitations. */
  invitations?: MemberDetail[];
  /**
   * If there are more behavior graphs remaining in the results, then this is the pagination token
   * to use to request the next page of behavior graphs.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listInvitationsResponseSchema: Schema<ListInvitationsResponse> =
  s.object<ListInvitationsResponse>(
    {
      invitations: s.optional(s.array(s.lazy(() => memberDetailSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        invitations: "Invitations",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
