/** A 2D affine transform as [a, b, c, d, e, f], the order Canvas2D `setTransform` takes. */
export type Matrix = readonly [number, number, number, number, number, number];
export declare const IDENTITY: Matrix;
/** `multiply(p, c)` applies `c` first, then `p`: a child's matrix inside its parent's. */
export declare function multiply(p: Matrix, c: Matrix): Matrix;
/** Place, then turn, then shear along x, then scale: the pivot of a node sits at (x, y) in its parent's space. */
export declare function composeLocal(x: number, y: number, rotationDeg: number, skewDeg: number, scaleX: number, scaleY: number): Matrix;
export declare function applyToPoint(m: Matrix, px: number, py: number): [number, number];
/** The transform that undoes `m`, or `null` when `m` squashes the plane flat (a scale of 0). */
export declare function invert(m: Matrix): Matrix | null;
