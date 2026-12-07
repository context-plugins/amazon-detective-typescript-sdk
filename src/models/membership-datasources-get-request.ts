import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MembershipDatasourcesGetRequest = {
  /** The ARN of the behavior graph. */
  graphArns: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const membershipDatasourcesGetRequestSchema: Schema<MembershipDatasourcesGetRequest> =
  s.object<MembershipDatasourcesGetRequest>(
    {
      graphArns: s.array(s.string()),
      _keysMap: {
        graphArns: "GraphArns",
      },
    },
    { additionalProperties: s.json() },
  );
