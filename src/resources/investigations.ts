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
  getInvestigationResponseSchema,
  type GetInvestigationResponse,
} from "../models/get-investigation-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  investigationsGetInvestigationRequestSchema,
  type InvestigationsGetInvestigationRequest,
} from "../models/investigations-get-investigation-request.js";
import {
  investigationsListIndicatorsRequestSchema,
  type InvestigationsListIndicatorsRequest,
} from "../models/investigations-list-indicators-request.js";
import {
  investigationsListInvestigationsRequestSchema,
  type InvestigationsListInvestigationsRequest,
} from "../models/investigations-list-investigations-request.js";
import {
  investigationsStartInvestigationRequestSchema,
  type InvestigationsStartInvestigationRequest,
} from "../models/investigations-start-investigation-request.js";
import {
  investigationsUpdateInvestigationStateRequestSchema,
  type InvestigationsUpdateInvestigationStateRequest,
} from "../models/investigations-update-investigation-state-request.js";
import {
  listIndicatorsResponseSchema,
  type ListIndicatorsResponse,
} from "../models/list-indicators-response.js";
import {
  listInvestigationsResponseSchema,
  type ListInvestigationsResponse,
} from "../models/list-investigations-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  startInvestigationResponseSchema,
  type StartInvestigationResponse,
} from "../models/start-investigation-response.js";
import {
  tooManyRequestsExceptionSchema,
  type TooManyRequestsException,
} from "../models/too-many-requests-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Investigations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Investigation
   *
   * @remarks
   * Detective investigations lets you investigate IAM users and IAM roles using indicators of
   * compromise. An indicator of compromise (IOC) is an artifact observed in or on a network,
   * system, or environment that can (with a high level of confidence) identify malicious activity
   * or a security incident. GetInvestigation returns the investigation results of an investigation
   * for a behavior graph.
   *
   * @returns Success
   *
   * @throws {@link Investigations.GetInvestigationError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDetectiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getInvestigation(
    request: Investigations.GetInvestigationRequest = {},
    options?: RequestOptions,
  ): ApiPromise<GetInvestigationResponse, Investigations.GetInvestigationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/investigations/getInvestigation"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => investigationsGetInvestigationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getInvestigationResponseSchema },
        errorFactory: Investigations.GetInvestigationError,
      },
      options,
    );
  }

  /**
   * List Indicators
   *
   * @remarks
   * Gets the indicators from an investigation. You can use the information from the indicators to
   * determine if an IAM user and/or IAM role is involved in an unusual activity that could indicate
   * malicious behavior and its impact.
   *
   * @returns Success
   *
   * @throws {@link Investigations.ListIndicatorsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDetectiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listIndicators(
    request: Investigations.ListIndicatorsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListIndicatorsResponse, Investigations.ListIndicatorsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/investigations/listIndicators"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => investigationsListIndicatorsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listIndicatorsResponseSchema },
        errorFactory: Investigations.ListIndicatorsError,
      },
      options,
    );
  }

  /**
   * List Investigations
   *
   * @remarks
   * Detective investigations lets you investigate IAM users and IAM roles using indicators of
   * compromise. An indicator of compromise (IOC) is an artifact observed in or on a network,
   * system, or environment that can (with a high level of confidence) identify malicious activity
   * or a security incident. ListInvestigations lists all active Detective investigations.
   *
   * @returns Success
   *
   * @throws {@link Investigations.ListInvestigationsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDetectiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listInvestigations(
    request: Investigations.ListInvestigationsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListInvestigationsResponse, Investigations.ListInvestigationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/investigations/listInvestigations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => investigationsListInvestigationsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listInvestigationsResponseSchema },
        errorFactory: Investigations.ListInvestigationsError,
      },
      options,
    );
  }

  /**
   * Start Investigation
   *
   * @remarks
   * Detective investigations lets you investigate IAM users and IAM roles using indicators of
   * compromise. An indicator of compromise (IOC) is an artifact observed in or on a network,
   * system, or environment that can (with a high level of confidence) identify malicious activity
   * or a security incident. StartInvestigation initiates an investigation on an entity in a
   * behavior graph.
   *
   * @returns Success
   *
   * @throws {@link Investigations.StartInvestigationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDetectiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startInvestigation(
    request: Investigations.StartInvestigationRequest = {},
    options?: RequestOptions,
  ): ApiPromise<StartInvestigationResponse, Investigations.StartInvestigationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/investigations/startInvestigation"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => investigationsStartInvestigationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startInvestigationResponseSchema },
        errorFactory: Investigations.StartInvestigationError,
      },
      options,
    );
  }

  /**
   * Update Investigation State
   *
   * @remarks
   * Updates the state of an investigation.
   *
   * @returns Success
   *
   * @throws {@link Investigations.UpdateInvestigationStateError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDetectiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateInvestigationState(
    request: Investigations.UpdateInvestigationStateRequest = {},
    options?: RequestOptions,
  ): ApiPromise<string, Investigations.UpdateInvestigationStateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/investigations/updateInvestigationState"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => investigationsUpdateInvestigationStateRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Investigations.UpdateInvestigationStateError,
      },
      options,
    );
  }
}

export namespace Investigations {
  export type GetInvestigationRequest = {
    body?: InvestigationsGetInvestigationRequest;
  };

  export class GetInvestigationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetInvestigationError> = [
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
        on: 429,
        kind: "tooManyRequestsException",
        decode: { kind: "json", schema: tooManyRequestsExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListIndicatorsRequest = {
    body?: InvestigationsListIndicatorsRequest;
  };

  export class ListIndicatorsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListIndicatorsError> = [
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
        on: 429,
        kind: "tooManyRequestsException",
        decode: { kind: "json", schema: tooManyRequestsExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListInvestigationsRequest = {
    body?: InvestigationsListInvestigationsRequest;
  };

  export class ListInvestigationsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListInvestigationsError> = [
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
        on: 429,
        kind: "tooManyRequestsException",
        decode: { kind: "json", schema: tooManyRequestsExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type StartInvestigationRequest = {
    body?: InvestigationsStartInvestigationRequest;
  };

  export class StartInvestigationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartInvestigationError> = [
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
        on: 429,
        kind: "tooManyRequestsException",
        decode: { kind: "json", schema: tooManyRequestsExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type UpdateInvestigationStateRequest = {
    body?: InvestigationsUpdateInvestigationStateRequest;
  };

  export class UpdateInvestigationStateError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateInvestigationStateError> = [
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
        on: 429,
        kind: "tooManyRequestsException",
        decode: { kind: "json", schema: tooManyRequestsExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }
}
