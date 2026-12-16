import { type AnimationDoc, type AnimFrameKey, type AnimNode, type AnimSpriteFrame, type SpriteSheet } from '../../schema/types/index';
import type { Pose } from './pose';
export type SpriteNode = Extract<AnimNode, {
    type: 'sprite';
}>;
export type SpriteMode = 'loop' | 'once' | 'ping-pong';
export type SpriteOverride = NonNullable<SpriteNode['spriteOverrides']>[string];
/**
 * A layer's spritesheet as it plays it: the asset's setup with the layer's own `sheet.animated` over its `animated`
 * (a layer set to hold shows its start frame of a sheet that animates). Unchanged when the layer leaves it out.
 */
export declare function layerSheet(node: Pick<SpriteNode, 'sheet'>, sheet: SpriteSheet | null | undefined): SpriteSheet | null | undefined;
/** Whether a layer holds one cell of its sheet rather than playing it (its own setting, else the sheet's). */
export declare function spriteHolds(node: SpriteNode, sheet?: SpriteSheet | null): boolean;
export declare function spriteDefaultMode(node: SpriteNode, sheet?: SpriteSheet | null): SpriteMode;
export declare function spriteMode(node: SpriteNode, sheet?: SpriteSheet | null, override?: SpriteOverride): SpriteMode;
export declare function spriteRandomStart(node: SpriteNode, sheet?: SpriteSheet | null, override?: SpriteOverride): boolean;
/** Ping-pong follows the asset manager: neither endpoint is repeated. */
export declare function sequenceLength(frames: readonly AnimSpriteFrame[], mode: SpriteMode): number;
export declare function sequenceIndex(frames: readonly AnimSpriteFrame[], mode: SpriteMode, time: number): number;
/**
 * Where a frame list is at `time` (plan 035, "Sprite motion between frames"): the frame shown, as `sequenceIndex`
 * picks it, and the segment between two frames it is in. `from` owns the segment (its `tween`, `curve` and
 * `crossfade`); `to` is the frame after it, the first again when Loop wraps. On Ping-pong's way back the same
 * segment plays mirrored, so an ease out going forward is an ease in coming back.
 */
export interface SequenceSegment {
    index: number;
    from: number;
    to: number;
    /** How far the change is from `from` toward `to`, eased; `null` when `from` holds (no tween). */
    tween: number | null;
    /** How far the next picture has dissolved in, from `from`'s toward `to`'s; `null` with no crossfade. */
    fade: number | null;
}
export declare const frameTweens: (frame: AnimSpriteFrame) => boolean;
export declare function sequenceSegment(frames: readonly AnimSpriteFrame[], mode: SpriteMode, time: number): SequenceSegment;
/**
 * The Frame key a Sprite layer follows at `local` ms of its clip (plan 035, "Frame keys"): the last at or before it,
 * leaving out keys before `from` (where its clip bar, or its Start, began: a bar that comes in later restarts the
 * layer, and only the keys inside it take over). `undefined`: no key yet, so the layer plays as it does with none.
 */
export declare function frameKeyAt(keys: readonly AnimFrameKey[] | undefined, local: number, from?: number): AnimFrameKey | undefined;
/** When frame `index` of a frame list begins, from the list's start (on Ping-pong's way out). */
export declare function frameStart(frames: readonly AnimSpriteFrame[], index: number): number;
/**
 * Where a frame list is `since` ms after a Frame key: a held frame (no tween, no crossfade) without `play`; with it,
 * the list played on from that frame as if it had started there. A frame past the last is the last.
 */
export declare function keyedSegment(frames: readonly AnimSpriteFrame[], mode: SpriteMode, key: Pick<AnimFrameKey, 'frame' | 'play'>, since: number): SequenceSegment;
/**
 * The cell of a spritesheet a Frame key shows, for a renderer that reads the sheet itself (the pose did not know it):
 * `frame` cells after the sheet's first, held, or played on from there `since` ms after the key at the sheet's speed
 * (a sheet that otherwise holds too).
 */
export declare function keyedSheetCell(sheet: Pick<SpriteSheet, 'firstFrame' | 'frameCount' | 'fps' | 'playback' | 'animated' | 'slices'>, frame: number, since: number | undefined): number;
/**
 * The frames a Sprite plays: its clip's, else its own list, else its spritesheet's cells at the sheet's speed (one
 * cell, the offset's, for a still sheet unless `allCells`: Frame keys pick any of its cells).
 */
export declare function spriteSequence(node: SpriteNode, authored?: readonly AnimSpriteFrame[], sheet?: SpriteSheet | null, override?: SpriteOverride, allCells?: boolean): AnimSpriteFrame[] | null;
export declare function spritePhase(node: SpriteNode, frames: readonly AnimSpriteFrame[], sheet?: SpriteSheet | null, override?: SpriteOverride): number;
export declare function spriteNaturalLength(node: SpriteNode, frames: readonly AnimSpriteFrame[] | undefined, sheet?: SpriteSheet | null, override?: SpriteOverride): number | undefined;
export declare function setSpriteLength(doc: AnimationDoc, clip: string, id: string, length: number | null): AnimationDoc | null;
/** Where a Sprite starts playing in a clip (`null` or 0: at the clip's start). */
export declare function setSpriteStart(doc: AnimationDoc, clip: string, id: string, start: number | null): AnimationDoc | null;
/** Changes one placement override in one clip, leaving Sprite defaults untouched. */
export declare function setSpriteOverride(doc: AnimationDoc, clip: string, id: string, patch: Partial<SpriteOverride>): AnimationDoc | null;
/** Renderers can resolve an asset sheet's automatic end after its metadata has loaded. */
export declare function resolveSpriteLifetimes(doc: AnimationDoc, pose: Pose, sheetOf: (src: string) => SpriteSheet | null | undefined): Pose;
