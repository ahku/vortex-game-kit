import type { AnimationDoc, AnimNode } from '../../schema/types/index';
import { type Matrix } from './matrix';
import { type NodePose, type Pose, type SpritePicture } from './pose';
/** A point in the animation's space, in pixels. */
export interface Point {
    x: number;
    y: number;
}
/** Where a node is, in the animation's space: its pivot, and for a picture its four corners (top left, top right, bottom right, bottom left). */
export interface NodeBox {
    id: string;
    pivot: Point;
    corners?: [Point, Point, Point, Point];
    /** A bone: where its tip is. It has no scale or turn grips; the tip is what turns it. */
    bone?: {
        tip: Point;
    };
}
/** Half the width of the strip a bone can be picked by, in its own pixels. */
export declare const BONE_HALF = 8;
/**
 * How big a drawn node is. The caller knows the loaded pictures, so it answers; see `drawnSize` for the usual answer.
 * `picture` is a Sprite's frame at the pose (its `picture`), when it plays a frame list.
 */
export type SizeOf = (node: AnimNode, picture: SpritePicture | undefined) => [number, number];
/** Where a node's pivot is in its own pixels: a group's `origin`, otherwise 0, 0. */
export declare const originOf: (node: AnimNode) => [number, number];
/** The boxes of every node at a pose, in painter order (the order `hierarchyOf` gives). */
export declare function boxesOf(doc: AnimationDoc, pose: Pose, sizeOf: SizeOf): NodeBox[];
/**
 * The front-most layer under a point, or `null`. A bone is picked before the pictures over it: bones are drawn on top
 * as thin outlines, and a picture that covers one would otherwise make it impossible to click. Groups and anchors have
 * no area, so they are picked in the layer list.
 */
export declare function hitTest(doc: AnimationDoc, pose: Pose, point: Point, sizeOf: SizeOf, 
/** Layers that cannot be picked (locked or hidden). */
skip?: ReadonlySet<string>): string | null;
/**
 * How long a spot or directional light's arrow is, in screen pixels: its tip is the grip that aims the light (the stage
 * draws it, the stage tool turns the layer by it).
 */
export declare const LIGHT_ARROW_PX = 60;
/** How near a light's or an emitter's place a press picks it, in the animation's pixels. */
export declare const LIGHT_HIT = 14;
/** How near a path's line a press picks it, in the animation's pixels. */
export declare const PATH_HIT = 8;
/** The matrix of a node's parent at a pose (the identity for a top-level node). */
export declare function parentMatrixOf(doc: AnimationDoc, pose: Pose, id: string): Matrix;
/**
 * Where a node's rest place goes when it is dragged by `by` (in the animation's space): the move is turned into the
 * parent's space, so a child of a turned or scaled parent follows the pointer.
 */
export declare function movedRest(node: AnimNode, parent: Matrix, by: Point): {
    x: number;
    y: number;
};
/**
 * The rotation (degrees) after turning around `center` from where the pointer started (`from`) to where it is (`to`).
 * A mirrored parent turns the other way on screen, so the sign follows it.
 */
export declare function turnedRest(start: number, center: Point, from: Point, to: Point, parent: Matrix): number;
/** The scale after pulling a corner from `from` to `to`, measured from `center`: twice as far is twice as big. */
export declare function scaledRest(start: number, center: Point, from: Point, to: Point): number;
/**
 * How much a corner pull scales a picture on its own two axes: `corner` (where the pulled corner was) goes to `to`
 * while `anchor` stays put. Proportional by default (twice as far from the anchor is twice as big); `free` takes each
 * axis by itself. Neither goes below 0.01 of what it was, so a picture never flips or vanishes.
 */
export declare function cornerScale(matrix: Matrix, anchor: Point, corner: Point, to: Point, free: boolean): {
    x: number;
    y: number;
};
/**
 * A picture scaled by `by` on its two axes with `anchor` (a point on the stage) staying where it is: the new scales,
 * and the new place the picture needs in its parent's space for that. `pose` is the picture's pose before.
 */
export declare function scaledAbout(pose: Pick<NodePose, 'rotation' | 'skew' | 'scale' | 'scaleY' | 'matrix'>, parent: Matrix, anchor: Point, by: {
    x: number;
    y: number;
}): {
    scale: number;
    scaleY: number;
    x: number;
    y: number;
} | null;
/** The grips on a selected node: its corners (scale), a knob past the top edge (rotate) and the pivot (move it). */
export type HandleKind = 'nw' | 'ne' | 'se' | 'sw' | 'rotate' | 'pivot' | 'tip' | 'radius';
/**
 * The grips round a point light's reach, as on the map editor's stage: eight, evenly round the ring. Dragging one sets
 * how far the light reaches.
 */
export declare function reachGrips(center: Point, reach: number): Point[];
export interface Handles {
    corners: [Point, Point, Point, Point];
    rotate: Point;
    pivot: Point;
}
/** Where the grips of a box are. `knob` is how far the rotate knob sits past the top edge, in the animation's pixels. */
export declare function handlesOf(box: NodeBox, knob: number): Handles | null;
/** Which grip is at a point, within `radius` (the animation's pixels). The pivot and the knob win over the corners. */
export declare function handleAt(handles: Handles, point: Point, radius: number): HandleKind | null;
/**
 * Moves a picture's pivot to a point on the stage without moving the picture: the pivot (as a share of the picture's
 * size) changes, and so does the rest place, which is where the pivot sits in the parent's space.
 * `pose` is the node's pose now: its place there may include what the clip adds to the rest values.
 */
export declare function pivotMoved(node: AnimNode, pose: {
    x: number;
    y: number;
    matrix: Matrix;
}, parent: Matrix, size: [number, number], point: Point): {
    pivot: [number, number];
    x: number;
    y: number;
} | null;
/** The groups a layer is in (only groups: not bones or anchors), outermost first. */
export declare function groupChain(doc: AnimationDoc, id: string): string[];
/**
 * What a click on the stage selects, as layer groups work in drawing tools: the layer under the pointer (`hit`) when it
 * is in no group, or the outermost group it is in; once something inside a group is selected, the next level inside
 * that group (its other contents are picked directly). `deep` (Cmd or Ctrl held) picks the layer itself. A rig is picked
 * as it is: a bone, or a picture inside a bone, whatever groups it is in.
 */
export declare function clickTarget(doc: AnimationDoc, hit: string, selected: string | null | undefined, deep?: boolean): string;
/** A double-click on the stage: with a group selected, one level into it toward the layer under the pointer. */
export declare function enterTarget(doc: AnimationDoc, hit: string, selected: string | null | undefined): string | null;
