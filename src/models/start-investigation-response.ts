import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartInvestigationResponse = {
  /** The investigation ID of the investigation report. */
  investigationId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startInvestigationResponseSchema: Schema<StartInvestigationResponse> =
  s.object<StartInvestigationResponse>(
    {
      investigationId: s.optional(s.string()),
      _keysMap: {
        investigationId: "InvestigationId",
      },
    },
    { additionalProperties: s.json() },
  );
