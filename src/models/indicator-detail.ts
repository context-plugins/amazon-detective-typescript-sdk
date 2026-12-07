import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { flaggedIpAddressDetailSchema, type FlaggedIpAddressDetail } from "./flagged-ip-address-detail.js";
import { impossibleTravelDetailSchema, type ImpossibleTravelDetail } from "./impossible-travel-detail.js";
import { newAsoDetailSchema, type NewAsoDetail } from "./new-aso-detail.js";
import { newGeolocationDetailSchema, type NewGeolocationDetail } from "./new-geolocation-detail.js";
import { newUserAgentDetailSchema, type NewUserAgentDetail } from "./new-user-agent-detail.js";
import { relatedFindingDetailSchema, type RelatedFindingDetail } from "./related-finding-detail.js";
import {
  relatedFindingGroupDetailSchema,
  type RelatedFindingGroupDetail,
} from "./related-finding-group-detail.js";
import { ttPsObservedDetailSchema, type TtPsObservedDetail } from "./tt-ps-observed-detail.js";

export type IndicatorDetail = {
  ttPsObservedDetail?: TtPsObservedDetail;
  impossibleTravelDetail?: ImpossibleTravelDetail;
  flaggedIpAddressDetail?: FlaggedIpAddressDetail;
  newGeolocationDetail?: NewGeolocationDetail;
  newAsoDetail?: NewAsoDetail;
  newUserAgentDetail?: NewUserAgentDetail;
  relatedFindingDetail?: RelatedFindingDetail;
  relatedFindingGroupDetail?: RelatedFindingGroupDetail;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const indicatorDetailSchema: Schema<IndicatorDetail> = s.object<IndicatorDetail>(
  {
    ttPsObservedDetail: s.optional(s.lazy(() => ttPsObservedDetailSchema)),
    impossibleTravelDetail: s.optional(s.lazy(() => impossibleTravelDetailSchema)),
    flaggedIpAddressDetail: s.optional(s.lazy(() => flaggedIpAddressDetailSchema)),
    newGeolocationDetail: s.optional(s.lazy(() => newGeolocationDetailSchema)),
    newAsoDetail: s.optional(s.lazy(() => newAsoDetailSchema)),
    newUserAgentDetail: s.optional(s.lazy(() => newUserAgentDetailSchema)),
    relatedFindingDetail: s.optional(s.lazy(() => relatedFindingDetailSchema)),
    relatedFindingGroupDetail: s.optional(s.lazy(() => relatedFindingGroupDetailSchema)),
    _keysMap: {
      ttPsObservedDetail: "TTPsObservedDetail",
      impossibleTravelDetail: "ImpossibleTravelDetail",
      flaggedIpAddressDetail: "FlaggedIpAddressDetail",
      newGeolocationDetail: "NewGeolocationDetail",
      newAsoDetail: "NewAsoDetail",
      newUserAgentDetail: "NewUserAgentDetail",
      relatedFindingDetail: "RelatedFindingDetail",
      relatedFindingGroupDetail: "RelatedFindingGroupDetail",
    },
  },
  { additionalProperties: s.json() },
);
