import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { datasourcePackageSchema, type DatasourcePackage } from "./datasource-package.js";

export type GraphDatasourcesUpdateRequest = {
  /** The ARN of the behavior graph. */
  graphArn: string;
  /** The data source package to start for the behavior graph. */
  datasourcePackages: DatasourcePackage[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const graphDatasourcesUpdateRequestSchema: Schema<GraphDatasourcesUpdateRequest> =
  s.object<GraphDatasourcesUpdateRequest>(
    {
      graphArn: s.string(),
      datasourcePackages: s.array(s.lazy(() => datasourcePackageSchema)),
      _keysMap: {
        graphArn: "GraphArn",
        datasourcePackages: "DatasourcePackages",
      },
    },
    { additionalProperties: s.json() },
  );
