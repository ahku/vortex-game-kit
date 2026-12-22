import type { WorldMapDoc, WorldMapPoint, WorldMapSeaStroke, WorldMapSeaZone } from './worldMapDoc';
/**
 * The sea of a world map (plan 043): the reference tool's sea settings as pure commands. `worldMapSeaOf` is what the
 * drawing reads, with every default filled in; the rest change `doc.sea` and keep it as small as it can be (a field at its
 * default is left out, and `sea` itself goes when nothing is left), so an untouched map is the same file as before.
 */
export declare const WORLD_MAP_SEA_DEFAULTS: {
    readonly shallow: "#b9b183";
    readonly middle: "#7e9488";
    readonly deep: "#4b6870";
    readonly shelf: 48;
    readonly strength: 0.42;
};
/** The five tinted seas of the friend's world map, which a map with its "The Sundered Sea" label and no `sea` of its own keeps. */
export declare const WORLD_MAP_FRIEND_SEA_ZONES: readonly WorldMapSeaZone[];
/** The sea as it is drawn: every setting filled in. */
export interface WorldMapSeaLook {
    enabled: boolean;
    paperEdge: boolean;
    shallow: string;
    middle: string;
    deep: string;
    shelf: number;
    zones: readonly WorldMapSeaZone[];
    strokes: readonly WorldMapSeaStroke[];
}
/** The sea to draw: the map's own settings over the defaults. A map with none of its own and the Sundered Sea label has the friend's five seas. */
export declare function worldMapSeaOf(doc: Pick<WorldMapDoc, 'sea' | 'labels'>): WorldMapSeaLook;
export interface WorldMapSeaStylePatch {
    enabled?: boolean;
    paperEdge?: boolean;
    shallow?: string;
    middle?: string;
    deep?: string;
    shelf?: number;
}
/** Changes the sea's own settings (on or off, the paper edge, its colors, how wide the shallows are). */
export declare function setWorldMapSeaStyle(doc: WorldMapDoc, patch: WorldMapSeaStylePatch): WorldMapDoc;
/** Adds a region of tinted water with its middle at `center` (map units), and returns its place in the list. */
export declare function addWorldMapSeaZone(doc: WorldMapDoc, center: WorldMapPoint, name: string, 
/** The region's half width and half height in map units (drawn by dragging); a default size when left out. */
half?: readonly [number, number]): {
    doc: WorldMapDoc;
    index: number;
};
export type WorldMapSeaZonePatch = Partial<WorldMapSeaZone>;
/** Changes one region of tinted water; numbers are held to their range. */
export declare function updateWorldMapSeaZone(doc: WorldMapDoc, index: number, patch: WorldMapSeaZonePatch): WorldMapDoc;
/** Takes one region of tinted water away. */
export declare function removeWorldMapSeaZone(doc: WorldMapDoc, index: number): WorldMapDoc;
/** The most points the strokes of a map hold in all, so a long session of painting cannot make the file huge. */
export declare const WORLD_MAP_SEA_STROKE_POINTS = 60000;
/** Adds a brush stroke in the water (`radius` in map units). The oldest strokes go when there are too many points. */
export declare function paintWorldMapSea(doc: WorldMapDoc, mode: WorldMapSeaStroke['mode'], points: readonly WorldMapPoint[], radius: number, strength?: number): WorldMapDoc;
/** Takes every brush stroke away. */
export declare function clearWorldMapSeaStrokes(doc: WorldMapDoc): WorldMapDoc;
