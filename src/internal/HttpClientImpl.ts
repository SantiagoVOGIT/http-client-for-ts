import { HttpConnectException } from "../error/HttpConnectException";
import { HttpTimeoutException } from "../error/HttpTimeoutException";
import { HttpClient } from "../HttpClient";
import { HttpRequest } from "../HttpRequest";
import { HttpResponse } from "../HttpResponse";
import { HttpStatus } from "../util/http-status/HttpStatus";
import { MediaType } from "../util/MediaType";
import { isFalsy, isType } from "./common/ValidationUtils";
import { HttpResponseImpl } from "./HttpResponseImpl";
import { RequestInitBuilder } from "./RequestInitBuilder";

/**
 * @internal
 */
export class HttpClientImpl implements HttpClient {

    private static readonly NETWORK_ERROR_CODES: ReadonlySet<string> = new Set([
        'ENOTFOUND',
        'ECONNREFUSED',
        'ECONNRESET',
        'EHOSTUNREACH',
        'ETIMEDOUT',
        'EAI_AGAIN',
        'ECONNABORTED'
    ]);

    private readonly JSON_MIME_TYPES: string[] = [
        MediaType.APPLICATION_JSON,
        MediaType.APPLICATION_PROBLEM_JSON,
        MediaType.APPLICATION_GRAPHQL_RESPONSE,
        MediaType.APPLICATION_NDJSON
    ];

    private readonly TEXT_MIME_TYPES: string[] = [
        MediaType.TEXT_PLAIN,
        MediaType.TEXT_HTML,
        MediaType.TEXT_MARKDOWN,
        MediaType.TEXT_EVENT_STREAM
    ];

    private readonly XML_MIME_TYPES: string[] = [
        MediaType.APPLICATION_XML,
        MediaType.TEXT_XML,
        MediaType.APPLICATION_ATOM_XML,
        MediaType.APPLICATION_RSS_XML,
        MediaType.APPLICATION_XHTML_XML,
        MediaType.APPLICATION_PROBLEM_XML
    ];

    private readonly BINARY_MIME_TYPES: string[] = [
        MediaType.APPLICATION_OCTET_STREAM,
        MediaType.APPLICATION_PDF,
        MediaType.IMAGE_GIF,
        MediaType.IMAGE_JPEG,
        MediaType.IMAGE_PNG,
        MediaType.APPLICATION_PROTOBUF,
        MediaType.APPLICATION_CBOR
    ];

    private readonly FORM_MIME_TYPES: string[] = [
        MediaType.MULTIPART_FORM_DATA,
        MediaType.APPLICATION_FORM_URLENCODED,
        MediaType.MULTIPART_MIXED,
        MediaType.MULTIPART_RELATED
    ];

    private readonly STRUCTURED_TEXT_MIME_TYPES: string[] = [
        MediaType.APPLICATION_YAML
    ];

    private readonly _connectTimeout: number;
    private readonly _redirect: RequestRedirect;
    private readonly _priority: RequestPriority;
    private readonly _abortControllers: Set<AbortController> = new Set();

    public constructor(
        connectTimeout: number,
        redirect: RequestRedirect,
        priority: RequestPriority
    ) {
        this._connectTimeout = connectTimeout;
        this._redirect = redirect;
        this._priority = priority;

        Object.freeze(this);
    }

    public connectTimeout(): number | null {
        return this._connectTimeout;
    }

    public followRedirects(): RequestRedirect {
        return this._redirect;
    }

    public priority(): RequestPriority {
        return this._priority;
    }

    public async send<T>(request: HttpRequest): Promise<HttpResponse<T>> {
        if (isFalsy(request)) {
            throw new TypeError("Invalid request");
        }
        return this.executeRequest<T>(request);
    }

    public abort(): void {
        for (const controller of this._abortControllers) {
            if (!controller.signal.aborted) {
                controller.abort();
            }
        }
        this._abortControllers.clear();
    }

    private async executeRequest<T>(request: HttpRequest): Promise<HttpResponse<T>> {
        const requestInit: RequestInit = this.createRequestInit(request);
        try {
            const response: Response = await fetch(request.url(), requestInit);
            return await this.createHttpResponse<T>(response, request);
        } catch (error) {
            throw this.handleRequestError(error);
        }
    }

    private async createHttpResponse<T>(response: Response, request: HttpRequest): Promise<HttpResponse<T>> {
        const body: Awaited<T> = await this.deserializeBody<T>(response);
        return new HttpResponseImpl<T>(
            response.status,
            body,
            response.headers,
            new URL(response.url),
            request,
            response
        );
    }

    private createRequestInit(request: HttpRequest): RequestInit {
        return RequestInitBuilder.builder()
            .body(this.serializeBody(request.body()))
            .cache(request.cache())
            .credentials(request.credentials())
            .headers(request.headers())
            .keepalive(request.keepalive())
            .method(request.method())
            .mode(request.mode())
            .priority(this._priority)
            .redirect(this._redirect)
            .referrer(request.referrer())
            .referrerPolicy(request.referrerPolicy())
            .signal(this.getAbortSignal(request))
            .build();
    }

    private getAbortSignal(request: HttpRequest): AbortSignal {
        const controller = new AbortController();
        const resources = new Set<() => void>();

        this._abortControllers.add(controller);

        const cleanup = (): void => {
            try {
                resources.forEach(cleanupFn => cleanupFn());
            } finally {
                resources.clear();
                this._abortControllers.delete(controller);
            }
        };

        try {
            if (controller.signal.aborted) {
                cleanup();
                return controller.signal;
            }

            controller.signal.addEventListener('abort', cleanup, { once: true });

            this.setupTimeouts(controller, request, resources);
            this.setupUserSignal(controller, request, resources);

            return controller.signal;
        } catch (error) {
            console.warn('Error setting up abort signal:', error);
            cleanup();
            throw error;
        } finally {
            if (controller.signal.aborted) {
                cleanup();
            }
        }
    }

    private setupTimeouts(
        controller: AbortController,
        request: HttpRequest,
        resources: Set<() => void>
    ): void {
        if (controller.signal.aborted) return;

        const connectTimeout: number = this._connectTimeout;
    const requestTimeout: number | null = request.timeout();

        const effectiveTimeout: number = connectTimeout && requestTimeout
            ? Math.min(connectTimeout, requestTimeout)
            : connectTimeout || requestTimeout;

        if (effectiveTimeout) {
            const timeoutId: number = setTimeout(() => {
                if (!controller.signal.aborted) {
                    controller.abort();
                }
            }, effectiveTimeout);

            resources.add((): void => clearTimeout(timeoutId));
        }
    }

    private setupUserSignal(
        controller: AbortController,
        request: HttpRequest,
        resources: Set<() => void>
    ): void {
        if (controller.signal.aborted) return;

    const userSignal: AbortSignal | null = request.signal();
        if (!userSignal) return;

        if (userSignal.aborted) {
            controller.abort();
            return;
        }

        const abortHandler = (): void => {
            if (!controller.signal.aborted) {
                controller.abort();
            }
        };
        try {
            userSignal.addEventListener('abort', abortHandler, { once: true });
            resources.add((): void => userSignal
                .removeEventListener('abort', abortHandler));
        } catch (error) {
            console.warn('Failed to setup user signal abort handler:', error);
        }
    }

    private serializeBody(body: unknown): BodyInit {
        if (body == null) {
            return undefined;
        }
        if (this.isDirectlySerializable(body)) {
            return body as BodyInit;
        }
        return this.serializeToJson(body);
    }

    private isDirectlySerializable(body: unknown): boolean {
        return (
            body instanceof Blob ||
            body instanceof ArrayBuffer ||
            body instanceof FormData ||
            body instanceof URLSearchParams ||
            body instanceof ReadableStream ||
            ArrayBuffer.isView(body) ||
            isType(body, 'string')
        );
    }

    private serializeToJson(body: unknown): string {
        try {
            return JSON.stringify(body);
        } catch (err) {
            const errMsg: string = this.extractError(err);
            throw new TypeError(`Failed to serialize request body: ${ errMsg }`);
        }
    }

    private async deserializeBody<T>(response: Response): Promise<T> {
        const contentLength: string = response.headers.get('content-length');
        const isNoContent: boolean = response.status === HttpStatus.NO_CONTENT.value() ||
            !response.body ||
            (contentLength === '0');
        const isBodyUsed: boolean = response.bodyUsed;

        if (isNoContent) {
            return null as T;
        }
        if (isBodyUsed) {
            throw new TypeError("Response body has already been consumed");
        }
        const mimeType: string = this.getMimeType(response);
        const message: string = "Failed to deserialize response body with content-type: ";
        try {
            return await this.deserializeByMimeType<T>(response, mimeType);
        } catch (err) {
            throw new TypeError(`${ message }${ mimeType }. ${ this.extractError(err) }`);
        }
    }

    private getMimeType(response: Response): string {
        const contentType: string = response.headers.get('content-type') || '';
        return contentType.split(';')[0].toLowerCase().trim();
    }

    private async deserializeByMimeType<T>(response: Response, mimeType: string): Promise<T> {
        if (this.JSON_MIME_TYPES.includes(mimeType)) {
            return await response.json();
        }
        if (this.BINARY_MIME_TYPES.includes(mimeType)) {
            return await response.blob() as T;
        }
        if (this.FORM_MIME_TYPES.includes(mimeType)) {
            return await response.formData() as T;
        }
        if (this.TEXT_MIME_TYPES.includes(mimeType) ||
            this.XML_MIME_TYPES.includes(mimeType) ||
            this.STRUCTURED_TEXT_MIME_TYPES.includes(mimeType)) {
            return await response.text() as T;
        }
        return this.attemptJsonFallback<T>(response);
    }

    private async attemptJsonFallback<T>(response: Response): Promise<T> {
        const text: string = await response.text();
        try {
            return JSON.parse(text) as T;
        } catch {
            return text as T;
        }
    }

    private handleRequestError(err: unknown): Error {
        const detail = this.extractError(err);

        if (isFalsy(err)) {
            return new Error("An unknown error has occurred");
        }
        if (err instanceof Error && err.name === "AbortError") {
            return new HttpTimeoutException(
                `Request exceeded configured timeout duration: ${ detail }`
            );
        }
        if (this.isNetworkError(err)) {
            return new HttpConnectException(
                `Connection could not be established with the server: ${ detail }`
            );
        }
        return err instanceof Error
            ? err
            : new Error(`An unexpected error has occurred: ${ detail }`);
    }

    private isNetworkError(err: unknown): boolean {
        if (typeof DOMException !== 'undefined' && err instanceof DOMException) {
            return err.name === 'NetworkError';
        }

        if (err instanceof TypeError) {
            const msg: string = err.message.toLowerCase();
            return /failed to fetch|fetch failed|network error|network request failed|network timeout/
                .test(msg);
        }

        if (err && typeof err === 'object') {
            const e = err as Record<string, any>;
            if (typeof e.code === 'string' && HttpClientImpl.NETWORK_ERROR_CODES.has(e.code)) {
                return true;
            }
            if (e.name === 'FetchError' && e.type === 'system') {
                return true;
            }
        }
        return false;
    }

    private extractError(error: unknown): string {
        if (error instanceof Error) {
            return error.message;
        }
        if (typeof error === 'string') {
            return error;
        }
        if (error && typeof error === 'object') {
            try {
                return JSON.stringify(error);
            } catch {
                return Object.prototype.toString.call(error);
            }
        }
        throw error;
    }
}
