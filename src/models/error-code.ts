import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The SDK default error code associated with the access denied exception. */
export const ErrorCode = {
  InvalidGraphArn: "INVALID_GRAPH_ARN",
  InvalidRequestBody: "INVALID_REQUEST_BODY",
  InternalError: "INTERNAL_ERROR",
} as const;
export type ErrorCode = (typeof ErrorCode)[keyof typeof ErrorCode] | (string & {});

export const errorCodeSchema: EnumSchema<ErrorCode> = s.enumOf<ErrorCode>(ErrorCode);
