import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GraphMembersRemovalRequest = {
  /** The ARN of the behavior graph to remove members from. */
  graphArn: string;
  /**
   * The list of Amazon Web Services account identifiers for the member accounts to remove from the
   * behavior graph. You can remove up to 50 member accounts at a time.
   */
  accountIds: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const graphMembersRemovalRequestSchema: Schema<GraphMembersRemovalRequest> =
  s.object<GraphMembersRemovalRequest>(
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
