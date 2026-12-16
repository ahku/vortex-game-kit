import type { SpriteOverride } from './spritePlay';
import type { AnimBlend, AnimationDoc, AnimFrameMotion, AnimSpriteFrame, LightLayerKind, SpriteSheet } from '../../schema/types/index';
import { type Flash, type Rgb } from './tint';
import { type StateSwitches } from './stateKeys';
import { type Matrix } from './matrix';
import { type Particle } from './emitter';
import type { SizeOf } from './hit';
export interface SampleInput {
    /** Asset sheet metadata, so automatic Sprite lifetimes and playback are known before drawing or picking. */
    sheetOf?: (src: string) => SpriteSheet | null | undefined;
    /** Clip to play. Omitted or unknown: no tracks, only the rest pose and behaviors. */
    clip?: string;
    /** Ms since the clip started playing. Behaviors read it too, so they never jump when a clip loops. */
    time: number;
    /** Parameter values by id; anything left out takes the parameter's default. */
    params?: Record<string, number>;
    /** A clip fading out: `weight` is how much of it is left, from 1 (all of it) to 0 (none). Its time runs on. */
    from?: {
        clip: string;
        time: number;
        weight: number;
    };
    /** Clips playing over this one: each drives its `nodes`, and everything under them, in place of `clip`. */
    layers?: {
        clip: string;
        time: number;
        nodes: readonly string[];
    }[];
    /**
     * How many times `clip` plays (Infinity: forever) whatever its own loop says, then it holds where the last time ended
     * (a nested animation's Repeat; see `playTime`). Left out: as the clip's loop says.
     */
    repeat?: number;
    /**
     * The animations nested from the Library, by name, so a clip that keys a nested game sprite's states travels at
     * their speeds (`stateTravelDistance`). Animations kept inside this one are found without it.
     */
    animation?: (src: string) => AnimationDoc | undefined;
    /** Live Springs' turns, in degrees by bone id, worked out already (the animation this one is nested in did). */
    springs?: Record<string, number>;
    /** No Spring simulated, here or in the animations nested in it: one moment of a Spring's own history. */
    noSprings?: boolean;
    /** No Afterimage copies or motion blur worked out: one of the earlier moments a copy or a smear shows. */
    noTrails?: boolean;
    /** No particles worked out: the earlier moment a motion blur compares with. */
    noParticles?: boolean;
    /**
     * How big drawn layers are (the caller knows the loaded pictures), so a camera with bounds is kept inside them.
     * Left out, the bounds are not kept.
     */
    sizeOf?: SizeOf;
    /** The camera's own place, with no Follow or bounds, and Scrolls that follow it still: what the camera works from. */
    noCamera?: boolean;
}
/**
 * What a Sprite shows at one moment: a picture, or one cell of a spritesheet, with its alignment and its motion as it
 * is at that moment (tweened toward the next frame's). A frame's tween, crossfade, tint and flash are worked into the
 * pose and are not kept here.
 */
export type SpritePicture = Pick<AnimSpriteFrame, 'src' | 'cell' | 'x' | 'y' | 'scaleX' | 'scaleY' | 'motion'>;
/** Two frames' motion `k` of the way from `a` to `b` (rotation not wrapped, as keys are not); at rest: left out. */
export declare function mixMotion(a: AnimFrameMotion | undefined, b: AnimFrameMotion | undefined, k: number): AnimFrameMotion | undefined;
/**
 * A frame's motion and alignment affect its art alone, leaving the layer and everything parented to it in place. The
 * motion turns and scales the art around the Sprite's own origin (its pivot), then the alignment places the picture.
 */
export declare function pictureMatrix(p: Pick<NodePose, 'matrix' | 'picture'>): Matrix;
/**
 * One node at one moment. `matrix` takes the node's own pixels (pivot at 0, 0) to the animation's space; for a group
 * that is the space its children are placed in, and its pivot is its `origin` there.
 */
export interface NodePose {
    /** A Sprite clip's local clock and visible length (undefined length: resolve from its asset sheet). */
    spriteOverride?: SpriteOverride;
    spriteTime?: number;
    spriteLength?: number;
    id: string;
    /** Local values after tracks and behaviors. */
    x: number;
    y: number;
    rotation: number;
    skew: number;
    scale: number;
    scaleY: number;
    /** Opacity of this node times its ancestors'. */
    alpha: number;
    matrix: Matrix;
    /** Sprite nodes playing a frame list (the clip's, else their own): which frame of it shows. */
    frame?: number;
    /**
     * A Sprite playing a spritesheet the pose could not read (no `sheetOf`), with a Frame key in effect: the key's frame
     * (cells after the sheet's first) and, for a Play key, ms since it. The renderer picks the cell (`keyedSheetCell`).
     */
    frameKey?: {
        frame: number;
        since?: number;
    };
    /** Sprite nodes playing a frame list: the picture that frame shows, and the cell when it is one of a sheet. */
    picture?: SpritePicture;
    /**
     * A Sprite frame crossfading (`crossfade`): the other picture of its segment, with the same motion, and how much of
     * it shows (0 to 1). Renderers draw `picture` at `1 - amount` of the layer's opacity and this at `amount`.
     */
    fade?: {
        picture: SpritePicture;
        amount: number;
    };
    /** Sprite nodes with a sheet, and instances: ms since it started, for the renderer to pick the cell or the time. */
    elapsed?: number;
    /**
     * Instances, and emitters of an animation: the clip of the animation inside to play (its own, else the name of the
     * clip playing here).
     */
    clip?: string;
    /** Instances with State keys: the states keyed, as they stand now (`statePlayAt` makes the play from them). */
    states?: StateSwitches;
    /** Instances: facing left, so the animation inside is drawn mirrored (its Facing key or rest facing). */
    mirrored?: boolean;
    /** Instances: the turns of the Springs inside, worked out where the instance moves on the canvas (`springTurns`). */
    springs?: Record<string, number>;
    /** A meshed picture bent by its clip: how far each mesh point is moved, as shares of the picture. */
    deform?: readonly (readonly [number, number])[];
    /** How strongly its Afterimage shows now (its Trail keys, 0 to 1), on a layer that has one. */
    trailStrength?: number;
    /** A layer that follows a path: how far along it is now (its Progress keys, else the constraint's own), as a share of the length. */
    progress?: number;
    /**
     * Its Afterimage as it shows now: the layer and what is in it at earlier moments (`pose`, the whole animation's pose
     * then), oldest first, each with its opacity, drawn behind the layer in its `tint` and `blend`. Left out when it does
     * not show (strength 0, or no copy left).
     */
    trail?: {
        copies: {
            pose: Pose;
            alpha: number;
        }[];
        tint?: string;
        blend?: Exclude<AnimBlend, 'normal'>;
    };
    /** How it is blended with what is under it (Add, Screen, Multiply), keyed or at rest. Left out: Normal. */
    blend?: Exclude<AnimBlend, 'normal'>;
    /** Its tint with those of everything it is in (0 to 1 per channel). Left out: white, no change. */
    tint?: Rgb;
    /** Its flash with those of everything it is in (a color and how far it fills, see `Flash`). Left out: none. */
    flash?: Flash;
    /**
     * How far its Shake moves it now, in its parent's pixels. Left out when it does not shake. A camera that follows or
     * is kept inside bounds has it added after those, so the view still shakes (and shakes past the bounds).
     */
    jolt?: [number, number];
    /** Its Tilt-shift as it shows now: the band's middle (its Focus keys moving it), height and the blur beyond. */
    tiltShift?: {
        y: number;
        band: number;
        blur: number;
    };
    /** Its Bloom as it shows now, its strength times its Bloom keys. Left out when it does not show. */
    bloom?: {
        threshold: number;
        strength: number;
        radius: number;
    };
    /** Its soft blur, in the animation's pixels, keyed or at rest. Left out: sharp. */
    blur?: number;
    /** How strongly it is smeared along its movement (its Motion blur, keyed or at rest). Left out: not at all. */
    motionBlur?: number;
    /**
     * Its smear as it moves now, in the animation's pixels: how far its origin moved over the last `MOTION_BLUR_SHUTTER`
     * ms, times its Motion blur. Left out when it does not move or has no Motion blur.
     */
    motion?: [number, number];
    /** Draw order keyed in the clip: places in front of (positive) or behind its siblings. Left out at 0. */
    order?: number;
    /** An emitter's particles alive now, newest first (see `particleAt`). */
    particles?: Particle[];
    /**
     * A tiled scroll: how far the picture has slid inside its own box, in its own pixels, and along which axes it
     * repeats. The renderer wraps it by the picture's size and draws copies to cover the frame.
     */
    scroll?: {
        x: number;
        y: number;
        tile: 'x' | 'y' | 'both';
    };
    /**
     * A light layer as it shines now: its color (`0xrrggbb`), strength (with its keys, flicker and opacity), reach and
     * the rest of its settings. Where it is and which way it points are its `matrix`.
     */
    light?: {
        kind: LightLayerKind;
        color: number;
        intensity: number;
        radius: number;
        falloff: 'soft' | 'linear' | 'sharp';
        height: number;
        elevation: number;
        /** A spot light's width (degrees) and edge softness. */
        cone?: number;
        softness?: number;
    };
}
export type Pose = NodePose[];
/**
 * The pose of every node, parents first (the order `hierarchyOf` gives), at one time. Pure: same input, same pose.
 * IK constraints are solved on top: each turns its two bones so the tip of the lower one reaches the target node.
 */
export declare function samplePose(doc: AnimationDoc, input: SampleInput): Pose;
/**
 * The camera's matrix at a moment (plan 035, "The camera"), undefined without a camera. Its own place, turn and zoom
 * (keys and behaviors, inside its parents); following, placed so the target's pivot as it was `lag` ms ago (in a
 * looping clip, before the start is the end of the time round before) sits at the offset in the frame; with bounds and
 * `input.sizeOf`, moved so the frame stays inside the bounds layer as placed at rest. Its Shake moves it after both, so
 * a following camera shakes too.
 */
export declare function cameraMatrixAt(doc: AnimationDoc, input: SampleInput): Matrix | undefined;
/**
 * The parameters at a moment: set from outside (a game, the editor's slider), else keyed in the clip (its travel
 * speed, or its nested sprite's states, adding up into `distance`), else their defaults.
 */
export declare function paramsOf(doc: AnimationDoc, input: SampleInput): Record<string, number>;
export declare function poseOf(pose: Pose, id: string): NodePose | undefined;
/** What a game keeps for one animation: the state it plays, ms since it started, and the state it came from. */
export interface StatePlay {
    state: string;
    /** Ms since this state started. */
    time: number;
    /** The state before, with its own time at the moment of the switch. Dropped by the game once the blend is over. */
    previous?: {
        state: string;
        time: number;
    };
    params?: Record<string, number>;
}
/** The pose of a state, fading in from the one before over the state's `blend`. An unknown state shows the rest pose. */
export declare function sampleState(doc: AnimationDoc, play: StatePlay, extra?: Pick<SampleInput, 'springs' | 'noSprings' | 'animation' | 'noParticles' | 'sizeOf' | 'sheetOf'>): Pose;
/** The state to go to now: the state's `next` once its clip has played to its end, else the state it is in. */
export declare function nextState(doc: AnimationDoc, state: string, time: number): string;
/**
 * The order nodes are drawn in at a pose, as indexes into the pose. Defaults to hierarchy order with
 * sibling keys, and uses the custom artwork stack where one is authored.
 */
export declare function drawOrderOf(doc: AnimationDoc, pose: Pose): number[];
