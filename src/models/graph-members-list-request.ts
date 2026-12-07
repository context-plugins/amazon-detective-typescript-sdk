import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GraphMembersListRequest = {
  /** The ARN of the behavior graph for which to retrieve the list of member accounts. */
  graphArn: string;
  /**
   * For requests to retrieve the next page of member account results, the pagination token that was
   * returned with the previous page of results. The initial request does not include a pagination
   * token.
   */
  nextToken?: string;
  /**
   * The maximum number of member accounts to include in the response. The total must be less than
   * the overall limit on the number of results to return, which is currently 200.
   */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const graphMembersListRequestSchema: Schema<GraphMembersListRequest> =
  s.object<GraphMembersListRequest>(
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
