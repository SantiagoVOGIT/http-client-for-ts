import { Builder, HttpClient } from "../HttpClient";
import { Priority } from "../init-types/Priority";
import { Redirect } from "../init-types/Redirect";
import { isFalsy, isIncluded, isType } from "./common/ValidationUtils";
import { HttpClientImpl } from "./HttpClientImpl";

/**
 * @internal
 */
export class HttpClientBuilderImpl implements Builder {

    private _connectTimeout: number;
    private _redirect: RequestRedirect;
    private _priority: RequestPriority;

    public constructor() {
        this._connectTimeout = null;
        this._redirect = Redirect.FOLLOW;
        this._priority = Priority.AUTO;
    }

    public connectTimeout(duration: number): Builder {
        if (!isType(duration, "number")) {
            throw new TypeError("invalid duration: " + duration);
        }
        if (duration <= 0) {
            throw new TypeError("Invalid duration range: " + duration);
        }
        this._connectTimeout = duration;
        return this;
    }

    public followRedirects(policy: Redirect): Builder {
        if (isFalsy(policy) || !isIncluded(Redirect, policy)) {
            throw new TypeError("Invalid redirect policy: " + policy);
        }
        this._redirect = policy;
        return this;
    }

    public priority(priority: Priority): Builder {
        if (isFalsy(priority) || !isIncluded(Priority, priority)) {
            throw new TypeError("Invalid priority: " + priority);
        }
        this._priority = priority;
        return this;
    }

    public build(): HttpClient {
        return new HttpClientImpl(
            this._connectTimeout,
            this._redirect,
            this._priority
        );
    }
}