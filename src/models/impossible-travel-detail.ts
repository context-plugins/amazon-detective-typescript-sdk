import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ImpossibleTravelDetail = {
  /** IP address where the resource was first used in the impossible travel. */
  startingIpAddress?: string;
  /** IP address where the resource was last used in the impossible travel. */
  endingIpAddress?: string;
  /** Location where the resource was first used in the impossible travel. */
  startingLocation?: string;
  /** Location where the resource was last used in the impossible travel. */
  endingLocation?: string;
  /** Returns the time difference between the first and last timestamp the resource was used. */
  hourlyTimeDelta?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const impossibleTravelDetailSchema: Schema<ImpossibleTravelDetail> = s.object<ImpossibleTravelDetail>(
  {
    startingIpAddress: s.optional(s.string()),
    endingIpAddress: s.optional(s.string()),
    startingLocation: s.optional(s.string()),
    endingLocation: s.optional(s.string()),
    hourlyTimeDelta: s.optional(s.int()),
    _keysMap: {
      startingIpAddress: "StartingIpAddress",
      endingIpAddress: "EndingIpAddress",
      startingLocation: "StartingLocation",
      endingLocation: "EndingLocation",
      hourlyTimeDelta: "HourlyTimeDelta",
    },
  },
  { additionalProperties: s.json() },
);
