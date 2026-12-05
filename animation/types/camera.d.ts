import type { AnimationDoc, AnimNode } from '../../schema/types/index';
import { type SizeOf } from './hit';
import { type Matrix } from './matrix';
import type { Pose } from './pose';
/**
 * The camera (plan 035, "The camera"): a layer whose place is the middle of what the player shows. Its frame is the
 * animation's size in the camera's own pixels, centered on its place, so it turns and zooms with the layer: at a scale
 * of 2 the frame covers twice as much of the scene (zoomed out), at 0.5 half as much (zoomed in), as dragging a
 * picture's corner makes it bigger or smaller. Without a camera the canvas is the frame, as before.
 */
export type CameraNode = Extract<AnimNode, {
    type: 'camera';
}>;
/** The animation's camera, if it has one (it has one at most). */
export declare function cameraOf(doc: AnimationDoc): CameraNode | undefined;
/** Where the frame's middle is when nothing has moved it: the middle of the animation's size, as before a camera. */
export declare function cameraHome(doc: AnimationDoc): [number, number];
/**
 * A following camera's matrix: its own turn and zoom (`own`), placed so the target's pivot (`target`, in the scene) sits
 * `offset` frame pixels from the frame's middle.
 */
export declare function followedMatrix(own: Matrix, target: readonly [number, number], offset?: readonly [number, number]): Matrix;
/** A rectangle in the scene: left, top, right, bottom. */
export type Rect = [number, number, number, number];
/**
 * The edges of the layer a camera is kept inside, at a pose (the camera samples the rest pose): around the layer's
 * corners, or for a group everything in it. Null when it has no size (an anchor, an empty group).
 */
export declare function boundsRect(doc: AnimationDoc, pose: Pose, id: string, sizeOf: SizeOf): Rect | null;
/**
 * The camera moved (never turned or zoomed) so its frame, as far as it reaches across and down when turned, stays inside
 * `rect`; along an axis where the frame is wider than the rectangle it is kept on the rectangle's middle.
 */
export declare function keptInside(camera: Matrix, size: {
    w: number;
    h: number;
}, rect: Rect): Matrix;
/**
 * What the player draws the scene through: the scene's pixels to the frame's (0, 0 at its top left, the animation's
 * size), from the camera's matrix at a pose. Null when the camera is scaled to nothing.
 */
export declare function cameraView(doc: AnimationDoc, camera: Matrix): Matrix | null;
/** How far the camera has moved from its home, in the scene's pixels: what a Scroll following the camera follows. */
export declare function cameraShift(doc: AnimationDoc, camera: Matrix): [number, number];
/** A new camera at its home (the middle of the animation's size), so the frame starts where the canvas was. */
export declare function newCamera(doc: AnimationDoc, id: string): CameraNode;
/**
 * The part of the scene the editor shows with a camera, as `{ x, y, w, h }`: the animation's size and everything in it
 * at a pose (each layer's box, or its place), with a margin of half the frame each way, its edges on whole multiples of
 * `step` pixels so it changes only when something goes well past it. Without a camera it is the animation's size.
 */
export declare function sceneRect(doc: AnimationDoc, pose: Pose, sizeOf: SizeOf, step?: number): {
    x: number;
    y: number;
    w: number;
    h: number;
};
