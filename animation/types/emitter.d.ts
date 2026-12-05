import { type AnimationDoc, type AnimNode } from '../../schema/types/index';
import { type Matrix } from './matrix';
import type { NodePose } from './pose';
/**
 * Emitters (plan 035, "Emitter (a layer)"): particles worked out from time, never simulated. Particle `i` is born at its
 * time (`i / rate`, or with its burst) with random numbers from the emitter's seed and `i`, so where it is at any moment
 * is a formula of its age: scrubbing, looping and replays show the same particles. A looping clip repeats the births
 * each time round and counts the ones from the time before, so the loop is seamless.
 */
export type EmitterNode = Extract<AnimNode, {
    type: 'emitter';
}>;
/** One particle as it shows now. `matrix` takes its own pixels (its pivot at 0, 0) to the animation's space. */
export interface Particle {
    /** Its number: the same particle has the same one each time round a loop. */
    index: number;
    /** Ms since it was born, and its whole life. */
    age: number;
    life: number;
    matrix: Matrix;
    /** Its opacity over its life, times the emitter's. */
    alpha: number;
}
/** A birth: particle `index` born `age` ms ago. */
export interface Birth {
    index: number;
    age: number;
}
/** A random number from 0 to 1 for the particle `i`'s `k`-th setting: the same every time (an integer hash). */
export declare function particleRandom(seed: number, i: number, k: number): number;
/**
 * The particles alive at `t` ms (and how long ago each was born), newest first, at most `MAX_PARTICLES`. With `loop`
 * (a looping clip's length, `t` within it) the births in the clip repeat each time round, those of the times before
 * still living, so the end runs into the start. Births are at `i × 1000 / rate`, or `burst` at once at 0 and every
 * `every` ms. With `until` (and no `loop`), none are born from then on.
 */
export declare function particleBirths(e: EmitterNode, t: number, loop?: number, until?: number): Birth[];
/**
 * A particle's place, turn and size, as a matrix from its own pixels to the animation's space, and its opacity, from
 * its age alone. `at` is the emitter's matrix it moves from (the one at its birth, or with `follow` the one now).
 */
export declare function particleAt(e: EmitterNode, birth: Birth, at: Matrix, emitterAlpha: number): Particle;
/**
 * The color particle `index` of a shape emitter is drawn in: one of its `colors`, picked from its seed by share (the
 * same particle, the same color every time), else its `color`, else white.
 */
export declare function particleColor(e: Pick<EmitterNode, 'color' | 'colors' | 'seed'>, index: number): string;
/** One color of an emitter's mix. */
export type ParticleColor = NonNullable<EmitterNode['colors']>[number];
/**
 * Shares as whole percentages adding up to 100, in proportion to `values` (all 0: even). What a fraction rounds away
 * goes to the largest fractions, the later ones first on a tie: three even shares are 33, 33 and 34.
 */
export declare function wholePercents(values: readonly number[]): number[];
/**
 * The mix with a color added: it takes an even share (a third of three), the others giving up theirs in proportion, so
 * the shares still add up to 100 (50 and 50 become 33, 33 and 34; 70 and 30 become 47, 20 and 33).
 */
export declare function addParticleColor(mix: readonly ParticleColor[], color: string): ParticleColor[];
/** The mix without its color at `index`, the others' shares grown in proportion to add up to 100 again. */
export declare function removeParticleColor(mix: readonly ParticleColor[], index: number): ParticleColor[];
/** The settings an emitter's Inspector section changes (`undefined` puts one back to its default). */
export type EmitterPatch = Partial<Omit<EmitterNode, 'id' | 'type' | 'parent' | 'behaviors' | 'locked' | 'hidden'>>;
/** A new emitter's settings: a gentle stream rising and fading, about 18 alive. */
export declare const EMITTER_DEFAULTS: {
    rate: number;
    lifetime: number;
    lifetimeSpread: number;
    speed: number;
    speedSpread: number;
    direction: number;
    spread: number;
    lifeOpacity: [number, number];
    lifeScale: [number, number];
};
/** A new emitter's shape when it has no picture: a warm soft glow, as sparks and embers are. */
export declare const EMITTER_SHAPE: {
    readonly form: "glow";
    readonly color: "#ffd27a";
};
/**
 * A new emitter of the picture `src` (left out: of soft glowing dots, `EMITTER_SHAPE`), its seed picked at random (then
 * kept, so its particles stay the same).
 */
export declare function newEmitter(id: string, src: string | undefined, rest?: Partial<EmitterNode>, seed?: number): EmitterNode;
/**
 * Changes an emitter's settings. Setting a rate takes its bursts away and setting a burst its rate (it has one or the
 * other), and a color its mix of colors and the other way round. A change that would keep more than `MAX_PARTICLES`
 * alive lowers the rate, or the burst, until it fits.
 */
export declare function patchEmitter(doc: AnimationDoc, id: string, patch: EmitterPatch): AnimationDoc | null;
/**
 * A particle of an emitter of an animation as a nested animation (an instance) and its pose, so it is drawn as one
 * (`instanceView`): the emitter's size and pivot, at the particle's place, faded as it is, playing its clip from its own
 * start (its age).
 */
export declare function particleInstance(node: EmitterNode, emitterPose: {
    clip?: string;
}, particle: Particle): {
    node: Extract<AnimNode, {
        type: 'instance';
    }>;
    pose: NodePose;
};
/** Past this many copies of animations alive at once across an animation's emitters, the editor warns. */
export declare const PARTICLE_COPIES_WARN = 128;
/** How many copies of animations an animation's emitters can keep alive at once (each emitter's capacity, added). */
export declare function particleCopies(doc: AnimationDoc): number;
