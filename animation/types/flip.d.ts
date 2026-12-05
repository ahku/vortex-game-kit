import type { AnimationDoc } from '../../schema/types/index';
/** Mirrors the whole animation left to right (see above). Embedded animations (`parts`) are left as they are: an
 * instance of one is drawn mirrored, as a picture is. */
export declare function flipRig(doc: AnimationDoc): AnimationDoc;
