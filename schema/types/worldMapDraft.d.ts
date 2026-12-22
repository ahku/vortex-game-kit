import { z } from 'zod';
import { type WorldMapPlaceLookup } from './worldMapChanges';
import { type WorldMapDoc } from './worldMapDoc';
export declare const WORLD_MAP_DRAFT_LIMITS: {
    readonly lands: 30;
    readonly places: 300;
    readonly territories: 60;
    readonly roads: 100;
    readonly scenery: 60;
};
/** The scenery a draft may scatter, each with the width a stamp starts at on a map 7000 wide (as the stamp tool does). */
export declare const WORLD_MAP_DRAFT_SCENERY: Record<string, number>;
export declare const WorldMapDraftPlanSchema: z.ZodObject<{
    name: z.ZodString;
    size: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
    seed: z.ZodOptional<z.ZodNumber>;
    lands: z.ZodArray<z.ZodObject<{
        name: z.ZodOptional<z.ZodString>;
        center: z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>;
        size: z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>;
        shape: z.ZodOptional<z.ZodEnum<{
            compact: "compact";
            ragged: "ragged";
        }>>;
        rotation: z.ZodOptional<z.ZodNumber>;
        biome: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>>;
    places: z.ZodOptional<z.ZodArray<z.ZodObject<{
        place: z.ZodString;
        at: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
        from: z.ZodOptional<z.ZodObject<{
            place: z.ZodString;
            bearing: z.ZodNumber;
            distance: z.ZodNumber;
        }, z.core.$strict>>;
        no_label: z.ZodOptional<z.ZodLiteral<true>>;
    }, z.core.$strict>>>;
    territories: z.ZodOptional<z.ZodArray<z.ZodObject<{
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
    }, z.core.$strict>>>;
    roads: z.ZodOptional<z.ZodArray<z.ZodObject<{
        kind: z.ZodEnum<{
            border: "border";
            trail: "trail";
            road: "road";
            highway: "highway";
            railway: "railway";
            river: "river";
        }>;
        name: z.ZodOptional<z.ZodString>;
        through: z.ZodArray<z.ZodString>;
    }, z.core.$strict>>>;
    scenery: z.ZodOptional<z.ZodArray<z.ZodObject<{
        kind: z.ZodEnum<{
            [x: string]: string;
        }>;
        center: z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>;
        size: z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>;
        density: z.ZodOptional<z.ZodEnum<{
            normal: "normal";
            sparse: "sparse";
            dense: "dense";
        }>>;
    }, z.core.$strict>>>;
}, z.core.$strict>;
export type WorldMapDraftPlan = z.infer<typeof WorldMapDraftPlanSchema>;
export type ParsedWorldMapDraft = {
    ok: true;
    plan: WorldMapDraftPlan;
} | {
    ok: false;
    message: string;
};
/** Reads what an agent sent; the message names the first thing wrong and where. */
export declare function parseWorldMapDraft(raw: unknown): ParsedWorldMapDraft;
export interface WorldMapDraft {
    doc: WorldMapDoc;
    /** What could not be made, each with the reason. */
    notes: string[];
}
/**
 * Builds the map a plan describes. In order: land, scenery, pins, territories, roads, labels. Whatever cannot be made (a
 * territory over sea, a road between islands) is left out with a note, and the rest is built.
 */
export declare function buildWorldMapDraft(plan: WorldMapDraftPlan, lookup: WorldMapPlaceLookup, language?: string): WorldMapDraft;
/** One line for what a plan makes, for the person who reviews it. */
export declare function describeWorldMapDraft(plan: WorldMapDraftPlan): {
    lands: number;
    places: number;
    territories: number;
    roads: number;
    scenery: number;
};
