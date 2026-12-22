import { z } from 'zod';
/** Scene mood presets, taken from the prototype editors. */
export declare const TONE_MOODS: readonly ["dawn", "day", "dusk", "night", "storm", "dream"];
export declare const ToneMood: z.ZodEnum<{
    dawn: "dawn";
    day: "day";
    dusk: "dusk";
    night: "night";
    storm: "storm";
    dream: "dream";
}>;
export type ToneMood = z.infer<typeof ToneMood>;
/**
 * How a new background replaces the old one. `fade` is the cross-fade (the default, so older stories do not change),
 * `cut` swaps at once and `blur` dissolves through a soft focus. Only the background follows the style.
 */
export declare const BG_STYLES: readonly ["fade", "cut", "blur"];
export declare const BgStyleSchema: z.ZodEnum<{
    blur: "blur";
    cut: "cut";
    fade: "fade";
}>;
export type BgStyle = z.infer<typeof BgStyleSchema>;
/**
 * A stage operation changes what is on screen. The engine folds these over the steps to compute the
 * stage at any step, so save/load, skip and "preview from here" all work from one mechanism.
 * Things stay on stage until changed or removed.
 */
/** A brightness multiplier. 1 is the picture as drawn; the bounds keep a picture from going black or burning out. */
export declare const BRIGHTNESS_MIN = 0.25;
export declare const BRIGHTNESS_MAX = 2;
/**
 * A frame of the author's own size and shape for a shown object. `width` and `height` are shares of the stage's width
 * and height, so the frame can be any shape. `fit` is how the picture fills it: `contain` shows all of it (with empty
 * space where the shapes differ), `cover` fills the frame and crops what overflows, `stretch` squeezes or stretches the
 * picture to the frame's shape. `focus` is the part that stays in view (cover) or where the picture rests (contain).
 * Absent (older stories): the picture's own shape, sized by `pos.scale`, as if contained.
 */
export declare const ObjectFrameSchema: z.ZodObject<{
    fit: z.ZodEnum<{
        cover: "cover";
        contain: "contain";
        stretch: "stretch";
    }>;
    width: z.ZodNumber;
    height: z.ZodNumber;
    focus: z.ZodOptional<z.ZodEnum<{
        left: "left";
        center: "center";
        right: "right";
        "top-left": "top-left";
        top: "top";
        "top-right": "top-right";
        "bottom-left": "bottom-left";
        bottom: "bottom";
        "bottom-right": "bottom-right";
    }>>;
}, z.core.$strict>;
export type ObjectFrame = z.infer<typeof ObjectFrameSchema>;
/** How a shown object is dressed: a drop shadow, or a border like the dialog box's. Absent: plain. */
export declare const OBJECT_STYLES: readonly ["shadow", "border"];
export declare const ObjectStyleSchema: z.ZodEnum<{
    shadow: "shadow";
    border: "border";
}>;
export type ObjectStyle = z.infer<typeof ObjectStyleSchema>;
/**
 * Shared picture settings: brightness, contrast and saturation are multipliers (neutral 1). Temperature is relative
 * cool/warm color balance (neutral 0). Neutral values can be omitted. Alpha, borders and shadows are unchanged.
 */
export declare const OBJECT_ADJUST_RANGE: {
    readonly brightness: {
        readonly min: 0.25;
        readonly max: 2;
    };
    readonly contrast: {
        readonly min: 0.25;
        readonly max: 2;
    };
    readonly saturation: {
        readonly min: 0;
        readonly max: 2;
    };
    readonly temperature: {
        readonly min: -1;
        readonly max: 1;
    };
};
export declare const OBJECT_ADJUSTS: readonly ["brightness", "contrast", "saturation", "temperature"];
export type ObjectAdjustKey = (typeof OBJECT_ADJUSTS)[number];
export declare const ObjectAdjustSchema: z.ZodObject<{
    temperature: z.ZodOptional<z.ZodNumber>;
    brightness: z.ZodOptional<z.ZodNumber>;
    contrast: z.ZodOptional<z.ZodNumber>;
    saturation: z.ZodOptional<z.ZodNumber>;
}, z.core.$strict>;
export type ObjectAdjust = z.infer<typeof ObjectAdjustSchema>;
/** Shared image color controls. Object names remain aliases for existing consumers. */
export declare const ImageAdjustSchema: z.ZodObject<{
    temperature: z.ZodOptional<z.ZodNumber>;
    brightness: z.ZodOptional<z.ZodNumber>;
    contrast: z.ZodOptional<z.ZodNumber>;
    saturation: z.ZodOptional<z.ZodNumber>;
}, z.core.$strict>;
export type ImageAdjust = ObjectAdjust;
export type ImageAdjustKey = ObjectAdjustKey;
export declare const IMAGE_ADJUST_RANGE: {
    readonly brightness: {
        readonly min: 0.25;
        readonly max: 2;
    };
    readonly contrast: {
        readonly min: 0.25;
        readonly max: 2;
    };
    readonly saturation: {
        readonly min: 0;
        readonly max: 2;
    };
    readonly temperature: {
        readonly min: -1;
        readonly max: 1;
    };
};
export declare const IMAGE_ADJUSTS: readonly ["brightness", "contrast", "saturation", "temperature"];
export declare const StageOpSchema: z.ZodDiscriminatedUnion<[z.ZodObject<{
    op: z.ZodLiteral<"bg">;
    asset: z.ZodUnion<readonly [z.ZodString, z.ZodString]>;
    fadeMs: z.ZodOptional<z.ZodNumber>;
    style: z.ZodOptional<z.ZodEnum<{
        blur: "blur";
        cut: "cut";
        fade: "fade";
    }>>;
}, z.core.$strict>, z.ZodObject<{
    op: z.ZodLiteral<"music">;
    asset: z.ZodNullable<z.ZodUnion<readonly [z.ZodString, z.ZodString]>>;
    fadeMs: z.ZodOptional<z.ZodNumber>;
    volume: z.ZodOptional<z.ZodNumber>;
}, z.core.$strict>, z.ZodObject<{
    op: z.ZodLiteral<"sfx">;
    asset: z.ZodUnion<readonly [z.ZodString, z.ZodString]>;
    volume: z.ZodOptional<z.ZodNumber>;
}, z.core.$strict>, z.ZodObject<{
    op: z.ZodLiteral<"enter">;
    who: z.ZodString;
    slot: z.ZodOptional<z.ZodEnum<{
        "far-left": "far-left";
        left: "left";
        center: "center";
        right: "right";
        "far-right": "far-right";
    }>>;
    pos: z.ZodOptional<z.ZodObject<{
        x: z.ZodNumber;
        y: z.ZodNumber;
        scale: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>>;
    expr: z.ZodOptional<z.ZodString>;
    share: z.ZodOptional<z.ZodBoolean>;
    flip: z.ZodOptional<z.ZodBoolean>;
    layer: z.ZodOptional<z.ZodEnum<{
        back: "back";
        front: "front";
    }>>;
    animation: z.ZodOptional<z.ZodEnum<{
        cut: "cut";
        fade: "fade";
        slide: "slide";
    }>>;
    fadeMs: z.ZodOptional<z.ZodNumber>;
}, z.core.$strict>, z.ZodObject<{
    op: z.ZodLiteral<"exit">;
    who: z.ZodString;
    animation: z.ZodOptional<z.ZodEnum<{
        cut: "cut";
        fade: "fade";
        slide: "slide";
    }>>;
    fadeMs: z.ZodOptional<z.ZodNumber>;
}, z.core.$strict>, z.ZodObject<{
    op: z.ZodLiteral<"expr">;
    who: z.ZodString;
    expr: z.ZodString;
}, z.core.$strict>, z.ZodObject<{
    op: z.ZodLiteral<"show">;
    id: z.ZodString;
    asset: z.ZodUnion<readonly [z.ZodString, z.ZodString]>;
    slot: z.ZodOptional<z.ZodEnum<{
        "far-left": "far-left";
        left: "left";
        center: "center";
        right: "right";
        "far-right": "far-right";
    }>>;
    pos: z.ZodOptional<z.ZodObject<{
        x: z.ZodNumber;
        y: z.ZodNumber;
        scale: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>>;
    layer: z.ZodOptional<z.ZodEnum<{
        back: "back";
        front: "front";
    }>>;
    frame: z.ZodOptional<z.ZodObject<{
        fit: z.ZodEnum<{
            cover: "cover";
            contain: "contain";
            stretch: "stretch";
        }>;
        width: z.ZodNumber;
        height: z.ZodNumber;
        focus: z.ZodOptional<z.ZodEnum<{
            left: "left";
            center: "center";
            right: "right";
            "top-left": "top-left";
            top: "top";
            "top-right": "top-right";
            "bottom-left": "bottom-left";
            bottom: "bottom";
            "bottom-right": "bottom-right";
        }>>;
    }, z.core.$strict>>;
    style: z.ZodOptional<z.ZodEnum<{
        shadow: "shadow";
        border: "border";
    }>>;
    adjust: z.ZodOptional<z.ZodObject<{
        temperature: z.ZodOptional<z.ZodNumber>;
        brightness: z.ZodOptional<z.ZodNumber>;
        contrast: z.ZodOptional<z.ZodNumber>;
        saturation: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>>;
    flipX: z.ZodOptional<z.ZodLiteral<true>>;
    flipY: z.ZodOptional<z.ZodLiteral<true>>;
    fadeMs: z.ZodOptional<z.ZodNumber>;
}, z.core.$strict>, z.ZodObject<{
    op: z.ZodLiteral<"hide">;
    id: z.ZodString;
    fadeMs: z.ZodOptional<z.ZodNumber>;
}, z.core.$strict>, z.ZodObject<{
    durationMs: z.ZodOptional<z.ZodNumber>;
    intensity: z.ZodOptional<z.ZodNumber>;
    speed: z.ZodOptional<z.ZodNumber>;
    size: z.ZodOptional<z.ZodNumber>;
    op: z.ZodLiteral<"effect">;
    name: z.ZodEnum<{
        shake: "shake";
        "flash-white": "flash-white";
        "flash-red": "flash-red";
        zoom: "zoom";
        blur: "blur";
        glitch: "glitch";
        "fade-black": "fade-black";
        rain: "rain";
        snow: "snow";
        embers: "embers";
        "dream-glow": "dream-glow";
        "old-film": "old-film";
        vignette: "vignette";
    }>;
}, z.core.$strict>, z.ZodObject<{
    op: z.ZodLiteral<"tone">;
    mood: z.ZodEnum<{
        dawn: "dawn";
        day: "day";
        dusk: "dusk";
        night: "night";
        storm: "storm";
        dream: "dream";
    }>;
    fadeMs: z.ZodOptional<z.ZodNumber>;
}, z.core.$strict>, z.ZodObject<{
    op: z.ZodLiteral<"dim">;
    amount: z.ZodNumber;
}, z.core.$strict>, z.ZodObject<{
    op: z.ZodLiteral<"backdrop">;
    brightness: z.ZodOptional<z.ZodNumber>;
    blur: z.ZodOptional<z.ZodNumber>;
}, z.core.$strict>, z.ZodObject<{
    op: z.ZodLiteral<"light">;
    who: z.ZodString;
    brightness: z.ZodNumber;
    adjust: z.ZodOptional<z.ZodObject<{
        contrast: z.ZodOptional<z.ZodNumber>;
        saturation: z.ZodOptional<z.ZodNumber>;
        temperature: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>>;
}, z.core.$strict>, z.ZodObject<{
    op: z.ZodLiteral<"clear">;
    what: z.ZodEnum<{
        portraits: "portraits";
        objects: "objects";
        all: "all";
    }>;
    animation: z.ZodOptional<z.ZodEnum<{
        cut: "cut";
        fade: "fade";
        slide: "slide";
    }>>;
    when: z.ZodOptional<z.ZodEnum<{
        with: "with";
        before: "before";
    }>>;
}, z.core.$strict>], "op">;
export type StageOp = z.infer<typeof StageOpSchema>;
