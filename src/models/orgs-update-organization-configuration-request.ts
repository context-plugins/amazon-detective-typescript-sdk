import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OrgsUpdateOrganizationConfigurationRequest = {
  /** The ARN of the organization behavior graph. */
  graphArn: string;
  /**
   * Indicates whether to automatically enable new organization accounts as member accounts in the
   * organization behavior graph.
   */
  autoEnable?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const orgsUpdateOrganizationConfigurationRequestSchema: Schema<OrgsUpdateOrganizationConfigurationRequest> =
  s.object<OrgsUpdateOrganizationConfigurationRequest>(
    {
      graphArn: s.string(),
      autoEnable: s.optional(s.boolean()),
      _keysMap: {
        graphArn: "GraphArn",
        autoEnable: "AutoEnable",
      },
    },
    { additionalProperties: s.json() },
  );
