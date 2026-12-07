import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OrgsDescribeOrganizationConfigurationRequest = {
  /** The ARN of the organization behavior graph. */
  graphArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const orgsDescribeOrganizationConfigurationRequestSchema: Schema<OrgsDescribeOrganizationConfigurationRequest> =
  s.object<OrgsDescribeOrganizationConfigurationRequest>(
    {
      graphArn: s.string(),
      _keysMap: {
        graphArn: "GraphArn",
      },
    },
    { additionalProperties: s.json() },
  );
