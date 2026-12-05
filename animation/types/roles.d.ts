import { type AnimationDoc, type AnimNode, type BoneRole } from '../../schema/types/index';
/** The node that plays a role: the one that has it, or else one whose id is the role and that has none of its own. */
export declare function nodeByRole(doc: AnimationDoc, role: BoneRole): AnimNode | undefined;
/** Gives a node a role (or takes its role away with `undefined`). A node that had the role gives it up. */
export declare function setRole(doc: AnimationDoc, id: string, role: BoneRole | undefined): AnimationDoc | null;
/**
 * The role a name stands for, read the way people name bones: `thigh-l`, `Thigh_L`, `leftThigh`, `upperLeg.R`,
 * `l_calf`. The words are split on `-`, `_`, `.`, spaces and capitals; `l`/`left` and `r`/`right` give the side. Null
 * when the name matches no role, or a limb has no side.
 */
export declare function roleFromName(name: string): BoneRole | null;
/**
 * Gives roles to the bones and anchors that have none, from their names (`roleFromName`), leaving roles already taken
 * alone. Answers the document and how many roles it gave.
 */
export declare function guessRoles(doc: AnimationDoc): {
    doc: AnimationDoc;
    added: number;
};
