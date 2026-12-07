import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GraphDatasourcesGetRequest = {
  /** The ARN of the behavior graph. */
  graphArn: string;
  /** The list of Amazon Web Services accounts to get data source package information on. */
  accountIds: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const graphDatasourcesGetRequestSchema: Schema<GraphDatasourcesGetRequest> =
  s.object<GraphDatasourcesGetRequest>(
    {
      graphArn: s.string(),
      accountIds: s.array(s.string()),
      _keysMap: {
        graphArn: "GraphArn",
        accountIds: "AccountIds",
      },
    },
    { additionalProperties: s.json() },
  );
