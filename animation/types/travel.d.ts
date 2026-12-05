import type { AnimClip, AnimKeyframe } from '../../schema/types/index';
/** ∫₀ᵏ of the easing that starts at `key` (its custom curve, else its named easing), for k in 0 to 1. */
export declare function easeIntegral(key: Pick<AnimKeyframe, 'ease' | 'curve'>, k: number): number;
/**
 * The running total of a track's value from 0 to `t` ms (value times ms). Before the first key the value holds at the
 * first key's, after the last at the last key's, as `sampleTrack` gives it; no keys gives 0.
 */
export declare function trackIntegral(frames: readonly AnimKeyframe[] | undefined, t: number): number;
/**
 * How far the clip's travel speed has carried something `time` ms after the clip started playing, in pixels. A
 * looping clip goes on adding a whole clip's distance each time round, and a ping-pong one plays its speeds backwards
 * on the way back (still moving forward when they are positive); a clip that plays once or holds keeps its last speed
 * after the end. `undefined` when the clip has no travel keys.
 */
export declare function travelDistance(clip: AnimClip | undefined, time: number, repeat?: number): number | undefined;
/**
 * The parameter values a clip sets at `local` ms of its own time: its keyed parameters, and `distance` from its travel
 * speed at `time` ms since it started playing. Only what the clip keys is there.
 */
export declare function clipParams(clip: AnimClip | undefined, local: number, time: number, repeat?: number): Record<string, number>;
