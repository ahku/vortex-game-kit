import type { AnimClip, AnimStateKey } from '../../schema/types/index';
/**
 * A nested animation playing states, keyed in the clip it is in (plan 035, "A game sprite in a scene", step 3). The
 * State keys say from when each state plays; between them the animation inside switches as a game switches it: the
 * state fades in from the one before over its blend, a state that plays once goes on to its Then go to, and each state
 * starts from its own beginning. Worked out from the keys each time it is asked, so scrubbing gives what playing gives.
 */
/** A state keyed to begin at `at` ms, on the clock `StateSwitches.now` runs on. */
export interface StateSwitch {
    state: string;
    at: number;
}
/**
 * Where a nested animation is in its State keys: the state switched to last (`current`), the one before it (`previous`,
 * none when the current one has played from the start) and the time now, all on one clock: ms since the clip here
 * started playing for a looping clip (so a state held over the loop plays on), else the clip's own time.
 */
export interface StateSwitches {
    now: number;
    current: StateSwitch;
    previous?: StateSwitch;
}
/**
 * The State keys' switches at a moment of the clip that holds them: `local` is the clip's own time, `time` ms since it
 * started playing. A key is a switch when it names another state than the key before it, or has `restart`; a key naming
 * the state already playing lets it play on. Before the first key the first key's state plays, from the start (a first
 * key with `restart` starts it again there). A looping clip goes on round: a state keyed last plays on into the next time
 * round until a key switches it, and one that is the only state keyed plays on without starting again (unless its key
 * restarts it, each time round).
 */
export declare function stateSwitches(keys: readonly AnimStateKey[], clip: Pick<AnimClip, 'loop' | 'length'>, local: number, time: number): StateSwitches | undefined;
