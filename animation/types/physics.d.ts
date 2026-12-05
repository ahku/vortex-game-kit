import type { AnimationDoc } from '../../schema/types/index';
/**
 * How the character moves in the world (`physics` on the document): gravity and jump height, and the sums a jump
 * needs. Under constant gravity a body thrown up at speed v rises to v^2 / 2g and comes back after 2v / g, so the time in
 * the air follows from the height: higher jumps take longer, but not in proportion.
 */
/** Sets gravity and/or jump height (`undefined` for a field leaves it; the default value takes it away). */
export declare function setPhysics(doc: AnimationDoc, patch: {
    gravity?: number;
    jump?: number;
}): AnimationDoc | null;
/** The speed (pixels per second, upward) that reaches `height` under `gravity`. */
export declare const launchSpeed: (gravity: number, height: number) => number;
/** How long a jump of `height` is in the air under `gravity`, in ms (up and back down). */
export declare const airTime: (gravity: number, height: number) => number;
/** How high above the ground a body thrown up to `height` is, `t` ms after it left (0 once it is back down). */
export declare function heightAt(gravity: number, height: number, t: number): number;
