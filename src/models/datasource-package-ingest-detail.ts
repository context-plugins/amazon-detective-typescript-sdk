import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  datasourcePackageIngestStateSchema,
  type DatasourcePackageIngestState,
} from "./datasource-package-ingest-state.js";
import { timestampForCollectionSchema, type TimestampForCollection } from "./timestamp-for-collection.js";

export type DatasourcePackageIngestDetail = {
  /** Details on which data source packages are ingested for a member account. */
  datasourcePackageIngestState?: DatasourcePackageIngestState;
  /** The date a data source package was enabled for this account */
  lastIngestStateChange?: Record<string, TimestampForCollection>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const datasourcePackageIngestDetailSchema: Schema<DatasourcePackageIngestDetail> =
  s.object<DatasourcePackageIngestDetail>(
    {
      datasourcePackageIngestState: s.optional(s.lazy(() => datasourcePackageIngestStateSchema)),
      lastIngestStateChange: s.optional(
        s.record(
          s.string(),
          s.lazy(() => timestampForCollectionSchema),
        ),
      ),
      _keysMap: {
        datasourcePackageIngestState: "DatasourcePackageIngestState",
        lastIngestStateChange: "LastIngestStateChange",
      },
    },
    { additionalProperties: s.json() },
  );
