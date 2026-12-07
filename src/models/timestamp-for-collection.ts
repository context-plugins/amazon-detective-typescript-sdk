import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TimestampForCollection = {
  /**
   * The data and time when data collection began for a source package. The value is an ISO8601
   * formatted string. For example, 2021-08-18T16:35:56.284Z.
   */
  timestamp?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const timestampForCollectionSchema: Schema<TimestampForCollection> = s.object<TimestampForCollection>(
  {
    timestamp: s.optional(s.dateTime()),
    _keysMap: {
      timestamp: "Timestamp",
    },
  },
  { additionalProperties: s.json() },
);
