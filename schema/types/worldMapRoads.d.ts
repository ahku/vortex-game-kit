import type { WorldMapDoc, WorldMapPath, WorldMapPoint } from './worldMapDoc';
/**
 * Road types (plan 043): the look and the visibility that every line of a kind shares, so ten trails are ten trails however
 * they were drawn. A line's own width, smoothness or visibility overrides its type; a map's `roadTypes` overrides the
 * defaults below. Pure: no browser.
 */
/** The kinds the line tool draws, in the order of its buttons. Lakes are drawn by another tool and have no type. */
export declare const WORLD_MAP_LINE_TYPES: readonly ["trail", "road", "highway", "railway", "river", "border"];
export type WorldMapLineType = (typeof WORLD_MAP_LINE_TYPES)[number];
export type WorldMapRoadStyle = {
    /** Line width in map units. */
    width: number;
    /** The zoom it shows from (screen pixels for one map unit); 0 always shows (see `worldMapPathShown`). */
    from: number;
    /** Drawn as dashes (a road, a trail, a border), else solid. A railway is drawn with sleepers instead. */
    dash: boolean;
    /** 0 keeps the corners, 1 is the smoothest curve through the points. */
    smooth: number;
    color?: string;
};
export declare const WORLD_MAP_ROAD_DEFAULTS: Record<WorldMapLineType, WorldMapRoadStyle>;
/** What a kind of line looks like on this map: the map's own setting over the default. A kind with no type (a lake) is plain. */
export declare function worldMapRoadStyle(doc: Pick<WorldMapDoc, 'roadTypes'>, kind: string): WorldMapRoadStyle;
/** A line as drawn: its own width, smoothness and visibility where it has them, else its type's. */
export declare function worldMapPathStyle(doc: Pick<WorldMapDoc, 'roadTypes'>, path: Pick<WorldMapPath, 'kind' | 'width' | 'from' | 'level' | 'smooth' | 'color'>): WorldMapRoadStyle;
/** Changes what a kind of line looks like on this map; `null` for a field goes back to the default. */
export declare function setWorldMapRoadType(doc: WorldMapDoc, kind: WorldMapLineType, patch: {
    width?: number | null;
    from?: number | null;
    dash?: boolean | null;
    smooth?: number | null;
    color?: string | null;
}): WorldMapDoc;
/**
 * Keeps the points that give a line its shape: Ramer-Douglas-Peucker, so a dragged line of hundreds of samples becomes a
 * few. `tolerance` is how far (map units) the simpler line may stray.
 */
export declare function worldMapSimplifyLine(points: readonly WorldMapPoint[], tolerance: number): WorldMapPoint[];
/**
 * The SVG path of a line through its points: straight where `smooth` is 0, else a Catmull-Rom curve (drawn as cubic
 * segments) that passes through every point, the more bent the higher `smooth` is. `closed` joins the end to the start.
 */
export declare function worldMapLinePath(points: readonly WorldMapPoint[], smooth: number, closed?: boolean): string;
