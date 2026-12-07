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
  createMembersResponseSchema,
  type CreateMembersResponse,
} from "../models/create-members-response.js";
import {
  deleteMembersResponseSchema,
  type DeleteMembersResponse,
} from "../models/delete-members-response.js";
import { getMembersResponseSchema, type GetMembersResponse } from "../models/get-members-response.js";
import {
  graphMemberMonitoringstateRequestSchema,
  type GraphMemberMonitoringstateRequest,
} from "../models/graph-member-monitoringstate-request.js";
import {
  graphMembersGetRequestSchema,
  type GraphMembersGetRequest,
} from "../models/graph-members-get-request.js";
import {
  graphMembersListRequestSchema,
  type GraphMembersListRequest,
} from "../models/graph-members-list-request.js";
import {
  graphMembersRemovalRequestSchema,
  type GraphMembersRemovalRequest,
} from "../models/graph-members-removal-request.js";
import { graphMembersRequestSchema, type GraphMembersRequest } from "../models/graph-members-request.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import { listMembersResponseSchema, type ListMembersResponse } from "../models/list-members-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Members {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Members
   *
   * @remarks
   * CreateMembers is used to send invitations to accounts. For the organization behavior graph, the
   * Detective administrator account uses CreateMembers to enable organization accounts as member
   * accounts. For invited accounts, CreateMembers sends a request to invite the specified Amazon
   * Web Services accounts to be member accounts in the behavior graph. This operation can only be
   * called by the administrator account for a behavior graph. CreateMembers verifies the accounts
   * and then invites the verified accounts. The administrator can optionally specify to not send
   * invitation emails to the member accounts. This would be used when the administrator manages
   * their member accounts centrally. For organization accounts in the organization behavior graph,
   * CreateMembers attempts to enable the accounts. The organization accounts do not receive
   * invitations. The request provides the behavior graph ARN and the list of accounts to invite or
   * to enable. The response separates the requested accounts into two lists: The accounts that
   * CreateMembers was able to process. For invited accounts, includes member accounts that are
   * being verified, that have passed verification and are to be invited, and that have fa
   *
   * @returns Success
   *
   * @throws {@link Members.CreateMembers2Error} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonDetectiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createMembers2(
    request: Members.CreateMembers2Request = {},
    options?: RequestOptions,
  ): ApiPromise<CreateMembersResponse, Members.CreateMembers2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/graph/members"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => graphMembersRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createMembersResponseSchema },
        errorFactory: Members.CreateMembers2Error,
      },
      options,
    );
  }

  /**
   * Delete Members
   *
   * @remarks
   * Removes the specified member accounts from the behavior graph. The removed accounts no longer
   * contribute data to the behavior graph. This operation can only be called by the administrator
   * account for the behavior graph. For invited accounts, the removed accounts are deleted from the
   * list of accounts in the behavior graph. To restore the account, the administrator account must
   * send another invitation. For organization accounts in the organization behavior graph, the
   * Detective administrator account can always enable the organization account again. Organization
   * accounts that are not enabled as member accounts are not included in the ListMembers results
   * for the organization behavior graph. An administrator account cannot use DeleteMembers to
   * remove their own account from the behavior graph. To disable a behavior graph, the
   * administrator account uses the DeleteGraph API method.
   *
   * @returns Success
   *
   * @throws {@link Members.DeleteMembers2Error} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonDetectiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteMembers2(
    request: Members.DeleteMembers2Request = {},
    options?: RequestOptions,
  ): ApiPromise<DeleteMembersResponse, Members.DeleteMembers2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/graph/members/removal"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => graphMembersRemovalRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: deleteMembersResponseSchema },
        errorFactory: Members.DeleteMembers2Error,
      },
      options,
    );
  }

  /**
   * Get Members
   *
   * @remarks
   * Returns the membership details for specified member accounts for a behavior graph.
   *
   * @returns Success
   *
   * @throws {@link Members.GetMembers2Error} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDetectiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getMembers2(
    request: Members.GetMembers2Request = {},
    options?: RequestOptions,
  ): ApiPromise<GetMembersResponse, Members.GetMembers2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/graph/members/get"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => graphMembersGetRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getMembersResponseSchema },
        errorFactory: Members.GetMembers2Error,
      },
      options,
    );
  }

  /**
   * List Members
   *
   * @remarks
   * Retrieves the list of member accounts for a behavior graph. For invited accounts, the results
   * do not include member accounts that were removed from the behavior graph. For the organization
   * behavior graph, the results do not include organization accounts that the Detective
   * administrator account has not enabled as member accounts.
   *
   * @returns Success
   *
   * @throws {@link Members.ListMembers2Error} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDetectiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listMembers2(
    request: Members.ListMembers2Request = {},
    options?: RequestOptions,
  ): ApiPromise<ListMembersResponse, Members.ListMembers2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/graph/members/list"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => graphMembersListRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listMembersResponseSchema },
        errorFactory: Members.ListMembers2Error,
      },
      options,
    );
  }

  /**
   * Start Monitoring Member
   *
   * @remarks
   * Sends a request to enable data ingest for a member account that has a status of
   * ACCEPTED_BUT_DISABLED. For valid member accounts, the status is updated as follows. If
   * Detective enabled the member account, then the new status is ENABLED. If Detective cannot
   * enable the member account, the status remains ACCEPTED_BUT_DISABLED.
   *
   * @returns Success
   *
   * @throws {@link Members.StartMonitoringMember2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDetectiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startMonitoringMember2(
    request: Members.StartMonitoringMember2Request = {},
    options?: RequestOptions,
  ): ApiPromise<string, Members.StartMonitoringMember2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/graph/member/monitoringstate"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => graphMemberMonitoringstateRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Members.StartMonitoringMember2Error,
      },
      options,
    );
  }
}

export namespace Members {
  export type CreateMembers2Request = {
    body?: GraphMembersRequest;
  };

  export class CreateMembers2Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateMembers2Error> = [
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
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type DeleteMembers2Request = {
    body?: GraphMembersRemovalRequest;
  };

  export class DeleteMembers2Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteMembers2Error> = [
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

  export type GetMembers2Request = {
    body?: GraphMembersGetRequest;
  };

  export class GetMembers2Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetMembers2Error> = [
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
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListMembers2Request = {
    body?: GraphMembersListRequest;
  };

  export class ListMembers2Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListMembers2Error> = [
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
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type StartMonitoringMember2Request = {
    body?: GraphMemberMonitoringstateRequest;
  };

  export class StartMonitoringMember2Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartMonitoringMember2Error> = [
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
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }
}
