import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dateFilterSchema, type DateFilter } from "./date-filter.js";
import { stringFilterSchema, type StringFilter } from "./string-filter.js";

export type FilterCriteria = {
  severity?: StringFilter;
  status?: StringFilter;
  state?: StringFilter;
  entityArn?: StringFilter;
  createdTime?: DateFilter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const filterCriteriaSchema: Schema<FilterCriteria> = s.object<FilterCriteria>(
  {
    severity: s.optional(s.lazy(() => stringFilterSchema)),
    status: s.optional(s.lazy(() => stringFilterSchema)),
    state: s.optional(s.lazy(() => stringFilterSchema)),
    entityArn: s.optional(s.lazy(() => stringFilterSchema)),
    createdTime: s.optional(s.lazy(() => dateFilterSchema)),
    _keysMap: {
      severity: "Severity",
      status: "Status",
      state: "State",
      entityArn: "EntityArn",
      createdTime: "CreatedTime",
    },
  },
  { additionalProperties: s.json() },
);
