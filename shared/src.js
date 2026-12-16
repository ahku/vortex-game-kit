import { z } from "zod";
//#region ../schema/src/common.ts
/** Current story/strings/collection format version. Bump with a migration in migrate.ts. */
var SCHEMA_VERSION = 1;
/** Stable identifier for scenes, steps, characters, sequences, string keys, event names, exits. */
var Id = z.string().regex(/^[A-Za-z][A-Za-z0-9_-]{0,63}$/, "must start with a letter and use only letters, digits, _ or -");
/** Key into a language string table. */
var StringKey = Id;
/** Workspace asset key (a slug, resolved to a file by the host). Lower case only, so "Cathedral" and "cathedral" can never be two assets. */
var AssetKey = z.string().regex(/^[a-z0-9][a-z0-9_./-]{0,127}$/, "asset keys use lower-case letters, digits, _ . / -");
/** Whether a string has a control character (0–31 or 127); a regex for it trips the no-control-regex lint rule. */
var hasControlChar = (value) => [...value].some((ch) => ch.charCodeAt(0) <= 31 || ch.charCodeAt(0) === 127);
/**
* A file's name as people write it (plan 037): any Unicode, 1 to 255 characters, folders separated by `/`, no control
* characters, no spaces at either end, and not starting with `asset:`. Unique among the files of one folder, ignoring
* case, so documents never rely on it; it is what a placeholder (a file not uploaded yet) is called.
*/
var AssetName = z.string().min(1).max(255).refine((value) => value === value.trim() && !hasControlChar(value) && !value.startsWith("asset:"), "a file name has no control characters, no spaces at the ends and does not start with \"asset:\"");
/** The id of a file in a reference: `asset:<id>` (the ids the studio makes use letters, digits, `_` and `-`). */
var ASSET_ID_REF = /^asset:([A-Za-z0-9_-]{1,64})$/;
/**
* What a document writes to point at a file (plan 037): `asset:<id>` for a file that exists, or a bare name for a
* placeholder (and for documents made before ids, until they are converted). Older lower-case keys are valid names.
*/
var AssetRef = z.union([z.string().regex(ASSET_ID_REF), AssetName]);
/** Asset reference that may be empty: an empty string is an unlinked placeholder. */
var AssetRefOrEmpty = z.union([z.literal(""), AssetRef]);
/** Flag name. Dots allow namespacing, e.g. "monk.trusted". */
var FlagName = z.string().regex(/^[A-Za-z][A-Za-z0-9_.-]{0,63}$/, "flag names start with a letter; letters, digits, _ . - allowed");
var FlagValue = z.union([
	z.boolean(),
	z.number(),
	z.string()
]);
/** BCP-47-ish language tag: "en", "zh", "zh-Hans", "pt-BR". */
var LangCode = z.string().regex(/^[a-z]{2,3}(-[A-Za-z0-9]{2,8})*$/, "use a language tag such as en or zh-Hans");
/** Named stage positions for portraits and objects. */
var SLOTS = [
	"far-left",
	"left",
	"center",
	"right",
	"far-right"
];
var Slot = z.enum(SLOTS);
/** Free position on the 16:9 stage, normalized 0-1 (origin top-left). */
var Pos = z.strictObject({
	x: z.number().min(0).max(1),
	y: z.number().min(0).max(1),
	scale: z.number().positive().max(10).optional()
});
/** A color as #rrggbb. */
var HexColor$1 = z.string().regex(/^#[0-9a-fA-F]{6}$/, "use a color written as #rrggbb, such as #000000");
var DurationMs = z.number().int().min(0).max(6e5);
var Unit = z.number().min(0).max(1);
//#endregion
//#region ../schema/src/conditions.ts
var ConditionSchema = z.lazy(() => z.union([
	z.strictObject({
		flag: FlagName,
		is: FlagValue
	}),
	z.strictObject({
		flag: FlagName,
		isNot: FlagValue
	}),
	z.strictObject({
		flag: FlagName,
		gt: z.number()
	}),
	z.strictObject({
		flag: FlagName,
		gte: z.number()
	}),
	z.strictObject({
		flag: FlagName,
		lt: z.number()
	}),
	z.strictObject({
		flag: FlagName,
		lte: z.number()
	}),
	z.strictObject({ completed: Id }),
	z.strictObject({ and: z.array(ConditionSchema).min(1) }),
	z.strictObject({ or: z.array(ConditionSchema).min(1) }),
	z.strictObject({ not: ConditionSchema })
]));
/** Operation that changes a flag. */
var SetOpSchema = z.union([z.strictObject({
	flag: FlagName,
	to: FlagValue
}), z.strictObject({
	flag: FlagName,
	add: z.number()
})]);
/** Every flag name a condition reads. */
function conditionFlags(cond, out = /* @__PURE__ */ new Set()) {
	if ("flag" in cond) out.add(cond.flag);
	else if ("and" in cond) cond.and.forEach((c) => conditionFlags(c, out));
	else if ("or" in cond) cond.or.forEach((c) => conditionFlags(c, out));
	else if ("not" in cond) conditionFlags(cond.not, out);
	return out;
}
/** True if the condition (or any nested one) uses `completed`. */
function conditionUsesCompleted(cond) {
	if ("completed" in cond) return true;
	if ("and" in cond) return cond.and.some(conditionUsesCompleted);
	if ("or" in cond) return cond.or.some(conditionUsesCompleted);
	if ("not" in cond) return conditionUsesCompleted(cond.not);
	return false;
}
//#endregion
//#region ../schema/src/effects.ts
/** Screen effects, taken from the prototype editors (see docs/PROTOTYPES.md). */
var EFFECT_NAMES = [
	"shake",
	"flash-white",
	"flash-red",
	"zoom",
	"blur",
	"glitch",
	"fade-black",
	"rain",
	"snow",
	"embers",
	"dream-glow",
	"old-film",
	"vignette"
];
var EffectName = z.enum(EFFECT_NAMES);
/** Rate multiplier: 1 is the normal pace, 2 twice as fast. */
var Speed = z.number().min(.1).max(5);
/** Scale multiplier for the effect's elements (drop length, flake size, glow spread...). 1 is normal. */
var Size$1 = z.number().min(.1).max(5);
/**
* The settings every effect can carry, in a stage `effect` operation and in a sequence `effect` item.
* Which of them an effect actually honours is listed in EFFECT_SPECS, which is also what the editor
* builds its controls from. Settings an effect does not use are ignored, never an error.
*/
var effectSettingsShape = {
	/** How long it lasts, in ms. Defaults per effect (see EFFECT_SPECS). */
	durationMs: DurationMs.optional(),
	/** Strength, 0-1: how far the shake moves, how dense the rain is, how dark the vignette. */
	intensity: Unit.optional(),
	/** Pace multiplier: shake frequency, fall speed, flicker rate. */
	speed: Speed.optional(),
	/** Element size multiplier: streak length, flake size, glow spread. */
	size: Size$1.optional()
};
var strength = (label, def) => ({
	label,
	min: 0,
	max: 1,
	step: .05,
	default: def
});
var speed$1 = (label = "Speed") => ({
	label,
	min: .25,
	max: 4,
	step: .05,
	default: 1
});
var size = (label) => ({
	label,
	min: .25,
	max: 4,
	step: .05,
	default: 1
});
/** What each effect supports. The single source of truth for hosts and for the editor's controls. */
var EFFECT_SPECS = {
	shake: {
		label: "Shake",
		defaultDurationMs: 700,
		params: {
			intensity: strength("Strength", .7),
			speed: speed$1("Shakes per second")
		}
	},
	"flash-white": {
		label: "White flash",
		defaultDurationMs: 400,
		params: { intensity: strength("Brightness", .9) }
	},
	"flash-red": {
		label: "Red flash",
		defaultDurationMs: 500,
		params: { intensity: strength("Brightness", .8) }
	},
	zoom: {
		label: "Zoom pulse",
		defaultDurationMs: 1200,
		params: { intensity: strength("How far", .6) }
	},
	blur: {
		label: "Blur",
		defaultDurationMs: 1500,
		params: { intensity: strength("Amount", .6) }
	},
	glitch: {
		label: "Glitch",
		defaultDurationMs: 700,
		params: {
			intensity: strength("Strength", .7),
			speed: speed$1("Glitch rate")
		}
	},
	"fade-black": {
		label: "Fade to black",
		defaultDurationMs: 2e3,
		params: {}
	},
	rain: {
		label: "Rain",
		defaultDurationMs: 5e3,
		params: {
			intensity: strength("Visibility", .7),
			speed: speed$1("Fall speed"),
			size: size("Drop length")
		}
	},
	snow: {
		label: "Snow",
		defaultDurationMs: 5e3,
		params: {
			intensity: strength("Visibility", .8),
			speed: speed$1("Fall speed"),
			size: size("Flake size")
		}
	},
	embers: {
		label: "Embers",
		defaultDurationMs: 5e3,
		params: {
			intensity: strength("Visibility", .8),
			speed: speed$1("Rise speed"),
			size: size("Ember size")
		}
	},
	"dream-glow": {
		label: "Dream glow",
		defaultDurationMs: 4e3,
		params: {
			intensity: strength("Glow", .7),
			speed: speed$1("Pulse rate"),
			size: size("Spread")
		}
	},
	"old-film": {
		label: "Old film",
		defaultDurationMs: 6e3,
		params: {
			intensity: strength("Grain", .7),
			speed: speed$1("Flicker rate")
		}
	},
	vignette: {
		label: "Vignette",
		defaultDurationMs: 3e3,
		params: {
			intensity: strength("Darkness", .85),
			size: size("Reach")
		}
	}
};
/**
* Fill in an effect's missing settings from its spec. Every host should call this so that "no value"
* means the same thing everywhere. Settings an effect does not support resolve to 1 (speed, size)
* or 0.7 (intensity) and are ignored by the host.
*/
function resolveEffect(op) {
	const spec = EFFECT_SPECS[op.name];
	return {
		name: op.name,
		durationMs: op.durationMs ?? spec.defaultDurationMs,
		intensity: op.intensity ?? spec.params.intensity?.default ?? .7,
		speed: op.speed ?? spec.params.speed?.default ?? 1,
		size: op.size ?? spec.params.size?.default ?? 1
	};
}
//#endregion
//#region ../schema/src/portrait.ts
/**
* How character portraits are shown. A speaker's small **dialog portrait** shows in the dialog box; a large **stage portrait**
* is something the author asks for, per line (see `LinePortraitSchema`).
*/
/** Which kinds of portrait a story shows. `both` is the default. */
var PORTRAIT_SHOWS = [
	"both",
	"stage",
	"dialog",
	"none"
];
var PortraitShowSchema = z.enum(PORTRAIT_SHOWS);
/**
* What a story shows by default when someone speaks. A stage portrait that the author asks for (a line's own choice, or
* a stage change that puts someone on stage) shows whatever the story says.
*/
var showsStage = (show) => show === "both" || show === "stage";
var showsDialog = (show) => show === "both" || show === "dialog";
/** Which side of the dialog box the face sits on. `follow` puts it on the side the speaker stands on. */
var FACE_SIDES = [
	"left",
	"right",
	"follow"
];
var FaceSideSchema = z.enum(FACE_SIDES);
/** How much the non-speakers on stage are toned down while someone speaks. */
var PORTRAIT_TONES = [
	"off",
	"subtle",
	"strong"
];
var PortraitToneSchema = z.enum(PORTRAIT_TONES);
/** How a portrait arrives and leaves: appears at once, fades, or slides in from the side while fading. */
var PORTRAIT_ANIMATIONS = [
	"cut",
	"fade",
	"slide"
];
var PortraitAnimationSchema = z.enum(PORTRAIT_ANIMATIONS);
/** The story-level choices. Every field is optional; no value means the default. */
var PortraitSettingsSchema = z.strictObject({
	show: PortraitShowSchema.optional(),
	faceSide: FaceSideSchema.optional(),
	tone: PortraitToneSchema.optional(),
	/** Independent non-speaker darkening; absent follows the legacy tone setting. */
	dim: PortraitToneSchema.optional(),
	/** Shrink non-speakers independently of darkening. Off by default. */
	shrink: z.boolean().optional(),
	animation: PortraitAnimationSchema.optional()
});
/** New emphasis controls are resolved separately while older renderers still consume `tone`. */
function resolvePortraitEmphasis(own) {
	return {
		dim: own?.dim ?? own?.tone ?? "subtle",
		shrink: own?.shrink ?? false
	};
}
var DEFAULT_PORTRAIT_SETTINGS = {
	show: "both",
	faceSide: "left",
	tone: "subtle",
	animation: "fade"
};
function resolvePortraitSettings(own) {
	return {
		show: own?.show ?? DEFAULT_PORTRAIT_SETTINGS.show,
		faceSide: own?.faceSide ?? DEFAULT_PORTRAIT_SETTINGS.faceSide,
		tone: own?.tone ?? DEFAULT_PORTRAIT_SETTINGS.tone,
		animation: own?.animation ?? DEFAULT_PORTRAIT_SETTINGS.animation
	};
}
/** What toning down does to a portrait that is not speaking: brightness, color and how far it steps back. */
var TONE_LOOK = {
	subtle: {
		brightness: .8,
		saturate: 1,
		scale: 1
	},
	strong: {
		brightness: .55,
		saturate: .7,
		scale: .96
	}
};
/** The most a character can add to the story's dimming of non-speakers. */
var MAX_DIM_EXTRA = .5;
/** However dim the story and a character together ask for, a picture never goes darker than this. */
var MAX_DIMMING = .9;
/**
* How one non-speaking portrait is toned down: the story's level, plus the character's own extra darkening on top.
* `off` tones nothing down whatever the extra; the extra is relative to the story's level, not a replacement.
*/
function toneLookFor(level, extra = 0) {
	if (level === "off") return {
		brightness: 1,
		saturate: 1,
		scale: 1
	};
	const look = TONE_LOOK[level];
	return {
		...look,
		brightness: 1 - Math.min(MAX_DIMMING, 1 - look.brightness + extra)
	};
}
/**
* What a line does with the speaker's large picture.
* - `face`: nothing; only the face in the dialog box (a voice from off-stage). Hidden.
* - `temporary`: a large picture for this line only. The default, when the speaker has a picture to show.
* - `stage`: put the speaker on stage, where they stay until taken off or replaced.
* - `leave`: the speaker, if on stage, speaks this line and then leaves.
*/
var PORTRAIT_PICTURES = [
	"face",
	"temporary",
	"stage",
	"leave"
];
var PortraitPictureSchema = z.enum(PORTRAIT_PICTURES);
/**
* Where a portrait is drawn among the others on stage. Without a choice the speaker is in front and the rest stand
* in the order they arrived; `back` and `front` keep a portrait behind or in front of everyone else.
*/
var PORTRAIT_LAYERS = ["back", "front"];
var PortraitLayerSchema = z.enum(PORTRAIT_LAYERS);
/** What to do when the position a portrait wants already holds someone. */
var PORTRAIT_IF_TAKEN = ["replace", "share"];
var PortraitIfTakenSchema = z.enum(PORTRAIT_IF_TAKEN);
/** A line's portrait choices. Every field is optional; an absent one means "automatic". */
var LinePortraitSchema = z.strictObject({
	picture: PortraitPictureSchema.optional(),
	/** Where to stand: a named position, else the character's home position. */
	slot: Slot.optional(),
	/** Free placement instead of a named position. */
	pos: Pos.optional(),
	ifTaken: PortraitIfTakenSchema.optional(),
	/** Mirror this placement, on top of the picture's own mirror. */
	flip: z.boolean().optional(),
	/** Keep the speaker's stage portrait behind or in front of the others; absent is automatic. */
	layer: PortraitLayerSchema.optional(),
	/** Which side of the dialog box the dialog portrait sits on for this line. */
	faceSide: FaceSideSchema.optional(),
	/** Which kinds of portrait this line shows by itself; absent follows the story. */
	show: PortraitShowSchema.optional(),
	/** Tone down the others for this line (true) or keep everyone lit (false); absent follows the story. */
	toneDown: z.boolean().optional(),
	/** How the stage portrait arrives or leaves on this line; absent follows the story. */
	animation: PortraitAnimationSchema.optional()
});
/** The three positions the editor offers. The schema keeps the older far-left and far-right for existing stories. */
var PORTRAIT_POSITIONS = [
	"left",
	"center",
	"right"
];
var DEFAULT_PORTRAIT_POSITION = "left";
//#endregion
//#region ../schema/src/stage.ts
/** Scene mood presets, taken from the prototype editors. */
var TONE_MOODS = [
	"dawn",
	"day",
	"dusk",
	"night",
	"storm",
	"dream"
];
var ToneMood = z.enum(TONE_MOODS);
/**
* How a new background replaces the old one. `fade` is the cross-fade (the default, so older stories do not change),
* `cut` swaps at once and `blur` dissolves through a soft focus. Only the background follows the style.
*/
var BG_STYLES = [
	"fade",
	"cut",
	"blur"
];
var BgStyleSchema = z.enum(BG_STYLES);
/**
* A stage operation changes what is on screen. The engine folds these over the steps to compute the
* stage at any step, so save/load, skip and "preview from here" all work from one mechanism.
* Things stay on stage until changed or removed.
*/
/** A brightness multiplier. 1 is the picture as drawn; the bounds keep a picture from going black or burning out. */
var BRIGHTNESS_MIN = .25;
var BRIGHTNESS_MAX = 2;
var Brightness = z.number().min(BRIGHTNESS_MIN).max(2);
var StageOpSchema = z.discriminatedUnion("op", [
	z.strictObject({
		op: z.literal("bg"),
		asset: AssetRef,
		fadeMs: DurationMs.optional(),
		style: BgStyleSchema.optional()
	}),
	z.strictObject({
		op: z.literal("music"),
		asset: AssetRef.nullable(),
		fadeMs: DurationMs.optional(),
		volume: Unit.optional()
	}),
	z.strictObject({
		op: z.literal("sfx"),
		asset: AssetRef,
		volume: Unit.optional()
	}),
	z.strictObject({
		op: z.literal("enter"),
		who: Id,
		slot: Slot.optional(),
		pos: Pos.optional(),
		expr: z.string().max(64).optional(),
		/** When the position is taken: leave the one there (`share`) or send them off (default). */
		share: z.boolean().optional(),
		/** Mirror this placement, on top of the picture's own mirror. */
		flip: z.boolean().optional(),
		/** Keep the portrait behind or in front of the others; absent is automatic (the speaker in front). */
		layer: PortraitLayerSchema.optional(),
		/** How the portrait arrives; absent follows the story. */
		animation: PortraitAnimationSchema.optional(),
		fadeMs: DurationMs.optional()
	}),
	z.strictObject({
		op: z.literal("exit"),
		who: Id,
		/** How the portrait leaves; absent follows the story. */
		animation: PortraitAnimationSchema.optional(),
		fadeMs: DurationMs.optional()
	}),
	z.strictObject({
		op: z.literal("expr"),
		who: Id,
		expr: z.string().max(64)
	}),
	z.strictObject({
		op: z.literal("show"),
		id: Id,
		asset: AssetRef,
		slot: Slot.optional(),
		pos: Pos.optional(),
		layer: z.enum(["back", "front"]).optional(),
		fadeMs: DurationMs.optional()
	}),
	z.strictObject({
		op: z.literal("hide"),
		id: Id,
		fadeMs: DurationMs.optional()
	}),
	z.strictObject({
		op: z.literal("effect"),
		name: EffectName,
		...effectSettingsShape
	}),
	z.strictObject({
		op: z.literal("tone"),
		mood: ToneMood,
		fadeMs: DurationMs.optional()
	}),
	z.strictObject({
		op: z.literal("dim"),
		amount: Unit
	}),
	z.strictObject({
		op: z.literal("backdrop"),
		brightness: Brightness.optional(),
		blur: Unit.optional()
	}),
	z.strictObject({
		op: z.literal("light"),
		who: Id,
		brightness: Brightness
	}),
	z.strictObject({
		op: z.literal("clear"),
		what: z.enum([
			"portraits",
			"objects",
			"all"
		]),
		/** How the portraits leave; absent follows the story. */
		animation: PortraitAnimationSchema.optional(),
		/** `before`: the portraits leave first and the step's text shows after. Absent (`with`): both happen together. */
		when: z.enum(["with", "before"]).optional()
	})
]);
//#endregion
//#region ../schema/src/sequence.ts
var Time$1 = DurationMs;
var Position = z.union([Slot, Pos]);
/**
* A sequence is a short, self-contained animated beat: a flat list of timed items with absolute
* times in milliseconds. `src: ""` is an unlinked placeholder (what AI-generated data starts as).
* Visuals are a pure function of time so the editor can scrub; audio is scheduled separately.
*/
/** Which part of an image stays in view when it is cropped to fit: a 3 by 3 grid of points, centered by default. */
var IMAGE_FOCUS = [
	"top-left",
	"top",
	"top-right",
	"left",
	"center",
	"right",
	"bottom-left",
	"bottom",
	"bottom-right"
];
var ImageFocusSchema = z.enum(IMAGE_FOCUS);
var ImageFitSchema = z.enum(["cover", "contain"]);
/** How an image arrives or leaves: it fades (the default), or slides in from / out to an edge of the picture. */
var ImageMotionSchema = z.enum([
	"fade",
	"left",
	"right",
	"top",
	"bottom"
]);
/** How a value changes over the segment that starts at a keyframe. More names can be added without a schema change. */
var EASINGS = [
	"linear",
	"in",
	"out",
	"inOut"
];
var EasingSchema = z.enum(EASINGS);
/** A keyframe: `t` is ms after the item's own start, so moving the item moves its animation with it. */
var keyframes = (min, max) => z.array(z.strictObject({
	t: DurationMs,
	value: z.number().min(min).max(max),
	/** Shapes the segment that starts at this keyframe. Omitted means linear. */
	ease: EasingSchema.optional()
})).max(200);
/**
* Keyframe animation of a visual item. Every track adds to the item's own place, size and fade: x and y in frame
* widths and heights, scale as a multiplier (1 is as is), rotation in degrees, opacity as a multiplier (0 to 1).
* Before the first keyframe and after the last the value holds; a track with no keyframes does nothing.
*/
var AnimationSchema = z.strictObject({
	x: keyframes(-5, 5).optional(),
	y: keyframes(-5, 5).optional(),
	scale: keyframes(0, 8).optional(),
	/** Only when width and height scale apart; otherwise `scale` applies to both. */
	scaleY: keyframes(0, 8).optional(),
	rotation: keyframes(-3600, 3600).optional(),
	opacity: keyframes(0, 1).optional()
});
/**
* Layer switches on pictures, text, video and color. `locked` prevents edits and lets clicks on the preview reach
* the layers behind it. `hidden` leaves the layer out of the frame in the editor and the player. Both are absent
* when off.
*/
var layerFlags = {
	locked: z.literal(true).optional(),
	hidden: z.literal(true).optional()
};
var SequenceItemSchema = z.discriminatedUnion("type", [
	z.strictObject({
		type: z.literal("image"),
		...layerFlags,
		startTime: Time$1,
		endTime: Time$1.optional(),
		label: z.string().max(120).optional(),
		src: AssetRefOrEmpty,
		position: Position.optional(),
		/** The part kept in view when the picture is cropped. Omitted means the center. */
		focus: ImageFocusSchema.optional(),
		/** Origin for scaling and rotation. Omitted means center. */
		pivot: ImageFocusSchema.optional(),
		/** How the picture fills its box: `cover` crops it to fill (the default), `contain` shows all of it. */
		fit: ImageFitSchema.optional(),
		/** Mirrored left to right and/or top to bottom, inside its own box. Absent when off. */
		/** A fixed turn, in degrees, about the pivot. Animated pictures turn with their keyframes instead. */
		rotation: z.number().min(-360).max(360).optional(),
		flipX: z.literal(true).optional(),
		flipY: z.literal(true).optional(),
		/** A full-screen picture's size, as a share of the fitted size (1 is 100%). Omitted means 1. */
		scale: z.number().min(.1).max(4).optional(),
		/** A full-screen picture moved from the center, in frame widths and heights. Omitted means centered. */
		offset: z.strictObject({
			x: z.number().min(-1).max(1),
			y: z.number().min(-1).max(1)
		}).optional(),
		/** Fade in over this long from the start. Falls back to the sequence's `defaults`, then none. */
		fadeInMs: DurationMs.optional(),
		/** Fade out over this long before the end (the image's end, or the sequence's). */
		fadeOutMs: DurationMs.optional(),
		/** How it comes in, over the fade-in time. Falls back to the sequence's default, then a plain fade. */
		enter: ImageMotionSchema.optional(),
		/** How it goes out, over the fade-out time. */
		exit: ImageMotionSchema.optional(),
		/** Keyframes for place, size, turn and opacity, on top of everything above. */
		animation: AnimationSchema.optional(),
		/** Animated: only its keyframes move it. The fixed move, size and fades are ignored. Omitted means fixed. */
		animated: z.literal(true).optional()
	}),
	z.strictObject({
		type: z.literal("video"),
		...layerFlags,
		startTime: Time$1,
		/** Cuts the clip here. Omitted ("auto"): it plays to its own end (or until the sequence ends when it loops). */
		endTime: Time$1.optional(),
		label: z.string().max(120).optional(),
		src: AssetRefOrEmpty,
		position: Position.optional(),
		focus: ImageFocusSchema.optional(),
		/** Origin for scaling and rotation. Omitted means center. */
		pivot: ImageFocusSchema.optional(),
		fit: ImageFitSchema.optional(),
		/** Mirrored left to right and/or top to bottom, inside its own box. Absent when off. */
		/** A fixed turn, in degrees, about the pivot. Animated pictures turn with their keyframes instead. */
		rotation: z.number().min(-360).max(360).optional(),
		flipX: z.literal(true).optional(),
		flipY: z.literal(true).optional(),
		/** A full-screen video's size, as a share of the fitted size (1 is 100%). Omitted means 1. */
		scale: z.number().min(.1).max(4).optional(),
		/** A full-screen video moved from the center, in frame widths and heights. Omitted means centered. */
		offset: z.strictObject({
			x: z.number().min(-1).max(1),
			y: z.number().min(-1).max(1)
		}).optional(),
		/** Starts again when it reaches its end. */
		loop: z.boolean().optional(),
		fadeInMs: DurationMs.optional(),
		fadeOutMs: DurationMs.optional(),
		enter: ImageMotionSchema.optional(),
		exit: ImageMotionSchema.optional(),
		animation: AnimationSchema.optional(),
		/** Animated: only its keyframes move it. The fixed move, size and fades are ignored. Omitted means fixed. */
		animated: z.literal(true).optional()
	}),
	z.strictObject({
		type: z.literal("text"),
		...layerFlags,
		startTime: Time$1,
		endTime: Time$1.optional(),
		/** Editor-only name; not shown to players and not translated. */
		label: z.string().max(120).optional(),
		textKey: StringKey,
		/** A slot, or a free place in frame widths and heights. Omitted means the middle of the frame. */
		position: Position.optional(),
		align: z.enum([
			"left",
			"center",
			"right"
		]).optional(),
		font: z.enum(["serif", "sans"]).optional(),
		bold: z.boolean().optional(),
		italic: z.boolean().optional(),
		/** The soft shadow behind the letters. Omitted means on; false turns it off. */
		shadow: z.boolean().optional(),
		/** Letter size as a share of the frame width, in percent. Omitted means 4. */
		size: z.number().min(.5).max(30).optional(),
		color: HexColor$1.optional(),
		fadeInMs: DurationMs.optional(),
		fadeOutMs: DurationMs.optional(),
		enter: ImageMotionSchema.optional(),
		exit: ImageMotionSchema.optional(),
		animation: AnimationSchema.optional(),
		/** Animated: only its keyframes move it. The fixed move, size and fades are ignored. Omitted means fixed. */
		animated: z.literal(true).optional()
	}),
	z.strictObject({
		type: z.literal("color"),
		...layerFlags,
		startTime: Time$1,
		endTime: Time$1.optional(),
		label: z.string().max(120).optional(),
		/** Omitted means black. */
		color: HexColor$1.optional(),
		/** How solid it gets at most. Omitted means 0.6. */
		strength: Unit.optional(),
		fadeInMs: DurationMs.optional(),
		fadeOutMs: DurationMs.optional(),
		animation: AnimationSchema.optional(),
		animated: z.literal(true).optional()
	}),
	z.strictObject({
		type: z.literal("animation"),
		...layerFlags,
		startTime: Time$1,
		endTime: Time$1.optional(),
		label: z.string().max(120).optional(),
		src: AssetRefOrEmpty,
		/** The clip to play; omitted: the animation's first clip, or the clip of `state` when that is set. */
		clip: Id.optional(),
		/** A state of a game sprite to play, instead of a clip. */
		state: Id.optional(),
		/** A named range of the clip (a clip's `ranges`) to play instead of the whole clip. */
		range: Id.optional(),
		/** Starts again at its end (or at the range's end). Omitted: it plays once and holds its last frame. */
		loop: z.boolean().optional(),
		/** How fast it plays (1 is as authored). Omitted means 1. */
		speed: z.number().min(.1).max(4).optional(),
		position: Position.optional(),
		scale: z.number().min(.1).max(4).optional(),
		offset: z.strictObject({
			x: z.number().min(-1).max(1),
			y: z.number().min(-1).max(1)
		}).optional(),
		fadeInMs: DurationMs.optional(),
		fadeOutMs: DurationMs.optional()
	}),
	z.strictObject({
		type: z.literal("sound"),
		startTime: Time$1,
		/** Cuts the clip here. Omitted ("auto"): it plays to its own end, even past the end of the sequence. */
		endTime: Time$1.optional(),
		/** Fades out over this long, finishing at `endTime`. Omitted: a plain cut. */
		fadeOutMs: DurationMs.optional(),
		label: z.string().max(120).optional(),
		src: AssetRefOrEmpty,
		volume: Unit.optional()
	}),
	z.strictObject({
		type: z.literal("voice"),
		startTime: Time$1,
		/** Cuts the clip here. Omitted ("auto"): it plays to its own end, even past the end of the sequence. */
		endTime: Time$1.optional(),
		/** Fades out over this long, finishing at `endTime`. Omitted: a plain cut. */
		fadeOutMs: DurationMs.optional(),
		label: z.string().max(120).optional(),
		src: AssetRefOrEmpty,
		volume: Unit.optional(),
		duckMusic: z.boolean().optional()
	}),
	z.strictObject({
		type: z.literal("music_stop"),
		startTime: Time$1,
		label: z.string().max(120).optional(),
		fadeMs: DurationMs.optional()
	}),
	z.strictObject({
		type: z.literal("music"),
		startTime: Time$1,
		/** Fades the music out and stops it here. Omitted: it plays on until other music or a stop comes. */
		endTime: Time$1.optional(),
		/** Fades out over this long, finishing at `endTime`. Omitted: a 1.5 second fade. */
		fadeOutMs: DurationMs.optional(),
		label: z.string().max(120).optional(),
		src: AssetRefOrEmpty,
		/** How long the music takes to come in, or to cross-fade from music that is playing. */
		fadeMs: DurationMs.optional(),
		volume: Unit.optional()
	}),
	z.strictObject({
		type: z.literal("effect"),
		startTime: Time$1,
		label: z.string().max(120).optional(),
		name: EffectName,
		...effectSettingsShape
	}),
	z.strictObject({
		type: z.literal("end_scene"),
		startTime: Time$1
	})
]);
/** Values items use when they do not set their own. */
var SequenceDefaultsSchema = z.strictObject({
	imageFadeInMs: DurationMs.optional(),
	imageFadeOutMs: DurationMs.optional(),
	imageEnter: ImageMotionSchema.optional(),
	imageExit: ImageMotionSchema.optional()
});
var SequenceSchema = z.strictObject({
	label: z.string().max(120).optional(),
	defaults: SequenceDefaultsSchema.optional(),
	items: z.array(SequenceItemSchema)
});
var SequenceIdSchema = Id;
//#endregion
//#region ../schema/src/playback.ts
/** Scene defaults and individual text-step overrides. Unset values inherit. */
var DialogPlaybackSchema = z.strictObject({
	autoplay: z.boolean().optional(),
	pauseGame: z.boolean().optional(),
	/** Replaces automatic reading time and the story delay; voice recordings still finish. */
	durationMs: z.number().int().min(0).max(6e5).optional()
});
var DEFAULT_AUTOPLAY_DELAY_MS = 600;
function resolveDialogPlayback(settings, scene, step) {
	const autoplay = step?.autoplay ?? scene?.autoplay ?? false;
	const durationMs = step?.durationMs ?? scene?.durationMs;
	return {
		autoplay,
		pauseGame: !autoplay || (step?.pauseGame ?? scene?.pauseGame ?? false),
		allowManualAdvance: !autoplay || (settings?.autoplayAllowManualAdvance ?? true),
		delayMs: settings?.autoplayDelayMs ?? 600,
		...durationMs === void 0 ? {} : { durationMs }
	};
}
/** Settings owned by an Autoplay start step. Optional values keep the stored document compact. */
var AutoplaySettingsSchema = z.strictObject({
	delayMs: z.number().int().min(0).max(6e5).optional(),
	allowManualAdvance: z.boolean().optional(),
	pauseGame: z.boolean().optional()
});
function resolveAutoplaySettings(settings = {}) {
	return {
		autoplay: true,
		delayMs: settings.delayMs ?? 600,
		allowManualAdvance: settings.allowManualAdvance ?? true,
		pauseGame: settings.pauseGame ?? false
	};
}
//#endregion
//#region ../schema/src/presentation.ts
/** Presentation is independent of portrait entry/exit, text and playback. */
var TEXT_POSITIONS = ["top", "bottom"];
var TextPositionSchema = z.enum(TEXT_POSITIONS);
var LINE_MODES = [
	"bubble",
	"face-box",
	"box"
];
var NARRATION_MODES = ["standard", "long"];
/**
* How a line's box and a stage portrait that is arriving on it are timed: the portrait comes first and the box
* waits a short or long beat, both at once, or the box comes first and the portrait follows after a beat.
*/
var LINE_ENTRANCES = [
	"portrait-short",
	"portrait-long",
	"together",
	"text-short",
	"text-long"
];
var LineEntranceSchema = z.enum(LINE_ENTRANCES);
var TEXT_ALIGNMENTS = [
	"left",
	"center",
	"right"
];
var SPEAKER_BADGES = ["filled", "outlined"];
var SpeakerBadgeSchema = z.enum(SPEAKER_BADGES);
var LinePresentationSchema = z.strictObject({
	/** `auto` asks for the automatic style even where the story sets one. */
	mode: z.enum([...LINE_MODES, "auto"]).optional(),
	/** Retained while in bubble mode, but only used by fixed boxes. */
	position: TextPositionSchema.optional(),
	/** Timing between the box and a stage portrait arriving on this line. Absent follows the story. */
	enter: LineEntranceSchema.optional()
});
var NarrationPresentationSchema = z.strictObject({
	mode: z.enum(NARRATION_MODES).optional(),
	position: TextPositionSchema.optional(),
	/** Text alignment within the reading column. */
	align: z.enum(TEXT_ALIGNMENTS).optional(),
	/** Horizontal placement of the long-narration column, independent of its text. */
	horizontalAlign: z.enum(TEXT_ALIGNMENTS).optional()
});
var PresentationDefaultsSchema = z.strictObject({
	line: LinePresentationSchema.optional(),
	narration: NarrationPresentationSchema.optional()
});
var DEFAULT_LINE_PRESENTATION = {
	mode: "face-box",
	position: "bottom",
	enter: "portrait-short"
};
var DEFAULT_NARRATION_PRESENTATION = {
	mode: "standard",
	position: "top",
	align: "left",
	horizontalAlign: "left"
};
/**
* The style a line has when neither it nor the story chose one: a plain box when the speaker's stage portrait shows
* (a face in the box would only repeat it), otherwise the face box.
*/
var automaticLineMode = (stagePortrait) => stagePortrait ? "box" : "face-box";
/** Whether the line's style is automatic: the line asks for it, or it sets none and the story sets none (or asks for it). */
var lineModeIsAutomatic = (own, defaults) => {
	const mode = own?.mode ?? defaults?.line?.mode;
	return mode === void 0 || mode === "auto";
};
/** Resolve field by field: an absent field follows the story, then the built-in default. */
function resolveLinePresentation(own, defaults, context) {
	return {
		mode: lineModeIsAutomatic(own, defaults) ? automaticLineMode(context?.stagePortrait) : own?.mode ?? defaults?.line?.mode,
		position: own?.position ?? defaults?.line?.position ?? DEFAULT_LINE_PRESENTATION.position,
		enter: own?.enter ?? defaults?.line?.enter ?? DEFAULT_LINE_PRESENTATION.enter
	};
}
function resolveNarrationPresentation(own, defaults) {
	return {
		mode: own?.mode ?? defaults?.narration?.mode ?? DEFAULT_NARRATION_PRESENTATION.mode,
		position: own?.position ?? defaults?.narration?.position ?? DEFAULT_NARRATION_PRESENTATION.position,
		align: own?.align ?? defaults?.narration?.align ?? DEFAULT_NARRATION_PRESENTATION.align,
		horizontalAlign: own?.horizontalAlign ?? defaults?.narration?.horizontalAlign ?? own?.align ?? defaults?.narration?.align ?? DEFAULT_NARRATION_PRESENTATION.horizontalAlign
	};
}
/** Editing text alignment must not move a legacy column that derived its position from align. */
function patchNarrationPresentation(own, patch, defaults) {
	return {
		...own,
		...patch.align !== void 0 && own?.horizontalAlign === void 0 && defaults?.narration?.horizontalAlign === void 0 ? { horizontalAlign: resolveNarrationPresentation(own, defaults).horizontalAlign } : {},
		...patch
	};
}
function presentationForNewStep(type, source, defaults) {
	if (!source) return void 0;
	if (type === "line") {
		const fixed = (own, { position }) => {
			const mode = own?.mode ?? defaults?.line?.mode;
			return {
				...mode ? { mode } : {},
				position
			};
		};
		if (source.type === "line") return fixed(source.presentation, resolveLinePresentation(source.presentation, defaults));
		return {
			...fixed(void 0, resolveLinePresentation(void 0, defaults)),
			position: resolveNarrationPresentation(source.presentation, defaults).position
		};
	}
	if (source.type === "narration") return resolveNarrationPresentation(source.presentation, defaults);
	const line = resolveLinePresentation(source.presentation, defaults);
	return {
		...resolveNarrationPresentation(void 0, defaults),
		...line.mode === "bubble" ? {} : { position: line.position }
	};
}
//#endregion
//#region ../schema/src/steps.ts
/** Fields every step has. */
var stepBase = {
	id: Id,
	/** The step is skipped unless this holds. */
	when: ConditionSchema.optional(),
	/** Stage changes applied when the step starts. */
	stage: z.array(StageOpSchema).optional(),
	/** Author note, never shown to players. */
	note: z.string().max(500).optional(),
	/**
	* Hidden: the step stays in the story and in the editor's list, but nothing plays it: no text, no sound, no stage
	* changes, no flags set. Unlike `when`, the studio preview skips it too. Absent means shown.
	*/
	hidden: z.boolean().optional(),
	/**
	* The route of a fork this step belongs to (the `id` of one of that fork step's routes). The step plays only when
	* the route's condition holds, on top of its own `when`. Steps of a route follow their fork step in the list, and a
	* fork inside a route has this too, which is how forks nest. Absent: the step is on the main path.
	*/
	inRoute: Id.optional()
};
var NarrationStepSchema = z.strictObject({
	...stepBase,
	type: z.literal("narration"),
	presentation: NarrationPresentationSchema.optional(),
	playback: DialogPlaybackSchema.optional(),
	text: StringKey,
	/** A spoken recording of the text (a narrator's voice). */
	voice: AssetRef.optional(),
	/** Music ducks while the voice plays unless this is false. */
	duckMusic: z.boolean().optional()
});
/**
* How a line's new expression replaces the old one: both pictures fading over each other (the default), a cut, or the
* new picture fading in over the old one, which stays opaque (suits the same pose with a different face).
*/
var EXPR_CHANGES = [
	"crossfade",
	"cut",
	"in-out"
];
var ExprChangeSchema = z.enum(EXPR_CHANGES);
var LineStepSchema = z.strictObject({
	...stepBase,
	type: z.literal("line"),
	presentation: LinePresentationSchema.optional(),
	playback: DialogPlaybackSchema.optional(),
	/** Character id (from the workspace). */
	speaker: Id,
	expr: z.string().max(64).optional(),
	/** How the change to this line's expression shows. Absent: a cross-fade. Only means something with `expr`. */
	exprChange: ExprChangeSchema.optional(),
	/** What this line does with the speaker's large picture, and where and how. Absent: only the face shows. */
	portrait: LinePortraitSchema.optional(),
	text: StringKey,
	voice: AssetRef.optional(),
	/** Music ducks while the voice plays unless this is false. */
	duckMusic: z.boolean().optional()
});
/** Plays a sequence defined in `story.sequences`. */
var SequenceStepSchema = z.strictObject({
	...stepBase,
	type: z.literal("sequence"),
	ref: Id,
	/** Wait for the sequence to finish before advancing. */
	blocking: z.boolean().default(true),
	skippable: z.boolean().default(true),
	/** auto: start immediately; onClick: wait for the player first. */
	trigger: z.enum(["auto", "onClick"]).default("auto"),
	skipPromptKey: StringKey.optional(),
	/**
	* Keep the sequence on screen behind the steps that follow (dialog, for instance) until a matching
	* `hold-end` step. A held sequence never waits: the story moves on at once.
	*/
	hold: z.boolean().default(false),
	/** While a waiting sequence plays, keep the dialog box of the step before it on screen. */
	keepDialog: z.boolean().default(false),
	/**
	* Whether the sequence is drawn behind or in front of the dialog box when both are on screen (it plays
	* while the story continues, or it stays after playing). In front suits see-through things like rain.
	*/
	layer: z.enum(["behind", "front"]).default("behind"),
	/** The sequence fades in over this many milliseconds instead of appearing at once. Absent: no fade. */
	fadeInMs: z.number().int().min(0).max(1e4).optional()
});
/**
* Plays a scene (plan 036): a timeline of pictures, animations, video, sound and words, drawn over the stage like a
* cutscene. `asset` is the scene's name among the workspace's assets. The story waits for it to end, or goes on at once
* with it playing under the next steps when `blocking` is off (it is then not skippable and never holds the story).
*/
var PlaySceneStepSchema = z.strictObject({
	...stepBase,
	type: z.literal("play-scene"),
	/** Empty while a step has no scene chosen yet: it plays nothing and the checks warn about it. */
	asset: AssetRefOrEmpty,
	/** Wait for the scene to finish (or for `until`) before the story goes on. */
	blocking: z.boolean().default(true),
	/** The player may skip a waiting scene. */
	skippable: z.boolean().default(true),
	/** While a waiting scene plays, keep the dialog box of the step before it on screen. */
	keepDialog: z.boolean().default(false),
	/** The scene stops at the first event of this name instead of playing to its end. */
	until: Id.optional()
});
/** Ends a held sequence. `start` is the id of the sequence step that holds it. */
var HoldEndStepSchema = z.strictObject({
	...stepBase,
	type: z.literal("hold-end"),
	start: Id,
	/** fade: the sequence fades out; cut: it disappears at once. */
	ending: z.enum(["fade", "cut"]).default("fade"),
	/** How long the fade takes, in milliseconds. */
	fadeMs: z.number().int().min(0).max(1e4).default(500)
});
/** A pause: nothing is shown on top of the stage for `ms`, then the story moves on. */
var DelayStepSchema = z.strictObject({
	...stepBase,
	type: z.literal("delay"),
	/** How long to wait, in milliseconds. */
	ms: DurationMs,
	/** Whether the player can cut the wait short (a click or key). Off unless set. */
	skippable: z.boolean().default(false)
});
/** What a fade can take with it. The dialog box fades only when asked; narration on a black screen is the usual use. */
var TRANSITION_CHANNELS = [
	"picture",
	"music",
	"dialog"
];
var TransitionChannelSchema = z.enum(TRANSITION_CHANNELS);
/** out: go dark (or light) and stay there. in: come back from it. through: out, hold, in. */
var TRANSITION_MODES = [
	"out",
	"in",
	"through"
];
var TransitionModeSchema = z.enum(TRANSITION_MODES);
var TransitionMs = z.number().int().min(0).max(1e4);
/**
* Fades the picture, the music and optionally the dialog box to a color and back. While the screen is covered
* (after `out`, or in the hold of `through`) the color is part of the stage, so save/load, skip and "play from
* here" keep it. In `through` the step's own `stage` operations happen in the middle, while the screen is covered.
* Use `resolveTransition` to read a step with its defaults filled in.
*/
var TransitionStepSchema = z.strictObject({
	...stepBase,
	type: z.literal("transition"),
	mode: TransitionModeSchema.default("through"),
	/** The color the screen fades to: black, white or any #rrggbb. */
	color: HexColor$1.default("#000000"),
	affects: z.array(TransitionChannelSchema).min(1).refine((list) => new Set(list).size === list.length, "list each part once").default(["picture", "music"]),
	/** Fading out takes this long. Not used by `in`. */
	outMs: TransitionMs.default(1e3),
	/** Staying covered takes this long. Only `through` uses it. */
	holdMs: TransitionMs.default(500),
	/** Fading back in takes this long. Not used by `out`. */
	inMs: TransitionMs.default(1e3),
	/** Whether the player can cut the fade short (a click or key). Off unless asked for. */
	skippable: z.boolean().default(false)
});
/**
* Hands control to the host (a battle, a shop, a puzzle). The engine pauses, emits
* event(name, params), and continues when the host calls resume(outcome).
* The outcome is stored in `resultFlag` (default: "<step id>_result").
*/
var EventStepSchema = z.strictObject({
	...stepBase,
	type: z.literal("event"),
	name: Id,
	params: z.record(z.string(), z.json()).optional(),
	outcomes: z.array(Id).min(1),
	/** Outcome used when no host handles the event (studio preview, mock handlers). */
	default: Id,
	resultFlag: FlagName.optional()
});
var SetStepSchema = z.strictObject({
	...stepBase,
	type: z.literal("set"),
	set: z.array(SetOpSchema).min(1)
});
var ChoiceOptionSchema = z.strictObject({
	id: Id,
	text: StringKey,
	when: ConditionSchema.optional(),
	set: z.array(SetOpSchema).optional()
});
/**
* Reserved for later. In v1 a choice only sets flags and the story continues on the same path;
* it has no editor UI yet and no branching.
*/
var ChoiceStepSchema = z.strictObject({
	...stepBase,
	type: z.literal("choice"),
	prompt: StringKey.optional(),
	options: z.array(ChoiceOptionSchema).min(2)
});
/** Ends the story with a named exit the host can react to ("done" is always valid). */
var EndStepSchema = z.strictObject({
	...stepBase,
	type: z.literal("end"),
	exit: Id
});
/**
* Skips ahead: out of the fork the step is in (`fork`), or out of the scene (`scene`, the default). The story carries
* on after the fork, or with the fade at the end of the scene and then the next scene. Usually under a condition.
*/
var LeaveStepSchema = z.strictObject({
	...stepBase,
	type: z.literal("leave"),
	from: z.enum(["scene", "fork"]).default("scene")
});
/**
* Jumps to the start of another scene (`scene`, or this one: a loop), or back to a loop point (`mark`, the id of a
* `mark` step). Forward jumps skip ahead; backward ones repeat, so a loop needs a condition (or a choice) that can
* end it. A target that does not exist makes the step do nothing. Exactly one of the two is set; `validateStory`
* reports a step with neither or both.
*/
var GotoStepSchema = z.strictObject({
	...stepBase,
	type: z.literal("goto"),
	scene: Id.optional(),
	mark: Id.optional()
});
/**
* A loop point: a named place a Go to step can jump back to, so a loop needs no scene of its own. It shows nothing
* and does nothing when the story reaches it. The label is for authors (the editor and the map), never for players.
*/
var MarkStepSchema = z.strictObject({
	...stepBase,
	type: z.literal("mark"),
	label: z.string().max(80).default("")
});
/** One way a fork can go. A route with no condition always plays. */
var ForkRouteSchema = z.strictObject({
	id: Id,
	/** What the author calls it ("win", "spare the wolf"). Shown in the editor and on the map, never to players. */
	label: z.string().max(80).optional(),
	when: ConditionSchema.optional()
});
/**
* Opens a fork: the steps after it that are `inRoute` of one of its routes play only when that route's condition holds,
* and the story carries on with the steps that are not in any route. The engine never sees it: at load the routes
* become each step's `when` (see `applyRoutes`).
*/
var ForkStepSchema = z.strictObject({
	...stepBase,
	type: z.literal("fork"),
	routes: z.array(ForkRouteSchema).min(1)
});
var AutoplayStartStepSchema = z.strictObject({
	...stepBase,
	type: z.literal("autoplay-start"),
	settings: AutoplaySettingsSchema.optional()
});
var AutoplayEndStepSchema = z.strictObject({
	...stepBase,
	type: z.literal("autoplay-end"),
	start: Id
});
var StepSchema = z.discriminatedUnion("type", [
	AutoplayStartStepSchema,
	AutoplayEndStepSchema,
	NarrationStepSchema,
	LineStepSchema,
	SequenceStepSchema,
	PlaySceneStepSchema,
	DelayStepSchema,
	TransitionStepSchema,
	HoldEndStepSchema,
	EventStepSchema,
	SetStepSchema,
	ChoiceStepSchema,
	EndStepSchema,
	ForkStepSchema,
	LeaveStepSchema,
	GotoStepSchema,
	MarkStepSchema
]);
//#endregion
//#region ../schema/src/routes.ts
/** Every route of the steps' forks by route id. A route id used twice keeps its first fork. */
function routeIndex(steps) {
	const index = /* @__PURE__ */ new Map();
	for (const step of steps) {
		if (step.type !== "fork") continue;
		for (const route of step.routes) if (!index.has(route.id)) index.set(route.id, {
			fork: step,
			route
		});
	}
	return index;
}
/**
* The routes a step is inside, outermost first: its own route, then the route of that route's fork, and so on up.
* A route that does not exist, or one that loops back on itself, ends the chain.
*/
function routeChain(step, index) {
	const chain = [];
	const seen = /* @__PURE__ */ new Set();
	let at = step.inRoute;
	while (at && !seen.has(at)) {
		seen.add(at);
		const ref = index.get(at);
		if (!ref) break;
		chain.unshift(ref);
		at = ref.fork.inRoute;
	}
	return chain;
}
/** All of a step's conditions, together: the routes it is in (outermost first), the forks' own, and its own. */
function effectiveWhen(step, index) {
	const parts = [];
	for (const { fork, route } of routeChain(step, index)) {
		if (fork.when) parts.push(fork.when);
		if (route.when) parts.push(route.when);
	}
	if (step.when) parts.push(step.when);
	if (parts.length === 0) return void 0;
	return parts.length === 1 ? parts[0] : { and: parts };
}
/**
* The steps as the engine plays them: a step in a route gets the routes' conditions as its `when`, and a fork step
* becomes a step that does nothing (it keeps its id, so "play from here" on it still works). Steps with no route
* and no fork come back as they are.
*/
function applyRoutes(steps) {
	if (!steps.some((s) => s.type === "fork" || s.inRoute)) return [...steps];
	const index = routeIndex(steps);
	return steps.map((step) => {
		const when = effectiveWhen(step, index);
		if (!when && !step.inRoute && step.type !== "fork") return step;
		const copy = { ...step };
		delete copy.inRoute;
		delete copy.when;
		if (step.type === "fork") {
			delete copy.routes;
			copy.type = "set";
			copy.set = [];
		}
		if (when) copy.when = when;
		return copy;
	});
}
/** The index of the last step inside a fork (nested ones included), or the fork's own index when it has none. */
function forkBlockEnd(steps, forkIndex) {
	const fork = steps[forkIndex];
	if (fork?.type !== "fork") return forkIndex;
	const index = routeIndex(steps);
	let end = forkIndex;
	steps.forEach((step, i) => {
		if (i > end && routeChain(step, index).some((ref) => ref.fork === fork)) end = i;
	});
	return end;
}
/**
* Where a Leave step goes: the id of the step that follows the fork it leaves, `scene` for the end of the scene (also
* when nothing follows the fork), or undefined when it has nowhere to go (leaving a fork it is not in).
*/
function leaveTarget(steps, at) {
	const step = steps[at];
	if (step?.type !== "leave") return void 0;
	if (step.from === "scene") return "scene";
	const fork = routeChain(step, routeIndex(steps)).at(-1)?.fork;
	if (!fork) return void 0;
	const next = steps[forkBlockEnd(steps, steps.indexOf(fork)) + 1];
	return next ? next.id : "scene";
}
//#endregion
//#region ../schema/src/transition.ts
var TRANSITION_DEFAULTS = {
	mode: "through",
	color: "#000000",
	affects: ["picture", "music"],
	outMs: 1e3,
	holdMs: 500,
	inMs: 1e3,
	skippable: false
};
/** Fills in what a transition step leaves out, and drops the times its mode does not use. */
function resolveTransition(step) {
	const mode = step.mode ?? TRANSITION_DEFAULTS.mode;
	return {
		mode,
		color: step.color ?? TRANSITION_DEFAULTS.color,
		affects: [...step.affects ?? TRANSITION_DEFAULTS.affects],
		outMs: mode === "in" ? 0 : step.outMs ?? TRANSITION_DEFAULTS.outMs,
		holdMs: mode === "through" ? step.holdMs ?? TRANSITION_DEFAULTS.holdMs : 0,
		inMs: mode === "out" ? 0 : step.inMs ?? TRANSITION_DEFAULTS.inMs,
		skippable: step.skippable ?? TRANSITION_DEFAULTS.skippable
	};
}
/** How long the whole fade takes. */
var transitionLength = (t) => t.outMs + t.holdMs + t.inMs;
//#endregion
//#region ../schema/src/character.ts
/** Framing of a dialog portrait; the original asset stays intact. Percent positions and cover zoom. */
var PortraitCropSchema = z.strictObject({
	x: z.number().min(-100).max(200),
	y: z.number().min(-100).max(200),
	zoom: z.number().min(.05).max(8)
});
/**
* Where a character's head is in its stage picture, as a circle in the picture's own coordinates, so it follows the
* picture when its size, height or mirroring change. `x` and `y` are the centre as a share of the picture's width
* (from the left) and height (from the top); `size` is the diameter as a share of the picture's height. Left to
* right is as drawn: mirroring is applied by whoever draws it.
*/
var CharacterHeadSchema = z.strictObject({
	x: z.number().min(0).max(1),
	y: z.number().min(0).max(1),
	size: z.number().min(.02).max(1)
});
/** The head of a picture that has none set. */
var DEFAULT_HEAD = {
	x: .49,
	y: .22,
	size: .37
};
/**
* Which way a stage picture looks, after its own mirror: toward the right, toward the left, or straight at the viewer.
* With it set, the picture turns to face the center by itself when it stands on a side (see `autoFlip`).
*/
var LOOKS = [
	"right",
	"left",
	"front"
];
var LooksSchema = z.enum(LOOKS);
/** Adjusts one stage picture. All fields are optional; no value means no change. */
var CharacterFitSchema = z.strictObject({
	/** 1 is the host’s default stage portrait height; other values scale relative to it. */
	scale: z.number().min(.3).max(2).optional(),
	/** Moves the illustration up (positive) or down (negative), as a share of the stage height. */
	lift: z.number().min(-.5).max(.5).optional(),
	/** Follow another expression’s size and height. Mirroring remains independent. */
	sameAs: z.string().min(1).max(64).optional(),
	/** Mirror the illustration left to right. */
	flip: z.boolean().optional(),
	/** Where the head is in this picture. Without it the default expression's head is used. */
	head: CharacterHeadSchema.optional(),
	/** Which way this picture looks; absent follows the character's own `looks`. */
	looks: LooksSchema.optional()
});
/**
* A character: a speaker with names, a color and portraits. It lives in the workspace library (shared by
* every story) or inside one story (`Story.characters`); inside a story, a local character overrides a library
* character with the same id.
*/
var CharacterSchema = z.strictObject({
	id: Id,
	/** Experimental name badge variant; absent follows the story's name-tag styling. */
	speakerBadge: SpeakerBadgeSchema.optional(),
	/** Display name per language. */
	names: z.record(LangCode, z.string().min(1).max(80)).refine((n) => Object.keys(n).length > 0, "at least one name"),
	/** Optional full name per language, separate from the speaker name plate. */
	fullNames: z.record(LangCode, z.string().min(1).max(160)).optional(),
	/** Expression -> dialog portrait framing, also used in character avatars. */
	faceCrops: z.record(z.string().max(64), PortraitCropSchema).optional(),
	/** Speaker color, shown on the name plate and in the editor. */
	color: z.string().regex(/^#[0-9a-fA-F]{6}$/).optional(),
	/**
	* Internal label, shown only next to the name in the editor's character picker (to tell two "Anna"s apart).
	* Never shown to players and left out of what gets published.
	*/
	label: z.string().max(80).optional(),
	/** Internal note for authors: who the character is, reminders for a big project. Never published. */
	note: z.string().max(2e3).optional(),
	/** Expression name -> the large illustration shown on the stage. */
	expressions: z.record(z.string().max(64), AssetRef).default({}),
	/**
	* Expression name -> the small face shown in the dialog box next to the text. Optional and independent of
	* `expressions`: a character can have either, both, or (with none) just a name. A face missing for an
	* expression falls back to the default expression's face.
	*/
	faces: z.record(z.string().max(64), AssetRef).optional(),
	/**
	* The order expressions are listed in (a face-only expression and a stage-only one share no map to keep it).
	* The first one is the character's default picture unless `defaultExpression` names another.
	*/
	expressionOrder: z.array(z.string().max(64)).max(200).optional(),
	defaultExpression: z.string().max(64).optional(),
	/** Where this character stands when put on stage without a position. No value means the left. */
	home: Slot.optional(),
	/** Which side of the dialog box this character's face sits on, when it should differ from the story's choice. */
	faceSide: FaceSideSchema.optional(),
	/**
	* Extra darkening for this character when it is toned down while someone else speaks, added to the story's level
	* (0 to 0.5, so 0.25 on top of a 0.2 story level is 0.45). A light-colored character needs more than a dark one.
	*/
	dimExtra: z.number().min(0).max(MAX_DIM_EXTRA).optional(),
	/**
	* Which way the character's stage pictures look. Set, they mirror themselves to face the center; absent, they are
	* never mirrored automatically (how characters made before this worked). New characters start with `right`.
	*/
	looks: LooksSchema.optional(),
	/** Expression name -> how its stage picture sits, for art whose proportions differ from the usual. */
	fits: z.record(z.string().max(64), CharacterFitSchema).optional()
});
/** Author-facing identity. Legacy characters fall back to their speaker name. */
function characterFullName(character, language = "en") {
	for (const map of [character.fullNames, character.names]) {
		if (!map || typeof map !== "object") continue;
		const values = map;
		for (const value of [values[language], ...Object.values(values)]) if (typeof value === "string" && value.trim()) return value.trim();
	}
	return typeof character.id === "string" ? character.id : "";
}
/** The character as players may see it: without the author-only label and note. */
function publicCharacter(character) {
	const copy = { ...character };
	delete copy.label;
	delete copy.note;
	return copy;
}
/**
* A character's name in a language. A story in "zh-Hans" or "zh-CN" finds the name written for "zh" (the
* character form offers plain "en" and "zh"), then the source language's name, then any name at all.
*/
function nameForLanguage(names, lang, source) {
	const base = (code) => code.split("-")[0].toLowerCase();
	const pick = (code) => names[code] ?? Object.entries(names).find(([key]) => base(key) === base(code))?.[1];
	return pick(lang) ?? pick(source) ?? Object.values(names)[0];
}
/** Library characters with a story's own characters laid over them: a local one wins on the same id. */
function mergeCharacters(library, local) {
	const byId = /* @__PURE__ */ new Map();
	for (const c of library) byId.set(c.id, c);
	for (const c of local) byId.set(c.id, c);
	return [...byId.values()];
}
/**
* A fresh character id from a display name, in snake_case: lowercase Latin letters and digits, words joined by `_`,
* never starting with a digit, and not in `taken` (a number is added then: `brother_tom_2`). Names with no Latin
* letters (a Chinese name, say) become "char", "char_2", ...
*/
function characterIdFromName(name, taken) {
	let base = name.normalize("NFKD").replace(/\p{M}/gu, "").split(/[^A-Za-z0-9]+/).filter(Boolean).join("_").toLowerCase().slice(0, 40).replace(/_+$/, "");
	if (base === "") base = "char";
	else if (/^[0-9]/.test(base)) base = `c${base}`;
	let id = base;
	for (let n = 2; taken.has(id); n++) id = `${base}_${n}`;
	return id;
}
/** The names an expression can have: any with a stage illustration or a dialog face, in the author's order. */
function expressionNames(character) {
	const all = /* @__PURE__ */ new Set([...Object.keys(character.expressions), ...Object.keys(character.faces ?? {})]);
	const ordered = (character.expressionOrder ?? []).filter((n) => all.has(n));
	return [.../* @__PURE__ */ new Set([...ordered, ...all])];
}
/** The expression a character shows when none is asked for: the default one, else the first. */
function baseExpression(character) {
	const names = expressionNames(character);
	return character.defaultExpression && names.includes(character.defaultExpression) ? character.defaultExpression : names[0];
}
/** The expression to draw for `expr`: that one when the character has it, else the base expression. */
function resolveExpression(character, expr) {
	return expr !== void 0 && expressionNames(character).includes(expr) ? expr : baseExpression(character);
}
/**
* The picture for a character showing `expr`, small enough for a dialog box or a list: the expression's own face,
* else its own stage picture (cropped to the top by whoever draws it), so a character with only stage pictures
* still has a face. An expression is never filled in from another one's pictures. `art` says it is the stage picture.
*/
function portraitOf(character, expr) {
	if (!character) return void 0;
	const name = resolveExpression(character, expr);
	if (name === void 0) return void 0;
	const face = character.faces?.[name];
	if (face) return {
		asset: face,
		art: false,
		expression: name
	};
	const art = character.expressions[name];
	return art ? {
		asset: art,
		art: true,
		expression: name
	} : void 0;
}
/**
* The stage illustration for a character showing `expr`, and the expression it belongs to: its own, else the base
* expression's, else the first there is.
*/
function stagePictureOf(character, expr) {
	if (!character) return void 0;
	const own = expr !== void 0 ? character.expressions[expr] : void 0;
	if (own && expr !== void 0) return {
		asset: own,
		expression: expr
	};
	const base = baseExpression(character);
	const fromBase = base !== void 0 ? character.expressions[base] : void 0;
	if (fromBase && base !== void 0) return {
		asset: fromBase,
		expression: base
	};
	for (const name of expressionNames(character)) {
		const asset = character.expressions[name];
		if (asset) return {
			asset,
			expression: name
		};
	}
}
/** The stage illustration (asset name) for a character showing `expr`. */
function stageArtOf(character, expr) {
	return stagePictureOf(character, expr)?.asset;
}
/** How the stage picture shown for `expr` sits: the adjustments saved for that picture's expression, if any. */
function fitOf(character, expr) {
	const shown = stagePictureOf(character, expr);
	if (!shown || !character) return void 0;
	const own = character.fits?.[shown.expression];
	if (!own?.sameAs) return own;
	const visited = /* @__PURE__ */ new Set([shown.expression]);
	let source = own;
	while (source.sameAs) {
		if (visited.has(source.sameAs) || !character.expressions[source.sameAs]) return {
			scale: own.scale,
			lift: own.lift,
			flip: own.flip,
			looks: own.looks
		};
		visited.add(source.sameAs);
		source = character.fits?.[source.sameAs] ?? {};
	}
	return {
		scale: source.scale,
		lift: source.lift,
		flip: own.flip,
		looks: own.looks
	};
}
/** Which way the stage picture shown for `expr` looks: its own setting, else the character's; none when unset. */
function looksOf(character, expr) {
	return fitOf(character, expr)?.looks ?? character?.looks;
}
/**
* Whether a portrait standing with its centre at `x` (0 is the left edge of the stage, 1 the right) is to be mirrored so
* it faces the center. A picture on the left should look right and one on the right should look left; the middle
* third and pictures that look at the viewer or have no `looks` are left alone.
*/
function autoFlip(looks, x) {
	if (looks === void 0 || looks === "front") return false;
	if (x < .4) return looks === "left";
	if (x > .6) return looks === "right";
	return false;
}
/**
* Where the head is in the stage picture shown for `expr`, in the picture's own coordinates (see
* `CharacterHeadSchema`): the picture's own, else the default expression's, else `DEFAULT_HEAD`.
*/
function headOf(character, expr) {
	const shown = stagePictureOf(character, expr);
	if (!shown || !character) return void 0;
	const base = baseExpression(character);
	return character.fits?.[shown.expression]?.head ?? (base !== void 0 ? character.fits?.[base]?.head : void 0) ?? DEFAULT_HEAD;
}
/** The dialog-box picture (asset name) for a character speaking with `expr`. */
function faceOf(character, expr) {
	return portraitOf(character, expr)?.asset;
}
//#endregion
//#region ../schema/src/settings.ts
/**
* Story-level settings. Every field is optional and no value means the built-in default, so older stories stay valid
* as they are. The shape leaves room for a workspace layer underneath later (story, then workspace, then built-in).
*/
/** Typing speed of the dialog text. `instant` shows the whole text at once. */
var TEXT_SPEEDS = [
	"slow",
	"normal",
	"fast",
	"instant"
];
var TextSpeedSchema = z.enum(TEXT_SPEEDS);
/** Characters per second for each speed; 0 means no typing. `normal` is how the player always worked. */
var TEXT_SPEED_CPS = {
	slow: 12,
	normal: 24,
	fast: 48,
	instant: 0
};
var DEFAULT_TEXT_SPEED = "normal";
var cpsOf = (speed) => TEXT_SPEED_CPS[speed ?? "normal"];
/** What a story gets for its scene fades and the pause between scenes when its settings say nothing. */
var DEFAULT_SCENE_FADE_MS = 500;
var DEFAULT_SCENE_GAP_MS = 1500;
/** How long a scene's title shows on its own, before its first step. 0 shows it over the first step instead. */
var DEFAULT_SCENE_TITLE_MS = 3500;
/** How long a scene's title card stays up before a click or key can dismiss it (never longer than the card itself). */
var SCENE_CARD_MIN_MS = 1500;
/** Reading beat after the large title leaves, before the scene's first authored step. */
var DEFAULT_SCENE_TITLE_GAP_MS = 1e3;
/**
* How a scene begins: with its title card (`title`), with the title kept small in the top-left corner for as long as
* the scene lasts (`corner`), or `quiet`, with no title, for a scene that carries on from the one before (after a fork,
* say).
*/
var SCENE_STARTS = [
	"title",
	"corner",
	"quiet"
];
var SceneStartSchema = z.enum(SCENE_STARTS);
var DEFAULT_SCENE_START = "title";
/**
* What a scene puts away when it starts (plan 030), in three groups, each its own choice. `people`: the portraits on
* stage, the objects and CGs shown with `show`, and each person's brightness. `world`: the mood, the dimming and the
* background picture's look (not the background itself). `music`: the music stops. An absent choice follows the story's
* default, and an absent default means nothing is put away, as before.
*/
var SceneResetSchema = z.strictObject({
	people: z.boolean().optional(),
	world: z.boolean().optional(),
	music: z.boolean().optional()
});
/** The story text typeface. Legacy `default` means Sans-serif; omitted settings use Serif. */
var TEXT_STYLES = ["serif", "default"];
var TextStyleSchema = z.enum(TEXT_STYLES);
var DEFAULT_TEXT_STYLE = "serif";
/** Color presets per role, as CSS colors. The first of each is the default look. */
var BACKGROUND_PRESETS = {
	stage: "rgb(18 21 26 / 0.85)",
	night: "rgb(0 0 0 / 0.7)",
	deep: "rgb(0 0 0 / 0.9)",
	dusk: "rgb(30 27 75 / 0.8)",
	paper: "rgb(255 255 255 / 0.85)",
	clear: "rgb(0 0 0 / 0)"
};
var BORDER_PRESETS = {
	warm: "#eec68b",
	soft: "rgb(255 255 255 / 0.15)",
	bright: "rgb(255 255 255 / 0.55)",
	dark: "rgb(0 0 0 / 0.45)",
	none: "rgb(0 0 0 / 0)"
};
var TEXT_PRESETS = {
	story: "#fff3e2",
	white: "#ffffff",
	cream: "#fdf6e3",
	ink: "#111111"
};
/** The speaker's name tag on a line box. Its text color is the character's own color. */
var TAG_BACKGROUND_PRESETS = {
	ink: "rgb(0 0 0 / 0.85)",
	dusk: "rgb(30 27 75 / 0.9)",
	paper: "rgb(255 255 255 / 0.9)",
	clear: "rgb(0 0 0 / 0)"
};
/** `speaker` (the default) borders the tag in the character's color; it has no fixed value. */
var TAG_BORDER_PRESETS = {
	speaker: "",
	bright: "rgb(255 255 255 / 0.55)",
	dark: "rgb(0 0 0 / 0.45)",
	none: "rgb(0 0 0 / 0)"
};
/** A preset name from `presets`, or any #rrggbb color. */
var colorChoice = (presets) => z.union([z.enum(Object.keys(presets)), HexColor$1]);
var CORNERS = [
	"square",
	"rounded",
	"round"
];
var CornersSchema = z.enum(CORNERS);
/** How one kind of dialog box looks. */
var BoxStyleSchema = z.strictObject({
	/** Off: the text sits on the stage with a shadow, with no background, border or blur. */
	box: z.boolean().optional(),
	background: colorChoice(BACKGROUND_PRESETS).optional(),
	border: colorChoice(BORDER_PRESETS).optional(),
	text: colorChoice(TEXT_PRESETS).optional(),
	corners: CornersSchema.optional()
});
var NameTagStyleSchema = z.strictObject({
	/** Off: just the name, with a shadow. */
	box: z.boolean().optional(),
	background: colorChoice(TAG_BACKGROUND_PRESETS).optional(),
	border: colorChoice(TAG_BORDER_PRESETS).optional(),
	corners: CornersSchema.optional()
});
var StorySettingsSchema = z.strictObject({
	/** Starting layout for text steps that have not chosen their own presentation. */
	presentation: PresentationDefaultsSchema.optional(),
	/** Show the branching and logic steps (Set, Choice, Event, End), conditions and flags in the editor. Editor only. */
	advancedSteps: z.boolean().optional(),
	textSpeed: TextSpeedSchema.optional(),
	autoplayDelayMs: z.number().int().min(0).max(6e5).optional(),
	autoplayAllowManualAdvance: z.boolean().optional(),
	/** The typeface of the dialog text. */
	textStyle: TextStyleSchema.optional(),
	/** How long the picture fades to black at the end of each scene, in ms. Absent: `DEFAULT_SCENE_FADE_MS`; 0: no fade. */
	sceneFadeOutMs: z.number().int().min(0).max(1e4).optional(),
	/** How long the picture fades in from black at the start of each scene, in ms. Absent: the default; 0: no fade. */
	sceneFadeInMs: z.number().int().min(0).max(1e4).optional(),
	/** How long the screen stays dark between two scenes, in ms. Absent: `DEFAULT_SCENE_GAP_MS`; 0: none. */
	sceneGapMs: z.number().int().min(0).max(1e4).optional(),
	/** How long a scene's title shows on its own before its first step, in ms. Absent: the default; 0: over the step. */
	sceneTitleMs: z.number().int().min(0).max(1e4).optional(),
	/** Pause after the scene title exits, in ms. Absent: DEFAULT_SCENE_TITLE_GAP_MS; 0: none. */
	sceneTitleGapMs: z.number().int().min(0).max(1e4).optional(),
	/** How scenes begin unless a scene says otherwise. Absent: a title card. */
	sceneStart: SceneStartSchema.optional(),
	/** What every scene puts away when it starts, unless the scene chooses. Absent: nothing (older stories). */
	sceneReset: SceneResetSchema.optional(),
	/** Which portraits show (faces, stage pictures or both), the face's side, and how much non-speakers are toned down. */
	portraits: PortraitSettingsSchema.optional(),
	styles: z.strictObject({
		narration: BoxStyleSchema.optional(),
		line: BoxStyleSchema.optional(),
		nameTag: NameTagStyleSchema.optional()
	}).optional()
});
/** Today's look: what a story gets with no settings at all. */
var DEFAULT_STYLES = {
	narration: {
		box: false,
		background: BACKGROUND_PRESETS.stage,
		border: BORDER_PRESETS.warm,
		text: TEXT_PRESETS.white,
		corners: "rounded"
	},
	line: {
		box: true,
		background: BACKGROUND_PRESETS.stage,
		border: BORDER_PRESETS.warm,
		text: TEXT_PRESETS.story,
		corners: "rounded"
	}
};
var pick = (choice, presets, fallback) => choice === void 0 ? fallback : presets[choice] ?? choice;
/** Fills in the defaults for one kind of box and turns preset names into CSS colors. */
function resolveBoxStyle(kind, settings) {
	const base = DEFAULT_STYLES[kind];
	const own = settings?.styles?.[kind];
	return {
		box: own?.box ?? base.box,
		background: pick(own?.background, BACKGROUND_PRESETS, base.background),
		border: pick(own?.border, BORDER_PRESETS, base.border),
		text: pick(own?.text, TEXT_PRESETS, base.text),
		corners: own?.corners ?? base.corners
	};
}
var DEFAULT_NAME_TAG = {
	box: true,
	background: TAG_BACKGROUND_PRESETS.ink,
	border: "",
	corners: "rounded"
};
function resolveNameTag(settings) {
	const own = settings?.styles?.nameTag;
	return {
		box: own?.box ?? DEFAULT_NAME_TAG.box,
		background: pick(own?.background, TAG_BACKGROUND_PRESETS, DEFAULT_NAME_TAG.background),
		border: pick(own?.border, TAG_BORDER_PRESETS, DEFAULT_NAME_TAG.border),
		corners: own?.corners ?? DEFAULT_NAME_TAG.corners
	};
}
//#endregion
//#region ../schema/src/story.ts
/**
* A file the story needs that the library does not have yet (plan 015): the name the story will use, what kind of
* file it is and what it should be, for the author to supply. Editor only: it is not in the published bundle.
*/
var RequestedFileSchema = z.strictObject({
	name: AssetName,
	/** What the file is for. Every role but `normal`, which is made from a picture, never supplied. */
	role: z.enum([
		"portrait",
		"background",
		"scene",
		"object",
		"music",
		"sfx",
		"voice",
		"video"
	]),
	description: z.string().min(1).max(500)
});
var MAX_REQUESTED_FILES = 100;
var FlagDeclSchema = z.strictObject({
	type: z.enum([
		"boolean",
		"number",
		"string"
	]),
	default: FlagValue,
	description: z.string().max(300).optional()
});
/**
* What a story needs from, and gives to, its host. A game or collection can read this without
* understanding the story's contents. `deriveContract` computes it from the steps.
*/
var ContractSchema = z.strictObject({
	/** Named endings the host can react to. "done" is always implicitly available. */
	exits: z.array(Id).default([]),
	/** Shared flags the story reads. */
	reads: z.array(FlagName).default([]),
	/** Shared flags the story sets. */
	sets: z.array(FlagName).default([]),
	hostEvents: z.array(Id).default([]),
	characters: z.array(Id).default([]),
	assets: z.array(AssetRef).default([])
});
/** How a triggered scene sits on screen: over the game (no background of its own) or with its own background. */
var TRIGGER_PRESENTATIONS = ["overlay", "full"];
var TriggerPresentationSchema = z.enum(TRIGGER_PRESENTATIONS);
/** Triggered scenes are made for in-game dialog, which sits over the game. */
var DEFAULT_TRIGGER_PRESENTATION = "overlay";
/**
* Marks a scene the game starts by name (its id) instead of the story reaching it. It is not part of the story's
* order: it runs on its own, by `play(sceneId)`, and ends with the exit `done` when it runs out of steps.
*/
var TriggerSchema = z.strictObject({
	/** One line for the game's developer: when to start it. Shown in the contract. */
	description: z.string().max(200).optional(),
	/** Over the game with no background of its own, or the full stage. Absent: over the game. */
	presentation: TriggerPresentationSchema.optional()
});
var SceneSchema = z.strictObject({
	id: Id,
	meta: z.strictObject({
		/** Author-facing label shown in the editor (not translated). */
		title: z.string().min(1).max(120),
		subtitle: z.string().max(200).optional(),
		location: z.string().max(120).optional(),
		time: z.string().max(60).optional(),
		/** Player-facing scene title and subtitle, translated through the string table. */
		displayTitle: StringKey.optional(),
		displaySubtitle: StringKey.optional(),
		/** How the scene begins. Absent: the story's setting (a title card unless it says otherwise). */
		start: SceneStartSchema.optional(),
		/** What the scene puts away when it starts. A group left out follows the story's setting. */
		reset: SceneResetSchema.optional(),
		/**
		* The background the scene opens on, in place before its title card shows. It stays until a step changes it, and
		* changes the way a step's background does (the default fade). Absent: the background carries on from before.
		* A scene the game starts over the game (`overlay`) ignores it.
		*/
		backgroundAsset: AssetRef.optional()
	}),
	/** Present: the game starts this scene by name; it is outside the story's order (and has no `after`). */
	trigger: TriggerSchema.optional(),
	/** The scene plays only when this holds; otherwise the story moves on to the next scene. */
	when: ConditionSchema.optional(),
	/**
	* Where the story goes when the scene runs out of steps: absent, to the next scene in the list; `{ scene }`, to the
	* start of that scene; `{ end: true }`, to the end of the story (its exit is `done`).
	*/
	after: z.union([z.strictObject({ scene: Id }), z.strictObject({ end: z.literal(true) })]).optional(),
	playback: DialogPlaybackSchema.optional(),
	steps: z.array(StepSchema)
});
/** The scenes the story reaches in order, as opposed to the ones the game starts by name. */
var storyScenes = (scenes) => scenes.filter((s) => !s.trigger);
var triggeredScenes = (scenes) => scenes.filter((s) => s.trigger);
/** How a triggered scene is shown, with the default filled in. */
var triggerPresentation = (scene) => scene.trigger?.presentation ?? "overlay";
var StorySchema = z.strictObject({
	schemaVersion: z.literal(1),
	id: Id,
	meta: z.strictObject({
		title: z.string().min(1).max(160),
		episode: z.number().int().min(0).optional(),
		summary: z.string().max(1e3).optional(),
		/** String keys for the title and summary, so they can be translated. Optional; `title` stays the source text. */
		titleKey: StringKey.optional(),
		summaryKey: StringKey.optional(),
		authors: z.array(z.string().max(80)).optional()
	}),
	languages: z.strictObject({
		/** The language the string keys were written in; translations hash against it. */
		source: LangCode,
		available: z.array(LangCode).default([])
	}),
	/** Story-level settings (text speed, dialog looks, editor switches). Absent means all defaults. */
	settings: StorySettingsSchema.optional(),
	/** Files the author is asked to supply (plan 015). Absent until something is requested. */
	requestedFiles: z.array(RequestedFileSchema).max(100).optional(),
	contract: ContractSchema.prefault({}),
	/** Flags private to this story. Shared flags live in the workspace registry. */
	flags: z.record(FlagName, FlagDeclSchema).default({}),
	scenes: z.array(SceneSchema).min(1),
	sequences: z.record(Id, SequenceSchema).default({}),
	/** Characters that belong to this story alone. They override workspace characters with the same id. */
	characters: z.array(CharacterSchema).default([]).refine((list) => new Set(list.map((c) => c.id)).size === list.length, "duplicate character id")
});
//#endregion
//#region ../schema/src/hash.ts
/** 32-bit FNV-1a hash as 8 hex chars. Portable (no crypto), used to detect stale translations. */
function hashText(text) {
	let h = 2166136261;
	for (let i = 0; i < text.length; i++) {
		h ^= text.charCodeAt(i);
		h = Math.imul(h, 16777619) >>> 0;
	}
	return h.toString(16).padStart(8, "0");
}
//#endregion
//#region ../schema/src/strings.ts
/**
* A string entry is plain text, or text plus the hash of the source-language text it was
* translated from. When the source changes, the stored hash no longer matches and the
* translation is reported as stale.
*/
var StringEntrySchema = z.union([z.string(), z.strictObject({
	text: z.string(),
	sourceHash: z.string().regex(/^[0-9a-f]{8}$/).optional()
})]);
var StringTableSchema = z.strictObject({
	schemaVersion: z.literal(1),
	lang: LangCode,
	entries: z.record(StringKey, StringEntrySchema)
});
function textOf(entry) {
	if (entry === void 0) return void 0;
	return typeof entry === "string" ? entry : entry.text;
}
/** Build a translation entry that remembers which source text it answers. */
function translationEntry(sourceText, translated) {
	return {
		text: translated,
		sourceHash: hashText(sourceText)
	};
}
/** Keys present in the source table but absent from the translation. */
function findMissingTranslations(source, translation) {
	return Object.keys(source.entries).filter((k) => !(k in translation.entries));
}
/**
* Keys whose translation was made from different source text (or has no recorded hash).
* Keys missing from the translation are reported by findMissingTranslations instead.
*/
function findStaleTranslations(source, translation) {
	const stale = [];
	for (const [key, entry] of Object.entries(translation.entries)) {
		const src = textOf(source.entries[key]);
		if (src === void 0) continue;
		if (typeof entry === "string" || entry.sourceHash === void 0) stale.push(key);
		else if (entry.sourceHash !== hashText(src)) stale.push(key);
	}
	return stale;
}
/** Inline markup tags like [pause:2000], [shake] and [/shake]. */
var TAG = /\[(\/?)([a-z][a-z0-9-]*)(?::[^\]]*)?\]/gi;
/** Tag names (with a leading "/" for closers) found in a string, sorted. */
function extractMarkupTags(text) {
	const tags = [];
	for (const m of text.matchAll(TAG)) tags.push(`${m[1] ?? ""}${(m[2] ?? "").toLowerCase()}`);
	return tags.sort();
}
/** Translations must keep the same markup tags as the source (arguments may differ). */
function markupMatches(sourceText, translatedText) {
	const a = extractMarkupTags(sourceText);
	const b = extractMarkupTags(translatedText);
	return a.length === b.length && a.every((t, i) => t === b[i]);
}
//#endregion
//#region ../schema/src/assets.ts
/**
* Asset kinds. Prototype roles map as: avatar/full body -> portrait, item -> object, event illustration -> scene
* (a full-screen picture that shows something happening instead of a video), animation -> video.
*/
var ASSET_KINDS = [
	"background",
	"portrait",
	"object",
	"scene",
	"effect",
	"music",
	"sfx",
	"voice",
	"video"
];
var AssetKind = z.enum(ASSET_KINDS);
/**
* What an uploaded file is for. One role per asset; it decides which pickers offer it first and what name is
* suggested, but it never locks the file: any image can still be used wherever an image fits.
*/
var ASSET_ROLES = [
	"portrait",
	"background",
	"scene",
	"object",
	"music",
	"sfx",
	"voice",
	"video",
	"animation",
	"timeline",
	"normal",
	"frame"
];
var isAssetRole = (value) => typeof value === "string" && ASSET_ROLES.includes(value);
/** Whether a role belongs to images, audio, video or an animation document (plan 035). */
var ROLE_MEDIA = {
	portrait: "image",
	background: "image",
	scene: "image",
	object: "image",
	music: "audio",
	sfx: "audio",
	voice: "audio",
	video: "video",
	animation: "animation",
	timeline: "scene",
	normal: "image",
	frame: "image"
};
/**
* Roles that pictures are not picked from: a normal map is made for a color picture in the relief editor and found
* through it (plan 027), not chosen as a picture of its own; a draft frame (`frame`, plan 035) is a picture dropped
* onto a Sprite, kept with the animation that it came from (its origin) until it is made into a spritesheet or moved
* to the library. Pickers list them only when asked for by role.
*/
var HIDDEN_ROLES = [
	"normal",
	"animation",
	"timeline",
	"frame"
];
/** The name prefix a role suggests (`char/<id>/` is used for portraits when the character is known). */
var ROLE_PREFIX = {
	portrait: "char/",
	background: "bg/",
	scene: "scene/",
	object: "obj/",
	music: "music/",
	sfx: "sfx/",
	voice: "voice/",
	video: "video/",
	animation: "anim/",
	timeline: "timeline/",
	normal: "nrm/",
	frame: "frame/"
};
/**
* Where an asset came from, recorded once when the file is uploaded and never changed by tagging or sorting (plan 024).
* `story` and `module` carry the id of that story or game, `animation` the id of the animation a draft frame belongs
* to (plan 035); the name is saved with it so the list can still say where a file came from after the story or game is
* renamed or removed. `guess` marks an origin worked out later, not seen.
*/
var ASSET_ORIGIN_KINDS = [
	"story",
	"module",
	"assets",
	"import",
	"ai",
	"animation"
];
var ORIGIN_ID = /^[A-Za-z0-9][A-Za-z0-9_.-]{0,99}$/;
function parseAssetOriginRequest(value) {
	if (typeof value !== "string") return null;
	const [kind, id, ...rest] = value.split(":");
	if (rest.length || !ASSET_ORIGIN_KINDS.includes(kind ?? "")) return null;
	if (id === void 0) return { kind };
	return ORIGIN_ID.test(id) ? {
		kind,
		id
	} : null;
}
/** The text form of a request, for a query string. */
var formatAssetOriginRequest = (origin) => origin.id ? `${origin.kind}:${origin.id}` : origin.kind;
/** A name prefix: lower-case path parts ending in `/`, such as `bg/` or `char/ana/`, or in `-`, such as `char/ana/face-`. */
var ASSET_PREFIX = /^[a-z0-9][a-z0-9_.-]*(\/[a-z0-9][a-z0-9_.-]*)*[/-]$/;
var isAssetPrefix = (value) => value.length <= 60 && ASSET_PREFIX.test(value);
var AssetEntrySchema = z.strictObject({
	kind: AssetKind,
	/** Where the file is. Hosts may ignore this and resolve the key themselves. */
	url: z.string().max(2048).optional(),
	hash: z.string().max(128).optional(),
	width: z.number().int().positive().optional(),
	height: z.number().int().positive().optional(),
	durationMs: DurationMs.optional(),
	bytes: z.number().int().nonnegative().optional(),
	credit: z.string().max(500).optional()
});
var AssetManifestSchema = z.strictObject({
	schemaVersion: z.literal(1),
	assets: z.record(AssetRef, AssetEntrySchema),
	/**
	* The widths the studio asks for each kind of picture (its `IMAGE_SIZE`), so a game that downloads the files can ask
	* for the same sizes (`?w=` on a file URL). A host that does not download files can ignore it.
	*/
	imageSizes: z.record(z.string().max(40), z.number().int().positive()).optional()
});
/** What the studio accepts as uploads. The server checks the file's real bytes, not just its name or declared type. */
var UPLOAD_TYPES = {
	"image/png": {
		media: "image",
		ext: "png"
	},
	"image/jpeg": {
		media: "image",
		ext: "jpg"
	},
	"image/webp": {
		media: "image",
		ext: "webp"
	},
	"audio/mpeg": {
		media: "audio",
		ext: "mp3"
	},
	"audio/ogg": {
		media: "audio",
		ext: "ogg"
	},
	"video/mp4": {
		media: "video",
		ext: "mp4"
	},
	"video/webm": {
		media: "video",
		ext: "webm"
	}
};
/** What a file picker's `accept` should list for each kind of media. */
var UPLOAD_ACCEPT = {
	image: ".png,.jpg,.jpeg,.webp,image/png,image/jpeg,image/webp",
	audio: ".mp3,.ogg,audio/mpeg,audio/ogg",
	video: ".mp4,.webm,video/mp4,video/webm",
	animation: ".json,application/json",
	scene: ".json,application/json"
};
/** Every file a picker may take: pictures, sounds and video, never an animation document. */
var UPLOAD_ACCEPT_ALL = [
	UPLOAD_ACCEPT.image,
	UPLOAD_ACCEPT.audio,
	UPLOAD_ACCEPT.video
].join(",");
var UPLOAD_MAX_BYTES = {
	image: 10485760,
	audio: 26214400,
	video: 104857600,
	animation: 2097152,
	scene: 4194304
};
/** A video above this size is slow to load on a phone; the picker warns about it. */
var VIDEO_WARN_BYTES = 8388608;
/** The widths, in pixels, a picture can be served at (`?w=` on a file URL snaps up to one of these). */
var IMAGE_WIDTHS = [
	320,
	560,
	960,
	1300,
	1920,
	2560
];
/** The width each kind of picture is asked for at (a size from `IMAGE_WIDTHS`). Change a size here, not at the call site. */
var IMAGE_SIZE = {
	/** Small previews: asset grid, expression chips, dialog log, map. */
	thumbnail: 320,
	/** A speaker's face in the dialog box. */
	dialogPortrait: 560,
	/** Character avatars. Only shown in editor. */
	avatar: 320,
	/** Portraits on the stage. */
	stagePortrait: 1300,
	/** Pictures in a sequence. */
	sequencePicture: 1300,
	/** Backgrounds, stage objects and anything else shown full screen. */
	background: 1920
};
/** The served width for a requested one: the next size up, or null (the original) when it is missing, invalid or larger. */
function snapImageWidth(requested) {
	const n = Number(Array.isArray(requested) ? requested[0] : requested);
	if (!Number.isFinite(n) || n <= 0) return null;
	return IMAGE_WIDTHS.find((w) => w >= n) ?? null;
}
/** The upload type a file really is, judged from its first bytes; null when it is none of the accepted types. */
function sniffUploadType(bytes) {
	const at = (i) => bytes[i] ?? -1;
	const ascii = (i, text) => [...text].every((c, k) => at(i + k) === c.charCodeAt(0));
	if (at(0) === 137 && ascii(1, "PNG") && at(4) === 13 && at(5) === 10) return "image/png";
	if (at(0) === 255 && at(1) === 216 && at(2) === 255) return "image/jpeg";
	if (ascii(0, "RIFF") && ascii(8, "WEBP")) return "image/webp";
	if (ascii(4, "ftyp")) return "video/mp4";
	if (at(0) === 26 && at(1) === 69 && at(2) === 223 && at(3) === 163) return "video/webm";
	if (ascii(0, "OggS")) return "audio/ogg";
	if (ascii(0, "ID3") || at(0) === 255 && (at(1) & 224) === 224) return "audio/mpeg";
	return null;
}
/**
* A workspace asset key made from a file name: letters, digits and _ . - only, no extension, never empty,
* after an optional `prefix` such as `bg/`. A taken name gets -2, -3 and so on.
*/
function assetSlugFromName(name, taken, prefix = "") {
	let base = name.replace(/\.[A-Za-z0-9]{1,5}$/, "").normalize("NFKD").replace(/[^A-Za-z0-9_.-]+/g, "-").replace(/^[^A-Za-z0-9]+|[^A-Za-z0-9]+$/g, "").toLowerCase().slice(0, 120 - prefix.length);
	if (base === "") base = "asset";
	base = prefix + base;
	let slug = base;
	for (let n = 2; taken.has(slug); n++) slug = `${base}-${n}`;
	return slug;
}
/** The longest name a file may have (the whole name, folders included). */
var FILE_NAME_MAX = 120;
/**
* A file's name as the library stores it (plan 037): any Unicode, normalized (NFC), 1 to 120 characters, no control
* characters, no spaces at the ends, not starting with `asset:`. A `/` is allowed for names made before folders
* (`bg/forest`). Returns the normalized name, or null when it cannot be one.
*/
function cleanFileName(raw) {
	const name = raw.normalize("NFC");
	if (name.length > 120) return null;
	return AssetName.safeParse(name).success ? name : null;
}
/** Names compare without regard to case, so "Forest" and "forest" are one name. */
var nameKey = (name) => name.normalize("NFC").toLowerCase();
/**
* For matching a name an AI or a template wrote against a file's name: case, spaces, `-` and `_` do not count, so
* `sin-body`, `Sin body` and `sin_body` are one name. A `/` still counts. Never used to decide that two files clash.
*/
var looseNameKey = (name) => nameKey(name).replace(/[\s_-]+/g, "");
/**
* The name for a new file made from its file name (plan 037): the name as written, without the extension, with
* any Unicode kept. No role prefix. A name already `taken` (compared ignoring case) gets " 2", " 3" and so on.
* `prefix` is only for names a caller asks for on purpose (`sprite/khang-`).
*/
function assetNameFromFile(fileName, taken, prefix = "") {
	let base = Array.from(fileName.replace(/\.[A-Za-z0-9]{1,5}$/, "").normalize("NFC"), (ch) => hasControlChar(ch) ? " " : ch).join("").replace(/\//g, "-").replace(/\s+/g, " ").trim().slice(0, 120 - prefix.length - 4).trim();
	if (base === "") base = "file";
	base = prefix + base;
	const used = new Set([...taken].map(nameKey));
	let name = base;
	for (let n = 2; used.has(nameKey(name)); n++) name = `${base} ${n}`;
	return name;
}
/** `asset:<id>` for a file's id (plan 037). */
var assetRefOf = (id) => `asset:${id}`;
/** The file id inside an `asset:<id>` reference, or null for a bare name (a placeholder or an older name). */
var assetIdOfRef = (ref) => ASSET_ID_REF.exec(ref)?.[1] ?? null;
/** The places in a story or character where a value is an asset name. */
var ASSET_FIELDS = /* @__PURE__ */ new Set([
	"asset",
	"voice",
	"src",
	"backgroundAsset"
]);
/** Character fields that map a name to an asset: stage illustrations and dialog faces. */
var PORTRAIT_MAPS = /* @__PURE__ */ new Set(["expressions", "faces"]);
/**
* Rewrites asset names inside a story document or character in place, using `renames` (old name to new name).
* Only fields that hold an asset name change (`asset`, `voice`, a sequence item's `src`, the story's `assets` list and a character's
* `expressions` and `faces`), so dialogue that happens to read the same is left alone. Returns how many names changed.
*/
function renameAssetRefs(node, renames) {
	if (node === null || typeof node !== "object") return 0;
	let changed = 0;
	const swap = (value) => typeof value === "string" ? renames.get(value) : void 0;
	if (Array.isArray(node)) {
		for (const item of node) changed += renameAssetRefs(item, renames);
		return changed;
	}
	const record = node;
	for (const [key, value] of Object.entries(record)) {
		if (ASSET_FIELDS.has(key)) {
			const next = swap(value);
			if (next !== void 0) {
				record[key] = next;
				changed++;
				continue;
			}
		}
		if (key === "assets" && Array.isArray(value)) {
			value.forEach((item, i) => {
				const next = swap(item);
				if (next !== void 0) {
					value[i] = next;
					changed++;
				}
			});
			continue;
		}
		if (PORTRAIT_MAPS.has(key) && value !== null && typeof value === "object") {
			const expressions = value;
			for (const [name, ref] of Object.entries(expressions)) {
				const next = swap(ref);
				if (next !== void 0) {
					expressions[name] = next;
					changed++;
				}
			}
			continue;
		}
		changed += renameAssetRefs(value, renames);
	}
	return changed;
}
var OP_ROLE = /* @__PURE__ */ new Map([
	["bg", "background"],
	["music", "music"],
	["sfx", "sfx"],
	["show", "object"]
]);
/** The role a sequence item's `src` is used for. */
var ITEM_ROLE = /* @__PURE__ */ new Map([
	["image", "scene"],
	["video", "video"],
	["animation", "animation"],
	["sound", "sfx"],
	["voice", "voice"],
	["music", "music"]
]);
/**
* Notes, in `found`, the role each asset name is used for in a story document or character: a background
* change, music, a sound effect, a shown object, a voice line or a portrait expression. The first use wins.
*/
function collectAssetRoles(node, found) {
	if (node === null || typeof node !== "object") return;
	if (Array.isArray(node)) {
		for (const item of node) collectAssetRoles(item, found);
		return;
	}
	const record = node;
	const role = typeof record.op === "string" ? OP_ROLE.get(record.op) : void 0;
	if (role && typeof record.asset === "string" && !found.has(record.asset)) found.set(record.asset, role);
	if (typeof record.voice === "string" && !found.has(record.voice)) found.set(record.voice, "voice");
	if (typeof record.backgroundAsset === "string" && !found.has(record.backgroundAsset)) found.set(record.backgroundAsset, "background");
	if (record.type === "play-scene" && typeof record.asset === "string" && !found.has(record.asset)) found.set(record.asset, "timeline");
	const itemRole = typeof record.type === "string" ? ITEM_ROLE.get(record.type) : void 0;
	if (itemRole && typeof record.src === "string" && record.src !== "" && !found.has(record.src)) found.set(record.src, itemRole);
	for (const [key, value] of Object.entries(record)) if (PORTRAIT_MAPS.has(key) && value !== null && typeof value === "object") {
		for (const ref of Object.values(value)) if (typeof ref === "string" && !found.has(ref)) found.set(ref, "portrait");
	} else collectAssetRoles(value, found);
}
/**
* Calls `found` with every asset name a story document or character uses: `asset` and `voice` fields, the
* story's `assets` list and a character's `expressions`. Dialogue that reads the same as a name is not counted.
*/
function forEachAssetRef(node, found) {
	if (node === null || typeof node !== "object") return;
	if (Array.isArray(node)) {
		for (const item of node) forEachAssetRef(item, found);
		return;
	}
	for (const [key, value] of Object.entries(node)) if (ASSET_FIELDS.has(key) && typeof value === "string") {
		if (value !== "") found(value);
	} else if (key === "assets" && Array.isArray(value)) {
		for (const item of value) if (typeof item === "string") found(item);
	} else if (PORTRAIT_MAPS.has(key) && value !== null && typeof value === "object") {
		for (const ref of Object.values(value)) if (typeof ref === "string") found(ref);
	} else forEachAssetRef(value, found);
}
/** The longest note an asset can have: what it is, its mood and where it fits (editor only, never exported). */
var ASSET_NOTE_MAX = 500;
/** `bytes=500-` or `bytes=0-999` as numbers; null when absent or not a single plain range. */
function parseByteRange(header) {
	const m = /^bytes=(\d+)-(\d*)$/.exec(header ?? "");
	if (!m) return null;
	const start = Number(m[1]);
	const end = m[2] === "" ? void 0 : Number(m[2]);
	if (end !== void 0 && end < start) return null;
	return end === void 0 ? { start } : {
		start,
		end
	};
}
//#endregion
//#region ../schema/src/spriteSheet.ts
/** One cel of a sliced sheet: its box on the picture, in whole pixels (left, top, width, height). */
var SpriteSliceSchema = z.tuple([
	z.number().int().min(0).max(65536),
	z.number().int().min(0).max(65536),
	z.number().int().min(1).max(65536),
	z.number().int().min(1).max(65536)
]);
/** Placement defaults in the map's world units; absent height follows the source frame's aspect ratio. */
var GraphicSizeSchema = z.strictObject({
	width: z.number().positive().max(1e5),
	height: z.number().positive().max(1e5).optional()
});
/** Most cels a sliced sheet holds. */
var MAX_SPRITE_SLICES = 256;
/**
* Uniform cells, read left-to-right then top-to-bottom. Frame numbers are zero-based in storage.
*
* A sliced sheet lists its cels in `slices` instead (boxes of any size anywhere on the picture, for sheets that do not
* divide into a grid). It keeps the grid fields in step, as one row of `slices.length` columns with no margin or
* spacing, so code that counts cells as `columns * rows` still counts its cels; read a cel's box with
* `spriteFrameRect` and its size with `spriteCell`. Its cels are parts, not frames: it is always `animated: false`
* and shows the cel it is set to (a layer or a picture picks another), never playing by itself.
*/
var SpriteSheetSchema = z.strictObject({
	columns: z.number().int().min(1).max(256),
	rows: z.number().int().min(1).max(256),
	margin: z.number().int().min(0).max(4096),
	spacing: z.number().int().min(0).max(4096),
	firstFrame: z.number().int().min(0),
	frameCount: z.number().int().min(1).max(4096),
	fps: z.number().min(.1).max(120),
	playback: z.enum([
		"loop",
		"once",
		"ping-pong"
	]),
	randomStart: z.boolean().optional(),
	animated: z.boolean().optional(),
	slices: z.array(SpriteSliceSchema).min(1).max(256).optional(),
	/** Optional names aligned with slices; empty entries keep their numbered fallback. */
	sliceNames: z.array(z.string().trim().max(80)).max(256).optional(),
	sliceSizes: z.array(GraphicSizeSchema.nullable()).max(256).optional()
}).superRefine((sheet, ctx) => {
	if (sheet.sliceSizes && (!sheet.slices || sheet.sliceSizes.length > sheet.slices.length)) ctx.addIssue({
		code: "custom",
		message: "Slice sizes must belong to existing slices."
	});
	if (sheet.sliceNames && (!sheet.slices || sheet.sliceNames.length > sheet.slices.length)) ctx.addIssue({
		code: "custom",
		message: "Slice names must belong to existing slices."
	});
	if (sheet.columns * sheet.rows > 4096 || sheet.firstFrame + sheet.frameCount > sheet.columns * sheet.rows) ctx.addIssue({
		code: "custom",
		message: "Frames must fit inside the sheet."
	});
	if (sheet.slices && (sheet.columns !== sheet.slices.length || sheet.rows !== 1 || sheet.margin !== 0 || sheet.spacing !== 0)) ctx.addIssue({
		code: "custom",
		message: "A sliced sheet is one row of its cels, with no margin or spacing."
	});
	if (sheet.slices && sheet.animated !== false) ctx.addIssue({
		code: "custom",
		message: "A sliced sheet never plays by itself."
	});
});
/** The grid fields of a sliced sheet, kept in step with its cels (frames that no longer exist are dropped). */
function slicedSheet(sheet, slices, names = sheet.sliceNames ?? [], sizes = sheet.sliceSizes ?? []) {
	const count = Math.max(1, Math.min(256, slices.length));
	const firstFrame = Math.min(sheet.firstFrame, count - 1);
	const rest = { ...sheet };
	delete rest.randomStart;
	delete rest.sliceNames;
	delete rest.sliceSizes;
	const keptSizes = sizes.slice(0, count);
	const keptNames = slices.slice(0, count).map((_, i) => (names[i] ?? "").trim().slice(0, 80));
	return {
		...rest,
		animated: false,
		columns: count,
		rows: 1,
		margin: 0,
		spacing: 0,
		firstFrame,
		frameCount: Math.max(1, Math.min(sheet.frameCount, count - firstFrame)),
		slices: slices.slice(0, 256).map((s) => [...s]),
		...keptNames.some(Boolean) ? { sliceNames: keptNames } : {},
		...keptSizes.some(Boolean) ? { sliceSizes: keptSizes } : {}
	};
}
/**
* The size of a frame's cell: every cell of a grid is the same size; a sliced sheet's cels differ, so this is the size
* of cel `frame` (left out: the sheet's first frame).
*/
function spriteCell(sheet, width, height, frame) {
	if (sheet.slices) {
		const rect = spriteFrameRect(sheet, width, height, frame ?? sheet.firstFrame);
		return rect ? {
			width: rect.width,
			height: rect.height
		} : null;
	}
	const w = (width - 2 * sheet.margin - (sheet.columns - 1) * sheet.spacing) / sheet.columns;
	const h = (height - 2 * sheet.margin - (sheet.rows - 1) * sheet.spacing) / sheet.rows;
	return Number.isFinite(w) && Number.isFinite(h) && w >= 1 && h >= 1 ? {
		width: w,
		height: h
	} : null;
}
/** Rounded shared boundaries cover resized sheets without gaps; display size still uses the nominal cell. */
function spriteFrameRect(sheet, width, height, frame) {
	if (sheet.slices) {
		const box = sheet.slices[Math.max(0, Math.min(sheet.slices.length - 1, Math.floor(frame)))];
		if (!box || !(width >= 1) || !(height >= 1)) return null;
		const x = Math.min(box[0], width - 1);
		const y = Math.min(box[1], height - 1);
		return {
			x,
			y,
			width: Math.max(1, Math.min(box[2], width - x)),
			height: Math.max(1, Math.min(box[3], height - y))
		};
	}
	const cell = spriteCell(sheet, width, height);
	if (!cell) return null;
	const left = sheet.margin + frame % sheet.columns * (cell.width + sheet.spacing);
	const top = sheet.margin + Math.floor(frame / sheet.columns) * (cell.height + sheet.spacing);
	const x = Math.round(left);
	const y = Math.round(top);
	return {
		x,
		y,
		width: Math.round(left + cell.width) - x,
		height: Math.round(top + cell.height) - y
	};
}
/** Stable per-instance phase: the same id gives the same starting frame in every renderer. */
function spriteStartOffset(sheet, instanceId) {
	if (!sheet.randomStart || instanceId === void 0) return 0;
	let hash = 2166136261;
	for (let i = 0; i < instanceId.length; i++) hash = Math.imul(hash ^ instanceId.charCodeAt(i), 16777619);
	return (hash >>> 0) % sheet.frameCount;
}
/** Once holds its final frame; ping-pong does not repeat either endpoint. */
function spriteFrame(sheet, elapsedMs, instanceId) {
	if (sheet.animated === false || sheet.slices) return sheet.firstFrame;
	const step = Math.floor(Math.max(0, elapsedMs) * sheet.fps / 1e3) + spriteStartOffset(sheet, instanceId);
	const n = sheet.frameCount;
	if (sheet.playback === "once") return sheet.firstFrame + Math.min(step, n - 1);
	if (sheet.playback === "ping-pong" && n > 1) {
		const at = step % (2 * n - 2);
		return sheet.firstFrame + (at < n ? at : 2 * n - 2 - at);
	}
	return sheet.firstFrame + step % n;
}
/** Shared image presentation defaults; each game declares which of these fields it supports. */
var GRAPHIC_BLEND_MODES = [
	"source-over",
	"multiply",
	"screen",
	"overlay",
	"lighter",
	"darken",
	"lighten",
	"soft-light",
	"hard-light",
	"difference"
];
var GraphicAppearanceSchema = z.strictObject({
	opacity: z.number().min(0).max(1),
	blendMode: z.enum(GRAPHIC_BLEND_MODES)
});
/** A cel's optional authoring name, independent of its crop or playback range. */
var spriteSliceName = (sheet, cell) => sheet?.slices?.[cell] ? sheet.sliceNames?.[cell]?.trim() || void 0 : void 0;
//#endregion
//#region ../schema/src/lights.ts
var DEFAULT_AMBIENT = {
	color: "#ffffff",
	intensity: 1
};
var MAX_INTENSITY = 4;
var MAX_LIGHTS = 64;
var DEFAULT_FLICKER_SPEED = 2;
/** A new point light's reach and height, and a new sun's direction. */
var POINT_DEFAULTS = {
	radius: 200,
	height: 40,
	intensity: 1,
	color: "#ffd9a0"
};
var SUN_DEFAULTS = {
	angle: 315,
	elevation: 45,
	intensity: 1,
	color: "#fff4e0"
};
var HEX = /^#[0-9a-fA-F]{6}$/;
var isColor = (v) => typeof v === "string" && HEX.test(v);
var LightColorSchema = z.string().regex(HEX);
/**
* A color typed or pasted by hand as `#rrggbb`: "#ff9d14", "FF9D14" and "#f90" all work. Null when it is not a color.
*/
function normalizeHex(text) {
	const m = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(text.trim());
	if (!m) return null;
	return `#${(m[1].length === 3 ? [...m[1]].map((c) => c + c).join("") : m[1]).toLowerCase()}`;
}
var AmbientSchema = z.strictObject({
	color: LightColorSchema,
	intensity: z.number().min(0).max(4)
});
/** The sun or moon of an animation (a map lists its own among its lights). */
var SunSchema = z.strictObject({
	enabled: z.boolean().optional(),
	color: LightColorSchema,
	intensity: z.number().min(0).max(4),
	angle: z.number().min(-3600).max(3600),
	elevation: z.number().min(0).max(90)
});
var clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n));
var hexRgb = (hex) => [
	parseInt(hex.slice(1, 3), 16),
	parseInt(hex.slice(3, 5), 16),
	parseInt(hex.slice(5, 7), 16)
];
/** A color made `by` times as bright (clamped), as `rgba()`. */
var scaledColor = (hex, by, alpha = 1) => {
	const [r, g, b] = hexRgb(hex).map((v) => Math.round(clamp(v * by, 0, 255)));
	return `rgba(${r}, ${g}, ${b}, ${alpha})`;
};
/**
* The color everything is multiplied by before point lights: the ambient light, lifted by each sun (a low sun less),
* as 0 to 255 per channel. The rough preview of a map and of an animation both start from it.
*/
function previewBase(ambient, suns) {
	const amb = (Array.isArray(ambient) ? ambient : [ambient]).reduce((sum, a) => {
		const [r, g, b] = hexRgb(a.color);
		return [
			sum[0] + r / 255 * a.intensity,
			sum[1] + g / 255 * a.intensity,
			sum[2] + b / 255 * a.intensity
		];
	}, [
		0,
		0,
		0
	]);
	const sun = suns.reduce((sum, l) => {
		const k = l.intensity * Math.max(.25, Math.sin(l.elevation * Math.PI / 180));
		const [r, g, b] = hexRgb(l.color);
		return [
			sum[0] + r * k / 255,
			sum[1] + g * k / 255,
			sum[2] + b * k / 255
		];
	}, [
		0,
		0,
		0
	]);
	return [
		clamp(amb[0] + sun[0] * .8, 0, 1),
		clamp(amb[1] + sun[1] * .8, 0, 1),
		clamp(amb[2] + sun[2] * .8, 0, 1)
	].map((v) => Math.round(v * 255));
}
/**
* The color stops of a point light's glow in the rough preview: full at its place, gone at its reach. `soft` (a map's
* lights, a candle) fades early, `linear` evenly, `sharp` holds most of the way out (a stage light).
*/
function previewGlowStops(color, intensity, falloff = "soft") {
	const k = Math.min(1, intensity);
	if (falloff === "linear") return [[0, scaledColor(color, k)], [1, scaledColor(color, k, 0)]];
	if (falloff === "sharp") return [
		[0, scaledColor(color, k)],
		[.8, scaledColor(color, k, .9)],
		[1, scaledColor(color, k, 0)]
	];
	return [
		[0, scaledColor(color, k)],
		[.45, scaledColor(color, k, .55)],
		[1, scaledColor(color, k, 0)]
	];
}
/** The kinds of light layer an animation has. */
var LIGHT_KINDS = [
	"ambient",
	"point",
	"spot",
	"directional"
];
/** What a light layer is when its fields are left out: a dim night ambient, a warm lamp, a pale sun. */
var LIGHT_DEFAULTS = {
	ambient: {
		color: "#5a6a9a",
		intensity: .35
	},
	point: {
		color: "#ffd9a0",
		intensity: 1,
		radius: 200,
		height: 40,
		falloff: "soft"
	},
	spot: {
		color: "#fff2d6",
		intensity: 1.5,
		radius: 320,
		height: 40,
		falloff: "soft",
		cone: 40,
		softness: .3
	},
	directional: {
		color: "#fff4e0",
		intensity: 1,
		elevation: 45
	}
};
/** `#rrggbb` as one number (for a color track's keys), and back. */
var colorToNumber = (hex) => parseInt(hex.slice(1, 7), 16) || 0;
var numberToColor = (n) => `#${(Math.max(0, Math.min(16777215, Math.round(n))) >>> 0).toString(16).padStart(6, "0")}`;
/**
* The color is dark (its perceived brightness, by the sRGB weights, under half): what is drawn on it, an icon on a
* light's bulb, wants to be light.
*/
function isDarkColor(hex) {
	const [r, g, b] = hexRgb(hex);
	return .2126 * r + .7152 * g + .0722 * b < 128;
}
//#endregion
//#region ../schema/src/animationDoc.ts
/**
* The Animation document (plan 035): a symbol with nodes, clips and states, kept as an asset. Names carry a `Doc`
* or `Anim` prefix so they never collide with the Sequence `Animation` schema in sequence.ts.
*
* Time is in ms. Positions are pixels of the animation's own space. Angles are degrees.
*/
var ANIMATION_DOC_FORMAT = "vortex-animation";
var ANIMATION_DOC_VERSION = 1;
/** The Sequence easings plus `hold` (jump at the end of the segment). New names can be added without a version change. */
/**
* How a segment between two keys is shaped. `in`, `out`, `inOut`: cubic. `hold`: stays until the next key. `back`:
* goes a little past the next key and settles back; `bounce`: reaches it and bounces like a dropped ball; `elastic`:
* springs past it and rings. New names can be added without a version change; a runtime that does not know one plays
* it linear.
*/
var AnimEasingSchema = z.enum([
	"linear",
	"in",
	"out",
	"inOut",
	"hold",
	"back",
	"bounce",
	"elastic"
]);
var ANIM_EASINGS = AnimEasingSchema.options;
/**
* A custom curve for a segment, as CSS `cubic-bezier(x1, y1, x2, y2)`: the first handle shapes how it leaves this key,
* the second how it reaches the next. x stays in 0 to 1 (time runs forward); y may go past 0 and 1 to overshoot. It
* takes the place of `ease`.
*/
var AnimCurveSchema = z.tuple([
	z.number().min(0).max(1),
	z.number().min(-2).max(3),
	z.number().min(0).max(1),
	z.number().min(-2).max(3)
]);
var ANIM_TRACKS = [
	"x",
	"y",
	"rotation",
	"scale",
	"scaleY",
	"opacity",
	"skew",
	"order",
	"intensity",
	"radius",
	"cone",
	"color",
	"facing",
	"blend",
	"trail",
	"blur",
	"motionBlur",
	"tint",
	"flash",
	"focus",
	"bloom",
	"shake",
	"progress",
	"visible",
	"rate"
];
/** A named part of a clip, `start` to `end` in ms of the clip (see `AnimClipSchema.ranges`). */
var AnimRangeSchema = z.strictObject({
	name: Id,
	start: z.number().min(0).max(36e5),
	end: z.number().min(0).max(36e5)
}).refine((r) => r.end > r.start, { message: "A range ends after it starts" });
var AnimKeyframeSchema = z.strictObject({
	t: z.number().min(0).max(36e5),
	value: z.number().min(-1e5).max(1e5),
	/** Shapes the segment that starts at this keyframe. Omitted means linear. */
	ease: AnimEasingSchema.optional(),
	/** A custom curve for that segment, in place of `ease`. */
	curve: AnimCurveSchema.optional()
});
var track = z.array(AnimKeyframeSchema).max(500);
/**
* A color track's keys hold the color itself as one number (`0xrrggbb`, see `colorToNumber`), not a change from the
* rest, and are blended channel by channel, so every key tool (moving, easing, copying) works on them too.
*/
var colorTrack = z.array(AnimKeyframeSchema.extend({ value: z.number().int().min(0).max(16777215) })).max(500);
/**
* A nested animation's State keys: from `t` on it plays the state named `state` of the animation inside, switching as a
* game switches (the state's fade from the one before, its Then go to, each state from its own start). Held until the
* next key. A key naming the state already playing lets it play on, unless it has `restart`: then that state starts
* again from its beginning (an attack, then another), fading from itself over its blend.
*/
var AnimStateKeySchema = z.strictObject({
	t: z.number().min(0).max(36e5),
	state: Id,
	restart: z.literal(true).optional()
});
/**
* A Sprite layer's Frame keys (plan 035, "Frame keys"): from `t` on the layer shows frame `frame` of what it plays (a
* cell of its spritesheet counted from the sheet's first frame, or a place in its frame list). Without `play` the key
* holds that frame, as the frame is set up and with no tween or crossfade toward the next, until the next key; with
* `play` the layer jumps to that frame and plays on from there with the frames' own timing and its playback (Loop,
* Once, Ping-pong), tweens and crossfades included. A key always cuts in; nothing blends across one. Before the first
* key, and in a clip bar that began after the last key, the layer plays as it does with none. A frame past the last is
* the last. A runtime that does not know them plays the layer as if it had none.
*/
var AnimFrameKeySchema = z.strictObject({
	t: z.number().min(0).max(36e5),
	frame: z.number().int().min(0).max(4095),
	play: z.literal(true).optional()
});
/** Sparse tracks of one node. A track adds to the node's rest value (x, y, rotation, skew) or multiplies it (scale, scaleY, opacity). */
var AnimNodeTracksSchema = z.strictObject({
	x: track.optional(),
	y: track.optional(),
	rotation: track.optional(),
	scale: track.optional(),
	scaleY: track.optional(),
	opacity: track.optional(),
	skew: track.optional(),
	/**
	* Draw order: how many places a layer moves in front of (positive) or behind (negative) its setup position.
	* By default this is relative to siblings; a custom draw stack uses its artwork order. Whole numbers, held until
	* the next key; the rest is 0.
	*/
	order: track.optional(),
	/** A light's strength and reach, added to its own (plan 035, "Lighting"). */
	intensity: track.optional(),
	radius: track.optional(),
	/** A spot light's cone width, added to its own. */
	cone: track.optional(),
	/** A light's color, as a color track: the keys are the colors shown. */
	color: colorTrack.optional(),
	/**
	* A nested animation's facing: 1 right, -1 left (mirrored when it was drawn facing the other way, as its game would). The keys are the
	* facing itself, held until the next key.
	*/
	facing: track.optional(),
	/**
	* How the layer is blended with what is drawn under it, keyed as the mode's place in `ANIM_BLEND_MODES` (0 Normal,
	* 1 Add, 2 Screen, 3 Multiply, 4 Lighten, 5 Darken). The keys are the mode itself, held until the next key: a layer never fades between
	* modes.
	*/
	blend: track.optional(),
	/**
	* How strongly an Afterimage (a `trail` behavior) shows, 0 to 1: the keys are the strength itself (left out: 1), so
	* a trail can show only while the layer dashes.
	*/
	trail: track.optional(),
	/** A layer's soft blur in pixels, added to its own (`blur`): out of focus and back. */
	blur: track.optional(),
	/** How strongly a layer is smeared along its movement, added to its own (`motionBlur`). */
	motionBlur: track.optional(),
	/** A layer's tint, as a color track: the keys are the colors its own colors are multiplied by. */
	tint: colorTrack.optional(),
	/** How strongly a layer is filled with its flash color, 0 to 1, added to its own (`flash`): a hit flash. */
	flash: track.optional(),
	/** Where a Tilt-shift's sharp band is, in pixels added to its `focus` (the focus moving down or up). */
	focus: track.optional(),
	/** How strongly a Bloom shows, 0 to 1: the keys are the strength itself (left out: 1), as an Afterimage's. */
	bloom: track.optional(),
	/** How strongly a Shake shakes, 0 to 1: the keys are the strength itself (left out: 1); keyed 1 to 0, an impact. */
	shake: track.optional(),
	/**
	* Where a layer that follows a path is along it, as a share of its length (plan 035, "Paths"): the keys are the place
	* itself (with none, the constraint's `progress`); 0 its start, 1 its end; past 1 on a closed path, another lap.
	*/
	progress: track.optional(),
	/**
	* In/out bars: whether the layer is drawn, 1 or 0, held until the next key (a layer that comes in later has a 0 key
	* at the clip's start). With none it is always drawn; hidden, what is inside it is hidden too.
	*/
	visible: track.optional(),
	/** Time rate, on a group (see `ANIM_TRACKS`): 1 normal, 0 frozen. */
	rate: track.optional(),
	/** A nested animation's State keys (see `AnimStateKeySchema`). */
	state: z.array(AnimStateKeySchema).max(500).optional(),
	/** A Sprite layer's Frame keys (see `AnimFrameKeySchema`). */
	frame: z.array(AnimFrameKeySchema).max(500).optional()
});
/**
* How a layer is blended with what is drawn under it (plan 035, "Effects"): `normal` paints over it; `add` adds its
* light (glows, sparks, fire); `screen` lightens more softly (mist, light rays); `multiply` darkens (shadows, stains);
* `lighten` keeps the lighter of the layer and what is under it, `darken` the darker, channel by channel. A group or nested animation draws what is inside it together first, then blends the result. New modes can be added
* without a version change; a runtime that does not know one draws it Normal. A track keys a mode by its place here.
*/
var ANIM_BLEND_MODES = [
	"normal",
	"add",
	"screen",
	"multiply",
	"lighten",
	"darken",
	"overlay",
	"soft-light",
	"hard-light",
	"difference"
];
var AnimBlendSchema = z.enum(ANIM_BLEND_MODES);
var HexColor = z.string().regex(/^#[0-9a-fA-F]{6}$/);
/**
* The blend, blurs and colors of a picture, sprite, group or nested animation (plan 035, "Effects"). `blend` left out:
* `normal`. `tint` (`#rrggbb`, left out: white) multiplies the colors of the layer and everything in it (a red rage, a
* dusk); `flash` (0 to 1) fills them with `flashColor` (left out: white) that far, their shapes kept, over any light (a
* hit flash). Both are keyable, and a group's apply to what is in it on top of their own.
* `blur` blurs the layer and everything in it evenly every way, in pixels of the animation it is in (out of focus).
* `motionBlur` smears it along the way it moves at that moment, the longer the faster: at 1 over the distance it moved
* in the last 50 ms (`MOTION_BLUR_SHUTTER`), at 2 twice that. Both are keyable (their tracks add to them). A runtime that
* does not know them draws the layer sharp.
*/
var effectFields = {
	blend: AnimBlendSchema.exclude(["normal"]).optional(),
	blur: z.number().min(0).max(200).optional(),
	motionBlur: z.number().min(0).max(4).optional(),
	tint: HexColor.optional(),
	flash: z.number().min(0).max(1).optional(),
	flashColor: HexColor.optional(),
	/**
	* A mask (plan 035, "Effects": reveals): the layer is not drawn, and the other layers in the group it is in show only
	* where it is opaque (its opacity counts: a soft edge, a fade). Moving or scaling it reveals them. Only inside a group;
	* at the top it is drawn as any layer. A runtime that does not know it draws it as a layer.
	*/
	mask: z.literal(true).optional()
};
/** At a Motion blur of 1, a layer is smeared over the distance it moved in this many ms. */
var MOTION_BLUR_SHUTTER = 50;
/**
* Behaviors (level 0): declarative, a pure function of time and parameters, so they scrub for free.
* `sway` turns the node by `amount` degrees on a sine of `period` ms. Down a chain of swaying nodes each one lags the
* one above by `lag` radians, so a tail or a row of leaves ripples. `amountParam` scales the amount by a parameter.
*/
/**
* Behaviors: motion worked out as the animation plays, on top of its keys, in every clip and state, steered by
* parameters a game sets (plan 035, "Behaviors and expressions"). Pure functions of time and parameters, so they scrub.
* New kinds can be added without a version change; a runtime that does not know one skips it.
*/
var AnimBehaviorSchema = z.discriminatedUnion("type", [
	z.strictObject({
		type: z.literal("sway"),
		amount: z.number().min(-360).max(360),
		period: z.number().min(10).max(6e5),
		lag: z.number().min(-20).max(20).optional(),
		phase: z.number().min(-20).max(20).optional(),
		amountParam: Id.optional(),
		push: z.number().min(-360).max(360).optional()
	}),
	z.strictObject({
		type: z.literal("bob"),
		amount: z.number().min(-1e4).max(1e4),
		period: z.number().min(10).max(6e5),
		tilt: z.number().min(-360).max(360).optional(),
		phase: z.number().min(-20).max(20).optional()
	}),
	z.strictObject({
		type: z.literal("spin"),
		rate: z.number().min(-1e5).max(1e5),
		param: Id.optional()
	}),
	z.strictObject({
		type: z.literal("flicker"),
		amount: z.number().min(0).max(1),
		period: z.number().min(10).max(6e5),
		noise: z.boolean().optional(),
		/** What wavers: the opacity (default), the size, or a light layer's intensity. */
		target: z.enum([
			"opacity",
			"scale",
			"intensity"
		]).optional()
	}),
	z.strictObject({
		type: z.literal("wave"),
		amount: z.number().min(0).max(2),
		period: z.number().min(10).max(6e5),
		waves: z.number().min(0).max(20).optional(),
		pin: z.enum([
			"left",
			"right",
			"top",
			"bottom"
		]).optional(),
		phase: z.number().min(-20).max(20).optional(),
		amountParam: Id.optional()
	}),
	z.strictObject({
		type: z.literal("scroll"),
		speedX: z.number().min(-1e5).max(1e5),
		speedY: z.number().min(-1e5).max(1e5),
		tile: z.enum([
			"x",
			"y",
			"both"
		]).optional(),
		param: Id.optional()
	}),
	z.strictObject({
		type: z.literal("spring"),
		stiffness: z.number().min(.05).max(50),
		damping: z.number().min(0).max(1),
		gravity: z.number().min(-1e5).max(1e5).optional(),
		air: z.number().min(0).max(1e3).optional(),
		param: Id.optional()
	}),
	z.strictObject({
		type: z.literal("trail"),
		count: z.number().int().min(1).max(8),
		gap: z.number().min(5).max(2e3),
		opacity: z.number().min(0).max(1),
		fade: z.number().min(0).max(1).optional(),
		tint: z.string().regex(/^#[0-9a-fA-F]{6}$/).optional(),
		blend: AnimBlendSchema.exclude(["normal"]).optional()
	}),
	z.strictObject({
		type: z.literal("tiltShift"),
		focus: z.number().min(-1e5).max(1e5),
		band: z.number().min(0).max(1e5),
		blur: z.number().min(0).max(100)
	}),
	z.strictObject({
		type: z.literal("shake"),
		amount: z.number().min(0).max(1e3),
		turn: z.number().min(0).max(180).optional(),
		rate: z.number().min(.1).max(60)
	}),
	z.strictObject({
		type: z.literal("bloom"),
		threshold: z.number().min(0).max(1),
		strength: z.number().min(0).max(4),
		radius: z.number().min(1).max(100)
	})
]);
/** Pixels a second of moving air for each unit of the `wind` parameter (-3 to 3: a gale at 3). */
var WIND_SPEED = 100;
/** The parameter a behavior listens to, and the field that names it: a sway's wind, a spin's distance. */
/**
* What a Scroll follows to move with the camera (plan 035, "The camera"): with a camera layer, its `speedX` and
* `speedY` are shares of how far the camera has moved along x and y (-0.5: half as far, the other way). Not a parameter
* a game sets; an animation without a camera may have a parameter of this name.
*/
var CAMERA_PARAM = "camera";
function behaviorParam(b) {
	if ((b.type === "sway" || b.type === "wave") && b.amountParam !== void 0) return {
		id: b.amountParam,
		field: "amountParam"
	};
	if ((b.type === "spin" || b.type === "scroll" || b.type === "spring") && b.param !== void 0) return {
		id: b.param,
		field: "param"
	};
}
var point = z.tuple([z.number().min(-1).max(2), z.number().min(-1).max(2)]);
var nodeBase = {
	id: Id,
	parent: Id.optional(),
	/** Rest place of the pivot in the parent's space. */
	x: z.number().min(-1e5).max(1e5).optional(),
	y: z.number().min(-1e5).max(1e5).optional(),
	rotation: z.number().min(-3600).max(3600).optional(),
	scale: z.number().min(-1e3).max(1e3).optional(),
	scaleY: z.number().min(-1e3).max(1e3).optional(),
	/** Where the node turns and scales, as a fraction of its size (0,0 top left; 1,1 bottom right). Default 0.5, 0.5. */
	pivot: point.optional(),
	/** Drawn size in pixels. Images and sprites may omit it and use the picture's own size. */
	size: z.tuple([z.number().min(1).max(1e5), z.number().min(1).max(1e5)]).optional(),
	opacity: z.number().min(0).max(1).optional(),
	/** Optional display name; references continue to use the stable id. */
	label: z.string().trim().min(1).max(512).optional(),
	/** Position among explicitly ordered drawing layers in the same compositing scope, back to front. */
	drawRank: z.number().int().min(0).max(1999).optional(),
	/** The editor generated this layer name from its source cel; manual renaming sets false. */
	autoName: z.boolean().optional(),
	/** Editor only: the layer cannot be picked or moved on the stage (and neither can what is inside a locked group). */
	locked: z.boolean().optional(),
	/** Editor only: the layer is not drawn on the stage (a hidden group hides what is inside). The game still plays it. */
	hidden: z.boolean().optional(),
	behaviors: z.array(AnimBehaviorSchema).max(8).optional(),
	/**
	* Glow: how much of the layer's own colors show whatever the lights (0 to 1, default 0), so a flame, a lit window or
	* magic stays bright at night. Only a lit animation (one with a light layer) uses it.
	*/
	emissive: z.number().min(0).max(1).optional()
};
/**
* What a bone or anchor is in a body (plan 035): generators (the walk) find bones by role, whatever they are called, as
* 3D rigs map their bones to a humanoid's roles. The names are the Human preset's (the Skeleton template's) ids; "-l" is
* the left of the screen. Roles for other bodies (four legs, wings, a tail) can be added without a version change.
*/
var BONE_ROLES = [
	"root",
	"hips",
	"spine",
	"neck",
	"head",
	"shoulder-l",
	"arm-l",
	"forearm-l",
	"hand-l",
	"shoulder-r",
	"arm-r",
	"forearm-r",
	"hand-r",
	"hip-l",
	"thigh-l",
	"shin-l",
	"foot-l",
	"hip-r",
	"thigh-r",
	"shin-r",
	"foot-r"
];
var BoneRoleSchema = z.enum(BONE_ROLES);
/**
* A mesh over a picture: points as shares of the picture's width and height (0, 0 top left; 1, 1 bottom right; a little
* past the edges is allowed), so a picture repainted at another size still fits, and triangles of three point indexes.
* A picture with a mesh is drawn triangle by triangle, so it can bend where its points move.
*/
/**
* A mesh bound to bones (weights): `bones` lists the bones it follows, and for each mesh point, in order, up to four
* influences `[bone index, x, y, weight]`, where x, y is the point in that bone's own pixels when it was bound. A
* bound point is where its bones carry it, the weights adding to 1. So turning the bones bends the picture.
*/
var AnimMeshBindSchema = z.strictObject({
	bones: z.array(Id).min(1).max(32),
	points: z.array(z.array(z.tuple([
		z.number().int().min(0),
		z.number().min(-1e5).max(1e5),
		z.number().min(-1e5).max(1e5),
		z.number().min(0).max(1)
	])).min(1).max(4)).max(2e3)
});
var AnimMeshSchema = z.strictObject({
	points: z.array(z.tuple([z.number().min(-.5).max(1.5), z.number().min(-.5).max(1.5)])).min(3).max(2e3),
	triangles: z.array(z.tuple([
		z.number().int().min(0),
		z.number().int().min(0),
		z.number().int().min(0)
	])).min(1).max(4e3),
	/** Bound to bones (weights): the points follow them. */
	bind: AnimMeshBindSchema.optional()
}).refine((m) => m.triangles.every((t) => t.every((i) => i < m.points.length)), { message: "A triangle names a point the mesh does not have." }).refine((m) => !m.bind || m.bind.points.length === m.points.length && m.bind.points.every((p) => p.every(([b]) => b < m.bind.bones.length)), { message: "A bound mesh needs an influence list for every point, naming its own bones." });
/**
* One frame of a Sprite: a picture, or one cell of a spritesheet (`cell`, counted from 0 across then down, as the
* sheet's frames are; the sheet's grid is the asset's own). A picture that is not a sheet ignores `cell`.
*/
/**
* A Sprite frame's motion (plan 035, "Sprite motion between frames"): where its art moves to, around the Sprite's own
* origin (its pivot), whatever the picture's size, so pictures of different sizes lunge, turn and fade together. Kept
* apart from the frame's alignment, which lines pictures up and never tweens. Left out: 0, 0, 0 degrees, 1, 1, solid.
* The transform moves the art alone, as alignment does; `opacity` fades the layer as its own opacity does.
*/
var AnimFrameMotionSchema = z.strictObject({
	x: z.number().min(-1e5).max(1e5).optional(),
	y: z.number().min(-1e5).max(1e5).optional(),
	/** Degrees, clockwise; not wrapped, so 0 to 360 turns once. */
	rotation: z.number().min(-36e3).max(36e3).optional(),
	scaleX: z.number().min(0).max(100).optional(),
	scaleY: z.number().min(0).max(100).optional(),
	/** 0 (invisible) to 1 (solid). */
	opacity: z.number().min(0).max(1).optional()
});
var AnimSpriteFrameSchema = z.strictObject({
	src: AssetRef,
	cell: z.number().int().min(0).max(4095).optional(),
	/** How long the frame shows, in ms. */
	duration: z.number().min(1).max(6e4),
	/** Alignment in the Sprite's local pixels; the source file is never changed. */
	x: z.number().min(-1e5).max(1e5).optional(),
	y: z.number().min(-1e5).max(1e5).optional(),
	scaleX: z.number().min(.01).max(100).optional(),
	scaleY: z.number().min(.01).max(100).optional(),
	motion: AnimFrameMotionSchema.optional(),
	/**
	* How this frame changes into the next while it shows: its motion, tint and flash, and the next picture when
	* `crossfade` is on. Left out (or `hold`): it holds, and the next frame cuts in. In Loop the last frame changes into
	* the first; in Once it holds; in Ping-pong the way back uses the same segment, mirrored.
	*/
	tween: AnimEasingSchema.optional(),
	/** A custom curve for that change, in place of `tween`. */
	curve: AnimCurveSchema.optional(),
	/** The next picture dissolves in over this one while it shows, shaped like the tween (linear when there is none). */
	crossfade: z.boolean().optional(),
	/**
	* How long the crossfade takes, in ms: it runs over the end of the frame and is done as the next frame comes in (the
	* whole frame when longer). Left out: the whole time the frame shows.
	*/
	crossfadeDuration: z.number().min(1).max(6e4).optional(),
	/** This frame's tint and flash (`#rrggbb`; 0 to 1 of `flashColor`, white when left out), on the layer's own. */
	tint: HexColor.optional(),
	flash: z.number().min(0).max(1).optional(),
	flashColor: HexColor.optional()
});
/** A sprite layer that draws cells of a spritesheet asset. What is set here overrides the asset's own setting. */
var AnimSpriteSheetSchema = z.strictObject({
	src: AssetRef,
	fps: z.number().min(.1).max(120).optional(),
	playback: z.enum([
		"loop",
		"once",
		"ping-pong"
	]).optional(),
	/** Frames to skip at the start (0 starts on the sheet's first frame), so layers of one sheet can be out of step. */
	offset: z.number().int().min(0).max(4096).optional(),
	/**
	* Whether the layer plays the sheet by time: `false` holds its start frame (a cel picked from the sheet; Frame keys
	* pick others), `true` plays even a sheet the graphic editor set as still, left out follows the sheet's own
	* `animated`. Studio places new sheet layers with `false`; older layers leave it out and play as before.
	*/
	animated: z.boolean().optional()
});
/** At most this many particles alive in one emitter: its rate times its longest lifetime, or its bursts, stay under it. */
var MAX_PARTICLES = 256;
/** At most this many colors in an emitter's mix. */
var MAX_PARTICLE_COLORS = 8;
/** A from-and-to pair over a particle's life: at its birth, then at its end, eased linearly between. */
var overLife = (min, max) => z.tuple([z.number().min(min).max(max), z.number().min(min).max(max)]);
/**
* The built-in particle shapes: a hard `circle`, a `glow` (a soft dot fading out to its edge, for sparks and light),
* `square`, `diamond`, `hexagon` and a five-pointed `star`.
*/
var PARTICLE_FORMS = [
	"glow",
	"circle",
	"square",
	"diamond",
	"hexagon",
	"star"
];
/**
* An emitter's particle settings (plan 035, "Emitter (a layer)"). Particles are born `rate` a second, or `burst` at a
* time (at the start, then every `every` ms), and live `lifetime` ms, give or take `lifetimeSpread` of it (0 to 1).
* Each leaves at `speed` px/s (give or take `speedSpread`), `direction` degrees (0 right, 90 up) within `spread`
* degrees, from a point on the emitter's `shape` (`point`, a `line` `area[0]` px long along its x, or a `box` of
* `area`, centered on its place), then falls with `gravity` (px/s², down) and drifts with `wind` (px/s², right). Over
* its life its `lifeOpacity` (0 to 1), `lifeScale` (of its size) and `lifeTurn` (degrees) go from the first to the second.
* Random numbers come from `seed` and the particle's number, so the same particles show every time: no simulation.
* A particle stays where it was born (the emitter's place, turn and scale at its birth), unless `follow`: then it moves
* with the emitter (an aura). A particle is the picture (or animation) `src`, drawn at the layer's `size` (left out: its
* own size), or a built-in `form` in `color` (or a mix of `colors`), drawn at `size` (left out: 16 px), with no
* picture needed.
*/
var emitterFields = {
	src: AssetRef.optional(),
	/** A built-in shape for each particle, in place of a picture: what a spark, a snowflake or a bubble needs. */
	form: z.enum(PARTICLE_FORMS).optional(),
	/** A `form`'s color (`#rrggbb`). Left out: white. */
	color: z.string().regex(/^#[0-9a-fA-F]{6}$/).optional(),
	/**
	* A `form`'s colors, mixed (in place of `color`): each particle is one of them, picked at random from its seed by
	* `share`, weighed against the others' (70 and 30, or 7 and 3, give the same mix): embers that are mostly orange and
	* a few yellow.
	*/
	colors: z.array(z.strictObject({
		color: z.string().regex(/^#[0-9a-fA-F]{6}$/),
		share: z.number().min(0).max(100)
	})).min(2).max(8).optional(),
	/**
	* What a particle is: the picture `src` (left out), or the animation `src` names (a Library animation or `part:<id>`),
	* each copy playing `clip` (left out: the clip with the name of the one playing here) from its own start, so ghosts
	* drift with their own motion. An animation used as a particle may not hold an emitter itself.
	*/
	particles: z.literal("animation").optional(),
	clip: Id.optional(),
	rate: z.number().min(0).max(1e3).optional(),
	burst: z.number().int().min(1).max(256).optional(),
	every: z.number().min(1).max(36e5).optional(),
	lifetime: z.number().min(1).max(6e4),
	lifetimeSpread: z.number().min(0).max(1).optional(),
	speed: z.number().min(0).max(1e5).optional(),
	speedSpread: z.number().min(0).max(1).optional(),
	direction: z.number().min(-3600).max(3600).optional(),
	spread: z.number().min(0).max(360).optional(),
	gravity: z.number().min(-1e5).max(1e5).optional(),
	wind: z.number().min(-1e5).max(1e5).optional(),
	lifeOpacity: overLife(0, 1).optional(),
	lifeScale: overLife(0, 100).optional(),
	lifeTurn: overLife(-3600, 3600).optional(),
	shape: z.enum([
		"point",
		"line",
		"box"
	]).optional(),
	area: z.tuple([z.number().min(0).max(1e5), z.number().min(0).max(1e5)]).optional(),
	seed: z.number().int().min(0).max(2 ** 31 - 1).optional(),
	follow: z.literal(true).optional()
};
/**
* How many particles of an emitter can be alive at once: its rate times its longest lifetime, or its burst times the
* bursts that overlap. Left without a rate or a burst: none.
*/
function emitterCapacity(e) {
	const longest = e.lifetime * (1 + (e.lifetimeSpread ?? 0));
	if (e.burst !== void 0) {
		const overlap = e.every !== void 0 ? Math.ceil(longest / e.every) : 1;
		return e.burst * overlap;
	}
	return Math.ceil((e.rate ?? 0) * longest / 1e3);
}
/** Most points a path may have. */
var MAX_PATH_POINTS = 64;
/** Most points a Bezier shape may have. */
var MAX_SHAPE_POINTS = 64;
/**
* One point of a Bezier shape (plan 035, "Shapes for masks"), as a share of the layer's size (0, 0 its top left, 1, 1 its
* bottom right; a little past is fine), so resizing the layer stretches the shape. `in` and `out` are the handles that
* shape the curve arriving at and leaving the point, as a distance from it in the same units; left out, none (a corner).
*/
var ShapePointSchema = z.strictObject({
	x: z.number().min(-10).max(11),
	y: z.number().min(-10).max(11),
	in: z.tuple([z.number().min(-20).max(20), z.number().min(-20).max(20)]).optional(),
	out: z.tuple([z.number().min(-20).max(20), z.number().min(-20).max(20)]).optional(),
	/** Editor only: dragging one handle moves the other to match (a smooth point). */
	smooth: z.literal(true).optional()
});
/** What a shape layer draws, inside its box (its `size`). */
var ShapeFormSchema = z.discriminatedUnion("kind", [
	z.strictObject({
		kind: z.literal("rect"),
		radius: z.number().min(0).max(1e5).optional()
	}),
	z.strictObject({ kind: z.literal("ellipse") }),
	z.strictObject({
		kind: z.literal("bezier"),
		points: z.array(ShapePointSchema).min(2).max(64),
		/** Joins the last point to the first. An open shape is filled as if closed. */
		closed: z.literal(true).optional()
	})
]);
var AnimNodeSchema = z.discriminatedUnion("type", [
	z.strictObject({
		...nodeBase,
		type: z.literal("group"),
		...effectFields,
		/**
		* Where the group turns and scales, in the group's own pixels, which is also where its children are placed from:
		* a child at (0, 0) sits on the group's origin, and the origin point is what `x` and `y` put in the parent's
		* space. Default 0, 0 (so `x` and `y` are the origin). A group has no size, so unlike a picture's `pivot` this is
		* in pixels, not a share of the size.
		*/
		origin: z.tuple([z.number().min(-1e5).max(1e5), z.number().min(-1e5).max(1e5)]).optional()
	}),
	z.strictObject({
		...nodeBase,
		type: z.literal("anchor"),
		role: BoneRoleSchema.optional()
	}),
	z.strictObject({
		...nodeBase,
		type: z.literal("bone"),
		/**
		* How long the bone is, in pixels. A bone starts at its place (`x`, `y`) and points along its own x axis, turned by
		* its rotation, so its tip is at (length, 0) in its own pixels. Children are placed from the bone's start; one
		* that sits at x = length is at the tip, which is where the next bone of a chain goes.
		*/
		length: z.number().min(1).max(1e5),
		/** How the editor draws the bone (`#rrggbb`), so the two sides of a body can be told apart. Left out: the default blue. The player ignores it. */
		color: z.string().regex(/^#[0-9a-fA-F]{6}$/).optional(),
		/** What the bone is in the body (`thigh-l`), for generators. One node per role. */
		role: BoneRoleSchema.optional()
	}),
	z.strictObject({
		...nodeBase,
		type: z.literal("instance"),
		...effectFields,
		/** The animation (an asset name) drawn here, from its own 0, 0. `size` scales it; without it it keeps its own size. */
		src: AssetRef,
		/** The clip it plays. Left out, it plays the clip with the same name as the one playing here, if it has one. */
		clip: Id.optional(),
		/** Ms it runs ahead of the animation it is in, so four copies of one horse need not step together. */
		phase: z.number().min(-36e5).max(36e5).optional(),
		/** The skins it wears (see `wearSkins`), in order. */
		wear: z.array(Id).max(16).optional(),
		/**
		* Which way it faces when nothing is keyed. Left out: right. The animation inside is mirrored when this differs
		* from the way it was drawn facing (its `faces`), as its game would mirror it.
		*/
		facing: z.enum(["right", "left"]).optional(),
		/**
		* A plain clip (no State keys): ms into the animation it is in when it begins. Before then it shows its first frame,
		* or nothing with `beforeStart: 'hidden'`. Counted from when the clip here started playing, or from the start of
		* each time round in a looping clip that starts its nested animations over (`nestedOnLoop`).
		*/
		start: z.number().min(0).max(36e5).optional(),
		beforeStart: z.enum(["first", "hidden"]).optional(),
		/**
		* A plain clip: how many times it plays, then it holds where the last time ended, or `forever`; a ping-pong clip
		* counts each way. Left out: as the clip's own loop says.
		*/
		repeat: z.union([z.number().int().min(1).max(1e4), z.literal("forever")]).optional(),
		/** How fast it plays (0.5 half speed, 2 double); its States' times and fades too. Left out: 1. */
		speed: z.number().min(0).max(100).optional()
	}),
	z.strictObject({
		...nodeBase,
		type: z.literal("image"),
		...effectFields,
		src: AssetRef,
		/** Makes this picture a slot: a named place a skin can put another picture in (`weapon`, `head`). */
		slot: Id.optional(),
		/** A mesh over the picture, so it can bend (plan 035, "Meshes"). */
		mesh: AnimMeshSchema.optional()
	}),
	z.strictObject({
		...nodeBase,
		type: z.literal("shape"),
		...effectFields,
		/** The form it draws in its box (`size`, or a small square). */
		form: ShapeFormSchema,
		/** Its color. Left out: white. A mask uses only its opacity, so the color does not matter there. */
		fill: HexColor.optional()
	}),
	z.strictObject({
		...nodeBase,
		type: z.literal("light"),
		/**
		* `ambient` lights everything alike; `point` is a lamp at its place, fading out at `radius`; `spot` is a cone of
		* light from its place, shining the way the layer is turned, `cone` degrees wide (a flashlight, headlights, a
		* beam); `directional` is the sun, the moon or a rim light, coming the way the layer is turned (0 from the left, as
		* a bone points), standing `elevation` degrees high. An animation is lit as soon as it has a light layer (plan 035,
		* "Lighting").
		*/
		kind: z.enum(LIGHT_KINDS),
		/** `#rrggbb`. Default per kind (`LIGHT_DEFAULTS`). */
		color: LightColorSchema.optional(),
		intensity: z.number().min(0).max(4).optional(),
		/** A point light's reach, in pixels. */
		radius: z.number().min(1).max(1e5).optional(),
		/** How a point light fades toward its reach: `soft` (a candle), `linear`, or `sharp` (a stage light). */
		falloff: z.enum([
			"soft",
			"linear",
			"sharp"
		]).optional(),
		/** How high a point light stands above the pictures, in pixels (it matters with a painted relief). */
		height: z.number().min(0).max(1e5).optional(),
		/** How high a directional light stands, in degrees (90 overhead; a low one rakes across a relief). */
		elevation: z.number().min(0).max(90).optional(),
		/** A spot light's width, in degrees, and how soft its edge is (0 a hard edge, 1 soft all the way in). */
		cone: z.number().min(1).max(179).optional(),
		softness: z.number().min(0).max(1).optional()
	}),
	z.strictObject({
		...nodeBase,
		type: z.literal("emitter"),
		...effectFields,
		...emitterFields
	}),
	z.strictObject({
		...nodeBase,
		type: z.literal("path"),
		/**
		* The points the path passes through, in its own pixels (plan 035, "Paths"). A layer follows it with a `path`
		* constraint. It draws nothing in the player, as a bone or an anchor.
		*/
		points: z.array(z.tuple([z.number().min(-1e5).max(1e5), z.number().min(-1e5).max(1e5)])).min(2).max(64),
		/** Joins the last point to the first. */
		closed: z.literal(true).optional(),
		/** Straight lines between the points. Left out: a smooth curve through them. */
		straight: z.literal(true).optional()
	}),
	z.strictObject({
		...nodeBase,
		type: z.literal("sprite"),
		...effectFields,
		/** Authoring/export canvas around the Sprite's local origin; does not resize its pictures. */
		frameCanvas: z.tuple([z.number().int().min(1).max(1e5), z.number().int().min(1).max(1e5)]).optional(),
		/** The Sprite's local origin within its authoring canvas; saved when lining up or resizing. */
		frameOrigin: z.tuple([z.number().min(-1e7).max(1e7), z.number().min(-1e7).max(1e7)]).optional(),
		/** Legacy authoring default, kept for old files. Studio now adds loose frames at 200 ms. */
		frameDuration: z.number().min(1).max(6e4).optional(),
		/** Playback overrides for authored frames; sheets retain their own fps/offset overrides. */
		frameOffset: z.number().int().min(0).max(4095).optional(),
		randomStart: z.boolean().optional(),
		/** Sprite source playback (for edited sheets; loose frames use `playback`). */
		framePlayback: z.enum([
			"loop",
			"once",
			"ping-pong"
		]).optional(),
		/** Per-clip placement overrides; absent follows the Sprite's settings. */
		spriteOverrides: z.record(Id, z.strictObject({
			playback: z.enum([
				"loop",
				"once",
				"ping-pong"
			]).optional(),
			offset: z.number().int().min(0).max(4095).optional(),
			randomStart: z.boolean().optional(),
			fps: z.number().min(.1).max(120).optional()
		})).optional(),
		/** Visible duration in each containing clip. Left out: the sequence's current natural length. */
		spriteLengths: z.record(Id, z.number().min(1).max(36e5)).optional(),
		/** Where it starts playing in each containing clip, in ms (its clip bar moved). Left out: at the clip's start. */
		spriteStarts: z.record(Id, z.number().min(0).max(36e5)).optional(),
		/** A list of pictures, one per frame. A sprite has this or a `sheet`. */
		frames: z.array(AnimSpriteFrameSchema).min(1).max(256).optional(),
		/** One spritesheet picture. Its grid, speed and playback are the asset's own (set in the graphic editor). */
		sheet: AnimSpriteSheetSchema.optional(),
		/** Plays the frame list; a sheet uses its own playback unless `sheet.playback` says otherwise. */
		playback: z.enum([
			"loop",
			"once",
			"ping-pong"
		]).default("loop"),
		/** A mesh over each frame (its points are shares of the frame, so one mesh fits every frame), so it can bend. */
		mesh: AnimMeshSchema.optional()
	}),
	z.strictObject({
		...nodeBase,
		type: z.literal("camera"),
		/**
		* What a camera follows (plan 035, "The camera"): the `target` layer's place (its pivot), `lag` ms ago, so the camera
		* trails behind as a person filming would. `offset` is where the target sits in the frame, in the frame's pixels
		* from its middle (`[-200, 0]`: left of the middle, with room ahead of it). Following, the camera's own place is
		* left out; its turn and zoom stay its own (it does not turn with the target).
		*/
		follow: z.strictObject({
			target: Id,
			offset: z.tuple([z.number().min(-1e5).max(1e5), z.number().min(-1e5).max(1e5)]).optional(),
			lag: z.number().min(0).max(1e4).optional()
		}).optional(),
		/**
		* A layer whose edges the camera never looks past (the background), as it is placed at rest. A frame wider than the
		* layer is kept on its middle.
		*/
		bounds: Id.optional()
	})
]);
var AnimParamSchema = z.strictObject({
	id: Id,
	default: z.number(),
	min: z.number().optional(),
	max: z.number().optional()
});
var AnimLoopSchema = z.enum([
	"loop",
	"ping-pong",
	"once",
	"hold"
]);
/**
* A key of a mesh's bend (FFD): at `t`, how far each point of the picture's mesh is moved from where it rests, as shares
* of the picture (as the points are), in the order of the mesh's points. Between keys each point moves eased by the
* earlier key's `ease`, as a track does.
*/
var AnimDeformKeySchema = z.strictObject({
	t: z.number().min(0).max(36e5),
	offsets: z.array(z.tuple([z.number().min(-10).max(10), z.number().min(-10).max(10)])).max(2e3),
	ease: AnimEasingSchema.optional(),
	curve: AnimCurveSchema.optional()
});
var AnimClipSchema = z.strictObject({
	id: Id,
	loop: AnimLoopSchema,
	/** Length in ms. */
	length: z.number().min(1).max(36e5),
	/**
	* A looping clip: what the nested animations in it do each time round. `restart`: they start over with it (their
	* Start waits again, their Repeat counts again, their State keys play from the first), as the timeline shows, for a
	* clip that tells a story. `play-on` (and left out): they keep running across the loop and their Start delays them
	* only the first time, for a backdrop (wheels, horses). Other loops ignore it. New clips are made with `restart`.
	*/
	nestedOnLoop: z.enum(["restart", "play-on"]).optional(),
	/** Tracks by node id. */
	tracks: z.record(Id, AnimNodeTracksSchema),
	markers: z.array(z.strictObject({
		t: z.number().min(0).max(36e5),
		name: Id
	})).max(200).optional(),
	/**
	* Named ranges (plan 036, "What 035 must give it"): a part of the clip from `start` to `end` ms, so a story, a scene or
	* a game can play only that part (`rangeClipTime`). Names are unique in the clip. Markers inside a range are heard
	* relative to its start.
	*/
	ranges: z.array(AnimRangeSchema).max(100).optional(),
	/** Bends of meshed pictures, by node id: keys of point offsets (FFD). */
	deform: z.record(Id, z.array(AnimDeformKeySchema).max(500)).optional(),
	/**
	* The frames of Sprite layers in this clip, by node id (plan 035, "Frame animation"): laid end to end from the clip's
	* start, each for its `duration`; the last holds to the clip's end, and the clip's loop plays them round. A Sprite
	* omitted here plays its own `frames` or `sheet` at its own speed. An explicit empty list shows nothing.
	*/
	frames: z.record(Id, z.array(AnimSpriteFrameSchema).max(256)).optional(),
	/**
	* Travel speed in pixels a second (0 standing, 120 walking, -120 walking back), keyed and eased like a track. The
	* player adds it up over time (exactly, through the easings) into the `distance` parameter, so everything that follows
	* `distance` (Scroll, Parallax, Wheel spin) speeds up, slows and reverses with it. A `distance` set from outside (a
	* game) wins.
	*/
	travel: track.optional(),
	/**
	* Parameter values keyed over the clip (wind rising, then dropping), by parameter id: the keys are the values
	* themselves, held or eased. A value set from outside wins.
	*/
	params: z.record(Id, track).optional(),
	/**
	* The generators that made this clip's motion and the settings they were made with (an editor's note, so Generate
	* opens with them again; players ignore it): `by` the generator (`run`, `follow`), `layer` the one it worked on, for
	* a generator that works on a layer.
	*/
	generated: z.array(z.strictObject({
		by: z.string().min(1).max(40),
		layer: Id.optional(),
		settings: z.record(z.string().max(40), z.union([z.number().min(-1e6).max(1e6), z.string().max(80)]))
	})).max(32).optional()
});
var AnimStateSchema = z.strictObject({
	id: Id,
	clip: Id,
	/** Ms to fade from the state before into this one (0 or left out: a cut). */
	blend: z.number().min(0).max(1e4).optional(),
	/** The state to go to when this state's clip has played to its end (a clip that loops never ends). */
	next: Id.optional(),
	/**
	* How fast the character travels in this state, in pixels a second the way it faces (0 standing, about 120 walking,
	* 400 running; going back is the Facing key's job, so never below 0). A clip holding this animation and keying its states, with no travel speed keyed,
	* travels at it (see `stateTravelDistance`). Walk and Run write it from their stride.
	*/
	speed: z.number().min(0).max(1e5).optional(),
	/** Other clips that play at the same time and take over some nodes (and what hangs under them) from `clip`. */
	layers: z.array(z.strictObject({
		clip: Id,
		nodes: z.array(Id).min(1).max(256)
	})).max(8).optional()
});
/**
* A skin is a look: the picture for some slots, whether the sprite is mirrored, and small changes to the rest pose of
* some nodes (a front view with the shoulders closer together). A game wears one or several, the last one winning.
*/
var AnimSkinSchema = z.strictObject({
	id: Id,
	/** Mirror left to right (a side view that also serves for the other way). Left out: the skins before decide. */
	mirror: z.boolean().optional(),
	pictures: z.record(Id, AssetRef).optional(),
	/** Added to a node's rest place and turn. */
	rest: z.record(Id, z.strictObject({
		x: z.number().min(-1e5).max(1e5).optional(),
		y: z.number().min(-1e5).max(1e5).optional(),
		rotation: z.number().min(-3600).max(3600).optional()
	})).optional()
});
/**
* What an animation is made for. `standard` allows everything; `sprite` is a game object (named so in the Studio,
* to keep "sprite" for the layer: a character, a door, a tree with states), which takes no camera, screen effects or scrolling, and no sound, video or text layers once the format has
* them; `effect` is something a game or scene spawns, plays once and removes (a sword slice, a hit spark), which takes
* none of those either, nor states, skins, travel or a ground line, but may have emitters; `frames` is a **Sprite**
* (the library's frame animation, plan 035 step 5): one Sprite layer and nothing else, edited in the focused Sprite
* editor and inserted into scenes as any animation is. Nothing is removed for the profile: `profileIssues` (in the
* animation package) names what it does not allow.
*/
var ANIMATION_PROFILES = [
	"standard",
	"sprite",
	"effect",
	"frames"
];
/**
* Gravity for a character about 200 pixels tall: real gravity at about 110 pixels to the metre, a little stronger, as
* games make it so jumps feel quick.
*/
var DEFAULT_GRAVITY = 1200;
/** How high a jump goes, in pixels, when the animation says nothing. */
var DEFAULT_JUMP = 60;
var gravityOf = (doc) => doc.physics?.gravity ?? 1200;
var jumpHeightOf = (doc) => doc.physics?.jump ?? 60;
/** The profile of a document; one that names none is standard. */
var animationProfile = (doc) => doc.profile ?? "standard";
/**
* A two-bone IK constraint (a leg: thigh and shin; an arm: arm and forearm). Every time the pose is worked out, the two
* bones are turned so the tip of the lower one reaches the `target` node, wherever that is then. The target is a node
* of its own (an anchor placed outside the body, so moving the hips does not move it): moving or keying it moves the
* limb. `bend` is the side the joint bends to (1 or -1, as the solver counts), and `mix` how much of the constraint
* applies, from 0 (the bones keep their own turns) to 1 (the default).
*/
var AnimIkConstraintSchema = z.strictObject({
	id: Id,
	type: z.literal("ik"),
	/** The upper bone, then the lower one, which must be inside the upper. */
	bones: z.tuple([Id, Id]),
	target: Id,
	bend: z.union([z.literal(1), z.literal(-1)]),
	mix: z.number().min(0).max(1).optional(),
	/**
	* A bone inside the lower one (a foot) that keeps the turn of the target: it is turned so its direction in the picture
	* is the target's, however the leg bends. Turn the target to turn the foot (a heel lifting in a kick).
	*/
	foot: Id.optional()
});
/**
* A layer that follows a path (plan 035, "Paths"): `node` sits on the `path` layer at a share of the path's length (0
* its start, 1 its end): the layer's keyed `progress` track, or with no keys this `progress`. A closed path wraps
* round (0 to 3 is three laps); an open one stops at its ends. The layer's own x and y are added on top, in its
* parent's pixels (0, 0 sits on the path), and with `turn` it turns with the path, its own rotation added.
*/
var AnimPathConstraintSchema = z.strictObject({
	id: Id,
	type: z.literal("path"),
	node: Id,
	path: Id,
	progress: z.number().min(-1e3).max(1e3).optional(),
	turn: z.literal(true).optional()
});
var AnimConstraintSchema = z.discriminatedUnion("type", [AnimIkConstraintSchema, AnimPathConstraintSchema]);
/** The IK constraints of a document (the others make layers follow paths). */
var ikConstraintsOf = (doc) => (doc.constraints ?? []).filter((c) => c.type === "ik");
/** Every layer a constraint names. */
var constraintNodes = (c) => c.type === "ik" ? [
	...c.bones,
	c.target,
	...c.foot ? [c.foot] : []
] : [c.node, c.path];
/**
* Nested animations (plan 038): an animation can keep other animations inside itself, in `parts`, and an instance plays
* one by a `src` of `part:<id>`. A part is a whole animation with its own layers, clips and (its own) parts, so it has
* its own timeline; it is saved with the file it is in, and is not an asset until it is exported to the Library.
*/
var PART_PREFIX = "part:";
/** The `src` of an instance that plays the part `id`. */
var partRef = (id) => `${PART_PREFIX}${id}`;
/** The part id an instance `src` names, or null when it names a Library animation. */
var partIdOf = (src) => src.startsWith("part:") ? src.slice(5) : null;
/** How many animations may be inside each other (the root is the first). */
var MAX_PART_DEPTH = 5;
var MAX_PARTS = 32;
var AnimationDocSchema = z.strictObject({
	format: z.literal(ANIMATION_DOC_FORMAT),
	version: z.literal(1),
	size: z.strictObject({
		w: z.number().min(1).max(1e5),
		h: z.number().min(1).max(1e5)
	}),
	/** Left out means `standard`. */
	profile: z.enum(ANIMATION_PROFILES).optional(),
	/** Images retained by the frame editor independently of timeline occurrences. */
	frameSources: z.array(AssetRef).max(1e4).optional(),
	/**
	* A ground line: the y, in the animation's pixels, that things stand on. Left out means there is none. It is a
	* reference in the editor (drawn on the stage, a snap target, what Land works to), not something the player draws.
	*/
	ground: z.number().min(-1e5).max(1e5).optional(),
	/**
	* How far below the ground line Land puts the lowest point of the art, in pixels (negative: above it). Art has
	* soft edges, shadows and empty margins, so what looks like standing is set here once, by eye.
	*/
	groundOffset: z.number().min(-1e3).max(1e3).optional(),
	/**
	* Which way the character was drawn facing. Left out: right. An animation placed in another faces right when told
	* Right and left when told Left whichever way it was drawn, mirrored as needed.
	*/
	faces: z.enum(["right", "left"]).optional(),
	/** Optional frame rate for snapping in the editor. Playback is by time, never by frame. */
	fps: z.number().min(1).max(240).optional(),
	/**
	* How the character moves in the world, for the generators, the editor's preview and the game alike: `gravity` in
	* pixels per second squared (left out: `DEFAULT_GRAVITY`), and `jump`, how high a jump goes in pixels (left out:
	* `DEFAULT_JUMP`). A jump that leaves the moving to the game plays its states while the game launches the character
	* fast enough to reach `jump` and lets `gravity` bring it down.
	*/
	physics: z.strictObject({
		gravity: z.number().min(1).max(1e5).optional(),
		jump: z.number().min(0).max(1e5).optional()
	}).optional(),
	params: z.array(AnimParamSchema).max(64).optional(),
	/** The layers. An animation may have none yet (Blank starts empty). */
	nodes: z.array(AnimNodeSchema).max(2e3),
	clips: z.array(AnimClipSchema).max(64).optional(),
	states: z.array(AnimStateSchema).max(64).optional(),
	skins: z.array(AnimSkinSchema).max(64).optional(),
	constraints: z.array(AnimConstraintSchema).max(64).optional(),
	/** The animations kept inside this one, by id (see `PART_PREFIX`). */
	get parts() {
		return z.record(Id, AnimationDocSchema).optional();
	}
}).superRefine((doc, ctx) => {
	const issue = (message, path) => ctx.addIssue({
		code: "custom",
		message,
		path
	});
	if (Object.keys(doc.parts ?? {}).length > 32) issue(`At most 32 animations inside one.`, ["parts"]);
	if (partDepth(doc) > 5) issue(`Animations can be nested 5 deep at most.`, ["parts"]);
	doc.nodes.forEach((node, i) => {
		const id = node.type === "instance" || node.type === "emitter" && node.particles === "animation" ? partIdOf(node.src ?? "") : null;
		if (id !== null && !(doc.parts && id in doc.parts)) issue(`The animation "${id}" is not inside this one.`, [
			"nodes",
			i,
			"src"
		]);
		if ((id !== null && node.type === "emitter" ? doc.parts?.[id] : void 0)?.nodes.some((n) => n.type === "emitter")) issue(`The animation "${id}" holds an emitter, so it cannot be a particle.`, [
			"nodes",
			i,
			"src"
		]);
	});
	const nodes = /* @__PURE__ */ new Map();
	doc.nodes.forEach((node, i) => {
		if (nodes.has(node.id)) issue(`Node "${node.id}" is used twice.`, [
			"nodes",
			i,
			"id"
		]);
		nodes.set(node.id, node);
	});
	const roles = /* @__PURE__ */ new Set();
	doc.nodes.forEach((node, i) => {
		const role = node.type === "bone" || node.type === "anchor" ? node.role : void 0;
		if (role === void 0) return;
		if (roles.has(role)) issue(`The role "${role}" is on two nodes.`, [
			"nodes",
			i,
			"role"
		]);
		roles.add(role);
	});
	doc.nodes.forEach((node, i) => {
		if (node.type === "sprite" && !node.frames && !node.sheet && doc.profile !== "frames" && !doc.clips?.some((clip) => clip.frames?.[node.id] !== void 0)) issue(`Sprite "${node.id}" needs frames or a sheet.`, ["nodes", i]);
		if (node.type === "emitter" && node.form === void 0 && node.src === void 0) issue(`Emitter "${node.id}" needs a picture, an animation or a shape.`, ["nodes", i]);
		if (node.type === "emitter" && node.particles === "animation" && node.src === void 0) issue(`Emitter "${node.id}" needs the animation its particles are.`, [
			"nodes",
			i,
			"src"
		]);
		if (node.type === "emitter" && emitterCapacity(node) > 256) issue(`Emitter "${node.id}" would keep more than 256 particles alive.`, ["nodes", i]);
		if (node.type === "emitter" && node.parent !== void 0 && nodes.get(node.parent)?.type === "emitter") issue("An emitter holds no layers.", [
			"nodes",
			i,
			"parent"
		]);
		if (node.parent !== void 0 && nodes.get(node.parent)?.type === "camera") issue("A camera holds no layers.", [
			"nodes",
			i,
			"parent"
		]);
		if (node.type !== "camera") return;
		if (doc.nodes.findIndex((n) => n.type === "camera") !== i) issue("An animation has one camera.", ["nodes", i]);
		const target = node.follow?.target;
		if (target !== void 0 && (target === node.id || !nodes.has(target))) issue(`The camera cannot follow "${target}".`, [
			"nodes",
			i,
			"follow",
			"target"
		]);
		if (node.bounds !== void 0 && (node.bounds === node.id || !nodes.has(node.bounds))) issue(`The camera cannot be kept inside "${node.bounds}".`, [
			"nodes",
			i,
			"bounds"
		]);
	});
	const hasCamera = doc.nodes.some((n) => n.type === "camera");
	const params = /* @__PURE__ */ new Set();
	(doc.params ?? []).forEach((p, i) => {
		if (params.has(p.id)) issue(`Parameter "${p.id}" is used twice.`, [
			"params",
			i,
			"id"
		]);
		params.add(p.id);
	});
	doc.nodes.forEach((node, i) => {
		if (node.parent !== void 0 && !nodes.has(node.parent)) issue(`Parent "${node.parent}" does not exist.`, [
			"nodes",
			i,
			"parent"
		]);
		node.behaviors?.forEach((b, j) => {
			const param = behaviorParam(b);
			const byCamera = b.type === "scroll" && b.param === "camera" && hasCamera;
			if (param && !params.has(param.id) && !byCamera) issue(`Parameter "${param.id}" does not exist.`, [
				"nodes",
				i,
				"behaviors",
				j,
				param.field
			]);
		});
		const seen = /* @__PURE__ */ new Set([node.id]);
		for (let p = node.parent; p !== void 0; p = nodes.get(p)?.parent) {
			if (seen.has(p)) {
				issue(`Node "${node.id}" is its own ancestor.`, [
					"nodes",
					i,
					"parent"
				]);
				break;
			}
			seen.add(p);
		}
	});
	const slots = /* @__PURE__ */ new Set();
	doc.nodes.forEach((node, i) => {
		if (node.type !== "image" || node.slot === void 0) return;
		if (slots.has(node.slot)) issue(`Slot "${node.slot}" is used twice.`, [
			"nodes",
			i,
			"slot"
		]);
		slots.add(node.slot);
	});
	const skins = /* @__PURE__ */ new Set();
	(doc.skins ?? []).forEach((skin, i) => {
		if (skins.has(skin.id)) issue(`Skin "${skin.id}" is used twice.`, [
			"skins",
			i,
			"id"
		]);
		skins.add(skin.id);
		for (const slot of Object.keys(skin.pictures ?? {})) if (!slots.has(slot)) issue(`Slot "${slot}" does not exist.`, [
			"skins",
			i,
			"pictures",
			slot
		]);
		for (const id of Object.keys(skin.rest ?? {})) if (!nodes.has(id)) issue(`Node "${id}" does not exist.`, [
			"skins",
			i,
			"rest",
			id
		]);
	});
	const constraints = /* @__PURE__ */ new Set();
	(doc.constraints ?? []).forEach((c, i) => {
		if (constraints.has(c.id)) issue(`Constraint "${c.id}" is used twice.`, [
			"constraints",
			i,
			"id"
		]);
		constraints.add(c.id);
		if (c.type === "path") {
			for (const id of [c.node, c.path]) if (!nodes.has(id)) issue(`Node "${id}" does not exist.`, ["constraints", i]);
			if (nodes.has(c.path) && nodes.get(c.path)?.type !== "path") issue(`"${c.path}" is not a path.`, [
				"constraints",
				i,
				"path"
			]);
			if (c.node === c.path) issue("A path cannot follow itself.", [
				"constraints",
				i,
				"node"
			]);
			for (let p = nodes.get(c.path)?.parent; p !== void 0; p = nodes.get(p)?.parent) if (p === c.node) {
				issue("The path cannot be inside the layer that follows it.", [
					"constraints",
					i,
					"path"
				]);
				break;
			}
			if ((doc.constraints ?? []).some((o, j) => j < i && o.type === "path" && o.node === c.node)) issue(`"${c.node}" already follows a path.`, [
				"constraints",
				i,
				"node"
			]);
			return;
		}
		const [upper, lower] = c.bones;
		for (const id of [
			upper,
			lower,
			c.target
		]) if (!nodes.has(id)) issue(`Node "${id}" does not exist.`, ["constraints", i]);
		if (nodes.get(upper)?.type !== "bone" || nodes.get(lower)?.type !== "bone") issue("An IK constraint turns bones.", [
			"constraints",
			i,
			"bones"
		]);
		else if (nodes.get(lower)?.parent !== upper) issue(`Bone "${lower}" must be inside "${upper}".`, [
			"constraints",
			i,
			"bones"
		]);
		if (c.foot !== void 0 && nodes.get(c.foot)?.parent !== lower) issue(`Bone "${c.foot}" must be inside "${lower}".`, [
			"constraints",
			i,
			"foot"
		]);
		for (let p = nodes.get(c.target)?.parent; p !== void 0; p = nodes.get(p)?.parent) if (p === upper || p === lower) {
			issue("The target cannot be inside the bones it moves.", [
				"constraints",
				i,
				"target"
			]);
			break;
		}
	});
	const clips = /* @__PURE__ */ new Set();
	(doc.clips ?? []).forEach((clip, i) => {
		if (clips.has(clip.id)) issue(`Clip "${clip.id}" is used twice.`, [
			"clips",
			i,
			"id"
		]);
		clips.add(clip.id);
		for (const [id, own] of Object.entries(clip.tracks)) if (!nodes.has(id)) issue(`Node "${id}" does not exist.`, [
			"clips",
			i,
			"tracks",
			id
		]);
		else if (own.frame?.length && nodes.get(id)?.type !== "sprite") issue("Only a Sprite layer has Frame keys.", [
			"clips",
			i,
			"tracks",
			id,
			"frame"
		]);
		for (const id of Object.keys(clip.params ?? {})) if (!params.has(id)) issue(`Parameter "${id}" does not exist.`, [
			"clips",
			i,
			"params",
			id
		]);
		for (const id of Object.keys(clip.frames ?? {})) if (nodes.get(id)?.type !== "sprite") issue(`Sprite "${id}" does not exist.`, [
			"clips",
			i,
			"frames",
			id
		]);
	});
	(doc.states ?? []).forEach((state, i) => {
		if (!clips.has(state.clip)) issue(`Clip "${state.clip}" does not exist.`, [
			"states",
			i,
			"clip"
		]);
		state.layers?.forEach((layer, j) => {
			if (!clips.has(layer.clip)) issue(`Clip "${layer.clip}" does not exist.`, [
				"states",
				i,
				"layers",
				j,
				"clip"
			]);
			layer.nodes.forEach((id, k) => {
				if (!nodes.has(id)) issue(`Node "${id}" does not exist.`, [
					"states",
					i,
					"layers",
					j,
					"nodes",
					k
				]);
			});
		});
		if (state.next !== void 0 && !(doc.states ?? []).some((s) => s.id === state.next)) issue(`State "${state.next}" does not exist.`, [
			"states",
			i,
			"next"
		]);
	});
});
/** How many animations are inside each other from this one down: 1 with no parts. */
function partDepth(doc) {
	let deepest = 0;
	for (const part of Object.values(doc.parts ?? {})) deepest = Math.max(deepest, partDepth(part));
	return 1 + deepest;
}
/**
* Every asset name an animation uses: its pictures (image layers, emitters' particles, sprite frames and sheets, the
* frames each clip gives a sprite, skin pictures) and the animations inside it (instances). A picture missed here
* would look unused and could be deleted (a draft frame, plan 035), so every place a picture is named is read. For usage tracking: what may not be deleted while this animation holds it.
*/
function animationAssetRefs(doc) {
	if (doc.format === "vortex-frame-animation") return [.../* @__PURE__ */ new Set([...doc.frameSources ?? [], ...doc.frames.map((frame) => frame.src)])];
	const found = new Set(doc.frameSources);
	for (const node of doc.nodes) {
		if (node.type === "emitter" && (node.form !== void 0 || node.src === void 0)) continue;
		if ((node.type === "instance" || node.type === "emitter") && partIdOf(node.src) !== null) continue;
		if (node.type === "image" || node.type === "instance" || node.type === "emitter") found.add(node.src);
		else if (node.type === "sprite") {
			if (node.sheet) found.add(node.sheet.src);
			for (const frame of node.frames ?? []) found.add(frame.src);
		}
	}
	for (const clip of doc.clips ?? []) for (const frames of Object.values(clip.frames ?? {})) for (const frame of frames) found.add(frame.src);
	for (const skin of doc.skins ?? []) for (const src of Object.values(skin.pictures ?? {})) found.add(src);
	for (const part of Object.values(doc.parts ?? {})) for (const src of animationAssetRefs(part)) found.add(src);
	return [...found];
}
/**
* A copy of the animation with the asset references in `map` (reference to reference) replaced, and how many were. The
* places are the ones `animationAssetRefs` reads: picture and instance sources, a sprite's sheet and frames (its own and
* each clip's), and what a skin puts in a slot. The original is not changed.
*/
function mapAnimationAssetRefs(doc, map) {
	const next = structuredClone(doc);
	let changed = 0;
	const swap = (ref) => {
		const to = map.get(ref);
		if (to === void 0 || to === ref) return ref;
		changed++;
		return to;
	};
	const walk = (d) => {
		if (d.frameSources) d.frameSources = d.frameSources.map(swap);
		for (const node of d.nodes) {
			if (node.type === "emitter" && (node.form !== void 0 || node.src === void 0)) continue;
			if ((node.type === "instance" || node.type === "emitter") && partIdOf(node.src) !== null) continue;
			if (node.type === "image" || node.type === "instance" || node.type === "emitter") node.src = swap(node.src);
			else if (node.type === "sprite") {
				if (node.sheet) node.sheet.src = swap(node.sheet.src);
				for (const frame of node.frames ?? []) frame.src = swap(frame.src);
			}
		}
		for (const clip of d.clips ?? []) for (const frames of Object.values(clip.frames ?? {})) for (const frame of frames) frame.src = swap(frame.src);
		for (const skin of d.skins ?? []) for (const slot of Object.keys(skin.pictures ?? {})) skin.pictures[slot] = swap(skin.pictures[slot]);
		for (const part of Object.values(d.parts ?? {})) walk(part);
	};
	if (next.format === "vortex-frame-animation") {
		if (next.frameSources) next.frameSources = next.frameSources.map(swap);
		for (const frame of next.frames) frame.src = swap(frame.src);
	} else walk(next);
	return {
		doc: next,
		changed
	};
}
/** The colors the editor offers for bones; the first is how an uncolored bone is drawn. */
var BONE_COLORS = {
	blue: "#6eaaff",
	green: "#4ade80",
	red: "#f87171",
	yellow: "#facc15",
	violet: "#a78bfa"
};
/** The color a skeleton gives a bone by its name: "-l" (left of the screen) green, "-r" red, the middle yellow. */
function defaultBoneColor(id) {
	if (/-l(-|$)/.test(id)) return BONE_COLORS.green;
	if (/-r(-|$)/.test(id)) return BONE_COLORS.red;
	return BONE_COLORS.yellow;
}
//#endregion
//#region ../schema/src/frameAnimationDoc.ts
var Point = z.tuple([z.number().min(-1e5).max(1e5), z.number().min(-1e5).max(1e5)]);
var Size = z.tuple([z.number().min(1).max(1e5), z.number().min(1).max(1e5)]);
/** A frame sequence is a file of its own: no layers, clips, states or scene transforms. */
var FrameAnimationDocSchema = z.strictObject({
	format: z.literal("vortex-frame-animation"),
	version: z.literal(1),
	canvas: Size,
	origin: Point,
	frames: z.array(AnimSpriteFrameSchema).max(256),
	/** Source images retained for authoring, even when no timeline frame currently uses them. */
	frameSources: z.array(AnimSpriteFrameSchema.shape.src).max(1e4).optional(),
	playback: z.enum([
		"loop",
		"once",
		"ping-pong"
	]),
	randomStart: z.boolean().optional(),
	fps: z.number().min(1).max(240).optional(),
	pivot: z.tuple([z.number().min(0).max(1), z.number().min(0).max(1)]).optional(),
	/** Optional common drawing size, retained when converting a legacy Frames layer. */
	imageSize: Size.optional()
});
var AnimationAssetDocSchema = z.union([FrameAnimationDocSchema, AnimationDocSchema]);
function emptyFrameAnimation(canvas = [256, 256]) {
	return {
		format: "vortex-frame-animation",
		version: 1,
		canvas,
		origin: [canvas[0] / 2, canvas[1] / 2],
		frames: [],
		playback: "loop"
	};
}
function frameAnimationLength(doc) {
	const total = doc.frames.reduce((sum, frame) => sum + frame.duration, 0);
	return doc.playback === "ping-pong" && doc.frames.length > 1 ? 2 * total - doc.frames[0].duration - doc.frames.at(-1).duration : total;
}
/** Render/import adapter only. This scene is never the stored Frame animation file or its editor's state. */
function frameAnimationView(doc) {
	return {
		format: "vortex-animation",
		version: 1,
		profile: "frames",
		...doc.frameSources ? { frameSources: doc.frameSources } : {},
		size: {
			w: doc.canvas[0],
			h: doc.canvas[1]
		},
		...doc.fps === void 0 ? {} : { fps: doc.fps },
		nodes: [frameAnimationNode(doc)],
		clips: [{
			id: "main",
			length: Math.max(1, Math.min(36e5, frameAnimationLength(doc))),
			loop: doc.playback === "once" ? "once" : "loop",
			tracks: {}
		}]
	};
}
function frameAnimationNode(doc) {
	return {
		id: "frames",
		type: "sprite",
		playback: doc.playback,
		x: doc.origin[0],
		y: doc.origin[1],
		frameCanvas: doc.canvas,
		frameOrigin: doc.origin,
		...doc.frames.length ? { frames: doc.frames } : {},
		...doc.randomStart === void 0 ? {} : { randomStart: doc.randomStart },
		...doc.pivot ? { pivot: doc.pivot } : {},
		...doc.imageSize ? { size: doc.imageSize } : {}
	};
}
/** Lossless conversion of the former single-layer `frames` documents. Rich scenes are never silently flattened. */
function legacyFrameAnimation(doc) {
	if (doc.profile !== "frames" || doc.nodes.length !== 1 || (doc.clips?.length ?? 0) > 1 || doc.parts || doc.constraints?.length || doc.states?.length || doc.skins?.length || doc.params?.length) return null;
	const node = doc.nodes[0];
	const clip = doc.clips?.[0];
	if (node.type !== "sprite" || node.mesh || node.parent || clip && Object.keys(clip.tracks).length) return null;
	const rootFields = /* @__PURE__ */ new Set([
		"format",
		"version",
		"profile",
		"size",
		"nodes",
		"clips",
		"fps",
		"frameSources"
	]);
	const nodeFields = /* @__PURE__ */ new Set([
		"id",
		"type",
		"playback",
		"frames",
		"sheet",
		"frameCanvas",
		"frameOrigin",
		"x",
		"y",
		"pivot",
		"size",
		"framePlayback",
		"randomStart"
	]);
	const clipFields = /* @__PURE__ */ new Set([
		"id",
		"loop",
		"length",
		"tracks",
		"frames",
		"nestedOnLoop"
	]);
	if (Object.keys(doc).some((key) => !rootFields.has(key)) || Object.keys(node).some((key) => !nodeFields.has(key)) || clip && Object.keys(clip).some((key) => !clipFields.has(key))) return null;
	const frames = clip?.frames?.[node.id] ?? node.frames ?? [];
	if (!frames.length && node.sheet) return null;
	const canvas = node.frameCanvas ?? [doc.size.w, doc.size.h];
	return {
		...emptyFrameAnimation([...canvas]),
		origin: node.frameOrigin ? [...node.frameOrigin] : [canvas[0] / 2, canvas[1] / 2],
		frames: frames.map((frame) => ({ ...frame })),
		...doc.frameSources ? { frameSources: [...doc.frameSources] } : {},
		playback: node.framePlayback ?? node.sheet?.playback ?? node.playback,
		...node.randomStart === void 0 ? {} : { randomStart: node.randomStart },
		...doc.fps === void 0 ? {} : { fps: doc.fps },
		...node.pivot ? { pivot: [...node.pivot] } : {},
		...node.size ? { imageSize: [...node.size] } : {}
	};
}
function animationView(doc) {
	return doc.format === "vortex-frame-animation" ? frameAnimationView(doc) : doc;
}
function parseAnimationAsset(text) {
	try {
		const parsed = AnimationAssetDocSchema.safeParse(JSON.parse(text));
		return parsed.success ? parsed.data : null;
	} catch {
		return null;
	}
}
//#endregion
//#region ../schema/src/animationClipboard.ts
/** What copying layers or keys in the animation editor puts on the clipboard, as JSON text (plan 035). */
var LayerClipboardSchema = z.strictObject({
	format: z.literal("vortex-animation-layers"),
	version: z.literal(1),
	nodes: z.array(AnimNodeSchema).min(1).max(2e3),
	clips: z.array(z.strictObject({
		id: Id,
		length: z.number().min(1).max(36e5),
		loop: AnimLoopSchema,
		tracks: z.record(Id, AnimNodeTracksSchema),
		/** The copied Sprites' frames in this clip, by node id. */
		frames: z.record(Id, z.array(AnimSpriteFrameSchema).min(1).max(256)).optional()
	})).max(64),
	/** The animations kept inside the copied animation layers (instances of `part:<id>`), by id. */
	parts: z.record(Id, AnimationDocSchema).optional()
});
var KeyClipboardSchema = z.strictObject({
	format: z.literal("vortex-animation-keys"),
	version: z.literal(1),
	keys: z.array(z.strictObject({
		node: Id,
		track: z.enum(ANIM_TRACKS),
		/** ms after the earliest copied key. */
		dt: z.number().min(0).max(36e5),
		value: z.number(),
		ease: AnimEasingSchema.optional(),
		curve: AnimCurveSchema.optional()
	})).max(2e3),
	/** A mesh's bend keys (FFD): every point's offset, as shares of the picture. */
	bends: z.array(z.strictObject({
		node: Id,
		dt: z.number().min(0).max(36e5),
		offsets: z.array(z.tuple([z.number().min(-10).max(10), z.number().min(-10).max(10)])).max(2e3),
		ease: AnimEasingSchema.optional(),
		curve: AnimCurveSchema.optional()
	})).max(500).optional(),
	/** A nested animation's State keys: the state each names. */
	states: z.array(z.strictObject({
		node: Id,
		dt: z.number().min(0).max(36e5),
		state: Id,
		restart: z.literal(true).optional()
	})).max(500).optional(),
	/** A Sprite layer's Frame keys: the frame each picks, and whether it plays on from there. */
	frameKeys: z.array(z.strictObject({
		node: Id,
		dt: z.number().min(0).max(36e5),
		frame: z.number().int().min(0).max(4095),
		play: z.literal(true).optional()
	})).max(500).optional()
}).refine((b) => b.keys.length > 0 || !!b.bends?.length || !!b.states?.length || !!b.frameKeys?.length, { message: "Nothing was copied." });
//#endregion
//#region ../schema/src/animationTemplates.ts
/**
* The starting points of the New animation menu (plan 035). Each is a small, valid document with no pictures yet:
* the editor fills it in. Names avoid "Scene", which stories and plan 032 already use.
*/
var ANIMATION_TEMPLATES = [
	"blank",
	"character",
	"skeleton",
	"prop",
	"composition",
	"sinRig"
];
var isAnimationTemplate = (value) => typeof value === "string" && ANIMATION_TEMPLATES.includes(value);
var head = {
	format: ANIMATION_DOC_FORMAT,
	version: 1
};
/**
* Gives every bone of a skeleton its side's color (see `defaultBoneColor`), and every bone and anchor whose id is a role
* that role, so generators find them by role (the Human preset).
*/
function coloredBones(nodes) {
	const isRole = (id) => BONE_ROLES.includes(id);
	return nodes.map((n) => {
		const role = (n.type === "bone" || n.type === "anchor") && isRole(n.id) ? { role: n.id } : {};
		return n.type === "bone" ? {
			...n,
			color: defaultBoneColor(n.id),
			...role
		} : n.type === "anchor" ? {
			...n,
			...role
		} : n;
	});
}
/**
* A test rig: the skeleton with Sin's armor pieces already on their bones, so the editor can be tried without setting
* each picture up by hand. The pictures are named by library name (`obj/sin-body` and so on); with those files in the
* library as Objects they show, and without them they draw as colored boxes. Rotation is what turns an upright picture to hang
* the way its bone points; the pivot is the joint it turns about. Sin faces left in his pictures; the skeleton's
* "-l" is the left of the screen.
*/
function sinRig(skeleton) {
	const base = structuredClone(skeleton);
	const part = (id, parent, rotation, pivot, more = {}) => ({
		id,
		parent,
		type: "image",
		src: `obj/${id}`,
		...more.x ? { x: more.x } : {},
		rotation,
		scale: more.scale ?? .16,
		pivot
	});
	const top = [.5, 0];
	const bottom = [.5, 1];
	const parts = [
		part("sin-left-thigh", "thigh-l", -90, top),
		part("sin-left-lower-leg", "shin-l", -90, top),
		part("sin-right-thigh", "thigh-r", -90, top),
		part("sin-right-lower-leg", "shin-r", -90, top),
		part("sin-body", "spine", 90, bottom, {
			x: -24,
			scale: .2
		}),
		part("sin-head", "head", 90, bottom, { x: -14 }),
		part("sin-left-upper-arm", "arm-l", -100, top),
		part("sin-left-forearm", "forearm-l", -100, top),
		part("sin-right-upper-arm", "arm-r", -80, top),
		part("sin-right-forearm", "forearm-r", -80, top),
		{ ...part("sin-sword", "hand-r", -170, [.1, .5]) }
	];
	const feet = base.nodes.map((n) => n.id === "foot-l" || n.id === "foot-r" ? {
		...n,
		rotation: 90,
		length: 26
	} : n);
	return {
		...base,
		nodes: [...feet, ...parts]
	};
}
var BASE_DOCS = {
	blank: {
		...head,
		size: {
			w: 640,
			h: 360
		},
		nodes: []
	},
	character: {
		...head,
		size: {
			w: 640,
			h: 360
		},
		fps: 24,
		nodes: [
			{
				id: "root",
				type: "group",
				x: 320,
				y: 300
			},
			{
				id: "body",
				parent: "root",
				type: "group",
				y: -140
			},
			{
				id: "torso",
				parent: "body",
				type: "image",
				src: "placeholder/torso",
				size: [44, 80]
			},
			{
				id: "head",
				parent: "body",
				type: "group",
				y: -40
			},
			{
				id: "head-box",
				parent: "head",
				type: "image",
				src: "placeholder/head",
				size: [36, 40],
				pivot: [.5, 1]
			},
			{
				id: "arm-l",
				parent: "body",
				type: "group",
				x: -26,
				y: -34
			},
			{
				id: "arm-l-box",
				parent: "arm-l",
				type: "image",
				src: "placeholder/arm",
				size: [14, 56],
				pivot: [.5, .1]
			},
			{
				id: "arm-r",
				parent: "body",
				type: "group",
				x: 26,
				y: -34
			},
			{
				id: "arm-r-box",
				parent: "arm-r",
				type: "image",
				src: "placeholder/arm",
				size: [14, 56],
				pivot: [.5, .1]
			},
			{
				id: "leg-l",
				parent: "body",
				type: "group",
				x: -10,
				y: 40
			},
			{
				id: "leg-l-box",
				parent: "leg-l",
				type: "image",
				src: "placeholder/leg",
				size: [16, 64],
				pivot: [.5, .1]
			},
			{
				id: "leg-r",
				parent: "body",
				type: "group",
				x: 10,
				y: 40
			},
			{
				id: "leg-r-box",
				parent: "leg-r",
				type: "image",
				src: "placeholder/leg",
				size: [16, 64],
				pivot: [.5, .1]
			}
		],
		clips: [{
			id: "idle",
			loop: "loop",
			length: 1e3,
			tracks: {}
		}, {
			id: "walk",
			loop: "loop",
			length: 1e3,
			tracks: {}
		}],
		states: [{
			id: "idle",
			clip: "idle"
		}, {
			id: "walk",
			clip: "walk"
		}]
	},
	skeleton: {
		...head,
		size: {
			w: 640,
			h: 360
		},
		fps: 24,
		nodes: coloredBones([
			{
				id: "root",
				type: "bone",
				x: 320,
				y: 200,
				length: 12
			},
			{
				id: "hips",
				parent: "root",
				type: "bone",
				rotation: -90,
				length: 24
			},
			{
				id: "spine",
				parent: "hips",
				type: "bone",
				x: 24,
				length: 50
			},
			{
				id: "neck",
				parent: "spine",
				type: "bone",
				x: 50,
				length: 14
			},
			{
				id: "head",
				parent: "neck",
				type: "bone",
				x: 14,
				length: 30
			},
			{
				id: "arm-l",
				parent: "spine",
				type: "bone",
				x: 44,
				y: -9,
				rotation: -170,
				length: 40
			},
			{
				id: "forearm-l",
				parent: "arm-l",
				type: "bone",
				x: 40,
				length: 36
			},
			{
				id: "hand-l",
				parent: "forearm-l",
				type: "anchor",
				x: 36
			},
			{
				id: "arm-r",
				parent: "spine",
				type: "bone",
				x: 44,
				y: 9,
				rotation: 170,
				length: 40
			},
			{
				id: "forearm-r",
				parent: "arm-r",
				type: "bone",
				x: 40,
				length: 36
			},
			{
				id: "hand-r",
				parent: "forearm-r",
				type: "anchor",
				x: 36
			},
			{
				id: "thigh-l",
				parent: "hips",
				type: "bone",
				y: -9,
				rotation: 180,
				length: 48
			},
			{
				id: "shin-l",
				parent: "thigh-l",
				type: "bone",
				x: 48,
				length: 46
			},
			{
				id: "foot-l",
				parent: "shin-l",
				type: "bone",
				x: 46,
				rotation: 90,
				length: 22
			},
			{
				id: "thigh-r",
				parent: "hips",
				type: "bone",
				y: 9,
				rotation: 180,
				length: 48
			},
			{
				id: "shin-r",
				parent: "thigh-r",
				type: "bone",
				x: 48,
				length: 46
			},
			{
				id: "foot-r",
				parent: "shin-r",
				type: "bone",
				x: 46,
				rotation: -90,
				length: 22
			}
		]),
		clips: [{
			id: "idle",
			loop: "loop",
			length: 1e3,
			tracks: {}
		}, {
			id: "walk",
			loop: "loop",
			length: 1e3,
			tracks: {}
		}],
		states: [{
			id: "idle",
			clip: "idle"
		}, {
			id: "walk",
			clip: "walk"
		}]
	},
	prop: {
		...head,
		size: {
			w: 320,
			h: 320
		},
		nodes: [
			{
				id: "root",
				type: "group",
				x: 160,
				y: 300
			},
			{
				id: "part",
				parent: "root",
				type: "group"
			},
			{
				id: "part-box",
				parent: "part",
				type: "image",
				src: "placeholder/part",
				size: [80, 120],
				pivot: [.5, 1]
			}
		],
		clips: [{
			id: "idle",
			loop: "loop",
			length: 1e3,
			tracks: {}
		}, {
			id: "active",
			loop: "once",
			length: 1e3,
			tracks: {}
		}],
		states: [{
			id: "idle",
			clip: "idle"
		}, {
			id: "active",
			clip: "active"
		}]
	},
	composition: {
		...head,
		size: {
			w: 1280,
			h: 720
		},
		fps: 30,
		nodes: [{
			id: "root",
			type: "group"
		}, {
			id: "camera",
			parent: "root",
			type: "anchor",
			x: 640,
			y: 360
		}],
		clips: [{
			id: "main",
			loop: "once",
			length: 5e3,
			tracks: {}
		}],
		states: [{
			id: "main",
			clip: "main"
		}]
	}
};
var TEMPLATE_DOCS = {
	...BASE_DOCS,
	sinRig: sinRig(BASE_DOCS.skeleton)
};
/** A fresh copy of a template, so callers can change it freely. */
function animationTemplate(name) {
	return structuredClone(TEMPLATE_DOCS[name]);
}
/** Reads text as an animation document: the parsed document, or null when it is not valid JSON or not a valid document. */
function parseAnimationDoc(text) {
	const parsed = parseAnimationAsset(text);
	return parsed ? animationView(parsed) : null;
}
//#endregion
//#region ../schema/src/characterChanges.ts
/**
* Changes an AI app suggests to a library character (plan 015, section 13): the part of a character it may ask to
* set, applied to a copy, and described field by field for a person who reviews it. The server uses this to check a
* suggestion and to apply it on Accept; the Characters page uses it to show before and after.
*/
var MAP_FIELDS = [
	"names",
	"fullNames",
	"expressions",
	"faces"
];
var TEXT_FIELDS = ["note", "label"];
var MAX_KEYS = 60;
var isObject$1 = (v) => typeof v === "object" && v !== null && !Array.isArray(v);
/** Reads a suggestion's changes. Returns what is wrong in plain words, or the changes. */
function parseCharacterChanges(raw) {
	if (!isObject$1(raw)) return "set is an object like {\"names\":{\"en\":\"Ana\"},\"note\":\"...\"}";
	const out = {};
	for (const key of Object.keys(raw)) if (!MAP_FIELDS.includes(key) && !TEXT_FIELDS.includes(key)) return `set has "${key.slice(0, 30)}", which cannot be changed this way. Allowed: ${[...MAP_FIELDS, ...TEXT_FIELDS].join(", ")}`;
	for (const field of MAP_FIELDS) {
		const value = raw[field];
		if (value === void 0) continue;
		if (!isObject$1(value) || Object.keys(value).length === 0 || Object.keys(value).length > MAX_KEYS) return `${field} is an object with 1 to ${MAX_KEYS} entries`;
		const map = {};
		for (const [k, v] of Object.entries(value)) {
			if (typeof v !== "string" || !v.trim() || v.length > 200) return `${field} "${k.slice(0, 30)}" is text of 1 to 200 characters`;
			map[k] = v.trim();
		}
		out[field] = map;
	}
	for (const field of TEXT_FIELDS) {
		const value = raw[field];
		if (value === void 0) continue;
		if (typeof value !== "string" || !value.trim() || value.length > (field === "note" ? 2e3 : 80)) return `${field} is text of 1 to ${field === "note" ? 2e3 : 80} characters`;
		out[field] = value.trim();
	}
	if (Object.keys(out).length === 0) return "set has nothing to change";
	return out;
}
/** The character with the changes applied, or what is wrong with the result. The input is not touched. */
function applyCharacterChanges(character, changes) {
	const next = JSON.parse(JSON.stringify(character));
	for (const field of MAP_FIELDS) {
		const values = changes[field];
		if (!values) continue;
		next[field] = {
			...next[field] ?? {},
			...values
		};
	}
	for (const field of TEXT_FIELDS) {
		const value = changes[field];
		if (value !== void 0) next[field] = value;
	}
	if (next.expressionOrder && changes.expressions) {
		for (const name of Object.keys(changes.expressions)) if (!next.expressionOrder.includes(name)) next.expressionOrder.push(name);
	}
	const parsed = CharacterSchema.safeParse(next);
	if (!parsed.success) return {
		ok: false,
		message: parsed.error.issues[0]?.message ?? "invalid"
	};
	return {
		ok: true,
		character: parsed.data
	};
}
/** What the changes would do to this character, leaving out entries that already hold the same value. */
function describeCharacterChanges(character, changes) {
	const lines = [];
	for (const field of MAP_FIELDS) for (const [key, after] of Object.entries(changes[field] ?? {})) {
		const before = (character[field] ?? {})[key] ?? null;
		if (before !== after) lines.push({
			field,
			key,
			before,
			after
		});
	}
	for (const field of TEXT_FIELDS) {
		const after = changes[field];
		if (after === void 0) continue;
		const before = character[field] ?? null;
		if ((before ?? "") !== after) lines.push({
			field,
			before: before === "" ? null : before,
			after
		});
	}
	return lines;
}
//#endregion
//#region ../schema/src/workspace.ts
/** The workspace's shared flags: the interface between stories and between a story and a game. */
var FlagRegistrySchema = z.strictObject({
	schemaVersion: z.literal(1),
	flags: z.record(FlagName, FlagDeclSchema)
});
/** Theme data: dialog box, fonts and timing defaults. Editing UI comes later. */
var ThemeSchema = z.strictObject({
	id: Id,
	name: z.string().min(1).max(80),
	fonts: z.strictObject({
		body: z.string().max(200),
		name: z.string().max(200).optional()
	}),
	textSpeedCps: z.number().positive().max(500).default(40),
	fadeMs: z.number().int().min(0).max(5e3).default(400),
	/** What sequence images fade by unless the sequence or the image says otherwise. */
	imageFadeInMs: z.number().int().min(0).max(5e3).optional(),
	imageFadeOutMs: z.number().int().min(0).max(5e3).optional(),
	imageEnter: ImageMotionSchema.optional(),
	imageExit: ImageMotionSchema.optional(),
	dialogBox: z.strictObject({
		anchor: z.enum(["bottom", "top"]).default("bottom"),
		opacity: z.number().min(0).max(1).default(.85),
		nameplate: z.boolean().default(true)
	})
});
//#endregion
//#region ../schema/src/collection.ts
/**
* A collection is the chapter map: stories plus the rules for unlocking them. It is a separate,
* optional document. Stories never depend on it; games can ignore it and do their own progression.
*/
var CollectionNodeSchema = z.strictObject({
	id: Id,
	/** Story id this node opens. */
	story: Id,
	kind: z.enum(["main", "side"]),
	title: z.string().max(120).optional(),
	/** Unlocked when this holds, e.g. { and: [{ completed: "ch03" }, { flag: "trusted_monk", is: true }] }. */
	unlock: ConditionSchema.optional(),
	/** Editor canvas position (not used by the engine). */
	position: z.strictObject({
		x: z.number(),
		y: z.number()
	}).optional()
});
var CollectionSchema = z.strictObject({
	schemaVersion: z.literal(1),
	id: Id,
	meta: z.strictObject({ title: z.string().min(1).max(160) }),
	nodes: z.array(CollectionNodeSchema),
	/** Visual connections only; unlock rules decide what is available. */
	edges: z.array(z.strictObject({
		from: Id,
		to: Id
	})).default([])
});
//#endregion
//#region ../schema/src/bundle.ts
/**
* Everything a host needs to run a story: the story, its string tables, the asset manifest, and the
* workspace context (characters, shared flags) the story refers to. This is the export format.
*/
var ExportBundleSchema = z.strictObject({
	schemaVersion: z.literal(1),
	story: StorySchema,
	strings: z.record(LangCode, StringTableSchema),
	assets: AssetManifestSchema,
	characters: z.array(CharacterSchema).default([]),
	registry: FlagRegistrySchema.optional()
});
//#endregion
//#region ../schema/src/document.ts
/**
* What the studio stores for one story: the story itself plus its string tables, one per language.
* Workspace context (characters, shared flags, assets) is not part of it; it is joined in at export time.
*/
var StoryDocumentSchema = z.strictObject({
	story: StorySchema,
	strings: z.record(LangCode, StringTableSchema)
});
/** A minimal valid story for the "new story" button: one scene with no steps yet. */
function newStoryDocument(id, title, lang = "en") {
	const strings = {
		schemaVersion: 1,
		lang,
		entries: { t_scene1: title }
	};
	return {
		story: StorySchema.parse({
			schemaVersion: 1,
			id,
			meta: { title },
			languages: {
				source: lang,
				available: [lang]
			},
			scenes: [{
				id: "scene1",
				meta: {
					title,
					displayTitle: "t_scene1"
				},
				steps: []
			}]
		}),
		strings: { [lang]: strings }
	};
}
//#endregion
//#region ../schema/src/limits.ts
/**
* The most a saved story may weigh, as JSON. D1 stores at most 2 MB per row; this stays clear of it so a save never
* fails halfway. The server refuses a bigger story, and the studio checks against it before it makes one (Import text).
*/
var MAX_DOCUMENT_BYTES = 15e5;
//#endregion
//#region ../schema/src/migrate.ts
/**
* Migrations from version N to N+1, keyed by N. Add one whenever SCHEMA_VERSION is bumped:
* a story saved by an older studio must still load.
*/
var STORY_MIGRATIONS = {};
var SchemaVersionError = class extends Error {
	constructor(message) {
		super(message);
		this.name = "SchemaVersionError";
	}
};
/** Bring any supported story document up to the current version, without validating it. */
function migrateStoryDocument(raw) {
	if (typeof raw !== "object" || raw === null || Array.isArray(raw)) throw new SchemaVersionError("A story must be a JSON object.");
	let doc = raw;
	const declared = doc.schemaVersion;
	if (typeof declared !== "number" || !Number.isInteger(declared) || declared < 1) throw new SchemaVersionError("Missing or invalid schemaVersion.");
	let version = declared;
	if (version > 1) throw new SchemaVersionError(`This story uses schema version ${version}, but this software only understands up to 1. Update the studio or engine.`);
	while (version < 1) {
		const step = STORY_MIGRATIONS[version];
		if (!step) throw new SchemaVersionError(`No migration from schema version ${version}.`);
		doc = step(doc);
		version = doc.schemaVersion;
	}
	return doc;
}
/** Migrate, then validate. Throws SchemaVersionError or a Zod error. */
function parseStory(raw) {
	return StorySchema.parse(migrateStoryDocument(raw));
}
//#endregion
//#region ../schema/src/validate.ts
/** The flag an event step's outcome is stored in. */
function eventResultFlag(step) {
	return step.resultFlag ?? `${step.id}_result`;
}
function* visitSteps(story) {
	for (let si = 0; si < story.scenes.length; si++) {
		const scene = story.scenes[si];
		for (let ti = 0; ti < scene.steps.length; ti++) yield {
			step: scene.steps[ti],
			path: `scenes[${si}].steps[${ti}]`,
			sceneIndex: si
		};
	}
}
/** Text keys a step uses. */
function stepTextKeys(step) {
	switch (step.type) {
		case "narration":
		case "line": return [step.text];
		case "choice": return [...step.prompt ? [step.prompt] : [], ...step.options.map((o) => o.text)];
		case "sequence": return step.skipPromptKey ? [step.skipPromptKey] : [];
		default: return [];
	}
}
/** Characters and assets a step's stage operations touch. */
function stepStageRefs(step) {
	const who = [];
	const assets = [];
	if (step.type === "line") who.push(step.speaker);
	if ((step.type === "line" || step.type === "narration") && step.voice) assets.push(step.voice);
	if (step.type === "play-scene" && step.asset) assets.push(step.asset);
	for (const op of step.stage ?? []) {
		if (op.op === "enter" || op.op === "exit" || op.op === "expr") who.push(op.who);
		if (op.op === "bg" || op.op === "sfx" || op.op === "show") assets.push(op.asset);
		if (op.op === "music" && op.asset) assets.push(op.asset);
	}
	return {
		who,
		assets
	};
}
function stepConditions(step) {
	const out = [];
	if (step.when) out.push(step.when);
	if (step.type === "fork") {
		for (const r of step.routes) if (r.when) out.push(r.when);
	}
	if (step.type === "choice") {
		for (const o of step.options) if (o.when) out.push(o.when);
	}
	return out;
}
function stepSetFlags(step) {
	const out = [];
	if (step.type === "set") for (const op of step.set) out.push(op.flag);
	if (step.type === "choice") for (const o of step.options) for (const op of o.set ?? []) out.push(op.flag);
	if (step.type === "event") out.push(eventResultFlag(step));
	return out;
}
var uniqueSorted = (items) => [...new Set(items)].sort();
/**
* The event steps a game would decide: they report more than one outcome and something in the story (a condition on a
* step, a fork route, a choice or a scene) reads the result. The editor preview stops at these so the author can pick
* the outcome; an event nothing branches on plays its default.
*/
function branchingEventSteps(story) {
	const read = /* @__PURE__ */ new Set();
	for (const scene of story.scenes) if (scene.when) conditionFlags(scene.when, read);
	const events = [];
	for (const { step } of visitSteps(story)) {
		for (const cond of stepConditions(step)) conditionFlags(cond, read);
		if (step.type === "event") events.push(step);
	}
	return events.filter((s) => s.outcomes.length > 1 && read.has(eventResultFlag(s))).map((s) => s.id);
}
/** Compute a story's contract from its steps, so it never has to be filled in by hand. */
function deriveContract(story) {
	const local = new Set(Object.keys(story.flags));
	const implicit = /* @__PURE__ */ new Set();
	const reads = /* @__PURE__ */ new Set();
	const sets = /* @__PURE__ */ new Set();
	const exits = /* @__PURE__ */ new Set();
	const hostEvents = /* @__PURE__ */ new Set();
	const characters = /* @__PURE__ */ new Set();
	const assets = /* @__PURE__ */ new Set();
	for (const { step } of visitSteps(story)) if (step.type === "event") {
		hostEvents.add(step.name);
		if (!step.resultFlag) implicit.add(eventResultFlag(step));
	}
	const isShared = (flag) => !local.has(flag) && !implicit.has(flag);
	for (const scene of story.scenes) if (scene.when) {
		for (const f of conditionFlags(scene.when)) if (isShared(f)) reads.add(f);
	}
	for (const { step } of visitSteps(story)) {
		for (const c of stepConditions(step)) for (const f of conditionFlags(c)) if (isShared(f)) reads.add(f);
		for (const f of stepSetFlags(step)) if (isShared(f)) sets.add(f);
		if (step.type === "end" && step.exit !== "done") exits.add(step.exit);
		const refs = stepStageRefs(step);
		refs.who.forEach((w) => characters.add(w));
		refs.assets.forEach((a) => assets.add(a));
	}
	for (const seq of Object.values(story.sequences)) for (const item of seq.items) if ("src" in item && item.src) assets.add(item.src);
	for (const scene of story.scenes) if (scene.meta.backgroundAsset) assets.add(scene.meta.backgroundAsset);
	return {
		exits: uniqueSorted(exits),
		reads: uniqueSorted(reads),
		sets: uniqueSorted(sets),
		hostEvents: uniqueSorted(hostEvents),
		characters: uniqueSorted(characters),
		assets: uniqueSorted(assets)
	};
}
/**
* Checks that a schema cannot express: unique ids, references that must resolve, flags that must be
* declared, timings that must make sense. Errors make a story unplayable; warnings are advice.
*/
/** Stage operations that leave something behind: the others (a sound, an effect) happen once and are gone. */
var PERSISTENT_OPS = /* @__PURE__ */ new Set([
	"bg",
	"music",
	"enter",
	"exit",
	"expr",
	"show",
	"hide",
	"tone",
	"dim",
	"backdrop",
	"light",
	"clear"
]);
function validateStory(story, ctx = {}) {
	const issues = [];
	const add = (level, code, message, path) => issues.push({
		level,
		code,
		message,
		path
	});
	const error = (code, message, path) => add("error", code, message, path);
	const warn = (code, message, path) => add("warning", code, message, path);
	const sceneIds = /* @__PURE__ */ new Set();
	story.scenes.forEach((scene, si) => {
		if (sceneIds.has(scene.id)) error("duplicate-id", `Scene id "${scene.id}" is used more than once.`, `scenes[${si}]`);
		sceneIds.add(scene.id);
	});
	const stepIds = /* @__PURE__ */ new Set();
	/** Loop points, by step id: a Go to step names one of these. */
	const markIds = /* @__PURE__ */ new Set();
	for (const { step, path } of visitSteps(story)) {
		if (stepIds.has(step.id)) error("duplicate-id", `Step id "${step.id}" is used more than once.`, path);
		stepIds.add(step.id);
		if (step.type === "mark") markIds.add(step.id);
	}
	story.scenes.forEach((scene, si) => {
		const labels = /* @__PURE__ */ new Set();
		scene.steps.forEach((step, ti) => {
			if (step.type !== "mark") return;
			const label = step.label.trim().toLowerCase();
			if (label && labels.has(label)) warn("duplicate-mark-label", `Two loop points in this scene are called "${step.label}".`, `scenes[${si}].steps[${ti}]`);
			labels.add(label);
		});
	});
	story.scenes.forEach((scene, si) => {
		const owner = /* @__PURE__ */ new Map();
		scene.steps.forEach((step, ti) => {
			if (step.type !== "fork") return;
			for (const route of step.routes) if (owner.has(route.id)) error("duplicate-id", `Route id "${route.id}" is used more than once in the scene.`, `scenes[${si}].steps[${ti}]`);
			else owner.set(route.id, ti);
		});
		scene.steps.forEach((step, ti) => {
			if (!step.inRoute) return;
			const at = owner.get(step.inRoute);
			const path = `scenes[${si}].steps[${ti}]`;
			if (at === void 0) error("unknown-route", `Step "${step.id}" is in route "${step.inRoute}", which no fork has.`, path);
			else if (at >= ti) error("route-before-fork", `Step "${step.id}" comes before the fork of its route.`, path);
		});
	});
	const local = new Set(Object.keys(story.flags));
	const implicit = /* @__PURE__ */ new Set();
	for (const { step } of visitSteps(story)) if (step.type === "event" && !step.resultFlag) implicit.add(eventResultFlag(step));
	const registry = new Set(Object.keys(ctx.registry?.flags ?? {}));
	const declaredShared = /* @__PURE__ */ new Set([...story.contract.reads, ...story.contract.sets]);
	const known = (flag) => local.has(flag) || implicit.has(flag) || registry.has(flag) || declaredShared.has(flag);
	for (const name of local) if (registry.has(name)) error("flag-shadows-shared", `Local flag "${name}" has the same name as a shared flag in the workspace.`, `flags.${name}`);
	const characters = ctx.characters || story.characters.length > 0 ? new Map(mergeCharacters(ctx.characters ?? [], story.characters).map((c) => [c.id, c])) : void 0;
	const usedSequences = /* @__PURE__ */ new Set();
	const usedKeys = /* @__PURE__ */ new Set();
	const checkFlag = (flag, role, path) => {
		if (!known(flag)) {
			error("unknown-flag", `Flag "${flag}" is not declared in the story, the workspace registry or the contract.`, path);
			return;
		}
		if (registry.has(flag) && !local.has(flag) && !implicit.has(flag)) {
			if (!(role === "read" ? story.contract.reads : story.contract.sets).includes(flag)) warn(role === "read" ? "contract-reads-missing" : "contract-sets-missing", `Shared flag "${flag}" is ${role === "read" ? "read" : "set"} but not listed in the contract.`, path);
		}
	};
	for (const key of [story.meta.titleKey, story.meta.summaryKey]) if (key) usedKeys.add(key);
	for (const scene of story.scenes) for (const key of [scene.meta.displayTitle, scene.meta.displaySubtitle]) if (key) usedKeys.add(key);
	const exitsOk = /* @__PURE__ */ new Set(["done", ...story.contract.exits]);
	const heldStarts = /* @__PURE__ */ new Map();
	const endedStarts = /* @__PURE__ */ new Set();
	for (const { step, path } of visitSteps(story)) {
		if (step.type === "sequence" && step.hold) heldStarts.set(step.id, path);
		if (step.type === "hold-end") {
			if (heldStarts.has(step.start)) endedStarts.add(step.start);
			else warn("hold-end-without-start", `This end step has no held sequence before it (step "${step.start}").`, `${path}.start`);
		}
	}
	for (const [id, path] of heldStarts) if (!endedStarts.has(id)) warn("hold-never-ends", "This held sequence is never ended, so it stays to the end.", path);
	const hiddenOf = /* @__PURE__ */ new Map();
	for (const { step } of visitSteps(story)) hiddenOf.set(step.id, step.hidden === true);
	for (const { step, path } of visitSteps(story)) {
		if (step.type !== "hold-end" || !heldStarts.has(step.start)) continue;
		if (hiddenOf.get(step.start) !== (step.hidden === true)) warn("hold-half-hidden", "A held sequence and its end step must both be hidden or both shown.", path);
	}
	for (const [si, scene] of story.scenes.entries()) {
		const open = [];
		for (const [ti, step] of scene.steps.entries()) {
			const path = `scenes[${si}].steps[${ti}]`;
			if (step.type === "autoplay-start") open.push(step);
			if (step.type === "autoplay-end") {
				const start = open.at(-1);
				if (!start || start.id !== step.start) warn("autoplay-unpaired", "Autoplay end must follow its matching start in the same scene, without crossing another block.", path);
				else {
					open.pop();
					if (!!start.hidden !== !!step.hidden) warn("autoplay-half-hidden", "Autoplay start and end must be hidden or shown together.", path);
					if (start.inRoute !== step.inRoute) warn("autoplay-route", "Autoplay start and end must belong to the same route.", path);
				}
			}
		}
		for (const start of open) warn("autoplay-never-ends", "Autoplay start needs a matching end in this scene.", `scenes[${si}].steps[${scene.steps.indexOf(start)}]`);
	}
	const stageSetters = [...visitSteps(story)].filter(({ step }) => step.hidden === true && (step.stage ?? []).some((op) => PERSISTENT_OPS.has(op.op)));
	if (stageSetters.length > 0) warn("hidden-sets-stage", stageSetters.length === 1 ? "A hidden step sets up the stage, so the steps after it see a different stage." : `${stageSetters.length} hidden steps set up the stage, so the steps after them see a different stage.`, stageSetters[0].path);
	let faded = null;
	let lastPath = "";
	for (const { step, path } of visitSteps(story)) {
		lastPath = path;
		if (step.type === "transition" && !step.when) {
			const mode = step.mode ?? "through";
			if (mode === "out") faded = path;
			else {
				if (mode === "in" && faded === null) warn("fade-in-without-out", "This fade in has no fade out before it, so it does nothing.", path);
				faded = null;
			}
		}
		if (step.type === "end" && faded !== null) {
			warn("ends-faded-out", "The story ends while the screen is still faded out.", path);
			faded = null;
		}
	}
	if (faded !== null) warn("ends-faded-out", "The story ends while the screen is still faded out.", lastPath);
	const triggeredIds = new Set(story.scenes.filter((sc) => sc.trigger).map((sc) => sc.id));
	story.scenes.forEach((scene, si) => {
		if (!scene.trigger) return;
		const own = new Set(scene.steps.filter((st) => st.type === "mark").map((st) => st.id));
		scene.steps.forEach((step, ti) => {
			const path = `scenes[${si}].steps[${ti}]`;
			if (step.type === "end") error("end-in-triggered", "A scene the game starts has no Ending: it ends when it runs out of steps, or at a Leave scene step.", path);
			if (step.type === "event") error("event-in-triggered", "A scene the game starts cannot hand over to the game: it has no game events.", path);
			if (step.type === "goto" && (step.scene !== void 0 || step.mark !== void 0 && !own.has(step.mark))) error("goto-out-of-triggered", "A Go to step in a scene the game starts can only go to a loop point of the same scene.", path);
		});
	});
	story.scenes.forEach((scene, si) => {
		if (scene.trigger && scene.after) error("triggered-after", "A scene the game starts has no \"after\": it ends when it runs out of steps.", `scenes[${si}].after`);
		if (scene.after && "scene" in scene.after && triggeredIds.has(scene.after.scene)) error("into-triggered", `The scene "${scene.after.scene}" is started by the game, so no scene can continue with it.`, `scenes[${si}].after`);
		if (scene.after && "scene" in scene.after && !sceneIds.has(scene.after.scene)) warn("unknown-scene", `The scene "${scene.after.scene}" that this scene continues with does not exist.`, `scenes[${si}].after`);
		if (!scene.when) return;
		for (const f of conditionFlags(scene.when)) checkFlag(f, "read", `scenes[${si}].when`);
		if (conditionUsesCompleted(scene.when)) warn("completed-in-story", "\"completed\" conditions only work in collections, not inside a story.", `scenes[${si}].when`);
	});
	const eventOutcomes = /* @__PURE__ */ new Map();
	for (const { step, path } of visitSteps(story)) if (step.type === "event") eventOutcomes.set(eventResultFlag(step), {
		outcomes: step.outcomes,
		path
	});
	const readResults = /* @__PURE__ */ new Set();
	const checkOutcomes = (cond, path) => {
		if ("flag" in cond) {
			const event = eventOutcomes.get(cond.flag);
			if (!event) return;
			readResults.add(cond.flag);
			const asked = "is" in cond ? cond.is : "isNot" in cond ? cond.isNot : void 0;
			if (typeof asked === "string" && !event.outcomes.includes(asked)) warn("unknown-outcome", `"${cond.flag}" is never "${asked}": the event reports ${event.outcomes.map((o) => `"${o}"`).join(", ")}.`, path);
		} else if ("and" in cond) cond.and.forEach((c) => checkOutcomes(c, path));
		else if ("or" in cond) cond.or.forEach((c) => checkOutcomes(c, path));
		else if ("not" in cond) checkOutcomes(cond.not, path);
	};
	story.scenes.forEach((scene, si) => {
		if (scene.when) checkOutcomes(scene.when, `scenes[${si}].when`);
	});
	for (const { step, path } of visitSteps(story)) for (const cond of stepConditions(step)) checkOutcomes(cond, `${path}.when`);
	for (const [flag, { outcomes, path }] of eventOutcomes) if (outcomes.length > 1 && !readResults.has(flag)) warn("event-result-unused", "Nothing in the story reads the result of this event, so every outcome plays the same.", path);
	for (const { step, path } of visitSteps(story)) {
		if (step.type === "goto") {
			if (step.scene !== void 0 && step.mark !== void 0) error("goto-target", "A Go to step has a scene or a loop point, not both.", path);
			else if (step.scene === void 0 && step.mark === void 0) warn("goto-target", "This Go to step has nowhere to go.", path);
			else if (step.scene !== void 0 && !sceneIds.has(step.scene)) warn("unknown-scene", `The scene "${step.scene}" this step goes to does not exist.`, path);
			else if (step.scene !== void 0 && triggeredIds.has(step.scene)) error("into-triggered", `The scene "${step.scene}" is started by the game, so a Go to step cannot go to it.`, path);
			else if (step.mark !== void 0 && !markIds.has(step.mark)) warn("unknown-mark", "The loop point this step goes back to does not exist.", path);
		}
		if (step.type === "leave" && step.from === "fork" && !step.inRoute) warn("leave-fork-outside", "Leave fork does nothing outside a fork route.", path);
		for (const cond of stepConditions(step)) {
			for (const f of conditionFlags(cond)) checkFlag(f, "read", `${path}.when`);
			if (conditionUsesCompleted(cond)) warn("completed-in-story", "\"completed\" conditions only work in collections, not inside a story.", `${path}.when`);
		}
		for (const f of stepSetFlags(step)) checkFlag(f, "set", path);
		if (step.type === "sequence") {
			usedSequences.add(step.ref);
			if (!(step.ref in story.sequences)) error("unknown-sequence", `Sequence "${step.ref}" is not defined.`, `${path}.ref`);
		}
		if (step.type === "play-scene" && !step.asset) warn("no-scene", "This step has no scene to play.", `${path}.asset`);
		if (step.type === "event") {
			if (!step.outcomes.includes(step.default)) error("bad-default-outcome", `Default outcome "${step.default}" is not one of the outcomes.`, `${path}.default`);
			if (new Set(step.outcomes).size !== step.outcomes.length) error("duplicate-outcome", "Outcomes must be unique.", `${path}.outcomes`);
		}
		if (step.type === "choice") {
			const optionIds = /* @__PURE__ */ new Set();
			step.options.forEach((o, i) => {
				if (optionIds.has(o.id)) error("duplicate-id", `Option id "${o.id}" is used more than once.`, `${path}.options[${i}]`);
				optionIds.add(o.id);
			});
		}
		if (step.type === "end" && !exitsOk.has(step.exit)) error("unknown-exit", `Exit "${step.exit}" is not "done" or listed in the contract.`, `${path}.exit`);
		for (const key of stepTextKeys(step)) {
			usedKeys.add(key);
			if (ctx.strings && !(key in ctx.strings.entries)) error("missing-string", `String "${key}" is missing from the ${ctx.strings.lang} table.`, path);
		}
		const refs = stepStageRefs(step);
		if (characters && !step.hidden) {
			for (const who of refs.who) if (!characters.has(who)) error("unknown-character", `Character "${who}" is neither in the workspace nor in the story.`, path);
			const exprChecks = [];
			if (step.type === "line") exprChecks.push([step.speaker, step.expr]);
			for (const op of step.stage ?? []) if (op.op === "enter" || op.op === "expr") exprChecks.push([op.who, op.expr]);
			const bigPictures = [];
			if (step.type === "line" && (step.portrait?.picture === "temporary" || step.portrait?.picture === "stage")) bigPictures.push([step.speaker, step.expr]);
			for (const op of step.stage ?? []) if (op.op === "enter") bigPictures.push([op.who, op.expr]);
			for (const [who, expr] of bigPictures) {
				const ch = characters.get(who);
				if (ch && !stageArtOf(ch, expr)) warn("no-stage-picture", `Character "${who}" has no stage picture${expr ? ` for "${expr}"` : ""}, so a placeholder is drawn.`, path);
			}
			for (const [who, expr] of exprChecks) {
				const ch = characters.get(who);
				const known = ch ? expressionNames(ch) : [];
				if (ch && expr && known.length > 0 && !known.includes(expr)) warn("unknown-expression", `Character "${who}" has no expression "${expr}".`, path);
			}
		}
		if (ctx.assets && !step.hidden) {
			for (const a of refs.assets) if (!(a in ctx.assets.assets)) warn("unresolved-asset", `Asset "${a}" is not in the asset manifest (placeholder).`, path);
		}
	}
	if (ctx.assets) story.scenes.forEach((scene, si) => {
		const a = scene.meta.backgroundAsset;
		if (a && !(a in ctx.assets.assets)) warn("unresolved-asset", `Asset "${a}" is not in the asset manifest (placeholder).`, `scenes[${si}].meta.backgroundAsset`);
	});
	for (const [id, seq] of Object.entries(story.sequences)) {
		if (!usedSequences.has(id)) warn("unused-sequence", `Sequence "${id}" is never played.`, `sequences.${id}`);
		seq.items.forEach((item, i) => {
			const p = `sequences.${id}.items[${i}]`;
			if (item.type === "text") {
				usedKeys.add(item.textKey);
				if (ctx.strings && !(item.textKey in ctx.strings.entries)) error("missing-string", `String "${item.textKey}" is missing from the ${ctx.strings.lang} table.`, p);
			}
			if ((item.type === "image" || item.type === "text" || item.type === "video" || item.type === "animation" || item.type === "color") && item.endTime !== void 0 && item.endTime <= item.startTime) error("bad-timing", "endTime must be after startTime.", p);
			if ("animation" in item && item.animation) {
				const length = "endTime" in item && item.endTime !== void 0 ? item.endTime - item.startTime : void 0;
				for (const [track, frames] of Object.entries(item.animation)) {
					const times = frames.map((k) => k.t);
					if (!times.every((t, n) => n === 0 || t > times[n - 1])) error("bad-keyframes", `Keyframes of "${track}" must be in time order, one per time.`, `${p}.animation.${track}`);
					if (length !== void 0 && times.some((t) => t > length)) warn("keyframe-after-end", `A keyframe of "${track}" is after the item ends and is never reached.`, `${p}.animation.${track}`);
				}
			}
			if ("src" in item && item.src === "") warn("placeholder-asset", "Item has no asset linked yet.", p);
			if ("src" in item && item.src && ctx.assets && !(item.src in ctx.assets.assets)) warn("unresolved-asset", `Asset "${item.src}" is not in the asset manifest (placeholder).`, p);
		});
	}
	if (ctx.strings) {
		for (const key of Object.keys(ctx.strings.entries)) if (!usedKeys.has(key)) warn("unused-string", `String "${key}" is not used by any step.`, `strings.${key}`);
	}
	const derived = deriveContract(story);
	const missing = (declared, needed) => needed.filter((n) => !declared.includes(n));
	for (const [field, code] of [["hostEvents", "contract-host-events-missing"], ["characters", "contract-characters-missing"]]) {
		const gap = missing(story.contract[field], derived[field]);
		if (gap.length) warn(code, `Contract.${field} is missing: ${gap.join(", ")}.`, `contract.${field}`);
	}
	return issues;
}
var hasErrors = (issues) => issues.some((i) => i.level === "error");
//#endregion
//#region ../schema/src/cast.ts
/** Every character id a story mentions: line speakers and anyone placed on stage. */
function referencedCharacters(story) {
	const seen = /* @__PURE__ */ new Set();
	for (const scene of story.scenes) for (const step of scene.steps) if (step.type === "line") seen.add(step.speaker);
	for (const id of deriveContract(story).characters) seen.add(id);
	return [...seen];
}
/**
* Plain characters for ids the story uses but nobody defined (in the workspace or the story), named after
* the id. The editor's preview and a published story both use them, so a draft with a speaker who has no
* profile yet still plays, showing the id as the name.
*/
function standInCharacters(story, known) {
	const defined = new Set(known.map((c) => c.id));
	const lang = story.languages.source;
	return referencedCharacters(story).filter((id) => !defined.has(id)).map((id) => ({
		id,
		names: { [lang]: id.charAt(0).toUpperCase() + id.slice(1) },
		expressions: {}
	}));
}
/**
* Rewrites character ids inside a story in place (a line's `speaker`, the `who` of stage operations), using
* `renames` (old id to new id). Returns how many ids changed. The story's own character list is not touched:
* those characters keep their ids.
*/
function renameCharacterRefs(node, renames) {
	if (node === null || typeof node !== "object") return 0;
	let changed = 0;
	if (Array.isArray(node)) {
		for (const item of node) changed += renameCharacterRefs(item, renames);
		return changed;
	}
	const record = node;
	for (const [key, value] of Object.entries(record)) if ((key === "speaker" || key === "who") && typeof value === "string") {
		const next = renames.get(value);
		if (next !== void 0) {
			record[key] = next;
			changed++;
		}
	} else if (key === "contract" && value !== null && typeof value === "object") {
		const ids = value.characters;
		if (Array.isArray(ids)) ids.forEach((id, i) => {
			const next = typeof id === "string" ? renames.get(id) : void 0;
			if (next !== void 0) {
				ids[i] = next;
				changed++;
			}
		});
	} else if (key !== "characters") changed += renameCharacterRefs(value, renames);
	return changed;
}
//#endregion
//#region ../schema/src/sceneReset.ts
/** The choices of a scene: its own, else the story's, else nothing is put away. */
function resolveSceneReset(scene, settings) {
	const own = scene.meta.reset;
	const story = settings?.sceneReset;
	return {
		people: own?.people ?? story?.people ?? false,
		world: own?.world ?? story?.world ?? false,
		music: own?.music ?? story?.music ?? false
	};
}
/**
* The stage operations the choices mean, to run ahead of the scene's first step. The people leave `before` the step
* shows. "Put the world back" is the neutral look: the day mood, no dimming and the background picture as drawn.
* The background itself and the one-shot effects are not touched. Empty when nothing is chosen.
*/
function sceneResetOps(reset) {
	return [
		...reset.people ? [{
			op: "clear",
			what: "all",
			when: "before"
		}] : [],
		...reset.world ? [
			{
				op: "tone",
				mood: "day"
			},
			{
				op: "dim",
				amount: 0
			},
			{ op: "backdrop" }
		] : [],
		...reset.music ? [{
			op: "music",
			asset: null
		}] : []
	];
}
//#endregion
//#region ../schema/src/autoplay.ts
/** Innermost authored wrapper surrounding a step. End boundaries are included. */
function autoplayBlockAt(steps, at) {
	const open = [];
	for (let i = 0; i <= at; i++) {
		const step = steps[i];
		if (!step || step.hidden) continue;
		if (step.type === "autoplay-start") open.push(step);
		if (i === at) return open.at(-1);
		if (step.type === "autoplay-end") {
			const index = open.findIndex((start) => start.id === step.start);
			if (index >= 0) open.splice(index);
		}
	}
}
//#endregion
//#region ../schema/src/aiDraftSchema.ts
var toJson = (schema) => z.toJSONSchema(schema, {
	io: "input",
	target: "draft-2020-12",
	reused: "ref"
});
var isObject = (v) => typeof v === "object" && v !== null;
var list = (v) => Array.isArray(v) ? v.filter(isObject) : [];
var PATTERN_NAMES = [
	["^[a-z0-9][a-z0-9_./-]", "asset name"],
	["^[A-Za-z][A-Za-z0-9_.-]", "flag name"],
	["^[A-Za-z][A-Za-z0-9_-]", "id"],
	["^#[0-9a-fA-F]{6}", "color #rrggbb"]
];
/** A schema in a few words. `defs` resolves the references a schema with shared parts has. */
function describeType(schema, defs = {}) {
	if (typeof schema.$ref === "string") {
		const def = defs[schema.$ref.split("/").pop() ?? ""];
		if (!isObject(def)) return "object";
		const variants = list(def.anyOf ?? def.oneOf);
		const props = (v) => isObject(v.properties) ? v.properties : {};
		if (variants.some((v) => "flag" in props(v) || "completed" in props(v))) return "a condition";
		if (variants.length > 0 && variants.every((v) => "op" in props(v))) return "a stage change";
		return describeType(def, defs);
	}
	if ("const" in schema) return JSON.stringify(schema.const);
	if (Array.isArray(schema.enum)) return schema.enum.map((v) => JSON.stringify(v)).join(" | ");
	const either = list(schema.anyOf ?? schema.oneOf);
	if (either.length > 0) {
		if (either.every((v) => isObject(v.properties) && "op" in v.properties)) return "a stage change";
		return [...new Set(either.map((v) => describeType(v, defs)))].join(" or ");
	}
	switch (schema.type) {
		case "array": {
			const inner = isObject(schema.items) ? describeType(schema.items, defs) : "values";
			return `list of ${inner.startsWith("a ") ? `${inner.slice(2)}s` : inner}`;
		}
		case "integer":
		case "number": {
			const range = schema.minimum !== void 0 || schema.maximum !== void 0 ? ` ${String(schema.minimum ?? "")}-${String(schema.maximum ?? "")}` : "";
			return `${String(schema.type)}${range}`;
		}
		case "string": {
			const pattern = typeof schema.pattern === "string" ? schema.pattern : "";
			return PATTERN_NAMES.find(([prefix]) => pattern.startsWith(prefix))?.[1] ?? "text";
		}
		case "boolean": return "true or false";
		case "object": {
			const keys = isObject(schema.properties) ? Object.keys(schema.properties) : [];
			return keys.length > 0 ? `object with ${keys.join(", ")}` : "object";
		}
		case "null": return "null";
		default: return "any";
	}
}
function describeShape(name, schema, defs) {
	const props = isObject(schema.properties) ? schema.properties : {};
	const required = new Set(Array.isArray(schema.required) ? schema.required : []);
	return {
		name,
		fields: Object.entries(props).filter(([key]) => key !== "type" && key !== "op").map(([key, value]) => {
			const info = {
				name: key,
				type: describeType(isObject(value) ? value : {}, defs),
				required: required.has(key)
			};
			if (isObject(value) && "default" in value) info.default = JSON.stringify(value.default);
			return info;
		})
	};
}
function shapes(schema, key) {
	const json = toJson(schema);
	const defs = isObject(json.$defs) ? json.$defs : {};
	return list(json.oneOf).map((variant) => {
		const props = isObject(variant.properties) ? variant.properties : {};
		const tag = isObject(props[key]) ? props[key].const : void 0;
		return describeShape(String(tag), variant, defs);
	});
}
/** How a draft writes a field that the story format fills in itself. */
var DRAFT_TYPES = {
	text: "words",
	prompt: "words",
	speaker: "character name",
	skipPromptKey: "words"
};
/** Every step type with its fields, as a draft writes them: ids optional, text in place, speakers by name. */
var stepReference = () => shapes(StepSchema, "type").filter((shape) => ![
	"fork",
	"leave",
	"goto",
	"mark"
].includes(shape.name)).map((shape) => ({
	...shape,
	fields: shape.fields.filter((f) => f.name !== "inRoute").map((f) => ({
		...f,
		...f.name === "id" ? { required: false } : {},
		...f.name in DRAFT_TYPES ? { type: DRAFT_TYPES[f.name] } : {}
	}))
}));
/** Every sequence item type with its fields, as a draft writes them: a text item has `text`, not a key. */
var sequenceItemReference = () => shapes(SequenceItemSchema, "type").map((shape) => shape.name === "text" ? {
	...shape,
	fields: shape.fields.map((f) => f.name === "textKey" ? {
		...f,
		name: "text",
		type: "words"
	} : f)
} : shape);
/** Every stage change (`op`) with its fields. */
var stageReference = () => shapes(StageOpSchema, "op");
var WORDS = {
	type: "string",
	minLength: 1
};
/** Applies the draft's conveniences to a step schema: ids are optional, and text and speakers are plain words. */
function relaxStep(step) {
	const props = isObject(step.properties) ? { ...step.properties } : {};
	for (const key of [
		"text",
		"prompt",
		"speaker"
	]) if (key in props) props[key] = WORDS;
	if (isObject(props.options)) {
		const options = props.options;
		const item = isObject(options.items) ? options.items : {};
		const itemProps = isObject(item.properties) ? { ...item.properties } : {};
		if ("text" in itemProps) itemProps.text = WORDS;
		props.options = {
			...options,
			items: {
				...item,
				properties: itemProps,
				required: (Array.isArray(item.required) ? item.required : []).filter((k) => k !== "id")
			}
		};
	}
	const required = (Array.isArray(step.required) ? step.required : []).filter((k) => k !== "id");
	return {
		...step,
		properties: props,
		required
	};
}
/** Applies the draft's conveniences to a sequence item schema: a text item carries its words in `text`. */
function relaxItem(item) {
	const props = isObject(item.properties) ? { ...item.properties } : {};
	if (!("textKey" in props)) return item;
	Reflect.deleteProperty(props, "textKey");
	props.text = WORDS;
	const required = (Array.isArray(item.required) ? item.required : []).map((k) => k === "textKey" ? "text" : k);
	return {
		...item,
		properties: props,
		required
	};
}
/**
* The JSON Schema for the items of a sequence draft, shared by the story and the sequence drafts. Its shared parts are
* renamed (`seq__schema0`) so they never clash with the ones in the step schema when both sit in one document.
*/
function sequenceSchema() {
	const json = JSON.parse(JSON.stringify(z.toJSONSchema(SequenceItemSchema, {
		io: "input",
		target: "draft-2020-12",
		reused: "ref"
	})).replaceAll("__schema", "seq__schema"));
	return {
		schema: {
			type: "object",
			properties: {
				label: {
					type: "string",
					maxLength: 120
				},
				items: {
					type: "array",
					items: { oneOf: list(json.oneOf).map(relaxItem) }
				}
			},
			required: ["items"]
		},
		defs: isObject(json.$defs) ? json.$defs : {}
	};
}
/** The JSON Schema of a sequence draft (`"grs": "sequence"`). */
function sequenceDraftJsonSchema() {
	const { schema, defs } = sequenceSchema();
	return {
		$schema: "https://json-schema.org/draft/2020-12/schema",
		title: "Vortex Studio sequence draft",
		type: "object",
		properties: {
			grs: { const: "sequence" },
			v: { const: 1 },
			...schema.properties
		},
		required: [
			"grs",
			"v",
			"items"
		],
		$defs: defs
	};
}
/** The JSON Schema of a story draft (`"grs": "story"`). */
function storyDraftJsonSchema() {
	const steps = toJson(StepSchema);
	const sequence = sequenceSchema();
	return {
		$schema: "https://json-schema.org/draft/2020-12/schema",
		title: "Vortex Studio story draft",
		type: "object",
		properties: {
			grs: { const: "story" },
			v: { const: 1 },
			scenes: {
				type: "array",
				minItems: 1,
				items: {
					type: "object",
					properties: {
						title: { type: "string" },
						subtitle: { type: "string" },
						location: { type: "string" },
						time: { type: "string" },
						background: { type: "string" },
						reset: {
							type: "object",
							properties: {
								people: { type: "boolean" },
								world: { type: "boolean" },
								music: { type: "boolean" }
							},
							additionalProperties: false
						},
						steps: {
							type: "array",
							items: { $ref: "#/$defs/step" }
						}
					},
					required: ["steps"]
				}
			},
			characters: {
				type: "array",
				items: {
					type: "object",
					properties: {
						name: { type: "string" },
						expressions: {
							type: "array",
							items: { type: "string" }
						},
						note: { type: "string" }
					},
					required: ["name"]
				}
			},
			sequences: {
				type: "object",
				additionalProperties: { $ref: "#/$defs/sequence" }
			}
		},
		required: [
			"grs",
			"v",
			"scenes"
		],
		$defs: {
			...isObject(steps.$defs) ? steps.$defs : {},
			...sequence.defs,
			step: { oneOf: list(steps.oneOf).map(relaxStep) },
			sequence: sequence.schema
		}
	};
}
//#endregion
//#region ../schema/src/sceneCredits.ts
var CREDITS_LEVELS = {
	heading: {
		size: 1.5,
		color: void 0,
		bold: true,
		caps: true,
		tracking: .12,
		lineHeight: 1.2,
		before: 0,
		after: .4
	},
	sub: {
		size: 1.15,
		color: void 0,
		bold: false,
		caps: false,
		tracking: .02,
		lineHeight: 1.3,
		before: 0,
		after: .2
	},
	role: {
		size: 1,
		color: void 0,
		bold: void 0,
		caps: false,
		tracking: .02,
		lineHeight: void 0,
		before: 0,
		after: 0
	},
	text: {
		size: 1,
		color: void 0,
		bold: void 0,
		caps: false,
		tracking: 0,
		lineHeight: void 0,
		before: 0,
		after: 0
	}
};
/** The space a blank line leaves, in em, and the fade at the top and bottom edges, in percent of the frame's height. */
var CREDITS_GAP = 2.2;
var CREDITS_FADE = 10;
/** The space between the two columns of a pair, in em. */
var CREDITS_COLUMNS = 1.2;
/** A kind's look with what the item sets laid over the defaults. */
function creditsLevel(credits, kind) {
	const own = credits?.[kind] ?? {};
	const base = CREDITS_LEVELS[kind];
	return {
		size: own.size ?? base.size,
		color: own.color ?? base.color,
		bold: own.bold ?? base.bold,
		caps: own.caps ?? base.caps,
		tracking: own.tracking ?? base.tracking,
		lineHeight: own.lineHeight ?? base.lineHeight,
		before: own.before ?? base.before,
		after: own.after ?? base.after
	};
}
/**
* How far a roll has gone, 0 (just below the frame) to 1 (just above it), `elapsed` ms into a bar `length` ms long.
* The first `leadMs` and the last `trailMs` of the bar are rest: the roll waits below and then stays above.
*/
function creditsProgress(credits, length, elapsed) {
	const lead = Math.max(0, credits?.leadMs ?? 0);
	const trail = Math.max(0, credits?.trailMs ?? 0);
	const moving = Math.max(1, length - lead - trail);
	return Math.min(1, Math.max(0, (elapsed - lead) / moving));
}
/** The words as lines. Blank lines at the start and the end are dropped, as the roll has its own lead in and out. */
function parseCredits(words) {
	const lines = words.split("\n").map((raw) => {
		const line = raw.replace(/\s+$/, "");
		if (!line.trim()) return { kind: "gap" };
		if (line.startsWith("## ")) return {
			kind: "sub",
			text: line.slice(3).trim()
		};
		if (line.startsWith("# ")) return {
			kind: "heading",
			text: line.slice(2).trim()
		};
		const bar = line.indexOf(" | ");
		if (bar >= 0) return {
			kind: "pair",
			role: line.slice(0, bar).trim(),
			name: line.slice(bar + 3).trim()
		};
		return {
			kind: "text",
			text: line.trim()
		};
	});
	while (lines[0]?.kind === "gap") lines.shift();
	while (lines.at(-1)?.kind === "gap") lines.pop();
	return lines;
}
/**
* Puts one of the roll's marks into the words at the cursor (`start` to `end`, the selection): a heading or subheading
* sets (or, if the line has it already, takes off) the `# ` or `## ` the line starts with, a pair makes the line `Role |
* Name` (or turns the selection into the role), and a gap leaves a blank line after the line. Returns the new words and
* the selection to put back, so the buttons need no knowledge of the markup.
*/
function insertCreditsMark(words, start, end, mark) {
	const from = Math.max(0, Math.min(start, words.length));
	const to = Math.max(from, Math.min(end, words.length));
	const lineStart = words.lastIndexOf("\n", from - 1) + 1;
	const found = words.indexOf("\n", from);
	const lineEnd = found < 0 ? words.length : found;
	const line = words.slice(lineStart, lineEnd);
	const before = words.slice(0, lineStart);
	const after = words.slice(lineEnd);
	const done = (text, cursor, to = cursor) => ({
		words: before + text + after,
		start: lineStart + cursor,
		end: lineStart + to
	});
	if (mark === "heading" || mark === "sub") {
		const prefix = mark === "heading" ? "# " : "## ";
		const plain = line.replace(/^#{1,2} /, "");
		const next = line.startsWith(prefix) ? plain : prefix + plain;
		return done(next, next.length);
	}
	if (mark === "gap") return {
		words: `${before}${line}\n${after}`,
		start: lineStart + line.length + 1,
		end: lineStart + line.length + 1
	};
	if (line.includes(" | ")) return done(line, line.indexOf(" | ") + 3, line.length);
	if (to > from && to <= lineEnd) {
		const text = `${line.slice(0, from - lineStart)}${words.slice(from, to)} | Name${line.slice(to - lineStart)}`;
		const nameAt = from - lineStart + (to - from) + 3;
		return done(text, nameAt, nameAt + 4);
	}
	if (line.trim() === "") return done("Role | Name", 0, 4);
	return done(`${line} | Name`, line.length + 3, line.length + 7);
}
//#endregion
//#region ../schema/src/sceneReveal.ts
var REVEAL_MS = 1500;
/** The unit a reveal goes by unless it says: typewriters go by letter, fades by line. */
var revealUnit = (reveal) => reveal.unit ?? (reveal.style === "typewriter" ? "letter" : "line");
/** How much of the words is revealed, 0 to 1, `elapsed` ms into the bar. */
function revealFraction(reveal, elapsed) {
	return Math.min(1, Math.max(0, elapsed / Math.max(1, reveal.ms ?? 1500)));
}
/** How visible the `index`th of `count` units is when `fraction` of the words is revealed, 0 to 1. */
function revealOpacity(reveal, index, count, fraction) {
	if (index < 0 || fraction >= 1) return 1;
	if (reveal.style === "typewriter") return index < fraction * count ? 1 : 0;
	const unit = revealUnit(reveal);
	const soft = Math.min(Math.max(1, count), unit === "line" ? 1 : unit === "word" ? 2 : 6);
	return Math.min(1, Math.max(0, (fraction * (count + soft) - index) / soft));
}
/** The words cut into units, in order, each with the look of the piece it came from. */
function revealTokens(pieces, unit) {
	const tokens = [];
	let count = 0;
	let line = -1;
	let fresh = true;
	for (const piece of pieces) {
		const parts = unit === "letter" ? Array.from(piece.text) : unit === "word" ? piece.text.split(/(\s+)/).filter(Boolean) : piece.text.split(/(?<=\n)/).filter(Boolean);
		for (const text of parts) {
			const blank = !text.trim();
			let index = -1;
			if (unit === "line") {
				if (fresh && !blank) {
					line = count++;
					fresh = false;
				}
				index = blank ? -1 : line;
				if (text.endsWith("\n")) fresh = true;
			} else if (!blank) index = count++;
			tokens.push({
				...piece,
				text,
				index
			});
		}
	}
	return {
		tokens,
		count
	};
}
//#endregion
//#region ../schema/src/sceneDoc.ts
/**
* The Scene document (plan 036): a movie-style timeline that assembles animations, sounds, pictures and video, kept as
* an asset. It holds references, not copies: an item names its source by asset reference, as a Sequence item does.
*
* The format name is `vortex-scene`. The Storyboard tool (032) writes `vortex-storyboard` and only keeps a reader for its
* old files under the same name; a Scene document fails that reader's checks, and the author has no old files. The
* Sequence's `SceneCard` and a story's scenes are other things again, so the Scene document's names carry a `SceneDoc`
* prefix. The document knows nothing of stories: it only references assets, so another host (a standalone movie maker)
* can play it.
*
* Time is in ms, from the scene's start.
*/
var SCENE_DOC_FORMAT = "vortex-scene";
var SCENE_DOC_VERSION = 1;
/** Rows of one kind sit together; the order of visual rows is the drawing order (the first is at the back). */
var SCENE_TRACK_KINDS = [
	"visual",
	"audio",
	"camera",
	"event"
];
var SceneTrackKindSchema = z.enum(SCENE_TRACK_KINDS);
var SceneTrackSchema = z.strictObject({
	id: Id,
	name: z.string().max(80),
	kind: SceneTrackKindSchema,
	muted: z.literal(true).optional(),
	locked: z.literal(true).optional(),
	hidden: z.literal(true).optional()
});
/** How an item behaves when its source is shorter than the bar: it stops, repeats, holds its last frame, or repeats to fill. */
var SCENE_LOOPS = [
	"once",
	"loop",
	"hold",
	"fit"
];
var SceneLoopSchema = z.enum(SCENE_LOOPS);
/** The shape of a fade: a straight line, a smooth start and end, a slow start or a fast start. */
var SCENE_FADE_CURVES = [
	"linear",
	"smooth",
	"slow",
	"fast"
];
var SceneFadeCurveSchema = z.enum(SCENE_FADE_CURVES);
/** The fades at a bar's two ends, for what is seen or heard: how long, and the shape of both. */
var fades = {
	fadeInMs: DurationMs.optional(),
	fadeOutMs: DurationMs.optional(),
	fadeCurve: SceneFadeCurveSchema.optional()
};
/** The sides a picture can slide in from or out toward. */
var SCENE_SLIDE_DIRS = [
	"down",
	"up",
	"left",
	"right"
];
var SceneSlideDirSchema = z.enum(SCENE_SLIDE_DIRS);
/** What an item can do as it comes in or goes out: slide from a side, or zoom (grow in, shrink out). */
var SCENE_MOVES = [...SCENE_SLIDE_DIRS, "zoom"];
var SceneMoveSchema = z.enum(SCENE_MOVES);
/** How far a slide travels when the item does not say, as a share of the frame. */
var SCENE_SLIDE_DISTANCE = .1;
/**
* A transition for what is seen, on top of its fades: it slides in from a side (or zooms in) over the fade-in length and
* out toward a side (or zooms out) over the fade-out length, in the fade's shape. `slideDistance` is how far it
* travels, as a share of the frame (0.1 when left out); a zoom starts that much times two smaller (80 %). With a length
* and no move it only fades; `inFade` and `outFade` set to false keep it from dimming while it moves.
*/
var slides = {
	slideIn: SceneMoveSchema.optional(),
	slideOut: SceneMoveSchema.optional(),
	slideDistance: z.number().min(.01).max(1).optional(),
	inFade: z.literal(false).optional(),
	outFade: z.literal(false).optional()
};
var Time = DurationMs;
/** Every item sits on a track, starts at `start` and lasts `length` (at least a millisecond; events may be a point). */
var itemBase = {
	id: Id,
	track: Id,
	start: Time,
	length: z.number().int().min(0).max(6e5),
	label: z.string().max(120).optional(),
	/** Switched off: kept on the timeline, drawn faded, and neither shown nor heard when playing. */
	disabled: z.literal(true).optional()
};
/** Where in the source an item begins, for trimming its head. */
var trimIn = Time.optional();
var speed = z.number().min(.1).max(4).optional();
/** A key of an item's own transform: `t` ms after the item starts. */
var keys = (min, max) => z.array(z.strictObject({
	t: Time,
	value: z.number().min(min).max(max),
	ease: AnimEasingSchema.optional()
})).max(200);
/** The place, size, turn and fade of a visual item, added to its own: x and y in frame widths and heights. */
var SceneTransformSchema = z.strictObject({
	x: keys(-5, 5).optional(),
	y: keys(-5, 5).optional(),
	scale: keys(0, 8).optional(),
	rotation: keys(-3600, 3600).optional(),
	opacity: keys(0, 1).optional(),
	/**
	* Motion: animated, the keys move it; fixed, they are kept but ignored and `rest` holds it still. Left out, an item
	* with keys is animated (as before this existed) and one without is fixed.
	*/
	animated: z.boolean().optional(),
	/** Where a fixed item stands, and where an animated one stands on a channel with no keys. */
	rest: z.strictObject({
		x: z.number().min(-5).max(5).optional(),
		y: z.number().min(-5).max(5).optional(),
		scale: z.number().min(0).max(8).optional(),
		rotation: z.number().min(-3600).max(3600).optional(),
		opacity: z.number().min(0).max(1).optional()
	}).optional()
});
/**
* The panel behind a text. Sizes are in `em` (the letters' size), so a panel grows with its words. With `image` it is
* a nine-slice picture: the corners keep their shape and the edges stretch, `slice` pixels of the picture being the
* border, shown `padding` thick. With a `tail` it is a speech bubble: a small triangle in the border color on one side
* of the box (as in Story mode), its place along that side, its length and its width all in `em`. `nameStyle` is the
* name plate: a tab on the top edge (a dialogue box) or the name inside the box above the words (a bubble), in `nameColor`.
*/
/** How a kind of line in a credits roll looks; what is left out is the default of that kind (`sceneCredits.ts`). */
var CreditsLevelSchema = z.strictObject({
	size: z.number().min(.3).max(6).optional(),
	color: HexColor$1.optional(),
	bold: z.boolean().optional(),
	caps: z.literal(true).optional(),
	tracking: z.number().min(0).max(1).optional(),
	lineHeight: z.number().min(.8).max(3).optional(),
	before: z.number().min(0).max(10).optional(),
	after: z.number().min(0).max(10).optional()
});
var SceneCreditsSchema = z.strictObject({
	heading: CreditsLevelSchema.optional(),
	sub: CreditsLevelSchema.optional(),
	text: CreditsLevelSchema.optional(),
	/** The left column of a `role | name` line. */
	role: CreditsLevelSchema.optional(),
	/** The space between the two columns, in em. */
	columns: z.number().min(0).max(10).optional(),
	/** The space a blank line leaves, in em. */
	gap: z.number().min(0).max(20).optional(),
	/** How much of the frame's height the words fade over at the top and the bottom, in percent. */
	fade: z.number().min(0).max(50).optional(),
	/** How long the frame rests empty before the words start to roll and after they have left, in ms. */
	leadMs: z.number().int().min(0).max(6e4).optional(),
	trailMs: z.number().int().min(0).max(6e4).optional()
});
var SceneRevealSchema = z.strictObject({
	style: z.enum(["typewriter", "fade"]),
	/** What comes one at a time: a typewriter goes by letter and a fade by line unless this says. */
	unit: z.enum([
		"letter",
		"word",
		"line"
	]).optional(),
	/** How long all of it takes from the start of the bar, in ms. */
	ms: z.number().int().min(100).max(6e4).optional()
});
var SceneTextTailSchema = z.object({
	side: z.enum([
		"left",
		"right",
		"top",
		"bottom"
	]).optional(),
	/** Where along that side, 0 to 1 from the left or the top. */
	at: z.number().min(0).max(1).optional(),
	length: z.number().min(.1).max(4).optional(),
	/**
	* The tip's place over the base: in the middle (two equal sides), over one end of it (a right angle there), or `free`,
	* `skew` em along the side from the middle.
	*/
	tip: z.enum([
		"center",
		"start",
		"end",
		"free"
	]).optional(),
	skew: z.number().min(-8).max(8).optional(),
	/** Filled is a triangle in the border color against the edge; outline is one line with the box, the border open at the base. */
	style: z.enum(["filled", "outline"]).optional(),
	/** The longest the tail may be, in em; dragging the tip never makes it longer. */
	maxLength: z.number().min(.1).max(4).optional(),
	width: z.number().min(.1).max(4).optional(),
	/** With a text that follows another item: the tail turns to point at it, whatever the box's own offset is. */
	aim: z.literal(true).optional()
});
var SceneTextPanelSchema = z.strictObject({
	fill: HexColor$1.optional(),
	opacity: z.number().min(0).max(1).optional(),
	radius: z.number().min(0).max(4).optional(),
	padding: z.number().min(0).max(4).optional(),
	border: HexColor$1.optional(),
	borderWidth: z.number().min(.02).max(.5).optional(),
	borderStyle: z.enum([
		"solid",
		"dashed",
		"dotted"
	]).optional(),
	tail: SceneTextTailSchema.optional(),
	/** A picture beside the words, as Story's dialog box shows the speaker: its framing, its side and its size in em. */
	avatar: z.strictObject({
		image: AssetRefOrEmpty,
		crop: PortraitCropSchema.optional(),
		side: z.enum(["left", "right"]).optional(),
		size: z.number().min(1).max(16).optional()
	}).optional(),
	nameColor: HexColor$1.optional(),
	nameStyle: z.enum(["tab", "inline"]).optional(),
	/** The name plate's own letters, apart from the words': the font, the case (left as written when out) and the size as a multiple of the words' size. */
	nameFont: z.enum([
		"serif",
		"sans",
		"mono"
	]).optional(),
	nameCase: z.enum([
		"upper",
		"lower",
		"title"
	]).optional(),
	nameSize: z.number().min(.4).max(2).optional(),
	image: AssetRefOrEmpty.optional(),
	slice: z.number().int().min(1).max(512).optional()
});
var SceneItemSchema = z.discriminatedUnion("type", [
	z.strictObject({
		...itemBase,
		type: z.literal("animation"),
		...fades,
		...slides,
		src: AssetRefOrEmpty,
		clip: Id.optional(),
		state: Id.optional(),
		range: Id.optional(),
		/** The animation's own parameters (wind, intensity), by id. */
		params: z.record(Id, z.number()).optional(),
		trimIn,
		loop: SceneLoopSchema.optional(),
		speed,
		transform: SceneTransformSchema.optional()
	}),
	z.strictObject({
		...itemBase,
		type: z.literal("image"),
		...fades,
		...slides,
		src: AssetRefOrEmpty,
		/** A spritesheet or atlas: show this cel (counted from 0) and hold it. Left out: the sheet's own playback. */
		cell: z.number().int().min(0).max(4095).optional(),
		transform: SceneTransformSchema.optional()
	}),
	z.strictObject({
		...itemBase,
		type: z.literal("video"),
		...fades,
		...slides,
		src: AssetRefOrEmpty,
		/** The video's own sound: its level (1 when left out), or off. */
		volume: Unit.optional(),
		muted: z.literal(true).optional(),
		trimIn,
		loop: SceneLoopSchema.optional(),
		speed,
		transform: SceneTransformSchema.optional()
	}),
	z.strictObject({
		...itemBase,
		type: z.literal("sound"),
		src: AssetRefOrEmpty,
		trimIn,
		volume: Unit.optional(),
		/** Left (-1) to right (1); the middle when left out. */
		pan: z.number().min(-1).max(1).optional(),
		...fades
	}),
	z.strictObject({
		...itemBase,
		type: z.literal("music"),
		src: AssetRefOrEmpty,
		trimIn,
		volume: Unit.optional(),
		/** Music lowers under sound effects unless this is false. Stored only when switched off. */
		duck: z.literal(false).optional(),
		/** How far it lowers, as a share of its volume (0.3 when left out). */
		duckLevel: Unit.optional(),
		...fades
	}),
	z.strictObject({
		...itemBase,
		type: z.literal("text"),
		...fades,
		...slides,
		key: Id,
		/** Another item this one follows: its place is added to the target's, so the box moves with it. */
		follow: Id.optional(),
		/** A credits roll: the words scroll up the frame over the bar, at the speed that makes them end with it. */
		credits: SceneCreditsSchema.optional(),
		/** The words come one by one or fade in over the start of the bar (not for a credits roll). */
		reveal: SceneRevealSchema.optional(),
		width: z.number().min(.05).max(1).optional(),
		size: z.number().min(.5).max(60).optional(),
		font: z.enum([
			"serif",
			"sans",
			"mono"
		]).optional(),
		bold: z.literal(true).optional(),
		italic: z.literal(true).optional(),
		align: z.enum([
			"left",
			"center",
			"right"
		]).optional(),
		color: HexColor$1.optional(),
		/** The soft shadow behind the letters: on unless it is false, or set here (offsets and blur in `em`). */
		shadow: z.union([z.literal(false), z.strictObject({
			color: HexColor$1.optional(),
			opacity: z.number().min(0).max(1).optional(),
			blur: z.number().min(0).max(2).optional(),
			x: z.number().min(-1).max(1).optional(),
			y: z.number().min(-1).max(1).optional()
		})]).optional(),
		/** An outline around the letters, `width` in `em`. */
		outline: z.strictObject({
			color: HexColor$1.optional(),
			width: z.number().min(.01).max(.5).optional()
		}).optional(),
		lineHeight: z.number().min(.8).max(3).optional(),
		/** Space between the letters, in `em` (0 when left out; 0.05 is 5%). */
		tracking: z.number().min(-.1).max(1).optional(),
		/** The letters as they are, or all capitals, all lowercase or each word capitalized. */
		casing: z.enum([
			"upper",
			"lower",
			"title"
		]).optional(),
		underline: z.literal(true).optional(),
		strike: z.literal(true).optional(),
		/** A box behind the words (a dialogue box or a speech bubble). Left out, the words stand on their own. */
		panel: SceneTextPanelSchema.optional(),
		/** A name plate on the panel's top edge: its words are in the scene's `texts` under this key, like the item's own. */
		nameKey: Id.optional(),
		transform: SceneTransformSchema.optional()
	}),
	z.strictObject({
		...itemBase,
		type: z.literal("camera"),
		x: keys(-5, 5).optional(),
		y: keys(-5, 5).optional(),
		zoom: keys(.1, 10).optional()
	}),
	z.strictObject({
		...itemBase,
		type: z.literal("event"),
		name: Id,
		payload: z.record(z.string(), z.json()).optional()
	})
]);
/** Which kind of track an item type belongs on. */
var SCENE_ITEM_TRACK = {
	animation: "visual",
	image: "visual",
	video: "visual",
	text: "visual",
	sound: "audio",
	music: "audio",
	camera: "camera",
	event: "event"
};
/** A named part of the scene: for jumping to it, playing only it, and the story step "play this section". */
var SceneSectionSchema = z.strictObject({
	name: Id,
	start: Time,
	end: Time
}).refine((s) => s.end > s.start, { message: "A section ends after it starts" });
/** A guide line dragged out of a ruler: a vertical one (`x`) or a horizontal one (`y`), `at` in the frame's pixels. */
var SceneGuideSchema = z.strictObject({
	axis: z.enum(["x", "y"]),
	at: z.number().min(-16384).max(16384)
});
var SceneDocSchema = z.strictObject({
	format: z.literal(SCENE_DOC_FORMAT),
	version: z.literal(1),
	/** The frame (the stage size, as for an animation). */
	size: z.strictObject({
		w: z.number().int().min(16).max(8192),
		h: z.number().int().min(16).max(8192)
	}),
	/** The rate the timeline snaps to; playback is not tied to it. */
	fps: z.number().int().min(1).max(120).default(30),
	tracks: z.array(SceneTrackSchema).max(64),
	items: z.array(SceneItemSchema).max(2e3),
	sections: z.array(SceneSectionSchema).max(100).optional(),
	/**
	* The languages the scene's words are in, the default first (`en` when left out). Whoever plays the scene asks for
	* one; a text missing in it shows in the default.
	*/
	languages: z.array(z.string().min(2).max(16)).min(1).max(32).optional(),
	/** The scene's words by key, then by language, so the scene is translatable on its own, in any host. */
	texts: z.record(Id, z.record(z.string(), z.string().max(8e3))).optional(),
	/** Guide lines to align by; they are part of the scene, so they are the same on every visit. */
	guides: z.array(SceneGuideSchema).max(200).optional(),
	/** Named flags on the ruler: any words (they are for people), a time each. */
	markers: z.array(z.strictObject({
		t: Time,
		name: z.string().trim().min(1).max(64)
	})).max(200).optional()
}).superRefine((doc, ctx) => {
	const tracks = new Map(doc.tracks.map((t) => [t.id, t]));
	if (tracks.size !== doc.tracks.length) ctx.addIssue({
		code: "custom",
		message: "Track ids must be unique",
		path: ["tracks"]
	});
	const seen = /* @__PURE__ */ new Set();
	doc.items.forEach((item, i) => {
		if (seen.has(item.id)) ctx.addIssue({
			code: "custom",
			message: "Item ids must be unique",
			path: [
				"items",
				i,
				"id"
			]
		});
		seen.add(item.id);
		const track = tracks.get(item.track);
		if (!track) ctx.addIssue({
			code: "custom",
			message: "Item is on an unknown track",
			path: [
				"items",
				i,
				"track"
			]
		});
		else if (track.kind !== SCENE_ITEM_TRACK[item.type]) ctx.addIssue({
			code: "custom",
			message: `A ${item.type} item belongs on a ${SCENE_ITEM_TRACK[item.type]} track`,
			path: [
				"items",
				i,
				"track"
			]
		});
	});
});
/** A new, empty scene: one row of each kind, in the order the editor shows them. */
/** An empty scene. `language` is what its words are written in (English unless it says). */
function newSceneDoc(size = {
	w: 1920,
	h: 1080
}, language) {
	return {
		format: SCENE_DOC_FORMAT,
		version: 1,
		size,
		fps: 30,
		tracks: [
			{
				id: "visual1",
				name: "Visuals",
				kind: "visual"
			},
			{
				id: "audio1",
				name: "Sound",
				kind: "audio"
			},
			{
				id: "camera1",
				name: "Camera",
				kind: "camera"
			},
			{
				id: "event1",
				name: "Events",
				kind: "event"
			}
		],
		items: [],
		...language && language !== "en" ? { languages: [language] } : {}
	};
}
/** How long the scene plays: where its last item ends. */
function sceneLength(doc) {
	let end = 0;
	for (const item of doc.items) end = Math.max(end, item.start + item.length);
	return end;
}
/**
* The time of the first event named `name` that is switched on, or null: where a story step that plays the scene
* `until` it stops. An event over a range counts at its start.
*/
function sceneEventTime(doc, name) {
	let found = null;
	for (const item of doc.items) {
		if (item.type !== "event" || item.disabled || item.name !== name) continue;
		if (found === null || item.start < found) found = item.start;
	}
	return found;
}
/** The asset references the scene uses, in order and without repeats. */
function sceneAssetRefs(doc) {
	const found = /* @__PURE__ */ new Set();
	for (const item of doc.items) if ("src" in item && item.src) found.add(item.src);
	return [...found];
}
//#endregion
//#region ../schema/src/sceneEdit.ts
/**
* The edit commands of the Scene document (plan 036). Each takes a document and answers a new one, or `null` when the
* edit does not apply (an unknown id, a track of the wrong kind, a bar that would have no room): the editor then does
* nothing, and undo has the old document to go back to. Nothing here changes a document in place.
*/
/**
* The item an asset becomes when it is dropped on a scene: a picture, a video or an animation as itself, an audio file
* as music when its role says so and a sound otherwise. A scene (or anything else) is not placed.
*/
function sceneItemTypeFor(kind, role) {
	if (kind === "image" || kind === "video" || kind === "animation") return kind;
	if (kind === "audio") return role === "music" ? "music" : "sound";
	return null;
}
/** How long a new item of each type is, in ms. An event is a point. */
var SCENE_ITEM_LENGTH = {
	animation: 3e3,
	image: 3e3,
	video: 3e3,
	text: 3e3,
	sound: 3e3,
	music: 1e4,
	camera: 2e3,
	event: 0
};
var MAX_TIME = 36e5;
/** What a new text says, in the default language. */
var DEFAULT_TEXT = "Text";
var MAX_LENGTH = 6e5;
var KIND_NAMES$1 = {
	visual: "Visuals",
	audio: "Sound",
	camera: "Camera",
	event: "Events"
};
/** The first `${base}${n}` that no id in `taken` uses. */
function freshId(base, taken) {
	const used = new Set(taken);
	let n = 1;
	while (used.has(`${base}${n}`)) n++;
	return `${base}${n}`;
}
var trackOf = (doc, id) => doc.tracks.find((t) => t.id === id);
var itemOf = (doc, id) => doc.items.find((i) => i.id === id);
/** Adds a row of `kind` after the last row of that kind (so the kinds stay together), named `name` or "Visuals 2". */
function addTrack(doc, kind, name, at) {
	if (doc.tracks.length >= 64) return null;
	const id = freshId(kind, doc.tracks.map((t) => t.id));
	const same = doc.tracks.filter((t) => t.kind === kind).length;
	const track = {
		id,
		kind,
		name: (name ?? (same ? `${KIND_NAMES$1[kind]} ${same + 1}` : KIND_NAMES$1[kind])).slice(0, 80)
	};
	const slots = [];
	doc.tracks.forEach((t, i) => {
		if (t.kind === kind) slots.push(i);
	});
	const tracks = [...doc.tracks];
	const last = slots.at(-1) ?? -1;
	const before = at !== void 0 && at >= 0 && at < slots.length ? slots[at] : void 0;
	tracks.splice(before ?? (last < 0 ? tracks.length : last + 1), 0, track);
	return {
		doc: {
			...doc,
			tracks
		},
		id
	};
}
/** Removes a row and the items on it. */
function removeTrack(doc, id) {
	if (!trackOf(doc, id)) return null;
	return {
		...doc,
		tracks: doc.tracks.filter((t) => t.id !== id),
		items: doc.items.filter((i) => i.track !== id)
	};
}
function renameTrack(doc, id, name) {
	const track = trackOf(doc, id);
	const clean = name.trim().slice(0, 80);
	if (!track || !clean || clean === track.name) return null;
	return {
		...doc,
		tracks: doc.tracks.map((t) => t.id === id ? {
			...t,
			name: clean
		} : t)
	};
}
/**
* Sets the guide lines (the whole list, so dragging one out, moving it and dragging it back to remove it are each one
* edit). Positions are rounded to whole pixels; an empty list leaves none in the document. Null when nothing changes.
*/
function setGuides(doc, guides) {
	const next = guides.map((g) => ({
		axis: g.axis,
		at: Math.round(g.at)
	}));
	const had = doc.guides ?? [];
	if (next.length === had.length && next.every((g, i) => g.axis === had[i].axis && g.at === had[i].at)) return null;
	const { guides: _old, ...rest } = doc;
	return next.length ? {
		...rest,
		guides: next
	} : rest;
}
/** Switches a row's mute, lock or hide on or off. */
function setTrackFlag(doc, id, flag, on) {
	const track = trackOf(doc, id);
	if (!track || track[flag] === true === on) return null;
	const next = { ...track };
	if (on) next[flag] = true;
	else delete next[flag];
	return {
		...doc,
		tracks: doc.tracks.map((t) => t.id === id ? next : t)
	};
}
/** Moves a row one step up or down among the rows of its own kind (for visuals, the drawing order). */
function moveTrack(doc, id, delta) {
	const track = trackOf(doc, id);
	if (!track) return null;
	const same = doc.tracks.filter((t) => t.kind === track.kind);
	const to = same[same.findIndex((t) => t.id === id) + delta];
	if (!to) return null;
	const tracks = [...doc.tracks];
	const a = tracks.findIndex((t) => t.id === id);
	const b = tracks.findIndex((t) => t.id === to.id);
	[tracks[a], tracks[b]] = [tracks[b], tracks[a]];
	return {
		...doc,
		tracks
	};
}
/** Moves a row to place `index` among the rows of its kind (0 is the top), as dragging its name does. */
function placeTrack(doc, id, index) {
	const track = trackOf(doc, id);
	if (!track) return null;
	const same = doc.tracks.filter((t) => t.kind === track.kind);
	const from = same.findIndex((t) => t.id === id);
	const to = Math.min(same.length - 1, Math.max(0, Math.round(index)));
	if (from === to) return null;
	same.splice(to, 0, ...same.splice(from, 1));
	let next = 0;
	return {
		...doc,
		tracks: doc.tracks.map((t) => t.kind === track.kind ? same[next++] : t)
	};
}
/**
* Brings a picture, animation, video or text in front of what it overlaps, or sends it behind (all the way, or past the
* nearest thing it overlaps). The order is kept in the list of items: in a row, what comes later is in front, and what is
* in a row further up is in front of the rows below. So it first changes its place among what it overlaps in its own
* row, and only then moves to another row (the nearest one that has something under the bar, or the top or bottom row),
* where it takes the front or the back of that row. Answers null when it is there already.
*/
function restackItem(doc, id, how) {
	const item = itemOf(doc, id);
	if (!item || SCENE_ITEM_TRACK[item.type] !== "visual" || trackOf(doc, item.track)?.locked) return null;
	const rows = doc.tracks.filter((t) => t.kind === "visual");
	const at = rows.findIndex((t) => t.id === item.track);
	const index = doc.items.findIndex((i) => i.id === id);
	const meets = (trackId) => doc.items.flatMap((i, n) => i.track === trackId && i.id !== id && i.start < item.start + item.length && i.start + i.length > item.start ? [n] : []);
	const up = how === "front" || how === "forward";
	const all = how === "front" || how === "back";
	const ahead = meets(item.track).filter((n) => up ? n > index : n < index);
	let next = doc;
	if (ahead.length) {
		const nearest = all ? -1 : up ? Math.min(...ahead) : Math.max(...ahead);
		next = reorder(next, id, all ? up ? "end" : "start" : nearest, how);
		if (!all) return next;
	}
	const withBar = (up ? rows.slice(0, at).reverse() : rows.slice(at + 1)).filter((r) => meets(r.id).length > 0);
	if (!withBar.length) return next === doc ? null : next;
	const pass = all ? withBar[withBar.length - 1] : withBar[0];
	const target = how === "front" ? rows[0] : how === "back" ? rows[rows.length - 1] : pass;
	const room = target.locked && target.id !== item.track ? addTrack(next, "visual", void 0, up ? 0 : rows.length) : {
		doc: next,
		id: target.id
	};
	const moved = room && (room.id === item.track ? room.doc : moveToRow(room.doc, id, room.id));
	return moved ? reorder(moved, id, up ? "end" : "start", how) : next === doc ? null : next;
}
/** An item on another row, at the same time. */
function moveToRow(doc, id, trackId) {
	const item = itemOf(doc, id);
	return item ? moveItem(doc, id, item.start, trackId) : null;
}
/**
* An item's place in the list of items, which is its place in the stack: at the end (in front of the rest), at the start
* (behind them), or just past the one at `beside` (one step forward) or just before it (one step back).
*/
function reorder(doc, id, where, how) {
	const items = doc.items.filter((i) => i.id !== id);
	const item = doc.items.find((i) => i.id === id);
	const beside = typeof where === "number" ? doc.items[where] : void 0;
	const at = beside ? items.indexOf(beside) + (how === "forward" ? 1 : 0) : where === "end" ? items.length : 0;
	items.splice(at, 0, item);
	return {
		...doc,
		items
	};
}
/** Copies items (a text with its words) for `pasteClip`. */
function copyItems(doc, ids) {
	const items = doc.items.filter((i) => ids.includes(i.id));
	if (!items.length) return null;
	const texts = {};
	for (const i of items) {
		if (i.type !== "text") continue;
		for (const key of [i.key, ...i.nameKey ? [i.nameKey] : []]) if (doc.texts?.[key]) texts[key] = { ...doc.texts[key] };
	}
	return {
		vortex: "scene-items",
		version: 1,
		items: structuredClone(items),
		texts
	};
}
/** Reads a clip from text (the system clipboard); anything else answers null. */
function parseSceneClip(text) {
	if (text.length > 2e6) return null;
	try {
		const clip = JSON.parse(text);
		if (clip?.vortex !== "scene-items" || clip.version !== 1) return null;
		if (!Array.isArray(clip.items) || !clip.items.length || clip.items.length > 200) return null;
		const items = clip.items.map((i) => SceneItemSchema.safeParse(i));
		if (items.some((r) => !r.success)) return null;
		const texts = {};
		for (const [key, words] of Object.entries(clip.texts ?? {})) if (words && typeof words === "object") texts[key] = Object.fromEntries(Object.entries(words).filter(([, v]) => typeof v === "string"));
		return {
			...clip,
			items: items.map((r) => r.data),
			texts
		};
	} catch {
		return null;
	}
}
/**
* Puts copied items in this scene with the earliest at `start`, each on its own row when that row is here and open (or the
* first open row of the kind), with ids and words of their own. Answers the new ids.
*/
function pasteClip(doc, clip, start) {
	if (doc.items.length + clip.items.length > 2e3) return null;
	const first = Math.min(...clip.items.map((i) => i.start));
	let next = doc;
	const items = [...doc.items];
	const texts = { ...doc.texts };
	const ids = [];
	for (const source of clip.items) {
		const kind = SCENE_ITEM_TRACK[source.type];
		let track = next.tracks.find((t) => t.id === source.track && t.kind === kind && !t.locked);
		track ??= next.tracks.find((t) => t.kind === kind && !t.locked);
		if (!track) {
			const made = addTrack(next, kind);
			if (!made) return null;
			next = made.doc;
			track = next.tracks.find((t) => t.id === made.id);
		}
		const id = freshId(source.type, items.map((i) => i.id));
		const copy = {
			...structuredClone(source),
			id,
			track: track.id,
			start: Math.max(0, Math.round(start + source.start - first))
		};
		if (copy.type === "text") {
			const key = freshId("text", Object.keys(texts));
			texts[key] = { ...clip.texts[copy.key] };
			copy.key = key;
			if (copy.nameKey) {
				const nameKey = freshId("name", Object.keys(texts));
				texts[nameKey] = { ...clip.texts[copy.nameKey] };
				copy.nameKey = nameKey;
			}
		}
		items.push(copy);
		ids.push(id);
	}
	return {
		doc: {
			...next,
			items,
			...Object.keys(texts).length ? { texts } : {}
		},
		ids
	};
}
/** Puts a new item of `type` on a row of the right kind, at `start`. Answers the document and the item's id. */
function addItem(doc, trackId, type, start, init = {}) {
	const track = trackOf(doc, trackId);
	if (!track || track.kind !== SCENE_ITEM_TRACK[type] || doc.items.length >= 2e3) return null;
	const id = freshId(type, doc.items.map((i) => i.id));
	const base = {
		id,
		track: trackId,
		start: Math.min(MAX_TIME, Math.max(0, Math.round(start))),
		length: SCENE_ITEM_LENGTH[type]
	};
	const textKey = type === "text" ? freshId("text", Object.keys(doc.texts ?? {})) : "";
	const item = type === "event" ? {
		...base,
		type,
		name: "event"
	} : type === "text" ? {
		...base,
		type,
		key: textKey
	} : "src" in init || [
		"animation",
		"image",
		"video",
		"sound",
		"music"
	].includes(type) ? {
		...base,
		type,
		src: ""
	} : {
		...base,
		type
	};
	const added = {
		...doc,
		items: [...doc.items, {
			...item,
			...init,
			id,
			track: trackId
		}]
	};
	return {
		doc: type === "text" ? {
			...added,
			texts: {
				...added.texts,
				[textKey]: { [sceneLanguages(doc)[0]]: DEFAULT_TEXT }
			}
		} : added,
		id
	};
}
function removeItem(doc, id) {
	if (!itemOf(doc, id)) return null;
	return withoutOrphanTexts({
		...doc,
		items: doc.items.filter((i) => i.id !== id)
	});
}
/** Drops the words no text item uses any more (undo has the document from before). */
function withoutOrphanTexts(doc) {
	if (!doc.texts) return doc;
	const used = new Set(doc.items.flatMap((i) => i.type === "text" ? [i.key, ...i.nameKey ? [i.nameKey] : []] : []));
	const kept = Object.fromEntries(Object.entries(doc.texts).filter(([key]) => used.has(key)));
	const { texts: _old, ...rest } = doc;
	return Object.keys(kept).length ? {
		...rest,
		texts: kept
	} : rest;
}
/** The scene's languages, the default first (`en` when it names none). */
var sceneLanguages = (doc) => doc.languages ?? ["en"];
/** The words of a text key in a language; a language that has none shows the default's. */
function sceneText(doc, key, language) {
	const own = doc.texts?.[key];
	return own?.[language] ?? own?.[sceneLanguages(doc)[0]] ?? "";
}
/** Sets a text in one language. An empty text removes that language's words (the default shows instead). */
function setSceneText(doc, key, language, value) {
	if (!doc.items.some((i) => i.type === "text" && (i.key === key || i.nameKey === key))) return null;
	if (!sceneLanguages(doc).includes(language)) return null;
	const words = { ...doc.texts?.[key] };
	if ((words[language] ?? "") === value) return null;
	if (value === "" && language !== sceneLanguages(doc)[0]) delete words[language];
	else words[language] = value;
	return {
		...doc,
		texts: {
			...doc.texts,
			[key]: words
		}
	};
}
/** Puts a name plate on a text (its words start as "Name") or takes it off, with its words. */
function setNamePlate(doc, id, on) {
	const item = itemOf(doc, id);
	if (!item || item.type !== "text" || on === (item.nameKey !== void 0)) return null;
	if (!on) {
		const { nameKey: _gone, ...rest } = item;
		return withoutOrphanTexts({
			...doc,
			items: doc.items.map((i) => i.id === id ? rest : i)
		});
	}
	const nameKey = freshId("name", Object.keys(doc.texts ?? {}));
	return {
		...doc,
		items: doc.items.map((i) => i.id === id ? {
			...item,
			nameKey
		} : i),
		texts: {
			...doc.texts,
			[nameKey]: { [sceneLanguages(doc)[0]]: "Name" }
		}
	};
}
/**
* What a dialogue box or a speech bubble starts as: the look Story mode has (dark panel, warm border, serif letters, the
* name on a tab or inside, a small tail in the border color), sized in the frame's own units.
*/
var SCENE_TEXT_PRESETS = {
	dialogue: {
		init: {
			width: .634,
			size: 1.54,
			font: "serif",
			align: "left",
			color: "#fff3e2",
			shadow: false,
			lineHeight: 1.4,
			y: .3,
			panel: {
				fill: "#12151a",
				opacity: .85,
				radius: .25,
				padding: 1.1,
				border: "#eec68b",
				nameColor: "#eec68b",
				nameStyle: "tab"
			}
		},
		plate: true
	},
	bubble: {
		init: {
			width: .25,
			size: 1.2,
			font: "serif",
			align: "left",
			color: "#fff3e2",
			shadow: false,
			lineHeight: 1.3,
			panel: {
				fill: "#12151a",
				opacity: .85,
				radius: .3,
				padding: 1.15,
				border: "#eec68b",
				nameColor: "#eec68b",
				nameStyle: "inline",
				tail: {
					side: "left",
					at: .35,
					length: .6,
					width: .75
				}
			}
		},
		plate: true
	},
	credits: {
		init: {
			width: .6,
			size: 2.6,
			font: "serif",
			align: "center",
			color: "#fff3e2",
			lineHeight: 1.35,
			credits: {}
		},
		plate: false,
		words: "# Directed by\nYour name\n\n# Cast\nHero | Actor name\nVillain | Actor name\n\n## Special thanks\nEveryone who helped",
		length: 12e3
	}
};
/**
* Adds a text made as a preset: a dialogue box (a wide panel low on the frame with a name plate) or a speech bubble (a
* round panel with a tail). The place it is made at is keyed as the position (`y`).
*/
function addTextPreset(doc, trackId, preset, start) {
	const spec = SCENE_TEXT_PRESETS[preset];
	const { y, ...look } = spec.init;
	const made = addItem(doc, trackId, "text", start, {
		...look,
		...y !== void 0 ? { transform: { y: [{
			t: 0,
			value: y
		}] } } : {}
	});
	if (!made) return null;
	if (!("words" in spec)) {
		if (!spec.plate) return made;
	} else {
		const item = made.doc.items.find((i) => i.id === made.id);
		const said = item?.type === "text" ? setSceneText(made.doc, item.key, sceneLanguages(made.doc)[0], spec.words) : null;
		return {
			doc: resizeItem(said ?? made.doc, made.id, start, spec.length) ?? said ?? made.doc,
			id: made.id
		};
	}
	const plated = setNamePlate(made.doc, made.id, true);
	return plated ? {
		doc: plated,
		id: made.id
	} : made;
}
/** Adds a language to the scene (after the others). Null when it has it or the code is not a language code. */
function addSceneLanguage(doc, code) {
	const clean = code.trim();
	if (!/^[A-Za-z]{2,3}(-[A-Za-z0-9]{2,8})*$/.test(clean) || sceneLanguages(doc).includes(clean)) return null;
	if (sceneLanguages(doc).length >= 32) return null;
	return {
		...doc,
		languages: [...sceneLanguages(doc), clean]
	};
}
/** How many texts have words in a language. */
var sceneTextCount = (doc, code) => Object.values(doc.texts ?? {}).filter((words) => (words[code] ?? "") !== "").length;
/** The language the scene is written in is locked once another language has words, as they are translated from it. */
var sceneWrittenLocked = (doc) => sceneLanguages(doc).slice(1).some((code) => sceneTextCount(doc, code) > 0);
/**
* Changes the language the scene is written in, while it has no translations: the words move to the new language and
* nothing else changes. Nothing when it is locked or the language is the same.
*/
function setSceneWritten(doc, code) {
	const next = code.trim();
	const langs = sceneLanguages(doc);
	const old = langs[0];
	if (next === old || sceneWrittenLocked(doc)) return null;
	if (!/^[A-Za-z]{2,3}(-[A-Za-z0-9]{2,8})*$/.test(next)) return null;
	const texts = doc.texts ? Object.fromEntries(Object.entries(doc.texts).map(([key, words]) => {
		const moved = {};
		if (words[old] !== void 0) moved[next] = words[old];
		return [key, moved];
	})) : void 0;
	const { texts: _old, ...rest } = doc;
	return {
		...rest,
		languages: [next, ...langs.slice(1).filter((l) => l !== next)],
		...texts ? { texts } : {}
	};
}
/** Takes a language out, with its words. The default (the first) stays. */
function removeSceneLanguage(doc, code) {
	const langs = sceneLanguages(doc);
	if (langs[0] === code || !langs.includes(code)) return null;
	const texts = doc.texts ? Object.fromEntries(Object.entries(doc.texts).map(([key, words]) => [key, Object.fromEntries(Object.entries(words).filter(([lang]) => lang !== code))])) : void 0;
	const { texts: _old, ...rest } = doc;
	return {
		...rest,
		languages: langs.filter((l) => l !== code),
		...texts ? { texts } : {}
	};
}
var FIXED_FIELDS = [
	"id",
	"type",
	"track",
	"start",
	"length"
];
/** Changes the fields of one item (a source, a clip, a volume). The id, type and place are not changed here. */
function setItem(doc, id, patch) {
	if (!itemOf(doc, id)) return null;
	const rest = Object.fromEntries(Object.entries(patch).filter(([key]) => !FIXED_FIELDS.includes(key)));
	return {
		...doc,
		items: doc.items.map((i) => i.id === id ? {
			...i,
			...rest
		} : i)
	};
}
/** Moves an item to `start`, and to another row of the same kind when `trackId` is given. A locked row keeps its items. */
function moveItem(doc, id, start, trackId) {
	const item = itemOf(doc, id);
	if (!item) return null;
	const from = trackOf(doc, item.track);
	const to = trackOf(doc, trackId ?? item.track);
	if (!from || !to || from.locked || to.locked || to.kind !== from.kind) return null;
	const at = Math.min(MAX_TIME, Math.max(0, Math.round(start)));
	if (at === item.start && to.id === item.track) return null;
	return {
		...doc,
		items: doc.items.map((i) => i.id === id ? {
			...i,
			start: at,
			track: to.id
		} : i)
	};
}
/**
* Sets an item's start and length together, as dragging its edges does. Dragging the left edge past the right one is
* stopped at one millisecond, and a trimmed source keeps its place: the head cut off moves `trimIn` with the start.
* With `stretch` the item's keys scale with its length, so the motion takes the new length as a whole (the story
* editor's Option-drag); without it they keep their time on the scene.
*/
function resizeItem(doc, id, start, length, stretch = false) {
	const item = itemOf(doc, id);
	if (!item || trackOf(doc, item.track)?.locked) return null;
	const end = item.start + item.length;
	const newStart = Math.min(MAX_TIME, Math.max(0, Math.round(start)));
	const minLength = item.type === "event" ? 0 : 1;
	const newLength = Math.min(MAX_LENGTH, Math.max(minLength, Math.round(length)));
	if (newStart === item.start && newLength === item.length) return null;
	const next = {
		...item,
		start: newStart,
		length: newLength
	};
	if (stretch && item.length > 0 && hasTransform(item) && item.transform) {
		const ratio = newLength / item.length;
		const scaled = { ...item.transform };
		for (const c of CHANNELS) {
			const keys = item.transform[c];
			if (!keys?.length) continue;
			const moved = keys.map((k) => ({
				...k,
				t: Math.min(newLength, Math.max(0, Math.round(k.t * ratio)))
			}));
			scaled[c] = moved.filter((k, i) => i === moved.length - 1 || moved[i + 1].t !== k.t);
		}
		next.transform = scaled;
	} else if (newStart !== item.start && hasTransform(item) && item.transform) {
		const delta = item.start - newStart;
		const shifted = { ...item.transform };
		for (const c of CHANNELS) {
			const keys = item.transform[c];
			if (!keys?.length) continue;
			const moved = keys.map((k) => ({
				...k,
				t: Math.max(0, k.t + delta)
			}));
			let lastZero = -1;
			moved.forEach((k, i) => {
				if (k.t === 0) lastZero = i;
			});
			shifted[c] = moved.filter((k, i) => k.t > 0 || i === lastZero);
		}
		next.transform = shifted;
	}
	if (newStart !== item.start && newStart + newLength === end) {
		if (item.type === "animation" || item.type === "video" || item.type === "sound" || item.type === "music") {
			const trimmed = Math.max(0, (item.trimIn ?? 0) + (newStart - item.start) * ("speed" in item && item.speed || 1));
			next.trimIn = Math.round(trimmed);
		}
	}
	return {
		...doc,
		items: doc.items.map((i) => i.id === id ? next : i)
	};
}
/** Cuts an item in two at `at` (a time inside it). The second part is a new item that carries on where the first stops. */
function splitItem(doc, id, at) {
	const item = itemOf(doc, id);
	if (!item || trackOf(doc, item.track)?.locked) return null;
	const cut = Math.round(at);
	if (cut <= item.start || cut >= item.start + item.length) return null;
	const nextId = freshId(item.type, doc.items.map((i) => i.id));
	const first = {
		...item,
		length: cut - item.start
	};
	const second = {
		...item,
		id: nextId,
		start: cut,
		length: item.start + item.length - cut
	};
	if (second.type === "animation" || second.type === "video" || second.type === "sound" || second.type === "music") {
		const speed = "speed" in second && second.speed || 1;
		second.trimIn = Math.round((second.trimIn ?? 0) + (cut - item.start) * speed);
	}
	return {
		doc: {
			...doc,
			items: doc.items.flatMap((i) => i.id === id ? [first, second] : [i])
		},
		id: nextId
	};
}
/** Copies an item to right after itself on its row (or at `start`), with a new id. A locked row keeps its items. */
function duplicateItem(doc, id, start) {
	const item = itemOf(doc, id);
	if (!item || trackOf(doc, item.track)?.locked || doc.items.length >= 2e3) return null;
	const nextId = freshId(item.type, doc.items.map((i) => i.id));
	const copy = {
		...item,
		id: nextId,
		start: Math.max(0, Math.round(start ?? item.start + item.length))
	};
	if (item.type === "text" && copy.type === "text") {
		const key = freshId("text", Object.keys(doc.texts ?? {}));
		copy.key = key;
		const texts = {
			...doc.texts,
			[key]: { ...doc.texts?.[item.key] }
		};
		if (item.nameKey) {
			copy.nameKey = freshId("name", Object.keys(texts));
			texts[copy.nameKey] = { ...doc.texts?.[item.nameKey] };
		}
		return {
			doc: {
				...doc,
				items: [...doc.items, copy],
				texts
			},
			id: nextId
		};
	}
	return {
		doc: {
			...doc,
			items: [...doc.items, copy]
		},
		id: nextId
	};
}
/** Switches an item off or on. Off items stay where they are but are not played. */
function setItemDisabled(doc, id, off) {
	const item = itemOf(doc, id);
	if (!item || Boolean(item.disabled) === off) return null;
	return {
		...doc,
		items: doc.items.map((i) => {
			if (i.id !== id) return i;
			const rest = { ...i };
			delete rest.disabled;
			return off ? {
				...rest,
				disabled: true
			} : rest;
		})
	};
}
/** What a cross fade lasts when the two bars do not overlap yet, in ms (shorter when a bar is short). */
var CROSS_FADE_MS = 1e3;
/** The next bar after `id` on its row that a fade can join: the one that starts soonest at or after this one's start. */
function nextOnRow(doc, id) {
	const item = itemOf(doc, id);
	if (!item || item.type === "camera" || item.type === "event") return null;
	let next = null;
	for (const other of doc.items) {
		if (other.id === id || other.track !== item.track || other.type !== item.type) continue;
		if (other.start < item.start || other.start === item.start && other.id < id) continue;
		if (!next || other.start < next.start) next = other;
	}
	return next;
}
/**
* Joins a bar to the next one on its row with a cross fade: the first fades out and the next fades in over the time they
* overlap. Bars that only touch, or have a gap, are moved together to overlap by `CROSS_FADE_MS` (less for short bars),
* so the join never lengthens the scene. Both bars keep their own fade curve. A locked row is left alone.
*/
function crossFade(doc, id) {
	const first = itemOf(doc, id);
	const second = first ? nextOnRow(doc, id) : null;
	if (!first || !second || trackOf(doc, first.track)?.locked) return null;
	const end = first.start + first.length;
	let overlap = end - second.start;
	let start = second.start;
	if (overlap <= 0) {
		overlap = Math.min(CROSS_FADE_MS, Math.floor(Math.min(first.length, second.length) / 2));
		if (overlap <= 0) return null;
		start = end - overlap;
	}
	overlap = Math.min(overlap, first.length, second.length);
	return {
		...doc,
		items: doc.items.map((i) => {
			if (i.id === first.id) return {
				...i,
				fadeOutMs: overlap
			};
			if (i.id === second.id) return {
				...i,
				start,
				fadeInMs: overlap
			};
			return i;
		})
	};
}
/** The items that can be placed on the stage: animations, pictures, videos and text. */
var hasTransform = (item) => item.type === "animation" || item.type === "image" || item.type === "video" || item.type === "text";
var CHANNEL_RANGE = {
	x: [-5, 5],
	y: [-5, 5],
	scale: [0, 8],
	rotation: [-3600, 3600],
	opacity: [0, 1]
};
/**
* Sets the value of one transform channel of a visual item `t` ms into the item, as keying does: a key at that time is
* replaced (within a millisecond) or added in order. A channel with no keys gets its first, which holds everywhere.
*/
function setTransformKey(doc, id, channel, t, value) {
	const item = itemOf(doc, id);
	if (!item || !hasTransform(item) || trackOf(doc, item.track)?.locked) return null;
	const [min, max] = CHANNEL_RANGE[channel];
	const at = Math.max(0, Math.round(t));
	const next = Math.min(max, Math.max(min, value));
	const keys = item.transform?.[channel] ?? [];
	if (keys.length >= 200 && !keys.some((k) => Math.abs(k.t - at) <= 1)) return null;
	const without = keys.filter((k) => Math.abs(k.t - at) > 1);
	const replaced = keys.find((k) => Math.abs(k.t - at) <= 1);
	if (replaced && replaced.value === next) return null;
	const made = [...without, {
		...replaced?.ease ? { ease: replaced.ease } : {},
		t: at,
		value: next
	}].sort((a, b) => a.t - b.t);
	return {
		...doc,
		items: doc.items.map((i) => i.id === id && hasTransform(i) ? {
			...i,
			transform: {
				...i.transform,
				[channel]: made
			}
		} : i)
	};
}
/** Takes the keys off a channel, so it goes back to its rest value. */
function clearTransformKeys(doc, id, channel) {
	const item = itemOf(doc, id);
	if (!item || !hasTransform(item) || !item.transform?.[channel]) return null;
	const rest = { ...item.transform };
	delete rest[channel];
	return {
		...doc,
		items: doc.items.map((i) => i.id === id ? {
			...i,
			transform: rest
		} : i)
	};
}
/** What a channel stands at with no keys and no rest value. */
var CHANNEL_DEFAULT = {
	x: 0,
	y: 0,
	scale: 1,
	rotation: 0,
	opacity: 1
};
var CHANNELS = [
	"x",
	"y",
	"scale",
	"rotation",
	"opacity"
];
var SCENE_EASES = ANIM_EASINGS;
/** Changes the transform of one placeable item; `null` from `change` (or a locked row) makes no edit. */
function withTransform(doc, id, change) {
	const item = itemOf(doc, id);
	if (!item || !hasTransform(item) || trackOf(doc, item.track)?.locked) return null;
	const made = change({ ...item.transform }, item);
	if (!made) return null;
	return {
		...doc,
		items: doc.items.map((i) => i.id === id ? {
			...i,
			transform: made
		} : i)
	};
}
/** Whether an item's keys move it (`animated`, or keys with nothing said). Fixed, its rest values hold it still. */
function transformAnimated(item) {
	if (!hasTransform(item)) return false;
	const t = item.transform;
	return t?.animated ?? CHANNELS.some((c) => (t?.[c]?.length ?? 0) > 1);
}
/**
* Switches an item between Fixed and Animated, as the sequence editor does. Back to Fixed takes the keys away (undo
* brings them back) and the item stands where it does now: `now` is what each channel is at the playhead, which the
* caller knows (the engine plays the keys), and a keyed channel not given there stands at its rest place.
*/
function setTransformMotion(doc, id, animated, now = {}) {
	return withTransform(doc, id, (tr, item) => {
		if (animated) return tr.animated === true ? null : {
			...tr,
			animated: true
		};
		if (!transformAnimated(item)) return null;
		const rest = { ...tr.rest };
		for (const c of CHANNELS) {
			const value = now[c];
			if (tr[c]?.length && value !== void 0) {
				const [min, max] = CHANNEL_RANGE[c];
				rest[c] = Math.min(max, Math.max(min, value));
			}
		}
		return Object.keys(rest).length ? { rest } : {};
	});
}
/** Sets where a fixed item stands on one channel. */
function setTransformRest(doc, id, channel, value) {
	const [min, max] = CHANNEL_RANGE[channel];
	const next = Math.min(max, Math.max(min, value));
	return withTransform(doc, id, (tr) => tr.rest?.[channel] === next ? null : {
		...tr,
		rest: {
			...tr.rest,
			[channel]: next
		}
	});
}
/**
* What a change of value means for the item as it is: Fixed, it moves the rest place; Animated, it keys the channel at
* `t` ms into the item. The first key of a channel at a later time is preceded by one at the start holding the value it
* had, so the change plays as a move from there (a lone key would hold everywhere and nothing would move).
*/
function editTransform(doc, id, channel, t, value) {
	const item = itemOf(doc, id);
	if (!item || !hasTransform(item)) return null;
	if (!transformAnimated(item)) return setTransformRest(doc, id, channel, value);
	const keys = item.transform?.[channel] ?? [];
	const at = Math.max(0, Math.round(t));
	if (keys.length === 0 && at > 1) {
		const seeded = setTransformKey(doc, id, channel, 0, item.transform?.rest?.[channel] ?? CHANNEL_DEFAULT[channel]) ?? doc;
		return setTransformKey(seeded, id, channel, at, value) ?? (seeded === doc ? null : seeded);
	}
	return setTransformKey(doc, id, channel, at, value);
}
/** Takes one key off a channel; a channel left with none goes back to its rest value. */
function deleteTransformKey(doc, id, channel, index) {
	return withTransform(doc, id, (tr) => {
		const keys = tr[channel];
		if (!keys?.[index]) return null;
		const left = keys.filter((_, i) => i !== index);
		const { [channel]: _gone, ...rest } = tr;
		return left.length ? {
			...rest,
			[channel]: left
		} : rest;
	});
}
/** How a move from one key to the next eases. */
function setTransformEase(doc, id, channel, index, ease) {
	return withTransform(doc, id, (tr) => {
		const keys = tr[channel];
		const key = keys?.[index];
		if (!keys || !key || (key.ease ?? "linear") === ease) return null;
		const { ease: _old, ...bare } = key;
		const made = {
			...bare,
			...ease === "linear" ? {} : { ease }
		};
		return {
			...tr,
			[channel]: keys.map((k, i) => i === index ? made : k)
		};
	});
}
/**
* Moves keys in time, as dragging diamonds does. Keys go no earlier than the item's start nor later than its end, and a
* move that would put one on another key of its channel (within a millisecond) is refused as a whole.
*/
function moveTransformKeys(doc, id, moves) {
	return withTransform(doc, id, (tr, item) => {
		const out = { ...tr };
		let changed = false;
		for (const channel of CHANNELS) {
			const keys = tr[channel];
			const own = moves.filter((m) => m.channel === channel);
			if (!keys || !own.length) continue;
			const moving = /* @__PURE__ */ new Set();
			const placed = keys.map((k, index) => {
				const m = own.find((o) => Math.abs(o.from - k.t) <= 1 && !moving.has(index));
				if (!m) return k;
				moving.add(index);
				const to = Math.min(item.length, Math.max(0, Math.round(m.to)));
				if (to !== k.t) changed = true;
				return {
					...k,
					t: to
				};
			});
			const times = placed.map((k) => k.t).sort((a, b) => a - b);
			if (times.some((x, i) => i > 0 && x - times[i - 1] <= 1)) return null;
			out[channel] = [...placed].sort((a, b) => a.t - b.t);
		}
		return changed ? out : null;
	});
}
/** The times (ms into the item) of every key of an item, once each and in order. */
function transformKeyTimes(item) {
	if (!hasTransform(item)) return [];
	const times = /* @__PURE__ */ new Set();
	for (const c of CHANNELS) for (const k of item.transform?.[c] ?? []) times.add(k.t);
	return [...times].sort((a, b) => a - b);
}
/**
* The sub-row of each item among those of one row of the timeline, 0 being the top. The items come in their stacking
* order, the last one being in front (the list of items keeps it, whatever the times are). Items that overlap in time go
* on sub-rows of their own, so every bar can be grabbed: each is placed under every front item it overlaps, and a bar
* that overlaps none stays on the top. The engine draws by it too, so the timeline and the stage agree: what is further
* up is in front, as in Premiere.
*/
function packRows(items) {
	const placed = [];
	const rows = /* @__PURE__ */ new Map();
	for (const item of [...items].reverse()) {
		const end = item.start + Math.max(1, item.length);
		let row = 0;
		for (const p of placed) if (p.start < end && p.end > item.start) row = Math.max(row, p.row + 1);
		placed.push({
			start: item.start,
			end,
			row
		});
		rows.set(item.id, row);
	}
	return rows;
}
/** The sizes the settings offer: the aspect ratio as written out, and width and height in pixels. */
var SCENE_SIZES = [
	{
		id: "hd",
		ratio: "16:9",
		w: 1920,
		h: 1080
	},
	{
		id: "hd720",
		ratio: "16:9",
		w: 1280,
		h: 720
	},
	{
		id: "uhd",
		ratio: "16:9",
		w: 3840,
		h: 2160
	},
	{
		id: "portrait",
		ratio: "9:16",
		w: 1080,
		h: 1920
	},
	{
		id: "post",
		ratio: "4:5",
		w: 1080,
		h: 1350
	},
	{
		id: "square",
		ratio: "1:1",
		w: 1080,
		h: 1080
	}
];
/** The frame rates the settings offer. */
var SCENE_FPS = [
	24,
	25,
	30,
	50,
	60
];
/**
* Sets the frame size and the frame rate. Items are placed as a share of the frame, so they keep their relative places
* when the size changes. Answers null when nothing changes.
*/
function setSceneFormat(doc, patch) {
	const clamp = (n, min, max) => Math.min(max, Math.max(min, Math.round(n)));
	const w = patch.w !== void 0 && Number.isFinite(patch.w) ? clamp(patch.w, 16, 8192) : doc.size.w;
	const h = patch.h !== void 0 && Number.isFinite(patch.h) ? clamp(patch.h, 16, 8192) : doc.size.h;
	const fps = patch.fps !== void 0 && Number.isFinite(patch.fps) ? clamp(patch.fps, 1, 120) : doc.fps;
	if (w === doc.size.w && h === doc.size.h && fps === doc.fps) return null;
	return {
		...doc,
		size: {
			w,
			h
		},
		fps
	};
}
/** The transition fields a preset sets; the ones it leaves out are cleared. */
var TRANSITION_FIELDS = [
	"fadeInMs",
	"fadeOutMs",
	"fadeCurve",
	"slideIn",
	"slideOut",
	"slideDistance",
	"inFade",
	"outFade"
];
/** Quick transitions for what is seen: one pick sets the lengths, the shape and the moves of both ends. */
var SCENE_TRANSITION_PRESETS = [
	{
		id: "none",
		icon: "i-lucide-circle-slash",
		patch: {}
	},
	{
		id: "fade",
		icon: "i-lucide-sun",
		patch: {
			fadeInMs: 400,
			fadeOutMs: 400,
			fadeCurve: "smooth"
		}
	},
	{
		id: "slideUp",
		icon: "i-lucide-arrow-up",
		patch: {
			fadeInMs: 450,
			fadeOutMs: 450,
			fadeCurve: "fast",
			slideIn: "down",
			slideOut: "down"
		}
	},
	{
		id: "slideDown",
		icon: "i-lucide-arrow-down",
		patch: {
			fadeInMs: 450,
			fadeOutMs: 450,
			fadeCurve: "fast",
			slideIn: "up",
			slideOut: "up"
		}
	},
	{
		id: "slideRight",
		icon: "i-lucide-arrow-right",
		patch: {
			fadeInMs: 450,
			fadeOutMs: 450,
			fadeCurve: "fast",
			slideIn: "left",
			slideOut: "left"
		}
	},
	{
		id: "slideLeft",
		icon: "i-lucide-arrow-left",
		patch: {
			fadeInMs: 450,
			fadeOutMs: 450,
			fadeCurve: "fast",
			slideIn: "right",
			slideOut: "right"
		}
	},
	{
		id: "pop",
		icon: "i-lucide-maximize-2",
		patch: {
			fadeInMs: 350,
			fadeOutMs: 250,
			fadeCurve: "fast",
			slideIn: "zoom",
			slideOut: "zoom"
		}
	}
];
/** The kinds of item that can slide or zoom (sound and music only fade). */
var MOVING_TYPES = [
	"animation",
	"image",
	"video",
	"text"
];
/** Puts a preset's transition on each of the items that can have one (the others are left as they are). Null when none changes. */
function applyTransitionPreset(doc, ids, preset) {
	const found = SCENE_TRANSITION_PRESETS.find((p) => p.id === preset);
	if (!found) return null;
	const patch = {
		...Object.fromEntries(TRANSITION_FIELDS.map((f) => [f, void 0])),
		...found.patch
	};
	let next = doc;
	let changed = false;
	for (const id of ids) {
		const item = next.items.find((i) => i.id === id);
		if (!item || !MOVING_TYPES.includes(item.type)) continue;
		const made = setItem(next, id, patch);
		if (made) {
			next = made;
			changed = true;
		}
	}
	return changed ? next : null;
}
/** The effect an item has at one end, as `setEndTransition` would have set it. */
function endEffectOf(item, edge) {
	if (item.type === "camera" || item.type === "event") return "none";
	const set = item;
	const move = edge === "in" ? set.slideIn : set.slideOut;
	if (move) return move;
	return ((edge === "in" ? set.fadeInMs : set.fadeOutMs) ?? 0) > 0 ? "fade" : "none";
}
/**
* Sets what one end of a bar does (the click on a fade handle). A length is given if the end had none, and a slide or
* zoom starts with the fast-start shape unless the item has one; it fades as it moves. Sound and music only fade.
*/
function setEndTransition(doc, id, edge, effect) {
	const item = doc.items.find((i) => i.id === id);
	if (!item || item.type === "camera" || item.type === "event") return null;
	if (effect !== "none" && effect !== "fade" && !MOVING_TYPES.includes(item.type)) return null;
	if (endEffectOf(item, edge) === effect) return null;
	const lengthKey = edge === "in" ? "fadeInMs" : "fadeOutMs";
	const moveKey = edge === "in" ? "slideIn" : "slideOut";
	const flagKey = edge === "in" ? "inFade" : "outFade";
	if (effect === "none") return setItem(doc, id, {
		[lengthKey]: void 0,
		[moveKey]: void 0,
		[flagKey]: void 0
	});
	const had = item[lengthKey];
	const curve = item.fadeCurve;
	return setItem(doc, id, {
		[lengthKey]: typeof had === "number" && had > 0 ? had : Math.min(400, item.length),
		[moveKey]: effect === "fade" ? void 0 : effect,
		[flagKey]: void 0,
		...effect !== "fade" && (!curve || curve === "linear") ? { fadeCurve: "fast" } : {}
	});
}
/** Sets what one end of the bar does on each of the items given (the ones that cannot do it are left as they are). Null when none changes. */
function applyEndTransition(doc, ids, edge, effect) {
	let next = doc;
	let changed = false;
	for (const id of ids) {
		const made = setEndTransition(next, id, edge, effect);
		if (made) {
			next = made;
			changed = true;
		}
	}
	return changed ? next : null;
}
var validMarkerName = (name) => name.trim() === name && name.length > 0 && name.length <= 64;
var MAX_MARKERS = 200;
var byTime = (a, b) => a.t - b.t;
/**
* The next free marker name in a scene: marker1, marker2, ... With `from` (a copy of that marker) the number after its
* words goes up: "intro" becomes "intro2", "marker1" becomes "marker2".
*/
function nextSceneMarkerName(doc, from) {
	const used = new Set((doc.markers ?? []).map((m) => m.name));
	const base = from ? from.replace(/\d+$/, "") || "marker" : "marker";
	let n = from ? Number(/\d+$/.exec(from)?.[0] ?? 1) + 1 : 1;
	while (used.has(`${base}${n}`)) n++;
	return `${base}${n}`;
}
/** The time of the marker before or after `t` (a millisecond of room), or null when there is none that way. */
function stepSceneMarker(doc, t, direction) {
	const times = (doc.markers ?? []).map((m) => m.t);
	return (direction === 1 ? times.find((x) => x > t + 1) : [...times].reverse().find((x) => x < t - 1)) ?? null;
}
/** Puts a marker at a time (the playhead's, where the editor asks). Null when the name is not valid or there are too many. */
function addSceneMarker(doc, name, t) {
	if (!validMarkerName(name) || (doc.markers?.length ?? 0) >= MAX_MARKERS) return null;
	const at = Math.round(Math.min(Math.max(t, 0), MAX_TIME));
	if (doc.markers?.some((m) => m.name === name && m.t === at)) return doc;
	return {
		...doc,
		markers: [...doc.markers ?? [], {
			t: at,
			name
		}].sort(byTime)
	};
}
/** Moves a marker (by its place in the list) to a time. Null when it is unknown or the spot is taken. */
function moveSceneMarker(doc, index, t) {
	const marker = doc.markers?.[index];
	if (!doc.markers || !marker) return null;
	const at = Math.round(Math.min(Math.max(t, 0), MAX_TIME));
	if (at === marker.t) return doc;
	if (doc.markers.some((m, i) => i !== index && m.name === marker.name && m.t === at)) return null;
	return {
		...doc,
		markers: doc.markers.map((m, i) => i === index ? {
			...m,
			t: at
		} : m).sort(byTime)
	};
}
/** Gives a marker another name. Null for an invalid name or when that name is taken at its time. */
function renameSceneMarker(doc, index, name) {
	const marker = doc.markers?.[index];
	if (!doc.markers || !marker || !validMarkerName(name)) return null;
	if (name === marker.name) return doc;
	if (doc.markers.some((m, i) => i !== index && m.name === name && m.t === marker.t)) return null;
	return {
		...doc,
		markers: doc.markers.map((m, i) => i === index ? {
			...m,
			name
		} : m)
	};
}
/** Takes a marker away; the list is left out of the scene when it is empty. */
function removeSceneMarker(doc, index) {
	if (!doc.markers?.[index]) return null;
	const markers = doc.markers.filter((_, i) => i !== index);
	const { markers: _old, ...rest } = doc;
	return markers.length ? {
		...rest,
		markers
	} : rest;
}
//#endregion
//#region ../schema/src/sceneTranslate.ts
/** Every text of the scene, in the order they show (then the order of the list), each key once. */
function sceneTextRefs(doc) {
	const source = sceneLanguages(doc)[0];
	const refs = [];
	const seen = /* @__PURE__ */ new Set();
	const items = doc.items.map((item, order) => ({
		item,
		order
	})).filter(({ item }) => item.type === "text").sort((a, b) => a.item.start - b.item.start || a.order - b.order);
	for (const { item } of items) {
		if (item.type !== "text") continue;
		const ones = [[item.key, item.credits ? "credits" : "text"]];
		if (item.nameKey) ones.push([item.nameKey, "name"]);
		for (const [key, kind] of ones) {
			if (seen.has(key)) continue;
			seen.add(key);
			refs.push({
				key,
				kind,
				item: item.id,
				start: item.start,
				source: doc.texts?.[key]?.[source] ?? ""
			});
		}
	}
	return refs;
}
/** Whether a language has words for a text. (A translation does not remember which version of the source it answers.) */
var sceneTextDone = (doc, key, lang) => (doc.texts?.[key]?.[lang] ?? "") !== "";
/** The texts a request would hold: those with words in the default language, and without a translation unless `all`. */
function sceneTextsToTranslate(doc, lang, all = false) {
	return sceneTextRefs(doc).filter((ref) => ref.source.trim() !== "" && (all || !sceneTextDone(doc, ref.key, lang)));
}
var SCENE_MAX_PART_CHARS = 4e4;
var KIND_NAMES = {
	text: "on-screen text",
	name: "name plate",
	credits: "credits roll"
};
var wordsIn = (text) => {
	const spaced = text.trim().split(/\s+/).filter(Boolean).length;
	const cjk = text.match(/[぀-ヿ㐀-鿿가-힯]/g)?.length ?? 0;
	return cjk > spaced ? cjk : spaced;
};
var INSTRUCTIONS = (from, to, part) => [
	`Translate the on-screen texts of a short film scene (titles, captions, dialogue, name plates and credits) from ${from} to ${to}.`,
	"",
	"Rules:",
	"- Translate every entry. Keep each \"key\" exactly as given.",
	"- Keep every [tag], such as [i]...[/i] or [b]...[/b], exactly as written and in the same place around the words. Never translate, move or remove tags.",
	"- Keep line breaks as they are: the same number of lines, in the same order.",
	"- In a \"credits roll\" a line that starts with \"# \" or \"## \" is a heading or subheading, and \" | \" splits a line into a role and a name. Keep those marks and translate the words around them. Do not translate people's names.",
	"- Write natural speech in a speaker's voice for dialogue, short and clear for captions. Keep the tone of the original.",
	"- \"kind\" is context only. Do not return it.",
	"",
	"Reply with only JSON and no other text, in this shape:",
	"{\"entries\":[{\"key\":\"…\",\"text\":\"…\"}]}",
	...part ? ["", part] : [],
	"",
	"Here are the texts:"
].join("\n");
/** The text to paste into an AI chat. `from` and `to` are the languages' names, in English. */
function buildSceneRequest(doc, lang, options) {
	const texts = sceneTextsToTranslate(doc, lang, options.all);
	if (texts.length === 0) return {
		parts: [],
		count: 0,
		words: 0
	};
	const rows = texts.map((ref) => JSON.stringify({
		key: ref.key,
		kind: KIND_NAMES[ref.kind],
		text: ref.source
	}));
	const limit = options.maxPartChars ?? 4e4;
	const groups = [];
	let size = 0;
	for (const row of rows) {
		if (groups.length === 0 || size + row.length > limit && groups.at(-1).length > 0) {
			groups.push([]);
			size = 0;
		}
		groups.at(-1).push(row);
		size += row.length + 2;
	}
	const source = sceneLanguages(doc)[0];
	return {
		parts: groups.map((group, index) => {
			const label = groups.length > 1 ? `This is part ${index + 1} of ${groups.length}.` : "";
			const head = `{"from":${JSON.stringify(source)},"to":${JSON.stringify(lang)},"entries":[`;
			return `${INSTRUCTIONS(options.from, options.to, label)}\n${head}\n${group.join(",\n")}\n]}`;
		}),
		count: texts.length,
		words: texts.reduce((sum, r) => sum + wordsIn(r.source), 0)
	};
}
var lineCount = (text) => text.trim().split("\n").length;
/** Sorts what an AI sent back, as key and text pairs, into what can be written and what is left out, with the reason. */
function readSceneReply(doc, pairs) {
	const known = new Map(sceneTextRefs(doc).map((ref) => [ref.key, ref]));
	const accepted = /* @__PURE__ */ new Map();
	const skipped = [];
	for (const [key, raw] of pairs) {
		const ref = known.get(key);
		const text = raw?.trim();
		if (!ref) skipped.push({
			key,
			reason: "unknown"
		});
		else if (!text) skipped.push({
			key,
			reason: "empty"
		});
		else if (!markupMatches(ref.source, text)) skipped.push({
			key,
			reason: "tags"
		});
		else if (ref.kind === "credits" && lineCount(ref.source) !== lineCount(text)) skipped.push({
			key,
			reason: "lines"
		});
		else accepted.set(key, text);
	}
	return {
		accepted,
		skipped
	};
}
/** Writes the accepted translations. Returns the new document and how many were new and how many replaced one. */
function applySceneReply(doc, lang, reply) {
	let next = doc;
	let added = 0;
	let replaced = 0;
	for (const [key, text] of reply.accepted) {
		const before = next.texts?.[key]?.[lang] ?? "";
		const changed = setSceneText(next, key, lang, text);
		if (!changed) continue;
		next = changed;
		if (before === "") added++;
		else replaced++;
	}
	return {
		doc: next,
		added,
		replaced
	};
}
//#endregion
export { setGuides as $, NameTagStyleSchema as $a, Id as $c, VIDEO_WARN_BYTES as $i, ANIM_EASINGS as $n, EventStepSchema as $o, mapAnimationAssetRefs as $r, SequenceSchema as $s, creditsProgress as $t, moveSceneMarker as A, RequestedFileSchema as Aa, showsDialog as Ac, spriteCell as Ai, ThemeSchema as An, looksOf as Ao, DEFAULT_GRAVITY as Ar, TEXT_POSITIONS as As, SceneMoveSchema as At, removeSceneLanguage as B, BORDER_PRESETS as Ba, ConditionSchema as Bc, AssetEntrySchema as Bi, AnimationAssetDocSchema as Bn, applyRoutes as Bo, PART_PREFIX as Br, DialogPlaybackSchema as Bs, sceneAssetRefs as Bt, copyItems as C, textOf as Ca, PortraitPictureSchema as Cc, GRAPHIC_BLEND_MODES as Ci, MAX_DOCUMENT_BYTES as Cn, autoFlip as Co, AnimStateKeySchema as Cr, LinePresentationSchema as Cs, SCENE_TRACK_KINDS as Ct, editTransform as D, DEFAULT_TRIGGER_PRESENTATION as Da, TONE_LOOK as Dc, SpriteSheetSchema as Di, CollectionNodeSchema as Dn, faceOf as Do, BONE_ROLES as Dr, SPEAKER_BADGES as Ds, SceneGuideSchema as Dt, duplicateItem as E, ContractSchema as Ea, PortraitToneSchema as Ec, MAX_SPRITE_SLICES as Ei, ExportBundleSchema as En, expressionNames as Eo, BONE_COLORS as Er, PresentationDefaultsSchema as Es, SceneFadeCurveSchema as Et, packRows as F, TriggerSchema as Fa, EffectName as Fc, ASSET_KINDS as Fi, animationTemplate as Fn, stageArtOf as Fo, MAX_PART_DEPTH as Fr, presentationForNewStep as Fs, SceneTextTailSchema as Ft, resizeItem as G, DEFAULT_SCENE_FADE_MS as Ga, AssetKey as Gc, IMAGE_SIZE as Gi, frameAnimationNode as Gn, routeIndex as Go, animationProfile as Gr, EasingSchema as Gs, revealOpacity as Gt, removeTrack as H, CORNERS as Ha, conditionFlags as Hc, AssetManifestSchema as Hi, animationView as Hn, forkBlockEnd as Ho, ShapePointSchema as Hr, resolveDialogPlayback as Hs, sceneLength as Ht, parseSceneClip as I, storyScenes as Ia, Size$1 as Ic, ASSET_NOTE_MAX as Ii, isAnimationTemplate as In, stagePictureOf as Io, MAX_PATH_POINTS as Ir, resolveLinePresentation as Is, SceneTrackKindSchema as It, sceneLanguages as J, DEFAULT_SCENE_TITLE_GAP_MS as Ja, AssetRefOrEmpty as Jc, ROLE_PREFIX as Ji, parseAnimationAsset as Jn, ChoiceOptionSchema as Jo, defaultBoneColor as Jr, ImageFocusSchema as Js, CREDITS_COLUMNS as Jt, restackItem as K, DEFAULT_SCENE_GAP_MS as Ka, AssetName as Kc, IMAGE_WIDTHS as Ki, frameAnimationView as Kn, AutoplayEndStepSchema as Ko, behaviorParam as Kr, IMAGE_FOCUS as Ks, revealTokens as Kt, pasteClip as L, triggerPresentation as La, Speed as Lc, ASSET_ORIGIN_KINDS as Li, parseAnimationDoc as Ln, TRANSITION_DEFAULTS as Lo, MAX_SHAPE_POINTS as Lr, resolveNarrationPresentation as Ls, SceneTrackSchema as Lt, moveTransformKeys as M, StorySchema as Ma, toneLookFor as Mc, spriteFrameRect as Mi, describeCharacterChanges as Mn, nameForLanguage as Mo, MAX_PARTICLES as Mr, automaticLineMode as Ms, SceneSectionSchema as Mt, nextOnRow as N, TRIGGER_PRESENTATIONS as Na, EFFECT_NAMES as Nc, spriteSliceName as Ni, parseCharacterChanges as Nn, portraitOf as No, MAX_PARTICLE_COLORS as Nr, lineModeIsAutomatic as Ns, SceneSlideDirSchema as Nt, endEffectOf as O, FlagDeclSchema as Oa, resolvePortraitEmphasis as Oc, SpriteSliceSchema as Oi, CollectionSchema as On, fitOf as Oo, BoneRoleSchema as Or, SpeakerBadgeSchema as Os, SceneItemSchema as Ot, nextSceneMarkerName as P, TriggerPresentationSchema as Pa, EFFECT_SPECS as Pc, spriteStartOffset as Pi, ANIMATION_TEMPLATES as Pn, publicCharacter as Po, MAX_PARTS as Pr, patchNarrationPresentation as Ps, SceneTextPanelSchema as Pt, setEndTransition as Q, DEFAULT_TEXT_STYLE as Qa, HexColor$1 as Qc, UPLOAD_TYPES as Qi, ANIM_BLEND_MODES as Qn, EndStepSchema as Qo, jumpHeightOf as Qr, SequenceItemSchema as Qs, creditsLevel as Qt, placeTrack as R, triggeredScenes as Ra, effectSettingsShape as Rc, ASSET_PREFIX as Ri, KeyClipboardSchema as Rn, resolveTransition as Ro, MOTION_BLUR_SHUTTER as Rr, AutoplaySettingsSchema as Rs, SceneTransformSchema as Rt, clearTransformKeys as S, markupMatches as Sa, PortraitLayerSchema as Sc, scaledColor as Si, parseStory as Sn, PortraitCropSchema as So, AnimSpriteSheetSchema as Sr, LineEntranceSchema as Ss, SCENE_SLIDE_DISTANCE as St, deleteTransformKey as T, hashText as Ta, PortraitShowSchema as Tc, GraphicSizeSchema as Ti, newStoryDocument as Tn, characterIdFromName as To, AnimationDocSchema as Tr, NarrationPresentationSchema as Ts, SceneDocSchema as Tt, renameSceneMarker as U, CornersSchema as Ua, conditionUsesCompleted as Uc, FILE_NAME_MAX as Ui, emptyFrameAnimation as Un, leaveTarget as Uo, WIND_SPEED as Ur, AnimationSchema as Us, REVEAL_MS as Ut, removeSceneMarker as V, BoxStyleSchema as Va, SetOpSchema as Vc, AssetKind as Vi, FrameAnimationDocSchema as Vn, effectiveWhen as Vo, ShapeFormSchema as Vr, resolveAutoplaySettings as Vs, sceneEventTime as Vt, renameTrack as W, DEFAULT_NAME_TAG as Wa, ASSET_ID_REF as Wc, HIDDEN_ROLES as Wi, frameAnimationLength as Wn, routeChain as Wo, animationAssetRefs as Wr, EASINGS as Ws, revealFraction as Wt, sceneTextCount as X, DEFAULT_STYLES as Xa, FlagName as Xc, UPLOAD_ACCEPT_ALL as Xi, ANIMATION_DOC_VERSION as Xn, DelayStepSchema as Xo, gravityOf as Xr, SequenceDefaultsSchema as Xs, CREDITS_GAP as Xt, sceneText as Y, DEFAULT_SCENE_TITLE_MS as Ya, DurationMs as Yc, UPLOAD_ACCEPT as Yi, ANIMATION_DOC_FORMAT as Yn, ChoiceStepSchema as Yo, emitterCapacity as Yr, ImageMotionSchema as Ys, CREDITS_FADE as Yt, sceneWrittenLocked as Z, DEFAULT_TEXT_SPEED as Za, FlagValue as Zc, UPLOAD_MAX_BYTES as Zi, ANIMATION_PROFILES as Zn, EXPR_CHANGES as Zo, ikConstraintsOf as Zr, SequenceIdSchema as Zs, CREDITS_LEVELS as Zt, addSceneMarker as _, StringEntrySchema as _a, PORTRAIT_POSITIONS as _c, isDarkColor as _i, hasErrors as _n, CharacterHeadSchema as _o, AnimParamSchema as _r, TransitionStepSchema as _s, SCENE_FADE_CURVES as _t, sceneTextDone as a, collectAssetRoles as aa, TONE_MOODS as ac, DEFAULT_FLICKER_SPEED as ai, StringKey as al, stageReference as an, TAG_BACKGROUND_PRESETS as ao, AnimCurveSchema as ar, LeaveStepSchema as as, setSceneWritten as at, applyEndTransition as b, findMissingTranslations as ba, PortraitAnimationSchema as bc, previewBase as bi, SchemaVersionError as bn, LOOKS as bo, AnimSkinSchema as br, LINE_ENTRANCES as bs, SCENE_MOVES as bt, CROSS_FADE_MS as c, isAssetPrefix as ca, DEFAULT_PORTRAIT_SETTINGS as cc, LightColorSchema as ci, autoplayBlockAt as cn, TEXT_SPEEDS as co, AnimFrameKeySchema as cr, NarrationStepSchema as cs, setTransformKey as ct, SCENE_ITEM_LENGTH as d, nameKey as da, LinePortraitSchema as dc, POINT_DEFAULTS as di, referencedCharacters as dn, TextSpeedSchema as do, AnimKeyframeSchema as dr, SetStepSchema as ds, splitItem as dt, assetIdOfRef as ea, BG_STYLES as ec, partDepth as ei, LangCode as el, insertCreditsMark as en, SCENE_CARD_MIN_MS as eo, ANIM_TRACKS as er, ExprChangeSchema as es, setItem as et, SCENE_SIZES as f, parseAssetOriginRequest as fa, MAX_DIM_EXTRA as fc, SUN_DEFAULTS as fi, renameCharacterRefs as fn, TextStyleSchema as fo, AnimLoopSchema as fr, StepSchema as fs, stepSceneMarker as ft, addSceneLanguage as g, sniffUploadType as ga, PORTRAIT_PICTURES as gc, isColor as gi, eventResultFlag as gn, CharacterFitSchema as go, AnimNodeTracksSchema as gr, TransitionModeSchema as gs, SCENE_DOC_VERSION as gt, addItem as h, snapImageWidth as ha, PORTRAIT_LAYERS as hc, hexRgb as hi, deriveContract as hn, resolveNameTag as ho, AnimNodeSchema as hr, TransitionChannelSchema as hs, SCENE_DOC_FORMAT as ht, readSceneReply as i, cleanFileName as ia, StageOpSchema as ic, DEFAULT_AMBIENT as ii, Slot as il, sequenceItemReference as in, StorySettingsSchema as io, AnimConstraintSchema as ir, HoldEndStepSchema as is, setSceneText as it, moveTrack as j, SceneSchema as ja, showsStage as jc, spriteFrame as ji, applyCharacterChanges as jn, mergeCharacters as jo, DEFAULT_JUMP as jr, TextPositionSchema as js, SceneRevealSchema as jt, moveItem as k, MAX_REQUESTED_FILES as ka, resolvePortraitSettings as kc, slicedSheet as ki, FlagRegistrySchema as kn, headOf as ko, CAMERA_PARAM as kr, TEXT_ALIGNMENTS as ks, SceneLoopSchema as kt, SCENE_EASES as l, isAssetRole as la, FACE_SIDES as lc, MAX_INTENSITY as li, resolveSceneReset as ln, TEXT_SPEED_CPS as lo, AnimFrameMotionSchema as lr, PlaySceneStepSchema as ls, setTransformMotion as lt, SCENE_TRANSITION_PRESETS as m, renameAssetRefs as ma, PORTRAIT_IF_TAKEN as mc, colorToNumber as mi, branchingEventSteps as mn, resolveBoxStyle as mo, AnimMeshSchema as mr, TRANSITION_MODES as ms, transformKeyTimes as mt, applySceneReply as n, assetRefOf as na, BRIGHTNESS_MIN as nc, partRef as ni, SCHEMA_VERSION as nl, describeType as nn, SceneResetSchema as no, AnimBlendSchema as nr, ForkStepSchema as ns, setNamePlate as nt, sceneTextRefs as o, forEachAssetRef as oa, ToneMood as oc, LIGHT_DEFAULTS as oi, Unit as ol, stepReference as on, TAG_BORDER_PRESETS as oo, AnimDeformKeySchema as or, LineStepSchema as os, setTrackFlag as ot, SCENE_TEXT_PRESETS as p, parseByteRange as pa, PORTRAIT_ANIMATIONS as pc, SunSchema as pi, standInCharacters as pn, cpsOf as po, AnimMeshBindSchema as pr, TRANSITION_CHANNELS as ps, transformAnimated as pt, sceneItemTypeFor as q, DEFAULT_SCENE_START as qa, AssetRef as qc, ROLE_MEDIA as qi, legacyFrameAnimation as qn, AutoplayStartStepSchema as qo, constraintNodes as qr, ImageFitSchema as qs, revealUnit as qt, buildSceneRequest as r, assetSlugFromName as ra, BgStyleSchema as rc, AmbientSchema as ri, SLOTS as rl, sequenceDraftJsonSchema as rn, SceneStartSchema as ro, AnimClipSchema as rr, GotoStepSchema as rs, setSceneFormat as rt, sceneTextsToTranslate as s, formatAssetOriginRequest as sa, DEFAULT_PORTRAIT_POSITION as sc, LIGHT_KINDS as si, hasControlChar as sl, storyDraftJsonSchema as sn, TEXT_PRESETS as so, AnimEasingSchema as sr, MarkStepSchema as ss, setTransformEase as st, SCENE_MAX_PART_CHARS as t, assetNameFromFile as ta, BRIGHTNESS_MAX as tc, partIdOf as ti, Pos as tl, parseCredits as tn, SCENE_STARTS as to, AnimBehaviorSchema as tr, ForkRouteSchema as ts, setItemDisabled as tt, SCENE_FPS as u, looseNameKey as ua, FaceSideSchema as uc, MAX_LIGHTS as ui, sceneResetOps as un, TEXT_STYLES as uo, AnimIkConstraintSchema as ur, SequenceStepSchema as us, setTransformRest as ut, addTextPreset as v, StringTableSchema as va, PORTRAIT_SHOWS as vc, normalizeHex as vi, validateStory as vn, CharacterSchema as vo, AnimPathConstraintSchema as vr, DEFAULT_LINE_PRESENTATION as vs, SCENE_ITEM_TRACK as vt, crossFade as w, translationEntry as wa, PortraitSettingsSchema as wc, GraphicAppearanceSchema as wi, StoryDocumentSchema as wn, characterFullName as wo, AnimStateSchema as wr, NARRATION_MODES as ws, SceneCreditsSchema as wt, applyTransitionPreset as x, findStaleTranslations as xa, PortraitIfTakenSchema as xc, previewGlowStops as xi, migrateStoryDocument as xn, LooksSchema as xo, AnimSpriteFrameSchema as xr, LINE_MODES as xs, SCENE_SLIDE_DIRS as xt, addTrack as y, extractMarkupTags as ya, PORTRAIT_TONES as yc, numberToColor as yi, STORY_MIGRATIONS as yn, DEFAULT_HEAD as yo, AnimRangeSchema as yr, DEFAULT_NARRATION_PRESENTATION as ys, SCENE_LOOPS as yt, removeItem as z, BACKGROUND_PRESETS as za, resolveEffect as zc, ASSET_ROLES as zi, LayerClipboardSchema as zn, transitionLength as zo, PARTICLE_FORMS as zr, DEFAULT_AUTOPLAY_DELAY_MS as zs, newSceneDoc as zt };
