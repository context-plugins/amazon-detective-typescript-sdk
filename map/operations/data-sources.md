<!-- Generated file — do not edit; regenerated with the SDK. -->

# DataSources — operations

Accessor: `client.dataSources` · Source: `src/resources/data-sources.ts` · 4 operations · Request and error types: namespace `DataSources`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-detective`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### batchGetGraphMemberDatasources

- **Signature**: `batchGetGraphMemberDatasources(request?: DataSources.BatchGetGraphMemberDatasourcesRequest, options?: RequestOptions): ApiPromise<BatchGetGraphMemberDatasourcesResponse, DataSources.BatchGetGraphMemberDatasourcesError>`
- **Wire**: `POST /graph/datasources/get`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BatchGetGraphMemberDatasourcesResponse`
- **Error**: `AmazonDetectiveError` with `kind: "api"`, an instance of `DataSources.BatchGetGraphMemberDatasourcesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DataSources.BatchGetGraphMemberDatasourcesRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `GraphDatasourcesGetRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GraphDatasourcesGetRequest` | `graphDatasourcesGetRequestSchema` | `src/models/graph-datasources-get-request.ts` |
| `BatchGetGraphMemberDatasourcesResponse` | `batchGetGraphMemberDatasourcesResponseSchema` | `src/models/batch-get-graph-member-datasources-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### batchGetMembershipDatasources

- **Signature**: `batchGetMembershipDatasources(request?: DataSources.BatchGetMembershipDatasourcesRequest, options?: RequestOptions): ApiPromise<BatchGetMembershipDatasourcesResponse, DataSources.BatchGetMembershipDatasourcesError>`
- **Wire**: `POST /membership/datasources/get`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BatchGetMembershipDatasourcesResponse`
- **Error**: `AmazonDetectiveError` with `kind: "api"`, an instance of `DataSources.BatchGetMembershipDatasourcesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DataSources.BatchGetMembershipDatasourcesRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `MembershipDatasourcesGetRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `MembershipDatasourcesGetRequest` | `membershipDatasourcesGetRequestSchema` | `src/models/membership-datasources-get-request.ts` |
| `BatchGetMembershipDatasourcesResponse` | `batchGetMembershipDatasourcesResponseSchema` | `src/models/batch-get-membership-datasources-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listDatasourcePackages

- **Signature**: `listDatasourcePackages(request?: DataSources.ListDatasourcePackagesRequest, options?: RequestOptions): ApiPromise<ListDatasourcePackagesResponse, DataSources.ListDatasourcePackagesError>`
- **Wire**: `POST /graph/datasources/list`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListDatasourcePackagesResponse`
- **Error**: `AmazonDetectiveError` with `kind: "api"`, an instance of `DataSources.ListDatasourcePackagesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DataSources.ListDatasourcePackagesRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `GraphDatasourcesListRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GraphDatasourcesListRequest` | `graphDatasourcesListRequestSchema` | `src/models/graph-datasources-list-request.ts` |
| `ListDatasourcePackagesResponse` | `listDatasourcePackagesResponseSchema` | `src/models/list-datasource-packages-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateDatasourcePackages

- **Signature**: `updateDatasourcePackages(request?: DataSources.UpdateDatasourcePackagesRequest, options?: RequestOptions): ApiPromise<string, DataSources.UpdateDatasourcePackagesError>`
- **Wire**: `POST /graph/datasources/update`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonDetectiveError` with `kind: "api"`, an instance of `DataSources.UpdateDatasourcePackagesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DataSources.UpdateDatasourcePackagesRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `GraphDatasourcesUpdateRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GraphDatasourcesUpdateRequest` | `graphDatasourcesUpdateRequestSchema` | `src/models/graph-datasources-update-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

