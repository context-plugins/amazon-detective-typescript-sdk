<!-- Generated file — do not edit; regenerated with the SDK. -->

# Investigations — operations

Accessor: `client.investigations` · Source: `src/resources/investigations.ts` · 5 operations · Request and error types: namespace `Investigations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-detective`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getInvestigation

- **Signature**: `getInvestigation(request?: Investigations.GetInvestigationRequest, options?: RequestOptions): ApiPromise<GetInvestigationResponse, Investigations.GetInvestigationError>`
- **Wire**: `POST /investigations/getInvestigation`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetInvestigationResponse`
- **Error**: `AmazonDetectiveError` with `kind: "api"`, an instance of `Investigations.GetInvestigationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Investigations.GetInvestigationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `InvestigationsGetInvestigationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `InvestigationsGetInvestigationRequest` | `investigationsGetInvestigationRequestSchema` | `src/models/investigations-get-investigation-request.ts` |
| `GetInvestigationResponse` | `getInvestigationResponseSchema` | `src/models/get-investigation-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listIndicators

- **Signature**: `listIndicators(request?: Investigations.ListIndicatorsRequest, options?: RequestOptions): ApiPromise<ListIndicatorsResponse, Investigations.ListIndicatorsError>`
- **Wire**: `POST /investigations/listIndicators`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListIndicatorsResponse`
- **Error**: `AmazonDetectiveError` with `kind: "api"`, an instance of `Investigations.ListIndicatorsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Investigations.ListIndicatorsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `InvestigationsListIndicatorsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `InvestigationsListIndicatorsRequest` | `investigationsListIndicatorsRequestSchema` | `src/models/investigations-list-indicators-request.ts` |
| `ListIndicatorsResponse` | `listIndicatorsResponseSchema` | `src/models/list-indicators-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listInvestigations

- **Signature**: `listInvestigations(request?: Investigations.ListInvestigationsRequest, options?: RequestOptions): ApiPromise<ListInvestigationsResponse, Investigations.ListInvestigationsError>`
- **Wire**: `POST /investigations/listInvestigations`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListInvestigationsResponse`
- **Error**: `AmazonDetectiveError` with `kind: "api"`, an instance of `Investigations.ListInvestigationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Investigations.ListInvestigationsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `InvestigationsListInvestigationsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `InvestigationsListInvestigationsRequest` | `investigationsListInvestigationsRequestSchema` | `src/models/investigations-list-investigations-request.ts` |
| `ListInvestigationsResponse` | `listInvestigationsResponseSchema` | `src/models/list-investigations-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### startInvestigation

- **Signature**: `startInvestigation(request?: Investigations.StartInvestigationRequest, options?: RequestOptions): ApiPromise<StartInvestigationResponse, Investigations.StartInvestigationError>`
- **Wire**: `POST /investigations/startInvestigation`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartInvestigationResponse`
- **Error**: `AmazonDetectiveError` with `kind: "api"`, an instance of `Investigations.StartInvestigationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Investigations.StartInvestigationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `InvestigationsStartInvestigationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `InvestigationsStartInvestigationRequest` | `investigationsStartInvestigationRequestSchema` | `src/models/investigations-start-investigation-request.ts` |
| `StartInvestigationResponse` | `startInvestigationResponseSchema` | `src/models/start-investigation-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateInvestigationState

- **Signature**: `updateInvestigationState(request?: Investigations.UpdateInvestigationStateRequest, options?: RequestOptions): ApiPromise<string, Investigations.UpdateInvestigationStateError>`
- **Wire**: `POST /investigations/updateInvestigationState`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonDetectiveError` with `kind: "api"`, an instance of `Investigations.UpdateInvestigationStateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Investigations.UpdateInvestigationStateRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `InvestigationsUpdateInvestigationStateRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `InvestigationsUpdateInvestigationStateRequest` | `investigationsUpdateInvestigationStateRequestSchema` | `src/models/investigations-update-investigation-state-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

