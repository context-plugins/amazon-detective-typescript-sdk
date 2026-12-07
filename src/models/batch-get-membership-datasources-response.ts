import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { membershipDatasourcesSchema, type MembershipDatasources } from "./membership-datasources.js";
import { unprocessedGraphSchema, type UnprocessedGraph } from "./unprocessed-graph.js";

export type BatchGetMembershipDatasourcesResponse = {
  /** Details on the data source package history for an member of the behavior graph. */
  membershipDatasources?: MembershipDatasources[];
  /** Graphs that data source package information could not be retrieved for. */
  unprocessedGraphs?: UnprocessedGraph[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetMembershipDatasourcesResponseSchema: Schema<BatchGetMembershipDatasourcesResponse> =
  s.object<BatchGetMembershipDatasourcesResponse>(
    {
      membershipDatasources: s.optional(s.array(s.lazy(() => membershipDatasourcesSchema))),
      unprocessedGraphs: s.optional(s.array(s.lazy(() => unprocessedGraphSchema))),
      _keysMap: {
        membershipDatasources: "MembershipDatasources",
        unprocessedGraphs: "UnprocessedGraphs",
      },
    },
    { additionalProperties: s.json() },
  );
