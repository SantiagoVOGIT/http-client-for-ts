/**
 *
 * Enumeration of HTTP status series.
 *
 * @remarks
 *
 * Adapted from Spring Framework Series class
 * Copyright 2002-2023 Spring Framework contributors
 * Licensed under Apache License 2.0
 * https://github.com/spring-projects/spring-framework
 */
export class Series {

    public static readonly INFORMATIONAL = new Series(1);
    public static readonly SUCCESSFUL = new Series(2);
    public static readonly REDIRECTION = new Series(3);
    public static readonly CLIENT_ERROR = new Series(4);
    public static readonly SERVER_ERROR = new Series(5);

    private readonly _value: number;

    private constructor(value: number) {
        this._value = value;
    }

    public static values(): Series[] {
        return [
            Series.INFORMATIONAL,
            Series.SUCCESSFUL,
            Series.REDIRECTION,
            Series.CLIENT_ERROR,
            Series.SERVER_ERROR
        ];
    }

    public static valueOf(statusCode: number): Series {
        const series: Series = this.resolve(statusCode);
        if (series == null) {
            throw new TypeError("No matching constant for [" + statusCode + "]");
        }
        return series;
    }

    /**
     * Resolve the given status code to an `Series`, if possible.
     * @param statusCode the HTTP status code (potentially non-standard)
     * @return the corresponding `Series`, or `null` if not found
     */
    public static resolve(statusCode: number): Series {
        const seriesCode: number = Math.floor(statusCode / 100);
        for (const series of this.values()) {
            if (series._value === seriesCode) {
                return series;
            }
        }
        return null;
    }

    /**
     * Return the integer value of this status series. Ranges from 1 to 5.
     */
    public value(): number {
        return this._value;
    }

    public name(): string {
        for (const key of Object.keys(Series)) {
            if ((Series as any)[key] === this) {
                return key;
            }
        }
        throw new Error("Instance not found in static properties");
    }
}
