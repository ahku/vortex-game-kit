import { z } from 'zod';
import type { WorldMapDoc } from './worldMapDoc';
export declare const WORLD_MAP_CHANGES_MAX = 100;
export declare const WorldMapChangeSchema: z.ZodDiscriminatedUnion<[z.ZodObject<{
    op: z.ZodLiteral<"pin">;
    place: z.ZodString;
    at: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
    from: z.ZodOptional<z.ZodObject<{
        place: z.ZodString;
        bearing: z.ZodNumber;
        distance: z.ZodNumber;
    }, z.core.$strict>>;
    sea: z.ZodOptional<z.ZodLiteral<true>>;
}, z.core.$strict>, z.ZodObject<{
    op: z.ZodLiteral<"label">;
    place: z.ZodString;
    text: z.ZodOptional<z.ZodString>;
    at: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
    level: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>, z.ZodLiteral<3>, z.ZodLiteral<4>]>>;
    region: z.ZodOptional<z.ZodLiteral<true>>;
}, z.core.$strict>, z.ZodObject<{
    op: z.ZodLiteral<"territory">;
    place: z.ZodString;
    around: z.ZodOptional<z.ZodArray<z.ZodString>>;
    center: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
    radius: z.ZodOptional<z.ZodNumber>;
    name: z.ZodOptional<z.ZodString>;
    color: z.ZodOptional<z.ZodString>;
    alpha: z.ZodOptional<z.ZodNumber>;
    kind: z.ZodOptional<z.ZodEnum<{
        country: "country";
        faction: "faction";
    }>>;
}, z.core.$strict>], "op">;
export type WorldMapChange = z.infer<typeof WorldMapChangeSchema>;
export type ParsedWorldMapChanges = {
    ok: true;
    changes: WorldMapChange[];
} | {
    ok: false;
    message: string;
};
/** Reads what an agent sent; the message names the first thing wrong, with its place in the list. */
export declare function parseWorldMapChanges(raw: unknown): ParsedWorldMapChanges;
/** What the library knows about a place: its names by language, or nothing when the id is not a library place. */
export type WorldMapPlaceLookup = (id: string) => {
    names: Record<string, string>;
} | undefined;
export interface AppliedWorldMapChange {
    /** The change's number in the list, from 1. */
    index: number;
    /** What it did, or why it was left out. */
    text: string;
    applied: boolean;
}
/**
 * Applies the changes in order to a map. A change that cannot be made (an unknown place, a spot at sea, a place that already
 * has one) is left out and says why; the rest still apply. `language` is the map's own language, for a label's text.
 */
export declare function applyWorldMapChanges(start: WorldMapDoc, changes: readonly WorldMapChange[], lookup: WorldMapPlaceLookup, language?: string): {
    doc: WorldMapDoc;
    results: AppliedWorldMapChange[];
};
