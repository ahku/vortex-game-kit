/**
 * A text that is revealed over time: letters, words or lines come one by one (`typewriter`) or fade in one after the
 * other (`fade`), starting with the bar and taking `ms` in all. Everything is laid out from the start, so the box keeps
 * its size while the words appear.
 */
export type RevealStyle = 'typewriter' | 'fade';
export type RevealUnit = 'letter' | 'word' | 'line';
export interface Reveal {
    style: RevealStyle;
    unit?: RevealUnit | undefined;
    ms?: number | undefined;
}
export declare const REVEAL_MS = 1500;
/** The unit a reveal goes by unless it says: typewriters go by letter, fades by line. */
export declare const revealUnit: (reveal: Reveal) => RevealUnit;
/** How much of the words is revealed, 0 to 1, `elapsed` ms into the bar. */
export declare function revealFraction(reveal: Reveal, elapsed: number): number;
/** How visible the `index`th of `count` units is when `fraction` of the words is revealed, 0 to 1. */
export declare function revealOpacity(reveal: Reveal, index: number, count: number, fraction: number): number;
export interface RevealPiece {
    text: string;
    bold: boolean;
    italic: boolean;
}
export interface RevealToken extends RevealPiece {
    /** Its place among the units, or -1 for spaces and line breaks, which are always there. */
    index: number;
}
/** The words cut into units, in order, each with the look of the piece it came from. */
export declare function revealTokens(pieces: RevealPiece[], unit: RevealUnit): {
    tokens: RevealToken[];
    count: number;
};
