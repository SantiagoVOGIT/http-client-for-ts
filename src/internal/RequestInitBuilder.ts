/**
 * @internal
 */
export class RequestInitBuilder {

    private _body: BodyInit | null;
    private _cache: RequestCache;
    private _credentials: RequestCredentials;
    private _headers: HeadersInit;
    private _integrity: string;
    private _keepalive: boolean;
    private _method: string;
    private _mode: RequestMode;
    private _priority: RequestPriority;
    private _redirect: RequestRedirect;
    private _referrer: string;
    private _referrerPolicy: ReferrerPolicy;
    private _signal: AbortSignal | null;
    private _window: null;

    public static builder(): RequestInitBuilder {
        return new RequestInitBuilder();
    }

    public body(body: BodyInit | null): this {
        this._body = body;
        return this;
    }

    public cache(cache: RequestCache): this {
        this._cache = cache;
        return this;
    }

    public credentials(credentials: RequestCredentials): this {
        this._credentials = credentials;
        return this;
    }

    public integrity(integrity: string): this {
        this._integrity = integrity;
        return this;
    }

    public headers(headers: HeadersInit): this {
        this._headers = headers;
        return this;
    }

    public keepalive(keepalive: boolean): this {
        this._keepalive = keepalive;
        return this;
    }

    public method(method: string): this {
        this._method = method;
        return this;
    }

    public mode(mode: RequestMode): this {
        this._mode = mode;
        return this;
    }

    public priority(priority: RequestPriority): this {
        this._priority = priority;
        return this;
    }

    public redirect(redirect: RequestRedirect): this {
        this._redirect = redirect;
        return this;
    }

    public referrer(referrer: string): this {
        this._referrer = referrer;
        return this;
    }

    public referrerPolicy(referrerPolicy: ReferrerPolicy): this {
        this._referrerPolicy = referrerPolicy;
        return this;
    }

    public signal(signal: AbortSignal | null): this {
        this._signal = signal;
        return this;
    }

    public window(window: null): this {
        this._window = window;
        return this;
    }

    public build(): RequestInit {
        return {
            body: this._body,
            cache: this._cache,
            credentials: this._credentials,
            headers: this._headers,
            integrity: this._integrity,
            keepalive: this._keepalive,
            method: this._method,
            mode: this._mode,
            priority: this._priority,
            redirect: this._redirect,
            referrer: this._referrer,
            referrerPolicy: this._referrerPolicy,
            signal: this._signal,
            window: this._window
        };
    }
}