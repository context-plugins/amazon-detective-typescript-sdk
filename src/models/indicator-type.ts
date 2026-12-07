import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of indicator. */
export const IndicatorType = {
  TtpObserved: "TTP_OBSERVED",
  ImpossibleTravel: "IMPOSSIBLE_TRAVEL",
  FlaggedIpAddress: "FLAGGED_IP_ADDRESS",
  NewGeolocation: "NEW_GEOLOCATION",
  NewAso: "NEW_ASO",
  NewUserAgent: "NEW_USER_AGENT",
  RelatedFinding: "RELATED_FINDING",
  RelatedFindingGroup: "RELATED_FINDING_GROUP",
} as const;
export type IndicatorType = (typeof IndicatorType)[keyof typeof IndicatorType] | (string & {});

export const indicatorTypeSchema: EnumSchema<IndicatorType> = s.enumOf<IndicatorType>(IndicatorType);
