import type { AnimNode } from '../../schema/types/index';
/**
 * Paths (plan 035, "Paths"): a `path` layer's line, and where along it a share of its length is. The curve passes
 * through the points; each span is a cubic whose handles come from the points either side (a Catmull-Rom curve, as
 * Hermite routes are written), or a straight line with `straight`. A share is of the length, so a layer keyed from 0 to
 * 1 moves along at an even speed.
 */
export type PathNode = Extract<AnimNode, {
    type: 'path';
}>;
type Point = readonly [number, number];
/** A span of the path as a cubic: start, two handles, end (a straight span has its handles on the line). */
export type PathSpan = readonly [Point, Point, Point, Point];
/** The spans of a path, in order (one fewer than its points, or as many with `closed`). */
export declare function pathSpans(path: Pick<PathNode, 'points' | 'closed' | 'straight'>): PathSpan[];
/** The length of a path, in its own pixels. */
export declare const pathLength: (path: PathNode) => number;
/**
 * Where a share of the length is along a path, in its own pixels, and the way it heads there (in degrees, 0 to the
 * right, as a layer's rotation counts). A closed path wraps round; an open one stops at its ends.
 */
export declare function pointOnPath(path: PathNode, progress: number): {
    x: number;
    y: number;
    angle: number;
};
/**
 * Points along a path, `STEPS` per span, taken through `matrix` (its pose's): its line as drawn on the stage, and
 * what a press near it picks.
 */
export declare function pathPolyline(path: Pick<PathNode, 'points' | 'closed' | 'straight'>, matrix: readonly number[]): [number, number][];
/** Each span of a path as points along it, in the path's own pixels. */
export declare function pathSpanLines(path: Pick<PathNode, 'points' | 'closed' | 'straight'>): [number, number][][];
/** How far a point is from a polyline. */
export declare function distanceToPolyline(line: readonly (readonly [number, number])[], x: number, y: number): number;
export {};
