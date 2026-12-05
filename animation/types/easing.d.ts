import type { AnimCurve, AnimEasing, AnimKeyframe } from '../../schema/types/index';
/**
 * Easing curves: they take 0 to 1 and give 0 at 0 and 1 at 1. `hold` stays at 0 until the segment ends. `back` and
 * `elastic` go past 1 on the way (an overshoot); `bounce` stays within. These are exact formulas, the same in every
 * runtime (those of easings.net: easeOutBack, easeOutBounce, easeOutElastic).
 */
export declare const EASE: Record<AnimEasing, (k: number) => number>;
/**
 * A cubic-bezier curve as CSS has it (from 0, 0 to 1, 1 through the two handles): the share eased at `k`. x is solved
 * for k by Newton's method with bisection to fall back on, to well under a thousandth.
 */
export declare function bezierAt(curve: readonly [number, number, number, number], k: number): number;
/** How a segment that starts at this key eases at `k` (0 to 1): its custom curve, else its named easing. */
export declare function easeOf(key: {
    ease?: AnimEasing;
    curve?: AnimCurve;
}, k: number): number;
/**
 * The value of one track at `t` ms. Before the first keyframe and after the last the value holds; in between it eases
 * from one keyframe to the next with the easing of the keyframe the segment starts at. Frames may be unsorted. No
 * keyframes gives `undefined`: the track does nothing.
 */
export declare function sampleTrack(frames: readonly AnimKeyframe[] | undefined, t: number): number | undefined;
/**
 * A color track at `t` (its keys hold colors as `0xrrggbb`): blended channel by channel, eased as a number track is.
 * Undefined with no keys.
 */
export declare function sampleColorTrack(frames: readonly AnimKeyframe[] | undefined, t: number): number | undefined;
