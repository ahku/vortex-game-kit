import { type AnimationDoc, type AnimPathConstraint } from '../../schema/types/index';
import { type PathNode } from './path';
/**
 * Editing paths and the layers that follow them (plan 035, "Paths"). Each answers the new document, or null when the
 * change cannot be made.
 */
/** A new path: three points across `width` pixels, the middle one raised, so it shows as a curve. */
export declare function newPath(id: string, width?: number): PathNode;
/** The path the layer `id` follows, if it follows one. */
export declare function pathFollowOf(doc: AnimationDoc, id: string): AnimPathConstraint | undefined;
/** Whether the layer `id` may follow the path `path`: a path that is not the layer or inside it. */
export declare function canFollowPath(doc: AnimationDoc, id: string, path: string): boolean;
/**
 * Makes the layer `id` follow `path` (or follow another path, if it already follows one). A new follower's own x and y
 * are put at 0, so it sits on the path; they move it off the path from then on.
 */
export declare function followPath(doc: AnimationDoc, id: string, path: string): AnimationDoc | null;
/** Changes how a layer follows its path: another path, its Progress at rest, whether it turns with the path. */
export declare function setPathFollow(doc: AnimationDoc, id: string, patch: {
    path?: string;
    progress?: number;
    turn?: boolean;
}): AnimationDoc | null;
/** The layer stops following its path; its Progress keys go too. */
export declare function stopFollowingPath(doc: AnimationDoc, id: string): AnimationDoc | null;
/** Sets a path's own settings: Closed and Straight. */
export declare function patchPath(doc: AnimationDoc, id: string, patch: {
    closed?: boolean;
    straight?: boolean;
}): AnimationDoc | null;
/** Moves the point at `index` of a path to `x`, `y` (in the path's own pixels). */
export declare function movePathPoint(doc: AnimationDoc, id: string, index: number, x: number, y: number): AnimationDoc | null;
/** Adds a point to a path, before the point at `index` (at the end when `index` is the count). */
export declare function insertPathPoint(doc: AnimationDoc, id: string, index: number, x: number, y: number): AnimationDoc | null;
/** Takes the point at `index` out of a path; a path keeps two at least. */
export declare function removePathPoint(doc: AnimationDoc, id: string, index: number): AnimationDoc | null;
/**
 * Where a point added at a press on a path's line goes: after the start of the span the press is nearest, so it sits
 * between that span's ends. `x`, `y` are in the path's own pixels; answers the index to insert before.
 */
export declare function pathInsertIndex(path: PathNode, x: number, y: number): number;
