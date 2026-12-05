import type { AnimationDoc, AnimSpriteFrame, SpriteSheet } from '../../schema/types/index';
/**
 * Editing a Sprite's frames in a clip (plan 035, "Frame animation"). A clip's frames are laid end to end from its start;
 * a Sprite with none in the clip plays its own sheet or frame list, which `clipSpriteFrames` lays out across the clip so
 * the timeline shows what plays, and the first edit gives the clip that list as its own. Plain functions of documents and
 * lists: each edit gives a new list, or a new document (`null` when nothing changes).
 */
/** Most frames one clip gives one Sprite (the schema's limit). */
export declare const MAX_CLIP_FRAMES = 256;
/** The shortest a frame may be, in ms. */
export declare const MIN_FRAME_MS = 1;
/** A Sprite's frames in a clip: the clip's own (`own`), or its own playback laid out across the clip. */
export interface ShownFrames {
    frames: AnimSpriteFrame[];
    own: boolean;
}
/**
 * One round of a Sprite's own playback: its frame list, or its sheet's cells at the sheet's speed (the layer's speed and
 * start frame over the asset's). `sheetOf` gives an asset's sheet setup. Null when there is nothing to show.
 */
export declare function ownCycle(doc: AnimationDoc, nodeId: string, sheetOf: (src: string) => SpriteSheet | null | undefined): {
    frames: AnimSpriteFrame[];
    playback: 'loop' | 'once' | 'ping-pong';
} | null;
/**
 * A round of frames played to fill `length` ms as its playback does: round and round, back and forth (the ends not
 * repeated), or once. At most `MAX_CLIP_FRAMES`; the last frame is held from there.
 */
export declare function unrollFrames(cycle: readonly AnimSpriteFrame[], playback: 'loop' | 'once' | 'ping-pong', length: number): AnimSpriteFrame[];
/** What a Sprite shows in a clip: the clip's own frames, else its own playback laid out across the clip. */
export declare function clipSpriteFrames(doc: AnimationDoc, clipId: string, nodeId: string, sheetOf: (src: string) => SpriteSheet | null | undefined): ShownFrames | null;
/** Gives a Sprite these frames in a clip (empty: shows nothing; `null`: restores its own playback). */
export declare function setClipFrames(doc: AnimationDoc, clipId: string, nodeId: string, frames: readonly AnimSpriteFrame[] | null): AnimationDoc | null;
/** Where each frame starts, from 0, and where the last ends. */
export declare function frameStarts(frames: readonly {
    duration: number;
}[]): number[];
/** One frame made `duration` ms long (at least `MIN_FRAME_MS`); the later ones move along with its end. */
export declare function resizeFrame(frames: readonly AnimSpriteFrame[], index: number, duration: number): AnimSpriteFrame[];
/** A frame moved from `from` to `to` (its place in the new order). */
export declare function moveFrame(frames: readonly AnimSpriteFrame[], from: number, to: number): AnimSpriteFrame[];
/** The frames without the one at `index`. */
export declare function removeFrame(frames: readonly AnimSpriteFrame[], index: number): AnimSpriteFrame[];
/** Selected frames, in their original order, inserted at `to` in the list with those frames removed. */
export declare function moveFrames(frames: readonly AnimSpriteFrame[], indices: readonly number[], to: number): AnimSpriteFrame[];
/** The list without the selected frames; repeated or missing indices have no additional effect. */
export declare function removeFrames(frames: readonly AnimSpriteFrame[], indices: readonly number[]): AnimSpriteFrame[];
/** Gives every selected frame the same length, leaving its picture and other settings intact. */
export declare function setFrameLengths(frames: readonly AnimSpriteFrame[], indices: readonly number[], duration: number): AnimSpriteFrame[];
/** Frames put in before `index` (the end when past it), up to `MAX_CLIP_FRAMES` in all. */
export declare function insertFrames(frames: readonly AnimSpriteFrame[], index: number, added: readonly AnimSpriteFrame[]): AnimSpriteFrame[];
/** The frame at `index` shows another picture (or cell), keeping its length. */
export declare function replaceFrame(frames: readonly AnimSpriteFrame[], index: number, picture: {
    src: string;
    cell?: number;
}): AnimSpriteFrame[];
