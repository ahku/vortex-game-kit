import { z } from 'zod';
/** A localized folder in the workspace cast, independent of which stories use its characters. */
export declare const CharacterGroupSchema: z.ZodObject<{
    id: z.ZodString;
    parentId: z.ZodDefault<z.ZodNullable<z.ZodString>>;
    names: z.ZodRecord<z.ZodString, z.ZodString>;
    position: z.ZodDefault<z.ZodNumber>;
}, z.core.$strict>;
export type CharacterGroup = z.infer<typeof CharacterGroupSchema>;
export declare const characterGroupName: (group: CharacterGroup, lang: string) => string;
/** Outermost first, excluding the group itself; malformed cycles and missing parents end the walk. */
export declare function characterGroupAncestors(groups: readonly CharacterGroup[], id: string): CharacterGroup[];
export declare function characterGroupPath(groups: readonly CharacterGroup[], id: string, lang: string): string;
export interface CharacterGroupRow {
    group: CharacterGroup;
    depth: number;
    /** Includes all descendants; never an authored value. */
    count: number;
}
/** Stable tree order, with orphans recovered at the root and corrupt cycles still visible exactly once. */
export declare function characterGroupRows(groups: readonly CharacterGroup[], characters: readonly {
    group?: string;
}[], lang: string): CharacterGroupRow[];
