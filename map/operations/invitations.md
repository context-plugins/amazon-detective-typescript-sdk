<!-- Generated file — do not edit; regenerated with the SDK. -->

# Invitations — operations

Accessor: `client.invitations` · Source: `src/resources/invitations.ts` · 4 operations · Request and error types: namespace `Invitations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-detective`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### acceptInvitation

- **Signature**: `acceptInvitation(request?: Invitations.AcceptInvitationRequest, options?: RequestOptions): ApiPromise<string, Invitations.AcceptInvitationError>`
- **Wire**: `PUT /invitation`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonDetectiveError` with `kind: "api"`, an instance of `Invitations.AcceptInvitationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Invitations.AcceptInvitationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `InvitationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `InvitationRequest` | `invitationRequestSchema` | `src/models/invitation-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### disassociateMembership

- **Signature**: `disassociateMembership(request?: Invitations.DisassociateMembershipRequest, options?: RequestOptions): ApiPromise<string, Invitations.DisassociateMembershipError>`
- **Wire**: `POST /membership/removal`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonDetectiveError` with `kind: "api"`, an instance of `Invitations.DisassociateMembershipError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Invitations.DisassociateMembershipRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `MembershipRemovalRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `MembershipRemovalRequest` | `membershipRemovalRequestSchema` | `src/models/membership-removal-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listInvitations

- **Signature**: `listInvitations(request?: Invitations.ListInvitationsRequest, options?: RequestOptions): ApiPromise<ListInvitationsResponse, Invitations.ListInvitationsError>`
- **Wire**: `POST /invitations/list`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListInvitationsResponse`
- **Error**: `AmazonDetectiveError` with `kind: "api"`, an instance of `Invitations.ListInvitationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Invitations.ListInvitationsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `InvitationsListRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `InvitationsListRequest` | `invitationsListRequestSchema` | `src/models/invitations-list-request.ts` |
| `ListInvitationsResponse` | `listInvitationsResponseSchema` | `src/models/list-invitations-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### rejectInvitation

- **Signature**: `rejectInvitation(request?: Invitations.RejectInvitationRequest, options?: RequestOptions): ApiPromise<string, Invitations.RejectInvitationError>`
- **Wire**: `POST /invitation/removal`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonDetectiveError` with `kind: "api"`, an instance of `Invitations.RejectInvitationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Invitations.RejectInvitationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `InvitationRemovalRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `InvitationRemovalRequest` | `invitationRemovalRequestSchema` | `src/models/invitation-removal-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

