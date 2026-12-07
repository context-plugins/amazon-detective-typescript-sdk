import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  datasourcePackageIngestStatesSchema,
  type DatasourcePackageIngestStates,
} from "./datasource-package-ingest-states.js";
import {
  datasourcePackageUsageInfoSchema,
  type DatasourcePackageUsageInfo,
} from "./datasource-package-usage-info.js";
import { disabledReasonSchema, type DisabledReason } from "./disabled-reason.js";
import { invitationTypeSchema, type InvitationType } from "./invitation-type.js";
import { statusSchema, type Status } from "./status.js";

export type MemberDetail = {
  /** The Amazon Web Services account identifier for the member account. */
  accountId?: string;
  /** The Amazon Web Services account root user email address for the member account. */
  emailAddress?: string;
  /** The ARN of the behavior graph. */
  graphArn?: string;
  /**
   * The Amazon Web Services account identifier of the administrator account for the behavior graph.
   */
  masterId?: string;
  /**
   * The Amazon Web Services account identifier of the administrator account for the behavior graph.
   */
  administratorId?: string;
  /**
   * The current membership status of the member account. The status can have one of the following
   * values: INVITED - For invited accounts only. Indicates that the member was sent an invitation
   * but has not yet responded. VERIFICATION_IN_PROGRESS - For invited accounts only, indicates that
   * Detective is verifying that the account identifier and email address provided for the member
   * account match. If they do match, then Detective sends the invitation. If the email address and
   * account identifier don't match, then the member cannot be added to the behavior graph. For
   * organization accounts in the organiza
   */
  status?: Status;
  /**
   * For member accounts with a status of ACCEPTED_BUT_DISABLED, the reason that the member account
   * is not enabled. The reason can have one of the following values: VOLUME_TOO_HIGH - Indicates
   * that adding the member account would cause the data volume for the behavior graph to be too
   * high. VOLUME_UNKNOWN - Indicates that Detective is unable to verify the data volume for the
   * member account. This is usually because the member account is not enrolled in Amazon GuardDuty.
   */
  disabledReason?: DisabledReason;
  /**
   * For invited accounts, the date and time that Detective sent the invitation to the account. The
   * value is an ISO8601 formatted string. For example, 2021-08-18T16:35:56.284Z.
   */
  invitedTime?: Date;
  /**
   * The date and time that the member account was last updated. The value is an ISO8601 formatted
   * string. For example, 2021-08-18T16:35:56.284Z.
   */
  updatedTime?: Date;
  /** The data volume in bytes per day for the member account. */
  volumeUsageInBytes?: number;
  /**
   * The data and time when the member account data volume was last updated. The value is an ISO8601
   * formatted string. For example, 2021-08-18T16:35:56.284Z.
   */
  volumeUsageUpdatedTime?: Date;
  /**
   * The member account data volume as a percentage of the maximum allowed data volume. 0 indicates
   * 0 percent, and 100 indicates 100 percent. Note that this is not the percentage of the behavior
   * graph data volume. For example, the data volume for the behavior graph is 80 GB per day. The
   * maximum data volume is 160 GB per day. If the data volume for the member account is 40 GB per
   * day, then PercentOfGraphUtilization is 25. It represents 25% of the maximum allowed data
   * volume.
   */
  percentOfGraphUtilization?: number;
  /**
   * The date and time when the graph utilization percentage was last updated. The value is an
   * ISO8601 formatted string. For example, 2021-08-18T16:35:56.284Z.
   */
  percentOfGraphUtilizationUpdatedTime?: Date;
  /**
   * The type of behavior graph membership. For an organization account in the organization behavior
   * graph, the type is ORGANIZATION. For an account that was invited to a behavior graph, the type
   * is INVITATION.
   */
  invitationType?: InvitationType;
  /** Details on the volume of usage for each data source package in a behavior graph. */
  volumeUsageByDatasourcePackage?: Record<string, DatasourcePackageUsageInfo>;
  /** The state of a data source package for the behavior graph. */
  datasourcePackageIngestStates?: Record<string, DatasourcePackageIngestStates>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const memberDetailSchema: Schema<MemberDetail> = s.object<MemberDetail>(
  {
    accountId: s.optional(s.string()),
    emailAddress: s.optional(s.string()),
    graphArn: s.optional(s.string()),
    masterId: s.optional(s.string()),
    administratorId: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusSchema)),
    disabledReason: s.optional(s.lazy(() => disabledReasonSchema)),
    invitedTime: s.optional(s.dateTime()),
    updatedTime: s.optional(s.dateTime()),
    volumeUsageInBytes: s.optional(s.int()),
    volumeUsageUpdatedTime: s.optional(s.dateTime()),
    percentOfGraphUtilization: s.optional(s.float64()),
    percentOfGraphUtilizationUpdatedTime: s.optional(s.dateTime()),
    invitationType: s.optional(s.lazy(() => invitationTypeSchema)),
    volumeUsageByDatasourcePackage: s.optional(
      s.record(
        s.string(),
        s.lazy(() => datasourcePackageUsageInfoSchema),
      ),
    ),
    datasourcePackageIngestStates: s.optional(
      s.record(
        s.string(),
        s.lazy(() => datasourcePackageIngestStatesSchema),
      ),
    ),
    _keysMap: {
      accountId: "AccountId",
      emailAddress: "EmailAddress",
      graphArn: "GraphArn",
      masterId: "MasterId",
      administratorId: "AdministratorId",
      status: "Status",
      disabledReason: "DisabledReason",
      invitedTime: "InvitedTime",
      updatedTime: "UpdatedTime",
      volumeUsageInBytes: "VolumeUsageInBytes",
      volumeUsageUpdatedTime: "VolumeUsageUpdatedTime",
      percentOfGraphUtilization: "PercentOfGraphUtilization",
      percentOfGraphUtilizationUpdatedTime: "PercentOfGraphUtilizationUpdatedTime",
      invitationType: "InvitationType",
      volumeUsageByDatasourcePackage: "VolumeUsageByDatasourcePackage",
      datasourcePackageIngestStates: "DatasourcePackageIngestStates",
    },
  },
  { additionalProperties: s.json() },
);
