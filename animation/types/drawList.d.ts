import type { AnimationDoc, AnimBlend } from '../../schema/types/index';
import { type Matrix } from './matrix';
import { type Pose } from './pose';
import { type LoadedImage } from './render';
import { type CanvasBlur } from './blur';
import { type Flash, type Rgb } from './tint';
import type { PlacedLight } from './lightPreview';
/**
 * What the WebGL renderer draws (plan 035, "Lighting"): every picture of a pose, and of the animations nested in it, as
 * triangles in the canvas's pixels with where each corner is on its picture, in painter order. Built without WebGL, so
 * it can be tested, and the same walk as the Canvas2D renderer (`renderCanvas2D`): sheets' cells, tiled scrolls, meshes,
 * instances and placeholders.
 */
export interface DrawItem {
    /** The picture, or null for a colored placeholder box. */
    image: CanvasImageSource | null;
    /** Its painted relief (a normal map of the same size and layout), when it has one. */
    normal?: CanvasImageSource;
    /** A placeholder's color, as 0 to 1 per channel. */
    color?: [number, number, number];
    /** Triangles: x, y in canvas pixels, two numbers a corner, three corners a triangle. */
    positions: number[];
    /** Where each corner is on the picture, 0 to 1 (u, v from the top left). */
    uvs: number[];
    /** Its opacity, with everything it is in. */
    alpha: number;
    /** Its glow: how much of its own colors show whatever the lights. */
    emissive: number;
    /**
     * How the picture is turned and mirrored on the canvas (the matrix's linear part, each axis made unit length), to turn
     * its relief's surface directions with it.
     */
    turn: [number, number, number, number];
    /** Where it is in the drawing order (0 drawn first), against which a light's place is compared. */
    order: number;
    /** A tiled scroll drawn as one surface: its corners' places on the picture run past 0 to 1 and the picture repeats. */
    repeat?: boolean;
    /**
     * The blended or blurred layer it is part of, outermost (a picture blended on its own, or a blended group or nested
     * animation it is in), or the Afterimage copy: drawn together on a surface of their own first, blurred there
     * (`blur`, `motion`: see `CanvasBlur`), then blended as one onto what is under them at `alpha` (left out: 1). Items
     * with the same `id` come one after another.
     */
    composite?: {
        id: number;
        blend: AnimBlend;
        alpha?: number;
    } & CanvasBlur;
    /** An Afterimage copy's tint: its colors replaced by this one (0 to 1 per channel), its shape kept. */
    fill?: [number, number, number];
    /** Its tint, with those of everything it is in: its colors multiplied by it (0 to 1 per channel). */
    tint?: Rgb;
    /** Its flash, with those of everything it is in: filled with the color that far, after the lights (see `Flash`). */
    flash?: Flash;
    /**
     * Part of a mask of the group whose composite it is in: drawn on a surface of its own, whose opacity the composite is
     * then cut to (it shows nowhere itself).
     */
    mask?: true;
    /** How it blends with the other items of its composite (a blend inside a blended group). Left out: Normal. */
    blend?: Exclude<AnimBlend, 'normal'>;
}
/**
 * The box a tiled scroll's copies cover, in the layer's pixels, and where its corners are on the picture (past 0 to 1,
 * where it repeats), so it can be drawn as one repeating surface with no seams between copies. Null with no copies.
 */
export declare function scrollSurface(tiles: readonly (readonly [number, number])[], w: number, h: number): {
    x: number;
    y: number;
    w: number;
    h: number;
    uv: [number, number, number, number];
} | null;
/** A light found on the way, where it is in the drawing order: a point or spot light lights what is behind it. */
export type OrderedLight = PlacedLight & {
    order: number;
};
export interface DrawListOptions {
    image?: (src: string) => LoadedImage | undefined;
    /** Draw colored boxes for unavailable pictures/instances (default true). */
    placeholders?: boolean;
    animation?: (src: string) => AnimationDoc | undefined;
    /** Multiplies every opacity (an instance's, for what it holds). */
    alpha?: number;
    /** Multiplies every glow (a glowing instance makes what it holds glow). */
    glow?: number;
    depth?: number;
    /** The composite everything here is part of (a blended nested animation's, or a blended group's it is in). */
    composite?: DrawItem['composite'];
    /** The blend everything here has inside that composite, unless a layer has its own. */
    blend?: DrawItem['blend'];
    /** Only this layer (its place in `hierarchyOf`) and what is in it: an Afterimage copy. */
    subtree?: number;
    /** An Afterimage copy's tint, for everything here. */
    fill?: DrawItem['fill'];
    /** The tint and flash of the nested animation this is (and of what it is in), over everything here. */
    tint?: Rgb;
    flash?: Flash;
}
export declare function hslRgb(css: string): [number, number, number];
/** `#rrggbb` as 0 to 1 per channel. */
export declare function hexRgb(hex: string): [number, number, number];
/** The matrix's linear part with each axis made unit length: a turn, and a mirror where it has one. */
export declare function turnOf(m: Matrix): [number, number, number, number];
/** Every picture of `doc` at `pose`, drawn through `base`, in painter order (see `DrawItem`). */
export declare function buildDrawList(doc: AnimationDoc, pose: Pose, base: Matrix, options?: DrawListOptions): DrawItem[];
/**
 * The pictures (`buildDrawList`) and the lights of `doc`, both in one walk through the drawing order, so each light
 * knows which pictures are behind it. A nested animation's ambient lights stay out (as in `collectLights`). `screen`:
 * the camera's Tilt-shift and Bloom, over everything drawn (`screenEffects`); an animation nested in another, or an
 * Afterimage copy, has none of its own.
 */
export declare function buildScene(doc: AnimationDoc, pose: Pose, base: Matrix, options?: DrawListOptions): {
    items: DrawItem[];
    lights: OrderedLight[];
    screen?: Pick<CanvasBlur, 'tilt' | 'bloom'>;
};
