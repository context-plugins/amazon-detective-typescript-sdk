import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NewGeolocationDetail = {
  /** Location where the resource was accessed. */
  location?: string;
  /** IP address using which the resource was accessed. */
  ipAddress?: string;
  /** Checks if the geolocation is new for the entire account. */
  isNewForEntireAccount?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const newGeolocationDetailSchema: Schema<NewGeolocationDetail> = s.object<NewGeolocationDetail>(
  {
    location: s.optional(s.string()),
    ipAddress: s.optional(s.string()),
    isNewForEntireAccount: s.optional(s.boolean()),
    _keysMap: {
      location: "Location",
      ipAddress: "IpAddress",
      isNewForEntireAccount: "IsNewForEntireAccount",
    },
  },
  { additionalProperties: s.json() },
);
