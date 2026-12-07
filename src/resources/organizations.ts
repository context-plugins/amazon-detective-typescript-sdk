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
  describeOrganizationConfigurationResponseSchema,
  type DescribeOrganizationConfigurationResponse,
} from "../models/describe-organization-configuration-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listOrganizationAdminAccountsResponseSchema,
  type ListOrganizationAdminAccountsResponse,
} from "../models/list-organization-admin-accounts-response.js";
import {
  orgsAdminAccountslistRequestSchema,
  type OrgsAdminAccountslistRequest,
} from "../models/orgs-admin-accountslist-request.js";
import {
  orgsDescribeOrganizationConfigurationRequestSchema,
  type OrgsDescribeOrganizationConfigurationRequest,
} from "../models/orgs-describe-organization-configuration-request.js";
import {
  orgsEnableAdminAccountRequestSchema,
  type OrgsEnableAdminAccountRequest,
} from "../models/orgs-enable-admin-account-request.js";
import {
  orgsUpdateOrganizationConfigurationRequestSchema,
  type OrgsUpdateOrganizationConfigurationRequest,
} from "../models/orgs-update-organization-configuration-request.js";
import {
  tooManyRequestsExceptionSchema,
  type TooManyRequestsException,
} from "../models/too-many-requests-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Organizations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Describe Organization Configuration
   *
   * @remarks
   * Returns information about the configuration for the organization behavior graph. Currently
   * indicates whether to automatically enable new organization accounts as member accounts. Can
   * only be called by the Detective administrator account for the organization.
   *
   * @returns Success
   *
   * @throws {@link Organizations.DescribeOrganizationConfigurationError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDetectiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeOrganizationConfiguration(
    request: Organizations.DescribeOrganizationConfigurationRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    DescribeOrganizationConfigurationResponse,
    Organizations.DescribeOrganizationConfigurationError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/orgs/describeOrganizationConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => orgsDescribeOrganizationConfigurationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: describeOrganizationConfigurationResponseSchema },
        errorFactory: Organizations.DescribeOrganizationConfigurationError,
      },
      options,
    );
  }

  /**
   * Disable Organization Admin Account
   *
   * @remarks
   * Removes the Detective administrator account in the current Region. Deletes the organization
   * behavior graph. Can only be called by the organization management account. Removing the
   * Detective administrator account does not affect the delegated administrator account for
   * Detective in Organizations. To remove the delegated administrator account in Organizations, use
   * the Organizations API. Removing the delegated administrator account also removes the Detective
   * administrator account in all Regions, except for Regions where the Detective administrator
   * account is the organization management account.
   *
   * @returns Success
   *
   * @throws {@link Organizations.DisableOrganizationAdminAccountError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDetectiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  disableOrganizationAdminAccount(
    options?: RequestOptions,
  ): ApiPromise<string, Organizations.DisableOrganizationAdminAccountError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/orgs/disableAdminAccount"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Organizations.DisableOrganizationAdminAccountError,
      },
      options,
    );
  }

  /**
   * Enable Organization Admin Account
   *
   * @remarks
   * Designates the Detective administrator account for the organization in the current Region. If
   * the account does not have Detective enabled, then enables Detective for that account and
   * creates a new behavior graph. Can only be called by the organization management account. If the
   * organization has a delegated administrator account in Organizations, then the Detective
   * administrator account must be either the delegated administrator account or the organization
   * management account. If the organization does not have a delegated administrator account in
   * Organizations, then you can choose any account in the organization. If you choose an account
   * other than the organization management account, Detective calls Organizations to make that
   * account the delegated administrator account for Detective. The organization management account
   * cannot be the delegated administrator account.
   *
   * @returns Success
   *
   * @throws {@link Organizations.EnableOrganizationAdminAccountError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDetectiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  enableOrganizationAdminAccount(
    request: Organizations.EnableOrganizationAdminAccountRequest = {},
    options?: RequestOptions,
  ): ApiPromise<string, Organizations.EnableOrganizationAdminAccountError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/orgs/enableAdminAccount"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => orgsEnableAdminAccountRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Organizations.EnableOrganizationAdminAccountError,
      },
      options,
    );
  }

  /**
   * List Organization Admin Accounts
   *
   * @remarks
   * Returns information about the Detective administrator account for an organization. Can only be
   * called by the organization management account.
   *
   * @returns Success
   *
   * @throws {@link Organizations.ListOrganizationAdminAccountsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDetectiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listOrganizationAdminAccounts(
    request: Organizations.ListOrganizationAdminAccountsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListOrganizationAdminAccountsResponse, Organizations.ListOrganizationAdminAccountsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/orgs/adminAccountslist"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => orgsAdminAccountslistRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listOrganizationAdminAccountsResponseSchema },
        errorFactory: Organizations.ListOrganizationAdminAccountsError,
      },
      options,
    );
  }

  /**
   * Update Organization Configuration
   *
   * @remarks
   * Updates the configuration for the Organizations integration in the current Region. Can only be
   * called by the Detective administrator account for the organization.
   *
   * @returns Success
   *
   * @throws {@link Organizations.UpdateOrganizationConfigurationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDetectiveError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateOrganizationConfiguration(
    request: Organizations.UpdateOrganizationConfigurationRequest = {},
    options?: RequestOptions,
  ): ApiPromise<string, Organizations.UpdateOrganizationConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/orgs/updateOrganizationConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => orgsUpdateOrganizationConfigurationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Organizations.UpdateOrganizationConfigurationError,
      },
      options,
    );
  }
}

export namespace Organizations {
  export type DescribeOrganizationConfigurationRequest = {
    body?: OrgsDescribeOrganizationConfigurationRequest;
  };

  export class DescribeOrganizationConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeOrganizationConfigurationError> = [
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
        on: 429,
        kind: "tooManyRequestsException",
        decode: { kind: "json", schema: tooManyRequestsExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export class DisableOrganizationAdminAccountError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DisableOrganizationAdminAccountError> = [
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
        on: 429,
        kind: "tooManyRequestsException",
        decode: { kind: "json", schema: tooManyRequestsExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type EnableOrganizationAdminAccountRequest = {
    body?: OrgsEnableAdminAccountRequest;
  };

  export class EnableOrganizationAdminAccountError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<EnableOrganizationAdminAccountError> = [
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
        on: 429,
        kind: "tooManyRequestsException",
        decode: { kind: "json", schema: tooManyRequestsExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListOrganizationAdminAccountsRequest = {
    body?: OrgsAdminAccountslistRequest;
  };

  export class ListOrganizationAdminAccountsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListOrganizationAdminAccountsError> = [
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
        on: 429,
        kind: "tooManyRequestsException",
        decode: { kind: "json", schema: tooManyRequestsExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type UpdateOrganizationConfigurationRequest = {
    body?: OrgsUpdateOrganizationConfigurationRequest;
  };

  export class UpdateOrganizationConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateOrganizationConfigurationError> = [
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
        on: 429,
        kind: "tooManyRequestsException",
        decode: { kind: "json", schema: tooManyRequestsExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }
}
