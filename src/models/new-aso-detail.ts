import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NewAsoDetail = {
  /** Details about the new Autonomous System Organization (ASO). */
  aso?: string;
  /** Checks if the Autonomous System Organization (ASO) is new for the entire account. */
  isNewForEntireAccount?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const newAsoDetailSchema: Schema<NewAsoDetail> = s.object<NewAsoDetail>(
  {
    aso: s.optional(s.string()),
    isNewForEntireAccount: s.optional(s.boolean()),
    _keysMap: {
      aso: "Aso",
      isNewForEntireAccount: "IsNewForEntireAccount",
    },
  },
  { additionalProperties: s.json() },
);
