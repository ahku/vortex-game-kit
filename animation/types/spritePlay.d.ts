import { type AnimationDoc, type AnimNode, type AnimSpriteFrame, type SpriteSheet } from '../../schema/types/index';
import type { Pose } from './pose';
export type SpriteNode = Extract<AnimNode, {
    type: 'sprite';
}>;
export type SpriteMode = 'loop' | 'once' | 'ping-pong';
export type SpriteOverride = NonNullable<SpriteNode['spriteOverrides']>[string];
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
export declare function spriteSequence(node: SpriteNode, authored?: readonly AnimSpriteFrame[], sheet?: SpriteSheet | null, override?: SpriteOverride): AnimSpriteFrame[] | null;
export declare function spritePhase(node: SpriteNode, frames: readonly AnimSpriteFrame[], sheet?: SpriteSheet | null, override?: SpriteOverride): number;
export declare function spriteNaturalLength(node: SpriteNode, frames: readonly AnimSpriteFrame[] | undefined, sheet?: SpriteSheet | null, override?: SpriteOverride): number | undefined;
export declare function setSpriteLength(doc: AnimationDoc, clip: string, id: string, length: number | null): AnimationDoc | null;
/** Where a Sprite starts playing in a clip (`null` or 0: at the clip's start). */
export declare function setSpriteStart(doc: AnimationDoc, clip: string, id: string, start: number | null): AnimationDoc | null;
/** Changes one placement override in one clip, leaving Sprite defaults untouched. */
export declare function setSpriteOverride(doc: AnimationDoc, clip: string, id: string, patch: Partial<SpriteOverride>): AnimationDoc | null;
/** Renderers can resolve an asset sheet's automatic end after its metadata has loaded. */
export declare function resolveSpriteLifetimes(doc: AnimationDoc, pose: Pose, sheetOf: (src: string) => SpriteSheet | null | undefined): Pose;
