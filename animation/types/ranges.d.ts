import type { AnimClip, AnimationDoc } from '../../schema/types/index';
import { type PassedMarker } from './events';
/**
 * Playing a part of a clip (plan 036, "What 035 must give it"): a named range of a clip, which a story step, a scene item
 * or a game plays from its start to its end, once or round and round. Pure: the caller keeps the clock.
 */
/** A range's place in its clip, inside the clip's length. */
export interface RangeWindow {
    name: string;
    start: number;
    end: number;
    length: number;
}
/** The range of a clip by name, cut to the clip's length; undefined when there is none or nothing is left of it. */
export declare function rangeOf(clip: AnimClip | undefined, name: string): RangeWindow | undefined;
/**
 * Where in the clip a play of the range is, `elapsed` ms after it started: the range's start plus the time, held at its
 * end when it plays once, wrapped round it when it repeats. `done` is a play that has run out.
 */
export declare function rangeClipTime(range: RangeWindow, elapsed: number, repeat?: boolean): {
    time: number;
    done: boolean;
};
/**
 * The markers heard while a play of the range goes from `from` (not included) to `to` (included), in ms since it started,
 * with their times counted from the range's start. Markers inside the range count, one at its start too (start a play
 * with `from = -1`). A play that is not repeated ends with `END_EVENT` at the range's length, after any marker there; one
 * that repeats hears each marker every lap.
 */
export declare function rangeMarkersPassed(doc: AnimationDoc, clipId: string, range: RangeWindow, from: number, to: number, repeat?: boolean): PassedMarker[];
