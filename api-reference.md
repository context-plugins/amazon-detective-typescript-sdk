# Reference

> Source: [AmazonDetectiveClient](src/client.ts)

## DataSources

> Source: [DataSources](src/resources/data-sources.ts)

<details>
<summary><code>batchGetGraphMemberDatasources(request?: DataSources.BatchGetGraphMemberDatasourcesRequest, options?: RequestOptions): ApiPromise&lt;BatchGetGraphMemberDatasourcesResponse, DataSources.BatchGetGraphMemberDatasourcesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets data source package information for the behavior graph.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.dataSources.batchGetGraphMemberDatasources();
  // TODO: Handle 'response' of type BatchGetGraphMemberDatasourcesResponse
} catch (err) {
  // TODO: Handle 'err' of type DataSources.BatchGetGraphMemberDatasourcesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dataSources.batchGetGraphMemberDatasources().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BatchGetGraphMemberDatasourcesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[GraphDatasourcesGetRequest](src/models/graph-datasources-get-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dataSources.batchGetGraphMemberDatasources(request)`

- **OnSuccess**: <code>[BatchGetGraphMemberDatasourcesResponse](src/models/batch-get-graph-member-datasources-response.ts)</code>
- **OnError**: throws <code>[DataSources.BatchGetGraphMemberDatasourcesError](src/resources/data-sources.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dataSources.batchGetGraphMemberDatasources(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BatchGetGraphMemberDatasourcesResponse, DataSources.BatchGetGraphMemberDatasourcesError&gt;</code>, with `result.value` of type <code>[BatchGetGraphMemberDatasourcesResponse](src/models/batch-get-graph-member-datasources-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDetectiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>batchGetMembershipDatasources(request?: DataSources.BatchGetMembershipDatasourcesRequest, options?: RequestOptions): ApiPromise&lt;BatchGetMembershipDatasourcesResponse, DataSources.BatchGetMembershipDatasourcesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information on the data source package history for an account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.dataSources.batchGetMembershipDatasources();
  // TODO: Handle 'response' of type BatchGetMembershipDatasourcesResponse
} catch (err) {
  // TODO: Handle 'err' of type DataSources.BatchGetMembershipDatasourcesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dataSources.batchGetMembershipDatasources().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BatchGetMembershipDatasourcesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[MembershipDatasourcesGetRequest](src/models/membership-datasources-get-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dataSources.batchGetMembershipDatasources(request)`

- **OnSuccess**: <code>[BatchGetMembershipDatasourcesResponse](src/models/batch-get-membership-datasources-response.ts)</code>
- **OnError**: throws <code>[DataSources.BatchGetMembershipDatasourcesError](src/resources/data-sources.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dataSources.batchGetMembershipDatasources(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BatchGetMembershipDatasourcesResponse, DataSources.BatchGetMembershipDatasourcesError&gt;</code>, with `result.value` of type <code>[BatchGetMembershipDatasourcesResponse](src/models/batch-get-membership-datasources-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDetectiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listDatasourcePackages(request?: DataSources.ListDatasourcePackagesRequest, options?: RequestOptions): ApiPromise&lt;ListDatasourcePackagesResponse, DataSources.ListDatasourcePackagesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists data source packages in the behavior graph.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.dataSources.listDatasourcePackages();
  // TODO: Handle 'response' of type ListDatasourcePackagesResponse
} catch (err) {
  // TODO: Handle 'err' of type DataSources.ListDatasourcePackagesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dataSources.listDatasourcePackages().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListDatasourcePackagesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[GraphDatasourcesListRequest](src/models/graph-datasources-list-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dataSources.listDatasourcePackages(request)`

- **OnSuccess**: <code>[ListDatasourcePackagesResponse](src/models/list-datasource-packages-response.ts)</code>
- **OnError**: throws <code>[DataSources.ListDatasourcePackagesError](src/resources/data-sources.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dataSources.listDatasourcePackages(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListDatasourcePackagesResponse, DataSources.ListDatasourcePackagesError&gt;</code>, with `result.value` of type <code>[ListDatasourcePackagesResponse](src/models/list-datasource-packages-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDetectiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateDatasourcePackages(request?: DataSources.UpdateDatasourcePackagesRequest, options?: RequestOptions): ApiPromise&lt;string, DataSources.UpdateDatasourcePackagesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts a data source package for the Detective behavior graph.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.dataSources.updateDatasourcePackages();
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type DataSources.UpdateDatasourcePackagesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dataSources.updateDatasourcePackages().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[GraphDatasourcesUpdateRequest](src/models/graph-datasources-update-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dataSources.updateDatasourcePackages(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[DataSources.UpdateDatasourcePackagesError](src/resources/data-sources.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dataSources.updateDatasourcePackages(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, DataSources.UpdateDatasourcePackagesError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDetectiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## GraphApi

> Source: [GraphApi](src/resources/graph-api.ts)

<details>
<summary><code>batchGetGraphMemberDatasources2(request?: GraphApi.BatchGetGraphMemberDatasources2Request, options?: RequestOptions): ApiPromise&lt;BatchGetGraphMemberDatasourcesResponse, GraphApi.BatchGetGraphMemberDatasources2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets data source package information for the behavior graph.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.graphApi.batchGetGraphMemberDatasources2();
  // TODO: Handle 'response' of type BatchGetGraphMemberDatasourcesResponse
} catch (err) {
  // TODO: Handle 'err' of type GraphApi.BatchGetGraphMemberDatasources2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.graphApi.batchGetGraphMemberDatasources2().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BatchGetGraphMemberDatasourcesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[GraphDatasourcesGetRequest](src/models/graph-datasources-get-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.graphApi.batchGetGraphMemberDatasources2(request)`

- **OnSuccess**: <code>[BatchGetGraphMemberDatasourcesResponse](src/models/batch-get-graph-member-datasources-response.ts)</code>
- **OnError**: throws <code>[GraphApi.BatchGetGraphMemberDatasources2Error](src/resources/graph-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.graphApi.batchGetGraphMemberDatasources2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BatchGetGraphMemberDatasourcesResponse, GraphApi.BatchGetGraphMemberDatasources2Error&gt;</code>, with `result.value` of type <code>[BatchGetGraphMemberDatasourcesResponse](src/models/batch-get-graph-member-datasources-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDetectiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createGraph(request?: GraphApi.CreateGraphRequest, options?: RequestOptions): ApiPromise&lt;CreateGraphResponse, GraphApi.CreateGraphError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new behavior graph for the calling account, and sets that account as the administrator account. This operation is called by the account that is enabling Detective. The operation also enables Detective for the calling account in the currently selected Region. It returns the ARN of the new behavior graph. CreateGraph triggers a process to create the corresponding data tables for the new behavior graph. An account can only be the administrator account for one behavior graph within a Region. If the same account calls CreateGraph with the same administrator account, it always returns the same behavior graph ARN. It does not create a new behavior graph.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.graphApi.createGraph();
  // TODO: Handle 'response' of type CreateGraphResponse
} catch (err) {
  // TODO: Handle 'err' of type GraphApi.CreateGraphError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.graphApi.createGraph().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateGraphResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[GraphRequest](src/models/graph-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.graphApi.createGraph(request)`

- **OnSuccess**: <code>[CreateGraphResponse](src/models/create-graph-response.ts)</code>
- **OnError**: throws <code>[GraphApi.CreateGraphError](src/resources/graph-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.graphApi.createGraph(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateGraphResponse, GraphApi.CreateGraphError&gt;</code>, with `result.value` of type <code>[CreateGraphResponse](src/models/create-graph-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDetectiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createMembers(request?: GraphApi.CreateMembersRequest, options?: RequestOptions): ApiPromise&lt;CreateMembersResponse, GraphApi.CreateMembersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

CreateMembers is used to send invitations to accounts. For the organization behavior graph, the Detective administrator account uses CreateMembers to enable organization accounts as member accounts. For invited accounts, CreateMembers sends a request to invite the specified Amazon Web Services accounts to be member accounts in the behavior graph. This operation can only be called by the administrator account for a behavior graph. CreateMembers verifies the accounts and then invites the verified accounts. The administrator can optionally specify to not send invitation emails to the member accounts. This would be used when the administrator manages their member accounts centrally. For organization accounts in the organization behavior graph, CreateMembers attempts to enable the accounts. The organization accounts do not receive invitations. The request provides the behavior graph ARN and the list of accounts to invite or to enable. The response separates the requested accounts into two lists: The accounts that CreateMembers was able to process. For invited accounts, includes member accounts that are being verified, that have passed verification and are to be invited, and that have fa

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.graphApi.createMembers();
  // TODO: Handle 'response' of type CreateMembersResponse
} catch (err) {
  // TODO: Handle 'err' of type GraphApi.CreateMembersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.graphApi.createMembers().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateMembersResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[GraphMembersRequest](src/models/graph-members-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.graphApi.createMembers(request)`

- **OnSuccess**: <code>[CreateMembersResponse](src/models/create-members-response.ts)</code>
- **OnError**: throws <code>[GraphApi.CreateMembersError](src/resources/graph-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.graphApi.createMembers(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateMembersResponse, GraphApi.CreateMembersError&gt;</code>, with `result.value` of type <code>[CreateMembersResponse](src/models/create-members-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDetectiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteGraph(request?: GraphApi.DeleteGraphRequest, options?: RequestOptions): ApiPromise&lt;string, GraphApi.DeleteGraphError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Disables the specified behavior graph and queues it to be deleted. This operation removes the behavior graph from each member account's list of behavior graphs. DeleteGraph can only be called by the administrator account for a behavior graph.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.graphApi.deleteGraph();
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type GraphApi.DeleteGraphError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.graphApi.deleteGraph().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[GraphRemovalRequest](src/models/graph-removal-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.graphApi.deleteGraph(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[GraphApi.DeleteGraphError](src/resources/graph-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.graphApi.deleteGraph(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, GraphApi.DeleteGraphError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDetectiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteMembers(request?: GraphApi.DeleteMembersRequest, options?: RequestOptions): ApiPromise&lt;DeleteMembersResponse, GraphApi.DeleteMembersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes the specified member accounts from the behavior graph. The removed accounts no longer contribute data to the behavior graph. This operation can only be called by the administrator account for the behavior graph. For invited accounts, the removed accounts are deleted from the list of accounts in the behavior graph. To restore the account, the administrator account must send another invitation. For organization accounts in the organization behavior graph, the Detective administrator account can always enable the organization account again. Organization accounts that are not enabled as member accounts are not included in the ListMembers results for the organization behavior graph. An administrator account cannot use DeleteMembers to remove their own account from the behavior graph. To disable a behavior graph, the administrator account uses the DeleteGraph API method.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.graphApi.deleteMembers();
  // TODO: Handle 'response' of type DeleteMembersResponse
} catch (err) {
  // TODO: Handle 'err' of type GraphApi.DeleteMembersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.graphApi.deleteMembers().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteMembersResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[GraphMembersRemovalRequest](src/models/graph-members-removal-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.graphApi.deleteMembers(request)`

- **OnSuccess**: <code>[DeleteMembersResponse](src/models/delete-members-response.ts)</code>
- **OnError**: throws <code>[GraphApi.DeleteMembersError](src/resources/graph-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.graphApi.deleteMembers(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteMembersResponse, GraphApi.DeleteMembersError&gt;</code>, with `result.value` of type <code>[DeleteMembersResponse](src/models/delete-members-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDetectiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getMembers(request?: GraphApi.GetMembersRequest, options?: RequestOptions): ApiPromise&lt;GetMembersResponse, GraphApi.GetMembersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the membership details for specified member accounts for a behavior graph.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.graphApi.getMembers();
  // TODO: Handle 'response' of type GetMembersResponse
} catch (err) {
  // TODO: Handle 'err' of type GraphApi.GetMembersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.graphApi.getMembers().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetMembersResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[GraphMembersGetRequest](src/models/graph-members-get-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.graphApi.getMembers(request)`

- **OnSuccess**: <code>[GetMembersResponse](src/models/get-members-response.ts)</code>
- **OnError**: throws <code>[GraphApi.GetMembersError](src/resources/graph-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.graphApi.getMembers(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetMembersResponse, GraphApi.GetMembersError&gt;</code>, with `result.value` of type <code>[GetMembersResponse](src/models/get-members-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDetectiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listDatasourcePackages2(request?: GraphApi.ListDatasourcePackages2Request, options?: RequestOptions): ApiPromise&lt;ListDatasourcePackagesResponse, GraphApi.ListDatasourcePackages2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists data source packages in the behavior graph.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.graphApi.listDatasourcePackages2();
  // TODO: Handle 'response' of type ListDatasourcePackagesResponse
} catch (err) {
  // TODO: Handle 'err' of type GraphApi.ListDatasourcePackages2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.graphApi.listDatasourcePackages2().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListDatasourcePackagesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[GraphDatasourcesListRequest](src/models/graph-datasources-list-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.graphApi.listDatasourcePackages2(request)`

- **OnSuccess**: <code>[ListDatasourcePackagesResponse](src/models/list-datasource-packages-response.ts)</code>
- **OnError**: throws <code>[GraphApi.ListDatasourcePackages2Error](src/resources/graph-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.graphApi.listDatasourcePackages2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListDatasourcePackagesResponse, GraphApi.ListDatasourcePackages2Error&gt;</code>, with `result.value` of type <code>[ListDatasourcePackagesResponse](src/models/list-datasource-packages-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDetectiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listGraphs(request?: GraphApi.ListGraphsRequest, options?: RequestOptions): ApiPromise&lt;ListGraphsResponse, GraphApi.ListGraphsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the list of behavior graphs that the calling account is an administrator account of. This operation can only be called by an administrator account. Because an account can currently only be the administrator of one behavior graph within a Region, the results always contain a single behavior graph.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.graphApi.listGraphs();
  // TODO: Handle 'response' of type ListGraphsResponse
} catch (err) {
  // TODO: Handle 'err' of type GraphApi.ListGraphsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.graphApi.listGraphs().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListGraphsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[GraphsListRequest](src/models/graphs-list-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.graphApi.listGraphs(request)`

- **OnSuccess**: <code>[ListGraphsResponse](src/models/list-graphs-response.ts)</code>
- **OnError**: throws <code>[GraphApi.ListGraphsError](src/resources/graph-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.graphApi.listGraphs(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListGraphsResponse, GraphApi.ListGraphsError&gt;</code>, with `result.value` of type <code>[ListGraphsResponse](src/models/list-graphs-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDetectiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listMembers(request?: GraphApi.ListMembersRequest, options?: RequestOptions): ApiPromise&lt;ListMembersResponse, GraphApi.ListMembersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the list of member accounts for a behavior graph. For invited accounts, the results do not include member accounts that were removed from the behavior graph. For the organization behavior graph, the results do not include organization accounts that the Detective administrator account has not enabled as member accounts.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.graphApi.listMembers();
  // TODO: Handle 'response' of type ListMembersResponse
} catch (err) {
  // TODO: Handle 'err' of type GraphApi.ListMembersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.graphApi.listMembers().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListMembersResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[GraphMembersListRequest](src/models/graph-members-list-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.graphApi.listMembers(request)`

- **OnSuccess**: <code>[ListMembersResponse](src/models/list-members-response.ts)</code>
- **OnError**: throws <code>[GraphApi.ListMembersError](src/resources/graph-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.graphApi.listMembers(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListMembersResponse, GraphApi.ListMembersError&gt;</code>, with `result.value` of type <code>[ListMembersResponse](src/models/list-members-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDetectiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startMonitoringMember(request?: GraphApi.StartMonitoringMemberRequest, options?: RequestOptions): ApiPromise&lt;string, GraphApi.StartMonitoringMemberError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Sends a request to enable data ingest for a member account that has a status of ACCEPTED_BUT_DISABLED. For valid member accounts, the status is updated as follows. If Detective enabled the member account, then the new status is ENABLED. If Detective cannot enable the member account, the status remains ACCEPTED_BUT_DISABLED.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.graphApi.startMonitoringMember();
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type GraphApi.StartMonitoringMemberError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.graphApi.startMonitoringMember().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[GraphMemberMonitoringstateRequest](src/models/graph-member-monitoringstate-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.graphApi.startMonitoringMember(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[GraphApi.StartMonitoringMemberError](src/resources/graph-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.graphApi.startMonitoringMember(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, GraphApi.StartMonitoringMemberError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDetectiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateDatasourcePackages2(request?: GraphApi.UpdateDatasourcePackages2Request, options?: RequestOptions): ApiPromise&lt;string, GraphApi.UpdateDatasourcePackages2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts a data source package for the Detective behavior graph.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.graphApi.updateDatasourcePackages2();
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type GraphApi.UpdateDatasourcePackages2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.graphApi.updateDatasourcePackages2().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[GraphDatasourcesUpdateRequest](src/models/graph-datasources-update-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.graphApi.updateDatasourcePackages2(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[GraphApi.UpdateDatasourcePackages2Error](src/resources/graph-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.graphApi.updateDatasourcePackages2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, GraphApi.UpdateDatasourcePackages2Error&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDetectiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Investigations

> Source: [Investigations](src/resources/investigations.ts)

<details>
<summary><code>getInvestigation(request?: Investigations.GetInvestigationRequest, options?: RequestOptions): ApiPromise&lt;GetInvestigationResponse, Investigations.GetInvestigationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Detective investigations lets you investigate IAM users and IAM roles using indicators of compromise. An indicator of compromise (IOC) is an artifact observed in or on a network, system, or environment that can (with a high level of confidence) identify malicious activity or a security incident. GetInvestigation returns the investigation results of an investigation for a behavior graph.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.investigations.getInvestigation();
  // TODO: Handle 'response' of type GetInvestigationResponse
} catch (err) {
  // TODO: Handle 'err' of type Investigations.GetInvestigationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.investigations.getInvestigation().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetInvestigationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[InvestigationsGetInvestigationRequest](src/models/investigations-get-investigation-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.investigations.getInvestigation(request)`

- **OnSuccess**: <code>[GetInvestigationResponse](src/models/get-investigation-response.ts)</code>
- **OnError**: throws <code>[Investigations.GetInvestigationError](src/resources/investigations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.investigations.getInvestigation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetInvestigationResponse, Investigations.GetInvestigationError&gt;</code>, with `result.value` of type <code>[GetInvestigationResponse](src/models/get-investigation-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDetectiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listIndicators(request?: Investigations.ListIndicatorsRequest, options?: RequestOptions): ApiPromise&lt;ListIndicatorsResponse, Investigations.ListIndicatorsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the indicators from an investigation. You can use the information from the indicators to determine if an IAM user and/or IAM role is involved in an unusual activity that could indicate malicious behavior and its impact.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.investigations.listIndicators();
  // TODO: Handle 'response' of type ListIndicatorsResponse
} catch (err) {
  // TODO: Handle 'err' of type Investigations.ListIndicatorsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.investigations.listIndicators().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListIndicatorsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[InvestigationsListIndicatorsRequest](src/models/investigations-list-indicators-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.investigations.listIndicators(request)`

- **OnSuccess**: <code>[ListIndicatorsResponse](src/models/list-indicators-response.ts)</code>
- **OnError**: throws <code>[Investigations.ListIndicatorsError](src/resources/investigations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.investigations.listIndicators(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListIndicatorsResponse, Investigations.ListIndicatorsError&gt;</code>, with `result.value` of type <code>[ListIndicatorsResponse](src/models/list-indicators-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDetectiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listInvestigations(request?: Investigations.ListInvestigationsRequest, options?: RequestOptions): ApiPromise&lt;ListInvestigationsResponse, Investigations.ListInvestigationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Detective investigations lets you investigate IAM users and IAM roles using indicators of compromise. An indicator of compromise (IOC) is an artifact observed in or on a network, system, or environment that can (with a high level of confidence) identify malicious activity or a security incident. ListInvestigations lists all active Detective investigations.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.investigations.listInvestigations();
  // TODO: Handle 'response' of type ListInvestigationsResponse
} catch (err) {
  // TODO: Handle 'err' of type Investigations.ListInvestigationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.investigations.listInvestigations().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListInvestigationsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[InvestigationsListInvestigationsRequest](src/models/investigations-list-investigations-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.investigations.listInvestigations(request)`

- **OnSuccess**: <code>[ListInvestigationsResponse](src/models/list-investigations-response.ts)</code>
- **OnError**: throws <code>[Investigations.ListInvestigationsError](src/resources/investigations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.investigations.listInvestigations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListInvestigationsResponse, Investigations.ListInvestigationsError&gt;</code>, with `result.value` of type <code>[ListInvestigationsResponse](src/models/list-investigations-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDetectiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startInvestigation(request?: Investigations.StartInvestigationRequest, options?: RequestOptions): ApiPromise&lt;StartInvestigationResponse, Investigations.StartInvestigationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Detective investigations lets you investigate IAM users and IAM roles using indicators of compromise. An indicator of compromise (IOC) is an artifact observed in or on a network, system, or environment that can (with a high level of confidence) identify malicious activity or a security incident. StartInvestigation initiates an investigation on an entity in a behavior graph.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.investigations.startInvestigation();
  // TODO: Handle 'response' of type StartInvestigationResponse
} catch (err) {
  // TODO: Handle 'err' of type Investigations.StartInvestigationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.investigations.startInvestigation().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartInvestigationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[InvestigationsStartInvestigationRequest](src/models/investigations-start-investigation-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.investigations.startInvestigation(request)`

- **OnSuccess**: <code>[StartInvestigationResponse](src/models/start-investigation-response.ts)</code>
- **OnError**: throws <code>[Investigations.StartInvestigationError](src/resources/investigations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.investigations.startInvestigation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartInvestigationResponse, Investigations.StartInvestigationError&gt;</code>, with `result.value` of type <code>[StartInvestigationResponse](src/models/start-investigation-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDetectiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateInvestigationState(request?: Investigations.UpdateInvestigationStateRequest, options?: RequestOptions): ApiPromise&lt;string, Investigations.UpdateInvestigationStateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the state of an investigation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.investigations.updateInvestigationState();
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Investigations.UpdateInvestigationStateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.investigations.updateInvestigationState().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[InvestigationsUpdateInvestigationStateRequest](src/models/investigations-update-investigation-state-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.investigations.updateInvestigationState(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Investigations.UpdateInvestigationStateError](src/resources/investigations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.investigations.updateInvestigationState(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Investigations.UpdateInvestigationStateError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDetectiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Invitations

> Source: [Invitations](src/resources/invitations.ts)

<details>
<summary><code>acceptInvitation(request?: Invitations.AcceptInvitationRequest, options?: RequestOptions): ApiPromise&lt;string, Invitations.AcceptInvitationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Accepts an invitation for the member account to contribute data to a behavior graph. This operation can only be called by an invited member account. The request provides the ARN of behavior graph. The member account status in the graph must be INVITED.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.invitations.acceptInvitation();
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Invitations.AcceptInvitationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.invitations.acceptInvitation().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[InvitationRequest](src/models/invitation-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.invitations.acceptInvitation(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Invitations.AcceptInvitationError](src/resources/invitations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.invitations.acceptInvitation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Invitations.AcceptInvitationError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDetectiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>disassociateMembership(request?: Invitations.DisassociateMembershipRequest, options?: RequestOptions): ApiPromise&lt;string, Invitations.DisassociateMembershipError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes the member account from the specified behavior graph. This operation can only be called by an invited member account that has the ENABLED status. DisassociateMembership cannot be called by an organization account in the organization behavior graph. For the organization behavior graph, the Detective administrator account determines which organization accounts to enable or disable as member accounts.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.invitations.disassociateMembership();
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Invitations.DisassociateMembershipError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.invitations.disassociateMembership().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[MembershipRemovalRequest](src/models/membership-removal-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.invitations.disassociateMembership(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Invitations.DisassociateMembershipError](src/resources/invitations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.invitations.disassociateMembership(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Invitations.DisassociateMembershipError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDetectiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listInvitations(request?: Invitations.ListInvitationsRequest, options?: RequestOptions): ApiPromise&lt;ListInvitationsResponse, Invitations.ListInvitationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the list of open and accepted behavior graph invitations for the member account. This operation can only be called by an invited member account. Open invitations are invitations that the member account has not responded to. The results do not include behavior graphs for which the member account declined the invitation. The results also do not include behavior graphs that the member account resigned from or was removed from.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.invitations.listInvitations();
  // TODO: Handle 'response' of type ListInvitationsResponse
} catch (err) {
  // TODO: Handle 'err' of type Invitations.ListInvitationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.invitations.listInvitations().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListInvitationsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[InvitationsListRequest](src/models/invitations-list-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.invitations.listInvitations(request)`

- **OnSuccess**: <code>[ListInvitationsResponse](src/models/list-invitations-response.ts)</code>
- **OnError**: throws <code>[Invitations.ListInvitationsError](src/resources/invitations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.invitations.listInvitations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListInvitationsResponse, Invitations.ListInvitationsError&gt;</code>, with `result.value` of type <code>[ListInvitationsResponse](src/models/list-invitations-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDetectiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>rejectInvitation(request?: Invitations.RejectInvitationRequest, options?: RequestOptions): ApiPromise&lt;string, Invitations.RejectInvitationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Rejects an invitation to contribute the account data to a behavior graph. This operation must be called by an invited member account that has the INVITED status. RejectInvitation cannot be called by an organization account in the organization behavior graph. In the organization behavior graph, organization accounts do not receive an invitation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.invitations.rejectInvitation();
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Invitations.RejectInvitationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.invitations.rejectInvitation().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[InvitationRemovalRequest](src/models/invitation-removal-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.invitations.rejectInvitation(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Invitations.RejectInvitationError](src/resources/invitations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.invitations.rejectInvitation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Invitations.RejectInvitationError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDetectiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Members

> Source: [Members](src/resources/members.ts)

<details>
<summary><code>createMembers2(request?: Members.CreateMembers2Request, options?: RequestOptions): ApiPromise&lt;CreateMembersResponse, Members.CreateMembers2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

CreateMembers is used to send invitations to accounts. For the organization behavior graph, the Detective administrator account uses CreateMembers to enable organization accounts as member accounts. For invited accounts, CreateMembers sends a request to invite the specified Amazon Web Services accounts to be member accounts in the behavior graph. This operation can only be called by the administrator account for a behavior graph. CreateMembers verifies the accounts and then invites the verified accounts. The administrator can optionally specify to not send invitation emails to the member accounts. This would be used when the administrator manages their member accounts centrally. For organization accounts in the organization behavior graph, CreateMembers attempts to enable the accounts. The organization accounts do not receive invitations. The request provides the behavior graph ARN and the list of accounts to invite or to enable. The response separates the requested accounts into two lists: The accounts that CreateMembers was able to process. For invited accounts, includes member accounts that are being verified, that have passed verification and are to be invited, and that have fa

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.members.createMembers2();
  // TODO: Handle 'response' of type CreateMembersResponse
} catch (err) {
  // TODO: Handle 'err' of type Members.CreateMembers2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.members.createMembers2().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateMembersResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[GraphMembersRequest](src/models/graph-members-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.members.createMembers2(request)`

- **OnSuccess**: <code>[CreateMembersResponse](src/models/create-members-response.ts)</code>
- **OnError**: throws <code>[Members.CreateMembers2Error](src/resources/members.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.members.createMembers2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateMembersResponse, Members.CreateMembers2Error&gt;</code>, with `result.value` of type <code>[CreateMembersResponse](src/models/create-members-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDetectiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteMembers2(request?: Members.DeleteMembers2Request, options?: RequestOptions): ApiPromise&lt;DeleteMembersResponse, Members.DeleteMembers2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes the specified member accounts from the behavior graph. The removed accounts no longer contribute data to the behavior graph. This operation can only be called by the administrator account for the behavior graph. For invited accounts, the removed accounts are deleted from the list of accounts in the behavior graph. To restore the account, the administrator account must send another invitation. For organization accounts in the organization behavior graph, the Detective administrator account can always enable the organization account again. Organization accounts that are not enabled as member accounts are not included in the ListMembers results for the organization behavior graph. An administrator account cannot use DeleteMembers to remove their own account from the behavior graph. To disable a behavior graph, the administrator account uses the DeleteGraph API method.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.members.deleteMembers2();
  // TODO: Handle 'response' of type DeleteMembersResponse
} catch (err) {
  // TODO: Handle 'err' of type Members.DeleteMembers2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.members.deleteMembers2().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteMembersResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[GraphMembersRemovalRequest](src/models/graph-members-removal-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.members.deleteMembers2(request)`

- **OnSuccess**: <code>[DeleteMembersResponse](src/models/delete-members-response.ts)</code>
- **OnError**: throws <code>[Members.DeleteMembers2Error](src/resources/members.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.members.deleteMembers2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteMembersResponse, Members.DeleteMembers2Error&gt;</code>, with `result.value` of type <code>[DeleteMembersResponse](src/models/delete-members-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDetectiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getMembers2(request?: Members.GetMembers2Request, options?: RequestOptions): ApiPromise&lt;GetMembersResponse, Members.GetMembers2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the membership details for specified member accounts for a behavior graph.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.members.getMembers2();
  // TODO: Handle 'response' of type GetMembersResponse
} catch (err) {
  // TODO: Handle 'err' of type Members.GetMembers2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.members.getMembers2().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetMembersResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[GraphMembersGetRequest](src/models/graph-members-get-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.members.getMembers2(request)`

- **OnSuccess**: <code>[GetMembersResponse](src/models/get-members-response.ts)</code>
- **OnError**: throws <code>[Members.GetMembers2Error](src/resources/members.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.members.getMembers2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetMembersResponse, Members.GetMembers2Error&gt;</code>, with `result.value` of type <code>[GetMembersResponse](src/models/get-members-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDetectiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listMembers2(request?: Members.ListMembers2Request, options?: RequestOptions): ApiPromise&lt;ListMembersResponse, Members.ListMembers2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the list of member accounts for a behavior graph. For invited accounts, the results do not include member accounts that were removed from the behavior graph. For the organization behavior graph, the results do not include organization accounts that the Detective administrator account has not enabled as member accounts.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.members.listMembers2();
  // TODO: Handle 'response' of type ListMembersResponse
} catch (err) {
  // TODO: Handle 'err' of type Members.ListMembers2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.members.listMembers2().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListMembersResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[GraphMembersListRequest](src/models/graph-members-list-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.members.listMembers2(request)`

- **OnSuccess**: <code>[ListMembersResponse](src/models/list-members-response.ts)</code>
- **OnError**: throws <code>[Members.ListMembers2Error](src/resources/members.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.members.listMembers2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListMembersResponse, Members.ListMembers2Error&gt;</code>, with `result.value` of type <code>[ListMembersResponse](src/models/list-members-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDetectiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startMonitoringMember2(request?: Members.StartMonitoringMember2Request, options?: RequestOptions): ApiPromise&lt;string, Members.StartMonitoringMember2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Sends a request to enable data ingest for a member account that has a status of ACCEPTED_BUT_DISABLED. For valid member accounts, the status is updated as follows. If Detective enabled the member account, then the new status is ENABLED. If Detective cannot enable the member account, the status remains ACCEPTED_BUT_DISABLED.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.members.startMonitoringMember2();
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Members.StartMonitoringMember2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.members.startMonitoringMember2().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[GraphMemberMonitoringstateRequest](src/models/graph-member-monitoringstate-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.members.startMonitoringMember2(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Members.StartMonitoringMember2Error](src/resources/members.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.members.startMonitoringMember2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Members.StartMonitoringMember2Error&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDetectiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Organizations

> Source: [Organizations](src/resources/organizations.ts)

<details>
<summary><code>describeOrganizationConfiguration(request?: Organizations.DescribeOrganizationConfigurationRequest, options?: RequestOptions): ApiPromise&lt;DescribeOrganizationConfigurationResponse, Organizations.DescribeOrganizationConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about the configuration for the organization behavior graph. Currently indicates whether to automatically enable new organization accounts as member accounts. Can only be called by the Detective administrator account for the organization.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.organizations.describeOrganizationConfiguration();
  // TODO: Handle 'response' of type DescribeOrganizationConfigurationResponse
} catch (err) {
  // TODO: Handle 'err' of type Organizations.DescribeOrganizationConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.organizations.describeOrganizationConfiguration().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeOrganizationConfigurationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[OrgsDescribeOrganizationConfigurationRequest](src/models/orgs-describe-organization-configuration-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.organizations.describeOrganizationConfiguration(request)`

- **OnSuccess**: <code>[DescribeOrganizationConfigurationResponse](src/models/describe-organization-configuration-response.ts)</code>
- **OnError**: throws <code>[Organizations.DescribeOrganizationConfigurationError](src/resources/organizations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.organizations.describeOrganizationConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeOrganizationConfigurationResponse, Organizations.DescribeOrganizationConfigurationError&gt;</code>, with `result.value` of type <code>[DescribeOrganizationConfigurationResponse](src/models/describe-organization-configuration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDetectiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>disableOrganizationAdminAccount(options?: RequestOptions): ApiPromise&lt;string, Organizations.DisableOrganizationAdminAccountError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes the Detective administrator account in the current Region. Deletes the organization behavior graph. Can only be called by the organization management account. Removing the Detective administrator account does not affect the delegated administrator account for Detective in Organizations. To remove the delegated administrator account in Organizations, use the Organizations API. Removing the delegated administrator account also removes the Detective administrator account in all Regions, except for Regions where the Detective administrator account is the organization management account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.organizations.disableOrganizationAdminAccount();
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Organizations.DisableOrganizationAdminAccountError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.organizations.disableOrganizationAdminAccount().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.organizations.disableOrganizationAdminAccount()`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Organizations.DisableOrganizationAdminAccountError](src/resources/organizations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.organizations.disableOrganizationAdminAccount().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Organizations.DisableOrganizationAdminAccountError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDetectiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>enableOrganizationAdminAccount(request?: Organizations.EnableOrganizationAdminAccountRequest, options?: RequestOptions): ApiPromise&lt;string, Organizations.EnableOrganizationAdminAccountError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Designates the Detective administrator account for the organization in the current Region. If the account does not have Detective enabled, then enables Detective for that account and creates a new behavior graph. Can only be called by the organization management account. If the organization has a delegated administrator account in Organizations, then the Detective administrator account must be either the delegated administrator account or the organization management account. If the organization does not have a delegated administrator account in Organizations, then you can choose any account in the organization. If you choose an account other than the organization management account, Detective calls Organizations to make that account the delegated administrator account for Detective. The organization management account cannot be the delegated administrator account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.organizations.enableOrganizationAdminAccount();
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Organizations.EnableOrganizationAdminAccountError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.organizations.enableOrganizationAdminAccount().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[OrgsEnableAdminAccountRequest](src/models/orgs-enable-admin-account-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.organizations.enableOrganizationAdminAccount(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Organizations.EnableOrganizationAdminAccountError](src/resources/organizations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.organizations.enableOrganizationAdminAccount(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Organizations.EnableOrganizationAdminAccountError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDetectiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listOrganizationAdminAccounts(request?: Organizations.ListOrganizationAdminAccountsRequest, options?: RequestOptions): ApiPromise&lt;ListOrganizationAdminAccountsResponse, Organizations.ListOrganizationAdminAccountsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about the Detective administrator account for an organization. Can only be called by the organization management account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.organizations.listOrganizationAdminAccounts();
  // TODO: Handle 'response' of type ListOrganizationAdminAccountsResponse
} catch (err) {
  // TODO: Handle 'err' of type Organizations.ListOrganizationAdminAccountsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.organizations.listOrganizationAdminAccounts().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListOrganizationAdminAccountsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[OrgsAdminAccountslistRequest](src/models/orgs-admin-accountslist-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.organizations.listOrganizationAdminAccounts(request)`

- **OnSuccess**: <code>[ListOrganizationAdminAccountsResponse](src/models/list-organization-admin-accounts-response.ts)</code>
- **OnError**: throws <code>[Organizations.ListOrganizationAdminAccountsError](src/resources/organizations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.organizations.listOrganizationAdminAccounts(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListOrganizationAdminAccountsResponse, Organizations.ListOrganizationAdminAccountsError&gt;</code>, with `result.value` of type <code>[ListOrganizationAdminAccountsResponse](src/models/list-organization-admin-accounts-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDetectiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateOrganizationConfiguration(request?: Organizations.UpdateOrganizationConfigurationRequest, options?: RequestOptions): ApiPromise&lt;string, Organizations.UpdateOrganizationConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the configuration for the Organizations integration in the current Region. Can only be called by the Detective administrator account for the organization.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.organizations.updateOrganizationConfiguration();
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Organizations.UpdateOrganizationConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.organizations.updateOrganizationConfiguration().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[OrgsUpdateOrganizationConfigurationRequest](src/models/orgs-update-organization-configuration-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.organizations.updateOrganizationConfiguration(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Organizations.UpdateOrganizationConfigurationError](src/resources/organizations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.organizations.updateOrganizationConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Organizations.UpdateOrganizationConfigurationError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDetectiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Tags

> Source: [Tags](src/resources/tags.ts)

<details>
<summary><code>listTagsForResource(request: Tags.ListTagsForResourceRequest, options?: RequestOptions): ApiPromise&lt;ListTagsForResourceResponse, Tags.ListTagsForResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the tag values that are assigned to a behavior graph.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.listTagsForResource({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type ListTagsForResourceResponse
} catch (err) {
  // TODO: Handle 'err' of type Tags.ListTagsForResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags.listTagsForResource({ resourceArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListTagsForResourceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The ARN of the behavior graph for which to retrieve the tag values. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.listTagsForResource(request)`

- **OnSuccess**: <code>[ListTagsForResourceResponse](src/models/list-tags-for-resource-response.ts)</code>
- **OnError**: throws <code>[Tags.ListTagsForResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.listTagsForResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListTagsForResourceResponse, Tags.ListTagsForResourceError&gt;</code>, with `result.value` of type <code>[ListTagsForResourceResponse](src/models/list-tags-for-resource-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDetectiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagResource(request: Tags.TagResourceRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Tags.TagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Applies tag values to a behavior graph.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.tagResource({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Tags.TagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags.tagResource({ resourceArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The ARN of the behavior graph to assign the tags to. |
| <code>body?</code> | <code>[TagsRequest](src/models/tags-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.tagResource(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Tags.TagResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.tagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Tags.TagResourceError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDetectiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagResource(request: Tags.UntagResourceRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Tags.UntagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes tags from a behavior graph.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.untagResource({
    resourceArn: "some example string",
    tagKeys: ["some example string"],
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Tags.UntagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags
  .untagResource({ resourceArn: "some example string", tagKeys: ["some example string"] })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The ARN of the behavior graph to remove the tags from. |
| <code>tagKeys</code> | <code>string[]</code> | The tag keys of the tags to remove from the behavior graph. You can remove up to 50 tags at a time. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.untagResource(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Tags.UntagResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.untagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Tags.UntagResourceError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDetectiveError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

