import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Details on which data source packages are ingested for a member account. */
export const DatasourcePackageIngestState = {
  Started: "STARTED",
  Stopped: "STOPPED",
  Disabled: "DISABLED",
} as const;
export type DatasourcePackageIngestState =
  | (typeof DatasourcePackageIngestState)[keyof typeof DatasourcePackageIngestState]
  | (string & {});

export const datasourcePackageIngestStateSchema: EnumSchema<DatasourcePackageIngestState> =
  s.enumOf<DatasourcePackageIngestState>(DatasourcePackageIngestState);
