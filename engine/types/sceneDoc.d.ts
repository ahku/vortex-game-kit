import { type SceneDoc, type SceneItem, type SceneTransform, type AnimEasing } from '../../schema/types/index';
/**
 * Playing a Scene document (plan 036): which items are on at a time, where in their source they are, and where their
 * transform and the camera stand. Pure functions of the document and a time, so the editor's stage, the player and a
 * standalone host all draw the same frame. They know nothing of assets: the caller gives a source's length when the loop
 * needs it.
 */
type Key = {
    t: number;
    value: number;
    ease?: AnimEasing | undefined;
};
/** The value of a list of keys `t` ms into an item: the first key before it starts, the last after it ends. */
export declare function keyValue(keys: readonly Key[] | undefined, t: number, fallback: number): number;
/** Whether an item is on at `t`: from its start up to, but not including, its end. A point (an event) is on only at its start. */
export declare const itemOn: (item: SceneItem, t: number) => boolean;
/**
 * The items that are on at `t`, in drawing order (back to front), skipping hidden rows. What is further up the timeline is
 * in front, as in Premiere: the first row of visuals is on top of the ones below it, and in a row where bars overlap the
 * upper sub-row (`packRows`) is on top of the lower.
 */
export declare function activeVisuals(doc: SceneDoc, t: number): SceneItem[];
/** The sound and music items that are on at `t`, skipping muted rows. */
export declare function activeSounds(doc: SceneDoc, t: number): SceneItem[];
/**
 * Where in its source an item is at `t`, and whether it has run out. `sourceMs` is the length of what plays (the clip, the
 * range, the video); without it a loop cannot wrap, so it plays straight on. Before it starts it shows its first frame.
 */
export declare function sourceTime(item: Extract<SceneItem, {
    speed?: unknown;
}> | SceneItem, t: number, sourceMs?: number): {
    time: number;
    done: boolean;
};
export interface ScenePlace {
    x: number;
    y: number;
    scale: number;
    rotation: number;
    opacity: number;
}
/**
 * An item's place at `t` (x and y in frame widths and heights from the middle; scale and opacity 1 when not keyed). With
 * the `doc`, a text that follows another item is moved by where that item is, and by where the one it follows is, and so
 * on (a loop stops where it comes round).
 */
export declare function placeAt(item: SceneItem, t: number, doc?: SceneDoc): ScenePlace;
declare const CHANNELS: readonly ["x", "y", "scale", "rotation", "opacity"];
/**
 * Whether an item's keys move it: said so, or (when left unsaid) a value has two keys or more. A lone key is a place, as
 * it was before motion existed. Fixed, the `rest` place holds it still.
 */
export declare function isAnimated(transform: SceneTransform | undefined): boolean;
/** What a placeable item's channel stands at on the scene at `t`, without the fades (what a key written there holds). */
export declare function transformValueAt(item: SceneItem, channel: (typeof CHANNELS)[number], t: number): number;
/**
 * Where an item's slide in or out holds it away from its place at `t`, in frame widths and heights, and how much a
 * zoom holds its size down (add them to what `placeAt` gives to draw it): the whole distance at the start of a slide in and the end of a slide out, none once
 * it has arrived. It is for drawing only; what is keyed and dragged stays the item's own place.
 */
export declare function slideOffset(item: SceneItem, t: number): {
    x: number;
    y: number;
    scale: number;
};
/** What is drawn: the item's place with its slide added (`placeAt` stays the place that is keyed and dragged). */
export declare function shownPlaceAt(item: SceneItem, t: number, doc?: SceneDoc): ScenePlace;
/** The camera at `t`: the camera moves that are on, the later one over the earlier. Rests at the middle, zoom 1. */
export declare function cameraAt(doc: SceneDoc, t: number): {
    x: number;
    y: number;
    zoom: number;
};
/** The events that fire when playing from `from` (not included) to `to` (included), in time order. */
export declare function eventsPassed(doc: SceneDoc, from: number, to: number): SceneItem[];
export {};
