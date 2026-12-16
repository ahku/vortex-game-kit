import { z } from 'zod';
/** One cel of a sliced sheet: its box on the picture, in whole pixels (left, top, width, height). */
export declare const SpriteSliceSchema: z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>;
export type SpriteSlice = z.infer<typeof SpriteSliceSchema>;
/** Placement defaults in the map's world units; absent height follows the source frame's aspect ratio. */
export declare const GraphicSizeSchema: z.ZodObject<{
    width: z.ZodNumber;
    height: z.ZodOptional<z.ZodNumber>;
}, z.core.$strict>;
export type GraphicSize = z.infer<typeof GraphicSizeSchema>;
/** Most cels a sliced sheet holds. */
export declare const MAX_SPRITE_SLICES = 256;
/**
 * Uniform cells, read left-to-right then top-to-bottom. Frame numbers are zero-based in storage.
 *
 * A sliced sheet lists its cels in `slices` instead (boxes of any size anywhere on the picture, for sheets that do not
 * divide into a grid). It keeps the grid fields in step, as one row of `slices.length` columns with no margin or
 * spacing, so code that counts cells as `columns * rows` still counts its cels; read a cel's box with
 * `spriteFrameRect` and its size with `spriteCell`. Its cels are parts, not frames: it is always `animated: false`
 * and shows the cel it is set to (a layer or a picture picks another), never playing by itself.
 */
export declare const SpriteSheetSchema: z.ZodObject<{
    columns: z.ZodNumber;
    rows: z.ZodNumber;
    margin: z.ZodNumber;
    spacing: z.ZodNumber;
    firstFrame: z.ZodNumber;
    frameCount: z.ZodNumber;
    fps: z.ZodNumber;
    playback: z.ZodEnum<{
        loop: "loop";
        once: "once";
        "ping-pong": "ping-pong";
    }>;
    randomStart: z.ZodOptional<z.ZodBoolean>;
    animated: z.ZodOptional<z.ZodBoolean>;
    slices: z.ZodOptional<z.ZodArray<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>>;
    sliceNames: z.ZodOptional<z.ZodArray<z.ZodString>>;
    sliceSizes: z.ZodOptional<z.ZodArray<z.ZodNullable<z.ZodObject<{
        width: z.ZodNumber;
        height: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>>>>;
}, z.core.$strict>;
export type SpriteSheet = z.infer<typeof SpriteSheetSchema>;
/** The grid fields of a sliced sheet, kept in step with its cels (frames that no longer exist are dropped). */
export declare function slicedSheet(sheet: SpriteSheet, slices: readonly SpriteSlice[], names?: readonly string[], sizes?: readonly (GraphicSize | null)[]): SpriteSheet;
/**
 * The size of a frame's cell: every cell of a grid is the same size; a sliced sheet's cels differ, so this is the size
 * of cel `frame` (left out: the sheet's first frame).
 */
export declare function spriteCell(sheet: SpriteSheet, width: number, height: number, frame?: number): {
    width: number;
    height: number;
} | null;
/** Rounded shared boundaries cover resized sheets without gaps; display size still uses the nominal cell. */
export declare function spriteFrameRect(sheet: SpriteSheet, width: number, height: number, frame: number): {
    x: number;
    y: number;
    width: number;
    height: number;
} | null;
/** Stable per-instance phase: the same id gives the same starting frame in every renderer. */
export declare function spriteStartOffset(sheet: Pick<SpriteSheet, 'randomStart' | 'frameCount'>, instanceId?: string): number;
/** Once holds its final frame; ping-pong does not repeat either endpoint. */
export declare function spriteFrame(sheet: SpriteSheet, elapsedMs: number, instanceId?: string): number;
/** Shared image presentation defaults; each game declares which of these fields it supports. */
export declare const GRAPHIC_BLEND_MODES: readonly ["source-over", "multiply", "screen", "overlay", "lighter", "darken", "lighten", "soft-light", "hard-light", "difference"];
export declare const GraphicAppearanceSchema: z.ZodObject<{
    opacity: z.ZodNumber;
    blendMode: z.ZodEnum<{
        overlay: "overlay";
        "source-over": "source-over";
        multiply: "multiply";
        screen: "screen";
        lighter: "lighter";
        darken: "darken";
        lighten: "lighten";
        "soft-light": "soft-light";
        "hard-light": "hard-light";
        difference: "difference";
    }>;
}, z.core.$strict>;
export type GraphicAppearance = z.infer<typeof GraphicAppearanceSchema>;
/** A cel's optional authoring name, independent of its crop or playback range. */
export declare const spriteSliceName: (sheet: SpriteSheet | null | undefined, cell: number) => string | undefined;
