import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StringFilter = {
  /** The string filter value. */
  value: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stringFilterSchema: Schema<StringFilter> = s.object<StringFilter>(
  {
    value: s.string(),
    _keysMap: {
      value: "Value",
    },
  },
  { additionalProperties: s.json() },
);
