import { z } from 'zod';
/** Current story/strings/collection format version. Bump with a migration in migrate.ts. */
export declare const SCHEMA_VERSION: 1;
/** Stable identifier for scenes, steps, characters, sequences, string keys, event names, exits. */
export declare const Id: z.ZodString;
/** Key into a language string table. */
export declare const StringKey: z.ZodString;
/** Workspace asset key (a slug, resolved to a file by the host). Lower case only, so "Cathedral" and "cathedral" can never be two assets. */
export declare const AssetKey: z.ZodString;
/** Whether a string has a control character (0–31 or 127); a regex for it trips the no-control-regex lint rule. */
export declare const hasControlChar: (value: string) => boolean;
/**
 * A file's name as people write it (plan 037): any Unicode, 1 to 255 characters, folders separated by `/`, no control
 * characters, no spaces at either end, and not starting with `asset:`. Unique among the files of one folder, ignoring
 * case, so documents never rely on it; it is what a placeholder (a file not uploaded yet) is called.
 */
export declare const AssetName: z.ZodString;
/** The id of a file in a reference: `asset:<id>` (the ids the studio makes use letters, digits, `_` and `-`). */
export declare const ASSET_ID_REF: RegExp;
/**
 * What a document writes to point at a file (plan 037): `asset:<id>` for a file that exists, or a bare name for a
 * placeholder (and for documents made before ids, until they are converted). Older lower-case keys are valid names.
 */
export declare const AssetRef: z.ZodUnion<readonly [z.ZodString, z.ZodString]>;
/** Asset reference that may be empty: an empty string is an unlinked placeholder. */
export declare const AssetRefOrEmpty: z.ZodUnion<readonly [z.ZodLiteral<"">, z.ZodUnion<readonly [z.ZodString, z.ZodString]>]>;
/** Flag name. Dots allow namespacing, e.g. "monk.trusted". */
export declare const FlagName: z.ZodString;
export declare const FlagValue: z.ZodUnion<readonly [z.ZodBoolean, z.ZodNumber, z.ZodString]>;
export type FlagValue = z.infer<typeof FlagValue>;
/** BCP-47-ish language tag: "en", "zh", "zh-Hans", "pt-BR". */
export declare const LangCode: z.ZodString;
/** Named stage positions for portraits and objects. */
export declare const SLOTS: readonly ["far-left", "left", "center", "right", "far-right"];
export declare const Slot: z.ZodEnum<{
    "far-left": "far-left";
    left: "left";
    center: "center";
    right: "right";
    "far-right": "far-right";
}>;
export type Slot = z.infer<typeof Slot>;
/** Free position on the 16:9 stage, normalized 0-1 (origin top-left). */
export declare const Pos: z.ZodObject<{
    x: z.ZodNumber;
    y: z.ZodNumber;
    scale: z.ZodOptional<z.ZodNumber>;
}, z.core.$strict>;
export type Pos = z.infer<typeof Pos>;
/** A color as #rrggbb. */
export declare const HexColor: z.ZodString;
export declare const DurationMs: z.ZodNumber;
export declare const Unit: z.ZodNumber;
