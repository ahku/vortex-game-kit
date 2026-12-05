import type { AnimationDoc } from '../../schema/types/index';
import { type Point } from './hit';
import { type Pose } from './pose';
/** What turning the two bones does: each bone's rotation (degrees, as `NodePose.rotation` holds it) and whether the target was in reach. */
export interface TwoBoneSolution {
    /** Left out when only the lower bone turns (see `aimBone`). */
    upper?: string;
    lower: string;
    upperRotation?: number;
    lowerRotation: number;
    /** The side the joint bent to (1 or -1). */
    side?: 1 | -1;
    /** False when the target was too far or too near, and the tip stops at the closest place the limb can reach. */
    reached: boolean;
}
/**
 * Two-bone inverse kinematics: the bone `lowerId` and the bone it is inside (an arm and forearm, a thigh and shin) are
 * turned so the tip of the lower one reaches `target` (a point in the animation's space), as far as the limb can. The
 * joint bends the way it bends now, so a knee stays a knee. The solution comes from the `pose` it is given, not from
 * what the last call did, so a drag that asks again from the same pose gets a steady answer. Nothing is changed here:
 * the caller sets the two rotations, as a rest turn or as keys, like any other turn.
 * `bendToward` is a direction (in the animation's space) a straight limb bends toward. A bone's own scale is taken as even (the solver turns bones, it does not stretch them).
 */
export declare function solveTwoBone(doc: AnimationDoc, pose: Pose, lowerId: string, target: Point, bendToward?: Point, 
/** The side the joint bends to (1 or -1), from a constraint; without it the side is the one it is on now. */
bend?: 1 | -1): TwoBoneSolution | null;
/**
 * The side (1 or -1) the joint of `lowerId` is on now, to store in a constraint so the limb keeps bending the way it
 * does. A nearly straight limb bends the way `toward` points (a knee goes the way the foot points).
 */
export declare function bendSideOf(doc: AnimationDoc, pose: Pose, lowerId: string, toward?: Point): 1 | -1 | null;
