import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Type of entity. For example, Amazon Web Services accounts, such as an IAM user and/or IAM role.
 */
export const EntityType = {
  IamRole: "IAM_ROLE",
  IamUser: "IAM_USER",
} as const;
export type EntityType = (typeof EntityType)[keyof typeof EntityType] | (string & {});

export const entityTypeSchema: EnumSchema<EntityType> = s.enumOf<EntityType>(EntityType);
