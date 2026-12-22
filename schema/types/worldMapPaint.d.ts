import { type MultiPolygon } from 'polygon-clipping';
import type { WorldMapDoc, WorldMapPoint, WorldMapTerritory } from './worldMapDoc';
import { type WorldMapLineType } from './worldMapRoads';
/** The area a brush of `radius` covers along a stroke: a circle at every point and a strip between each pair. */
export declare function worldMapStrokeShape(stroke: readonly WorldMapPoint[], radius: number): MultiPolygon;
/**
 * Paints land along the stroke: the brush's area is added to the land it touches (which joins into one piece, keeping the
 * first one's name and ground) or, over open sea, becomes a new piece of land. Kept inside the map. A stroke the library
 * cannot work on (a rare self-crossing it gives up on) changes nothing.
 */
export declare function paintWorldMapLand(doc: WorldMapDoc, stroke: readonly WorldMapPoint[], radius: number): WorldMapDoc;
/** Adds the drawn outline (three or more corners, the last joined to the first) to the land, as a brush stroke would. */
export declare function paintWorldMapPolygon(doc: WorldMapDoc, corners: readonly WorldMapPoint[]): WorldMapDoc;
/** Cuts the drawn outline out of the land, as an erasing stroke would. */
export declare function eraseWorldMapPolygon(doc: WorldMapDoc, corners: readonly WorldMapPoint[]): WorldMapDoc;
/**
 * Cuts the brush's area out of the land it touches: land is split where the cut crosses it, gets holes for lakes and bays,
 * and is removed where nothing is left (what stood on it is let go, as when land is deleted).
 */
export declare function eraseWorldMapLand(doc: WorldMapDoc, stroke: readonly WorldMapPoint[], radius: number): WorldMapDoc;
/** What `addWorldMapPath` can draw (the road types of `worldMapRoads`). */
export declare const WORLD_MAP_LINE_KINDS: readonly ["trail", "road", "highway", "railway", "river", "border"];
export type WorldMapLineKind = WorldMapLineType;
/**
 * Adds a road, a river or a border through the clicked points; returns the new document and the path's key. The points are
 * kept as given (the renderer smooths them as the line's type says); a width is stored only when one is given, else the
 * line follows its type's.
 */
export declare function addWorldMapPath(doc: WorldMapDoc, kind: WorldMapLineKind, clicked: readonly WorldMapPoint[], width?: number): {
    doc: WorldMapDoc;
    key: string;
} | null;
/** Moves one point of a ring, keeping it inside the map. */
export declare function moveWorldMapLandPoint(doc: WorldMapDoc, id: number, ring: number, index: number, to: WorldMapPoint): WorldMapDoc;
/** Adds a point so that it becomes point `index` of the ring (the ones from there on move up one). */
export declare function insertWorldMapLandPoint(doc: WorldMapDoc, id: number, ring: number, index: number, at: WorldMapPoint): WorldMapDoc;
/** Takes a point away; a ring keeps at least three (a hole with fewer is dropped, an outline is left alone). */
export declare function removeWorldMapLandPoint(doc: WorldMapDoc, id: number, ring: number, index: number): WorldMapDoc;
export declare function moveWorldMapPathPoint(doc: WorldMapDoc, id: number, index: number, to: WorldMapPoint): WorldMapDoc;
/** Adds a point so that it becomes point `index` of the line. */
export declare function insertWorldMapPathPoint(doc: WorldMapDoc, id: number, index: number, at: WorldMapPoint): WorldMapDoc;
/** Takes a point away; a line keeps at least two. */
export declare function removeWorldMapPathPoint(doc: WorldMapDoc, id: number, index: number): WorldMapDoc;
/** A land piece as it is visible: its holes and every later (front) land shape are cut out. */
export declare function worldMapVisibleLand(doc: WorldMapDoc, id: number): MultiPolygon;
/** Claim (or erase) the visible land piece under one click, without tracing its coast or internal borders. */
export declare function fillWorldMapTerritory(doc: WorldMapDoc, place: string, point: WorldMapPoint, erase?: boolean, keepOthers?: boolean): WorldMapDoc;
/**
 * Adds (or, with `erase`, takes away) the area inside an outline of corners to a place's territory. The area added is
 * clipped to the land, and every other territory gives way where it falls, so territories never overlap and never lie on
 * sea. The first outline for a place makes its territory and links it (`placements[place].territory`); a territory with
 * nothing left is removed and unlinked.
 */
export declare function paintWorldMapTerritory(doc: WorldMapDoc, place: string, outline: readonly WorldMapPoint[], erase: boolean, 
/** Leave the other territories' ground alone: only what no other territory holds is painted. */
keepOthers?: boolean, 
/** Restrict to one visible land piece; `auto` follows the first corner on land, falling back to the biggest overlap. */
landId?: number | 'auto'): WorldMapDoc;
/**
 * Fits every territory to the rules the brush keeps: nothing on sea, nothing laid over another territory (the one made first
 * keeps the ground, as in the reference tool). Territories with nothing left are removed and unlinked. `changed` counts the
 * territories that were cut, so a map that already fits reports 0 and the same document comes back.
 */
export declare function repairWorldMapTerritories(doc: WorldMapDoc): {
    doc: WorldMapDoc;
    changed: number;
};
/** What a territory looks like: a name of its own, country or faction, its color and how strongly it tints the land. `null` lets go. */
export declare function updateWorldMapTerritory(doc: WorldMapDoc, id: number, patch: {
    name?: string | null;
    kind?: WorldMapTerritory['kind'];
    color?: string | null;
    alpha?: number | null;
}): WorldMapDoc;
