import { type AnimationDoc, type AnimNode } from '../../schema/types/index';
/** A part id (an `Id`) not used in `doc.parts`, from `wanted`. */
export declare function uniquePartId(doc: AnimationDoc, wanted: string): string;
/** The part a layer plays (a nested animation) or spawns as particles (an emitter of an animation), if any. */
export declare function partPlayedBy(node: AnimNode): string | null;
/** The ids of the parts of `doc` that a layer of `doc` plays, or spawns as particles (not the ones inside those). */
export declare function partsInUse(doc: AnimationDoc): Set<string>;
/** `doc` without the parts nothing plays any more (and without `parts` when none are left). */
export declare function pruneParts(doc: AnimationDoc, only?: Iterable<string>): AnimationDoc;
/** The animation kept inside `doc` as `part`. */
export declare const partDoc: (doc: AnimationDoc, part: string) => AnimationDoc | undefined;
/** The animation at `path` (part ids from the root down): the root for an empty path, undefined when a part is missing. */
export declare function docAt(root: AnimationDoc, path: readonly string[]): AnimationDoc | undefined;
/** `root` with the animation at `path` replaced by `next` (the other parts and layers are shared, not copied). */
export declare function withDocAt(root: AnimationDoc, path: readonly string[], next: AnimationDoc): AnimationDoc | null;
/** Gives the animation kept inside `doc` as `part` another id. */
export declare function renamePart(doc: AnimationDoc, part: string, wanted: string): AnimationDoc | null;
/** The animation an instance `src` plays: one kept inside `doc` when it is `part:<id>`, else what `library` has for it. */
export declare function resolveAnimation(doc: {
    parts?: Record<string, AnimationDoc> | undefined;
}, src: string, library?: (src: string) => AnimationDoc | undefined): AnimationDoc | undefined;
