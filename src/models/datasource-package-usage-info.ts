import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DatasourcePackageUsageInfo = {
  /** Total volume of data in bytes per day ingested for a given data source package. */
  volumeUsageInBytes?: number;
  /**
   * The data and time when the member account data volume was last updated. The value is an ISO8601
   * formatted string. For example, 2021-08-18T16:35:56.284Z.
   */
  volumeUsageUpdateTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const datasourcePackageUsageInfoSchema: Schema<DatasourcePackageUsageInfo> =
  s.object<DatasourcePackageUsageInfo>(
    {
      volumeUsageInBytes: s.optional(s.int()),
      volumeUsageUpdateTime: s.optional(s.dateTime()),
      _keysMap: {
        volumeUsageInBytes: "VolumeUsageInBytes",
        volumeUsageUpdateTime: "VolumeUsageUpdateTime",
      },
    },
    { additionalProperties: s.json() },
  );
