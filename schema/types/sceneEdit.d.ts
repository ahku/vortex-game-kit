import { type SceneDoc, type SceneGuide, type SceneItem, type SceneItemType, type SceneMove, type SceneTrackKind } from './sceneDoc';
import { type AnimEasing } from './animationDoc';
import type { AssetRole, MediaKind } from './assets';
/**
 * The edit commands of the Scene document (plan 036). Each takes a document and answers a new one, or `null` when the
 * edit does not apply (an unknown id, a track of the wrong kind, a bar that would have no room): the editor then does
 * nothing, and undo has the old document to go back to. Nothing here changes a document in place.
 */
/**
 * The item an asset becomes when it is dropped on a scene: a picture, a video or an animation as itself, an audio file
 * as music when its role says so and a sound otherwise. A scene (or anything else) is not placed.
 */
export declare function sceneItemTypeFor(kind: MediaKind, role: AssetRole | null): SceneItemType | null;
/** How long a new item of each type is, in ms. An event is a point. */
export declare const SCENE_ITEM_LENGTH: Record<SceneItemType, number>;
/** Adds a row of `kind` after the last row of that kind (so the kinds stay together), named `name` or "Visuals 2". */
export declare function addTrack(doc: SceneDoc, kind: SceneTrackKind, name?: string, 
/** Where among the rows of that kind (0 is the top); after the last one when left out. */
at?: number): {
    doc: SceneDoc;
    id: string;
} | null;
/** Removes a row and the items on it. */
export declare function removeTrack(doc: SceneDoc, id: string): SceneDoc | null;
export declare function renameTrack(doc: SceneDoc, id: string, name: string): SceneDoc | null;
/**
 * Sets the guide lines (the whole list, so dragging one out, moving it and dragging it back to remove it are each one
 * edit). Positions are rounded to whole pixels; an empty list leaves none in the document. Null when nothing changes.
 */
export declare function setGuides(doc: SceneDoc, guides: SceneGuide[]): SceneDoc | null;
/** Switches a row's mute, lock or hide on or off. */
export declare function setTrackFlag(doc: SceneDoc, id: string, flag: 'muted' | 'locked' | 'hidden', on: boolean): SceneDoc | null;
/** Moves a row one step up or down among the rows of its own kind (for visuals, the drawing order). */
export declare function moveTrack(doc: SceneDoc, id: string, delta: -1 | 1): SceneDoc | null;
/** Moves a row to place `index` among the rows of its kind (0 is the top), as dragging its name does. */
export declare function placeTrack(doc: SceneDoc, id: string, index: number): SceneDoc | null;
export type SceneStacking = 'front' | 'forward' | 'backward' | 'back';
/**
 * Brings a picture, animation, video or text in front of what it overlaps, or sends it behind (all the way, or past the
 * nearest thing it overlaps). The order is kept in the list of items: in a row, what comes later is in front, and what is
 * in a row further up is in front of the rows below. So it first changes its place among what it overlaps in its own
 * row, and only then moves to another row (the nearest one that has something under the bar, or the top or bottom row),
 * where it takes the front or the back of that row. Answers null when it is there already.
 */
export declare function restackItem(doc: SceneDoc, id: string, how: SceneStacking): SceneDoc | null;
/** Items copied with the words they say, to paste into this scene or another. */
export interface SceneClip {
    vortex: 'scene-items';
    version: 1;
    items: SceneItem[];
    texts: Record<string, Record<string, string>>;
}
/** Copies items (a text with its words) for `pasteClip`. */
export declare function copyItems(doc: SceneDoc, ids: string[]): SceneClip | null;
/** Reads a clip from text (the system clipboard); anything else answers null. */
export declare function parseSceneClip(text: string): SceneClip | null;
/**
 * Puts copied items in this scene with the earliest at `start`, each on its own row when that row is here and open (or the
 * first open row of the kind), with ids and words of their own. Answers the new ids.
 */
export declare function pasteClip(doc: SceneDoc, clip: SceneClip, start: number): {
    doc: SceneDoc;
    ids: string[];
} | null;
/** Puts a new item of `type` on a row of the right kind, at `start`. Answers the document and the item's id. */
export declare function addItem(doc: SceneDoc, trackId: string, type: SceneItemType, start: number, init?: Partial<SceneItem>): {
    doc: SceneDoc;
    id: string;
} | null;
export declare function removeItem(doc: SceneDoc, id: string): SceneDoc | null;
/** The scene's languages, the default first (`en` when it names none). */
export declare const sceneLanguages: (doc: SceneDoc) => string[];
/** The words of a text key in a language; a language that has none shows the default's. */
export declare function sceneText(doc: SceneDoc, key: string, language: string): string;
/** Sets a text in one language. An empty text removes that language's words (the default shows instead). */
export declare function setSceneText(doc: SceneDoc, key: string, language: string, value: string): SceneDoc | null;
/** Puts a name plate on a text (its words start as "Name") or takes it off, with its words. */
export declare function setNamePlate(doc: SceneDoc, id: string, on: boolean): SceneDoc | null;
/**
 * What a dialogue box or a speech bubble starts as: the look Story mode has (dark panel, warm border, serif letters, the
 * name on a tab or inside, a small tail in the border color), sized in the frame's own units.
 */
export declare const SCENE_TEXT_PRESETS: {
    readonly dialogue: {
        readonly init: {
            readonly width: 0.634;
            readonly size: 1.54;
            readonly font: "serif";
            readonly align: "left";
            readonly color: "#fff3e2";
            readonly shadow: false;
            readonly lineHeight: 1.4;
            readonly y: 0.3;
            readonly panel: {
                readonly fill: "#12151a";
                readonly opacity: 0.85;
                readonly radius: 0.25;
                readonly padding: 1.1;
                readonly border: "#eec68b";
                readonly nameColor: "#eec68b";
                readonly nameStyle: "tab";
            };
        };
        readonly plate: true;
    };
    readonly bubble: {
        readonly init: {
            readonly width: 0.25;
            readonly size: 1.2;
            readonly font: "serif";
            readonly align: "left";
            readonly color: "#fff3e2";
            readonly shadow: false;
            readonly lineHeight: 1.3;
            readonly panel: {
                readonly fill: "#12151a";
                readonly opacity: 0.85;
                readonly radius: 0.3;
                readonly padding: 1.15;
                readonly border: "#eec68b";
                readonly nameColor: "#eec68b";
                readonly nameStyle: "inline";
                readonly tail: {
                    readonly side: "left";
                    readonly at: 0.35;
                    readonly length: 0.6;
                    readonly width: 0.75;
                };
            };
        };
        readonly plate: true;
    };
    readonly credits: {
        readonly init: {
            readonly width: 0.6;
            readonly size: 2.6;
            readonly font: "serif";
            readonly align: "center";
            readonly color: "#fff3e2";
            readonly lineHeight: 1.35;
            readonly credits: {};
        };
        readonly plate: false;
        readonly words: "# Directed by\nYour name\n\n# Cast\nHero | Actor name\nVillain | Actor name\n\n## Special thanks\nEveryone who helped";
        readonly length: 12000;
    };
};
export type SceneTextPreset = keyof typeof SCENE_TEXT_PRESETS;
/**
 * Adds a text made as a preset: a dialogue box (a wide panel low on the frame with a name plate) or a speech bubble (a
 * round panel with a tail). The place it is made at is keyed as the position (`y`).
 */
export declare function addTextPreset(doc: SceneDoc, trackId: string, preset: SceneTextPreset, start: number): {
    doc: SceneDoc;
    id: string;
} | null;
/** Adds a language to the scene (after the others). Null when it has it or the code is not a language code. */
export declare function addSceneLanguage(doc: SceneDoc, code: string): SceneDoc | null;
/** How many texts have words in a language. */
export declare const sceneTextCount: (doc: SceneDoc, code: string) => number;
/** The language the scene is written in is locked once another language has words, as they are translated from it. */
export declare const sceneWrittenLocked: (doc: SceneDoc) => boolean;
/**
 * Changes the language the scene is written in, while it has no translations: the words move to the new language and
 * nothing else changes. Nothing when it is locked or the language is the same.
 */
export declare function setSceneWritten(doc: SceneDoc, code: string): SceneDoc | null;
/** Takes a language out, with its words. The default (the first) stays. */
export declare function removeSceneLanguage(doc: SceneDoc, code: string): SceneDoc | null;
/** Changes the fields of one item (a source, a clip, a volume). The id, type and place are not changed here. */
export declare function setItem(doc: SceneDoc, id: string, patch: Record<string, unknown>): SceneDoc | null;
/** Moves an item to `start`, and to another row of the same kind when `trackId` is given. A locked row keeps its items. */
export declare function moveItem(doc: SceneDoc, id: string, start: number, trackId?: string): SceneDoc | null;
/**
 * Sets an item's start and length together, as dragging its edges does. Dragging the left edge past the right one is
 * stopped at one millisecond, and a trimmed source keeps its place: the head cut off moves `trimIn` with the start.
 * With `stretch` the item's keys scale with its length, so the motion takes the new length as a whole (the story
 * editor's Option-drag); without it they keep their time on the scene.
 */
export declare function resizeItem(doc: SceneDoc, id: string, start: number, length: number, stretch?: boolean): SceneDoc | null;
/** Cuts an item in two at `at` (a time inside it). The second part is a new item that carries on where the first stops. */
export declare function splitItem(doc: SceneDoc, id: string, at: number): {
    doc: SceneDoc;
    id: string;
} | null;
/** Copies an item to right after itself on its row (or at `start`), with a new id. A locked row keeps its items. */
export declare function duplicateItem(doc: SceneDoc, id: string, start?: number): {
    doc: SceneDoc;
    id: string;
} | null;
/** Switches an item off or on. Off items stay where they are but are not played. */
export declare function setItemDisabled(doc: SceneDoc, id: string, off: boolean): SceneDoc | null;
/** What a cross fade lasts when the two bars do not overlap yet, in ms (shorter when a bar is short). */
export declare const CROSS_FADE_MS = 1000;
/** The next bar after `id` on its row that a fade can join: the one that starts soonest at or after this one's start. */
export declare function nextOnRow(doc: SceneDoc, id: string): SceneItem | null;
/**
 * Joins a bar to the next one on its row with a cross fade: the first fades out and the next fades in over the time they
 * overlap. Bars that only touch, or have a gap, are moved together to overlap by `CROSS_FADE_MS` (less for short bars),
 * so the join never lengthens the scene. Both bars keep their own fade curve. A locked row is left alone.
 */
export declare function crossFade(doc: SceneDoc, id: string): SceneDoc | null;
export type SceneChannel = 'x' | 'y' | 'scale' | 'rotation' | 'opacity';
/**
 * Sets the value of one transform channel of a visual item `t` ms into the item, as keying does: a key at that time is
 * replaced (within a millisecond) or added in order. A channel with no keys gets its first, which holds everywhere.
 */
export declare function setTransformKey(doc: SceneDoc, id: string, channel: SceneChannel, t: number, value: number): SceneDoc | null;
/** Takes the keys off a channel, so it goes back to its rest value. */
export declare function clearTransformKeys(doc: SceneDoc, id: string, channel: SceneChannel): SceneDoc | null;
/** How a move from one key to the next eases: the animation editor's list (the same names and icons). */
export type SceneEase = AnimEasing;
export declare const SCENE_EASES: readonly SceneEase[];
/** Whether an item's keys move it (`animated`, or keys with nothing said). Fixed, its rest values hold it still. */
export declare function transformAnimated(item: SceneItem): boolean;
/**
 * Switches an item between Fixed and Animated, as the sequence editor does. Back to Fixed takes the keys away (undo
 * brings them back) and the item stands where it does now: `now` is what each channel is at the playhead, which the
 * caller knows (the engine plays the keys), and a keyed channel not given there stands at its rest place.
 */
export declare function setTransformMotion(doc: SceneDoc, id: string, animated: boolean, now?: Partial<Record<SceneChannel, number>>): SceneDoc | null;
/** Sets where a fixed item stands on one channel. */
export declare function setTransformRest(doc: SceneDoc, id: string, channel: SceneChannel, value: number): SceneDoc | null;
/**
 * What a change of value means for the item as it is: Fixed, it moves the rest place; Animated, it keys the channel at
 * `t` ms into the item. The first key of a channel at a later time is preceded by one at the start holding the value it
 * had, so the change plays as a move from there (a lone key would hold everywhere and nothing would move).
 */
export declare function editTransform(doc: SceneDoc, id: string, channel: SceneChannel, t: number, value: number): SceneDoc | null;
/** Takes one key off a channel; a channel left with none goes back to its rest value. */
export declare function deleteTransformKey(doc: SceneDoc, id: string, channel: SceneChannel, index: number): SceneDoc | null;
/** How a move from one key to the next eases. */
export declare function setTransformEase(doc: SceneDoc, id: string, channel: SceneChannel, index: number, ease: SceneEase): SceneDoc | null;
/** One key to move: the channel, where it is now (ms into the item) and where it goes. */
export interface SceneKeyMove {
    channel: SceneChannel;
    from: number;
    to: number;
}
/**
 * Moves keys in time, as dragging diamonds does. Keys go no earlier than the item's start nor later than its end, and a
 * move that would put one on another key of its channel (within a millisecond) is refused as a whole.
 */
export declare function moveTransformKeys(doc: SceneDoc, id: string, moves: readonly SceneKeyMove[]): SceneDoc | null;
/** The times (ms into the item) of every key of an item, once each and in order. */
export declare function transformKeyTimes(item: SceneItem): number[];
/**
 * The sub-row of each item among those of one row of the timeline, 0 being the top. The items come in their stacking
 * order, the last one being in front (the list of items keeps it, whatever the times are). Items that overlap in time go
 * on sub-rows of their own, so every bar can be grabbed: each is placed under every front item it overlaps, and a bar
 * that overlaps none stays on the top. The engine draws by it too, so the timeline and the stage agree: what is further
 * up is in front, as in Premiere.
 */
export declare function packRows(items: ReadonlyArray<{
    id: string;
    start: number;
    length: number;
}>): Map<string, number>;
/** The sizes the settings offer: the aspect ratio as written out, and width and height in pixels. */
export declare const SCENE_SIZES: ReadonlyArray<{
    id: string;
    ratio: string;
    w: number;
    h: number;
}>;
/** The frame rates the settings offer. */
export declare const SCENE_FPS: readonly number[];
/**
 * Sets the frame size and the frame rate. Items are placed as a share of the frame, so they keep their relative places
 * when the size changes. Answers null when nothing changes.
 */
export declare function setSceneFormat(doc: SceneDoc, patch: {
    w?: number;
    h?: number;
    fps?: number;
}): SceneDoc | null;
/** Quick transitions for what is seen: one pick sets the lengths, the shape and the moves of both ends. */
export declare const SCENE_TRANSITION_PRESETS: ReadonlyArray<{
    id: string;
    icon: string;
    patch: Record<string, unknown>;
}>;
/** Puts a preset's transition on each of the items that can have one (the others are left as they are). Null when none changes. */
export declare function applyTransitionPreset(doc: SceneDoc, ids: readonly string[], preset: string): SceneDoc | null;
/** What one end of a bar does: nothing, a fade, or a fade with a slide from or toward a side, or a zoom. */
export type SceneEndEffect = 'none' | 'fade' | SceneMove;
/** The effect an item has at one end, as `setEndTransition` would have set it. */
export declare function endEffectOf(item: SceneItem, edge: 'in' | 'out'): SceneEndEffect;
/**
 * Sets what one end of a bar does (the click on a fade handle). A length is given if the end had none, and a slide or
 * zoom starts with the fast-start shape unless the item has one; it fades as it moves. Sound and music only fade.
 */
export declare function setEndTransition(doc: SceneDoc, id: string, edge: 'in' | 'out', effect: SceneEndEffect): SceneDoc | null;
/** Sets what one end of the bar does on each of the items given (the ones that cannot do it are left as they are). Null when none changes. */
export declare function applyEndTransition(doc: SceneDoc, ids: readonly string[], edge: 'in' | 'out', effect: SceneEndEffect): SceneDoc | null;
/**
 * The next free marker name in a scene: marker1, marker2, ... With `from` (a copy of that marker) the number after its
 * words goes up: "intro" becomes "intro2", "marker1" becomes "marker2".
 */
export declare function nextSceneMarkerName(doc: SceneDoc, from?: string): string;
/** The time of the marker before or after `t` (a millisecond of room), or null when there is none that way. */
export declare function stepSceneMarker(doc: SceneDoc, t: number, direction: 1 | -1): number | null;
/** Puts a marker at a time (the playhead's, where the editor asks). Null when the name is not valid or there are too many. */
export declare function addSceneMarker(doc: SceneDoc, name: string, t: number): SceneDoc | null;
/** Moves a marker (by its place in the list) to a time. Null when it is unknown or the spot is taken. */
export declare function moveSceneMarker(doc: SceneDoc, index: number, t: number): SceneDoc | null;
/** Gives a marker another name. Null for an invalid name or when that name is taken at its time. */
export declare function renameSceneMarker(doc: SceneDoc, index: number, name: string): SceneDoc | null;
/** Takes a marker away; the list is left out of the scene when it is empty. */
export declare function removeSceneMarker(doc: SceneDoc, index: number): SceneDoc | null;
