/**
 * Enumeration of standard HTTP request methods.
 *
 * @example
 * ```TypeScript
 * // Creating a POST request
 * .method(HttpMethod.POST)
 * ```
 */
export enum HttpMethod {

    GET = "GET",
    POST = "POST",
    PUT = "PUT",
    DELETE = "DELETE",
    HEAD = "HEAD",
    OPTIONS = "OPTIONS",
    TRACE = "TRACE",
    PATCH = "PATCH",
    CONNECT = "CONNECT"
}