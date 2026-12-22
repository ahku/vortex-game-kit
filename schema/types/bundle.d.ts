import { z } from 'zod';
import { type StoredCharacter } from './character';
/** Consumers receive complete characters; story overrides are merged before resolving once. */
export declare const ExportBundleSchema: z.ZodPipe<z.ZodObject<{
    schemaVersion: z.ZodLiteral<1>;
    story: z.ZodObject<{
        schemaVersion: z.ZodLiteral<1>;
        id: z.ZodString;
        meta: z.ZodObject<{
            title: z.ZodString;
            episode: z.ZodOptional<z.ZodNumber>;
            summary: z.ZodOptional<z.ZodString>;
            titleKey: z.ZodOptional<z.ZodString>;
            summaryKey: z.ZodOptional<z.ZodString>;
            authors: z.ZodOptional<z.ZodArray<z.ZodString>>;
        }, z.core.$strict>;
        languages: z.ZodObject<{
            source: z.ZodString;
            available: z.ZodDefault<z.ZodArray<z.ZodString>>;
        }, z.core.$strict>;
        settings: z.ZodOptional<z.ZodObject<{
            lightingPresets: z.ZodOptional<z.ZodArray<z.ZodObject<{
                id: z.ZodString;
                name: z.ZodString;
                adjust: z.ZodObject<{
                    temperature: z.ZodOptional<z.ZodNumber>;
                    brightness: z.ZodOptional<z.ZodNumber>;
                    contrast: z.ZodOptional<z.ZodNumber>;
                    saturation: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strict>;
            }, z.core.$strict>>>;
            presentation: z.ZodOptional<z.ZodObject<{
                line: z.ZodOptional<z.ZodObject<{
                    mode: z.ZodOptional<z.ZodEnum<{
                        bubble: "bubble";
                        "face-box": "face-box";
                        box: "box";
                        auto: "auto";
                    }>>;
                    position: z.ZodOptional<z.ZodEnum<{
                        top: "top";
                        bottom: "bottom";
                    }>>;
                    facePlacement: z.ZodOptional<z.ZodEnum<{
                        inside: "inside";
                        outside: "outside";
                    }>>;
                    enter: z.ZodOptional<z.ZodEnum<{
                        "portrait-short": "portrait-short";
                        "portrait-long": "portrait-long";
                        together: "together";
                        "text-short": "text-short";
                        "text-long": "text-long";
                    }>>;
                }, z.core.$strict>>;
                narration: z.ZodOptional<z.ZodObject<{
                    mode: z.ZodOptional<z.ZodEnum<{
                        standard: "standard";
                        long: "long";
                    }>>;
                    position: z.ZodOptional<z.ZodEnum<{
                        top: "top";
                        bottom: "bottom";
                    }>>;
                    align: z.ZodOptional<z.ZodEnum<{
                        left: "left";
                        center: "center";
                        right: "right";
                    }>>;
                    horizontalAlign: z.ZodOptional<z.ZodEnum<{
                        left: "left";
                        center: "center";
                        right: "right";
                    }>>;
                }, z.core.$strict>>;
            }, z.core.$strict>>;
            advancedSteps: z.ZodOptional<z.ZodBoolean>;
            textSpeed: z.ZodOptional<z.ZodEnum<{
                slow: "slow";
                normal: "normal";
                fast: "fast";
                instant: "instant";
            }>>;
            autoplayDelayMs: z.ZodOptional<z.ZodNumber>;
            autoplayAllowManualAdvance: z.ZodOptional<z.ZodBoolean>;
            textStyle: z.ZodOptional<z.ZodEnum<{
                default: "default";
                serif: "serif";
            }>>;
            sceneFadeOutMs: z.ZodOptional<z.ZodNumber>;
            sceneFadeInMs: z.ZodOptional<z.ZodNumber>;
            sceneGapMs: z.ZodOptional<z.ZodNumber>;
            sceneTitleMs: z.ZodOptional<z.ZodNumber>;
            sceneTitleGapMs: z.ZodOptional<z.ZodNumber>;
            sceneStart: z.ZodOptional<z.ZodEnum<{
                title: "title";
                corner: "corner";
                quiet: "quiet";
            }>>;
            sceneReset: z.ZodOptional<z.ZodObject<{
                people: z.ZodOptional<z.ZodBoolean>;
                world: z.ZodOptional<z.ZodBoolean>;
                music: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strict>>;
            portraits: z.ZodOptional<z.ZodObject<{
                show: z.ZodOptional<z.ZodEnum<{
                    both: "both";
                    stage: "stage";
                    dialog: "dialog";
                    none: "none";
                }>>;
                faceSide: z.ZodOptional<z.ZodEnum<{
                    left: "left";
                    right: "right";
                    follow: "follow";
                }>>;
                tone: z.ZodOptional<z.ZodEnum<{
                    off: "off";
                    subtle: "subtle";
                    strong: "strong";
                }>>;
                dim: z.ZodOptional<z.ZodEnum<{
                    off: "off";
                    subtle: "subtle";
                    strong: "strong";
                }>>;
                shrink: z.ZodOptional<z.ZodBoolean>;
                animation: z.ZodOptional<z.ZodEnum<{
                    cut: "cut";
                    fade: "fade";
                    slide: "slide";
                }>>;
            }, z.core.$strict>>;
            styles: z.ZodOptional<z.ZodObject<{
                narration: z.ZodOptional<z.ZodObject<{
                    box: z.ZodOptional<z.ZodBoolean>;
                    background: z.ZodOptional<z.ZodUnion<readonly [z.ZodEnum<{
                        stage: "stage";
                        dusk: "dusk";
                        night: "night";
                        clear: "clear";
                        deep: "deep";
                        paper: "paper";
                    }>, z.ZodString]>>;
                    border: z.ZodOptional<z.ZodUnion<readonly [z.ZodEnum<{
                        none: "none";
                        warm: "warm";
                        soft: "soft";
                        bright: "bright";
                        dark: "dark";
                    }>, z.ZodString]>>;
                    text: z.ZodOptional<z.ZodUnion<readonly [z.ZodEnum<{
                        story: "story";
                        white: "white";
                        cream: "cream";
                        ink: "ink";
                    }>, z.ZodString]>>;
                    corners: z.ZodOptional<z.ZodEnum<{
                        square: "square";
                        rounded: "rounded";
                        round: "round";
                    }>>;
                }, z.core.$strict>>;
                line: z.ZodOptional<z.ZodObject<{
                    box: z.ZodOptional<z.ZodBoolean>;
                    background: z.ZodOptional<z.ZodUnion<readonly [z.ZodEnum<{
                        stage: "stage";
                        dusk: "dusk";
                        night: "night";
                        clear: "clear";
                        deep: "deep";
                        paper: "paper";
                    }>, z.ZodString]>>;
                    border: z.ZodOptional<z.ZodUnion<readonly [z.ZodEnum<{
                        none: "none";
                        warm: "warm";
                        soft: "soft";
                        bright: "bright";
                        dark: "dark";
                    }>, z.ZodString]>>;
                    text: z.ZodOptional<z.ZodUnion<readonly [z.ZodEnum<{
                        story: "story";
                        white: "white";
                        cream: "cream";
                        ink: "ink";
                    }>, z.ZodString]>>;
                    corners: z.ZodOptional<z.ZodEnum<{
                        square: "square";
                        rounded: "rounded";
                        round: "round";
                    }>>;
                }, z.core.$strict>>;
                nameTag: z.ZodOptional<z.ZodObject<{
                    box: z.ZodOptional<z.ZodBoolean>;
                    background: z.ZodOptional<z.ZodUnion<readonly [z.ZodEnum<{
                        dusk: "dusk";
                        clear: "clear";
                        paper: "paper";
                        ink: "ink";
                    }>, z.ZodString]>>;
                    border: z.ZodOptional<z.ZodUnion<readonly [z.ZodEnum<{
                        none: "none";
                        speaker: "speaker";
                        bright: "bright";
                        dark: "dark";
                    }>, z.ZodString]>>;
                    corners: z.ZodOptional<z.ZodEnum<{
                        square: "square";
                        rounded: "rounded";
                        round: "round";
                    }>>;
                }, z.core.$strict>>;
            }, z.core.$strict>>;
        }, z.core.$strict>>;
        requestedFiles: z.ZodOptional<z.ZodArray<z.ZodObject<{
            name: z.ZodString;
            role: z.ZodEnum<{
                object: "object";
                video: "video";
                voice: "voice";
                music: "music";
                sfx: "sfx";
                portrait: "portrait";
                scene: "scene";
                background: "background";
            }>;
            description: z.ZodString;
        }, z.core.$strict>>>;
        contract: z.ZodPrefault<z.ZodObject<{
            exits: z.ZodDefault<z.ZodArray<z.ZodString>>;
            reads: z.ZodDefault<z.ZodArray<z.ZodString>>;
            sets: z.ZodDefault<z.ZodArray<z.ZodString>>;
            hostEvents: z.ZodDefault<z.ZodArray<z.ZodString>>;
            characters: z.ZodDefault<z.ZodArray<z.ZodString>>;
            assets: z.ZodDefault<z.ZodArray<z.ZodUnion<readonly [z.ZodString, z.ZodString]>>>;
        }, z.core.$strict>>;
        flags: z.ZodDefault<z.ZodRecord<z.ZodString, z.ZodObject<{
            type: z.ZodEnum<{
                string: "string";
                number: "number";
                boolean: "boolean";
            }>;
            default: z.ZodUnion<readonly [z.ZodBoolean, z.ZodNumber, z.ZodString]>;
            description: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>>>;
        scenes: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            meta: z.ZodObject<{
                title: z.ZodString;
                subtitle: z.ZodOptional<z.ZodString>;
                location: z.ZodOptional<z.ZodString>;
                place: z.ZodOptional<z.ZodString>;
                time: z.ZodOptional<z.ZodString>;
                displayTitle: z.ZodOptional<z.ZodString>;
                displaySubtitle: z.ZodOptional<z.ZodString>;
                start: z.ZodOptional<z.ZodEnum<{
                    title: "title";
                    corner: "corner";
                    quiet: "quiet";
                }>>;
                reset: z.ZodOptional<z.ZodObject<{
                    people: z.ZodOptional<z.ZodBoolean>;
                    world: z.ZodOptional<z.ZodBoolean>;
                    music: z.ZodOptional<z.ZodBoolean>;
                }, z.core.$strict>>;
                backgroundAsset: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodString]>>;
            }, z.core.$strict>;
            trigger: z.ZodOptional<z.ZodObject<{
                description: z.ZodOptional<z.ZodString>;
                presentation: z.ZodOptional<z.ZodEnum<{
                    overlay: "overlay";
                    full: "full";
                }>>;
            }, z.core.$strict>>;
            when: z.ZodOptional<z.ZodType<import("./conditions").Condition, unknown, z.core.$ZodTypeInternals<import("./conditions").Condition, unknown>>>;
            after: z.ZodOptional<z.ZodUnion<readonly [z.ZodObject<{
                scene: z.ZodString;
            }, z.core.$strict>, z.ZodObject<{
                end: z.ZodLiteral<true>;
            }, z.core.$strict>]>>;
            playback: z.ZodOptional<z.ZodObject<{
                autoplay: z.ZodOptional<z.ZodBoolean>;
                pauseGame: z.ZodOptional<z.ZodBoolean>;
                durationMs: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strict>>;
            steps: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
                type: z.ZodLiteral<"autoplay-start">;
                settings: z.ZodOptional<z.ZodObject<{
                    delayMs: z.ZodOptional<z.ZodNumber>;
                    allowManualAdvance: z.ZodOptional<z.ZodBoolean>;
                    pauseGame: z.ZodOptional<z.ZodBoolean>;
                }, z.core.$strict>>;
                id: z.ZodString;
                when: z.ZodOptional<z.ZodType<import("./conditions").Condition, unknown, z.core.$ZodTypeInternals<import("./conditions").Condition, unknown>>>;
                stage: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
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
                }, z.core.$strict>], "op">>>;
                note: z.ZodOptional<z.ZodString>;
                hidden: z.ZodOptional<z.ZodBoolean>;
                inRoute: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>, z.ZodObject<{
                type: z.ZodLiteral<"autoplay-end">;
                start: z.ZodString;
                id: z.ZodString;
                when: z.ZodOptional<z.ZodType<import("./conditions").Condition, unknown, z.core.$ZodTypeInternals<import("./conditions").Condition, unknown>>>;
                stage: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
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
                }, z.core.$strict>], "op">>>;
                note: z.ZodOptional<z.ZodString>;
                hidden: z.ZodOptional<z.ZodBoolean>;
                inRoute: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>, z.ZodObject<{
                type: z.ZodLiteral<"narration">;
                presentation: z.ZodOptional<z.ZodObject<{
                    mode: z.ZodOptional<z.ZodEnum<{
                        standard: "standard";
                        long: "long";
                    }>>;
                    position: z.ZodOptional<z.ZodEnum<{
                        top: "top";
                        bottom: "bottom";
                    }>>;
                    align: z.ZodOptional<z.ZodEnum<{
                        left: "left";
                        center: "center";
                        right: "right";
                    }>>;
                    horizontalAlign: z.ZodOptional<z.ZodEnum<{
                        left: "left";
                        center: "center";
                        right: "right";
                    }>>;
                }, z.core.$strict>>;
                playback: z.ZodOptional<z.ZodObject<{
                    autoplay: z.ZodOptional<z.ZodBoolean>;
                    pauseGame: z.ZodOptional<z.ZodBoolean>;
                    durationMs: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strict>>;
                text: z.ZodString;
                voice: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodString]>>;
                duckMusic: z.ZodOptional<z.ZodBoolean>;
                id: z.ZodString;
                when: z.ZodOptional<z.ZodType<import("./conditions").Condition, unknown, z.core.$ZodTypeInternals<import("./conditions").Condition, unknown>>>;
                stage: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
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
                }, z.core.$strict>], "op">>>;
                note: z.ZodOptional<z.ZodString>;
                hidden: z.ZodOptional<z.ZodBoolean>;
                inRoute: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>, z.ZodObject<{
                type: z.ZodLiteral<"line">;
                presentation: z.ZodOptional<z.ZodObject<{
                    mode: z.ZodOptional<z.ZodEnum<{
                        bubble: "bubble";
                        "face-box": "face-box";
                        box: "box";
                        auto: "auto";
                    }>>;
                    position: z.ZodOptional<z.ZodEnum<{
                        top: "top";
                        bottom: "bottom";
                    }>>;
                    facePlacement: z.ZodOptional<z.ZodEnum<{
                        inside: "inside";
                        outside: "outside";
                    }>>;
                    enter: z.ZodOptional<z.ZodEnum<{
                        "portrait-short": "portrait-short";
                        "portrait-long": "portrait-long";
                        together: "together";
                        "text-short": "text-short";
                        "text-long": "text-long";
                    }>>;
                }, z.core.$strict>>;
                playback: z.ZodOptional<z.ZodObject<{
                    autoplay: z.ZodOptional<z.ZodBoolean>;
                    pauseGame: z.ZodOptional<z.ZodBoolean>;
                    durationMs: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strict>>;
                speaker: z.ZodString;
                expr: z.ZodOptional<z.ZodString>;
                exprChange: z.ZodOptional<z.ZodEnum<{
                    cut: "cut";
                    crossfade: "crossfade";
                    "in-out": "in-out";
                }>>;
                portrait: z.ZodOptional<z.ZodObject<{
                    picture: z.ZodOptional<z.ZodEnum<{
                        stage: "stage";
                        face: "face";
                        temporary: "temporary";
                        leave: "leave";
                    }>>;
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
                    ifTaken: z.ZodOptional<z.ZodEnum<{
                        replace: "replace";
                        share: "share";
                    }>>;
                    flip: z.ZodOptional<z.ZodBoolean>;
                    layer: z.ZodOptional<z.ZodEnum<{
                        back: "back";
                        front: "front";
                    }>>;
                    faceSide: z.ZodOptional<z.ZodEnum<{
                        left: "left";
                        right: "right";
                        follow: "follow";
                    }>>;
                    show: z.ZodOptional<z.ZodEnum<{
                        both: "both";
                        stage: "stage";
                        dialog: "dialog";
                        none: "none";
                    }>>;
                    toneDown: z.ZodOptional<z.ZodBoolean>;
                    animation: z.ZodOptional<z.ZodEnum<{
                        cut: "cut";
                        fade: "fade";
                        slide: "slide";
                    }>>;
                }, z.core.$strict>>;
                text: z.ZodString;
                voice: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodString]>>;
                duckMusic: z.ZodOptional<z.ZodBoolean>;
                id: z.ZodString;
                when: z.ZodOptional<z.ZodType<import("./conditions").Condition, unknown, z.core.$ZodTypeInternals<import("./conditions").Condition, unknown>>>;
                stage: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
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
                }, z.core.$strict>], "op">>>;
                note: z.ZodOptional<z.ZodString>;
                hidden: z.ZodOptional<z.ZodBoolean>;
                inRoute: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>, z.ZodObject<{
                type: z.ZodLiteral<"sequence">;
                ref: z.ZodString;
                blocking: z.ZodDefault<z.ZodBoolean>;
                skippable: z.ZodDefault<z.ZodBoolean>;
                trigger: z.ZodDefault<z.ZodEnum<{
                    auto: "auto";
                    onClick: "onClick";
                }>>;
                skipPromptKey: z.ZodOptional<z.ZodString>;
                hold: z.ZodDefault<z.ZodBoolean>;
                keepDialog: z.ZodDefault<z.ZodBoolean>;
                layer: z.ZodDefault<z.ZodEnum<{
                    front: "front";
                    behind: "behind";
                }>>;
                fadeInMs: z.ZodOptional<z.ZodNumber>;
                id: z.ZodString;
                when: z.ZodOptional<z.ZodType<import("./conditions").Condition, unknown, z.core.$ZodTypeInternals<import("./conditions").Condition, unknown>>>;
                stage: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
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
                }, z.core.$strict>], "op">>>;
                note: z.ZodOptional<z.ZodString>;
                hidden: z.ZodOptional<z.ZodBoolean>;
                inRoute: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>, z.ZodObject<{
                type: z.ZodLiteral<"play-scene">;
                asset: z.ZodUnion<readonly [z.ZodLiteral<"">, z.ZodUnion<readonly [z.ZodString, z.ZodString]>]>;
                blocking: z.ZodDefault<z.ZodBoolean>;
                skippable: z.ZodDefault<z.ZodBoolean>;
                keepDialog: z.ZodDefault<z.ZodBoolean>;
                until: z.ZodOptional<z.ZodString>;
                id: z.ZodString;
                when: z.ZodOptional<z.ZodType<import("./conditions").Condition, unknown, z.core.$ZodTypeInternals<import("./conditions").Condition, unknown>>>;
                stage: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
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
                }, z.core.$strict>], "op">>>;
                note: z.ZodOptional<z.ZodString>;
                hidden: z.ZodOptional<z.ZodBoolean>;
                inRoute: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>, z.ZodObject<{
                type: z.ZodLiteral<"delay">;
                ms: z.ZodNumber;
                skippable: z.ZodDefault<z.ZodBoolean>;
                id: z.ZodString;
                when: z.ZodOptional<z.ZodType<import("./conditions").Condition, unknown, z.core.$ZodTypeInternals<import("./conditions").Condition, unknown>>>;
                stage: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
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
                }, z.core.$strict>], "op">>>;
                note: z.ZodOptional<z.ZodString>;
                hidden: z.ZodOptional<z.ZodBoolean>;
                inRoute: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>, z.ZodObject<{
                type: z.ZodLiteral<"transition">;
                mode: z.ZodDefault<z.ZodEnum<{
                    out: "out";
                    in: "in";
                    through: "through";
                }>>;
                color: z.ZodDefault<z.ZodString>;
                affects: z.ZodDefault<z.ZodArray<z.ZodEnum<{
                    dialog: "dialog";
                    picture: "picture";
                    music: "music";
                }>>>;
                outMs: z.ZodDefault<z.ZodNumber>;
                holdMs: z.ZodDefault<z.ZodNumber>;
                inMs: z.ZodDefault<z.ZodNumber>;
                skippable: z.ZodDefault<z.ZodBoolean>;
                id: z.ZodString;
                when: z.ZodOptional<z.ZodType<import("./conditions").Condition, unknown, z.core.$ZodTypeInternals<import("./conditions").Condition, unknown>>>;
                stage: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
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
                }, z.core.$strict>], "op">>>;
                note: z.ZodOptional<z.ZodString>;
                hidden: z.ZodOptional<z.ZodBoolean>;
                inRoute: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>, z.ZodObject<{
                type: z.ZodLiteral<"hold-end">;
                start: z.ZodString;
                ending: z.ZodDefault<z.ZodEnum<{
                    cut: "cut";
                    fade: "fade";
                }>>;
                fadeMs: z.ZodDefault<z.ZodNumber>;
                id: z.ZodString;
                when: z.ZodOptional<z.ZodType<import("./conditions").Condition, unknown, z.core.$ZodTypeInternals<import("./conditions").Condition, unknown>>>;
                stage: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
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
                }, z.core.$strict>], "op">>>;
                note: z.ZodOptional<z.ZodString>;
                hidden: z.ZodOptional<z.ZodBoolean>;
                inRoute: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>, z.ZodObject<{
                type: z.ZodLiteral<"event">;
                name: z.ZodString;
                params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodJSONSchema>>;
                outcomes: z.ZodArray<z.ZodString>;
                default: z.ZodString;
                resultFlag: z.ZodOptional<z.ZodString>;
                id: z.ZodString;
                when: z.ZodOptional<z.ZodType<import("./conditions").Condition, unknown, z.core.$ZodTypeInternals<import("./conditions").Condition, unknown>>>;
                stage: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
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
                }, z.core.$strict>], "op">>>;
                note: z.ZodOptional<z.ZodString>;
                hidden: z.ZodOptional<z.ZodBoolean>;
                inRoute: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>, z.ZodObject<{
                type: z.ZodLiteral<"set">;
                set: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                    flag: z.ZodString;
                    to: z.ZodUnion<readonly [z.ZodBoolean, z.ZodNumber, z.ZodString]>;
                }, z.core.$strict>, z.ZodObject<{
                    flag: z.ZodString;
                    add: z.ZodNumber;
                }, z.core.$strict>]>>;
                id: z.ZodString;
                when: z.ZodOptional<z.ZodType<import("./conditions").Condition, unknown, z.core.$ZodTypeInternals<import("./conditions").Condition, unknown>>>;
                stage: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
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
                }, z.core.$strict>], "op">>>;
                note: z.ZodOptional<z.ZodString>;
                hidden: z.ZodOptional<z.ZodBoolean>;
                inRoute: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>, z.ZodObject<{
                type: z.ZodLiteral<"choice">;
                prompt: z.ZodOptional<z.ZodString>;
                options: z.ZodArray<z.ZodObject<{
                    id: z.ZodString;
                    text: z.ZodString;
                    when: z.ZodOptional<z.ZodType<import("./conditions").Condition, unknown, z.core.$ZodTypeInternals<import("./conditions").Condition, unknown>>>;
                    set: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                        flag: z.ZodString;
                        to: z.ZodUnion<readonly [z.ZodBoolean, z.ZodNumber, z.ZodString]>;
                    }, z.core.$strict>, z.ZodObject<{
                        flag: z.ZodString;
                        add: z.ZodNumber;
                    }, z.core.$strict>]>>>;
                }, z.core.$strict>>;
                id: z.ZodString;
                when: z.ZodOptional<z.ZodType<import("./conditions").Condition, unknown, z.core.$ZodTypeInternals<import("./conditions").Condition, unknown>>>;
                stage: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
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
                }, z.core.$strict>], "op">>>;
                note: z.ZodOptional<z.ZodString>;
                hidden: z.ZodOptional<z.ZodBoolean>;
                inRoute: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>, z.ZodObject<{
                type: z.ZodLiteral<"end">;
                exit: z.ZodString;
                id: z.ZodString;
                when: z.ZodOptional<z.ZodType<import("./conditions").Condition, unknown, z.core.$ZodTypeInternals<import("./conditions").Condition, unknown>>>;
                stage: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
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
                }, z.core.$strict>], "op">>>;
                note: z.ZodOptional<z.ZodString>;
                hidden: z.ZodOptional<z.ZodBoolean>;
                inRoute: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>, z.ZodObject<{
                type: z.ZodLiteral<"fork">;
                routes: z.ZodArray<z.ZodObject<{
                    id: z.ZodString;
                    label: z.ZodOptional<z.ZodString>;
                    when: z.ZodOptional<z.ZodType<import("./conditions").Condition, unknown, z.core.$ZodTypeInternals<import("./conditions").Condition, unknown>>>;
                }, z.core.$strict>>;
                id: z.ZodString;
                when: z.ZodOptional<z.ZodType<import("./conditions").Condition, unknown, z.core.$ZodTypeInternals<import("./conditions").Condition, unknown>>>;
                stage: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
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
                }, z.core.$strict>], "op">>>;
                note: z.ZodOptional<z.ZodString>;
                hidden: z.ZodOptional<z.ZodBoolean>;
                inRoute: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>, z.ZodObject<{
                type: z.ZodLiteral<"leave">;
                from: z.ZodDefault<z.ZodEnum<{
                    scene: "scene";
                    fork: "fork";
                }>>;
                id: z.ZodString;
                when: z.ZodOptional<z.ZodType<import("./conditions").Condition, unknown, z.core.$ZodTypeInternals<import("./conditions").Condition, unknown>>>;
                stage: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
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
                }, z.core.$strict>], "op">>>;
                note: z.ZodOptional<z.ZodString>;
                hidden: z.ZodOptional<z.ZodBoolean>;
                inRoute: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>, z.ZodObject<{
                type: z.ZodLiteral<"goto">;
                scene: z.ZodOptional<z.ZodString>;
                mark: z.ZodOptional<z.ZodString>;
                id: z.ZodString;
                when: z.ZodOptional<z.ZodType<import("./conditions").Condition, unknown, z.core.$ZodTypeInternals<import("./conditions").Condition, unknown>>>;
                stage: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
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
                }, z.core.$strict>], "op">>>;
                note: z.ZodOptional<z.ZodString>;
                hidden: z.ZodOptional<z.ZodBoolean>;
                inRoute: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>, z.ZodObject<{
                type: z.ZodLiteral<"mark">;
                label: z.ZodDefault<z.ZodString>;
                id: z.ZodString;
                when: z.ZodOptional<z.ZodType<import("./conditions").Condition, unknown, z.core.$ZodTypeInternals<import("./conditions").Condition, unknown>>>;
                stage: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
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
                }, z.core.$strict>], "op">>>;
                note: z.ZodOptional<z.ZodString>;
                hidden: z.ZodOptional<z.ZodBoolean>;
                inRoute: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>], "type">>;
        }, z.core.$strict>>;
        sequences: z.ZodDefault<z.ZodRecord<z.ZodString, z.ZodObject<{
            label: z.ZodOptional<z.ZodString>;
            defaults: z.ZodOptional<z.ZodObject<{
                imageFadeInMs: z.ZodOptional<z.ZodNumber>;
                imageFadeOutMs: z.ZodOptional<z.ZodNumber>;
                imageEnter: z.ZodOptional<z.ZodEnum<{
                    left: "left";
                    right: "right";
                    fade: "fade";
                    top: "top";
                    bottom: "bottom";
                }>>;
                imageExit: z.ZodOptional<z.ZodEnum<{
                    left: "left";
                    right: "right";
                    fade: "fade";
                    top: "top";
                    bottom: "bottom";
                }>>;
            }, z.core.$strict>>;
            items: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
                startTime: z.ZodNumber;
                endTime: z.ZodOptional<z.ZodNumber>;
                label: z.ZodOptional<z.ZodString>;
                src: z.ZodUnion<readonly [z.ZodLiteral<"">, z.ZodUnion<readonly [z.ZodString, z.ZodString]>]>;
                position: z.ZodOptional<z.ZodUnion<readonly [z.ZodEnum<{
                    "far-left": "far-left";
                    left: "left";
                    center: "center";
                    right: "right";
                    "far-right": "far-right";
                }>, z.ZodObject<{
                    x: z.ZodNumber;
                    y: z.ZodNumber;
                    scale: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strict>]>>;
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
                pivot: z.ZodOptional<z.ZodEnum<{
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
                fit: z.ZodOptional<z.ZodEnum<{
                    cover: "cover";
                    contain: "contain";
                }>>;
                rotation: z.ZodOptional<z.ZodNumber>;
                flipX: z.ZodOptional<z.ZodLiteral<true>>;
                flipY: z.ZodOptional<z.ZodLiteral<true>>;
                scale: z.ZodOptional<z.ZodNumber>;
                offset: z.ZodOptional<z.ZodObject<{
                    x: z.ZodNumber;
                    y: z.ZodNumber;
                }, z.core.$strict>>;
                fadeInMs: z.ZodOptional<z.ZodNumber>;
                fadeOutMs: z.ZodOptional<z.ZodNumber>;
                enter: z.ZodOptional<z.ZodEnum<{
                    left: "left";
                    right: "right";
                    fade: "fade";
                    top: "top";
                    bottom: "bottom";
                }>>;
                exit: z.ZodOptional<z.ZodEnum<{
                    left: "left";
                    right: "right";
                    fade: "fade";
                    top: "top";
                    bottom: "bottom";
                }>>;
                animation: z.ZodOptional<z.ZodObject<{
                    x: z.ZodOptional<z.ZodArray<z.ZodObject<{
                        t: z.ZodNumber;
                        value: z.ZodNumber;
                        ease: z.ZodOptional<z.ZodEnum<{
                            out: "out";
                            in: "in";
                            linear: "linear";
                            inOut: "inOut";
                        }>>;
                    }, z.core.$strict>>>;
                    y: z.ZodOptional<z.ZodArray<z.ZodObject<{
                        t: z.ZodNumber;
                        value: z.ZodNumber;
                        ease: z.ZodOptional<z.ZodEnum<{
                            out: "out";
                            in: "in";
                            linear: "linear";
                            inOut: "inOut";
                        }>>;
                    }, z.core.$strict>>>;
                    scale: z.ZodOptional<z.ZodArray<z.ZodObject<{
                        t: z.ZodNumber;
                        value: z.ZodNumber;
                        ease: z.ZodOptional<z.ZodEnum<{
                            out: "out";
                            in: "in";
                            linear: "linear";
                            inOut: "inOut";
                        }>>;
                    }, z.core.$strict>>>;
                    scaleY: z.ZodOptional<z.ZodArray<z.ZodObject<{
                        t: z.ZodNumber;
                        value: z.ZodNumber;
                        ease: z.ZodOptional<z.ZodEnum<{
                            out: "out";
                            in: "in";
                            linear: "linear";
                            inOut: "inOut";
                        }>>;
                    }, z.core.$strict>>>;
                    rotation: z.ZodOptional<z.ZodArray<z.ZodObject<{
                        t: z.ZodNumber;
                        value: z.ZodNumber;
                        ease: z.ZodOptional<z.ZodEnum<{
                            out: "out";
                            in: "in";
                            linear: "linear";
                            inOut: "inOut";
                        }>>;
                    }, z.core.$strict>>>;
                    opacity: z.ZodOptional<z.ZodArray<z.ZodObject<{
                        t: z.ZodNumber;
                        value: z.ZodNumber;
                        ease: z.ZodOptional<z.ZodEnum<{
                            out: "out";
                            in: "in";
                            linear: "linear";
                            inOut: "inOut";
                        }>>;
                    }, z.core.$strict>>>;
                }, z.core.$strict>>;
                animated: z.ZodOptional<z.ZodLiteral<true>>;
                locked: z.ZodOptional<z.ZodLiteral<true>>;
                hidden: z.ZodOptional<z.ZodLiteral<true>>;
                type: z.ZodLiteral<"image">;
            }, z.core.$strict>, z.ZodObject<{
                startTime: z.ZodNumber;
                endTime: z.ZodOptional<z.ZodNumber>;
                label: z.ZodOptional<z.ZodString>;
                src: z.ZodUnion<readonly [z.ZodLiteral<"">, z.ZodUnion<readonly [z.ZodString, z.ZodString]>]>;
                position: z.ZodOptional<z.ZodUnion<readonly [z.ZodEnum<{
                    "far-left": "far-left";
                    left: "left";
                    center: "center";
                    right: "right";
                    "far-right": "far-right";
                }>, z.ZodObject<{
                    x: z.ZodNumber;
                    y: z.ZodNumber;
                    scale: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strict>]>>;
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
                pivot: z.ZodOptional<z.ZodEnum<{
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
                fit: z.ZodOptional<z.ZodEnum<{
                    cover: "cover";
                    contain: "contain";
                }>>;
                rotation: z.ZodOptional<z.ZodNumber>;
                flipX: z.ZodOptional<z.ZodLiteral<true>>;
                flipY: z.ZodOptional<z.ZodLiteral<true>>;
                scale: z.ZodOptional<z.ZodNumber>;
                offset: z.ZodOptional<z.ZodObject<{
                    x: z.ZodNumber;
                    y: z.ZodNumber;
                }, z.core.$strict>>;
                loop: z.ZodOptional<z.ZodBoolean>;
                fadeInMs: z.ZodOptional<z.ZodNumber>;
                fadeOutMs: z.ZodOptional<z.ZodNumber>;
                enter: z.ZodOptional<z.ZodEnum<{
                    left: "left";
                    right: "right";
                    fade: "fade";
                    top: "top";
                    bottom: "bottom";
                }>>;
                exit: z.ZodOptional<z.ZodEnum<{
                    left: "left";
                    right: "right";
                    fade: "fade";
                    top: "top";
                    bottom: "bottom";
                }>>;
                animation: z.ZodOptional<z.ZodObject<{
                    x: z.ZodOptional<z.ZodArray<z.ZodObject<{
                        t: z.ZodNumber;
                        value: z.ZodNumber;
                        ease: z.ZodOptional<z.ZodEnum<{
                            out: "out";
                            in: "in";
                            linear: "linear";
                            inOut: "inOut";
                        }>>;
                    }, z.core.$strict>>>;
                    y: z.ZodOptional<z.ZodArray<z.ZodObject<{
                        t: z.ZodNumber;
                        value: z.ZodNumber;
                        ease: z.ZodOptional<z.ZodEnum<{
                            out: "out";
                            in: "in";
                            linear: "linear";
                            inOut: "inOut";
                        }>>;
                    }, z.core.$strict>>>;
                    scale: z.ZodOptional<z.ZodArray<z.ZodObject<{
                        t: z.ZodNumber;
                        value: z.ZodNumber;
                        ease: z.ZodOptional<z.ZodEnum<{
                            out: "out";
                            in: "in";
                            linear: "linear";
                            inOut: "inOut";
                        }>>;
                    }, z.core.$strict>>>;
                    scaleY: z.ZodOptional<z.ZodArray<z.ZodObject<{
                        t: z.ZodNumber;
                        value: z.ZodNumber;
                        ease: z.ZodOptional<z.ZodEnum<{
                            out: "out";
                            in: "in";
                            linear: "linear";
                            inOut: "inOut";
                        }>>;
                    }, z.core.$strict>>>;
                    rotation: z.ZodOptional<z.ZodArray<z.ZodObject<{
                        t: z.ZodNumber;
                        value: z.ZodNumber;
                        ease: z.ZodOptional<z.ZodEnum<{
                            out: "out";
                            in: "in";
                            linear: "linear";
                            inOut: "inOut";
                        }>>;
                    }, z.core.$strict>>>;
                    opacity: z.ZodOptional<z.ZodArray<z.ZodObject<{
                        t: z.ZodNumber;
                        value: z.ZodNumber;
                        ease: z.ZodOptional<z.ZodEnum<{
                            out: "out";
                            in: "in";
                            linear: "linear";
                            inOut: "inOut";
                        }>>;
                    }, z.core.$strict>>>;
                }, z.core.$strict>>;
                animated: z.ZodOptional<z.ZodLiteral<true>>;
                locked: z.ZodOptional<z.ZodLiteral<true>>;
                hidden: z.ZodOptional<z.ZodLiteral<true>>;
                type: z.ZodLiteral<"video">;
            }, z.core.$strict>, z.ZodObject<{
                startTime: z.ZodNumber;
                endTime: z.ZodOptional<z.ZodNumber>;
                label: z.ZodOptional<z.ZodString>;
                textKey: z.ZodString;
                position: z.ZodOptional<z.ZodUnion<readonly [z.ZodEnum<{
                    "far-left": "far-left";
                    left: "left";
                    center: "center";
                    right: "right";
                    "far-right": "far-right";
                }>, z.ZodObject<{
                    x: z.ZodNumber;
                    y: z.ZodNumber;
                    scale: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strict>]>>;
                align: z.ZodOptional<z.ZodEnum<{
                    left: "left";
                    center: "center";
                    right: "right";
                }>>;
                font: z.ZodOptional<z.ZodEnum<{
                    serif: "serif";
                    sans: "sans";
                }>>;
                bold: z.ZodOptional<z.ZodBoolean>;
                italic: z.ZodOptional<z.ZodBoolean>;
                shadow: z.ZodOptional<z.ZodBoolean>;
                size: z.ZodOptional<z.ZodNumber>;
                color: z.ZodOptional<z.ZodString>;
                fadeInMs: z.ZodOptional<z.ZodNumber>;
                fadeOutMs: z.ZodOptional<z.ZodNumber>;
                enter: z.ZodOptional<z.ZodEnum<{
                    left: "left";
                    right: "right";
                    fade: "fade";
                    top: "top";
                    bottom: "bottom";
                }>>;
                exit: z.ZodOptional<z.ZodEnum<{
                    left: "left";
                    right: "right";
                    fade: "fade";
                    top: "top";
                    bottom: "bottom";
                }>>;
                animation: z.ZodOptional<z.ZodObject<{
                    x: z.ZodOptional<z.ZodArray<z.ZodObject<{
                        t: z.ZodNumber;
                        value: z.ZodNumber;
                        ease: z.ZodOptional<z.ZodEnum<{
                            out: "out";
                            in: "in";
                            linear: "linear";
                            inOut: "inOut";
                        }>>;
                    }, z.core.$strict>>>;
                    y: z.ZodOptional<z.ZodArray<z.ZodObject<{
                        t: z.ZodNumber;
                        value: z.ZodNumber;
                        ease: z.ZodOptional<z.ZodEnum<{
                            out: "out";
                            in: "in";
                            linear: "linear";
                            inOut: "inOut";
                        }>>;
                    }, z.core.$strict>>>;
                    scale: z.ZodOptional<z.ZodArray<z.ZodObject<{
                        t: z.ZodNumber;
                        value: z.ZodNumber;
                        ease: z.ZodOptional<z.ZodEnum<{
                            out: "out";
                            in: "in";
                            linear: "linear";
                            inOut: "inOut";
                        }>>;
                    }, z.core.$strict>>>;
                    scaleY: z.ZodOptional<z.ZodArray<z.ZodObject<{
                        t: z.ZodNumber;
                        value: z.ZodNumber;
                        ease: z.ZodOptional<z.ZodEnum<{
                            out: "out";
                            in: "in";
                            linear: "linear";
                            inOut: "inOut";
                        }>>;
                    }, z.core.$strict>>>;
                    rotation: z.ZodOptional<z.ZodArray<z.ZodObject<{
                        t: z.ZodNumber;
                        value: z.ZodNumber;
                        ease: z.ZodOptional<z.ZodEnum<{
                            out: "out";
                            in: "in";
                            linear: "linear";
                            inOut: "inOut";
                        }>>;
                    }, z.core.$strict>>>;
                    opacity: z.ZodOptional<z.ZodArray<z.ZodObject<{
                        t: z.ZodNumber;
                        value: z.ZodNumber;
                        ease: z.ZodOptional<z.ZodEnum<{
                            out: "out";
                            in: "in";
                            linear: "linear";
                            inOut: "inOut";
                        }>>;
                    }, z.core.$strict>>>;
                }, z.core.$strict>>;
                animated: z.ZodOptional<z.ZodLiteral<true>>;
                locked: z.ZodOptional<z.ZodLiteral<true>>;
                hidden: z.ZodOptional<z.ZodLiteral<true>>;
                type: z.ZodLiteral<"text">;
            }, z.core.$strict>, z.ZodObject<{
                startTime: z.ZodNumber;
                endTime: z.ZodOptional<z.ZodNumber>;
                label: z.ZodOptional<z.ZodString>;
                color: z.ZodOptional<z.ZodString>;
                strength: z.ZodOptional<z.ZodNumber>;
                fadeInMs: z.ZodOptional<z.ZodNumber>;
                fadeOutMs: z.ZodOptional<z.ZodNumber>;
                animation: z.ZodOptional<z.ZodObject<{
                    x: z.ZodOptional<z.ZodArray<z.ZodObject<{
                        t: z.ZodNumber;
                        value: z.ZodNumber;
                        ease: z.ZodOptional<z.ZodEnum<{
                            out: "out";
                            in: "in";
                            linear: "linear";
                            inOut: "inOut";
                        }>>;
                    }, z.core.$strict>>>;
                    y: z.ZodOptional<z.ZodArray<z.ZodObject<{
                        t: z.ZodNumber;
                        value: z.ZodNumber;
                        ease: z.ZodOptional<z.ZodEnum<{
                            out: "out";
                            in: "in";
                            linear: "linear";
                            inOut: "inOut";
                        }>>;
                    }, z.core.$strict>>>;
                    scale: z.ZodOptional<z.ZodArray<z.ZodObject<{
                        t: z.ZodNumber;
                        value: z.ZodNumber;
                        ease: z.ZodOptional<z.ZodEnum<{
                            out: "out";
                            in: "in";
                            linear: "linear";
                            inOut: "inOut";
                        }>>;
                    }, z.core.$strict>>>;
                    scaleY: z.ZodOptional<z.ZodArray<z.ZodObject<{
                        t: z.ZodNumber;
                        value: z.ZodNumber;
                        ease: z.ZodOptional<z.ZodEnum<{
                            out: "out";
                            in: "in";
                            linear: "linear";
                            inOut: "inOut";
                        }>>;
                    }, z.core.$strict>>>;
                    rotation: z.ZodOptional<z.ZodArray<z.ZodObject<{
                        t: z.ZodNumber;
                        value: z.ZodNumber;
                        ease: z.ZodOptional<z.ZodEnum<{
                            out: "out";
                            in: "in";
                            linear: "linear";
                            inOut: "inOut";
                        }>>;
                    }, z.core.$strict>>>;
                    opacity: z.ZodOptional<z.ZodArray<z.ZodObject<{
                        t: z.ZodNumber;
                        value: z.ZodNumber;
                        ease: z.ZodOptional<z.ZodEnum<{
                            out: "out";
                            in: "in";
                            linear: "linear";
                            inOut: "inOut";
                        }>>;
                    }, z.core.$strict>>>;
                }, z.core.$strict>>;
                animated: z.ZodOptional<z.ZodLiteral<true>>;
                locked: z.ZodOptional<z.ZodLiteral<true>>;
                hidden: z.ZodOptional<z.ZodLiteral<true>>;
                type: z.ZodLiteral<"color">;
            }, z.core.$strict>, z.ZodObject<{
                startTime: z.ZodNumber;
                endTime: z.ZodOptional<z.ZodNumber>;
                label: z.ZodOptional<z.ZodString>;
                src: z.ZodUnion<readonly [z.ZodLiteral<"">, z.ZodUnion<readonly [z.ZodString, z.ZodString]>]>;
                clip: z.ZodOptional<z.ZodString>;
                state: z.ZodOptional<z.ZodString>;
                range: z.ZodOptional<z.ZodString>;
                loop: z.ZodOptional<z.ZodBoolean>;
                speed: z.ZodOptional<z.ZodNumber>;
                position: z.ZodOptional<z.ZodUnion<readonly [z.ZodEnum<{
                    "far-left": "far-left";
                    left: "left";
                    center: "center";
                    right: "right";
                    "far-right": "far-right";
                }>, z.ZodObject<{
                    x: z.ZodNumber;
                    y: z.ZodNumber;
                    scale: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strict>]>>;
                scale: z.ZodOptional<z.ZodNumber>;
                offset: z.ZodOptional<z.ZodObject<{
                    x: z.ZodNumber;
                    y: z.ZodNumber;
                }, z.core.$strict>>;
                fadeInMs: z.ZodOptional<z.ZodNumber>;
                fadeOutMs: z.ZodOptional<z.ZodNumber>;
                locked: z.ZodOptional<z.ZodLiteral<true>>;
                hidden: z.ZodOptional<z.ZodLiteral<true>>;
                type: z.ZodLiteral<"animation">;
            }, z.core.$strict>, z.ZodObject<{
                type: z.ZodLiteral<"sound">;
                startTime: z.ZodNumber;
                endTime: z.ZodOptional<z.ZodNumber>;
                fadeOutMs: z.ZodOptional<z.ZodNumber>;
                label: z.ZodOptional<z.ZodString>;
                src: z.ZodUnion<readonly [z.ZodLiteral<"">, z.ZodUnion<readonly [z.ZodString, z.ZodString]>]>;
                volume: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strict>, z.ZodObject<{
                type: z.ZodLiteral<"voice">;
                startTime: z.ZodNumber;
                endTime: z.ZodOptional<z.ZodNumber>;
                fadeOutMs: z.ZodOptional<z.ZodNumber>;
                label: z.ZodOptional<z.ZodString>;
                src: z.ZodUnion<readonly [z.ZodLiteral<"">, z.ZodUnion<readonly [z.ZodString, z.ZodString]>]>;
                volume: z.ZodOptional<z.ZodNumber>;
                duckMusic: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strict>, z.ZodObject<{
                type: z.ZodLiteral<"music_stop">;
                startTime: z.ZodNumber;
                label: z.ZodOptional<z.ZodString>;
                fadeMs: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strict>, z.ZodObject<{
                type: z.ZodLiteral<"music">;
                startTime: z.ZodNumber;
                endTime: z.ZodOptional<z.ZodNumber>;
                fadeOutMs: z.ZodOptional<z.ZodNumber>;
                label: z.ZodOptional<z.ZodString>;
                src: z.ZodUnion<readonly [z.ZodLiteral<"">, z.ZodUnion<readonly [z.ZodString, z.ZodString]>]>;
                fadeMs: z.ZodOptional<z.ZodNumber>;
                volume: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strict>, z.ZodObject<{
                durationMs: z.ZodOptional<z.ZodNumber>;
                intensity: z.ZodOptional<z.ZodNumber>;
                speed: z.ZodOptional<z.ZodNumber>;
                size: z.ZodOptional<z.ZodNumber>;
                type: z.ZodLiteral<"effect">;
                startTime: z.ZodNumber;
                label: z.ZodOptional<z.ZodString>;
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
                type: z.ZodLiteral<"end_scene">;
                startTime: z.ZodNumber;
            }, z.core.$strict>], "type">>;
        }, z.core.$strict>>>;
        characters: z.ZodDefault<z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
            id: z.ZodString;
            group: z.ZodOptional<z.ZodString>;
            speakerBadge: z.ZodOptional<z.ZodEnum<{
                filled: "filled";
                outlined: "outlined";
            }>>;
            names: z.ZodRecord<z.ZodString, z.ZodString>;
            fullNames: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
            faceCrops: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
                x: z.ZodNumber;
                y: z.ZodNumber;
                zoom: z.ZodNumber;
            }, z.core.$strict>>>;
            color: z.ZodOptional<z.ZodString>;
            label: z.ZodOptional<z.ZodString>;
            note: z.ZodOptional<z.ZodString>;
            expressions: z.ZodDefault<z.ZodRecord<z.ZodString, z.ZodUnion<readonly [z.ZodString, z.ZodString]>>>;
            faces: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnion<readonly [z.ZodString, z.ZodString]>>>;
            expressionOrder: z.ZodOptional<z.ZodArray<z.ZodString>>;
            defaultExpression: z.ZodOptional<z.ZodString>;
            home: z.ZodOptional<z.ZodEnum<{
                "far-left": "far-left";
                left: "left";
                center: "center";
                right: "right";
                "far-right": "far-right";
            }>>;
            faceSide: z.ZodOptional<z.ZodEnum<{
                left: "left";
                right: "right";
                follow: "follow";
            }>>;
            dimExtra: z.ZodOptional<z.ZodNumber>;
            looks: z.ZodOptional<z.ZodEnum<{
                left: "left";
                right: "right";
                front: "front";
            }>>;
            fits: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
                scale: z.ZodOptional<z.ZodNumber>;
                lift: z.ZodOptional<z.ZodNumber>;
                sameAs: z.ZodOptional<z.ZodString>;
                flip: z.ZodOptional<z.ZodBoolean>;
                head: z.ZodOptional<z.ZodObject<{
                    x: z.ZodNumber;
                    y: z.ZodNumber;
                    size: z.ZodNumber;
                }, z.core.$strict>>;
                looks: z.ZodOptional<z.ZodEnum<{
                    left: "left";
                    right: "right";
                    front: "front";
                }>>;
            }, z.core.$strict>>>;
            variantOf: z.ZodOptional<z.ZodNever>;
        }, z.core.$strict>, z.ZodObject<{
            id: z.ZodString;
            group: z.ZodOptional<z.ZodString>;
            speakerBadge: z.ZodOptional<z.ZodEnum<{
                filled: "filled";
                outlined: "outlined";
            }>>;
            fullNames: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
            faceCrops: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
                x: z.ZodNumber;
                y: z.ZodNumber;
                zoom: z.ZodNumber;
            }, z.core.$strict>>>;
            color: z.ZodOptional<z.ZodString>;
            label: z.ZodOptional<z.ZodString>;
            note: z.ZodOptional<z.ZodString>;
            faces: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnion<readonly [z.ZodString, z.ZodString]>>>;
            expressionOrder: z.ZodOptional<z.ZodArray<z.ZodString>>;
            defaultExpression: z.ZodOptional<z.ZodString>;
            home: z.ZodOptional<z.ZodEnum<{
                "far-left": "far-left";
                left: "left";
                center: "center";
                right: "right";
                "far-right": "far-right";
            }>>;
            faceSide: z.ZodOptional<z.ZodEnum<{
                left: "left";
                right: "right";
                follow: "follow";
            }>>;
            dimExtra: z.ZodOptional<z.ZodNumber>;
            looks: z.ZodOptional<z.ZodEnum<{
                left: "left";
                right: "right";
                front: "front";
            }>>;
            fits: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
                scale: z.ZodOptional<z.ZodNumber>;
                lift: z.ZodOptional<z.ZodNumber>;
                sameAs: z.ZodOptional<z.ZodString>;
                flip: z.ZodOptional<z.ZodBoolean>;
                head: z.ZodOptional<z.ZodObject<{
                    x: z.ZodNumber;
                    y: z.ZodNumber;
                    size: z.ZodNumber;
                }, z.core.$strict>>;
                looks: z.ZodOptional<z.ZodEnum<{
                    left: "left";
                    right: "right";
                    front: "front";
                }>>;
            }, z.core.$strict>>>;
            variantOf: z.ZodString;
            names: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
            expressions: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnion<readonly [z.ZodString, z.ZodString]>>>;
        }, z.core.$strict>]>>>;
        places: z.ZodOptional<z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            names: z.ZodRecord<z.ZodString, z.ZodString>;
            kind: z.ZodOptional<z.ZodEnum<{
                world: "world";
                continent: "continent";
                country: "country";
                region: "region";
                city: "city";
                town: "town";
                village: "village";
                building: "building";
                interior: "interior";
                landmark: "landmark";
                nature: "nature";
                water: "water";
                other: "other";
            }>>;
            descriptions: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
            image: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"">, z.ZodUnion<readonly [z.ZodString, z.ZodString]>]>>;
            offMap: z.ZodOptional<z.ZodLiteral<true>>;
            parent: z.ZodOptional<z.ZodString>;
            note: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>>>;
    }, z.core.$strict>;
    strings: z.ZodRecord<z.ZodString, z.ZodObject<{
        schemaVersion: z.ZodLiteral<1>;
        lang: z.ZodString;
        entries: z.ZodRecord<z.ZodString, z.ZodUnion<readonly [z.ZodString, z.ZodObject<{
            text: z.ZodString;
            sourceHash: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>]>>;
    }, z.core.$strict>>;
    assets: z.ZodObject<{
        schemaVersion: z.ZodLiteral<1>;
        assets: z.ZodRecord<z.ZodUnion<readonly [z.ZodString, z.ZodString]>, z.ZodObject<{
            kind: z.ZodEnum<{
                object: "object";
                video: "video";
                voice: "voice";
                music: "music";
                effect: "effect";
                sfx: "sfx";
                portrait: "portrait";
                scene: "scene";
                background: "background";
            }>;
            url: z.ZodOptional<z.ZodString>;
            hash: z.ZodOptional<z.ZodString>;
            width: z.ZodOptional<z.ZodNumber>;
            height: z.ZodOptional<z.ZodNumber>;
            durationMs: z.ZodOptional<z.ZodNumber>;
            bytes: z.ZodOptional<z.ZodNumber>;
            credit: z.ZodOptional<z.ZodString>;
            sheet: z.ZodOptional<z.ZodObject<{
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
            }, z.core.$strict>>;
        }, z.core.$strict>>;
        imageSizes: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodNumber>>;
    }, z.core.$strict>;
    characters: z.ZodDefault<z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
        id: z.ZodString;
        group: z.ZodOptional<z.ZodString>;
        speakerBadge: z.ZodOptional<z.ZodEnum<{
            filled: "filled";
            outlined: "outlined";
        }>>;
        names: z.ZodRecord<z.ZodString, z.ZodString>;
        fullNames: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
        faceCrops: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
            x: z.ZodNumber;
            y: z.ZodNumber;
            zoom: z.ZodNumber;
        }, z.core.$strict>>>;
        color: z.ZodOptional<z.ZodString>;
        label: z.ZodOptional<z.ZodString>;
        note: z.ZodOptional<z.ZodString>;
        expressions: z.ZodDefault<z.ZodRecord<z.ZodString, z.ZodUnion<readonly [z.ZodString, z.ZodString]>>>;
        faces: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnion<readonly [z.ZodString, z.ZodString]>>>;
        expressionOrder: z.ZodOptional<z.ZodArray<z.ZodString>>;
        defaultExpression: z.ZodOptional<z.ZodString>;
        home: z.ZodOptional<z.ZodEnum<{
            "far-left": "far-left";
            left: "left";
            center: "center";
            right: "right";
            "far-right": "far-right";
        }>>;
        faceSide: z.ZodOptional<z.ZodEnum<{
            left: "left";
            right: "right";
            follow: "follow";
        }>>;
        dimExtra: z.ZodOptional<z.ZodNumber>;
        looks: z.ZodOptional<z.ZodEnum<{
            left: "left";
            right: "right";
            front: "front";
        }>>;
        fits: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
            scale: z.ZodOptional<z.ZodNumber>;
            lift: z.ZodOptional<z.ZodNumber>;
            sameAs: z.ZodOptional<z.ZodString>;
            flip: z.ZodOptional<z.ZodBoolean>;
            head: z.ZodOptional<z.ZodObject<{
                x: z.ZodNumber;
                y: z.ZodNumber;
                size: z.ZodNumber;
            }, z.core.$strict>>;
            looks: z.ZodOptional<z.ZodEnum<{
                left: "left";
                right: "right";
                front: "front";
            }>>;
        }, z.core.$strict>>>;
        variantOf: z.ZodOptional<z.ZodNever>;
    }, z.core.$strict>, z.ZodObject<{
        id: z.ZodString;
        group: z.ZodOptional<z.ZodString>;
        speakerBadge: z.ZodOptional<z.ZodEnum<{
            filled: "filled";
            outlined: "outlined";
        }>>;
        fullNames: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
        faceCrops: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
            x: z.ZodNumber;
            y: z.ZodNumber;
            zoom: z.ZodNumber;
        }, z.core.$strict>>>;
        color: z.ZodOptional<z.ZodString>;
        label: z.ZodOptional<z.ZodString>;
        note: z.ZodOptional<z.ZodString>;
        faces: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnion<readonly [z.ZodString, z.ZodString]>>>;
        expressionOrder: z.ZodOptional<z.ZodArray<z.ZodString>>;
        defaultExpression: z.ZodOptional<z.ZodString>;
        home: z.ZodOptional<z.ZodEnum<{
            "far-left": "far-left";
            left: "left";
            center: "center";
            right: "right";
            "far-right": "far-right";
        }>>;
        faceSide: z.ZodOptional<z.ZodEnum<{
            left: "left";
            right: "right";
            follow: "follow";
        }>>;
        dimExtra: z.ZodOptional<z.ZodNumber>;
        looks: z.ZodOptional<z.ZodEnum<{
            left: "left";
            right: "right";
            front: "front";
        }>>;
        fits: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
            scale: z.ZodOptional<z.ZodNumber>;
            lift: z.ZodOptional<z.ZodNumber>;
            sameAs: z.ZodOptional<z.ZodString>;
            flip: z.ZodOptional<z.ZodBoolean>;
            head: z.ZodOptional<z.ZodObject<{
                x: z.ZodNumber;
                y: z.ZodNumber;
                size: z.ZodNumber;
            }, z.core.$strict>>;
            looks: z.ZodOptional<z.ZodEnum<{
                left: "left";
                right: "right";
                front: "front";
            }>>;
        }, z.core.$strict>>>;
        variantOf: z.ZodString;
        names: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
        expressions: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnion<readonly [z.ZodString, z.ZodString]>>>;
    }, z.core.$strict>]>>>;
    characterGroups: z.ZodOptional<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        parentId: z.ZodDefault<z.ZodNullable<z.ZodString>>;
        names: z.ZodRecord<z.ZodString, z.ZodString>;
        position: z.ZodDefault<z.ZodNumber>;
    }, z.core.$strict>>>;
    places: z.ZodOptional<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        names: z.ZodRecord<z.ZodString, z.ZodString>;
        kind: z.ZodOptional<z.ZodEnum<{
            world: "world";
            continent: "continent";
            country: "country";
            region: "region";
            city: "city";
            town: "town";
            village: "village";
            building: "building";
            interior: "interior";
            landmark: "landmark";
            nature: "nature";
            water: "water";
            other: "other";
        }>>;
        descriptions: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
        image: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"">, z.ZodUnion<readonly [z.ZodString, z.ZodString]>]>>;
        offMap: z.ZodOptional<z.ZodLiteral<true>>;
        parent: z.ZodOptional<z.ZodString>;
        note: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>>>;
    registry: z.ZodOptional<z.ZodObject<{
        schemaVersion: z.ZodLiteral<1>;
        flags: z.ZodRecord<z.ZodString, z.ZodObject<{
            type: z.ZodEnum<{
                string: "string";
                number: "number";
                boolean: "boolean";
            }>;
            default: z.ZodUnion<readonly [z.ZodBoolean, z.ZodNumber, z.ZodString]>;
            description: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>>;
    }, z.core.$strict>>;
}, z.core.$strict>, z.ZodTransform<{
    characters: {
        id: string;
        names: Record<string, string>;
        expressions: Record<string, string>;
        variantOf?: string | undefined;
        group?: string | undefined;
        speakerBadge?: "filled" | "outlined" | undefined;
        fullNames?: Record<string, string> | undefined;
        faceCrops?: Record<string, {
            x: number;
            y: number;
            zoom: number;
        }> | undefined;
        color?: string | undefined;
        label?: string | undefined;
        note?: string | undefined;
        faces?: Record<string, string> | undefined;
        expressionOrder?: string[] | undefined;
        defaultExpression?: string | undefined;
        home?: "far-left" | "left" | "center" | "right" | "far-right" | undefined;
        faceSide?: "left" | "right" | "follow" | undefined;
        dimExtra?: number | undefined;
        looks?: "left" | "right" | "front" | undefined;
        fits?: Record<string, {
            scale?: number | undefined;
            lift?: number | undefined;
            sameAs?: string | undefined;
            flip?: boolean | undefined;
            head?: {
                x: number;
                y: number;
                size: number;
            } | undefined;
            looks?: "left" | "right" | "front" | undefined;
        }> | undefined;
    }[];
    story: {
        characters: StoredCharacter[];
        schemaVersion: 1;
        id: string;
        meta: {
            title: string;
            episode?: number | undefined;
            summary?: string | undefined;
            titleKey?: string | undefined;
            summaryKey?: string | undefined;
            authors?: string[] | undefined;
        };
        languages: {
            source: string;
            available: string[];
        };
        contract: {
            exits: string[];
            reads: string[];
            sets: string[];
            hostEvents: string[];
            characters: string[];
            assets: string[];
        };
        flags: Record<string, {
            type: "string" | "number" | "boolean";
            default: string | number | boolean;
            description?: string | undefined;
        }>;
        scenes: {
            id: string;
            meta: {
                title: string;
                subtitle?: string | undefined;
                location?: string | undefined;
                place?: string | undefined;
                time?: string | undefined;
                displayTitle?: string | undefined;
                displaySubtitle?: string | undefined;
                start?: "title" | "corner" | "quiet" | undefined;
                reset?: {
                    people?: boolean | undefined;
                    world?: boolean | undefined;
                    music?: boolean | undefined;
                } | undefined;
                backgroundAsset?: string | undefined;
            };
            steps: ({
                type: "play-scene";
                asset: string;
                blocking: boolean;
                skippable: boolean;
                keepDialog: boolean;
                id: string;
                until?: string | undefined;
                when?: import("./conditions").Condition | undefined;
                stage?: ({
                    op: "bg";
                    asset: string;
                    fadeMs?: number | undefined;
                    style?: "blur" | "cut" | "fade" | undefined;
                } | {
                    op: "music";
                    asset: string | null;
                    fadeMs?: number | undefined;
                    volume?: number | undefined;
                } | {
                    op: "sfx";
                    asset: string;
                    volume?: number | undefined;
                } | {
                    op: "enter";
                    who: string;
                    slot?: "far-left" | "left" | "center" | "right" | "far-right" | undefined;
                    pos?: {
                        x: number;
                        y: number;
                        scale?: number | undefined;
                    } | undefined;
                    expr?: string | undefined;
                    share?: boolean | undefined;
                    flip?: boolean | undefined;
                    layer?: "back" | "front" | undefined;
                    animation?: "cut" | "fade" | "slide" | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "exit";
                    who: string;
                    animation?: "cut" | "fade" | "slide" | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "expr";
                    who: string;
                    expr: string;
                } | {
                    op: "show";
                    id: string;
                    asset: string;
                    slot?: "far-left" | "left" | "center" | "right" | "far-right" | undefined;
                    pos?: {
                        x: number;
                        y: number;
                        scale?: number | undefined;
                    } | undefined;
                    layer?: "back" | "front" | undefined;
                    frame?: {
                        fit: "cover" | "contain" | "stretch";
                        width: number;
                        height: number;
                        focus?: "left" | "center" | "right" | "top-left" | "top" | "top-right" | "bottom-left" | "bottom" | "bottom-right" | undefined;
                    } | undefined;
                    style?: "shadow" | "border" | undefined;
                    adjust?: {
                        temperature?: number | undefined;
                        brightness?: number | undefined;
                        contrast?: number | undefined;
                        saturation?: number | undefined;
                    } | undefined;
                    flipX?: true | undefined;
                    flipY?: true | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "hide";
                    id: string;
                    fadeMs?: number | undefined;
                } | {
                    op: "effect";
                    name: "shake" | "flash-white" | "flash-red" | "zoom" | "blur" | "glitch" | "fade-black" | "rain" | "snow" | "embers" | "dream-glow" | "old-film" | "vignette";
                    durationMs?: number | undefined;
                    intensity?: number | undefined;
                    speed?: number | undefined;
                    size?: number | undefined;
                } | {
                    op: "tone";
                    mood: "dawn" | "day" | "dusk" | "night" | "storm" | "dream";
                    fadeMs?: number | undefined;
                } | {
                    op: "dim";
                    amount: number;
                } | {
                    op: "backdrop";
                    brightness?: number | undefined;
                    blur?: number | undefined;
                } | {
                    op: "light";
                    who: string;
                    brightness: number;
                    adjust?: {
                        contrast?: number | undefined;
                        saturation?: number | undefined;
                        temperature?: number | undefined;
                    } | undefined;
                } | {
                    op: "clear";
                    what: "portraits" | "objects" | "all";
                    animation?: "cut" | "fade" | "slide" | undefined;
                    when?: "with" | "before" | undefined;
                })[] | undefined;
                note?: string | undefined;
                hidden?: boolean | undefined;
                inRoute?: string | undefined;
            } | {
                type: "narration";
                text: string;
                id: string;
                presentation?: {
                    mode?: "standard" | "long" | undefined;
                    position?: "top" | "bottom" | undefined;
                    align?: "left" | "center" | "right" | undefined;
                    horizontalAlign?: "left" | "center" | "right" | undefined;
                } | undefined;
                playback?: {
                    autoplay?: boolean | undefined;
                    pauseGame?: boolean | undefined;
                    durationMs?: number | undefined;
                } | undefined;
                voice?: string | undefined;
                duckMusic?: boolean | undefined;
                when?: import("./conditions").Condition | undefined;
                stage?: ({
                    op: "bg";
                    asset: string;
                    fadeMs?: number | undefined;
                    style?: "blur" | "cut" | "fade" | undefined;
                } | {
                    op: "music";
                    asset: string | null;
                    fadeMs?: number | undefined;
                    volume?: number | undefined;
                } | {
                    op: "sfx";
                    asset: string;
                    volume?: number | undefined;
                } | {
                    op: "enter";
                    who: string;
                    slot?: "far-left" | "left" | "center" | "right" | "far-right" | undefined;
                    pos?: {
                        x: number;
                        y: number;
                        scale?: number | undefined;
                    } | undefined;
                    expr?: string | undefined;
                    share?: boolean | undefined;
                    flip?: boolean | undefined;
                    layer?: "back" | "front" | undefined;
                    animation?: "cut" | "fade" | "slide" | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "exit";
                    who: string;
                    animation?: "cut" | "fade" | "slide" | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "expr";
                    who: string;
                    expr: string;
                } | {
                    op: "show";
                    id: string;
                    asset: string;
                    slot?: "far-left" | "left" | "center" | "right" | "far-right" | undefined;
                    pos?: {
                        x: number;
                        y: number;
                        scale?: number | undefined;
                    } | undefined;
                    layer?: "back" | "front" | undefined;
                    frame?: {
                        fit: "cover" | "contain" | "stretch";
                        width: number;
                        height: number;
                        focus?: "left" | "center" | "right" | "top-left" | "top" | "top-right" | "bottom-left" | "bottom" | "bottom-right" | undefined;
                    } | undefined;
                    style?: "shadow" | "border" | undefined;
                    adjust?: {
                        temperature?: number | undefined;
                        brightness?: number | undefined;
                        contrast?: number | undefined;
                        saturation?: number | undefined;
                    } | undefined;
                    flipX?: true | undefined;
                    flipY?: true | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "hide";
                    id: string;
                    fadeMs?: number | undefined;
                } | {
                    op: "effect";
                    name: "shake" | "flash-white" | "flash-red" | "zoom" | "blur" | "glitch" | "fade-black" | "rain" | "snow" | "embers" | "dream-glow" | "old-film" | "vignette";
                    durationMs?: number | undefined;
                    intensity?: number | undefined;
                    speed?: number | undefined;
                    size?: number | undefined;
                } | {
                    op: "tone";
                    mood: "dawn" | "day" | "dusk" | "night" | "storm" | "dream";
                    fadeMs?: number | undefined;
                } | {
                    op: "dim";
                    amount: number;
                } | {
                    op: "backdrop";
                    brightness?: number | undefined;
                    blur?: number | undefined;
                } | {
                    op: "light";
                    who: string;
                    brightness: number;
                    adjust?: {
                        contrast?: number | undefined;
                        saturation?: number | undefined;
                        temperature?: number | undefined;
                    } | undefined;
                } | {
                    op: "clear";
                    what: "portraits" | "objects" | "all";
                    animation?: "cut" | "fade" | "slide" | undefined;
                    when?: "with" | "before" | undefined;
                })[] | undefined;
                note?: string | undefined;
                hidden?: boolean | undefined;
                inRoute?: string | undefined;
            } | {
                type: "line";
                speaker: string;
                text: string;
                id: string;
                presentation?: {
                    mode?: "bubble" | "face-box" | "box" | "auto" | undefined;
                    position?: "top" | "bottom" | undefined;
                    facePlacement?: "inside" | "outside" | undefined;
                    enter?: "portrait-short" | "portrait-long" | "together" | "text-short" | "text-long" | undefined;
                } | undefined;
                playback?: {
                    autoplay?: boolean | undefined;
                    pauseGame?: boolean | undefined;
                    durationMs?: number | undefined;
                } | undefined;
                expr?: string | undefined;
                exprChange?: "cut" | "crossfade" | "in-out" | undefined;
                portrait?: {
                    picture?: "stage" | "face" | "temporary" | "leave" | undefined;
                    slot?: "far-left" | "left" | "center" | "right" | "far-right" | undefined;
                    pos?: {
                        x: number;
                        y: number;
                        scale?: number | undefined;
                    } | undefined;
                    ifTaken?: "replace" | "share" | undefined;
                    flip?: boolean | undefined;
                    layer?: "back" | "front" | undefined;
                    faceSide?: "left" | "right" | "follow" | undefined;
                    show?: "both" | "stage" | "dialog" | "none" | undefined;
                    toneDown?: boolean | undefined;
                    animation?: "cut" | "fade" | "slide" | undefined;
                } | undefined;
                voice?: string | undefined;
                duckMusic?: boolean | undefined;
                when?: import("./conditions").Condition | undefined;
                stage?: ({
                    op: "bg";
                    asset: string;
                    fadeMs?: number | undefined;
                    style?: "blur" | "cut" | "fade" | undefined;
                } | {
                    op: "music";
                    asset: string | null;
                    fadeMs?: number | undefined;
                    volume?: number | undefined;
                } | {
                    op: "sfx";
                    asset: string;
                    volume?: number | undefined;
                } | {
                    op: "enter";
                    who: string;
                    slot?: "far-left" | "left" | "center" | "right" | "far-right" | undefined;
                    pos?: {
                        x: number;
                        y: number;
                        scale?: number | undefined;
                    } | undefined;
                    expr?: string | undefined;
                    share?: boolean | undefined;
                    flip?: boolean | undefined;
                    layer?: "back" | "front" | undefined;
                    animation?: "cut" | "fade" | "slide" | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "exit";
                    who: string;
                    animation?: "cut" | "fade" | "slide" | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "expr";
                    who: string;
                    expr: string;
                } | {
                    op: "show";
                    id: string;
                    asset: string;
                    slot?: "far-left" | "left" | "center" | "right" | "far-right" | undefined;
                    pos?: {
                        x: number;
                        y: number;
                        scale?: number | undefined;
                    } | undefined;
                    layer?: "back" | "front" | undefined;
                    frame?: {
                        fit: "cover" | "contain" | "stretch";
                        width: number;
                        height: number;
                        focus?: "left" | "center" | "right" | "top-left" | "top" | "top-right" | "bottom-left" | "bottom" | "bottom-right" | undefined;
                    } | undefined;
                    style?: "shadow" | "border" | undefined;
                    adjust?: {
                        temperature?: number | undefined;
                        brightness?: number | undefined;
                        contrast?: number | undefined;
                        saturation?: number | undefined;
                    } | undefined;
                    flipX?: true | undefined;
                    flipY?: true | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "hide";
                    id: string;
                    fadeMs?: number | undefined;
                } | {
                    op: "effect";
                    name: "shake" | "flash-white" | "flash-red" | "zoom" | "blur" | "glitch" | "fade-black" | "rain" | "snow" | "embers" | "dream-glow" | "old-film" | "vignette";
                    durationMs?: number | undefined;
                    intensity?: number | undefined;
                    speed?: number | undefined;
                    size?: number | undefined;
                } | {
                    op: "tone";
                    mood: "dawn" | "day" | "dusk" | "night" | "storm" | "dream";
                    fadeMs?: number | undefined;
                } | {
                    op: "dim";
                    amount: number;
                } | {
                    op: "backdrop";
                    brightness?: number | undefined;
                    blur?: number | undefined;
                } | {
                    op: "light";
                    who: string;
                    brightness: number;
                    adjust?: {
                        contrast?: number | undefined;
                        saturation?: number | undefined;
                        temperature?: number | undefined;
                    } | undefined;
                } | {
                    op: "clear";
                    what: "portraits" | "objects" | "all";
                    animation?: "cut" | "fade" | "slide" | undefined;
                    when?: "with" | "before" | undefined;
                })[] | undefined;
                note?: string | undefined;
                hidden?: boolean | undefined;
                inRoute?: string | undefined;
            } | {
                type: "sequence";
                ref: string;
                blocking: boolean;
                skippable: boolean;
                trigger: "auto" | "onClick";
                hold: boolean;
                keepDialog: boolean;
                layer: "front" | "behind";
                id: string;
                skipPromptKey?: string | undefined;
                fadeInMs?: number | undefined;
                when?: import("./conditions").Condition | undefined;
                stage?: ({
                    op: "bg";
                    asset: string;
                    fadeMs?: number | undefined;
                    style?: "blur" | "cut" | "fade" | undefined;
                } | {
                    op: "music";
                    asset: string | null;
                    fadeMs?: number | undefined;
                    volume?: number | undefined;
                } | {
                    op: "sfx";
                    asset: string;
                    volume?: number | undefined;
                } | {
                    op: "enter";
                    who: string;
                    slot?: "far-left" | "left" | "center" | "right" | "far-right" | undefined;
                    pos?: {
                        x: number;
                        y: number;
                        scale?: number | undefined;
                    } | undefined;
                    expr?: string | undefined;
                    share?: boolean | undefined;
                    flip?: boolean | undefined;
                    layer?: "back" | "front" | undefined;
                    animation?: "cut" | "fade" | "slide" | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "exit";
                    who: string;
                    animation?: "cut" | "fade" | "slide" | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "expr";
                    who: string;
                    expr: string;
                } | {
                    op: "show";
                    id: string;
                    asset: string;
                    slot?: "far-left" | "left" | "center" | "right" | "far-right" | undefined;
                    pos?: {
                        x: number;
                        y: number;
                        scale?: number | undefined;
                    } | undefined;
                    layer?: "back" | "front" | undefined;
                    frame?: {
                        fit: "cover" | "contain" | "stretch";
                        width: number;
                        height: number;
                        focus?: "left" | "center" | "right" | "top-left" | "top" | "top-right" | "bottom-left" | "bottom" | "bottom-right" | undefined;
                    } | undefined;
                    style?: "shadow" | "border" | undefined;
                    adjust?: {
                        temperature?: number | undefined;
                        brightness?: number | undefined;
                        contrast?: number | undefined;
                        saturation?: number | undefined;
                    } | undefined;
                    flipX?: true | undefined;
                    flipY?: true | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "hide";
                    id: string;
                    fadeMs?: number | undefined;
                } | {
                    op: "effect";
                    name: "shake" | "flash-white" | "flash-red" | "zoom" | "blur" | "glitch" | "fade-black" | "rain" | "snow" | "embers" | "dream-glow" | "old-film" | "vignette";
                    durationMs?: number | undefined;
                    intensity?: number | undefined;
                    speed?: number | undefined;
                    size?: number | undefined;
                } | {
                    op: "tone";
                    mood: "dawn" | "day" | "dusk" | "night" | "storm" | "dream";
                    fadeMs?: number | undefined;
                } | {
                    op: "dim";
                    amount: number;
                } | {
                    op: "backdrop";
                    brightness?: number | undefined;
                    blur?: number | undefined;
                } | {
                    op: "light";
                    who: string;
                    brightness: number;
                    adjust?: {
                        contrast?: number | undefined;
                        saturation?: number | undefined;
                        temperature?: number | undefined;
                    } | undefined;
                } | {
                    op: "clear";
                    what: "portraits" | "objects" | "all";
                    animation?: "cut" | "fade" | "slide" | undefined;
                    when?: "with" | "before" | undefined;
                })[] | undefined;
                note?: string | undefined;
                hidden?: boolean | undefined;
                inRoute?: string | undefined;
            } | {
                type: "hold-end";
                start: string;
                ending: "cut" | "fade";
                fadeMs: number;
                id: string;
                when?: import("./conditions").Condition | undefined;
                stage?: ({
                    op: "bg";
                    asset: string;
                    fadeMs?: number | undefined;
                    style?: "blur" | "cut" | "fade" | undefined;
                } | {
                    op: "music";
                    asset: string | null;
                    fadeMs?: number | undefined;
                    volume?: number | undefined;
                } | {
                    op: "sfx";
                    asset: string;
                    volume?: number | undefined;
                } | {
                    op: "enter";
                    who: string;
                    slot?: "far-left" | "left" | "center" | "right" | "far-right" | undefined;
                    pos?: {
                        x: number;
                        y: number;
                        scale?: number | undefined;
                    } | undefined;
                    expr?: string | undefined;
                    share?: boolean | undefined;
                    flip?: boolean | undefined;
                    layer?: "back" | "front" | undefined;
                    animation?: "cut" | "fade" | "slide" | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "exit";
                    who: string;
                    animation?: "cut" | "fade" | "slide" | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "expr";
                    who: string;
                    expr: string;
                } | {
                    op: "show";
                    id: string;
                    asset: string;
                    slot?: "far-left" | "left" | "center" | "right" | "far-right" | undefined;
                    pos?: {
                        x: number;
                        y: number;
                        scale?: number | undefined;
                    } | undefined;
                    layer?: "back" | "front" | undefined;
                    frame?: {
                        fit: "cover" | "contain" | "stretch";
                        width: number;
                        height: number;
                        focus?: "left" | "center" | "right" | "top-left" | "top" | "top-right" | "bottom-left" | "bottom" | "bottom-right" | undefined;
                    } | undefined;
                    style?: "shadow" | "border" | undefined;
                    adjust?: {
                        temperature?: number | undefined;
                        brightness?: number | undefined;
                        contrast?: number | undefined;
                        saturation?: number | undefined;
                    } | undefined;
                    flipX?: true | undefined;
                    flipY?: true | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "hide";
                    id: string;
                    fadeMs?: number | undefined;
                } | {
                    op: "effect";
                    name: "shake" | "flash-white" | "flash-red" | "zoom" | "blur" | "glitch" | "fade-black" | "rain" | "snow" | "embers" | "dream-glow" | "old-film" | "vignette";
                    durationMs?: number | undefined;
                    intensity?: number | undefined;
                    speed?: number | undefined;
                    size?: number | undefined;
                } | {
                    op: "tone";
                    mood: "dawn" | "day" | "dusk" | "night" | "storm" | "dream";
                    fadeMs?: number | undefined;
                } | {
                    op: "dim";
                    amount: number;
                } | {
                    op: "backdrop";
                    brightness?: number | undefined;
                    blur?: number | undefined;
                } | {
                    op: "light";
                    who: string;
                    brightness: number;
                    adjust?: {
                        contrast?: number | undefined;
                        saturation?: number | undefined;
                        temperature?: number | undefined;
                    } | undefined;
                } | {
                    op: "clear";
                    what: "portraits" | "objects" | "all";
                    animation?: "cut" | "fade" | "slide" | undefined;
                    when?: "with" | "before" | undefined;
                })[] | undefined;
                note?: string | undefined;
                hidden?: boolean | undefined;
                inRoute?: string | undefined;
            } | {
                type: "delay";
                ms: number;
                skippable: boolean;
                id: string;
                when?: import("./conditions").Condition | undefined;
                stage?: ({
                    op: "bg";
                    asset: string;
                    fadeMs?: number | undefined;
                    style?: "blur" | "cut" | "fade" | undefined;
                } | {
                    op: "music";
                    asset: string | null;
                    fadeMs?: number | undefined;
                    volume?: number | undefined;
                } | {
                    op: "sfx";
                    asset: string;
                    volume?: number | undefined;
                } | {
                    op: "enter";
                    who: string;
                    slot?: "far-left" | "left" | "center" | "right" | "far-right" | undefined;
                    pos?: {
                        x: number;
                        y: number;
                        scale?: number | undefined;
                    } | undefined;
                    expr?: string | undefined;
                    share?: boolean | undefined;
                    flip?: boolean | undefined;
                    layer?: "back" | "front" | undefined;
                    animation?: "cut" | "fade" | "slide" | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "exit";
                    who: string;
                    animation?: "cut" | "fade" | "slide" | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "expr";
                    who: string;
                    expr: string;
                } | {
                    op: "show";
                    id: string;
                    asset: string;
                    slot?: "far-left" | "left" | "center" | "right" | "far-right" | undefined;
                    pos?: {
                        x: number;
                        y: number;
                        scale?: number | undefined;
                    } | undefined;
                    layer?: "back" | "front" | undefined;
                    frame?: {
                        fit: "cover" | "contain" | "stretch";
                        width: number;
                        height: number;
                        focus?: "left" | "center" | "right" | "top-left" | "top" | "top-right" | "bottom-left" | "bottom" | "bottom-right" | undefined;
                    } | undefined;
                    style?: "shadow" | "border" | undefined;
                    adjust?: {
                        temperature?: number | undefined;
                        brightness?: number | undefined;
                        contrast?: number | undefined;
                        saturation?: number | undefined;
                    } | undefined;
                    flipX?: true | undefined;
                    flipY?: true | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "hide";
                    id: string;
                    fadeMs?: number | undefined;
                } | {
                    op: "effect";
                    name: "shake" | "flash-white" | "flash-red" | "zoom" | "blur" | "glitch" | "fade-black" | "rain" | "snow" | "embers" | "dream-glow" | "old-film" | "vignette";
                    durationMs?: number | undefined;
                    intensity?: number | undefined;
                    speed?: number | undefined;
                    size?: number | undefined;
                } | {
                    op: "tone";
                    mood: "dawn" | "day" | "dusk" | "night" | "storm" | "dream";
                    fadeMs?: number | undefined;
                } | {
                    op: "dim";
                    amount: number;
                } | {
                    op: "backdrop";
                    brightness?: number | undefined;
                    blur?: number | undefined;
                } | {
                    op: "light";
                    who: string;
                    brightness: number;
                    adjust?: {
                        contrast?: number | undefined;
                        saturation?: number | undefined;
                        temperature?: number | undefined;
                    } | undefined;
                } | {
                    op: "clear";
                    what: "portraits" | "objects" | "all";
                    animation?: "cut" | "fade" | "slide" | undefined;
                    when?: "with" | "before" | undefined;
                })[] | undefined;
                note?: string | undefined;
                hidden?: boolean | undefined;
                inRoute?: string | undefined;
            } | {
                type: "transition";
                mode: "out" | "in" | "through";
                color: string;
                affects: ("dialog" | "picture" | "music")[];
                outMs: number;
                holdMs: number;
                inMs: number;
                skippable: boolean;
                id: string;
                when?: import("./conditions").Condition | undefined;
                stage?: ({
                    op: "bg";
                    asset: string;
                    fadeMs?: number | undefined;
                    style?: "blur" | "cut" | "fade" | undefined;
                } | {
                    op: "music";
                    asset: string | null;
                    fadeMs?: number | undefined;
                    volume?: number | undefined;
                } | {
                    op: "sfx";
                    asset: string;
                    volume?: number | undefined;
                } | {
                    op: "enter";
                    who: string;
                    slot?: "far-left" | "left" | "center" | "right" | "far-right" | undefined;
                    pos?: {
                        x: number;
                        y: number;
                        scale?: number | undefined;
                    } | undefined;
                    expr?: string | undefined;
                    share?: boolean | undefined;
                    flip?: boolean | undefined;
                    layer?: "back" | "front" | undefined;
                    animation?: "cut" | "fade" | "slide" | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "exit";
                    who: string;
                    animation?: "cut" | "fade" | "slide" | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "expr";
                    who: string;
                    expr: string;
                } | {
                    op: "show";
                    id: string;
                    asset: string;
                    slot?: "far-left" | "left" | "center" | "right" | "far-right" | undefined;
                    pos?: {
                        x: number;
                        y: number;
                        scale?: number | undefined;
                    } | undefined;
                    layer?: "back" | "front" | undefined;
                    frame?: {
                        fit: "cover" | "contain" | "stretch";
                        width: number;
                        height: number;
                        focus?: "left" | "center" | "right" | "top-left" | "top" | "top-right" | "bottom-left" | "bottom" | "bottom-right" | undefined;
                    } | undefined;
                    style?: "shadow" | "border" | undefined;
                    adjust?: {
                        temperature?: number | undefined;
                        brightness?: number | undefined;
                        contrast?: number | undefined;
                        saturation?: number | undefined;
                    } | undefined;
                    flipX?: true | undefined;
                    flipY?: true | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "hide";
                    id: string;
                    fadeMs?: number | undefined;
                } | {
                    op: "effect";
                    name: "shake" | "flash-white" | "flash-red" | "zoom" | "blur" | "glitch" | "fade-black" | "rain" | "snow" | "embers" | "dream-glow" | "old-film" | "vignette";
                    durationMs?: number | undefined;
                    intensity?: number | undefined;
                    speed?: number | undefined;
                    size?: number | undefined;
                } | {
                    op: "tone";
                    mood: "dawn" | "day" | "dusk" | "night" | "storm" | "dream";
                    fadeMs?: number | undefined;
                } | {
                    op: "dim";
                    amount: number;
                } | {
                    op: "backdrop";
                    brightness?: number | undefined;
                    blur?: number | undefined;
                } | {
                    op: "light";
                    who: string;
                    brightness: number;
                    adjust?: {
                        contrast?: number | undefined;
                        saturation?: number | undefined;
                        temperature?: number | undefined;
                    } | undefined;
                } | {
                    op: "clear";
                    what: "portraits" | "objects" | "all";
                    animation?: "cut" | "fade" | "slide" | undefined;
                    when?: "with" | "before" | undefined;
                })[] | undefined;
                note?: string | undefined;
                hidden?: boolean | undefined;
                inRoute?: string | undefined;
            } | {
                type: "event";
                name: string;
                outcomes: string[];
                default: string;
                id: string;
                params?: Record<string, z.core.util.JSONType> | undefined;
                resultFlag?: string | undefined;
                when?: import("./conditions").Condition | undefined;
                stage?: ({
                    op: "bg";
                    asset: string;
                    fadeMs?: number | undefined;
                    style?: "blur" | "cut" | "fade" | undefined;
                } | {
                    op: "music";
                    asset: string | null;
                    fadeMs?: number | undefined;
                    volume?: number | undefined;
                } | {
                    op: "sfx";
                    asset: string;
                    volume?: number | undefined;
                } | {
                    op: "enter";
                    who: string;
                    slot?: "far-left" | "left" | "center" | "right" | "far-right" | undefined;
                    pos?: {
                        x: number;
                        y: number;
                        scale?: number | undefined;
                    } | undefined;
                    expr?: string | undefined;
                    share?: boolean | undefined;
                    flip?: boolean | undefined;
                    layer?: "back" | "front" | undefined;
                    animation?: "cut" | "fade" | "slide" | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "exit";
                    who: string;
                    animation?: "cut" | "fade" | "slide" | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "expr";
                    who: string;
                    expr: string;
                } | {
                    op: "show";
                    id: string;
                    asset: string;
                    slot?: "far-left" | "left" | "center" | "right" | "far-right" | undefined;
                    pos?: {
                        x: number;
                        y: number;
                        scale?: number | undefined;
                    } | undefined;
                    layer?: "back" | "front" | undefined;
                    frame?: {
                        fit: "cover" | "contain" | "stretch";
                        width: number;
                        height: number;
                        focus?: "left" | "center" | "right" | "top-left" | "top" | "top-right" | "bottom-left" | "bottom" | "bottom-right" | undefined;
                    } | undefined;
                    style?: "shadow" | "border" | undefined;
                    adjust?: {
                        temperature?: number | undefined;
                        brightness?: number | undefined;
                        contrast?: number | undefined;
                        saturation?: number | undefined;
                    } | undefined;
                    flipX?: true | undefined;
                    flipY?: true | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "hide";
                    id: string;
                    fadeMs?: number | undefined;
                } | {
                    op: "effect";
                    name: "shake" | "flash-white" | "flash-red" | "zoom" | "blur" | "glitch" | "fade-black" | "rain" | "snow" | "embers" | "dream-glow" | "old-film" | "vignette";
                    durationMs?: number | undefined;
                    intensity?: number | undefined;
                    speed?: number | undefined;
                    size?: number | undefined;
                } | {
                    op: "tone";
                    mood: "dawn" | "day" | "dusk" | "night" | "storm" | "dream";
                    fadeMs?: number | undefined;
                } | {
                    op: "dim";
                    amount: number;
                } | {
                    op: "backdrop";
                    brightness?: number | undefined;
                    blur?: number | undefined;
                } | {
                    op: "light";
                    who: string;
                    brightness: number;
                    adjust?: {
                        contrast?: number | undefined;
                        saturation?: number | undefined;
                        temperature?: number | undefined;
                    } | undefined;
                } | {
                    op: "clear";
                    what: "portraits" | "objects" | "all";
                    animation?: "cut" | "fade" | "slide" | undefined;
                    when?: "with" | "before" | undefined;
                })[] | undefined;
                note?: string | undefined;
                hidden?: boolean | undefined;
                inRoute?: string | undefined;
            } | {
                type: "set";
                set: ({
                    flag: string;
                    to: string | number | boolean;
                } | {
                    flag: string;
                    add: number;
                })[];
                id: string;
                when?: import("./conditions").Condition | undefined;
                stage?: ({
                    op: "bg";
                    asset: string;
                    fadeMs?: number | undefined;
                    style?: "blur" | "cut" | "fade" | undefined;
                } | {
                    op: "music";
                    asset: string | null;
                    fadeMs?: number | undefined;
                    volume?: number | undefined;
                } | {
                    op: "sfx";
                    asset: string;
                    volume?: number | undefined;
                } | {
                    op: "enter";
                    who: string;
                    slot?: "far-left" | "left" | "center" | "right" | "far-right" | undefined;
                    pos?: {
                        x: number;
                        y: number;
                        scale?: number | undefined;
                    } | undefined;
                    expr?: string | undefined;
                    share?: boolean | undefined;
                    flip?: boolean | undefined;
                    layer?: "back" | "front" | undefined;
                    animation?: "cut" | "fade" | "slide" | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "exit";
                    who: string;
                    animation?: "cut" | "fade" | "slide" | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "expr";
                    who: string;
                    expr: string;
                } | {
                    op: "show";
                    id: string;
                    asset: string;
                    slot?: "far-left" | "left" | "center" | "right" | "far-right" | undefined;
                    pos?: {
                        x: number;
                        y: number;
                        scale?: number | undefined;
                    } | undefined;
                    layer?: "back" | "front" | undefined;
                    frame?: {
                        fit: "cover" | "contain" | "stretch";
                        width: number;
                        height: number;
                        focus?: "left" | "center" | "right" | "top-left" | "top" | "top-right" | "bottom-left" | "bottom" | "bottom-right" | undefined;
                    } | undefined;
                    style?: "shadow" | "border" | undefined;
                    adjust?: {
                        temperature?: number | undefined;
                        brightness?: number | undefined;
                        contrast?: number | undefined;
                        saturation?: number | undefined;
                    } | undefined;
                    flipX?: true | undefined;
                    flipY?: true | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "hide";
                    id: string;
                    fadeMs?: number | undefined;
                } | {
                    op: "effect";
                    name: "shake" | "flash-white" | "flash-red" | "zoom" | "blur" | "glitch" | "fade-black" | "rain" | "snow" | "embers" | "dream-glow" | "old-film" | "vignette";
                    durationMs?: number | undefined;
                    intensity?: number | undefined;
                    speed?: number | undefined;
                    size?: number | undefined;
                } | {
                    op: "tone";
                    mood: "dawn" | "day" | "dusk" | "night" | "storm" | "dream";
                    fadeMs?: number | undefined;
                } | {
                    op: "dim";
                    amount: number;
                } | {
                    op: "backdrop";
                    brightness?: number | undefined;
                    blur?: number | undefined;
                } | {
                    op: "light";
                    who: string;
                    brightness: number;
                    adjust?: {
                        contrast?: number | undefined;
                        saturation?: number | undefined;
                        temperature?: number | undefined;
                    } | undefined;
                } | {
                    op: "clear";
                    what: "portraits" | "objects" | "all";
                    animation?: "cut" | "fade" | "slide" | undefined;
                    when?: "with" | "before" | undefined;
                })[] | undefined;
                note?: string | undefined;
                hidden?: boolean | undefined;
                inRoute?: string | undefined;
            } | {
                type: "choice";
                options: {
                    id: string;
                    text: string;
                    when?: import("./conditions").Condition | undefined;
                    set?: ({
                        flag: string;
                        to: string | number | boolean;
                    } | {
                        flag: string;
                        add: number;
                    })[] | undefined;
                }[];
                id: string;
                prompt?: string | undefined;
                when?: import("./conditions").Condition | undefined;
                stage?: ({
                    op: "bg";
                    asset: string;
                    fadeMs?: number | undefined;
                    style?: "blur" | "cut" | "fade" | undefined;
                } | {
                    op: "music";
                    asset: string | null;
                    fadeMs?: number | undefined;
                    volume?: number | undefined;
                } | {
                    op: "sfx";
                    asset: string;
                    volume?: number | undefined;
                } | {
                    op: "enter";
                    who: string;
                    slot?: "far-left" | "left" | "center" | "right" | "far-right" | undefined;
                    pos?: {
                        x: number;
                        y: number;
                        scale?: number | undefined;
                    } | undefined;
                    expr?: string | undefined;
                    share?: boolean | undefined;
                    flip?: boolean | undefined;
                    layer?: "back" | "front" | undefined;
                    animation?: "cut" | "fade" | "slide" | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "exit";
                    who: string;
                    animation?: "cut" | "fade" | "slide" | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "expr";
                    who: string;
                    expr: string;
                } | {
                    op: "show";
                    id: string;
                    asset: string;
                    slot?: "far-left" | "left" | "center" | "right" | "far-right" | undefined;
                    pos?: {
                        x: number;
                        y: number;
                        scale?: number | undefined;
                    } | undefined;
                    layer?: "back" | "front" | undefined;
                    frame?: {
                        fit: "cover" | "contain" | "stretch";
                        width: number;
                        height: number;
                        focus?: "left" | "center" | "right" | "top-left" | "top" | "top-right" | "bottom-left" | "bottom" | "bottom-right" | undefined;
                    } | undefined;
                    style?: "shadow" | "border" | undefined;
                    adjust?: {
                        temperature?: number | undefined;
                        brightness?: number | undefined;
                        contrast?: number | undefined;
                        saturation?: number | undefined;
                    } | undefined;
                    flipX?: true | undefined;
                    flipY?: true | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "hide";
                    id: string;
                    fadeMs?: number | undefined;
                } | {
                    op: "effect";
                    name: "shake" | "flash-white" | "flash-red" | "zoom" | "blur" | "glitch" | "fade-black" | "rain" | "snow" | "embers" | "dream-glow" | "old-film" | "vignette";
                    durationMs?: number | undefined;
                    intensity?: number | undefined;
                    speed?: number | undefined;
                    size?: number | undefined;
                } | {
                    op: "tone";
                    mood: "dawn" | "day" | "dusk" | "night" | "storm" | "dream";
                    fadeMs?: number | undefined;
                } | {
                    op: "dim";
                    amount: number;
                } | {
                    op: "backdrop";
                    brightness?: number | undefined;
                    blur?: number | undefined;
                } | {
                    op: "light";
                    who: string;
                    brightness: number;
                    adjust?: {
                        contrast?: number | undefined;
                        saturation?: number | undefined;
                        temperature?: number | undefined;
                    } | undefined;
                } | {
                    op: "clear";
                    what: "portraits" | "objects" | "all";
                    animation?: "cut" | "fade" | "slide" | undefined;
                    when?: "with" | "before" | undefined;
                })[] | undefined;
                note?: string | undefined;
                hidden?: boolean | undefined;
                inRoute?: string | undefined;
            } | {
                type: "end";
                exit: string;
                id: string;
                when?: import("./conditions").Condition | undefined;
                stage?: ({
                    op: "bg";
                    asset: string;
                    fadeMs?: number | undefined;
                    style?: "blur" | "cut" | "fade" | undefined;
                } | {
                    op: "music";
                    asset: string | null;
                    fadeMs?: number | undefined;
                    volume?: number | undefined;
                } | {
                    op: "sfx";
                    asset: string;
                    volume?: number | undefined;
                } | {
                    op: "enter";
                    who: string;
                    slot?: "far-left" | "left" | "center" | "right" | "far-right" | undefined;
                    pos?: {
                        x: number;
                        y: number;
                        scale?: number | undefined;
                    } | undefined;
                    expr?: string | undefined;
                    share?: boolean | undefined;
                    flip?: boolean | undefined;
                    layer?: "back" | "front" | undefined;
                    animation?: "cut" | "fade" | "slide" | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "exit";
                    who: string;
                    animation?: "cut" | "fade" | "slide" | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "expr";
                    who: string;
                    expr: string;
                } | {
                    op: "show";
                    id: string;
                    asset: string;
                    slot?: "far-left" | "left" | "center" | "right" | "far-right" | undefined;
                    pos?: {
                        x: number;
                        y: number;
                        scale?: number | undefined;
                    } | undefined;
                    layer?: "back" | "front" | undefined;
                    frame?: {
                        fit: "cover" | "contain" | "stretch";
                        width: number;
                        height: number;
                        focus?: "left" | "center" | "right" | "top-left" | "top" | "top-right" | "bottom-left" | "bottom" | "bottom-right" | undefined;
                    } | undefined;
                    style?: "shadow" | "border" | undefined;
                    adjust?: {
                        temperature?: number | undefined;
                        brightness?: number | undefined;
                        contrast?: number | undefined;
                        saturation?: number | undefined;
                    } | undefined;
                    flipX?: true | undefined;
                    flipY?: true | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "hide";
                    id: string;
                    fadeMs?: number | undefined;
                } | {
                    op: "effect";
                    name: "shake" | "flash-white" | "flash-red" | "zoom" | "blur" | "glitch" | "fade-black" | "rain" | "snow" | "embers" | "dream-glow" | "old-film" | "vignette";
                    durationMs?: number | undefined;
                    intensity?: number | undefined;
                    speed?: number | undefined;
                    size?: number | undefined;
                } | {
                    op: "tone";
                    mood: "dawn" | "day" | "dusk" | "night" | "storm" | "dream";
                    fadeMs?: number | undefined;
                } | {
                    op: "dim";
                    amount: number;
                } | {
                    op: "backdrop";
                    brightness?: number | undefined;
                    blur?: number | undefined;
                } | {
                    op: "light";
                    who: string;
                    brightness: number;
                    adjust?: {
                        contrast?: number | undefined;
                        saturation?: number | undefined;
                        temperature?: number | undefined;
                    } | undefined;
                } | {
                    op: "clear";
                    what: "portraits" | "objects" | "all";
                    animation?: "cut" | "fade" | "slide" | undefined;
                    when?: "with" | "before" | undefined;
                })[] | undefined;
                note?: string | undefined;
                hidden?: boolean | undefined;
                inRoute?: string | undefined;
            } | {
                type: "leave";
                from: "scene" | "fork";
                id: string;
                when?: import("./conditions").Condition | undefined;
                stage?: ({
                    op: "bg";
                    asset: string;
                    fadeMs?: number | undefined;
                    style?: "blur" | "cut" | "fade" | undefined;
                } | {
                    op: "music";
                    asset: string | null;
                    fadeMs?: number | undefined;
                    volume?: number | undefined;
                } | {
                    op: "sfx";
                    asset: string;
                    volume?: number | undefined;
                } | {
                    op: "enter";
                    who: string;
                    slot?: "far-left" | "left" | "center" | "right" | "far-right" | undefined;
                    pos?: {
                        x: number;
                        y: number;
                        scale?: number | undefined;
                    } | undefined;
                    expr?: string | undefined;
                    share?: boolean | undefined;
                    flip?: boolean | undefined;
                    layer?: "back" | "front" | undefined;
                    animation?: "cut" | "fade" | "slide" | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "exit";
                    who: string;
                    animation?: "cut" | "fade" | "slide" | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "expr";
                    who: string;
                    expr: string;
                } | {
                    op: "show";
                    id: string;
                    asset: string;
                    slot?: "far-left" | "left" | "center" | "right" | "far-right" | undefined;
                    pos?: {
                        x: number;
                        y: number;
                        scale?: number | undefined;
                    } | undefined;
                    layer?: "back" | "front" | undefined;
                    frame?: {
                        fit: "cover" | "contain" | "stretch";
                        width: number;
                        height: number;
                        focus?: "left" | "center" | "right" | "top-left" | "top" | "top-right" | "bottom-left" | "bottom" | "bottom-right" | undefined;
                    } | undefined;
                    style?: "shadow" | "border" | undefined;
                    adjust?: {
                        temperature?: number | undefined;
                        brightness?: number | undefined;
                        contrast?: number | undefined;
                        saturation?: number | undefined;
                    } | undefined;
                    flipX?: true | undefined;
                    flipY?: true | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "hide";
                    id: string;
                    fadeMs?: number | undefined;
                } | {
                    op: "effect";
                    name: "shake" | "flash-white" | "flash-red" | "zoom" | "blur" | "glitch" | "fade-black" | "rain" | "snow" | "embers" | "dream-glow" | "old-film" | "vignette";
                    durationMs?: number | undefined;
                    intensity?: number | undefined;
                    speed?: number | undefined;
                    size?: number | undefined;
                } | {
                    op: "tone";
                    mood: "dawn" | "day" | "dusk" | "night" | "storm" | "dream";
                    fadeMs?: number | undefined;
                } | {
                    op: "dim";
                    amount: number;
                } | {
                    op: "backdrop";
                    brightness?: number | undefined;
                    blur?: number | undefined;
                } | {
                    op: "light";
                    who: string;
                    brightness: number;
                    adjust?: {
                        contrast?: number | undefined;
                        saturation?: number | undefined;
                        temperature?: number | undefined;
                    } | undefined;
                } | {
                    op: "clear";
                    what: "portraits" | "objects" | "all";
                    animation?: "cut" | "fade" | "slide" | undefined;
                    when?: "with" | "before" | undefined;
                })[] | undefined;
                note?: string | undefined;
                hidden?: boolean | undefined;
                inRoute?: string | undefined;
            } | {
                type: "goto";
                id: string;
                scene?: string | undefined;
                mark?: string | undefined;
                when?: import("./conditions").Condition | undefined;
                stage?: ({
                    op: "bg";
                    asset: string;
                    fadeMs?: number | undefined;
                    style?: "blur" | "cut" | "fade" | undefined;
                } | {
                    op: "music";
                    asset: string | null;
                    fadeMs?: number | undefined;
                    volume?: number | undefined;
                } | {
                    op: "sfx";
                    asset: string;
                    volume?: number | undefined;
                } | {
                    op: "enter";
                    who: string;
                    slot?: "far-left" | "left" | "center" | "right" | "far-right" | undefined;
                    pos?: {
                        x: number;
                        y: number;
                        scale?: number | undefined;
                    } | undefined;
                    expr?: string | undefined;
                    share?: boolean | undefined;
                    flip?: boolean | undefined;
                    layer?: "back" | "front" | undefined;
                    animation?: "cut" | "fade" | "slide" | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "exit";
                    who: string;
                    animation?: "cut" | "fade" | "slide" | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "expr";
                    who: string;
                    expr: string;
                } | {
                    op: "show";
                    id: string;
                    asset: string;
                    slot?: "far-left" | "left" | "center" | "right" | "far-right" | undefined;
                    pos?: {
                        x: number;
                        y: number;
                        scale?: number | undefined;
                    } | undefined;
                    layer?: "back" | "front" | undefined;
                    frame?: {
                        fit: "cover" | "contain" | "stretch";
                        width: number;
                        height: number;
                        focus?: "left" | "center" | "right" | "top-left" | "top" | "top-right" | "bottom-left" | "bottom" | "bottom-right" | undefined;
                    } | undefined;
                    style?: "shadow" | "border" | undefined;
                    adjust?: {
                        temperature?: number | undefined;
                        brightness?: number | undefined;
                        contrast?: number | undefined;
                        saturation?: number | undefined;
                    } | undefined;
                    flipX?: true | undefined;
                    flipY?: true | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "hide";
                    id: string;
                    fadeMs?: number | undefined;
                } | {
                    op: "effect";
                    name: "shake" | "flash-white" | "flash-red" | "zoom" | "blur" | "glitch" | "fade-black" | "rain" | "snow" | "embers" | "dream-glow" | "old-film" | "vignette";
                    durationMs?: number | undefined;
                    intensity?: number | undefined;
                    speed?: number | undefined;
                    size?: number | undefined;
                } | {
                    op: "tone";
                    mood: "dawn" | "day" | "dusk" | "night" | "storm" | "dream";
                    fadeMs?: number | undefined;
                } | {
                    op: "dim";
                    amount: number;
                } | {
                    op: "backdrop";
                    brightness?: number | undefined;
                    blur?: number | undefined;
                } | {
                    op: "light";
                    who: string;
                    brightness: number;
                    adjust?: {
                        contrast?: number | undefined;
                        saturation?: number | undefined;
                        temperature?: number | undefined;
                    } | undefined;
                } | {
                    op: "clear";
                    what: "portraits" | "objects" | "all";
                    animation?: "cut" | "fade" | "slide" | undefined;
                    when?: "with" | "before" | undefined;
                })[] | undefined;
                note?: string | undefined;
                hidden?: boolean | undefined;
                inRoute?: string | undefined;
            } | {
                type: "mark";
                label: string;
                id: string;
                when?: import("./conditions").Condition | undefined;
                stage?: ({
                    op: "bg";
                    asset: string;
                    fadeMs?: number | undefined;
                    style?: "blur" | "cut" | "fade" | undefined;
                } | {
                    op: "music";
                    asset: string | null;
                    fadeMs?: number | undefined;
                    volume?: number | undefined;
                } | {
                    op: "sfx";
                    asset: string;
                    volume?: number | undefined;
                } | {
                    op: "enter";
                    who: string;
                    slot?: "far-left" | "left" | "center" | "right" | "far-right" | undefined;
                    pos?: {
                        x: number;
                        y: number;
                        scale?: number | undefined;
                    } | undefined;
                    expr?: string | undefined;
                    share?: boolean | undefined;
                    flip?: boolean | undefined;
                    layer?: "back" | "front" | undefined;
                    animation?: "cut" | "fade" | "slide" | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "exit";
                    who: string;
                    animation?: "cut" | "fade" | "slide" | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "expr";
                    who: string;
                    expr: string;
                } | {
                    op: "show";
                    id: string;
                    asset: string;
                    slot?: "far-left" | "left" | "center" | "right" | "far-right" | undefined;
                    pos?: {
                        x: number;
                        y: number;
                        scale?: number | undefined;
                    } | undefined;
                    layer?: "back" | "front" | undefined;
                    frame?: {
                        fit: "cover" | "contain" | "stretch";
                        width: number;
                        height: number;
                        focus?: "left" | "center" | "right" | "top-left" | "top" | "top-right" | "bottom-left" | "bottom" | "bottom-right" | undefined;
                    } | undefined;
                    style?: "shadow" | "border" | undefined;
                    adjust?: {
                        temperature?: number | undefined;
                        brightness?: number | undefined;
                        contrast?: number | undefined;
                        saturation?: number | undefined;
                    } | undefined;
                    flipX?: true | undefined;
                    flipY?: true | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "hide";
                    id: string;
                    fadeMs?: number | undefined;
                } | {
                    op: "effect";
                    name: "shake" | "flash-white" | "flash-red" | "zoom" | "blur" | "glitch" | "fade-black" | "rain" | "snow" | "embers" | "dream-glow" | "old-film" | "vignette";
                    durationMs?: number | undefined;
                    intensity?: number | undefined;
                    speed?: number | undefined;
                    size?: number | undefined;
                } | {
                    op: "tone";
                    mood: "dawn" | "day" | "dusk" | "night" | "storm" | "dream";
                    fadeMs?: number | undefined;
                } | {
                    op: "dim";
                    amount: number;
                } | {
                    op: "backdrop";
                    brightness?: number | undefined;
                    blur?: number | undefined;
                } | {
                    op: "light";
                    who: string;
                    brightness: number;
                    adjust?: {
                        contrast?: number | undefined;
                        saturation?: number | undefined;
                        temperature?: number | undefined;
                    } | undefined;
                } | {
                    op: "clear";
                    what: "portraits" | "objects" | "all";
                    animation?: "cut" | "fade" | "slide" | undefined;
                    when?: "with" | "before" | undefined;
                })[] | undefined;
                note?: string | undefined;
                hidden?: boolean | undefined;
                inRoute?: string | undefined;
            } | {
                type: "fork";
                routes: {
                    id: string;
                    label?: string | undefined;
                    when?: import("./conditions").Condition | undefined;
                }[];
                id: string;
                when?: import("./conditions").Condition | undefined;
                stage?: ({
                    op: "bg";
                    asset: string;
                    fadeMs?: number | undefined;
                    style?: "blur" | "cut" | "fade" | undefined;
                } | {
                    op: "music";
                    asset: string | null;
                    fadeMs?: number | undefined;
                    volume?: number | undefined;
                } | {
                    op: "sfx";
                    asset: string;
                    volume?: number | undefined;
                } | {
                    op: "enter";
                    who: string;
                    slot?: "far-left" | "left" | "center" | "right" | "far-right" | undefined;
                    pos?: {
                        x: number;
                        y: number;
                        scale?: number | undefined;
                    } | undefined;
                    expr?: string | undefined;
                    share?: boolean | undefined;
                    flip?: boolean | undefined;
                    layer?: "back" | "front" | undefined;
                    animation?: "cut" | "fade" | "slide" | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "exit";
                    who: string;
                    animation?: "cut" | "fade" | "slide" | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "expr";
                    who: string;
                    expr: string;
                } | {
                    op: "show";
                    id: string;
                    asset: string;
                    slot?: "far-left" | "left" | "center" | "right" | "far-right" | undefined;
                    pos?: {
                        x: number;
                        y: number;
                        scale?: number | undefined;
                    } | undefined;
                    layer?: "back" | "front" | undefined;
                    frame?: {
                        fit: "cover" | "contain" | "stretch";
                        width: number;
                        height: number;
                        focus?: "left" | "center" | "right" | "top-left" | "top" | "top-right" | "bottom-left" | "bottom" | "bottom-right" | undefined;
                    } | undefined;
                    style?: "shadow" | "border" | undefined;
                    adjust?: {
                        temperature?: number | undefined;
                        brightness?: number | undefined;
                        contrast?: number | undefined;
                        saturation?: number | undefined;
                    } | undefined;
                    flipX?: true | undefined;
                    flipY?: true | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "hide";
                    id: string;
                    fadeMs?: number | undefined;
                } | {
                    op: "effect";
                    name: "shake" | "flash-white" | "flash-red" | "zoom" | "blur" | "glitch" | "fade-black" | "rain" | "snow" | "embers" | "dream-glow" | "old-film" | "vignette";
                    durationMs?: number | undefined;
                    intensity?: number | undefined;
                    speed?: number | undefined;
                    size?: number | undefined;
                } | {
                    op: "tone";
                    mood: "dawn" | "day" | "dusk" | "night" | "storm" | "dream";
                    fadeMs?: number | undefined;
                } | {
                    op: "dim";
                    amount: number;
                } | {
                    op: "backdrop";
                    brightness?: number | undefined;
                    blur?: number | undefined;
                } | {
                    op: "light";
                    who: string;
                    brightness: number;
                    adjust?: {
                        contrast?: number | undefined;
                        saturation?: number | undefined;
                        temperature?: number | undefined;
                    } | undefined;
                } | {
                    op: "clear";
                    what: "portraits" | "objects" | "all";
                    animation?: "cut" | "fade" | "slide" | undefined;
                    when?: "with" | "before" | undefined;
                })[] | undefined;
                note?: string | undefined;
                hidden?: boolean | undefined;
                inRoute?: string | undefined;
            } | {
                type: "autoplay-start";
                id: string;
                settings?: {
                    delayMs?: number | undefined;
                    allowManualAdvance?: boolean | undefined;
                    pauseGame?: boolean | undefined;
                } | undefined;
                when?: import("./conditions").Condition | undefined;
                stage?: ({
                    op: "bg";
                    asset: string;
                    fadeMs?: number | undefined;
                    style?: "blur" | "cut" | "fade" | undefined;
                } | {
                    op: "music";
                    asset: string | null;
                    fadeMs?: number | undefined;
                    volume?: number | undefined;
                } | {
                    op: "sfx";
                    asset: string;
                    volume?: number | undefined;
                } | {
                    op: "enter";
                    who: string;
                    slot?: "far-left" | "left" | "center" | "right" | "far-right" | undefined;
                    pos?: {
                        x: number;
                        y: number;
                        scale?: number | undefined;
                    } | undefined;
                    expr?: string | undefined;
                    share?: boolean | undefined;
                    flip?: boolean | undefined;
                    layer?: "back" | "front" | undefined;
                    animation?: "cut" | "fade" | "slide" | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "exit";
                    who: string;
                    animation?: "cut" | "fade" | "slide" | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "expr";
                    who: string;
                    expr: string;
                } | {
                    op: "show";
                    id: string;
                    asset: string;
                    slot?: "far-left" | "left" | "center" | "right" | "far-right" | undefined;
                    pos?: {
                        x: number;
                        y: number;
                        scale?: number | undefined;
                    } | undefined;
                    layer?: "back" | "front" | undefined;
                    frame?: {
                        fit: "cover" | "contain" | "stretch";
                        width: number;
                        height: number;
                        focus?: "left" | "center" | "right" | "top-left" | "top" | "top-right" | "bottom-left" | "bottom" | "bottom-right" | undefined;
                    } | undefined;
                    style?: "shadow" | "border" | undefined;
                    adjust?: {
                        temperature?: number | undefined;
                        brightness?: number | undefined;
                        contrast?: number | undefined;
                        saturation?: number | undefined;
                    } | undefined;
                    flipX?: true | undefined;
                    flipY?: true | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "hide";
                    id: string;
                    fadeMs?: number | undefined;
                } | {
                    op: "effect";
                    name: "shake" | "flash-white" | "flash-red" | "zoom" | "blur" | "glitch" | "fade-black" | "rain" | "snow" | "embers" | "dream-glow" | "old-film" | "vignette";
                    durationMs?: number | undefined;
                    intensity?: number | undefined;
                    speed?: number | undefined;
                    size?: number | undefined;
                } | {
                    op: "tone";
                    mood: "dawn" | "day" | "dusk" | "night" | "storm" | "dream";
                    fadeMs?: number | undefined;
                } | {
                    op: "dim";
                    amount: number;
                } | {
                    op: "backdrop";
                    brightness?: number | undefined;
                    blur?: number | undefined;
                } | {
                    op: "light";
                    who: string;
                    brightness: number;
                    adjust?: {
                        contrast?: number | undefined;
                        saturation?: number | undefined;
                        temperature?: number | undefined;
                    } | undefined;
                } | {
                    op: "clear";
                    what: "portraits" | "objects" | "all";
                    animation?: "cut" | "fade" | "slide" | undefined;
                    when?: "with" | "before" | undefined;
                })[] | undefined;
                note?: string | undefined;
                hidden?: boolean | undefined;
                inRoute?: string | undefined;
            } | {
                type: "autoplay-end";
                start: string;
                id: string;
                when?: import("./conditions").Condition | undefined;
                stage?: ({
                    op: "bg";
                    asset: string;
                    fadeMs?: number | undefined;
                    style?: "blur" | "cut" | "fade" | undefined;
                } | {
                    op: "music";
                    asset: string | null;
                    fadeMs?: number | undefined;
                    volume?: number | undefined;
                } | {
                    op: "sfx";
                    asset: string;
                    volume?: number | undefined;
                } | {
                    op: "enter";
                    who: string;
                    slot?: "far-left" | "left" | "center" | "right" | "far-right" | undefined;
                    pos?: {
                        x: number;
                        y: number;
                        scale?: number | undefined;
                    } | undefined;
                    expr?: string | undefined;
                    share?: boolean | undefined;
                    flip?: boolean | undefined;
                    layer?: "back" | "front" | undefined;
                    animation?: "cut" | "fade" | "slide" | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "exit";
                    who: string;
                    animation?: "cut" | "fade" | "slide" | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "expr";
                    who: string;
                    expr: string;
                } | {
                    op: "show";
                    id: string;
                    asset: string;
                    slot?: "far-left" | "left" | "center" | "right" | "far-right" | undefined;
                    pos?: {
                        x: number;
                        y: number;
                        scale?: number | undefined;
                    } | undefined;
                    layer?: "back" | "front" | undefined;
                    frame?: {
                        fit: "cover" | "contain" | "stretch";
                        width: number;
                        height: number;
                        focus?: "left" | "center" | "right" | "top-left" | "top" | "top-right" | "bottom-left" | "bottom" | "bottom-right" | undefined;
                    } | undefined;
                    style?: "shadow" | "border" | undefined;
                    adjust?: {
                        temperature?: number | undefined;
                        brightness?: number | undefined;
                        contrast?: number | undefined;
                        saturation?: number | undefined;
                    } | undefined;
                    flipX?: true | undefined;
                    flipY?: true | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "hide";
                    id: string;
                    fadeMs?: number | undefined;
                } | {
                    op: "effect";
                    name: "shake" | "flash-white" | "flash-red" | "zoom" | "blur" | "glitch" | "fade-black" | "rain" | "snow" | "embers" | "dream-glow" | "old-film" | "vignette";
                    durationMs?: number | undefined;
                    intensity?: number | undefined;
                    speed?: number | undefined;
                    size?: number | undefined;
                } | {
                    op: "tone";
                    mood: "dawn" | "day" | "dusk" | "night" | "storm" | "dream";
                    fadeMs?: number | undefined;
                } | {
                    op: "dim";
                    amount: number;
                } | {
                    op: "backdrop";
                    brightness?: number | undefined;
                    blur?: number | undefined;
                } | {
                    op: "light";
                    who: string;
                    brightness: number;
                    adjust?: {
                        contrast?: number | undefined;
                        saturation?: number | undefined;
                        temperature?: number | undefined;
                    } | undefined;
                } | {
                    op: "clear";
                    what: "portraits" | "objects" | "all";
                    animation?: "cut" | "fade" | "slide" | undefined;
                    when?: "with" | "before" | undefined;
                })[] | undefined;
                note?: string | undefined;
                hidden?: boolean | undefined;
                inRoute?: string | undefined;
            })[];
            trigger?: {
                description?: string | undefined;
                presentation?: "overlay" | "full" | undefined;
            } | undefined;
            when?: import("./conditions").Condition | undefined;
            after?: {
                scene: string;
            } | {
                end: true;
            } | undefined;
            playback?: {
                autoplay?: boolean | undefined;
                pauseGame?: boolean | undefined;
                durationMs?: number | undefined;
            } | undefined;
        }[];
        sequences: Record<string, {
            items: ({
                startTime: number;
                src: string;
                type: "image";
                endTime?: number | undefined;
                label?: string | undefined;
                position?: "far-left" | "left" | "center" | "right" | "far-right" | {
                    x: number;
                    y: number;
                    scale?: number | undefined;
                } | undefined;
                focus?: "left" | "center" | "right" | "top-left" | "top" | "top-right" | "bottom-left" | "bottom" | "bottom-right" | undefined;
                pivot?: "left" | "center" | "right" | "top-left" | "top" | "top-right" | "bottom-left" | "bottom" | "bottom-right" | undefined;
                fit?: "cover" | "contain" | undefined;
                rotation?: number | undefined;
                flipX?: true | undefined;
                flipY?: true | undefined;
                scale?: number | undefined;
                offset?: {
                    x: number;
                    y: number;
                } | undefined;
                fadeInMs?: number | undefined;
                fadeOutMs?: number | undefined;
                enter?: "left" | "right" | "fade" | "top" | "bottom" | undefined;
                exit?: "left" | "right" | "fade" | "top" | "bottom" | undefined;
                animation?: {
                    x?: {
                        t: number;
                        value: number;
                        ease?: "out" | "in" | "linear" | "inOut" | undefined;
                    }[] | undefined;
                    y?: {
                        t: number;
                        value: number;
                        ease?: "out" | "in" | "linear" | "inOut" | undefined;
                    }[] | undefined;
                    scale?: {
                        t: number;
                        value: number;
                        ease?: "out" | "in" | "linear" | "inOut" | undefined;
                    }[] | undefined;
                    scaleY?: {
                        t: number;
                        value: number;
                        ease?: "out" | "in" | "linear" | "inOut" | undefined;
                    }[] | undefined;
                    rotation?: {
                        t: number;
                        value: number;
                        ease?: "out" | "in" | "linear" | "inOut" | undefined;
                    }[] | undefined;
                    opacity?: {
                        t: number;
                        value: number;
                        ease?: "out" | "in" | "linear" | "inOut" | undefined;
                    }[] | undefined;
                } | undefined;
                animated?: true | undefined;
                locked?: true | undefined;
                hidden?: true | undefined;
            } | {
                startTime: number;
                src: string;
                type: "video";
                endTime?: number | undefined;
                label?: string | undefined;
                position?: "far-left" | "left" | "center" | "right" | "far-right" | {
                    x: number;
                    y: number;
                    scale?: number | undefined;
                } | undefined;
                focus?: "left" | "center" | "right" | "top-left" | "top" | "top-right" | "bottom-left" | "bottom" | "bottom-right" | undefined;
                pivot?: "left" | "center" | "right" | "top-left" | "top" | "top-right" | "bottom-left" | "bottom" | "bottom-right" | undefined;
                fit?: "cover" | "contain" | undefined;
                rotation?: number | undefined;
                flipX?: true | undefined;
                flipY?: true | undefined;
                scale?: number | undefined;
                offset?: {
                    x: number;
                    y: number;
                } | undefined;
                loop?: boolean | undefined;
                fadeInMs?: number | undefined;
                fadeOutMs?: number | undefined;
                enter?: "left" | "right" | "fade" | "top" | "bottom" | undefined;
                exit?: "left" | "right" | "fade" | "top" | "bottom" | undefined;
                animation?: {
                    x?: {
                        t: number;
                        value: number;
                        ease?: "out" | "in" | "linear" | "inOut" | undefined;
                    }[] | undefined;
                    y?: {
                        t: number;
                        value: number;
                        ease?: "out" | "in" | "linear" | "inOut" | undefined;
                    }[] | undefined;
                    scale?: {
                        t: number;
                        value: number;
                        ease?: "out" | "in" | "linear" | "inOut" | undefined;
                    }[] | undefined;
                    scaleY?: {
                        t: number;
                        value: number;
                        ease?: "out" | "in" | "linear" | "inOut" | undefined;
                    }[] | undefined;
                    rotation?: {
                        t: number;
                        value: number;
                        ease?: "out" | "in" | "linear" | "inOut" | undefined;
                    }[] | undefined;
                    opacity?: {
                        t: number;
                        value: number;
                        ease?: "out" | "in" | "linear" | "inOut" | undefined;
                    }[] | undefined;
                } | undefined;
                animated?: true | undefined;
                locked?: true | undefined;
                hidden?: true | undefined;
            } | {
                startTime: number;
                textKey: string;
                type: "text";
                endTime?: number | undefined;
                label?: string | undefined;
                position?: "far-left" | "left" | "center" | "right" | "far-right" | {
                    x: number;
                    y: number;
                    scale?: number | undefined;
                } | undefined;
                align?: "left" | "center" | "right" | undefined;
                font?: "serif" | "sans" | undefined;
                bold?: boolean | undefined;
                italic?: boolean | undefined;
                shadow?: boolean | undefined;
                size?: number | undefined;
                color?: string | undefined;
                fadeInMs?: number | undefined;
                fadeOutMs?: number | undefined;
                enter?: "left" | "right" | "fade" | "top" | "bottom" | undefined;
                exit?: "left" | "right" | "fade" | "top" | "bottom" | undefined;
                animation?: {
                    x?: {
                        t: number;
                        value: number;
                        ease?: "out" | "in" | "linear" | "inOut" | undefined;
                    }[] | undefined;
                    y?: {
                        t: number;
                        value: number;
                        ease?: "out" | "in" | "linear" | "inOut" | undefined;
                    }[] | undefined;
                    scale?: {
                        t: number;
                        value: number;
                        ease?: "out" | "in" | "linear" | "inOut" | undefined;
                    }[] | undefined;
                    scaleY?: {
                        t: number;
                        value: number;
                        ease?: "out" | "in" | "linear" | "inOut" | undefined;
                    }[] | undefined;
                    rotation?: {
                        t: number;
                        value: number;
                        ease?: "out" | "in" | "linear" | "inOut" | undefined;
                    }[] | undefined;
                    opacity?: {
                        t: number;
                        value: number;
                        ease?: "out" | "in" | "linear" | "inOut" | undefined;
                    }[] | undefined;
                } | undefined;
                animated?: true | undefined;
                locked?: true | undefined;
                hidden?: true | undefined;
            } | {
                startTime: number;
                type: "color";
                endTime?: number | undefined;
                label?: string | undefined;
                color?: string | undefined;
                strength?: number | undefined;
                fadeInMs?: number | undefined;
                fadeOutMs?: number | undefined;
                animation?: {
                    x?: {
                        t: number;
                        value: number;
                        ease?: "out" | "in" | "linear" | "inOut" | undefined;
                    }[] | undefined;
                    y?: {
                        t: number;
                        value: number;
                        ease?: "out" | "in" | "linear" | "inOut" | undefined;
                    }[] | undefined;
                    scale?: {
                        t: number;
                        value: number;
                        ease?: "out" | "in" | "linear" | "inOut" | undefined;
                    }[] | undefined;
                    scaleY?: {
                        t: number;
                        value: number;
                        ease?: "out" | "in" | "linear" | "inOut" | undefined;
                    }[] | undefined;
                    rotation?: {
                        t: number;
                        value: number;
                        ease?: "out" | "in" | "linear" | "inOut" | undefined;
                    }[] | undefined;
                    opacity?: {
                        t: number;
                        value: number;
                        ease?: "out" | "in" | "linear" | "inOut" | undefined;
                    }[] | undefined;
                } | undefined;
                animated?: true | undefined;
                locked?: true | undefined;
                hidden?: true | undefined;
            } | {
                startTime: number;
                src: string;
                type: "animation";
                endTime?: number | undefined;
                label?: string | undefined;
                clip?: string | undefined;
                state?: string | undefined;
                range?: string | undefined;
                loop?: boolean | undefined;
                speed?: number | undefined;
                position?: "far-left" | "left" | "center" | "right" | "far-right" | {
                    x: number;
                    y: number;
                    scale?: number | undefined;
                } | undefined;
                scale?: number | undefined;
                offset?: {
                    x: number;
                    y: number;
                } | undefined;
                fadeInMs?: number | undefined;
                fadeOutMs?: number | undefined;
                locked?: true | undefined;
                hidden?: true | undefined;
            } | {
                type: "sound";
                startTime: number;
                src: string;
                endTime?: number | undefined;
                fadeOutMs?: number | undefined;
                label?: string | undefined;
                volume?: number | undefined;
            } | {
                type: "voice";
                startTime: number;
                src: string;
                endTime?: number | undefined;
                fadeOutMs?: number | undefined;
                label?: string | undefined;
                volume?: number | undefined;
                duckMusic?: boolean | undefined;
            } | {
                type: "music_stop";
                startTime: number;
                label?: string | undefined;
                fadeMs?: number | undefined;
            } | {
                type: "music";
                startTime: number;
                src: string;
                endTime?: number | undefined;
                fadeOutMs?: number | undefined;
                label?: string | undefined;
                fadeMs?: number | undefined;
                volume?: number | undefined;
            } | {
                type: "effect";
                startTime: number;
                name: "shake" | "flash-white" | "flash-red" | "zoom" | "blur" | "glitch" | "fade-black" | "rain" | "snow" | "embers" | "dream-glow" | "old-film" | "vignette";
                durationMs?: number | undefined;
                intensity?: number | undefined;
                speed?: number | undefined;
                size?: number | undefined;
                label?: string | undefined;
            } | {
                type: "end_scene";
                startTime: number;
            })[];
            label?: string | undefined;
            defaults?: {
                imageFadeInMs?: number | undefined;
                imageFadeOutMs?: number | undefined;
                imageEnter?: "left" | "right" | "fade" | "top" | "bottom" | undefined;
                imageExit?: "left" | "right" | "fade" | "top" | "bottom" | undefined;
            } | undefined;
        }>;
        settings?: {
            lightingPresets?: {
                id: string;
                name: string;
                adjust: {
                    temperature?: number | undefined;
                    brightness?: number | undefined;
                    contrast?: number | undefined;
                    saturation?: number | undefined;
                };
            }[] | undefined;
            presentation?: {
                line?: {
                    mode?: "bubble" | "face-box" | "box" | "auto" | undefined;
                    position?: "top" | "bottom" | undefined;
                    facePlacement?: "inside" | "outside" | undefined;
                    enter?: "portrait-short" | "portrait-long" | "together" | "text-short" | "text-long" | undefined;
                } | undefined;
                narration?: {
                    mode?: "standard" | "long" | undefined;
                    position?: "top" | "bottom" | undefined;
                    align?: "left" | "center" | "right" | undefined;
                    horizontalAlign?: "left" | "center" | "right" | undefined;
                } | undefined;
            } | undefined;
            advancedSteps?: boolean | undefined;
            textSpeed?: "slow" | "normal" | "fast" | "instant" | undefined;
            autoplayDelayMs?: number | undefined;
            autoplayAllowManualAdvance?: boolean | undefined;
            textStyle?: "default" | "serif" | undefined;
            sceneFadeOutMs?: number | undefined;
            sceneFadeInMs?: number | undefined;
            sceneGapMs?: number | undefined;
            sceneTitleMs?: number | undefined;
            sceneTitleGapMs?: number | undefined;
            sceneStart?: "title" | "corner" | "quiet" | undefined;
            sceneReset?: {
                people?: boolean | undefined;
                world?: boolean | undefined;
                music?: boolean | undefined;
            } | undefined;
            portraits?: {
                show?: "both" | "stage" | "dialog" | "none" | undefined;
                faceSide?: "left" | "right" | "follow" | undefined;
                tone?: "off" | "subtle" | "strong" | undefined;
                dim?: "off" | "subtle" | "strong" | undefined;
                shrink?: boolean | undefined;
                animation?: "cut" | "fade" | "slide" | undefined;
            } | undefined;
            styles?: {
                narration?: {
                    box?: boolean | undefined;
                    background?: string | undefined;
                    border?: string | undefined;
                    text?: string | undefined;
                    corners?: "square" | "rounded" | "round" | undefined;
                } | undefined;
                line?: {
                    box?: boolean | undefined;
                    background?: string | undefined;
                    border?: string | undefined;
                    text?: string | undefined;
                    corners?: "square" | "rounded" | "round" | undefined;
                } | undefined;
                nameTag?: {
                    box?: boolean | undefined;
                    background?: string | undefined;
                    border?: string | undefined;
                    corners?: "square" | "rounded" | "round" | undefined;
                } | undefined;
            } | undefined;
        } | undefined;
        requestedFiles?: {
            name: string;
            role: "object" | "video" | "voice" | "music" | "sfx" | "portrait" | "scene" | "background";
            description: string;
        }[] | undefined;
        places?: {
            id: string;
            names: Record<string, string>;
            kind?: "world" | "continent" | "country" | "region" | "city" | "town" | "village" | "building" | "interior" | "landmark" | "nature" | "water" | "other" | undefined;
            descriptions?: Record<string, string> | undefined;
            image?: string | undefined;
            offMap?: true | undefined;
            parent?: string | undefined;
            note?: string | undefined;
        }[] | undefined;
    };
    schemaVersion: 1;
    strings: Record<string, {
        schemaVersion: 1;
        lang: string;
        entries: Record<string, string | {
            text: string;
            sourceHash?: string | undefined;
        }>;
    }>;
    assets: {
        schemaVersion: 1;
        assets: Record<string, {
            kind: "object" | "video" | "voice" | "music" | "effect" | "sfx" | "portrait" | "scene" | "background";
            url?: string | undefined;
            hash?: string | undefined;
            width?: number | undefined;
            height?: number | undefined;
            durationMs?: number | undefined;
            bytes?: number | undefined;
            credit?: string | undefined;
            sheet?: {
                columns: number;
                rows: number;
                margin: number;
                spacing: number;
                firstFrame: number;
                frameCount: number;
                fps: number;
                playback: "loop" | "once" | "ping-pong";
                randomStart?: boolean | undefined;
                animated?: boolean | undefined;
                slices?: [number, number, number, number][] | undefined;
                sliceNames?: string[] | undefined;
                sliceSizes?: ({
                    width: number;
                    height?: number | undefined;
                } | null)[] | undefined;
            } | undefined;
        }>;
        imageSizes?: Record<string, number> | undefined;
    };
    characterGroups?: {
        id: string;
        parentId: string | null;
        names: Record<string, string>;
        position: number;
    }[] | undefined;
    places?: {
        id: string;
        names: Record<string, string>;
        kind?: "world" | "continent" | "country" | "region" | "city" | "town" | "village" | "building" | "interior" | "landmark" | "nature" | "water" | "other" | undefined;
        descriptions?: Record<string, string> | undefined;
        image?: string | undefined;
        offMap?: true | undefined;
        parent?: string | undefined;
        note?: string | undefined;
    }[] | undefined;
    registry?: {
        schemaVersion: 1;
        flags: Record<string, {
            type: "string" | "number" | "boolean";
            default: string | number | boolean;
            description?: string | undefined;
        }>;
    } | undefined;
}, {
    schemaVersion: 1;
    story: {
        schemaVersion: 1;
        id: string;
        meta: {
            title: string;
            episode?: number | undefined;
            summary?: string | undefined;
            titleKey?: string | undefined;
            summaryKey?: string | undefined;
            authors?: string[] | undefined;
        };
        languages: {
            source: string;
            available: string[];
        };
        contract: {
            exits: string[];
            reads: string[];
            sets: string[];
            hostEvents: string[];
            characters: string[];
            assets: string[];
        };
        flags: Record<string, {
            type: "string" | "number" | "boolean";
            default: string | number | boolean;
            description?: string | undefined;
        }>;
        scenes: {
            id: string;
            meta: {
                title: string;
                subtitle?: string | undefined;
                location?: string | undefined;
                place?: string | undefined;
                time?: string | undefined;
                displayTitle?: string | undefined;
                displaySubtitle?: string | undefined;
                start?: "title" | "corner" | "quiet" | undefined;
                reset?: {
                    people?: boolean | undefined;
                    world?: boolean | undefined;
                    music?: boolean | undefined;
                } | undefined;
                backgroundAsset?: string | undefined;
            };
            steps: ({
                type: "play-scene";
                asset: string;
                blocking: boolean;
                skippable: boolean;
                keepDialog: boolean;
                id: string;
                until?: string | undefined;
                when?: import("./conditions").Condition | undefined;
                stage?: ({
                    op: "bg";
                    asset: string;
                    fadeMs?: number | undefined;
                    style?: "blur" | "cut" | "fade" | undefined;
                } | {
                    op: "music";
                    asset: string | null;
                    fadeMs?: number | undefined;
                    volume?: number | undefined;
                } | {
                    op: "sfx";
                    asset: string;
                    volume?: number | undefined;
                } | {
                    op: "enter";
                    who: string;
                    slot?: "far-left" | "left" | "center" | "right" | "far-right" | undefined;
                    pos?: {
                        x: number;
                        y: number;
                        scale?: number | undefined;
                    } | undefined;
                    expr?: string | undefined;
                    share?: boolean | undefined;
                    flip?: boolean | undefined;
                    layer?: "back" | "front" | undefined;
                    animation?: "cut" | "fade" | "slide" | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "exit";
                    who: string;
                    animation?: "cut" | "fade" | "slide" | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "expr";
                    who: string;
                    expr: string;
                } | {
                    op: "show";
                    id: string;
                    asset: string;
                    slot?: "far-left" | "left" | "center" | "right" | "far-right" | undefined;
                    pos?: {
                        x: number;
                        y: number;
                        scale?: number | undefined;
                    } | undefined;
                    layer?: "back" | "front" | undefined;
                    frame?: {
                        fit: "cover" | "contain" | "stretch";
                        width: number;
                        height: number;
                        focus?: "left" | "center" | "right" | "top-left" | "top" | "top-right" | "bottom-left" | "bottom" | "bottom-right" | undefined;
                    } | undefined;
                    style?: "shadow" | "border" | undefined;
                    adjust?: {
                        temperature?: number | undefined;
                        brightness?: number | undefined;
                        contrast?: number | undefined;
                        saturation?: number | undefined;
                    } | undefined;
                    flipX?: true | undefined;
                    flipY?: true | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "hide";
                    id: string;
                    fadeMs?: number | undefined;
                } | {
                    op: "effect";
                    name: "shake" | "flash-white" | "flash-red" | "zoom" | "blur" | "glitch" | "fade-black" | "rain" | "snow" | "embers" | "dream-glow" | "old-film" | "vignette";
                    durationMs?: number | undefined;
                    intensity?: number | undefined;
                    speed?: number | undefined;
                    size?: number | undefined;
                } | {
                    op: "tone";
                    mood: "dawn" | "day" | "dusk" | "night" | "storm" | "dream";
                    fadeMs?: number | undefined;
                } | {
                    op: "dim";
                    amount: number;
                } | {
                    op: "backdrop";
                    brightness?: number | undefined;
                    blur?: number | undefined;
                } | {
                    op: "light";
                    who: string;
                    brightness: number;
                    adjust?: {
                        contrast?: number | undefined;
                        saturation?: number | undefined;
                        temperature?: number | undefined;
                    } | undefined;
                } | {
                    op: "clear";
                    what: "portraits" | "objects" | "all";
                    animation?: "cut" | "fade" | "slide" | undefined;
                    when?: "with" | "before" | undefined;
                })[] | undefined;
                note?: string | undefined;
                hidden?: boolean | undefined;
                inRoute?: string | undefined;
            } | {
                type: "narration";
                text: string;
                id: string;
                presentation?: {
                    mode?: "standard" | "long" | undefined;
                    position?: "top" | "bottom" | undefined;
                    align?: "left" | "center" | "right" | undefined;
                    horizontalAlign?: "left" | "center" | "right" | undefined;
                } | undefined;
                playback?: {
                    autoplay?: boolean | undefined;
                    pauseGame?: boolean | undefined;
                    durationMs?: number | undefined;
                } | undefined;
                voice?: string | undefined;
                duckMusic?: boolean | undefined;
                when?: import("./conditions").Condition | undefined;
                stage?: ({
                    op: "bg";
                    asset: string;
                    fadeMs?: number | undefined;
                    style?: "blur" | "cut" | "fade" | undefined;
                } | {
                    op: "music";
                    asset: string | null;
                    fadeMs?: number | undefined;
                    volume?: number | undefined;
                } | {
                    op: "sfx";
                    asset: string;
                    volume?: number | undefined;
                } | {
                    op: "enter";
                    who: string;
                    slot?: "far-left" | "left" | "center" | "right" | "far-right" | undefined;
                    pos?: {
                        x: number;
                        y: number;
                        scale?: number | undefined;
                    } | undefined;
                    expr?: string | undefined;
                    share?: boolean | undefined;
                    flip?: boolean | undefined;
                    layer?: "back" | "front" | undefined;
                    animation?: "cut" | "fade" | "slide" | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "exit";
                    who: string;
                    animation?: "cut" | "fade" | "slide" | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "expr";
                    who: string;
                    expr: string;
                } | {
                    op: "show";
                    id: string;
                    asset: string;
                    slot?: "far-left" | "left" | "center" | "right" | "far-right" | undefined;
                    pos?: {
                        x: number;
                        y: number;
                        scale?: number | undefined;
                    } | undefined;
                    layer?: "back" | "front" | undefined;
                    frame?: {
                        fit: "cover" | "contain" | "stretch";
                        width: number;
                        height: number;
                        focus?: "left" | "center" | "right" | "top-left" | "top" | "top-right" | "bottom-left" | "bottom" | "bottom-right" | undefined;
                    } | undefined;
                    style?: "shadow" | "border" | undefined;
                    adjust?: {
                        temperature?: number | undefined;
                        brightness?: number | undefined;
                        contrast?: number | undefined;
                        saturation?: number | undefined;
                    } | undefined;
                    flipX?: true | undefined;
                    flipY?: true | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "hide";
                    id: string;
                    fadeMs?: number | undefined;
                } | {
                    op: "effect";
                    name: "shake" | "flash-white" | "flash-red" | "zoom" | "blur" | "glitch" | "fade-black" | "rain" | "snow" | "embers" | "dream-glow" | "old-film" | "vignette";
                    durationMs?: number | undefined;
                    intensity?: number | undefined;
                    speed?: number | undefined;
                    size?: number | undefined;
                } | {
                    op: "tone";
                    mood: "dawn" | "day" | "dusk" | "night" | "storm" | "dream";
                    fadeMs?: number | undefined;
                } | {
                    op: "dim";
                    amount: number;
                } | {
                    op: "backdrop";
                    brightness?: number | undefined;
                    blur?: number | undefined;
                } | {
                    op: "light";
                    who: string;
                    brightness: number;
                    adjust?: {
                        contrast?: number | undefined;
                        saturation?: number | undefined;
                        temperature?: number | undefined;
                    } | undefined;
                } | {
                    op: "clear";
                    what: "portraits" | "objects" | "all";
                    animation?: "cut" | "fade" | "slide" | undefined;
                    when?: "with" | "before" | undefined;
                })[] | undefined;
                note?: string | undefined;
                hidden?: boolean | undefined;
                inRoute?: string | undefined;
            } | {
                type: "line";
                speaker: string;
                text: string;
                id: string;
                presentation?: {
                    mode?: "bubble" | "face-box" | "box" | "auto" | undefined;
                    position?: "top" | "bottom" | undefined;
                    facePlacement?: "inside" | "outside" | undefined;
                    enter?: "portrait-short" | "portrait-long" | "together" | "text-short" | "text-long" | undefined;
                } | undefined;
                playback?: {
                    autoplay?: boolean | undefined;
                    pauseGame?: boolean | undefined;
                    durationMs?: number | undefined;
                } | undefined;
                expr?: string | undefined;
                exprChange?: "cut" | "crossfade" | "in-out" | undefined;
                portrait?: {
                    picture?: "stage" | "face" | "temporary" | "leave" | undefined;
                    slot?: "far-left" | "left" | "center" | "right" | "far-right" | undefined;
                    pos?: {
                        x: number;
                        y: number;
                        scale?: number | undefined;
                    } | undefined;
                    ifTaken?: "replace" | "share" | undefined;
                    flip?: boolean | undefined;
                    layer?: "back" | "front" | undefined;
                    faceSide?: "left" | "right" | "follow" | undefined;
                    show?: "both" | "stage" | "dialog" | "none" | undefined;
                    toneDown?: boolean | undefined;
                    animation?: "cut" | "fade" | "slide" | undefined;
                } | undefined;
                voice?: string | undefined;
                duckMusic?: boolean | undefined;
                when?: import("./conditions").Condition | undefined;
                stage?: ({
                    op: "bg";
                    asset: string;
                    fadeMs?: number | undefined;
                    style?: "blur" | "cut" | "fade" | undefined;
                } | {
                    op: "music";
                    asset: string | null;
                    fadeMs?: number | undefined;
                    volume?: number | undefined;
                } | {
                    op: "sfx";
                    asset: string;
                    volume?: number | undefined;
                } | {
                    op: "enter";
                    who: string;
                    slot?: "far-left" | "left" | "center" | "right" | "far-right" | undefined;
                    pos?: {
                        x: number;
                        y: number;
                        scale?: number | undefined;
                    } | undefined;
                    expr?: string | undefined;
                    share?: boolean | undefined;
                    flip?: boolean | undefined;
                    layer?: "back" | "front" | undefined;
                    animation?: "cut" | "fade" | "slide" | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "exit";
                    who: string;
                    animation?: "cut" | "fade" | "slide" | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "expr";
                    who: string;
                    expr: string;
                } | {
                    op: "show";
                    id: string;
                    asset: string;
                    slot?: "far-left" | "left" | "center" | "right" | "far-right" | undefined;
                    pos?: {
                        x: number;
                        y: number;
                        scale?: number | undefined;
                    } | undefined;
                    layer?: "back" | "front" | undefined;
                    frame?: {
                        fit: "cover" | "contain" | "stretch";
                        width: number;
                        height: number;
                        focus?: "left" | "center" | "right" | "top-left" | "top" | "top-right" | "bottom-left" | "bottom" | "bottom-right" | undefined;
                    } | undefined;
                    style?: "shadow" | "border" | undefined;
                    adjust?: {
                        temperature?: number | undefined;
                        brightness?: number | undefined;
                        contrast?: number | undefined;
                        saturation?: number | undefined;
                    } | undefined;
                    flipX?: true | undefined;
                    flipY?: true | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "hide";
                    id: string;
                    fadeMs?: number | undefined;
                } | {
                    op: "effect";
                    name: "shake" | "flash-white" | "flash-red" | "zoom" | "blur" | "glitch" | "fade-black" | "rain" | "snow" | "embers" | "dream-glow" | "old-film" | "vignette";
                    durationMs?: number | undefined;
                    intensity?: number | undefined;
                    speed?: number | undefined;
                    size?: number | undefined;
                } | {
                    op: "tone";
                    mood: "dawn" | "day" | "dusk" | "night" | "storm" | "dream";
                    fadeMs?: number | undefined;
                } | {
                    op: "dim";
                    amount: number;
                } | {
                    op: "backdrop";
                    brightness?: number | undefined;
                    blur?: number | undefined;
                } | {
                    op: "light";
                    who: string;
                    brightness: number;
                    adjust?: {
                        contrast?: number | undefined;
                        saturation?: number | undefined;
                        temperature?: number | undefined;
                    } | undefined;
                } | {
                    op: "clear";
                    what: "portraits" | "objects" | "all";
                    animation?: "cut" | "fade" | "slide" | undefined;
                    when?: "with" | "before" | undefined;
                })[] | undefined;
                note?: string | undefined;
                hidden?: boolean | undefined;
                inRoute?: string | undefined;
            } | {
                type: "sequence";
                ref: string;
                blocking: boolean;
                skippable: boolean;
                trigger: "auto" | "onClick";
                hold: boolean;
                keepDialog: boolean;
                layer: "front" | "behind";
                id: string;
                skipPromptKey?: string | undefined;
                fadeInMs?: number | undefined;
                when?: import("./conditions").Condition | undefined;
                stage?: ({
                    op: "bg";
                    asset: string;
                    fadeMs?: number | undefined;
                    style?: "blur" | "cut" | "fade" | undefined;
                } | {
                    op: "music";
                    asset: string | null;
                    fadeMs?: number | undefined;
                    volume?: number | undefined;
                } | {
                    op: "sfx";
                    asset: string;
                    volume?: number | undefined;
                } | {
                    op: "enter";
                    who: string;
                    slot?: "far-left" | "left" | "center" | "right" | "far-right" | undefined;
                    pos?: {
                        x: number;
                        y: number;
                        scale?: number | undefined;
                    } | undefined;
                    expr?: string | undefined;
                    share?: boolean | undefined;
                    flip?: boolean | undefined;
                    layer?: "back" | "front" | undefined;
                    animation?: "cut" | "fade" | "slide" | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "exit";
                    who: string;
                    animation?: "cut" | "fade" | "slide" | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "expr";
                    who: string;
                    expr: string;
                } | {
                    op: "show";
                    id: string;
                    asset: string;
                    slot?: "far-left" | "left" | "center" | "right" | "far-right" | undefined;
                    pos?: {
                        x: number;
                        y: number;
                        scale?: number | undefined;
                    } | undefined;
                    layer?: "back" | "front" | undefined;
                    frame?: {
                        fit: "cover" | "contain" | "stretch";
                        width: number;
                        height: number;
                        focus?: "left" | "center" | "right" | "top-left" | "top" | "top-right" | "bottom-left" | "bottom" | "bottom-right" | undefined;
                    } | undefined;
                    style?: "shadow" | "border" | undefined;
                    adjust?: {
                        temperature?: number | undefined;
                        brightness?: number | undefined;
                        contrast?: number | undefined;
                        saturation?: number | undefined;
                    } | undefined;
                    flipX?: true | undefined;
                    flipY?: true | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "hide";
                    id: string;
                    fadeMs?: number | undefined;
                } | {
                    op: "effect";
                    name: "shake" | "flash-white" | "flash-red" | "zoom" | "blur" | "glitch" | "fade-black" | "rain" | "snow" | "embers" | "dream-glow" | "old-film" | "vignette";
                    durationMs?: number | undefined;
                    intensity?: number | undefined;
                    speed?: number | undefined;
                    size?: number | undefined;
                } | {
                    op: "tone";
                    mood: "dawn" | "day" | "dusk" | "night" | "storm" | "dream";
                    fadeMs?: number | undefined;
                } | {
                    op: "dim";
                    amount: number;
                } | {
                    op: "backdrop";
                    brightness?: number | undefined;
                    blur?: number | undefined;
                } | {
                    op: "light";
                    who: string;
                    brightness: number;
                    adjust?: {
                        contrast?: number | undefined;
                        saturation?: number | undefined;
                        temperature?: number | undefined;
                    } | undefined;
                } | {
                    op: "clear";
                    what: "portraits" | "objects" | "all";
                    animation?: "cut" | "fade" | "slide" | undefined;
                    when?: "with" | "before" | undefined;
                })[] | undefined;
                note?: string | undefined;
                hidden?: boolean | undefined;
                inRoute?: string | undefined;
            } | {
                type: "hold-end";
                start: string;
                ending: "cut" | "fade";
                fadeMs: number;
                id: string;
                when?: import("./conditions").Condition | undefined;
                stage?: ({
                    op: "bg";
                    asset: string;
                    fadeMs?: number | undefined;
                    style?: "blur" | "cut" | "fade" | undefined;
                } | {
                    op: "music";
                    asset: string | null;
                    fadeMs?: number | undefined;
                    volume?: number | undefined;
                } | {
                    op: "sfx";
                    asset: string;
                    volume?: number | undefined;
                } | {
                    op: "enter";
                    who: string;
                    slot?: "far-left" | "left" | "center" | "right" | "far-right" | undefined;
                    pos?: {
                        x: number;
                        y: number;
                        scale?: number | undefined;
                    } | undefined;
                    expr?: string | undefined;
                    share?: boolean | undefined;
                    flip?: boolean | undefined;
                    layer?: "back" | "front" | undefined;
                    animation?: "cut" | "fade" | "slide" | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "exit";
                    who: string;
                    animation?: "cut" | "fade" | "slide" | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "expr";
                    who: string;
                    expr: string;
                } | {
                    op: "show";
                    id: string;
                    asset: string;
                    slot?: "far-left" | "left" | "center" | "right" | "far-right" | undefined;
                    pos?: {
                        x: number;
                        y: number;
                        scale?: number | undefined;
                    } | undefined;
                    layer?: "back" | "front" | undefined;
                    frame?: {
                        fit: "cover" | "contain" | "stretch";
                        width: number;
                        height: number;
                        focus?: "left" | "center" | "right" | "top-left" | "top" | "top-right" | "bottom-left" | "bottom" | "bottom-right" | undefined;
                    } | undefined;
                    style?: "shadow" | "border" | undefined;
                    adjust?: {
                        temperature?: number | undefined;
                        brightness?: number | undefined;
                        contrast?: number | undefined;
                        saturation?: number | undefined;
                    } | undefined;
                    flipX?: true | undefined;
                    flipY?: true | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "hide";
                    id: string;
                    fadeMs?: number | undefined;
                } | {
                    op: "effect";
                    name: "shake" | "flash-white" | "flash-red" | "zoom" | "blur" | "glitch" | "fade-black" | "rain" | "snow" | "embers" | "dream-glow" | "old-film" | "vignette";
                    durationMs?: number | undefined;
                    intensity?: number | undefined;
                    speed?: number | undefined;
                    size?: number | undefined;
                } | {
                    op: "tone";
                    mood: "dawn" | "day" | "dusk" | "night" | "storm" | "dream";
                    fadeMs?: number | undefined;
                } | {
                    op: "dim";
                    amount: number;
                } | {
                    op: "backdrop";
                    brightness?: number | undefined;
                    blur?: number | undefined;
                } | {
                    op: "light";
                    who: string;
                    brightness: number;
                    adjust?: {
                        contrast?: number | undefined;
                        saturation?: number | undefined;
                        temperature?: number | undefined;
                    } | undefined;
                } | {
                    op: "clear";
                    what: "portraits" | "objects" | "all";
                    animation?: "cut" | "fade" | "slide" | undefined;
                    when?: "with" | "before" | undefined;
                })[] | undefined;
                note?: string | undefined;
                hidden?: boolean | undefined;
                inRoute?: string | undefined;
            } | {
                type: "delay";
                ms: number;
                skippable: boolean;
                id: string;
                when?: import("./conditions").Condition | undefined;
                stage?: ({
                    op: "bg";
                    asset: string;
                    fadeMs?: number | undefined;
                    style?: "blur" | "cut" | "fade" | undefined;
                } | {
                    op: "music";
                    asset: string | null;
                    fadeMs?: number | undefined;
                    volume?: number | undefined;
                } | {
                    op: "sfx";
                    asset: string;
                    volume?: number | undefined;
                } | {
                    op: "enter";
                    who: string;
                    slot?: "far-left" | "left" | "center" | "right" | "far-right" | undefined;
                    pos?: {
                        x: number;
                        y: number;
                        scale?: number | undefined;
                    } | undefined;
                    expr?: string | undefined;
                    share?: boolean | undefined;
                    flip?: boolean | undefined;
                    layer?: "back" | "front" | undefined;
                    animation?: "cut" | "fade" | "slide" | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "exit";
                    who: string;
                    animation?: "cut" | "fade" | "slide" | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "expr";
                    who: string;
                    expr: string;
                } | {
                    op: "show";
                    id: string;
                    asset: string;
                    slot?: "far-left" | "left" | "center" | "right" | "far-right" | undefined;
                    pos?: {
                        x: number;
                        y: number;
                        scale?: number | undefined;
                    } | undefined;
                    layer?: "back" | "front" | undefined;
                    frame?: {
                        fit: "cover" | "contain" | "stretch";
                        width: number;
                        height: number;
                        focus?: "left" | "center" | "right" | "top-left" | "top" | "top-right" | "bottom-left" | "bottom" | "bottom-right" | undefined;
                    } | undefined;
                    style?: "shadow" | "border" | undefined;
                    adjust?: {
                        temperature?: number | undefined;
                        brightness?: number | undefined;
                        contrast?: number | undefined;
                        saturation?: number | undefined;
                    } | undefined;
                    flipX?: true | undefined;
                    flipY?: true | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "hide";
                    id: string;
                    fadeMs?: number | undefined;
                } | {
                    op: "effect";
                    name: "shake" | "flash-white" | "flash-red" | "zoom" | "blur" | "glitch" | "fade-black" | "rain" | "snow" | "embers" | "dream-glow" | "old-film" | "vignette";
                    durationMs?: number | undefined;
                    intensity?: number | undefined;
                    speed?: number | undefined;
                    size?: number | undefined;
                } | {
                    op: "tone";
                    mood: "dawn" | "day" | "dusk" | "night" | "storm" | "dream";
                    fadeMs?: number | undefined;
                } | {
                    op: "dim";
                    amount: number;
                } | {
                    op: "backdrop";
                    brightness?: number | undefined;
                    blur?: number | undefined;
                } | {
                    op: "light";
                    who: string;
                    brightness: number;
                    adjust?: {
                        contrast?: number | undefined;
                        saturation?: number | undefined;
                        temperature?: number | undefined;
                    } | undefined;
                } | {
                    op: "clear";
                    what: "portraits" | "objects" | "all";
                    animation?: "cut" | "fade" | "slide" | undefined;
                    when?: "with" | "before" | undefined;
                })[] | undefined;
                note?: string | undefined;
                hidden?: boolean | undefined;
                inRoute?: string | undefined;
            } | {
                type: "transition";
                mode: "out" | "in" | "through";
                color: string;
                affects: ("dialog" | "picture" | "music")[];
                outMs: number;
                holdMs: number;
                inMs: number;
                skippable: boolean;
                id: string;
                when?: import("./conditions").Condition | undefined;
                stage?: ({
                    op: "bg";
                    asset: string;
                    fadeMs?: number | undefined;
                    style?: "blur" | "cut" | "fade" | undefined;
                } | {
                    op: "music";
                    asset: string | null;
                    fadeMs?: number | undefined;
                    volume?: number | undefined;
                } | {
                    op: "sfx";
                    asset: string;
                    volume?: number | undefined;
                } | {
                    op: "enter";
                    who: string;
                    slot?: "far-left" | "left" | "center" | "right" | "far-right" | undefined;
                    pos?: {
                        x: number;
                        y: number;
                        scale?: number | undefined;
                    } | undefined;
                    expr?: string | undefined;
                    share?: boolean | undefined;
                    flip?: boolean | undefined;
                    layer?: "back" | "front" | undefined;
                    animation?: "cut" | "fade" | "slide" | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "exit";
                    who: string;
                    animation?: "cut" | "fade" | "slide" | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "expr";
                    who: string;
                    expr: string;
                } | {
                    op: "show";
                    id: string;
                    asset: string;
                    slot?: "far-left" | "left" | "center" | "right" | "far-right" | undefined;
                    pos?: {
                        x: number;
                        y: number;
                        scale?: number | undefined;
                    } | undefined;
                    layer?: "back" | "front" | undefined;
                    frame?: {
                        fit: "cover" | "contain" | "stretch";
                        width: number;
                        height: number;
                        focus?: "left" | "center" | "right" | "top-left" | "top" | "top-right" | "bottom-left" | "bottom" | "bottom-right" | undefined;
                    } | undefined;
                    style?: "shadow" | "border" | undefined;
                    adjust?: {
                        temperature?: number | undefined;
                        brightness?: number | undefined;
                        contrast?: number | undefined;
                        saturation?: number | undefined;
                    } | undefined;
                    flipX?: true | undefined;
                    flipY?: true | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "hide";
                    id: string;
                    fadeMs?: number | undefined;
                } | {
                    op: "effect";
                    name: "shake" | "flash-white" | "flash-red" | "zoom" | "blur" | "glitch" | "fade-black" | "rain" | "snow" | "embers" | "dream-glow" | "old-film" | "vignette";
                    durationMs?: number | undefined;
                    intensity?: number | undefined;
                    speed?: number | undefined;
                    size?: number | undefined;
                } | {
                    op: "tone";
                    mood: "dawn" | "day" | "dusk" | "night" | "storm" | "dream";
                    fadeMs?: number | undefined;
                } | {
                    op: "dim";
                    amount: number;
                } | {
                    op: "backdrop";
                    brightness?: number | undefined;
                    blur?: number | undefined;
                } | {
                    op: "light";
                    who: string;
                    brightness: number;
                    adjust?: {
                        contrast?: number | undefined;
                        saturation?: number | undefined;
                        temperature?: number | undefined;
                    } | undefined;
                } | {
                    op: "clear";
                    what: "portraits" | "objects" | "all";
                    animation?: "cut" | "fade" | "slide" | undefined;
                    when?: "with" | "before" | undefined;
                })[] | undefined;
                note?: string | undefined;
                hidden?: boolean | undefined;
                inRoute?: string | undefined;
            } | {
                type: "event";
                name: string;
                outcomes: string[];
                default: string;
                id: string;
                params?: Record<string, z.core.util.JSONType> | undefined;
                resultFlag?: string | undefined;
                when?: import("./conditions").Condition | undefined;
                stage?: ({
                    op: "bg";
                    asset: string;
                    fadeMs?: number | undefined;
                    style?: "blur" | "cut" | "fade" | undefined;
                } | {
                    op: "music";
                    asset: string | null;
                    fadeMs?: number | undefined;
                    volume?: number | undefined;
                } | {
                    op: "sfx";
                    asset: string;
                    volume?: number | undefined;
                } | {
                    op: "enter";
                    who: string;
                    slot?: "far-left" | "left" | "center" | "right" | "far-right" | undefined;
                    pos?: {
                        x: number;
                        y: number;
                        scale?: number | undefined;
                    } | undefined;
                    expr?: string | undefined;
                    share?: boolean | undefined;
                    flip?: boolean | undefined;
                    layer?: "back" | "front" | undefined;
                    animation?: "cut" | "fade" | "slide" | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "exit";
                    who: string;
                    animation?: "cut" | "fade" | "slide" | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "expr";
                    who: string;
                    expr: string;
                } | {
                    op: "show";
                    id: string;
                    asset: string;
                    slot?: "far-left" | "left" | "center" | "right" | "far-right" | undefined;
                    pos?: {
                        x: number;
                        y: number;
                        scale?: number | undefined;
                    } | undefined;
                    layer?: "back" | "front" | undefined;
                    frame?: {
                        fit: "cover" | "contain" | "stretch";
                        width: number;
                        height: number;
                        focus?: "left" | "center" | "right" | "top-left" | "top" | "top-right" | "bottom-left" | "bottom" | "bottom-right" | undefined;
                    } | undefined;
                    style?: "shadow" | "border" | undefined;
                    adjust?: {
                        temperature?: number | undefined;
                        brightness?: number | undefined;
                        contrast?: number | undefined;
                        saturation?: number | undefined;
                    } | undefined;
                    flipX?: true | undefined;
                    flipY?: true | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "hide";
                    id: string;
                    fadeMs?: number | undefined;
                } | {
                    op: "effect";
                    name: "shake" | "flash-white" | "flash-red" | "zoom" | "blur" | "glitch" | "fade-black" | "rain" | "snow" | "embers" | "dream-glow" | "old-film" | "vignette";
                    durationMs?: number | undefined;
                    intensity?: number | undefined;
                    speed?: number | undefined;
                    size?: number | undefined;
                } | {
                    op: "tone";
                    mood: "dawn" | "day" | "dusk" | "night" | "storm" | "dream";
                    fadeMs?: number | undefined;
                } | {
                    op: "dim";
                    amount: number;
                } | {
                    op: "backdrop";
                    brightness?: number | undefined;
                    blur?: number | undefined;
                } | {
                    op: "light";
                    who: string;
                    brightness: number;
                    adjust?: {
                        contrast?: number | undefined;
                        saturation?: number | undefined;
                        temperature?: number | undefined;
                    } | undefined;
                } | {
                    op: "clear";
                    what: "portraits" | "objects" | "all";
                    animation?: "cut" | "fade" | "slide" | undefined;
                    when?: "with" | "before" | undefined;
                })[] | undefined;
                note?: string | undefined;
                hidden?: boolean | undefined;
                inRoute?: string | undefined;
            } | {
                type: "set";
                set: ({
                    flag: string;
                    to: string | number | boolean;
                } | {
                    flag: string;
                    add: number;
                })[];
                id: string;
                when?: import("./conditions").Condition | undefined;
                stage?: ({
                    op: "bg";
                    asset: string;
                    fadeMs?: number | undefined;
                    style?: "blur" | "cut" | "fade" | undefined;
                } | {
                    op: "music";
                    asset: string | null;
                    fadeMs?: number | undefined;
                    volume?: number | undefined;
                } | {
                    op: "sfx";
                    asset: string;
                    volume?: number | undefined;
                } | {
                    op: "enter";
                    who: string;
                    slot?: "far-left" | "left" | "center" | "right" | "far-right" | undefined;
                    pos?: {
                        x: number;
                        y: number;
                        scale?: number | undefined;
                    } | undefined;
                    expr?: string | undefined;
                    share?: boolean | undefined;
                    flip?: boolean | undefined;
                    layer?: "back" | "front" | undefined;
                    animation?: "cut" | "fade" | "slide" | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "exit";
                    who: string;
                    animation?: "cut" | "fade" | "slide" | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "expr";
                    who: string;
                    expr: string;
                } | {
                    op: "show";
                    id: string;
                    asset: string;
                    slot?: "far-left" | "left" | "center" | "right" | "far-right" | undefined;
                    pos?: {
                        x: number;
                        y: number;
                        scale?: number | undefined;
                    } | undefined;
                    layer?: "back" | "front" | undefined;
                    frame?: {
                        fit: "cover" | "contain" | "stretch";
                        width: number;
                        height: number;
                        focus?: "left" | "center" | "right" | "top-left" | "top" | "top-right" | "bottom-left" | "bottom" | "bottom-right" | undefined;
                    } | undefined;
                    style?: "shadow" | "border" | undefined;
                    adjust?: {
                        temperature?: number | undefined;
                        brightness?: number | undefined;
                        contrast?: number | undefined;
                        saturation?: number | undefined;
                    } | undefined;
                    flipX?: true | undefined;
                    flipY?: true | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "hide";
                    id: string;
                    fadeMs?: number | undefined;
                } | {
                    op: "effect";
                    name: "shake" | "flash-white" | "flash-red" | "zoom" | "blur" | "glitch" | "fade-black" | "rain" | "snow" | "embers" | "dream-glow" | "old-film" | "vignette";
                    durationMs?: number | undefined;
                    intensity?: number | undefined;
                    speed?: number | undefined;
                    size?: number | undefined;
                } | {
                    op: "tone";
                    mood: "dawn" | "day" | "dusk" | "night" | "storm" | "dream";
                    fadeMs?: number | undefined;
                } | {
                    op: "dim";
                    amount: number;
                } | {
                    op: "backdrop";
                    brightness?: number | undefined;
                    blur?: number | undefined;
                } | {
                    op: "light";
                    who: string;
                    brightness: number;
                    adjust?: {
                        contrast?: number | undefined;
                        saturation?: number | undefined;
                        temperature?: number | undefined;
                    } | undefined;
                } | {
                    op: "clear";
                    what: "portraits" | "objects" | "all";
                    animation?: "cut" | "fade" | "slide" | undefined;
                    when?: "with" | "before" | undefined;
                })[] | undefined;
                note?: string | undefined;
                hidden?: boolean | undefined;
                inRoute?: string | undefined;
            } | {
                type: "choice";
                options: {
                    id: string;
                    text: string;
                    when?: import("./conditions").Condition | undefined;
                    set?: ({
                        flag: string;
                        to: string | number | boolean;
                    } | {
                        flag: string;
                        add: number;
                    })[] | undefined;
                }[];
                id: string;
                prompt?: string | undefined;
                when?: import("./conditions").Condition | undefined;
                stage?: ({
                    op: "bg";
                    asset: string;
                    fadeMs?: number | undefined;
                    style?: "blur" | "cut" | "fade" | undefined;
                } | {
                    op: "music";
                    asset: string | null;
                    fadeMs?: number | undefined;
                    volume?: number | undefined;
                } | {
                    op: "sfx";
                    asset: string;
                    volume?: number | undefined;
                } | {
                    op: "enter";
                    who: string;
                    slot?: "far-left" | "left" | "center" | "right" | "far-right" | undefined;
                    pos?: {
                        x: number;
                        y: number;
                        scale?: number | undefined;
                    } | undefined;
                    expr?: string | undefined;
                    share?: boolean | undefined;
                    flip?: boolean | undefined;
                    layer?: "back" | "front" | undefined;
                    animation?: "cut" | "fade" | "slide" | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "exit";
                    who: string;
                    animation?: "cut" | "fade" | "slide" | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "expr";
                    who: string;
                    expr: string;
                } | {
                    op: "show";
                    id: string;
                    asset: string;
                    slot?: "far-left" | "left" | "center" | "right" | "far-right" | undefined;
                    pos?: {
                        x: number;
                        y: number;
                        scale?: number | undefined;
                    } | undefined;
                    layer?: "back" | "front" | undefined;
                    frame?: {
                        fit: "cover" | "contain" | "stretch";
                        width: number;
                        height: number;
                        focus?: "left" | "center" | "right" | "top-left" | "top" | "top-right" | "bottom-left" | "bottom" | "bottom-right" | undefined;
                    } | undefined;
                    style?: "shadow" | "border" | undefined;
                    adjust?: {
                        temperature?: number | undefined;
                        brightness?: number | undefined;
                        contrast?: number | undefined;
                        saturation?: number | undefined;
                    } | undefined;
                    flipX?: true | undefined;
                    flipY?: true | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "hide";
                    id: string;
                    fadeMs?: number | undefined;
                } | {
                    op: "effect";
                    name: "shake" | "flash-white" | "flash-red" | "zoom" | "blur" | "glitch" | "fade-black" | "rain" | "snow" | "embers" | "dream-glow" | "old-film" | "vignette";
                    durationMs?: number | undefined;
                    intensity?: number | undefined;
                    speed?: number | undefined;
                    size?: number | undefined;
                } | {
                    op: "tone";
                    mood: "dawn" | "day" | "dusk" | "night" | "storm" | "dream";
                    fadeMs?: number | undefined;
                } | {
                    op: "dim";
                    amount: number;
                } | {
                    op: "backdrop";
                    brightness?: number | undefined;
                    blur?: number | undefined;
                } | {
                    op: "light";
                    who: string;
                    brightness: number;
                    adjust?: {
                        contrast?: number | undefined;
                        saturation?: number | undefined;
                        temperature?: number | undefined;
                    } | undefined;
                } | {
                    op: "clear";
                    what: "portraits" | "objects" | "all";
                    animation?: "cut" | "fade" | "slide" | undefined;
                    when?: "with" | "before" | undefined;
                })[] | undefined;
                note?: string | undefined;
                hidden?: boolean | undefined;
                inRoute?: string | undefined;
            } | {
                type: "end";
                exit: string;
                id: string;
                when?: import("./conditions").Condition | undefined;
                stage?: ({
                    op: "bg";
                    asset: string;
                    fadeMs?: number | undefined;
                    style?: "blur" | "cut" | "fade" | undefined;
                } | {
                    op: "music";
                    asset: string | null;
                    fadeMs?: number | undefined;
                    volume?: number | undefined;
                } | {
                    op: "sfx";
                    asset: string;
                    volume?: number | undefined;
                } | {
                    op: "enter";
                    who: string;
                    slot?: "far-left" | "left" | "center" | "right" | "far-right" | undefined;
                    pos?: {
                        x: number;
                        y: number;
                        scale?: number | undefined;
                    } | undefined;
                    expr?: string | undefined;
                    share?: boolean | undefined;
                    flip?: boolean | undefined;
                    layer?: "back" | "front" | undefined;
                    animation?: "cut" | "fade" | "slide" | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "exit";
                    who: string;
                    animation?: "cut" | "fade" | "slide" | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "expr";
                    who: string;
                    expr: string;
                } | {
                    op: "show";
                    id: string;
                    asset: string;
                    slot?: "far-left" | "left" | "center" | "right" | "far-right" | undefined;
                    pos?: {
                        x: number;
                        y: number;
                        scale?: number | undefined;
                    } | undefined;
                    layer?: "back" | "front" | undefined;
                    frame?: {
                        fit: "cover" | "contain" | "stretch";
                        width: number;
                        height: number;
                        focus?: "left" | "center" | "right" | "top-left" | "top" | "top-right" | "bottom-left" | "bottom" | "bottom-right" | undefined;
                    } | undefined;
                    style?: "shadow" | "border" | undefined;
                    adjust?: {
                        temperature?: number | undefined;
                        brightness?: number | undefined;
                        contrast?: number | undefined;
                        saturation?: number | undefined;
                    } | undefined;
                    flipX?: true | undefined;
                    flipY?: true | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "hide";
                    id: string;
                    fadeMs?: number | undefined;
                } | {
                    op: "effect";
                    name: "shake" | "flash-white" | "flash-red" | "zoom" | "blur" | "glitch" | "fade-black" | "rain" | "snow" | "embers" | "dream-glow" | "old-film" | "vignette";
                    durationMs?: number | undefined;
                    intensity?: number | undefined;
                    speed?: number | undefined;
                    size?: number | undefined;
                } | {
                    op: "tone";
                    mood: "dawn" | "day" | "dusk" | "night" | "storm" | "dream";
                    fadeMs?: number | undefined;
                } | {
                    op: "dim";
                    amount: number;
                } | {
                    op: "backdrop";
                    brightness?: number | undefined;
                    blur?: number | undefined;
                } | {
                    op: "light";
                    who: string;
                    brightness: number;
                    adjust?: {
                        contrast?: number | undefined;
                        saturation?: number | undefined;
                        temperature?: number | undefined;
                    } | undefined;
                } | {
                    op: "clear";
                    what: "portraits" | "objects" | "all";
                    animation?: "cut" | "fade" | "slide" | undefined;
                    when?: "with" | "before" | undefined;
                })[] | undefined;
                note?: string | undefined;
                hidden?: boolean | undefined;
                inRoute?: string | undefined;
            } | {
                type: "leave";
                from: "scene" | "fork";
                id: string;
                when?: import("./conditions").Condition | undefined;
                stage?: ({
                    op: "bg";
                    asset: string;
                    fadeMs?: number | undefined;
                    style?: "blur" | "cut" | "fade" | undefined;
                } | {
                    op: "music";
                    asset: string | null;
                    fadeMs?: number | undefined;
                    volume?: number | undefined;
                } | {
                    op: "sfx";
                    asset: string;
                    volume?: number | undefined;
                } | {
                    op: "enter";
                    who: string;
                    slot?: "far-left" | "left" | "center" | "right" | "far-right" | undefined;
                    pos?: {
                        x: number;
                        y: number;
                        scale?: number | undefined;
                    } | undefined;
                    expr?: string | undefined;
                    share?: boolean | undefined;
                    flip?: boolean | undefined;
                    layer?: "back" | "front" | undefined;
                    animation?: "cut" | "fade" | "slide" | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "exit";
                    who: string;
                    animation?: "cut" | "fade" | "slide" | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "expr";
                    who: string;
                    expr: string;
                } | {
                    op: "show";
                    id: string;
                    asset: string;
                    slot?: "far-left" | "left" | "center" | "right" | "far-right" | undefined;
                    pos?: {
                        x: number;
                        y: number;
                        scale?: number | undefined;
                    } | undefined;
                    layer?: "back" | "front" | undefined;
                    frame?: {
                        fit: "cover" | "contain" | "stretch";
                        width: number;
                        height: number;
                        focus?: "left" | "center" | "right" | "top-left" | "top" | "top-right" | "bottom-left" | "bottom" | "bottom-right" | undefined;
                    } | undefined;
                    style?: "shadow" | "border" | undefined;
                    adjust?: {
                        temperature?: number | undefined;
                        brightness?: number | undefined;
                        contrast?: number | undefined;
                        saturation?: number | undefined;
                    } | undefined;
                    flipX?: true | undefined;
                    flipY?: true | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "hide";
                    id: string;
                    fadeMs?: number | undefined;
                } | {
                    op: "effect";
                    name: "shake" | "flash-white" | "flash-red" | "zoom" | "blur" | "glitch" | "fade-black" | "rain" | "snow" | "embers" | "dream-glow" | "old-film" | "vignette";
                    durationMs?: number | undefined;
                    intensity?: number | undefined;
                    speed?: number | undefined;
                    size?: number | undefined;
                } | {
                    op: "tone";
                    mood: "dawn" | "day" | "dusk" | "night" | "storm" | "dream";
                    fadeMs?: number | undefined;
                } | {
                    op: "dim";
                    amount: number;
                } | {
                    op: "backdrop";
                    brightness?: number | undefined;
                    blur?: number | undefined;
                } | {
                    op: "light";
                    who: string;
                    brightness: number;
                    adjust?: {
                        contrast?: number | undefined;
                        saturation?: number | undefined;
                        temperature?: number | undefined;
                    } | undefined;
                } | {
                    op: "clear";
                    what: "portraits" | "objects" | "all";
                    animation?: "cut" | "fade" | "slide" | undefined;
                    when?: "with" | "before" | undefined;
                })[] | undefined;
                note?: string | undefined;
                hidden?: boolean | undefined;
                inRoute?: string | undefined;
            } | {
                type: "goto";
                id: string;
                scene?: string | undefined;
                mark?: string | undefined;
                when?: import("./conditions").Condition | undefined;
                stage?: ({
                    op: "bg";
                    asset: string;
                    fadeMs?: number | undefined;
                    style?: "blur" | "cut" | "fade" | undefined;
                } | {
                    op: "music";
                    asset: string | null;
                    fadeMs?: number | undefined;
                    volume?: number | undefined;
                } | {
                    op: "sfx";
                    asset: string;
                    volume?: number | undefined;
                } | {
                    op: "enter";
                    who: string;
                    slot?: "far-left" | "left" | "center" | "right" | "far-right" | undefined;
                    pos?: {
                        x: number;
                        y: number;
                        scale?: number | undefined;
                    } | undefined;
                    expr?: string | undefined;
                    share?: boolean | undefined;
                    flip?: boolean | undefined;
                    layer?: "back" | "front" | undefined;
                    animation?: "cut" | "fade" | "slide" | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "exit";
                    who: string;
                    animation?: "cut" | "fade" | "slide" | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "expr";
                    who: string;
                    expr: string;
                } | {
                    op: "show";
                    id: string;
                    asset: string;
                    slot?: "far-left" | "left" | "center" | "right" | "far-right" | undefined;
                    pos?: {
                        x: number;
                        y: number;
                        scale?: number | undefined;
                    } | undefined;
                    layer?: "back" | "front" | undefined;
                    frame?: {
                        fit: "cover" | "contain" | "stretch";
                        width: number;
                        height: number;
                        focus?: "left" | "center" | "right" | "top-left" | "top" | "top-right" | "bottom-left" | "bottom" | "bottom-right" | undefined;
                    } | undefined;
                    style?: "shadow" | "border" | undefined;
                    adjust?: {
                        temperature?: number | undefined;
                        brightness?: number | undefined;
                        contrast?: number | undefined;
                        saturation?: number | undefined;
                    } | undefined;
                    flipX?: true | undefined;
                    flipY?: true | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "hide";
                    id: string;
                    fadeMs?: number | undefined;
                } | {
                    op: "effect";
                    name: "shake" | "flash-white" | "flash-red" | "zoom" | "blur" | "glitch" | "fade-black" | "rain" | "snow" | "embers" | "dream-glow" | "old-film" | "vignette";
                    durationMs?: number | undefined;
                    intensity?: number | undefined;
                    speed?: number | undefined;
                    size?: number | undefined;
                } | {
                    op: "tone";
                    mood: "dawn" | "day" | "dusk" | "night" | "storm" | "dream";
                    fadeMs?: number | undefined;
                } | {
                    op: "dim";
                    amount: number;
                } | {
                    op: "backdrop";
                    brightness?: number | undefined;
                    blur?: number | undefined;
                } | {
                    op: "light";
                    who: string;
                    brightness: number;
                    adjust?: {
                        contrast?: number | undefined;
                        saturation?: number | undefined;
                        temperature?: number | undefined;
                    } | undefined;
                } | {
                    op: "clear";
                    what: "portraits" | "objects" | "all";
                    animation?: "cut" | "fade" | "slide" | undefined;
                    when?: "with" | "before" | undefined;
                })[] | undefined;
                note?: string | undefined;
                hidden?: boolean | undefined;
                inRoute?: string | undefined;
            } | {
                type: "mark";
                label: string;
                id: string;
                when?: import("./conditions").Condition | undefined;
                stage?: ({
                    op: "bg";
                    asset: string;
                    fadeMs?: number | undefined;
                    style?: "blur" | "cut" | "fade" | undefined;
                } | {
                    op: "music";
                    asset: string | null;
                    fadeMs?: number | undefined;
                    volume?: number | undefined;
                } | {
                    op: "sfx";
                    asset: string;
                    volume?: number | undefined;
                } | {
                    op: "enter";
                    who: string;
                    slot?: "far-left" | "left" | "center" | "right" | "far-right" | undefined;
                    pos?: {
                        x: number;
                        y: number;
                        scale?: number | undefined;
                    } | undefined;
                    expr?: string | undefined;
                    share?: boolean | undefined;
                    flip?: boolean | undefined;
                    layer?: "back" | "front" | undefined;
                    animation?: "cut" | "fade" | "slide" | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "exit";
                    who: string;
                    animation?: "cut" | "fade" | "slide" | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "expr";
                    who: string;
                    expr: string;
                } | {
                    op: "show";
                    id: string;
                    asset: string;
                    slot?: "far-left" | "left" | "center" | "right" | "far-right" | undefined;
                    pos?: {
                        x: number;
                        y: number;
                        scale?: number | undefined;
                    } | undefined;
                    layer?: "back" | "front" | undefined;
                    frame?: {
                        fit: "cover" | "contain" | "stretch";
                        width: number;
                        height: number;
                        focus?: "left" | "center" | "right" | "top-left" | "top" | "top-right" | "bottom-left" | "bottom" | "bottom-right" | undefined;
                    } | undefined;
                    style?: "shadow" | "border" | undefined;
                    adjust?: {
                        temperature?: number | undefined;
                        brightness?: number | undefined;
                        contrast?: number | undefined;
                        saturation?: number | undefined;
                    } | undefined;
                    flipX?: true | undefined;
                    flipY?: true | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "hide";
                    id: string;
                    fadeMs?: number | undefined;
                } | {
                    op: "effect";
                    name: "shake" | "flash-white" | "flash-red" | "zoom" | "blur" | "glitch" | "fade-black" | "rain" | "snow" | "embers" | "dream-glow" | "old-film" | "vignette";
                    durationMs?: number | undefined;
                    intensity?: number | undefined;
                    speed?: number | undefined;
                    size?: number | undefined;
                } | {
                    op: "tone";
                    mood: "dawn" | "day" | "dusk" | "night" | "storm" | "dream";
                    fadeMs?: number | undefined;
                } | {
                    op: "dim";
                    amount: number;
                } | {
                    op: "backdrop";
                    brightness?: number | undefined;
                    blur?: number | undefined;
                } | {
                    op: "light";
                    who: string;
                    brightness: number;
                    adjust?: {
                        contrast?: number | undefined;
                        saturation?: number | undefined;
                        temperature?: number | undefined;
                    } | undefined;
                } | {
                    op: "clear";
                    what: "portraits" | "objects" | "all";
                    animation?: "cut" | "fade" | "slide" | undefined;
                    when?: "with" | "before" | undefined;
                })[] | undefined;
                note?: string | undefined;
                hidden?: boolean | undefined;
                inRoute?: string | undefined;
            } | {
                type: "fork";
                routes: {
                    id: string;
                    label?: string | undefined;
                    when?: import("./conditions").Condition | undefined;
                }[];
                id: string;
                when?: import("./conditions").Condition | undefined;
                stage?: ({
                    op: "bg";
                    asset: string;
                    fadeMs?: number | undefined;
                    style?: "blur" | "cut" | "fade" | undefined;
                } | {
                    op: "music";
                    asset: string | null;
                    fadeMs?: number | undefined;
                    volume?: number | undefined;
                } | {
                    op: "sfx";
                    asset: string;
                    volume?: number | undefined;
                } | {
                    op: "enter";
                    who: string;
                    slot?: "far-left" | "left" | "center" | "right" | "far-right" | undefined;
                    pos?: {
                        x: number;
                        y: number;
                        scale?: number | undefined;
                    } | undefined;
                    expr?: string | undefined;
                    share?: boolean | undefined;
                    flip?: boolean | undefined;
                    layer?: "back" | "front" | undefined;
                    animation?: "cut" | "fade" | "slide" | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "exit";
                    who: string;
                    animation?: "cut" | "fade" | "slide" | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "expr";
                    who: string;
                    expr: string;
                } | {
                    op: "show";
                    id: string;
                    asset: string;
                    slot?: "far-left" | "left" | "center" | "right" | "far-right" | undefined;
                    pos?: {
                        x: number;
                        y: number;
                        scale?: number | undefined;
                    } | undefined;
                    layer?: "back" | "front" | undefined;
                    frame?: {
                        fit: "cover" | "contain" | "stretch";
                        width: number;
                        height: number;
                        focus?: "left" | "center" | "right" | "top-left" | "top" | "top-right" | "bottom-left" | "bottom" | "bottom-right" | undefined;
                    } | undefined;
                    style?: "shadow" | "border" | undefined;
                    adjust?: {
                        temperature?: number | undefined;
                        brightness?: number | undefined;
                        contrast?: number | undefined;
                        saturation?: number | undefined;
                    } | undefined;
                    flipX?: true | undefined;
                    flipY?: true | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "hide";
                    id: string;
                    fadeMs?: number | undefined;
                } | {
                    op: "effect";
                    name: "shake" | "flash-white" | "flash-red" | "zoom" | "blur" | "glitch" | "fade-black" | "rain" | "snow" | "embers" | "dream-glow" | "old-film" | "vignette";
                    durationMs?: number | undefined;
                    intensity?: number | undefined;
                    speed?: number | undefined;
                    size?: number | undefined;
                } | {
                    op: "tone";
                    mood: "dawn" | "day" | "dusk" | "night" | "storm" | "dream";
                    fadeMs?: number | undefined;
                } | {
                    op: "dim";
                    amount: number;
                } | {
                    op: "backdrop";
                    brightness?: number | undefined;
                    blur?: number | undefined;
                } | {
                    op: "light";
                    who: string;
                    brightness: number;
                    adjust?: {
                        contrast?: number | undefined;
                        saturation?: number | undefined;
                        temperature?: number | undefined;
                    } | undefined;
                } | {
                    op: "clear";
                    what: "portraits" | "objects" | "all";
                    animation?: "cut" | "fade" | "slide" | undefined;
                    when?: "with" | "before" | undefined;
                })[] | undefined;
                note?: string | undefined;
                hidden?: boolean | undefined;
                inRoute?: string | undefined;
            } | {
                type: "autoplay-start";
                id: string;
                settings?: {
                    delayMs?: number | undefined;
                    allowManualAdvance?: boolean | undefined;
                    pauseGame?: boolean | undefined;
                } | undefined;
                when?: import("./conditions").Condition | undefined;
                stage?: ({
                    op: "bg";
                    asset: string;
                    fadeMs?: number | undefined;
                    style?: "blur" | "cut" | "fade" | undefined;
                } | {
                    op: "music";
                    asset: string | null;
                    fadeMs?: number | undefined;
                    volume?: number | undefined;
                } | {
                    op: "sfx";
                    asset: string;
                    volume?: number | undefined;
                } | {
                    op: "enter";
                    who: string;
                    slot?: "far-left" | "left" | "center" | "right" | "far-right" | undefined;
                    pos?: {
                        x: number;
                        y: number;
                        scale?: number | undefined;
                    } | undefined;
                    expr?: string | undefined;
                    share?: boolean | undefined;
                    flip?: boolean | undefined;
                    layer?: "back" | "front" | undefined;
                    animation?: "cut" | "fade" | "slide" | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "exit";
                    who: string;
                    animation?: "cut" | "fade" | "slide" | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "expr";
                    who: string;
                    expr: string;
                } | {
                    op: "show";
                    id: string;
                    asset: string;
                    slot?: "far-left" | "left" | "center" | "right" | "far-right" | undefined;
                    pos?: {
                        x: number;
                        y: number;
                        scale?: number | undefined;
                    } | undefined;
                    layer?: "back" | "front" | undefined;
                    frame?: {
                        fit: "cover" | "contain" | "stretch";
                        width: number;
                        height: number;
                        focus?: "left" | "center" | "right" | "top-left" | "top" | "top-right" | "bottom-left" | "bottom" | "bottom-right" | undefined;
                    } | undefined;
                    style?: "shadow" | "border" | undefined;
                    adjust?: {
                        temperature?: number | undefined;
                        brightness?: number | undefined;
                        contrast?: number | undefined;
                        saturation?: number | undefined;
                    } | undefined;
                    flipX?: true | undefined;
                    flipY?: true | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "hide";
                    id: string;
                    fadeMs?: number | undefined;
                } | {
                    op: "effect";
                    name: "shake" | "flash-white" | "flash-red" | "zoom" | "blur" | "glitch" | "fade-black" | "rain" | "snow" | "embers" | "dream-glow" | "old-film" | "vignette";
                    durationMs?: number | undefined;
                    intensity?: number | undefined;
                    speed?: number | undefined;
                    size?: number | undefined;
                } | {
                    op: "tone";
                    mood: "dawn" | "day" | "dusk" | "night" | "storm" | "dream";
                    fadeMs?: number | undefined;
                } | {
                    op: "dim";
                    amount: number;
                } | {
                    op: "backdrop";
                    brightness?: number | undefined;
                    blur?: number | undefined;
                } | {
                    op: "light";
                    who: string;
                    brightness: number;
                    adjust?: {
                        contrast?: number | undefined;
                        saturation?: number | undefined;
                        temperature?: number | undefined;
                    } | undefined;
                } | {
                    op: "clear";
                    what: "portraits" | "objects" | "all";
                    animation?: "cut" | "fade" | "slide" | undefined;
                    when?: "with" | "before" | undefined;
                })[] | undefined;
                note?: string | undefined;
                hidden?: boolean | undefined;
                inRoute?: string | undefined;
            } | {
                type: "autoplay-end";
                start: string;
                id: string;
                when?: import("./conditions").Condition | undefined;
                stage?: ({
                    op: "bg";
                    asset: string;
                    fadeMs?: number | undefined;
                    style?: "blur" | "cut" | "fade" | undefined;
                } | {
                    op: "music";
                    asset: string | null;
                    fadeMs?: number | undefined;
                    volume?: number | undefined;
                } | {
                    op: "sfx";
                    asset: string;
                    volume?: number | undefined;
                } | {
                    op: "enter";
                    who: string;
                    slot?: "far-left" | "left" | "center" | "right" | "far-right" | undefined;
                    pos?: {
                        x: number;
                        y: number;
                        scale?: number | undefined;
                    } | undefined;
                    expr?: string | undefined;
                    share?: boolean | undefined;
                    flip?: boolean | undefined;
                    layer?: "back" | "front" | undefined;
                    animation?: "cut" | "fade" | "slide" | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "exit";
                    who: string;
                    animation?: "cut" | "fade" | "slide" | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "expr";
                    who: string;
                    expr: string;
                } | {
                    op: "show";
                    id: string;
                    asset: string;
                    slot?: "far-left" | "left" | "center" | "right" | "far-right" | undefined;
                    pos?: {
                        x: number;
                        y: number;
                        scale?: number | undefined;
                    } | undefined;
                    layer?: "back" | "front" | undefined;
                    frame?: {
                        fit: "cover" | "contain" | "stretch";
                        width: number;
                        height: number;
                        focus?: "left" | "center" | "right" | "top-left" | "top" | "top-right" | "bottom-left" | "bottom" | "bottom-right" | undefined;
                    } | undefined;
                    style?: "shadow" | "border" | undefined;
                    adjust?: {
                        temperature?: number | undefined;
                        brightness?: number | undefined;
                        contrast?: number | undefined;
                        saturation?: number | undefined;
                    } | undefined;
                    flipX?: true | undefined;
                    flipY?: true | undefined;
                    fadeMs?: number | undefined;
                } | {
                    op: "hide";
                    id: string;
                    fadeMs?: number | undefined;
                } | {
                    op: "effect";
                    name: "shake" | "flash-white" | "flash-red" | "zoom" | "blur" | "glitch" | "fade-black" | "rain" | "snow" | "embers" | "dream-glow" | "old-film" | "vignette";
                    durationMs?: number | undefined;
                    intensity?: number | undefined;
                    speed?: number | undefined;
                    size?: number | undefined;
                } | {
                    op: "tone";
                    mood: "dawn" | "day" | "dusk" | "night" | "storm" | "dream";
                    fadeMs?: number | undefined;
                } | {
                    op: "dim";
                    amount: number;
                } | {
                    op: "backdrop";
                    brightness?: number | undefined;
                    blur?: number | undefined;
                } | {
                    op: "light";
                    who: string;
                    brightness: number;
                    adjust?: {
                        contrast?: number | undefined;
                        saturation?: number | undefined;
                        temperature?: number | undefined;
                    } | undefined;
                } | {
                    op: "clear";
                    what: "portraits" | "objects" | "all";
                    animation?: "cut" | "fade" | "slide" | undefined;
                    when?: "with" | "before" | undefined;
                })[] | undefined;
                note?: string | undefined;
                hidden?: boolean | undefined;
                inRoute?: string | undefined;
            })[];
            trigger?: {
                description?: string | undefined;
                presentation?: "overlay" | "full" | undefined;
            } | undefined;
            when?: import("./conditions").Condition | undefined;
            after?: {
                scene: string;
            } | {
                end: true;
            } | undefined;
            playback?: {
                autoplay?: boolean | undefined;
                pauseGame?: boolean | undefined;
                durationMs?: number | undefined;
            } | undefined;
        }[];
        sequences: Record<string, {
            items: ({
                startTime: number;
                src: string;
                type: "image";
                endTime?: number | undefined;
                label?: string | undefined;
                position?: "far-left" | "left" | "center" | "right" | "far-right" | {
                    x: number;
                    y: number;
                    scale?: number | undefined;
                } | undefined;
                focus?: "left" | "center" | "right" | "top-left" | "top" | "top-right" | "bottom-left" | "bottom" | "bottom-right" | undefined;
                pivot?: "left" | "center" | "right" | "top-left" | "top" | "top-right" | "bottom-left" | "bottom" | "bottom-right" | undefined;
                fit?: "cover" | "contain" | undefined;
                rotation?: number | undefined;
                flipX?: true | undefined;
                flipY?: true | undefined;
                scale?: number | undefined;
                offset?: {
                    x: number;
                    y: number;
                } | undefined;
                fadeInMs?: number | undefined;
                fadeOutMs?: number | undefined;
                enter?: "left" | "right" | "fade" | "top" | "bottom" | undefined;
                exit?: "left" | "right" | "fade" | "top" | "bottom" | undefined;
                animation?: {
                    x?: {
                        t: number;
                        value: number;
                        ease?: "out" | "in" | "linear" | "inOut" | undefined;
                    }[] | undefined;
                    y?: {
                        t: number;
                        value: number;
                        ease?: "out" | "in" | "linear" | "inOut" | undefined;
                    }[] | undefined;
                    scale?: {
                        t: number;
                        value: number;
                        ease?: "out" | "in" | "linear" | "inOut" | undefined;
                    }[] | undefined;
                    scaleY?: {
                        t: number;
                        value: number;
                        ease?: "out" | "in" | "linear" | "inOut" | undefined;
                    }[] | undefined;
                    rotation?: {
                        t: number;
                        value: number;
                        ease?: "out" | "in" | "linear" | "inOut" | undefined;
                    }[] | undefined;
                    opacity?: {
                        t: number;
                        value: number;
                        ease?: "out" | "in" | "linear" | "inOut" | undefined;
                    }[] | undefined;
                } | undefined;
                animated?: true | undefined;
                locked?: true | undefined;
                hidden?: true | undefined;
            } | {
                startTime: number;
                src: string;
                type: "video";
                endTime?: number | undefined;
                label?: string | undefined;
                position?: "far-left" | "left" | "center" | "right" | "far-right" | {
                    x: number;
                    y: number;
                    scale?: number | undefined;
                } | undefined;
                focus?: "left" | "center" | "right" | "top-left" | "top" | "top-right" | "bottom-left" | "bottom" | "bottom-right" | undefined;
                pivot?: "left" | "center" | "right" | "top-left" | "top" | "top-right" | "bottom-left" | "bottom" | "bottom-right" | undefined;
                fit?: "cover" | "contain" | undefined;
                rotation?: number | undefined;
                flipX?: true | undefined;
                flipY?: true | undefined;
                scale?: number | undefined;
                offset?: {
                    x: number;
                    y: number;
                } | undefined;
                loop?: boolean | undefined;
                fadeInMs?: number | undefined;
                fadeOutMs?: number | undefined;
                enter?: "left" | "right" | "fade" | "top" | "bottom" | undefined;
                exit?: "left" | "right" | "fade" | "top" | "bottom" | undefined;
                animation?: {
                    x?: {
                        t: number;
                        value: number;
                        ease?: "out" | "in" | "linear" | "inOut" | undefined;
                    }[] | undefined;
                    y?: {
                        t: number;
                        value: number;
                        ease?: "out" | "in" | "linear" | "inOut" | undefined;
                    }[] | undefined;
                    scale?: {
                        t: number;
                        value: number;
                        ease?: "out" | "in" | "linear" | "inOut" | undefined;
                    }[] | undefined;
                    scaleY?: {
                        t: number;
                        value: number;
                        ease?: "out" | "in" | "linear" | "inOut" | undefined;
                    }[] | undefined;
                    rotation?: {
                        t: number;
                        value: number;
                        ease?: "out" | "in" | "linear" | "inOut" | undefined;
                    }[] | undefined;
                    opacity?: {
                        t: number;
                        value: number;
                        ease?: "out" | "in" | "linear" | "inOut" | undefined;
                    }[] | undefined;
                } | undefined;
                animated?: true | undefined;
                locked?: true | undefined;
                hidden?: true | undefined;
            } | {
                startTime: number;
                textKey: string;
                type: "text";
                endTime?: number | undefined;
                label?: string | undefined;
                position?: "far-left" | "left" | "center" | "right" | "far-right" | {
                    x: number;
                    y: number;
                    scale?: number | undefined;
                } | undefined;
                align?: "left" | "center" | "right" | undefined;
                font?: "serif" | "sans" | undefined;
                bold?: boolean | undefined;
                italic?: boolean | undefined;
                shadow?: boolean | undefined;
                size?: number | undefined;
                color?: string | undefined;
                fadeInMs?: number | undefined;
                fadeOutMs?: number | undefined;
                enter?: "left" | "right" | "fade" | "top" | "bottom" | undefined;
                exit?: "left" | "right" | "fade" | "top" | "bottom" | undefined;
                animation?: {
                    x?: {
                        t: number;
                        value: number;
                        ease?: "out" | "in" | "linear" | "inOut" | undefined;
                    }[] | undefined;
                    y?: {
                        t: number;
                        value: number;
                        ease?: "out" | "in" | "linear" | "inOut" | undefined;
                    }[] | undefined;
                    scale?: {
                        t: number;
                        value: number;
                        ease?: "out" | "in" | "linear" | "inOut" | undefined;
                    }[] | undefined;
                    scaleY?: {
                        t: number;
                        value: number;
                        ease?: "out" | "in" | "linear" | "inOut" | undefined;
                    }[] | undefined;
                    rotation?: {
                        t: number;
                        value: number;
                        ease?: "out" | "in" | "linear" | "inOut" | undefined;
                    }[] | undefined;
                    opacity?: {
                        t: number;
                        value: number;
                        ease?: "out" | "in" | "linear" | "inOut" | undefined;
                    }[] | undefined;
                } | undefined;
                animated?: true | undefined;
                locked?: true | undefined;
                hidden?: true | undefined;
            } | {
                startTime: number;
                type: "color";
                endTime?: number | undefined;
                label?: string | undefined;
                color?: string | undefined;
                strength?: number | undefined;
                fadeInMs?: number | undefined;
                fadeOutMs?: number | undefined;
                animation?: {
                    x?: {
                        t: number;
                        value: number;
                        ease?: "out" | "in" | "linear" | "inOut" | undefined;
                    }[] | undefined;
                    y?: {
                        t: number;
                        value: number;
                        ease?: "out" | "in" | "linear" | "inOut" | undefined;
                    }[] | undefined;
                    scale?: {
                        t: number;
                        value: number;
                        ease?: "out" | "in" | "linear" | "inOut" | undefined;
                    }[] | undefined;
                    scaleY?: {
                        t: number;
                        value: number;
                        ease?: "out" | "in" | "linear" | "inOut" | undefined;
                    }[] | undefined;
                    rotation?: {
                        t: number;
                        value: number;
                        ease?: "out" | "in" | "linear" | "inOut" | undefined;
                    }[] | undefined;
                    opacity?: {
                        t: number;
                        value: number;
                        ease?: "out" | "in" | "linear" | "inOut" | undefined;
                    }[] | undefined;
                } | undefined;
                animated?: true | undefined;
                locked?: true | undefined;
                hidden?: true | undefined;
            } | {
                startTime: number;
                src: string;
                type: "animation";
                endTime?: number | undefined;
                label?: string | undefined;
                clip?: string | undefined;
                state?: string | undefined;
                range?: string | undefined;
                loop?: boolean | undefined;
                speed?: number | undefined;
                position?: "far-left" | "left" | "center" | "right" | "far-right" | {
                    x: number;
                    y: number;
                    scale?: number | undefined;
                } | undefined;
                scale?: number | undefined;
                offset?: {
                    x: number;
                    y: number;
                } | undefined;
                fadeInMs?: number | undefined;
                fadeOutMs?: number | undefined;
                locked?: true | undefined;
                hidden?: true | undefined;
            } | {
                type: "sound";
                startTime: number;
                src: string;
                endTime?: number | undefined;
                fadeOutMs?: number | undefined;
                label?: string | undefined;
                volume?: number | undefined;
            } | {
                type: "voice";
                startTime: number;
                src: string;
                endTime?: number | undefined;
                fadeOutMs?: number | undefined;
                label?: string | undefined;
                volume?: number | undefined;
                duckMusic?: boolean | undefined;
            } | {
                type: "music_stop";
                startTime: number;
                label?: string | undefined;
                fadeMs?: number | undefined;
            } | {
                type: "music";
                startTime: number;
                src: string;
                endTime?: number | undefined;
                fadeOutMs?: number | undefined;
                label?: string | undefined;
                fadeMs?: number | undefined;
                volume?: number | undefined;
            } | {
                type: "effect";
                startTime: number;
                name: "shake" | "flash-white" | "flash-red" | "zoom" | "blur" | "glitch" | "fade-black" | "rain" | "snow" | "embers" | "dream-glow" | "old-film" | "vignette";
                durationMs?: number | undefined;
                intensity?: number | undefined;
                speed?: number | undefined;
                size?: number | undefined;
                label?: string | undefined;
            } | {
                type: "end_scene";
                startTime: number;
            })[];
            label?: string | undefined;
            defaults?: {
                imageFadeInMs?: number | undefined;
                imageFadeOutMs?: number | undefined;
                imageEnter?: "left" | "right" | "fade" | "top" | "bottom" | undefined;
                imageExit?: "left" | "right" | "fade" | "top" | "bottom" | undefined;
            } | undefined;
        }>;
        characters: ({
            id: string;
            names: Record<string, string>;
            expressions: Record<string, string>;
            group?: string | undefined;
            speakerBadge?: "filled" | "outlined" | undefined;
            fullNames?: Record<string, string> | undefined;
            faceCrops?: Record<string, {
                x: number;
                y: number;
                zoom: number;
            }> | undefined;
            color?: string | undefined;
            label?: string | undefined;
            note?: string | undefined;
            faces?: Record<string, string> | undefined;
            expressionOrder?: string[] | undefined;
            defaultExpression?: string | undefined;
            home?: "far-left" | "left" | "center" | "right" | "far-right" | undefined;
            faceSide?: "left" | "right" | "follow" | undefined;
            dimExtra?: number | undefined;
            looks?: "left" | "right" | "front" | undefined;
            fits?: Record<string, {
                scale?: number | undefined;
                lift?: number | undefined;
                sameAs?: string | undefined;
                flip?: boolean | undefined;
                head?: {
                    x: number;
                    y: number;
                    size: number;
                } | undefined;
                looks?: "left" | "right" | "front" | undefined;
            }> | undefined;
            variantOf?: undefined;
        } | {
            id: string;
            variantOf: string;
            group?: string | undefined;
            speakerBadge?: "filled" | "outlined" | undefined;
            fullNames?: Record<string, string> | undefined;
            faceCrops?: Record<string, {
                x: number;
                y: number;
                zoom: number;
            }> | undefined;
            color?: string | undefined;
            label?: string | undefined;
            note?: string | undefined;
            faces?: Record<string, string> | undefined;
            expressionOrder?: string[] | undefined;
            defaultExpression?: string | undefined;
            home?: "far-left" | "left" | "center" | "right" | "far-right" | undefined;
            faceSide?: "left" | "right" | "follow" | undefined;
            dimExtra?: number | undefined;
            looks?: "left" | "right" | "front" | undefined;
            fits?: Record<string, {
                scale?: number | undefined;
                lift?: number | undefined;
                sameAs?: string | undefined;
                flip?: boolean | undefined;
                head?: {
                    x: number;
                    y: number;
                    size: number;
                } | undefined;
                looks?: "left" | "right" | "front" | undefined;
            }> | undefined;
            names?: Record<string, string> | undefined;
            expressions?: Record<string, string> | undefined;
        })[];
        settings?: {
            lightingPresets?: {
                id: string;
                name: string;
                adjust: {
                    temperature?: number | undefined;
                    brightness?: number | undefined;
                    contrast?: number | undefined;
                    saturation?: number | undefined;
                };
            }[] | undefined;
            presentation?: {
                line?: {
                    mode?: "bubble" | "face-box" | "box" | "auto" | undefined;
                    position?: "top" | "bottom" | undefined;
                    facePlacement?: "inside" | "outside" | undefined;
                    enter?: "portrait-short" | "portrait-long" | "together" | "text-short" | "text-long" | undefined;
                } | undefined;
                narration?: {
                    mode?: "standard" | "long" | undefined;
                    position?: "top" | "bottom" | undefined;
                    align?: "left" | "center" | "right" | undefined;
                    horizontalAlign?: "left" | "center" | "right" | undefined;
                } | undefined;
            } | undefined;
            advancedSteps?: boolean | undefined;
            textSpeed?: "slow" | "normal" | "fast" | "instant" | undefined;
            autoplayDelayMs?: number | undefined;
            autoplayAllowManualAdvance?: boolean | undefined;
            textStyle?: "default" | "serif" | undefined;
            sceneFadeOutMs?: number | undefined;
            sceneFadeInMs?: number | undefined;
            sceneGapMs?: number | undefined;
            sceneTitleMs?: number | undefined;
            sceneTitleGapMs?: number | undefined;
            sceneStart?: "title" | "corner" | "quiet" | undefined;
            sceneReset?: {
                people?: boolean | undefined;
                world?: boolean | undefined;
                music?: boolean | undefined;
            } | undefined;
            portraits?: {
                show?: "both" | "stage" | "dialog" | "none" | undefined;
                faceSide?: "left" | "right" | "follow" | undefined;
                tone?: "off" | "subtle" | "strong" | undefined;
                dim?: "off" | "subtle" | "strong" | undefined;
                shrink?: boolean | undefined;
                animation?: "cut" | "fade" | "slide" | undefined;
            } | undefined;
            styles?: {
                narration?: {
                    box?: boolean | undefined;
                    background?: string | undefined;
                    border?: string | undefined;
                    text?: string | undefined;
                    corners?: "square" | "rounded" | "round" | undefined;
                } | undefined;
                line?: {
                    box?: boolean | undefined;
                    background?: string | undefined;
                    border?: string | undefined;
                    text?: string | undefined;
                    corners?: "square" | "rounded" | "round" | undefined;
                } | undefined;
                nameTag?: {
                    box?: boolean | undefined;
                    background?: string | undefined;
                    border?: string | undefined;
                    corners?: "square" | "rounded" | "round" | undefined;
                } | undefined;
            } | undefined;
        } | undefined;
        requestedFiles?: {
            name: string;
            role: "object" | "video" | "voice" | "music" | "sfx" | "portrait" | "scene" | "background";
            description: string;
        }[] | undefined;
        places?: {
            id: string;
            names: Record<string, string>;
            kind?: "world" | "continent" | "country" | "region" | "city" | "town" | "village" | "building" | "interior" | "landmark" | "nature" | "water" | "other" | undefined;
            descriptions?: Record<string, string> | undefined;
            image?: string | undefined;
            offMap?: true | undefined;
            parent?: string | undefined;
            note?: string | undefined;
        }[] | undefined;
    };
    strings: Record<string, {
        schemaVersion: 1;
        lang: string;
        entries: Record<string, string | {
            text: string;
            sourceHash?: string | undefined;
        }>;
    }>;
    assets: {
        schemaVersion: 1;
        assets: Record<string, {
            kind: "object" | "video" | "voice" | "music" | "effect" | "sfx" | "portrait" | "scene" | "background";
            url?: string | undefined;
            hash?: string | undefined;
            width?: number | undefined;
            height?: number | undefined;
            durationMs?: number | undefined;
            bytes?: number | undefined;
            credit?: string | undefined;
            sheet?: {
                columns: number;
                rows: number;
                margin: number;
                spacing: number;
                firstFrame: number;
                frameCount: number;
                fps: number;
                playback: "loop" | "once" | "ping-pong";
                randomStart?: boolean | undefined;
                animated?: boolean | undefined;
                slices?: [number, number, number, number][] | undefined;
                sliceNames?: string[] | undefined;
                sliceSizes?: ({
                    width: number;
                    height?: number | undefined;
                } | null)[] | undefined;
            } | undefined;
        }>;
        imageSizes?: Record<string, number> | undefined;
    };
    characters: ({
        id: string;
        names: Record<string, string>;
        expressions: Record<string, string>;
        group?: string | undefined;
        speakerBadge?: "filled" | "outlined" | undefined;
        fullNames?: Record<string, string> | undefined;
        faceCrops?: Record<string, {
            x: number;
            y: number;
            zoom: number;
        }> | undefined;
        color?: string | undefined;
        label?: string | undefined;
        note?: string | undefined;
        faces?: Record<string, string> | undefined;
        expressionOrder?: string[] | undefined;
        defaultExpression?: string | undefined;
        home?: "far-left" | "left" | "center" | "right" | "far-right" | undefined;
        faceSide?: "left" | "right" | "follow" | undefined;
        dimExtra?: number | undefined;
        looks?: "left" | "right" | "front" | undefined;
        fits?: Record<string, {
            scale?: number | undefined;
            lift?: number | undefined;
            sameAs?: string | undefined;
            flip?: boolean | undefined;
            head?: {
                x: number;
                y: number;
                size: number;
            } | undefined;
            looks?: "left" | "right" | "front" | undefined;
        }> | undefined;
        variantOf?: undefined;
    } | {
        id: string;
        variantOf: string;
        group?: string | undefined;
        speakerBadge?: "filled" | "outlined" | undefined;
        fullNames?: Record<string, string> | undefined;
        faceCrops?: Record<string, {
            x: number;
            y: number;
            zoom: number;
        }> | undefined;
        color?: string | undefined;
        label?: string | undefined;
        note?: string | undefined;
        faces?: Record<string, string> | undefined;
        expressionOrder?: string[] | undefined;
        defaultExpression?: string | undefined;
        home?: "far-left" | "left" | "center" | "right" | "far-right" | undefined;
        faceSide?: "left" | "right" | "follow" | undefined;
        dimExtra?: number | undefined;
        looks?: "left" | "right" | "front" | undefined;
        fits?: Record<string, {
            scale?: number | undefined;
            lift?: number | undefined;
            sameAs?: string | undefined;
            flip?: boolean | undefined;
            head?: {
                x: number;
                y: number;
                size: number;
            } | undefined;
            looks?: "left" | "right" | "front" | undefined;
        }> | undefined;
        names?: Record<string, string> | undefined;
        expressions?: Record<string, string> | undefined;
    })[];
    characterGroups?: {
        id: string;
        parentId: string | null;
        names: Record<string, string>;
        position: number;
    }[] | undefined;
    places?: {
        id: string;
        names: Record<string, string>;
        kind?: "world" | "continent" | "country" | "region" | "city" | "town" | "village" | "building" | "interior" | "landmark" | "nature" | "water" | "other" | undefined;
        descriptions?: Record<string, string> | undefined;
        image?: string | undefined;
        offMap?: true | undefined;
        parent?: string | undefined;
        note?: string | undefined;
    }[] | undefined;
    registry?: {
        schemaVersion: 1;
        flags: Record<string, {
            type: "string" | "number" | "boolean";
            default: string | number | boolean;
            description?: string | undefined;
        }>;
    } | undefined;
}>>;
export type ExportBundle = z.output<typeof ExportBundleSchema>;
