import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TagsRequest = {
  /**
   * The tags to assign to the behavior graph. You can add up to 50 tags. For each tag, you provide
   * the tag key and the tag value. Each tag key can contain up to 128 characters. Each tag value
   * can contain up to 256 characters.
   */
  tags: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tagsRequestSchema: Schema<TagsRequest> = s.object<TagsRequest>(
  {
    tags: s.record(s.string(), s.string()),
    _keysMap: {
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
