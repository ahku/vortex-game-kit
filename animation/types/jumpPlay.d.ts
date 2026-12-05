import { type AnimationDoc } from '../../schema/types/index';
import type { StatePlay } from './pose';
/**
 * A jump the game moves (the states `jump`, `rise`, `fall`, `land`; see `generateJump`), played the way a game plays
 * it, so the editor's preview and a game agree: `jump` until its `takeoff` marker, when the body is launched fast enough
 * to reach the animation's jump height; `rise` while it goes up; `fall` from the top, fading in over its blend; `land`
 * when gravity has brought it back to the ground; then the state `land` goes on to. A game does the same with its own
 * physics (and switches to `land` when the feet touch whatever they land on).
 */
export interface JumpMoment {
    /** The state to draw, as a game keeps it (`sampleState` draws it). */
    play: StatePlay;
    /** How high the body is above where it jumped from, in pixels. */
    lift: number;
    /** The jump is over: `play` is the state after `land`. */
    done: boolean;
    /** Ms from the start to takeoff, and to landing (for the markers a game hears). */
    takeoff: number;
    land: number;
}
/** The jump `ms` after it started, or null when the animation lacks one of the four states. */
export declare function jumpAt(doc: AnimationDoc, ms: number): JumpMoment | null;
