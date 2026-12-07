import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The error code associated with the validation failure. */
export const ErrorCodeVariantYtrbxl = {
  InvalidGraphArn: "INVALID_GRAPH_ARN",
  InvalidRequestBody: "INVALID_REQUEST_BODY",
  InternalError: "INTERNAL_ERROR",
} as const;
export type ErrorCodeVariantYtrbxl =
  | (typeof ErrorCodeVariantYtrbxl)[keyof typeof ErrorCodeVariantYtrbxl]
  | (string & {});

export const errorCodeVariantYtrbxlSchema: EnumSchema<ErrorCodeVariantYtrbxl> =
  s.enumOf<ErrorCodeVariantYtrbxl>(ErrorCodeVariantYtrbxl);
