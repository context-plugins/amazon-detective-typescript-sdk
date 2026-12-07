<!-- Generated file — do not edit; regenerated with the SDK. -->

# Members — operations

Accessor: `client.members` · Source: `src/resources/members.ts` · 5 operations · Request and error types: namespace `Members`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-detective`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createMembers2

- **Signature**: `createMembers2(request?: Members.CreateMembers2Request, options?: RequestOptions): ApiPromise<CreateMembersResponse, Members.CreateMembers2Error>`
- **Wire**: `POST /graph/members`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateMembersResponse`
- **Error**: `AmazonDetectiveError` with `kind: "api"`, an instance of `Members.CreateMembers2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Members.CreateMembers2Request` (1):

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

### deleteMembers2

- **Signature**: `deleteMembers2(request?: Members.DeleteMembers2Request, options?: RequestOptions): ApiPromise<DeleteMembersResponse, Members.DeleteMembers2Error>`
- **Wire**: `POST /graph/members/removal`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteMembersResponse`
- **Error**: `AmazonDetectiveError` with `kind: "api"`, an instance of `Members.DeleteMembers2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Members.DeleteMembers2Request` (1):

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

### getMembers2

- **Signature**: `getMembers2(request?: Members.GetMembers2Request, options?: RequestOptions): ApiPromise<GetMembersResponse, Members.GetMembers2Error>`
- **Wire**: `POST /graph/members/get`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetMembersResponse`
- **Error**: `AmazonDetectiveError` with `kind: "api"`, an instance of `Members.GetMembers2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Members.GetMembers2Request` (1):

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

### listMembers2

- **Signature**: `listMembers2(request?: Members.ListMembers2Request, options?: RequestOptions): ApiPromise<ListMembersResponse, Members.ListMembers2Error>`
- **Wire**: `POST /graph/members/list`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListMembersResponse`
- **Error**: `AmazonDetectiveError` with `kind: "api"`, an instance of `Members.ListMembers2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Members.ListMembers2Request` (1):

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

### startMonitoringMember2

- **Signature**: `startMonitoringMember2(request?: Members.StartMonitoringMember2Request, options?: RequestOptions): ApiPromise<string, Members.StartMonitoringMember2Error>`
- **Wire**: `POST /graph/member/monitoringstate`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonDetectiveError` with `kind: "api"`, an instance of `Members.StartMonitoringMember2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Members.StartMonitoringMember2Request` (1):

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

