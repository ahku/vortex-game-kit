import { type AnimationDoc, type AnimBehavior, type AnimNode } from '../../schema/types/index';
import { type Matrix } from './matrix';
import type { Pose } from './pose';
/**
 * The live Spring behavior (plan 035, "A game sprite in a scene", step 4): a bone chain swung by a spring simulated
 * as it plays, from how it really moves on the canvas. Sampling stays a function of time (as "Determinism" in the plan
 * says simulated behaviors run): the simulation always starts at the beginning of the clip and runs at a fixed step,
 * and checkpoints are kept, so scrubbing back starts from the nearest one and playing on carries on from the last
 * step. Each link is simulated as Follow-through bakes it (`follow.ts`): its tip a weight on a spring toward where
 * the keys put it, kept a link's length from its start, and carried by its simulated parent.
 */
type P = [number, number];
type Bone = Extract<AnimNode, {
    type: 'bone';
}>;
type Spring = Extract<AnimBehavior, {
    type: 'spring';
}>;
/** Steps a second, and how many steps between checkpoints. */
export declare const SPRING_RATE = 120;
/** How hard moving air pushes a chain with no `air` set, px/s² for each px/s. */
export declare const SPRING_AIR = 10;
/** A chain: the bone with the spring and the bones under it, parents first. */
interface Chain {
    spring: Spring;
    links: Bone[];
}
/** The chains of an animation: each bone with a Spring, with the bones under it (a Spring lower down starts its own). */
export declare function springChains(doc: AnimationDoc): Chain[];
/** What the simulation needs at one moment: the pose without springs, where it is on the canvas, the moving air. */
export interface SpringFrame {
    pose: Pose;
    /** Takes the animation's space to the canvas the chains move on (a nested animation's place in the scene). */
    outer: Matrix;
    /** The parameters at that moment (the wind). */
    params: Record<string, number>;
    /** How fast the character travels on the canvas, px/s (right positive): the air goes by the other way. */
    travel: number;
}
type LinkState = {
    p: P;
    v: P;
};
/** The state of every link of every chain after a step, and each link's lag then (radians, local). */
interface Step {
    links: LinkState[][];
    lags: number[][];
}
/** Kept between samples: the checkpoints, and the last step worked out. */
export interface SpringCache {
    checkpoints: Map<number, Step>;
    last?: {
        n: number;
        step: Step;
    };
    /**
     * The steps worked out lately, by number (at most `RECENT`): an Afterimage's copies sample the moments just before
     * the frame, and find them here instead of working them out again from a checkpoint (each step is a whole pose).
     */
    recent?: Map<number, Step>;
}
/**
 * How far each spring-swung bone turns from where its keys put it at `time` ms (degrees, by bone id), worked out from
 * the start: between the two steps either side of it, so it moves smoothly at any frame rate. `frameAt` gives the
 * pose without springs at any earlier moment; `cache` keeps the steps for the next sample (one per animation and way
 * of playing it). Empty when the animation has no Spring.
 */
export declare function springTurns(doc: AnimationDoc, time: number, frameAt: (ms: number) => SpringFrame, cache: SpringCache): Record<string, number>;
export declare function springCache(owner: object, key: string): SpringCache;
/** Whether an animation has a Spring anywhere. */
export declare const hasSprings: (doc: AnimationDoc) => boolean;
export {};
