import type { AnimationDoc, AnimDeformKey } from '../../schema/types/index';
/**
 * Bending a meshed picture (FFD, plan 035 "Meshes"): a clip keeps, for a picture, keys of how far each mesh point is
 * moved from where it rests, as shares of the picture. In Setup the mesh's own points move instead (it is re-shaped,
 * the picture going with them); in Animate a moved point is keyed at the playhead.
 */
export type Offset = readonly [number, number];
/** The offsets at `t` ms: each point moved between the keys either side, eased by the earlier key's `ease`. */
export declare function sampleDeform(keys: readonly AnimDeformKey[] | undefined, t: number): readonly Offset[] | undefined;
/**
 * Keys a mesh point's offset at `t` in a clip (Animate): the key holds every point, the others as they are at `t`, so
 * nothing else moves. A key within a hair of `t` is replaced. Null without the clip or the mesh point.
 */
export declare function setDeformPoint(doc: AnimationDoc, clipId: string, id: string, t: number, index: number, offset: Offset): AnimationDoc | null;
/** As `setDeformPoint`, for several points at once (a selection dragged together). */
export declare function setDeformPoints(doc: AnimationDoc, clipId: string, id: string, t: number, moved: ReadonlyMap<number, Offset>): AnimationDoc | null;
/** Moves mesh points to new places on the picture (Setup: the mesh is re-shaped, the picture going with it). */
export declare function moveMeshPoints(doc: AnimationDoc, id: string, moved: ReadonlyMap<number, Offset>): AnimationDoc | null;
