import { type AnimationDoc } from '../../schema/types/index';
export interface JumpOptions {
    /**
     * Who moves the body up and down. `arc`: the animation does (one `jump` clip with the body rising and falling, for a
     * cutscene or a story). `inPlace`: the game does (the states `jump`, `rise`, `fall` and `land`, for a game sprite: the
     * game launches the character at the `takeoff` marker and switches between them as it rises, falls and lands).
     * Default: `inPlace` for a game sprite, `arc` otherwise.
     */
    mode?: 'arc' | 'inPlace';
    /** How high the body goes, in pixels. Default: the animation's jump height (60). */
    height?: number;
    /** How deep the crouch before it (and the landing) goes, in pixels. Default 16. */
    crouch?: number;
    /** Gravity, in px/s^2. Default: the animation's (1200). It sets how long the body is in the air. */
    gravity?: number;
    facing?: 'right' | 'left';
}
export declare const JUMP_DEFAULTS: {
    readonly crouch: 16;
};
/**
 * Fills a jump. The body crouches (knees bent, feet planted, arms back, leaning in), straightens and pushes off the toes
 * with the arms swinging up, rises with the legs tucking, reaches down with the legs as it falls, lands with the knees
 * taking the weight, and stands. How long it is in the air follows from the height and gravity, and the body rises
 * and falls on gravity's curve. See `mode` for who moves the body. Every clip ends as its next begins, and the feet
 * never go through the ground. It needs the legs and arms the walk needs.
 */
export declare function generateJump(doc: AnimationDoc, options?: JumpOptions): AnimationDoc | null;
