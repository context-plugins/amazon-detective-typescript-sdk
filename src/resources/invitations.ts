import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  accessDeniedExceptionSchema,
  type AccessDeniedException,
} from "../models/access-denied-exception.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  invitationRemovalRequestSchema,
  type InvitationRemovalRequest,
} from "../models/invitation-removal-request.js";
import { invitationRequestSchema, type InvitationRequest } from "../models/invitation-request.js";
import {
  invitationsListRequestSchema,
  type InvitationsListRequest,
} from "../models/invitations-list-request.js";
import {
  listInvitationsResponseSchema,
  type ListInvitationsResponse,
} from "../models/list-invitations-response.js";
import {
  membershipRemovalRequestSchema,
  type MembershipRemovalRequest,
} from "../models/membership-removal-request.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Invitations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Accept Invitation
   *
   * @remarks
   * Accepts an invitation for the member account to contribute data to a behavior graph. This
   * operation can only be called by an invited member account. The request provides the ARN of
   * behavior graph. The member account status in the graph must be INVITED.
   *
   * @returns Success
   *
   * @throws {@link Invitations.AcceptInvitationError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDetectiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  acceptInvitation(
    request: Invitations.AcceptInvitationRequest = {},
    options?: RequestOptions,
  ): ApiPromise<string, Invitations.AcceptInvitationError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/invitation"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => invitationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Invitations.AcceptInvitationError,
      },
      options,
    );
  }

  /**
   * Disassociate Membership
   *
   * @remarks
   * Removes the member account from the specified behavior graph. This operation can only be called
   * by an invited member account that has the ENABLED status. DisassociateMembership cannot be
   * called by an organization account in the organization behavior graph. For the organization
   * behavior graph, the Detective administrator account determines which organization accounts to
   * enable or disable as member accounts.
   *
   * @returns Success
   *
   * @throws {@link Invitations.DisassociateMembershipError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDetectiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  disassociateMembership(
    request: Invitations.DisassociateMembershipRequest = {},
    options?: RequestOptions,
  ): ApiPromise<string, Invitations.DisassociateMembershipError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/membership/removal"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => membershipRemovalRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Invitations.DisassociateMembershipError,
      },
      options,
    );
  }

  /**
   * List Invitations
   *
   * @remarks
   * Retrieves the list of open and accepted behavior graph invitations for the member account. This
   * operation can only be called by an invited member account. Open invitations are invitations
   * that the member account has not responded to. The results do not include behavior graphs for
   * which the member account declined the invitation. The results also do not include behavior
   * graphs that the member account resigned from or was removed from.
   *
   * @returns Success
   *
   * @throws {@link Invitations.ListInvitationsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDetectiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listInvitations(
    request: Invitations.ListInvitationsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListInvitationsResponse, Invitations.ListInvitationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/invitations/list"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => invitationsListRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listInvitationsResponseSchema },
        errorFactory: Invitations.ListInvitationsError,
      },
      options,
    );
  }

  /**
   * Reject Invitation
   *
   * @remarks
   * Rejects an invitation to contribute the account data to a behavior graph. This operation must
   * be called by an invited member account that has the INVITED status. RejectInvitation cannot be
   * called by an organization account in the organization behavior graph. In the organization
   * behavior graph, organization accounts do not receive an invitation.
   *
   * @returns Success
   *
   * @throws {@link Invitations.RejectInvitationError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDetectiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  rejectInvitation(
    request: Invitations.RejectInvitationRequest = {},
    options?: RequestOptions,
  ): ApiPromise<string, Invitations.RejectInvitationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/invitation/removal"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => invitationRemovalRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Invitations.RejectInvitationError,
      },
      options,
    );
  }
}

export namespace Invitations {
  export type AcceptInvitationRequest = {
    body?: InvitationRequest;
  };

  export class AcceptInvitationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AcceptInvitationError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type DisassociateMembershipRequest = {
    body?: MembershipRemovalRequest;
  };

  export class DisassociateMembershipError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DisassociateMembershipError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListInvitationsRequest = {
    body?: InvitationsListRequest;
  };

  export class ListInvitationsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListInvitationsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type RejectInvitationRequest = {
    body?: InvitationRemovalRequest;
  };

  export class RejectInvitationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<RejectInvitationError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }
}
