import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { DataSources } from "./resources/data-sources.js";
import { GraphApi } from "./resources/graph-api.js";
import { Investigations } from "./resources/investigations.js";
import { Invitations } from "./resources/invitations.js";
import { Members } from "./resources/members.js";
import { Organizations } from "./resources/organizations.js";
import { Tags } from "./resources/tags.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * Generated from AWS's published Smithy model for Amazon Detective. 4 operation(s).
 */
export class AmazonDetectiveClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #dataSources?: DataSources;
  #graphApi?: GraphApi;
  #investigations?: Investigations;
  #invitations?: Invitations;
  #members?: Members;
  #organizations?: Organizations;
  #tags?: Tags;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "AMAZON_DETECTIVE_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "AmazonDetectiveClient/0.1.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "0.1.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  get dataSources(): DataSources {
    return (this.#dataSources ??= new DataSources(this.#rawClient, this.#servers, this.#auth));
  }

  get graphApi(): GraphApi {
    return (this.#graphApi ??= new GraphApi(this.#rawClient, this.#servers, this.#auth));
  }

  get investigations(): Investigations {
    return (this.#investigations ??= new Investigations(this.#rawClient, this.#servers, this.#auth));
  }

  get invitations(): Invitations {
    return (this.#invitations ??= new Invitations(this.#rawClient, this.#servers, this.#auth));
  }

  get members(): Members {
    return (this.#members ??= new Members(this.#rawClient, this.#servers, this.#auth));
  }

  get organizations(): Organizations {
    return (this.#organizations ??= new Organizations(this.#rawClient, this.#servers, this.#auth));
  }

  get tags(): Tags {
    return (this.#tags ??= new Tags(this.#rawClient, this.#servers, this.#auth));
  }
}
