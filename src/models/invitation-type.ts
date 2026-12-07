import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of behavior graph membership. For an organization account in the organization behavior
 * graph, the type is ORGANIZATION. For an account that was invited to a behavior graph, the type is
 * INVITATION.
 */
export const InvitationType = {
  Invitation: "INVITATION",
  Organization: "ORGANIZATION",
} as const;
export type InvitationType = (typeof InvitationType)[keyof typeof InvitationType] | (string & {});

export const invitationTypeSchema: EnumSchema<InvitationType> = s.enumOf<InvitationType>(InvitationType);
