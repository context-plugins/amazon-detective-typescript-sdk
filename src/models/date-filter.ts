import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DateFilter = {
  /**
   * A timestamp representing the start of the time period from when data is filtered, including the
   * start date.
   */
  startInclusive: Date;
  /**
   * A timestamp representing the end date of the time period until when data is filtered, including
   * the end date.
   */
  endInclusive: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dateFilterSchema: Schema<DateFilter> = s.object<DateFilter>(
  {
    startInclusive: s.dateTime(),
    endInclusive: s.dateTime(),
    _keysMap: {
      startInclusive: "StartInclusive",
      endInclusive: "EndInclusive",
    },
  },
  { additionalProperties: s.json() },
);
