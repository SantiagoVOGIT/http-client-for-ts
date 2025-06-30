import { HttpException } from "./HttpException";

/**
 * Exception thrown when establishing a connection with the server times out.
 */
export class HttpConnectException extends HttpException {
    public constructor(message: string) {
        super(message);
    }
}