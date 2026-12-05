import type { AnimClip, AnimationDoc } from '../../schema/types/index';
/**
 * How far the nested sprite's states have carried it `time` ms after the clip started playing, in pixels, as
 * `travelDistance` adds up a keyed speed. `undefined` when the clip keys its own travel speed, or no nested sprite
 * with State keys has a state with a speed.
 */
export declare function stateTravelDistance(doc: AnimationDoc, clip: AnimClip | undefined, time: number, repeat?: number, library?: (src: string) => AnimationDoc | undefined): number | undefined;
/** The travel speed the nested sprite's states give at `local` ms of the clip (px/s), as `stateTravelDistance` adds it up. */
export declare function stateTravelSpeed(doc: AnimationDoc, clip: AnimClip | undefined, local: number, library?: (src: string) => AnimationDoc | undefined): number | undefined;
