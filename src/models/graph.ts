import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Graph = {
  /** The ARN of the behavior graph. */
  arn?: string;
  /**
   * The date and time that the behavior graph was created. The value is an ISO8601 formatted
   * string. For example, 2021-08-18T16:35:56.284Z.
   */
  createdTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const graphSchema: Schema<Graph> = s.object<Graph>(
  {
    arn: s.optional(s.string()),
    createdTime: s.optional(s.dateTime()),
    _keysMap: {
      arn: "Arn",
      createdTime: "CreatedTime",
    },
  },
  { additionalProperties: s.json() },
);
