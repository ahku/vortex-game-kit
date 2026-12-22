import type { WorldMapDoc, WorldMapPoint } from './worldMapDoc';
/**
 * A compact reading of a world map for an agent (plan 046, Phase 1): where things are and how big they are, in map units
 * and as shares of the map, without the outlines themselves. Pure and small: no browser, no storage.
 */
/** How many of each kind a summary lists before it says "and N more" (`more`). */
export declare const WORLD_MAP_SUMMARY_LIMIT = 150;
export type WorldMapBox = [x0: number, y0: number, x1: number, y1: number];
export interface WorldMapSummary {
    /** The map's size in map units. One unit has no real-world length: sizes and distances are relative. */
    size: {
        w: number;
        h: number;
    };
    land: {
        id: number;
        name?: string;
        biome?: string;
        box: WorldMapBox;
        /** The share of the whole map it covers, in percent (lakes and inner seas taken out). */
        share: number;
    }[];
    territories: {
        id: number;
        kind: 'country' | 'faction';
        name?: string;
        color?: string;
        /** The library place this territory is the area of. */
        place?: string;
        box: WorldMapBox;
        share: number;
        /** Placed library places whose point lies inside it. */
        contains: string[];
    }[];
    /** Library places with a spot on this map. */
    places: {
        id: string;
        point?: WorldMapPoint;
        /** A river or similar: where the line starts and ends. */
        line?: [WorldMapPoint, WorldMapPoint];
        /** The territory that is its area. */
        territory?: number;
        /** The territories its point lies in, and the land under it. */
        inside?: number[];
        on_land?: number;
    }[];
    labels: {
        id: number;
        text: string;
        at: WorldMapPoint;
        place?: string;
        region?: true;
        level?: number;
        from?: number;
        names?: Record<string, string>;
    }[];
    roads: {
        id: number;
        kind: string;
        name?: string;
        from: WorldMapPoint;
        to: WorldMapPoint;
        /** Length along the line, in map units. */
        length: number;
        /** The placed place nearest each end, when one is close. */
        near_from?: string;
        near_to?: string;
    }[];
    /** Stamps (trees, mountains, houses) by kind, layer and biome: how many, and where they lie. */
    stamps: {
        kind: string;
        layer: string;
        biome?: string;
        count: number;
        box: WorldMapBox;
    }[];
    pictures: number;
    /** How many items were left out of a list above, by list name; absent when nothing was. */
    more?: Record<string, number>;
}
/** Reads a map document into a summary an agent can reason about (see `WorldMapSummary`). */
export declare function worldMapSummary(doc: WorldMapDoc): WorldMapSummary;
