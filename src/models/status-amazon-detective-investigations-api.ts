import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status based on the completion status of the investigation. */
export const StatusAmazonDetectiveInvestigationsApi = {
  Running: "RUNNING",
  Failed: "FAILED",
  Successful: "SUCCESSFUL",
} as const;
export type StatusAmazonDetectiveInvestigationsApi =
  | (typeof StatusAmazonDetectiveInvestigationsApi)[keyof typeof StatusAmazonDetectiveInvestigationsApi]
  | (string & {});

export const statusAmazonDetectiveInvestigationsApiSchema: EnumSchema<StatusAmazonDetectiveInvestigationsApi> =
  s.enumOf<StatusAmazonDetectiveInvestigationsApi>(StatusAmazonDetectiveInvestigationsApi);
