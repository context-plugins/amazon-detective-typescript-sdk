import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InvestigationsStartInvestigationRequest = {
  /** The Amazon Resource Name (ARN) of the behavior graph. */
  graphArn: string;
  /** The unique Amazon Resource Name (ARN) of the IAM user and IAM role. */
  entityArn: string;
  /**
   * The data and time when the investigation began. The value is an UTC ISO8601 formatted string.
   * For example, 2021-08-18T16:35:56.284Z.
   */
  scopeStartTime: Date;
  /**
   * The data and time when the investigation ended. The value is an UTC ISO8601 formatted string.
   * For example, 2021-08-18T16:35:56.284Z.
   */
  scopeEndTime: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const investigationsStartInvestigationRequestSchema: Schema<InvestigationsStartInvestigationRequest> =
  s.object<InvestigationsStartInvestigationRequest>(
    {
      graphArn: s.string(),
      entityArn: s.string(),
      scopeStartTime: s.dateTime(),
      scopeEndTime: s.dateTime(),
      _keysMap: {
        graphArn: "GraphArn",
        entityArn: "EntityArn",
        scopeStartTime: "ScopeStartTime",
        scopeEndTime: "ScopeEndTime",
      },
    },
    { additionalProperties: s.json() },
  );
