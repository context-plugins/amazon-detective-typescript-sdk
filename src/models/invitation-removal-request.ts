import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InvitationRemovalRequest = {
  /**
   * The ARN of the behavior graph to reject the invitation to. The member account's current member
   * status in the behavior graph must be INVITED.
   */
  graphArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invitationRemovalRequestSchema: Schema<InvitationRemovalRequest> =
  s.object<InvitationRemovalRequest>(
    {
      graphArn: s.string(),
      _keysMap: {
        graphArn: "GraphArn",
      },
    },
    { additionalProperties: s.json() },
  );
