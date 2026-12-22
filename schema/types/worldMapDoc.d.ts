import { z } from 'zod';
/**
 * The World map document (plan 043): the drawing of a world, kept as a file (an asset). It holds shapes and where places
 * sit, never what a place is: a place is a record in the library, and a map only says where it is drawn. Deleting a map
 * never deletes a place or a link from a scene.
 *
 * Coordinates are in map units, from the top left. The reference tool draws a small world 7000 wide and a big one
 * 70000; the document does not care. Stamps are kept in groups of plain number rows, because a world has thousands.
 */
export declare const WORLD_MAP_FORMAT: "vortex-worldmap";
export declare const WORLD_MAP_VERSION: 1;
/** The most a map may hold, so a broken import cannot make a file nobody can open. */
export declare const MAX_WORLD_MAP_POINTS = 2000000;
export declare const WorldMapPointSchema: z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>;
export type WorldMapPoint = z.infer<typeof WorldMapPointSchema>;
/** A closed outline: three points or more, the last not repeated. */
export declare const WorldMapRingSchema: z.ZodArray<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
export type WorldMapRing = z.infer<typeof WorldMapRingSchema>;
/** A piece of land: an outline, with holes for lakes and inner seas. `biome` picks how the ground is shaded. */
export declare const WorldMapLandSchema: z.ZodObject<{
    id: z.ZodNumber;
    name: z.ZodOptional<z.ZodString>;
    color: z.ZodOptional<z.ZodString>;
    biome: z.ZodOptional<z.ZodString>;
    alpha: z.ZodOptional<z.ZodNumber>;
    points: z.ZodArray<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
    holes: z.ZodOptional<z.ZodArray<z.ZodArray<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>>>;
}, z.core.$strict>;
export type WorldMapLand = z.infer<typeof WorldMapLandSchema>;
/** A country or a faction: one or more polygons (each an outline followed by its holes), kept apart from every other territory. */
export declare const WorldMapTerritorySchema: z.ZodObject<{
    id: z.ZodNumber;
    kind: z.ZodEnum<{
        country: "country";
        faction: "faction";
    }>;
    name: z.ZodOptional<z.ZodString>;
    color: z.ZodOptional<z.ZodString>;
    alpha: z.ZodOptional<z.ZodNumber>;
    parts: z.ZodArray<z.ZodArray<z.ZodArray<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>>>;
    place: z.ZodOptional<z.ZodString>;
}, z.core.$strict>;
export type WorldMapTerritory = z.infer<typeof WorldMapTerritorySchema>;
/** A river, a road or a lake: a line with a width. `parent` is the land it was drawn on, when it has one. */
export declare const WorldMapPathSchema: z.ZodObject<{
    id: z.ZodNumber;
    kind: z.ZodString;
    name: z.ZodOptional<z.ZodString>;
    width: z.ZodOptional<z.ZodNumber>;
    color: z.ZodOptional<z.ZodString>;
    parent: z.ZodOptional<z.ZodNumber>;
    from: z.ZodOptional<z.ZodNumber>;
    level: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>, z.ZodLiteral<3>, z.ZodLiteral<4>]>>;
    smooth: z.ZodOptional<z.ZodNumber>;
    points: z.ZodArray<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
}, z.core.$strict>;
export type WorldMapPath = z.infer<typeof WorldMapPathSchema>;
/** What this map changes about the look of a kind of line (width, visibility level, dashes, smoothness, color); see `worldMapRoadStyle`. */
export declare const WorldMapRoadTypeSchema: z.ZodObject<{
    width: z.ZodOptional<z.ZodNumber>;
    from: z.ZodOptional<z.ZodNumber>;
    level: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>, z.ZodLiteral<3>, z.ZodLiteral<4>]>>;
    dash: z.ZodOptional<z.ZodBoolean>;
    smooth: z.ZodOptional<z.ZodNumber>;
    color: z.ZodOptional<z.ZodString>;
}, z.core.$strict>;
export type WorldMapRoadType = z.infer<typeof WorldMapRoadTypeSchema>;
/**
 * How a stamp is drawn over its art: opacity, brightness, contrast and saturation (percent, 100 for as drawn) and a tint (a
 * color mixed in at `tintStrength` percent). The names and ranges are those of the game layer editor's picture adjustments.
 * A field left out is the default, and a look with nothing in it is not kept.
 */
export declare const WorldMapLookSchema: z.ZodObject<{
    opacity: z.ZodOptional<z.ZodNumber>;
    brightness: z.ZodOptional<z.ZodNumber>;
    contrast: z.ZodOptional<z.ZodNumber>;
    saturation: z.ZodOptional<z.ZodNumber>;
    tint: z.ZodOptional<z.ZodString>;
    tintEnabled: z.ZodOptional<z.ZodLiteral<false>>;
    tintStrength: z.ZodOptional<z.ZodNumber>;
    from: z.ZodOptional<z.ZodNumber>;
}, z.core.$strict>;
export type WorldMapLook = z.infer<typeof WorldMapLookSchema>;
/**
 * Stamps of one kind and layer, as rows of `[x, y, width, height, rotation, seed, parent]`, where `x` and `y` are the top
 * left corner of the stamp's box (as for labels and pictures). `seed` picks the variant
 * the art is drawn with, and `parent` is the land the stamp sits on (0 for none). A row may carry an eighth number: its look,
 * as one more than its place in the map's `looks` (a stamp without one has seven numbers, so older maps stay as they are).
 * One group is one row in the layer panel.
 */
export declare const WORLD_MAP_STAMP_ROW = 7;
/** The row's look (the eighth number), and its lock (the ninth: 1 for a stamp that cannot be moved, turned, resized or deleted). */
export declare const WORLD_MAP_STAMP_ROW_WITH_LOOK = 8;
export declare const WORLD_MAP_STAMP_ROW_WITH_LOCK = 9;
/** The longest a stamp row may be: the seven numbers, a look (0 for none) and a lock. */
export declare const WorldMapStampGroupSchema: z.ZodObject<{
    kind: z.ZodString;
    layer: z.ZodString;
    biome: z.ZodOptional<z.ZodString>;
    rows: z.ZodArray<z.ZodArray<z.ZodNumber>>;
}, z.core.$strict>;
export type WorldMapStampGroup = z.infer<typeof WorldMapStampGroupSchema>;
/** The letterings a label can have, as the reference tool offers them; blackletter (`medieval`) when a label names none. */
export declare const WORLD_MAP_LABEL_FAMILIES: readonly ["medieval", "gothic", "vampire", "royal", "classic"];
export type WorldMapLabelFamily = (typeof WORLD_MAP_LABEL_FAMILIES)[number];
/** How far in a label shows, from 1 (always) to 4 (only when zoomed well in); see `worldMapLabelVisibility`. */
export declare const WORLD_MAP_LABEL_LEVELS: readonly [1, 2, 3, 4];
export type WorldMapLabelLevel = (typeof WORLD_MAP_LABEL_LEVELS)[number];
/** Text drawn on the map. `region` marks a large, spaced-out label for a region or a sea. */
export declare const WorldMapLabelSchema: z.ZodObject<{
    id: z.ZodNumber;
    text: z.ZodString;
    x: z.ZodNumber;
    y: z.ZodNumber;
    w: z.ZodNumber;
    h: z.ZodNumber;
    font: z.ZodNumber;
    rotation: z.ZodOptional<z.ZodNumber>;
    color: z.ZodOptional<z.ZodString>;
    italic: z.ZodOptional<z.ZodLiteral<true>>;
    region: z.ZodOptional<z.ZodLiteral<true>>;
    family: z.ZodOptional<z.ZodEnum<{
        medieval: "medieval";
        gothic: "gothic";
        vampire: "vampire";
        royal: "royal";
        classic: "classic";
    }>>;
    level: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>, z.ZodLiteral<3>, z.ZodLiteral<4>]>>;
    from: z.ZodOptional<z.ZodNumber>;
    place: z.ZodOptional<z.ZodString>;
    names: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
}, z.core.$strict>;
export type WorldMapLabel = z.infer<typeof WorldMapLabelSchema>;
/** A picture placed on the map (a compass, a sun and moon). `src` is a file in the library; empty until it is uploaded. */
export declare const WorldMapPictureSchema: z.ZodObject<{
    id: z.ZodNumber;
    kind: z.ZodOptional<z.ZodString>;
    src: z.ZodUnion<readonly [z.ZodLiteral<"">, z.ZodUnion<readonly [z.ZodString, z.ZodString]>]>;
    x: z.ZodNumber;
    y: z.ZodNumber;
    w: z.ZodNumber;
    h: z.ZodNumber;
    rotation: z.ZodOptional<z.ZodNumber>;
}, z.core.$strict>;
export type WorldMapPicture = z.infer<typeof WorldMapPictureSchema>;
/** Where a library place is drawn on this map: a point (a city), a line (a river), and the territory that is its area. */
export declare const WorldMapPlacementSchema: z.ZodObject<{
    point: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
    line: z.ZodOptional<z.ZodArray<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>>;
    territory: z.ZodOptional<z.ZodNumber>;
}, z.core.$strict>;
export type WorldMapPlacement = z.infer<typeof WorldMapPlacementSchema>;
export declare const WorldMapStyleSchema: z.ZodObject<{
    theme: z.ZodDefault<z.ZodString>;
    aged: z.ZodDefault<z.ZodBoolean>;
    frame: z.ZodDefault<z.ZodBoolean>;
    corners: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strict>;
export type WorldMapStyle = z.infer<typeof WorldMapStyleSchema>;
/** A picture of the map's own, stamped like a built-in kind: its key (`my-1`) is the `kind` of the stamp groups that use it. */
export declare const WorldMapStampImageSchema: z.ZodObject<{
    name: z.ZodString;
    src: z.ZodUnion<readonly [z.ZodString, z.ZodString]>;
    crop: z.ZodOptional<z.ZodObject<{
        x: z.ZodNumber;
        y: z.ZodNumber;
        w: z.ZodNumber;
        h: z.ZodNumber;
    }, z.core.$strict>>;
}, z.core.$strict>;
export type WorldMapStampImage = z.infer<typeof WorldMapStampImageSchema>;
export declare const WORLD_MAP_IMAGE_KIND: RegExp;
/**
 * A named patch of tinted water: an ellipse (middle `x`, `y` and half-sizes `rx`, `ry`, as fractions of the map's width and
 * height) that washes `color` into the sea, `strength` strong (0.05 to 0.8), fading out toward its edge.
 */
export declare const WorldMapSeaZoneSchema: z.ZodObject<{
    name: z.ZodString;
    x: z.ZodNumber;
    y: z.ZodNumber;
    rx: z.ZodNumber;
    ry: z.ZodNumber;
    color: z.ZodString;
    strength: z.ZodNumber;
}, z.core.$strict>;
export type WorldMapSeaZone = z.infer<typeof WorldMapSeaZoneSchema>;
/** A brush stroke in the water: `deep` darkens it, `light` brightens it, `erase` takes earlier strokes away. */
export declare const WorldMapSeaStrokeSchema: z.ZodObject<{
    mode: z.ZodEnum<{
        light: "light";
        deep: "deep";
        erase: "erase";
    }>;
    radius: z.ZodNumber;
    strength: z.ZodOptional<z.ZodNumber>;
    points: z.ZodArray<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
}, z.core.$strict>;
export type WorldMapSeaStroke = z.infer<typeof WorldMapSeaStrokeSchema>;
/**
 * How the sea is drawn (the reference tool's "sea" settings). Everything is optional and a field left out is the default: on,
 * the paper edge faded, its three colors (shallow water, open sea, deep sea), a shelf width of 48, and no regions or strokes.
 * A map with no `sea` at all keeps the look it always had (see `worldMapSeaOf`).
 */
export declare const WorldMapSeaSchema: z.ZodObject<{
    enabled: z.ZodOptional<z.ZodLiteral<false>>;
    paperEdge: z.ZodOptional<z.ZodLiteral<false>>;
    shallow: z.ZodOptional<z.ZodString>;
    middle: z.ZodOptional<z.ZodString>;
    deep: z.ZodOptional<z.ZodString>;
    shelf: z.ZodOptional<z.ZodNumber>;
    zones: z.ZodOptional<z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        x: z.ZodNumber;
        y: z.ZodNumber;
        rx: z.ZodNumber;
        ry: z.ZodNumber;
        color: z.ZodString;
        strength: z.ZodNumber;
    }, z.core.$strict>>>;
    strokes: z.ZodOptional<z.ZodArray<z.ZodObject<{
        mode: z.ZodEnum<{
            light: "light";
            deep: "deep";
            erase: "erase";
        }>;
        radius: z.ZodNumber;
        strength: z.ZodOptional<z.ZodNumber>;
        points: z.ZodArray<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
    }, z.core.$strict>>>;
}, z.core.$strict>;
export type WorldMapSea = z.infer<typeof WorldMapSeaSchema>;
export declare const WorldMapDocSchema: z.ZodObject<{
    format: z.ZodLiteral<"vortex-worldmap">;
    version: z.ZodLiteral<1>;
    size: z.ZodObject<{
        w: z.ZodNumber;
        h: z.ZodNumber;
    }, z.core.$strict>;
    style: z.ZodObject<{
        theme: z.ZodDefault<z.ZodString>;
        aged: z.ZodDefault<z.ZodBoolean>;
        frame: z.ZodDefault<z.ZodBoolean>;
        corners: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strict>;
    land: z.ZodArray<z.ZodObject<{
        id: z.ZodNumber;
        name: z.ZodOptional<z.ZodString>;
        color: z.ZodOptional<z.ZodString>;
        biome: z.ZodOptional<z.ZodString>;
        alpha: z.ZodOptional<z.ZodNumber>;
        points: z.ZodArray<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
        holes: z.ZodOptional<z.ZodArray<z.ZodArray<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>>>;
    }, z.core.$strict>>;
    territories: z.ZodArray<z.ZodObject<{
        id: z.ZodNumber;
        kind: z.ZodEnum<{
            country: "country";
            faction: "faction";
        }>;
        name: z.ZodOptional<z.ZodString>;
        color: z.ZodOptional<z.ZodString>;
        alpha: z.ZodOptional<z.ZodNumber>;
        parts: z.ZodArray<z.ZodArray<z.ZodArray<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>>>;
        place: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>>;
    paths: z.ZodArray<z.ZodObject<{
        id: z.ZodNumber;
        kind: z.ZodString;
        name: z.ZodOptional<z.ZodString>;
        width: z.ZodOptional<z.ZodNumber>;
        color: z.ZodOptional<z.ZodString>;
        parent: z.ZodOptional<z.ZodNumber>;
        from: z.ZodOptional<z.ZodNumber>;
        level: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>, z.ZodLiteral<3>, z.ZodLiteral<4>]>>;
        smooth: z.ZodOptional<z.ZodNumber>;
        points: z.ZodArray<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
    }, z.core.$strict>>;
    stamps: z.ZodArray<z.ZodObject<{
        kind: z.ZodString;
        layer: z.ZodString;
        biome: z.ZodOptional<z.ZodString>;
        rows: z.ZodArray<z.ZodArray<z.ZodNumber>>;
    }, z.core.$strict>>;
    labels: z.ZodArray<z.ZodObject<{
        id: z.ZodNumber;
        text: z.ZodString;
        x: z.ZodNumber;
        y: z.ZodNumber;
        w: z.ZodNumber;
        h: z.ZodNumber;
        font: z.ZodNumber;
        rotation: z.ZodOptional<z.ZodNumber>;
        color: z.ZodOptional<z.ZodString>;
        italic: z.ZodOptional<z.ZodLiteral<true>>;
        region: z.ZodOptional<z.ZodLiteral<true>>;
        family: z.ZodOptional<z.ZodEnum<{
            medieval: "medieval";
            gothic: "gothic";
            vampire: "vampire";
            royal: "royal";
            classic: "classic";
        }>>;
        level: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>, z.ZodLiteral<3>, z.ZodLiteral<4>]>>;
        from: z.ZodOptional<z.ZodNumber>;
        place: z.ZodOptional<z.ZodString>;
        names: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
    }, z.core.$strict>>;
    pictures: z.ZodArray<z.ZodObject<{
        id: z.ZodNumber;
        kind: z.ZodOptional<z.ZodString>;
        src: z.ZodUnion<readonly [z.ZodLiteral<"">, z.ZodUnion<readonly [z.ZodString, z.ZodString]>]>;
        x: z.ZodNumber;
        y: z.ZodNumber;
        w: z.ZodNumber;
        h: z.ZodNumber;
        rotation: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>>;
    stampImages: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
        name: z.ZodString;
        src: z.ZodUnion<readonly [z.ZodString, z.ZodString]>;
        crop: z.ZodOptional<z.ZodObject<{
            x: z.ZodNumber;
            y: z.ZodNumber;
            w: z.ZodNumber;
            h: z.ZodNumber;
        }, z.core.$strict>>;
    }, z.core.$strict>>>;
    looks: z.ZodOptional<z.ZodArray<z.ZodObject<{
        opacity: z.ZodOptional<z.ZodNumber>;
        brightness: z.ZodOptional<z.ZodNumber>;
        contrast: z.ZodOptional<z.ZodNumber>;
        saturation: z.ZodOptional<z.ZodNumber>;
        tint: z.ZodOptional<z.ZodString>;
        tintEnabled: z.ZodOptional<z.ZodLiteral<false>>;
        tintStrength: z.ZodOptional<z.ZodNumber>;
        from: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>>>;
    sea: z.ZodOptional<z.ZodObject<{
        enabled: z.ZodOptional<z.ZodLiteral<false>>;
        paperEdge: z.ZodOptional<z.ZodLiteral<false>>;
        shallow: z.ZodOptional<z.ZodString>;
        middle: z.ZodOptional<z.ZodString>;
        deep: z.ZodOptional<z.ZodString>;
        shelf: z.ZodOptional<z.ZodNumber>;
        zones: z.ZodOptional<z.ZodArray<z.ZodObject<{
            name: z.ZodString;
            x: z.ZodNumber;
            y: z.ZodNumber;
            rx: z.ZodNumber;
            ry: z.ZodNumber;
            color: z.ZodString;
            strength: z.ZodNumber;
        }, z.core.$strict>>>;
        strokes: z.ZodOptional<z.ZodArray<z.ZodObject<{
            mode: z.ZodEnum<{
                light: "light";
                deep: "deep";
                erase: "erase";
            }>;
            radius: z.ZodNumber;
            strength: z.ZodOptional<z.ZodNumber>;
            points: z.ZodArray<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
        }, z.core.$strict>>>;
    }, z.core.$strict>>;
    roadTypes: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
        width: z.ZodOptional<z.ZodNumber>;
        from: z.ZodOptional<z.ZodNumber>;
        level: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>, z.ZodLiteral<3>, z.ZodLiteral<4>]>>;
        dash: z.ZodOptional<z.ZodBoolean>;
        smooth: z.ZodOptional<z.ZodNumber>;
        color: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>>>;
    placements: z.ZodRecord<z.ZodString, z.ZodObject<{
        point: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
        line: z.ZodOptional<z.ZodArray<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>>;
        territory: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>>;
}, z.core.$strict>;
export type WorldMapDoc = z.infer<typeof WorldMapDocSchema>;
/** A new, empty map. */
export declare function emptyWorldMap(w?: number, h?: number): WorldMapDoc;
/** How many points a map holds in all, for the size check. */
export declare function worldMapPointCount(doc: WorldMapDoc): number;
/** The library place ids a map draws, for "used on N maps" and delete warnings. */
export declare function worldMapPlaceIds(doc: WorldMapDoc): string[];
/** The asset references a map uses (its pictures and its own stamp pictures), for the reference index and for sharing. */
export declare function worldMapAssetRefs(doc: WorldMapDoc): string[];
/** Where a map keeps a place's pin, or null when it has none. */
export declare function placePoint(doc: WorldMapDoc, placeId: string): WorldMapPoint | null;
/**
 * Pins a place at a point in map units, keeping any line or territory it already has here. The point is rounded to 0.1 and
 * kept inside the map. Returns a new document; the one given is not changed.
 */
export declare function setPlacePoint(doc: WorldMapDoc, placeId: string, point: WorldMapPoint): WorldMapDoc;
/**
 * Takes a place's pin off the map. A place with a line or an area here keeps those; one with nothing left is no longer
 * on the map. Returns a new document.
 */
export declare function removePlacePoint(doc: WorldMapDoc, placeId: string): WorldMapDoc;
/** Takes several places' pins off the map in one step. Returns the same document when none of them had a pin. */
export declare function removePlacePoints(doc: WorldMapDoc, placeIds: readonly string[]): WorldMapDoc;
/** Moves several pins by the same amount, each kept inside the map. Places without a pin here are left out. */
export declare function movePlacePoints(doc: WorldMapDoc, placeIds: readonly string[], dx: number, dy: number): WorldMapDoc;
