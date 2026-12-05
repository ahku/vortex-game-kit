/**
 * Tint and flash (plan 035, "Effects"): a layer's colors multiplied by its tint, then filled with its flash color that
 * far, their shapes kept. A group's (or a nested animation's) apply to what is in it on top of its own, so each picture
 * is drawn with the two of everything it is in, worked out here.
 */
/** A color as 0 to 1 per channel. */
export type Rgb = [number, number, number];
/** A flash: its color, 0 to 1 per channel, and how far it fills (0 to 1). */
export type Flash = [number, number, number, number];
/** `0xrrggbb` as 0 to 1 per channel. */
export declare const rgbOf: (n: number) => Rgb;
/** Two tints one over the other (left out: white, no change); white is left out. */
export declare function mulTint(a: Rgb | undefined, b: Rgb | undefined): Rgb | undefined;
/**
 * The flash of `inner` (a layer's own) with `outer`'s (a group it is in) laid over it, as one: filling by `a` then by
 * `b` leaves `(1 - a)(1 - b)` of the colors, and the two flash colors in what is filled.
 */
export declare function composeFlash(inner: Flash | undefined, outer: Flash | undefined): Flash | undefined;
/** A color as CSS `rgb()`. */
export declare const cssRgb: (c: readonly number[]) => string;
