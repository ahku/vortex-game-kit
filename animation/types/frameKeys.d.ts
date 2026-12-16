import type { AnimationDoc, SpriteSheet } from '../../schema/types/index';
/**
 * The frame a Sprite layer shows at `t` ms of a clip, numbered as its Frame keys number frames (plan 035, "Frame keys"):
 * a cell after its sheet's first, or a place in the frame list it plays. What a new Frame key starts from (Key frame
 * here, the row's diamond), so keying changes nothing on the stage. Null when the layer is not a Sprite or its sheet's
 * grid is not known.
 */
export declare function shownSpriteFrame(doc: AnimationDoc, clipId: string, nodeId: string, t: number, sheetOf: (src: string) => SpriteSheet | null | undefined): number | null;
