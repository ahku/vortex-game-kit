import type { AnimNode, ShapeForm } from '../../schema/types/index';
/**
 * Shape layers (plan 035, "Shapes for masks"): a rectangle, an ellipse or a Bezier pen shape, filled with one color,
 * drawn inside the layer's box. They are built here as plain path commands, with no canvas, so they can be tested and
 * drawn by any renderer (Canvas2D directly, WebGL from a raster of the same commands).
 */
/** One step of a path, in the layer's own pixels measured from the top left of its box. */
export type PathCommand = readonly ['M', number, number] | readonly ['L', number, number] | readonly ['C', number, number, number, number, number, number] | readonly ['Z'];
export type ShapeNode = Extract<AnimNode, {
    type: 'shape';
}>;
/** The color a shape layer is filled with. */
export declare const shapeFill: (node: ShapeNode) => string;
/** The commands that draw a form in a box of `w` by `h` pixels. */
export declare function shapeCommands(form: ShapeForm, w: number, h: number): PathCommand[];
/** The slice of a canvas context a shape needs: a host without curves draws the straight edges only. */
export interface ShapePen {
    beginPath?(): void;
    moveTo?(x: number, y: number): void;
    lineTo?(x: number, y: number): void;
    bezierCurveTo?(a: number, b: number, c: number, d: number, x: number, y: number): void;
    closePath?(): void;
}
/** Lays the commands on a pen, moved by `dx`, `dy`. */
export declare function tracePath(pen: ShapePen, commands: readonly PathCommand[], dx?: number, dy?: number): void;
/** A rectangle in a shape's own pixels. */
export interface ShapeBounds {
    x0: number;
    y0: number;
    x1: number;
    y1: number;
}
/**
 * Where a form reaches, in the box's pixels. `tight` follows the curves (what the eye sees, for fitting the box to the
 * points); otherwise the curves' control points are included, which is a little more and never less (for the canvas a
 * shape is drawn on, so nothing is cut). Null for a form with no points.
 */
export declare function commandBounds(commands: readonly PathCommand[], tight: boolean): ShapeBounds | null;
/** The part of the plane a shape is drawn on: its box and anything the shape reaches beyond it. */
export declare function shapeExtent(form: ShapeForm, w: number, h: number): ShapeBounds;
/**
 * The shape drawn once on a canvas of its own, in its color, for a renderer that draws pictures (WebGL). `pixels` is how
 * many canvas pixels the layer's longer side covers now; the raster is made a power of two at least that big, so it
 * stays sharp when drawn and is not made again for every small zoom. Null with no canvas to draw on. The canvas covers
 * `shapeExtent`, so a shape that reaches past its box is not cut at it.
 */
export declare function shapeRaster(node: ShapeNode, w: number, h: number, pixels: number): CanvasImageSource | null;
