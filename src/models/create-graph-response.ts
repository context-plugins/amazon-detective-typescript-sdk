import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateGraphResponse = {
  /** The ARN of the new behavior graph. */
  graphArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createGraphResponseSchema: Schema<CreateGraphResponse> = s.object<CreateGraphResponse>(
  {
    graphArn: s.optional(s.string()),
    _keysMap: {
      graphArn: "GraphArn",
    },
  },
  { additionalProperties: s.json() },
);
