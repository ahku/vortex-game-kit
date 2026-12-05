import { z } from 'zod';
/**
 * The light model maps and animations share (plans 027 and 035): an ambient light everywhere, point lights (a lamp, a
 * torch) and the sun or moon. Maps keep their lights as game-owned JSON, read by the Studio's `utils/mapLights.ts`;
 * animations keep theirs in the document, checked by these schemas. The rough preview's sums are here too, so a map
 * and an animation look alike lit.
 */
export type LightKind = 'point' | 'directional';
export interface Ambient {
    color: string;
    intensity: number;
}
interface LightBase {
    id: string;
    kind: LightKind;
    color: string;
    intensity: number;
    /** False when the author switched the light off; it stays stored. */
    enabled: boolean;
}
/** A lamp at a place, some height above the ground, that reaches `radius` units. */
export interface PointLight extends LightBase {
    kind: 'point';
    x: number;
    y: number;
    height: number;
    radius: number;
    /** How much its strength wavers, 0 (steady) to 1, like a fire; `flickerSpeed` is how fast (waves per second). */
    flicker: number;
    flickerSpeed: number;
}
/**
 * The sun or moon: parallel light. `angle` is the compass direction it comes from (0 is up, clockwise), `elevation`
 * how high it stands in the sky (90 is straight overhead).
 */
export interface DirectionalLight extends LightBase {
    kind: 'directional';
    angle: number;
    elevation: number;
}
export type Light = PointLight | DirectionalLight;
export declare const DEFAULT_AMBIENT: Ambient;
export declare const MAX_INTENSITY = 4;
export declare const MAX_LIGHTS = 64;
export declare const DEFAULT_FLICKER_SPEED = 2;
/** A new point light's reach and height, and a new sun's direction. */
export declare const POINT_DEFAULTS: {
    readonly radius: 200;
    readonly height: 40;
    readonly intensity: 1;
    readonly color: "#ffd9a0";
};
export declare const SUN_DEFAULTS: {
    readonly angle: 315;
    readonly elevation: 45;
    readonly intensity: 1;
    readonly color: "#fff4e0";
};
export declare const isColor: (v: unknown) => v is string;
export declare const LightColorSchema: z.ZodString;
/**
 * A color typed or pasted by hand as `#rrggbb`: "#ff9d14", "FF9D14" and "#f90" all work. Null when it is not a color.
 */
export declare function normalizeHex(text: string): string | null;
export declare const AmbientSchema: z.ZodObject<{
    color: z.ZodString;
    intensity: z.ZodNumber;
}, z.core.$strict>;
/** The sun or moon of an animation (a map lists its own among its lights). */
export declare const SunSchema: z.ZodObject<{
    enabled: z.ZodOptional<z.ZodBoolean>;
    color: z.ZodString;
    intensity: z.ZodNumber;
    angle: z.ZodNumber;
    elevation: z.ZodNumber;
}, z.core.$strict>;
export type Sun = z.infer<typeof SunSchema>;
export declare const hexRgb: (hex: string) => [number, number, number];
/** A color made `by` times as bright (clamped), as `rgba()`. */
export declare const scaledColor: (hex: string, by: number, alpha?: number) => string;
/**
 * The color everything is multiplied by before point lights: the ambient light, lifted by each sun (a low sun less),
 * as 0 to 255 per channel. The rough preview of a map and of an animation both start from it.
 */
export declare function previewBase(ambient: Ambient | readonly Ambient[], suns: readonly {
    color: string;
    intensity: number;
    elevation: number;
}[]): [number, number, number];
/**
 * The color stops of a point light's glow in the rough preview: full at its place, gone at its reach. `soft` (a map's
 * lights, a candle) fades early, `linear` evenly, `sharp` holds most of the way out (a stage light).
 */
export declare function previewGlowStops(color: string, intensity: number, falloff?: 'soft' | 'linear' | 'sharp'): [number, string][];
/** The kinds of light layer an animation has. */
export declare const LIGHT_KINDS: readonly ["ambient", "point", "spot", "directional"];
export type LightLayerKind = (typeof LIGHT_KINDS)[number];
/** What a light layer is when its fields are left out: a dim night ambient, a warm lamp, a pale sun. */
export declare const LIGHT_DEFAULTS: {
    readonly ambient: {
        readonly color: "#5a6a9a";
        readonly intensity: 0.35;
    };
    readonly point: {
        readonly color: "#ffd9a0";
        readonly intensity: 1;
        readonly radius: 200;
        readonly height: 40;
        readonly falloff: "soft";
    };
    readonly spot: {
        readonly color: "#fff2d6";
        readonly intensity: 1.5;
        readonly radius: 320;
        readonly height: 40;
        readonly falloff: "soft";
        readonly cone: 40;
        readonly softness: 0.3;
    };
    readonly directional: {
        readonly color: "#fff4e0";
        readonly intensity: 1;
        readonly elevation: 45;
    };
};
/** `#rrggbb` as one number (for a color track's keys), and back. */
export declare const colorToNumber: (hex: string) => number;
export declare const numberToColor: (n: number) => string;
/**
 * The color is dark (its perceived brightness, by the sRGB weights, under half): what is drawn on it, an icon on a
 * light's bulb, wants to be light.
 */
export declare function isDarkColor(hex: string): boolean;
export {};
