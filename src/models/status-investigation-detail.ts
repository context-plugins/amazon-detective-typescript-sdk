import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Status based on the completion status of the investigation. */
export const StatusInvestigationDetail = {
  Running: "RUNNING",
  Failed: "FAILED",
  Successful: "SUCCESSFUL",
} as const;
export type StatusInvestigationDetail =
  | (typeof StatusInvestigationDetail)[keyof typeof StatusInvestigationDetail]
  | (string & {});

export const statusInvestigationDetailSchema: EnumSchema<StatusInvestigationDetail> =
  s.enumOf<StatusInvestigationDetail>(StatusInvestigationDetail);
