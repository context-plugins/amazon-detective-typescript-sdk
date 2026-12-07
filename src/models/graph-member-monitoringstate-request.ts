import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GraphMemberMonitoringstateRequest = {
  /** The ARN of the behavior graph. */
  graphArn: string;
  /**
   * The account ID of the member account to try to enable. The account must be an invited member
   * account with a status of ACCEPTED_BUT_DISABLED.
   */
  accountId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const graphMemberMonitoringstateRequestSchema: Schema<GraphMemberMonitoringstateRequest> =
  s.object<GraphMemberMonitoringstateRequest>(
    {
      graphArn: s.string(),
      accountId: s.string(),
      _keysMap: {
        graphArn: "GraphArn",
        accountId: "AccountId",
      },
    },
    { additionalProperties: s.json() },
  );
