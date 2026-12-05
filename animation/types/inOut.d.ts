import type { AnimationDoc, AnimKeyframe } from '../../schema/types/index';
/**
 * In/out bars (plan 035, "Composition"): a layer's held `visible` track seen as the stretches of a clip where it is
 * shown. The editor changes stretches and writes them back as keys, so the file stays one ordinary track.
 */
export interface Stretch {
    from: number;
    to: number;
}
/**
 * Where the layer is shown in a clip of `length` ms, in order. A track holds its first key before it, as `sampleTrack`
 * does, so a layer that comes in later has a 0 key at the start. With no keys it is shown throughout.
 */
export declare function visibleStretches(keys: readonly AnimKeyframe[] | undefined, length: number): Stretch[];
/** Stretches in order, inside the clip, without empty ones; touching or overlapping ones join. */
export declare function tidyStretches(stretches: readonly Stretch[], length: number): Stretch[];
/**
 * The fewest held keys that show the layer in these stretches: none when it is shown throughout, else a key at the
 * start (shown or not) and one at each edge inside the clip.
 */
export declare function stretchKeys(stretches: readonly Stretch[], length: number): AnimKeyframe[];
/** The document with the layer's `visible` track in the clip written from these stretches (left out when it needs none). */
export declare function setVisibleStretches(doc: AnimationDoc, clipId: string, nodeId: string, stretches: readonly Stretch[]): AnimationDoc | null;
/**
 * One edge of a stretch dragged to `to`: kept between its neighbors and the clip, and at least `min` ms from its
 * other edge.
 */
export declare function moveStretchEdge(stretches: readonly Stretch[], index: number, edge: 'from' | 'to', to: number, length: number, min?: number): Stretch[];
/**
 * A whole stretch moved by `delta` ms, kept between its neighbors and the clip's start. The last one may slide past
 * the clip's end, which cuts it there (at least `min` ms stays).
 */
export declare function moveStretch(stretches: readonly Stretch[], index: number, delta: number, length: number, min?: number): Stretch[];
/** An edge put back: out to its neighbor, or to the clip's start or end (double-clicking it). */
export declare function resetStretchEdge(stretches: readonly Stretch[], index: number, edge: 'from' | 'to', length: number): Stretch[];
/** A stretch cut in two at `at`, with a gap of `gap` ms after it; nothing changes where there is no room. */
export declare function splitStretch(stretches: readonly Stretch[], at: number, gap: number): Stretch[];
/** A new stretch from `at` in a gap, to the next stretch or the clip's end. */
export declare function showFrom(stretches: readonly Stretch[], at: number, length: number): Stretch[];
/** A Sprite's playing span in a clip: from its start, for its length. */
export interface SpriteSpan {
    start: number;
    length: number;
}
/** One clip bar: a stretch where the layer is shown, cut to where a Sprite plays; `stretch` is its index. */
export interface LayerBar extends Stretch {
    stretch: number;
    /** It ends where the Sprite ends, so that end sets the Sprite's length. */
    spriteEnds: boolean;
}
/** The bars a layer's row shows: its stretches; a Sprite plays again from its first frame in each, for its length. */
export declare function layerBars(stretches: readonly Stretch[], length: number, sprite?: SpriteSpan | null): LayerBar[];
/** Whether a layer's row is untouched: shown throughout, and a Sprite on it starts at the start and fills the clip. */
export declare function shownThroughout(stretches: readonly Stretch[], length: number, sprite?: SpriteSpan | null): boolean;
/**
 * How far a bar may move by `delta` ms: between its neighbors and the clip's start, sliding past the clip's end (the
 * stretch is cut there), as long as its keys stay inside the clip. A Sprite's own playing span moves with it; while
 * its layer is shown throughout only that span moves.
 */
export declare function barShift(stretches: readonly Stretch[], index: number, delta: number, length: number, sprite?: SpriteSpan | null, keys?: readonly number[], min?: number): number;
/**
 * A bar moved with what it shows: the stretch moves by `delta` ms (kept between its neighbors and the clip), and the
 * layer's keys inside it, on every track and its bend keys, move the same distance. One document, one undo step.
 */
export declare function moveLayerStretch(doc: AnimationDoc, clipId: string, nodeId: string, index: number, delta: number, min?: number): AnimationDoc | null;
