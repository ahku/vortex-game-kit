import type { HierarchyEntry } from './hierarchy';
import { type AnimBlend, type AnimNode } from '../../schema/types/index';
/**
 * Blend modes (plan 035, "Effects"): how a layer mixes with what is drawn under it. A Blend track keys a mode by its
 * place in `ANIM_BLEND_MODES`, held until the next key.
 */
/** The layers that take a blend: pictures, sprites, groups, nested animations and emitters. */
export declare const blendable: (node: AnimNode | undefined) => boolean;
/** A mode as a Blend key's value (its place in `ANIM_BLEND_MODES`). */
export declare const blendValue: (mode: AnimBlend | undefined) => number;
/** A Blend key's value as a mode: the nearest place, anything out of range Normal. */
export declare function blendModeOf(value: number | undefined): AnimBlend;
/** The layer's blend at rest (left out: Normal). */
export declare const restBlend: (node: AnimNode) => AnimBlend;
/** Canvas2D's `globalCompositeOperation` for a mode. */
export declare function compositeOf(mode: AnimBlend | undefined): GlobalCompositeOperation;
/** The layer is a mask for the other layers in its group (`mask`; only inside a group). */
export declare const isMask: (node: AnimNode | undefined, parent: number) => boolean;
/** The groups (places in `hierarchyOf`) holding a mask. */
export declare function maskedGroups(hierarchy: readonly HierarchyEntry[]): Set<number>;
/** The mask the layer at `j` is, or is inside (its place in `hierarchyOf`); -1 when it is part of none. */
export declare function maskPartOf(hierarchy: readonly HierarchyEntry[], j: number): number;
