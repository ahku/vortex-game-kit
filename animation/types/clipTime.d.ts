import type { AnimLoop } from '../../schema/types/index';
/** Where in a clip of `length` ms the animation is, `t` ms after it started playing. */
export declare function clipTime(loop: AnimLoop, length: number, t: number): number;
/**
 * Where in a clip the animation is, `t` ms after it started, when it plays `repeat` times (Infinity: forever) whatever
 * its own loop says: round and round (a ping-pong clip there and back, each way counting once), then it holds where the
 * last time ended. Without `repeat`, as the clip's loop says (`clipTime`).
 */
export declare function playTime(loop: AnimLoop, length: number, t: number, repeat?: number): number;
/**
 * The index in a clip's frames with these durations, `t` ms into the clip (already looped by the clip): laid end to end
 * from 0, the last one held after they run out, so a clip longer than its frames rests on the last.
 */
export declare function clipFrameIndex(durations: readonly number[], t: number): number;
/** The index in a list of frames with these durations, `t` ms after the sprite started. */
export declare function spriteFrameIndex(durations: readonly number[], playback: 'loop' | 'once' | 'ping-pong', t: number): number;
