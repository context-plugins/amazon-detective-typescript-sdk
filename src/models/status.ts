import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current membership status of the member account. The status can have one of the following
 * values: INVITED - For invited accounts only. Indicates that the member was sent an invitation but
 * has not yet responded. VERIFICATION_IN_PROGRESS - For invited accounts only, indicates that
 * Detective is verifying that the account identifier and email address provided for the member
 * account match. If they do match, then Detective sends the invitation. If the email address and
 * account identifier don't match, then the member cannot be added to the behavior graph. For
 * organization accounts in the organiza
 */
export const Status = {
  Invited: "INVITED",
  VerificationInProgress: "VERIFICATION_IN_PROGRESS",
  VerificationFailed: "VERIFICATION_FAILED",
  Enabled: "ENABLED",
  AcceptedButDisabled: "ACCEPTED_BUT_DISABLED",
} as const;
export type Status = (typeof Status)[keyof typeof Status] | (string & {});

export const statusSchema: EnumSchema<Status> = s.enumOf<Status>(Status);
