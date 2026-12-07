import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorCodeSchema, type ErrorCode } from "./error-code.js";
import { subErrorCodeSchema, type SubErrorCode } from "./sub-error-code.js";

export type AccessDeniedExceptionError = {
  message?: string;
  /** The SDK default error code associated with the access denied exception. */
  errorCode?: ErrorCode;
  /** The SDK default explanation of why access was denied. */
  errorCodeReason?: string;
  /** The error code associated with the access denied exception. */
  subErrorCode?: SubErrorCode;
  /** An explanation of why access was denied. */
  subErrorCodeReason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accessDeniedExceptionErrorSchema: Schema<AccessDeniedExceptionError> =
  s.object<AccessDeniedExceptionError>(
    {
      message: s.optional(s.string()),
      errorCode: s.optional(s.lazy(() => errorCodeSchema)),
      errorCodeReason: s.optional(s.string()),
      subErrorCode: s.optional(s.lazy(() => subErrorCodeSchema)),
      subErrorCodeReason: s.optional(s.string()),
      _keysMap: {
        message: "Message",
        errorCode: "ErrorCode",
        errorCodeReason: "ErrorCodeReason",
        subErrorCode: "SubErrorCode",
        subErrorCodeReason: "SubErrorCodeReason",
      },
    },
    { additionalProperties: s.json() },
  );
