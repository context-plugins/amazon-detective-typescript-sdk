<!-- Generated file — do not edit; regenerated with the SDK. -->

# Organizations — operations

Accessor: `client.organizations` · Source: `src/resources/organizations.ts` · 5 operations · Request and error types: namespace `Organizations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-detective`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### describeOrganizationConfiguration

- **Signature**: `describeOrganizationConfiguration(request?: Organizations.DescribeOrganizationConfigurationRequest, options?: RequestOptions): ApiPromise<DescribeOrganizationConfigurationResponse, Organizations.DescribeOrganizationConfigurationError>`
- **Wire**: `POST /orgs/describeOrganizationConfiguration`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DescribeOrganizationConfigurationResponse`
- **Error**: `AmazonDetectiveError` with `kind: "api"`, an instance of `Organizations.DescribeOrganizationConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Organizations.DescribeOrganizationConfigurationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `OrgsDescribeOrganizationConfigurationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `OrgsDescribeOrganizationConfigurationRequest` | `orgsDescribeOrganizationConfigurationRequestSchema` | `src/models/orgs-describe-organization-configuration-request.ts` |
| `DescribeOrganizationConfigurationResponse` | `describeOrganizationConfigurationResponseSchema` | `src/models/describe-organization-configuration-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### disableOrganizationAdminAccount

- **Signature**: `disableOrganizationAdminAccount(options?: RequestOptions): ApiPromise<string, Organizations.DisableOrganizationAdminAccountError>`
- **Wire**: `POST /orgs/disableAdminAccount`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonDetectiveError` with `kind: "api"`, an instance of `Organizations.DisableOrganizationAdminAccountError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### enableOrganizationAdminAccount

- **Signature**: `enableOrganizationAdminAccount(request?: Organizations.EnableOrganizationAdminAccountRequest, options?: RequestOptions): ApiPromise<string, Organizations.EnableOrganizationAdminAccountError>`
- **Wire**: `POST /orgs/enableAdminAccount`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonDetectiveError` with `kind: "api"`, an instance of `Organizations.EnableOrganizationAdminAccountError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Organizations.EnableOrganizationAdminAccountRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `OrgsEnableAdminAccountRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `OrgsEnableAdminAccountRequest` | `orgsEnableAdminAccountRequestSchema` | `src/models/orgs-enable-admin-account-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listOrganizationAdminAccounts

- **Signature**: `listOrganizationAdminAccounts(request?: Organizations.ListOrganizationAdminAccountsRequest, options?: RequestOptions): ApiPromise<ListOrganizationAdminAccountsResponse, Organizations.ListOrganizationAdminAccountsError>`
- **Wire**: `POST /orgs/adminAccountslist`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListOrganizationAdminAccountsResponse`
- **Error**: `AmazonDetectiveError` with `kind: "api"`, an instance of `Organizations.ListOrganizationAdminAccountsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Organizations.ListOrganizationAdminAccountsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `OrgsAdminAccountslistRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `OrgsAdminAccountslistRequest` | `orgsAdminAccountslistRequestSchema` | `src/models/orgs-admin-accountslist-request.ts` |
| `ListOrganizationAdminAccountsResponse` | `listOrganizationAdminAccountsResponseSchema` | `src/models/list-organization-admin-accounts-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateOrganizationConfiguration

- **Signature**: `updateOrganizationConfiguration(request?: Organizations.UpdateOrganizationConfigurationRequest, options?: RequestOptions): ApiPromise<string, Organizations.UpdateOrganizationConfigurationError>`
- **Wire**: `POST /orgs/updateOrganizationConfiguration`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonDetectiveError` with `kind: "api"`, an instance of `Organizations.UpdateOrganizationConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Organizations.UpdateOrganizationConfigurationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `OrgsUpdateOrganizationConfigurationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `OrgsUpdateOrganizationConfigurationRequest` | `orgsUpdateOrganizationConfigurationRequestSchema` | `src/models/orgs-update-organization-configuration-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

