import type { SceneDoc } from './sceneDoc';
/**
 * Translating the words of a scene in one go: every text of the scene as a list, which of them a language still lacks,
 * the block of text to hand to an AI chat, and reading its reply back. The reply's JSON is parsed by the caller (the
 * studio's `extractJson`), so this module is plain data in and out.
 */
export type SceneTextKind = 'text' | 'name' | 'credits';
export interface SceneTextRef {
    key: string;
    kind: SceneTextKind;
    /** The item the words are on. */
    item: string;
    /** Where in the scene it first shows, in ms. */
    start: number;
    /** The words in the scene's default language. */
    source: string;
}
/** Every text of the scene, in the order they show (then the order of the list), each key once. */
export declare function sceneTextRefs(doc: SceneDoc): SceneTextRef[];
/** Whether a language has words for a text. (A translation does not remember which version of the source it answers.) */
export declare const sceneTextDone: (doc: SceneDoc, key: string, lang: string) => boolean;
/** The texts a request would hold: those with words in the default language, and without a translation unless `all`. */
export declare function sceneTextsToTranslate(doc: SceneDoc, lang: string, all?: boolean): SceneTextRef[];
export declare const SCENE_MAX_PART_CHARS = 40000;
export interface SceneRequest {
    /** What to copy, one string per part. Empty when nothing needs translating. */
    parts: string[];
    count: number;
    words: number;
}
/** The text to paste into an AI chat. `from` and `to` are the languages' names, in English. */
export declare function buildSceneRequest(doc: SceneDoc, lang: string, options: {
    all?: boolean;
    from: string;
    to: string;
    maxPartChars?: number;
}): SceneRequest;
export type SceneSkipReason = 'unknown' | 'empty' | 'tags' | 'lines';
export interface SceneReply {
    accepted: Map<string, string>;
    skipped: {
        key: string;
        reason: SceneSkipReason;
    }[];
}
/** Sorts what an AI sent back, as key and text pairs, into what can be written and what is left out, with the reason. */
export declare function readSceneReply(doc: SceneDoc, pairs: [string, string | undefined][]): SceneReply;
/** Writes the accepted translations. Returns the new document and how many were new and how many replaced one. */
export declare function applySceneReply(doc: SceneDoc, lang: string, reply: SceneReply): {
    doc: SceneDoc;
    added: number;
    replaced: number;
};
