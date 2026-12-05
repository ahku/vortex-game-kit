import type { AnimationDoc } from '../../schema/types/index';
/**
 * The Bounce generator (plan 035, "Easing and graph"): a layer dropped from a height bounces to rest, written as plain
 * keys in a clip, filling its length. Each fall eases in and each rise eases out, as a thrown ball does under gravity;
 * each bounce reaches `keep` of the height before it, so its time in the air shrinks by the square root of that. With
 * `squash`, the layer flattens where it lands (its height, by scaleY) and is round again a moment later; a layer with its
 * pivot at the bottom squashes onto the ground, one with a centered pivot shrinks toward its middle.
 */
export interface BounceOptions {
    /** How far above where it lands it starts, in pixels. Default 120. */
    height?: number;
    /** How many times it bounces before it rests. Default 3. */
    bounces?: number;
    /** How high each bounce goes, as a share of the one before (0 to 1). Default 0.5. */
    keep?: number;
    /** How flat it squashes on the first landing, 0 to 0.9 (later ones squash less). Default 0.2. */
    squash?: number;
}
export declare const BOUNCE_DEFAULTS: {
    readonly height: 120;
    readonly bounces: 3;
    readonly keep: 0.5;
    readonly squash: 0.2;
};
/**
 * Writes the bounce into `clipId` for the layer `id`: its `y` keys (and `scaleY` with squash) are replaced; the rest of
 * the clip is left alone. It lands where the layer is at the start of the clip (its rest place moved by any `y` key
 * there), so a layer placed in Animate does not fall to where it rests in Setup. Null without the clip or the layer.
 */
export declare function generateBounce(doc: AnimationDoc, clipId: string, id: string, options?: BounceOptions): AnimationDoc | null;
