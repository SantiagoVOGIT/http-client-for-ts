/**
 * Redirect handling policies.
 *
 * @see [MDN Redirect Mode](https://developer.mozilla.org/en-US/docs/Web/API/Request/redirect)
 */
export enum Redirect {
    FOLLOW = "follow",
    ERROR = "error",
    MANUAL = "manual"
}