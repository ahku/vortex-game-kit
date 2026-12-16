import type { AnimationDoc, AnimMeshBind, AnimNode } from '../../schema/types/index';
import { type NodePose, type Pose } from './pose';
/**
 * Weights (plan 035, "Meshes"): a mesh bound to bones follows them, so turning the bones bends the picture. Each point
 * keeps, for each of up to four bones, where it was in that bone's own pixels when it was bound, and a weight; it is
 * drawn where its bones carry it, the weights blending them (linear blend skinning). Bend keys (FFD) add on top.
 */
type Meshed = Extract<AnimNode, {
    type: 'image' | 'sprite';
}>;
type Point = readonly [number, number];
/**
 * The bones a picture is best bound to: the bone it hangs from (its nearest bone above), the bone above that, and the
 * bones below it. An upper-arm picture gets the upper arm, the shoulder's bone and the forearm, so it bends at the
 * elbow.
 */
export declare function bindBonesFor(doc: AnimationDoc, id: string): string[];
export interface BindOptions {
    /**
     * `distance`: each point follows the bones nearest it in a straight line. `shape` (default): nearest going along the
     * mesh, so a bone does not pull points across a gap in the picture.
     */
    by?: 'distance' | 'shape';
}
/**
 * Binds a picture's mesh to bones (default `bindBonesFor`), at the rest pose: each point keeps where it is in each of
 * its nearest bones' pixels and how much each counts. `size` is the picture's drawn size. Null without a mesh or bones.
 */
export declare function bindMesh(doc: AnimationDoc, id: string, size: readonly [number, number], boneIds?: readonly string[], options?: BindOptions): AnimationDoc | null;
/** Takes a mesh's binding away: the points stay with the picture again. */
export declare function unbindMesh(doc: AnimationDoc, id: string): AnimationDoc | null;
/**
 * Where a meshed picture's points are drawn now, in its own pixels (from its pivot): carried by its bones when it is
 * bound, else where they rest; then moved by the clip's bend unless `bent` is false. `w`, `h`: its drawn size.
 */
export declare function meshPointsNow(pose: Pose, node: Meshed, at: NodePose, w: number, h: number, bent?: boolean): Point[];
/**
 * Re-binds some points after they moved in Setup (the mesh re-shaped), to the same bones, so a bound mesh keeps
 * following them from the new places. Points not named keep their binding.
 */
export declare function rebindPoints(doc: AnimationDoc, id: string, size: readonly [number, number], indexes: readonly number[]): AnimationDoc | null;
/** Colors for the bones of a binding, in their order: the pies, the overlay and the bones list use them. */
export declare const WEIGHT_COLORS: readonly ["#3b82f6", "#ec4899", "#22c55e", "#f59e0b", "#a855f7", "#06b6d4", "#ef4444", "#84cc16"];
export declare const weightColor: (index: number) => string;
/** A point's weights by bone index (0 for a bone it does not follow). */
export declare function weightsOf(bind: AnimMeshBind, point: number): number[];
/**
 * Changes one bone's weight on some points: `set` to `value`, `add` or `remove` that much. The other bones that are not
 * `locked` give or take the difference in proportion, so each point still adds up to 1; locked bones keep theirs.
 */
export declare function setWeight(doc: AnimationDoc, id: string, indexes: readonly number[], bone: number, value: number, mode?: 'set' | 'add' | 'remove', locked?: ReadonlySet<number>): AnimationDoc | null;
/** Evens out weights: each chosen point (all, by default) takes the average of itself and its neighbors. */
export declare function smoothWeights(doc: AnimationDoc, id: string, indexes?: readonly number[], locked?: ReadonlySet<number>): AnimationDoc | null;
/**
 * Drops the small weights: each point keeps at most `maxBones` bones, and none under `threshold` (0 to 1); what is
 * dropped goes to the bones kept, in proportion.
 */
export declare function pruneWeights(doc: AnimationDoc, id: string, maxBones?: number, threshold?: number): AnimationDoc | null;
/** Adds a bone to a binding, with no weight yet (paint it in, or press Auto). */
export declare function addBindBone(doc: AnimationDoc, id: string, bone: string): AnimationDoc | null;
/**
 * Takes a bone out of a binding: its weight goes to the point's other bones, in proportion; a point that followed it
 * alone is bound again to its nearest remaining bone. Null when it is the last bone (unbind instead).
 */
export declare function removeBindBone(doc: AnimationDoc, id: string, bone: string, size: readonly [number, number]): AnimationDoc | null;
/** Hands all of one bone's weight to another, on some points (all by default): a point that followed `from` now
 * follows `to` as much. */
export declare function swapWeights(doc: AnimationDoc, id: string, from: number, to: number, indexes?: readonly number[]): AnimationDoc | null;
/**
 * Copies weights from another bound mesh (`from`) onto this one (`id`, drawn `size`), by where the points are at rest:
 * a point over the other mesh takes the weights there (blended across its triangle), one outside it those of its
 * nearest point. For a seam between two parts, or a part redrawn. The binding takes the other mesh's bones.
 */
export declare function copyWeights(doc: AnimationDoc, from: string, id: string, size: readonly [number, number]): AnimationDoc | null;
/**
 * Welds points of a mesh into one, where they are on average: they then move and bend as one (closing a seam inside a
 * picture, or tidying a traced mesh). Triangles that fold to a line go; the weights and every clip's bend keys are
 * averaged. Null with fewer than two points, or when no triangle would be left. `merged` is the welded point's index.
 */
export declare function weldPoints(doc: AnimationDoc, id: string, indexes: readonly number[]): {
    doc: AnimationDoc;
    merged: number;
} | null;
/**
 * Adds a point to a picture's mesh where the pointer is (`at`), given where the points are drawn now (`drawn`, in the
 * same space, so a bent or bound mesh gets its point where it is clicked). Inside the mesh it splits the triangle under
 * it; outside, it joins the nearest outer edge. The triangles round it are then evened out. The new point bends and
 * follows bones as the place it lands on did: every clip's bend keys and the weights are blended from the triangle's
 * corners. `size`: the picture's drawn size, so the triangles are judged in its pixels. Null without a mesh.
 */
export declare function addMeshPoint(doc: AnimationDoc, id: string, drawn: readonly Point[], at: Point, size: readonly [number, number]): {
    doc: AnimationDoc;
    index: number;
} | null;
/**
 * Removes points from a picture's mesh. The hole each leaves is filled again from the points round it, so the mesh
 * closes up (a corner taken away cuts straight across between its neighbors); the weights and every clip's bend keys
 * lose the point too. `size`: the picture's drawn size. Null when fewer than three points or no triangle would be left.
 */
export declare function removeMeshPoints(doc: AnimationDoc, id: string, indexes: readonly number[], size: readonly [number, number]): AnimationDoc | null;
export {};
