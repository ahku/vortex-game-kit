import type { AnimationDoc } from '../../schema/types/index';
/** The shoulder and hip bones by role, or null when the rig lacks any of them. */
export declare function twistBonesOf(doc: AnimationDoc): {
    shoulderL: string;
    shoulderR: string;
    hipL: string;
    hipR: string;
} | null;
/**
 * Puts a shoulder bone above each upper arm and a hip bone above each thigh that has none: where the limb starts, in its
 * parent, so nothing moves (the limb then starts at the new bone's start and keeps its turn and keys). Answers the
 * document and the bones made; null when there are no limbs to put them on, or every one has its bone already.
 */
export declare function addTwistBones(doc: AnimationDoc): {
    doc: AnimationDoc;
    added: string[];
} | null;
