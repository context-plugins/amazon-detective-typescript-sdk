import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fieldSchema, type Field } from "./field.js";
import { sortOrderSchema, type SortOrder } from "./sort-order.js";

export type SortCriteria = {
  /** Represents the Field attribute to sort investigations. */
  field?: Field;
  /** The order by which the sorted findings are displayed. */
  sortOrder?: SortOrder;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sortCriteriaSchema: Schema<SortCriteria> = s.object<SortCriteria>(
  {
    field: s.optional(s.lazy(() => fieldSchema)),
    sortOrder: s.optional(s.lazy(() => sortOrderSchema)),
    _keysMap: {
      field: "Field",
      sortOrder: "SortOrder",
    },
  },
  { additionalProperties: s.json() },
);
