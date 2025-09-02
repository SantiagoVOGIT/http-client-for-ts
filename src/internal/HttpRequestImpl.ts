import { HttpRequest } from "../HttpRequest";
import { HttpMethod } from "../util/HttpMethod";

/**
 * @internal
 */
export class HttpRequestImpl implements HttpRequest {

    private readonly _url: URL;
    private readonly _headers: Headers;
    private readonly _timeout: number | null;
    private readonly _method: HttpMethod | string;
    private readonly _body: unknown;
    private readonly _queryParams: URLSearchParams;
    private readonly _cache: RequestCache;
    private readonly _credentials: RequestCredentials;
    private readonly _keepalive: boolean;
    private readonly _mode: RequestMode;
    private readonly _signal: AbortSignal | null;
    private readonly _referrer: string;
    private readonly _referrerPolicy: ReferrerPolicy;

    public constructor(
        method: HttpMethod | string,
        url: URL,
        headers: Headers,
        timeout: number | null,
        signal: AbortSignal | null,
        queryParams: URLSearchParams,
        body: unknown,
        cache: RequestCache,
        credentials: RequestCredentials,
        keepalive: boolean,
        mode: RequestMode,
        referrer: string,
        referrerPolicy: ReferrerPolicy
    ) {
        this._method = method;
        this._url = url;
        this._headers = headers;
        this._timeout = timeout;
        this._signal = signal;
        this._queryParams = queryParams;
        this._body = body;
        this._cache = cache;
        this._credentials = credentials;
        this._keepalive = keepalive;
        this._mode = mode;
        this._referrer = referrer;
        this._referrerPolicy = referrerPolicy;

        Object.freeze(this);
    }

    public url(): URL {
        const url: URL = new URL(this._url.toString());
        const queryString: string = this._queryParams.toString();
        if (queryString) {
            url.search = queryString;
        }
        return url;
    }

    public method(): string {
        return this._method.toString();
    }

    public headers(): Headers {
        return this._headers;
    }

    public body<T>(): T | null {
        return this._body as T | null;
    }

    public timeout(): number | null {
        return this._timeout;
    }

    public queryParams(): URLSearchParams {
        return this._queryParams;
    }

    public cache(): RequestCache {
        return this._cache;
    }

    public credentials(): RequestCredentials {
        return this._credentials;
    }

    public keepalive(): boolean {
        return this._keepalive;
    }

    public mode(): RequestMode {
        return this._mode;
    }

    public signal(): AbortSignal | null {
        return this._signal;
    }

    public referrer(): string {
        return this._referrer;
    }

    public referrerPolicy(): ReferrerPolicy {
        return this._referrerPolicy;
    }
}