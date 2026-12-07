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
import {
  batchGetMembershipDatasourcesResponseSchema,
  type BatchGetMembershipDatasourcesResponse,
} from "../models/batch-get-membership-datasources-response.js";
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
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listDatasourcePackagesResponseSchema,
  type ListDatasourcePackagesResponse,
} from "../models/list-datasource-packages-response.js";
import {
  membershipDatasourcesGetRequestSchema,
  type MembershipDatasourcesGetRequest,
} from "../models/membership-datasources-get-request.js";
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

export class DataSources {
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
   * @throws {@link DataSources.BatchGetGraphMemberDatasourcesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDetectiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  batchGetGraphMemberDatasources(
    request: DataSources.BatchGetGraphMemberDatasourcesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<BatchGetGraphMemberDatasourcesResponse, DataSources.BatchGetGraphMemberDatasourcesError> {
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
        errorFactory: DataSources.BatchGetGraphMemberDatasourcesError,
      },
      options,
    );
  }

  /**
   * Batch Get Membership Datasources
   *
   * @remarks
   * Gets information on the data source package history for an account.
   *
   * @returns Success
   *
   * @throws {@link DataSources.BatchGetMembershipDatasourcesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDetectiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  batchGetMembershipDatasources(
    request: DataSources.BatchGetMembershipDatasourcesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<BatchGetMembershipDatasourcesResponse, DataSources.BatchGetMembershipDatasourcesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/membership/datasources/get"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => membershipDatasourcesGetRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: batchGetMembershipDatasourcesResponseSchema },
        errorFactory: DataSources.BatchGetMembershipDatasourcesError,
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
   * @throws {@link DataSources.ListDatasourcePackagesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDetectiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listDatasourcePackages(
    request: DataSources.ListDatasourcePackagesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListDatasourcePackagesResponse, DataSources.ListDatasourcePackagesError> {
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
        errorFactory: DataSources.ListDatasourcePackagesError,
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
   * @throws {@link DataSources.UpdateDatasourcePackagesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDetectiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateDatasourcePackages(
    request: DataSources.UpdateDatasourcePackagesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<string, DataSources.UpdateDatasourcePackagesError> {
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
        errorFactory: DataSources.UpdateDatasourcePackagesError,
      },
      options,
    );
  }
}

export namespace DataSources {
  export type BatchGetGraphMemberDatasourcesRequest = {
    body?: GraphDatasourcesGetRequest;
  };

  export class BatchGetGraphMemberDatasourcesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchGetGraphMemberDatasourcesError> = [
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

  export type BatchGetMembershipDatasourcesRequest = {
    body?: MembershipDatasourcesGetRequest;
  };

  export class BatchGetMembershipDatasourcesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchGetMembershipDatasourcesError> = [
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

  export type ListDatasourcePackagesRequest = {
    body?: GraphDatasourcesListRequest;
  };

  export class ListDatasourcePackagesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListDatasourcePackagesError> = [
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

  export type UpdateDatasourcePackagesRequest = {
    body?: GraphDatasourcesUpdateRequest;
  };

  export class UpdateDatasourcePackagesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateDatasourcePackagesError> = [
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
