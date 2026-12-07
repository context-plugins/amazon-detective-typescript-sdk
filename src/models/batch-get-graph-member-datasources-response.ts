import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { membershipDatasourcesSchema, type MembershipDatasources } from "./membership-datasources.js";
import { unprocessedAccountSchema, type UnprocessedAccount } from "./unprocessed-account.js";

export type BatchGetGraphMemberDatasourcesResponse = {
  /** Details on the status of data source packages for members of the behavior graph. */
  memberDatasources?: MembershipDatasources[];
  /** Accounts that data source package information could not be retrieved for. */
  unprocessedAccounts?: UnprocessedAccount[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetGraphMemberDatasourcesResponseSchema: Schema<BatchGetGraphMemberDatasourcesResponse> =
  s.object<BatchGetGraphMemberDatasourcesResponse>(
    {
      memberDatasources: s.optional(s.array(s.lazy(() => membershipDatasourcesSchema))),
      unprocessedAccounts: s.optional(s.array(s.lazy(() => unprocessedAccountSchema))),
      _keysMap: {
        memberDatasources: "MemberDatasources",
        unprocessedAccounts: "UnprocessedAccounts",
      },
    },
    { additionalProperties: s.json() },
  );
