import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeOrganizationConfigurationResponse = {
  /**
   * Indicates whether to automatically enable new organization accounts as member accounts in the
   * organization behavior graph.
   */
  autoEnable?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeOrganizationConfigurationResponseSchema: Schema<DescribeOrganizationConfigurationResponse> =
  s.object<DescribeOrganizationConfigurationResponse>(
    {
      autoEnable: s.optional(s.boolean()),
      _keysMap: {
        autoEnable: "AutoEnable",
      },
    },
    { additionalProperties: s.json() },
  );
