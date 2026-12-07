import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { indicatorSchema, type Indicator } from "./indicator.js";

export type ListIndicatorsResponse = {
  /** The Amazon Resource Name (ARN) of the behavior graph. */
  graphArn?: string;
  /** The investigation ID of the investigation report. */
  investigationId?: string;
  /**
   * Lists if there are more results available. The value of nextToken is a unique pagination token
   * for each page. Repeat the call using the returned token to retrieve the next page. Keep all
   * other arguments unchanged. Each pagination token expires after 24 hours. Using an expired
   * pagination token will return a Validation Exception error.
   */
  nextToken?: string;
  /** Lists the indicators of compromise. */
  indicators?: Indicator[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listIndicatorsResponseSchema: Schema<ListIndicatorsResponse> = s.object<ListIndicatorsResponse>(
  {
    graphArn: s.optional(s.string()),
    investigationId: s.optional(s.string()),
    nextToken: s.optional(s.string()),
    indicators: s.optional(s.array(s.lazy(() => indicatorSchema))),
    _keysMap: {
      graphArn: "GraphArn",
      investigationId: "InvestigationId",
      nextToken: "NextToken",
      indicators: "Indicators",
    },
  },
  { additionalProperties: s.json() },
);
