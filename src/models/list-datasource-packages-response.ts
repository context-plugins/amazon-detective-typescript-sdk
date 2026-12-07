import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  datasourcePackageIngestDetailSchema,
  type DatasourcePackageIngestDetail,
} from "./datasource-package-ingest-detail.js";

export type ListDatasourcePackagesResponse = {
  /** Details on the data source packages active in the behavior graph. */
  datasourcePackages?: Record<string, DatasourcePackageIngestDetail>;
  /**
   * For requests to get the next page of results, the pagination token that was returned with the
   * previous set of results. The initial request does not include a pagination token.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listDatasourcePackagesResponseSchema: Schema<ListDatasourcePackagesResponse> =
  s.object<ListDatasourcePackagesResponse>(
    {
      datasourcePackages: s.optional(
        s.record(
          s.string(),
          s.lazy(() => datasourcePackageIngestDetailSchema),
        ),
      ),
      nextToken: s.optional(s.string()),
      _keysMap: {
        datasourcePackages: "DatasourcePackages",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
