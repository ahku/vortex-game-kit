import { type AnimIkConstraint, type AnimationDoc } from '../../schema/types/index';
import { type Pose } from './pose';
/**
 * Whether a bone is a foot: a short end bone (no bone inside it) of a limb of two bones, such as a foot at the end of
 * a shin that is inside a thigh. A forearm is not one (it is nearly as long as its arm), and a hand is not a bone.
 */
export declare function isFoot(doc: AnimationDoc, id: string): boolean;
/** The IK constraint that turns the bone `lowerId` (the lower of its two bones, or its foot), if it has one. */
export declare function constraintOf(doc: AnimationDoc, boneId: string): AnimIkConstraint | undefined;
/** Whether a bone can be pinned: it is inside another bone (a shin in a thigh) and has no constraint yet. A foot pins its leg. */
export declare function canPin(doc: AnimationDoc, boneId: string): boolean;
/**
 * Pins the tip of a bone where it is: a target anchor is put there, outside the body (so moving the hips does not move
 * it), and a two-bone IK constraint ties the bone and the one it is inside to it. From then on the limb reaches the
 * target whatever the body does, and moving or keying the target moves the limb. A nearly straight limb bends the way
 * the bone inside the pinned one (a foot) points.
 */
export declare function pinLimb(doc: AnimationDoc, pose: Pose, boneId: string): {
    doc: AnimationDoc;
    target: string;
} | null;
/**
 * Takes the constraint off a bone, and its target with it when that is a bare anchor (what pinning made), so the limb
 * goes back to the turns it has of its own.
 */
export declare function unpinLimb(doc: AnimationDoc, boneId: string): AnimationDoc | null;
