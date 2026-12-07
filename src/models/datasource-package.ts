import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const DatasourcePackage = {
  DetectiveCore: "DETECTIVE_CORE",
  EksAudit: "EKS_AUDIT",
  AsffSecurityhubFinding: "ASFF_SECURITYHUB_FINDING",
} as const;
export type DatasourcePackage = (typeof DatasourcePackage)[keyof typeof DatasourcePackage] | (string & {});

export const datasourcePackageSchema: EnumSchema<DatasourcePackage> =
  s.enumOf<DatasourcePackage>(DatasourcePackage);
