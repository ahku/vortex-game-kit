import type { AnimationDoc, AnimNode } from '../../schema/types/index';
import { type Matrix } from './matrix';
import { type NodePose, type Pose } from './pose';
/** How deep instances go; past it an instance is left empty, so an animation holding itself ends. */
export declare const MAX_DEPTH = 8;
/** The size an instance is drawn at: its own `size`, else the size of the animation inside, else a small square. */
export declare function instanceSize(node: Extract<AnimNode, {
    type: 'instance';
}>, inside?: {
    size: {
        w: number;
        h: number;
    };
}): [number, number];
/** The plays a Repeat stands for: a count, or forever. Left out: as the clip's own loop says. */
export declare const repeatPlays: (repeat: number | "forever" | undefined) => number | undefined;
/**
 * The animation inside an instance as it is at this moment: the animation (wearing the instance's skins), its pose
 * (the states its State keys switch to, as a game switches them, else its clip at the instance's time, repeated as
 * set) and `base`, which takes its space to where `m` (the instance's matrix, on the canvas) puts it: from its own 0, 0
 * at the instance's pivot, scaled to the instance's size, mirrored by a mirroring skin or by facing the other way from the one it was drawn facing (both: not).
 * Drawing it and gathering its lights both start here.
 */
export declare function instanceView(node: Extract<AnimNode, {
    type: 'instance';
}>, p: NodePose, inside: AnimationDoc, m: Matrix, 
/** `noParticles`: its emitters spawn nothing (an animation used as a particle holds no emitter). */
options?: {
    noSprings?: boolean;
    noParticles?: boolean;
}): {
    doc: AnimationDoc;
    pose: Pose;
    base: Matrix;
};
