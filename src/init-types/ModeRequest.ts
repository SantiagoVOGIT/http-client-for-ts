/**
 * CORS modes for requests.
 *
 * @see [MDN Request Mode](https://developer.mozilla.org/en-US/docs/Web/API/Request/mode)
 */
export enum ModeRequest {
    NAVIGATE = "navigate",
    SAME_ORIGIN = "same-origin",
    NO_CORS = "no-cors",
    CORS = "cors"
}