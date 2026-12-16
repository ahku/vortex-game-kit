import type { AnimationDoc, AnimNode } from '../../schema/types/index';
import type { Pose } from './pose';
/** Apply an explicit setup order to the painter list while retaining legacy sibling keys
 * in scopes that still follow the hierarchy. In a custom scope, keys offset the setup stack. */
export declare function applyDrawRanks(doc: AnimationDoc, legacy: number[], pose: Pose): number[];
/** Draw order panel rows, with the last-painted layers first. */
export declare function drawStackRows(doc: AnimationDoc): {
    node: AnimNode;
    scope: number;
    depth: number;
}[];
/** Reposition a layer in the front-to-back view without changing its transform hierarchy. */
export declare function moveDrawLayer(doc: AnimationDoc, id: string, target: string, side: 'above' | 'below'): AnimationDoc | null;
/** Place rows from one stack together, in their current relative order. */
export declare function moveDrawLayers(doc: AnimationDoc, ids: readonly string[], target: string, side: 'above' | 'below'): AnimationDoc | null;
