import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { timestampForCollectionSchema, type TimestampForCollection } from "./timestamp-for-collection.js";

export type MembershipDatasources = {
  /** The account identifier of the Amazon Web Services account. */
  accountId?: string;
  /** The ARN of the organization behavior graph. */
  graphArn?: string;
  /** Details on when a data source package was added to a behavior graph. */
  datasourcePackageIngestHistory?: Record<string, TimestampForCollection>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const membershipDatasourcesSchema: Schema<MembershipDatasources> = s.object<MembershipDatasources>(
  {
    accountId: s.optional(s.string()),
    graphArn: s.optional(s.string()),
    datasourcePackageIngestHistory: s.optional(
      s.record(
        s.string(),
        s.lazy(() => timestampForCollectionSchema),
      ),
    ),
    _keysMap: {
      accountId: "AccountId",
      graphArn: "GraphArn",
      datasourcePackageIngestHistory: "DatasourcePackageIngestHistory",
    },
  },
  { additionalProperties: s.json() },
);
