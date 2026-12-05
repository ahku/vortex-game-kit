import type { AnimationDoc } from '../../schema/types/index';
import { type Matrix } from './matrix';
import type { NodePose, Pose } from './pose';
/**
 * Soft and motion blur (plan 035, "Effects"): a layer, and everything in it, drawn on a surface of its own, blurred
 * there, then laid down. Both renderers take the amounts in the target canvas's pixels from here, so they agree.
 */
/** A layer's blur on the canvas: `blur` the soft blur's spread (a Gaussian's sigma), `motion` the smear, in pixels. */
export interface CanvasBlur {
    blur?: number;
    motion?: [number, number];
    /** A Tilt-shift: the sharp band's middle (canvas y) and half its height, and the blur (sigma) furthest from it. */
    tilt?: {
        y: number;
        half: number;
        blur: number;
    };
    /** A Bloom: the brightness it starts at (0 to 1), how strongly it is added, and its blur (sigma). */
    bloom?: {
        threshold: number;
        strength: number;
        radius: number;
    };
}
/** How much a matrix scales, on average over its two axes. */
export declare const scaleOf: (m: Matrix) => number;
/**
 * A layer's blur and smear (`NodePose.blur`, `NodePose.motion`, in the animation's pixels) as they are on the canvas,
 * through `base` (how the animation lands there). Undefined when neither shows (under a tenth of a pixel of blur, a
 * smear under half a pixel).
 */
export declare function canvasBlur(p: NodePose | undefined, base: Matrix): CanvasBlur | undefined;
/**
 * The screen effects (plan 035, "Screen effects move to the camera"): the camera's Tilt-shift and Bloom, over everything
 * drawn, as they are on the canvas through `base`. A Tilt-shift on the camera measures its band in the frame's pixels
 * (`focus` down from the frame's top), so the band stays where it is on the screen as the camera moves and zooms.
 * Undefined without a camera, or when neither shows. Through a camera that is turned (in the editor, which shows the
 * scene around the frame) the band stays across the canvas, at the height its middle is.
 */
export declare function screenEffects(doc: AnimationDoc, pose: Pose, base: Matrix): Pick<CanvasBlur, 'tilt' | 'bloom'> | undefined;
/** How far past a layer's own edges its blur and smear reach, in canvas pixels. */
export declare function blurReach(b: CanvasBlur | undefined): number;
/**
 * How many steps a smear of `length` pixels is drawn in: a copy every two pixels or so, at most 24 (each is a pass over
 * the layer in Canvas2D). The smear is the layer drawn at `steps + 1` places, evenly from where it is back along its way.
 */
export declare const motionSteps: (length: number) => number;
