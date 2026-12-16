import { z } from 'zod';
/**
 * The Scene document (plan 036): a movie-style timeline that assembles animations, sounds, pictures and video, kept as
 * an asset. It holds references, not copies: an item names its source by asset reference, as a Sequence item does.
 *
 * The format name is `vortex-scene`. The Storyboard tool (032) writes `vortex-storyboard` and only keeps a reader for its
 * old files under the same name; a Scene document fails that reader's checks, and the author has no old files. The
 * Sequence's `SceneCard` and a story's scenes are other things again, so the Scene document's names carry a `SceneDoc`
 * prefix. The document knows nothing of stories: it only references assets, so another host (a standalone movie maker)
 * can play it.
 *
 * Time is in ms, from the scene's start.
 */
export declare const SCENE_DOC_FORMAT: "vortex-scene";
export declare const SCENE_DOC_VERSION: 1;
/** Rows of one kind sit together; the order of visual rows is the drawing order (the first is at the back). */
export declare const SCENE_TRACK_KINDS: readonly ["visual", "audio", "camera", "event"];
export declare const SceneTrackKindSchema: z.ZodEnum<{
    event: "event";
    audio: "audio";
    camera: "camera";
    visual: "visual";
}>;
export type SceneTrackKind = z.infer<typeof SceneTrackKindSchema>;
export declare const SceneTrackSchema: z.ZodObject<{
    id: z.ZodString;
    name: z.ZodString;
    kind: z.ZodEnum<{
        event: "event";
        audio: "audio";
        camera: "camera";
        visual: "visual";
    }>;
    muted: z.ZodOptional<z.ZodLiteral<true>>;
    locked: z.ZodOptional<z.ZodLiteral<true>>;
    hidden: z.ZodOptional<z.ZodLiteral<true>>;
}, z.core.$strict>;
export type SceneTrack = z.infer<typeof SceneTrackSchema>;
/** How an item behaves when its source is shorter than the bar: it stops, repeats, holds its last frame, or repeats to fill. */
export declare const SCENE_LOOPS: readonly ["once", "loop", "hold", "fit"];
export declare const SceneLoopSchema: z.ZodEnum<{
    fit: "fit";
    loop: "loop";
    hold: "hold";
    once: "once";
}>;
export type SceneLoop = z.infer<typeof SceneLoopSchema>;
/** The shape of a fade: a straight line, a smooth start and end, a slow start or a fast start. */
export declare const SCENE_FADE_CURVES: readonly ["linear", "smooth", "slow", "fast"];
export declare const SceneFadeCurveSchema: z.ZodEnum<{
    linear: "linear";
    slow: "slow";
    fast: "fast";
    smooth: "smooth";
}>;
export type SceneFadeCurve = z.infer<typeof SceneFadeCurveSchema>;
/** The sides a picture can slide in from or out toward. */
export declare const SCENE_SLIDE_DIRS: readonly ["down", "up", "left", "right"];
export declare const SceneSlideDirSchema: z.ZodEnum<{
    left: "left";
    right: "right";
    down: "down";
    up: "up";
}>;
export type SceneSlideDir = z.infer<typeof SceneSlideDirSchema>;
/** What an item can do as it comes in or goes out: slide from a side, or zoom (grow in, shrink out). */
export declare const SCENE_MOVES: readonly ["down", "up", "left", "right", "zoom"];
export declare const SceneMoveSchema: z.ZodEnum<{
    left: "left";
    right: "right";
    zoom: "zoom";
    down: "down";
    up: "up";
}>;
export type SceneMove = z.infer<typeof SceneMoveSchema>;
/** How far a slide travels when the item does not say, as a share of the frame. */
export declare const SCENE_SLIDE_DISTANCE = 0.1;
/** The place, size, turn and fade of a visual item, added to its own: x and y in frame widths and heights. */
export declare const SceneTransformSchema: z.ZodObject<{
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
    }, z.core.$strict>>>;
    animated: z.ZodOptional<z.ZodBoolean>;
    rest: z.ZodOptional<z.ZodObject<{
        x: z.ZodOptional<z.ZodNumber>;
        y: z.ZodOptional<z.ZodNumber>;
        scale: z.ZodOptional<z.ZodNumber>;
        rotation: z.ZodOptional<z.ZodNumber>;
        opacity: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>>;
}, z.core.$strict>;
export type SceneTransform = z.infer<typeof SceneTransformSchema>;
export declare const SceneCreditsSchema: z.ZodObject<{
    heading: z.ZodOptional<z.ZodObject<{
        size: z.ZodOptional<z.ZodNumber>;
        color: z.ZodOptional<z.ZodString>;
        bold: z.ZodOptional<z.ZodBoolean>;
        caps: z.ZodOptional<z.ZodLiteral<true>>;
        tracking: z.ZodOptional<z.ZodNumber>;
        lineHeight: z.ZodOptional<z.ZodNumber>;
        before: z.ZodOptional<z.ZodNumber>;
        after: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>>;
    sub: z.ZodOptional<z.ZodObject<{
        size: z.ZodOptional<z.ZodNumber>;
        color: z.ZodOptional<z.ZodString>;
        bold: z.ZodOptional<z.ZodBoolean>;
        caps: z.ZodOptional<z.ZodLiteral<true>>;
        tracking: z.ZodOptional<z.ZodNumber>;
        lineHeight: z.ZodOptional<z.ZodNumber>;
        before: z.ZodOptional<z.ZodNumber>;
        after: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>>;
    text: z.ZodOptional<z.ZodObject<{
        size: z.ZodOptional<z.ZodNumber>;
        color: z.ZodOptional<z.ZodString>;
        bold: z.ZodOptional<z.ZodBoolean>;
        caps: z.ZodOptional<z.ZodLiteral<true>>;
        tracking: z.ZodOptional<z.ZodNumber>;
        lineHeight: z.ZodOptional<z.ZodNumber>;
        before: z.ZodOptional<z.ZodNumber>;
        after: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>>;
    role: z.ZodOptional<z.ZodObject<{
        size: z.ZodOptional<z.ZodNumber>;
        color: z.ZodOptional<z.ZodString>;
        bold: z.ZodOptional<z.ZodBoolean>;
        caps: z.ZodOptional<z.ZodLiteral<true>>;
        tracking: z.ZodOptional<z.ZodNumber>;
        lineHeight: z.ZodOptional<z.ZodNumber>;
        before: z.ZodOptional<z.ZodNumber>;
        after: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>>;
    columns: z.ZodOptional<z.ZodNumber>;
    gap: z.ZodOptional<z.ZodNumber>;
    fade: z.ZodOptional<z.ZodNumber>;
    leadMs: z.ZodOptional<z.ZodNumber>;
    trailMs: z.ZodOptional<z.ZodNumber>;
}, z.core.$strict>;
export type SceneCredits = z.infer<typeof SceneCreditsSchema>;
export declare const SceneRevealSchema: z.ZodObject<{
    style: z.ZodEnum<{
        fade: "fade";
        typewriter: "typewriter";
    }>;
    unit: z.ZodOptional<z.ZodEnum<{
        line: "line";
        letter: "letter";
        word: "word";
    }>>;
    ms: z.ZodOptional<z.ZodNumber>;
}, z.core.$strict>;
export type SceneReveal = z.infer<typeof SceneRevealSchema>;
export declare const SceneTextTailSchema: z.ZodObject<{
    side: z.ZodOptional<z.ZodEnum<{
        left: "left";
        right: "right";
        top: "top";
        bottom: "bottom";
    }>>;
    at: z.ZodOptional<z.ZodNumber>;
    length: z.ZodOptional<z.ZodNumber>;
    tip: z.ZodOptional<z.ZodEnum<{
        center: "center";
        start: "start";
        end: "end";
        free: "free";
    }>>;
    skew: z.ZodOptional<z.ZodNumber>;
    style: z.ZodOptional<z.ZodEnum<{
        filled: "filled";
        outline: "outline";
    }>>;
    maxLength: z.ZodOptional<z.ZodNumber>;
    width: z.ZodOptional<z.ZodNumber>;
    aim: z.ZodOptional<z.ZodLiteral<true>>;
}, z.core.$strip>;
export type SceneTextTail = z.infer<typeof SceneTextTailSchema>;
export declare const SceneTextPanelSchema: z.ZodObject<{
    fill: z.ZodOptional<z.ZodString>;
    opacity: z.ZodOptional<z.ZodNumber>;
    radius: z.ZodOptional<z.ZodNumber>;
    padding: z.ZodOptional<z.ZodNumber>;
    border: z.ZodOptional<z.ZodString>;
    borderWidth: z.ZodOptional<z.ZodNumber>;
    borderStyle: z.ZodOptional<z.ZodEnum<{
        solid: "solid";
        dashed: "dashed";
        dotted: "dotted";
    }>>;
    tail: z.ZodOptional<z.ZodObject<{
        side: z.ZodOptional<z.ZodEnum<{
            left: "left";
            right: "right";
            top: "top";
            bottom: "bottom";
        }>>;
        at: z.ZodOptional<z.ZodNumber>;
        length: z.ZodOptional<z.ZodNumber>;
        tip: z.ZodOptional<z.ZodEnum<{
            center: "center";
            start: "start";
            end: "end";
            free: "free";
        }>>;
        skew: z.ZodOptional<z.ZodNumber>;
        style: z.ZodOptional<z.ZodEnum<{
            filled: "filled";
            outline: "outline";
        }>>;
        maxLength: z.ZodOptional<z.ZodNumber>;
        width: z.ZodOptional<z.ZodNumber>;
        aim: z.ZodOptional<z.ZodLiteral<true>>;
    }, z.core.$strip>>;
    avatar: z.ZodOptional<z.ZodObject<{
        image: z.ZodUnion<readonly [z.ZodLiteral<"">, z.ZodUnion<readonly [z.ZodString, z.ZodString]>]>;
        crop: z.ZodOptional<z.ZodObject<{
            x: z.ZodNumber;
            y: z.ZodNumber;
            zoom: z.ZodNumber;
        }, z.core.$strict>>;
        side: z.ZodOptional<z.ZodEnum<{
            left: "left";
            right: "right";
        }>>;
        size: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>>;
    nameColor: z.ZodOptional<z.ZodString>;
    nameStyle: z.ZodOptional<z.ZodEnum<{
        inline: "inline";
        tab: "tab";
    }>>;
    nameFont: z.ZodOptional<z.ZodEnum<{
        serif: "serif";
        sans: "sans";
        mono: "mono";
    }>>;
    nameCase: z.ZodOptional<z.ZodEnum<{
        title: "title";
        upper: "upper";
        lower: "lower";
    }>>;
    nameSize: z.ZodOptional<z.ZodNumber>;
    image: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"">, z.ZodUnion<readonly [z.ZodString, z.ZodString]>]>>;
    slice: z.ZodOptional<z.ZodNumber>;
}, z.core.$strict>;
export type SceneTextPanel = z.infer<typeof SceneTextPanelSchema>;
export declare const SceneItemSchema: z.ZodDiscriminatedUnion<[z.ZodObject<{
    src: z.ZodUnion<readonly [z.ZodLiteral<"">, z.ZodUnion<readonly [z.ZodString, z.ZodString]>]>;
    clip: z.ZodOptional<z.ZodString>;
    state: z.ZodOptional<z.ZodString>;
    range: z.ZodOptional<z.ZodString>;
    params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodNumber>>;
    trimIn: z.ZodOptional<z.ZodNumber>;
    loop: z.ZodOptional<z.ZodEnum<{
        fit: "fit";
        loop: "loop";
        hold: "hold";
        once: "once";
    }>>;
    speed: z.ZodOptional<z.ZodNumber>;
    transform: z.ZodOptional<z.ZodObject<{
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
        }, z.core.$strict>>>;
        animated: z.ZodOptional<z.ZodBoolean>;
        rest: z.ZodOptional<z.ZodObject<{
            x: z.ZodOptional<z.ZodNumber>;
            y: z.ZodOptional<z.ZodNumber>;
            scale: z.ZodOptional<z.ZodNumber>;
            rotation: z.ZodOptional<z.ZodNumber>;
            opacity: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strict>>;
    }, z.core.$strict>>;
    slideIn: z.ZodOptional<z.ZodEnum<{
        left: "left";
        right: "right";
        zoom: "zoom";
        down: "down";
        up: "up";
    }>>;
    slideOut: z.ZodOptional<z.ZodEnum<{
        left: "left";
        right: "right";
        zoom: "zoom";
        down: "down";
        up: "up";
    }>>;
    slideDistance: z.ZodOptional<z.ZodNumber>;
    inFade: z.ZodOptional<z.ZodLiteral<false>>;
    outFade: z.ZodOptional<z.ZodLiteral<false>>;
    fadeInMs: z.ZodOptional<z.ZodNumber>;
    fadeOutMs: z.ZodOptional<z.ZodNumber>;
    fadeCurve: z.ZodOptional<z.ZodEnum<{
        linear: "linear";
        slow: "slow";
        fast: "fast";
        smooth: "smooth";
    }>>;
    type: z.ZodLiteral<"animation">;
    id: z.ZodString;
    track: z.ZodString;
    start: z.ZodNumber;
    length: z.ZodNumber;
    label: z.ZodOptional<z.ZodString>;
    disabled: z.ZodOptional<z.ZodLiteral<true>>;
}, z.core.$strict>, z.ZodObject<{
    src: z.ZodUnion<readonly [z.ZodLiteral<"">, z.ZodUnion<readonly [z.ZodString, z.ZodString]>]>;
    cell: z.ZodOptional<z.ZodNumber>;
    transform: z.ZodOptional<z.ZodObject<{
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
        }, z.core.$strict>>>;
        animated: z.ZodOptional<z.ZodBoolean>;
        rest: z.ZodOptional<z.ZodObject<{
            x: z.ZodOptional<z.ZodNumber>;
            y: z.ZodOptional<z.ZodNumber>;
            scale: z.ZodOptional<z.ZodNumber>;
            rotation: z.ZodOptional<z.ZodNumber>;
            opacity: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strict>>;
    }, z.core.$strict>>;
    slideIn: z.ZodOptional<z.ZodEnum<{
        left: "left";
        right: "right";
        zoom: "zoom";
        down: "down";
        up: "up";
    }>>;
    slideOut: z.ZodOptional<z.ZodEnum<{
        left: "left";
        right: "right";
        zoom: "zoom";
        down: "down";
        up: "up";
    }>>;
    slideDistance: z.ZodOptional<z.ZodNumber>;
    inFade: z.ZodOptional<z.ZodLiteral<false>>;
    outFade: z.ZodOptional<z.ZodLiteral<false>>;
    fadeInMs: z.ZodOptional<z.ZodNumber>;
    fadeOutMs: z.ZodOptional<z.ZodNumber>;
    fadeCurve: z.ZodOptional<z.ZodEnum<{
        linear: "linear";
        slow: "slow";
        fast: "fast";
        smooth: "smooth";
    }>>;
    type: z.ZodLiteral<"image">;
    id: z.ZodString;
    track: z.ZodString;
    start: z.ZodNumber;
    length: z.ZodNumber;
    label: z.ZodOptional<z.ZodString>;
    disabled: z.ZodOptional<z.ZodLiteral<true>>;
}, z.core.$strict>, z.ZodObject<{
    src: z.ZodUnion<readonly [z.ZodLiteral<"">, z.ZodUnion<readonly [z.ZodString, z.ZodString]>]>;
    volume: z.ZodOptional<z.ZodNumber>;
    muted: z.ZodOptional<z.ZodLiteral<true>>;
    trimIn: z.ZodOptional<z.ZodNumber>;
    loop: z.ZodOptional<z.ZodEnum<{
        fit: "fit";
        loop: "loop";
        hold: "hold";
        once: "once";
    }>>;
    speed: z.ZodOptional<z.ZodNumber>;
    transform: z.ZodOptional<z.ZodObject<{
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
        }, z.core.$strict>>>;
        animated: z.ZodOptional<z.ZodBoolean>;
        rest: z.ZodOptional<z.ZodObject<{
            x: z.ZodOptional<z.ZodNumber>;
            y: z.ZodOptional<z.ZodNumber>;
            scale: z.ZodOptional<z.ZodNumber>;
            rotation: z.ZodOptional<z.ZodNumber>;
            opacity: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strict>>;
    }, z.core.$strict>>;
    slideIn: z.ZodOptional<z.ZodEnum<{
        left: "left";
        right: "right";
        zoom: "zoom";
        down: "down";
        up: "up";
    }>>;
    slideOut: z.ZodOptional<z.ZodEnum<{
        left: "left";
        right: "right";
        zoom: "zoom";
        down: "down";
        up: "up";
    }>>;
    slideDistance: z.ZodOptional<z.ZodNumber>;
    inFade: z.ZodOptional<z.ZodLiteral<false>>;
    outFade: z.ZodOptional<z.ZodLiteral<false>>;
    fadeInMs: z.ZodOptional<z.ZodNumber>;
    fadeOutMs: z.ZodOptional<z.ZodNumber>;
    fadeCurve: z.ZodOptional<z.ZodEnum<{
        linear: "linear";
        slow: "slow";
        fast: "fast";
        smooth: "smooth";
    }>>;
    type: z.ZodLiteral<"video">;
    id: z.ZodString;
    track: z.ZodString;
    start: z.ZodNumber;
    length: z.ZodNumber;
    label: z.ZodOptional<z.ZodString>;
    disabled: z.ZodOptional<z.ZodLiteral<true>>;
}, z.core.$strict>, z.ZodObject<{
    fadeInMs: z.ZodOptional<z.ZodNumber>;
    fadeOutMs: z.ZodOptional<z.ZodNumber>;
    fadeCurve: z.ZodOptional<z.ZodEnum<{
        linear: "linear";
        slow: "slow";
        fast: "fast";
        smooth: "smooth";
    }>>;
    type: z.ZodLiteral<"sound">;
    src: z.ZodUnion<readonly [z.ZodLiteral<"">, z.ZodUnion<readonly [z.ZodString, z.ZodString]>]>;
    trimIn: z.ZodOptional<z.ZodNumber>;
    volume: z.ZodOptional<z.ZodNumber>;
    pan: z.ZodOptional<z.ZodNumber>;
    id: z.ZodString;
    track: z.ZodString;
    start: z.ZodNumber;
    length: z.ZodNumber;
    label: z.ZodOptional<z.ZodString>;
    disabled: z.ZodOptional<z.ZodLiteral<true>>;
}, z.core.$strict>, z.ZodObject<{
    fadeInMs: z.ZodOptional<z.ZodNumber>;
    fadeOutMs: z.ZodOptional<z.ZodNumber>;
    fadeCurve: z.ZodOptional<z.ZodEnum<{
        linear: "linear";
        slow: "slow";
        fast: "fast";
        smooth: "smooth";
    }>>;
    type: z.ZodLiteral<"music">;
    src: z.ZodUnion<readonly [z.ZodLiteral<"">, z.ZodUnion<readonly [z.ZodString, z.ZodString]>]>;
    trimIn: z.ZodOptional<z.ZodNumber>;
    volume: z.ZodOptional<z.ZodNumber>;
    duck: z.ZodOptional<z.ZodLiteral<false>>;
    duckLevel: z.ZodOptional<z.ZodNumber>;
    id: z.ZodString;
    track: z.ZodString;
    start: z.ZodNumber;
    length: z.ZodNumber;
    label: z.ZodOptional<z.ZodString>;
    disabled: z.ZodOptional<z.ZodLiteral<true>>;
}, z.core.$strict>, z.ZodObject<{
    key: z.ZodString;
    follow: z.ZodOptional<z.ZodString>;
    credits: z.ZodOptional<z.ZodObject<{
        heading: z.ZodOptional<z.ZodObject<{
            size: z.ZodOptional<z.ZodNumber>;
            color: z.ZodOptional<z.ZodString>;
            bold: z.ZodOptional<z.ZodBoolean>;
            caps: z.ZodOptional<z.ZodLiteral<true>>;
            tracking: z.ZodOptional<z.ZodNumber>;
            lineHeight: z.ZodOptional<z.ZodNumber>;
            before: z.ZodOptional<z.ZodNumber>;
            after: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strict>>;
        sub: z.ZodOptional<z.ZodObject<{
            size: z.ZodOptional<z.ZodNumber>;
            color: z.ZodOptional<z.ZodString>;
            bold: z.ZodOptional<z.ZodBoolean>;
            caps: z.ZodOptional<z.ZodLiteral<true>>;
            tracking: z.ZodOptional<z.ZodNumber>;
            lineHeight: z.ZodOptional<z.ZodNumber>;
            before: z.ZodOptional<z.ZodNumber>;
            after: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strict>>;
        text: z.ZodOptional<z.ZodObject<{
            size: z.ZodOptional<z.ZodNumber>;
            color: z.ZodOptional<z.ZodString>;
            bold: z.ZodOptional<z.ZodBoolean>;
            caps: z.ZodOptional<z.ZodLiteral<true>>;
            tracking: z.ZodOptional<z.ZodNumber>;
            lineHeight: z.ZodOptional<z.ZodNumber>;
            before: z.ZodOptional<z.ZodNumber>;
            after: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strict>>;
        role: z.ZodOptional<z.ZodObject<{
            size: z.ZodOptional<z.ZodNumber>;
            color: z.ZodOptional<z.ZodString>;
            bold: z.ZodOptional<z.ZodBoolean>;
            caps: z.ZodOptional<z.ZodLiteral<true>>;
            tracking: z.ZodOptional<z.ZodNumber>;
            lineHeight: z.ZodOptional<z.ZodNumber>;
            before: z.ZodOptional<z.ZodNumber>;
            after: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strict>>;
        columns: z.ZodOptional<z.ZodNumber>;
        gap: z.ZodOptional<z.ZodNumber>;
        fade: z.ZodOptional<z.ZodNumber>;
        leadMs: z.ZodOptional<z.ZodNumber>;
        trailMs: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>>;
    reveal: z.ZodOptional<z.ZodObject<{
        style: z.ZodEnum<{
            fade: "fade";
            typewriter: "typewriter";
        }>;
        unit: z.ZodOptional<z.ZodEnum<{
            line: "line";
            letter: "letter";
            word: "word";
        }>>;
        ms: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>>;
    width: z.ZodOptional<z.ZodNumber>;
    size: z.ZodOptional<z.ZodNumber>;
    font: z.ZodOptional<z.ZodEnum<{
        serif: "serif";
        sans: "sans";
        mono: "mono";
    }>>;
    bold: z.ZodOptional<z.ZodLiteral<true>>;
    italic: z.ZodOptional<z.ZodLiteral<true>>;
    align: z.ZodOptional<z.ZodEnum<{
        left: "left";
        center: "center";
        right: "right";
    }>>;
    color: z.ZodOptional<z.ZodString>;
    shadow: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<false>, z.ZodObject<{
        color: z.ZodOptional<z.ZodString>;
        opacity: z.ZodOptional<z.ZodNumber>;
        blur: z.ZodOptional<z.ZodNumber>;
        x: z.ZodOptional<z.ZodNumber>;
        y: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>]>>;
    outline: z.ZodOptional<z.ZodObject<{
        color: z.ZodOptional<z.ZodString>;
        width: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>>;
    lineHeight: z.ZodOptional<z.ZodNumber>;
    tracking: z.ZodOptional<z.ZodNumber>;
    casing: z.ZodOptional<z.ZodEnum<{
        title: "title";
        upper: "upper";
        lower: "lower";
    }>>;
    underline: z.ZodOptional<z.ZodLiteral<true>>;
    strike: z.ZodOptional<z.ZodLiteral<true>>;
    panel: z.ZodOptional<z.ZodObject<{
        fill: z.ZodOptional<z.ZodString>;
        opacity: z.ZodOptional<z.ZodNumber>;
        radius: z.ZodOptional<z.ZodNumber>;
        padding: z.ZodOptional<z.ZodNumber>;
        border: z.ZodOptional<z.ZodString>;
        borderWidth: z.ZodOptional<z.ZodNumber>;
        borderStyle: z.ZodOptional<z.ZodEnum<{
            solid: "solid";
            dashed: "dashed";
            dotted: "dotted";
        }>>;
        tail: z.ZodOptional<z.ZodObject<{
            side: z.ZodOptional<z.ZodEnum<{
                left: "left";
                right: "right";
                top: "top";
                bottom: "bottom";
            }>>;
            at: z.ZodOptional<z.ZodNumber>;
            length: z.ZodOptional<z.ZodNumber>;
            tip: z.ZodOptional<z.ZodEnum<{
                center: "center";
                start: "start";
                end: "end";
                free: "free";
            }>>;
            skew: z.ZodOptional<z.ZodNumber>;
            style: z.ZodOptional<z.ZodEnum<{
                filled: "filled";
                outline: "outline";
            }>>;
            maxLength: z.ZodOptional<z.ZodNumber>;
            width: z.ZodOptional<z.ZodNumber>;
            aim: z.ZodOptional<z.ZodLiteral<true>>;
        }, z.core.$strip>>;
        avatar: z.ZodOptional<z.ZodObject<{
            image: z.ZodUnion<readonly [z.ZodLiteral<"">, z.ZodUnion<readonly [z.ZodString, z.ZodString]>]>;
            crop: z.ZodOptional<z.ZodObject<{
                x: z.ZodNumber;
                y: z.ZodNumber;
                zoom: z.ZodNumber;
            }, z.core.$strict>>;
            side: z.ZodOptional<z.ZodEnum<{
                left: "left";
                right: "right";
            }>>;
            size: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strict>>;
        nameColor: z.ZodOptional<z.ZodString>;
        nameStyle: z.ZodOptional<z.ZodEnum<{
            inline: "inline";
            tab: "tab";
        }>>;
        nameFont: z.ZodOptional<z.ZodEnum<{
            serif: "serif";
            sans: "sans";
            mono: "mono";
        }>>;
        nameCase: z.ZodOptional<z.ZodEnum<{
            title: "title";
            upper: "upper";
            lower: "lower";
        }>>;
        nameSize: z.ZodOptional<z.ZodNumber>;
        image: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"">, z.ZodUnion<readonly [z.ZodString, z.ZodString]>]>>;
        slice: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>>;
    nameKey: z.ZodOptional<z.ZodString>;
    transform: z.ZodOptional<z.ZodObject<{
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
        }, z.core.$strict>>>;
        animated: z.ZodOptional<z.ZodBoolean>;
        rest: z.ZodOptional<z.ZodObject<{
            x: z.ZodOptional<z.ZodNumber>;
            y: z.ZodOptional<z.ZodNumber>;
            scale: z.ZodOptional<z.ZodNumber>;
            rotation: z.ZodOptional<z.ZodNumber>;
            opacity: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strict>>;
    }, z.core.$strict>>;
    slideIn: z.ZodOptional<z.ZodEnum<{
        left: "left";
        right: "right";
        zoom: "zoom";
        down: "down";
        up: "up";
    }>>;
    slideOut: z.ZodOptional<z.ZodEnum<{
        left: "left";
        right: "right";
        zoom: "zoom";
        down: "down";
        up: "up";
    }>>;
    slideDistance: z.ZodOptional<z.ZodNumber>;
    inFade: z.ZodOptional<z.ZodLiteral<false>>;
    outFade: z.ZodOptional<z.ZodLiteral<false>>;
    fadeInMs: z.ZodOptional<z.ZodNumber>;
    fadeOutMs: z.ZodOptional<z.ZodNumber>;
    fadeCurve: z.ZodOptional<z.ZodEnum<{
        linear: "linear";
        slow: "slow";
        fast: "fast";
        smooth: "smooth";
    }>>;
    type: z.ZodLiteral<"text">;
    id: z.ZodString;
    track: z.ZodString;
    start: z.ZodNumber;
    length: z.ZodNumber;
    label: z.ZodOptional<z.ZodString>;
    disabled: z.ZodOptional<z.ZodLiteral<true>>;
}, z.core.$strict>, z.ZodObject<{
    type: z.ZodLiteral<"camera">;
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
    }, z.core.$strict>>>;
    zoom: z.ZodOptional<z.ZodArray<z.ZodObject<{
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
    }, z.core.$strict>>>;
    id: z.ZodString;
    track: z.ZodString;
    start: z.ZodNumber;
    length: z.ZodNumber;
    label: z.ZodOptional<z.ZodString>;
    disabled: z.ZodOptional<z.ZodLiteral<true>>;
}, z.core.$strict>, z.ZodObject<{
    type: z.ZodLiteral<"event">;
    name: z.ZodString;
    payload: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodJSONSchema>>;
    id: z.ZodString;
    track: z.ZodString;
    start: z.ZodNumber;
    length: z.ZodNumber;
    label: z.ZodOptional<z.ZodString>;
    disabled: z.ZodOptional<z.ZodLiteral<true>>;
}, z.core.$strict>], "type">;
export type SceneItem = z.infer<typeof SceneItemSchema>;
export type SceneItemType = SceneItem['type'];
/** Which kind of track an item type belongs on. */
export declare const SCENE_ITEM_TRACK: Record<SceneItemType, SceneTrackKind>;
/** A named part of the scene: for jumping to it, playing only it, and the story step "play this section". */
export declare const SceneSectionSchema: z.ZodObject<{
    name: z.ZodString;
    start: z.ZodNumber;
    end: z.ZodNumber;
}, z.core.$strict>;
export type SceneSection = z.infer<typeof SceneSectionSchema>;
/** A guide line dragged out of a ruler: a vertical one (`x`) or a horizontal one (`y`), `at` in the frame's pixels. */
export declare const SceneGuideSchema: z.ZodObject<{
    axis: z.ZodEnum<{
        x: "x";
        y: "y";
    }>;
    at: z.ZodNumber;
}, z.core.$strict>;
export type SceneGuide = z.infer<typeof SceneGuideSchema>;
export declare const SceneDocSchema: z.ZodObject<{
    format: z.ZodLiteral<"vortex-scene">;
    version: z.ZodLiteral<1>;
    size: z.ZodObject<{
        w: z.ZodNumber;
        h: z.ZodNumber;
    }, z.core.$strict>;
    fps: z.ZodDefault<z.ZodNumber>;
    tracks: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        name: z.ZodString;
        kind: z.ZodEnum<{
            event: "event";
            audio: "audio";
            camera: "camera";
            visual: "visual";
        }>;
        muted: z.ZodOptional<z.ZodLiteral<true>>;
        locked: z.ZodOptional<z.ZodLiteral<true>>;
        hidden: z.ZodOptional<z.ZodLiteral<true>>;
    }, z.core.$strict>>;
    items: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
        src: z.ZodUnion<readonly [z.ZodLiteral<"">, z.ZodUnion<readonly [z.ZodString, z.ZodString]>]>;
        clip: z.ZodOptional<z.ZodString>;
        state: z.ZodOptional<z.ZodString>;
        range: z.ZodOptional<z.ZodString>;
        params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodNumber>>;
        trimIn: z.ZodOptional<z.ZodNumber>;
        loop: z.ZodOptional<z.ZodEnum<{
            fit: "fit";
            loop: "loop";
            hold: "hold";
            once: "once";
        }>>;
        speed: z.ZodOptional<z.ZodNumber>;
        transform: z.ZodOptional<z.ZodObject<{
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
            }, z.core.$strict>>>;
            animated: z.ZodOptional<z.ZodBoolean>;
            rest: z.ZodOptional<z.ZodObject<{
                x: z.ZodOptional<z.ZodNumber>;
                y: z.ZodOptional<z.ZodNumber>;
                scale: z.ZodOptional<z.ZodNumber>;
                rotation: z.ZodOptional<z.ZodNumber>;
                opacity: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strict>>;
        }, z.core.$strict>>;
        slideIn: z.ZodOptional<z.ZodEnum<{
            left: "left";
            right: "right";
            zoom: "zoom";
            down: "down";
            up: "up";
        }>>;
        slideOut: z.ZodOptional<z.ZodEnum<{
            left: "left";
            right: "right";
            zoom: "zoom";
            down: "down";
            up: "up";
        }>>;
        slideDistance: z.ZodOptional<z.ZodNumber>;
        inFade: z.ZodOptional<z.ZodLiteral<false>>;
        outFade: z.ZodOptional<z.ZodLiteral<false>>;
        fadeInMs: z.ZodOptional<z.ZodNumber>;
        fadeOutMs: z.ZodOptional<z.ZodNumber>;
        fadeCurve: z.ZodOptional<z.ZodEnum<{
            linear: "linear";
            slow: "slow";
            fast: "fast";
            smooth: "smooth";
        }>>;
        type: z.ZodLiteral<"animation">;
        id: z.ZodString;
        track: z.ZodString;
        start: z.ZodNumber;
        length: z.ZodNumber;
        label: z.ZodOptional<z.ZodString>;
        disabled: z.ZodOptional<z.ZodLiteral<true>>;
    }, z.core.$strict>, z.ZodObject<{
        src: z.ZodUnion<readonly [z.ZodLiteral<"">, z.ZodUnion<readonly [z.ZodString, z.ZodString]>]>;
        cell: z.ZodOptional<z.ZodNumber>;
        transform: z.ZodOptional<z.ZodObject<{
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
            }, z.core.$strict>>>;
            animated: z.ZodOptional<z.ZodBoolean>;
            rest: z.ZodOptional<z.ZodObject<{
                x: z.ZodOptional<z.ZodNumber>;
                y: z.ZodOptional<z.ZodNumber>;
                scale: z.ZodOptional<z.ZodNumber>;
                rotation: z.ZodOptional<z.ZodNumber>;
                opacity: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strict>>;
        }, z.core.$strict>>;
        slideIn: z.ZodOptional<z.ZodEnum<{
            left: "left";
            right: "right";
            zoom: "zoom";
            down: "down";
            up: "up";
        }>>;
        slideOut: z.ZodOptional<z.ZodEnum<{
            left: "left";
            right: "right";
            zoom: "zoom";
            down: "down";
            up: "up";
        }>>;
        slideDistance: z.ZodOptional<z.ZodNumber>;
        inFade: z.ZodOptional<z.ZodLiteral<false>>;
        outFade: z.ZodOptional<z.ZodLiteral<false>>;
        fadeInMs: z.ZodOptional<z.ZodNumber>;
        fadeOutMs: z.ZodOptional<z.ZodNumber>;
        fadeCurve: z.ZodOptional<z.ZodEnum<{
            linear: "linear";
            slow: "slow";
            fast: "fast";
            smooth: "smooth";
        }>>;
        type: z.ZodLiteral<"image">;
        id: z.ZodString;
        track: z.ZodString;
        start: z.ZodNumber;
        length: z.ZodNumber;
        label: z.ZodOptional<z.ZodString>;
        disabled: z.ZodOptional<z.ZodLiteral<true>>;
    }, z.core.$strict>, z.ZodObject<{
        src: z.ZodUnion<readonly [z.ZodLiteral<"">, z.ZodUnion<readonly [z.ZodString, z.ZodString]>]>;
        volume: z.ZodOptional<z.ZodNumber>;
        muted: z.ZodOptional<z.ZodLiteral<true>>;
        trimIn: z.ZodOptional<z.ZodNumber>;
        loop: z.ZodOptional<z.ZodEnum<{
            fit: "fit";
            loop: "loop";
            hold: "hold";
            once: "once";
        }>>;
        speed: z.ZodOptional<z.ZodNumber>;
        transform: z.ZodOptional<z.ZodObject<{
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
            }, z.core.$strict>>>;
            animated: z.ZodOptional<z.ZodBoolean>;
            rest: z.ZodOptional<z.ZodObject<{
                x: z.ZodOptional<z.ZodNumber>;
                y: z.ZodOptional<z.ZodNumber>;
                scale: z.ZodOptional<z.ZodNumber>;
                rotation: z.ZodOptional<z.ZodNumber>;
                opacity: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strict>>;
        }, z.core.$strict>>;
        slideIn: z.ZodOptional<z.ZodEnum<{
            left: "left";
            right: "right";
            zoom: "zoom";
            down: "down";
            up: "up";
        }>>;
        slideOut: z.ZodOptional<z.ZodEnum<{
            left: "left";
            right: "right";
            zoom: "zoom";
            down: "down";
            up: "up";
        }>>;
        slideDistance: z.ZodOptional<z.ZodNumber>;
        inFade: z.ZodOptional<z.ZodLiteral<false>>;
        outFade: z.ZodOptional<z.ZodLiteral<false>>;
        fadeInMs: z.ZodOptional<z.ZodNumber>;
        fadeOutMs: z.ZodOptional<z.ZodNumber>;
        fadeCurve: z.ZodOptional<z.ZodEnum<{
            linear: "linear";
            slow: "slow";
            fast: "fast";
            smooth: "smooth";
        }>>;
        type: z.ZodLiteral<"video">;
        id: z.ZodString;
        track: z.ZodString;
        start: z.ZodNumber;
        length: z.ZodNumber;
        label: z.ZodOptional<z.ZodString>;
        disabled: z.ZodOptional<z.ZodLiteral<true>>;
    }, z.core.$strict>, z.ZodObject<{
        fadeInMs: z.ZodOptional<z.ZodNumber>;
        fadeOutMs: z.ZodOptional<z.ZodNumber>;
        fadeCurve: z.ZodOptional<z.ZodEnum<{
            linear: "linear";
            slow: "slow";
            fast: "fast";
            smooth: "smooth";
        }>>;
        type: z.ZodLiteral<"sound">;
        src: z.ZodUnion<readonly [z.ZodLiteral<"">, z.ZodUnion<readonly [z.ZodString, z.ZodString]>]>;
        trimIn: z.ZodOptional<z.ZodNumber>;
        volume: z.ZodOptional<z.ZodNumber>;
        pan: z.ZodOptional<z.ZodNumber>;
        id: z.ZodString;
        track: z.ZodString;
        start: z.ZodNumber;
        length: z.ZodNumber;
        label: z.ZodOptional<z.ZodString>;
        disabled: z.ZodOptional<z.ZodLiteral<true>>;
    }, z.core.$strict>, z.ZodObject<{
        fadeInMs: z.ZodOptional<z.ZodNumber>;
        fadeOutMs: z.ZodOptional<z.ZodNumber>;
        fadeCurve: z.ZodOptional<z.ZodEnum<{
            linear: "linear";
            slow: "slow";
            fast: "fast";
            smooth: "smooth";
        }>>;
        type: z.ZodLiteral<"music">;
        src: z.ZodUnion<readonly [z.ZodLiteral<"">, z.ZodUnion<readonly [z.ZodString, z.ZodString]>]>;
        trimIn: z.ZodOptional<z.ZodNumber>;
        volume: z.ZodOptional<z.ZodNumber>;
        duck: z.ZodOptional<z.ZodLiteral<false>>;
        duckLevel: z.ZodOptional<z.ZodNumber>;
        id: z.ZodString;
        track: z.ZodString;
        start: z.ZodNumber;
        length: z.ZodNumber;
        label: z.ZodOptional<z.ZodString>;
        disabled: z.ZodOptional<z.ZodLiteral<true>>;
    }, z.core.$strict>, z.ZodObject<{
        key: z.ZodString;
        follow: z.ZodOptional<z.ZodString>;
        credits: z.ZodOptional<z.ZodObject<{
            heading: z.ZodOptional<z.ZodObject<{
                size: z.ZodOptional<z.ZodNumber>;
                color: z.ZodOptional<z.ZodString>;
                bold: z.ZodOptional<z.ZodBoolean>;
                caps: z.ZodOptional<z.ZodLiteral<true>>;
                tracking: z.ZodOptional<z.ZodNumber>;
                lineHeight: z.ZodOptional<z.ZodNumber>;
                before: z.ZodOptional<z.ZodNumber>;
                after: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strict>>;
            sub: z.ZodOptional<z.ZodObject<{
                size: z.ZodOptional<z.ZodNumber>;
                color: z.ZodOptional<z.ZodString>;
                bold: z.ZodOptional<z.ZodBoolean>;
                caps: z.ZodOptional<z.ZodLiteral<true>>;
                tracking: z.ZodOptional<z.ZodNumber>;
                lineHeight: z.ZodOptional<z.ZodNumber>;
                before: z.ZodOptional<z.ZodNumber>;
                after: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strict>>;
            text: z.ZodOptional<z.ZodObject<{
                size: z.ZodOptional<z.ZodNumber>;
                color: z.ZodOptional<z.ZodString>;
                bold: z.ZodOptional<z.ZodBoolean>;
                caps: z.ZodOptional<z.ZodLiteral<true>>;
                tracking: z.ZodOptional<z.ZodNumber>;
                lineHeight: z.ZodOptional<z.ZodNumber>;
                before: z.ZodOptional<z.ZodNumber>;
                after: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strict>>;
            role: z.ZodOptional<z.ZodObject<{
                size: z.ZodOptional<z.ZodNumber>;
                color: z.ZodOptional<z.ZodString>;
                bold: z.ZodOptional<z.ZodBoolean>;
                caps: z.ZodOptional<z.ZodLiteral<true>>;
                tracking: z.ZodOptional<z.ZodNumber>;
                lineHeight: z.ZodOptional<z.ZodNumber>;
                before: z.ZodOptional<z.ZodNumber>;
                after: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strict>>;
            columns: z.ZodOptional<z.ZodNumber>;
            gap: z.ZodOptional<z.ZodNumber>;
            fade: z.ZodOptional<z.ZodNumber>;
            leadMs: z.ZodOptional<z.ZodNumber>;
            trailMs: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strict>>;
        reveal: z.ZodOptional<z.ZodObject<{
            style: z.ZodEnum<{
                fade: "fade";
                typewriter: "typewriter";
            }>;
            unit: z.ZodOptional<z.ZodEnum<{
                line: "line";
                letter: "letter";
                word: "word";
            }>>;
            ms: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strict>>;
        width: z.ZodOptional<z.ZodNumber>;
        size: z.ZodOptional<z.ZodNumber>;
        font: z.ZodOptional<z.ZodEnum<{
            serif: "serif";
            sans: "sans";
            mono: "mono";
        }>>;
        bold: z.ZodOptional<z.ZodLiteral<true>>;
        italic: z.ZodOptional<z.ZodLiteral<true>>;
        align: z.ZodOptional<z.ZodEnum<{
            left: "left";
            center: "center";
            right: "right";
        }>>;
        color: z.ZodOptional<z.ZodString>;
        shadow: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<false>, z.ZodObject<{
            color: z.ZodOptional<z.ZodString>;
            opacity: z.ZodOptional<z.ZodNumber>;
            blur: z.ZodOptional<z.ZodNumber>;
            x: z.ZodOptional<z.ZodNumber>;
            y: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strict>]>>;
        outline: z.ZodOptional<z.ZodObject<{
            color: z.ZodOptional<z.ZodString>;
            width: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strict>>;
        lineHeight: z.ZodOptional<z.ZodNumber>;
        tracking: z.ZodOptional<z.ZodNumber>;
        casing: z.ZodOptional<z.ZodEnum<{
            title: "title";
            upper: "upper";
            lower: "lower";
        }>>;
        underline: z.ZodOptional<z.ZodLiteral<true>>;
        strike: z.ZodOptional<z.ZodLiteral<true>>;
        panel: z.ZodOptional<z.ZodObject<{
            fill: z.ZodOptional<z.ZodString>;
            opacity: z.ZodOptional<z.ZodNumber>;
            radius: z.ZodOptional<z.ZodNumber>;
            padding: z.ZodOptional<z.ZodNumber>;
            border: z.ZodOptional<z.ZodString>;
            borderWidth: z.ZodOptional<z.ZodNumber>;
            borderStyle: z.ZodOptional<z.ZodEnum<{
                solid: "solid";
                dashed: "dashed";
                dotted: "dotted";
            }>>;
            tail: z.ZodOptional<z.ZodObject<{
                side: z.ZodOptional<z.ZodEnum<{
                    left: "left";
                    right: "right";
                    top: "top";
                    bottom: "bottom";
                }>>;
                at: z.ZodOptional<z.ZodNumber>;
                length: z.ZodOptional<z.ZodNumber>;
                tip: z.ZodOptional<z.ZodEnum<{
                    center: "center";
                    start: "start";
                    end: "end";
                    free: "free";
                }>>;
                skew: z.ZodOptional<z.ZodNumber>;
                style: z.ZodOptional<z.ZodEnum<{
                    filled: "filled";
                    outline: "outline";
                }>>;
                maxLength: z.ZodOptional<z.ZodNumber>;
                width: z.ZodOptional<z.ZodNumber>;
                aim: z.ZodOptional<z.ZodLiteral<true>>;
            }, z.core.$strip>>;
            avatar: z.ZodOptional<z.ZodObject<{
                image: z.ZodUnion<readonly [z.ZodLiteral<"">, z.ZodUnion<readonly [z.ZodString, z.ZodString]>]>;
                crop: z.ZodOptional<z.ZodObject<{
                    x: z.ZodNumber;
                    y: z.ZodNumber;
                    zoom: z.ZodNumber;
                }, z.core.$strict>>;
                side: z.ZodOptional<z.ZodEnum<{
                    left: "left";
                    right: "right";
                }>>;
                size: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strict>>;
            nameColor: z.ZodOptional<z.ZodString>;
            nameStyle: z.ZodOptional<z.ZodEnum<{
                inline: "inline";
                tab: "tab";
            }>>;
            nameFont: z.ZodOptional<z.ZodEnum<{
                serif: "serif";
                sans: "sans";
                mono: "mono";
            }>>;
            nameCase: z.ZodOptional<z.ZodEnum<{
                title: "title";
                upper: "upper";
                lower: "lower";
            }>>;
            nameSize: z.ZodOptional<z.ZodNumber>;
            image: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"">, z.ZodUnion<readonly [z.ZodString, z.ZodString]>]>>;
            slice: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strict>>;
        nameKey: z.ZodOptional<z.ZodString>;
        transform: z.ZodOptional<z.ZodObject<{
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
            }, z.core.$strict>>>;
            animated: z.ZodOptional<z.ZodBoolean>;
            rest: z.ZodOptional<z.ZodObject<{
                x: z.ZodOptional<z.ZodNumber>;
                y: z.ZodOptional<z.ZodNumber>;
                scale: z.ZodOptional<z.ZodNumber>;
                rotation: z.ZodOptional<z.ZodNumber>;
                opacity: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strict>>;
        }, z.core.$strict>>;
        slideIn: z.ZodOptional<z.ZodEnum<{
            left: "left";
            right: "right";
            zoom: "zoom";
            down: "down";
            up: "up";
        }>>;
        slideOut: z.ZodOptional<z.ZodEnum<{
            left: "left";
            right: "right";
            zoom: "zoom";
            down: "down";
            up: "up";
        }>>;
        slideDistance: z.ZodOptional<z.ZodNumber>;
        inFade: z.ZodOptional<z.ZodLiteral<false>>;
        outFade: z.ZodOptional<z.ZodLiteral<false>>;
        fadeInMs: z.ZodOptional<z.ZodNumber>;
        fadeOutMs: z.ZodOptional<z.ZodNumber>;
        fadeCurve: z.ZodOptional<z.ZodEnum<{
            linear: "linear";
            slow: "slow";
            fast: "fast";
            smooth: "smooth";
        }>>;
        type: z.ZodLiteral<"text">;
        id: z.ZodString;
        track: z.ZodString;
        start: z.ZodNumber;
        length: z.ZodNumber;
        label: z.ZodOptional<z.ZodString>;
        disabled: z.ZodOptional<z.ZodLiteral<true>>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"camera">;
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
        }, z.core.$strict>>>;
        zoom: z.ZodOptional<z.ZodArray<z.ZodObject<{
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
        }, z.core.$strict>>>;
        id: z.ZodString;
        track: z.ZodString;
        start: z.ZodNumber;
        length: z.ZodNumber;
        label: z.ZodOptional<z.ZodString>;
        disabled: z.ZodOptional<z.ZodLiteral<true>>;
    }, z.core.$strict>, z.ZodObject<{
        type: z.ZodLiteral<"event">;
        name: z.ZodString;
        payload: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodJSONSchema>>;
        id: z.ZodString;
        track: z.ZodString;
        start: z.ZodNumber;
        length: z.ZodNumber;
        label: z.ZodOptional<z.ZodString>;
        disabled: z.ZodOptional<z.ZodLiteral<true>>;
    }, z.core.$strict>], "type">>;
    sections: z.ZodOptional<z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        start: z.ZodNumber;
        end: z.ZodNumber;
    }, z.core.$strict>>>;
    languages: z.ZodOptional<z.ZodArray<z.ZodString>>;
    texts: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodRecord<z.ZodString, z.ZodString>>>;
    guides: z.ZodOptional<z.ZodArray<z.ZodObject<{
        axis: z.ZodEnum<{
            x: "x";
            y: "y";
        }>;
        at: z.ZodNumber;
    }, z.core.$strict>>>;
    markers: z.ZodOptional<z.ZodArray<z.ZodObject<{
        t: z.ZodNumber;
        name: z.ZodString;
    }, z.core.$strict>>>;
}, z.core.$strict>;
export type SceneDoc = z.infer<typeof SceneDocSchema>;
/** A new, empty scene: one row of each kind, in the order the editor shows them. */
/** An empty scene. `language` is what its words are written in (English unless it says). */
export declare function newSceneDoc(size?: {
    w: number;
    h: number;
}, language?: string): SceneDoc;
/** How long the scene plays: where its last item ends. */
export declare function sceneLength(doc: SceneDoc): number;
/**
 * The time of the first event named `name` that is switched on, or null: where a story step that plays the scene
 * `until` it stops. An event over a range counts at its start.
 */
export declare function sceneEventTime(doc: SceneDoc, name: string): number | null;
/** The asset references the scene uses, in order and without repeats. */
export declare function sceneAssetRefs(doc: SceneDoc): string[];
