import type { AnimationDoc } from '../../schema/types/index';
import type { Matrix } from './matrix';
/**
 * Skins and slots. A slot is a picture node with a `slot` name; a skin is a named set of pictures for slots, with an
 * optional mirror and small changes to the rest pose. The animation (bones and clips) is the same whichever skin is
 * worn. `wearSkins` turns the document and a list of skin names into a document to sample and draw as usual.
 */
/** The slots of a document, in paint order, with the node that holds each. */
export declare function slotsOf(doc: AnimationDoc): {
    slot: string;
    node: string;
}[];
export interface Worn {
    /** The document with the skins' pictures and rest changes applied. */
    doc: AnimationDoc;
    /** Whether to draw it mirrored (see `mirrorBase`). */
    mirror: boolean;
}
/**
 * Wears skins in order: a later skin's picture for a slot replaces an earlier one's, its rest changes add to the others',
 * and its `mirror`, when it sets one, wins. Unknown names are skipped. With no skin the document is unchanged.
 */
export declare function wearSkins(doc: AnimationDoc, wear: readonly string[]): Worn;
/** The `base` matrix for drawing mirrored: it flips the animation left to right around the middle of its `size`. */
export declare function mirrorBase(doc: AnimationDoc, base?: Matrix): Matrix;
/** Makes a picture node a slot, or (with `null`) a plain picture again. Null when the node is not a picture or the name is taken. */
export declare function setSlot(doc: AnimationDoc, nodeId: string, slot: string | null): AnimationDoc | null;
/** Adds an empty skin. Null when the name is not a valid id or is taken. */
export declare function addSkin(doc: AnimationDoc, id: string, mirror?: boolean): AnimationDoc | null;
/** Takes a skin away. */
export declare function removeSkin(doc: AnimationDoc, id: string): AnimationDoc | null;
/** Gives a skin another id. Null when the name is not a valid id or is taken. */
export declare function renameSkin(doc: AnimationDoc, id: string, to: string): AnimationDoc | null;
/** Sets the picture a skin puts in a slot (`null` takes it away, so the slot keeps the picture it has). */
export declare function setSkinPicture(doc: AnimationDoc, skinId: string, slot: string, src: string | null): AnimationDoc | null;
/** Sets whether a skin mirrors the sprite (`undefined`: it leaves that to the skins before it). */
export declare function setSkinMirror(doc: AnimationDoc, skinId: string, mirror: boolean | undefined): AnimationDoc | null;
/** Sets how a skin changes a node's rest place and turn (all zero or `null` takes the change away). */
export declare function setSkinRest(doc: AnimationDoc, skinId: string, nodeId: string, by: {
    x?: number;
    y?: number;
    rotation?: number;
} | null): AnimationDoc | null;
