import { type AnimationDoc, type AnimBlend, type AnimNode, type AnimSpriteSheet, type ShapeForm } from '../../schema/types/index';
import type { Matrix } from './matrix';
export declare const isNodeId: (value: string) => boolean;
/** The fields the inspector edits on any node. `undefined` takes a field away, back to its default. */
export type NodePatch = Partial<Pick<AnimNode, 'x' | 'y' | 'rotation' | 'scale' | 'scaleY' | 'pivot' | 'size' | 'opacity' | 'locked' | 'hidden'>> & {
    sheet?: AnimSpriteSheet;
    frameCanvas?: [number, number];
    frameDuration?: number;
    frameOrigin?: [number, number];
    frameOffset?: number;
    randomStart?: boolean;
    framePlayback?: 'loop' | 'once' | 'ping-pong';
    spriteOverrides?: Record<string, {
        playback?: 'loop' | 'once' | 'ping-pong';
        randomStart?: boolean;
        fps?: number;
        offset?: number;
    }>;
    playback?: 'loop' | 'once' | 'ping-pong';
    spriteLengths?: Record<string, number>;
    length?: number;
    color?: string | undefined;
    /** A shape layer's fill color and form (plan 035, "Shapes for masks"); never animated. */
    fill?: string | undefined;
    form?: ShapeForm;
    /** Blend, on a picture, sprite, group or nested animation (plan 035, "Effects"). Left out: Normal. */
    blend?: Exclude<AnimBlend, 'normal'> | undefined;
    /** Soft and motion blur, on the same layers (plan 035, "Effects"). Left out: none. */
    blur?: number | undefined;
    motionBlur?: number | undefined;
    /** Tint and flash, on the same layers (`#rrggbb`, and 0 to 1). Left out: none. */
    tint?: string | undefined;
    flash?: number | undefined;
    flashColor?: string | undefined;
    /** A mask for the other layers in its group. Left out: an ordinary layer. */
    mask?: true | undefined;
    /** Glow, on any layer (plan 035, "Lighting"). */
    emissive?: number | undefined;
    /** A camera's Follow and bounds (plan 035, "The camera"). */
    follow?: Extract<AnimNode, {
        type: 'camera';
    }>['follow'];
    bounds?: string | undefined;
    /** A light layer's own settings. */
    intensity?: number;
    radius?: number;
    falloff?: 'soft' | 'linear' | 'sharp';
    height?: number;
    elevation?: number;
};
/** A node id that no other node has: `arm`, then `arm-2`, `arm-3`. Anything that is not a valid id is made into one. */
export declare function uniqueNodeId(doc: AnimationDoc, wanted: string): string;
/** Whether `id` is `of`, or sits somewhere inside it. */
export declare function isInside(doc: AnimationDoc, id: string, of: string): boolean;
/** `id` and everything inside it. */
export declare function withDescendants(doc: AnimationDoc, id: string): string[];
/** Adds a node as the last (front-most) one inside `parent`, or at the top level. */
export declare function addNode(doc: AnimationDoc, node: AnimNode, parent?: string): AnimationDoc | null;
/** Gives a node another id, in every place that refers to it: its children and the tracks and frames of every clip. */
export declare function renameNode(doc: AnimationDoc, id: string, to: string): AnimationDoc | null;
/** Takes nodes out, with everything inside them and their tracks and frames. Removing every node leaves an empty animation. */
export declare function removeNodes(doc: AnimationDoc, ids: readonly string[]): AnimationDoc | null;
/**
 * Moves a node. With `before` it goes right in front of that node (behind it in the paint order), inside the same
 * parent; otherwise it becomes the last child of `parent`, or of the top level when that is left out. Moving a node
 * into itself or into something inside it is refused.
 */
export declare function moveNode(doc: AnimationDoc, id: string, to: {
    parent?: string | undefined;
    before?: string | undefined;
}): AnimationDoc | null;
/**
 * Puts the chosen layers into a new group that sits where the first of them was. The group has no turn or scale of its
 * own, so nothing moves. Layers inside another chosen layer come along with it. It needs layers that share a parent
 * (their places on the stage mean the same thing there), and answers `null` when they do not.
 */
export declare function groupNodes(doc: AnimationDoc, ids: readonly string[]): {
    doc: AnimationDoc;
    id: string;
} | null;
/** Changes the rest values of a node. A field set to `undefined` is taken away. */
export declare function patchNode(doc: AnimationDoc, id: string, patch: NodePatch): AnimationDoc | null;
/**
 * Points a picture node (an emitter's particles, a sprite layer's sheet) at another picture. Other kinds of node have no
 * single picture, so they are left alone.
 */
export declare function setImageSource(doc: AnimationDoc, id: string, src: string): AnimationDoc | null;
/**
 * The patch that sets one rest value, leaving the field out when the value is the default (a place of 0, a turn of 0,
 * a scale of 1), so documents stay small. `scaleY` has no default of its own: it follows `scale` until it is set.
 */
export declare function restPatch(key: 'x' | 'y' | 'rotation' | 'scale' | 'scaleY', value: number | undefined): NodePatch;
/** Sets the frame rate the editor snaps to (`undefined`: back to the editor's own 30). Playback is by time, so it changes nothing in the animation. */
export declare function setFps(doc: AnimationDoc, fps: number | undefined): AnimationDoc | null;
/**
 * The length and turn a bone gets from a drag on the stage, from where it starts to where the pointer is, when it goes
 * inside a parent with this matrix: the drag is taken into the parent's own pixels, which is where `rotation` and
 * `length` are measured (so a bone inside a turned or scaled group still points at the pointer).
 */
export declare function boneFromDrag(parent: Matrix, from: {
    x: number;
    y: number;
}, to: {
    x: number;
    y: number;
}): {
    length: number;
    rotation: number;
} | null;
/** The largest canvas side, as the format allows. */
export declare const MAX_CANVAS = 100000;
/**
 * Gives the animation a new canvas size, keeping what is on it centered: every top-level layer (and so everything in
 * it) and the ground line move by half the change. Keys add to the rest, so they move with it. Null when the size is
 * the same or not a whole number from 1 to `MAX_CANVAS`.
 */
export declare function resizeCanvas(doc: AnimationDoc, w: number, h: number): AnimationDoc | null;
