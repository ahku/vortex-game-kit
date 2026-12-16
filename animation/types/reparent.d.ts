import type { AnimationDoc, AnimNode } from '../../schema/types/index';
/**
 * `moveNode`, keeping the moved layer where it is on the stage: it gets the place, turn and scale under its new
 * parent that draw it where it was. A parent that is squashed or skewed can only be followed in place, turn and the
 * nearest scale (a node has no rest skew). Null where `moveNode` is.
 */
export declare function moveNodeKeepingPlace(doc: AnimationDoc, id: string, to: {
    parent?: string | undefined;
    before?: string | undefined;
}): AnimationDoc | null;
/**
 * `addNode` into `parent`, drawn upright and at its own size on the stage at rest, as a picture dropped onto a turned
 * bone is in Spine: its place (`x`, `y`) is in the parent's pixels, but its turn and scale are worked out so the bone's
 * turn and scale do not tip or stretch it. With no parent it is `addNode`. Null where `addNode` is.
 */
export declare function addNodeUpright(doc: AnimationDoc, node: AnimNode, parent?: string): AnimationDoc | null;
