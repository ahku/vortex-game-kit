import type { WorldMapDoc, WorldMapPoint } from './worldMapDoc';
/**
 * Routing for the line tool (plan 043): a road, trail, highway or railway finds its own way between two points over a cost map
 * made from the map itself. Water and lakes cannot be crossed; mountains, hills, forests and rivers cost more (a railway
 * minds them most, a trail least), so a route goes around a range when it can and takes the cheapest crossing when it must.
 * Existing lines of the same family are cheap to follow, so new ones join them. Pure: no browser.
 */
export declare const WORLD_MAP_ROUTE_KINDS: readonly ["trail", "road", "highway", "railway"];
export type WorldMapRouteKind = (typeof WORLD_MAP_ROUTE_KINDS)[number];
export declare const isWorldMapRouteKind: (kind: string) => kind is WorldMapRouteKind;
/**
 * The way a road of this kind would take from one point to another: the points to draw through (the ends exactly as given),
 * or `null` when there is none (an end in open sea, or islands apart). Meant for a click or a hover, so it is quick: the cost
 * map is built once for a document and reused.
 */
export declare function worldMapRoute(doc: WorldMapDoc, from: WorldMapPoint, to: WorldMapPoint, kind: WorldMapRouteKind): WorldMapPoint[] | null;
