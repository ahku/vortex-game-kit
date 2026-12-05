import { type AnimationDoc } from '../../schema/types/index';
import { type NodeBox } from './hit';
/** Sets the ground line (`undefined` takes it away). */
export declare function setGround(doc: AnimationDoc, y: number | undefined): AnimationDoc | null;
/** Sets how far below the ground line Land puts the art (0 takes it away). */
export declare function setGroundOffset(doc: AnimationDoc, offset: number): AnimationDoc | null;
/** The part of a picture that holds pixels you can see, as shares of its width and height: left, top, right, bottom. */
export type VisibleShare = readonly [left: number, top: number, right: number, bottom: number];
/**
 * The lowest point (largest y) of the layers `ids` (all of them if left out) as the boxes stand, or `undefined`.
 * A picture's box often has empty margins; `shareOf` says where its visible part is, so what touches the ground is the
 * art and not the box.
 */
export declare function lowestY(boxes: readonly NodeBox[], ids?: ReadonlySet<string>, shareOf?: (id: string) => VisibleShare | undefined): number | undefined;
/** The layer with no parent that `id` hangs from (itself when it has none). */
export declare function rootOf(doc: AnimationDoc, id: string): string;
/** Where a new ground line goes: under the skeleton's lowest bone at rest, or most of the way down the stage. */
export declare function defaultGround(doc: AnimationDoc): number;
/**
 * The layers that go with a top-level layer when the whole figure is placed: the layer itself, and the pin targets that
 * sit at the top level for the legs inside it (they stay out of the body so the body can move, but a figure that
 * is placed or landed takes them along, or its feet would be left behind).
 */
export declare function figureOf(doc: AnimationDoc, rootId: string): string[];
/** The top-level layers that are figures: everything with no parent that is not a pin target of another. */
export declare function figureRoots(doc: AnimationDoc): string[];
/**
 * The left and right edges (x) of the layers `ids` as the boxes stand, pictures by their visible part, or `undefined`.
 * What a figure is centered by: the art and not its empty margins.
 */
export declare function spanX(boxes: readonly NodeBox[], ids?: ReadonlySet<string>, shareOf?: (id: string) => VisibleShare | undefined): [number, number] | undefined;
