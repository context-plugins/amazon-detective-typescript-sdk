import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Severity based on the likelihood and impact of the indicators of compromise discovered in the
 * investigation.
 */
export const SeverityInvestigationDetail = {
  Informational: "INFORMATIONAL",
  Low: "LOW",
  Medium: "MEDIUM",
  High: "HIGH",
  Critical: "CRITICAL",
} as const;
export type SeverityInvestigationDetail =
  | (typeof SeverityInvestigationDetail)[keyof typeof SeverityInvestigationDetail]
  | (string & {});

export const severityInvestigationDetailSchema: EnumSchema<SeverityInvestigationDetail> =
  s.enumOf<SeverityInvestigationDetail>(SeverityInvestigationDetail);
