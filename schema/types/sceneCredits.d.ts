/**
 * The credits roll of a text item: one block of words that scrolls up the frame at a constant speed. The words are
 * lines: `# ` starts a heading, `## ` a subheading, anything else is plain text, and a blank line is a gap. Each kind
 * has its own look (size, color, weight, capitals, letter spacing, line height and the space around it), and what the
 * item itself says (font, color, size) is the base the kinds are measured from.
 */
export type CreditsKind = 'heading' | 'sub' | 'text' | 'role';
/** A pair is `role | name`: two columns meeting at the middle, the role on the left (`role`'s look) and the name on the right. */
export type CreditsLine = {
    kind: 'heading' | 'sub' | 'text';
    text: string;
} | {
    kind: 'pair';
    role: string;
    name: string;
} | {
    kind: 'gap';
};
/** What a kind looks like, every field in the units the stage draws: size as a multiple of the item's, spaces in em. */
export interface CreditsLevel {
    size: number;
    color: string | undefined;
    bold: boolean | undefined;
    caps: boolean;
    tracking: number;
    lineHeight: number | undefined;
    before: number;
    after: number;
}
export declare const CREDITS_LEVELS: Record<CreditsKind, CreditsLevel>;
/** The space a blank line leaves, in em, and the fade at the top and bottom edges, in percent of the frame's height. */
export declare const CREDITS_GAP = 2.2;
export declare const CREDITS_FADE = 10;
/** The space between the two columns of a pair, in em. */
export declare const CREDITS_COLUMNS = 1.2;
interface LevelFields {
    size?: number | undefined;
    color?: string | undefined;
    bold?: boolean | undefined;
    caps?: true | undefined;
    tracking?: number | undefined;
    lineHeight?: number | undefined;
    before?: number | undefined;
    after?: number | undefined;
}
/** A kind's look with what the item sets laid over the defaults. */
export declare function creditsLevel(credits: Partial<Record<CreditsKind, LevelFields>> | undefined, kind: CreditsKind): CreditsLevel;
/**
 * How far a roll has gone, 0 (just below the frame) to 1 (just above it), `elapsed` ms into a bar `length` ms long.
 * The first `leadMs` and the last `trailMs` of the bar are rest: the roll waits below and then stays above.
 */
export declare function creditsProgress(credits: {
    leadMs?: number | undefined;
    trailMs?: number | undefined;
} | undefined, length: number, elapsed: number): number;
/** The words as lines. Blank lines at the start and the end are dropped, as the roll has its own lead in and out. */
export declare function parseCredits(words: string): CreditsLine[];
export type CreditsMark = 'heading' | 'sub' | 'pair' | 'gap';
/**
 * Puts one of the roll's marks into the words at the cursor (`start` to `end`, the selection): a heading or subheading
 * sets (or, if the line has it already, takes off) the `# ` or `## ` the line starts with, a pair makes the line `Role |
 * Name` (or turns the selection into the role), and a gap leaves a blank line after the line. Returns the new words and
 * the selection to put back, so the buttons need no knowledge of the markup.
 */
export declare function insertCreditsMark(words: string, start: number, end: number, mark: CreditsMark): {
    words: string;
    start: number;
    end: number;
};
export {};
