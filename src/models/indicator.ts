import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { indicatorDetailSchema, type IndicatorDetail } from "./indicator-detail.js";
import { indicatorTypeSchema, type IndicatorType } from "./indicator-type.js";

export type Indicator = {
  /** The type of indicator. */
  indicatorType?: IndicatorType;
  indicatorDetail?: IndicatorDetail;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const indicatorSchema: Schema<Indicator> = s.object<Indicator>(
  {
    indicatorType: s.optional(s.lazy(() => indicatorTypeSchema)),
    indicatorDetail: s.optional(s.lazy(() => indicatorDetailSchema)),
    _keysMap: {
      indicatorType: "IndicatorType",
      indicatorDetail: "IndicatorDetail",
    },
  },
  { additionalProperties: s.json() },
);
