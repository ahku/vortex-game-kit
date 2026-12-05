import type { AnimationDoc, AnimationProfile } from '../../schema/types/index';
/**
 * Sets what the animation is made for. Standard is the default and is stored as no field at all. Nothing is removed
 * when the profile changes: layers the profile does not allow are reported by `profileIssues`, not deleted.
 */
export declare function setProfile(doc: AnimationDoc, profile: AnimationProfile): AnimationDoc | null;
/**
 * What a game sprite, an effect or a Sprite document may not hold: a layer that scrolls (the game or scene moves its own backgrounds), a
 * camera or a screen effect (a Tilt-shift or a Bloom: whoever shows it owns the screen). A game sprite has no emitter
 * either (a game spawns its own particles); an effect may (a spark's burst is the effect), but has no states, skins,
 * travel speed or ground line (it plays once where it is put).
 */
export type ProfileIssue = 'scroll' | 'emitter' | 'camera' | 'screenEffect' | 'state' | 'skin' | 'travel' | 'ground' | 'layer' | 'inOut';
/** Behaviors that work on the whole screen, so they belong on the camera (plan 035, "Screen effects"). */
export declare const SCREEN_EFFECTS: ReadonlySet<string>;
/**
 * What the profile does not allow, each with what it is (the editor says it in words) and the id of what holds it: a
 * layer, or a state, skin or clip (the ground line has none). A standard animation allows everything. Sound, video and
 * text layers add their checks here when they exist (plan 035).
 */
export declare function profileIssues(doc: AnimationDoc): {
    id: string;
    issue: ProfileIssue;
}[];
