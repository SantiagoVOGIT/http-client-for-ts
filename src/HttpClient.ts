import { HttpRequest } from "./HttpRequest";
import { HttpResponse } from "./HttpResponse";
import { Priority } from "./init-types/Priority";
import { Redirect } from "./init-types/Redirect";
import { HttpClientBuilderImpl } from "./internal/HttpClientBuilderImpl";

/**
 * HTTP client for making web requests with builder pattern configuration.
 *
 * Wraps the native Fetch API with additional features like timeout handling,
 * and automatic response deserialization.
 *
 * @example
 * ```TypeScript
 * // Basic usage
 * const client = HttpClient.newHttpClient();
 *
 * // With custom configuration
 * const client = HttpClient.newBuilder()
 *   .connectTimeout(5000)
 *   .build();
 * ```
 */
export abstract class HttpClient {

    protected constructor() {
    }

    /**
     * Creates an HTTP client with default settings.
     *
     * @returns New {@link HttpClient} instance
     */
    public static newHttpClient(): HttpClient {
        return this.newBuilder().build();
    }

    /**
     * Creates a builder for customizing HTTP client configuration.
     *
     * @returns New builder instance
     */
    public static newBuilder(): Builder {
        return new HttpClientBuilderImpl();
    }

    /**
     * Gets the connection timeout in milliseconds.
     *
     * @returns Timeout duration or `null` if not set
     */
    public abstract connectTimeout(): number | null;

    /**
     * Gets the redirect handling policy.
     *
     * @returns Current redirect policy
     */
    public abstract followRedirects(): RequestRedirect;

    /**
     * Gets the request priority setting.
     *
     * @returns Current priority level
     */
    public abstract priority(): RequestPriority;

    /**
     * Sends an HTTP request and returns the response.
     *
     * @template T Response body type
     * @param request The HTTP request to send
     * @returns Promise resolving to the HTTP response
     *
     * @throws {TypeError} When request is invalid
     * @throws {HttpConnectException} When connection fails
     * @throws {HttpTimeoutException} When the configured request times out
     * @throws {TypeError} When response deserialization fails
     *
     * @example
     * ```TypeScript
     * const request: HttpRequest = HttpRequest.newBuilder()
     *   .url("https://api.example.com/users")
     *   .build();
     *
     * const response: HttpResponse<User[]> = await client.send(request);
     * const users: User[] = response.body();
     * ```
     */
    public abstract send<T>(request: HttpRequest): Promise<HttpResponse<T>>;

    /**
     * Cancels all pending requests from this client.
     */
    public abstract abort(): void;
}

/**
 * Builder for configuring HttpClient instances.
 *
 * @example
 * ```TypeScript
 * const client = HttpClient.newBuilder()
 *   .connectTimeout(10000)
 *   .followRedirects(Redirect.MANUAL)
 *   .priority(Priority.HIGH)
 *   .build();
 * ```
 */
export interface Builder {

    /**
     * Sets the connection timeout for requests.
     *
     * @param duration Timeout in milliseconds (must be > 0)
     * @returns Builder instance for chaining
     * @throws {TypeError} If duration is invalid
     */
    connectTimeout(duration: number): Builder;

    /**
     * Sets the redirect handling policy.
     *
     * @param policy Redirect policy to use
     * @returns Builder instance for chaining
     * @throws {TypeError} If policy is invalid
     */
    followRedirects(policy: Redirect): Builder;

    /**
     * Sets the request priority hint.
     *
     * @param priority Priority level for requests
     * @returns Builder instance for chaining
     * @throws {TypeError} If priority is invalid
     */
    priority(priority: Priority): Builder;

    /**
     * Creates the configured HttpClient instance.
     *
     * @returns New {@linkcode HttpClient} with applied configuration
     */
    build(): HttpClient;
}