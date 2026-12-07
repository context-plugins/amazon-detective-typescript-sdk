import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InvitationRequest = {
  /**
   * The ARN of the behavior graph that the member account is accepting the invitation for. The
   * member account status in the behavior graph must be INVITED.
   */
  graphArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invitationRequestSchema: Schema<InvitationRequest> = s.object<InvitationRequest>(
  {
    graphArn: s.string(),
    _keysMap: {
      graphArn: "GraphArn",
    },
  },
  { additionalProperties: s.json() },
);
