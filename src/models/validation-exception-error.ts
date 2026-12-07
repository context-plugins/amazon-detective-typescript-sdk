import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorCodeVariantYtrbxlSchema, type ErrorCodeVariantYtrbxl } from "./error-code-variant-ytrbxl.js";

export type ValidationExceptionError = {
  message?: string;
  /** The error code associated with the validation failure. */
  errorCode?: ErrorCodeVariantYtrbxl;
  /** An explanation of why validation failed. */
  errorCodeReason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const validationExceptionErrorSchema: Schema<ValidationExceptionError> =
  s.object<ValidationExceptionError>(
    {
      message: s.optional(s.string()),
      errorCode: s.optional(s.lazy(() => errorCodeVariantYtrbxlSchema)),
      errorCodeReason: s.optional(s.string()),
      _keysMap: {
        message: "Message",
        errorCode: "ErrorCode",
        errorCodeReason: "ErrorCodeReason",
      },
    },
    { additionalProperties: s.json() },
  );
