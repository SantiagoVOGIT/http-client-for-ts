import { Builder, HttpRequest } from "../HttpRequest";
import { CachePolicy } from "../init-types/CachePolicy";
import { CredentialMode } from "../init-types/CredentialMode";
import { ModeRequest } from "../init-types/ModeRequest";
import { Referrer } from "../init-types/Referrer";
import { HttpHeaders } from "../util/HttpHeaders";
import { HttpMethod } from "../util/HttpMethod";
import { MediaType } from "../util/MediaType";
import { isFalsy, isIncluded, isType } from "./common/ValidationUtils";
import { HttpRequestImpl } from "./HttpRequestImpl";

/**
 * @internal
 */
export class HttpRequestBuilderImpl implements Builder {

    private _url: URL;
    private readonly _headers: Headers;
    private _timeout: number | null;
    private _method: HttpMethod | string;
    private _body: unknown;
    private _queryParams: URLSearchParams;
    private _cache: RequestCache;
    private _credentials: RequestCredentials;
    private _keepalive: boolean;
    private _mode: RequestMode;
    private _signal: AbortSignal | null;
    private _referrer: string;
    private _referrerPolicy: ReferrerPolicy;

    public constructor() {
        this._method = HttpMethod.GET;
        this._mode = ModeRequest.CORS;
        this._credentials = CredentialMode.SAME_ORIGIN;
        this._cache = CachePolicy.DEFAULT;
        this._referrerPolicy = Referrer.STRICT_ORIGIN_WHEN_CROSS_ORIGIN;
        this._keepalive = false;
        this._signal = null;
        this._headers = new Headers();
        this._timeout = null;
        this._queryParams = new URLSearchParams();
    }

    public url(url: URL | string): Builder {
        if (isFalsy(url)) {
            throw new TypeError("Invalid URL: " + url);
        }
        this._url = new URL(url.toString());
        this._queryParams = new URLSearchParams(this._url.search);
        return this;
    }

    public header(name: HttpHeaders | string, value: MediaType | string): Builder {
        this.ensureHeaders(name, value);
        this._headers.set(name, value);
        return this;
    }

    public headers(headers: Record<HttpHeaders | string, MediaType | string>): Builder {
        if (isFalsy(headers)) {
            throw new TypeError("Invalid headers");
        }
        Object.entries(headers).forEach(([key, value]: [string, string]): void => {
            this.ensureHeaders(key, value);
            this._headers.set(key, value);
        });
        return this;
    }

    public timeout(duration: number): Builder {
        if (!isType(duration, 'number')) {
            throw new TypeError("invalid duration: " + duration);
        }
        if (duration <= 0) {
            throw new TypeError("Invalid duration range: " + duration);
        }
        this._timeout = duration;
        return this;
    }

    public method(method: HttpMethod | string): Builder {
        if (isFalsy(method) || !isIncluded(HttpMethod, method)) {
            throw new TypeError("Invalid HTTP method: " + method);
        }
        this._method = method;
        return this;
    }

    public body<T>(body: T): Builder {
        this._body = body;
        return this;
    }

    public queryParam(name: string, value: string): Builder {
        this.ensureQueryParams(name, value);
        this._queryParams.set(name, value);
        return this;
    }

    public queryParams(params: Record<string, string>): Builder {
        if (isFalsy(params)) {
            throw new TypeError("Invalid query params");
        }
        Object.entries(params).forEach(([key, value]: [string, string]): void => {
            this.ensureQueryParams(key, value);
            this._queryParams.set(key, value);
        });
        return this;
    }

    public cache(cacheMode: CachePolicy): Builder {
        if (isFalsy(cacheMode) || !isIncluded(CachePolicy, cacheMode)) {
            throw new TypeError("Invalid cache policy: " + cacheMode);
        }
        this._cache = cacheMode;
        return this;
    }

    public credentials(credentials: CredentialMode): Builder {
        if (isFalsy(credentials) || !isIncluded(CredentialMode, credentials)) {
            throw new TypeError("Invalid credential mode: " + credentials);
        }
        this._credentials = credentials;
        return this;
    }

    public keepalive(enable: boolean): Builder {
        if (!isType(enable, 'boolean')) {
            throw new TypeError("Invalid keepalive mode: " + enable);
        }
        this._keepalive = enable;
        return this;
    }

    public mode(mode: ModeRequest): Builder {
        if (isFalsy(mode) || !isIncluded(ModeRequest, mode)) {
            throw new TypeError("Invalid request mode: " + mode);
        }
        this._mode = mode;
        return this;
    }

    public signal(signal: AbortSignal | null): Builder {
        if (signal !== null && !(signal instanceof AbortSignal)) {
            throw new TypeError("Invalid abort signal: " + signal);
        }
        this._signal = signal;
        return this;
    }

    public referrer(referrer: string): Builder {
        if (!isType(referrer, 'string')) {
            throw new TypeError("invalid referrer: " + referrer);
        }
        this._referrer = referrer;
        return this;
    }

    public referrerPolicy(policy: Referrer): Builder {
        if (isFalsy(policy) || !isIncluded(Referrer, policy)) {
            throw new TypeError("Invalid referrer policy: " + policy);
        }
        this._referrerPolicy = policy;
        return this;
    }

    public build(): HttpRequest {
        this.ensureRequest();
        return new HttpRequestImpl(
            this._method,
            new URL(this._url.toString()),
            new Headers(this._headers),
            this._timeout,
            this._signal,
            new URLSearchParams(this._queryParams),
            this._body,
            this._cache,
            this._credentials,
            this._keepalive,
            this._mode,
            this._referrer,
            this._referrerPolicy
        );
    }

    private ensureRequest(): void {
        if (isFalsy(this._url)) {
            throw new TypeError("URL is missing");
        }
    }

    private ensureHeaders(name: string, value: string): void {
        if (isFalsy(name) || !isType(name, "string")) {
            throw new TypeError("Invalid header name: " + name);
        }
        if (!isType(value, "string")) {
            throw new TypeError("Invalid header value: " + value);
        }
    }

    private ensureQueryParams(name: string, value: string): void {
        if (isFalsy(name) || !isType(name, "string")) {
            throw new TypeError("Invalid query parameter name: " + name);
        }
        if (!isType(value, "string")) {
            throw new TypeError("Invalid query parameter value: " + value);
        }
    }
}