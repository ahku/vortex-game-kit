import type { AnimationDoc } from '../../schema/types/index';
import type { Pose } from './pose';
/**
 * What a game hears and reads from an animation: the markers a clip passes (`markersPassed`) and where a named anchor
 * is (`socketOf`: a muzzle, a hit box, an effect spawn). Both are pure, so a game can ask every frame.
 */
/**
 * The event an effect's clip sends when it has played (plan 035, "A third profile, Effect"), so the game or scene that
 * spawned it removes it. Not a marker name a person can type (those start with a letter), so it never clashes with one.
 */
export declare const END_EVENT = "@end";
export interface PassedMarker {
    name: string;
    /** When it was passed, in ms since the clip started playing (not wrapped to the clip's length). */
    at: number;
}
/**
 * The markers a clip passes while its time goes from `from` (not included) to `to` (included), in order. Times are ms
 * since the clip started playing, as the game counts them: a looping clip passes each marker once every round, a
 * ping-pong clip passes it going and coming back, and a clip that plays once or holds passes it once. Start a new play
 * with `from = -1` so a marker at 0 is heard. In an effect, a clip that plays once or holds also passes `END_EVENT` at
 * its end, after any marker there.
 */
export declare function markersPassed(doc: AnimationDoc, clipId: string, from: number, to: number): PassedMarker[];
export interface Socket {
    x: number;
    y: number;
    /** Degrees, 0 pointing right, turning clockwise on the screen. */
    rotation: number;
}
/**
 * Where a node (usually an anchor) is in the animation's space, and which way its x axis points. With `mirror` the
 * answer is for the flipped sprite, as a skin that mirrors draws it.
 */
export declare function socketOf(doc: AnimationDoc, pose: Pose, id: string, mirror?: boolean): Socket | undefined;
