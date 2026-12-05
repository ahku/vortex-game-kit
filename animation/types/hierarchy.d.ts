import type { AnimationDoc, AnimNode } from '../../schema/types/index';
export interface HierarchyEntry {
    node: AnimNode;
    /** Index of the parent in `order`, or -1 for a root. Always before this entry. */
    parent: number;
    /** How many ancestors have a sway behavior: the chain position a sway lags by. */
    swayDepth: number;
}
/**
 * The nodes in painter order: a parent, then its children in the order the document lists them, depth first. A
 * document that passed `AnimationDocSchema` has no missing parent and no loop; anything else is left out.
 */
export declare function buildHierarchy(doc: AnimationDoc): HierarchyEntry[];
/** `buildHierarchy`, kept per document object. Do not edit a document in place after sampling it. */
/** The layers that have the flag, or sit inside a group that has it: what a lock or a hide on a group reaches. */
export declare function flaggedIds(doc: AnimationDoc, flag: 'locked' | 'hidden'): Set<string>;
export declare function hierarchyOf(doc: AnimationDoc): HierarchyEntry[];
