import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RelatedFindingDetail = {
  /** The Amazon Resource Name (ARN) of the related finding. */
  arn?: string;
  /** The type of finding. */
  type?: string;
  /** The IP address of the finding. */
  ipAddress?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const relatedFindingDetailSchema: Schema<RelatedFindingDetail> = s.object<RelatedFindingDetail>(
  {
    arn: s.optional(s.string()),
    type: s.optional(s.string()),
    ipAddress: s.optional(s.string()),
    _keysMap: {
      arn: "Arn",
      type: "Type",
      ipAddress: "IpAddress",
    },
  },
  { additionalProperties: s.json() },
);
