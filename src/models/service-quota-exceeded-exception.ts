import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ServiceQuotaExceededException = {
  message?: string;
  /** The type of resource that has exceeded the service quota. */
  resources?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceQuotaExceededExceptionSchema: Schema<ServiceQuotaExceededException> =
  s.object<ServiceQuotaExceededException>(
    {
      message: s.optional(s.string()),
      resources: s.optional(s.array(s.string())),
      _keysMap: {
        message: "Message",
        resources: "Resources",
      },
    },
    { additionalProperties: s.json() },
  );
