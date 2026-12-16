import type { AnimationDoc, AnimMesh } from '../../schema/types/index';
import type { Matrix } from './matrix';
/**
 * Drawing a picture bent by a mesh with Canvas2D (plan 035, "Meshes"; the spike of 2026-11-30). A mesh is points over
 * the picture and triangles between them; each triangle of the picture is cut out with a clip and drawn through the
 * affine transform that takes its corners in the picture to where the points are now. This looks the same as WebGL for
 * 2D. Neighboring triangles can leave a hairline between them where their edges are antialiased; each clip is grown a
 * little past its edges to cover it.
 */
export type Point2 = readonly [number, number];
/**
 * The affine transform that takes the triangle `from` (three points) to `to`, as a canvas matrix [a, b, c, d, e, f].
 * Null when `from` has no area (its points in a line).
 */
export declare function triangleTransform(from: readonly [Point2, Point2, Point2], to: readonly [Point2, Point2, Point2]): Matrix | null;
/** A triangle grown by `by` pixels away from its middle, so neighbors overlap instead of leaving a hairline. */
export declare function grow(t: readonly [Point2, Point2, Point2], by: number): [Point2, Point2, Point2];
/** What a mesh draw needs: the canvas calls used (so a test can stand in for a canvas). */
export interface MeshContext {
    save(): void;
    restore(): void;
    beginPath(): void;
    moveTo(x: number, y: number): void;
    lineTo(x: number, y: number): void;
    closePath(): void;
    clip(): void;
    transform(a: number, b: number, c: number, d: number, e: number, f: number): void;
    drawImage(image: CanvasImageSource, x: number, y: number): void;
}
/**
 * Draws `image` bent by a mesh: `uv` are the points on the picture (in its pixels), `xy` where they are now (in the
 * canvas's current space), `triangles` three point indexes each. Each clip is grown by `seam` pixels (default 0.5).
 */
export declare function drawMesh(ctx: MeshContext, image: CanvasImageSource, uv: readonly Point2[], xy: readonly Point2[], triangles: readonly (readonly [number, number, number])[], seam?: number): void;
/** A grid mesh over a `w` by `h` picture: `cols` by `rows` cells, two triangles each. */
export declare function gridMesh(w: number, h: number, cols: number, rows: number): {
    uv: Point2[];
    triangles: [number, number, number][];
};
/**
 * A grid mesh as the document keeps it: points as shares of the picture (0 to 1), `cols` by `rows` cells of two
 * triangles each. About 100 triangles (7 by 7) suits most parts.
 */
export declare function meshGrid(cols?: number, rows?: number): AnimMesh;
/** Puts a mesh on a picture or sprite layer, or takes it away (`undefined`). Null for any other layer. */
export declare function setMesh(doc: AnimationDoc, id: string, mesh: AnimMesh | undefined): AnimationDoc | null;
/** How many triangles one mesh can have before the editor warns (the spike of 2026-11-30: about 3000 on screen). */
export declare const MESH_TRIANGLES_WARN = 300;
/**
 * A mesh traced from a picture's pixels (`rgba`, `width` by `height`): a grid over the picture keeping only the cells
 * that hold something visible, so the mesh follows the silhouette and spends no triangles on empty space. The grid is
 * sized so the mesh has about `target` triangles (default 100). Points are shares of the picture. Null when nothing
 * is visible.
 */
export declare function meshFromAlpha(rgba: ArrayLike<number>, width: number, height: number, target?: number): AnimMesh | null;
/**
 * A simple mesh: four points, one in each corner of the picture, and two triangles, as Spine starts a mesh. Points are
 * then moved, added (double-click) and removed by hand, for a few well-placed points instead of a traced grid.
 */
export declare function meshBox(): AnimMesh;
/**
 * Resets a picture's mesh to the simple mesh (four corners), as Spine's Reset does: its weights and every clip's bend
 * keys for it go, as they no longer fit its points. Null for a layer without a mesh.
 */
export declare function resetMesh(doc: AnimationDoc, id: string): AnimationDoc | null;
