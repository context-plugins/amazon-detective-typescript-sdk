import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const DatasourcePackageIngestStates = {
  Started: "STARTED",
  Stopped: "STOPPED",
  Disabled: "DISABLED",
} as const;
export type DatasourcePackageIngestStates =
  | (typeof DatasourcePackageIngestStates)[keyof typeof DatasourcePackageIngestStates]
  | (string & {});

export const datasourcePackageIngestStatesSchema: EnumSchema<DatasourcePackageIngestStates> =
  s.enumOf<DatasourcePackageIngestStates>(DatasourcePackageIngestStates);
