import type { SpriteOverride } from './spritePlay';
import type { AnimationDoc, AnimNode, SpriteSheet } from '../../schema/types/index';
import { type Matrix } from './matrix';
import { type NodePose, type Pose, type SpritePicture } from './pose';
import { type Flash, type Rgb } from './tint';
import type { AnimBlend } from '../../schema/types/index';
/** The part of CanvasRenderingContext2D the renderer uses, so tests and other hosts can stand in for it. */
export interface Canvas2DLike {
    save(): void;
    restore(): void;
    setTransform(a: number, b: number, c: number, d: number, e: number, f: number): void;
    fillRect(x: number, y: number, w: number, h: number): void;
    strokeRect(x: number, y: number, w: number, h: number): void;
    /** Four numbers are the destination (x, y, width, height); nine are a source rectangle first, then the destination. */
    drawImage(image: CanvasImageSource, a: number, b: number, c: number, d: number, e?: number, f?: number, g?: number, h?: number): void;
    globalAlpha: number;
    fillStyle: string | CanvasGradient | CanvasPattern;
    strokeStyle: string | CanvasGradient | CanvasPattern;
    lineWidth: number;
    /** Paths, for the outlines of bones. A host without them draws no bones. */
    beginPath?(): void;
    moveTo?(x: number, y: number): void;
    lineTo?(x: number, y: number): void;
    bezierCurveTo?(a: number, b: number, c: number, d: number, x: number, y: number): void;
    closePath?(): void;
    fill?(): void;
    stroke?(): void;
    /** For a tiled scroll, drawn as one repeating pattern (no seams). A host without it draws copies side by side. */
    createPattern?(image: CanvasImageSource, repetition: string): CanvasPattern | null;
    /** For a picture with a mesh, drawn triangle by triangle. A host without them draws the picture whole. */
    clip?(): void;
    transform?(a: number, b: number, c: number, d: number, e: number, f: number): void;
    /** How what is drawn mixes with what is under it (a layer's blend). A host without it draws every layer Normal. */
    globalCompositeOperation?: string;
    /** The canvas drawn on: a blended group is drawn on one as big first, then blended onto it. */
    canvas?: {
        width: number;
        height: number;
    };
    clearRect?(x: number, y: number, w: number, h: number): void;
    /** A CSS filter for what is drawn (a layer's soft blur). A host without it draws blurred layers sharp. */
    filter?: string;
}
/** A canvas a blended group or nested animation is drawn on first (see `RenderOptions.offscreen`). */
export type OffscreenLayer = Canvas2DLike & {
    canvas: CanvasImageSource & {
        width: number;
        height: number;
    };
};
export interface LoadedImage {
    image: CanvasImageSource;
    width: number;
    height: number;
    /** The spritesheet setup of the asset, when it has one (a sprite layer reads its cells from it). */
    sheet?: SpriteSheet | null;
    /** Its painted relief (plan 027: a normal map of the same size and layout), for the lit WebGL renderer. */
    normal?: CanvasImageSource;
}
/** The sheet a sprite layer plays: the asset's setup with the layer's own speed, playback and offset on top. */
export declare function sheetOf(node: AnimNode, loaded?: LoadedImage, override?: SpriteOverride): SpriteSheet | null;
/** The cell a Sprite placement shows, with its current clip's optional starting-frame override. */
export declare function layerFrame(sheet: SpriteSheet, node: AnimNode, elapsed: number, offset?: number): number;
/**
 * The picture a picture or Sprite layer shows now: a Sprite's frame from its pose (`picture`), else its sheet, else its
 * first frame. Null for any other layer.
 */
export declare function shownPicture(node: AnimNode, picture?: SpritePicture): SpritePicture | null;
/**
 * The part of the loaded picture a picture or Sprite layer draws now (null: all of it): the cell of a frame that names
 * one, kept inside the sheet, or the cell a sheet played by time is on. Alignment changes only the destination matrix,
 * never this source crop, so lining a frame up never resamples or shifts its pixels inside the file.
 */
export declare function shownRect(node: AnimNode, p: Pick<NodePose, 'picture' | 'elapsed' | 'spriteOverride' | 'frameKey'>, loaded: LoadedImage | undefined): {
    x: number;
    y: number;
    width: number;
    height: number;
} | null;
/** Most copies a tiled scroll draws, so a picture shrunk to almost nothing cannot draw without end. */
export declare const MAX_TILES = 400;
/**
 * Where the copies of a tiled scroll go, in the layer's own pixels: the box at `dx`, `dy` (its top left, from the
 * pivot) moved by the scroll and wrapped by the box's size, repeated along the tiled axes until the frame is covered.
 * `matrix` takes the layer's pixels to the animation's space, where the frame is `frame`. Empty when the layer is
 * squashed flat.
 */
export declare function scrollTiles(matrix: Matrix, frame: {
    w: number;
    h: number;
}, box: {
    dx: number;
    dy: number;
    w: number;
    h: number;
}, scroll: NonNullable<NodePose['scroll']>): [number, number][];
export interface RenderOptions {
    /** The picture for an asset key. Without it, or when it returns nothing, a colored placeholder is drawn. */
    image?: (src: string) => LoadedImage | undefined;
    /** Draw colored boxes for unavailable pictures/instances (default true). Studio leaves their space blank. */
    placeholders?: boolean;
    /** Goes before the node's matrix: how the animation's space lands on the canvas (scale, offset, pixel ratio). */
    base?: Matrix;
    /** Draw a small cross at each node's pivot. */
    pivots?: boolean;
    /** Draw each bone as a bone (an editing aid: a bone has no picture of its own). */
    bones?: boolean;
    /** How strongly bones are drawn, 0 to 1 (default 1): fainter shows the pictures under them. */
    boneAlpha?: number;
    /** Editor-hidden layer ids, including descendants: omit their bone and pivot guides regardless of pose opacity. */
    overlayHidden?: ReadonlySet<string>;
    /** The animation for an asset name, for the instances in this one. Without it an instance is drawn as a placeholder. */
    animation?: (src: string) => AnimationDoc | undefined;
    /** Multiplies every opacity (an instance's, for what it holds). */
    alpha?: number;
    /** How deep in instances this is; past `MAX_DEPTH` an instance is left empty, so an animation holding itself ends. */
    depth?: number;
    /**
     * Draw the lights of a lit animation (one with a light layer, here or in an animation nested in it) as the rough
     * preview. Default true.
     */
    lights?: boolean;
    /** Draw only the glowing layers, as strongly as they glow (the pass over the lights, inside nested animations). */
    glowOnly?: boolean; /** Draw only the pivots and bones (over a picture the WebGL renderer drew). */
    overlaysOnly?: boolean;
    /**
     * A canvas as big as the one drawn on, cleared, to draw a blended group or nested animation on before blending it
     * (the default makes and reuses its own). Without one, each layer inside is blended on its own.
     */
    offscreen?: (width: number, height: number) => OffscreenLayer | null;
    /** Blends every layer that has none of its own (an instance blended with no canvas to draw it on first). */
    blend?: AnimBlend;
    /** Draw only this layer (its place in `hierarchyOf`) and what is in it: one copy of an Afterimage. */
    subtree?: number;
    /**
     * Inside a blended or blurred layer drawn on a canvas of its own: the blurs here are left out, as the WebGL renderer
     * leaves them out (one surface a blended layer).
     */
    sharp?: boolean;
    /** The tint and flash of the nested animation this is (and of what it is in), over everything here. */
    tint?: Rgb;
    flash?: Flash;
}
/**
 * How big a picture or sprite is drawn: its own size, else the loaded picture's (one cell of a sheet, when it shows a
 * cell), else a small square. `picture` is the Sprite's frame now (its pose's), when known.
 */
export declare function drawnSize(node: AnimNode, loaded?: {
    width: number;
    height: number;
    sheet?: SpriteSheet | null;
}, picture?: SpritePicture): [number, number];
/** A stable color for an asset key, so the same part looks the same in every frame and run. */
export declare function placeholderColor(src: string): string;
/** Draws a pose, parents before children, in the order the document lists siblings. */
export declare function renderCanvas2D(ctx: Canvas2DLike, doc: AnimationDoc, pose: Pose, options?: RenderOptions): void;
