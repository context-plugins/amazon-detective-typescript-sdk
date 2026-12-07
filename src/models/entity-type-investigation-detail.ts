import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Type of entity. For example, Amazon Web Services accounts, such as IAM user and role. */
export const EntityTypeInvestigationDetail = {
  IamRole: "IAM_ROLE",
  IamUser: "IAM_USER",
} as const;
export type EntityTypeInvestigationDetail =
  | (typeof EntityTypeInvestigationDetail)[keyof typeof EntityTypeInvestigationDetail]
  | (string & {});

export const entityTypeInvestigationDetailSchema: EnumSchema<EntityTypeInvestigationDetail> =
  s.enumOf<EntityTypeInvestigationDetail>(EntityTypeInvestigationDetail);
