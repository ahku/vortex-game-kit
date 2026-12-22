import { z } from 'zod';
import { type WorldMapDoc, type WorldMapLabel, type WorldMapLabelFamily, type WorldMapLabelLevel, type WorldMapLook, type WorldMapPoint, type WorldMapStampImage } from './worldMapDoc';
import { type SpriteSheet } from './spriteSheet';
import { type Place } from './place';
import { type WorldMapLayer } from './worldMapLayers';
/** A label's size from its text, as the friend's tool measures blackletter: about 0.82 of the size per letter, 1.6 high. */
export declare function worldMapLabelSize(text: string, font: number): {
    w: number;
    h: number;
};
/**
 * The road, river or border nearest a point, within `reach` of it (counting half its width, its type's unless it has its own;
 * a later drawn one wins a tie). `shown` leaves out the lines that are not drawn at this zoom.
 */
export declare function worldMapPathNear(doc: WorldMapDoc, point: WorldMapPoint, reach: number, shown?: (path: WorldMapDoc['paths'][number]) => boolean): WorldMapDoc['paths'][number] | undefined;
/**
 * The object under a point, front first: labels, then pictures, then stamps (the last drawn first), then roads, rivers and
 * borders, then land. Territories are not hit by a click, only picked in the layer panel. `slack` is how far outside an object still counts,
 * in map units, so a small stamp is easy to catch when the map is zoomed out. Hidden layers are skipped.
 */
export declare function worldMapHit(doc: WorldMapDoc, point: WorldMapPoint, hidden?: ReadonlySet<WorldMapLayer>, slack?: number, paths?: {
    /** How far from a line still picks it (map units); a thin road is hard to hit, so it is more than `slack`. */
    reach?: number;
    shown?: (path: WorldMapDoc['paths'][number]) => boolean;
    /** Whether a stamp row shows at the zoom; one that does not is not hit. */
    stampShown?: (row: readonly number[]) => boolean;
}): string | null;
/**
 * Everything under a point, front first, in the order `worldMapHit` would pick them: labels, pictures, stamps (the last drawn
 * first), the nearest road, river or border, then land. The first is what a plain click picks; the rest are what lies behind it.
 */
export declare function worldMapHitsAt(doc: WorldMapDoc, point: WorldMapPoint, hidden?: ReadonlySet<WorldMapLayer>, slack?: number, paths?: Parameters<typeof worldMapHit>[4]): string[];
/**
 * The key to pick to reach what lies behind the picked one: the next of `hits` (from `worldMapHitsAt`) after it, and the front
 * one again after the last, so repeating cycles through everything under the pointer. A picked stamp group counts as all its
 * stamps (the next one is the first outside it). `null` when the pick is not under the point or nothing else is.
 */
export declare function worldMapHitBehind(hits: readonly string[], picked: string): string | null;
/** What the keys name that can be moved, turned and resized: labels, pictures and stamps (a group is all its stamps). */
export declare function worldMapEditableKeys(keys: readonly string[]): string[];
/** Whether a stamp row is locked (its ninth number is 1): a locked stamp is left alone by every command that changes it. */
export declare function worldMapStampLocked(row: readonly number[]): boolean;
/** The land a point is on, if any (inside its outline and not in one of its holes). */
export declare function worldMapLandAt(doc: WorldMapDoc, point: WorldMapPoint): WorldMapDoc['land'][number] | undefined;
/** The visible (last drawn) land under a point, including holes, for territory fill and clipping. */
export declare function worldMapTopLandAt(doc: WorldMapDoc, point: WorldMapPoint): WorldMapDoc['land'][number] | undefined;
/** The land a point is on, or the one with an outline (or hole) edge within `reach` of it: what a pointer is over or at the edge of. */
export declare function worldMapLandNear(doc: WorldMapDoc, point: WorldMapPoint, reach: number): WorldMapDoc['land'][number] | undefined;
/** Moves labels, pictures and stamps by the same amount, and pins too, when picked; land goes with what is on it. */
export declare function moveWorldMapObjects(doc: WorldMapDoc, keys: readonly string[], dx: number, dy: number): WorldMapDoc;
/** The turn of one object in degrees, or null when the key is not a label, picture or stamp. */
export declare function worldMapRotationOf(doc: WorldMapDoc, key: string): number | null;
/** Sets the turn, in degrees, of each labels, pictures and stamps the keys name (a stamp group turns every stamp in it). */
export declare function setWorldMapRotation(doc: WorldMapDoc, keys: readonly string[], degrees: number): WorldMapDoc;
/**
 * Resizes each label, picture and stamp by `factor` about its own middle (a label's text size follows). With `about`, they
 * are resized as one group instead: each also moves toward or away from that point, so the group keeps its shape. The factor
 * is kept between 0.05 and 20.
 */
export declare function resizeWorldMapObjects(doc: WorldMapDoc, keys: readonly string[], factor: number, about?: WorldMapPoint): WorldMapDoc;
/**
 * Changes a label. When its text or size changes its box is measured again, keeping the same middle, so the outline and
 * the click area still fit the words.
 */
export declare function updateWorldMapLabel(doc: WorldMapDoc, id: number, patch: {
    text?: string;
    font?: number;
    italic?: boolean;
    region?: boolean;
    color?: string | null;
    /** The lettering, or `null` for the default blackletter. */
    family?: WorldMapLabelFamily | null;
    /** How far in it shows (1 always … 4 only well zoomed in), or `null` to let its kind decide. */
    level?: WorldMapLabelLevel | null;
    /** The zoom it shows from (0 always), whatever it overlaps, or `null` to follow its level and kind. */
    from?: number | null;
    /** The library place the label names (a place picked for it), or `null` to let go of it. */
    place?: string | null;
}): WorldMapDoc;
/**
 * Adds a label of its own (a place name in italics) centered on a point, above the others. Returns the new document and the
 * label's key so it can be picked and typed in.
 */
export declare function addWorldMapLabel(doc: WorldMapDoc, center: WorldMapPoint, text: string, font?: number): {
    doc: WorldMapDoc;
    key: string;
};
/** Gives each stamp the keys name (a group: every stamp in it) a new look, by a new variant seed. */
export declare function reseedWorldMapStamps(doc: WorldMapDoc, keys: readonly string[], seed?: () => number): WorldMapDoc;
/**
 * Puts a new stamp of `kind` with its middle at `center`, `width` wide (stamps are drawn in a square box). It joins the
 * group of that kind (one row in the layer panel) or starts one. Returns the new document and the stamp's key, so it
 * can be picked.
 */
export declare function addWorldMapStamp(doc: WorldMapDoc, kind: string, center: WorldMapPoint, width: number, seed?: number): {
    doc: WorldMapDoc;
    key: string;
};
/** How a brush stroke sprays stamps: the width of one, how far from the stroke they may land, and how many per step. */
export type StampBrush = {
    /** A stamp's width, in map units. */
    width: number;
    /** The reach of the brush. */
    radius: number;
    /** The least distance between the middles of two stamps of the kind, so a brush never piles them up. */
    spacing: number;
};
/** How far the pointer must travel between two dabs of the stamp brush: a fraction of its reach, so speed does not matter. */
export declare function worldMapStampStep(brush: Pick<StampBrush, 'radius' | 'width'>): number;
/**
 * Sprays stamps of `kind` along the stroke from `from` to `to`. A dab is made every `worldMapStampStep` of the way; each
 * tries a handful of random places within `radius` and keeps those at least `spacing` from every stamp of the kind already
 * there and from each other (a blue-noise spread: even, never piled up, however slowly or quickly the stroke is drawn). A
 * place is a little larger or smaller than the width and slightly turned (scenery is not turned), with its own variant.
 * Called once for each piece of a stroke, so a stroke is built up as it is drawn. Only the group it adds to is copied.
 */
export declare function scatterWorldMapStamps(doc: WorldMapDoc, kind: string, from: WorldMapPoint, to: WorldMapPoint, brush: StampBrush, rng?: () => number): WorldMapDoc;
/** How many stamps the group `scatterWorldMapStamps` and `addWorldMapStamp` add to for `kind` holds now (0 when there is none). */
export declare function worldMapStampCount(doc: WorldMapDoc, kind: string): number;
/**
 * Puts the stamps added to a kind's group after its first `base` rows in drawing order (lower ones are drawn over higher
 * ones) without touching the stamps that were there: each goes in front of the first old stamp whose foot is lower than its
 * own. The map's existing stamps keep exactly the order they had, so a stroke never changes how they overlap.
 */
export declare function settleWorldMapStamps(doc: WorldMapDoc, kind: string, base: number): WorldMapDoc;
/** Takes away the stamps of `kind` whose middle is within `radius` of `point`; a group left empty goes. */
export declare function eraseWorldMapStamps(doc: WorldMapDoc, kind: string, point: WorldMapPoint, radius: number): WorldMapDoc;
/** Orders the stamps of `kind` by how far down their foot is, so the ones lower on the map are drawn over the ones above. */
export declare function sortWorldMapStamps(doc: WorldMapDoc, kind: string): WorldMapDoc;
/** The smallest and largest side of a map, in map units (pixels of the full-size picture). */
export declare const WORLD_MAP_SIDE: {
    readonly min: 500;
    readonly max: 20000;
};
/**
 * The map's size. What is on it keeps its coordinates, so a bigger map adds room to the right and below, and a smaller one
 * leaves what falls outside in the file, out of sight, until the map is made big enough again. With `edge.left` or
 * `edge.top` (dragging that edge) the paper grows or shrinks on that side, so everything moves by the change and keeps
 * its place on the paper.
 */
export declare function setWorldMapSize(doc: WorldMapDoc, w: number, h: number, edge?: {
    left?: boolean;
    top?: boolean;
}): WorldMapDoc;
/** Everything on the map moved by the same distance (the map's own size is left as it is). */
export declare function shiftWorldMap(doc: WorldMapDoc, dx: number, dy: number): WorldMapDoc;
/** Changes the paper theme, the aged look or the frame; the same doc back when nothing changes. */
export declare function setWorldMapStyle(doc: WorldMapDoc, patch: Partial<WorldMapDoc['style']>): WorldMapDoc;
/** Adds a picture to the map's own stamps; `kind` is what the stamp groups made from it are called. */
export declare function addWorldMapStampImage(doc: WorldMapDoc, image: {
    name: string;
    src: string;
    crop?: WorldMapStampImage['crop'];
}): {
    doc: WorldMapDoc;
    kind: string;
};
/**
 * The cels of a spritesheet or atlas as stamp pictures: each one's name (the atlas slice's, else `<base> <number>`) and its
 * box in the picture's pixels. `width` and `height` are the picture's size.
 */
export declare function worldMapSheetCels(sheet: SpriteSheet, width: number, height: number, base: string): {
    name: string;
    crop: NonNullable<WorldMapStampImage['crop']>;
}[];
/**
 * Adds the cels of a spritesheet or atlas to the map's own stamps, one stamp picture per cel (the same sheet's cels that
 * are already there are left alone, so adding it twice does not double them). Returns the new kinds, in cel order.
 */
export declare function addWorldMapStampSheet(doc: WorldMapDoc, sheet: {
    src: string;
    cels: {
        name: string;
        crop: NonNullable<WorldMapStampImage['crop']>;
    }[];
}): {
    doc: WorldMapDoc;
    kinds: string[];
};
/**
 * A sheet that was set up again in the library: its cels in order take the new boxes and names, so the stamps already on the
 * map keep their places. Cels the sheet gained are added, and cels it lost are removed with their stamps.
 */
export declare function syncWorldMapStampSheet(doc: WorldMapDoc, sheet: {
    src: string;
    cels: {
        name: string;
        crop: NonNullable<WorldMapStampImage['crop']>;
    }[];
}): {
    doc: WorldMapDoc;
    kinds: string[];
};
/** How many stamps on the map are made from one of its own pictures. */
export declare function worldMapStampImageUse(doc: WorldMapDoc, kind: string): number;
/** Takes a picture out of the map's own stamps, and the stamps made from it (one undo step brings both back). */
export declare function removeWorldMapStampImage(doc: WorldMapDoc, kind: string): WorldMapDoc;
/** The language a label's `text` is written in; the other languages' words are in `names`. */
export declare const WORLD_MAP_SOURCE_LANG = "en";
/**
 * What a label says in a language: the name of the place it is linked to (in that language, as the place has it), else its
 * own words in that language, else its original text.
 */
export declare function worldMapLabelText(label: WorldMapLabel, lang: string, places?: readonly Pick<Place, 'id' | 'names'>[]): string;
/** Whether a label has words of its own, or a place's name, in a language (else it falls back to the original text). */
export declare function worldMapLabelHasText(label: WorldMapLabel, lang: string): boolean;
/**
 * Sets what a label says in a language. The original language changes `text`; any other sets that language's words (empty
 * words take them away). Either way the label no longer names a place, since these are its own words.
 */
export declare function setWorldMapLabelText(doc: WorldMapDoc, id: number, text: string, lang: string): WorldMapDoc;
/** The languages a map has words in: the original, and every language a label or a place has a name in. */
export declare function worldMapLanguages(doc: WorldMapDoc, places?: readonly Pick<Place, 'names'>[]): string[];
/** What a look change may name; a field set to `undefined` goes back to its default. */
export type WorldMapLookPatch = {
    [K in keyof WorldMapLook]?: WorldMapLook[K] | undefined;
};
/**
 * A look as it is kept: fields in a fixed order (so two equal looks compare equal as text), numbers held to their range and
 * rounded, defaults left out, and a tint that is switched on left as it is. Empty when nothing differs from how the art is drawn.
 */
export declare function cleanWorldMapLook(look: WorldMapLookPatch): WorldMapLook;
/**
 * How much of anything with a zoom it shows from shows at this zoom, from 0 to 1: stamps, text and lines all fade in the
 * same way, over the last quarter of the way to that zoom, and are whole from there. With no zoom, or none to go by, whole.
 */
export declare function worldMapFadeIn(from: number | undefined, scale?: number): number;
/**
 * How much of a stamp shows at this zoom (screen pixels for one map unit), from 0 to 1: it fades in over the last quarter of
 * the way to its zoom, and is whole from there. A stamp with no zoom, or no zoom given to go by, is whole.
 */
export declare function worldMapStampFade(look: Pick<WorldMapLook, 'from'> | undefined, scale?: number): number;
/** Whether any of a stamp shows at this zoom (what a click or a sweep may catch). */
export declare const worldMapStampShown: (look: Pick<WorldMapLook, "from"> | undefined, scale?: number) => boolean;
/** The look of a stamp row (none when it has seven numbers, or the look it names is gone). */
export declare function worldMapStampLook(doc: Pick<WorldMapDoc, 'looks'>, row: readonly number[]): WorldMapLook | undefined;
/**
 * The looks of the stamps the keys name, one for each different look (`{}` for stamps drawn as they are), so a field can tell
 * whether they agree. A stamp key names one stamp and a group key all its stamps.
 */
export declare function worldMapLooksOf(doc: WorldMapDoc, keys: readonly string[]): WorldMapLook[];
/**
 * Changes the look of each stamp the keys name (a group: every stamp in it) by `patch`, leaving the fields it does not
 * mention as they are. Looks are kept once each in `doc.looks`, and one no stamp uses any more is dropped.
 */
export declare function setWorldMapLook(doc: WorldMapDoc, keys: readonly string[], patch: WorldMapLookPatch): WorldMapDoc;
/** Where to take what is picked in the drawing order: to the very top or bottom, or one step up or down. */
export type WorldMapOrder = 'front' | 'forward' | 'backward' | 'back';
/**
 * Takes the picked labels, pictures and stamps to the front or the back of the drawing, or one step up or down. Each kind is
 * ordered among its own (labels are above pictures, and pictures above stamps, whatever the order). Stamps are drawn group by
 * group, so a stamp that moves past stamps of another kind leaves its group: the stamps are put in one list in drawing order,
 * moved, and made into groups again wherever the kind, layer and biome change. That renumbers the stamps, so the keys of what
 * was picked come back with the document. Locked stamps stay where they are. Returns the same document when nothing moves.
 */
export declare function orderWorldMapObjects(doc: WorldMapDoc, keys: readonly string[], where: WorldMapOrder): {
    doc: WorldMapDoc;
    keys: string[];
};
/**
 * Sets the zoom everything the keys name shows from, in one step: labels (their own zoom, which also keeps them from giving
 * way to an overlapping name), stamps (their look) and roads, rivers and borders. `null` lets each go back to what it follows:
 * a label to its level and kind, a stamp to always, a line to its type's.
 */
export declare function setWorldMapVisibility(doc: WorldMapDoc, keys: readonly string[], from: number | null): WorldMapDoc;
/** How many of the stamps the keys name are locked: `all` or `some` of them (a group key names all its stamps), or `none`. */
export declare function worldMapLockState(doc: WorldMapDoc, keys: readonly string[]): 'none' | 'some' | 'all';
/** Locks or unlocks each stamp the keys name (a group: every stamp in it). A locked stamp can still be picked. */
export declare function setWorldMapLocked(doc: WorldMapDoc, keys: readonly string[], locked: boolean): WorldMapDoc;
/**
 * Copies each stamp the keys name (a group: every stamp in it) on top of itself, the same size, turn, look and land, and
 * unlocked. The copies join the group they came from. Returns the new document and the copies' keys, so they can be picked
 * and dragged away (Option-drag).
 */
export declare function cloneWorldMapStamps(doc: WorldMapDoc, keys: readonly string[]): {
    doc: WorldMapDoc;
    keys: string[];
};
/**
 * What copy, cut and paste carry of a map: labels, pictures, stamps and lines (roads, rivers), as the objects themselves, so a clip can be pasted into another map or tab. A label leaves the library place it names
 * behind (a place is named by one label), and a stamp carries its look and, for a picture of the map's own, that picture.
 */
declare const WorldMapClipSchema: z.ZodObject<{
    vortex: z.ZodLiteral<"worldmap">;
    version: z.ZodLiteral<1>;
    labels: z.ZodArray<z.ZodObject<{
        x: z.ZodNumber;
        y: z.ZodNumber;
        rotation: z.ZodOptional<z.ZodNumber>;
        text: z.ZodString;
        font: z.ZodNumber;
        italic: z.ZodOptional<z.ZodLiteral<true>>;
        color: z.ZodOptional<z.ZodString>;
        from: z.ZodOptional<z.ZodNumber>;
        names: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
        region: z.ZodOptional<z.ZodLiteral<true>>;
        w: z.ZodNumber;
        h: z.ZodNumber;
        level: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>, z.ZodLiteral<3>, z.ZodLiteral<4>]>>;
        family: z.ZodOptional<z.ZodEnum<{
            medieval: "medieval";
            gothic: "gothic";
            vampire: "vampire";
            royal: "royal";
            classic: "classic";
        }>>;
    }, z.core.$strict>>;
    pictures: z.ZodArray<z.ZodObject<{
        x: z.ZodNumber;
        y: z.ZodNumber;
        rotation: z.ZodOptional<z.ZodNumber>;
        src: z.ZodUnion<readonly [z.ZodLiteral<"">, z.ZodUnion<readonly [z.ZodString, z.ZodString]>]>;
        kind: z.ZodOptional<z.ZodString>;
        w: z.ZodNumber;
        h: z.ZodNumber;
    }, z.core.$strict>>;
    paths: z.ZodDefault<z.ZodArray<z.ZodObject<{
        color: z.ZodOptional<z.ZodString>;
        name: z.ZodOptional<z.ZodString>;
        width: z.ZodOptional<z.ZodNumber>;
        from: z.ZodOptional<z.ZodNumber>;
        kind: z.ZodString;
        parent: z.ZodOptional<z.ZodNumber>;
        points: z.ZodArray<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
        smooth: z.ZodOptional<z.ZodNumber>;
        level: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>, z.ZodLiteral<3>, z.ZodLiteral<4>]>>;
    }, z.core.$strict>>>;
    stamps: z.ZodArray<z.ZodObject<{
        kind: z.ZodString;
        layer: z.ZodString;
        biome: z.ZodOptional<z.ZodString>;
        rows: z.ZodArray<z.ZodObject<{
            row: z.ZodArray<z.ZodNumber>;
            look: z.ZodOptional<z.ZodObject<{
                opacity: z.ZodOptional<z.ZodNumber>;
                brightness: z.ZodOptional<z.ZodNumber>;
                contrast: z.ZodOptional<z.ZodNumber>;
                saturation: z.ZodOptional<z.ZodNumber>;
                tint: z.ZodOptional<z.ZodString>;
                tintEnabled: z.ZodOptional<z.ZodLiteral<false>>;
                tintStrength: z.ZodOptional<z.ZodNumber>;
                from: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strict>>;
        }, z.core.$strict>>;
    }, z.core.$strict>>;
    images: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
        name: z.ZodString;
        src: z.ZodUnion<readonly [z.ZodString, z.ZodString]>;
        crop: z.ZodOptional<z.ZodObject<{
            x: z.ZodNumber;
            y: z.ZodNumber;
            w: z.ZodNumber;
            h: z.ZodNumber;
        }, z.core.$strict>>;
    }, z.core.$strict>>>;
}, z.core.$strict>;
export type WorldMapClip = z.infer<typeof WorldMapClipSchema>;
/** Whether a key names something a clip can carry: a label, picture, stamp or line (not a pin, land, territory or sea region). */
export declare const worldMapCopyableKey: (key: string) => boolean;
/** Whether the keys name something a clip can carry. */
export declare const worldMapCopyable: (keys: readonly string[]) => boolean;
/**
 * How far down a paste must go for its labels to clear themselves. The map shows only one of two labels that sit on each
 * other (see `worldMapVisibleLabels`), so a copy placed just beside its original would hide one of them; 0 when the clip has
 * no labels.
 */
export declare function worldMapClipClearance(clip: WorldMapClip): number;
/** What the keys name that can be copied (labels, pictures and stamps, locked ones too), or null when it is none. */
export declare function copyWorldMapObjects(doc: WorldMapDoc, keys: readonly string[]): WorldMapClip | null;
/** A clip from the clipboard's text, or null when the text is not one. */
export declare function parseWorldMapClip(text: string): WorldMapClip | null;
/**
 * Puts a clip's objects on the map, each `dx` and `dy` away from where it was copied, above the rest (stamps join the group
 * of their kind). They are new, unlocked and tied to no land. Returns the new document and the keys of what was added, so
 * the whole paste can be picked and moved together.
 */
export declare function pasteWorldMapObjects(doc: WorldMapDoc, clip: WorldMapClip, dx?: number, dy?: number): {
    doc: WorldMapDoc;
    keys: string[];
};
/** Copies what the keys name where it is (Option-drag moves the copies away), or on from it by `dx` and `dy` (duplicate). */
export declare function cloneWorldMapObjects(doc: WorldMapDoc, keys: readonly string[], dx?: number, dy?: number): {
    doc: WorldMapDoc;
    keys: string[];
};
/**
 * Names a piece of land or a road, river or border (the name the Layers panel lists it by). Words that are empty let the name
 * go, so the row falls back to its number. Returns the same document when nothing changes.
 */
export declare function renameWorldMapObject(doc: WorldMapDoc, key: string, name: string | null): WorldMapDoc;
/** Whether a road, river or border shows at this zoom: `from` is the zoom it shows from (0 or none always shows). */
export declare function worldMapPathShown(path: {
    from?: number;
    level?: WorldMapLabelLevel;
}, scale: number | undefined): boolean;
/** How much of a line shows at this zoom, from 0 to 1: it fades in like stamps and text (see `worldMapFadeIn`). */
export declare function worldMapPathFade(path: {
    from?: number;
    level?: WorldMapLabelLevel;
}, scale: number | undefined): number;
/**
 * Changes a line: its kind, its width, its smoothness and how far in it shows (`null` lets it follow its type). A width is
 * held to a sane range. Returns the same document when nothing changes.
 */
export declare function updateWorldMapPath(doc: WorldMapDoc, id: number, patch: {
    kind?: string;
    /** `null` lets the line follow its type's width. */
    width?: number | null;
    /** The zoom it shows from, or `null` for its type's. */
    from?: number | null;
    /** How smooth, 0 to 1, or `null` for its type's. */
    smooth?: number | null;
}): WorldMapDoc;
export {};
