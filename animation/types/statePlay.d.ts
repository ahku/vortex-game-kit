import type { AnimationDoc } from '../../schema/types/index';
import { type PassedMarker } from './events';
import { type StatePlay } from './pose';
/**
 * Running a state machine the way a game does, one frame at a time, so the editor's preview and a game agree. A game
 * keeps a `StatePlay`; each frame it calls `advanceState` with the ms that went by and draws `sampleState` of what comes
 * back. Both are pure.
 */
/** Starts playing `to`: from nothing, a cut; from another state, a fade over `to`'s blend (the state before keeps playing under it). */
export declare function switchState(play: StatePlay | null, to: string): StatePlay;
/**
 * Moves a play on by `ms`: the fade from the state before ends once the blend has run, a state that plays once moves
 * to its `next` when its clip ends, and the markers its clip passed on the way are given back in order (a play just
 * started hears a marker at 0).
 */
export declare function advanceState(doc: AnimationDoc, play: StatePlay, ms: number): {
    play: StatePlay;
    markers: PassedMarker[];
};
/** How far a fade into the current state has got, 0 to 1, or null when there is none. */
export declare function fadeProgress(doc: AnimationDoc, play: StatePlay): number | null;
