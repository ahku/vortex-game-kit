import type { AnimationDoc, AnimClip, AnimEasing, AnimKeyframe, AnimLoop, AnimNode, AnimFrameKey, AnimTrackName, AnimSpriteFrame, AnimCurve } from '../../schema/types/index';
/**
 * Keyframe edits. A track adds to a node's rest value (x, y, rotation, skew) or multiplies it (scale, scaleY,
 * opacity), so a key's `value` is not the value on screen: these functions turn what the author sees (the absolute
 * value) into the key and back. As in `edit.ts`, each edit takes a document and gives a new one, or `null` when it is
 * not allowed (no such clip or node, too many keys).
 */
/** Keys within this many ms of each other are the same key. */
export declare const KEY_EPSILON = 0.5;
/** The tracks the editor keys. `skew` has no rest value and no control yet. */
export declare const KEYED_TRACKS: readonly ["x", "y", "rotation", "scale", "opacity"];
/** The tracks the editor keys on a light layer: its place and turn, and its strength, reach (a point light) and color. */
export declare const LIGHT_KEYED_TRACKS: readonly ["x", "y", "rotation", "intensity", "radius", "cone", "color"];
/** The tracks the editor keys on a nested animation: a layer's, and which way it faces. */
export declare const INSTANCE_KEYED_TRACKS: readonly ["x", "y", "rotation", "scale", "opacity", "facing"];
/** The tracks the editor keys on a group: a layer's, and its time rate (plan 035, "Time rate"). */
export declare const GROUP_KEYED_TRACKS: readonly ["x", "y", "rotation", "scale", "opacity", "rate"];
/** The tracks the editor keys on this layer. */
export declare function keyedTracksOf(node: AnimNode | undefined): readonly AnimTrackName[];
/** The row a mesh's bend keys (FFD) sit on in the timeline, beside the layer's tracks. */
export declare const DEFORM_TRACK: "deform";
/**
 * The clip's own keys, which belong to no layer: its travel speed and its keyed parameters. Key refs name them with this
 * stand-in for a layer (not a valid layer id, so it never meets one), so every key tool (moving, easing, copying,
 * deleting) works on them as on a layer's.
 */
export declare const PARAMS_NODE: "@params";
/** The travel speed's row among the clip's own keys (`clip.travel`). */
export declare const TRAVEL_TRACK: "travel";
/** A keyed parameter's row among the clip's own keys (`clip.params[id]`). */
export type ParamTrack = `param:${string}`;
export declare const paramTrack: (id: string) => ParamTrack;
/** The parameter a row keys, or `undefined` for any other row. */
export declare const paramOfTrack: (track: string) => string | undefined;
/** One of the clip's own rows: the travel speed or a parameter. */
export type ClipKeyTrack = typeof TRAVEL_TRACK | ParamTrack;
export declare const isClipKeyTrack: (track: string) => track is ClipKeyTrack;
/**
 * The row of a nested animation's State keys (`tracks[node].state`): each key names a state, not a number, so it is
 * held and has no easing, value or curve.
 */
export declare const STATE_TRACK: "state";
/**
 * The row of a Sprite layer's Frame keys (`tracks[node].frame`, plan 035, "Frame keys"): each key picks a frame and
 * whether it holds or plays on from there, so, like a State key, it has no easing, value or curve.
 */
export declare const FRAME_TRACK: "frame";
export type KeyTrack = AnimTrackName | typeof DEFORM_TRACK | ClipKeyTrack | typeof STATE_TRACK | typeof FRAME_TRACK;
/** Rows whose keys are not numbers: always held, never eased. */
export declare const isHeldKeyRow: (track: string) => track is typeof STATE_TRACK | typeof FRAME_TRACK;
/** One key of one track of one node (or of the clip's own, `PARAMS_NODE`), by its time. */
export interface KeyRef {
    node: string;
    /** A track, `deform` for a mesh's bend keys, or one of the clip's own rows. */
    track: KeyTrack;
    t: number;
}
type LooseTracks = Record<string, Record<string, AnimKeyframe[] | undefined> | undefined>;
/**
 * The clip's tracks with its own keys as one more layer (`PARAMS_NODE`), for the key tools to work on alike. A clip
 * without travel or parameter keys comes back as it is.
 */
export declare function clipKeyTracks(clip: AnimClip): LooseTracks;
/** The key a ref names, a track's or a bend's (its time and easing; a track key's value too), if it is there. */
export declare function keyAt(clip: AnimClip | undefined, ref: KeyRef): {
    t: number;
    ease?: AnimEasing;
    curve?: AnimCurve;
    value?: number;
} | undefined;
/** Tracks keying a behavior's strength, 0 to 1 (left out: 1): an Afterimage's, a Bloom's, a Shake's. */
export declare const STRENGTH_TRACKS: ReadonlySet<string>;
/** Tracks whose keys are colors (`0xrrggbb`), blended channel by channel: a light's color, a layer's tint. */
export declare const COLOR_TRACKS: ReadonlySet<string>;
/**
 * Tracks held until the next key, never between two values: a layer is never halfway in front, turned, blended or
 * shown.
 */
export declare const HELD_TRACKS: ReadonlySet<AnimTrackName>;
/** The value a node has with no clip playing. */
export declare function restValue(node: AnimNode, track: AnimTrackName): number;
/** The key value that makes the node show `shown` on this track. */
export declare function keyValueFor(node: AnimNode, track: AnimTrackName, shown: number): number;
/** What a node shows on a track at `t` ms of a clip's own time: its rest value with the clip's track on it, behaviors left out. */
export declare function shownValue(doc: AnimationDoc, clipId: string | undefined, node: AnimNode, track: AnimTrackName, t: number): number;
/**
 * Puts a key on a track: at the same time as an existing key it replaces the value and keeps the easing (or custom
 * curve) unless one is given. A `curve` takes the place of `ease`.
 */
export declare function setKey(doc: AnimationDoc, clipId: string, nodeId: string, track: AnimTrackName, t: number, value: number, ease?: AnimEasing, curve?: AnimCurve): AnimationDoc | null;
/**
 * The value one of the clip's own rows has at `t` ms of the clip: its travel speed (0 with no keys) or a parameter's
 * keyed value (its default with no keys).
 */
export declare function clipKeyValue(doc: AnimationDoc, clipId: string | undefined, track: ClipKeyTrack, t: number): number;
/**
 * Keys one of the clip's own rows: the travel speed (px/s) or a parameter's value, at `t`. As with a layer's first key,
 * a first key after the start puts one at the start too, at the value it had, so the change runs from there. A
 * parameter the animation does not have cannot be keyed.
 */
export declare function setClipKey(doc: AnimationDoc, clipId: string, track: ClipKeyTrack, t: number, value: number): AnimationDoc | null;
/**
 * The state a nested animation's State keys have at `t` ms of the clip (the last key at or before it; before the first,
 * the first key's), or `undefined` when it has none: it then plays its clip.
 */
export declare function stateKeyValue(doc: AnimationDoc, clipId: string | undefined, nodeId: string, t: number): string | undefined;
/**
 * Keys a nested animation's state at `t`: from there it plays the state `state` of the animation inside. A key at the
 * same time is replaced. A first key after the start plays that state from the start (it is held before the first key),
 * so no extra key is put at the start. `restart` makes the key start its state again when that state is already playing
 * (an attack, then another); left out, it does when the key before names the same state, as picking the state that
 * plays is asking for it again. Null when the layer is not a nested animation or the name is not an id.
 */
export declare function setStateKey(doc: AnimationDoc, clipId: string, nodeId: string, t: number, state: string, restart?: boolean): AnimationDoc | null;
/**
 * The Frame key a Sprite layer's Frame keys have at `t` ms of the clip: the last at or before it, or `undefined` before
 * the first (and with none), where the layer plays its frames by their own timing. Clip bars are not looked at here:
 * this is the key row as the timeline shows it.
 */
export declare function frameKeyValue(doc: AnimationDoc, clipId: string | undefined, nodeId: string, t: number): AnimFrameKey | undefined;
/**
 * Keys which frame a Sprite layer shows from `t` on (plan 035, "Frame keys"): `frame` (a cell after its sheet's first,
 * or a place in its frame list), held, or played on from there with `play`. A key at the same time is replaced; left
 * out, `play` keeps that key's mode (Hold for a new key), so picking another frame keeps how it plays. No key is put at
 * the start: before the first key the layer plays as it does with none. Null when the layer is not a Sprite, the frame
 * is not a whole number from 0 to 4095, or the row is full.
 */
export declare function setFrameKey(doc: AnimationDoc, clipId: string, nodeId: string, t: number, frame: number, play?: boolean): AnimationDoc | null;
/** Keys a track so the node shows `shown` at `t`. */
export declare function setShownValue(doc: AnimationDoc, clipId: string, nodeId: string, track: AnimTrackName, t: number, shown: number): AnimationDoc | null;
/** Keys the tracks a layer animates (place, turn, scale, opacity) at `t`, each at the value it shows there. */
export declare function keyPose(doc: AnimationDoc, clipId: string, nodeId: string, t: number): AnimationDoc | null;
/** Takes keys away; a track left with none goes, and so does a node left with no tracks. */
export declare function removeKeys(doc: AnimationDoc, clipId: string, refs: readonly KeyRef[]): AnimationDoc | null;
/** How far a set of keys may move by `by` ms and still stay inside the clip: the shift, cut down to fit. */
export declare function clampShift(clip: AnimClip, refs: readonly KeyRef[], by: number): number;
/**
 * Copies keys `by` ms along (cut down to stay in the clip), leaving the originals where they are (Option-drag in the
 * timeline). A copy replaces a key it lands on. The copies are worked out from the keys as they are now, so copying a
 * run of keys by the distance between two of them does not copy a copy.
 */
export declare function cloneKeysBy(doc: AnimationDoc, clipId: string, refs: readonly KeyRef[], by: number): AnimationDoc | null;
/** Moves keys together by `by` ms (cut down to stay in the clip). A moved key replaces one it lands on. */
export declare function moveKeys(doc: AnimationDoc, clipId: string, refs: readonly KeyRef[], by: number): AnimationDoc | null;
/** Sets the easing of the segment that starts at each key (`undefined`: back to linear). */
export declare function setEase(doc: AnimationDoc, clipId: string, refs: readonly KeyRef[], ease: AnimEasing | undefined): AnimationDoc | null;
/** Gives the segment that starts at each key a custom curve (bend keys too), in place of its easing. */
export declare function setCurve(doc: AnimationDoc, clipId: string, refs: readonly KeyRef[], curve: AnimCurve): AnimationDoc | null;
/** Whether a track of a node has a key at `t`. */
export declare function hasKey(doc: AnimationDoc, clipId: string | undefined, nodeId: string, track: AnimTrackName, t: number): boolean;
/** A clip id no other clip has: `clip`, then `clip-2`. */
export declare function uniqueClipId(doc: AnimationDoc, wanted?: string): string;
/** Adds an empty clip. */
export declare function addClip(doc: AnimationDoc, clip: {
    id: string;
    length?: number;
    loop?: AnimLoop;
}): AnimationDoc | null;
/**
 * Changes a clip's length, how it plays, or what its nested animations do when it loops. Keys past a shorter length are
 * kept (they only wait).
 */
export declare function patchClip(doc: AnimationDoc, clipId: string, patch: {
    length?: number;
    loop?: AnimLoop;
    nestedOnLoop?: 'restart' | 'play-on';
}): AnimationDoc | null;
/**
 * The clip made `length` ms long with everything in it stretched to fit (plan 035, "Clip length"): every key of every
 * layer, the bends, the parameters, the travel and the markers keep their place in the clip, so the motion plays
 * slower or faster. Travel speeds are divided by as much, so a walk covers the same ground in the new time. Behaviors
 * (time-based), nested animations and particles keep their own pace. Times are rounded to whole ms.
 */
export declare function stretchClip(doc: AnimationDoc, clipId: string, length: number): AnimationDoc | null;
/**
 * Frames stretched by `factor`: each frame's end moves to its stretched place (rounded to a ms), so rounding never
 * adds up along the list; every frame keeps at least 1 ms.
 */
export declare function stretchedFrames(frames: readonly AnimSpriteFrame[], factor: number): AnimSpriteFrame[];
/**
 * When the last thing in a clip happens: its last key (of any layer, bend, parameter or the travel) or marker, or the
 * end of a nested animation that plays a set number of times (its Start, plus its clip's length times its plays, at its
 * Speed; `animation` finds Library animations). Null when nothing in it has a time past 0: the length stays as set.
 */
export declare function clipEnd(doc: AnimationDoc, clipId: string, animation?: (src: string) => AnimationDoc | undefined): number | null;
/**
 * Snaps a time: to the nearest of `targets` (other keys, the playhead) when one is within `radiusMs`, else to the frame
 * grid when there is one. Targets win because lining up with another key matters more than landing on a frame.
 */
export declare function snapTime(t: number, options: {
    frameMs?: number | undefined;
    targets?: readonly number[];
    radiusMs: number;
}): number;
/** The times that have a key, in order: of one layer, or of every layer in the clip when none is given. */
export declare function keyTimes(clip: AnimClip | undefined, nodeId?: string): number[];
/** The key time before or after `t` (`undefined` when there is none that way). */
export declare function stepKey(times: readonly number[], t: number, direction: 1 | -1): number | undefined;
/** The key times either side of `t` for the onion skin: the nearest before it and the nearest after it, if any. */
export declare function onionTimes(clip: AnimClip | undefined, nodeId: string | undefined, t: number): {
    before?: number;
    after?: number;
};
/** Gives a clip another id, in the states that play it. Null when the name is not a valid id or is taken. */
export declare function renameClip(doc: AnimationDoc, clipId: string, to: string): AnimationDoc | null;
/** A copy of a clip with its own id (`walk-2`), keys and markers included, placed after the original. The copy plays no state. */
export declare function duplicateClip(doc: AnimationDoc, clipId: string): {
    doc: AnimationDoc;
    id: string;
} | null;
/** Takes a clip away, with the states that play it (a state with no clip would not be valid). */
export declare function removeClip(doc: AnimationDoc, clipId: string): AnimationDoc | null;
/** The name of the state that plays a clip, if there is one. */
export declare const stateOfClip: (doc: AnimationDoc, clipId: string) => string | undefined;
/**
 * Names the state that plays a clip (`idle`, `walk`, `attack`): a game asks for a state by name and gets the clip.
 * Without a name the clip plays no state. Null when the name is not a valid id or another clip already has it.
 */
export declare function setClipState(doc: AnimationDoc, clipId: string, name: string | undefined): AnimationDoc | null;
/** A free name for a new clip and its state: not a clip's and not a state's (`state`, `state-2`). */
export declare function uniqueStateId(doc: AnimationDoc, wanted?: string): string;
/** A new state: an empty clip and the state that plays it, both under one free name. */
export declare function addState(doc: AnimationDoc, wanted?: string): {
    doc: AnimationDoc;
    id: string;
} | null;
/**
 * Renames a clip and, when the state that plays it has the clip's name (or there is none), names the state the same,
 * so the row in the States list keeps one name. A state the author named apart keeps its name. Null when either name
 * cannot be used.
 */
export declare function renameState(doc: AnimationDoc, clipId: string, to: string): AnimationDoc | null;
/** A copy of a clip with its keys, and a state of the same name when the original plays one. */
export declare function duplicateState(doc: AnimationDoc, clipId: string): {
    doc: AnimationDoc;
    id: string;
} | null;
/**
 * Puts a named marker on a clip at a time. A game hears the name when the clip's time passes it (a footstep, the moment
 * a sword lands). Two markers can share a time but not a name and a time. Null when the name is not a valid id.
 */
export declare function addMarker(doc: AnimationDoc, clipId: string, t: number, name: string): AnimationDoc | null;
/** The next free marker name in a clip: marker1, marker2, ... */
export declare function nextMarkerName(clip: AnimClip | undefined): string;
/**
 * What someone typed as a marker or range name, made into an id a game can hear: accents dropped, every run of other
 * characters a hyphen, a letter put in front when it starts with a digit. Null when nothing usable is left (only symbols
 * or only characters outside the Latin letters).
 */
export declare function slugId(name: string): string | null;
/** The name for a copy of a marker: the number after its words goes up (`marker1` becomes `marker2`), to the next one free. */
export declare function copyMarkerName(clip: AnimClip | undefined, from: string): string;
/** Moves a marker (by its place in the clip's list) to a time, inside the clip. Null when it is unknown or the spot is taken. */
export declare function moveMarker(doc: AnimationDoc, clipId: string, index: number, t: number): AnimationDoc | null;
/** Gives a marker (by its place in the clip's list) another name. Null for an invalid name or when that name is taken at its time. */
export declare function renameMarker(doc: AnimationDoc, clipId: string, index: number, name: string): AnimationDoc | null;
/** Takes a marker away (by its place in the clip's list). */
export declare function removeMarker(doc: AnimationDoc, clipId: string, index: number): AnimationDoc | null;
/** The next free range name in a clip: range1, range2, ... */
export declare function nextRangeName(clip: AnimClip | undefined): string;
/**
 * Names a part of a clip, `start` to `end` ms (in either order), so a story, a scene or a game can play only that part.
 * Null for a name that is not a valid id or is taken, an empty part, or too many ranges.
 */
export declare function addRange(doc: AnimationDoc, clipId: string, name: string, start: number, end: number): AnimationDoc | null;
/** Gives a range (by its place in the clip's list) other ends. Null when it is unknown or would be empty. */
export declare function setRangeEnds(doc: AnimationDoc, clipId: string, index: number, start: number, end: number): AnimationDoc | null;
/** Renames a range (by its place in the clip's list). Null for an invalid or taken name. */
export declare function renameRange(doc: AnimationDoc, clipId: string, index: number, name: string): AnimationDoc | null;
/** Takes a range away (by its place in the clip's list). */
export declare function removeRange(doc: AnimationDoc, clipId: string, index: number): AnimationDoc | null;
/**
 * Sets how a state is entered and where it leads: `blend` is ms of fade from the state before (0 is a cut) and `next` is
 * the state to go to when a clip that plays once has ended (`null` takes it away). Null when the state or target is unknown.
 */
export declare function setStateLink(doc: AnimationDoc, stateId: string, link: {
    blend?: number;
    next?: string | null;
    speed?: number | null;
}): AnimationDoc | null;
/**
 * Lets another clip drive some nodes of a state while the rest follow the state's own clip: `nodes` and everything under
 * them. Null when the state, the clip or a node is unknown, or the clip is the state's own.
 */
export declare function addStateLayer(doc: AnimationDoc, stateId: string, clip: string, nodes: readonly string[]): AnimationDoc | null;
/** Takes a layer off a state (by its place in the state's list). */
export declare function removeStateLayer(doc: AnimationDoc, stateId: string, index: number): AnimationDoc | null;
export {};
