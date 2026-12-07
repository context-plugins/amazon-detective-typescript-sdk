import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MembershipRemovalRequest = {
  /**
   * The ARN of the behavior graph to remove the member account from. The member account's member
   * status in the behavior graph must be ENABLED.
   */
  graphArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const membershipRemovalRequestSchema: Schema<MembershipRemovalRequest> =
  s.object<MembershipRemovalRequest>(
    {
      graphArn: s.string(),
      _keysMap: {
        graphArn: "GraphArn",
      },
    },
    { additionalProperties: s.json() },
  );
