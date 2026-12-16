import type { SceneDoc, SceneFadeCurve, SceneItem } from '../../schema/types/index';
/**
 * What a sound or music item sounds like at a time (plan 036): its level after its own volume, its fades and, for music,
 * the lowering under sound effects (ducking); and where it sits left to right. Pure, so the editor, the player and a
 * test agree. The browser's audio graph only applies these numbers.
 */
/** How far music lowers under a sound effect, as a share of its own level, when the item does not say. */
export declare const DUCK_LEVEL = 0.3;
/** How long the music takes to lower before an effect starts and to come back after it ends. */
export declare const DUCK_RAMP_MS = 300;
/** The shapes a fade (and a slide) can have: 0 to 1 in, 0 to 1 out. */
export declare const FADE_SHAPES: Record<SceneFadeCurve, (x: number) => number>;
/**
 * 0 to 1 over the fade in and out at the item's ends, in the item's curve. Pictures, video and animations fade their
 * opacity with it, sound and music their level. Camera moves and events have no fades.
 */
export declare function fadeGain(item: SceneItem, t: number): number;
/** How much a music item is lowered at `t`: 1 when nothing plays over it, its duck level when an effect does. */
export declare function duckFactor(doc: SceneDoc, item: SceneItem, t: number): number;
/** The level of a sound or music item at `t`, from 0 to 1. */
export declare function soundGain(doc: SceneDoc, item: SceneItem, t: number): number;
/** Where a sound sits, -1 (left) to 1 (right). */
export declare const soundPan: (item: SceneItem) => number;
/** The level of a video's own sound at `t`: off when muted, else its volume and its fades. */
export declare function videoGain(item: SceneItem, t: number): number;
