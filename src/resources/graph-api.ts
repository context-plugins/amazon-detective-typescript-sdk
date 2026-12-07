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
import {
  batchGetGraphMemberDatasourcesResponseSchema,
  type BatchGetGraphMemberDatasourcesResponse,
} from "../models/batch-get-graph-member-datasources-response.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import { createGraphResponseSchema, type CreateGraphResponse } from "../models/create-graph-response.js";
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
  graphDatasourcesGetRequestSchema,
  type GraphDatasourcesGetRequest,
} from "../models/graph-datasources-get-request.js";
import {
  graphDatasourcesListRequestSchema,
  type GraphDatasourcesListRequest,
} from "../models/graph-datasources-list-request.js";
import {
  graphDatasourcesUpdateRequestSchema,
  type GraphDatasourcesUpdateRequest,
} from "../models/graph-datasources-update-request.js";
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
import { graphRemovalRequestSchema, type GraphRemovalRequest } from "../models/graph-removal-request.js";
import { graphRequestSchema, type GraphRequest } from "../models/graph-request.js";
import { graphsListRequestSchema, type GraphsListRequest } from "../models/graphs-list-request.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listDatasourcePackagesResponseSchema,
  type ListDatasourcePackagesResponse,
} from "../models/list-datasource-packages-response.js";
import { listGraphsResponseSchema, type ListGraphsResponse } from "../models/list-graphs-response.js";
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

export class GraphApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Batch Get Graph Member Datasources
   *
   * @remarks
   * Gets data source package information for the behavior graph.
   *
   * @returns Success
   *
   * @throws {@link GraphApi.BatchGetGraphMemberDatasources2Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDetectiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  batchGetGraphMemberDatasources2(
    request: GraphApi.BatchGetGraphMemberDatasources2Request = {},
    options?: RequestOptions,
  ): ApiPromise<BatchGetGraphMemberDatasourcesResponse, GraphApi.BatchGetGraphMemberDatasources2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/graph/datasources/get"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => graphDatasourcesGetRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: batchGetGraphMemberDatasourcesResponseSchema },
        errorFactory: GraphApi.BatchGetGraphMemberDatasources2Error,
      },
      options,
    );
  }

  /**
   * Create Graph
   *
   * @remarks
   * Creates a new behavior graph for the calling account, and sets that account as the
   * administrator account. This operation is called by the account that is enabling Detective. The
   * operation also enables Detective for the calling account in the currently selected Region. It
   * returns the ARN of the new behavior graph. CreateGraph triggers a process to create the
   * corresponding data tables for the new behavior graph. An account can only be the administrator
   * account for one behavior graph within a Region. If the same account calls CreateGraph with the
   * same administrator account, it always returns the same behavior graph ARN. It does not create a
   * new behavior graph.
   *
   * @returns Success
   *
   * @throws {@link GraphApi.CreateGraphError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDetectiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createGraph(
    request: GraphApi.CreateGraphRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateGraphResponse, GraphApi.CreateGraphError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/graph"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => graphRequestSchema)) },
      },
      {
        success: { kind: "json", schema: createGraphResponseSchema },
        errorFactory: GraphApi.CreateGraphError,
      },
      options,
    );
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
   * @throws {@link GraphApi.CreateMembersError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonDetectiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createMembers(
    request: GraphApi.CreateMembersRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateMembersResponse, GraphApi.CreateMembersError> {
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
        errorFactory: GraphApi.CreateMembersError,
      },
      options,
    );
  }

  /**
   * Delete Graph
   *
   * @remarks
   * Disables the specified behavior graph and queues it to be deleted. This operation removes the
   * behavior graph from each member account's list of behavior graphs. DeleteGraph can only be
   * called by the administrator account for a behavior graph.
   *
   * @returns Success
   *
   * @throws {@link GraphApi.DeleteGraphError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDetectiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteGraph(
    request: GraphApi.DeleteGraphRequest = {},
    options?: RequestOptions,
  ): ApiPromise<string, GraphApi.DeleteGraphError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/graph/removal"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => graphRemovalRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: GraphApi.DeleteGraphError,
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
   * @throws {@link GraphApi.DeleteMembersError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonDetectiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteMembers(
    request: GraphApi.DeleteMembersRequest = {},
    options?: RequestOptions,
  ): ApiPromise<DeleteMembersResponse, GraphApi.DeleteMembersError> {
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
        errorFactory: GraphApi.DeleteMembersError,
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
   * @throws {@link GraphApi.GetMembersError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDetectiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getMembers(
    request: GraphApi.GetMembersRequest = {},
    options?: RequestOptions,
  ): ApiPromise<GetMembersResponse, GraphApi.GetMembersError> {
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
        errorFactory: GraphApi.GetMembersError,
      },
      options,
    );
  }

  /**
   * List Datasource Packages
   *
   * @remarks
   * Lists data source packages in the behavior graph.
   *
   * @returns Success
   *
   * @throws {@link GraphApi.ListDatasourcePackages2Error} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDetectiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listDatasourcePackages2(
    request: GraphApi.ListDatasourcePackages2Request = {},
    options?: RequestOptions,
  ): ApiPromise<ListDatasourcePackagesResponse, GraphApi.ListDatasourcePackages2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/graph/datasources/list"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => graphDatasourcesListRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listDatasourcePackagesResponseSchema },
        errorFactory: GraphApi.ListDatasourcePackages2Error,
      },
      options,
    );
  }

  /**
   * List Graphs
   *
   * @remarks
   * Returns the list of behavior graphs that the calling account is an administrator account of.
   * This operation can only be called by an administrator account. Because an account can currently
   * only be the administrator of one behavior graph within a Region, the results always contain a
   * single behavior graph.
   *
   * @returns Success
   *
   * @throws {@link GraphApi.ListGraphsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDetectiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listGraphs(
    request: GraphApi.ListGraphsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListGraphsResponse, GraphApi.ListGraphsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/graphs/list"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => graphsListRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listGraphsResponseSchema },
        errorFactory: GraphApi.ListGraphsError,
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
   * @throws {@link GraphApi.ListMembersError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDetectiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listMembers(
    request: GraphApi.ListMembersRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListMembersResponse, GraphApi.ListMembersError> {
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
        errorFactory: GraphApi.ListMembersError,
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
   * @throws {@link GraphApi.StartMonitoringMemberError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDetectiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startMonitoringMember(
    request: GraphApi.StartMonitoringMemberRequest = {},
    options?: RequestOptions,
  ): ApiPromise<string, GraphApi.StartMonitoringMemberError> {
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
        errorFactory: GraphApi.StartMonitoringMemberError,
      },
      options,
    );
  }

  /**
   * Update Datasource Packages
   *
   * @remarks
   * Starts a data source package for the Detective behavior graph.
   *
   * @returns Success
   *
   * @throws {@link GraphApi.UpdateDatasourcePackages2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDetectiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateDatasourcePackages2(
    request: GraphApi.UpdateDatasourcePackages2Request = {},
    options?: RequestOptions,
  ): ApiPromise<string, GraphApi.UpdateDatasourcePackages2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/graph/datasources/update"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => graphDatasourcesUpdateRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: GraphApi.UpdateDatasourcePackages2Error,
      },
      options,
    );
  }
}

export namespace GraphApi {
  export type BatchGetGraphMemberDatasources2Request = {
    body?: GraphDatasourcesGetRequest;
  };

  export class BatchGetGraphMemberDatasources2Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchGetGraphMemberDatasources2Error> = [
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

  export type CreateGraphRequest = {
    body?: GraphRequest;
  };

  export class CreateGraphError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateGraphError> = [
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
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
    ];
  }

  export type CreateMembersRequest = {
    body?: GraphMembersRequest;
  };

  export class CreateMembersError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateMembersError> = [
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

  export type DeleteGraphRequest = {
    body?: GraphRemovalRequest;
  };

  export class DeleteGraphError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteGraphError> = [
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

  export type DeleteMembersRequest = {
    body?: GraphMembersRemovalRequest;
  };

  export class DeleteMembersError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteMembersError> = [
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

  export type GetMembersRequest = {
    body?: GraphMembersGetRequest;
  };

  export class GetMembersError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetMembersError> = [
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

  export type ListDatasourcePackages2Request = {
    body?: GraphDatasourcesListRequest;
  };

  export class ListDatasourcePackages2Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListDatasourcePackages2Error> = [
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

  export type ListGraphsRequest = {
    body?: GraphsListRequest;
  };

  export class ListGraphsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListGraphsError> = [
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

  export type ListMembersRequest = {
    body?: GraphMembersListRequest;
  };

  export class ListMembersError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListMembersError> = [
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

  export type StartMonitoringMemberRequest = {
    body?: GraphMemberMonitoringstateRequest;
  };

  export class StartMonitoringMemberError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartMonitoringMemberError> = [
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

  export type UpdateDatasourcePackages2Request = {
    body?: GraphDatasourcesUpdateRequest;
  };

  export class UpdateDatasourcePackages2Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateDatasourcePackages2Error> = [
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
}
