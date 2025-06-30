import { Series } from "./Series";

/**
 * Enumeration of HTTP status standard codes and reason phrases.
 *
 * @example
 * ```TypeScript
 * // Check response status
 * if (response.httpStatus() === HttpStatus.OK) {
 *   console.log('Success');
 * }
 *
 * // Handle by status category
 * if (response.httpStatus().is2xxSuccessful()) {
 *   // Process success response
 * } else if (response.httpStatus().is4xxClientError()) {
 *   // Handle client errors
 * }
 * ```
 *
 * @remarks
 *
 * Adapted from Spring Framework HttpStatus class
 * Copyright 2002-2023 Spring Framework contributors
 * Licensed under Apache License 2.0
 * @see https://github.com/spring-projects/spring-framework
 *
 */
export class HttpStatus {

    // 1xx Informational
    public static readonly CONTINUE = new HttpStatus(100, Series.INFORMATIONAL, "Continue");
    public static readonly SWITCHING_PROTOCOLS = new HttpStatus(101, Series.INFORMATIONAL, "Switching Protocols");
    public static readonly PROCESSING = new HttpStatus(102, Series.INFORMATIONAL, "Processing");
    public static readonly EARLY_HINTS = new HttpStatus(103, Series.INFORMATIONAL, "Early Hints");

    // 2xx Success
    public static readonly OK = new HttpStatus(200, Series.SUCCESSFUL, "OK");
    public static readonly CREATED = new HttpStatus(201, Series.SUCCESSFUL, "Created");
    public static readonly ACCEPTED = new HttpStatus(202, Series.SUCCESSFUL, "Accepted");
    public static readonly NON_AUTHORITATIVE_INFORMATION = new HttpStatus(203, Series.SUCCESSFUL, "Non-Authoritative Information");
    public static readonly NO_CONTENT = new HttpStatus(204, Series.SUCCESSFUL, "No Content");
    public static readonly RESET_CONTENT = new HttpStatus(205, Series.SUCCESSFUL, "Reset Content");
    public static readonly PARTIAL_CONTENT = new HttpStatus(206, Series.SUCCESSFUL, "Partial Content");
    public static readonly MULTI_STATUS = new HttpStatus(207, Series.SUCCESSFUL, "Multi-Status");
    public static readonly ALREADY_REPORTED = new HttpStatus(208, Series.SUCCESSFUL, "Already Reported");
    public static readonly IM_USED = new HttpStatus(226, Series.SUCCESSFUL, "IM Used");

    // 3xx Redirection
    public static readonly MULTIPLE_CHOICES = new HttpStatus(300, Series.REDIRECTION, "Multiple Choices");
    public static readonly MOVED_PERMANENTLY = new HttpStatus(301, Series.REDIRECTION, "Moved Permanently");
    public static readonly FOUND = new HttpStatus(302, Series.REDIRECTION, "Found");
    public static readonly SEE_OTHER = new HttpStatus(303, Series.REDIRECTION, "See Other");
    public static readonly NOT_MODIFIED = new HttpStatus(304, Series.REDIRECTION, "Not Modified");
    public static readonly USE_PROXY = new HttpStatus(305, Series.REDIRECTION, "Use Proxy");
    public static readonly TEMPORARY_REDIRECT = new HttpStatus(307, Series.REDIRECTION, "Temporary Redirect");
    public static readonly PERMANENT_REDIRECT = new HttpStatus(308, Series.REDIRECTION, "Permanent Redirect");

    // 4xx Client Error
    public static readonly BAD_REQUEST = new HttpStatus(400, Series.CLIENT_ERROR, "Bad Request");
    public static readonly UNAUTHORIZED = new HttpStatus(401, Series.CLIENT_ERROR, "Unauthorized");
    public static readonly PAYMENT_REQUIRED = new HttpStatus(402, Series.CLIENT_ERROR, "Payment Required");
    public static readonly FORBIDDEN = new HttpStatus(403, Series.CLIENT_ERROR, "Forbidden");
    public static readonly NOT_FOUND = new HttpStatus(404, Series.CLIENT_ERROR, "Not Found");
    public static readonly METHOD_NOT_ALLOWED = new HttpStatus(405, Series.CLIENT_ERROR, "Method Not Allowed");
    public static readonly NOT_ACCEPTABLE = new HttpStatus(406, Series.CLIENT_ERROR, "Not Acceptable");
    public static readonly PROXY_AUTHENTICATION_REQUIRED = new HttpStatus(407, Series.CLIENT_ERROR, "Proxy Authentication Required");
    public static readonly REQUEST_TIMEOUT = new HttpStatus(408, Series.CLIENT_ERROR, "Request Timeout");
    public static readonly CONFLICT = new HttpStatus(409, Series.CLIENT_ERROR, "Conflict");
    public static readonly GONE = new HttpStatus(410, Series.CLIENT_ERROR, "Gone");
    public static readonly LENGTH_REQUIRED = new HttpStatus(411, Series.CLIENT_ERROR, "Length Required");
    public static readonly PRECONDITION_FAILED = new HttpStatus(412, Series.CLIENT_ERROR, "Precondition Failed");
    public static readonly PAYLOAD_TOO_LARGE = new HttpStatus(413, Series.CLIENT_ERROR, "Payload Too Large");
    public static readonly URI_TOO_LONG = new HttpStatus(414, Series.CLIENT_ERROR, "URI Too Long");
    public static readonly UNSUPPORTED_MEDIA_TYPE = new HttpStatus(415, Series.CLIENT_ERROR, "Unsupported Media Type");
    public static readonly REQUESTED_RANGE_NOT_SATISFIABLE = new HttpStatus(416, Series.CLIENT_ERROR, "Requested range not satisfiable");
    public static readonly EXPECTATION_FAILED = new HttpStatus(417, Series.CLIENT_ERROR, "Expectation Failed");
    public static readonly I_AM_A_TEAPOT = new HttpStatus(418, Series.CLIENT_ERROR, "I'm a teapot");
    public static readonly INSUFFICIENT_SPACE_ON_RESOURCE = new HttpStatus(419, Series.CLIENT_ERROR, "Insufficient Space On Resource");
    public static readonly METHOD_FAILURE = new HttpStatus(420, Series.CLIENT_ERROR, "Method Failure");
    public static readonly DESTINATION_LOCKED = new HttpStatus(421, Series.CLIENT_ERROR, "Destination Locked");
    public static readonly UNPROCESSABLE_ENTITY = new HttpStatus(422, Series.CLIENT_ERROR, "Unprocessable Entity");
    public static readonly LOCKED = new HttpStatus(423, Series.CLIENT_ERROR, "Locked");
    public static readonly FAILED_DEPENDENCY = new HttpStatus(424, Series.CLIENT_ERROR, "Failed Dependency");
    public static readonly TOO_EARLY = new HttpStatus(425, Series.CLIENT_ERROR, "Too Early");
    public static readonly UPGRADE_REQUIRED = new HttpStatus(426, Series.CLIENT_ERROR, "Upgrade Required");
    public static readonly PRECONDITION_REQUIRED = new HttpStatus(428, Series.CLIENT_ERROR, "Precondition Required");
    public static readonly TOO_MANY_REQUESTS = new HttpStatus(429, Series.CLIENT_ERROR, "Too Many Requests");
    public static readonly REQUEST_HEADER_FIELDS_TOO_LARGE = new HttpStatus(431, Series.CLIENT_ERROR, "Request Header Fields Too Large");
    public static readonly UNAVAILABLE_FOR_LEGAL_REASONS = new HttpStatus(451, Series.CLIENT_ERROR, "Unavailable For Legal Reasons");

    // 5xx Server Error
    public static readonly INTERNAL_SERVER_ERROR = new HttpStatus(500, Series.SERVER_ERROR, "Internal Server Error");
    public static readonly NOT_IMPLEMENTED = new HttpStatus(501, Series.SERVER_ERROR, "Not Implemented");
    public static readonly BAD_GATEWAY = new HttpStatus(502, Series.SERVER_ERROR, "Bad Gateway");
    public static readonly SERVICE_UNAVAILABLE = new HttpStatus(503, Series.SERVER_ERROR, "Service Unavailable");
    public static readonly GATEWAY_TIMEOUT = new HttpStatus(504, Series.SERVER_ERROR, "Gateway Timeout");
    public static readonly HTTP_VERSION_NOT_SUPPORTED = new HttpStatus(505, Series.SERVER_ERROR, "HTTP Version not supported");
    public static readonly VARIANT_ALSO_NEGOTIATES = new HttpStatus(506, Series.SERVER_ERROR, "Variant Also Negotiates");
    public static readonly INSUFFICIENT_STORAGE = new HttpStatus(507, Series.SERVER_ERROR, "Insufficient Storage");
    public static readonly LOOP_DETECTED = new HttpStatus(508, Series.SERVER_ERROR, "Loop Detected");
    public static readonly BANDWIDTH_LIMIT_EXCEEDED = new HttpStatus(509, Series.SERVER_ERROR, "Bandwidth Limit Exceeded");
    public static readonly NOT_EXTENDED = new HttpStatus(510, Series.SERVER_ERROR, "Not Extended");
    public static readonly NETWORK_AUTHENTICATION_REQUIRED = new HttpStatus(511, Series.SERVER_ERROR, "Network Authentication Required");

    private static readonly VALUES = ((): HttpStatus[] => {
        return HttpStatus.values();
    })();

    private readonly _value: number;
    private readonly _series: Series;
    private readonly _reasonPhrase: string;

    private constructor(value: number, series: Series, reasonPhrase: string) {
        this._value = value;
        this._series = series;
        this._reasonPhrase = reasonPhrase;
    }

    /**
     * Return the number value of this status code.
     */
    public value(): number {
        return this._value;
    }

    /**
     * Return the HTTP status series of this status code.
     */
    public series(): Series {
        return this._series;
    }

    /**
     * Return the reason phrase of this status code.
     */
    public getReasonPhrase(): string {
        return this._reasonPhrase;
    }

    /**
     * Whether this status code is in the Informational class (1xx).
     */
    public is1xxInformational(): boolean {
        return (this.series() === Series.INFORMATIONAL);
    }

    /**
     * Whether this status code is in the Successful class (`2xx`).
     */
    public is2xxSuccessful(): boolean {
        return (this.series() === Series.SUCCESSFUL);
    }

    /**
     * Whether this status code is in the Redirection class (`3xx`).
     */
    public is3xxRedirection(): boolean {
        return (this.series() === Series.REDIRECTION);
    }

    /**
     * Whether this status code is in the Client Error class (`4xx`).
     */
    public is4xxClientError(): boolean {
        return (this.series() === Series.CLIENT_ERROR);
    }

    /**
     * Whether this status code is in the Server Error class (`5xx`).
     */
    public is5xxServerError(): boolean {
        return (this.series() === Series.SERVER_ERROR);
    }

    /**
     * Whether this status code is in the Client or Server Error class
     */
    public isError(): boolean {
        return (this.is4xxClientError() || this.is5xxServerError());
    }

    /**
     * Return a string representation of this status code.
     *
     * @override
     */
    public toString(): string {
        return this._value + " " + this.name();
    }

    /**
     * Resolve the given status code to an `HttpStatus`, if possible.
     * @param statusCode the HTTP status code (potentially non-standard)
     * @return the corresponding `HttpStatus`, or `null` if not found
     */
    public static resolve(statusCode: number): HttpStatus {
        for (const status of this.VALUES) {
            if (status._value === statusCode) {
                return status;
            }
        }
        return null;
    }

    public name(): string {
        for (const key of Object.keys(HttpStatus)) {
            if ((HttpStatus as any)[key] === this) {
                return key;
            }
        }
        throw new Error("Instance not found in static properties");
    }

    public static values(): HttpStatus[] {
        return [
            HttpStatus.CONTINUE,
            HttpStatus.SWITCHING_PROTOCOLS,
            HttpStatus.PROCESSING,
            HttpStatus.EARLY_HINTS,
            HttpStatus.OK,
            HttpStatus.CREATED,
            HttpStatus.ACCEPTED,
            HttpStatus.NON_AUTHORITATIVE_INFORMATION,
            HttpStatus.NO_CONTENT,
            HttpStatus.RESET_CONTENT,
            HttpStatus.PARTIAL_CONTENT,
            HttpStatus.MULTI_STATUS,
            HttpStatus.ALREADY_REPORTED,
            HttpStatus.IM_USED,
            HttpStatus.MULTIPLE_CHOICES,
            HttpStatus.MOVED_PERMANENTLY,
            HttpStatus.FOUND,
            HttpStatus.SEE_OTHER,
            HttpStatus.NOT_MODIFIED,
            HttpStatus.USE_PROXY,
            HttpStatus.TEMPORARY_REDIRECT,
            HttpStatus.PERMANENT_REDIRECT,
            HttpStatus.BAD_REQUEST,
            HttpStatus.UNAUTHORIZED,
            HttpStatus.PAYMENT_REQUIRED,
            HttpStatus.FORBIDDEN,
            HttpStatus.NOT_FOUND,
            HttpStatus.METHOD_NOT_ALLOWED,
            HttpStatus.NOT_ACCEPTABLE,
            HttpStatus.PROXY_AUTHENTICATION_REQUIRED,
            HttpStatus.REQUEST_TIMEOUT,
            HttpStatus.CONFLICT,
            HttpStatus.GONE,
            HttpStatus.LENGTH_REQUIRED,
            HttpStatus.PRECONDITION_FAILED,
            HttpStatus.PAYLOAD_TOO_LARGE,
            HttpStatus.URI_TOO_LONG,
            HttpStatus.UNSUPPORTED_MEDIA_TYPE,
            HttpStatus.REQUESTED_RANGE_NOT_SATISFIABLE,
            HttpStatus.EXPECTATION_FAILED,
            HttpStatus.I_AM_A_TEAPOT,
            HttpStatus.INSUFFICIENT_SPACE_ON_RESOURCE,
            HttpStatus.METHOD_FAILURE,
            HttpStatus.DESTINATION_LOCKED,
            HttpStatus.UNPROCESSABLE_ENTITY,
            HttpStatus.LOCKED,
            HttpStatus.FAILED_DEPENDENCY,
            HttpStatus.TOO_EARLY,
            HttpStatus.UPGRADE_REQUIRED,
            HttpStatus.PRECONDITION_REQUIRED,
            HttpStatus.TOO_MANY_REQUESTS,
            HttpStatus.REQUEST_HEADER_FIELDS_TOO_LARGE,
            HttpStatus.UNAVAILABLE_FOR_LEGAL_REASONS,
            HttpStatus.INTERNAL_SERVER_ERROR,
            HttpStatus.NOT_IMPLEMENTED,
            HttpStatus.BAD_GATEWAY,
            HttpStatus.SERVICE_UNAVAILABLE,
            HttpStatus.GATEWAY_TIMEOUT,
            HttpStatus.HTTP_VERSION_NOT_SUPPORTED,
            HttpStatus.VARIANT_ALSO_NEGOTIATES,
            HttpStatus.INSUFFICIENT_STORAGE,
            HttpStatus.LOOP_DETECTED,
            HttpStatus.BANDWIDTH_LIMIT_EXCEEDED,
            HttpStatus.NOT_EXTENDED,
            HttpStatus.NETWORK_AUTHENTICATION_REQUIRED
        ];
    }
}