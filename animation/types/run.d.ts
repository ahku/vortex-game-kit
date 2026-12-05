import type { AnimationDoc } from '../../schema/types/index';
import { type WalkBones } from './walk';
export interface RunOptions {
    /** The clip to fill. Default `run`. */
    clip?: string;
    /**
     * How far the shoulders slide forward and back with the arms, the chest turning (the hips counter-twist), in pixels.
     * Default 5.
     */
    twist?: number;
    /** The head tipped forward (negative: back), in degrees. Default 0. */
    head?: number;
    /**
     * How long both feet are off the ground in each step, as a percent of the step: the leap. Longer, the front leg has
     * time to reach out before it lands. Default 40.
     */
    flight?: number;
    /** How far in front of the hip the foot lands, as a percent of the stride: the reach. Default 70. */
    reach?: number;
    /**
     * How far behind the hip the foot leaves the ground, as a percent of the stride: the push. The leg then trails,
     * straight and pointed, into the leap before it tucks. Default 115.
     */
    pushOff?: number;
    /** Where the lean comes from: the ankle (default; the body in one line) or the waist (the spine bends). */
    leanFrom?: 'ankle' | 'waist';
    /** One full cycle (two strides), in ms. Default 640 (about four steps a second). */
    length?: number;
    /**
     * How far the foot lands in front of the hip and leaves behind it, as the leg's angle, in degrees; the knee also
     * drives higher for a longer stride. Default 38.
     */
    stride?: number;
    /** How tight the knee bends in the swing (the heel up toward the backside), in degrees. Default 125. */
    knee?: number;
    /** How far each arm pumps, in degrees. Default 35. */
    arms?: number;
    /** How far the body leans forward, in degrees. Default 16. */
    lean?: number;
    /** How high the body is thrown between steps, with neither foot down, in pixels. Default 8. */
    air?: number;
    facing?: 'right' | 'left';
    bones?: Partial<WalkBones>;
}
export declare const RUN_DEFAULTS: {
    readonly length: 640;
    readonly stride: 38;
    readonly knee: 125;
    readonly arms: 35;
    readonly lean: 16;
    readonly air: 14;
    readonly flight: 40;
    readonly reach: 70;
    readonly pushOff: 115;
    readonly twist: 5;
    readonly head: 0;
};
/**
 * Fills a clip with a run, after the run in Williams' The Animator's Survival Kit: contact, the down (the standing knee
 * takes the weight), passing, the up, and a moment with both feet off the ground between steps.
 *
 * On the ground the foot is planted: it moves back under the body at an even speed (the speed the game moves the
 * character), the hip dips in the down, and the thigh and knee are solved to reach it, so the knee bends as it
 * should; near the end the heel peels off the toe. In the swing the heel comes up toward the backside, the knee drives
 * forward and high, and the leg reaches for the next contact. The arms pump bent, the body leans forward. A foot never
 * goes through the ground. It needs the legs and arms the walk needs (and feet, for the toes).
 */
export declare function generateRun(doc: AnimationDoc, options?: RunOptions): AnimationDoc | null;
