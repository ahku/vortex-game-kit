import type { AnimationDoc } from '../../schema/types/index';
import { type Matrix } from './matrix';
import type { NodePose, Pose } from './pose';
/**
 * The rough Canvas2D preview of an animation's lights (plan 035, "Lighting"), the map editor's sums: a light map (the
 * ambient lights and suns as one color over the frame, each point light a glow fading out at its reach, by its falloff)
 * multiplied over what is drawn. It knows nothing of painted reliefs or a light's height or direction: a hint of the
 * lighting, which the WebGL renderer draws properly. Glowing layers are drawn again over it by the renderer.
 */
/** What the preview needs of a canvas context, beyond the renderer's basics. A host without them draws unlit. */
export interface LightCanvas {
    canvas: {
        width: number;
        height: number;
    };
    globalCompositeOperation: string;
    createRadialGradient(x0: number, y0: number, r0: number, x1: number, y1: number, r1: number): {
        addColorStop(offset: number, color: string): void;
    };
}
/** How big the rough preview's light map is, as a share of the canvas (see `drawLightPreview`). */
export declare const LIGHT_MAP_SCALE = 0.25;
/** The animation has a light layer, so it is drawn lit (its nested animations' lights are found by `collectLights`). */
export declare const isLit: (doc: AnimationDoc) => boolean;
/** A light as it shines on the canvas: where (its matrix, canvas pixels) and how. */
export interface PlacedLight {
    matrix: Matrix;
    light: NonNullable<NodePose['light']>;
}
/**
 * Every light that shines on the frame of `doc`: its own, and those of the animations nested in it (a car's headlights),
 * carried out through where each nested animation is drawn (its place, turn, scale and mirroring at its own time) and
 * faded by its opacity. A nested animation's ambient lights stay out: the scene's own ambient light sets its mood.
 */
export declare function collectLights(doc: AnimationDoc, pose: Pose, base: Matrix, animation?: (src: string) => AnimationDoc | undefined, depth?: number, alpha?: number): PlacedLight[];
/**
 * Multiplies the light map of `lights` (from `collectLights`) over the frame of `doc` drawn on `ctx` (through `base`, as
 * the renderer drew it). False when it could not: the host lacks what it needs, or there is no canvas to paint on.
 */
export declare function drawLightPreview(ctx: unknown, doc: AnimationDoc, lights: readonly PlacedLight[], base: Matrix): boolean;
