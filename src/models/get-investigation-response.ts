import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { entityTypeSchema, type EntityType } from "./entity-type.js";
import { severitySchema, type Severity } from "./severity.js";
import { stateSchema, type State } from "./state.js";
import {
  statusAmazonDetectiveInvestigationsApiSchema,
  type StatusAmazonDetectiveInvestigationsApi,
} from "./status-amazon-detective-investigations-api.js";

export type GetInvestigationResponse = {
  /** The Amazon Resource Name (ARN) of the behavior graph. */
  graphArn?: string;
  /** The investigation ID of the investigation report. */
  investigationId?: string;
  /** The unique Amazon Resource Name (ARN). Detective supports IAM user ARNs and IAM role ARNs. */
  entityArn?: string;
  /**
   * Type of entity. For example, Amazon Web Services accounts, such as an IAM user and/or IAM role.
   */
  entityType?: EntityType;
  /** The creation time of the investigation report in UTC time stamp format. */
  createdTime?: Date;
  /**
   * The start date and time used to set the scope time within which you want to generate the
   * investigation report. The value is an UTC ISO8601 formatted string. For example,
   * 2021-08-18T16:35:56.284Z.
   */
  scopeStartTime?: Date;
  /**
   * The data and time when the investigation began. The value is an UTC ISO8601 formatted string.
   * For example, 2021-08-18T16:35:56.284Z.
   */
  scopeEndTime?: Date;
  /** The status based on the completion status of the investigation. */
  status?: StatusAmazonDetectiveInvestigationsApi;
  /**
   * The severity assigned is based on the likelihood and impact of the indicators of compromise
   * discovered in the investigation.
   */
  severity?: Severity;
  /**
   * The current state of the investigation. An archived investigation indicates that you have
   * completed reviewing the investigation.
   */
  state?: State;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getInvestigationResponseSchema: Schema<GetInvestigationResponse> =
  s.object<GetInvestigationResponse>(
    {
      graphArn: s.optional(s.string()),
      investigationId: s.optional(s.string()),
      entityArn: s.optional(s.string()),
      entityType: s.optional(s.lazy(() => entityTypeSchema)),
      createdTime: s.optional(s.dateTime()),
      scopeStartTime: s.optional(s.dateTime()),
      scopeEndTime: s.optional(s.dateTime()),
      status: s.optional(s.lazy(() => statusAmazonDetectiveInvestigationsApiSchema)),
      severity: s.optional(s.lazy(() => severitySchema)),
      state: s.optional(s.lazy(() => stateSchema)),
      _keysMap: {
        graphArn: "GraphArn",
        investigationId: "InvestigationId",
        entityArn: "EntityArn",
        entityType: "EntityType",
        createdTime: "CreatedTime",
        scopeStartTime: "ScopeStartTime",
        scopeEndTime: "ScopeEndTime",
        status: "Status",
        severity: "Severity",
        state: "State",
      },
    },
    { additionalProperties: s.json() },
  );
