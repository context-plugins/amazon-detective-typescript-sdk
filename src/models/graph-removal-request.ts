import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GraphRemovalRequest = {
  /** The ARN of the behavior graph to disable. */
  graphArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const graphRemovalRequestSchema: Schema<GraphRemovalRequest> = s.object<GraphRemovalRequest>(
  {
    graphArn: s.string(),
    _keysMap: {
      graphArn: "GraphArn",
    },
  },
  { additionalProperties: s.json() },
);
