import { type AnimationDoc, type AnimNode } from '../../schema/types/index';
import { type Pose, type SpritePicture } from './pose';
/**
 * Nested animations: "Make into animation" takes layers out of one animation into a new one and puts an instance of it
 * where they were; "Break apart" does the opposite. Neither changes how the animation looks or moves.
 */
export interface Extracted {
    /** The animation with an instance in place of the layers, and the new animation kept inside it (in `parts`). */
    parent: AnimationDoc;
    /** The new animation: the layers, their clips' keys, and the size of the parent. Also at `parent.parts[part]`. */
    child: AnimationDoc;
    /** The id of the instance in `parent`. */
    instance: string;
    /** The id of the new animation inside `parent`. */
    part: string;
}
/**
 * Takes the layers `ids` (with what is inside them) out into a new animation kept inside this one (in `parts`), and
 * leaves an instance named `name` in their place. The layers must share one parent. Their keys go into clips of the
 * same names in the new animation, which the instance plays when the one it is in plays a clip of that name. What the
 * layers need comes with them: the animation's profile, ground and size, the parameters their behaviors read, the
 * constraints that are wholly inside, and the animations inside that they play. Null when the layers do not share a
 * parent, nothing is left to select, a constraint reaches in or out, or the animation would end with no layer.
 */
export declare function extractAnimation(doc: AnimationDoc, ids: readonly string[], name: string, 
/** How big a picture is drawn (its loaded size), so the new animation can be sized to fit the layers. */
sizeOf?: (node: AnimNode, picture: SpritePicture | undefined) => readonly [number, number], 
/** The pose the layers are shown in (a clip at a time), so the frame is around what is on the stage. Default: at rest. */
shown?: Pose): Extracted | null;
/**
 * Puts the layers of an instance's animation into this one, in a group that takes the instance's place, turn, size and
 * opacity (so it looks and moves the same), and merges the inside clips' keys into the clips here of the same name. The
 * skins the instance wears are applied. Layers whose ids are taken get new ones. What cannot be kept: a `phase`. Null
 * when the instance is not there.
 */
export declare function breakApart(doc: AnimationDoc, instanceId: string, inside: AnimationDoc): AnimationDoc | null;
/** "Break apart" for an instance of an animation kept inside this one: its layers come out, and the animation goes if nothing else plays it. */
export declare function breakPart(doc: AnimationDoc, instanceId: string): AnimationDoc | null;
/**
 * Turns an instance of a Library animation into one of its own copy kept inside this animation (so it can be edited
 * here without changing the Library one). `inside` is the Library animation's document.
 */
export declare function embedAnimation(doc: AnimationDoc, instanceId: string, inside: AnimationDoc, name: string): AnimationDoc | null;
/**
 * "Export to Assets": the instance plays the Library animation `src` (made from `partDoc(doc, id)` by the caller)
 * instead of the one kept inside, and that one goes if nothing else plays it. Every instance of the same part is
 * pointed at it, so they keep looking the same.
 */
export declare function exportPart(doc: AnimationDoc, part: string, src: string): AnimationDoc | null;
/** Points an instance at another animation asset (after the one it was made into has got its name). */
export declare function setInstanceSource(doc: AnimationDoc, id: string, src: string): AnimationDoc | null;
/** The fields of an instance an inspector sets. `undefined` takes a field away. */
export interface InstanceFields {
    clip?: string | undefined;
    phase?: number | undefined;
    wear?: string[] | undefined;
    facing?: 'right' | 'left' | undefined;
    start?: number | undefined;
    beforeStart?: 'first' | 'hidden' | undefined;
    repeat?: number | 'forever' | undefined;
    speed?: number | undefined;
}
/**
 * Changes how an instance plays: its clip, phase, skins, rest facing, and for a plain clip its start, repeat and speed
 * (a field given as `undefined`, or at its default, goes back to its default).
 */
export declare function setInstance(doc: AnimationDoc, id: string, fields: InstanceFields): AnimationDoc | null;
/** How many layers of `doc` play the animation kept inside it as `part` (more than one: it is reused, like a wheel on a cart). */
export declare function partUses(doc: AnimationDoc, part: string): number;
/**
 * Gives one instance an animation of its own: a copy of the one it plays, so changing it leaves the others that played
 * the same one as they were. Null when the instance does not play an animation kept inside.
 */
export declare function makePartUnique(doc: AnimationDoc, instanceId: string): AnimationDoc | null;
