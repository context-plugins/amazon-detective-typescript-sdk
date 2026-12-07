import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { graphSchema, type Graph } from "./graph.js";

export type ListGraphsResponse = {
  /** A list of behavior graphs that the account is an administrator account for. */
  graphList?: Graph[];
  /**
   * If there are more behavior graphs remaining in the results, then this is the pagination token
   * to use to request the next page of behavior graphs.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listGraphsResponseSchema: Schema<ListGraphsResponse> = s.object<ListGraphsResponse>(
  {
    graphList: s.optional(s.array(s.lazy(() => graphSchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      graphList: "GraphList",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
