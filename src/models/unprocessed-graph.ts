import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UnprocessedGraph = {
  /** The ARN of the organization behavior graph. */
  graphArn?: string;
  /** The reason data source package information could not be processed for a behavior graph. */
  reason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const unprocessedGraphSchema: Schema<UnprocessedGraph> = s.object<UnprocessedGraph>(
  {
    graphArn: s.optional(s.string()),
    reason: s.optional(s.string()),
    _keysMap: {
      graphArn: "GraphArn",
      reason: "Reason",
    },
  },
  { additionalProperties: s.json() },
);
