import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GraphMembersGetRequest = {
  /** The ARN of the behavior graph for which to request the member details. */
  graphArn: string;
  /**
   * The list of Amazon Web Services account identifiers for the member account for which to return
   * member details. You can request details for up to 50 member accounts at a time. You cannot use
   * GetMembers to retrieve information about member accounts that were removed from the behavior
   * graph.
   */
  accountIds: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const graphMembersGetRequestSchema: Schema<GraphMembersGetRequest> = s.object<GraphMembersGetRequest>(
  {
    graphArn: s.string(),
    accountIds: s.array(s.string()),
    _keysMap: {
      graphArn: "GraphArn",
      accountIds: "AccountIds",
    },
  },
  { additionalProperties: s.json() },
);
