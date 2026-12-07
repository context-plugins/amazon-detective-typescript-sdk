import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stateVariantIuhtwmSchema, type StateVariantIuhtwm } from "./state-variant-iuhtwm.js";

export type InvestigationsUpdateInvestigationStateRequest = {
  /** The Amazon Resource Name (ARN) of the behavior graph. */
  graphArn: string;
  /** The investigation ID of the investigation report. */
  investigationId: string;
  /**
   * The current state of the investigation. An archived investigation indicates you have completed
   * reviewing the investigation.
   */
  state: StateVariantIuhtwm;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const investigationsUpdateInvestigationStateRequestSchema: Schema<InvestigationsUpdateInvestigationStateRequest> =
  s.object<InvestigationsUpdateInvestigationStateRequest>(
    {
      graphArn: s.string(),
      investigationId: s.string(),
      state: stateVariantIuhtwmSchema,
      _keysMap: {
        graphArn: "GraphArn",
        investigationId: "InvestigationId",
        state: "State",
      },
    },
    { additionalProperties: s.json() },
  );
