import { type AnimationDoc } from './animationDoc';
/**
 * The starting points of the New animation menu (plan 035). Each is a small, valid document with no pictures yet:
 * the editor fills it in. Names avoid "Scene", which stories and plan 032 already use.
 */
export declare const ANIMATION_TEMPLATES: readonly ["blank", "character", "skeleton", "prop", "composition", "sinRig"];
export type AnimationTemplate = (typeof ANIMATION_TEMPLATES)[number];
export declare const isAnimationTemplate: (value: unknown) => value is AnimationTemplate;
/** A fresh copy of a template, so callers can change it freely. */
export declare function animationTemplate(name: AnimationTemplate): AnimationDoc;
/** Reads text as an animation document: the parsed document, or null when it is not valid JSON or not a valid document. */
export declare function parseAnimationDoc(text: string): AnimationDoc | null;
