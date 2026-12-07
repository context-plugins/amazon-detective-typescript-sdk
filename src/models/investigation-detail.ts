import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  entityTypeInvestigationDetailSchema,
  type EntityTypeInvestigationDetail,
} from "./entity-type-investigation-detail.js";
import {
  severityInvestigationDetailSchema,
  type SeverityInvestigationDetail,
} from "./severity-investigation-detail.js";
import { stateVariantIuhtwmSchema, type StateVariantIuhtwm } from "./state-variant-iuhtwm.js";
import {
  statusInvestigationDetailSchema,
  type StatusInvestigationDetail,
} from "./status-investigation-detail.js";

export type InvestigationDetail = {
  /** The investigation ID of the investigation report. */
  investigationId?: string;
  /**
   * Severity based on the likelihood and impact of the indicators of compromise discovered in the
   * investigation.
   */
  severity?: SeverityInvestigationDetail;
  /** Status based on the completion status of the investigation. */
  status?: StatusInvestigationDetail;
  /**
   * The current state of the investigation. An archived investigation indicates you have completed
   * reviewing the investigation.
   */
  state?: StateVariantIuhtwm;
  /**
   * The time stamp of the creation time of the investigation report. The value is an UTC ISO8601
   * formatted string. For example, 2021-08-18T16:35:56.284Z.
   */
  createdTime?: Date;
  /** The unique Amazon Resource Name (ARN) of the IAM user and IAM role. */
  entityArn?: string;
  /** Type of entity. For example, Amazon Web Services accounts, such as IAM user and role. */
  entityType?: EntityTypeInvestigationDetail;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const investigationDetailSchema: Schema<InvestigationDetail> = s.object<InvestigationDetail>(
  {
    investigationId: s.optional(s.string()),
    severity: s.optional(s.lazy(() => severityInvestigationDetailSchema)),
    status: s.optional(s.lazy(() => statusInvestigationDetailSchema)),
    state: s.optional(s.lazy(() => stateVariantIuhtwmSchema)),
    createdTime: s.optional(s.dateTime()),
    entityArn: s.optional(s.string()),
    entityType: s.optional(s.lazy(() => entityTypeInvestigationDetailSchema)),
    _keysMap: {
      investigationId: "InvestigationId",
      severity: "Severity",
      status: "Status",
      state: "State",
      createdTime: "CreatedTime",
      entityArn: "EntityArn",
      entityType: "EntityType",
    },
  },
  { additionalProperties: s.json() },
);
