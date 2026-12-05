import type { AnimationDoc } from '../../schema/types/index';
/**
 * The bones a walk moves, by what each is in the body. Each value is a role (`BONE_ROLES`, the Skeleton template's
 * ids): the walk finds the bone that has that role, or one named like it (`walkBonesOf`).
 */
export interface WalkBones {
    hips: string;
    thighL: string;
    shinL: string;
    thighR: string;
    shinR: string;
    armL: string;
    forearmL: string;
    armR: string;
    forearmR: string;
}
export declare const WALK_BONES: WalkBones;
/** The ids of the bones a walk moves in this document, found by role (or by name); null when one is missing. */
export declare function walkBonesOf(doc: AnimationDoc): WalkBones | null;
export interface WalkOptions {
    /** The clip to fill (made if it is not there). Default `walk`. */
    clip?: string;
    /** How long one full cycle (two steps) takes, in ms. Default 1000. */
    length?: number;
    /** How far each thigh swings forward and back, in degrees. Default 28. */
    stride?: number;
    /** How far the knee bends while the leg swings forward, in degrees. Default 40. */
    knee?: number;
    /** How far each arm swings, in degrees. Default 20. */
    arms?: number;
    /** How far the body rises as the standing foot goes up onto its toes (the "up" pose), in pixels. Default 4. */
    bounce?: number;
    /** How far the shoulders slide forward and back with the arms (the hips counter-twist), in pixels. Default 2. */
    twist?: number;
    /** The head tipped forward (negative: back), in degrees. Default 0. */
    head?: number;
    /** Which way the character faces. Default `right`; `left` mirrors every turn (the bounce stays as it is). */
    facing?: 'right' | 'left';
    bones?: Partial<WalkBones>;
}
export declare const WALK_DEFAULTS: {
    readonly length: 1000;
    readonly stride: 28;
    readonly knee: 40;
    readonly arms: 20;
    readonly bounce: 4;
    readonly twist: 2;
    readonly head: 0;
};
/**
 * Fills a clip with a walk for a character that faces right (or, with `facing: 'left'`, left): the thighs swing
 * against each other, the knees bend late in the step and through the swing, the arms swing against the legs, the feet
 * roll from heel to toe, and the body stays on the ground. The values are added to each bone's rest turn, so the rest
 * pose is the standing pose the walk starts from. It replaces the tracks of these bones in the clip and leaves the rest
 * (a head turn, a tail, pictures) as they are. Null when the document lacks one of the bones.
 */
export declare function generateWalk(doc: AnimationDoc, options?: WalkOptions): AnimationDoc | null;
