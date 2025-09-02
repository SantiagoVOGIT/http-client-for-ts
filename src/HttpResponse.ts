import { HttpRequest } from "./HttpRequest";
import { HttpStatus } from "./util/http-status/HttpStatus";

/**
 * Represents an HTTP response with strongly-typed body content.
 *
 * Provides access to response metadata, headers, and deserialized body data
 * from completed HTTP requests. Immutable once created.
 *
 * @template T - Response body type
 *
 * @example
 * ```TypeScript
 * interface User {
 *   id: number;
 *   name: string;
 * }
 *
 * const response: HttpResponse<User> = await client.send(request);
 *
 * if (response.ok()) {
 *   const user: User = response.body();
 *   console.log(`User: ${user.name}`);
 * }
 * ```
 */
export interface HttpResponse<T> {

    /**
     * Gets the HTTP status with utility methods.
     *
     * @returns {@link HttpStatus} instance, or `null` for unknown status codes
     *
     * @example
     * ```TypeScript
     * const status = response.httpStatus();
     * if (status?.is2xxSuccessful()) {
     *   // Handle success
     * }
     * ```
     */
    httpStatus(): HttpStatus | null;

    /**
     * Gets the numeric HTTP status code.
     *
     * @returns Status code (100-599)
     */
    statusCode(): number;

    /**
     * Gets the original HttpRequest object that generated this response.
     *
     * @returns The source {@link HttpRequest} instance
     */
    request(): HttpRequest;

    /**
     * Gets the response headers collection.
     *
     * @returns Immutable {@link Headers} object
     *
     * @example
     * ```TypeScript
     * const contentType: string = response.headers().get("content-type");
     * const hasAuth: boolean = response.headers().has("authorization");
     * ```
     */
    headers(): Headers;

    /**
     * Gets the deserialized response body.
     *
     * Body is automatically parsed based on Content-Type header:
     * - `application/json` → parsed as JSON
     * - `text/*` → returned as string
     * - Others → returned as received
     *
     * @returns Typed response body, or `null` if empty
     * @throws {TypeError} When body already consumed or deserialization failed
     */
    body(): T;

    /**
     * Gets the final response URL after redirects.
     *
     * @returns Response URL (may differ from request original URL due to redirects)
     */
    url(): URL;

    /**
     * Gets query parameters from the response URL.
     *
     * @returns {@link URLSearchParams} object containing parsed query string
     */
    queryParams(): URLSearchParams;

    /**
     * Checks if the response indicates success.
     *
     * @returns True for status codes 200-299, false otherwise
     */
    ok(): boolean;

    /**
     * Checks if the response resulted from a redirect.
     *
     * @returns True if response was redirected, false for direct responses
     */
    redirected(): boolean;

    /**
     * Gets the HTTP status text.
     *
     * @returns Status reason phrase (e.g., "OK", "Not Found")
     */
    status(): string;

    /**
     * Gets the response type classification.
     *
     * @returns ResponseType indicating response origin and security context
     */
    responseType(): ResponseType;


    /**
     * Gets the underlying Fetch API Response object.
     *
     * Provides access to low-level Response methods not exposed
     * by the {@link HttpResponse} interface.
     *
     * @returns Native Response instance
     *
     * @example
     * ```TypeScript
     * const primitiveResponse = response.primitiveResponse();
     * const blob = await primitiveResponse.blob();
     * ```
     *
     * @remarks
     * The Response body can only be consumed once. Use {@link HttpResponse}
     * methods when possible to avoid conflicts.
     */
    primitiveResponse(): Response;
}