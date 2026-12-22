import { z } from 'zod';
import { type ImageAdjust } from './stage';
/** Reusable image settings recipes. Applying a recipe copies its values; portraits never bind to preset IDs. */
export declare const LightingPresetSchema: z.ZodObject<{
    id: z.ZodString;
    name: z.ZodString;
    adjust: z.ZodObject<{
        temperature: z.ZodOptional<z.ZodNumber>;
        brightness: z.ZodOptional<z.ZodNumber>;
        contrast: z.ZodOptional<z.ZodNumber>;
        saturation: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
}, z.core.$strict>;
export type LightingPreset = z.infer<typeof LightingPresetSchema>;
export declare const BUILTIN_LIGHTING_PRESETS: readonly LightingPreset[];
export declare const MAX_LIGHTING_PRESETS = 50;
export declare const isBuiltinLightingPreset: (id: string) => boolean;
export declare const LightingPresetListSchema: z.ZodArray<z.ZodObject<{
    id: z.ZodString;
    name: z.ZodString;
    adjust: z.ZodObject<{
        temperature: z.ZodOptional<z.ZodNumber>;
        brightness: z.ZodOptional<z.ZodNumber>;
        contrast: z.ZodOptional<z.ZodNumber>;
        saturation: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
}, z.core.$strict>>;
export declare function lightingPresetOf(presets: readonly LightingPreset[] | undefined, id: string | undefined): LightingPreset;
/** Preset selection describes matching copied values, never a live link to a library entry. */
export declare function imageAdjustmentsEqual(a: ImageAdjust | undefined, b: ImageAdjust | undefined): boolean;
/** Copy values rather than a story-local ID, so a pasted preset is independent in its destination story. */
export declare const LightingPresetClipboardSchema: z.ZodObject<{
    format: z.ZodLiteral<"vortex-lighting-preset">;
    version: z.ZodLiteral<1>;
    name: z.ZodString;
    adjust: z.ZodObject<{
        temperature: z.ZodOptional<z.ZodNumber>;
        brightness: z.ZodOptional<z.ZodNumber>;
        contrast: z.ZodOptional<z.ZodNumber>;
        saturation: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>;
}, z.core.$strict>;
export declare function serializeLightingPreset(preset: LightingPreset): string;
export declare function parseLightingPreset(text: string): z.infer<typeof LightingPresetClipboardSchema> | null;
