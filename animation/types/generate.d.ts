import { type AnimationDoc, type AnimKeyframe, type AnimLoop, type AnimNode, type AnimNodeTracks, type AnimGenerated, type BoneRole } from '../../schema/types/index';
/**
 * What the generators (walk, run, idle, jump) share: sampling a motion into keys, smooth bumps and easing, the legs of
 * a rig found by role with the sums that keep a foot on the ground, and writing the result into a clip and the state
 * that plays it. Every angle is in degrees and is added to the bone's rest turn, as keys are. On a rig facing right, a
 * positive turn swings a hanging limb (a leg, an arm) back and tips an upright one (the spine) forward; `side` is -1
 * for a rig facing left, which mirrors every turn.
 */
export declare const RAD: number;
/** A phase brought into 0 to 2 pi. */
export declare const wrap: (phase: number) => number;
/** A smooth rise and fall from 0 to `peak` and back, between `from` and `to` (0 outside). */
export declare function bump(q: number, from: number, to: number, peak: number): number;
export declare const round: (n: number) => number;
/** A looping track: `f` takes the phase (0 to 2 pi) and is sampled evenly, ending on the value it starts at. */
export declare function cycle(length: number, f: (phase: number) => number, steps?: number): AnimKeyframe[];
/** A track for a motion that plays once: `f` takes the share of the clip played (0 to 1), sampled `steps` times. */
export declare function once(length: number, f: (u: number) => number, steps?: number): AnimKeyframe[];
/** The value at `u` along points `[u, value]` (in order), eased in and out between each two. */
export declare function through(points: readonly (readonly [number, number])[], u: number): number;
/** A bone found by role (or named like it), or undefined. */
export declare function boneOf(doc: AnimationDoc, role: BoneRole): Extract<AnimNode, {
    type: 'bone';
}> | undefined;
/** One leg of a rig, by role, with what the sums need. */
export interface Leg {
    thigh: string;
    shin: string;
    foot?: string;
    thighLength: number;
    shinLength: number;
    footLength: number;
    /** The shin's rest turn from the thigh (a rig standing with bent knees). */
    shinRest: number;
    /** The foot's rest turn from the shin. */
    footRest: number;
}
export declare function legOf(doc: AnimationDoc, side: 'l' | 'r'): Leg | null;
/** How far below the hip the ankle is with the thigh turned `thigh` and the knee `knee` from rest (degrees). */
export declare function reachOf(leg: Leg, thigh: number, knee: number): number;
/** How far below the hip the ankle is standing at rest. */
export declare const standingOf: (leg: Leg) => number;
/**
 * The thigh and knee turns (degrees, both 0 or more) that put the ankle `depth` below the hip and straight under it: the
 * leg of a crouch with the foot planted. The knee goes forward. A depth past the leg's length stays straight.
 */
export declare function crouchOf(leg: Leg, depth: number): {
    thigh: number;
    knee: number;
};
/**
 * How far the toes may point down (degrees) before they go through the ground, with the ankle `height` above it: the
 * foot pivots on its toe. No limit when the foot cannot reach the ground (it is shorter than the height, or there is
 * none): a foot pointed back along a tucked shin turns well past straight down.
 */
export declare function toesDownMax(leg: Leg, height: number): number;
/**
 * The key that points a foot the way the character faces after the thigh and knee turned (so its sole is level), with
 * the toes turned `toesDown` degrees down. Hanging from a shin that points down, a foot turned -90 points right.
 */
export declare function footKey(leg: Leg, side: 1 | -1, thigh: number, knee: number, toesDown: number): number;
/**
 * Writes generated tracks into a clip, made if it is not there: they replace the tracks of the same bones and leave the
 * rest (a head turn, a tail, pictures). `loop` is kept for a clip that has one unless `forceLoop`. Markers of the same
 * names are replaced. In a game sprite the clip gets a state of its own name when no state plays it, going on to
 * `next` if that state exists. The bones moved get their side's color unless they have one.
 */
export declare function writeClip(doc: AnimationDoc, id: string, tracks: Record<string, AnimNodeTracks>, options: {
    length: number;
    loop: AnimLoop;
    forceLoop?: boolean;
    markers?: {
        t: number;
        name: string;
    }[];
    next?: string;
    /** Ms of fade from the state before, for a state made here. */
    blend?: number;
    /** Make the state in any animation, not only a game sprite (a jump whose moving the game does needs its states). */
    state?: boolean;
    /** How fast the feet carry the character (px/s), set on the state that plays the clip (see `AnimState.speed`). */
    speed?: number;
}): AnimationDoc;
/**
 * The upper body's twist in a side view (plan 035, generators): a turning chest shows as the shoulders sliding, the
 * near one forward as its arm swings forward and back as it swings back, and the hips sliding the other way with
 * their legs, a counter-twist. It moves the shoulder and hip bones (`addTwistBones`), which the arms and thighs hang
 * from, so their own turns are untouched; a rig without them gets no twist (sliding the arms themselves would only
 * pull them off the body). Written as place keys, `twist` pixels on the stage (forward is the way the character
 * faces), turned into each bone's parent's directions: a shoulder hangs from a spine that points up, where its x is up
 * the spine. `armBack(p)` is how far back the left arm is at phase `p`, -1 to 1 (the right is half a cycle later); the
 * left thigh is forward when the left arm is back. A chest picture bound to the spine stretches and squeezes with the
 * shoulders.
 */
export declare function twistTracks(doc: AnimationDoc, side: 1 | -1, twist: number, keys: (f: (phase: number) => number) => AnimKeyframe[], armBack: (phase: number) => number): Record<string, AnimNodeTracks>;
/** Adds tracks into a clip's tracks by node, keeping the tracks a node already has. */
export declare function mergeTracks(into: Record<string, AnimNodeTracks>, add: Record<string, AnimNodeTracks>): Record<string, AnimNodeTracks>;
/**
 * A head lean (plan 035, generators): the head tipped `degrees` forward (negative: back), held through the cycle, on
 * the head bone, or the neck when the rig has no head bone; added to the turn the generator already gives it (a run's
 * neck takes back some of the body's lean). Merged into `tracks`.
 */
export declare function leanHead(doc: AnimationDoc, tracks: Record<string, AnimNodeTracks>, side: 1 | -1, degrees: number, keys: (f: (phase: number) => number) => AnimKeyframe[]): Record<string, AnimNodeTracks>;
/**
 * Notes on a clip which generator made its motion and with what settings (one note per generator and layer, replacing
 * the one before), so Generate can open with them again. The document unchanged when there is no such clip.
 */
export declare function rememberGenerated(doc: AnimationDoc, clipId: string, note: AnimGenerated): AnimationDoc;
/** The settings a generator was last made with in a clip (for that layer), if it noted them. */
export declare function generatedSettings(doc: AnimationDoc, clipId: string | undefined, by: string, layer?: string): AnimGenerated['settings'] | undefined;
/**
 * How long a thigh bone is on the stage for each of its own pixels (what scales the rig), so a speed worked out from
 * bone lengths is in the animation's pixels.
 */
export declare function boneStageScale(doc: AnimationDoc, id: string): number;
