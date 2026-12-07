import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GraphsListRequest = {
  /**
   * For requests to get the next page of results, the pagination token that was returned with the
   * previous set of results. The initial request does not include a pagination token.
   */
  nextToken?: string;
  /**
   * The maximum number of graphs to return at a time. The total must be less than the overall limit
   * on the number of results to return, which is currently 200.
   */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const graphsListRequestSchema: Schema<GraphsListRequest> = s.object<GraphsListRequest>(
  {
    nextToken: s.optional(s.string()),
    maxResults: s.optional(s.int()),
    _keysMap: {
      nextToken: "NextToken",
      maxResults: "MaxResults",
    },
  },
  { additionalProperties: s.json() },
);
