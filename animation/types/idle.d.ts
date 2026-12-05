import type { AnimationDoc } from '../../schema/types/index';
export interface IdleOptions {
    /** The clip to fill. Default `idle`. */
    clip?: string;
    /** One breath, in ms. Default 2400. */
    length?: number;
    /** How far the body sinks as it breathes out, in pixels. Default 2. */
    breath?: number;
    /** How far the arms sway, in degrees. Default 3. */
    sway?: number;
    facing?: 'right' | 'left';
}
export declare const IDLE_DEFAULTS: {
    readonly length: 2400;
    readonly breath: 2;
    readonly sway: 3;
};
/**
 * Fills a clip with an idle: a breath. Breathing out the body sinks a little, the knees giving just enough that the
 * feet stay planted, the chest tips forward a touch while the head stays level, and the arms sway after it. It needs
 * the legs and arms the walk needs; the spine, neck and head move when the rig has them.
 */
export declare function generateIdle(doc: AnimationDoc, options?: IdleOptions): AnimationDoc | null;
