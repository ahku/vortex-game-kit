import { type AnimationDoc, type KeyClipboard, type LayerClipboard } from '../../schema/types/index';
import { type KeyRef } from './keys';
/** The layers (and everything inside them) with what the clips do to them, ready to paste. `null` when nothing is chosen. */
export declare function copyLayers(doc: AnimationDoc, ids: readonly string[]): LayerClipboard | null;
/** Reads text as copied layers, or `null` when it is something else. */
export declare function parseLayerClipboard(text: string): LayerClipboard | null;
/**
 * Pastes layers as the last (front-most) children of `parent`, or at the top level. They get new ids where theirs are
 * taken, and their keys join the clips of the same name (a clip the document lacks is added). `ids` are the new ids of
 * the pasted top-level layers.
 */
export declare function pasteLayers(doc: AnimationDoc, board: LayerClipboard, parent?: string, 
/** How far the pasted layers sit from where they were copied, in pixels, when the originals are still there. */
offset?: number): {
    doc: AnimationDoc;
    ids: string[];
} | null;
/** Copies each chosen layer (with what is inside it) next to the original, in front of it. `ids` are the copies. */
export declare function duplicateLayers(doc: AnimationDoc, ids: readonly string[]): {
    doc: AnimationDoc;
    ids: string[];
} | null;
/** The chosen keys, with their times relative to the earliest. */
export declare function copyKeys(doc: AnimationDoc, clipId: string, refs: readonly KeyRef[]): KeyClipboard | null;
/** Reads text as copied keys, or `null` when it is something else. */
export declare function parseKeyClipboard(text: string): KeyClipboard | null;
/**
 * Pastes keys so the earliest lands at `t`. Keys copied from one layer go onto `target` (the selected layer); keys from
 * several go onto the layers of the same name. `mirror` flips what turns or moves sideways (x, rotation, skew), for the
 * other side of a walk cycle. A key that lands on another replaces it. `refs` are the pasted keys.
 */
export declare function pasteKeys(doc: AnimationDoc, clipId: string, board: KeyClipboard, t: number, target: string | undefined, mirror?: boolean): {
    doc: AnimationDoc;
    refs: KeyRef[];
} | null;
