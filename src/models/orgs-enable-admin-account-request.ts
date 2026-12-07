import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OrgsEnableAdminAccountRequest = {
  /**
   * The Amazon Web Services account identifier of the account to designate as the Detective
   * administrator account for the organization.
   */
  accountId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const orgsEnableAdminAccountRequestSchema: Schema<OrgsEnableAdminAccountRequest> =
  s.object<OrgsEnableAdminAccountRequest>(
    {
      accountId: s.string(),
      _keysMap: {
        accountId: "AccountId",
      },
    },
    { additionalProperties: s.json() },
  );
