import type { AnimationDoc, AnimBlend } from '../../schema/types/index';
import { type DrawItem, type DrawListOptions } from './drawList';
import type { PlacedLight } from './lightPreview';
import type { Matrix } from './matrix';
import type { Pose } from './pose';
import { type CanvasBlur } from './blur';
/**
 * The lit WebGL renderer (plan 035, "Lighting"): draws a whole animation, every picture and mesh triangle on the GPU,
 * lit per pixel by its ambient, directional, point and spot lights, with a picture's painted relief (normal map) where
 * it has one. The sums follow the game's lit sprites (gr-downbeat `webglBackdrop.ts`): the light is the ambient light,
 * plus each directional light by how much the surface faces it, plus each point light by how much the surface faces it,
 * faded toward its reach; the picture's colors are multiplied by it. A picture without a relief faces the viewer and
 * takes a point light at full strength (only its falloff), as the rough preview shows it. Glow mixes in the picture's
 * own colors whatever the light.
 *
 * It draws on a canvas of its own; `renderAnimation` copies that onto the 2D canvas the editor draws on, so the
 * backdrop, onion skins, bones and handles stay as they are. Anything that fails (no WebGL 2, a shader that does not
 * compile, a lost context) makes `create` answer null or `render` false, and the caller draws with Canvas2D instead.
 */
/** Most lights a frame takes; past these the rest are left out (the strongest first). */
export declare const MAX_POINT_LIGHTS = 32;
export declare const MAX_DIRECTIONAL_LIGHTS = 4;
/** The lights of a frame as the shader takes them. */
export interface LightUniforms {
    ambient: [number, number, number];
    dirTo: number[];
    dirColor: number[];
    dirCount: number;
    pointPos: number[];
    pointColor: number[];
    pointSpot: number[];
    pointCount: number;
    /**
     * Where each point or spot light is in the drawing order, in the order they are packed (front-most last): a picture
     * is lit only by the lights in front of it (`firstLightFor`).
     */
    pointOrder: number[];
}
/** The first packed point light a picture at `order` takes: those in front of it, from there to the end. */
export declare function firstLightFor(pointOrder: readonly number[], order: number): number;
/**
 * The lights (`collectLights`) as the shader's uniforms. Directions follow the relief's convention (x right, y up, z
 * toward the viewer). A directional light comes the way its layer is turned (0 from the left, as a bone points), standing
 * at its elevation; a point light's reach and height grow with its layer's scale on the canvas. Ambient lights add up.
 */
export declare function lightUniforms(lights: readonly (PlacedLight & {
    order?: number;
})[]): LightUniforms;
/**
 * The whole pixels a draw list covers on a canvas `width` by `height`, a pixel to spare round it, within the canvas.
 * Empty (no width or height) when nothing is on it.
 */
export declare function coveredBox(items: readonly DrawItem[], width: number, height: number): {
    x: number;
    y: number;
    width: number;
    height: number;
};
/**
 * The draw list cut where blends change (plan 035, "Effects"): runs of items drawn together, each then laid onto the
 * target as one picture with its blend. Items in no composite are Normal runs; a composite (a blended picture, group or
 * nested animation) is a run of its own. Without blends it is one run.
 */
export declare function blendRuns(items: readonly DrawItem[]): ({
    items: DrawItem[];
    blend: AnimBlend;
    alpha: number;
} & CanvasBlur)[];
/** A box on the target canvas, in its pixels. */
export type CanvasBox = {
    x: number;
    y: number;
    width: number;
    height: number;
};
/**
 * A box on the target canvas as GL's pixels (rows from the bottom) on a canvas `c` that holds the drawing's `box` in its
 * top left corner, cut to `box`.
 */
export declare function glBox(own: CanvasBox, c: {
    height: number;
}, box: CanvasBox): CanvasBox;
type Canvas = HTMLCanvasElement | OffscreenCanvas;
export declare class LitRenderer {
    readonly canvas: Canvas;
    private gl;
    private program;
    private blurProgram;
    private textures;
    private white;
    private uniforms;
    private posBuffer;
    private uvBuffer;
    private lost;
    private posAt;
    private uvAt;
    private posData;
    private uvData;
    /** Where each item's triangles start in the frame's buffer. */
    private firsts;
    /** GL state as last set, so unchanged uniforms, textures and blends are not set again. */
    private values;
    private bound;
    private unit;
    /** The copy of what is drawn that Lighten and Darken read (unit 2), as big as the canvas. */
    private dst;
    private wraps;
    private blendKey;
    private constructor();
    /** A renderer with a canvas of its own, or null where WebGL 2 or the shader is not available. */
    static create(): LitRenderer | null;
    private at;
    /** The texture of a picture, uploaded once (colors premultiplied by their opacity; a relief's directions as they are). */
    private texture;
    /**
     * Draws `doc` at `pose` through `base`, for a canvas `width` by `height` pixels, on this renderer's own canvas cut to
     * the box the animation covers there (so a small sprite costs a small copy), and hands the drawing to `copy` once, to
     * lay onto the target (Normal, at full opacity). Where blends change (`blendRuns`) each blended run (a blended layer,
     * group or nested animation, an Afterimage copy) is drawn on a texture of its own and laid over what is drawn so far
     * with its blend and opacity, all on the graphics card: a blended layer mixes with the animation under it, not with
     * the target's own drawing. (It was one copy onto the target per run, each waiting for the graphics card: five or six
     * a frame took 25 ms in a trace of 2026-12-04.) Answers false when it could not draw (a lost context): the caller
     * draws with Canvas2D. Without a light anywhere in it, the animation is drawn at full light, as it is.
     */
    render(doc: AnimationDoc, pose: Pose, base: Matrix, width: number, height: number, copy: (box: CanvasBox, blend: AnimBlend, alpha: number) => void, options?: DrawListOptions): boolean;
    /**
     * The textures a blended run is drawn on (0) and blurred through (0 and 1 in turn, a Bloom's glow in 2), and the one
     * the whole animation is drawn on when the camera has screen effects (3), each as big as the canvas (made again when
     * the canvas changes size). Filtered linearly, so a blur's taps can fall between pixels; laid down pixel
     * for pixel, that changes nothing.
     */
    private layers;
    private layerFor;
    /**
     * A run's texture blurred (plan 035, "Effects"): smeared along the way it moves, blurred softly along x and then y,
     * then a Tilt-shift's blur (along x and y, each pixel by how far it is from the sharp band), each pass from one texture
     * into the other. A Bloom then takes its bright parts into a third texture and blurs them there. Answers the texture
     * that holds the result (the run's own when it is not blurred, or the blur cannot be done) and the bloom to add over
     * it, with its strength.
     */
    private blurred;
    /**
     * A masked group's run cut to its masks: they are drawn on a texture of their own, which is then laid over the run's
     * with a blend that keeps the run only as far as the masks are opaque (`destination-in`), copied through the blur
     * program as it is (the lit shader leaves out clear pixels, which would leave the run uncut there).
     */
    private cutToMask;
    private blurUniforms;
    /**
     * Lays a blended run's texture over what is drawn, with its blend and opacity (colors premultiplied), through the
     * same shader at full glow (its colors as they are). Multiply is the full sum, `s·d + d·(1 − sa) + s·(1 − da)`, in
     * two passes, so over nothing it shows as it is, as Canvas2D's multiply does. Destination-dependent modes read a copy of what
     * is drawn (`readDst`, made first by the caller).
     */
    private drawLayer;
    /**
     * Every item's triangles (and, for blended runs, the quad a run's texture is laid with: the box in the canvas's top
     * left corner, the texture's rows counting from the bottom) in one buffer, uploaded once a frame; each draw takes its
     * part. Answers where the quad starts. (Two uploads and two new arrays a picture, every frame, were much of the
     * renderer's own time.)
     */
    private upload;
    /**
     * Copies what the bound framebuffer holds in `region` (GL's pixels, rows from the bottom) onto unit 2, where Lighten
     * and Darken read it at the same place. Unit 0 is left active, so a picture uploaded next does not take its place.
     */
    private readDst;
    /** Binds `texture` on `unit` with its edges wrapped as asked, skipping what is already so. */
    private useTexture;
    private bind;
    /** Sets a uniform (an int, or a float with `float`; three, four or a 2×2 matrix), skipping an unchanged value. */
    private uniform;
    /**
     * The blend function for an item inside its run (colors are premultiplied). Add adds; Screen adds what is left to
     * light; Multiply darkens what is under it, where something is (over nothing it is lost, as a run is cleared clear;
     * only a blend inside a blended group meets that). Destination-dependent modes are worked out in the shader from a copy of
     * what is under them, and replace it.
     */
    private blendFor;
    private drawItem;
}
export {};
