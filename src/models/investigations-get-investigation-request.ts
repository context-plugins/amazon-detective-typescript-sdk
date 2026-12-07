import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InvestigationsGetInvestigationRequest = {
  /** The Amazon Resource Name (ARN) of the behavior graph. */
  graphArn: string;
  /** The investigation ID of the investigation report. */
  investigationId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const investigationsGetInvestigationRequestSchema: Schema<InvestigationsGetInvestigationRequest> =
  s.object<InvestigationsGetInvestigationRequest>(
    {
      graphArn: s.string(),
      investigationId: s.string(),
      _keysMap: {
        graphArn: "GraphArn",
        investigationId: "InvestigationId",
      },
    },
    { additionalProperties: s.json() },
  );
