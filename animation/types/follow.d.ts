import type { AnimationDoc } from '../../schema/types/index';
/**
 * Physics baked into keys (plan 035, "Wave generator and physics"): a spring simulation run in the editor over a clip,
 * written as ordinary keys, so playback stays exact and every runtime plays it the same. Follow-through turns the links
 * of a bone chain (hair, a tail, a scarf) after the motion that carries them; jiggle bends a meshed picture (a belly,
 * a cape, a hat's feather) the same way. Each simulated tip or point is a weight on a spring pulled toward where the
 * keys put it: it lags, overshoots and settles. A looping clip is run twice and the second time kept, so it loops.
 */
export interface SpringOptions {
    /** How quickly it catches up, in swings a second: low is loose and slow, high is stiff. Default 3. */
    stiffness?: number;
    /** 0 to 1: how quickly a swing dies down (1: no overshoot). Default 0.3. */
    damping?: number;
    /** A steady pull down on every simulated tip or point, in pixels a second squared: a heavier droop. Default 0. */
    gravity?: number;
    /** A steady push sideways, in pixels a second squared (positive pushes to the right). Default 0. */
    wind?: number;
    /**
     * How much the wind varies, 0 to 1: gusts on a pattern that repeats once a clip, so a looping clip still loops.
     * Default 0.
     */
    gust?: number;
}
export declare const SPRING_DEFAULTS: {
    readonly stiffness: 3;
    readonly damping: 0.3;
};
export interface JiggleOptions extends SpringOptions {
    /** How much of the swing is kept, 0 to 1 (a picture stretches where a chain of bones would not). Default 0.5. */
    amount?: number;
}
export declare const JIGGLE_DEFAULTS: {
    readonly amount: 0.5;
    readonly stiffness: 3;
    readonly damping: 0.3;
};
/**
 * Follow-through for a bone chain: `id` and the bones under it turn after the motion that carries them, in the clip
 * `clipId`, written as their rotation keys (in place of the ones they had; what the keys did is kept underneath). Null
 * without the clip or a bone.
 */
export declare function bakeFollowThrough(doc: AnimationDoc, clipId: string, id: string, options?: SpringOptions): AnimationDoc | null;
/**
 * Jiggle for a meshed picture: its mesh points lag behind the motion, more the further they are from the picture's
 * pivot (where it is held), written as the clip's bend keys for it (in place of the ones it had; their bend is kept
 * underneath). `size` is the picture's drawn size. Null without the clip or a mesh.
 */
export declare function bakeJiggle(doc: AnimationDoc, clipId: string, id: string, size: readonly [number, number], options?: JiggleOptions): AnimationDoc | null;
