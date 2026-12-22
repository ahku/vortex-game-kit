import { z } from 'zod';
import { type ImageFocus } from './sequence';
/**
 * A Story timeline document (plan 044): storylines and character lines side by side, positioned by relative order,
 * milestones, anchors and visual gaps rather than calendar dates. Stored in content storage (`timeline/timeline`)
 * inside the standard `{ schemaVersion, game: null, data, editor }` envelope.
 */
export declare const TIMELINE_FORMAT: "vortex-timeline";
export declare const TIMELINE_VERSION: 1;
/** Optional filter label on a lane. Changes no behavior. */
export declare const TIMELINE_LANE_KINDS: readonly ["storyline", "character"];
export declare const TimelineLaneKindSchema: z.ZodEnum<{
    character: "character";
    storyline: "storyline";
}>;
export type TimelineLaneKind = z.infer<typeof TimelineLaneKindSchema>;
/** Visual lane groups in the timeline editor: Stories (default), Characters, and World. */
export declare const TIMELINE_LANE_GROUPS: readonly ["story", "character", "world"];
export declare const TimelineLaneGroupSchema: z.ZodEnum<{
    world: "world";
    story: "story";
    character: "character";
}>;
export type TimelineLaneGroup = z.infer<typeof TimelineLaneGroupSchema>;
/** One item type with three visual forms; any beat can become a milestone and back without losing its fields. */
export declare const TIMELINE_ITEM_KINDS: readonly ["span", "beat", "milestone"];
export declare const TimelineItemKindSchema: z.ZodEnum<{
    span: "span";
    beat: "beat";
    milestone: "milestone";
}>;
export type TimelineItemKind = z.infer<typeof TimelineItemKindSchema>;
export declare const TimelineItemDisplaySchema: z.ZodEnum<{
    text: "text";
    characters: "characters";
    places: "places";
}>;
export type TimelineItemDisplay = z.infer<typeof TimelineItemDisplaySchema>;
/** How an item sits in time relative to its anchor target. */
export declare const TIMELINE_ANCHOR_RELATIONS: readonly ["after", "before", "at"];
export declare const TimelineAnchorRelationSchema: z.ZodEnum<{
    at: "at";
    before: "before";
    after: "after";
}>;
export type TimelineAnchorRelation = z.infer<typeof TimelineAnchorRelationSchema>;
export declare const TimelineAnchorSchema: z.ZodObject<{
    targetId: z.ZodString;
    relation: z.ZodEnum<{
        at: "at";
        before: "before";
        after: "after";
    }>;
    offset: z.ZodOptional<z.ZodNumber>;
}, z.core.$strict>;
export type TimelineAnchor = z.infer<typeof TimelineAnchorSchema>;
export declare const TimelineLaneSchema: z.ZodObject<{
    id: z.ZodString;
    name: z.ZodString;
    subtitle: z.ZodOptional<z.ZodString>;
    color: z.ZodOptional<z.ZodString>;
    kind: z.ZodOptional<z.ZodEnum<{
        character: "character";
        storyline: "storyline";
    }>>;
    group: z.ZodOptional<z.ZodEnum<{
        world: "world";
        story: "story";
        character: "character";
    }>>;
    characterId: z.ZodOptional<z.ZodString>;
    useCharacterName: z.ZodOptional<z.ZodBoolean>;
    language: z.ZodOptional<z.ZodString>;
    hidden: z.ZodOptional<z.ZodBoolean>;
    locked: z.ZodOptional<z.ZodBoolean>;
    translations: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
}, z.core.$strict>;
export type TimelineLane = z.infer<typeof TimelineLaneSchema>;
export declare const TimelineItemTranslationSchema: z.ZodObject<{
    title: z.ZodOptional<z.ZodString>;
    note: z.ZodOptional<z.ZodString>;
    sourceHash: z.ZodOptional<z.ZodString>;
}, z.core.$strict>;
export type TimelineItemTranslation = z.infer<typeof TimelineItemTranslationSchema>;
export interface TimelineItem {
    id: string;
    kind: TimelineItemKind;
    title: string;
    note?: string;
    language?: string;
    laneId?: string;
    order?: number;
    /** Preferred sub-row within its lane (0 is the top); a hint, see the schema. */
    row?: number;
    start?: number;
    year?: string;
    storyId?: string;
    linkedTimelineId?: string;
    /** Optional nested sub-timeline stored directly inside this event (never clutters the Timelines list). */
    subTimeline?: TimelineDoc;
    characterIds?: string[];
    placeId?: string;
    placeIds?: string[];
    /** Content presentation is independent of Event/Beat timing. Original title and notes are retained. */
    display?: TimelineItemDisplay;
    image?: {
        src: string;
        focus?: ImageFocus;
    };
    anchor?: TimelineAnchor;
    endAnchor?: TimelineAnchor;
    duration?: number;
    fuzzy?: true;
    color?: string;
    locked?: boolean;
    translations?: Record<string, TimelineItemTranslation>;
}
/** Visual spacing and optional era metadata between two consecutive ordered milestones. */
export declare const TimelineGapSchema: z.ZodObject<{
    fromId: z.ZodString;
    toId: z.ZodString;
    width: z.ZodOptional<z.ZodNumber>;
    label: z.ZodOptional<z.ZodString>;
    color: z.ZodOptional<z.ZodString>;
    size: z.ZodOptional<z.ZodNumber>;
    language: z.ZodOptional<z.ZodString>;
}, z.core.$strict>;
export type TimelineGap = z.infer<typeof TimelineGapSchema>;
export interface TimelineDoc {
    format: typeof TIMELINE_FORMAT;
    version: typeof TIMELINE_VERSION;
    /** Available group headers, including groups whose last lane was deleted. */
    groups?: TimelineLaneGroup[];
    lanes: TimelineLane[];
    items: TimelineItem[];
    gaps?: TimelineGap[];
}
export declare const TimelineItemSchema: z.ZodType<TimelineItem>;
export declare const TimelineDocSchema: z.ZodType<TimelineDoc>;
/** An empty timeline document ready for a newly created timeline. */
export declare function emptyTimelineDoc(): TimelineDoc;
/** Validates an unknown value as a timeline document. */
export declare const parseTimelineDoc: (raw: unknown) => z.ZodSafeParseResult<TimelineDoc>;
/** Unique library character ids referenced by lanes, items, embedded sub-timelines, or `@` mentions in notes. */
export declare function timelineCharacterIds(doc: TimelineDoc): string[];
/** Unique library place ids referenced by items, embedded sub-timelines, or `@` mentions in notes. */
export declare function timelinePlaceIds(doc: TimelineDoc): string[];
/** Unique Studio story ids linked from items (including embedded sub-timelines). */
export declare function timelineStoryIds(doc: TimelineDoc): string[];
/** Unique standalone Studio timeline ids linked from items (including embedded sub-timelines). */
export declare function timelineLinkedIds(doc: TimelineDoc): string[];
/** Small summary stored beside the document for timeline list cards. */
export declare function timelineSummary(doc: TimelineDoc): {
    lanes: number;
    items: number;
    milestones: number;
};
/** Rewrite character links and canonical mentions through nested timelines, without touching authored prose. */
export declare function renameTimelineCharacterRefs(doc: TimelineDoc, renames: ReadonlyMap<string, string>): number;
