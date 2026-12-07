import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { administratorSchema, type Administrator } from "./administrator.js";

export type ListOrganizationAdminAccountsResponse = {
  /** The list of Detective administrator accounts. */
  administrators?: Administrator[];
  /**
   * If there are more accounts remaining in the results, then this is the pagination token to use
   * to request the next page of accounts.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listOrganizationAdminAccountsResponseSchema: Schema<ListOrganizationAdminAccountsResponse> =
  s.object<ListOrganizationAdminAccountsResponse>(
    {
      administrators: s.optional(s.array(s.lazy(() => administratorSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        administrators: "Administrators",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
