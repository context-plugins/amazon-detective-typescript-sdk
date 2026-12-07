import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { investigationDetailSchema, type InvestigationDetail } from "./investigation-detail.js";

export type ListInvestigationsResponse = {
  /** Lists the summary of uncommon behavior or malicious activity which indicates a compromise. */
  investigationDetails?: InvestigationDetail[];
  /**
   * Lists if there are more results available. The value of nextToken is a unique pagination token
   * for each page. Repeat the call using the returned token to retrieve the next page. Keep all
   * other arguments unchanged. Each pagination token expires after 24 hours.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listInvestigationsResponseSchema: Schema<ListInvestigationsResponse> =
  s.object<ListInvestigationsResponse>(
    {
      investigationDetails: s.optional(s.array(s.lazy(() => investigationDetailSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        investigationDetails: "InvestigationDetails",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
