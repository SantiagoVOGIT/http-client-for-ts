import { CachePolicy } from "./init-types/CachePolicy";
import { CredentialMode } from "./init-types/CredentialMode";
import { ModeRequest } from "./init-types/ModeRequest";
import { Referrer } from "./init-types/Referrer";
import { HttpRequestBuilderImpl } from "./internal/HttpRequestBuilderImpl";
import { HttpHeaders } from "./util/HttpHeaders";
import { HttpMethod } from "./util/HttpMethod";
import { MediaType } from "./util/MediaType";

/**
 * Immutable HTTP request configuration with builder pattern construction.
 *
 * Represents complete request configuration including URL, method, headers, body,
 * and Fetch API settings. Created through the fluent builder interface.
 *
 * @example
 * ```TypeScript
 * const request = HttpRequest.newBuilder()
 *   .url("https://api.example.com/users")
 *   .method(HttpMethod.POST)
 *   .header("Content-Type", "application/json")
 *   .body({ name: "John" })
 *   .build();
 * ```
 */
export abstract class HttpRequest {

    protected constructor() {
    }

    /**
     * Creates a new request builder instance.
     *
     * @returns New Builder for configuring the request
     *
     * @example
     * ```TypeScript
     * const request = HttpRequest.newBuilder()
     *   .url("https://api.example.com/data")
     *   .method(HttpMethod.GET)
     *   .build();
     * ```
     */
    public static newBuilder(): Builder {
        return new HttpRequestBuilderImpl();
    }

    /**
     * Gets the complete request URL including query parameters.
     *
     * @returns URL with merged query string
     */
    public abstract url(): URL;

    /**
     * Gets the HTTP method string.
     *
     * @returns HTTP method (GET, POST, etc.)
     */
    public abstract method(): string;

    /**
     * Gets the request headers collection.
     *
     * @returns {@link Headers} object containing all request headers
     */
    public abstract headers(): Headers;

    /**
     * Gets the request body with type casting.
     *
     * @template T Expected body type
     * @returns Typed body content, or `null` if not set
     */
    public abstract body<T>(): T | null;

    /**
     * Gets the request timeout in milliseconds.
     *
     * @returns The timeout duration, or `null` if no timeout set
     */
    public abstract timeout(): number | null;

    /** @internal */
    public abstract cache(): RequestCache;

    /** @internal */
    public abstract credentials(): RequestCredentials;

    /** @internal */
    public abstract keepalive(): boolean;

    /** @internal */
    public abstract mode(): RequestMode;

    /** @internal */
    public abstract signal(): AbortSignal | null;

    /** @internal */
    public abstract referrer(): string;

    /** @internal */
    public abstract referrerPolicy(): ReferrerPolicy;

    /** @internal */
    public abstract queryParams(): URLSearchParams;
}

/**
 * Builder for configuring HTTP requests with fluent interface.
 *
 * @example
 * ```TypeScript
 * const request = HttpRequest.newBuilder()
 *   .url("https://api.example.com/users")
 *   .method(HttpMethod.POST)
 *   .header("Authorization", "Bearer token")
 *   .body({ name: "John", email: "john@example.com" })
 *   .timeout(5000)
 *   .build();
 * ```
 */
export interface Builder {

    /**
     * Sets the target URL for the request.
     *
     * @param url Target URL as string or {@link URL} object
     * @returns Builder instance for chaining
     * @throws {TypeError} If the URL is invalid or falsy
     *
     * @example
     * ```TypeScript
     * .url("https://api.example.com/data")
     * .url(new URL("https://api.example.com/data"))
     * ```
     */
    url(url: URL | string): Builder;

    /**
     * Sets a single request header.
     *
     * @param name Header name
     * @param value Header value
     * @returns Builder instance for chaining
     * @throws {TypeError} If name or value is invalid
     *
     * @example
     * ```TypeScript
     * .header("Content-Type", "application/json")
     * .header(HttpHeaders.AUTHORIZATION, "Bearer token")
     * ```
     */
    header(name: HttpHeaders | string, value: MediaType | string): Builder;

    /**
     * Sets multiple headers from an object.
     *
     * @param headers Object mapping header names to values
     * @returns Builder instance for chaining
     * @throws {TypeError} If {@link headers} object is invalid
     *
     * @example
     * ```TypeScript
     * .headers({
     *   "Authorization": "Bearer token",
     *   "User-Agent": "MyApp/1.0.0",
     *   //With utility enum classes
     *   [HttpHeaders.ACCEPT]: MediaType.APPLICATION_JSON
     * })
     * ```
     */
    headers(headers: Record<HttpHeaders | string, MediaType | string>): Builder;

    /**
     * Sets the request timeout duration.
     *
     * @param duration Timeout in milliseconds (must be > 0)
     * @returns Builder instance for chaining
     * @throws {TypeError} If duration is invalid
     */
    timeout(duration: number): Builder;

    /**
     * Sets the HTTP method for the request.
     *
     * @param method HTTP method enum or string
     * @returns {@link Builder} instance for chaining
     * @throws {TypeError} If method is invalid
     *
     * @example
     * ```TypeScript
     * .method(HttpMethod.POST)
     * .method("PATCH")
     * ```
     */
    method(method: HttpMethod | string): Builder;

    /**
     * Sets the request body. Automatically serializes based on the type of input.
     *
     * @template T Body content type
     * @param body Content to serialize
     * @returns Builder instance for method chaining
     * @throws {TypeError} JSON serialization failure
     *
     * @remarks Serialization rules:
     * - Direct pass-through: {@link FormData}, {@link Blob}, {@link ArrayBuffer}, {@link URLSearchParams},
     * {@link ReadableStream}, typed arrays, `string`
     * - JSON serialization: Objects, primitives (except string)
     * - Null conversion: `null`, `undefined` → `null`
     *
     * @example
     * ```TypeScript
     * .body({ id: 1 }) // Objects → JSON
     * .body(new FormData()) // Direct pass-through
     * .body(null) // → null
     * ```
     */
    body<T>(body: T): Builder;

    /**
     * Adds a single query parameter.
     *
     * @param name Parameter name
     * @param value Parameter value
     * @returns Builder instance for chaining
     * @throws {TypeError} If name or value is invalid
     *
     * @example
     * ```TypeScript
     * .queryParam("page", "1")
     * .queryParam("filter", "active")
     * ```
     */
    queryParam(name: string, value: string): Builder;

    /**
     * Sets multiple query parameters from an object.
     *
     * @param params Object mapping parameter names to values
     * @returns Builder instance for chaining
     * @throws {TypeError} If {@link params} object is invalid
     *
     * @example
     * ```TypeScript
     * .queryParams({
     *   "page": "1",
     *   "limit": "10"
     * })
     * ```
     */
    queryParams(params: Record<string, string>): Builder;

    /**
     * Sets the cache policy for the request.
     *
     * @param cacheMode Cache policy to apply
     * @returns Builder instance for chaining
     * @throws {TypeError} If policy is invalid
     */
    cache(cacheMode: CachePolicy): Builder;

    /**
     * Sets the credential handling mode.
     *
     * @param credentials Credentials policy for cross-origin requests
     * @returns Builder instance for chaining
     * @throws {TypeError} If mode is invalid
     */
    credentials(credentials: CredentialMode): Builder;

    /**
     * Sets the keepalive connection option.
     *
     * @param enable True to keep connection alive after page unload
     * @returns Builder instance for chaining
     * @throws {TypeError} If enable is invalid
     */
    keepalive(enable: boolean): Builder;

    /**
     * Sets the CORS mode for the request.
     *
     * @param mode Request mode for cross-origin handling
     * @returns Builder instance for chaining
     * @throws {TypeError} If mode is invalid
     */
    mode(mode: ModeRequest): Builder;

    /**
     * Sets an abort signal for request cancellation.
     *
     * @param signal AbortSignal to control request cancellation
     * @returns Builder instance for chaining
     *
     * @example
     * ```TypeScript
     * const controller = new AbortController();
     * .signal(controller.signal)
     *
     * // Later: controller.abort();
     * ```
     */
     signal(signal: AbortSignal | null): Builder;

    /**
     * Sets the request referrer URL.
     *
     * @param referrer Referrer URL string
     * @returns Builder instance for chaining
     */
    referrer(referrer: string): Builder;

    /**
     * Sets the referrer policy.
     *
     * @param policy Policy controlling referrer information disclosure
     * @returns Builder instance for chaining
     * @throws {TypeError} If policy is invalid
     */
    referrerPolicy(policy: Referrer): Builder;

    /**
     * Creates the immutable HttpRequest instance.
     *
     * @returns Configured {@link HttpRequest} instance
     * @throws {TypeError} If required fields ({@link url}) are missing
     */
    build(): HttpRequest;
}
