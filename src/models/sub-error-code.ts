import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The error code associated with the access denied exception. */
export const SubErrorCode = {
  InvalidGraphArn: "INVALID_GRAPH_ARN",
  InvalidRequestBody: "INVALID_REQUEST_BODY",
  InternalError: "INTERNAL_ERROR",
} as const;
export type SubErrorCode = (typeof SubErrorCode)[keyof typeof SubErrorCode] | (string & {});

export const subErrorCodeSchema: EnumSchema<SubErrorCode> = s.enumOf<SubErrorCode>(SubErrorCode);
