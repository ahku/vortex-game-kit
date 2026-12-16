import { z } from 'zod';
import type { FrameAnimationDoc } from './frameAnimationDoc';
/**
 * The Animation document (plan 035): a symbol with nodes, clips and states, kept as an asset. Names carry a `Doc`
 * or `Anim` prefix so they never collide with the Sequence `Animation` schema in sequence.ts.
 *
 * Time is in ms. Positions are pixels of the animation's own space. Angles are degrees.
 */
export declare const ANIMATION_DOC_FORMAT: "vortex-animation";
export declare const ANIMATION_DOC_VERSION: 1;
/** The Sequence easings plus `hold` (jump at the end of the segment). New names can be added without a version change. */
/**
 * How a segment between two keys is shaped. `in`, `out`, `inOut`: cubic. `hold`: stays until the next key. `back`:
 * goes a little past the next key and settles back; `bounce`: reaches it and bounces like a dropped ball; `elastic`:
 * springs past it and rings. New names can be added without a version change; a runtime that does not know one plays
 * it linear.
 */
export declare const AnimEasingSchema: z.ZodEnum<{
    out: "out";
    in: "in";
    back: "back";
    linear: "linear";
    inOut: "inOut";
    hold: "hold";
    bounce: "bounce";
    elastic: "elastic";
}>;
export type AnimEasing = z.infer<typeof AnimEasingSchema>;
export declare const ANIM_EASINGS: ("out" | "in" | "back" | "linear" | "inOut" | "hold" | "bounce" | "elastic")[];
/**
 * A custom curve for a segment, as CSS `cubic-bezier(x1, y1, x2, y2)`: the first handle shapes how it leaves this key,
 * the second how it reaches the next. x stays in 0 to 1 (time runs forward); y may go past 0 and 1 to overshoot. It
 * takes the place of `ease`.
 */
export declare const AnimCurveSchema: z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>;
export type AnimCurve = z.infer<typeof AnimCurveSchema>;
export declare const ANIM_TRACKS: readonly ["x", "y", "rotation", "scale", "scaleY", "opacity", "skew", "order", "intensity", "radius", "cone", "color", "facing", "blend", "trail", "blur", "motionBlur", "tint", "flash", "focus", "bloom", "shake", "progress", "visible", "rate"];
export type AnimTrackName = (typeof ANIM_TRACKS)[number];
/** A named part of a clip, `start` to `end` in ms of the clip (see `AnimClipSchema.ranges`). */
export declare const AnimRangeSchema: z.ZodObject<{
    name: z.ZodString;
    start: z.ZodNumber;
    end: z.ZodNumber;
}, z.core.$strict>;
export type AnimRange = z.infer<typeof AnimRangeSchema>;
export declare const AnimKeyframeSchema: z.ZodObject<{
    t: z.ZodNumber;
    value: z.ZodNumber;
    ease: z.ZodOptional<z.ZodEnum<{
        out: "out";
        in: "in";
        back: "back";
        linear: "linear";
        inOut: "inOut";
        hold: "hold";
        bounce: "bounce";
        elastic: "elastic";
    }>>;
    curve: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
}, z.core.$strict>;
export type AnimKeyframe = z.infer<typeof AnimKeyframeSchema>;
/**
 * A nested animation's State keys: from `t` on it plays the state named `state` of the animation inside, switching as a
 * game switches (the state's fade from the one before, its Then go to, each state from its own start). Held until the
 * next key. A key naming the state already playing lets it play on, unless it has `restart`: then that state starts
 * again from its beginning (an attack, then another), fading from itself over its blend.
 */
export declare const AnimStateKeySchema: z.ZodObject<{
    t: z.ZodNumber;
    state: z.ZodString;
    restart: z.ZodOptional<z.ZodLiteral<true>>;
}, z.core.$strict>;
export type AnimStateKey = z.infer<typeof AnimStateKeySchema>;
/**
 * A Sprite layer's Frame keys (plan 035, "Frame keys"): from `t` on the layer shows frame `frame` of what it plays (a
 * cell of its spritesheet counted from the sheet's first frame, or a place in its frame list). Without `play` the key
 * holds that frame, as the frame is set up and with no tween or crossfade toward the next, until the next key; with
 * `play` the layer jumps to that frame and plays on from there with the frames' own timing and its playback (Loop,
 * Once, Ping-pong), tweens and crossfades included. A key always cuts in; nothing blends across one. Before the first
 * key, and in a clip bar that began after the last key, the layer plays as it does with none. A frame past the last is
 * the last. A runtime that does not know them plays the layer as if it had none.
 */
export declare const AnimFrameKeySchema: z.ZodObject<{
    t: z.ZodNumber;
    frame: z.ZodNumber;
    play: z.ZodOptional<z.ZodLiteral<true>>;
}, z.core.$strict>;
export type AnimFrameKey = z.infer<typeof AnimFrameKeySchema>;
/** Sparse tracks of one node. A track adds to the node's rest value (x, y, rotation, skew) or multiplies it (scale, scaleY, opacity). */
export declare const AnimNodeTracksSchema: z.ZodObject<{
    x: z.ZodOptional<z.ZodArray<z.ZodObject<{
        t: z.ZodNumber;
        value: z.ZodNumber;
        ease: z.ZodOptional<z.ZodEnum<{
            out: "out";
            in: "in";
            back: "back";
            linear: "linear";
            inOut: "inOut";
            hold: "hold";
            bounce: "bounce";
            elastic: "elastic";
        }>>;
        curve: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
    }, z.core.$strict>>>;
    y: z.ZodOptional<z.ZodArray<z.ZodObject<{
        t: z.ZodNumber;
        value: z.ZodNumber;
        ease: z.ZodOptional<z.ZodEnum<{
            out: "out";
            in: "in";
            back: "back";
            linear: "linear";
            inOut: "inOut";
            hold: "hold";
            bounce: "bounce";
            elastic: "elastic";
        }>>;
        curve: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
    }, z.core.$strict>>>;
    rotation: z.ZodOptional<z.ZodArray<z.ZodObject<{
        t: z.ZodNumber;
        value: z.ZodNumber;
        ease: z.ZodOptional<z.ZodEnum<{
            out: "out";
            in: "in";
            back: "back";
            linear: "linear";
            inOut: "inOut";
            hold: "hold";
            bounce: "bounce";
            elastic: "elastic";
        }>>;
        curve: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
    }, z.core.$strict>>>;
    scale: z.ZodOptional<z.ZodArray<z.ZodObject<{
        t: z.ZodNumber;
        value: z.ZodNumber;
        ease: z.ZodOptional<z.ZodEnum<{
            out: "out";
            in: "in";
            back: "back";
            linear: "linear";
            inOut: "inOut";
            hold: "hold";
            bounce: "bounce";
            elastic: "elastic";
        }>>;
        curve: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
    }, z.core.$strict>>>;
    scaleY: z.ZodOptional<z.ZodArray<z.ZodObject<{
        t: z.ZodNumber;
        value: z.ZodNumber;
        ease: z.ZodOptional<z.ZodEnum<{
            out: "out";
            in: "in";
            back: "back";
            linear: "linear";
            inOut: "inOut";
            hold: "hold";
            bounce: "bounce";
            elastic: "elastic";
        }>>;
        curve: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
    }, z.core.$strict>>>;
    opacity: z.ZodOptional<z.ZodArray<z.ZodObject<{
        t: z.ZodNumber;
        value: z.ZodNumber;
        ease: z.ZodOptional<z.ZodEnum<{
            out: "out";
            in: "in";
            back: "back";
            linear: "linear";
            inOut: "inOut";
            hold: "hold";
            bounce: "bounce";
            elastic: "elastic";
        }>>;
        curve: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
    }, z.core.$strict>>>;
    skew: z.ZodOptional<z.ZodArray<z.ZodObject<{
        t: z.ZodNumber;
        value: z.ZodNumber;
        ease: z.ZodOptional<z.ZodEnum<{
            out: "out";
            in: "in";
            back: "back";
            linear: "linear";
            inOut: "inOut";
            hold: "hold";
            bounce: "bounce";
            elastic: "elastic";
        }>>;
        curve: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
    }, z.core.$strict>>>;
    order: z.ZodOptional<z.ZodArray<z.ZodObject<{
        t: z.ZodNumber;
        value: z.ZodNumber;
        ease: z.ZodOptional<z.ZodEnum<{
            out: "out";
            in: "in";
            back: "back";
            linear: "linear";
            inOut: "inOut";
            hold: "hold";
            bounce: "bounce";
            elastic: "elastic";
        }>>;
        curve: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
    }, z.core.$strict>>>;
    intensity: z.ZodOptional<z.ZodArray<z.ZodObject<{
        t: z.ZodNumber;
        value: z.ZodNumber;
        ease: z.ZodOptional<z.ZodEnum<{
            out: "out";
            in: "in";
            back: "back";
            linear: "linear";
            inOut: "inOut";
            hold: "hold";
            bounce: "bounce";
            elastic: "elastic";
        }>>;
        curve: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
    }, z.core.$strict>>>;
    radius: z.ZodOptional<z.ZodArray<z.ZodObject<{
        t: z.ZodNumber;
        value: z.ZodNumber;
        ease: z.ZodOptional<z.ZodEnum<{
            out: "out";
            in: "in";
            back: "back";
            linear: "linear";
            inOut: "inOut";
            hold: "hold";
            bounce: "bounce";
            elastic: "elastic";
        }>>;
        curve: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
    }, z.core.$strict>>>;
    cone: z.ZodOptional<z.ZodArray<z.ZodObject<{
        t: z.ZodNumber;
        value: z.ZodNumber;
        ease: z.ZodOptional<z.ZodEnum<{
            out: "out";
            in: "in";
            back: "back";
            linear: "linear";
            inOut: "inOut";
            hold: "hold";
            bounce: "bounce";
            elastic: "elastic";
        }>>;
        curve: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
    }, z.core.$strict>>>;
    color: z.ZodOptional<z.ZodArray<z.ZodObject<{
        t: z.ZodNumber;
        ease: z.ZodOptional<z.ZodEnum<{
            out: "out";
            in: "in";
            back: "back";
            linear: "linear";
            inOut: "inOut";
            hold: "hold";
            bounce: "bounce";
            elastic: "elastic";
        }>>;
        curve: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
        value: z.ZodNumber;
    }, z.core.$strict>>>;
    facing: z.ZodOptional<z.ZodArray<z.ZodObject<{
        t: z.ZodNumber;
        value: z.ZodNumber;
        ease: z.ZodOptional<z.ZodEnum<{
            out: "out";
            in: "in";
            back: "back";
            linear: "linear";
            inOut: "inOut";
            hold: "hold";
            bounce: "bounce";
            elastic: "elastic";
        }>>;
        curve: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
    }, z.core.$strict>>>;
    blend: z.ZodOptional<z.ZodArray<z.ZodObject<{
        t: z.ZodNumber;
        value: z.ZodNumber;
        ease: z.ZodOptional<z.ZodEnum<{
            out: "out";
            in: "in";
            back: "back";
            linear: "linear";
            inOut: "inOut";
            hold: "hold";
            bounce: "bounce";
            elastic: "elastic";
        }>>;
        curve: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
    }, z.core.$strict>>>;
    trail: z.ZodOptional<z.ZodArray<z.ZodObject<{
        t: z.ZodNumber;
        value: z.ZodNumber;
        ease: z.ZodOptional<z.ZodEnum<{
            out: "out";
            in: "in";
            back: "back";
            linear: "linear";
            inOut: "inOut";
            hold: "hold";
            bounce: "bounce";
            elastic: "elastic";
        }>>;
        curve: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
    }, z.core.$strict>>>;
    blur: z.ZodOptional<z.ZodArray<z.ZodObject<{
        t: z.ZodNumber;
        value: z.ZodNumber;
        ease: z.ZodOptional<z.ZodEnum<{
            out: "out";
            in: "in";
            back: "back";
            linear: "linear";
            inOut: "inOut";
            hold: "hold";
            bounce: "bounce";
            elastic: "elastic";
        }>>;
        curve: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
    }, z.core.$strict>>>;
    motionBlur: z.ZodOptional<z.ZodArray<z.ZodObject<{
        t: z.ZodNumber;
        value: z.ZodNumber;
        ease: z.ZodOptional<z.ZodEnum<{
            out: "out";
            in: "in";
            back: "back";
            linear: "linear";
            inOut: "inOut";
            hold: "hold";
            bounce: "bounce";
            elastic: "elastic";
        }>>;
        curve: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
    }, z.core.$strict>>>;
    tint: z.ZodOptional<z.ZodArray<z.ZodObject<{
        t: z.ZodNumber;
        ease: z.ZodOptional<z.ZodEnum<{
            out: "out";
            in: "in";
            back: "back";
            linear: "linear";
            inOut: "inOut";
            hold: "hold";
            bounce: "bounce";
            elastic: "elastic";
        }>>;
        curve: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
        value: z.ZodNumber;
    }, z.core.$strict>>>;
    flash: z.ZodOptional<z.ZodArray<z.ZodObject<{
        t: z.ZodNumber;
        value: z.ZodNumber;
        ease: z.ZodOptional<z.ZodEnum<{
            out: "out";
            in: "in";
            back: "back";
            linear: "linear";
            inOut: "inOut";
            hold: "hold";
            bounce: "bounce";
            elastic: "elastic";
        }>>;
        curve: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
    }, z.core.$strict>>>;
    focus: z.ZodOptional<z.ZodArray<z.ZodObject<{
        t: z.ZodNumber;
        value: z.ZodNumber;
        ease: z.ZodOptional<z.ZodEnum<{
            out: "out";
            in: "in";
            back: "back";
            linear: "linear";
            inOut: "inOut";
            hold: "hold";
            bounce: "bounce";
            elastic: "elastic";
        }>>;
        curve: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
    }, z.core.$strict>>>;
    bloom: z.ZodOptional<z.ZodArray<z.ZodObject<{
        t: z.ZodNumber;
        value: z.ZodNumber;
        ease: z.ZodOptional<z.ZodEnum<{
            out: "out";
            in: "in";
            back: "back";
            linear: "linear";
            inOut: "inOut";
            hold: "hold";
            bounce: "bounce";
            elastic: "elastic";
        }>>;
        curve: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
    }, z.core.$strict>>>;
    shake: z.ZodOptional<z.ZodArray<z.ZodObject<{
        t: z.ZodNumber;
        value: z.ZodNumber;
        ease: z.ZodOptional<z.ZodEnum<{
            out: "out";
            in: "in";
            back: "back";
            linear: "linear";
            inOut: "inOut";
            hold: "hold";
            bounce: "bounce";
            elastic: "elastic";
        }>>;
        curve: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
    }, z.core.$strict>>>;
    progress: z.ZodOptional<z.ZodArray<z.ZodObject<{
        t: z.ZodNumber;
        value: z.ZodNumber;
        ease: z.ZodOptional<z.ZodEnum<{
            out: "out";
            in: "in";
            back: "back";
            linear: "linear";
            inOut: "inOut";
            hold: "hold";
            bounce: "bounce";
            elastic: "elastic";
        }>>;
        curve: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
    }, z.core.$strict>>>;
    visible: z.ZodOptional<z.ZodArray<z.ZodObject<{
        t: z.ZodNumber;
        value: z.ZodNumber;
        ease: z.ZodOptional<z.ZodEnum<{
            out: "out";
            in: "in";
            back: "back";
            linear: "linear";
            inOut: "inOut";
            hold: "hold";
            bounce: "bounce";
            elastic: "elastic";
        }>>;
        curve: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
    }, z.core.$strict>>>;
    rate: z.ZodOptional<z.ZodArray<z.ZodObject<{
        t: z.ZodNumber;
        value: z.ZodNumber;
        ease: z.ZodOptional<z.ZodEnum<{
            out: "out";
            in: "in";
            back: "back";
            linear: "linear";
            inOut: "inOut";
            hold: "hold";
            bounce: "bounce";
            elastic: "elastic";
        }>>;
        curve: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
    }, z.core.$strict>>>;
    state: z.ZodOptional<z.ZodArray<z.ZodObject<{
        t: z.ZodNumber;
        state: z.ZodString;
        restart: z.ZodOptional<z.ZodLiteral<true>>;
    }, z.core.$strict>>>;
    frame: z.ZodOptional<z.ZodArray<z.ZodObject<{
        t: z.ZodNumber;
        frame: z.ZodNumber;
        play: z.ZodOptional<z.ZodLiteral<true>>;
    }, z.core.$strict>>>;
}, z.core.$strict>;
export type AnimNodeTracks = z.infer<typeof AnimNodeTracksSchema>;
/**
 * How a layer is blended with what is drawn under it (plan 035, "Effects"): `normal` paints over it; `add` adds its
 * light (glows, sparks, fire); `screen` lightens more softly (mist, light rays); `multiply` darkens (shadows, stains);
 * `lighten` keeps the lighter of the layer and what is under it, `darken` the darker, channel by channel. A group or nested animation draws what is inside it together first, then blends the result. New modes can be added
 * without a version change; a runtime that does not know one draws it Normal. A track keys a mode by its place here.
 */
export declare const ANIM_BLEND_MODES: readonly ["normal", "add", "screen", "multiply", "lighten", "darken", "overlay", "soft-light", "hard-light", "difference"];
export declare const AnimBlendSchema: z.ZodEnum<{
    add: "add";
    normal: "normal";
    overlay: "overlay";
    multiply: "multiply";
    screen: "screen";
    darken: "darken";
    lighten: "lighten";
    "soft-light": "soft-light";
    "hard-light": "hard-light";
    difference: "difference";
}>;
export type AnimBlend = z.infer<typeof AnimBlendSchema>;
/** At a Motion blur of 1, a layer is smeared over the distance it moved in this many ms. */
export declare const MOTION_BLUR_SHUTTER = 50;
/**
 * Behaviors (level 0): declarative, a pure function of time and parameters, so they scrub for free.
 * `sway` turns the node by `amount` degrees on a sine of `period` ms. Down a chain of swaying nodes each one lags the
 * one above by `lag` radians, so a tail or a row of leaves ripples. `amountParam` scales the amount by a parameter.
 */
/**
 * Behaviors: motion worked out as the animation plays, on top of its keys, in every clip and state, steered by
 * parameters a game sets (plan 035, "Behaviors and expressions"). Pure functions of time and parameters, so they scrub.
 * New kinds can be added without a version change; a runtime that does not know one skips it.
 */
export declare const AnimBehaviorSchema: z.ZodDiscriminatedUnion<[z.ZodObject<{
    type: z.ZodLiteral<"sway">;
    amount: z.ZodNumber;
    period: z.ZodNumber;
    lag: z.ZodOptional<z.ZodNumber>;
    phase: z.ZodOptional<z.ZodNumber>;
    amountParam: z.ZodOptional<z.ZodString>;
    push: z.ZodOptional<z.ZodNumber>;
}, z.core.$strict>, z.ZodObject<{
    type: z.ZodLiteral<"bob">;
    amount: z.ZodNumber;
    period: z.ZodNumber;
    tilt: z.ZodOptional<z.ZodNumber>;
    phase: z.ZodOptional<z.ZodNumber>;
}, z.core.$strict>, z.ZodObject<{
    type: z.ZodLiteral<"spin">;
    rate: z.ZodNumber;
    param: z.ZodOptional<z.ZodString>;
}, z.core.$strict>, z.ZodObject<{
    type: z.ZodLiteral<"flicker">;
    amount: z.ZodNumber;
    period: z.ZodNumber;
    noise: z.ZodOptional<z.ZodBoolean>;
    target: z.ZodOptional<z.ZodEnum<{
        scale: "scale";
        intensity: "intensity";
        opacity: "opacity";
    }>>;
}, z.core.$strict>, z.ZodObject<{
    type: z.ZodLiteral<"wave">;
    amount: z.ZodNumber;
    period: z.ZodNumber;
    waves: z.ZodOptional<z.ZodNumber>;
    pin: z.ZodOptional<z.ZodEnum<{
        left: "left";
        right: "right";
        top: "top";
        bottom: "bottom";
    }>>;
    phase: z.ZodOptional<z.ZodNumber>;
    amountParam: z.ZodOptional<z.ZodString>;
}, z.core.$strict>, z.ZodObject<{
    type: z.ZodLiteral<"scroll">;
    speedX: z.ZodNumber;
    speedY: z.ZodNumber;
    tile: z.ZodOptional<z.ZodEnum<{
        x: "x";
        y: "y";
        both: "both";
    }>>;
    param: z.ZodOptional<z.ZodString>;
}, z.core.$strict>, z.ZodObject<{
    type: z.ZodLiteral<"spring">;
    stiffness: z.ZodNumber;
    damping: z.ZodNumber;
    gravity: z.ZodOptional<z.ZodNumber>;
    air: z.ZodOptional<z.ZodNumber>;
    param: z.ZodOptional<z.ZodString>;
}, z.core.$strict>, z.ZodObject<{
    type: z.ZodLiteral<"trail">;
    count: z.ZodNumber;
    gap: z.ZodNumber;
    opacity: z.ZodNumber;
    fade: z.ZodOptional<z.ZodNumber>;
    tint: z.ZodOptional<z.ZodString>;
    blend: z.ZodOptional<z.ZodEnum<{
        add: "add";
        overlay: "overlay";
        multiply: "multiply";
        screen: "screen";
        darken: "darken";
        lighten: "lighten";
        "soft-light": "soft-light";
        "hard-light": "hard-light";
        difference: "difference";
    }>>;
}, z.core.$strict>, z.ZodObject<{
    type: z.ZodLiteral<"tiltShift">;
    focus: z.ZodNumber;
    band: z.ZodNumber;
    blur: z.ZodNumber;
}, z.core.$strict>, z.ZodObject<{
    type: z.ZodLiteral<"shake">;
    amount: z.ZodNumber;
    turn: z.ZodOptional<z.ZodNumber>;
    rate: z.ZodNumber;
}, z.core.$strict>, z.ZodObject<{
    type: z.ZodLiteral<"bloom">;
    threshold: z.ZodNumber;
    strength: z.ZodNumber;
    radius: z.ZodNumber;
}, z.core.$strict>], "type">;
export type AnimBehavior = z.infer<typeof AnimBehaviorSchema>;
/** Pixels a second of moving air for each unit of the `wind` parameter (-3 to 3: a gale at 3). */
export declare const WIND_SPEED = 100;
/** The parameter a behavior listens to, and the field that names it: a sway's wind, a spin's distance. */
/**
 * What a Scroll follows to move with the camera (plan 035, "The camera"): with a camera layer, its `speedX` and
 * `speedY` are shares of how far the camera has moved along x and y (-0.5: half as far, the other way). Not a parameter
 * a game sets; an animation without a camera may have a parameter of this name.
 */
export declare const CAMERA_PARAM = "camera";
export declare function behaviorParam(b: AnimBehavior): {
    id: string;
    field: 'amountParam' | 'param';
} | undefined;
/**
 * What a bone or anchor is in a body (plan 035): generators (the walk) find bones by role, whatever they are called, as
 * 3D rigs map their bones to a humanoid's roles. The names are the Human preset's (the Skeleton template's) ids; "-l" is
 * the left of the screen. Roles for other bodies (four legs, wings, a tail) can be added without a version change.
 */
export declare const BONE_ROLES: readonly ["root", "hips", "spine", "neck", "head", "shoulder-l", "arm-l", "forearm-l", "hand-l", "shoulder-r", "arm-r", "forearm-r", "hand-r", "hip-l", "thigh-l", "shin-l", "foot-l", "hip-r", "thigh-r", "shin-r", "foot-r"];
export declare const BoneRoleSchema: z.ZodEnum<{
    head: "head";
    root: "root";
    hips: "hips";
    spine: "spine";
    neck: "neck";
    "shoulder-l": "shoulder-l";
    "arm-l": "arm-l";
    "forearm-l": "forearm-l";
    "hand-l": "hand-l";
    "shoulder-r": "shoulder-r";
    "arm-r": "arm-r";
    "forearm-r": "forearm-r";
    "hand-r": "hand-r";
    "hip-l": "hip-l";
    "thigh-l": "thigh-l";
    "shin-l": "shin-l";
    "foot-l": "foot-l";
    "hip-r": "hip-r";
    "thigh-r": "thigh-r";
    "shin-r": "shin-r";
    "foot-r": "foot-r";
}>;
export type BoneRole = z.infer<typeof BoneRoleSchema>;
/**
 * A mesh over a picture: points as shares of the picture's width and height (0, 0 top left; 1, 1 bottom right; a little
 * past the edges is allowed), so a picture repainted at another size still fits, and triangles of three point indexes.
 * A picture with a mesh is drawn triangle by triangle, so it can bend where its points move.
 */
/**
 * A mesh bound to bones (weights): `bones` lists the bones it follows, and for each mesh point, in order, up to four
 * influences `[bone index, x, y, weight]`, where x, y is the point in that bone's own pixels when it was bound. A
 * bound point is where its bones carry it, the weights adding to 1. So turning the bones bends the picture.
 */
export declare const AnimMeshBindSchema: z.ZodObject<{
    bones: z.ZodArray<z.ZodString>;
    points: z.ZodArray<z.ZodArray<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>>;
}, z.core.$strict>;
export type AnimMeshBind = z.infer<typeof AnimMeshBindSchema>;
export declare const AnimMeshSchema: z.ZodObject<{
    points: z.ZodArray<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
    triangles: z.ZodArray<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
    bind: z.ZodOptional<z.ZodObject<{
        bones: z.ZodArray<z.ZodString>;
        points: z.ZodArray<z.ZodArray<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>>;
    }, z.core.$strict>>;
}, z.core.$strict>;
export type AnimMesh = z.infer<typeof AnimMeshSchema>;
/**
 * One frame of a Sprite: a picture, or one cell of a spritesheet (`cell`, counted from 0 across then down, as the
 * sheet's frames are; the sheet's grid is the asset's own). A picture that is not a sheet ignores `cell`.
 */
/**
 * A Sprite frame's motion (plan 035, "Sprite motion between frames"): where its art moves to, around the Sprite's own
 * origin (its pivot), whatever the picture's size, so pictures of different sizes lunge, turn and fade together. Kept
 * apart from the frame's alignment, which lines pictures up and never tweens. Left out: 0, 0, 0 degrees, 1, 1, solid.
 * The transform moves the art alone, as alignment does; `opacity` fades the layer as its own opacity does.
 */
export declare const AnimFrameMotionSchema: z.ZodObject<{
    x: z.ZodOptional<z.ZodNumber>;
    y: z.ZodOptional<z.ZodNumber>;
    rotation: z.ZodOptional<z.ZodNumber>;
    scaleX: z.ZodOptional<z.ZodNumber>;
    scaleY: z.ZodOptional<z.ZodNumber>;
    opacity: z.ZodOptional<z.ZodNumber>;
}, z.core.$strict>;
export type AnimFrameMotion = z.infer<typeof AnimFrameMotionSchema>;
export declare const AnimSpriteFrameSchema: z.ZodObject<{
    src: z.ZodUnion<readonly [z.ZodString, z.ZodString]>;
    cell: z.ZodOptional<z.ZodNumber>;
    duration: z.ZodNumber;
    x: z.ZodOptional<z.ZodNumber>;
    y: z.ZodOptional<z.ZodNumber>;
    scaleX: z.ZodOptional<z.ZodNumber>;
    scaleY: z.ZodOptional<z.ZodNumber>;
    motion: z.ZodOptional<z.ZodObject<{
        x: z.ZodOptional<z.ZodNumber>;
        y: z.ZodOptional<z.ZodNumber>;
        rotation: z.ZodOptional<z.ZodNumber>;
        scaleX: z.ZodOptional<z.ZodNumber>;
        scaleY: z.ZodOptional<z.ZodNumber>;
        opacity: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>>;
    tween: z.ZodOptional<z.ZodEnum<{
        out: "out";
        in: "in";
        back: "back";
        linear: "linear";
        inOut: "inOut";
        hold: "hold";
        bounce: "bounce";
        elastic: "elastic";
    }>>;
    curve: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
    crossfade: z.ZodOptional<z.ZodBoolean>;
    crossfadeDuration: z.ZodOptional<z.ZodNumber>;
    tint: z.ZodOptional<z.ZodString>;
    flash: z.ZodOptional<z.ZodNumber>;
    flashColor: z.ZodOptional<z.ZodString>;
}, z.core.$strict>;
export type AnimSpriteFrame = z.infer<typeof AnimSpriteFrameSchema>;
/** A sprite layer that draws cells of a spritesheet asset. What is set here overrides the asset's own setting. */
export declare const AnimSpriteSheetSchema: z.ZodObject<{
    src: z.ZodUnion<readonly [z.ZodString, z.ZodString]>;
    fps: z.ZodOptional<z.ZodNumber>;
    playback: z.ZodOptional<z.ZodEnum<{
        loop: "loop";
        once: "once";
        "ping-pong": "ping-pong";
    }>>;
    offset: z.ZodOptional<z.ZodNumber>;
    animated: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strict>;
export type AnimSpriteSheet = z.infer<typeof AnimSpriteSheetSchema>;
/** At most this many particles alive in one emitter: its rate times its longest lifetime, or its bursts, stay under it. */
export declare const MAX_PARTICLES = 256;
/** At most this many colors in an emitter's mix. */
export declare const MAX_PARTICLE_COLORS = 8;
/**
 * The built-in particle shapes: a hard `circle`, a `glow` (a soft dot fading out to its edge, for sparks and light),
 * `square`, `diamond`, `hexagon` and a five-pointed `star`.
 */
export declare const PARTICLE_FORMS: readonly ["glow", "circle", "square", "diamond", "hexagon", "star"];
export type ParticleForm = (typeof PARTICLE_FORMS)[number];
/**
 * How many particles of an emitter can be alive at once: its rate times its longest lifetime, or its burst times the
 * bursts that overlap. Left without a rate or a burst: none.
 */
export declare function emitterCapacity(e: {
    rate?: number | undefined;
    burst?: number | undefined;
    every?: number | undefined;
    lifetime: number;
    lifetimeSpread?: number | undefined;
}): number;
/** Most points a path may have. */
export declare const MAX_PATH_POINTS = 64;
/** Most points a Bezier shape may have. */
export declare const MAX_SHAPE_POINTS = 64;
/**
 * One point of a Bezier shape (plan 035, "Shapes for masks"), as a share of the layer's size (0, 0 its top left, 1, 1 its
 * bottom right; a little past is fine), so resizing the layer stretches the shape. `in` and `out` are the handles that
 * shape the curve arriving at and leaving the point, as a distance from it in the same units; left out, none (a corner).
 */
export declare const ShapePointSchema: z.ZodObject<{
    x: z.ZodNumber;
    y: z.ZodNumber;
    in: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
    out: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
    smooth: z.ZodOptional<z.ZodLiteral<true>>;
}, z.core.$strict>;
export type ShapePoint = z.infer<typeof ShapePointSchema>;
/** What a shape layer draws, inside its box (its `size`). */
export declare const ShapeFormSchema: z.ZodDiscriminatedUnion<[z.ZodObject<{
    kind: z.ZodLiteral<"rect">;
    radius: z.ZodOptional<z.ZodNumber>;
}, z.core.$strict>, z.ZodObject<{
    kind: z.ZodLiteral<"ellipse">;
}, z.core.$strict>, z.ZodObject<{
    kind: z.ZodLiteral<"bezier">;
    points: z.ZodArray<z.ZodObject<{
        x: z.ZodNumber;
        y: z.ZodNumber;
        in: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
        out: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
        smooth: z.ZodOptional<z.ZodLiteral<true>>;
    }, z.core.$strict>>;
    closed: z.ZodOptional<z.ZodLiteral<true>>;
}, z.core.$strict>], "kind">;
export type ShapeForm = z.infer<typeof ShapeFormSchema>;
export declare const AnimNodeSchema: z.ZodDiscriminatedUnion<[z.ZodObject<{
    origin: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
    blend: z.ZodOptional<z.ZodEnum<{
        add: "add";
        overlay: "overlay";
        multiply: "multiply";
        screen: "screen";
        darken: "darken";
        lighten: "lighten";
        "soft-light": "soft-light";
        "hard-light": "hard-light";
        difference: "difference";
    }>>;
    blur: z.ZodOptional<z.ZodNumber>;
    motionBlur: z.ZodOptional<z.ZodNumber>;
    tint: z.ZodOptional<z.ZodString>;
    flash: z.ZodOptional<z.ZodNumber>;
    flashColor: z.ZodOptional<z.ZodString>;
    mask: z.ZodOptional<z.ZodLiteral<true>>;
    type: z.ZodLiteral<"group">;
    id: z.ZodString;
    parent: z.ZodOptional<z.ZodString>;
    x: z.ZodOptional<z.ZodNumber>;
    y: z.ZodOptional<z.ZodNumber>;
    rotation: z.ZodOptional<z.ZodNumber>;
    scale: z.ZodOptional<z.ZodNumber>;
    scaleY: z.ZodOptional<z.ZodNumber>;
    pivot: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
    size: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
    opacity: z.ZodOptional<z.ZodNumber>;
    label: z.ZodOptional<z.ZodString>;
    drawRank: z.ZodOptional<z.ZodNumber>;
    autoName: z.ZodOptional<z.ZodBoolean>;
    locked: z.ZodOptional<z.ZodBoolean>;
    hidden: z.ZodOptional<z.ZodBoolean>;
    behaviors: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
        type: z.ZodLiteral<"sway">;
        amount: z.ZodNumber;
        period: z.ZodNumber;
        lag: z.ZodOptional<z.ZodNumber>;
        phase: z.ZodOptional<z.ZodNumber>;
        amountParam: z.ZodOptional<z.ZodString>;
        push: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"bob">;
        amount: z.ZodNumber;
        period: z.ZodNumber;
        tilt: z.ZodOptional<z.ZodNumber>;
        phase: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"spin">;
        rate: z.ZodNumber;
        param: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"flicker">;
        amount: z.ZodNumber;
        period: z.ZodNumber;
        noise: z.ZodOptional<z.ZodBoolean>;
        target: z.ZodOptional<z.ZodEnum<{
            scale: "scale";
            intensity: "intensity";
            opacity: "opacity";
        }>>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"wave">;
        amount: z.ZodNumber;
        period: z.ZodNumber;
        waves: z.ZodOptional<z.ZodNumber>;
        pin: z.ZodOptional<z.ZodEnum<{
            left: "left";
            right: "right";
            top: "top";
            bottom: "bottom";
        }>>;
        phase: z.ZodOptional<z.ZodNumber>;
        amountParam: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"scroll">;
        speedX: z.ZodNumber;
        speedY: z.ZodNumber;
        tile: z.ZodOptional<z.ZodEnum<{
            x: "x";
            y: "y";
            both: "both";
        }>>;
        param: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"spring">;
        stiffness: z.ZodNumber;
        damping: z.ZodNumber;
        gravity: z.ZodOptional<z.ZodNumber>;
        air: z.ZodOptional<z.ZodNumber>;
        param: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"trail">;
        count: z.ZodNumber;
        gap: z.ZodNumber;
        opacity: z.ZodNumber;
        fade: z.ZodOptional<z.ZodNumber>;
        tint: z.ZodOptional<z.ZodString>;
        blend: z.ZodOptional<z.ZodEnum<{
            add: "add";
            overlay: "overlay";
            multiply: "multiply";
            screen: "screen";
            darken: "darken";
            lighten: "lighten";
            "soft-light": "soft-light";
            "hard-light": "hard-light";
            difference: "difference";
        }>>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"tiltShift">;
        focus: z.ZodNumber;
        band: z.ZodNumber;
        blur: z.ZodNumber;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"shake">;
        amount: z.ZodNumber;
        turn: z.ZodOptional<z.ZodNumber>;
        rate: z.ZodNumber;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"bloom">;
        threshold: z.ZodNumber;
        strength: z.ZodNumber;
        radius: z.ZodNumber;
    }, z.core.$strict>], "type">>>;
    emissive: z.ZodOptional<z.ZodNumber>;
}, z.core.$strict>, z.ZodObject<{
    type: z.ZodLiteral<"anchor">;
    role: z.ZodOptional<z.ZodEnum<{
        head: "head";
        root: "root";
        hips: "hips";
        spine: "spine";
        neck: "neck";
        "shoulder-l": "shoulder-l";
        "arm-l": "arm-l";
        "forearm-l": "forearm-l";
        "hand-l": "hand-l";
        "shoulder-r": "shoulder-r";
        "arm-r": "arm-r";
        "forearm-r": "forearm-r";
        "hand-r": "hand-r";
        "hip-l": "hip-l";
        "thigh-l": "thigh-l";
        "shin-l": "shin-l";
        "foot-l": "foot-l";
        "hip-r": "hip-r";
        "thigh-r": "thigh-r";
        "shin-r": "shin-r";
        "foot-r": "foot-r";
    }>>;
    id: z.ZodString;
    parent: z.ZodOptional<z.ZodString>;
    x: z.ZodOptional<z.ZodNumber>;
    y: z.ZodOptional<z.ZodNumber>;
    rotation: z.ZodOptional<z.ZodNumber>;
    scale: z.ZodOptional<z.ZodNumber>;
    scaleY: z.ZodOptional<z.ZodNumber>;
    pivot: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
    size: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
    opacity: z.ZodOptional<z.ZodNumber>;
    label: z.ZodOptional<z.ZodString>;
    drawRank: z.ZodOptional<z.ZodNumber>;
    autoName: z.ZodOptional<z.ZodBoolean>;
    locked: z.ZodOptional<z.ZodBoolean>;
    hidden: z.ZodOptional<z.ZodBoolean>;
    behaviors: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
        type: z.ZodLiteral<"sway">;
        amount: z.ZodNumber;
        period: z.ZodNumber;
        lag: z.ZodOptional<z.ZodNumber>;
        phase: z.ZodOptional<z.ZodNumber>;
        amountParam: z.ZodOptional<z.ZodString>;
        push: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"bob">;
        amount: z.ZodNumber;
        period: z.ZodNumber;
        tilt: z.ZodOptional<z.ZodNumber>;
        phase: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"spin">;
        rate: z.ZodNumber;
        param: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"flicker">;
        amount: z.ZodNumber;
        period: z.ZodNumber;
        noise: z.ZodOptional<z.ZodBoolean>;
        target: z.ZodOptional<z.ZodEnum<{
            scale: "scale";
            intensity: "intensity";
            opacity: "opacity";
        }>>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"wave">;
        amount: z.ZodNumber;
        period: z.ZodNumber;
        waves: z.ZodOptional<z.ZodNumber>;
        pin: z.ZodOptional<z.ZodEnum<{
            left: "left";
            right: "right";
            top: "top";
            bottom: "bottom";
        }>>;
        phase: z.ZodOptional<z.ZodNumber>;
        amountParam: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"scroll">;
        speedX: z.ZodNumber;
        speedY: z.ZodNumber;
        tile: z.ZodOptional<z.ZodEnum<{
            x: "x";
            y: "y";
            both: "both";
        }>>;
        param: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"spring">;
        stiffness: z.ZodNumber;
        damping: z.ZodNumber;
        gravity: z.ZodOptional<z.ZodNumber>;
        air: z.ZodOptional<z.ZodNumber>;
        param: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"trail">;
        count: z.ZodNumber;
        gap: z.ZodNumber;
        opacity: z.ZodNumber;
        fade: z.ZodOptional<z.ZodNumber>;
        tint: z.ZodOptional<z.ZodString>;
        blend: z.ZodOptional<z.ZodEnum<{
            add: "add";
            overlay: "overlay";
            multiply: "multiply";
            screen: "screen";
            darken: "darken";
            lighten: "lighten";
            "soft-light": "soft-light";
            "hard-light": "hard-light";
            difference: "difference";
        }>>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"tiltShift">;
        focus: z.ZodNumber;
        band: z.ZodNumber;
        blur: z.ZodNumber;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"shake">;
        amount: z.ZodNumber;
        turn: z.ZodOptional<z.ZodNumber>;
        rate: z.ZodNumber;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"bloom">;
        threshold: z.ZodNumber;
        strength: z.ZodNumber;
        radius: z.ZodNumber;
    }, z.core.$strict>], "type">>>;
    emissive: z.ZodOptional<z.ZodNumber>;
}, z.core.$strict>, z.ZodObject<{
    type: z.ZodLiteral<"bone">;
    length: z.ZodNumber;
    color: z.ZodOptional<z.ZodString>;
    role: z.ZodOptional<z.ZodEnum<{
        head: "head";
        root: "root";
        hips: "hips";
        spine: "spine";
        neck: "neck";
        "shoulder-l": "shoulder-l";
        "arm-l": "arm-l";
        "forearm-l": "forearm-l";
        "hand-l": "hand-l";
        "shoulder-r": "shoulder-r";
        "arm-r": "arm-r";
        "forearm-r": "forearm-r";
        "hand-r": "hand-r";
        "hip-l": "hip-l";
        "thigh-l": "thigh-l";
        "shin-l": "shin-l";
        "foot-l": "foot-l";
        "hip-r": "hip-r";
        "thigh-r": "thigh-r";
        "shin-r": "shin-r";
        "foot-r": "foot-r";
    }>>;
    id: z.ZodString;
    parent: z.ZodOptional<z.ZodString>;
    x: z.ZodOptional<z.ZodNumber>;
    y: z.ZodOptional<z.ZodNumber>;
    rotation: z.ZodOptional<z.ZodNumber>;
    scale: z.ZodOptional<z.ZodNumber>;
    scaleY: z.ZodOptional<z.ZodNumber>;
    pivot: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
    size: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
    opacity: z.ZodOptional<z.ZodNumber>;
    label: z.ZodOptional<z.ZodString>;
    drawRank: z.ZodOptional<z.ZodNumber>;
    autoName: z.ZodOptional<z.ZodBoolean>;
    locked: z.ZodOptional<z.ZodBoolean>;
    hidden: z.ZodOptional<z.ZodBoolean>;
    behaviors: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
        type: z.ZodLiteral<"sway">;
        amount: z.ZodNumber;
        period: z.ZodNumber;
        lag: z.ZodOptional<z.ZodNumber>;
        phase: z.ZodOptional<z.ZodNumber>;
        amountParam: z.ZodOptional<z.ZodString>;
        push: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"bob">;
        amount: z.ZodNumber;
        period: z.ZodNumber;
        tilt: z.ZodOptional<z.ZodNumber>;
        phase: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"spin">;
        rate: z.ZodNumber;
        param: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"flicker">;
        amount: z.ZodNumber;
        period: z.ZodNumber;
        noise: z.ZodOptional<z.ZodBoolean>;
        target: z.ZodOptional<z.ZodEnum<{
            scale: "scale";
            intensity: "intensity";
            opacity: "opacity";
        }>>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"wave">;
        amount: z.ZodNumber;
        period: z.ZodNumber;
        waves: z.ZodOptional<z.ZodNumber>;
        pin: z.ZodOptional<z.ZodEnum<{
            left: "left";
            right: "right";
            top: "top";
            bottom: "bottom";
        }>>;
        phase: z.ZodOptional<z.ZodNumber>;
        amountParam: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"scroll">;
        speedX: z.ZodNumber;
        speedY: z.ZodNumber;
        tile: z.ZodOptional<z.ZodEnum<{
            x: "x";
            y: "y";
            both: "both";
        }>>;
        param: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"spring">;
        stiffness: z.ZodNumber;
        damping: z.ZodNumber;
        gravity: z.ZodOptional<z.ZodNumber>;
        air: z.ZodOptional<z.ZodNumber>;
        param: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"trail">;
        count: z.ZodNumber;
        gap: z.ZodNumber;
        opacity: z.ZodNumber;
        fade: z.ZodOptional<z.ZodNumber>;
        tint: z.ZodOptional<z.ZodString>;
        blend: z.ZodOptional<z.ZodEnum<{
            add: "add";
            overlay: "overlay";
            multiply: "multiply";
            screen: "screen";
            darken: "darken";
            lighten: "lighten";
            "soft-light": "soft-light";
            "hard-light": "hard-light";
            difference: "difference";
        }>>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"tiltShift">;
        focus: z.ZodNumber;
        band: z.ZodNumber;
        blur: z.ZodNumber;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"shake">;
        amount: z.ZodNumber;
        turn: z.ZodOptional<z.ZodNumber>;
        rate: z.ZodNumber;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"bloom">;
        threshold: z.ZodNumber;
        strength: z.ZodNumber;
        radius: z.ZodNumber;
    }, z.core.$strict>], "type">>>;
    emissive: z.ZodOptional<z.ZodNumber>;
}, z.core.$strict>, z.ZodObject<{
    src: z.ZodUnion<readonly [z.ZodString, z.ZodString]>;
    clip: z.ZodOptional<z.ZodString>;
    phase: z.ZodOptional<z.ZodNumber>;
    wear: z.ZodOptional<z.ZodArray<z.ZodString>>;
    facing: z.ZodOptional<z.ZodEnum<{
        left: "left";
        right: "right";
    }>>;
    start: z.ZodOptional<z.ZodNumber>;
    beforeStart: z.ZodOptional<z.ZodEnum<{
        hidden: "hidden";
        first: "first";
    }>>;
    repeat: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodLiteral<"forever">]>>;
    speed: z.ZodOptional<z.ZodNumber>;
    blend: z.ZodOptional<z.ZodEnum<{
        add: "add";
        overlay: "overlay";
        multiply: "multiply";
        screen: "screen";
        darken: "darken";
        lighten: "lighten";
        "soft-light": "soft-light";
        "hard-light": "hard-light";
        difference: "difference";
    }>>;
    blur: z.ZodOptional<z.ZodNumber>;
    motionBlur: z.ZodOptional<z.ZodNumber>;
    tint: z.ZodOptional<z.ZodString>;
    flash: z.ZodOptional<z.ZodNumber>;
    flashColor: z.ZodOptional<z.ZodString>;
    mask: z.ZodOptional<z.ZodLiteral<true>>;
    type: z.ZodLiteral<"instance">;
    id: z.ZodString;
    parent: z.ZodOptional<z.ZodString>;
    x: z.ZodOptional<z.ZodNumber>;
    y: z.ZodOptional<z.ZodNumber>;
    rotation: z.ZodOptional<z.ZodNumber>;
    scale: z.ZodOptional<z.ZodNumber>;
    scaleY: z.ZodOptional<z.ZodNumber>;
    pivot: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
    size: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
    opacity: z.ZodOptional<z.ZodNumber>;
    label: z.ZodOptional<z.ZodString>;
    drawRank: z.ZodOptional<z.ZodNumber>;
    autoName: z.ZodOptional<z.ZodBoolean>;
    locked: z.ZodOptional<z.ZodBoolean>;
    hidden: z.ZodOptional<z.ZodBoolean>;
    behaviors: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
        type: z.ZodLiteral<"sway">;
        amount: z.ZodNumber;
        period: z.ZodNumber;
        lag: z.ZodOptional<z.ZodNumber>;
        phase: z.ZodOptional<z.ZodNumber>;
        amountParam: z.ZodOptional<z.ZodString>;
        push: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"bob">;
        amount: z.ZodNumber;
        period: z.ZodNumber;
        tilt: z.ZodOptional<z.ZodNumber>;
        phase: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"spin">;
        rate: z.ZodNumber;
        param: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"flicker">;
        amount: z.ZodNumber;
        period: z.ZodNumber;
        noise: z.ZodOptional<z.ZodBoolean>;
        target: z.ZodOptional<z.ZodEnum<{
            scale: "scale";
            intensity: "intensity";
            opacity: "opacity";
        }>>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"wave">;
        amount: z.ZodNumber;
        period: z.ZodNumber;
        waves: z.ZodOptional<z.ZodNumber>;
        pin: z.ZodOptional<z.ZodEnum<{
            left: "left";
            right: "right";
            top: "top";
            bottom: "bottom";
        }>>;
        phase: z.ZodOptional<z.ZodNumber>;
        amountParam: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"scroll">;
        speedX: z.ZodNumber;
        speedY: z.ZodNumber;
        tile: z.ZodOptional<z.ZodEnum<{
            x: "x";
            y: "y";
            both: "both";
        }>>;
        param: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"spring">;
        stiffness: z.ZodNumber;
        damping: z.ZodNumber;
        gravity: z.ZodOptional<z.ZodNumber>;
        air: z.ZodOptional<z.ZodNumber>;
        param: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"trail">;
        count: z.ZodNumber;
        gap: z.ZodNumber;
        opacity: z.ZodNumber;
        fade: z.ZodOptional<z.ZodNumber>;
        tint: z.ZodOptional<z.ZodString>;
        blend: z.ZodOptional<z.ZodEnum<{
            add: "add";
            overlay: "overlay";
            multiply: "multiply";
            screen: "screen";
            darken: "darken";
            lighten: "lighten";
            "soft-light": "soft-light";
            "hard-light": "hard-light";
            difference: "difference";
        }>>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"tiltShift">;
        focus: z.ZodNumber;
        band: z.ZodNumber;
        blur: z.ZodNumber;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"shake">;
        amount: z.ZodNumber;
        turn: z.ZodOptional<z.ZodNumber>;
        rate: z.ZodNumber;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"bloom">;
        threshold: z.ZodNumber;
        strength: z.ZodNumber;
        radius: z.ZodNumber;
    }, z.core.$strict>], "type">>>;
    emissive: z.ZodOptional<z.ZodNumber>;
}, z.core.$strict>, z.ZodObject<{
    src: z.ZodUnion<readonly [z.ZodString, z.ZodString]>;
    slot: z.ZodOptional<z.ZodString>;
    mesh: z.ZodOptional<z.ZodObject<{
        points: z.ZodArray<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
        triangles: z.ZodArray<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
        bind: z.ZodOptional<z.ZodObject<{
            bones: z.ZodArray<z.ZodString>;
            points: z.ZodArray<z.ZodArray<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>>;
        }, z.core.$strict>>;
    }, z.core.$strict>>;
    blend: z.ZodOptional<z.ZodEnum<{
        add: "add";
        overlay: "overlay";
        multiply: "multiply";
        screen: "screen";
        darken: "darken";
        lighten: "lighten";
        "soft-light": "soft-light";
        "hard-light": "hard-light";
        difference: "difference";
    }>>;
    blur: z.ZodOptional<z.ZodNumber>;
    motionBlur: z.ZodOptional<z.ZodNumber>;
    tint: z.ZodOptional<z.ZodString>;
    flash: z.ZodOptional<z.ZodNumber>;
    flashColor: z.ZodOptional<z.ZodString>;
    mask: z.ZodOptional<z.ZodLiteral<true>>;
    type: z.ZodLiteral<"image">;
    id: z.ZodString;
    parent: z.ZodOptional<z.ZodString>;
    x: z.ZodOptional<z.ZodNumber>;
    y: z.ZodOptional<z.ZodNumber>;
    rotation: z.ZodOptional<z.ZodNumber>;
    scale: z.ZodOptional<z.ZodNumber>;
    scaleY: z.ZodOptional<z.ZodNumber>;
    pivot: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
    size: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
    opacity: z.ZodOptional<z.ZodNumber>;
    label: z.ZodOptional<z.ZodString>;
    drawRank: z.ZodOptional<z.ZodNumber>;
    autoName: z.ZodOptional<z.ZodBoolean>;
    locked: z.ZodOptional<z.ZodBoolean>;
    hidden: z.ZodOptional<z.ZodBoolean>;
    behaviors: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
        type: z.ZodLiteral<"sway">;
        amount: z.ZodNumber;
        period: z.ZodNumber;
        lag: z.ZodOptional<z.ZodNumber>;
        phase: z.ZodOptional<z.ZodNumber>;
        amountParam: z.ZodOptional<z.ZodString>;
        push: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"bob">;
        amount: z.ZodNumber;
        period: z.ZodNumber;
        tilt: z.ZodOptional<z.ZodNumber>;
        phase: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"spin">;
        rate: z.ZodNumber;
        param: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"flicker">;
        amount: z.ZodNumber;
        period: z.ZodNumber;
        noise: z.ZodOptional<z.ZodBoolean>;
        target: z.ZodOptional<z.ZodEnum<{
            scale: "scale";
            intensity: "intensity";
            opacity: "opacity";
        }>>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"wave">;
        amount: z.ZodNumber;
        period: z.ZodNumber;
        waves: z.ZodOptional<z.ZodNumber>;
        pin: z.ZodOptional<z.ZodEnum<{
            left: "left";
            right: "right";
            top: "top";
            bottom: "bottom";
        }>>;
        phase: z.ZodOptional<z.ZodNumber>;
        amountParam: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"scroll">;
        speedX: z.ZodNumber;
        speedY: z.ZodNumber;
        tile: z.ZodOptional<z.ZodEnum<{
            x: "x";
            y: "y";
            both: "both";
        }>>;
        param: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"spring">;
        stiffness: z.ZodNumber;
        damping: z.ZodNumber;
        gravity: z.ZodOptional<z.ZodNumber>;
        air: z.ZodOptional<z.ZodNumber>;
        param: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"trail">;
        count: z.ZodNumber;
        gap: z.ZodNumber;
        opacity: z.ZodNumber;
        fade: z.ZodOptional<z.ZodNumber>;
        tint: z.ZodOptional<z.ZodString>;
        blend: z.ZodOptional<z.ZodEnum<{
            add: "add";
            overlay: "overlay";
            multiply: "multiply";
            screen: "screen";
            darken: "darken";
            lighten: "lighten";
            "soft-light": "soft-light";
            "hard-light": "hard-light";
            difference: "difference";
        }>>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"tiltShift">;
        focus: z.ZodNumber;
        band: z.ZodNumber;
        blur: z.ZodNumber;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"shake">;
        amount: z.ZodNumber;
        turn: z.ZodOptional<z.ZodNumber>;
        rate: z.ZodNumber;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"bloom">;
        threshold: z.ZodNumber;
        strength: z.ZodNumber;
        radius: z.ZodNumber;
    }, z.core.$strict>], "type">>>;
    emissive: z.ZodOptional<z.ZodNumber>;
}, z.core.$strict>, z.ZodObject<{
    form: z.ZodDiscriminatedUnion<[z.ZodObject<{
        kind: z.ZodLiteral<"rect">;
        radius: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>, z.ZodObject<{
        kind: z.ZodLiteral<"ellipse">;
    }, z.core.$strict>, z.ZodObject<{
        kind: z.ZodLiteral<"bezier">;
        points: z.ZodArray<z.ZodObject<{
            x: z.ZodNumber;
            y: z.ZodNumber;
            in: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
            out: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
            smooth: z.ZodOptional<z.ZodLiteral<true>>;
        }, z.core.$strict>>;
        closed: z.ZodOptional<z.ZodLiteral<true>>;
    }, z.core.$strict>], "kind">;
    fill: z.ZodOptional<z.ZodString>;
    blend: z.ZodOptional<z.ZodEnum<{
        add: "add";
        overlay: "overlay";
        multiply: "multiply";
        screen: "screen";
        darken: "darken";
        lighten: "lighten";
        "soft-light": "soft-light";
        "hard-light": "hard-light";
        difference: "difference";
    }>>;
    blur: z.ZodOptional<z.ZodNumber>;
    motionBlur: z.ZodOptional<z.ZodNumber>;
    tint: z.ZodOptional<z.ZodString>;
    flash: z.ZodOptional<z.ZodNumber>;
    flashColor: z.ZodOptional<z.ZodString>;
    mask: z.ZodOptional<z.ZodLiteral<true>>;
    type: z.ZodLiteral<"shape">;
    id: z.ZodString;
    parent: z.ZodOptional<z.ZodString>;
    x: z.ZodOptional<z.ZodNumber>;
    y: z.ZodOptional<z.ZodNumber>;
    rotation: z.ZodOptional<z.ZodNumber>;
    scale: z.ZodOptional<z.ZodNumber>;
    scaleY: z.ZodOptional<z.ZodNumber>;
    pivot: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
    size: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
    opacity: z.ZodOptional<z.ZodNumber>;
    label: z.ZodOptional<z.ZodString>;
    drawRank: z.ZodOptional<z.ZodNumber>;
    autoName: z.ZodOptional<z.ZodBoolean>;
    locked: z.ZodOptional<z.ZodBoolean>;
    hidden: z.ZodOptional<z.ZodBoolean>;
    behaviors: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
        type: z.ZodLiteral<"sway">;
        amount: z.ZodNumber;
        period: z.ZodNumber;
        lag: z.ZodOptional<z.ZodNumber>;
        phase: z.ZodOptional<z.ZodNumber>;
        amountParam: z.ZodOptional<z.ZodString>;
        push: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"bob">;
        amount: z.ZodNumber;
        period: z.ZodNumber;
        tilt: z.ZodOptional<z.ZodNumber>;
        phase: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"spin">;
        rate: z.ZodNumber;
        param: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"flicker">;
        amount: z.ZodNumber;
        period: z.ZodNumber;
        noise: z.ZodOptional<z.ZodBoolean>;
        target: z.ZodOptional<z.ZodEnum<{
            scale: "scale";
            intensity: "intensity";
            opacity: "opacity";
        }>>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"wave">;
        amount: z.ZodNumber;
        period: z.ZodNumber;
        waves: z.ZodOptional<z.ZodNumber>;
        pin: z.ZodOptional<z.ZodEnum<{
            left: "left";
            right: "right";
            top: "top";
            bottom: "bottom";
        }>>;
        phase: z.ZodOptional<z.ZodNumber>;
        amountParam: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"scroll">;
        speedX: z.ZodNumber;
        speedY: z.ZodNumber;
        tile: z.ZodOptional<z.ZodEnum<{
            x: "x";
            y: "y";
            both: "both";
        }>>;
        param: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"spring">;
        stiffness: z.ZodNumber;
        damping: z.ZodNumber;
        gravity: z.ZodOptional<z.ZodNumber>;
        air: z.ZodOptional<z.ZodNumber>;
        param: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"trail">;
        count: z.ZodNumber;
        gap: z.ZodNumber;
        opacity: z.ZodNumber;
        fade: z.ZodOptional<z.ZodNumber>;
        tint: z.ZodOptional<z.ZodString>;
        blend: z.ZodOptional<z.ZodEnum<{
            add: "add";
            overlay: "overlay";
            multiply: "multiply";
            screen: "screen";
            darken: "darken";
            lighten: "lighten";
            "soft-light": "soft-light";
            "hard-light": "hard-light";
            difference: "difference";
        }>>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"tiltShift">;
        focus: z.ZodNumber;
        band: z.ZodNumber;
        blur: z.ZodNumber;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"shake">;
        amount: z.ZodNumber;
        turn: z.ZodOptional<z.ZodNumber>;
        rate: z.ZodNumber;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"bloom">;
        threshold: z.ZodNumber;
        strength: z.ZodNumber;
        radius: z.ZodNumber;
    }, z.core.$strict>], "type">>>;
    emissive: z.ZodOptional<z.ZodNumber>;
}, z.core.$strict>, z.ZodObject<{
    type: z.ZodLiteral<"light">;
    kind: z.ZodEnum<{
        point: "point";
        directional: "directional";
        ambient: "ambient";
        spot: "spot";
    }>;
    color: z.ZodOptional<z.ZodString>;
    intensity: z.ZodOptional<z.ZodNumber>;
    radius: z.ZodOptional<z.ZodNumber>;
    falloff: z.ZodOptional<z.ZodEnum<{
        linear: "linear";
        soft: "soft";
        sharp: "sharp";
    }>>;
    height: z.ZodOptional<z.ZodNumber>;
    elevation: z.ZodOptional<z.ZodNumber>;
    cone: z.ZodOptional<z.ZodNumber>;
    softness: z.ZodOptional<z.ZodNumber>;
    id: z.ZodString;
    parent: z.ZodOptional<z.ZodString>;
    x: z.ZodOptional<z.ZodNumber>;
    y: z.ZodOptional<z.ZodNumber>;
    rotation: z.ZodOptional<z.ZodNumber>;
    scale: z.ZodOptional<z.ZodNumber>;
    scaleY: z.ZodOptional<z.ZodNumber>;
    pivot: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
    size: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
    opacity: z.ZodOptional<z.ZodNumber>;
    label: z.ZodOptional<z.ZodString>;
    drawRank: z.ZodOptional<z.ZodNumber>;
    autoName: z.ZodOptional<z.ZodBoolean>;
    locked: z.ZodOptional<z.ZodBoolean>;
    hidden: z.ZodOptional<z.ZodBoolean>;
    behaviors: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
        type: z.ZodLiteral<"sway">;
        amount: z.ZodNumber;
        period: z.ZodNumber;
        lag: z.ZodOptional<z.ZodNumber>;
        phase: z.ZodOptional<z.ZodNumber>;
        amountParam: z.ZodOptional<z.ZodString>;
        push: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"bob">;
        amount: z.ZodNumber;
        period: z.ZodNumber;
        tilt: z.ZodOptional<z.ZodNumber>;
        phase: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"spin">;
        rate: z.ZodNumber;
        param: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"flicker">;
        amount: z.ZodNumber;
        period: z.ZodNumber;
        noise: z.ZodOptional<z.ZodBoolean>;
        target: z.ZodOptional<z.ZodEnum<{
            scale: "scale";
            intensity: "intensity";
            opacity: "opacity";
        }>>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"wave">;
        amount: z.ZodNumber;
        period: z.ZodNumber;
        waves: z.ZodOptional<z.ZodNumber>;
        pin: z.ZodOptional<z.ZodEnum<{
            left: "left";
            right: "right";
            top: "top";
            bottom: "bottom";
        }>>;
        phase: z.ZodOptional<z.ZodNumber>;
        amountParam: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"scroll">;
        speedX: z.ZodNumber;
        speedY: z.ZodNumber;
        tile: z.ZodOptional<z.ZodEnum<{
            x: "x";
            y: "y";
            both: "both";
        }>>;
        param: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"spring">;
        stiffness: z.ZodNumber;
        damping: z.ZodNumber;
        gravity: z.ZodOptional<z.ZodNumber>;
        air: z.ZodOptional<z.ZodNumber>;
        param: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"trail">;
        count: z.ZodNumber;
        gap: z.ZodNumber;
        opacity: z.ZodNumber;
        fade: z.ZodOptional<z.ZodNumber>;
        tint: z.ZodOptional<z.ZodString>;
        blend: z.ZodOptional<z.ZodEnum<{
            add: "add";
            overlay: "overlay";
            multiply: "multiply";
            screen: "screen";
            darken: "darken";
            lighten: "lighten";
            "soft-light": "soft-light";
            "hard-light": "hard-light";
            difference: "difference";
        }>>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"tiltShift">;
        focus: z.ZodNumber;
        band: z.ZodNumber;
        blur: z.ZodNumber;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"shake">;
        amount: z.ZodNumber;
        turn: z.ZodOptional<z.ZodNumber>;
        rate: z.ZodNumber;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"bloom">;
        threshold: z.ZodNumber;
        strength: z.ZodNumber;
        radius: z.ZodNumber;
    }, z.core.$strict>], "type">>>;
    emissive: z.ZodOptional<z.ZodNumber>;
}, z.core.$strict>, z.ZodObject<{
    src: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodString]>>;
    form: z.ZodOptional<z.ZodEnum<{
        square: "square";
        glow: "glow";
        circle: "circle";
        diamond: "diamond";
        hexagon: "hexagon";
        star: "star";
    }>>;
    color: z.ZodOptional<z.ZodString>;
    colors: z.ZodOptional<z.ZodArray<z.ZodObject<{
        color: z.ZodString;
        share: z.ZodNumber;
    }, z.core.$strict>>>;
    particles: z.ZodOptional<z.ZodLiteral<"animation">>;
    clip: z.ZodOptional<z.ZodString>;
    rate: z.ZodOptional<z.ZodNumber>;
    burst: z.ZodOptional<z.ZodNumber>;
    every: z.ZodOptional<z.ZodNumber>;
    lifetime: z.ZodNumber;
    lifetimeSpread: z.ZodOptional<z.ZodNumber>;
    speed: z.ZodOptional<z.ZodNumber>;
    speedSpread: z.ZodOptional<z.ZodNumber>;
    direction: z.ZodOptional<z.ZodNumber>;
    spread: z.ZodOptional<z.ZodNumber>;
    gravity: z.ZodOptional<z.ZodNumber>;
    wind: z.ZodOptional<z.ZodNumber>;
    lifeOpacity: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
    lifeScale: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
    lifeTurn: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
    shape: z.ZodOptional<z.ZodEnum<{
        box: "box";
        line: "line";
        point: "point";
    }>>;
    area: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
    seed: z.ZodOptional<z.ZodNumber>;
    follow: z.ZodOptional<z.ZodLiteral<true>>;
    blend: z.ZodOptional<z.ZodEnum<{
        add: "add";
        overlay: "overlay";
        multiply: "multiply";
        screen: "screen";
        darken: "darken";
        lighten: "lighten";
        "soft-light": "soft-light";
        "hard-light": "hard-light";
        difference: "difference";
    }>>;
    blur: z.ZodOptional<z.ZodNumber>;
    motionBlur: z.ZodOptional<z.ZodNumber>;
    tint: z.ZodOptional<z.ZodString>;
    flash: z.ZodOptional<z.ZodNumber>;
    flashColor: z.ZodOptional<z.ZodString>;
    mask: z.ZodOptional<z.ZodLiteral<true>>;
    type: z.ZodLiteral<"emitter">;
    id: z.ZodString;
    parent: z.ZodOptional<z.ZodString>;
    x: z.ZodOptional<z.ZodNumber>;
    y: z.ZodOptional<z.ZodNumber>;
    rotation: z.ZodOptional<z.ZodNumber>;
    scale: z.ZodOptional<z.ZodNumber>;
    scaleY: z.ZodOptional<z.ZodNumber>;
    pivot: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
    size: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
    opacity: z.ZodOptional<z.ZodNumber>;
    label: z.ZodOptional<z.ZodString>;
    drawRank: z.ZodOptional<z.ZodNumber>;
    autoName: z.ZodOptional<z.ZodBoolean>;
    locked: z.ZodOptional<z.ZodBoolean>;
    hidden: z.ZodOptional<z.ZodBoolean>;
    behaviors: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
        type: z.ZodLiteral<"sway">;
        amount: z.ZodNumber;
        period: z.ZodNumber;
        lag: z.ZodOptional<z.ZodNumber>;
        phase: z.ZodOptional<z.ZodNumber>;
        amountParam: z.ZodOptional<z.ZodString>;
        push: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"bob">;
        amount: z.ZodNumber;
        period: z.ZodNumber;
        tilt: z.ZodOptional<z.ZodNumber>;
        phase: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"spin">;
        rate: z.ZodNumber;
        param: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"flicker">;
        amount: z.ZodNumber;
        period: z.ZodNumber;
        noise: z.ZodOptional<z.ZodBoolean>;
        target: z.ZodOptional<z.ZodEnum<{
            scale: "scale";
            intensity: "intensity";
            opacity: "opacity";
        }>>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"wave">;
        amount: z.ZodNumber;
        period: z.ZodNumber;
        waves: z.ZodOptional<z.ZodNumber>;
        pin: z.ZodOptional<z.ZodEnum<{
            left: "left";
            right: "right";
            top: "top";
            bottom: "bottom";
        }>>;
        phase: z.ZodOptional<z.ZodNumber>;
        amountParam: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"scroll">;
        speedX: z.ZodNumber;
        speedY: z.ZodNumber;
        tile: z.ZodOptional<z.ZodEnum<{
            x: "x";
            y: "y";
            both: "both";
        }>>;
        param: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"spring">;
        stiffness: z.ZodNumber;
        damping: z.ZodNumber;
        gravity: z.ZodOptional<z.ZodNumber>;
        air: z.ZodOptional<z.ZodNumber>;
        param: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"trail">;
        count: z.ZodNumber;
        gap: z.ZodNumber;
        opacity: z.ZodNumber;
        fade: z.ZodOptional<z.ZodNumber>;
        tint: z.ZodOptional<z.ZodString>;
        blend: z.ZodOptional<z.ZodEnum<{
            add: "add";
            overlay: "overlay";
            multiply: "multiply";
            screen: "screen";
            darken: "darken";
            lighten: "lighten";
            "soft-light": "soft-light";
            "hard-light": "hard-light";
            difference: "difference";
        }>>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"tiltShift">;
        focus: z.ZodNumber;
        band: z.ZodNumber;
        blur: z.ZodNumber;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"shake">;
        amount: z.ZodNumber;
        turn: z.ZodOptional<z.ZodNumber>;
        rate: z.ZodNumber;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"bloom">;
        threshold: z.ZodNumber;
        strength: z.ZodNumber;
        radius: z.ZodNumber;
    }, z.core.$strict>], "type">>>;
    emissive: z.ZodOptional<z.ZodNumber>;
}, z.core.$strict>, z.ZodObject<{
    type: z.ZodLiteral<"path">;
    points: z.ZodArray<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
    closed: z.ZodOptional<z.ZodLiteral<true>>;
    straight: z.ZodOptional<z.ZodLiteral<true>>;
    id: z.ZodString;
    parent: z.ZodOptional<z.ZodString>;
    x: z.ZodOptional<z.ZodNumber>;
    y: z.ZodOptional<z.ZodNumber>;
    rotation: z.ZodOptional<z.ZodNumber>;
    scale: z.ZodOptional<z.ZodNumber>;
    scaleY: z.ZodOptional<z.ZodNumber>;
    pivot: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
    size: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
    opacity: z.ZodOptional<z.ZodNumber>;
    label: z.ZodOptional<z.ZodString>;
    drawRank: z.ZodOptional<z.ZodNumber>;
    autoName: z.ZodOptional<z.ZodBoolean>;
    locked: z.ZodOptional<z.ZodBoolean>;
    hidden: z.ZodOptional<z.ZodBoolean>;
    behaviors: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
        type: z.ZodLiteral<"sway">;
        amount: z.ZodNumber;
        period: z.ZodNumber;
        lag: z.ZodOptional<z.ZodNumber>;
        phase: z.ZodOptional<z.ZodNumber>;
        amountParam: z.ZodOptional<z.ZodString>;
        push: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"bob">;
        amount: z.ZodNumber;
        period: z.ZodNumber;
        tilt: z.ZodOptional<z.ZodNumber>;
        phase: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"spin">;
        rate: z.ZodNumber;
        param: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"flicker">;
        amount: z.ZodNumber;
        period: z.ZodNumber;
        noise: z.ZodOptional<z.ZodBoolean>;
        target: z.ZodOptional<z.ZodEnum<{
            scale: "scale";
            intensity: "intensity";
            opacity: "opacity";
        }>>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"wave">;
        amount: z.ZodNumber;
        period: z.ZodNumber;
        waves: z.ZodOptional<z.ZodNumber>;
        pin: z.ZodOptional<z.ZodEnum<{
            left: "left";
            right: "right";
            top: "top";
            bottom: "bottom";
        }>>;
        phase: z.ZodOptional<z.ZodNumber>;
        amountParam: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"scroll">;
        speedX: z.ZodNumber;
        speedY: z.ZodNumber;
        tile: z.ZodOptional<z.ZodEnum<{
            x: "x";
            y: "y";
            both: "both";
        }>>;
        param: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"spring">;
        stiffness: z.ZodNumber;
        damping: z.ZodNumber;
        gravity: z.ZodOptional<z.ZodNumber>;
        air: z.ZodOptional<z.ZodNumber>;
        param: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"trail">;
        count: z.ZodNumber;
        gap: z.ZodNumber;
        opacity: z.ZodNumber;
        fade: z.ZodOptional<z.ZodNumber>;
        tint: z.ZodOptional<z.ZodString>;
        blend: z.ZodOptional<z.ZodEnum<{
            add: "add";
            overlay: "overlay";
            multiply: "multiply";
            screen: "screen";
            darken: "darken";
            lighten: "lighten";
            "soft-light": "soft-light";
            "hard-light": "hard-light";
            difference: "difference";
        }>>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"tiltShift">;
        focus: z.ZodNumber;
        band: z.ZodNumber;
        blur: z.ZodNumber;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"shake">;
        amount: z.ZodNumber;
        turn: z.ZodOptional<z.ZodNumber>;
        rate: z.ZodNumber;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"bloom">;
        threshold: z.ZodNumber;
        strength: z.ZodNumber;
        radius: z.ZodNumber;
    }, z.core.$strict>], "type">>>;
    emissive: z.ZodOptional<z.ZodNumber>;
}, z.core.$strict>, z.ZodObject<{
    frameCanvas: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
    frameOrigin: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
    frameDuration: z.ZodOptional<z.ZodNumber>;
    frameOffset: z.ZodOptional<z.ZodNumber>;
    randomStart: z.ZodOptional<z.ZodBoolean>;
    framePlayback: z.ZodOptional<z.ZodEnum<{
        loop: "loop";
        once: "once";
        "ping-pong": "ping-pong";
    }>>;
    spriteOverrides: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
        playback: z.ZodOptional<z.ZodEnum<{
            loop: "loop";
            once: "once";
            "ping-pong": "ping-pong";
        }>>;
        offset: z.ZodOptional<z.ZodNumber>;
        randomStart: z.ZodOptional<z.ZodBoolean>;
        fps: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>>>;
    spriteLengths: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodNumber>>;
    spriteStarts: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodNumber>>;
    frames: z.ZodOptional<z.ZodArray<z.ZodObject<{
        src: z.ZodUnion<readonly [z.ZodString, z.ZodString]>;
        cell: z.ZodOptional<z.ZodNumber>;
        duration: z.ZodNumber;
        x: z.ZodOptional<z.ZodNumber>;
        y: z.ZodOptional<z.ZodNumber>;
        scaleX: z.ZodOptional<z.ZodNumber>;
        scaleY: z.ZodOptional<z.ZodNumber>;
        motion: z.ZodOptional<z.ZodObject<{
            x: z.ZodOptional<z.ZodNumber>;
            y: z.ZodOptional<z.ZodNumber>;
            rotation: z.ZodOptional<z.ZodNumber>;
            scaleX: z.ZodOptional<z.ZodNumber>;
            scaleY: z.ZodOptional<z.ZodNumber>;
            opacity: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strict>>;
        tween: z.ZodOptional<z.ZodEnum<{
            out: "out";
            in: "in";
            back: "back";
            linear: "linear";
            inOut: "inOut";
            hold: "hold";
            bounce: "bounce";
            elastic: "elastic";
        }>>;
        curve: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
        crossfade: z.ZodOptional<z.ZodBoolean>;
        crossfadeDuration: z.ZodOptional<z.ZodNumber>;
        tint: z.ZodOptional<z.ZodString>;
        flash: z.ZodOptional<z.ZodNumber>;
        flashColor: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>>>;
    sheet: z.ZodOptional<z.ZodObject<{
        src: z.ZodUnion<readonly [z.ZodString, z.ZodString]>;
        fps: z.ZodOptional<z.ZodNumber>;
        playback: z.ZodOptional<z.ZodEnum<{
            loop: "loop";
            once: "once";
            "ping-pong": "ping-pong";
        }>>;
        offset: z.ZodOptional<z.ZodNumber>;
        animated: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strict>>;
    playback: z.ZodDefault<z.ZodEnum<{
        loop: "loop";
        once: "once";
        "ping-pong": "ping-pong";
    }>>;
    mesh: z.ZodOptional<z.ZodObject<{
        points: z.ZodArray<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
        triangles: z.ZodArray<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
        bind: z.ZodOptional<z.ZodObject<{
            bones: z.ZodArray<z.ZodString>;
            points: z.ZodArray<z.ZodArray<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>>;
        }, z.core.$strict>>;
    }, z.core.$strict>>;
    blend: z.ZodOptional<z.ZodEnum<{
        add: "add";
        overlay: "overlay";
        multiply: "multiply";
        screen: "screen";
        darken: "darken";
        lighten: "lighten";
        "soft-light": "soft-light";
        "hard-light": "hard-light";
        difference: "difference";
    }>>;
    blur: z.ZodOptional<z.ZodNumber>;
    motionBlur: z.ZodOptional<z.ZodNumber>;
    tint: z.ZodOptional<z.ZodString>;
    flash: z.ZodOptional<z.ZodNumber>;
    flashColor: z.ZodOptional<z.ZodString>;
    mask: z.ZodOptional<z.ZodLiteral<true>>;
    type: z.ZodLiteral<"sprite">;
    id: z.ZodString;
    parent: z.ZodOptional<z.ZodString>;
    x: z.ZodOptional<z.ZodNumber>;
    y: z.ZodOptional<z.ZodNumber>;
    rotation: z.ZodOptional<z.ZodNumber>;
    scale: z.ZodOptional<z.ZodNumber>;
    scaleY: z.ZodOptional<z.ZodNumber>;
    pivot: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
    size: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
    opacity: z.ZodOptional<z.ZodNumber>;
    label: z.ZodOptional<z.ZodString>;
    drawRank: z.ZodOptional<z.ZodNumber>;
    autoName: z.ZodOptional<z.ZodBoolean>;
    locked: z.ZodOptional<z.ZodBoolean>;
    hidden: z.ZodOptional<z.ZodBoolean>;
    behaviors: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
        type: z.ZodLiteral<"sway">;
        amount: z.ZodNumber;
        period: z.ZodNumber;
        lag: z.ZodOptional<z.ZodNumber>;
        phase: z.ZodOptional<z.ZodNumber>;
        amountParam: z.ZodOptional<z.ZodString>;
        push: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"bob">;
        amount: z.ZodNumber;
        period: z.ZodNumber;
        tilt: z.ZodOptional<z.ZodNumber>;
        phase: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"spin">;
        rate: z.ZodNumber;
        param: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"flicker">;
        amount: z.ZodNumber;
        period: z.ZodNumber;
        noise: z.ZodOptional<z.ZodBoolean>;
        target: z.ZodOptional<z.ZodEnum<{
            scale: "scale";
            intensity: "intensity";
            opacity: "opacity";
        }>>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"wave">;
        amount: z.ZodNumber;
        period: z.ZodNumber;
        waves: z.ZodOptional<z.ZodNumber>;
        pin: z.ZodOptional<z.ZodEnum<{
            left: "left";
            right: "right";
            top: "top";
            bottom: "bottom";
        }>>;
        phase: z.ZodOptional<z.ZodNumber>;
        amountParam: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"scroll">;
        speedX: z.ZodNumber;
        speedY: z.ZodNumber;
        tile: z.ZodOptional<z.ZodEnum<{
            x: "x";
            y: "y";
            both: "both";
        }>>;
        param: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"spring">;
        stiffness: z.ZodNumber;
        damping: z.ZodNumber;
        gravity: z.ZodOptional<z.ZodNumber>;
        air: z.ZodOptional<z.ZodNumber>;
        param: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"trail">;
        count: z.ZodNumber;
        gap: z.ZodNumber;
        opacity: z.ZodNumber;
        fade: z.ZodOptional<z.ZodNumber>;
        tint: z.ZodOptional<z.ZodString>;
        blend: z.ZodOptional<z.ZodEnum<{
            add: "add";
            overlay: "overlay";
            multiply: "multiply";
            screen: "screen";
            darken: "darken";
            lighten: "lighten";
            "soft-light": "soft-light";
            "hard-light": "hard-light";
            difference: "difference";
        }>>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"tiltShift">;
        focus: z.ZodNumber;
        band: z.ZodNumber;
        blur: z.ZodNumber;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"shake">;
        amount: z.ZodNumber;
        turn: z.ZodOptional<z.ZodNumber>;
        rate: z.ZodNumber;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"bloom">;
        threshold: z.ZodNumber;
        strength: z.ZodNumber;
        radius: z.ZodNumber;
    }, z.core.$strict>], "type">>>;
    emissive: z.ZodOptional<z.ZodNumber>;
}, z.core.$strict>, z.ZodObject<{
    type: z.ZodLiteral<"camera">;
    follow: z.ZodOptional<z.ZodObject<{
        target: z.ZodString;
        offset: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
        lag: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>>;
    bounds: z.ZodOptional<z.ZodString>;
    id: z.ZodString;
    parent: z.ZodOptional<z.ZodString>;
    x: z.ZodOptional<z.ZodNumber>;
    y: z.ZodOptional<z.ZodNumber>;
    rotation: z.ZodOptional<z.ZodNumber>;
    scale: z.ZodOptional<z.ZodNumber>;
    scaleY: z.ZodOptional<z.ZodNumber>;
    pivot: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
    size: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
    opacity: z.ZodOptional<z.ZodNumber>;
    label: z.ZodOptional<z.ZodString>;
    drawRank: z.ZodOptional<z.ZodNumber>;
    autoName: z.ZodOptional<z.ZodBoolean>;
    locked: z.ZodOptional<z.ZodBoolean>;
    hidden: z.ZodOptional<z.ZodBoolean>;
    behaviors: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
        type: z.ZodLiteral<"sway">;
        amount: z.ZodNumber;
        period: z.ZodNumber;
        lag: z.ZodOptional<z.ZodNumber>;
        phase: z.ZodOptional<z.ZodNumber>;
        amountParam: z.ZodOptional<z.ZodString>;
        push: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"bob">;
        amount: z.ZodNumber;
        period: z.ZodNumber;
        tilt: z.ZodOptional<z.ZodNumber>;
        phase: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"spin">;
        rate: z.ZodNumber;
        param: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"flicker">;
        amount: z.ZodNumber;
        period: z.ZodNumber;
        noise: z.ZodOptional<z.ZodBoolean>;
        target: z.ZodOptional<z.ZodEnum<{
            scale: "scale";
            intensity: "intensity";
            opacity: "opacity";
        }>>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"wave">;
        amount: z.ZodNumber;
        period: z.ZodNumber;
        waves: z.ZodOptional<z.ZodNumber>;
        pin: z.ZodOptional<z.ZodEnum<{
            left: "left";
            right: "right";
            top: "top";
            bottom: "bottom";
        }>>;
        phase: z.ZodOptional<z.ZodNumber>;
        amountParam: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"scroll">;
        speedX: z.ZodNumber;
        speedY: z.ZodNumber;
        tile: z.ZodOptional<z.ZodEnum<{
            x: "x";
            y: "y";
            both: "both";
        }>>;
        param: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"spring">;
        stiffness: z.ZodNumber;
        damping: z.ZodNumber;
        gravity: z.ZodOptional<z.ZodNumber>;
        air: z.ZodOptional<z.ZodNumber>;
        param: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"trail">;
        count: z.ZodNumber;
        gap: z.ZodNumber;
        opacity: z.ZodNumber;
        fade: z.ZodOptional<z.ZodNumber>;
        tint: z.ZodOptional<z.ZodString>;
        blend: z.ZodOptional<z.ZodEnum<{
            add: "add";
            overlay: "overlay";
            multiply: "multiply";
            screen: "screen";
            darken: "darken";
            lighten: "lighten";
            "soft-light": "soft-light";
            "hard-light": "hard-light";
            difference: "difference";
        }>>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"tiltShift">;
        focus: z.ZodNumber;
        band: z.ZodNumber;
        blur: z.ZodNumber;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"shake">;
        amount: z.ZodNumber;
        turn: z.ZodOptional<z.ZodNumber>;
        rate: z.ZodNumber;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"bloom">;
        threshold: z.ZodNumber;
        strength: z.ZodNumber;
        radius: z.ZodNumber;
    }, z.core.$strict>], "type">>>;
    emissive: z.ZodOptional<z.ZodNumber>;
}, z.core.$strict>], "type">;
export type AnimNode = z.infer<typeof AnimNodeSchema>;
export declare const AnimParamSchema: z.ZodObject<{
    id: z.ZodString;
    default: z.ZodNumber;
    min: z.ZodOptional<z.ZodNumber>;
    max: z.ZodOptional<z.ZodNumber>;
}, z.core.$strict>;
export type AnimParam = z.infer<typeof AnimParamSchema>;
export declare const AnimLoopSchema: z.ZodEnum<{
    loop: "loop";
    hold: "hold";
    once: "once";
    "ping-pong": "ping-pong";
}>;
export type AnimLoop = z.infer<typeof AnimLoopSchema>;
/**
 * A key of a mesh's bend (FFD): at `t`, how far each point of the picture's mesh is moved from where it rests, as shares
 * of the picture (as the points are), in the order of the mesh's points. Between keys each point moves eased by the
 * earlier key's `ease`, as a track does.
 */
export declare const AnimDeformKeySchema: z.ZodObject<{
    t: z.ZodNumber;
    offsets: z.ZodArray<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
    ease: z.ZodOptional<z.ZodEnum<{
        out: "out";
        in: "in";
        back: "back";
        linear: "linear";
        inOut: "inOut";
        hold: "hold";
        bounce: "bounce";
        elastic: "elastic";
    }>>;
    curve: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
}, z.core.$strict>;
export type AnimDeformKey = z.infer<typeof AnimDeformKeySchema>;
export declare const AnimClipSchema: z.ZodObject<{
    id: z.ZodString;
    loop: z.ZodEnum<{
        loop: "loop";
        hold: "hold";
        once: "once";
        "ping-pong": "ping-pong";
    }>;
    length: z.ZodNumber;
    nestedOnLoop: z.ZodOptional<z.ZodEnum<{
        restart: "restart";
        "play-on": "play-on";
    }>>;
    tracks: z.ZodRecord<z.ZodString, z.ZodObject<{
        x: z.ZodOptional<z.ZodArray<z.ZodObject<{
            t: z.ZodNumber;
            value: z.ZodNumber;
            ease: z.ZodOptional<z.ZodEnum<{
                out: "out";
                in: "in";
                back: "back";
                linear: "linear";
                inOut: "inOut";
                hold: "hold";
                bounce: "bounce";
                elastic: "elastic";
            }>>;
            curve: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
        }, z.core.$strict>>>;
        y: z.ZodOptional<z.ZodArray<z.ZodObject<{
            t: z.ZodNumber;
            value: z.ZodNumber;
            ease: z.ZodOptional<z.ZodEnum<{
                out: "out";
                in: "in";
                back: "back";
                linear: "linear";
                inOut: "inOut";
                hold: "hold";
                bounce: "bounce";
                elastic: "elastic";
            }>>;
            curve: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
        }, z.core.$strict>>>;
        rotation: z.ZodOptional<z.ZodArray<z.ZodObject<{
            t: z.ZodNumber;
            value: z.ZodNumber;
            ease: z.ZodOptional<z.ZodEnum<{
                out: "out";
                in: "in";
                back: "back";
                linear: "linear";
                inOut: "inOut";
                hold: "hold";
                bounce: "bounce";
                elastic: "elastic";
            }>>;
            curve: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
        }, z.core.$strict>>>;
        scale: z.ZodOptional<z.ZodArray<z.ZodObject<{
            t: z.ZodNumber;
            value: z.ZodNumber;
            ease: z.ZodOptional<z.ZodEnum<{
                out: "out";
                in: "in";
                back: "back";
                linear: "linear";
                inOut: "inOut";
                hold: "hold";
                bounce: "bounce";
                elastic: "elastic";
            }>>;
            curve: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
        }, z.core.$strict>>>;
        scaleY: z.ZodOptional<z.ZodArray<z.ZodObject<{
            t: z.ZodNumber;
            value: z.ZodNumber;
            ease: z.ZodOptional<z.ZodEnum<{
                out: "out";
                in: "in";
                back: "back";
                linear: "linear";
                inOut: "inOut";
                hold: "hold";
                bounce: "bounce";
                elastic: "elastic";
            }>>;
            curve: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
        }, z.core.$strict>>>;
        opacity: z.ZodOptional<z.ZodArray<z.ZodObject<{
            t: z.ZodNumber;
            value: z.ZodNumber;
            ease: z.ZodOptional<z.ZodEnum<{
                out: "out";
                in: "in";
                back: "back";
                linear: "linear";
                inOut: "inOut";
                hold: "hold";
                bounce: "bounce";
                elastic: "elastic";
            }>>;
            curve: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
        }, z.core.$strict>>>;
        skew: z.ZodOptional<z.ZodArray<z.ZodObject<{
            t: z.ZodNumber;
            value: z.ZodNumber;
            ease: z.ZodOptional<z.ZodEnum<{
                out: "out";
                in: "in";
                back: "back";
                linear: "linear";
                inOut: "inOut";
                hold: "hold";
                bounce: "bounce";
                elastic: "elastic";
            }>>;
            curve: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
        }, z.core.$strict>>>;
        order: z.ZodOptional<z.ZodArray<z.ZodObject<{
            t: z.ZodNumber;
            value: z.ZodNumber;
            ease: z.ZodOptional<z.ZodEnum<{
                out: "out";
                in: "in";
                back: "back";
                linear: "linear";
                inOut: "inOut";
                hold: "hold";
                bounce: "bounce";
                elastic: "elastic";
            }>>;
            curve: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
        }, z.core.$strict>>>;
        intensity: z.ZodOptional<z.ZodArray<z.ZodObject<{
            t: z.ZodNumber;
            value: z.ZodNumber;
            ease: z.ZodOptional<z.ZodEnum<{
                out: "out";
                in: "in";
                back: "back";
                linear: "linear";
                inOut: "inOut";
                hold: "hold";
                bounce: "bounce";
                elastic: "elastic";
            }>>;
            curve: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
        }, z.core.$strict>>>;
        radius: z.ZodOptional<z.ZodArray<z.ZodObject<{
            t: z.ZodNumber;
            value: z.ZodNumber;
            ease: z.ZodOptional<z.ZodEnum<{
                out: "out";
                in: "in";
                back: "back";
                linear: "linear";
                inOut: "inOut";
                hold: "hold";
                bounce: "bounce";
                elastic: "elastic";
            }>>;
            curve: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
        }, z.core.$strict>>>;
        cone: z.ZodOptional<z.ZodArray<z.ZodObject<{
            t: z.ZodNumber;
            value: z.ZodNumber;
            ease: z.ZodOptional<z.ZodEnum<{
                out: "out";
                in: "in";
                back: "back";
                linear: "linear";
                inOut: "inOut";
                hold: "hold";
                bounce: "bounce";
                elastic: "elastic";
            }>>;
            curve: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
        }, z.core.$strict>>>;
        color: z.ZodOptional<z.ZodArray<z.ZodObject<{
            t: z.ZodNumber;
            ease: z.ZodOptional<z.ZodEnum<{
                out: "out";
                in: "in";
                back: "back";
                linear: "linear";
                inOut: "inOut";
                hold: "hold";
                bounce: "bounce";
                elastic: "elastic";
            }>>;
            curve: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
            value: z.ZodNumber;
        }, z.core.$strict>>>;
        facing: z.ZodOptional<z.ZodArray<z.ZodObject<{
            t: z.ZodNumber;
            value: z.ZodNumber;
            ease: z.ZodOptional<z.ZodEnum<{
                out: "out";
                in: "in";
                back: "back";
                linear: "linear";
                inOut: "inOut";
                hold: "hold";
                bounce: "bounce";
                elastic: "elastic";
            }>>;
            curve: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
        }, z.core.$strict>>>;
        blend: z.ZodOptional<z.ZodArray<z.ZodObject<{
            t: z.ZodNumber;
            value: z.ZodNumber;
            ease: z.ZodOptional<z.ZodEnum<{
                out: "out";
                in: "in";
                back: "back";
                linear: "linear";
                inOut: "inOut";
                hold: "hold";
                bounce: "bounce";
                elastic: "elastic";
            }>>;
            curve: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
        }, z.core.$strict>>>;
        trail: z.ZodOptional<z.ZodArray<z.ZodObject<{
            t: z.ZodNumber;
            value: z.ZodNumber;
            ease: z.ZodOptional<z.ZodEnum<{
                out: "out";
                in: "in";
                back: "back";
                linear: "linear";
                inOut: "inOut";
                hold: "hold";
                bounce: "bounce";
                elastic: "elastic";
            }>>;
            curve: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
        }, z.core.$strict>>>;
        blur: z.ZodOptional<z.ZodArray<z.ZodObject<{
            t: z.ZodNumber;
            value: z.ZodNumber;
            ease: z.ZodOptional<z.ZodEnum<{
                out: "out";
                in: "in";
                back: "back";
                linear: "linear";
                inOut: "inOut";
                hold: "hold";
                bounce: "bounce";
                elastic: "elastic";
            }>>;
            curve: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
        }, z.core.$strict>>>;
        motionBlur: z.ZodOptional<z.ZodArray<z.ZodObject<{
            t: z.ZodNumber;
            value: z.ZodNumber;
            ease: z.ZodOptional<z.ZodEnum<{
                out: "out";
                in: "in";
                back: "back";
                linear: "linear";
                inOut: "inOut";
                hold: "hold";
                bounce: "bounce";
                elastic: "elastic";
            }>>;
            curve: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
        }, z.core.$strict>>>;
        tint: z.ZodOptional<z.ZodArray<z.ZodObject<{
            t: z.ZodNumber;
            ease: z.ZodOptional<z.ZodEnum<{
                out: "out";
                in: "in";
                back: "back";
                linear: "linear";
                inOut: "inOut";
                hold: "hold";
                bounce: "bounce";
                elastic: "elastic";
            }>>;
            curve: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
            value: z.ZodNumber;
        }, z.core.$strict>>>;
        flash: z.ZodOptional<z.ZodArray<z.ZodObject<{
            t: z.ZodNumber;
            value: z.ZodNumber;
            ease: z.ZodOptional<z.ZodEnum<{
                out: "out";
                in: "in";
                back: "back";
                linear: "linear";
                inOut: "inOut";
                hold: "hold";
                bounce: "bounce";
                elastic: "elastic";
            }>>;
            curve: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
        }, z.core.$strict>>>;
        focus: z.ZodOptional<z.ZodArray<z.ZodObject<{
            t: z.ZodNumber;
            value: z.ZodNumber;
            ease: z.ZodOptional<z.ZodEnum<{
                out: "out";
                in: "in";
                back: "back";
                linear: "linear";
                inOut: "inOut";
                hold: "hold";
                bounce: "bounce";
                elastic: "elastic";
            }>>;
            curve: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
        }, z.core.$strict>>>;
        bloom: z.ZodOptional<z.ZodArray<z.ZodObject<{
            t: z.ZodNumber;
            value: z.ZodNumber;
            ease: z.ZodOptional<z.ZodEnum<{
                out: "out";
                in: "in";
                back: "back";
                linear: "linear";
                inOut: "inOut";
                hold: "hold";
                bounce: "bounce";
                elastic: "elastic";
            }>>;
            curve: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
        }, z.core.$strict>>>;
        shake: z.ZodOptional<z.ZodArray<z.ZodObject<{
            t: z.ZodNumber;
            value: z.ZodNumber;
            ease: z.ZodOptional<z.ZodEnum<{
                out: "out";
                in: "in";
                back: "back";
                linear: "linear";
                inOut: "inOut";
                hold: "hold";
                bounce: "bounce";
                elastic: "elastic";
            }>>;
            curve: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
        }, z.core.$strict>>>;
        progress: z.ZodOptional<z.ZodArray<z.ZodObject<{
            t: z.ZodNumber;
            value: z.ZodNumber;
            ease: z.ZodOptional<z.ZodEnum<{
                out: "out";
                in: "in";
                back: "back";
                linear: "linear";
                inOut: "inOut";
                hold: "hold";
                bounce: "bounce";
                elastic: "elastic";
            }>>;
            curve: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
        }, z.core.$strict>>>;
        visible: z.ZodOptional<z.ZodArray<z.ZodObject<{
            t: z.ZodNumber;
            value: z.ZodNumber;
            ease: z.ZodOptional<z.ZodEnum<{
                out: "out";
                in: "in";
                back: "back";
                linear: "linear";
                inOut: "inOut";
                hold: "hold";
                bounce: "bounce";
                elastic: "elastic";
            }>>;
            curve: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
        }, z.core.$strict>>>;
        rate: z.ZodOptional<z.ZodArray<z.ZodObject<{
            t: z.ZodNumber;
            value: z.ZodNumber;
            ease: z.ZodOptional<z.ZodEnum<{
                out: "out";
                in: "in";
                back: "back";
                linear: "linear";
                inOut: "inOut";
                hold: "hold";
                bounce: "bounce";
                elastic: "elastic";
            }>>;
            curve: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
        }, z.core.$strict>>>;
        state: z.ZodOptional<z.ZodArray<z.ZodObject<{
            t: z.ZodNumber;
            state: z.ZodString;
            restart: z.ZodOptional<z.ZodLiteral<true>>;
        }, z.core.$strict>>>;
        frame: z.ZodOptional<z.ZodArray<z.ZodObject<{
            t: z.ZodNumber;
            frame: z.ZodNumber;
            play: z.ZodOptional<z.ZodLiteral<true>>;
        }, z.core.$strict>>>;
    }, z.core.$strict>>;
    markers: z.ZodOptional<z.ZodArray<z.ZodObject<{
        t: z.ZodNumber;
        name: z.ZodString;
    }, z.core.$strict>>>;
    ranges: z.ZodOptional<z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        start: z.ZodNumber;
        end: z.ZodNumber;
    }, z.core.$strict>>>;
    deform: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodArray<z.ZodObject<{
        t: z.ZodNumber;
        offsets: z.ZodArray<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
        ease: z.ZodOptional<z.ZodEnum<{
            out: "out";
            in: "in";
            back: "back";
            linear: "linear";
            inOut: "inOut";
            hold: "hold";
            bounce: "bounce";
            elastic: "elastic";
        }>>;
        curve: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
    }, z.core.$strict>>>>;
    frames: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodArray<z.ZodObject<{
        src: z.ZodUnion<readonly [z.ZodString, z.ZodString]>;
        cell: z.ZodOptional<z.ZodNumber>;
        duration: z.ZodNumber;
        x: z.ZodOptional<z.ZodNumber>;
        y: z.ZodOptional<z.ZodNumber>;
        scaleX: z.ZodOptional<z.ZodNumber>;
        scaleY: z.ZodOptional<z.ZodNumber>;
        motion: z.ZodOptional<z.ZodObject<{
            x: z.ZodOptional<z.ZodNumber>;
            y: z.ZodOptional<z.ZodNumber>;
            rotation: z.ZodOptional<z.ZodNumber>;
            scaleX: z.ZodOptional<z.ZodNumber>;
            scaleY: z.ZodOptional<z.ZodNumber>;
            opacity: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strict>>;
        tween: z.ZodOptional<z.ZodEnum<{
            out: "out";
            in: "in";
            back: "back";
            linear: "linear";
            inOut: "inOut";
            hold: "hold";
            bounce: "bounce";
            elastic: "elastic";
        }>>;
        curve: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
        crossfade: z.ZodOptional<z.ZodBoolean>;
        crossfadeDuration: z.ZodOptional<z.ZodNumber>;
        tint: z.ZodOptional<z.ZodString>;
        flash: z.ZodOptional<z.ZodNumber>;
        flashColor: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>>>>;
    travel: z.ZodOptional<z.ZodArray<z.ZodObject<{
        t: z.ZodNumber;
        value: z.ZodNumber;
        ease: z.ZodOptional<z.ZodEnum<{
            out: "out";
            in: "in";
            back: "back";
            linear: "linear";
            inOut: "inOut";
            hold: "hold";
            bounce: "bounce";
            elastic: "elastic";
        }>>;
        curve: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
    }, z.core.$strict>>>;
    params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodArray<z.ZodObject<{
        t: z.ZodNumber;
        value: z.ZodNumber;
        ease: z.ZodOptional<z.ZodEnum<{
            out: "out";
            in: "in";
            back: "back";
            linear: "linear";
            inOut: "inOut";
            hold: "hold";
            bounce: "bounce";
            elastic: "elastic";
        }>>;
        curve: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
    }, z.core.$strict>>>>;
    generated: z.ZodOptional<z.ZodArray<z.ZodObject<{
        by: z.ZodString;
        layer: z.ZodOptional<z.ZodString>;
        settings: z.ZodRecord<z.ZodString, z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>>;
    }, z.core.$strict>>>;
}, z.core.$strict>;
export type AnimClip = z.infer<typeof AnimClipSchema>;
export type AnimGenerated = NonNullable<AnimClip['generated']>[number];
export declare const AnimStateSchema: z.ZodObject<{
    id: z.ZodString;
    clip: z.ZodString;
    blend: z.ZodOptional<z.ZodNumber>;
    next: z.ZodOptional<z.ZodString>;
    speed: z.ZodOptional<z.ZodNumber>;
    layers: z.ZodOptional<z.ZodArray<z.ZodObject<{
        clip: z.ZodString;
        nodes: z.ZodArray<z.ZodString>;
    }, z.core.$strict>>>;
}, z.core.$strict>;
export type AnimState = z.infer<typeof AnimStateSchema>;
/**
 * A skin is a look: the picture for some slots, whether the sprite is mirrored, and small changes to the rest pose of
 * some nodes (a front view with the shoulders closer together). A game wears one or several, the last one winning.
 */
export declare const AnimSkinSchema: z.ZodObject<{
    id: z.ZodString;
    mirror: z.ZodOptional<z.ZodBoolean>;
    pictures: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnion<readonly [z.ZodString, z.ZodString]>>>;
    rest: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
        x: z.ZodOptional<z.ZodNumber>;
        y: z.ZodOptional<z.ZodNumber>;
        rotation: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>>>;
}, z.core.$strict>;
export type AnimSkin = z.infer<typeof AnimSkinSchema>;
/**
 * What an animation is made for. `standard` allows everything; `sprite` is a game object (named so in the Studio,
 * to keep "sprite" for the layer: a character, a door, a tree with states), which takes no camera, screen effects or scrolling, and no sound, video or text layers once the format has
 * them; `effect` is something a game or scene spawns, plays once and removes (a sword slice, a hit spark), which takes
 * none of those either, nor states, skins, travel or a ground line, but may have emitters; `frames` is a **Sprite**
 * (the library's frame animation, plan 035 step 5): one Sprite layer and nothing else, edited in the focused Sprite
 * editor and inserted into scenes as any animation is. Nothing is removed for the profile: `profileIssues` (in the
 * animation package) names what it does not allow.
 */
export declare const ANIMATION_PROFILES: readonly ["standard", "sprite", "effect", "frames"];
export type AnimationProfile = (typeof ANIMATION_PROFILES)[number];
/**
 * Gravity for a character about 200 pixels tall: real gravity at about 110 pixels to the metre, a little stronger, as
 * games make it so jumps feel quick.
 */
export declare const DEFAULT_GRAVITY = 1200;
/** How high a jump goes, in pixels, when the animation says nothing. */
export declare const DEFAULT_JUMP = 60;
export declare const gravityOf: (doc: {
    physics?: {
        gravity?: number;
    };
}) => number;
export declare const jumpHeightOf: (doc: {
    physics?: {
        jump?: number;
    };
}) => number;
/** The profile of a document; one that names none is standard. */
export declare const animationProfile: (doc: {
    profile?: AnimationProfile;
}) => AnimationProfile;
/**
 * A two-bone IK constraint (a leg: thigh and shin; an arm: arm and forearm). Every time the pose is worked out, the two
 * bones are turned so the tip of the lower one reaches the `target` node, wherever that is then. The target is a node
 * of its own (an anchor placed outside the body, so moving the hips does not move it): moving or keying it moves the
 * limb. `bend` is the side the joint bends to (1 or -1, as the solver counts), and `mix` how much of the constraint
 * applies, from 0 (the bones keep their own turns) to 1 (the default).
 */
export declare const AnimIkConstraintSchema: z.ZodObject<{
    id: z.ZodString;
    type: z.ZodLiteral<"ik">;
    bones: z.ZodTuple<[z.ZodString, z.ZodString], null>;
    target: z.ZodString;
    bend: z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<-1>]>;
    mix: z.ZodOptional<z.ZodNumber>;
    foot: z.ZodOptional<z.ZodString>;
}, z.core.$strict>;
export type AnimIkConstraint = z.infer<typeof AnimIkConstraintSchema>;
/**
 * A layer that follows a path (plan 035, "Paths"): `node` sits on the `path` layer at a share of the path's length (0
 * its start, 1 its end): the layer's keyed `progress` track, or with no keys this `progress`. A closed path wraps
 * round (0 to 3 is three laps); an open one stops at its ends. The layer's own x and y are added on top, in its
 * parent's pixels (0, 0 sits on the path), and with `turn` it turns with the path, its own rotation added.
 */
export declare const AnimPathConstraintSchema: z.ZodObject<{
    id: z.ZodString;
    type: z.ZodLiteral<"path">;
    node: z.ZodString;
    path: z.ZodString;
    progress: z.ZodOptional<z.ZodNumber>;
    turn: z.ZodOptional<z.ZodLiteral<true>>;
}, z.core.$strict>;
export type AnimPathConstraint = z.infer<typeof AnimPathConstraintSchema>;
export declare const AnimConstraintSchema: z.ZodDiscriminatedUnion<[z.ZodObject<{
    id: z.ZodString;
    type: z.ZodLiteral<"ik">;
    bones: z.ZodTuple<[z.ZodString, z.ZodString], null>;
    target: z.ZodString;
    bend: z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<-1>]>;
    mix: z.ZodOptional<z.ZodNumber>;
    foot: z.ZodOptional<z.ZodString>;
}, z.core.$strict>, z.ZodObject<{
    id: z.ZodString;
    type: z.ZodLiteral<"path">;
    node: z.ZodString;
    path: z.ZodString;
    progress: z.ZodOptional<z.ZodNumber>;
    turn: z.ZodOptional<z.ZodLiteral<true>>;
}, z.core.$strict>], "type">;
export type AnimConstraint = z.infer<typeof AnimConstraintSchema>;
/** The IK constraints of a document (the others make layers follow paths). */
export declare const ikConstraintsOf: (doc: {
    constraints?: AnimConstraint[];
}) => AnimIkConstraint[];
/** Every layer a constraint names. */
export declare const constraintNodes: (c: AnimConstraint) => string[];
/**
 * Nested animations (plan 038): an animation can keep other animations inside itself, in `parts`, and an instance plays
 * one by a `src` of `part:<id>`. A part is a whole animation with its own layers, clips and (its own) parts, so it has
 * its own timeline; it is saved with the file it is in, and is not an asset until it is exported to the Library.
 */
export declare const PART_PREFIX: "part:";
/** The `src` of an instance that plays the part `id`. */
export declare const partRef: (id: string) => string;
/** The part id an instance `src` names, or null when it names a Library animation. */
export declare const partIdOf: (src: string) => string | null;
/** How many animations may be inside each other (the root is the first). */
export declare const MAX_PART_DEPTH = 5;
export declare const MAX_PARTS = 32;
export declare const AnimationDocSchema: z.ZodObject<{
    format: z.ZodLiteral<"vortex-animation">;
    version: z.ZodLiteral<1>;
    size: z.ZodObject<{
        w: z.ZodNumber;
        h: z.ZodNumber;
    }, z.core.$strict>;
    profile: z.ZodOptional<z.ZodEnum<{
        effect: "effect";
        standard: "standard";
        frames: "frames";
        sprite: "sprite";
    }>>;
    frameSources: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodString, z.ZodString]>>>;
    ground: z.ZodOptional<z.ZodNumber>;
    groundOffset: z.ZodOptional<z.ZodNumber>;
    faces: z.ZodOptional<z.ZodEnum<{
        left: "left";
        right: "right";
    }>>;
    fps: z.ZodOptional<z.ZodNumber>;
    physics: z.ZodOptional<z.ZodObject<{
        gravity: z.ZodOptional<z.ZodNumber>;
        jump: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>>;
    params: z.ZodOptional<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        default: z.ZodNumber;
        min: z.ZodOptional<z.ZodNumber>;
        max: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>>>;
    nodes: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
        origin: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
        blend: z.ZodOptional<z.ZodEnum<{
            add: "add";
            overlay: "overlay";
            multiply: "multiply";
            screen: "screen";
            darken: "darken";
            lighten: "lighten";
            "soft-light": "soft-light";
            "hard-light": "hard-light";
            difference: "difference";
        }>>;
        blur: z.ZodOptional<z.ZodNumber>;
        motionBlur: z.ZodOptional<z.ZodNumber>;
        tint: z.ZodOptional<z.ZodString>;
        flash: z.ZodOptional<z.ZodNumber>;
        flashColor: z.ZodOptional<z.ZodString>;
        mask: z.ZodOptional<z.ZodLiteral<true>>;
        type: z.ZodLiteral<"group">;
        id: z.ZodString;
        parent: z.ZodOptional<z.ZodString>;
        x: z.ZodOptional<z.ZodNumber>;
        y: z.ZodOptional<z.ZodNumber>;
        rotation: z.ZodOptional<z.ZodNumber>;
        scale: z.ZodOptional<z.ZodNumber>;
        scaleY: z.ZodOptional<z.ZodNumber>;
        pivot: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
        size: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
        opacity: z.ZodOptional<z.ZodNumber>;
        label: z.ZodOptional<z.ZodString>;
        drawRank: z.ZodOptional<z.ZodNumber>;
        autoName: z.ZodOptional<z.ZodBoolean>;
        locked: z.ZodOptional<z.ZodBoolean>;
        hidden: z.ZodOptional<z.ZodBoolean>;
        behaviors: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
            type: z.ZodLiteral<"sway">;
            amount: z.ZodNumber;
            period: z.ZodNumber;
            lag: z.ZodOptional<z.ZodNumber>;
            phase: z.ZodOptional<z.ZodNumber>;
            amountParam: z.ZodOptional<z.ZodString>;
            push: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"bob">;
            amount: z.ZodNumber;
            period: z.ZodNumber;
            tilt: z.ZodOptional<z.ZodNumber>;
            phase: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"spin">;
            rate: z.ZodNumber;
            param: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"flicker">;
            amount: z.ZodNumber;
            period: z.ZodNumber;
            noise: z.ZodOptional<z.ZodBoolean>;
            target: z.ZodOptional<z.ZodEnum<{
                scale: "scale";
                intensity: "intensity";
                opacity: "opacity";
            }>>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"wave">;
            amount: z.ZodNumber;
            period: z.ZodNumber;
            waves: z.ZodOptional<z.ZodNumber>;
            pin: z.ZodOptional<z.ZodEnum<{
                left: "left";
                right: "right";
                top: "top";
                bottom: "bottom";
            }>>;
            phase: z.ZodOptional<z.ZodNumber>;
            amountParam: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"scroll">;
            speedX: z.ZodNumber;
            speedY: z.ZodNumber;
            tile: z.ZodOptional<z.ZodEnum<{
                x: "x";
                y: "y";
                both: "both";
            }>>;
            param: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"spring">;
            stiffness: z.ZodNumber;
            damping: z.ZodNumber;
            gravity: z.ZodOptional<z.ZodNumber>;
            air: z.ZodOptional<z.ZodNumber>;
            param: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"trail">;
            count: z.ZodNumber;
            gap: z.ZodNumber;
            opacity: z.ZodNumber;
            fade: z.ZodOptional<z.ZodNumber>;
            tint: z.ZodOptional<z.ZodString>;
            blend: z.ZodOptional<z.ZodEnum<{
                add: "add";
                overlay: "overlay";
                multiply: "multiply";
                screen: "screen";
                darken: "darken";
                lighten: "lighten";
                "soft-light": "soft-light";
                "hard-light": "hard-light";
                difference: "difference";
            }>>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"tiltShift">;
            focus: z.ZodNumber;
            band: z.ZodNumber;
            blur: z.ZodNumber;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"shake">;
            amount: z.ZodNumber;
            turn: z.ZodOptional<z.ZodNumber>;
            rate: z.ZodNumber;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"bloom">;
            threshold: z.ZodNumber;
            strength: z.ZodNumber;
            radius: z.ZodNumber;
        }, z.core.$strict>], "type">>>;
        emissive: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"anchor">;
        role: z.ZodOptional<z.ZodEnum<{
            head: "head";
            root: "root";
            hips: "hips";
            spine: "spine";
            neck: "neck";
            "shoulder-l": "shoulder-l";
            "arm-l": "arm-l";
            "forearm-l": "forearm-l";
            "hand-l": "hand-l";
            "shoulder-r": "shoulder-r";
            "arm-r": "arm-r";
            "forearm-r": "forearm-r";
            "hand-r": "hand-r";
            "hip-l": "hip-l";
            "thigh-l": "thigh-l";
            "shin-l": "shin-l";
            "foot-l": "foot-l";
            "hip-r": "hip-r";
            "thigh-r": "thigh-r";
            "shin-r": "shin-r";
            "foot-r": "foot-r";
        }>>;
        id: z.ZodString;
        parent: z.ZodOptional<z.ZodString>;
        x: z.ZodOptional<z.ZodNumber>;
        y: z.ZodOptional<z.ZodNumber>;
        rotation: z.ZodOptional<z.ZodNumber>;
        scale: z.ZodOptional<z.ZodNumber>;
        scaleY: z.ZodOptional<z.ZodNumber>;
        pivot: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
        size: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
        opacity: z.ZodOptional<z.ZodNumber>;
        label: z.ZodOptional<z.ZodString>;
        drawRank: z.ZodOptional<z.ZodNumber>;
        autoName: z.ZodOptional<z.ZodBoolean>;
        locked: z.ZodOptional<z.ZodBoolean>;
        hidden: z.ZodOptional<z.ZodBoolean>;
        behaviors: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
            type: z.ZodLiteral<"sway">;
            amount: z.ZodNumber;
            period: z.ZodNumber;
            lag: z.ZodOptional<z.ZodNumber>;
            phase: z.ZodOptional<z.ZodNumber>;
            amountParam: z.ZodOptional<z.ZodString>;
            push: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"bob">;
            amount: z.ZodNumber;
            period: z.ZodNumber;
            tilt: z.ZodOptional<z.ZodNumber>;
            phase: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"spin">;
            rate: z.ZodNumber;
            param: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"flicker">;
            amount: z.ZodNumber;
            period: z.ZodNumber;
            noise: z.ZodOptional<z.ZodBoolean>;
            target: z.ZodOptional<z.ZodEnum<{
                scale: "scale";
                intensity: "intensity";
                opacity: "opacity";
            }>>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"wave">;
            amount: z.ZodNumber;
            period: z.ZodNumber;
            waves: z.ZodOptional<z.ZodNumber>;
            pin: z.ZodOptional<z.ZodEnum<{
                left: "left";
                right: "right";
                top: "top";
                bottom: "bottom";
            }>>;
            phase: z.ZodOptional<z.ZodNumber>;
            amountParam: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"scroll">;
            speedX: z.ZodNumber;
            speedY: z.ZodNumber;
            tile: z.ZodOptional<z.ZodEnum<{
                x: "x";
                y: "y";
                both: "both";
            }>>;
            param: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"spring">;
            stiffness: z.ZodNumber;
            damping: z.ZodNumber;
            gravity: z.ZodOptional<z.ZodNumber>;
            air: z.ZodOptional<z.ZodNumber>;
            param: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"trail">;
            count: z.ZodNumber;
            gap: z.ZodNumber;
            opacity: z.ZodNumber;
            fade: z.ZodOptional<z.ZodNumber>;
            tint: z.ZodOptional<z.ZodString>;
            blend: z.ZodOptional<z.ZodEnum<{
                add: "add";
                overlay: "overlay";
                multiply: "multiply";
                screen: "screen";
                darken: "darken";
                lighten: "lighten";
                "soft-light": "soft-light";
                "hard-light": "hard-light";
                difference: "difference";
            }>>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"tiltShift">;
            focus: z.ZodNumber;
            band: z.ZodNumber;
            blur: z.ZodNumber;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"shake">;
            amount: z.ZodNumber;
            turn: z.ZodOptional<z.ZodNumber>;
            rate: z.ZodNumber;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"bloom">;
            threshold: z.ZodNumber;
            strength: z.ZodNumber;
            radius: z.ZodNumber;
        }, z.core.$strict>], "type">>>;
        emissive: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"bone">;
        length: z.ZodNumber;
        color: z.ZodOptional<z.ZodString>;
        role: z.ZodOptional<z.ZodEnum<{
            head: "head";
            root: "root";
            hips: "hips";
            spine: "spine";
            neck: "neck";
            "shoulder-l": "shoulder-l";
            "arm-l": "arm-l";
            "forearm-l": "forearm-l";
            "hand-l": "hand-l";
            "shoulder-r": "shoulder-r";
            "arm-r": "arm-r";
            "forearm-r": "forearm-r";
            "hand-r": "hand-r";
            "hip-l": "hip-l";
            "thigh-l": "thigh-l";
            "shin-l": "shin-l";
            "foot-l": "foot-l";
            "hip-r": "hip-r";
            "thigh-r": "thigh-r";
            "shin-r": "shin-r";
            "foot-r": "foot-r";
        }>>;
        id: z.ZodString;
        parent: z.ZodOptional<z.ZodString>;
        x: z.ZodOptional<z.ZodNumber>;
        y: z.ZodOptional<z.ZodNumber>;
        rotation: z.ZodOptional<z.ZodNumber>;
        scale: z.ZodOptional<z.ZodNumber>;
        scaleY: z.ZodOptional<z.ZodNumber>;
        pivot: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
        size: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
        opacity: z.ZodOptional<z.ZodNumber>;
        label: z.ZodOptional<z.ZodString>;
        drawRank: z.ZodOptional<z.ZodNumber>;
        autoName: z.ZodOptional<z.ZodBoolean>;
        locked: z.ZodOptional<z.ZodBoolean>;
        hidden: z.ZodOptional<z.ZodBoolean>;
        behaviors: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
            type: z.ZodLiteral<"sway">;
            amount: z.ZodNumber;
            period: z.ZodNumber;
            lag: z.ZodOptional<z.ZodNumber>;
            phase: z.ZodOptional<z.ZodNumber>;
            amountParam: z.ZodOptional<z.ZodString>;
            push: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"bob">;
            amount: z.ZodNumber;
            period: z.ZodNumber;
            tilt: z.ZodOptional<z.ZodNumber>;
            phase: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"spin">;
            rate: z.ZodNumber;
            param: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"flicker">;
            amount: z.ZodNumber;
            period: z.ZodNumber;
            noise: z.ZodOptional<z.ZodBoolean>;
            target: z.ZodOptional<z.ZodEnum<{
                scale: "scale";
                intensity: "intensity";
                opacity: "opacity";
            }>>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"wave">;
            amount: z.ZodNumber;
            period: z.ZodNumber;
            waves: z.ZodOptional<z.ZodNumber>;
            pin: z.ZodOptional<z.ZodEnum<{
                left: "left";
                right: "right";
                top: "top";
                bottom: "bottom";
            }>>;
            phase: z.ZodOptional<z.ZodNumber>;
            amountParam: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"scroll">;
            speedX: z.ZodNumber;
            speedY: z.ZodNumber;
            tile: z.ZodOptional<z.ZodEnum<{
                x: "x";
                y: "y";
                both: "both";
            }>>;
            param: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"spring">;
            stiffness: z.ZodNumber;
            damping: z.ZodNumber;
            gravity: z.ZodOptional<z.ZodNumber>;
            air: z.ZodOptional<z.ZodNumber>;
            param: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"trail">;
            count: z.ZodNumber;
            gap: z.ZodNumber;
            opacity: z.ZodNumber;
            fade: z.ZodOptional<z.ZodNumber>;
            tint: z.ZodOptional<z.ZodString>;
            blend: z.ZodOptional<z.ZodEnum<{
                add: "add";
                overlay: "overlay";
                multiply: "multiply";
                screen: "screen";
                darken: "darken";
                lighten: "lighten";
                "soft-light": "soft-light";
                "hard-light": "hard-light";
                difference: "difference";
            }>>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"tiltShift">;
            focus: z.ZodNumber;
            band: z.ZodNumber;
            blur: z.ZodNumber;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"shake">;
            amount: z.ZodNumber;
            turn: z.ZodOptional<z.ZodNumber>;
            rate: z.ZodNumber;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"bloom">;
            threshold: z.ZodNumber;
            strength: z.ZodNumber;
            radius: z.ZodNumber;
        }, z.core.$strict>], "type">>>;
        emissive: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>, z.ZodObject<{
        src: z.ZodUnion<readonly [z.ZodString, z.ZodString]>;
        clip: z.ZodOptional<z.ZodString>;
        phase: z.ZodOptional<z.ZodNumber>;
        wear: z.ZodOptional<z.ZodArray<z.ZodString>>;
        facing: z.ZodOptional<z.ZodEnum<{
            left: "left";
            right: "right";
        }>>;
        start: z.ZodOptional<z.ZodNumber>;
        beforeStart: z.ZodOptional<z.ZodEnum<{
            hidden: "hidden";
            first: "first";
        }>>;
        repeat: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodLiteral<"forever">]>>;
        speed: z.ZodOptional<z.ZodNumber>;
        blend: z.ZodOptional<z.ZodEnum<{
            add: "add";
            overlay: "overlay";
            multiply: "multiply";
            screen: "screen";
            darken: "darken";
            lighten: "lighten";
            "soft-light": "soft-light";
            "hard-light": "hard-light";
            difference: "difference";
        }>>;
        blur: z.ZodOptional<z.ZodNumber>;
        motionBlur: z.ZodOptional<z.ZodNumber>;
        tint: z.ZodOptional<z.ZodString>;
        flash: z.ZodOptional<z.ZodNumber>;
        flashColor: z.ZodOptional<z.ZodString>;
        mask: z.ZodOptional<z.ZodLiteral<true>>;
        type: z.ZodLiteral<"instance">;
        id: z.ZodString;
        parent: z.ZodOptional<z.ZodString>;
        x: z.ZodOptional<z.ZodNumber>;
        y: z.ZodOptional<z.ZodNumber>;
        rotation: z.ZodOptional<z.ZodNumber>;
        scale: z.ZodOptional<z.ZodNumber>;
        scaleY: z.ZodOptional<z.ZodNumber>;
        pivot: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
        size: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
        opacity: z.ZodOptional<z.ZodNumber>;
        label: z.ZodOptional<z.ZodString>;
        drawRank: z.ZodOptional<z.ZodNumber>;
        autoName: z.ZodOptional<z.ZodBoolean>;
        locked: z.ZodOptional<z.ZodBoolean>;
        hidden: z.ZodOptional<z.ZodBoolean>;
        behaviors: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
            type: z.ZodLiteral<"sway">;
            amount: z.ZodNumber;
            period: z.ZodNumber;
            lag: z.ZodOptional<z.ZodNumber>;
            phase: z.ZodOptional<z.ZodNumber>;
            amountParam: z.ZodOptional<z.ZodString>;
            push: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"bob">;
            amount: z.ZodNumber;
            period: z.ZodNumber;
            tilt: z.ZodOptional<z.ZodNumber>;
            phase: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"spin">;
            rate: z.ZodNumber;
            param: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"flicker">;
            amount: z.ZodNumber;
            period: z.ZodNumber;
            noise: z.ZodOptional<z.ZodBoolean>;
            target: z.ZodOptional<z.ZodEnum<{
                scale: "scale";
                intensity: "intensity";
                opacity: "opacity";
            }>>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"wave">;
            amount: z.ZodNumber;
            period: z.ZodNumber;
            waves: z.ZodOptional<z.ZodNumber>;
            pin: z.ZodOptional<z.ZodEnum<{
                left: "left";
                right: "right";
                top: "top";
                bottom: "bottom";
            }>>;
            phase: z.ZodOptional<z.ZodNumber>;
            amountParam: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"scroll">;
            speedX: z.ZodNumber;
            speedY: z.ZodNumber;
            tile: z.ZodOptional<z.ZodEnum<{
                x: "x";
                y: "y";
                both: "both";
            }>>;
            param: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"spring">;
            stiffness: z.ZodNumber;
            damping: z.ZodNumber;
            gravity: z.ZodOptional<z.ZodNumber>;
            air: z.ZodOptional<z.ZodNumber>;
            param: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"trail">;
            count: z.ZodNumber;
            gap: z.ZodNumber;
            opacity: z.ZodNumber;
            fade: z.ZodOptional<z.ZodNumber>;
            tint: z.ZodOptional<z.ZodString>;
            blend: z.ZodOptional<z.ZodEnum<{
                add: "add";
                overlay: "overlay";
                multiply: "multiply";
                screen: "screen";
                darken: "darken";
                lighten: "lighten";
                "soft-light": "soft-light";
                "hard-light": "hard-light";
                difference: "difference";
            }>>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"tiltShift">;
            focus: z.ZodNumber;
            band: z.ZodNumber;
            blur: z.ZodNumber;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"shake">;
            amount: z.ZodNumber;
            turn: z.ZodOptional<z.ZodNumber>;
            rate: z.ZodNumber;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"bloom">;
            threshold: z.ZodNumber;
            strength: z.ZodNumber;
            radius: z.ZodNumber;
        }, z.core.$strict>], "type">>>;
        emissive: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>, z.ZodObject<{
        src: z.ZodUnion<readonly [z.ZodString, z.ZodString]>;
        slot: z.ZodOptional<z.ZodString>;
        mesh: z.ZodOptional<z.ZodObject<{
            points: z.ZodArray<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
            triangles: z.ZodArray<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
            bind: z.ZodOptional<z.ZodObject<{
                bones: z.ZodArray<z.ZodString>;
                points: z.ZodArray<z.ZodArray<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>>;
            }, z.core.$strict>>;
        }, z.core.$strict>>;
        blend: z.ZodOptional<z.ZodEnum<{
            add: "add";
            overlay: "overlay";
            multiply: "multiply";
            screen: "screen";
            darken: "darken";
            lighten: "lighten";
            "soft-light": "soft-light";
            "hard-light": "hard-light";
            difference: "difference";
        }>>;
        blur: z.ZodOptional<z.ZodNumber>;
        motionBlur: z.ZodOptional<z.ZodNumber>;
        tint: z.ZodOptional<z.ZodString>;
        flash: z.ZodOptional<z.ZodNumber>;
        flashColor: z.ZodOptional<z.ZodString>;
        mask: z.ZodOptional<z.ZodLiteral<true>>;
        type: z.ZodLiteral<"image">;
        id: z.ZodString;
        parent: z.ZodOptional<z.ZodString>;
        x: z.ZodOptional<z.ZodNumber>;
        y: z.ZodOptional<z.ZodNumber>;
        rotation: z.ZodOptional<z.ZodNumber>;
        scale: z.ZodOptional<z.ZodNumber>;
        scaleY: z.ZodOptional<z.ZodNumber>;
        pivot: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
        size: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
        opacity: z.ZodOptional<z.ZodNumber>;
        label: z.ZodOptional<z.ZodString>;
        drawRank: z.ZodOptional<z.ZodNumber>;
        autoName: z.ZodOptional<z.ZodBoolean>;
        locked: z.ZodOptional<z.ZodBoolean>;
        hidden: z.ZodOptional<z.ZodBoolean>;
        behaviors: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
            type: z.ZodLiteral<"sway">;
            amount: z.ZodNumber;
            period: z.ZodNumber;
            lag: z.ZodOptional<z.ZodNumber>;
            phase: z.ZodOptional<z.ZodNumber>;
            amountParam: z.ZodOptional<z.ZodString>;
            push: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"bob">;
            amount: z.ZodNumber;
            period: z.ZodNumber;
            tilt: z.ZodOptional<z.ZodNumber>;
            phase: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"spin">;
            rate: z.ZodNumber;
            param: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"flicker">;
            amount: z.ZodNumber;
            period: z.ZodNumber;
            noise: z.ZodOptional<z.ZodBoolean>;
            target: z.ZodOptional<z.ZodEnum<{
                scale: "scale";
                intensity: "intensity";
                opacity: "opacity";
            }>>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"wave">;
            amount: z.ZodNumber;
            period: z.ZodNumber;
            waves: z.ZodOptional<z.ZodNumber>;
            pin: z.ZodOptional<z.ZodEnum<{
                left: "left";
                right: "right";
                top: "top";
                bottom: "bottom";
            }>>;
            phase: z.ZodOptional<z.ZodNumber>;
            amountParam: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"scroll">;
            speedX: z.ZodNumber;
            speedY: z.ZodNumber;
            tile: z.ZodOptional<z.ZodEnum<{
                x: "x";
                y: "y";
                both: "both";
            }>>;
            param: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"spring">;
            stiffness: z.ZodNumber;
            damping: z.ZodNumber;
            gravity: z.ZodOptional<z.ZodNumber>;
            air: z.ZodOptional<z.ZodNumber>;
            param: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"trail">;
            count: z.ZodNumber;
            gap: z.ZodNumber;
            opacity: z.ZodNumber;
            fade: z.ZodOptional<z.ZodNumber>;
            tint: z.ZodOptional<z.ZodString>;
            blend: z.ZodOptional<z.ZodEnum<{
                add: "add";
                overlay: "overlay";
                multiply: "multiply";
                screen: "screen";
                darken: "darken";
                lighten: "lighten";
                "soft-light": "soft-light";
                "hard-light": "hard-light";
                difference: "difference";
            }>>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"tiltShift">;
            focus: z.ZodNumber;
            band: z.ZodNumber;
            blur: z.ZodNumber;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"shake">;
            amount: z.ZodNumber;
            turn: z.ZodOptional<z.ZodNumber>;
            rate: z.ZodNumber;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"bloom">;
            threshold: z.ZodNumber;
            strength: z.ZodNumber;
            radius: z.ZodNumber;
        }, z.core.$strict>], "type">>>;
        emissive: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>, z.ZodObject<{
        form: z.ZodDiscriminatedUnion<[z.ZodObject<{
            kind: z.ZodLiteral<"rect">;
            radius: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strict>, z.ZodObject<{
            kind: z.ZodLiteral<"ellipse">;
        }, z.core.$strict>, z.ZodObject<{
            kind: z.ZodLiteral<"bezier">;
            points: z.ZodArray<z.ZodObject<{
                x: z.ZodNumber;
                y: z.ZodNumber;
                in: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
                out: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
                smooth: z.ZodOptional<z.ZodLiteral<true>>;
            }, z.core.$strict>>;
            closed: z.ZodOptional<z.ZodLiteral<true>>;
        }, z.core.$strict>], "kind">;
        fill: z.ZodOptional<z.ZodString>;
        blend: z.ZodOptional<z.ZodEnum<{
            add: "add";
            overlay: "overlay";
            multiply: "multiply";
            screen: "screen";
            darken: "darken";
            lighten: "lighten";
            "soft-light": "soft-light";
            "hard-light": "hard-light";
            difference: "difference";
        }>>;
        blur: z.ZodOptional<z.ZodNumber>;
        motionBlur: z.ZodOptional<z.ZodNumber>;
        tint: z.ZodOptional<z.ZodString>;
        flash: z.ZodOptional<z.ZodNumber>;
        flashColor: z.ZodOptional<z.ZodString>;
        mask: z.ZodOptional<z.ZodLiteral<true>>;
        type: z.ZodLiteral<"shape">;
        id: z.ZodString;
        parent: z.ZodOptional<z.ZodString>;
        x: z.ZodOptional<z.ZodNumber>;
        y: z.ZodOptional<z.ZodNumber>;
        rotation: z.ZodOptional<z.ZodNumber>;
        scale: z.ZodOptional<z.ZodNumber>;
        scaleY: z.ZodOptional<z.ZodNumber>;
        pivot: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
        size: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
        opacity: z.ZodOptional<z.ZodNumber>;
        label: z.ZodOptional<z.ZodString>;
        drawRank: z.ZodOptional<z.ZodNumber>;
        autoName: z.ZodOptional<z.ZodBoolean>;
        locked: z.ZodOptional<z.ZodBoolean>;
        hidden: z.ZodOptional<z.ZodBoolean>;
        behaviors: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
            type: z.ZodLiteral<"sway">;
            amount: z.ZodNumber;
            period: z.ZodNumber;
            lag: z.ZodOptional<z.ZodNumber>;
            phase: z.ZodOptional<z.ZodNumber>;
            amountParam: z.ZodOptional<z.ZodString>;
            push: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"bob">;
            amount: z.ZodNumber;
            period: z.ZodNumber;
            tilt: z.ZodOptional<z.ZodNumber>;
            phase: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"spin">;
            rate: z.ZodNumber;
            param: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"flicker">;
            amount: z.ZodNumber;
            period: z.ZodNumber;
            noise: z.ZodOptional<z.ZodBoolean>;
            target: z.ZodOptional<z.ZodEnum<{
                scale: "scale";
                intensity: "intensity";
                opacity: "opacity";
            }>>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"wave">;
            amount: z.ZodNumber;
            period: z.ZodNumber;
            waves: z.ZodOptional<z.ZodNumber>;
            pin: z.ZodOptional<z.ZodEnum<{
                left: "left";
                right: "right";
                top: "top";
                bottom: "bottom";
            }>>;
            phase: z.ZodOptional<z.ZodNumber>;
            amountParam: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"scroll">;
            speedX: z.ZodNumber;
            speedY: z.ZodNumber;
            tile: z.ZodOptional<z.ZodEnum<{
                x: "x";
                y: "y";
                both: "both";
            }>>;
            param: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"spring">;
            stiffness: z.ZodNumber;
            damping: z.ZodNumber;
            gravity: z.ZodOptional<z.ZodNumber>;
            air: z.ZodOptional<z.ZodNumber>;
            param: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"trail">;
            count: z.ZodNumber;
            gap: z.ZodNumber;
            opacity: z.ZodNumber;
            fade: z.ZodOptional<z.ZodNumber>;
            tint: z.ZodOptional<z.ZodString>;
            blend: z.ZodOptional<z.ZodEnum<{
                add: "add";
                overlay: "overlay";
                multiply: "multiply";
                screen: "screen";
                darken: "darken";
                lighten: "lighten";
                "soft-light": "soft-light";
                "hard-light": "hard-light";
                difference: "difference";
            }>>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"tiltShift">;
            focus: z.ZodNumber;
            band: z.ZodNumber;
            blur: z.ZodNumber;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"shake">;
            amount: z.ZodNumber;
            turn: z.ZodOptional<z.ZodNumber>;
            rate: z.ZodNumber;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"bloom">;
            threshold: z.ZodNumber;
            strength: z.ZodNumber;
            radius: z.ZodNumber;
        }, z.core.$strict>], "type">>>;
        emissive: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"light">;
        kind: z.ZodEnum<{
            point: "point";
            directional: "directional";
            ambient: "ambient";
            spot: "spot";
        }>;
        color: z.ZodOptional<z.ZodString>;
        intensity: z.ZodOptional<z.ZodNumber>;
        radius: z.ZodOptional<z.ZodNumber>;
        falloff: z.ZodOptional<z.ZodEnum<{
            linear: "linear";
            soft: "soft";
            sharp: "sharp";
        }>>;
        height: z.ZodOptional<z.ZodNumber>;
        elevation: z.ZodOptional<z.ZodNumber>;
        cone: z.ZodOptional<z.ZodNumber>;
        softness: z.ZodOptional<z.ZodNumber>;
        id: z.ZodString;
        parent: z.ZodOptional<z.ZodString>;
        x: z.ZodOptional<z.ZodNumber>;
        y: z.ZodOptional<z.ZodNumber>;
        rotation: z.ZodOptional<z.ZodNumber>;
        scale: z.ZodOptional<z.ZodNumber>;
        scaleY: z.ZodOptional<z.ZodNumber>;
        pivot: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
        size: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
        opacity: z.ZodOptional<z.ZodNumber>;
        label: z.ZodOptional<z.ZodString>;
        drawRank: z.ZodOptional<z.ZodNumber>;
        autoName: z.ZodOptional<z.ZodBoolean>;
        locked: z.ZodOptional<z.ZodBoolean>;
        hidden: z.ZodOptional<z.ZodBoolean>;
        behaviors: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
            type: z.ZodLiteral<"sway">;
            amount: z.ZodNumber;
            period: z.ZodNumber;
            lag: z.ZodOptional<z.ZodNumber>;
            phase: z.ZodOptional<z.ZodNumber>;
            amountParam: z.ZodOptional<z.ZodString>;
            push: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"bob">;
            amount: z.ZodNumber;
            period: z.ZodNumber;
            tilt: z.ZodOptional<z.ZodNumber>;
            phase: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"spin">;
            rate: z.ZodNumber;
            param: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"flicker">;
            amount: z.ZodNumber;
            period: z.ZodNumber;
            noise: z.ZodOptional<z.ZodBoolean>;
            target: z.ZodOptional<z.ZodEnum<{
                scale: "scale";
                intensity: "intensity";
                opacity: "opacity";
            }>>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"wave">;
            amount: z.ZodNumber;
            period: z.ZodNumber;
            waves: z.ZodOptional<z.ZodNumber>;
            pin: z.ZodOptional<z.ZodEnum<{
                left: "left";
                right: "right";
                top: "top";
                bottom: "bottom";
            }>>;
            phase: z.ZodOptional<z.ZodNumber>;
            amountParam: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"scroll">;
            speedX: z.ZodNumber;
            speedY: z.ZodNumber;
            tile: z.ZodOptional<z.ZodEnum<{
                x: "x";
                y: "y";
                both: "both";
            }>>;
            param: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"spring">;
            stiffness: z.ZodNumber;
            damping: z.ZodNumber;
            gravity: z.ZodOptional<z.ZodNumber>;
            air: z.ZodOptional<z.ZodNumber>;
            param: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"trail">;
            count: z.ZodNumber;
            gap: z.ZodNumber;
            opacity: z.ZodNumber;
            fade: z.ZodOptional<z.ZodNumber>;
            tint: z.ZodOptional<z.ZodString>;
            blend: z.ZodOptional<z.ZodEnum<{
                add: "add";
                overlay: "overlay";
                multiply: "multiply";
                screen: "screen";
                darken: "darken";
                lighten: "lighten";
                "soft-light": "soft-light";
                "hard-light": "hard-light";
                difference: "difference";
            }>>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"tiltShift">;
            focus: z.ZodNumber;
            band: z.ZodNumber;
            blur: z.ZodNumber;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"shake">;
            amount: z.ZodNumber;
            turn: z.ZodOptional<z.ZodNumber>;
            rate: z.ZodNumber;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"bloom">;
            threshold: z.ZodNumber;
            strength: z.ZodNumber;
            radius: z.ZodNumber;
        }, z.core.$strict>], "type">>>;
        emissive: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>, z.ZodObject<{
        src: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodString]>>;
        form: z.ZodOptional<z.ZodEnum<{
            square: "square";
            glow: "glow";
            circle: "circle";
            diamond: "diamond";
            hexagon: "hexagon";
            star: "star";
        }>>;
        color: z.ZodOptional<z.ZodString>;
        colors: z.ZodOptional<z.ZodArray<z.ZodObject<{
            color: z.ZodString;
            share: z.ZodNumber;
        }, z.core.$strict>>>;
        particles: z.ZodOptional<z.ZodLiteral<"animation">>;
        clip: z.ZodOptional<z.ZodString>;
        rate: z.ZodOptional<z.ZodNumber>;
        burst: z.ZodOptional<z.ZodNumber>;
        every: z.ZodOptional<z.ZodNumber>;
        lifetime: z.ZodNumber;
        lifetimeSpread: z.ZodOptional<z.ZodNumber>;
        speed: z.ZodOptional<z.ZodNumber>;
        speedSpread: z.ZodOptional<z.ZodNumber>;
        direction: z.ZodOptional<z.ZodNumber>;
        spread: z.ZodOptional<z.ZodNumber>;
        gravity: z.ZodOptional<z.ZodNumber>;
        wind: z.ZodOptional<z.ZodNumber>;
        lifeOpacity: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
        lifeScale: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
        lifeTurn: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
        shape: z.ZodOptional<z.ZodEnum<{
            box: "box";
            line: "line";
            point: "point";
        }>>;
        area: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
        seed: z.ZodOptional<z.ZodNumber>;
        follow: z.ZodOptional<z.ZodLiteral<true>>;
        blend: z.ZodOptional<z.ZodEnum<{
            add: "add";
            overlay: "overlay";
            multiply: "multiply";
            screen: "screen";
            darken: "darken";
            lighten: "lighten";
            "soft-light": "soft-light";
            "hard-light": "hard-light";
            difference: "difference";
        }>>;
        blur: z.ZodOptional<z.ZodNumber>;
        motionBlur: z.ZodOptional<z.ZodNumber>;
        tint: z.ZodOptional<z.ZodString>;
        flash: z.ZodOptional<z.ZodNumber>;
        flashColor: z.ZodOptional<z.ZodString>;
        mask: z.ZodOptional<z.ZodLiteral<true>>;
        type: z.ZodLiteral<"emitter">;
        id: z.ZodString;
        parent: z.ZodOptional<z.ZodString>;
        x: z.ZodOptional<z.ZodNumber>;
        y: z.ZodOptional<z.ZodNumber>;
        rotation: z.ZodOptional<z.ZodNumber>;
        scale: z.ZodOptional<z.ZodNumber>;
        scaleY: z.ZodOptional<z.ZodNumber>;
        pivot: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
        size: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
        opacity: z.ZodOptional<z.ZodNumber>;
        label: z.ZodOptional<z.ZodString>;
        drawRank: z.ZodOptional<z.ZodNumber>;
        autoName: z.ZodOptional<z.ZodBoolean>;
        locked: z.ZodOptional<z.ZodBoolean>;
        hidden: z.ZodOptional<z.ZodBoolean>;
        behaviors: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
            type: z.ZodLiteral<"sway">;
            amount: z.ZodNumber;
            period: z.ZodNumber;
            lag: z.ZodOptional<z.ZodNumber>;
            phase: z.ZodOptional<z.ZodNumber>;
            amountParam: z.ZodOptional<z.ZodString>;
            push: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"bob">;
            amount: z.ZodNumber;
            period: z.ZodNumber;
            tilt: z.ZodOptional<z.ZodNumber>;
            phase: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"spin">;
            rate: z.ZodNumber;
            param: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"flicker">;
            amount: z.ZodNumber;
            period: z.ZodNumber;
            noise: z.ZodOptional<z.ZodBoolean>;
            target: z.ZodOptional<z.ZodEnum<{
                scale: "scale";
                intensity: "intensity";
                opacity: "opacity";
            }>>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"wave">;
            amount: z.ZodNumber;
            period: z.ZodNumber;
            waves: z.ZodOptional<z.ZodNumber>;
            pin: z.ZodOptional<z.ZodEnum<{
                left: "left";
                right: "right";
                top: "top";
                bottom: "bottom";
            }>>;
            phase: z.ZodOptional<z.ZodNumber>;
            amountParam: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"scroll">;
            speedX: z.ZodNumber;
            speedY: z.ZodNumber;
            tile: z.ZodOptional<z.ZodEnum<{
                x: "x";
                y: "y";
                both: "both";
            }>>;
            param: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"spring">;
            stiffness: z.ZodNumber;
            damping: z.ZodNumber;
            gravity: z.ZodOptional<z.ZodNumber>;
            air: z.ZodOptional<z.ZodNumber>;
            param: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"trail">;
            count: z.ZodNumber;
            gap: z.ZodNumber;
            opacity: z.ZodNumber;
            fade: z.ZodOptional<z.ZodNumber>;
            tint: z.ZodOptional<z.ZodString>;
            blend: z.ZodOptional<z.ZodEnum<{
                add: "add";
                overlay: "overlay";
                multiply: "multiply";
                screen: "screen";
                darken: "darken";
                lighten: "lighten";
                "soft-light": "soft-light";
                "hard-light": "hard-light";
                difference: "difference";
            }>>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"tiltShift">;
            focus: z.ZodNumber;
            band: z.ZodNumber;
            blur: z.ZodNumber;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"shake">;
            amount: z.ZodNumber;
            turn: z.ZodOptional<z.ZodNumber>;
            rate: z.ZodNumber;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"bloom">;
            threshold: z.ZodNumber;
            strength: z.ZodNumber;
            radius: z.ZodNumber;
        }, z.core.$strict>], "type">>>;
        emissive: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"path">;
        points: z.ZodArray<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
        closed: z.ZodOptional<z.ZodLiteral<true>>;
        straight: z.ZodOptional<z.ZodLiteral<true>>;
        id: z.ZodString;
        parent: z.ZodOptional<z.ZodString>;
        x: z.ZodOptional<z.ZodNumber>;
        y: z.ZodOptional<z.ZodNumber>;
        rotation: z.ZodOptional<z.ZodNumber>;
        scale: z.ZodOptional<z.ZodNumber>;
        scaleY: z.ZodOptional<z.ZodNumber>;
        pivot: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
        size: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
        opacity: z.ZodOptional<z.ZodNumber>;
        label: z.ZodOptional<z.ZodString>;
        drawRank: z.ZodOptional<z.ZodNumber>;
        autoName: z.ZodOptional<z.ZodBoolean>;
        locked: z.ZodOptional<z.ZodBoolean>;
        hidden: z.ZodOptional<z.ZodBoolean>;
        behaviors: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
            type: z.ZodLiteral<"sway">;
            amount: z.ZodNumber;
            period: z.ZodNumber;
            lag: z.ZodOptional<z.ZodNumber>;
            phase: z.ZodOptional<z.ZodNumber>;
            amountParam: z.ZodOptional<z.ZodString>;
            push: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"bob">;
            amount: z.ZodNumber;
            period: z.ZodNumber;
            tilt: z.ZodOptional<z.ZodNumber>;
            phase: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"spin">;
            rate: z.ZodNumber;
            param: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"flicker">;
            amount: z.ZodNumber;
            period: z.ZodNumber;
            noise: z.ZodOptional<z.ZodBoolean>;
            target: z.ZodOptional<z.ZodEnum<{
                scale: "scale";
                intensity: "intensity";
                opacity: "opacity";
            }>>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"wave">;
            amount: z.ZodNumber;
            period: z.ZodNumber;
            waves: z.ZodOptional<z.ZodNumber>;
            pin: z.ZodOptional<z.ZodEnum<{
                left: "left";
                right: "right";
                top: "top";
                bottom: "bottom";
            }>>;
            phase: z.ZodOptional<z.ZodNumber>;
            amountParam: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"scroll">;
            speedX: z.ZodNumber;
            speedY: z.ZodNumber;
            tile: z.ZodOptional<z.ZodEnum<{
                x: "x";
                y: "y";
                both: "both";
            }>>;
            param: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"spring">;
            stiffness: z.ZodNumber;
            damping: z.ZodNumber;
            gravity: z.ZodOptional<z.ZodNumber>;
            air: z.ZodOptional<z.ZodNumber>;
            param: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"trail">;
            count: z.ZodNumber;
            gap: z.ZodNumber;
            opacity: z.ZodNumber;
            fade: z.ZodOptional<z.ZodNumber>;
            tint: z.ZodOptional<z.ZodString>;
            blend: z.ZodOptional<z.ZodEnum<{
                add: "add";
                overlay: "overlay";
                multiply: "multiply";
                screen: "screen";
                darken: "darken";
                lighten: "lighten";
                "soft-light": "soft-light";
                "hard-light": "hard-light";
                difference: "difference";
            }>>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"tiltShift">;
            focus: z.ZodNumber;
            band: z.ZodNumber;
            blur: z.ZodNumber;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"shake">;
            amount: z.ZodNumber;
            turn: z.ZodOptional<z.ZodNumber>;
            rate: z.ZodNumber;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"bloom">;
            threshold: z.ZodNumber;
            strength: z.ZodNumber;
            radius: z.ZodNumber;
        }, z.core.$strict>], "type">>>;
        emissive: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>, z.ZodObject<{
        frameCanvas: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
        frameOrigin: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
        frameDuration: z.ZodOptional<z.ZodNumber>;
        frameOffset: z.ZodOptional<z.ZodNumber>;
        randomStart: z.ZodOptional<z.ZodBoolean>;
        framePlayback: z.ZodOptional<z.ZodEnum<{
            loop: "loop";
            once: "once";
            "ping-pong": "ping-pong";
        }>>;
        spriteOverrides: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
            playback: z.ZodOptional<z.ZodEnum<{
                loop: "loop";
                once: "once";
                "ping-pong": "ping-pong";
            }>>;
            offset: z.ZodOptional<z.ZodNumber>;
            randomStart: z.ZodOptional<z.ZodBoolean>;
            fps: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strict>>>;
        spriteLengths: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodNumber>>;
        spriteStarts: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodNumber>>;
        frames: z.ZodOptional<z.ZodArray<z.ZodObject<{
            src: z.ZodUnion<readonly [z.ZodString, z.ZodString]>;
            cell: z.ZodOptional<z.ZodNumber>;
            duration: z.ZodNumber;
            x: z.ZodOptional<z.ZodNumber>;
            y: z.ZodOptional<z.ZodNumber>;
            scaleX: z.ZodOptional<z.ZodNumber>;
            scaleY: z.ZodOptional<z.ZodNumber>;
            motion: z.ZodOptional<z.ZodObject<{
                x: z.ZodOptional<z.ZodNumber>;
                y: z.ZodOptional<z.ZodNumber>;
                rotation: z.ZodOptional<z.ZodNumber>;
                scaleX: z.ZodOptional<z.ZodNumber>;
                scaleY: z.ZodOptional<z.ZodNumber>;
                opacity: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strict>>;
            tween: z.ZodOptional<z.ZodEnum<{
                out: "out";
                in: "in";
                back: "back";
                linear: "linear";
                inOut: "inOut";
                hold: "hold";
                bounce: "bounce";
                elastic: "elastic";
            }>>;
            curve: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
            crossfade: z.ZodOptional<z.ZodBoolean>;
            crossfadeDuration: z.ZodOptional<z.ZodNumber>;
            tint: z.ZodOptional<z.ZodString>;
            flash: z.ZodOptional<z.ZodNumber>;
            flashColor: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>>>;
        sheet: z.ZodOptional<z.ZodObject<{
            src: z.ZodUnion<readonly [z.ZodString, z.ZodString]>;
            fps: z.ZodOptional<z.ZodNumber>;
            playback: z.ZodOptional<z.ZodEnum<{
                loop: "loop";
                once: "once";
                "ping-pong": "ping-pong";
            }>>;
            offset: z.ZodOptional<z.ZodNumber>;
            animated: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        playback: z.ZodDefault<z.ZodEnum<{
            loop: "loop";
            once: "once";
            "ping-pong": "ping-pong";
        }>>;
        mesh: z.ZodOptional<z.ZodObject<{
            points: z.ZodArray<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
            triangles: z.ZodArray<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
            bind: z.ZodOptional<z.ZodObject<{
                bones: z.ZodArray<z.ZodString>;
                points: z.ZodArray<z.ZodArray<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>>;
            }, z.core.$strict>>;
        }, z.core.$strict>>;
        blend: z.ZodOptional<z.ZodEnum<{
            add: "add";
            overlay: "overlay";
            multiply: "multiply";
            screen: "screen";
            darken: "darken";
            lighten: "lighten";
            "soft-light": "soft-light";
            "hard-light": "hard-light";
            difference: "difference";
        }>>;
        blur: z.ZodOptional<z.ZodNumber>;
        motionBlur: z.ZodOptional<z.ZodNumber>;
        tint: z.ZodOptional<z.ZodString>;
        flash: z.ZodOptional<z.ZodNumber>;
        flashColor: z.ZodOptional<z.ZodString>;
        mask: z.ZodOptional<z.ZodLiteral<true>>;
        type: z.ZodLiteral<"sprite">;
        id: z.ZodString;
        parent: z.ZodOptional<z.ZodString>;
        x: z.ZodOptional<z.ZodNumber>;
        y: z.ZodOptional<z.ZodNumber>;
        rotation: z.ZodOptional<z.ZodNumber>;
        scale: z.ZodOptional<z.ZodNumber>;
        scaleY: z.ZodOptional<z.ZodNumber>;
        pivot: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
        size: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
        opacity: z.ZodOptional<z.ZodNumber>;
        label: z.ZodOptional<z.ZodString>;
        drawRank: z.ZodOptional<z.ZodNumber>;
        autoName: z.ZodOptional<z.ZodBoolean>;
        locked: z.ZodOptional<z.ZodBoolean>;
        hidden: z.ZodOptional<z.ZodBoolean>;
        behaviors: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
            type: z.ZodLiteral<"sway">;
            amount: z.ZodNumber;
            period: z.ZodNumber;
            lag: z.ZodOptional<z.ZodNumber>;
            phase: z.ZodOptional<z.ZodNumber>;
            amountParam: z.ZodOptional<z.ZodString>;
            push: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"bob">;
            amount: z.ZodNumber;
            period: z.ZodNumber;
            tilt: z.ZodOptional<z.ZodNumber>;
            phase: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"spin">;
            rate: z.ZodNumber;
            param: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"flicker">;
            amount: z.ZodNumber;
            period: z.ZodNumber;
            noise: z.ZodOptional<z.ZodBoolean>;
            target: z.ZodOptional<z.ZodEnum<{
                scale: "scale";
                intensity: "intensity";
                opacity: "opacity";
            }>>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"wave">;
            amount: z.ZodNumber;
            period: z.ZodNumber;
            waves: z.ZodOptional<z.ZodNumber>;
            pin: z.ZodOptional<z.ZodEnum<{
                left: "left";
                right: "right";
                top: "top";
                bottom: "bottom";
            }>>;
            phase: z.ZodOptional<z.ZodNumber>;
            amountParam: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"scroll">;
            speedX: z.ZodNumber;
            speedY: z.ZodNumber;
            tile: z.ZodOptional<z.ZodEnum<{
                x: "x";
                y: "y";
                both: "both";
            }>>;
            param: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"spring">;
            stiffness: z.ZodNumber;
            damping: z.ZodNumber;
            gravity: z.ZodOptional<z.ZodNumber>;
            air: z.ZodOptional<z.ZodNumber>;
            param: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"trail">;
            count: z.ZodNumber;
            gap: z.ZodNumber;
            opacity: z.ZodNumber;
            fade: z.ZodOptional<z.ZodNumber>;
            tint: z.ZodOptional<z.ZodString>;
            blend: z.ZodOptional<z.ZodEnum<{
                add: "add";
                overlay: "overlay";
                multiply: "multiply";
                screen: "screen";
                darken: "darken";
                lighten: "lighten";
                "soft-light": "soft-light";
                "hard-light": "hard-light";
                difference: "difference";
            }>>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"tiltShift">;
            focus: z.ZodNumber;
            band: z.ZodNumber;
            blur: z.ZodNumber;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"shake">;
            amount: z.ZodNumber;
            turn: z.ZodOptional<z.ZodNumber>;
            rate: z.ZodNumber;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"bloom">;
            threshold: z.ZodNumber;
            strength: z.ZodNumber;
            radius: z.ZodNumber;
        }, z.core.$strict>], "type">>>;
        emissive: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"camera">;
        follow: z.ZodOptional<z.ZodObject<{
            target: z.ZodString;
            offset: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
            lag: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strict>>;
        bounds: z.ZodOptional<z.ZodString>;
        id: z.ZodString;
        parent: z.ZodOptional<z.ZodString>;
        x: z.ZodOptional<z.ZodNumber>;
        y: z.ZodOptional<z.ZodNumber>;
        rotation: z.ZodOptional<z.ZodNumber>;
        scale: z.ZodOptional<z.ZodNumber>;
        scaleY: z.ZodOptional<z.ZodNumber>;
        pivot: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
        size: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
        opacity: z.ZodOptional<z.ZodNumber>;
        label: z.ZodOptional<z.ZodString>;
        drawRank: z.ZodOptional<z.ZodNumber>;
        autoName: z.ZodOptional<z.ZodBoolean>;
        locked: z.ZodOptional<z.ZodBoolean>;
        hidden: z.ZodOptional<z.ZodBoolean>;
        behaviors: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
            type: z.ZodLiteral<"sway">;
            amount: z.ZodNumber;
            period: z.ZodNumber;
            lag: z.ZodOptional<z.ZodNumber>;
            phase: z.ZodOptional<z.ZodNumber>;
            amountParam: z.ZodOptional<z.ZodString>;
            push: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"bob">;
            amount: z.ZodNumber;
            period: z.ZodNumber;
            tilt: z.ZodOptional<z.ZodNumber>;
            phase: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"spin">;
            rate: z.ZodNumber;
            param: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"flicker">;
            amount: z.ZodNumber;
            period: z.ZodNumber;
            noise: z.ZodOptional<z.ZodBoolean>;
            target: z.ZodOptional<z.ZodEnum<{
                scale: "scale";
                intensity: "intensity";
                opacity: "opacity";
            }>>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"wave">;
            amount: z.ZodNumber;
            period: z.ZodNumber;
            waves: z.ZodOptional<z.ZodNumber>;
            pin: z.ZodOptional<z.ZodEnum<{
                left: "left";
                right: "right";
                top: "top";
                bottom: "bottom";
            }>>;
            phase: z.ZodOptional<z.ZodNumber>;
            amountParam: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"scroll">;
            speedX: z.ZodNumber;
            speedY: z.ZodNumber;
            tile: z.ZodOptional<z.ZodEnum<{
                x: "x";
                y: "y";
                both: "both";
            }>>;
            param: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"spring">;
            stiffness: z.ZodNumber;
            damping: z.ZodNumber;
            gravity: z.ZodOptional<z.ZodNumber>;
            air: z.ZodOptional<z.ZodNumber>;
            param: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"trail">;
            count: z.ZodNumber;
            gap: z.ZodNumber;
            opacity: z.ZodNumber;
            fade: z.ZodOptional<z.ZodNumber>;
            tint: z.ZodOptional<z.ZodString>;
            blend: z.ZodOptional<z.ZodEnum<{
                add: "add";
                overlay: "overlay";
                multiply: "multiply";
                screen: "screen";
                darken: "darken";
                lighten: "lighten";
                "soft-light": "soft-light";
                "hard-light": "hard-light";
                difference: "difference";
            }>>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"tiltShift">;
            focus: z.ZodNumber;
            band: z.ZodNumber;
            blur: z.ZodNumber;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"shake">;
            amount: z.ZodNumber;
            turn: z.ZodOptional<z.ZodNumber>;
            rate: z.ZodNumber;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"bloom">;
            threshold: z.ZodNumber;
            strength: z.ZodNumber;
            radius: z.ZodNumber;
        }, z.core.$strict>], "type">>>;
        emissive: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>], "type">>;
    clips: z.ZodOptional<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        loop: z.ZodEnum<{
            loop: "loop";
            hold: "hold";
            once: "once";
            "ping-pong": "ping-pong";
        }>;
        length: z.ZodNumber;
        nestedOnLoop: z.ZodOptional<z.ZodEnum<{
            restart: "restart";
            "play-on": "play-on";
        }>>;
        tracks: z.ZodRecord<z.ZodString, z.ZodObject<{
            x: z.ZodOptional<z.ZodArray<z.ZodObject<{
                t: z.ZodNumber;
                value: z.ZodNumber;
                ease: z.ZodOptional<z.ZodEnum<{
                    out: "out";
                    in: "in";
                    back: "back";
                    linear: "linear";
                    inOut: "inOut";
                    hold: "hold";
                    bounce: "bounce";
                    elastic: "elastic";
                }>>;
                curve: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
            }, z.core.$strict>>>;
            y: z.ZodOptional<z.ZodArray<z.ZodObject<{
                t: z.ZodNumber;
                value: z.ZodNumber;
                ease: z.ZodOptional<z.ZodEnum<{
                    out: "out";
                    in: "in";
                    back: "back";
                    linear: "linear";
                    inOut: "inOut";
                    hold: "hold";
                    bounce: "bounce";
                    elastic: "elastic";
                }>>;
                curve: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
            }, z.core.$strict>>>;
            rotation: z.ZodOptional<z.ZodArray<z.ZodObject<{
                t: z.ZodNumber;
                value: z.ZodNumber;
                ease: z.ZodOptional<z.ZodEnum<{
                    out: "out";
                    in: "in";
                    back: "back";
                    linear: "linear";
                    inOut: "inOut";
                    hold: "hold";
                    bounce: "bounce";
                    elastic: "elastic";
                }>>;
                curve: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
            }, z.core.$strict>>>;
            scale: z.ZodOptional<z.ZodArray<z.ZodObject<{
                t: z.ZodNumber;
                value: z.ZodNumber;
                ease: z.ZodOptional<z.ZodEnum<{
                    out: "out";
                    in: "in";
                    back: "back";
                    linear: "linear";
                    inOut: "inOut";
                    hold: "hold";
                    bounce: "bounce";
                    elastic: "elastic";
                }>>;
                curve: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
            }, z.core.$strict>>>;
            scaleY: z.ZodOptional<z.ZodArray<z.ZodObject<{
                t: z.ZodNumber;
                value: z.ZodNumber;
                ease: z.ZodOptional<z.ZodEnum<{
                    out: "out";
                    in: "in";
                    back: "back";
                    linear: "linear";
                    inOut: "inOut";
                    hold: "hold";
                    bounce: "bounce";
                    elastic: "elastic";
                }>>;
                curve: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
            }, z.core.$strict>>>;
            opacity: z.ZodOptional<z.ZodArray<z.ZodObject<{
                t: z.ZodNumber;
                value: z.ZodNumber;
                ease: z.ZodOptional<z.ZodEnum<{
                    out: "out";
                    in: "in";
                    back: "back";
                    linear: "linear";
                    inOut: "inOut";
                    hold: "hold";
                    bounce: "bounce";
                    elastic: "elastic";
                }>>;
                curve: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
            }, z.core.$strict>>>;
            skew: z.ZodOptional<z.ZodArray<z.ZodObject<{
                t: z.ZodNumber;
                value: z.ZodNumber;
                ease: z.ZodOptional<z.ZodEnum<{
                    out: "out";
                    in: "in";
                    back: "back";
                    linear: "linear";
                    inOut: "inOut";
                    hold: "hold";
                    bounce: "bounce";
                    elastic: "elastic";
                }>>;
                curve: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
            }, z.core.$strict>>>;
            order: z.ZodOptional<z.ZodArray<z.ZodObject<{
                t: z.ZodNumber;
                value: z.ZodNumber;
                ease: z.ZodOptional<z.ZodEnum<{
                    out: "out";
                    in: "in";
                    back: "back";
                    linear: "linear";
                    inOut: "inOut";
                    hold: "hold";
                    bounce: "bounce";
                    elastic: "elastic";
                }>>;
                curve: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
            }, z.core.$strict>>>;
            intensity: z.ZodOptional<z.ZodArray<z.ZodObject<{
                t: z.ZodNumber;
                value: z.ZodNumber;
                ease: z.ZodOptional<z.ZodEnum<{
                    out: "out";
                    in: "in";
                    back: "back";
                    linear: "linear";
                    inOut: "inOut";
                    hold: "hold";
                    bounce: "bounce";
                    elastic: "elastic";
                }>>;
                curve: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
            }, z.core.$strict>>>;
            radius: z.ZodOptional<z.ZodArray<z.ZodObject<{
                t: z.ZodNumber;
                value: z.ZodNumber;
                ease: z.ZodOptional<z.ZodEnum<{
                    out: "out";
                    in: "in";
                    back: "back";
                    linear: "linear";
                    inOut: "inOut";
                    hold: "hold";
                    bounce: "bounce";
                    elastic: "elastic";
                }>>;
                curve: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
            }, z.core.$strict>>>;
            cone: z.ZodOptional<z.ZodArray<z.ZodObject<{
                t: z.ZodNumber;
                value: z.ZodNumber;
                ease: z.ZodOptional<z.ZodEnum<{
                    out: "out";
                    in: "in";
                    back: "back";
                    linear: "linear";
                    inOut: "inOut";
                    hold: "hold";
                    bounce: "bounce";
                    elastic: "elastic";
                }>>;
                curve: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
            }, z.core.$strict>>>;
            color: z.ZodOptional<z.ZodArray<z.ZodObject<{
                t: z.ZodNumber;
                ease: z.ZodOptional<z.ZodEnum<{
                    out: "out";
                    in: "in";
                    back: "back";
                    linear: "linear";
                    inOut: "inOut";
                    hold: "hold";
                    bounce: "bounce";
                    elastic: "elastic";
                }>>;
                curve: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
                value: z.ZodNumber;
            }, z.core.$strict>>>;
            facing: z.ZodOptional<z.ZodArray<z.ZodObject<{
                t: z.ZodNumber;
                value: z.ZodNumber;
                ease: z.ZodOptional<z.ZodEnum<{
                    out: "out";
                    in: "in";
                    back: "back";
                    linear: "linear";
                    inOut: "inOut";
                    hold: "hold";
                    bounce: "bounce";
                    elastic: "elastic";
                }>>;
                curve: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
            }, z.core.$strict>>>;
            blend: z.ZodOptional<z.ZodArray<z.ZodObject<{
                t: z.ZodNumber;
                value: z.ZodNumber;
                ease: z.ZodOptional<z.ZodEnum<{
                    out: "out";
                    in: "in";
                    back: "back";
                    linear: "linear";
                    inOut: "inOut";
                    hold: "hold";
                    bounce: "bounce";
                    elastic: "elastic";
                }>>;
                curve: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
            }, z.core.$strict>>>;
            trail: z.ZodOptional<z.ZodArray<z.ZodObject<{
                t: z.ZodNumber;
                value: z.ZodNumber;
                ease: z.ZodOptional<z.ZodEnum<{
                    out: "out";
                    in: "in";
                    back: "back";
                    linear: "linear";
                    inOut: "inOut";
                    hold: "hold";
                    bounce: "bounce";
                    elastic: "elastic";
                }>>;
                curve: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
            }, z.core.$strict>>>;
            blur: z.ZodOptional<z.ZodArray<z.ZodObject<{
                t: z.ZodNumber;
                value: z.ZodNumber;
                ease: z.ZodOptional<z.ZodEnum<{
                    out: "out";
                    in: "in";
                    back: "back";
                    linear: "linear";
                    inOut: "inOut";
                    hold: "hold";
                    bounce: "bounce";
                    elastic: "elastic";
                }>>;
                curve: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
            }, z.core.$strict>>>;
            motionBlur: z.ZodOptional<z.ZodArray<z.ZodObject<{
                t: z.ZodNumber;
                value: z.ZodNumber;
                ease: z.ZodOptional<z.ZodEnum<{
                    out: "out";
                    in: "in";
                    back: "back";
                    linear: "linear";
                    inOut: "inOut";
                    hold: "hold";
                    bounce: "bounce";
                    elastic: "elastic";
                }>>;
                curve: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
            }, z.core.$strict>>>;
            tint: z.ZodOptional<z.ZodArray<z.ZodObject<{
                t: z.ZodNumber;
                ease: z.ZodOptional<z.ZodEnum<{
                    out: "out";
                    in: "in";
                    back: "back";
                    linear: "linear";
                    inOut: "inOut";
                    hold: "hold";
                    bounce: "bounce";
                    elastic: "elastic";
                }>>;
                curve: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
                value: z.ZodNumber;
            }, z.core.$strict>>>;
            flash: z.ZodOptional<z.ZodArray<z.ZodObject<{
                t: z.ZodNumber;
                value: z.ZodNumber;
                ease: z.ZodOptional<z.ZodEnum<{
                    out: "out";
                    in: "in";
                    back: "back";
                    linear: "linear";
                    inOut: "inOut";
                    hold: "hold";
                    bounce: "bounce";
                    elastic: "elastic";
                }>>;
                curve: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
            }, z.core.$strict>>>;
            focus: z.ZodOptional<z.ZodArray<z.ZodObject<{
                t: z.ZodNumber;
                value: z.ZodNumber;
                ease: z.ZodOptional<z.ZodEnum<{
                    out: "out";
                    in: "in";
                    back: "back";
                    linear: "linear";
                    inOut: "inOut";
                    hold: "hold";
                    bounce: "bounce";
                    elastic: "elastic";
                }>>;
                curve: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
            }, z.core.$strict>>>;
            bloom: z.ZodOptional<z.ZodArray<z.ZodObject<{
                t: z.ZodNumber;
                value: z.ZodNumber;
                ease: z.ZodOptional<z.ZodEnum<{
                    out: "out";
                    in: "in";
                    back: "back";
                    linear: "linear";
                    inOut: "inOut";
                    hold: "hold";
                    bounce: "bounce";
                    elastic: "elastic";
                }>>;
                curve: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
            }, z.core.$strict>>>;
            shake: z.ZodOptional<z.ZodArray<z.ZodObject<{
                t: z.ZodNumber;
                value: z.ZodNumber;
                ease: z.ZodOptional<z.ZodEnum<{
                    out: "out";
                    in: "in";
                    back: "back";
                    linear: "linear";
                    inOut: "inOut";
                    hold: "hold";
                    bounce: "bounce";
                    elastic: "elastic";
                }>>;
                curve: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
            }, z.core.$strict>>>;
            progress: z.ZodOptional<z.ZodArray<z.ZodObject<{
                t: z.ZodNumber;
                value: z.ZodNumber;
                ease: z.ZodOptional<z.ZodEnum<{
                    out: "out";
                    in: "in";
                    back: "back";
                    linear: "linear";
                    inOut: "inOut";
                    hold: "hold";
                    bounce: "bounce";
                    elastic: "elastic";
                }>>;
                curve: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
            }, z.core.$strict>>>;
            visible: z.ZodOptional<z.ZodArray<z.ZodObject<{
                t: z.ZodNumber;
                value: z.ZodNumber;
                ease: z.ZodOptional<z.ZodEnum<{
                    out: "out";
                    in: "in";
                    back: "back";
                    linear: "linear";
                    inOut: "inOut";
                    hold: "hold";
                    bounce: "bounce";
                    elastic: "elastic";
                }>>;
                curve: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
            }, z.core.$strict>>>;
            rate: z.ZodOptional<z.ZodArray<z.ZodObject<{
                t: z.ZodNumber;
                value: z.ZodNumber;
                ease: z.ZodOptional<z.ZodEnum<{
                    out: "out";
                    in: "in";
                    back: "back";
                    linear: "linear";
                    inOut: "inOut";
                    hold: "hold";
                    bounce: "bounce";
                    elastic: "elastic";
                }>>;
                curve: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
            }, z.core.$strict>>>;
            state: z.ZodOptional<z.ZodArray<z.ZodObject<{
                t: z.ZodNumber;
                state: z.ZodString;
                restart: z.ZodOptional<z.ZodLiteral<true>>;
            }, z.core.$strict>>>;
            frame: z.ZodOptional<z.ZodArray<z.ZodObject<{
                t: z.ZodNumber;
                frame: z.ZodNumber;
                play: z.ZodOptional<z.ZodLiteral<true>>;
            }, z.core.$strict>>>;
        }, z.core.$strict>>;
        markers: z.ZodOptional<z.ZodArray<z.ZodObject<{
            t: z.ZodNumber;
            name: z.ZodString;
        }, z.core.$strict>>>;
        ranges: z.ZodOptional<z.ZodArray<z.ZodObject<{
            name: z.ZodString;
            start: z.ZodNumber;
            end: z.ZodNumber;
        }, z.core.$strict>>>;
        deform: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodArray<z.ZodObject<{
            t: z.ZodNumber;
            offsets: z.ZodArray<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
            ease: z.ZodOptional<z.ZodEnum<{
                out: "out";
                in: "in";
                back: "back";
                linear: "linear";
                inOut: "inOut";
                hold: "hold";
                bounce: "bounce";
                elastic: "elastic";
            }>>;
            curve: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
        }, z.core.$strict>>>>;
        frames: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodArray<z.ZodObject<{
            src: z.ZodUnion<readonly [z.ZodString, z.ZodString]>;
            cell: z.ZodOptional<z.ZodNumber>;
            duration: z.ZodNumber;
            x: z.ZodOptional<z.ZodNumber>;
            y: z.ZodOptional<z.ZodNumber>;
            scaleX: z.ZodOptional<z.ZodNumber>;
            scaleY: z.ZodOptional<z.ZodNumber>;
            motion: z.ZodOptional<z.ZodObject<{
                x: z.ZodOptional<z.ZodNumber>;
                y: z.ZodOptional<z.ZodNumber>;
                rotation: z.ZodOptional<z.ZodNumber>;
                scaleX: z.ZodOptional<z.ZodNumber>;
                scaleY: z.ZodOptional<z.ZodNumber>;
                opacity: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strict>>;
            tween: z.ZodOptional<z.ZodEnum<{
                out: "out";
                in: "in";
                back: "back";
                linear: "linear";
                inOut: "inOut";
                hold: "hold";
                bounce: "bounce";
                elastic: "elastic";
            }>>;
            curve: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
            crossfade: z.ZodOptional<z.ZodBoolean>;
            crossfadeDuration: z.ZodOptional<z.ZodNumber>;
            tint: z.ZodOptional<z.ZodString>;
            flash: z.ZodOptional<z.ZodNumber>;
            flashColor: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>>>>;
        travel: z.ZodOptional<z.ZodArray<z.ZodObject<{
            t: z.ZodNumber;
            value: z.ZodNumber;
            ease: z.ZodOptional<z.ZodEnum<{
                out: "out";
                in: "in";
                back: "back";
                linear: "linear";
                inOut: "inOut";
                hold: "hold";
                bounce: "bounce";
                elastic: "elastic";
            }>>;
            curve: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
        }, z.core.$strict>>>;
        params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodArray<z.ZodObject<{
            t: z.ZodNumber;
            value: z.ZodNumber;
            ease: z.ZodOptional<z.ZodEnum<{
                out: "out";
                in: "in";
                back: "back";
                linear: "linear";
                inOut: "inOut";
                hold: "hold";
                bounce: "bounce";
                elastic: "elastic";
            }>>;
            curve: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
        }, z.core.$strict>>>>;
        generated: z.ZodOptional<z.ZodArray<z.ZodObject<{
            by: z.ZodString;
            layer: z.ZodOptional<z.ZodString>;
            settings: z.ZodRecord<z.ZodString, z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>>;
        }, z.core.$strict>>>;
    }, z.core.$strict>>>;
    states: z.ZodOptional<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        clip: z.ZodString;
        blend: z.ZodOptional<z.ZodNumber>;
        next: z.ZodOptional<z.ZodString>;
        speed: z.ZodOptional<z.ZodNumber>;
        layers: z.ZodOptional<z.ZodArray<z.ZodObject<{
            clip: z.ZodString;
            nodes: z.ZodArray<z.ZodString>;
        }, z.core.$strict>>>;
    }, z.core.$strict>>>;
    skins: z.ZodOptional<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        mirror: z.ZodOptional<z.ZodBoolean>;
        pictures: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnion<readonly [z.ZodString, z.ZodString]>>>;
        rest: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
            x: z.ZodOptional<z.ZodNumber>;
            y: z.ZodOptional<z.ZodNumber>;
            rotation: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strict>>>;
    }, z.core.$strict>>>;
    constraints: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
        id: z.ZodString;
        type: z.ZodLiteral<"ik">;
        bones: z.ZodTuple<[z.ZodString, z.ZodString], null>;
        target: z.ZodString;
        bend: z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<-1>]>;
        mix: z.ZodOptional<z.ZodNumber>;
        foot: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>, z.ZodObject<{
        id: z.ZodString;
        type: z.ZodLiteral<"path">;
        node: z.ZodString;
        path: z.ZodString;
        progress: z.ZodOptional<z.ZodNumber>;
        turn: z.ZodOptional<z.ZodLiteral<true>>;
    }, z.core.$strict>], "type">>>;
    parts: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject</*elided*/ any, z.core.$strict>>>;
}, z.core.$strict>;
export type AnimationDoc = z.infer<typeof AnimationDocSchema>;
/** How many animations are inside each other from this one down: 1 with no parts. */
export declare function partDepth(doc: {
    parts?: Record<string, AnimationDoc> | undefined;
}): number;
/**
 * Every asset name an animation uses: its pictures (image layers, emitters' particles, sprite frames and sheets, the
 * frames each clip gives a sprite, skin pictures) and the animations inside it (instances). A picture missed here
 * would look unused and could be deleted (a draft frame, plan 035), so every place a picture is named is read. For usage tracking: what may not be deleted while this animation holds it.
 */
export declare function animationAssetRefs(doc: AnimationDoc | FrameAnimationDoc): string[];
/**
 * A copy of the animation with the asset references in `map` (reference to reference) replaced, and how many were. The
 * places are the ones `animationAssetRefs` reads: picture and instance sources, a sprite's sheet and frames (its own and
 * each clip's), and what a skin puts in a slot. The original is not changed.
 */
export declare function mapAnimationAssetRefs<T extends AnimationDoc | FrameAnimationDoc>(doc: T, map: ReadonlyMap<string, string>): {
    doc: T;
    changed: number;
};
/** The colors the editor offers for bones; the first is how an uncolored bone is drawn. */
export declare const BONE_COLORS: {
    readonly blue: "#6eaaff";
    readonly green: "#4ade80";
    readonly red: "#f87171";
    readonly yellow: "#facc15";
    readonly violet: "#a78bfa";
};
export type BoneColorName = keyof typeof BONE_COLORS;
/** The color a skeleton gives a bone by its name: "-l" (left of the screen) green, "-r" red, the middle yellow. */
export declare function defaultBoneColor(id: string): string;
