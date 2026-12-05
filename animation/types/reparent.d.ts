import type { AnimationDoc } from '../../schema/types/index';
/**
 * `moveNode`, keeping the moved layer where it is on the stage: it gets the place, turn and scale under its new
 * parent that draw it where it was. A parent that is squashed or skewed can only be followed in place, turn and the
 * nearest scale (a node has no rest skew). Null where `moveNode` is.
 */
export declare function moveNodeKeepingPlace(doc: AnimationDoc, id: string, to: {
    parent?: string | undefined;
    before?: string | undefined;
}): AnimationDoc | null;
