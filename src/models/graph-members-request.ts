import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accountSchema, type Account } from "./account.js";

export type GraphMembersRequest = {
  /** The ARN of the behavior graph. */
  graphArn: string;
  /**
   * Customized message text to include in the invitation email message to the invited member
   * accounts.
   */
  message?: string;
  /**
   * if set to true, then the invited accounts do not receive email notifications. By default, this
   * is set to false, and the invited accounts receive email notifications. Organization accounts in
   * the organization behavior graph do not receive email notifications.
   */
  disableEmailNotification?: boolean;
  /**
   * The list of Amazon Web Services accounts to invite or to enable. You can invite or enable up to
   * 50 accounts at a time. For each invited account, the account list contains the account
   * identifier and the Amazon Web Services account root user email address. For organization
   * accounts in the organization behavior graph, the email address is not required.
   */
  accounts: Account[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const graphMembersRequestSchema: Schema<GraphMembersRequest> = s.object<GraphMembersRequest>(
  {
    graphArn: s.string(),
    message: s.optional(s.string()),
    disableEmailNotification: s.optional(s.boolean()),
    accounts: s.array(s.lazy(() => accountSchema)),
    _keysMap: {
      graphArn: "GraphArn",
      message: "Message",
      disableEmailNotification: "DisableEmailNotification",
      accounts: "Accounts",
    },
  },
  { additionalProperties: s.json() },
);
