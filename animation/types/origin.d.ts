import type { AnimationDoc } from '../../schema/types/index';
import { type Point, type SizeOf } from './hit';
/**
 * Moves a group's pivot (its `origin`) to a point in the group's own pixels, without moving anything on the stage:
 * the group's place changes by the same amount, as it would if the pivot of a picture were moved. The children are not
 * touched. The point is in the space the children are placed in, so it does not depend on what a clip adds.
 */
export declare function setOrigin(doc: AnimationDoc, id: string, to: Point): AnimationDoc | null;
/**
 * The center of what a group holds, at rest, in the group's own pixels: the middle of the box around its pictures'
 * corners (or around the pivots of its parts when it holds no pictures). `null` when it holds nothing.
 */
export declare function contentCenter(doc: AnimationDoc, id: string, sizeOf: SizeOf): Point | null;
/** Puts a group's pivot in the middle of what it holds. Nothing changes on the stage. `null` for an empty group. */
export declare function centerOrigin(doc: AnimationDoc, id: string, sizeOf: SizeOf): AnimationDoc | null;
