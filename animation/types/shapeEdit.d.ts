import type { AnimationDoc, AnimNode, ShapeForm } from '../../schema/types/index';
import { type ShapeNode } from './shape';
export declare const isShapeNode: (n: AnimNode | undefined) => n is ShapeNode;
/**
 * A new pen shape: a closed blob of four smooth points, which looks like an ellipse until a point is moved. `size` is its
 * box in pixels.
 */
export declare function newPenShape(id: string, size: [number, number]): ShapeNode;
/** Moves a point to `x`, `y`; its handles go with it. */
export declare function moveShapePoint(doc: AnimationDoc, id: string, index: number, x: number, y: number): AnimationDoc | null;
/**
 * Moves a point's handle so its tip is at `x`, `y`. On a smooth point the other handle turns to stay in line (it keeps its
 * own length), so the curve has no kink there.
 */
export declare function moveShapeHandle(doc: AnimationDoc, id: string, index: number, which: 'in' | 'out', x: number, y: number): AnimationDoc | null;
/**
 * Makes a point smooth (handles along the line between its neighbors, a sixth of the way to each, so the curve flows
 * through it) or a corner (no handles).
 */
export declare function setShapePointKind(doc: AnimationDoc, id: string, index: number, kind: 'corner' | 'smooth'): AnimationDoc | null;
/** Takes a point away; two stay. */
export declare function removeShapePoint(doc: AnimationDoc, id: string, index: number): AnimationDoc | null;
/** Opens or closes the shape: closed, its last point joins its first with an edge of its own. */
export declare function setShapeClosed(doc: AnimationDoc, id: string, closed: boolean): AnimationDoc | null;
/**
 * The point of the shape's edges nearest `x`, `y` (in the box's pixels): the segment it is on, how far along that segment
 * (0 to 1) and how far away it is. Null for a shape with no segments.
 */
export declare function nearestOnShape(form: ShapeForm, w: number, h: number, x: number, y: number): {
    segment: number;
    t: number;
    distance: number;
} | null;
/**
 * Adds a point on segment `segment`, `t` of the way along it (0 to 1), without changing the shape: a curve is split in
 * two (de Casteljau), a straight edge gets a corner on it. The new point is the one at index `segment + 1`.
 */
export declare function insertShapePoint(doc: AnimationDoc, id: string, segment: number, t: number): AnimationDoc | null;
/**
 * A rectangle or ellipse as a Bezier shape that draws the same, so its points can be moved. A bezier shape answers null
 * (nothing to convert).
 */
export declare function shapeToBezier(doc: AnimationDoc, id: string, w: number, h: number): AnimationDoc | null;
/**
 * Fits a pen shape's box to the shape, as drawing tools do, so the box (and its grips) wrap what is drawn after points are
 * moved out of it. The shape and its pivot stay where they are on the stage: the box changes, the layer's place does not.
 * `w`, `h` is the box now, in pixels. Null when the box already fits, or for a shape that is not a pen shape.
 */
export declare function fitShapeBox(doc: AnimationDoc, id: string, w: number, h: number): AnimationDoc | null;
