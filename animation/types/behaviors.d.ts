import { type AnimationDoc, type AnimBehavior, type AnimBlend, type AnimParam } from '../../schema/types/index';
/** Adds a parameter the game sets, unless the animation has one of that name. */
export declare function ensureParam(doc: AnimationDoc, param: AnimParam): AnimationDoc;
export interface SwayChainOptions {
    /** How far the first link swings, in degrees. Default 6. */
    amount?: number;
    /** One swing, in ms. Default 1800. */
    period?: number;
    /** How much later each link swings than the one above it, in radians. Default 0.5. */
    lag?: number;
    /** How much more each link swings than the one above it (0.3: 30% more). Default 0.3. */
    grow?: number;
    /**
     * Follow a `wind` parameter the game sets, from -3 to 3: its size grows the swing (0 is still), its sign is the way it
     * blows (positive from the left, pushing to the right).
     */
    wind?: boolean;
    /** With wind: how far a wind of 1 leans the first link, in degrees (growing down the chain like the swing). Default 8. */
    push?: number;
}
export declare const SWAY_DEFAULTS: {
    readonly amount: 6;
    readonly period: 1800;
    readonly lag: 0.5;
    readonly grow: 0.3;
    readonly push: 8;
};
/**
 * Sways a chain: the chosen layer and everything of its kind under it (a bone's bones, a group's groups), each later and
 * further than the one above, as a ball chain, a cloth strip or a tail hangs (ghost-descent's sway chain). Pictures in
 * the links ride along with them.
 */
export declare function addSwayChain(doc: AnimationDoc, id: string, options?: SwayChainOptions): AnimationDoc | null;
export interface FloatOptions {
    /** How far it rises and sinks, in pixels. Default 6. */
    amount?: number;
    /** One rise and fall, in ms. Default 2600. */
    period?: number;
    /** How far it tilts with it, in degrees. Default 1.5. */
    tilt?: number;
}
export declare const FLOAT_DEFAULTS: {
    readonly amount: 6;
    readonly period: 2600;
    readonly tilt: 1.5;
};
/** A hover: rises and sinks, nosing up a little before it climbs (ghost-descent's floating carriage). */
export declare function addFloat(doc: AnimationDoc, id: string, options?: FloatOptions): AnimationDoc | null;
export interface SpinOptions {
    /** `time`: turns at `rate` degrees a second. `distance`: rolls along a `distance` parameter (pixels travelled). */
    by?: 'time' | 'distance';
    /** Degrees a second, for `time`. Default 90. */
    rate?: number;
    /** The wheel's radius in pixels, for `distance`. Default: half the layer's width, else 20. */
    radius?: number;
}
export declare const SPIN_DEFAULTS: {
    readonly rate: 90;
    readonly radius: 20;
};
/**
 * Turns round: steadily, or as a wheel that rolls along the ground, so it turns exactly as far as the `distance`
 * parameter (set by the game as the carriage moves) says, and never skids.
 */
export declare function addSpin(doc: AnimationDoc, id: string, options?: SpinOptions): AnimationDoc | null;
export interface FlickerOptions {
    /** How far it dims (or shrinks), 0 to 1. Default 0.25. */
    amount?: number;
    /** About how often it wavers, in ms. Default 180. */
    period?: number;
    /** Uneven, like a flame, rather than a steady pulse. Default true. */
    noise?: boolean;
    target?: 'opacity' | 'scale' | 'intensity';
}
export declare const FLICKER_DEFAULTS: {
    readonly amount: 0.25;
    readonly period: 180;
};
/** A flame's flicker or a steady glow's pulse, on the opacity or the size (ghost-descent's lamps). */
export declare function addFlicker(doc: AnimationDoc, id: string, options?: FlickerOptions): AnimationDoc | null;
export interface ScrollOptions {
    /**
     * Pixels a second across (positive to the right). With `distance`, pixels for each pixel travelled: -1 keeps pace
     * with the ground going by, -0.5 is a background half as far. Default -40, or -0.5 with `distance`.
     */
    speedX?: number;
    /** Pixels a second down (positive), or with `distance` for each pixel travelled. Default 0. */
    speedY?: number;
    /**
     * Repeat edge to edge along x, y or both, covering the frame; `none` only slides; `auto` repeats along the way it
     * moves (across, up and down, or both for a slant). Default `auto`.
     */
    tile?: 'x' | 'y' | 'both' | 'none' | 'auto';
    /** `time`: steadily. `distance`: follows a `distance` parameter the game sets, so it never skids. Default `time`. */
    by?: 'time' | 'distance';
}
export declare const SCROLL_DEFAULTS: {
    readonly speedX: -40;
    readonly speedY: 0;
    readonly share: -0.5;
};
/** The axes a scroll moving this way repeats along: across, up and down, both for a slant, none when it is still. */
export declare function scrollTile(speedX: number, speedY: number): 'x' | 'y' | 'both' | undefined;
/**
 * A scroll's speed and direction from its two speeds: how fast, and which way in degrees (0 is right, 90 up, 180 left,
 * 270 down, as on a compass rose drawn on the screen). A still one points right.
 */
export declare function scrollPolar(speedX: number, speedY: number): {
    speed: number;
    direction: number;
};
/** The two speeds of a scroll going `speed` toward `direction` degrees (0 right, 90 up), rounded. */
export declare function scrollVector(speed: number, direction: number): {
    speedX: number;
    speedY: number;
};
/**
 * Slides a layer and, for a picture, repeats it edge to edge so it never runs out: clouds, water, an endless
 * background. Steadily, or following the `distance` parameter (a background that keeps pace with a walk).
 */
export declare function addScroll(doc: AnimationDoc, id: string, options?: ScrollOptions): AnimationDoc | null;
export interface ParallaxOptions extends Omit<ScrollOptions, 'speedX' | 'speedY'> {
    /** The front layer's speed (the full speed), as Scroll's: pixels a second, or with `distance` a share of it. */
    speedX?: number;
    speedY?: number;
    /** The furthest layer's share of the full speed, 0 to 1. Default 0.2. */
    back?: number;
    /** A share for a layer, by id, in place of the one its depth gives (the dialog's list). */
    shares?: Record<string, number>;
}
export declare const PARALLAX_DEFAULTS: {
    readonly back: 0.2;
};
/**
 * The pictures Parallax scrolls, furthest back first (the order they are drawn in), each with its share of the full
 * speed: the furthest at `back`, the front one at 1, the ones between evenly spaced. Which pictures: those in the group
 * `id` (in groups inside it too); with a layer that is not a group, it and the pictures beside it (the same parent);
 * with none, the pictures at the top level. A layer in `shares` keeps its own share. Empty when there is no picture.
 */
export declare function parallaxLayers(doc: AnimationDoc, id: string | undefined, back?: number, shares?: Record<string, number>): {
    id: string;
    share: number;
}[];
/**
 * Parallax: every picture `parallaxLayers` finds scrolls at its own share of one speed, the back ones slow and the
 * front ones fast, so a few background layers read as depth. It writes a Scroll on each (in place of one it had), so
 * making it again replaces them, and each can be changed later in the Inspector. Null when there is no picture.
 */
export declare function addParallax(doc: AnimationDoc, id: string | undefined, options?: ParallaxOptions): AnimationDoc | null;
/** Changes a layer's behavior at `index` (the inspector). Null when there is none, or the result is not valid. */
export declare function patchBehavior(doc: AnimationDoc, id: string, index: number, patch: Partial<AnimBehavior>): AnimationDoc | null;
/**
 * A scroll set to run steadily (`time`) or to follow the distance travelled (`distance`), keeping its direction and
 * repeat. Its speed changes units (pixels a second, or pixels for each pixel travelled), so it starts again from that
 * kind's default speed: 40 px/s, or half the distance. Following the distance adds the `distance` parameter when the
 * animation has none. Null when the behavior at `index` is no scroll, or already runs that way.
 */
export declare function setScrollPace(doc: AnimationDoc, id: string, index: number, pace: 'time' | 'distance'): AnimationDoc | null;
/** Whether anything in the animation follows the distance travelled (a scroll, a rolling wheel). */
export declare function followsDistance(doc: AnimationDoc): boolean;
export interface LiveSpringOptions {
    /** Swings a second: low is loose and slow, high is stiff. Default 3. */
    stiffness?: number;
    /** 0 to 1: how quickly a swing dies down (1: no overshoot). Default 0.3. */
    damping?: number;
    /** A pull down, px/s². Default 0. */
    gravity?: number;
    /** How hard moving air pushes it, px/s² for each px/s. Default `SPRING_AIR`. */
    air?: number;
    /** Feel the `wind` parameter (added when the animation has none). */
    wind?: boolean;
}
export declare const LIVE_SPRING_DEFAULTS: {
    readonly stiffness: 3;
    readonly damping: 0.3;
    readonly gravity: 0;
    readonly air: 10;
};
/**
 * A live Spring on a bone: it and the bones under it swing as it plays, from how they really move (a turn, the scene
 * carrying it, the travel speed, the wind). Null on anything but a bone.
 */
export declare function addSpring(doc: AnimationDoc, id: string, options?: LiveSpringOptions): AnimationDoc | null;
/** Takes a layer's behavior at `index` away. */
export declare function removeBehavior(doc: AnimationDoc, id: string, index: number): AnimationDoc | null;
export interface WaveOptions {
    /** How far the far end moves, as a share of the picture (0 to 1). Default 0.08. */
    amount?: number;
    /** One wave, in ms. Default 1400. */
    period?: number;
    /** How many waves along the picture at once. Default 1. */
    waves?: number;
    /** The edge it is held by. Default left (a flag on a pole to its left). */
    pin?: 'left' | 'right' | 'top' | 'bottom';
    /** Follow a `wind` parameter the game sets: its size grows the wave. */
    wind?: boolean;
}
export declare const WAVE_DEFAULTS: {
    readonly amount: 0.08;
    readonly period: 1400;
    readonly waves: 1;
};
/** A flag's or a cape's wave, on a meshed picture: still at the edge it is held by, growing toward the far end. */
export declare function addWave(doc: AnimationDoc, id: string, options?: WaveOptions): AnimationDoc | null;
/**
 * A sway chain written as rotation keys into one clip, instead of a behavior in every state: so a ponytail can sway
 * gently in idle and hard in a run. The swing is the behavior's (each link later and further than the one above); the
 * period is fitted so the clip holds a whole number of swings and loops cleanly. `push` leans the chain steadily. The
 * keys add to what each link's rotation keys did in the clip; a sway behavior already on the links is taken off, so
 * it does not sway twice. Wind cannot follow the game here (keys are fixed). Null without the clip or the layer.
 */
export declare function bakeSwayChain(doc: AnimationDoc, clipId: string, id: string, options?: Omit<SwayChainOptions, 'wind'>): AnimationDoc | null;
export interface TrailOptions {
    /** How many copies, 1 to 8. Default 4. */
    count?: number;
    /** Ms between copies. Default 40. */
    gap?: number;
    /** The nearest copy's opacity, 0 to 1. Default 0.5. */
    opacity?: number;
    /** How much fainter the last copy is than the nearest, 0 to 1. Default 0.8. */
    fade?: number;
    /** Draw the copies in this color (`#rrggbb`). */
    tint?: string;
    /** Blend the copies (Add for a glowing streak). */
    blend?: AnimBlend;
}
export declare const TRAIL_DEFAULTS: {
    readonly count: 4;
    readonly gap: 40;
    readonly opacity: 0.5;
    readonly fade: 0.8;
};
/**
 * Afterimage: the layer and everything in it drawn again behind itself at a few earlier moments, each fainter (speed,
 * a dash, an anime streak with Add and a tint). It shows only while the layer moves; its Trail keys say when it shows.
 */
export declare function addTrail(doc: AnimationDoc, id: string, options?: TrailOptions): AnimationDoc | null;
/** A Tilt-shift's band and blur, as shares of the animation's height where they depend on it. */
export declare const TILT_SHIFT_DEFAULTS: {
    readonly focus: 0.6;
    readonly band: 0.2;
    readonly blur: 6;
};
/**
 * Tilt-shift (plan 035, "Camera effects"): sharp in a band `band` pixels tall around `focus` pixels down, blurred
 * beyond (up to `blur` pixels): a miniature look. On the camera (where Generate puts it) it is over the whole screen,
 * measured down the frame; on another layer (as it was made before the camera), over that layer, down the animation.
 * Left out: the band at 60% down, a fifth of the animation tall.
 */
export declare function addTiltShift(doc: AnimationDoc, id: string, options?: {
    focus?: number;
    band?: number;
    blur?: number;
}): AnimationDoc | null;
/**
 * The animation with a camera, and the camera's name: its own, else a new one at its home, at the top (where the canvas
 * was, so nothing moves on the screen). For the screen effects, which go on the camera.
 */
export declare function withCamera(doc: AnimationDoc): {
    doc: AnimationDoc;
    id: string;
} | null;
/**
 * Moves a layer's Tilt-shift and Bloom onto the camera (adding one at its home if there is none), with their Focus and
 * Bloom keys in every clip, in place of any the camera has. They were made on a group holding the scene, in the
 * animation's pixels; on the camera they are in the frame's, so the band, the blur and the spread are measured from the
 * camera's frame at rest (its top and its zoom). Null when the layer has none, or the camera has no room for them.
 */
export declare function moveScreenEffects(doc: AnimationDoc, from: string): AnimationDoc | null;
export declare const BLOOM_DEFAULTS: {
    readonly threshold: 0.7;
    readonly strength: 1;
    readonly radius: 8;
};
/** Bloom: the bright parts of the layer and everything in it blurred and added back, so lights bleed into the dark. */
export declare function addBloom(doc: AnimationDoc, id: string, options?: {
    threshold?: number;
    strength?: number;
    radius?: number;
}): AnimationDoc | null;
export declare const SHAKE_DEFAULTS: {
    readonly amount: 6;
    readonly turn: 2;
    readonly rate: 18;
    readonly decay: 400;
};
/**
 * Shake: the layer jolted about its place (`amount` px, `turn` degrees, `rate` jolts a second). With `decay` and a clip,
 * an impact: its Shake keys in that clip go from full at the start down to nothing `decay` ms later (easing out), so it
 * dies away; else it shakes all the time.
 */
export declare function addShake(doc: AnimationDoc, id: string, options?: {
    amount?: number;
    turn?: number;
    rate?: number;
    decay?: number;
    clip?: string;
}): AnimationDoc | null;
