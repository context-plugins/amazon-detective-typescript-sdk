<!-- Generated file — do not edit; regenerated with the SDK. -->

# GraphApi — operations

Accessor: `client.graphApi` · Source: `src/resources/graph-api.ts` · 11 operations · Request and error types: namespace `GraphApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-detective`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### batchGetGraphMemberDatasources2

- **Signature**: `batchGetGraphMemberDatasources2(request?: GraphApi.BatchGetGraphMemberDatasources2Request, options?: RequestOptions): ApiPromise<BatchGetGraphMemberDatasourcesResponse, GraphApi.BatchGetGraphMemberDatasources2Error>`
- **Wire**: `POST /graph/datasources/get`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BatchGetGraphMemberDatasourcesResponse`
- **Error**: `AmazonDetectiveError` with `kind: "api"`, an instance of `GraphApi.BatchGetGraphMemberDatasources2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `GraphApi.BatchGetGraphMemberDatasources2Request` (1):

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

### createGraph

- **Signature**: `createGraph(request?: GraphApi.CreateGraphRequest, options?: RequestOptions): ApiPromise<CreateGraphResponse, GraphApi.CreateGraphError>`
- **Wire**: `POST /graph`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateGraphResponse`
- **Error**: `AmazonDetectiveError` with `kind: "api"`, an instance of `GraphApi.CreateGraphError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `GraphApi.CreateGraphRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `GraphRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GraphRequest` | `graphRequestSchema` | `src/models/graph-request.ts` |
| `CreateGraphResponse` | `createGraphResponseSchema` | `src/models/create-graph-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |

### createMembers

- **Signature**: `createMembers(request?: GraphApi.CreateMembersRequest, options?: RequestOptions): ApiPromise<CreateMembersResponse, GraphApi.CreateMembersError>`
- **Wire**: `POST /graph/members`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateMembersResponse`
- **Error**: `AmazonDetectiveError` with `kind: "api"`, an instance of `GraphApi.CreateMembersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `GraphApi.CreateMembersRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `GraphMembersRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GraphMembersRequest` | `graphMembersRequestSchema` | `src/models/graph-members-request.ts` |
| `CreateMembersResponse` | `createMembersResponseSchema` | `src/models/create-members-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteGraph

- **Signature**: `deleteGraph(request?: GraphApi.DeleteGraphRequest, options?: RequestOptions): ApiPromise<string, GraphApi.DeleteGraphError>`
- **Wire**: `POST /graph/removal`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonDetectiveError` with `kind: "api"`, an instance of `GraphApi.DeleteGraphError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `GraphApi.DeleteGraphRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `GraphRemovalRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GraphRemovalRequest` | `graphRemovalRequestSchema` | `src/models/graph-removal-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteMembers

- **Signature**: `deleteMembers(request?: GraphApi.DeleteMembersRequest, options?: RequestOptions): ApiPromise<DeleteMembersResponse, GraphApi.DeleteMembersError>`
- **Wire**: `POST /graph/members/removal`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteMembersResponse`
- **Error**: `AmazonDetectiveError` with `kind: "api"`, an instance of `GraphApi.DeleteMembersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `GraphApi.DeleteMembersRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `GraphMembersRemovalRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GraphMembersRemovalRequest` | `graphMembersRemovalRequestSchema` | `src/models/graph-members-removal-request.ts` |
| `DeleteMembersResponse` | `deleteMembersResponseSchema` | `src/models/delete-members-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getMembers

- **Signature**: `getMembers(request?: GraphApi.GetMembersRequest, options?: RequestOptions): ApiPromise<GetMembersResponse, GraphApi.GetMembersError>`
- **Wire**: `POST /graph/members/get`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetMembersResponse`
- **Error**: `AmazonDetectiveError` with `kind: "api"`, an instance of `GraphApi.GetMembersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `GraphApi.GetMembersRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `GraphMembersGetRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GraphMembersGetRequest` | `graphMembersGetRequestSchema` | `src/models/graph-members-get-request.ts` |
| `GetMembersResponse` | `getMembersResponseSchema` | `src/models/get-members-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listDatasourcePackages2

- **Signature**: `listDatasourcePackages2(request?: GraphApi.ListDatasourcePackages2Request, options?: RequestOptions): ApiPromise<ListDatasourcePackagesResponse, GraphApi.ListDatasourcePackages2Error>`
- **Wire**: `POST /graph/datasources/list`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListDatasourcePackagesResponse`
- **Error**: `AmazonDetectiveError` with `kind: "api"`, an instance of `GraphApi.ListDatasourcePackages2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `GraphApi.ListDatasourcePackages2Request` (1):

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

### listGraphs

- **Signature**: `listGraphs(request?: GraphApi.ListGraphsRequest, options?: RequestOptions): ApiPromise<ListGraphsResponse, GraphApi.ListGraphsError>`
- **Wire**: `POST /graphs/list`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListGraphsResponse`
- **Error**: `AmazonDetectiveError` with `kind: "api"`, an instance of `GraphApi.ListGraphsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `GraphApi.ListGraphsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `GraphsListRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GraphsListRequest` | `graphsListRequestSchema` | `src/models/graphs-list-request.ts` |
| `ListGraphsResponse` | `listGraphsResponseSchema` | `src/models/list-graphs-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listMembers

- **Signature**: `listMembers(request?: GraphApi.ListMembersRequest, options?: RequestOptions): ApiPromise<ListMembersResponse, GraphApi.ListMembersError>`
- **Wire**: `POST /graph/members/list`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListMembersResponse`
- **Error**: `AmazonDetectiveError` with `kind: "api"`, an instance of `GraphApi.ListMembersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `GraphApi.ListMembersRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `GraphMembersListRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GraphMembersListRequest` | `graphMembersListRequestSchema` | `src/models/graph-members-list-request.ts` |
| `ListMembersResponse` | `listMembersResponseSchema` | `src/models/list-members-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### startMonitoringMember

- **Signature**: `startMonitoringMember(request?: GraphApi.StartMonitoringMemberRequest, options?: RequestOptions): ApiPromise<string, GraphApi.StartMonitoringMemberError>`
- **Wire**: `POST /graph/member/monitoringstate`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonDetectiveError` with `kind: "api"`, an instance of `GraphApi.StartMonitoringMemberError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `GraphApi.StartMonitoringMemberRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `GraphMemberMonitoringstateRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GraphMemberMonitoringstateRequest` | `graphMemberMonitoringstateRequestSchema` | `src/models/graph-member-monitoringstate-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateDatasourcePackages2

- **Signature**: `updateDatasourcePackages2(request?: GraphApi.UpdateDatasourcePackages2Request, options?: RequestOptions): ApiPromise<string, GraphApi.UpdateDatasourcePackages2Error>`
- **Wire**: `POST /graph/datasources/update`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonDetectiveError` with `kind: "api"`, an instance of `GraphApi.UpdateDatasourcePackages2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `GraphApi.UpdateDatasourcePackages2Request` (1):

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

