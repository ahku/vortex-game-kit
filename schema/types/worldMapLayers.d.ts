import { type WorldMapDoc, type WorldMapLabel, type WorldMapPoint } from './worldMapDoc';
/**
 * The layers of a world map as the layer panel lists them, front to back (plan 043): the pins of places, then labels,
 * pictures, stamps (one row per group, never one per stamp), roads and rivers, territories and land. The panel, the stage's
 * selection and the marquee all speak in layer keys (`labels:3`), so one object has one key everywhere. Pure functions:
 * nothing here knows about the browser.
 */
/** Names set in capitals are shown in title case, which blackletter reads better in (as the friend's tool does). */
export declare function worldMapDisplayName(text: string): string;
/** The layers, front to back. */
export declare const WORLD_MAP_LAYERS: readonly ["places", "labels", "pictures", "stamps", "paths", "territories", "land", "sea"];
export type WorldMapLayer = (typeof WORLD_MAP_LAYERS)[number];
export interface WorldMapRect {
    x: number;
    y: number;
    w: number;
    h: number;
}
export declare const worldMapLayerKey: (layer: WorldMapLayer, id: string | number) => string;
export declare function parseWorldMapLayerKey(key: string): {
    layer: WorldMapLayer;
    id: string;
} | null;
/**
 * A stamp is picked either as a whole group (`stamps:3`, what the layer panel lists) or as one stamp of it (`stamps:3.17`,
 * what a click on the map picks). `row` is null for a group.
 */
export declare function parseStampId(id: string): {
    group: number;
    row: number | null;
} | null;
export declare const worldMapStampKey: (group: number, row: number) => string;
export interface WorldMapLayerRow {
    key: string;
    /** What the row says: a name, or what the object is. */
    label: string;
}
/** The rows of one layer, in the order the document keeps them. `placeName` says what a pinned place is called. */
export declare function worldMapLayerRows(doc: WorldMapDoc, layer: WorldMapLayer, placeName?: (id: string) => string, 
/** What a label says in the language the editor shows (its original text when left out). */
labelText?: (label: WorldMapLabel) => string): WorldMapLayerRow[];
/** How many objects a layer holds, counting every stamp (the panel shows it beside the layer's name). */
export declare function worldMapLayerCount(doc: WorldMapDoc, layer: WorldMapLayer): number;
/** The box around one object, in map units, or null when the key names nothing (any more). */
export declare function worldMapObjectBox(doc: WorldMapDoc, key: string): WorldMapRect | null;
/** The territory under a point (the last one drawn when they overlap), or null: what a click in Territory mode picks. */
export declare function worldMapTerritoryAt(doc: WorldMapDoc, point: WorldMapPoint): number | null;
/** A box between two corners, whichever way it was dragged. */
export declare const worldMapRect: (a: WorldMapPoint, b: WorldMapPoint) => WorldMapRect;
/**
 * What a rectangle dragged on the stage picks: the pins inside it, the labels and pictures it touches and the stamps whose
 * middle is inside it (one key each, so a sweep moves, turns or deletes just those), and (in Roads mode) the lines it
 * touches. Land and territories are not picked by a sweep (a sweep over a continent would take the whole world) unless asked for: `land` also picks the pieces of
 * land the sweep has a point of, or lies on (what the stage's Land mode does). Hidden layers are skipped.
 */
export declare function worldMapKeysIn(doc: WorldMapDoc, rect: WorldMapRect, hidden?: ReadonlySet<WorldMapLayer>, options?: {
    land?: boolean;
    pathShown?: (path: WorldMapDoc['paths'][number]) => boolean;
    stampShown?: (row: readonly number[]) => boolean;
}): string[];
/**
 * Deletes the objects the keys name: a pin is taken off the map (the library place stays), a label, picture, path,
 * territory or piece of land is removed, and a stamp row removes its whole group. What pointed at a deleted piece of land
 * or territory is let go rather than left dangling: stamps and paths forget their `parent`, a place forgets its territory.
 */
export declare function removeWorldMapObjects(doc: WorldMapDoc, keys: readonly string[]): WorldMapDoc;
