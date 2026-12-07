import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Represents the Field attribute to sort investigations. */
export const Field = {
  Severity: "SEVERITY",
  Status: "STATUS",
  CreatedTime: "CREATED_TIME",
} as const;
export type Field = (typeof Field)[keyof typeof Field] | (string & {});

export const fieldSchema: EnumSchema<Field> = s.enumOf<Field>(Field);
