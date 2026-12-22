import { z } from 'zod';
/**
 * A place (plan 043): somewhere in the story's world, kept in the workspace library like a character. Stories and the
 * world map refer to it by `id`, so renaming it never breaks a link. Words are kept per language, as a character's names are.
 */
export declare const PLACE_KINDS: readonly ["world", "continent", "country", "region", "city", "town", "village", "building", "interior", "landmark", "nature", "water", "other"];
export declare const PlaceKindSchema: z.ZodEnum<{
    world: "world";
    continent: "continent";
    country: "country";
    region: "region";
    city: "city";
    town: "town";
    village: "village";
    building: "building";
    interior: "interior";
    landmark: "landmark";
    nature: "nature";
    water: "water";
    other: "other";
}>;
export type PlaceKind = z.infer<typeof PlaceKindSchema>;
export declare const PlaceSchema: z.ZodObject<{
    id: z.ZodString;
    names: z.ZodRecord<z.ZodString, z.ZodString>;
    kind: z.ZodOptional<z.ZodEnum<{
        world: "world";
        continent: "continent";
        country: "country";
        region: "region";
        city: "city";
        town: "town";
        village: "village";
        building: "building";
        interior: "interior";
        landmark: "landmark";
        nature: "nature";
        water: "water";
        other: "other";
    }>>;
    descriptions: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
    image: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"">, z.ZodUnion<readonly [z.ZodString, z.ZodString]>]>>;
    offMap: z.ZodOptional<z.ZodLiteral<true>>;
    parent: z.ZodOptional<z.ZodString>;
    note: z.ZodOptional<z.ZodString>;
}, z.core.$strict>;
export type Place = z.infer<typeof PlaceSchema>;
/** The place's name in a language, with the same fallbacks as a character's; the id when it has no name. */
export declare function placeName(place: Pick<Place, 'id' | 'names'>, lang: string, source?: string): string;
/** The place's wiki text in a language, or an empty string. */
export declare function placeDescription(place: Pick<Place, 'descriptions'>, lang: string, source?: string): string;
/** The place as players may see it: without the author-only note. */
export declare function publicPlace(place: Place): Place;
/**
 * An id for a new place from its name: Latin letters and digits joined by `_`, lower case, never starting with a digit,
 * and not in `taken` (a number is added then). Names with no Latin letters become "place", "place_2", ...
 */
export declare function placeIdFromName(name: string, taken: ReadonlySet<string>): string;
/** The places directly inside `parentId` (or the top-level ones when it is undefined), ordered by name. */
export declare function placeChildren(places: readonly Place[], parentId: string | undefined, lang: string, source?: string): Place[];
/** The places a place lies in, outermost first, not counting itself (a cycle or a missing parent ends the walk). */
export declare function placeAncestors(places: readonly Place[], id: string): Place[];
/** "Country › Region › City": the place's name with the places it lies in. */
export declare function placePath(places: readonly Place[], id: string, lang: string, source?: string): string;
/** Every place inside `id`, at any depth (the place itself is not included). */
export declare function placeDescendants(places: readonly Place[], id: string): Place[];
/** Whether giving `id` the parent `parent` is allowed: the parent exists and is not the place itself or inside it. */
export declare function canSetPlaceParent(places: readonly Place[], id: string, parent: string): boolean;
/** A place matches a search when the text is in any of its names, its kind, or the names of the places it lies in. */
export declare function placeMatches(places: readonly Place[], place: Place, query: string): boolean;
/** Library places with a story's own places laid over them: a story's own wins on the same id. */
export declare function mergePlaces(library: readonly Place[], local: readonly Place[]): Place[];
/**
 * The places the scenes name, with every place they lie in (so a place's path is complete wherever the story goes),
 * as players may see them. Ids nobody defined are left out.
 */
export declare function usedPlaces(places: readonly Place[], scenes: ReadonlyArray<{
    meta: {
        place?: string | undefined;
    };
}>): Place[];
