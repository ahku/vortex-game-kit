import type { AnimKeyframe, AnimLoop } from '../../schema/types/index';
import type { AnimationDoc } from '../../schema/types/index';
/** The rate keys of a group in a clip, when there are any. */
export declare const rateKeys: (tracks: Record<string, {
    rate?: readonly AnimKeyframe[];
} | undefined> | undefined, id: string) => readonly AnimKeyframe[] | undefined;
/** The rate at clip time `t`: held before the first key and after the last. */
export declare const rateAt: (keys: readonly AnimKeyframe[], t: number) => number;
/**
 * How many ms of life the contents of a group have had when its own clock reads `t` (ms since its clip started), in a
 * clip of `length` ms that plays as `loop` says: a loop (and a ping-pong, whose time still runs on) adds up the same
 * amount every time round, one that plays once goes on at the rate it ended on.
 */
export declare function rateClock(keys: readonly AnimKeyframe[], loop: AnimLoop, length: number, t: number): number;
/**
 * The clock each node runs on, by place in `hierarchyOf`: the root clock `time` less what the groups above it have
 * slowed or stopped. Null when no group in the clip has a rate (the usual case, and nothing to work out).
 */
export declare function nodeClocks(doc: AnimationDoc, clipId: string | undefined, time: number): number[] | null;
/**
 * The clock of the contents of the groups above a node, as a function of the clip's time: null when none of them has a
 * rate. Used for emitters, whose particles are born and live on that clock.
 */
export declare function groupClockOf(doc: AnimationDoc, clipId: string | undefined, index: number): ((t: number) => number) | null;
/**
 * The clip time at which a clock (`groupClockOf`) read `value`: the first such moment up to `upTo`, or `upTo` when it
 * has not got that far. The clock never runs backwards, so it is found by halving.
 */
export declare function timeWhenClockRead(clock: (t: number) => number, value: number, upTo: number): number;
