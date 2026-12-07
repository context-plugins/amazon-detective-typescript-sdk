import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GraphDatasourcesListRequest = {
  /** The ARN of the behavior graph. */
  graphArn: string;
  /**
   * For requests to get the next page of results, the pagination token that was returned with the
   * previous set of results. The initial request does not include a pagination token.
   */
  nextToken?: string;
  /** The maximum number of results to return. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const graphDatasourcesListRequestSchema: Schema<GraphDatasourcesListRequest> =
  s.object<GraphDatasourcesListRequest>(
    {
      graphArn: s.string(),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      _keysMap: {
        graphArn: "GraphArn",
        nextToken: "NextToken",
        maxResults: "MaxResults",
      },
    },
    { additionalProperties: s.json() },
  );
