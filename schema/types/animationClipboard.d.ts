import { z } from 'zod';
/** What copying layers or keys in the animation editor puts on the clipboard, as JSON text (plan 035). */
export declare const LayerClipboardSchema: z.ZodObject<{
    format: z.ZodLiteral<"vortex-animation-layers">;
    version: z.ZodLiteral<1>;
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
    clips: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        length: z.ZodNumber;
        loop: z.ZodEnum<{
            loop: "loop";
            hold: "hold";
            once: "once";
            "ping-pong": "ping-pong";
        }>;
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
    }, z.core.$strict>>;
    parts: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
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
    }, z.core.$strict>>>;
}, z.core.$strict>;
export type LayerClipboard = z.infer<typeof LayerClipboardSchema>;
export declare const KeyClipboardSchema: z.ZodObject<{
    format: z.ZodLiteral<"vortex-animation-keys">;
    version: z.ZodLiteral<1>;
    keys: z.ZodArray<z.ZodObject<{
        node: z.ZodString;
        track: z.ZodEnum<{
            x: "x";
            y: "y";
            scale: "scale";
            shake: "shake";
            blur: "blur";
            intensity: "intensity";
            scaleY: "scaleY";
            rotation: "rotation";
            opacity: "opacity";
            focus: "focus";
            color: "color";
            tint: "tint";
            flash: "flash";
            rate: "rate";
            trail: "trail";
            blend: "blend";
            bloom: "bloom";
            radius: "radius";
            facing: "facing";
            cone: "cone";
            skew: "skew";
            order: "order";
            motionBlur: "motionBlur";
            progress: "progress";
            visible: "visible";
        }>;
        dt: z.ZodNumber;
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
    }, z.core.$strict>>;
    bends: z.ZodOptional<z.ZodArray<z.ZodObject<{
        node: z.ZodString;
        dt: z.ZodNumber;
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
    }, z.core.$strict>>>;
    states: z.ZodOptional<z.ZodArray<z.ZodObject<{
        node: z.ZodString;
        dt: z.ZodNumber;
        state: z.ZodString;
        restart: z.ZodOptional<z.ZodLiteral<true>>;
    }, z.core.$strict>>>;
    frameKeys: z.ZodOptional<z.ZodArray<z.ZodObject<{
        node: z.ZodString;
        dt: z.ZodNumber;
        frame: z.ZodNumber;
        play: z.ZodOptional<z.ZodLiteral<true>>;
    }, z.core.$strict>>>;
}, z.core.$strict>;
export type KeyClipboard = z.infer<typeof KeyClipboardSchema>;
