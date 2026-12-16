import { Ai as spriteCell, Dr as BONE_ROLES, Gr as animationProfile, Jr as defaultBoneColor, Kr as behaviorParam, Mi as spriteFrameRect, Pi as spriteStartOffset, Qn as ANIM_BLEND_MODES, Qr as jumpHeightOf, Rn as KeyClipboardSchema, Xr as gravityOf, Yr as emitterCapacity, Zr as ikConstraintsOf, bi as previewBase, ji as spriteFrame, mi as colorToNumber, ni as partRef, oi as LIGHT_DEFAULTS, qr as constraintNodes, ti as partIdOf, xi as previewGlowStops, yi as numberToColor, zn as LayerClipboardSchema } from "../shared/src.js";
//#region ../animation/src/matrix.ts
var IDENTITY = [
	1,
	0,
	0,
	1,
	0,
	0
];
/** `multiply(p, c)` applies `c` first, then `p`: a child's matrix inside its parent's. */
function multiply(p, c) {
	return [
		p[0] * c[0] + p[2] * c[1],
		p[1] * c[0] + p[3] * c[1],
		p[0] * c[2] + p[2] * c[3],
		p[1] * c[2] + p[3] * c[3],
		p[0] * c[4] + p[2] * c[5] + p[4],
		p[1] * c[4] + p[3] * c[5] + p[5]
	];
}
var RAD$3 = Math.PI / 180;
/** Place, then turn, then shear along x, then scale: the pivot of a node sits at (x, y) in its parent's space. */
function composeLocal(x, y, rotationDeg, skewDeg, scaleX, scaleY) {
	const cos = Math.cos(rotationDeg * RAD$3);
	const sin = Math.sin(rotationDeg * RAD$3);
	const k = Math.tan(skewDeg * RAD$3);
	return [
		cos * scaleX,
		sin * scaleX,
		(cos * k - sin) * scaleY,
		(sin * k + cos) * scaleY,
		x,
		y
	];
}
function applyToPoint(m, px, py) {
	return [m[0] * px + m[2] * py + m[4], m[1] * px + m[3] * py + m[5]];
}
/** The transform that undoes `m`, or `null` when `m` squashes the plane flat (a scale of 0). */
function invert(m) {
	const det = m[0] * m[3] - m[1] * m[2];
	if (Math.abs(det) < 1e-12) return null;
	const a = m[3] / det;
	const b = -m[1] / det;
	const c = -m[2] / det;
	const d = m[0] / det;
	return [
		a,
		b,
		c,
		d,
		-(a * m[4] + c * m[5]),
		-(b * m[4] + d * m[5])
	];
}
//#endregion
//#region ../animation/src/easing.ts
/** A bounce out: reaches 1 and bounces three times, each lower (a dropped ball). */
function bounceOut(k) {
	const n = 7.5625;
	const d = 2.75;
	if (k < 1 / d) return n * k * k;
	if (k < 2 / d) return n * (k -= 1.5 / d) * k + .75;
	if (k < 2.5 / d) return n * (k -= 2.25 / d) * k + .9375;
	return n * (k -= 2.625 / d) * k + .984375;
}
/**
* Easing curves: they take 0 to 1 and give 0 at 0 and 1 at 1. `hold` stays at 0 until the segment ends. `back` and
* `elastic` go past 1 on the way (an overshoot); `bounce` stays within. These are exact formulas, the same in every
* runtime (those of easings.net: easeOutBack, easeOutBounce, easeOutElastic).
*/
var EASE = {
	linear: (k) => k,
	in: (k) => k * k * k,
	out: (k) => 1 - (1 - k) ** 3,
	inOut: (k) => k < .5 ? 4 * k * k * k : 1 - (-2 * k + 2) ** 3 / 2,
	hold: () => 0,
	back: (k) => {
		return 1 + 2.70158 * (k - 1) ** 3 + 1.70158 * (k - 1) ** 2;
	},
	bounce: bounceOut,
	elastic: (k) => k <= 0 ? 0 : k >= 1 ? 1 : 2 ** (-10 * k) * Math.sin((k * 10 - .75) * (2 * Math.PI / 3)) + 1
};
/**
* A cubic-bezier curve as CSS has it (from 0, 0 to 1, 1 through the two handles): the share eased at `k`. x is solved
* for k by Newton's method with bisection to fall back on, to well under a thousandth.
*/
function bezierAt(curve, k) {
	const [x1, y1, x2, y2] = curve;
	if (k <= 0) return 0;
	if (k >= 1) return 1;
	const at = (a, b, s) => 3 * a * s * (1 - s) ** 2 + 3 * b * s * s * (1 - s) + s * s * s;
	const slope = (a, b, s) => 3 * a * (1 - s) ** 2 + 6 * (b - a) * s * (1 - s) + 3 * (1 - b) * s * s;
	let s = k;
	for (let i = 0; i < 8; i++) {
		const dx = at(x1, x2, s) - k;
		if (Math.abs(dx) < 1e-6) return at(y1, y2, s);
		const d = slope(x1, x2, s);
		if (Math.abs(d) < 1e-6) break;
		s -= dx / d;
	}
	let lo = 0;
	let hi = 1;
	s = k;
	for (let i = 0; i < 40; i++) {
		const x = at(x1, x2, s);
		if (Math.abs(x - k) < 1e-6) break;
		if (x < k) lo = s;
		else hi = s;
		s = (lo + hi) / 2;
	}
	return at(y1, y2, s);
}
/** How a segment that starts at this key eases at `k` (0 to 1): its custom curve, else its named easing. */
function easeOf(key, k) {
	if (key.curve) return bezierAt(key.curve, k);
	return (EASE[key.ease ?? "linear"] ?? EASE.linear)(k);
}
/**
* The value of one track at `t` ms. Before the first keyframe and after the last the value holds; in between it eases
* from one keyframe to the next with the easing of the keyframe the segment starts at. Frames may be unsorted. No
* keyframes gives `undefined`: the track does nothing.
*/
function sampleTrack(frames, t) {
	if (!frames || frames.length === 0) return void 0;
	const sorted = frames.every((f, i) => i === 0 || f.t >= frames[i - 1].t) ? frames : [...frames].sort((a, b) => a.t - b.t);
	const first = sorted[0];
	const last = sorted[sorted.length - 1];
	if (t <= first.t) return first.value;
	if (t >= last.t) return last.value;
	let i = 1;
	while (sorted[i].t < t) i++;
	const from = sorted[i - 1];
	const to = sorted[i];
	const span = to.t - from.t;
	if (span <= 0) return to.value;
	const k = easeOf(from, (t - from.t) / span);
	return from.value + (to.value - from.value) * k;
}
/**
* A color track at `t` (its keys hold colors as `0xrrggbb`): blended channel by channel, eased as a number track is.
* Undefined with no keys.
*/
function sampleColorTrack(frames, t) {
	if (!frames || frames.length === 0) return void 0;
	const sorted = frames.every((f, i) => i === 0 || f.t >= frames[i - 1].t) ? frames : [...frames].sort((a, b) => a.t - b.t);
	const first = sorted[0];
	const last = sorted[sorted.length - 1];
	if (t <= first.t) return first.value;
	if (t >= last.t) return last.value;
	let i = 1;
	while (sorted[i].t < t) i++;
	const from = sorted[i - 1];
	const to = sorted[i];
	const span = to.t - from.t;
	if (span <= 0) return to.value;
	const k = easeOf(from, (t - from.t) / span);
	let out = 0;
	for (const shift of [
		16,
		8,
		0
	]) {
		const a = from.value >> shift & 255;
		const b = to.value >> shift & 255;
		out |= Math.max(0, Math.min(255, Math.round(a + (b - a) * k))) << shift;
	}
	return out >>> 0;
}
//#endregion
//#region ../animation/src/clipTime.ts
/** Where in a clip of `length` ms the animation is, `t` ms after it started playing. */
function clipTime(loop, length, t) {
	if (!(length > 0) || t <= 0) return 0;
	switch (loop) {
		case "loop": return t % length;
		case "ping-pong": {
			const m = t % (2 * length);
			return m <= length ? m : 2 * length - m;
		}
		case "once":
		case "hold": return Math.min(t, length);
	}
}
/**
* Where in a clip the animation is, `t` ms after it started, when it plays `repeat` times (Infinity: forever) whatever
* its own loop says: round and round (a ping-pong clip there and back, each way counting once), then it holds where the
* last time ended. Without `repeat`, as the clip's loop says (`clipTime`).
*/
function playTime(loop, length, t, repeat) {
	if (repeat === void 0) return clipTime(loop, length, t);
	if (!(length > 0) || t <= 0) return 0;
	const mode = loop === "ping-pong" ? "ping-pong" : "loop";
	if (t < repeat * length) return clipTime(mode, length, t);
	return mode === "ping-pong" && repeat % 2 === 0 ? 0 : length;
}
/**
* The index in a clip's frames with these durations, `t` ms into the clip (already looped by the clip): laid end to end
* from 0, the last one held after they run out, so a clip longer than its frames rests on the last.
*/
function clipFrameIndex(durations, t) {
	let acc = 0;
	for (let i = 0; i < durations.length; i++) {
		acc += durations[i];
		if (t < acc) return i;
	}
	return Math.max(0, durations.length - 1);
}
/** The index in a list of frames with these durations, `t` ms after the sprite started. */
function spriteFrameIndex(durations, playback, t) {
	const total = durations.reduce((sum, d) => sum + d, 0);
	if (durations.length === 0 || !(total > 0)) return 0;
	const local = clipTime(playback === "once" ? "hold" : playback, total, t);
	let acc = 0;
	for (let i = 0; i < durations.length; i++) {
		acc += durations[i];
		if (local < acc) return i;
	}
	return durations.length - 1;
}
//#endregion
//#region ../animation/src/hierarchy.ts
/**
* The nodes in painter order: a parent, then its children in the order the document lists them, depth first. A
* document that passed `AnimationDocSchema` has no missing parent and no loop; anything else is left out.
*/
function buildHierarchy(doc) {
	const children = /* @__PURE__ */ new Map();
	const ids = new Set(doc.nodes.map((n) => n.id));
	for (const node of doc.nodes) {
		const key = node.parent !== void 0 && ids.has(node.parent) ? node.parent : void 0;
		const list = children.get(key);
		if (list) list.push(node);
		else children.set(key, [node]);
	}
	const out = [];
	const seen = /* @__PURE__ */ new Set();
	const visit = (node, parent, swayDepth) => {
		if (seen.has(node.id)) return;
		seen.add(node.id);
		const index = out.length;
		out.push({
			node,
			parent,
			swayDepth
		});
		const own = node.behaviors?.some((b) => b.type === "sway") ? 1 : 0;
		for (const child of children.get(node.id) ?? []) visit(child, index, swayDepth + own);
	};
	for (const root of children.get(void 0) ?? []) visit(root, -1, 0);
	return out;
}
var cache$1 = /* @__PURE__ */ new WeakMap();
/** `buildHierarchy`, kept per document object. Do not edit a document in place after sampling it. */
/** The layers that have the flag, or sit inside a group that has it: what a lock or a hide on a group reaches. */
function flaggedIds(doc, flag) {
	const out = /* @__PURE__ */ new Set();
	const entries = hierarchyOf(doc);
	entries.forEach((entry, i) => {
		if (entry.node[flag] || entry.parent >= 0 && out.has(entries[entry.parent].node.id)) out.add(entries[i].node.id);
	});
	return out;
}
function hierarchyOf(doc) {
	let h = cache$1.get(doc);
	if (!h) {
		h = buildHierarchy(doc);
		cache$1.set(doc, h);
	}
	return h;
}
//#endregion
//#region ../animation/src/blend.ts
/**
* Blend modes (plan 035, "Effects"): how a layer mixes with what is drawn under it. A Blend track keys a mode by its
* place in `ANIM_BLEND_MODES`, held until the next key.
*/
/** The layers that take a blend: pictures, sprites, groups, nested animations and emitters. */
var blendable = (node) => node?.type === "image" || node?.type === "shape" || node?.type === "emitter" || node?.type === "sprite" || node?.type === "group" || node?.type === "instance";
/** A mode as a Blend key's value (its place in `ANIM_BLEND_MODES`). */
var blendValue = (mode) => Math.max(0, ANIM_BLEND_MODES.indexOf(mode ?? "normal"));
/** A Blend key's value as a mode: the nearest place, anything out of range Normal. */
function blendModeOf(value) {
	if (value === void 0 || !Number.isFinite(value)) return "normal";
	return ANIM_BLEND_MODES[Math.round(value)] ?? "normal";
}
/** The layer's blend at rest (left out: Normal). */
var restBlend = (node) => ("blend" in node ? node.blend : void 0) ?? "normal";
/** Canvas2D's `globalCompositeOperation` for a mode. */
function compositeOf(mode) {
	switch (mode) {
		case "add": return "lighter";
		case "normal":
		case void 0: return "source-over";
		default: return mode;
	}
}
/** The layer is a mask for the other layers in its group (`mask`; only inside a group). */
var isMask = (node, parent) => parent >= 0 && !!node && "mask" in node && node.mask === true;
/** The groups (places in `hierarchyOf`) holding a mask. */
function maskedGroups(hierarchy) {
	const out = /* @__PURE__ */ new Set();
	hierarchy.forEach(({ node, parent }) => {
		if (isMask(node, parent)) out.add(parent);
	});
	return out;
}
/** The mask the layer at `j` is, or is inside (its place in `hierarchyOf`); -1 when it is part of none. */
function maskPartOf(hierarchy, j) {
	for (let at = j; at >= 0; at = hierarchy[at].parent) if (isMask(hierarchy[at].node, hierarchy[at].parent)) return at;
	return -1;
}
//#endregion
//#region ../animation/src/drawOrder.ts
var isStackLayer = (node) => node.type === "group" || node.type === "image" || node.type === "shape" || node.type === "sprite" || node.type === "instance" || node.type === "emitter";
/** Bones and anchors are transparent to the stack. Groups and drawable parents keep their
* descendants together so masks, blending and effects can still composite a whole subtree. */
function buildStack(doc) {
	const entries = hierarchyOf(doc);
	const parents = [];
	const scopes = /* @__PURE__ */ new Map();
	const layers = /* @__PURE__ */ new Set();
	const masked = /* @__PURE__ */ new Set();
	entries.forEach(({ node, parent }, i) => {
		const stackLayer = isStackLayer(node);
		if (masked.has(parent) || isMask(node, parent)) masked.add(i);
		else if (stackLayer) layers.add(i);
		const scope = parent < 0 || isStackLayer(entries[parent].node) ? parent : parents[parent];
		parents.push(scope);
		const list = scopes.get(scope);
		if (list) list.push(i);
		else scopes.set(scope, [i]);
	});
	const rank = (i) => entries[i].node.drawRank;
	const rankedScopes = /* @__PURE__ */ new Map();
	for (const [scope, list] of scopes) {
		const ranked = list.filter((i) => layers.has(i) && rank(i) !== void 0);
		if (ranked.length < 2) continue;
		ranked.sort((a, b) => rank(a) - rank(b));
		let next = 0;
		rankedScopes.set(scope, list.map((i) => layers.has(i) && rank(i) !== void 0 ? ranked[next++] : i));
	}
	return {
		entries,
		parents,
		scopes,
		layers,
		rankedScopes
	};
}
var cache = /* @__PURE__ */ new WeakMap();
function stackOf(doc) {
	let stack = cache.get(doc);
	if (!stack) {
		stack = buildStack(doc);
		cache.set(doc, stack);
	}
	return stack;
}
/** Apply an explicit setup order to the painter list while retaining legacy sibling keys
* in scopes that still follow the hierarchy. In a custom scope, keys offset the setup stack. */
function applyDrawRanks(doc, legacy, pose) {
	if (!doc.nodes.some((node) => node.drawRank !== void 0)) return legacy;
	const { entries, parents, scopes, layers, rankedScopes } = stackOf(doc);
	if (!rankedScopes.size) return legacy;
	const keyed = pose.some((p) => p?.order);
	let base = scopes;
	if (keyed) {
		base = /* @__PURE__ */ new Map();
		for (const i of legacy) {
			const scope = parents[i];
			const list = base.get(scope);
			if (list) list.push(i);
			else base.set(scope, [i]);
		}
	}
	const out = [];
	function visit(scope) {
		const ranked = rankedScopes.get(scope);
		let list = ranked ?? base.get(scope) ?? [];
		if (ranked && keyed) {
			const sorted = ranked.filter((i) => layers.has(i)).map((i, place) => {
				let offset = 0;
				for (let at = i; at !== scope; at = entries[at].parent) offset += pose[at]?.order ?? 0;
				return {
					i,
					key: place + offset + .5 * Math.sign(offset)
				};
			}).sort((a, b) => a.key - b.key);
			let next = 0;
			list = ranked.map((i) => layers.has(i) ? sorted[next++].i : i);
		}
		for (const i of list) {
			out.push(i);
			visit(i);
		}
	}
	visit(-1);
	return out;
}
/** Draw order panel rows, with the last-painted layers first. */
function drawStackRows(doc) {
	const { entries, parents, scopes, layers, rankedScopes } = stackOf(doc);
	const rows = [];
	function visit(scope, depth) {
		const list = rankedScopes.get(scope) ?? scopes.get(scope) ?? [];
		for (let at = list.length - 1; at >= 0; at--) {
			const i = list[at];
			if (!layers.has(i)) continue;
			rows.push({
				node: entries[i].node,
				scope: parents[i],
				depth
			});
			visit(i, depth + 1);
		}
	}
	visit(-1, 0);
	return rows;
}
/** Reposition a layer in the front-to-back view without changing its transform hierarchy. */
function moveDrawLayer(doc, id, target, side) {
	return moveDrawLayers(doc, [id], target, side);
}
/** Place rows from one stack together, in their current relative order. */
function moveDrawLayers(doc, ids, target, side) {
	const selected = new Set(ids);
	if (!selected.size || selected.has(target)) return null;
	const rows = drawStackRows(doc);
	const destination = rows.find((row) => row.node.id === target);
	if (!destination) return null;
	const current = rows.filter((row) => row.scope === destination.scope).map((row) => row.node.id);
	const moving = current.filter((id) => selected.has(id));
	if (moving.length !== selected.size) return null;
	const next = current.filter((id) => !selected.has(id));
	next.splice(next.indexOf(target) + (side === "below" ? 1 : 0), 0, ...moving);
	if (next.every((key, i) => key === current[i])) return null;
	const ranks = new Map(next.reverse().map((key, i) => [key, i]));
	return {
		...doc,
		nodes: doc.nodes.map((node) => {
			const drawRank = ranks.get(node.id);
			return drawRank === void 0 || node.drawRank === drawRank ? node : {
				...node,
				drawRank
			};
		})
	};
}
//#endregion
//#region ../animation/src/tint.ts
/** `0xrrggbb` as 0 to 1 per channel. */
var rgbOf = (n) => [
	(n >> 16 & 255) / 255,
	(n >> 8 & 255) / 255,
	(n & 255) / 255
];
/** Two tints one over the other (left out: white, no change); white is left out. */
function mulTint(a, b) {
	if (!a) return b;
	if (!b) return a;
	const out = [
		a[0] * b[0],
		a[1] * b[1],
		a[2] * b[2]
	];
	return out[0] === 1 && out[1] === 1 && out[2] === 1 ? void 0 : out;
}
/**
* The flash of `inner` (a layer's own) with `outer`'s (a group it is in) laid over it, as one: filling by `a` then by
* `b` leaves `(1 - a)(1 - b)` of the colors, and the two flash colors in what is filled.
*/
function composeFlash(inner, outer) {
	if (!inner || inner[3] <= 0) return outer && outer[3] > 0 ? outer : void 0;
	if (!outer || outer[3] <= 0) return inner;
	const a = inner[3];
	const b = outer[3];
	const amount = 1 - (1 - a) * (1 - b);
	const mix = (i) => (inner[i] * a * (1 - b) + outer[i] * b) / amount;
	return [
		mix(0),
		mix(1),
		mix(2),
		amount
	];
}
/** A color as CSS `rgb()`. */
var cssRgb = (c) => `rgb(${Math.round(c[0] * 255)}, ${Math.round(c[1] * 255)}, ${Math.round(c[2] * 255)})`;
//#endregion
//#region ../animation/src/timeRate.ts
/**
* Time rate (plan 035, "Time rate"): a group's keyed `rate` is how fast the clock of everything inside it runs (1 normal,
* 0.1 slow motion, 0 frozen). That clock is the integral of the rate over the clock the group itself runs on, so a rate
* of 0.5 for a second is half a second of the contents' life, and scrubbing to any time gives the same answer. The group's
* own keys (its place, turn, fade) are on its parent's clock; its rate is keyed in the clip's own time.
*/
/** Steps used to integrate each piece between keys. */
var STEPS$2 = 16;
/** The rate keys of a group in a clip, when there are any. */
var rateKeys = (tracks, id) => {
	const keys = tracks?.[id]?.rate;
	return keys && keys.length > 0 ? keys : void 0;
};
/** The rate at clip time `t`: held before the first key and after the last. */
var rateAt = (keys, t) => Math.max(0, sampleTrack(keys, t) ?? 1);
/** The integral of the rate from 0 to `t` (0 <= t <= the last key), segment by segment. */
function integrate(keys, t) {
	const sorted = keys.every((k, i) => i === 0 || k.t >= keys[i - 1].t) ? keys : [...keys].sort((a, b) => a.t - b.t);
	let total = 0;
	let at = 0;
	const edges = [...sorted.map((k) => k.t).filter((k) => k > 0 && k < t), t];
	for (const edge of edges) {
		const span = edge - at;
		if (span > 0) {
			const h = span / STEPS$2;
			for (let i = 0; i < STEPS$2; i++) total += rateAt(sorted, at + (i + .5) * h) * h;
		}
		at = edge;
	}
	return total;
}
/**
* How many ms of life the contents of a group have had when its own clock reads `t` (ms since its clip started), in a
* clip of `length` ms that plays as `loop` says: a loop (and a ping-pong, whose time still runs on) adds up the same
* amount every time round, one that plays once goes on at the rate it ended on.
*/
function rateClock(keys, loop, length, t) {
	if (!(t > 0)) return 0;
	if (!(length > 0)) return t * rateAt(keys, 0);
	if (loop === "loop" || loop === "ping-pong") {
		const whole = Math.floor(t / length);
		const rest = t - whole * length;
		return (whole > 0 ? whole * integrate(keys, length) : 0) + integrate(keys, rest);
	}
	if (t <= length) return integrate(keys, t);
	return integrate(keys, length) + (t - length) * rateAt(keys, length);
}
/**
* The clock each node runs on, by place in `hierarchyOf`: the root clock `time` less what the groups above it have
* slowed or stopped. Null when no group in the clip has a rate (the usual case, and nothing to work out).
*/
function nodeClocks(doc, clipId, time) {
	const clip = clipId ? doc.clips?.find((c) => c.id === clipId) : void 0;
	if (!clip) return null;
	const hierarchy = hierarchyOf(doc);
	if (!hierarchy.some((e) => e.node.type === "group" && rateKeys(clip.tracks, e.node.id))) return null;
	const during = [];
	/** The clock the contents of each node run on (a group with a rate changes it). */
	const inside = [];
	hierarchy.forEach((entry, i) => {
		const at = entry.parent >= 0 ? inside[entry.parent] : time;
		during[i] = at;
		const keys = entry.node.type === "group" ? rateKeys(clip.tracks, entry.node.id) : void 0;
		inside[i] = keys ? rateClock(keys, clip.loop, clip.length, at) : at;
	});
	return during;
}
/**
* The clock of the contents of the groups above a node, as a function of the clip's time: null when none of them has a
* rate. Used for emitters, whose particles are born and live on that clock.
*/
function groupClockOf(doc, clipId, index) {
	const clip = clipId ? doc.clips?.find((c) => c.id === clipId) : void 0;
	if (!clip) return null;
	const hierarchy = hierarchyOf(doc);
	const chain = [];
	for (let at = hierarchy[index]?.parent ?? -1; at >= 0; at = hierarchy[at].parent) {
		const node = hierarchy[at].node;
		const keys = node.type === "group" ? rateKeys(clip.tracks, node.id) : void 0;
		if (keys) chain.unshift(keys);
	}
	if (!chain.length) return null;
	return (t) => chain.reduce((time, keys) => rateClock(keys, clip.loop, clip.length, time), t);
}
/**
* The clip time at which a clock (`groupClockOf`) read `value`: the first such moment up to `upTo`, or `upTo` when it
* has not got that far. The clock never runs backwards, so it is found by halving.
*/
function timeWhenClockRead(clock, value, upTo) {
	if (value <= 0) return 0;
	if (clock(upTo) <= value) return upTo;
	let lo = 0;
	let hi = upTo;
	for (let i = 0; i < 28; i++) {
		const mid = (lo + hi) / 2;
		if (clock(mid) >= value) hi = mid;
		else lo = mid;
	}
	return hi;
}
//#endregion
//#region ../animation/src/spritePlay.ts
/**
* A layer's spritesheet as it plays it: the asset's setup with the layer's own `sheet.animated` over its `animated`
* (a layer set to hold shows its start frame of a sheet that animates). Unchanged when the layer leaves it out.
*/
function layerSheet(node, sheet) {
	const animated = node.sheet?.animated;
	if (sheet?.slices) return sheet.animated === false ? sheet : {
		...sheet,
		animated: false
	};
	if (!sheet || animated === void 0 || sheet.animated !== false === animated) return sheet;
	return {
		...sheet,
		animated
	};
}
/** Whether a layer holds one cell of its sheet rather than playing it (its own setting, else the sheet's). */
function spriteHolds(node, sheet) {
	return !!node.sheet && (!!sheet?.slices || (node.sheet.animated ?? sheet?.animated) === false);
}
function spriteDefaultMode(node, sheet) {
	return node.framePlayback ?? node.sheet?.playback ?? sheet?.playback ?? node.playback;
}
function spriteMode(node, sheet, override) {
	return override?.playback ?? spriteDefaultMode(node, sheet);
}
function spriteRandomStart(node, sheet, override) {
	return override?.randomStart ?? node.randomStart ?? sheet?.randomStart ?? false;
}
/** Ping-pong follows the asset manager: neither endpoint is repeated. */
function sequenceLength(frames, mode) {
	return frames.reduce((sum, f) => sum + f.duration, 0) + (mode === "ping-pong" ? frames.slice(1, -1).reduce((sum, f) => sum + f.duration, 0) : 0);
}
function sequenceIndex(frames, mode, time) {
	if (!frames.length) return 0;
	const order = frames.map((_, i) => i);
	if (mode === "ping-pong") order.push(...order.slice(1, -1).reverse());
	const length = order.reduce((sum, i) => sum + frames[i].duration, 0);
	const wrapped = time % length;
	const at = mode === "once" ? Math.min(Math.max(0, time), length - 1e-6) : wrapped < 0 ? wrapped + length : wrapped;
	const epsilon = Number.EPSILON * Math.max(1, length, Math.abs(at)) * 8;
	let end = 0;
	for (const i of order) {
		end += frames[i].duration;
		if (at < end - epsilon) return i;
	}
	return order.at(-1);
}
var frameTweens = (frame) => !!frame.curve || !!frame.tween && frame.tween !== "hold";
/**
* How far a crossfade is at `k` (0 to 1 through a segment `length` ms long): over the whole segment, or with
* `crossfadeDuration` over its last part, so it is done as the next frame comes in. Shaped like the frame's tween.
*/
function crossfadeAt(owner, k, length) {
	const part = owner.crossfadeDuration ? Math.min(1, owner.crossfadeDuration / length) : 1;
	const at = Math.min(1, Math.max(0, (k - (1 - part)) / part));
	return frameTweens(owner) ? easeOf({
		ease: owner.tween,
		curve: owner.curve
	}, at) : at;
}
function sequenceSegment(frames, mode, time) {
	const index = sequenceIndex(frames, mode, time);
	const hold = {
		index,
		from: index,
		to: index,
		tween: null,
		fade: null
	};
	if (frames.length < 2) return hold;
	const order = frames.map((_, i) => i);
	if (mode === "ping-pong") order.push(...order.slice(1, -1).reverse());
	const length = order.reduce((sum, i) => sum + frames[i].duration, 0);
	const wrapped = time % length;
	const at = mode === "once" ? Math.min(Math.max(0, time), length - 1e-6) : wrapped < 0 ? wrapped + length : wrapped;
	let start = 0;
	let leg = order.length - 1;
	for (let n = 0; n < order.length; n++) {
		const end = start + frames[order[n]].duration;
		if (order[n] === index && at < end + 1e-9) {
			leg = n;
			break;
		}
		start = end;
	}
	const next = leg + 1 < order.length ? order[leg + 1] : mode === "once" ? index : order[0];
	if (next === index) return hold;
	const raw = Math.min(1, Math.max(0, (at - start) / frames[index].duration));
	const forward = mode !== "ping-pong" || next > index;
	const from = forward ? index : next;
	const to = forward ? next : index;
	const k = forward ? raw : 1 - raw;
	const owner = frames[from];
	return {
		index,
		from,
		to,
		tween: frameTweens(owner) ? easeOf({
			ease: owner.tween,
			curve: owner.curve
		}, k) : null,
		fade: owner.crossfade ? crossfadeAt(owner, k, frames[index].duration) : null
	};
}
/**
* The Frame key a Sprite layer follows at `local` ms of its clip (plan 035, "Frame keys"): the last at or before it,
* leaving out keys before `from` (where its clip bar, or its Start, began: a bar that comes in later restarts the
* layer, and only the keys inside it take over). `undefined`: no key yet, so the layer plays as it does with none.
*/
function frameKeyAt(keys, local, from = 0) {
	let found;
	for (const k of keys ?? []) if (k.t >= from - .05 && k.t <= local + 1e-6 && (!found || k.t >= found.t)) found = k;
	return found;
}
/** When frame `index` of a frame list begins, from the list's start (on Ping-pong's way out). */
function frameStart(frames, index) {
	let at = 0;
	for (let i = 0; i < index && i < frames.length; i++) at += frames[i].duration;
	return at;
}
/**
* Where a frame list is `since` ms after a Frame key: a held frame (no tween, no crossfade) without `play`; with it,
* the list played on from that frame as if it had started there. A frame past the last is the last.
*/
function keyedSegment(frames, mode, key, since) {
	const index = Math.max(0, Math.min(key.frame, frames.length - 1));
	if (!key.play || frames.length < 2) return {
		index,
		from: index,
		to: index,
		tween: null,
		fade: null
	};
	return sequenceSegment(frames, mode, frameStart(frames, index) + Math.max(0, since));
}
/**
* The cell of a spritesheet a Frame key shows, for a renderer that reads the sheet itself (the pose did not know it):
* `frame` cells after the sheet's first, held, or played on from there `since` ms after the key at the sheet's speed
* (a sheet that otherwise holds too).
*/
function keyedSheetCell(sheet, frame, since) {
	if (sheet.slices) return Math.max(0, Math.min(Math.floor(frame), sheet.slices.length - 1));
	const n = Math.max(1, sheet.frameCount);
	const from = Math.max(0, Math.min(frame, n - 1));
	if (since === void 0 || n < 2) return sheet.firstFrame + from;
	const step = from + Math.floor(Math.max(0, since) * sheet.fps / 1e3 + 1e-9);
	if (sheet.playback === "once") return sheet.firstFrame + Math.min(step, n - 1);
	if (sheet.playback === "ping-pong") {
		const at = step % (2 * n - 2);
		return sheet.firstFrame + (at < n ? at : 2 * n - 2 - at);
	}
	return sheet.firstFrame + step % n;
}
/**
* The frames a Sprite plays: its clip's, else its own list, else its spritesheet's cells at the sheet's speed (one
* cell, the offset's, for a still sheet unless `allCells`: Frame keys pick any of its cells).
*/
function spriteSequence(node, authored, sheet, override, allCells = false) {
	if (authored?.length === 0) return [];
	const frames = authored ?? (node.sheet ? null : node.frames);
	if (frames?.length) return frames.map((f) => ({
		...f,
		...override?.fps ? { duration: 1e3 / override.fps } : {}
	}));
	if (!node.sheet || !sheet) return null;
	if (sheet.slices) {
		const count = sheet.slices.length;
		if (!allCells) {
			const offset = override?.offset ?? node.frameOffset ?? node.sheet.offset ?? sheet.firstFrame;
			return [{
				src: node.sheet.src,
				cell: Math.max(0, Math.min(count - 1, offset)),
				duration: 1e3
			}];
		}
		return sheet.slices.map((_, cell) => ({
			src: node.sheet.src,
			cell,
			duration: 1e3 / sheet.fps
		}));
	}
	if (sheet.animated === false && !allCells) {
		const offset = (override?.offset ?? node.frameOffset ?? node.sheet.offset ?? 0) % Math.max(1, sheet.frameCount);
		return [{
			src: node.sheet.src,
			cell: sheet.firstFrame + offset,
			duration: 1e3
		}];
	}
	const fps = override?.fps ?? node.sheet.fps ?? sheet.fps;
	return Array.from({ length: sheet.frameCount }, (_, cell) => ({
		src: node.sheet.src,
		cell: sheet.firstFrame + cell,
		duration: 1e3 / fps
	}));
}
function spritePhase(node, frames, sheet, override) {
	const count = frames.length;
	if (!count) return 0;
	const offset = (override?.offset ?? node.frameOffset ?? node.sheet?.offset ?? 0) + spriteStartOffset({
		frameCount: count,
		randomStart: spriteRandomStart(node, sheet, override)
	}, node.id);
	const mode = spriteMode(node, sheet, override);
	const order = mode === "ping-pong" ? [...frames, ...frames.slice(1, -1).reverse()] : frames;
	const steps = mode === "once" ? Math.min(offset, order.length) : offset % order.length;
	return order.slice(0, steps).reduce((sum, f) => sum + f.duration, 0);
}
function spriteNaturalLength(node, frames, sheet, override) {
	if (!frames && spriteHolds(node, sheet)) return void 0;
	const sequence = spriteSequence(node, frames, sheet, override);
	return sequence ? sequenceLength(sequence, spriteMode(node, sheet, override)) : void 0;
}
function setSpriteLength(doc, clip, id, length) {
	const node = doc.nodes.find((n) => n.id === id);
	if (node?.type !== "sprite" || !doc.clips?.some((c) => c.id === clip) || length !== null && !Number.isFinite(length)) return null;
	const lengths = { ...node.spriteLengths };
	if (length === null) delete lengths[clip];
	else lengths[clip] = Math.min(36e5, Math.max(1, length));
	const { spriteLengths: _lengths, ...rest } = node;
	const next = Object.keys(lengths).length ? {
		...rest,
		spriteLengths: lengths
	} : rest;
	if (JSON.stringify(node) === JSON.stringify(next)) return null;
	return {
		...doc,
		nodes: doc.nodes.map((n) => n === node ? next : n)
	};
}
/** Where a Sprite starts playing in a clip (`null` or 0: at the clip's start). */
function setSpriteStart(doc, clip, id, start) {
	const node = doc.nodes.find((n) => n.id === id);
	if (node?.type !== "sprite" || !doc.clips?.some((c) => c.id === clip) || start !== null && !Number.isFinite(start)) return null;
	const starts = { ...node.spriteStarts };
	const at = start === null ? 0 : Math.min(36e5, Math.max(0, Math.round(start * 10) / 10));
	if (at === 0) delete starts[clip];
	else starts[clip] = at;
	const { spriteStarts: _starts, ...rest } = node;
	const next = Object.keys(starts).length ? {
		...rest,
		spriteStarts: starts
	} : rest;
	if (JSON.stringify(node) === JSON.stringify(next)) return null;
	return {
		...doc,
		nodes: doc.nodes.map((n) => n === node ? next : n)
	};
}
/** Changes one placement override in one clip, leaving Sprite defaults untouched. */
function setSpriteOverride(doc, clip, id, patch) {
	const node = doc.nodes.find((n) => n.id === id);
	if (node?.type !== "sprite" || !doc.clips?.some((c) => c.id === clip) || patch.fps !== void 0 && (!Number.isFinite(patch.fps) || patch.fps < .1 || patch.fps > 120) || patch.offset !== void 0 && (!Number.isInteger(patch.offset) || patch.offset < 0 || patch.offset > 4095)) return null;
	const value = {
		...node.spriteOverrides?.[clip],
		...patch
	};
	for (const key of Object.keys(value)) if (value[key] === void 0) delete value[key];
	const overrides = { ...node.spriteOverrides };
	if (Object.keys(value).length) overrides[clip] = value;
	else delete overrides[clip];
	const { spriteOverrides: _old, ...rest } = node;
	const next = Object.keys(overrides).length ? {
		...rest,
		spriteOverrides: overrides
	} : rest;
	return JSON.stringify(node) === JSON.stringify(next) ? null : {
		...doc,
		nodes: doc.nodes.map((n) => n === node ? next : n)
	};
}
/** Renderers can resolve an asset sheet's automatic end after its metadata has loaded. */
function resolveSpriteLifetimes(doc, pose, sheetOf) {
	const entries = hierarchyOf(doc);
	let changed = false;
	const out = [];
	entries.forEach(({ node, parent }, i) => {
		const p = pose[i];
		if (!p) return;
		let alpha = parent >= 0 && out[parent]?.alpha === 0 ? 0 : p.alpha;
		if (node.type === "sprite" && p.spriteTime !== void 0 && p.spriteLength === void 0) {
			const length = node.sheet ? spriteNaturalLength(node, void 0, layerSheet(node, sheetOf(node.sheet.src)), p.spriteOverride) : void 0;
			if (length !== void 0 && p.spriteTime >= length) alpha = 0;
		}
		if (alpha !== p.alpha) {
			changed = true;
			out.push({
				...p,
				alpha
			});
		} else out.push(p);
	});
	return changed ? out : pose;
}
//#endregion
//#region ../animation/src/clone.ts
/** A deep copy. A reactive proxy (the editor's document) makes structuredClone throw, so that case copies through JSON. */
function clone$1(value) {
	try {
		return structuredClone(value);
	} catch {
		return JSON.parse(JSON.stringify(value));
	}
}
//#endregion
//#region ../animation/src/parts.ts
/**
* Nested animations (plan 038): helpers for the animations kept inside an animation (`parts`) and for finding one by the
* path of part ids from the root.
*/
var PART_LIMIT_TRY = 1e3;
/** A part id (an `Id`) not used in `doc.parts`, from `wanted`. */
function uniquePartId(doc, wanted) {
	const base = wanted.trim().replace(/[^A-Za-z0-9_-]+/g, "-").replace(/^[^A-Za-z]+/, "").slice(0, 56).replace(/-+$/, "") || "animation";
	const used = new Set(Object.keys(doc.parts ?? {}));
	if (!used.has(base)) return base;
	for (let n = 2; n < PART_LIMIT_TRY; n++) if (!used.has(`${base}-${n}`)) return `${base}-${n}`;
	return `${base}-${used.size + 1}`;
}
/** The part a layer plays (a nested animation) or spawns as particles (an emitter of an animation), if any. */
function partPlayedBy(node) {
	return node.type === "instance" || node.type === "emitter" && node.particles === "animation" ? partIdOf(node.src ?? "") : null;
}
/** The ids of the parts of `doc` that a layer of `doc` plays, or spawns as particles (not the ones inside those). */
function partsInUse(doc) {
	const used = /* @__PURE__ */ new Set();
	for (const n of doc.nodes) {
		const id = partPlayedBy(n);
		if (id !== null) used.add(id);
	}
	return used;
}
/** `doc` without the parts nothing plays any more (and without `parts` when none are left). */
function pruneParts(doc, only) {
	if (!doc.parts) return doc;
	const used = partsInUse(doc);
	const candidates = new Set(only ?? Object.keys(doc.parts));
	const kept = Object.fromEntries(Object.entries(doc.parts).filter(([id]) => used.has(id) || !candidates.has(id)));
	const { parts: _parts, ...bare } = doc;
	return Object.keys(kept).length ? {
		...bare,
		parts: kept
	} : bare;
}
/** The animation kept inside `doc` as `part`. */
var partDoc = (doc, part) => doc.parts?.[part];
/** The animation at `path` (part ids from the root down): the root for an empty path, undefined when a part is missing. */
function docAt(root, path) {
	let at = root;
	for (const id of path) at = at?.parts?.[id];
	return at;
}
/** `root` with the animation at `path` replaced by `next` (the other parts and layers are shared, not copied). */
function withDocAt(root, path, next) {
	if (!path.length) return next;
	const [id, ...rest] = path;
	const part = root.parts?.[id];
	if (!part) return null;
	const inner = withDocAt(part, rest, next);
	return inner ? {
		...root,
		parts: {
			...root.parts,
			[id]: inner
		}
	} : null;
}
/** Gives the animation kept inside `doc` as `part` another id. */
function renamePart(doc, part, wanted) {
	if (!doc.parts?.[part]) return null;
	const id = uniquePartId({
		...doc,
		parts: Object.fromEntries(Object.entries(doc.parts).filter(([k]) => k !== part))
	}, wanted);
	if (id === part) return doc;
	const from = partRef(part);
	const nodes = doc.nodes.map((n) => n.type === "instance" && n.src === from ? {
		...n,
		src: partRef(id)
	} : n);
	const parts = Object.fromEntries(Object.entries(doc.parts).map(([k, v]) => [k === part ? id : k, v]));
	return {
		...doc,
		nodes,
		parts
	};
}
/** The animation an instance `src` plays: one kept inside `doc` when it is `part:<id>`, else what `library` has for it. */
function resolveAnimation(doc, src, library) {
	const id = partIdOf(src);
	return id !== null ? doc.parts?.[id] : library?.(src);
}
//#endregion
//#region ../animation/src/edit.ts
/**
* The edits an editor makes to an animation document. Each one takes a document and gives a new one (or `null` when
* the edit is not allowed), so an editor can keep the old document for undo and a cached hierarchy is never stale.
* The result is a document `AnimationDocSchema` accepts, apart from the limits on sizes and counts.
*/
var ID_PATTERN = /^[A-Za-z][A-Za-z0-9_-]{0,63}$/;
var isNodeId = (value) => ID_PATTERN.test(value);
/** A node id that no other node has: `arm`, then `arm-2`, `arm-3`. Anything that is not a valid id is made into one. */
function uniqueNodeId(doc, wanted) {
	const base = wanted.trim().replace(/[^A-Za-z0-9_-]+/g, "-").replace(/^[^A-Za-z]+/, "").slice(0, 56).replace(/-+$/, "") || "layer";
	const used = new Set(doc.nodes.map((n) => n.id));
	if (!used.has(base)) return base;
	let n = 2;
	while (used.has(`${base}-${n}`)) n++;
	return `${base}-${n}`;
}
/** Whether `id` is `of`, or sits somewhere inside it. */
function isInside(doc, id, of) {
	const byId = new Map(doc.nodes.map((n) => [n.id, n]));
	const seen = /* @__PURE__ */ new Set();
	for (let at = id; at !== void 0 && !seen.has(at);) {
		if (at === of) return true;
		seen.add(at);
		at = byId.get(at)?.parent;
	}
	return false;
}
/** `id` and everything inside it. */
function withDescendants(doc, id) {
	return doc.nodes.filter((n) => isInside(doc, n.id, id)).map((n) => n.id);
}
/** Adds a node as the last (front-most) one inside `parent`, or at the top level. */
function addNode(doc, node, parent) {
	if (!isNodeId(node.id) || doc.nodes.some((n) => n.id === node.id)) return null;
	if (parent !== void 0 && !doc.nodes.some((n) => n.id === parent)) return null;
	const next = { ...node };
	if (parent === void 0) delete next.parent;
	else next.parent = parent;
	return {
		...doc,
		nodes: [...doc.nodes, next]
	};
}
/** Gives a node another id, in every place that refers to it: its children and the tracks and frames of every clip. */
function renameNode(doc, id, to) {
	if (id === to) return doc;
	if (!isNodeId(to) || doc.nodes.some((n) => n.id === to) || !doc.nodes.some((n) => n.id === id)) return null;
	const next = {
		...doc,
		nodes: doc.nodes.map((n) => {
			if (n.id === id) return {
				...n,
				id: to
			};
			return n.parent === id ? {
				...n,
				parent: to
			} : n;
		})
	};
	if (doc.clips) next.clips = doc.clips.map((clip) => {
		const tracked = id in clip.tracks;
		const framed = !!clip.frames && id in clip.frames;
		if (!tracked && !framed) return clip;
		const rekey = (record) => Object.fromEntries(Object.entries(record).map(([k, v]) => [k === id ? to : k, v]));
		return {
			...clip,
			tracks: tracked ? rekey(clip.tracks) : clip.tracks,
			...framed ? { frames: rekey(clip.frames) } : {}
		};
	});
	if (doc.skins) next.skins = doc.skins.map((skin) => skin.rest && id in skin.rest ? {
		...skin,
		rest: Object.fromEntries(Object.entries(skin.rest).map(([k, v]) => [k === id ? to : k, v]))
	} : skin);
	if (doc.states) next.states = doc.states.map((s) => s.layers ? {
		...s,
		layers: s.layers.map((l) => ({
			...l,
			nodes: l.nodes.map((n) => n === id ? to : n)
		}))
	} : s);
	if (doc.constraints) next.constraints = doc.constraints.map((c) => c.type === "path" ? {
		...c,
		node: c.node === id ? to : c.node,
		path: c.path === id ? to : c.path
	} : {
		...c,
		bones: [c.bones[0] === id ? to : c.bones[0], c.bones[1] === id ? to : c.bones[1]],
		target: c.target === id ? to : c.target,
		...c.foot === id ? { foot: to } : {}
	});
	return next;
}
/** A skin without the rest changes and slot pictures of nodes that are gone. */
function skinWithout(skin, doc, gone) {
	const lostSlots = new Set(doc.nodes.flatMap((n) => gone.has(n.id) && n.type === "image" && n.slot ? [n.slot] : []));
	const { rest, pictures, ...bare } = skin;
	const rest2 = Object.fromEntries(Object.entries(rest ?? {}).filter(([id]) => !gone.has(id)));
	const pictures2 = Object.fromEntries(Object.entries(pictures ?? {}).filter(([s]) => !lostSlots.has(s)));
	return {
		...bare,
		...Object.keys(pictures2).length ? { pictures: pictures2 } : {},
		...Object.keys(rest2).length ? { rest: rest2 } : {}
	};
}
/** Takes nodes out, with everything inside them and their tracks and frames. Removing every node leaves an empty animation. */
function removeNodes(doc, ids) {
	const gone = new Set(ids.flatMap((id) => withDescendants(doc, id)));
	if (!gone.size) return null;
	const next = {
		...doc,
		nodes: doc.nodes.filter((n) => !gone.has(n.id))
	};
	if (doc.clips) next.clips = doc.clips.map((clip) => {
		const tracks = {};
		for (const [key, value] of Object.entries(clip.tracks)) if (!gone.has(key)) tracks[key] = value;
		if (!clip.frames) return {
			...clip,
			tracks
		};
		const { frames: all, ...rest } = clip;
		const frames = Object.fromEntries(Object.entries(all).filter(([key]) => !gone.has(key)));
		return Object.keys(frames).length ? {
			...rest,
			tracks,
			frames
		} : {
			...rest,
			tracks
		};
	});
	if (doc.skins) next.skins = doc.skins.map((skin) => skinWithout(skin, doc, gone));
	if (doc.states) next.states = doc.states.map((s) => {
		if (!s.layers) return s;
		const layers = s.layers.map((l) => ({
			...l,
			nodes: l.nodes.filter((n) => !gone.has(n))
		})).filter((l) => l.nodes.length);
		const { layers: _old, ...rest } = s;
		return layers.length ? {
			...s,
			layers
		} : rest;
	});
	if (doc.constraints) {
		const clean = doc.constraints.filter((c) => c.type === "path" ? !gone.has(c.node) && !gone.has(c.path) : !gone.has(c.bones[0]) && !gone.has(c.bones[1]) && !gone.has(c.target)).map((c) => {
			if (c.type !== "ik" || c.foot === void 0 || !gone.has(c.foot)) return c;
			const { foot: _foot, ...rest } = c;
			return rest;
		});
		if (clean.length) next.constraints = clean;
		else delete next.constraints;
	}
	const played = doc.nodes.flatMap((n) => gone.has(n.id) ? [partPlayedBy(n)] : []);
	return doc.parts && played.length ? pruneParts(next, played.filter((id) => id !== null)) : next;
}
/**
* Moves a node. With `before` it goes right in front of that node (behind it in the paint order), inside the same
* parent; otherwise it becomes the last child of `parent`, or of the top level when that is left out. Moving a node
* into itself or into something inside it is refused.
*/
function moveNode(doc, id, to) {
	const moving = doc.nodes.find((n) => n.id === id);
	if (!moving) return null;
	const anchor = to.before === void 0 ? void 0 : doc.nodes.find((n) => n.id === to.before);
	if (to.before !== void 0 && !anchor) return null;
	const parent = anchor ? anchor.parent : to.parent;
	if (parent !== void 0 && (!doc.nodes.some((n) => n.id === parent) || isInside(doc, parent, id))) return null;
	if (anchor && anchor.id === id) return doc;
	const moved = { ...moving };
	if (parent === void 0) delete moved.parent;
	else moved.parent = parent;
	const rest = doc.nodes.filter((n) => n.id !== id);
	const at = anchor ? rest.findIndex((n) => n.id === anchor.id) : rest.length;
	return {
		...doc,
		nodes: [
			...rest.slice(0, at),
			moved,
			...rest.slice(at)
		]
	};
}
/**
* Puts the chosen layers into a new group that sits where the first of them was. The group has no turn or scale of its
* own, so nothing moves. Layers inside another chosen layer come along with it. It needs layers that share a parent
* (their places on the stage mean the same thing there), and answers `null` when they do not.
*/
function groupNodes(doc, ids) {
	const chosen = new Set(ids);
	const top = doc.nodes.filter((n) => chosen.has(n.id) && !ids.some((other) => other !== n.id && isInside(doc, n.id, other)));
	const first = top[0];
	if (!first || top.some((n) => n.parent !== first.parent)) return null;
	const id = uniqueNodeId(doc, "group");
	const group = {
		id,
		type: "group"
	};
	if (first.parent !== void 0) group.parent = first.parent;
	const inside = new Set(top.map((n) => n.id));
	const nodes = [];
	for (const n of doc.nodes) {
		if (n.id === first.id) nodes.push(group);
		nodes.push(inside.has(n.id) ? {
			...n,
			parent: id
		} : n);
	}
	return {
		doc: {
			...doc,
			nodes
		},
		id
	};
}
/** Changes the rest values of a node. A field set to `undefined` is taken away. */
function patchNode(doc, id, patch) {
	if (!doc.nodes.some((n) => n.id === id)) return null;
	return {
		...doc,
		nodes: doc.nodes.map((n) => {
			if (n.id !== id) return n;
			const next = { ...n };
			for (const [key, value] of Object.entries(patch)) if (value === void 0) delete next[key];
			else next[key] = value;
			return next;
		})
	};
}
/**
* Points a picture node (an emitter's particles, a sprite layer's sheet) at another picture. Other kinds of node have no
* single picture, so they are left alone.
*/
function setImageSource(doc, id, src) {
	const node = doc.nodes.find((n) => n.id === id);
	if (!node || !src) return null;
	if (node.type === "sprite" && node.sheet) return {
		...doc,
		nodes: doc.nodes.map((n) => n.id === id && n.type === "sprite" && n.sheet ? {
			...n,
			sheet: {
				...n.sheet,
				src
			}
		} : n)
	};
	if (node.type !== "image" && node.type !== "emitter") return null;
	return {
		...doc,
		nodes: doc.nodes.map((n) => n.id === id ? {
			...n,
			src
		} : n)
	};
}
/**
* The patch that sets one rest value, leaving the field out when the value is the default (a place of 0, a turn of 0,
* a scale of 1), so documents stay small. `scaleY` has no default of its own: it follows `scale` until it is set.
*/
function restPatch(key, value) {
	const initial = key === "scale" ? 1 : 0;
	return { [key]: value === void 0 || key !== "scaleY" && value === initial ? void 0 : value };
}
/** Sets the frame rate the editor snaps to (`undefined`: back to the editor's own 30). Playback is by time, so it changes nothing in the animation. */
function setFps(doc, fps) {
	if (fps === void 0) {
		const rest = { ...doc };
		delete rest.fps;
		return rest;
	}
	if (!Number.isFinite(fps) || fps < 1 || fps > 240) return null;
	return {
		...doc,
		fps: Math.round(fps)
	};
}
/**
* The length and turn a bone gets from a drag on the stage, from where it starts to where the pointer is, when it goes
* inside a parent with this matrix: the drag is taken into the parent's own pixels, which is where `rotation` and
* `length` are measured (so a bone inside a turned or scaled group still points at the pointer).
*/
function boneFromDrag(parent, from, to) {
	const det = parent[0] * parent[3] - parent[1] * parent[2];
	if (Math.abs(det) < 1e-9) return null;
	const dx = to.x - from.x;
	const dy = to.y - from.y;
	const lx = (parent[3] * dx - parent[2] * dy) / det;
	const ly = (-parent[1] * dx + parent[0] * dy) / det;
	return {
		length: Math.max(1, Math.round(Math.hypot(lx, ly))),
		rotation: Math.round(Math.atan2(ly, lx) * 180 / Math.PI * 10) / 10
	};
}
/** The largest canvas side, as the format allows. */
var MAX_CANVAS = 1e5;
/**
* Gives the animation a new canvas size, keeping what is on it centered: every top-level layer (and so everything in
* it) and the ground line move by half the change. Keys add to the rest, so they move with it. Null when the size is
* the same or not a whole number from 1 to `MAX_CANVAS`.
*/
function resizeCanvas(doc, w, h) {
	const ok = (n) => Number.isInteger(n) && n >= 1 && n <= 1e5;
	if (!ok(w) || !ok(h) || w === doc.size.w && h === doc.size.h) return null;
	const dx = (w - doc.size.w) / 2;
	const dy = (h - doc.size.h) / 2;
	const round = (n) => Math.round(n * 1e3) / 1e3;
	return {
		...doc,
		size: {
			w,
			h
		},
		nodes: doc.nodes.map((n) => n.parent !== void 0 ? n : {
			...n,
			x: round((n.x ?? 0) + dx),
			y: round((n.y ?? 0) + dy)
		}),
		...doc.ground !== void 0 ? { ground: round(doc.ground + dy) } : {}
	};
}
//#endregion
//#region ../animation/src/path.ts
/** The spans of a path, in order (one fewer than its points, or as many with `closed`). */
function pathSpans(path) {
	const pts = path.points;
	const n = pts.length;
	const count = path.closed ? n : n - 1;
	const at = (i) => path.closed ? pts[(i % n + n) % n] : pts[Math.min(n - 1, Math.max(0, i))];
	const spans = [];
	for (let i = 0; i < count; i++) {
		const p0 = at(i - 1);
		const p1 = at(i);
		const p2 = at(i + 1);
		const p3 = at(i + 2);
		if (path.straight) {
			spans.push([
				p1,
				lerp$1(p1, p2, 1 / 3),
				lerp$1(p1, p2, 2 / 3),
				p2
			]);
			continue;
		}
		spans.push([
			p1,
			[p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6],
			[p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6],
			p2
		]);
	}
	return spans;
}
var lerp$1 = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
/** A point on a span at `t` (0 to 1). */
function onSpan(s, t) {
	const u = 1 - t;
	const a = u * u * u;
	const b = 3 * u * u * t;
	const c = 3 * u * t * t;
	const d = t * t * t;
	return [a * s[0][0] + b * s[1][0] + c * s[2][0] + d * s[3][0], a * s[0][1] + b * s[1][1] + c * s[2][1] + d * s[3][1]];
}
/** The way a span heads at `t`, not of length 1 (zero where two points sit on each other). */
function headingOn(s, t) {
	const u = 1 - t;
	const a = 3 * u * u;
	const b = 6 * u * t;
	const c = 3 * t * t;
	return [a * (s[1][0] - s[0][0]) + b * (s[2][0] - s[1][0]) + c * (s[3][0] - s[2][0]), a * (s[1][1] - s[0][1]) + b * (s[2][1] - s[1][1]) + c * (s[3][1] - s[2][1])];
}
/** Steps each span is measured in. */
var STEPS$1 = 24;
var measured = /* @__PURE__ */ new WeakMap();
function measure(path) {
	let m = measured.get(path);
	if (m) return m;
	const spans = pathSpans(path);
	const lengths = new Float64Array(spans.length * STEPS$1 + 1);
	let total = 0;
	let k = 1;
	for (const s of spans) {
		let prev = s[0];
		for (let j = 1; j <= STEPS$1; j++) {
			const p = onSpan(s, j / STEPS$1);
			total += Math.hypot(p[0] - prev[0], p[1] - prev[1]);
			lengths[k++] = total;
			prev = p;
		}
	}
	m = {
		spans,
		lengths,
		total
	};
	measured.set(path, m);
	return m;
}
/** The length of a path, in its own pixels. */
var pathLength = (path) => measure(path).total;
/**
* Where a share of the length is along a path, in its own pixels, and the way it heads there (in degrees, 0 to the
* right, as a layer's rotation counts). A closed path wraps round; an open one stops at its ends.
*/
function pointOnPath(path, progress) {
	const { spans, lengths, total } = measure(path);
	const want = (path.closed ? progress - Math.floor(progress) : Math.min(1, Math.max(0, progress))) * total;
	let lo = 0;
	let hi = lengths.length - 1;
	while (hi - lo > 1) {
		const mid = lo + hi >> 1;
		if (lengths[mid] <= want) lo = mid;
		else hi = mid;
	}
	const span = Math.min(spans.length - 1, Math.floor(lo / STEPS$1));
	const step = lengths[hi] - lengths[lo];
	const within = step > 0 ? (want - lengths[lo]) / step : 0;
	const t = Math.min(1, (lo - span * STEPS$1 + within) / STEPS$1);
	const s = spans[span];
	const [x, y] = onSpan(s, t);
	let [dx, dy] = headingOn(s, t);
	if (Math.hypot(dx, dy) < 1e-9) [dx, dy] = [s[3][0] - s[0][0], s[3][1] - s[0][1]];
	return {
		x,
		y,
		angle: Math.atan2(dy, dx) * 180 / Math.PI
	};
}
/**
* Points along a path, `STEPS` per span, taken through `matrix` (its pose's): its line as drawn on the stage, and
* what a press near it picks.
*/
function pathPolyline(path, matrix) {
	const out = [];
	const put = (x, y) => out.push([matrix[0] * x + matrix[2] * y + matrix[4], matrix[1] * x + matrix[3] * y + matrix[5]]);
	const spans = pathSpans(path);
	if (spans.length) put(...spans[0][0]);
	for (const s of spans) {
		if (path.straight) {
			put(...s[3]);
			continue;
		}
		for (let j = 1; j <= STEPS$1; j++) put(...onSpan(s, j / STEPS$1));
	}
	return out;
}
/** Each span of a path as points along it, in the path's own pixels. */
function pathSpanLines(path) {
	return pathSpans(path).map((s) => path.straight ? [[...s[0]], [...s[3]]] : Array.from({ length: 25 }, (_, j) => onSpan(s, j / STEPS$1)));
}
/** How far a point is from a polyline. */
function distanceToPolyline(line, x, y) {
	let best = Infinity;
	for (let i = 1; i < line.length; i++) {
		const [ax, ay] = line[i - 1];
		const [bx, by] = line[i];
		const dx = bx - ax;
		const dy = by - ay;
		const len = dx * dx + dy * dy;
		const t = len > 0 ? Math.min(1, Math.max(0, ((x - ax) * dx + (y - ay) * dy) / len)) : 0;
		best = Math.min(best, Math.hypot(x - (ax + dx * t), y - (ay + dy * t)));
	}
	return best;
}
//#endregion
//#region ../animation/src/pathEdit.ts
/**
* Editing paths and the layers that follow them (plan 035, "Paths"). Each answers the new document, or null when the
* change cannot be made.
*/
/** A new path: three points across `width` pixels, the middle one raised, so it shows as a curve. */
function newPath(id, width = 200) {
	const w = Math.round(width / 2);
	return {
		id,
		type: "path",
		points: [
			[-w, 0],
			[0, -Math.round(w / 2)],
			[w, 0]
		]
	};
}
/** The path the layer `id` follows, if it follows one. */
function pathFollowOf(doc, id) {
	return doc.constraints?.find((c) => c.type === "path" && c.node === id);
}
/** Whether the layer `id` may follow the path `path`: a path that is not the layer or inside it. */
function canFollowPath(doc, id, path) {
	return id !== path && doc.nodes.some((n) => n.id === id) && doc.nodes.find((n) => n.id === path)?.type === "path" && !isInside(doc, path, id);
}
/**
* Makes the layer `id` follow `path` (or follow another path, if it already follows one). A new follower's own x and y
* are put at 0, so it sits on the path; they move it off the path from then on.
*/
function followPath(doc, id, path) {
	if (!canFollowPath(doc, id, path)) return null;
	if (pathFollowOf(doc, id)) return setPathFollow(doc, id, { path });
	const ids = new Set((doc.constraints ?? []).map((c) => c.id));
	let cid = `${id}-path`;
	for (let n = 2; ids.has(cid); n++) cid = `${id}-path-${n}`;
	const nodes = doc.nodes.map((n) => {
		if (n.id !== id) return n;
		const { x: _x, y: _y, ...rest } = n;
		return rest;
	});
	return {
		...doc,
		nodes,
		constraints: [...doc.constraints ?? [], {
			id: cid,
			type: "path",
			node: id,
			path
		}]
	};
}
/** Changes how a layer follows its path: another path, its Progress at rest, whether it turns with the path. */
function setPathFollow(doc, id, patch) {
	const c = pathFollowOf(doc, id);
	if (!c) return null;
	if (patch.path !== void 0 && !canFollowPath(doc, id, patch.path)) return null;
	const next = { ...c };
	if (patch.path !== void 0) next.path = patch.path;
	if (patch.progress !== void 0) {
		const progress = Math.round(Math.min(1e3, Math.max(-1e3, patch.progress)) * 1e4) / 1e4;
		if (progress) next.progress = progress;
		else delete next.progress;
	}
	if (patch.turn === true) next.turn = true;
	else if (patch.turn === false) delete next.turn;
	return {
		...doc,
		constraints: doc.constraints.map((x) => x === c ? next : x)
	};
}
/** The layer stops following its path; its Progress keys go too. */
function stopFollowingPath(doc, id) {
	const c = pathFollowOf(doc, id);
	if (!c) return null;
	const rest = doc.constraints.filter((x) => x !== c);
	const next = { ...doc };
	if (rest.length) next.constraints = rest;
	else delete next.constraints;
	if (doc.clips) next.clips = doc.clips.map((clip) => {
		const tracks = clip.tracks[id];
		if (!tracks?.progress) return clip;
		const { progress: _p, ...others } = tracks;
		const all = { ...clip.tracks };
		if (Object.keys(others).length) all[id] = others;
		else delete all[id];
		return {
			...clip,
			tracks: all
		};
	});
	return next;
}
/** Sets a path's own settings: Closed and Straight. */
function patchPath(doc, id, patch) {
	return editPath(doc, id, (p) => {
		const next = { ...p };
		for (const key of ["closed", "straight"]) if (patch[key] === true) next[key] = true;
		else if (patch[key] === false) delete next[key];
		return next;
	});
}
var round$6 = (v) => Math.round(v * 10) / 10;
/** Moves the point at `index` of a path to `x`, `y` (in the path's own pixels). */
function movePathPoint(doc, id, index, x, y) {
	return editPath(doc, id, (p) => index < 0 || index >= p.points.length ? null : {
		...p,
		points: p.points.map((q, i) => i === index ? [round$6(x), round$6(y)] : q)
	});
}
/** Adds a point to a path, before the point at `index` (at the end when `index` is the count). */
function insertPathPoint(doc, id, index, x, y) {
	return editPath(doc, id, (p) => p.points.length >= 64 || index < 0 || index > p.points.length ? null : {
		...p,
		points: [
			...p.points.slice(0, index),
			[round$6(x), round$6(y)],
			...p.points.slice(index)
		]
	});
}
/** Takes the point at `index` out of a path; a path keeps two at least. */
function removePathPoint(doc, id, index) {
	return editPath(doc, id, (p) => p.points.length <= 2 || index < 0 || index >= p.points.length ? null : {
		...p,
		points: p.points.filter((_, i) => i !== index)
	});
}
function editPath(doc, id, change) {
	const node = doc.nodes.find((n) => n.id === id);
	if (node?.type !== "path") return null;
	const next = change(node);
	if (!next) return null;
	return {
		...doc,
		nodes: doc.nodes.map((n) => n === node ? next : n)
	};
}
/**
* Where a point added at a press on a path's line goes: after the start of the span the press is nearest, so it sits
* between that span's ends. `x`, `y` are in the path's own pixels; answers the index to insert before.
*/
function pathInsertIndex(path, x, y) {
	let best = Infinity;
	let index = path.points.length;
	pathSpanLines(path).forEach((span, s) => {
		const d = distanceToPolyline(span, x, y);
		if (d < best) {
			best = d;
			index = s + 1;
		}
	});
	return index;
}
//#endregion
//#region ../animation/src/keys.ts
function remapClipRecord(record, from, to, copy = false) {
	if (!record || record[from] === void 0) return record;
	const next = { ...record };
	if (to) next[to] = record[from];
	if (!copy) delete next[from];
	return Object.keys(next).length ? next : void 0;
}
function remapSpriteClip(node, from, to, copy = false) {
	if (node.type !== "sprite") return node;
	const { spriteLengths: oldLengths, spriteStarts: oldStarts, spriteOverrides: oldOverrides, ...rest } = node;
	const spriteLengths = remapClipRecord(oldLengths, from, to, copy);
	const spriteStarts = remapClipRecord(oldStarts, from, to, copy);
	const spriteOverrides = remapClipRecord(oldOverrides, from, to, copy);
	return {
		...rest,
		...spriteLengths ? { spriteLengths } : {},
		...spriteStarts ? { spriteStarts } : {},
		...spriteOverrides ? { spriteOverrides } : {}
	};
}
/**
* Keyframe edits. A track adds to a node's rest value (x, y, rotation, skew) or multiplies it (scale, scaleY,
* opacity), so a key's `value` is not the value on screen: these functions turn what the author sees (the absolute
* value) into the key and back. As in `edit.ts`, each edit takes a document and gives a new one, or `null` when it is
* not allowed (no such clip or node, too many keys).
*/
/** Keys within this many ms of each other are the same key. */
var KEY_EPSILON = .5;
var MAX_KEYS = 500;
/** The tracks the editor keys. `skew` has no rest value and no control yet. */
var KEYED_TRACKS = [
	"x",
	"y",
	"rotation",
	"scale",
	"opacity"
];
/** The tracks the editor keys on a light layer: its place and turn, and its strength, reach (a point light) and color. */
var LIGHT_KEYED_TRACKS = [
	"x",
	"y",
	"rotation",
	"intensity",
	"radius",
	"cone",
	"color"
];
/** The tracks the editor keys on a nested animation: a layer's, and which way it faces. */
var INSTANCE_KEYED_TRACKS = [...KEYED_TRACKS, "facing"];
/** The tracks the editor keys on a group: a layer's, and its time rate (plan 035, "Time rate"). */
var GROUP_KEYED_TRACKS = [...KEYED_TRACKS, "rate"];
/** The tracks the editor keys on this layer. */
function keyedTracksOf(node) {
	if (node?.type === "instance") return INSTANCE_KEYED_TRACKS;
	if (node?.type === "group") return GROUP_KEYED_TRACKS;
	if (node?.type !== "light") return KEYED_TRACKS;
	if (node.kind === "spot") return LIGHT_KEYED_TRACKS;
	if (node.kind === "point") return LIGHT_KEYED_TRACKS.filter((t) => t !== "cone");
	return node.kind === "ambient" ? ["intensity", "color"] : [
		"rotation",
		"intensity",
		"color"
	];
}
/** The row a mesh's bend keys (FFD) sit on in the timeline, beside the layer's tracks. */
var DEFORM_TRACK = "deform";
/**
* The clip's own keys, which belong to no layer: its travel speed and its keyed parameters. Key refs name them with this
* stand-in for a layer (not a valid layer id, so it never meets one), so every key tool (moving, easing, copying,
* deleting) works on them as on a layer's.
*/
var PARAMS_NODE = "@params";
/** The travel speed's row among the clip's own keys (`clip.travel`). */
var TRAVEL_TRACK = "travel";
var paramTrack = (id) => `param:${id}`;
/** The parameter a row keys, or `undefined` for any other row. */
var paramOfTrack = (track) => track.startsWith("param:") ? track.slice(6) : void 0;
var isClipKeyTrack = (track) => track === "travel" || track.startsWith("param:");
/**
* The row of a nested animation's State keys (`tracks[node].state`): each key names a state, not a number, so it is
* held and has no easing, value or curve.
*/
var STATE_TRACK = "state";
/**
* The row of a Sprite layer's Frame keys (`tracks[node].frame`, plan 035, "Frame keys"): each key picks a frame and
* whether it holds or plays on from there, so, like a State key, it has no easing, value or curve.
*/
var FRAME_TRACK = "frame";
/** Rows whose keys are not numbers: always held, never eased. */
var isHeldKeyRow = (track) => track === "state" || track === "frame";
/**
* The clip's tracks with its own keys as one more layer (`PARAMS_NODE`), for the key tools to work on alike. A clip
* without travel or parameter keys comes back as it is.
*/
function clipKeyTracks(clip) {
	const row = {};
	if (clip.travel?.length) row[TRAVEL_TRACK] = clip.travel;
	for (const [id, frames] of Object.entries(clip.params ?? {})) if (frames.length) row[paramTrack(id)] = frames;
	if (!Object.keys(row).length) return clip.tracks;
	return {
		...clip.tracks,
		[PARAMS_NODE]: row
	};
}
/** `clipKeyTracks` on the clip itself, so the functions below can edit its own keys as a layer's. */
function withParamRow(clip) {
	const tracks = clipKeyTracks(clip);
	return tracks === clip.tracks ? clip : {
		...clip,
		tracks
	};
}
/** Puts the stand-in layer's keys back where they belong: `travel` and `params`, each left out when empty. */
function withoutParamRow(clip) {
	const tracks = { ...clip.tracks };
	const row = tracks["@params"] ?? {};
	delete tracks[PARAMS_NODE];
	const { travel: _travel, params: _params, ...rest } = clip;
	const travel = row[TRAVEL_TRACK];
	const params = {};
	for (const [name, frames] of Object.entries(row)) {
		const id = paramOfTrack(name);
		if (id !== void 0 && frames?.length) params[id] = frames;
	}
	return {
		...rest,
		tracks,
		...travel?.length ? { travel } : {},
		...Object.keys(params).length ? { params } : {}
	};
}
var isDeform = (r) => r.track === DEFORM_TRACK;
var near = (a, b) => Math.abs(a - b) < KEY_EPSILON;
/** The key a ref names, a track's or a bend's (its time and easing; a track key's value too), if it is there. */
function keyAt(clip, ref) {
	if (ref.track === "deform") return clip?.deform?.[ref.node]?.find((k) => Math.abs(k.t - ref.t) < KEY_EPSILON);
	if (!clip) return void 0;
	return clipKeyTracks(clip)[ref.node]?.[ref.track]?.find((f) => Math.abs(f.t - ref.t) < KEY_EPSILON);
}
/** A clip's bend keys with `edit` applied to those of each node named in `refs` (a node left with none goes). */
function withDeform(clip, refs, edit) {
	const bent = refs.filter(isDeform);
	if (!bent.length || !clip.deform) return clip;
	const deform = { ...clip.deform };
	for (const node of new Set(bent.map((r) => r.node))) {
		const keys = deform[node];
		if (!keys) continue;
		const next = edit(keys, bent.filter((r) => r.node === node).map((r) => r.t)).sort((a, b) => a.t - b.t);
		if (next.length) deform[node] = next;
		else delete deform[node];
	}
	if (Object.keys(deform).length) return {
		...clip,
		deform
	};
	const { deform: _none, ...rest } = clip;
	return rest;
}
var MULTIPLIES = /* @__PURE__ */ new Set([
	"scale",
	"scaleY",
	"opacity"
]);
/**
* A color track's keys are the colors shown, not changes to the rest; a facing's keys are the facing (1 or -1); a
* blend's keys are the mode (its place in `ANIM_BLEND_MODES`); an Afterimage's strength keys are the strength (0 to 1).
*/
var REPLACES = /* @__PURE__ */ new Set([
	"color",
	"tint",
	"facing",
	"blend",
	"trail",
	"bloom",
	"shake",
	"visible"
]);
/** Tracks keying a behavior's strength, 0 to 1 (left out: 1): an Afterimage's, a Bloom's, a Shake's. */
var STRENGTH_TRACKS = /* @__PURE__ */ new Set([
	"trail",
	"bloom",
	"shake"
]);
/** Tracks whose keys are colors (`0xrrggbb`), blended channel by channel: a light's color, a layer's tint. */
var COLOR_TRACKS = /* @__PURE__ */ new Set(["color", "tint"]);
/**
* Tracks held until the next key, never between two values: a layer is never halfway in front, turned, blended or
* shown.
*/
var HELD_TRACKS = /* @__PURE__ */ new Set([
	"order",
	"facing",
	"blend",
	"visible"
]);
/** The value a node has with no clip playing. */
function restValue(node, track) {
	switch (track) {
		case "x": return node.x ?? 0;
		case "y": return node.y ?? 0;
		case "rotation": return node.rotation ?? 0;
		case "scale": return node.scale ?? 1;
		case "scaleY": return node.scaleY ?? node.scale ?? 1;
		case "opacity": return node.opacity ?? 1;
		case "intensity": return node.type === "light" ? node.intensity ?? LIGHT_DEFAULTS[node.kind].intensity : 0;
		case "radius": return node.type === "light" ? node.radius ?? (node.kind === "spot" ? LIGHT_DEFAULTS.spot : LIGHT_DEFAULTS.point).radius : 0;
		case "cone": return node.type === "light" ? node.cone ?? LIGHT_DEFAULTS.spot.cone : 0;
		case "color": return node.type === "light" ? colorToNumber(node.color ?? LIGHT_DEFAULTS[node.kind].color) : 0;
		case "facing": return node.type === "instance" && node.facing === "left" ? -1 : 1;
		case "rate": return 1;
		case "blend": return blendValue(restBlend(node));
		case "trail": return 1;
		case "blur": return "blur" in node ? node.blur ?? 0 : 0;
		case "motionBlur": return "motionBlur" in node ? node.motionBlur ?? 0 : 0;
		case "tint": return colorToNumber(("tint" in node ? node.tint : void 0) ?? "#ffffff");
		case "flash": return "flash" in node ? node.flash ?? 0 : 0;
		case "bloom":
		case "shake":
		case "visible": return 1;
		case "focus": {
			const tilt = node.behaviors?.find((b) => b.type === "tiltShift");
			return tilt?.type === "tiltShift" ? tilt.focus : 0;
		}
		default: return 0;
	}
}
/** The key value that makes the node show `shown` on this track. */
function keyValueFor(node, track, shown) {
	if (track === "progress") return Math.round(shown * 1e5) / 1e5;
	if (track === "facing") return shown < 0 ? -1 : 1;
	if (track === "blend") return blendValue(blendModeOf(shown));
	if (track === "visible") return shown >= .5 ? 1 : 0;
	if (track === "rate") return clean(Math.max(0, shown));
	if (STRENGTH_TRACKS.has(track)) return clean(Math.min(1, Math.max(0, shown)));
	if (REPLACES.has(track)) return Math.round(shown);
	const rest = restValue(node, track);
	if (!MULTIPLIES.has(track)) return shown - rest;
	return rest === 0 ? shown : shown / rest;
}
/** What a node shows on a track at `t` ms of a clip's own time: its rest value with the clip's track on it, behaviors left out. */
function shownValue(doc, clipId, node, track, t) {
	const clip = clipId ? doc.clips?.find((c) => c.id === clipId) : void 0;
	const rest = restValue(node, track);
	if (track === "color" || track === "tint") return sampleColorTrack(clip?.tracks[node.id]?.[track], t) ?? rest;
	const key = sampleTrack(clip?.tracks[node.id]?.[track], t);
	if (track === "facing") return key === void 0 ? rest : key < 0 ? -1 : 1;
	if (track === "blend") return key === void 0 ? rest : blendValue(blendModeOf(key));
	if (track === "visible") return key === void 0 ? rest : key >= .5 ? 1 : 0;
	if (track === "rate") return key === void 0 ? 1 : Math.max(0, key);
	if (track === "progress") return key ?? pathFollowOf(doc, node.id)?.progress ?? 0;
	if (STRENGTH_TRACKS.has(track)) return key === void 0 ? rest : Math.min(1, Math.max(0, key));
	if (key === void 0) return rest;
	return MULTIPLIES.has(track) ? rest * key : rest + key;
}
var clean = (value) => Math.round(value * 1e3) / 1e3;
function withClip(doc, clipId, change) {
	const clip = doc.clips?.find((c) => c.id === clipId);
	if (!clip) return null;
	const changed = change(withParamRow(clip));
	if (!changed) return null;
	const next = withoutParamRow(changed);
	return {
		...doc,
		clips: doc.clips.map((c) => c.id === clipId ? next : c)
	};
}
/** Frames in time order; the list is rebuilt only when it is not sorted already. */
var sorted = (frames) => [...frames].sort((a, b) => a.t - b.t);
/**
* Puts a key on a track: at the same time as an existing key it replaces the value and keeps the easing (or custom
* curve) unless one is given. A `curve` takes the place of `ease`.
*/
function setKey(doc, clipId, nodeId, track, t, value, ease, curve) {
	if (!doc.nodes.some((n) => n.id === nodeId)) return null;
	return putKey(doc, clipId, nodeId, track, t, value, ease, curve);
}
/** `setKey` for a layer's track or one of the clip's own rows (`PARAMS_NODE`), with nothing checked. */
function putKey(doc, clipId, nodeId, track, t, value, ease, curve) {
	const shape = (old) => curve ? { curve: [...curve] } : ease ? { ease } : old?.curve ? { curve: old.curve } : old?.ease ? { ease: old.ease } : {};
	return withClip(doc, clipId, (clip) => {
		const at = Math.min(Math.max(t, 0), clip.length);
		const own = clip.tracks[nodeId];
		const frames = own?.[track] ?? [];
		const found = frames.findIndex((f) => Math.abs(f.t - at) < KEY_EPSILON);
		let next;
		if (found >= 0) {
			const old = frames[found];
			const key = {
				t: old.t,
				value: clean(value),
				...shape(old)
			};
			next = frames.map((f, i) => i === found ? key : f);
		} else {
			if (frames.length >= MAX_KEYS) return null;
			const key = {
				t: Math.round(at * 10) / 10,
				value: clean(value),
				...shape()
			};
			if (HELD_TRACKS.has(track) && !key.ease && !key.curve) key.ease = "hold";
			next = sorted([...frames, key]);
		}
		return {
			...clip,
			tracks: {
				...clip.tracks,
				[nodeId]: {
					...own,
					[track]: next
				}
			}
		};
	});
}
/**
* The value one of the clip's own rows has at `t` ms of the clip: its travel speed (0 with no keys) or a parameter's
* keyed value (its default with no keys).
*/
function clipKeyValue(doc, clipId, track, t) {
	const clip = clipId ? doc.clips?.find((c) => c.id === clipId) : void 0;
	const id = paramOfTrack(track);
	if (id === void 0) return sampleTrack(clip?.travel, t) ?? 0;
	return sampleTrack(clip?.params?.[id], t) ?? doc.params?.find((p) => p.id === id)?.default ?? 0;
}
/**
* Keys one of the clip's own rows: the travel speed (px/s) or a parameter's value, at `t`. As with a layer's first key,
* a first key after the start puts one at the start too, at the value it had, so the change runs from there. A
* parameter the animation does not have cannot be keyed.
*/
function setClipKey(doc, clipId, track, t, value) {
	const id = paramOfTrack(track);
	if (id !== void 0 && !doc.params?.some((p) => p.id === id)) return null;
	const clip = doc.clips?.find((c) => c.id === clipId);
	if (!clip) return null;
	const frames = id === void 0 ? clip.travel : clip.params?.[id];
	let base = doc;
	if (!frames?.length && t > .5) base = putKey(doc, clipId, PARAMS_NODE, track, 0, clipKeyValue(doc, clipId, track, 0));
	return base && putKey(base, clipId, "@params", track, t, value);
}
/**
* The state a nested animation's State keys have at `t` ms of the clip (the last key at or before it; before the first,
* the first key's), or `undefined` when it has none: it then plays its clip.
*/
function stateKeyValue(doc, clipId, nodeId, t) {
	const keys = (clipId ? doc.clips?.find((c) => c.id === clipId) : void 0)?.tracks[nodeId]?.state;
	if (!keys?.length) return void 0;
	let found = keys[0];
	for (const k of keys) if (k.t <= t + .5 && k.t >= found.t) found = k;
	return found.state;
}
/**
* Keys a nested animation's state at `t`: from there it plays the state `state` of the animation inside. A key at the
* same time is replaced. A first key after the start plays that state from the start (it is held before the first key),
* so no extra key is put at the start. `restart` makes the key start its state again when that state is already playing
* (an attack, then another); left out, it does when the key before names the same state, as picking the state that
* plays is asking for it again. Null when the layer is not a nested animation or the name is not an id.
*/
function setStateKey(doc, clipId, nodeId, t, state, restart) {
	if (doc.nodes.find((n) => n.id === nodeId)?.type !== "instance") return null;
	if (!CLIP_ID.test(state)) return null;
	return withClip(doc, clipId, (clip) => {
		const at = Math.round(Math.min(Math.max(t, 0), clip.length) * 10) / 10;
		const own = clip.tracks[nodeId];
		const keys = own?.state ?? [];
		const kept = keys.filter((k) => Math.abs(k.t - at) >= KEY_EPSILON);
		if (kept.length >= MAX_KEYS) return null;
		const found = keys.find((k) => Math.abs(k.t - at) < KEY_EPSILON);
		const before = kept.filter((k) => k.t < at).pop();
		const again = restart ?? before?.state === state;
		const key = {
			t: found?.t ?? at,
			state,
			...again ? { restart: true } : {}
		};
		const next = [...kept, key].sort((a, b) => a.t - b.t);
		return {
			...clip,
			tracks: {
				...clip.tracks,
				[nodeId]: {
					...own,
					state: next
				}
			}
		};
	});
}
/**
* The Frame key a Sprite layer's Frame keys have at `t` ms of the clip: the last at or before it, or `undefined` before
* the first (and with none), where the layer plays its frames by their own timing. Clip bars are not looked at here:
* this is the key row as the timeline shows it.
*/
function frameKeyValue(doc, clipId, nodeId, t) {
	const keys = (clipId ? doc.clips?.find((c) => c.id === clipId) : void 0)?.tracks[nodeId]?.frame;
	let found;
	for (const k of keys ?? []) if (k.t <= t + .5 && (!found || k.t >= found.t)) found = k;
	return found;
}
/**
* Keys which frame a Sprite layer shows from `t` on (plan 035, "Frame keys"): `frame` (a cell after its sheet's first,
* or a place in its frame list), held, or played on from there with `play`. A key at the same time is replaced; left
* out, `play` keeps that key's mode (Hold for a new key), so picking another frame keeps how it plays. No key is put at
* the start: before the first key the layer plays as it does with none. Null when the layer is not a Sprite, the frame
* is not a whole number from 0 to 4095, or the row is full.
*/
function setFrameKey(doc, clipId, nodeId, t, frame, play) {
	if (doc.nodes.find((n) => n.id === nodeId)?.type !== "sprite") return null;
	if (!Number.isInteger(frame) || frame < 0 || frame > 4095) return null;
	return withClip(doc, clipId, (clip) => {
		const at = Math.round(Math.min(Math.max(t, 0), clip.length) * 10) / 10;
		const own = clip.tracks[nodeId];
		const keys = own?.frame ?? [];
		const found = keys.find((k) => Math.abs(k.t - at) < KEY_EPSILON);
		const kept = keys.filter((k) => k !== found);
		if (kept.length >= MAX_KEYS) return null;
		const plays = play ?? found?.play === true;
		const key = {
			t: found?.t ?? at,
			frame,
			...plays ? { play: true } : {}
		};
		const next = [...kept, key].sort((a, b) => a.t - b.t);
		return {
			...clip,
			tracks: {
				...clip.tracks,
				[nodeId]: {
					...own,
					frame: next
				}
			}
		};
	});
}
/** Keys a track so the node shows `shown` at `t`. */
function setShownValue(doc, clipId, nodeId, track, t, shown) {
	const node = doc.nodes.find((n) => n.id === nodeId);
	if (!node) return null;
	let base = doc;
	if (!(doc.clips?.find((c) => c.id === clipId)?.tracks[nodeId]?.[track] ?? []).length && t > .5) {
		base = setKey(doc, clipId, nodeId, track, 0, keyValueFor(node, track, shownValue(doc, clipId, node, track, 0)));
		if (!base) return null;
	}
	return setKey(base, clipId, nodeId, track, t, keyValueFor(node, track, shown));
}
/** Keys the tracks a layer animates (place, turn, scale, opacity) at `t`, each at the value it shows there. */
function keyPose(doc, clipId, nodeId, t) {
	const node = doc.nodes.find((n) => n.id === nodeId);
	if (!node) return null;
	let next = doc;
	for (const track of keyedTracksOf(node)) {
		next = setShownValue(next, clipId, nodeId, track, t, shownValue(doc, clipId, node, track, t));
		if (!next) return null;
	}
	return next;
}
/** Takes keys away; a track left with none goes, and so does a node left with no tracks. */
function removeKeys(doc, clipId, refs) {
	return withClip(doc, clipId, (clip) => {
		const tracks = {};
		for (const [id, own] of Object.entries(clip.tracks)) {
			const kept = {};
			for (const [name, frames] of Object.entries(own)) {
				const left = (frames ?? []).filter((f) => !refs.some((r) => r.node === id && r.track === name && Math.abs(r.t - f.t) < .5));
				if (left.length) kept[name] = left;
			}
			if (Object.keys(kept).length) tracks[id] = kept;
		}
		return withDeform({
			...clip,
			tracks
		}, refs, (keys, times) => keys.filter((k) => !times.some((t) => near(t, k.t))));
	});
}
/** How far a set of keys may move by `by` ms and still stay inside the clip: the shift, cut down to fit. */
function clampShift(clip, refs, by) {
	if (!refs.length) return 0;
	const earliest = Math.min(...refs.map((r) => r.t));
	const latest = Math.max(...refs.map((r) => r.t));
	return Math.min(Math.max(by, -earliest), clip.length - latest);
}
/**
* Copies keys `by` ms along (cut down to stay in the clip), leaving the originals where they are (Option-drag in the
* timeline). A copy replaces a key it lands on. The copies are worked out from the keys as they are now, so copying a
* run of keys by the distance between two of them does not copy a copy.
*/
function cloneKeysBy(doc, clipId, refs, by) {
	return withClip(doc, clipId, (clip) => {
		const shift = clampShift(clip, refs, by);
		if (Math.abs(shift) < .01) return clip;
		const tracks = { ...clip.tracks };
		const touched = new Set(refs.map((r) => `${r.node}\u0000${r.track}`));
		for (const key of touched) {
			const [node, track] = key.split("\0");
			const frames = clip.tracks[node]?.[track];
			if (!frames) continue;
			const copies = frames.filter((f) => refs.some((r) => r.node === node && r.track === track && Math.abs(r.t - f.t) < .5)).map((f) => ({
				...f,
				t: Math.round((f.t + shift) * 10) / 10
			}));
			const kept = frames.filter((f) => !copies.some((c) => Math.abs(c.t - f.t) < KEY_EPSILON));
			tracks[node] = {
				...tracks[node],
				[track]: sorted([...kept, ...copies])
			};
		}
		return withDeform({
			...clip,
			tracks
		}, refs, (keys, times) => {
			const copies = keys.filter((k) => times.some((t) => near(t, k.t))).map((k) => ({
				...k,
				t: Math.round((k.t + shift) * 10) / 10
			}));
			return [...keys.filter((k) => !copies.some((c) => near(c.t, k.t))), ...copies];
		});
	});
}
/** Moves keys together by `by` ms (cut down to stay in the clip). A moved key replaces one it lands on. */
function moveKeys(doc, clipId, refs, by) {
	return withClip(doc, clipId, (clip) => {
		const shift = clampShift(clip, refs, by);
		const tracks = { ...clip.tracks };
		const touched = new Set(refs.map((r) => `${r.node}\u0000${r.track}`));
		for (const key of touched) {
			const [node, track] = key.split("\0");
			const frames = clip.tracks[node]?.[track];
			if (!frames) continue;
			const moving = frames.filter((f) => refs.some((r) => r.node === node && r.track === track && Math.abs(r.t - f.t) < .5));
			const staying = frames.filter((f) => !moving.includes(f));
			const moved = moving.map((f) => ({
				...f,
				t: Math.round((f.t + shift) * 10) / 10
			}));
			const kept = staying.filter((f) => !moved.some((m) => Math.abs(m.t - f.t) < KEY_EPSILON));
			tracks[node] = {
				...tracks[node],
				[track]: sorted([...kept, ...moved])
			};
		}
		return withDeform({
			...clip,
			tracks
		}, refs, (keys, times) => {
			const moving = keys.filter((k) => times.some((t) => near(t, k.t)));
			const moved = moving.map((k) => ({
				...k,
				t: Math.round((k.t + shift) * 10) / 10
			}));
			return [...keys.filter((k) => !moving.includes(k) && !moved.some((m) => near(m.t, k.t))), ...moved];
		});
	});
}
/** Sets the easing of the segment that starts at each key (`undefined`: back to linear). */
function setEase(doc, clipId, refs, ease) {
	return withClip(doc, clipId, (clip) => {
		const tracks = { ...clip.tracks };
		const eased = (f) => {
			const rest = { ...f };
			delete rest.ease;
			delete rest.curve;
			return ease && ease !== "linear" ? {
				...rest,
				ease
			} : rest;
		};
		for (const r of refs) {
			if (r.track === "deform" || isHeldKeyRow(r.track)) continue;
			const frames = tracks[r.node]?.[r.track];
			if (!frames) continue;
			tracks[r.node] = {
				...tracks[r.node],
				[r.track]: frames.map((f) => Math.abs(f.t - r.t) >= .5 ? f : eased(f))
			};
		}
		return withDeform({
			...clip,
			tracks
		}, refs, (keys, times) => keys.map((k) => times.some((t) => near(t, k.t)) ? eased(k) : k));
	});
}
/** Gives the segment that starts at each key a custom curve (bend keys too), in place of its easing. */
function setCurve(doc, clipId, refs, curve) {
	const shaped = (f) => {
		const rest = { ...f };
		delete rest.ease;
		return {
			...rest,
			curve: [...curve]
		};
	};
	return withClip(doc, clipId, (clip) => {
		const tracks = { ...clip.tracks };
		for (const r of refs) {
			if (r.track === "deform" || isHeldKeyRow(r.track)) continue;
			const frames = tracks[r.node]?.[r.track];
			if (!frames) continue;
			tracks[r.node] = {
				...tracks[r.node],
				[r.track]: frames.map((f) => Math.abs(f.t - r.t) >= .5 ? f : shaped(f))
			};
		}
		return withDeform({
			...clip,
			tracks
		}, refs, (keys, times) => keys.map((k) => times.some((t) => near(t, k.t)) ? shaped(k) : k));
	});
}
/** Whether a track of a node has a key at `t`. */
function hasKey(doc, clipId, nodeId, track, t) {
	return !!(clipId ? doc.clips?.find((c) => c.id === clipId) : void 0)?.tracks[nodeId]?.[track]?.some((f) => Math.abs(f.t - t) < KEY_EPSILON);
}
/** A clip id no other clip has: `clip`, then `clip-2`. */
function uniqueClipId(doc, wanted = "clip") {
	const taken = new Set((doc.clips ?? []).map((c) => c.id));
	if (!taken.has(wanted)) return wanted;
	for (let n = 2;; n++) if (!taken.has(`${wanted}-${n}`)) return `${wanted}-${n}`;
}
/** Adds an empty clip. */
function addClip(doc, clip) {
	if ((doc.clips ?? []).some((c) => c.id === clip.id) || (doc.clips?.length ?? 0) >= 64) return null;
	const made = {
		id: clip.id,
		loop: clip.loop ?? "loop",
		length: clip.length ?? 1e3,
		nestedOnLoop: "restart",
		tracks: {}
	};
	return {
		...doc,
		clips: [...doc.clips ?? [], made]
	};
}
/**
* Changes a clip's length, how it plays, or what its nested animations do when it loops. Keys past a shorter length are
* kept (they only wait).
*/
function patchClip(doc, clipId, patch) {
	return withClip(doc, clipId, (clip) => ({
		...clip,
		...patch.nestedOnLoop !== void 0 ? { nestedOnLoop: patch.nestedOnLoop } : {},
		...patch.length !== void 0 ? { length: Math.min(Math.max(patch.length, 1), 36e5) } : {},
		...patch.loop !== void 0 ? { loop: patch.loop } : {}
	}));
}
/** Keys at new times (`to`), in order; keys that land on the same time (a clip shrunk a lot) keep the last of them. */
function retimed(keys, to) {
	const out = [];
	for (const key of keys) {
		const t = to(key.t);
		if (out.length && out[out.length - 1].t === t) out[out.length - 1] = {
			...key,
			t
		};
		else out.push({
			...key,
			t
		});
	}
	return out;
}
/**
* The clip made `length` ms long with everything in it stretched to fit (plan 035, "Clip length"): every key of every
* layer, the bends, the parameters, the travel and the markers keep their place in the clip, so the motion plays
* slower or faster. Travel speeds are divided by as much, so a walk covers the same ground in the new time. Behaviors
* (time-based), nested animations and particles keep their own pace. Times are rounded to whole ms.
*/
function stretchClip(doc, clipId, length) {
	const clip = doc.clips?.find((c) => c.id === clipId);
	if (!clip) return null;
	const to = Math.min(Math.max(Math.round(length), 1), 36e5);
	const factor = to / clip.length;
	if (factor === 1) return null;
	const at = (t) => Math.min(Math.max(Math.round(t * factor), 0), 36e5);
	const tracks = Object.fromEntries(Object.entries(clip.tracks).map(([id, own]) => [id, Object.fromEntries(Object.entries(own).map(([name, keys]) => [name, retimed(keys, at)]))]));
	const stretched = {
		...clip,
		length: to,
		tracks,
		...clip.markers ? { markers: retimed(clip.markers, at) } : {},
		...clip.ranges ? { ranges: clip.ranges.map((r) => {
			const start = at(r.start);
			return {
				...r,
				start,
				end: Math.max(at(r.end), start + 1)
			};
		}) } : {},
		...clip.deform ? { deform: Object.fromEntries(Object.entries(clip.deform).map(([id, keys]) => [id, retimed(keys, at)])) } : {},
		...clip.frames ? { frames: Object.fromEntries(Object.entries(clip.frames).map(([id, frames]) => [id, stretchedFrames(frames, factor)])) } : {},
		...clip.params ? { params: Object.fromEntries(Object.entries(clip.params).map(([id, keys]) => [id, retimed(keys, at)])) } : {},
		...clip.travel ? { travel: retimed(clip.travel, at).map((k) => ({
			...k,
			value: Math.round(k.value / factor * 100) / 100
		})) } : {}
	};
	return {
		...doc,
		nodes: doc.nodes.map((n) => {
			if (n.type !== "sprite") return n;
			const length = n.spriteLengths?.[clipId], start = n.spriteStarts?.[clipId], override = n.spriteOverrides?.[clipId];
			return {
				...n,
				...start !== void 0 ? { spriteStarts: {
					...n.spriteStarts,
					[clipId]: Math.min(36e5, Math.round(start * factor * 10) / 10)
				} } : {},
				...length !== void 0 ? { spriteLengths: {
					...n.spriteLengths,
					[clipId]: Math.min(36e5, Math.max(1, length * factor))
				} } : {},
				...override?.fps ? { spriteOverrides: {
					...n.spriteOverrides,
					[clipId]: {
						...override,
						fps: Math.min(120, Math.max(.1, override.fps / factor))
					}
				} } : {}
			};
		}),
		clips: doc.clips.map((c) => c === clip ? stretched : c)
	};
}
/**
* Frames stretched by `factor`: each frame's end moves to its stretched place (rounded to a ms), so rounding never
* adds up along the list; every frame keeps at least 1 ms.
*/
function stretchedFrames(frames, factor) {
	let was = 0;
	let placed = 0;
	return frames.map((f) => {
		was += f.duration;
		const end = Math.max(placed + 1, Math.round(was * factor));
		const duration = Math.min(6e4, end - placed);
		placed += duration;
		return {
			...f,
			duration
		};
	});
}
/**
* When the last thing in a clip happens: its last key (of any layer, bend, parameter or the travel) or marker, or the
* end of a nested animation that plays a set number of times (its Start, plus its clip's length times its plays, at its
* Speed; `animation` finds Library animations). Null when nothing in it has a time past 0: the length stays as set.
*/
function clipEnd(doc, clipId, animation) {
	const clip = doc.clips?.find((c) => c.id === clipId);
	if (!clip) return null;
	let end = 0;
	const last = (keys) => {
		for (const k of keys ?? []) end = Math.max(end, k.t);
	};
	for (const own of Object.values(clip.tracks)) for (const keys of Object.values(own)) last(keys);
	for (const keys of Object.values(clip.deform ?? {})) last(keys);
	for (const keys of Object.values(clip.params ?? {})) last(keys);
	for (const node of doc.nodes) {
		if (node.type !== "sprite") continue;
		end = Math.max(end, (node.spriteStarts?.[clipId] ?? 0) + (node.spriteLengths?.[clipId] ?? spriteNaturalLength(node, clip.frames?.[node.id], void 0, node.spriteOverrides?.[clipId]) ?? 0));
	}
	last(clip.travel);
	last(clip.markers);
	for (const node of doc.nodes) {
		if (node.type !== "instance" || clip.tracks[node.id]?.state?.length) continue;
		const inside = resolveAnimation(doc, node.src, animation);
		const wanted = node.clip ?? clipId;
		const played = inside?.clips?.find((c) => c.id === wanted) ?? inside?.clips?.[0];
		const speed = node.speed ?? 1;
		if (!played || !(speed > 0)) continue;
		const plays = (node.repeat === "forever" ? Infinity : node.repeat) ?? (played.loop === "loop" ? Infinity : 1);
		if (!Number.isFinite(plays)) continue;
		end = Math.max(end, (node.start ?? 0) + (plays * played.length - (node.phase ?? 0)) / speed);
	}
	return end > 0 ? Math.round(end) : null;
}
/**
* Snaps a time: to the nearest of `targets` (other keys, the playhead) when one is within `radiusMs`, else to the frame
* grid when there is one. Targets win because lining up with another key matters more than landing on a frame.
*/
function snapTime(t, options) {
	let best;
	for (const target of options.targets ?? []) if (Math.abs(target - t) <= options.radiusMs && (best === void 0 || Math.abs(target - t) < Math.abs(best - t))) best = target;
	if (best !== void 0) return best;
	const frame = options.frameMs;
	return frame && frame > 0 ? Math.round(t / frame) * frame : t;
}
/** The times that have a key, in order: of one layer, or of every layer in the clip when none is given. */
function keyTimes(clip, nodeId) {
	const times = /* @__PURE__ */ new Set();
	if (!clip) return [];
	for (const [id, own] of Object.entries(clipKeyTracks(clip))) {
		if (nodeId !== void 0 && id !== nodeId) continue;
		for (const [track, frames] of Object.entries(own ?? {})) if (track !== "visible") for (const f of frames ?? []) times.add(f.t);
	}
	for (const [id, keys] of Object.entries(clip.deform ?? {})) {
		if (nodeId !== void 0 && id !== nodeId) continue;
		for (const k of keys) times.add(k.t);
	}
	return [...times].sort((a, b) => a - b);
}
/** The key time before or after `t` (`undefined` when there is none that way). */
function stepKey(times, t, direction) {
	return direction === 1 ? times.find((k) => k > t + KEY_EPSILON) : [...times].reverse().find((k) => k < t - KEY_EPSILON);
}
/** The key times either side of `t` for the onion skin: the nearest before it and the nearest after it, if any. */
function onionTimes(clip, nodeId, t) {
	const times = keyTimes(clip, nodeId);
	const before = stepKey(times, t, -1);
	const after = stepKey(times, t, 1);
	return {
		...before !== void 0 ? { before } : {},
		...after !== void 0 ? { after } : {}
	};
}
var CLIP_ID = /^[A-Za-z][A-Za-z0-9_-]{0,63}$/;
/** Gives a clip another id, in the states that play it. Null when the name is not a valid id or is taken. */
function renameClip(doc, clipId, to) {
	if (clipId === to) return doc;
	if (!CLIP_ID.test(to) || !doc.clips?.some((c) => c.id === clipId)) return null;
	if (doc.clips.some((c) => c.id === to)) return null;
	return {
		...doc,
		clips: doc.clips.map((c) => c.id === clipId ? {
			...c,
			id: to
		} : c),
		nodes: doc.nodes.map((n) => remapSpriteClip(n, clipId, to)),
		...doc.states ? { states: doc.states.map((s) => ({
			...s,
			...s.clip === clipId ? { clip: to } : {},
			...s.layers ? { layers: s.layers.map((l) => l.clip === clipId ? {
				...l,
				clip: to
			} : l) } : {}
		})) } : {}
	};
}
/** A copy of a clip with its own id (`walk-2`), keys and markers included, placed after the original. The copy plays no state. */
function duplicateClip(doc, clipId) {
	const index = doc.clips?.findIndex((c) => c.id === clipId) ?? -1;
	if (!doc.clips || index < 0 || doc.clips.length >= 64) return null;
	const id = uniqueClipId(doc, clipId);
	const copy = {
		...clone$1(doc.clips[index]),
		id
	};
	const clips = [...doc.clips];
	clips.splice(index + 1, 0, copy);
	return {
		doc: {
			...doc,
			clips,
			nodes: doc.nodes.map((n) => remapSpriteClip(n, clipId, id, true))
		},
		id
	};
}
/** States without a `next` that points at a state that is gone. */
function withoutLinks(states, gone, goneClip) {
	return states.map((s) => {
		let out = s;
		if (out.next !== void 0 && gone.has(out.next)) {
			const { next: _next, ...rest } = out;
			out = rest;
		}
		if (goneClip !== void 0 && out.layers?.some((l) => l.clip === goneClip)) {
			const layers = out.layers.filter((l) => l.clip !== goneClip);
			const { layers: _layers, ...rest } = out;
			out = layers.length ? {
				...rest,
				layers
			} : rest;
		}
		return out;
	});
}
/** Takes a clip away, with the states that play it (a state with no clip would not be valid). */
function removeClip(doc, clipId) {
	if (!doc.clips?.some((c) => c.id === clipId)) return null;
	const next = {
		...doc,
		clips: doc.clips.filter((c) => c.id !== clipId)
	};
	next.nodes = doc.nodes.map((n) => remapSpriteClip(n, clipId));
	if (!next.clips.length) delete next.clips;
	if (doc.states) {
		const states = withoutLinks(doc.states.filter((s) => s.clip !== clipId), new Set(doc.states.filter((s) => s.clip === clipId).map((s) => s.id)), clipId);
		if (states.length) next.states = states;
		else delete next.states;
	}
	return next;
}
/** The name of the state that plays a clip, if there is one. */
var stateOfClip = (doc, clipId) => doc.states?.find((s) => s.clip === clipId)?.id;
/**
* Names the state that plays a clip (`idle`, `walk`, `attack`): a game asks for a state by name and gets the clip.
* Without a name the clip plays no state. Null when the name is not a valid id or another clip already has it.
*/
function setClipState(doc, clipId, name) {
	if (!doc.clips?.some((c) => c.id === clipId)) return null;
	const others = (doc.states ?? []).filter((s) => s.clip !== clipId);
	if (name === void 0) {
		const next = { ...doc };
		const gone = new Set((doc.states ?? []).filter((s) => s.clip === clipId).map((s) => s.id));
		if (others.length) next.states = withoutLinks(others, gone);
		else delete next.states;
		return next;
	}
	if (!CLIP_ID.test(name) || others.some((s) => s.id === name)) return null;
	const at = (doc.states ?? []).findIndex((s) => s.clip === clipId);
	const states = [...doc.states ?? []];
	if (at >= 0) {
		const old = states[at];
		states[at] = {
			...old,
			id: name
		};
		for (let i = 0; i < states.length; i++) if (states[i].next === old.id) states[i] = {
			...states[i],
			next: name
		};
	} else states.push({
		id: name,
		clip: clipId
	});
	return {
		...doc,
		states
	};
}
/** A free name for a new clip and its state: not a clip's and not a state's (`state`, `state-2`). */
function uniqueStateId(doc, wanted = "state") {
	const taken = /* @__PURE__ */ new Set([...(doc.clips ?? []).map((c) => c.id), ...(doc.states ?? []).map((s) => s.id)]);
	if (!taken.has(wanted)) return wanted;
	for (let n = 2;; n++) if (!taken.has(`${wanted}-${n}`)) return `${wanted}-${n}`;
}
/** A new state: an empty clip and the state that plays it, both under one free name. */
function addState(doc, wanted) {
	const id = uniqueStateId(doc, wanted);
	const withClip = addClip(doc, { id });
	const next = withClip && setClipState(withClip, id, id);
	return next ? {
		doc: next,
		id
	} : null;
}
/**
* Renames a clip and, when the state that plays it has the clip's name (or there is none), names the state the same,
* so the row in the States list keeps one name. A state the author named apart keeps its name. Null when either name
* cannot be used.
*/
function renameState(doc, clipId, to) {
	const state = stateOfClip(doc, clipId);
	const renamed = renameClip(doc, clipId, to);
	if (!renamed) return null;
	if (state !== void 0 && state !== clipId) return renamed;
	return setClipState(renamed, to, to);
}
/** A copy of a clip with its keys, and a state of the same name when the original plays one. */
function duplicateState(doc, clipId) {
	const id = uniqueStateId(doc, clipId);
	const index = doc.clips?.findIndex((c) => c.id === clipId) ?? -1;
	if (!doc.clips || index < 0 || doc.clips.length >= 64) return null;
	const clips = [...doc.clips];
	clips.splice(index + 1, 0, {
		...clone$1(doc.clips[index]),
		id
	});
	const copied = {
		...doc,
		clips
	};
	if (stateOfClip(doc, clipId) === void 0) return {
		doc: copied,
		id
	};
	const next = setClipState(copied, id, id);
	return next ? {
		doc: next,
		id
	} : null;
}
/**
* Puts a named marker on a clip at a time. A game hears the name when the clip's time passes it (a footstep, the moment
* a sword lands). Two markers can share a time but not a name and a time. Null when the name is not a valid id.
*/
function addMarker(doc, clipId, t, name) {
	if (!CLIP_ID.test(name)) return null;
	const clip = doc.clips?.find((c) => c.id === clipId);
	if (!clip || (clip.markers?.length ?? 0) >= 200) return null;
	const at = Math.round(Math.min(Math.max(t, 0), clip.length));
	if (clip.markers?.some((m) => m.name === name && m.t === at)) return doc;
	const markers = [...clip.markers ?? [], {
		t: at,
		name
	}].sort((a, b) => a.t - b.t);
	return withClip(doc, clipId, (c) => ({
		...c,
		markers
	}));
}
/** The next free marker name in a clip: marker1, marker2, ... */
function nextMarkerName(clip) {
	const used = new Set((clip?.markers ?? []).map((m) => m.name));
	let n = 1;
	while (used.has(`marker${n}`)) n++;
	return `marker${n}`;
}
/**
* What someone typed as a marker or range name, made into an id a game can hear: accents dropped, every run of other
* characters a hyphen, a letter put in front when it starts with a digit. Null when nothing usable is left (only symbols
* or only characters outside the Latin letters).
*/
function slugId(name) {
	const base = name.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").trim().replace(/[^A-Za-z0-9_-]+/g, "-").replace(/^[-_]+|[-_]+$/g, "");
	if (!base) return null;
	const id = (/^[A-Za-z]/.test(base) ? base : `m-${base}`).slice(0, 64).replace(/[-_]+$/, "");
	return CLIP_ID.test(id) ? id : null;
}
/** The name for a copy of a marker: the number after its words goes up (`marker1` becomes `marker2`), to the next one free. */
function copyMarkerName(clip, from) {
	const used = new Set((clip?.markers ?? []).map((m) => m.name));
	const base = from.replace(/\d+$/, "") || "marker";
	let n = Number(/\d+$/.exec(from)?.[0] ?? 1) + 1;
	while (used.has(`${base}${n}`)) n++;
	return `${base}${n}`;
}
/** Moves a marker (by its place in the clip's list) to a time, inside the clip. Null when it is unknown or the spot is taken. */
function moveMarker(doc, clipId, index, t) {
	const clip = doc.clips?.find((c) => c.id === clipId);
	const marker = clip?.markers?.[index];
	if (!clip || !marker) return null;
	const at = Math.round(Math.min(Math.max(t, 0), clip.length));
	if (at === marker.t) return doc;
	if (clip.markers.some((m, i) => i !== index && m.name === marker.name && m.t === at)) return null;
	const markers = clip.markers.map((m, i) => i === index ? {
		...m,
		t: at
	} : m).sort((a, b) => a.t - b.t);
	return withClip(doc, clipId, (c) => ({
		...c,
		markers
	}));
}
/** Gives a marker (by its place in the clip's list) another name. Null for an invalid name or when that name is taken at its time. */
function renameMarker(doc, clipId, index, name) {
	const clip = doc.clips?.find((c) => c.id === clipId);
	const marker = clip?.markers?.[index];
	if (!clip || !marker || !CLIP_ID.test(name)) return null;
	if (name === marker.name) return doc;
	if (clip.markers.some((m, i) => i !== index && m.name === name && m.t === marker.t)) return null;
	const markers = clip.markers.map((m, i) => i === index ? {
		...m,
		name
	} : m);
	return withClip(doc, clipId, (c) => ({
		...c,
		markers
	}));
}
/** Takes a marker away (by its place in the clip's list). */
function removeMarker(doc, clipId, index) {
	const clip = doc.clips?.find((c) => c.id === clipId);
	if (!clip?.markers?.[index]) return null;
	const markers = clip.markers.filter((_, i) => i !== index);
	return withClip(doc, clipId, (c) => {
		const { markers: _old, ...rest } = c;
		return markers.length ? {
			...rest,
			markers
		} : rest;
	});
}
/** The next free range name in a clip: range1, range2, ... */
function nextRangeName(clip) {
	const used = new Set((clip?.ranges ?? []).map((r) => r.name));
	let n = 1;
	while (used.has(`range${n}`)) n++;
	return `range${n}`;
}
/** The ends of a range cut to the clip and rounded, at least 1 ms apart; null when the clip has no room for it. */
function rangeEnds(clip, start, end) {
	const a = Math.round(Math.min(Math.max(Math.min(start, end), 0), clip.length));
	const b = Math.round(Math.min(Math.max(Math.max(start, end), 0), clip.length));
	return b > a ? [a, b] : null;
}
/**
* Names a part of a clip, `start` to `end` ms (in either order), so a story, a scene or a game can play only that part.
* Null for a name that is not a valid id or is taken, an empty part, or too many ranges.
*/
function addRange(doc, clipId, name, start, end) {
	if (!CLIP_ID.test(name)) return null;
	const clip = doc.clips?.find((c) => c.id === clipId);
	if (!clip || (clip.ranges?.length ?? 0) >= 100 || clip.ranges?.some((r) => r.name === name)) return null;
	const ends = rangeEnds(clip, start, end);
	if (!ends) return null;
	const ranges = [...clip.ranges ?? [], {
		name,
		start: ends[0],
		end: ends[1]
	}].sort((x, y) => x.start - y.start || x.end - y.end);
	return withClip(doc, clipId, (c) => ({
		...c,
		ranges
	}));
}
/** Gives a range (by its place in the clip's list) other ends. Null when it is unknown or would be empty. */
function setRangeEnds(doc, clipId, index, start, end) {
	const clip = doc.clips?.find((c) => c.id === clipId);
	const range = clip?.ranges?.[index];
	if (!clip || !range) return null;
	const ends = rangeEnds(clip, start, end);
	if (!ends) return null;
	if (ends[0] === range.start && ends[1] === range.end) return doc;
	const ranges = clip.ranges.map((r, i) => i === index ? {
		...r,
		start: ends[0],
		end: ends[1]
	} : r).sort((x, y) => x.start - y.start || x.end - y.end);
	return withClip(doc, clipId, (c) => ({
		...c,
		ranges
	}));
}
/** Renames a range (by its place in the clip's list). Null for an invalid or taken name. */
function renameRange(doc, clipId, index, name) {
	const clip = doc.clips?.find((c) => c.id === clipId);
	const range = clip?.ranges?.[index];
	if (!clip || !range || !CLIP_ID.test(name)) return null;
	if (name === range.name) return doc;
	if (clip.ranges.some((r, i) => i !== index && r.name === name)) return null;
	const ranges = clip.ranges.map((r, i) => i === index ? {
		...r,
		name
	} : r);
	return withClip(doc, clipId, (c) => ({
		...c,
		ranges
	}));
}
/** Takes a range away (by its place in the clip's list). */
function removeRange(doc, clipId, index) {
	const clip = doc.clips?.find((c) => c.id === clipId);
	if (!clip?.ranges?.[index]) return null;
	const ranges = clip.ranges.filter((_, i) => i !== index);
	return withClip(doc, clipId, (c) => {
		const { ranges: _old, ...rest } = c;
		return ranges.length ? {
			...rest,
			ranges
		} : rest;
	});
}
/**
* Sets how a state is entered and where it leads: `blend` is ms of fade from the state before (0 is a cut) and `next` is
* the state to go to when a clip that plays once has ended (`null` takes it away). Null when the state or target is unknown.
*/
function setStateLink(doc, stateId, link) {
	const state = doc.states?.find((s) => s.id === stateId);
	if (!state || !doc.states) return null;
	if (typeof link.next === "string" && !doc.states.some((s) => s.id === link.next)) return null;
	const { blend: _b, next: _n, speed: _s, ...rest } = state;
	const blend = link.blend !== void 0 ? Math.min(Math.max(link.blend, 0), 1e4) : state.blend;
	const next = link.next === void 0 ? state.next : link.next ?? void 0;
	const speed = link.speed === void 0 ? state.speed : link.speed === null ? void 0 : Math.round(Math.min(Math.max(link.speed, -1e5), 1e5));
	const made = {
		...rest,
		...blend ? { blend: Math.round(blend) } : {},
		...next !== void 0 ? { next } : {},
		...speed !== void 0 ? { speed } : {}
	};
	return {
		...doc,
		states: doc.states.map((s) => s.id === stateId ? made : s)
	};
}
/**
* Lets another clip drive some nodes of a state while the rest follow the state's own clip: `nodes` and everything under
* them. Null when the state, the clip or a node is unknown, or the clip is the state's own.
*/
function addStateLayer(doc, stateId, clip, nodes) {
	const state = doc.states?.find((s) => s.id === stateId);
	if (!state || !doc.states || !nodes.length || state.clip === clip) return null;
	if (!doc.clips?.some((c) => c.id === clip)) return null;
	if (nodes.some((n) => !doc.nodes.some((x) => x.id === n))) return null;
	if ((state.layers?.length ?? 0) >= 8) return null;
	const layers = [...state.layers ?? [], {
		clip,
		nodes: [...new Set(nodes)]
	}];
	return {
		...doc,
		states: doc.states.map((s) => s.id === stateId ? {
			...s,
			layers
		} : s)
	};
}
/** Takes a layer off a state (by its place in the state's list). */
function removeStateLayer(doc, stateId, index) {
	const state = doc.states?.find((s) => s.id === stateId);
	if (!state?.layers?.[index] || !doc.states) return null;
	const layers = state.layers.filter((_, i) => i !== index);
	const { layers: _old, ...rest } = state;
	const made = layers.length ? {
		...rest,
		layers
	} : rest;
	return {
		...doc,
		states: doc.states.map((s) => s.id === stateId ? made : s)
	};
}
//#endregion
//#region ../animation/src/deform.ts
/** The offsets at `t` ms: each point moved between the keys either side, eased by the earlier key's `ease`. */
function sampleDeform(keys, t) {
	if (!keys?.length) return void 0;
	const sorted = [...keys].sort((a, b) => a.t - b.t);
	const first = sorted[0];
	const last = sorted[sorted.length - 1];
	if (t <= first.t) return first.offsets;
	if (t >= last.t) return last.offsets;
	let i = 1;
	while (sorted[i].t < t) i++;
	const from = sorted[i - 1];
	const to = sorted[i];
	const span = to.t - from.t;
	if (span <= 0) return to.offsets;
	const k = easeOf(from, (t - from.t) / span);
	const n = Math.max(from.offsets.length, to.offsets.length);
	const out = [];
	for (let j = 0; j < n; j++) {
		const a = from.offsets[j] ?? [0, 0];
		const b = to.offsets[j] ?? [0, 0];
		out.push([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]);
	}
	return out;
}
var round$5 = (n) => Math.round(n * 1e4) / 1e4 || 0;
/** A node's mesh, if it is a picture or sprite with one. */
function meshOf(doc, id) {
	const node = doc.nodes.find((n) => n.id === id);
	return node && (node.type === "image" || node.type === "sprite") ? node.mesh : void 0;
}
/**
* Keys a mesh point's offset at `t` in a clip (Animate): the key holds every point, the others as they are at `t`, so
* nothing else moves. A key within a hair of `t` is replaced. Null without the clip or the mesh point.
*/
function setDeformPoint(doc, clipId, id, t, index, offset) {
	return setDeformPoints(doc, clipId, id, t, /* @__PURE__ */ new Map([[index, offset]]));
}
/** As `setDeformPoint`, for several points at once (a selection dragged together). */
function setDeformPoints(doc, clipId, id, t, moved) {
	const mesh = meshOf(doc, id);
	const clip = doc.clips?.find((c) => c.id === clipId);
	if (!mesh || !clip || [...moved.keys()].some((i) => !(i >= 0 && i < mesh.points.length))) return null;
	const keys = clip.deform?.[id] ?? [];
	const now = sampleDeform(keys, t);
	const offsets = mesh.points.map((_, i) => {
		const m = moved.get(i) ?? now?.[i] ?? [0, 0];
		return [round$5(m[0]), round$5(m[1])];
	});
	const at = Math.round(t);
	const old = keys.find((k) => Math.abs(k.t - at) <= KEY_EPSILON);
	const key = {
		t: old?.t ?? at,
		offsets,
		...old?.ease ? { ease: old.ease } : {},
		...old?.curve ? { curve: old.curve } : {}
	};
	const next = [...keys.filter((k) => k !== old), key].sort((a, b) => a.t - b.t);
	return {
		...doc,
		clips: doc.clips.map((c) => c.id === clipId ? {
			...c,
			deform: {
				...c.deform ?? {},
				[id]: next
			}
		} : c)
	};
}
/** Moves mesh points to new places on the picture (Setup: the mesh is re-shaped, the picture going with it). */
function moveMeshPoints(doc, id, moved) {
	const mesh = meshOf(doc, id);
	if (!mesh) return null;
	const clamp = (n) => Math.min(1.5, Math.max(-.5, round$5(n)));
	const points = mesh.points.map((p, i) => {
		const m = moved.get(i);
		return m ? [clamp(m[0]), clamp(m[1])] : p;
	});
	return {
		...doc,
		nodes: doc.nodes.map((n) => n.id === id && (n.type === "image" || n.type === "sprite") && n.mesh ? {
			...n,
			mesh: {
				...n.mesh,
				points
			}
		} : n)
	};
}
//#endregion
//#region ../animation/src/travel.ts
/**
* Travel speed and the distance worked out from it (plan 035, "A game sprite in a scene"). A clip's `travel` keys are
* a speed in pixels a second; the distance travelled is its running total over time. It is worked out from the keys
* each time it is asked (never added up frame by frame), so scrubbing to any moment gives the same distance and it
* never drifts. Between keys the total follows the easing exactly: the polynomial easings in closed form, the others
* (bounce, elastic, a custom curve) by Gauss-Legendre quadrature fine enough to be exact on screen.
*/
/** ∫₀ᵏ ease(u) du for the easings that have a closed form. */
function closedEaseIntegral(ease, k) {
	switch (ease) {
		case "linear": return k * k / 2;
		case "hold": return 0;
		case "in": return k ** 4 / 4;
		case "out": return k + ((1 - k) ** 4 - 1) / 4;
		case "inOut": return k < .5 ? k ** 4 : k - .5 + (2 - 2 * k) ** 4 / 16;
		case "back": return k + 2.70158 * ((k - 1) ** 4 - 1) / 4 + 1.70158 * ((k - 1) ** 3 + 1) / 3;
		default: return;
	}
}
var GL_X = [
	0,
	-.5384693101056831,
	.5384693101056831,
	-.906179845938664,
	.906179845938664
];
var GL_W = [
	.5688888888888889,
	.47862867049936647,
	.47862867049936647,
	.23692688505618908,
	.23692688505618908
];
/** Subintervals for the quadrature: each is a small part of a segment, so a bounce's corners cost little. */
var PIECES = 48;
/** ∫₀ᵏ of the easing that starts at `key` (its custom curve, else its named easing), for k in 0 to 1. */
function easeIntegral(key, k) {
	if (k <= 0) return 0;
	const to = Math.min(k, 1);
	if (!key.curve) {
		const closed = closedEaseIntegral(key.ease ?? "linear", to);
		if (closed !== void 0) return closed;
	}
	const h = to / PIECES;
	let sum = 0;
	for (let i = 0; i < PIECES; i++) {
		const mid = (i + .5) * h;
		for (let j = 0; j < GL_X.length; j++) sum += GL_W[j] * easeOf(key, mid + GL_X[j] * h / 2);
	}
	return sum * h / 2;
}
/**
* The running total of a track's value from 0 to `t` ms (value times ms). Before the first key the value holds at the
* first key's, after the last at the last key's, as `sampleTrack` gives it; no keys gives 0.
*/
function trackIntegral(frames, t) {
	if (!frames?.length || !(t > 0)) return 0;
	const sorted = frames.every((f, i) => i === 0 || f.t >= frames[i - 1].t) ? frames : [...frames].sort((a, b) => a.t - b.t);
	const first = sorted[0];
	let total = Math.min(t, first.t) * first.value;
	if (t <= first.t) return total;
	for (let i = 1; i < sorted.length; i++) {
		const from = sorted[i - 1];
		const to = sorted[i];
		const span = to.t - from.t;
		if (span <= 0) continue;
		const k = Math.min((t - from.t) / span, 1);
		total += span * (from.value * k + (to.value - from.value) * easeIntegral(from, k));
		if (t <= to.t) return total;
	}
	const last = sorted[sorted.length - 1];
	return total + (t - last.t) * last.value;
}
/**
* How far the clip's travel speed has carried something `time` ms after the clip started playing, in pixels. A
* looping clip goes on adding a whole clip's distance each time round, and a ping-pong one plays its speeds backwards
* on the way back (still moving forward when they are positive); a clip that plays once or holds keeps its last speed
* after the end. `undefined` when the clip has no travel keys.
*/
function travelDistance(clip, time, repeat) {
	const keys = clip?.travel;
	if (!clip || !keys?.length) return void 0;
	const len = clip.length;
	if (repeat !== void 0 && len > 0) {
		const loop = clip.loop === "ping-pong" ? "ping-pong" : "loop";
		const end = repeat * len;
		const played = travelDistance({
			...clip,
			loop
		}, Math.min(time, end));
		if (!(time > end)) return played;
		const speed = sampleTrack(keys, playTime(clip.loop, len, end, repeat)) ?? 0;
		return played + (time - end) * speed / 1e3;
	}
	const at = (ms) => trackIntegral(keys, ms) / 1e3;
	if (!(time > 0)) return 0;
	if (!(len > 0)) return at(time);
	switch (clip.loop) {
		case "loop": {
			const rounds = Math.floor(time / len);
			return rounds * at(len) + at(time - rounds * len);
		}
		case "ping-pong": {
			const whole = at(len);
			const rounds = Math.floor(time / (2 * len));
			const m = time - rounds * 2 * len;
			return rounds * 2 * whole + (m <= len ? at(m) : 2 * whole - at(2 * len - m));
		}
		default: return at(time);
	}
}
/**
* The parameter values a clip sets at `local` ms of its own time: its keyed parameters, and `distance` from its travel
* speed at `time` ms since it started playing. Only what the clip keys is there.
*/
function clipParams(clip, local, time, repeat) {
	const out = {};
	if (!clip) return out;
	for (const [id, frames] of Object.entries(clip.params ?? {})) {
		const value = sampleTrack(frames, local);
		if (value !== void 0) out[id] = value;
	}
	const distance = travelDistance(clip, time, repeat);
	if (distance !== void 0) out.distance = distance;
	return out;
}
//#endregion
//#region ../animation/src/stateTravel.ts
/** The sprite that sets the speed, and the speeds of its states. */
function leadOf(doc, clip, library) {
	for (const node of doc.nodes) {
		if (node.type !== "instance" || !clip.tracks[node.id]?.state?.length) continue;
		const inside = resolveAnimation(doc, node.src, library);
		if (!inside?.states?.some((s) => s.speed !== void 0)) continue;
		return {
			node,
			speeds: new Map(inside.states.map((s) => [s.id, s.speed ?? 0])),
			blends: new Map(inside.states.map((s) => [s.id, s.blend ?? 0]))
		};
	}
}
/**
* The speed as travel keys over one time round of the clip (px/s), with `before` the state playing before the first
* key: a pair of keys where the speed jumps (a cut, a turn), a straight line through a fade.
*/
function keysFor(clip, lead, before) {
	const { node, speeds, blends } = lead;
	const tracks = clip.tracks[node.id];
	const keys = [...tracks.state].sort((a, b) => a.t - b.t);
	const rest = node.facing === "left" ? -1 : 1;
	const facing = (t, left) => {
		const frames = tracks.facing;
		if (!frames?.length) return rest;
		const at = left ? frames.filter((f) => f.t < t) : frames.filter((f) => f.t <= t);
		return (at.length ? at[at.length - 1].value : sampleTrack(frames, t) ?? rest) < 0 ? -1 : 1;
	};
	const switches = [];
	let playing = before;
	for (const k of keys) {
		if (k.state === playing) continue;
		switches.push({
			t: k.t,
			to: k.state,
			blend: blends.get(k.state) ?? 0
		});
		playing = k.state;
	}
	/** How fast, unsigned, at `t` (just before it with `left`): fading from where it was to the new state's speed. */
	const size = (t, left) => {
		let value = speeds.get(before) ?? 0;
		for (const s of switches) {
			if (left ? s.t >= t : s.t > t) break;
			const from = value;
			const to = speeds.get(s.to) ?? 0;
			const k = s.blend > 0 ? Math.min(1, (t - s.t) / s.blend) : 1;
			value = from + (to - from) * k;
		}
		return value * (node.speed ?? 1);
	};
	const times = /* @__PURE__ */ new Set([0]);
	for (const s of switches) {
		times.add(s.t);
		if (s.blend > 0) times.add(s.t + s.blend);
	}
	for (const f of tracks.facing ?? []) times.add(f.t);
	const out = [];
	for (const t of [...times].sort((a, b) => a - b)) {
		const leftValue = size(t, true) * facing(t, true);
		const value = size(t, false) * facing(t, false);
		if (t > 0 && Math.abs(leftValue - value) > 1e-9) out.push({
			t,
			value: leftValue
		});
		out.push({
			t,
			value
		});
	}
	return out;
}
/**
* How far the nested sprite's states have carried it `time` ms after the clip started playing, in pixels, as
* `travelDistance` adds up a keyed speed. `undefined` when the clip keys its own travel speed, or no nested sprite
* with State keys has a state with a speed.
*/
function stateTravelDistance(doc, clip, time, repeat, library) {
	if (!clip || clip.travel?.length) return void 0;
	const lead = leadOf(doc, clip, library);
	if (!lead) return void 0;
	const keys = [...clip.tracks[lead.node.id].state].sort((a, b) => a.t - b.t);
	const first = keysFor(clip, lead, keys[0].state);
	if (!(clip.loop === "loop" && clip.length > 0 && repeat === void 0)) return travelDistance({
		...clip,
		travel: first
	}, time, repeat);
	const later = keysFor(clip, lead, keys[keys.length - 1].state);
	const at = (frames, ms) => trackIntegral(frames, ms) / 1e3;
	if (!(time > 0)) return 0;
	if (time <= clip.length) return at(first, time);
	const rounds = Math.floor(time / clip.length);
	return at(first, clip.length) + (rounds - 1) * at(later, clip.length) + at(later, time - rounds * clip.length);
}
/** The travel speed the nested sprite's states give at `local` ms of the clip (px/s), as `stateTravelDistance` adds it up. */
function stateTravelSpeed(doc, clip, local, library) {
	if (!clip || clip.travel?.length) return void 0;
	const lead = leadOf(doc, clip, library);
	if (!lead) return void 0;
	return sampleTrack(keysFor(clip, lead, [...clip.tracks[lead.node.id].state].sort((a, b) => a.t - b.t)[0].state), local);
}
//#endregion
//#region ../animation/src/spring.ts
/** Steps a second, and how many steps between checkpoints. */
var SPRING_RATE = 120;
var CHECK_EVERY = 30;
/** How hard moving air pushes a chain with no `air` set, px/s² for each px/s. */
var SPRING_AIR = 10;
/** The chains of an animation: each bone with a Spring, with the bones under it (a Spring lower down starts its own). */
function springChains(doc) {
	const hierarchy = hierarchyOf(doc);
	const out = [];
	const owner = /* @__PURE__ */ new Map();
	for (const { node, parent } of hierarchy) {
		const spring = node.behaviors?.find((b) => b.type === "spring");
		if (node.type !== "bone") continue;
		if (spring) {
			const chain = {
				spring,
				links: [node]
			};
			out.push(chain);
			owner.set(node.id, chain);
			continue;
		}
		const up = parent >= 0 ? owner.get(hierarchy[parent].node.id) : void 0;
		if (up) {
			up.links.push(node);
			owner.set(node.id, up);
		}
	}
	return out;
}
/** How many recent steps a cache keeps: a second at `SPRING_RATE`, past the longest Afterimage. */
var RECENT = 128;
var wrapAngle$1 = (a) => Math.atan2(Math.sin(a), Math.cos(a));
var clone = (s) => ({
	links: s.links.map((c) => c.map((l) => ({
		p: [...l.p],
		v: [...l.v]
	}))),
	lags: s.lags.map((c) => [...c])
});
/** One step of the chains toward `frame`, from `before` (none: the first step, at rest where the keys put them). */
function advance(chains, frame, before) {
	const dt = 1 / 120;
	const byId = new Map(frame.pose.map((p) => [p.id, p]));
	const links = [];
	const lags = [];
	chains.forEach((chain, ci) => {
		const { spring } = chain;
		const w = 2 * Math.PI * spring.stiffness;
		const k = w * w;
		const c = 2 * Math.min(1, Math.max(0, spring.damping)) * w;
		const wind = spring.param !== void 0 ? (frame.params[spring.param] ?? 0) * 100 : 0;
		const air = spring.air ?? 10;
		const push = [(wind - frame.travel) * air, spring.gravity ?? 0];
		const index = new Map(chain.links.map((b, i) => [b.id, i]));
		const now = [];
		const states = [];
		const chainLags = [];
		chain.links.forEach((bone, i) => {
			const at = byId.get(bone.id);
			const m = at ? multiply(frame.outer, at.matrix) : frame.outer;
			const keyedStart = applyToPoint(m, 0, 0);
			const keyedTip = applyToPoint(m, bone.length || 1, 0);
			const keyed = Math.atan2(keyedTip[1] - keyedStart[1], keyedTip[0] - keyedStart[0]);
			const up = bone.parent !== void 0 ? index.get(bone.parent) : void 0;
			const length = Math.hypot(keyedTip[0] - keyedStart[0], keyedTip[1] - keyedStart[1]) * (bone.length ? 1 : 0);
			let start = keyedStart;
			let target = keyed;
			if (up !== void 0) {
				const parent = now[up];
				const turn = parent.angle - parent.keyed;
				const dx = keyedStart[0] - parent.keyedStart[0];
				const dy = keyedStart[1] - parent.keyedStart[1];
				start = [parent.start[0] + dx * Math.cos(turn) - dy * Math.sin(turn), parent.start[1] + dx * Math.sin(turn) + dy * Math.cos(turn)];
				target = keyed + turn;
			}
			const goal = [start[0] + length * Math.cos(target), start[1] + length * Math.sin(target)];
			const was = before?.links[ci]?.[i];
			const s = was ? {
				p: [...was.p],
				v: [...was.v]
			} : {
				p: [...goal],
				v: [0, 0]
			};
			if (was && length > 0) {
				const from = [...s.p];
				s.v[0] += (k * (goal[0] - s.p[0]) - c * s.v[0] + push[0]) * dt;
				s.v[1] += (k * (goal[1] - s.p[1]) - c * s.v[1] + push[1]) * dt;
				s.p[0] += s.v[0] * dt;
				s.p[1] += s.v[1] * dt;
				const d = Math.hypot(s.p[0] - start[0], s.p[1] - start[1]) || 1;
				s.p = [start[0] + (s.p[0] - start[0]) / d * length, start[1] + (s.p[1] - start[1]) / d * length];
				s.v = [(s.p[0] - from[0]) / dt, (s.p[1] - from[1]) / dt];
			} else if (length > 0) s.p = goal;
			const angle = length > 0 ? Math.atan2(s.p[1] - start[1], s.p[0] - start[0]) : target;
			now.push({
				start,
				angle,
				keyedStart,
				keyed
			});
			states.push(s);
			const flip = m[0] * m[3] - m[1] * m[2] < 0 ? -1 : 1;
			chainLags.push(flip * wrapAngle$1(angle - target));
		});
		links.push(states);
		lags.push(chainLags);
	});
	return {
		links,
		lags
	};
}
/** The step `n` (at n / SPRING_RATE s), from the cache's nearest checkpoint or last step before it. */
function stepAt(chains, frameAt, n, cache) {
	const recent = cache.recent ??= /* @__PURE__ */ new Map();
	const known = recent.get(n);
	if (known) return known;
	let from = -1;
	let step;
	if (cache.last && cache.last.n <= n) {
		from = cache.last.n;
		step = cache.last.step;
	}
	for (const kept of [cache.checkpoints, recent]) for (const [at, was] of kept) if (at <= n && at > from) {
		from = at;
		step = was;
	}
	if (step) step = clone(step);
	for (let i = from + 1; i <= n; i++) {
		step = advance(chains, frameAt(i * 1e3 / 120), step);
		if (i % CHECK_EVERY === 0) cache.checkpoints.set(i, clone(step));
		recent.set(i, step);
		if (recent.size > RECENT) recent.delete(recent.keys().next().value);
	}
	cache.last = {
		n,
		step
	};
	return step;
}
/**
* How far each spring-swung bone turns from where its keys put it at `time` ms (degrees, by bone id), worked out from
* the start: between the two steps either side of it, so it moves smoothly at any frame rate. `frameAt` gives the
* pose without springs at any earlier moment; `cache` keeps the steps for the next sample (one per animation and way
* of playing it). Empty when the animation has no Spring.
*/
function springTurns(doc, time, frameAt, cache) {
	const chains = springChains(doc);
	if (!chains.length) return {};
	const exact = Math.max(0, time) * 120 / 1e3;
	const n = Math.floor(exact);
	const a = stepAt(chains, frameAt, n, cache);
	const k = exact - n;
	const b = k > 1e-6 ? stepAt(chains, frameAt, n + 1, cache) : a;
	const out = {};
	chains.forEach((chain, ci) => chain.links.forEach((bone, i) => {
		const lag = a.lags[ci][i] + wrapAngle$1(b.lags[ci][i] - a.lags[ci][i]) * k;
		out[bone.id] = lag * 180 / Math.PI;
	}));
	return out;
}
/** The caches, by animation and by a key for how it is played (the clip, the instance, the parameters). */
var caches = /* @__PURE__ */ new WeakMap();
function springCache(owner, key) {
	let byKey = caches.get(owner);
	if (!byKey) caches.set(owner, byKey = /* @__PURE__ */ new Map());
	let cache = byKey.get(key);
	if (!cache) {
		if (byKey.size >= 8) byKey.delete(byKey.keys().next().value);
		byKey.set(key, cache = { checkpoints: /* @__PURE__ */ new Map() });
	}
	return cache;
}
/** Whether an animation has a Spring anywhere. */
var hasSprings = (doc) => doc.nodes.some((n) => n.type === "bone" && n.behaviors?.some((b) => b.type === "spring"));
//#endregion
//#region ../animation/src/instancePlay.ts
/**
* A nested animation's State keys turned into the play a game would have (see `stateSwitches`): the state fades in
* from the one before over its blend, a state that plays once goes on to its Then go to, each from its own start.
*/
/** How long a state's clip is, for going on to its Then go to. */
var clipLengthOf = (doc, state) => {
	const s = doc.states?.find((x) => x.id === state);
	return doc.clips?.find((c) => c.id === s?.clip)?.length ?? 0;
};
/** A state played for `elapsed` ms from its start, following its Then go to as a game does: where it is now. */
function followed$1(doc, state, elapsed) {
	let current = state;
	let time = Math.max(elapsed, 0);
	let previous;
	for (let i = 0; i < 256; i++) {
		const after = nextState(doc, current, time);
		if (after === current) break;
		const length = clipLengthOf(doc, current);
		previous = {
			state: current,
			time: length
		};
		time -= length;
		current = after;
	}
	return {
		state: current,
		time,
		...previous ? { previous } : {}
	};
}
/**
* The play a game would have at this moment, from the State keys' switches: the state now (followed through its Then
* go to), its time, and the state it is fading in from. `speed` scales the time inside (0.5 plays it at half speed).
*/
function statePlayAt(doc, switches, speed = 1) {
	const { now, current, previous } = switches;
	const here = followed$1(doc, current.state, (now - current.at) * speed);
	if (here.previous) return {
		state: here.state,
		time: here.time,
		previous: here.previous
	};
	if (!previous) return {
		state: here.state,
		time: here.time
	};
	const was = followed$1(doc, previous.state, (current.at - previous.at) * speed);
	return {
		state: here.state,
		time: here.time,
		previous: {
			state: was.state,
			time: was.time
		}
	};
}
//#endregion
//#region ../animation/src/skin.ts
/**
* Skins and slots. A slot is a picture node with a `slot` name; a skin is a named set of pictures for slots, with an
* optional mirror and small changes to the rest pose. The animation (bones and clips) is the same whichever skin is
* worn. `wearSkins` turns the document and a list of skin names into a document to sample and draw as usual.
*/
/** The slots of a document, in paint order, with the node that holds each. */
function slotsOf(doc) {
	const out = [];
	for (const node of doc.nodes) if (node.type === "image" && node.slot) out.push({
		slot: node.slot,
		node: node.id
	});
	return out;
}
/**
* Wears skins in order: a later skin's picture for a slot replaces an earlier one's, its rest changes add to the others',
* and its `mirror`, when it sets one, wins. Unknown names are skipped. With no skin the document is unchanged.
*/
function wearSkins(doc, wear) {
	const skins = wear.map((id) => doc.skins?.find((s) => s.id === id)).filter((s) => !!s);
	if (!skins.length) return {
		doc,
		mirror: false
	};
	const pictures = /* @__PURE__ */ new Map();
	const rest = /* @__PURE__ */ new Map();
	let mirror = false;
	for (const skin of skins) {
		if (skin.mirror !== void 0) mirror = skin.mirror;
		for (const [slot, src] of Object.entries(skin.pictures ?? {})) pictures.set(slot, src);
		for (const [id, by] of Object.entries(skin.rest ?? {})) {
			const was = rest.get(id) ?? {
				x: 0,
				y: 0,
				rotation: 0
			};
			rest.set(id, {
				x: was.x + (by.x ?? 0),
				y: was.y + (by.y ?? 0),
				rotation: was.rotation + (by.rotation ?? 0)
			});
		}
	}
	const nodes = doc.nodes.map((node) => {
		let out = node;
		const src = node.type === "image" && node.slot ? pictures.get(node.slot) : void 0;
		if (node.type === "image" && src !== void 0) out = {
			...node,
			src
		};
		const by = rest.get(node.id);
		if (by) out = {
			...out,
			x: (node.x ?? 0) + by.x,
			y: (node.y ?? 0) + by.y,
			rotation: (node.rotation ?? 0) + by.rotation
		};
		return out;
	});
	return {
		doc: {
			...doc,
			nodes
		},
		mirror
	};
}
/** The `base` matrix for drawing mirrored: it flips the animation left to right around the middle of its `size`. */
function mirrorBase(doc, base = [
	1,
	0,
	0,
	1,
	0,
	0
]) {
	const [a, b, c, d, e, f] = base;
	const w = doc.size.w;
	return [
		-a,
		-b,
		c,
		d,
		a * w + e,
		b * w + f
	];
}
var same = (doc, next) => next === doc ? doc : next;
/** Makes a picture node a slot, or (with `null`) a plain picture again. Null when the node is not a picture or the name is taken. */
function setSlot(doc, nodeId, slot) {
	const node = doc.nodes.find((n) => n.id === nodeId);
	if (!node || node.type !== "image") return null;
	if (slot !== null && (!isNodeId(slot) || slotsOf(doc).some((s) => s.slot === slot && s.node !== nodeId))) return null;
	const { slot: old, ...rest } = node;
	const next = slot === null ? rest : {
		...node,
		slot
	};
	const nodes = doc.nodes.map((n) => n.id === nodeId ? next : n);
	let out = {
		...doc,
		nodes
	};
	if (old && old !== slot && doc.skins) out = {
		...out,
		skins: doc.skins.map((s) => {
			if (!s.pictures || !(old in s.pictures)) return s;
			const { [old]: moved, ...others } = s.pictures;
			const pictures = slot !== null ? {
				...others,
				[slot]: moved
			} : others;
			const { pictures: _p, ...bare } = s;
			return Object.keys(pictures).length ? {
				...bare,
				pictures
			} : bare;
		})
	};
	return same(doc, out);
}
/** Adds an empty skin. Null when the name is not a valid id or is taken. */
function addSkin(doc, id, mirror) {
	if (!isNodeId(id) || doc.skins?.some((s) => s.id === id) || (doc.skins?.length ?? 0) >= 64) return null;
	return {
		...doc,
		skins: [...doc.skins ?? [], {
			id,
			...mirror !== void 0 ? { mirror } : {}
		}]
	};
}
/** Takes a skin away. */
function removeSkin(doc, id) {
	if (!doc.skins?.some((s) => s.id === id)) return null;
	const skins = doc.skins.filter((s) => s.id !== id);
	const { skins: _old, ...rest } = doc;
	return skins.length ? {
		...rest,
		skins
	} : rest;
}
/** Gives a skin another id. Null when the name is not a valid id or is taken. */
function renameSkin(doc, id, to) {
	if (id === to) return doc;
	if (!isNodeId(to) || !doc.skins?.some((s) => s.id === id) || doc.skins.some((s) => s.id === to)) return null;
	return {
		...doc,
		skins: doc.skins.map((s) => s.id === id ? {
			...s,
			id: to
		} : s)
	};
}
function withSkin(doc, id, change) {
	if (!doc.skins?.some((s) => s.id === id)) return null;
	return {
		...doc,
		skins: doc.skins.map((s) => s.id === id ? change(s) : s)
	};
}
/** Sets the picture a skin puts in a slot (`null` takes it away, so the slot keeps the picture it has). */
function setSkinPicture(doc, skinId, slot, src) {
	if (!slotsOf(doc).some((s) => s.slot === slot)) return null;
	return withSkin(doc, skinId, (skin) => {
		const { [slot]: _gone, ...others } = skin.pictures ?? {};
		const pictures = src === null ? others : {
			...others,
			[slot]: src
		};
		const { pictures: _p, ...bare } = skin;
		return Object.keys(pictures).length ? {
			...bare,
			pictures
		} : bare;
	});
}
/** Sets whether a skin mirrors the sprite (`undefined`: it leaves that to the skins before it). */
function setSkinMirror(doc, skinId, mirror) {
	return withSkin(doc, skinId, (skin) => {
		const { mirror: _m, ...bare } = skin;
		return mirror === void 0 ? bare : {
			...bare,
			mirror
		};
	});
}
/** Sets how a skin changes a node's rest place and turn (all zero or `null` takes the change away). */
function setSkinRest(doc, skinId, nodeId, by) {
	if (!doc.nodes.some((n) => n.id === nodeId)) return null;
	return withSkin(doc, skinId, (skin) => {
		const { [nodeId]: _gone, ...others } = skin.rest ?? {};
		const clean = by && Object.fromEntries(Object.entries(by).filter(([, v]) => v));
		const rest = clean && Object.keys(clean).length ? {
			...others,
			[nodeId]: clean
		} : others;
		const { rest: _r, ...bare } = skin;
		return Object.keys(rest).length ? {
			...bare,
			rest
		} : bare;
	});
}
//#endregion
//#region ../animation/src/instanceView.ts
var DEFAULT_SIZE$1 = [64, 64];
/** How deep instances go; past it an instance is left empty, so an animation holding itself ends. */
var MAX_DEPTH = 8;
/** The size an instance is drawn at: its own `size`, else the size of the animation inside, else a small square. */
function instanceSize(node, inside) {
	if (node.size) return node.size;
	return inside ? [inside.size.w, inside.size.h] : DEFAULT_SIZE$1;
}
/** The plays a Repeat stands for: a count, or forever. Left out: as the clip's own loop says. */
var repeatPlays = (repeat) => repeat === "forever" ? Infinity : repeat;
/**
* The animation inside an instance as it is at this moment: the animation (wearing the instance's skins), its pose
* (the states its State keys switch to, as a game switches them, else its clip at the instance's time, repeated as
* set) and `base`, which takes its space to where `m` (the instance's matrix, on the canvas) puts it: from its own 0, 0
* at the instance's pivot, scaled to the instance's size, mirrored by a mirroring skin or by facing the other way from the one it was drawn facing (both: not).
* Drawing it and gathering its lights both start here.
*/
function instanceView(node, p, inside, m, options = {}) {
	const worn = wearSkins(inside, node.wear ?? []);
	const child = worn.doc;
	const clip = p.clip !== void 0 && child.clips?.some((c) => c.id === p.clip) ? p.clip : void 0;
	const repeat = repeatPlays(node.repeat);
	const springs = {
		...options.noSprings ? { noSprings: true } : p.springs ? { springs: p.springs } : {},
		...options.noParticles ? { noParticles: true } : {}
	};
	const pose = p.states && child.states?.length ? sampleState(child, statePlayAt(child, p.states, node.speed ?? 1), springs) : samplePose(child, {
		...clip ? { clip } : {},
		time: p.elapsed ?? 0,
		...repeat !== void 0 ? { repeat } : {},
		...springs
	});
	const [w, h] = instanceSize(node, child);
	const pivot = node.pivot ?? [.5, .5];
	let base = multiply(m, [
		w / child.size.w,
		0,
		0,
		h / child.size.h,
		-pivot[0] * w,
		-pivot[1] * h
	]);
	const turned = !!p.mirrored !== (inside.faces === "left");
	if (worn.mirror !== turned) base = mirrorBase(child, base);
	return {
		doc: child,
		pose,
		base
	};
}
//#endregion
//#region ../animation/src/stateKeys.ts
/**
* The State keys' switches at a moment of the clip that holds them: `local` is the clip's own time, `time` ms since it
* started playing. A key is a switch when it names another state than the key before it, or has `restart`; a key naming
* the state already playing lets it play on. Before the first key the first key's state plays, from the start (a first
* key with `restart` starts it again there). A looping clip goes on round: a state keyed last plays on into the next time
* round until a key switches it, and one that is the only state keyed plays on without starting again (unless its key
* restarts it, each time round).
*/
function stateSwitches(keys, clip, local, time) {
	if (!keys.length) return void 0;
	const sorted = keys.every((k, i) => i === 0 || k.t >= keys[i - 1].t) ? keys : [...keys].sort((a, b) => a.t - b.t);
	const n = sorted.length;
	const looping = clip.loop === "loop" && clip.length > 0;
	const round = looping ? Math.floor(time / clip.length) : 0;
	const now = looping ? time : local;
	const at = looping ? time - round * clip.length : local;
	const keyOf = (v) => {
		const r = Math.floor(v / n);
		const k = sorted[v - r * n];
		return {
			state: k.state,
			at: r * clip.length + k.t,
			restart: k.restart === true
		};
	};
	const fromStart = (state) => ({
		state,
		at: 0
	});
	let found = -1;
	for (let i = 0; i < n; i++) if (sorted[i].t <= at) found = i;
	const v = found >= 0 ? round * n + found : looping && round > 0 ? round * n - 1 : -1;
	if (v < 0) return {
		now,
		current: fromStart(sorted[0].state)
	};
	if (sorted.every((k) => k.state === sorted[0].state && !k.restart)) return {
		now,
		current: fromStart(sorted[0].state)
	};
	const isSwitch = (w) => {
		const k = keyOf(w);
		return k.restart || w > 0 && keyOf(w - 1).state !== k.state;
	};
	/** The switch that started what key `w` plays: that key or one before it; `null` when it plays from the start. */
	const switchOf = (w) => {
		let s = w;
		while (!isSwitch(s)) {
			if (s === 0) return null;
			s--;
		}
		return s;
	};
	const pick = ({ state, at: when }) => ({
		state,
		at: when
	});
	const first = switchOf(v);
	if (first === null) return {
		now,
		current: fromStart(keyOf(v).state)
	};
	const current = pick(keyOf(first));
	if (first === 0) return {
		now,
		current,
		previous: fromStart(keyOf(0).state)
	};
	const before = switchOf(first - 1);
	return {
		now,
		current,
		previous: before === null ? fromStart(keyOf(first - 1).state) : pick(keyOf(before))
	};
}
//#endregion
//#region ../animation/src/hit.ts
/** Half the width of the strip a bone can be picked by, in its own pixels. */
var BONE_HALF = 8;
/** Where a node's pivot is in its own pixels: a group's `origin`, otherwise 0, 0. */
var originOf = (node) => node.type === "group" && node.origin ? node.origin : [0, 0];
var isDrawn = (node) => node.type === "image" || node.type === "shape" || node.type === "sprite" || node.type === "instance" || node.type === "bone";
function localRect(node, size) {
	if (node.type === "bone") return [
		0,
		-8,
		node.length,
		8
	];
	const pivot = node.pivot ?? [.5, .5];
	const [w, h] = size;
	return [
		-pivot[0] * w,
		-pivot[1] * h,
		(1 - pivot[0]) * w,
		(1 - pivot[1]) * h
	];
}
/** The boxes of every node at a pose, in painter order (the order `hierarchyOf` gives). */
function boxesOf(doc, pose, sizeOf) {
	const out = [];
	hierarchyOf(doc).forEach(({ node }, i) => {
		const p = pose[i];
		if (!p || node.type === "light" && node.kind === "ambient") return;
		const [px, py] = applyToPoint(p.matrix, ...originOf(node));
		const box = {
			id: node.id,
			pivot: {
				x: px,
				y: py
			}
		};
		if (isDrawn(node) || node.type === "camera") {
			const [l, t, r, b] = node.type === "camera" ? [
				-doc.size.w / 2,
				-doc.size.h / 2,
				doc.size.w / 2,
				doc.size.h / 2
			] : localRect(node, sizeOf(node, p.picture));
			const at = (x, y) => {
				const [wx, wy] = applyToPoint(node.type === "sprite" ? pictureMatrix(p) : p.matrix, x, y);
				return {
					x: wx,
					y: wy
				};
			};
			box.corners = [
				at(l, t),
				at(r, t),
				at(r, b),
				at(l, b)
			];
			if (node.type === "bone") box.bone = { tip: at(node.length, 0) };
		}
		out.push(box);
	});
	const entries = hierarchyOf(doc);
	const byId = new Map(out.map((b) => [b.id, b]));
	entries.forEach(({ node }, i) => {
		const p = pose[i];
		const box = byId.get(node.id);
		if (node.type !== "group" || !p || !box) return;
		const own = invert(p.matrix);
		if (!own) return;
		const points = entries.filter((e) => e.node.id !== node.id && isWithinGroup(doc, e.node.id, node.id)).flatMap((e) => {
			const b = byId.get(e.node.id);
			if (!b || e.node.type === "group") return [];
			return b.corners ?? [b.pivot, ...b.bone ? [b.bone.tip] : []];
		}).map((q) => applyToPoint(own, q.x, q.y));
		if (!points.length) return;
		const xs = points.map((q) => q[0]);
		const ys = points.map((q) => q[1]);
		const [l, t, r, b] = [
			Math.min(...xs),
			Math.min(...ys),
			Math.max(...xs),
			Math.max(...ys)
		];
		const at = (x, y) => {
			const [wx, wy] = applyToPoint(p.matrix, x, y);
			return {
				x: wx,
				y: wy
			};
		};
		box.corners = [
			at(l, t),
			at(r, t),
			at(r, b),
			at(l, b)
		];
	});
	return out;
}
/** `id` is inside the group `of` (at any depth). */
function isWithinGroup(doc, id, of) {
	const byId = new Map(doc.nodes.map((n) => [n.id, n]));
	for (let at = byId.get(id)?.parent; at !== void 0; at = byId.get(at)?.parent) if (at === of) return true;
	return false;
}
/**
* The front-most layer under a point, or `null`. A bone is picked before the pictures over it: bones are drawn on top
* as thin outlines, and a picture that covers one would otherwise make it impossible to click. Groups and anchors have
* no area, so they are picked in the layer list.
*/
function hitTest(doc, pose, point, sizeOf, skip) {
	const entries = hierarchyOf(doc);
	const order = drawOrderOf(doc, pose);
	const under = (wantBone) => {
		for (let k = order.length - 1; k >= 0; k--) {
			const i = order[k];
			const { node } = entries[i];
			const p = pose[i];
			if (!p || !isDrawn(node) || p.alpha <= 0 || skip?.has(node.id) || node.type === "bone" !== wantBone) continue;
			const inverse = invert(node.type === "sprite" ? pictureMatrix(p) : p.matrix);
			if (!inverse) continue;
			const [x, y] = applyToPoint(inverse, point.x, point.y);
			const [l, t, r, b] = localRect(node, sizeOf(node, p.picture));
			if (x >= l && x <= r && y >= t && y <= b) return node.id;
		}
		return null;
	};
	for (let k = order.length - 1; k >= 0; k--) {
		const i = order[k];
		const { node } = entries[i];
		const p = pose[i];
		const marked = node.type === "light" && node.kind !== "ambient" || node.type === "emitter";
		if (!p || !marked || skip?.has(node.id)) continue;
		if (Math.hypot(point.x - p.matrix[4], point.y - p.matrix[5]) <= 14) return node.id;
	}
	const camera = entries.findIndex((e) => e.node.type === "camera");
	const shot = pose[camera];
	if (shot && !skip?.has(entries[camera].node.id)) {
		const [hw, hh] = [doc.size.w / 2, doc.size.h / 2];
		if (distanceToPolyline([
			[-hw, -hh],
			[hw, -hh],
			[hw, hh],
			[-hw, hh],
			[-hw, -hh]
		].map(([x, y]) => applyToPoint(shot.matrix, x, y)), point.x, point.y) <= 8) return entries[camera].node.id;
	}
	for (let k = order.length - 1; k >= 0; k--) {
		const i = order[k];
		const { node } = entries[i];
		const p = pose[i];
		if (!p || node.type !== "path" || skip?.has(node.id)) continue;
		if (distanceToPolyline(pathPolyline(node, p.matrix), point.x, point.y) <= 8) return node.id;
	}
	return under(true) ?? under(false);
}
/**
* How long a spot or directional light's arrow is, in screen pixels: its tip is the grip that aims the light (the stage
* draws it, the stage tool turns the layer by it).
*/
var LIGHT_ARROW_PX = 60;
/** How near a light's or an emitter's place a press picks it, in the animation's pixels. */
var LIGHT_HIT = 14;
/** How near a path's line a press picks it, in the animation's pixels. */
var PATH_HIT = 8;
/** The matrix of a node's parent at a pose (the identity for a top-level node). */
function parentMatrixOf(doc, pose, id) {
	const entries = hierarchyOf(doc);
	const index = entries.findIndex((e) => e.node.id === id);
	return pose[index < 0 ? -1 : entries[index].parent]?.matrix ?? [
		1,
		0,
		0,
		1,
		0,
		0
	];
}
/**
* Where a node's rest place goes when it is dragged by `by` (in the animation's space): the move is turned into the
* parent's space, so a child of a turned or scaled parent follows the pointer.
*/
function movedRest(node, parent, by) {
	const inverse = invert([
		parent[0],
		parent[1],
		parent[2],
		parent[3],
		0,
		0
	]);
	const dx = inverse ? inverse[0] * by.x + inverse[2] * by.y : by.x;
	const dy = inverse ? inverse[1] * by.x + inverse[3] * by.y : by.y;
	return {
		x: (node.x ?? 0) + dx,
		y: (node.y ?? 0) + dy
	};
}
var DEG$1 = 180 / Math.PI;
/**
* The rotation (degrees) after turning around `center` from where the pointer started (`from`) to where it is (`to`).
* A mirrored parent turns the other way on screen, so the sign follows it.
*/
function turnedRest(start, center, from, to, parent) {
	const a = Math.atan2(from.y - center.y, from.x - center.x);
	let delta = (Math.atan2(to.y - center.y, to.x - center.x) - a) * DEG$1;
	if (delta > 180) delta -= 360;
	if (delta < -180) delta += 360;
	return start + (parent[0] * parent[3] - parent[1] * parent[2] < 0 ? -delta : delta);
}
/** The scale after pulling a corner from `from` to `to`, measured from `center`: twice as far is twice as big. */
function scaledRest(start, center, from, to) {
	const before = Math.hypot(from.x - center.x, from.y - center.y);
	if (before < 1e-6) return start;
	return start * (Math.hypot(to.x - center.x, to.y - center.y) / before);
}
/**
* How much a corner pull scales a picture on its own two axes: `corner` (where the pulled corner was) goes to `to`
* while `anchor` stays put. Proportional by default (twice as far from the anchor is twice as big); `free` takes each
* axis by itself. Neither goes below 0.01 of what it was, so a picture never flips or vanishes.
*/
function cornerScale(matrix, anchor, corner, to, free) {
	const MIN = .01;
	if (free) {
		const own = invert(matrix);
		if (own) {
			const [ax, ay] = applyToPoint(own, anchor.x, anchor.y);
			const [cx, cy] = applyToPoint(own, corner.x, corner.y);
			const [px, py] = applyToPoint(own, to.x, to.y);
			const along = (from, now, start) => Math.abs(from - start) < 1e-6 ? 1 : Math.max(MIN, (now - start) / (from - start));
			return {
				x: along(cx, px, ax),
				y: along(cy, py, ay)
			};
		}
	}
	const before = Math.hypot(corner.x - anchor.x, corner.y - anchor.y);
	if (before < 1e-6) return {
		x: 1,
		y: 1
	};
	const by = Math.max(MIN, Math.hypot(to.x - anchor.x, to.y - anchor.y) / before);
	return {
		x: by,
		y: by
	};
}
/**
* A picture scaled by `by` on its two axes with `anchor` (a point on the stage) staying where it is: the new scales,
* and the new place the picture needs in its parent's space for that. `pose` is the picture's pose before.
*/
function scaledAbout(pose, parent, anchor, by) {
	const own = invert(pose.matrix);
	const up = invert(parent);
	if (!own || !up) return null;
	const [ax, ay] = applyToPoint(own, anchor.x, anchor.y);
	const [px, py] = applyToPoint(up, anchor.x, anchor.y);
	const scale = pose.scale * by.x;
	const scaleY = pose.scaleY * by.y;
	const [dx, dy] = applyToPoint(composeLocal(0, 0, pose.rotation, pose.skew, scale, scaleY), ax, ay);
	return {
		scale,
		scaleY,
		x: px - dx,
		y: py - dy
	};
}
/**
* The grips round a point light's reach, as on the map editor's stage: eight, evenly round the ring. Dragging one sets
* how far the light reaches.
*/
function reachGrips(center, reach) {
	return Array.from({ length: 8 }, (_, i) => {
		const a = i * Math.PI / 4;
		return {
			x: center.x + Math.cos(a) * reach,
			y: center.y + Math.sin(a) * reach
		};
	});
}
/** Where the grips of a box are. `knob` is how far the rotate knob sits past the top edge, in the animation's pixels. */
function handlesOf(box, knob) {
	if (!box.corners || box.bone) return null;
	const [a, b, c, d] = box.corners;
	const mid = {
		x: (a.x + b.x) / 2,
		y: (a.y + b.y) / 2
	};
	const center = {
		x: (a.x + c.x) / 2,
		y: (a.y + c.y) / 2
	};
	let ox = mid.x - center.x;
	let oy = mid.y - center.y;
	const length = Math.hypot(ox, oy);
	if (length < 1e-6) {
		ox = 0;
		oy = -1;
	} else {
		ox /= length;
		oy /= length;
	}
	return {
		corners: [
			a,
			b,
			c,
			d
		],
		rotate: {
			x: mid.x + ox * knob,
			y: mid.y + oy * knob
		},
		pivot: box.pivot
	};
}
/** Which grip is at a point, within `radius` (the animation's pixels). The pivot and the knob win over the corners. */
function handleAt(handles, point, radius) {
	const near = (p) => Math.hypot(p.x - point.x, p.y - point.y) <= radius;
	if (near(handles.rotate)) return "rotate";
	if (near(handles.pivot)) return "pivot";
	const names = [
		"nw",
		"ne",
		"se",
		"sw"
	];
	for (let i = 0; i < 4; i++) if (near(handles.corners[i])) return names[i];
	return null;
}
/**
* Moves a picture's pivot to a point on the stage without moving the picture: the pivot (as a share of the picture's
* size) changes, and so does the rest place, which is where the pivot sits in the parent's space.
* `pose` is the node's pose now: its place there may include what the clip adds to the rest values.
*/
function pivotMoved(node, pose, parent, size, point) {
	const own = invert(pose.matrix);
	const up = invert(parent);
	if (!own || !up) return null;
	const [lx, ly] = applyToPoint(own, point.x, point.y);
	const before = node.pivot ?? [.5, .5];
	const [px, py] = applyToPoint(up, point.x, point.y);
	return {
		pivot: [(lx + before[0] * size[0]) / size[0], (ly + before[1] * size[1]) / size[1]],
		x: px - (pose.x - (node.x ?? 0)),
		y: py - (pose.y - (node.y ?? 0))
	};
}
/** The groups a layer is in (only groups: not bones or anchors), outermost first. */
function groupChain(doc, id) {
	const byId = new Map(doc.nodes.map((n) => [n.id, n]));
	const out = [];
	for (let at = byId.get(id)?.parent; at !== void 0; at = byId.get(at)?.parent) if (byId.get(at)?.type === "group") out.unshift(at);
	return out;
}
/** The layer is a bone or inside one: part of a rig, picked as it is, groups or not. */
function inRig(doc, id) {
	const byId = new Map(doc.nodes.map((n) => [n.id, n]));
	for (let at = id; at !== void 0; at = byId.get(at)?.parent) if (byId.get(at)?.type === "bone") return true;
	return false;
}
/**
* What a click on the stage selects, as layer groups work in drawing tools: the layer under the pointer (`hit`) when it
* is in no group, or the outermost group it is in; once something inside a group is selected, the next level inside
* that group (its other contents are picked directly). `deep` (Cmd or Ctrl held) picks the layer itself. A rig is picked
* as it is: a bone, or a picture inside a bone, whatever groups it is in.
*/
function clickTarget(doc, hit, selected, deep = false) {
	if (deep || inRig(doc, hit)) return hit;
	const chain = groupChain(doc, hit);
	let entered = -1;
	chain.forEach((group, i) => {
		if (selected && selected !== group && isWithin(doc, selected, group)) entered = i;
	});
	return chain[entered + 1] ?? hit;
}
/** A double-click on the stage: with a group selected, one level into it toward the layer under the pointer. */
function enterTarget(doc, hit, selected) {
	if (!selected || inRig(doc, hit)) return null;
	const chain = groupChain(doc, hit);
	const i = chain.indexOf(selected);
	return i < 0 ? null : chain[i + 1] ?? hit;
}
/** `id` is `of` or inside it. */
function isWithin(doc, id, of) {
	const byId = new Map(doc.nodes.map((n) => [n.id, n]));
	for (let at = id; at !== void 0; at = byId.get(at)?.parent) if (at === of) return true;
	return false;
}
//#endregion
//#region ../animation/src/ik.ts
var DEG = 180 / Math.PI;
/** The turn of a direction given in the animation's space, in the space of a node's parent (for the node's own rotation). */
function turnIn(parent, dx, dy) {
	const inverse = invert([
		parent[0],
		parent[1],
		parent[2],
		parent[3],
		0,
		0
	]);
	if (!inverse) return null;
	const x = inverse[0] * dx + inverse[2] * dy;
	const y = inverse[1] * dx + inverse[3] * dy;
	return Math.atan2(y, x) * DEG;
}
/** `value` moved by whole turns to the one nearest `near`, so a key does not spin the long way round. */
var nearest = (value, near) => value + 360 * Math.round((near - value) / 360);
/**
* Two-bone inverse kinematics: the bone `lowerId` and the bone it is inside (an arm and forearm, a thigh and shin) are
* turned so the tip of the lower one reaches `target` (a point in the animation's space), as far as the limb can. The
* joint bends the way it bends now, so a knee stays a knee. The solution comes from the `pose` it is given, not from
* what the last call did, so a drag that asks again from the same pose gets a steady answer. Nothing is changed here:
* the caller sets the two rotations, as a rest turn or as keys, like any other turn.
* `bendToward` is a direction (in the animation's space) a straight limb bends toward. A bone's own scale is taken as even (the solver turns bones, it does not stretch them).
*/
function solveTwoBone(doc, pose, lowerId, target, bendToward, bend) {
	const lower = doc.nodes.find((n) => n.id === lowerId);
	if (lower?.type !== "bone" || lower.parent === void 0) return null;
	const upper = doc.nodes.find((n) => n.id === lower.parent);
	if (upper?.type !== "bone") return null;
	const lowerPose = poseOf(pose, lower.id);
	const upperPose = poseOf(pose, upper.id);
	if (!lowerPose || !upperPose) return null;
	const [sx, sy] = [upperPose.matrix[4], upperPose.matrix[5]];
	const [jx, jy] = [lowerPose.matrix[4], lowerPose.matrix[5]];
	const [tx, ty] = applyToPoint(lowerPose.matrix, lower.length, 0);
	const l1 = Math.hypot(jx - sx, jy - sy);
	const l2 = Math.hypot(tx - jx, ty - jy);
	if (l1 < 1e-6 || l2 < 1e-6) return null;
	const min = Math.abs(l1 - l2) + .001;
	const max = l1 + l2 - .001;
	if (min > max) return null;
	const dx = target.x - sx;
	const dy = target.y - sy;
	const d = Math.hypot(dx, dy);
	const reach = Math.min(max, Math.max(min, d));
	const reached = d >= min && d <= max;
	const phi = d < 1e-6 ? Math.atan2(ty - sy, tx - sx) : Math.atan2(dy, dx);
	const cosA = Math.min(1, Math.max(-1, (l1 * l1 + reach * reach - l2 * l2) / (2 * l1 * reach)));
	const a = Math.acos(cosA);
	const cross = (tx - sx) * (jy - sy) - (ty - sy) * (jx - sx);
	let side = cross >= 0 ? 1 : -1;
	const at = (s) => ({
		x: sx + l1 * Math.cos(phi + s * a),
		y: sy + l1 * Math.sin(phi + s * a)
	});
	const straightness = Math.abs(cross) / Math.max(Math.hypot(tx - sx, ty - sy) * l1, 1e-6);
	if (bend !== void 0) side = bend;
	else if (bendToward && straightness < .05) {
		const forward = (s) => at(s).x * bendToward.x + at(s).y * bendToward.y;
		side = forward(1) >= forward(-1) ? 1 : -1;
	}
	const joint = at(side);
	const tip = {
		x: sx + reach * Math.cos(phi),
		y: sy + reach * Math.sin(phi)
	};
	const parent = parentMatrixOf(doc, pose, upper.id);
	const toJoint = turnIn(parent, joint.x - sx, joint.y - sy);
	if (toJoint === null) return null;
	const upperRotation = nearest(toJoint - Math.atan2(lowerPose.y, lowerPose.x) * DEG, upperPose.rotation);
	const toTip = turnIn(multiply(parent, composeLocal(upperPose.x, upperPose.y, upperRotation, upperPose.skew, upperPose.scale, upperPose.scaleY)), tip.x - joint.x, tip.y - joint.y);
	if (toTip === null) return null;
	const lowerRotation = nearest(toTip, lowerPose.rotation);
	return {
		upper: upper.id,
		lower: lower.id,
		upperRotation,
		lowerRotation,
		reached,
		side
	};
}
/**
* The side (1 or -1) the joint of `lowerId` is on now, to store in a constraint so the limb keeps bending the way it
* does. A nearly straight limb bends the way `toward` points (a knee goes the way the foot points).
*/
function bendSideOf(doc, pose, lowerId, toward) {
	const lower = doc.nodes.find((n) => n.id === lowerId);
	const entry = poseOf(pose, lowerId);
	if (lower?.type !== "bone" || !entry) return null;
	const [x, y] = applyToPoint(entry.matrix, lower.length, 0);
	return solveTwoBone(doc, pose, lowerId, {
		x,
		y
	}, toward)?.side ?? null;
}
//#endregion
//#region ../animation/src/emitter.ts
/** A random number from 0 to 1 for the particle `i`'s `k`-th setting: the same every time (an integer hash). */
function particleRandom(seed, i, k) {
	let h = (seed ^ 2654435769) >>> 0;
	h = Math.imul(h ^ i + 2135587861, 2246822507) >>> 0;
	h = Math.imul(h ^ h >>> 13 ^ k * 668265263, 3266489909) >>> 0;
	h = (h ^ h >>> 16) >>> 0;
	return h / 4294967296;
}
/** A particle's life, its lifetime give or take its spread. */
function lifeOf(e, i) {
	const r = particleRandom(e.seed ?? 0, i, 1);
	return Math.max(1, e.lifetime * (1 + (e.lifetimeSpread ?? 0) * (2 * r - 1)));
}
/** The longest any particle of the emitter lives. */
var longest = (e) => e.lifetime * (1 + (e.lifetimeSpread ?? 0));
/**
* The particles alive at `t` ms (and how long ago each was born), newest first, at most `MAX_PARTICLES`. With `loop`
* (a looping clip's length, `t` within it) the births in the clip repeat each time round, those of the times before
* still living, so the end runs into the start. Births are at `i × 1000 / rate`, or `burst` at once at 0 and every
* `every` ms. With `until` (and no `loop`), none are born from then on.
*/
function particleBirths(e, t, loop, until) {
	const rate = e.rate ?? 0;
	const per = e.burst ?? 1;
	if (e.burst === void 0 && !(rate > 0)) return [];
	const period = e.burst !== void 0 ? e.every ?? Infinity : 1e3 / rate;
	const span = longest(e);
	const out = [];
	const add = (g, age) => {
		for (let j = 0; j < per && out.length < 256; j++) {
			const index = g * per + j;
			if (age < lifeOf(e, index)) out.push({
				index,
				age
			});
		}
	};
	const bornAt = (g) => period === Infinity ? 0 : g * period;
	if (loop === void 0 || !(loop > 0)) {
		if (t < 0) return out;
		let last = period === Infinity ? 0 : Math.floor(t / period);
		if (until !== void 0 && period !== Infinity) last = Math.min(last, Math.ceil(until / period) - 1);
		if (until !== void 0 && until <= 0) return out;
		for (let g = last; g >= 0 && out.length < 256; g--) {
			const age = t - bornAt(g);
			if (age >= span) break;
			add(g, age);
		}
		return out;
	}
	const groups = period === Infinity ? 1 : Math.max(1, Math.ceil(loop / period));
	for (let k = 0; out.length < 256; k++) {
		if (k > 0 && t + k * loop - bornAt(groups - 1) >= span) break;
		for (let g = groups - 1; g >= 0 && out.length < 256; g--) {
			const age = t + k * loop - bornAt(g);
			if (age < 0 || age >= span) continue;
			add(g, age);
		}
	}
	return out;
}
/**
* A particle's place, turn and size, as a matrix from its own pixels to the animation's space, and its opacity, from
* its age alone. `at` is the emitter's matrix it moves from (the one at its birth, or with `follow` the one now).
*/
function particleAt(e, birth, at, emitterAlpha) {
	const seed = e.seed ?? 0;
	const i = birth.index;
	const r = (k) => particleRandom(seed, i, k);
	const life = lifeOf(e, i);
	const u = Math.min(1, Math.max(0, birth.age / life));
	const s = birth.age / 1e3;
	const lerp = (pair, rest) => pair ? pair[0] + (pair[1] - pair[0]) * u : rest;
	const [w, h] = e.area ?? [0, 0];
	const shape = e.shape ?? "point";
	const sx = shape === "point" ? 0 : (r(4) - .5) * w;
	const sy = shape === "box" ? (r(5) - .5) * h : 0;
	const speed = (e.speed ?? 0) * (1 + (e.speedSpread ?? 0) * (2 * r(2) - 1));
	const angle = ((e.direction ?? 90) + (e.spread ?? 0) * (r(3) - .5)) * Math.PI / 180;
	const [px, py] = applyToPoint(at, sx + Math.cos(angle) * speed * s, sy - Math.sin(angle) * speed * s);
	const x = px + .5 * (e.wind ?? 0) * s * s;
	const y = py + .5 * (e.gravity ?? 0) * s * s;
	const turn = lerp(e.lifeTurn, 0) * Math.PI / 180;
	const k = lerp(e.lifeScale, 1);
	const cos = Math.cos(turn) * k;
	const sin = Math.sin(turn) * k;
	const matrix = multiply([
		at[0],
		at[1],
		at[2],
		at[3],
		x,
		y
	], [
		cos,
		sin,
		-sin,
		cos,
		0,
		0
	]);
	return {
		index: i,
		age: birth.age,
		life,
		matrix,
		alpha: Math.max(0, Math.min(1, lerp(e.lifeOpacity, 1))) * emitterAlpha
	};
}
/**
* The color particle `index` of a shape emitter is drawn in: one of its `colors`, picked from its seed by share (the
* same particle, the same color every time), else its `color`, else white.
*/
function particleColor(e, index) {
	const mix = e.colors;
	if (!mix?.length) return e.color ?? "#ffffff";
	const total = mix.reduce((sum, c) => sum + Math.max(0, c.share), 0);
	if (!(total > 0)) return mix[0].color;
	let pick = particleRandom(e.seed ?? 0, index, 6) * total;
	for (const c of mix) {
		pick -= Math.max(0, c.share);
		if (pick < 0) return c.color;
	}
	return mix[mix.length - 1].color;
}
/**
* Shares as whole percentages adding up to 100, in proportion to `values` (all 0: even). What a fraction rounds away
* goes to the largest fractions, the later ones first on a tie: three even shares are 33, 33 and 34.
*/
function wholePercents(values) {
	if (!values.length) return [];
	const total = values.reduce((sum, v) => sum + Math.max(0, v), 0);
	const exact = values.map((v) => total > 0 ? Math.max(0, v) / total * 100 : 100 / values.length);
	const out = exact.map(Math.floor);
	let left = 100 - out.reduce((sum, v) => sum + v, 0);
	const order = exact.map((v, i) => ({
		i,
		frac: v - Math.floor(v)
	})).sort((a, b) => b.frac - a.frac || b.i - a.i);
	for (const { i } of order) {
		if (left <= 0) break;
		out[i] += 1;
		left -= 1;
	}
	return out;
}
/**
* The mix with a color added: it takes an even share (a third of three), the others giving up theirs in proportion, so
* the shares still add up to 100 (50 and 50 become 33, 33 and 34; 70 and 30 become 47, 20 and 33).
*/
function addParticleColor(mix, color) {
	const even = 100 / (mix.length + 1);
	const total = mix.reduce((sum, c) => sum + Math.max(0, c.share), 0);
	const shares = wholePercents([...mix.map((c) => total > 0 ? Math.max(0, c.share) / total * (100 - even) : even), even]);
	return [...mix.map((c, i) => ({
		...c,
		share: shares[i]
	})), {
		color,
		share: shares.at(-1)
	}];
}
/** The mix without its color at `index`, the others' shares grown in proportion to add up to 100 again. */
function removeParticleColor(mix, index) {
	const rest = mix.filter((_, i) => i !== index);
	const shares = wholePercents(rest.map((c) => c.share));
	return rest.map((c, i) => ({
		...c,
		share: shares[i]
	}));
}
/** A new emitter's settings: a gentle stream rising and fading, about 18 alive. */
var EMITTER_DEFAULTS = {
	rate: 12,
	lifetime: 1500,
	lifetimeSpread: .3,
	speed: 60,
	speedSpread: .3,
	direction: 90,
	spread: 30,
	lifeOpacity: [1, 0],
	lifeScale: [1, .6]
};
/** A new emitter's shape when it has no picture: a warm soft glow, as sparks and embers are. */
var EMITTER_SHAPE = {
	form: "glow",
	color: "#ffd27a"
};
/**
* A new emitter of the picture `src` (left out: of soft glowing dots, `EMITTER_SHAPE`), its seed picked at random (then
* kept, so its particles stay the same).
*/
function newEmitter(id, src, rest = {}, seed = Math.floor(Math.random() * 1e5)) {
	return {
		id,
		type: "emitter",
		...src !== void 0 ? { src } : EMITTER_SHAPE,
		...EMITTER_DEFAULTS,
		seed,
		...rest
	};
}
/**
* Changes an emitter's settings. Setting a rate takes its bursts away and setting a burst its rate (it has one or the
* other), and a color its mix of colors and the other way round. A change that would keep more than `MAX_PARTICLES`
* alive lowers the rate, or the burst, until it fits.
*/
function patchEmitter(doc, id, patch) {
	const node = doc.nodes.find((n) => n.id === id);
	if (node?.type !== "emitter") return null;
	const next = { ...node };
	for (const [key, value] of Object.entries(patch)) if (value === void 0) delete next[key];
	else next[key] = value;
	if (patch.colors !== void 0) delete next.color;
	else if (patch.color !== void 0) delete next.colors;
	if (patch.rate !== void 0) {
		delete next.burst;
		delete next.every;
	} else if (patch.burst !== void 0) delete next.rate;
	const made = next;
	if (made.burst === void 0 && made.rate === void 0) made.rate = EMITTER_DEFAULTS.rate;
	const longest = made.lifetime * (1 + (made.lifetimeSpread ?? 0));
	if (emitterCapacity(made) > 256) {
		if (made.burst !== void 0) {
			if ((made.every !== void 0 ? Math.ceil(longest / made.every) : 1) > 256) made.every = Math.ceil(longest / 256);
			made.burst = Math.max(1, Math.floor(256 / (made.every ? Math.ceil(longest / made.every) : 1)));
		} else made.rate = Math.floor(256e5 / longest) / 100;
	}
	return {
		...doc,
		nodes: doc.nodes.map((n) => n.id === id ? made : n)
	};
}
/**
* A particle of an emitter of an animation as a nested animation (an instance) and its pose, so it is drawn as one
* (`instanceView`): the emitter's size and pivot, at the particle's place, faded as it is, playing its clip from its own
* start (its age).
*/
function particleInstance(node, emitterPose, particle) {
	return {
		node: {
			id: node.id,
			type: "instance",
			src: node.src ?? "",
			...node.size ? { size: node.size } : {},
			...node.pivot ? { pivot: node.pivot } : {}
		},
		pose: {
			id: node.id,
			x: particle.matrix[4],
			y: particle.matrix[5],
			rotation: 0,
			skew: 0,
			scale: 1,
			scaleY: 1,
			alpha: particle.alpha,
			matrix: particle.matrix,
			elapsed: particle.age,
			...emitterPose.clip !== void 0 ? { clip: emitterPose.clip } : {}
		}
	};
}
/** Past this many copies of animations alive at once across an animation's emitters, the editor warns. */
var PARTICLE_COPIES_WARN = 128;
/** How many copies of animations an animation's emitters can keep alive at once (each emitter's capacity, added). */
function particleCopies(doc) {
	return doc.nodes.reduce((sum, n) => n.type === "emitter" && n.particles === "animation" ? sum + emitterCapacity(n) : sum, 0);
}
//#endregion
//#region ../animation/src/camera.ts
/** The animation's camera, if it has one (it has one at most). */
function cameraOf(doc) {
	return doc.nodes.find((n) => n.type === "camera");
}
/** Where the frame's middle is when nothing has moved it: the middle of the animation's size, as before a camera. */
function cameraHome(doc) {
	return [doc.size.w / 2, doc.size.h / 2];
}
/**
* A following camera's matrix: its own turn and zoom (`own`), placed so the target's pivot (`target`, in the scene) sits
* `offset` frame pixels from the frame's middle.
*/
function followedMatrix(own, target, offset = [0, 0]) {
	const [ox, oy] = applyToPoint([
		own[0],
		own[1],
		own[2],
		own[3],
		0,
		0
	], offset[0], offset[1]);
	return [
		own[0],
		own[1],
		own[2],
		own[3],
		target[0] - ox,
		target[1] - oy
	];
}
/**
* The edges of the layer a camera is kept inside, at a pose (the camera samples the rest pose): around the layer's
* corners, or for a group everything in it. Null when it has no size (an anchor, an empty group).
*/
function boundsRect(doc, pose, id, sizeOf) {
	const box = boxesOf(doc, pose, sizeOf).find((b) => b.id === id);
	if (!box?.corners) return null;
	const xs = box.corners.map((c) => c.x);
	const ys = box.corners.map((c) => c.y);
	return [
		Math.min(...xs),
		Math.min(...ys),
		Math.max(...xs),
		Math.max(...ys)
	];
}
/**
* The camera moved (never turned or zoomed) so its frame, as far as it reaches across and down when turned, stays inside
* `rect`; along an axis where the frame is wider than the rectangle it is kept on the rectangle's middle.
*/
function keptInside(camera, size, rect) {
	const reachX = (Math.abs(camera[0]) * size.w + Math.abs(camera[2]) * size.h) / 2;
	const reachY = (Math.abs(camera[1]) * size.w + Math.abs(camera[3]) * size.h) / 2;
	const clamp = (at, low, high, reach) => high - low <= 2 * reach ? (low + high) / 2 : Math.min(Math.max(at, low + reach), high - reach);
	return [
		camera[0],
		camera[1],
		camera[2],
		camera[3],
		clamp(camera[4], rect[0], rect[2], reachX),
		clamp(camera[5], rect[1], rect[3], reachY)
	];
}
/**
* What the player draws the scene through: the scene's pixels to the frame's (0, 0 at its top left, the animation's
* size), from the camera's matrix at a pose. Null when the camera is scaled to nothing.
*/
function cameraView(doc, camera) {
	const undo = invert(camera);
	if (!undo) return null;
	const [hx, hy] = cameraHome(doc);
	return multiply([
		1,
		0,
		0,
		1,
		hx,
		hy
	], undo);
}
/** How far the camera has moved from its home, in the scene's pixels: what a Scroll following the camera follows. */
function cameraShift(doc, camera) {
	const [hx, hy] = cameraHome(doc);
	return [camera[4] - hx, camera[5] - hy];
}
/** A new camera at its home (the middle of the animation's size), so the frame starts where the canvas was. */
function newCamera(doc, id) {
	const [x, y] = cameraHome(doc);
	return {
		id,
		type: "camera",
		x,
		y
	};
}
/**
* The part of the scene the editor shows with a camera, as `{ x, y, w, h }`: the animation's size and everything in it
* at a pose (each layer's box, or its place), with a margin of half the frame each way, its edges on whole multiples of
* `step` pixels so it changes only when something goes well past it. Without a camera it is the animation's size.
*/
function sceneRect(doc, pose, sizeOf, step = 64) {
	const { w, h } = doc.size;
	if (!cameraOf(doc)) return {
		x: 0,
		y: 0,
		w,
		h
	};
	let [l, t, r, b] = [
		0,
		0,
		w,
		h
	];
	for (const box of boxesOf(doc, pose, sizeOf)) for (const p of box.corners ?? [box.pivot]) {
		l = Math.min(l, p.x);
		t = Math.min(t, p.y);
		r = Math.max(r, p.x);
		b = Math.max(b, p.y);
	}
	const x = Math.floor((l - w / 2) / step) * step;
	const y = Math.floor((t - h / 2) / step) * step;
	return {
		x,
		y,
		w: Math.ceil((r + w / 2) / step) * step - x,
		h: Math.ceil((b + h / 2) / step) * step - y
	};
}
//#endregion
//#region ../animation/src/pose.ts
var pictureOf = ({ src, cell, x, y, scaleX, scaleY }, motion) => ({
	src,
	...cell !== void 0 ? { cell } : {},
	...x !== void 0 ? { x } : {},
	...y !== void 0 ? { y } : {},
	...scaleX !== void 0 ? { scaleX } : {},
	...scaleY !== void 0 ? { scaleY } : {},
	...motion ? { motion } : {}
});
var MOTION_REST = {
	x: 0,
	y: 0,
	rotation: 0,
	scaleX: 1,
	scaleY: 1,
	opacity: 1
};
/** Two frames' motion `k` of the way from `a` to `b` (rotation not wrapped, as keys are not); at rest: left out. */
function mixMotion(a, b, k) {
	if (!a && !b) return void 0;
	const out = {};
	for (const key of Object.keys(MOTION_REST)) {
		const from = a?.[key] ?? MOTION_REST[key];
		const value = from + ((b?.[key] ?? MOTION_REST[key]) - from) * k;
		if (value !== MOTION_REST[key]) out[key] = value;
	}
	return Object.keys(out).length ? out : void 0;
}
var mixRgb = (a, b, k) => [
	a[0] + (b[0] - a[0]) * k,
	a[1] + (b[1] - a[1]) * k,
	a[2] + (b[2] - a[2]) * k
];
var frameRgb = (hex) => rgbOf(colorToNumber(hex ?? "#ffffff"));
/**
* A frame's motion and alignment affect its art alone, leaving the layer and everything parented to it in place. The
* motion turns and scales the art around the Sprite's own origin (its pivot), then the alignment places the picture.
*/
function pictureMatrix(p) {
	if (!p.picture) return p.matrix;
	const m = p.picture.motion;
	const aligned = composeLocal(p.picture.x ?? 0, p.picture.y ?? 0, 0, 0, p.picture.scaleX ?? 1, p.picture.scaleY ?? 1);
	return multiply(p.matrix, m ? multiply(composeLocal(m.x ?? 0, m.y ?? 0, m.rotation ?? 0, 0, m.scaleX ?? 1, m.scaleY ?? 1), aligned) : aligned);
}
function trackValue(tracks, name, t) {
	return sampleTrack(tracks?.[name], t);
}
/**
* The pose of every node, parents first (the order `hierarchyOf` gives), at one time. Pure: same input, same pose.
* IK constraints are solved on top: each turns its two bones so the tip of the lower one reaches the target node.
*/
function samplePose(doc, input) {
	if (input.noSprings) return solvedPose(doc, input);
	const own = input.springs === void 0 && input.clip !== void 0 && hasSprings(doc) ? {
		...input,
		springs: ownSprings(doc, input)
	} : input;
	return withTrails(doc, input, withMotion(doc, input, withParticles(doc, input, withNestedSprings(doc, own, solvedPose(doc, own)))));
}
/**
* The clock particles are born on: ms since the clip started. In a looping clip (played round and round) it is the
* time within it: with Play on (a backdrop) with its length too, so the births repeat each time round, those of the
* time before are still there, and the loop is seamless; with Start over (a clip that tells a story) each time round
* starts empty, as its nested animations start over. A nested animation with a Repeat count does so that many times.
* A clip that plays once (or holds) stops its emitters at its end: what is alive then fades out.
*/
function emitterClock(doc, input, own) {
	const clip = input.clip ? doc.clips?.find((c) => c.id === input.clip) : void 0;
	const time = Math.max(0, own?.time ?? input.time);
	const length = own?.length ?? clip?.length ?? 0;
	if (clip && !(length > 0)) return { t: time };
	if (!clip || clip.loop === "ping-pong") return { t: time };
	const plays = input.repeat ?? (clip.loop === "loop" ? Infinity : 1);
	const t = time - Math.min(Math.floor(time / length), Math.max(0, plays - 1)) * length;
	if (plays === 1 || clip.nestedOnLoop === "restart") return {
		t,
		until: length
	};
	return {
		t,
		loop: length
	};
}
/** Emitters' places at earlier moments, by document: kept while their particles live (see `birthMatrix`). */
var births = /* @__PURE__ */ new WeakMap();
/** Most places kept for one document before they are dropped and worked out again. */
var MAX_BIRTHS = 4096;
/** A node's place in `hierarchyOf` and its parents', all the way up. */
function chainOf$1(doc, index) {
	const hierarchy = hierarchyOf(doc);
	const out = /* @__PURE__ */ new Set();
	for (let at = index; at >= 0; at = hierarchy[at].parent) out.add(at);
	return out;
}
/**
* The emitter at `index` as it was `age` ms ago (where a particle that old was born): its matrix, from the emitter and
* its parents alone sampled then (as motion blur samples an earlier pose), unless a constraint turns one of them, then
* from the whole pose. In a looping clip a birth before the clip started is a birth in the time round before, so the
* same moment of the clip. Its Springs are left out. Kept per document while the particle lives.
*/
function birthMatrix(doc, input, index, age, loop, rate) {
	let at = (rate ? rate(input.time) : input.time) - age;
	if (at < 0 && loop) at += Math.ceil(-at / loop) * loop;
	if (rate) at = timeWhenClockRead(rate, Math.max(0, at), input.time);
	const then = earlierInput(input, input.time - Math.max(0, at));
	const key = JSON.stringify([
		index,
		then.clip,
		then.time,
		then.repeat,
		then.params,
		then.from,
		then.layers
	]);
	let kept = births.get(doc);
	const known = kept?.get(key);
	if (known) return known;
	const chain = chainOf$1(doc, index);
	const ids = new Set([...chain].map((i) => hierarchyOf(doc)[i].node.id));
	const matrix = (doc.constraints?.some((c) => constraintNodes(c).some((id) => ids.has(id))) ? solvedPose(doc, then) : fkPose(doc, then, void 0, chain))[index]?.matrix ?? IDENTITY;
	if (!kept) births.set(doc, kept = /* @__PURE__ */ new Map());
	if (kept.size >= MAX_BIRTHS) kept.clear();
	kept.set(key, matrix);
	return matrix;
}
/** The pose of the nodes at these places in `hierarchyOf` and their parents: the whole pose when a constraint moves any. */
function chainPose(doc, input, indices) {
	const chain = new Set(indices.flatMap((i) => [...chainOf$1(doc, i)]));
	const ids = new Set([...chain].map((i) => hierarchyOf(doc)[i].node.id));
	return doc.constraints?.some((c) => constraintNodes(c).some((id) => ids.has(id))) ? solvedPose(doc, input) : fkPose(doc, input, void 0, chain);
}
/** Following cameras' matrices by document and moment (the target's place may cost a pose). */
var followed = /* @__PURE__ */ new WeakMap();
/** The rectangles cameras are kept inside, by the sizes they were measured with and document. */
var boundsOf = /* @__PURE__ */ new WeakMap();
/**
* The camera's matrix at a moment (plan 035, "The camera"), undefined without a camera. Its own place, turn and zoom
* (keys and behaviors, inside its parents); following, placed so the target's pivot as it was `lag` ms ago (in a
* looping clip, before the start is the end of the time round before) sits at the offset in the frame; with bounds and
* `input.sizeOf`, moved so the frame stays inside the bounds layer as placed at rest. Its Shake moves it after both, so
* a following camera shakes too.
*/
function cameraMatrixAt(doc, input) {
	const hierarchy = hierarchyOf(doc);
	const index = hierarchy.findIndex((e) => e.node.type === "camera");
	if (index < 0) return void 0;
	const camera = hierarchy[index].node;
	const free = {
		...input,
		noCamera: true
	};
	const target = camera.follow ? hierarchy.findIndex((e) => e.node.id === camera.follow.target) : -1;
	const ownPose = chainPose(doc, free, [index]);
	const parent = hierarchy[index].parent;
	const [jx, jy] = ownPose[index].jolt ?? [0, 0];
	const pm = parent >= 0 ? ownPose[parent].matrix : IDENTITY;
	const shake = [pm[0] * jx + pm[2] * jy, pm[1] * jx + pm[3] * jy];
	const own = ownPose[index].matrix;
	const shaken = (m) => shake[0] || shake[1] ? [
		m[0],
		m[1],
		m[2],
		m[3],
		m[4] + shake[0],
		m[5] + shake[1]
	] : m;
	let matrix;
	if (target >= 0) {
		const key = JSON.stringify([
			input.clip,
			input.time,
			input.repeat,
			input.params,
			input.from,
			input.layers
		]);
		let kept = followed.get(doc);
		const known = kept?.get(key);
		if (known) matrix = known;
		else {
			const clip = input.clip ? doc.clips?.find((c) => c.id === input.clip) : void 0;
			let at = input.time - (camera.follow.lag ?? 0);
			if (at < 0 && clip?.loop === "loop") at += Math.ceil(-at / clip.length) * clip.length;
			const then = at === input.time ? free : {
				...earlierInput(free, input.time - at),
				noCamera: true
			};
			const node = hierarchy[target].node;
			const [ox, oy] = node.type === "group" && node.origin ? node.origin : [0, 0];
			matrix = followedMatrix(own, applyToPoint(chainPose(doc, then, [target])[target].matrix, ox, oy), camera.follow.offset);
			if (!kept) followed.set(doc, kept = /* @__PURE__ */ new Map());
			if (kept.size >= MAX_BIRTHS) kept.clear();
			kept.set(key, matrix);
		}
	} else matrix = [
		own[0],
		own[1],
		own[2],
		own[3],
		own[4] - shake[0],
		own[5] - shake[1]
	];
	const sizeOf = input.sizeOf;
	if (camera.bounds === void 0 || !sizeOf) return shaken(matrix);
	let rects = boundsOf.get(sizeOf);
	if (!rects) boundsOf.set(sizeOf, rects = /* @__PURE__ */ new WeakMap());
	let rect = rects.get(doc);
	if (rect === void 0) {
		rect = boundsRect(doc, solvedPose(doc, {
			time: 0,
			noCamera: true
		}), camera.bounds, sizeOf);
		rects.set(doc, rect);
	}
	return shaken(rect ? keptInside(matrix, doc.size, rect) : matrix);
}
/**
* Each emitter's particles alive now (`NodePose.particles`): born on its clock, each from where the emitter was at its
* birth (or, with `follow`, from where it is now), as faded as the emitter is now.
*/
function withParticles(doc, input, pose) {
	if (input.noParticles || !doc.nodes.some((n) => n.type === "emitter")) return pose;
	const hierarchy = hierarchyOf(doc);
	const clip = input.clip ? doc.clips?.find((c) => c.id === input.clip) : void 0;
	let out = pose;
	hierarchy.forEach(({ node }, i) => {
		const p = pose[i];
		if (node.type !== "emitter" || !p || p.alpha <= 0) return;
		const rate = groupClockOf(doc, input.clip, i);
		const clock = emitterClock(doc, input, rate && clip ? {
			time: rate(input.time),
			length: rate(clip.length)
		} : void 0);
		const particles = particleBirths(node, clock.t, clock.loop, clock.until).map((birth) => particleAt(node, birth, node.follow || birth.age <= 0 ? p.matrix : birthMatrix(doc, input, i, birth.age, clock.loop, rate ?? void 0), p.alpha));
		if (!particles.length) return;
		if (out === pose) out = [...pose];
		out[i] = {
			...p,
			particles
		};
	});
	return out;
}
/** The input for the same play `by` ms earlier (never before 0), with no Afterimages or smears of its own. */
function earlierInput(input, by) {
	const back = (t) => Math.max(0, t - by);
	const { springs: _springs, ...rest } = input;
	return {
		...rest,
		time: back(input.time),
		...input.from ? { from: {
			...input.from,
			time: back(input.from.time)
		} } : {},
		...input.layers ? { layers: input.layers.map((l) => ({
			...l,
			time: back(l.time)
		})) } : {},
		noTrails: true
	};
}
/**
* Motion blur: each layer with a Motion blur gets its smear (`NodePose.motion`), how far its origin moved over the last
* `MOTION_BLUR_SHUTTER` ms (less at the very start, scaled up to the full time) times its strength. One earlier pose is
* worked out for all of them.
*/
function withMotion(doc, input, pose) {
	if (input.noTrails || !pose.some((p) => p.motionBlur)) return pose;
	const dt = Math.min(50, input.time);
	if (dt <= 0) return pose;
	const then = samplePose(doc, {
		...earlierInput(input, dt),
		noParticles: true
	});
	const hierarchy = hierarchyOf(doc);
	return pose.map((p, i) => {
		const before = then[i];
		if (!p.motionBlur || !before) return p;
		const node = hierarchy[i].node;
		const [ox, oy] = node.type === "group" && node.origin ? node.origin : [0, 0];
		const [x1, y1] = applyToPoint(p.matrix, ox, oy);
		const [x0, y0] = applyToPoint(before.matrix, ox, oy);
		const k = p.motionBlur * 50 / dt;
		const motion = [(x1 - x0) * k, (y1 - y0) * k];
		return Math.hypot(motion[0], motion[1]) < .25 ? p : {
			...p,
			motion
		};
	});
}
/**
* The Afterimages (`trail` behaviors) of a pose: for each layer that has one showing, the whole pose again at each
* earlier moment (`gap` ms apart, never before 0), oldest first, with the copy's opacity. The moments are shared by
* layers with the same gap. Each earlier pose works out its own Springs and has no Afterimages of its own.
*/
function withTrails(doc, input, pose) {
	if (input.noTrails || !doc.nodes.some((n) => n.behaviors?.some((b) => b.type === "trail"))) return pose;
	const moments = /* @__PURE__ */ new Map();
	const smeared = pose.some((p) => p.motion);
	const earlier = (by) => {
		const time = Math.max(0, input.time - by);
		let at = moments.get(time);
		if (!at) {
			at = samplePose(doc, earlierInput(input, by));
			if (smeared) at = at.map((q, j) => pose[j]?.motion ? {
				...q,
				motion: pose[j].motion
			} : q);
			moments.set(time, at);
		}
		return at;
	};
	const hierarchy = hierarchyOf(doc);
	return pose.map((p, i) => {
		const b = hierarchy[i]?.node.behaviors?.find((x) => x.type === "trail");
		const strength = p.trailStrength ?? 1;
		if (b?.type !== "trail" || strength <= 0 || p.alpha <= 0) return p;
		const count = Math.min(8, Math.max(1, Math.round(b.count)));
		const copies = [];
		for (let k = count; k >= 1; k--) {
			const alpha = b.opacity * strength * (1 - (b.fade ?? 0) * (k - 1) / Math.max(1, count - 1));
			if (alpha > 0) copies.push({
				pose: earlier(k * b.gap),
				alpha
			});
		}
		if (!copies.length) return p;
		return {
			...p,
			trail: {
				copies,
				...b.tint ? { tint: b.tint } : {},
				...b.blend ? { blend: b.blend } : {}
			}
		};
	});
}
/**
* A `path` constraint: where the path puts its layer now, in the layer's parent's pixels, and with `turn` its turn
* there (the way the path heads, plus its own rotation).
*/
function solvePath(doc, pose, c, decided) {
	const hierarchy = hierarchyOf(doc);
	const pathAt = hierarchy.findIndex((e) => e.node.id === c.path);
	const nodeAt = hierarchy.findIndex((e) => e.node.id === c.node);
	const path = hierarchy[pathAt]?.node;
	const layer = pose[nodeAt];
	if (path?.type !== "path" || !pose[pathAt] || !layer) return;
	const on = pointOnPath(path, layer.progress ?? c.progress ?? 0);
	const pm = pose[pathAt].matrix;
	const parent = hierarchy[nodeAt].parent;
	const toParent = invert(parent >= 0 ? pose[parent]?.matrix ?? IDENTITY : IDENTITY);
	if (!toParent) return;
	const [wx, wy] = applyToPoint(pm, on.x, on.y);
	const [lx, ly] = applyToPoint(toParent, wx, wy);
	decided.places.set(c.node, [lx, ly]);
	if (!c.turn) return;
	const a = on.angle * Math.PI / 180;
	const [vx, vy] = [Math.cos(a), Math.sin(a)];
	const [wdx, wdy] = [pm[0] * vx + pm[2] * vy, pm[1] * vx + pm[3] * vy];
	const [ldx, ldy] = [toParent[0] * wdx + toParent[2] * wdy, toParent[1] * wdx + toParent[3] * wdy];
	const own = decided.turns.get(c.node) ?? layer.rotation;
	decided.turns.set(c.node, Math.atan2(ldy, ldx) * 180 / Math.PI + own);
}
/** The pose with the constraints solved, in their order. */
function solvedPose(doc, input) {
	if (!doc.constraints?.length) return fkPose(doc, input);
	const decided = {
		turns: /* @__PURE__ */ new Map(),
		places: /* @__PURE__ */ new Map()
	};
	const turns = decided.turns;
	for (const c of doc.constraints) {
		const pose = fkPose(doc, input, decided);
		if (c.type === "path") {
			solvePath(doc, pose, c, decided);
			continue;
		}
		const target = pose.find((p) => p.id === c.target);
		if (!target) continue;
		const solved = solveTwoBone(doc, pose, c.bones[1], {
			x: target.matrix[4],
			y: target.matrix[5]
		}, void 0, c.bend);
		if (!solved || solved.upper === void 0 || solved.upperRotation === void 0) continue;
		const mix = c.mix ?? 1;
		for (const [id, turn] of [[solved.upper, solved.upperRotation], [solved.lower, solved.lowerRotation]]) {
			const own = pose.find((p) => p.id === id).rotation;
			turns.set(id, own + (turn - own) * mix);
		}
		if (c.foot) {
			const after = fkPose(doc, input, decided);
			const lowerAt = after.find((p) => p.id === c.bones[1]);
			const footAt = after.find((p) => p.id === c.foot);
			const targetAt = after.find((p) => p.id === c.target);
			if (lowerAt && footAt && targetAt) {
				const angle = (m) => Math.atan2(m[1], m[0]) * 180 / Math.PI;
				let want = angle(targetAt.matrix) - angle(lowerAt.matrix);
				want += 360 * Math.round((footAt.rotation - want) / 360);
				turns.set(c.foot, footAt.rotation + (want - footAt.rotation) * (c.mix ?? 1));
			}
		}
	}
	return fkPose(doc, input, decided);
}
var followerCache = /* @__PURE__ */ new WeakMap();
/** The layers that follow a path, with their Progress at rest. */
function followersOf(doc) {
	let out = followerCache.get(doc);
	if (!out) {
		out = new Map((doc.constraints ?? []).flatMap((c) => c.type === "path" ? [[c.node, c.progress ?? 0]] : []));
		followerCache.set(doc, out);
	}
	return out;
}
/** Where in the noise a layer's Shake starts, from its name, so layers shake apart. */
function shakeSeed(id) {
	let h = 0;
	for (let i = 0; i < id.length; i++) h = h * 31 + id.charCodeAt(i) >>> 0;
	return h % 1e3 * 1.37;
}
/**
* A flame's unevenness at `t` (in periods): 0 to 1, smooth, never the same twice in a row, the same every time it is
* asked (value noise over two octaves, from a hash of whole periods).
*/
function flame(t) {
	const hash = (n) => {
		const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
		return s - Math.floor(s);
	};
	const smooth = (u) => {
		const i = Math.floor(u);
		const f = u - i;
		return hash(i) + (hash(i + 1) - hash(i)) * f * f * (3 - 2 * f);
	};
	return Math.min(1, Math.max(0, .65 * smooth(t) + .35 * smooth(t * 2.7 + 17)));
}
/**
* The parameters at a moment: set from outside (a game, the editor's slider), else keyed in the clip (its travel
* speed, or its nested sprite's states, adding up into `distance`), else their defaults.
*/
function paramsOf(doc, input) {
	const clip = input.clip ? doc.clips?.find((c) => c.id === input.clip) : void 0;
	const keyed = clipParams(clip, clip ? playTime(clip.loop, clip.length, input.time, input.repeat) : 0, input.time, input.repeat);
	if (keyed.distance === void 0) {
		const carried = stateTravelDistance(doc, clip, input.time, input.repeat, input.animation);
		if (carried !== void 0) keyed.distance = carried;
	}
	const params = { ...keyed };
	for (const p of doc.params ?? []) params[p.id] = input.params?.[p.id] ?? keyed[p.id] ?? p.default;
	if (input.params?.distance !== void 0) params.distance = input.params.distance;
	return params;
}
/**
* The pose without the constraints, except for what they have worked out (`decided`). With `only`, just the nodes at
* those places in `hierarchyOf` (each with its parents), the rest left as holes.
*/
function fkPose(doc, input, decided, only) {
	const turns = decided?.turns;
	const followers = followersOf(doc);
	const clip = input.clip ? doc.clips?.find((c) => c.id === input.clip) : void 0;
	const clocks = nodeClocks(doc, input.clip, input.time);
	let now = input.time;
	let local = clip ? playTime(clip.loop, clip.length, now, input.repeat) : 0;
	const out = input.from ? doc.clips?.find((c) => c.id === input.from.clip) : void 0;
	const outLocal = out ? clipTime(out.loop, out.length, input.from.time) : 0;
	const w = out ? Math.min(Math.max(input.from.weight, 0), 1) : 0;
	/** A track's value, mixed with the clip fading out. `rest` is what a missing track means (0 added, 1 for scale). */
	const track = (id, name, rest, fallback) => {
		const over = layerOf.get(id);
		if (over) return trackValue(over.clip.tracks[id], name, over.local) ?? (fallback ? trackValue(over.clip.tracks[id], fallback, over.local) : void 0) ?? rest;
		const own = trackValue(clip?.tracks[id], name, local) ?? (fallback ? trackValue(clip?.tracks[id], fallback, local) : void 0) ?? rest;
		if (!out) return own;
		return (trackValue(out.tracks[id], name, outLocal) ?? (fallback ? trackValue(out.tracks[id], fallback, outLocal) : void 0) ?? rest) * w + own * (1 - w);
	};
	/** A held track's value (a mode, not an amount): the clip fading out's until it is half gone, then this clip's. */
	const held = (id, name, rest) => {
		const over = layerOf.get(id);
		if (over) return trackValue(over.clip.tracks[id], name, over.local) ?? rest;
		const own = trackValue(clip?.tracks[id], name, local) ?? rest;
		if (!out || w < .5) return own;
		return trackValue(out.tracks[id], name, outLocal) ?? rest;
	};
	/**
	* A Sprite's frames in the clip that drives it, and the time in that clip: a clip layer's where one covers it, else
	* held like a mode (the clip fading out's until it is half gone). Null: the clip gives it none.
	*/
	const clipFrames = (id) => {
		const over = layerOf.get(id);
		const [from, at] = over ? [over.clip, over.local] : out && w >= .5 ? [out, outLocal] : [clip, local];
		return {
			frames: from?.frames?.[id],
			keys: from?.tracks[id]?.frame,
			local: at,
			clip: from
		};
	};
	/** A color track's color (`0xrrggbb`), mixed channel by channel with the clip fading out. */
	const color = (id, rest, name = "color") => {
		const over = layerOf.get(id);
		if (over) return sampleColorTrack(over.clip.tracks[id]?.[name], over.local) ?? rest;
		const own = sampleColorTrack(clip?.tracks[id]?.[name], local) ?? rest;
		if (!out) return own;
		const was = sampleColorTrack(out.tracks[id]?.[name], outLocal) ?? rest;
		let mixed = 0;
		for (const shift of [
			16,
			8,
			0
		]) {
			const a = was >> shift & 255;
			const b = own >> shift & 255;
			mixed |= Math.round(a * w + b * (1 - w)) << shift;
		}
		return mixed >>> 0;
	};
	const params = paramsOf(doc, input);
	const hierarchy = hierarchyOf(doc);
	const layerOf = /* @__PURE__ */ new Map();
	for (const layer of input.layers ?? []) {
		const over = doc.clips?.find((c) => c.id === layer.clip);
		if (!over) continue;
		const driven = {
			clip: over,
			local: clipTime(over.loop, over.length, layer.time),
			time: layer.time
		};
		const covered = /* @__PURE__ */ new Set();
		for (const entry of hierarchy) {
			const parent = entry.parent >= 0 ? hierarchy[entry.parent].node.id : void 0;
			if (layer.nodes.includes(entry.node.id) || parent !== void 0 && covered.has(parent)) {
				covered.add(entry.node.id);
				layerOf.set(entry.node.id, driven);
			}
		}
	}
	/**
	* The clock a nested animation runs on: ms since the clip that drives it started playing, or, in a looping clip that
	* starts its nested animations over each time round, the clip's own time.
	*/
	const nestedClock = (id) => {
		const over = layerOf.get(id);
		const driving = over ? over.clip : clip;
		const at = over ? over.local : local;
		return {
			clip: driving,
			local: at,
			time: driving?.loop === "loop" && driving.nestedOnLoop === "restart" ? at : over ? over.time : now
		};
	};
	/** A nested animation's State keys at this moment, from the clip that drives it. */
	const instanceStates = (id) => {
		const { clip: driving, local: at, time } = nestedClock(id);
		const keys = driving?.tracks[id]?.state;
		if (!driving || !keys?.length) return void 0;
		return stateSwitches(keys, driving.loop === "loop" && driving.nestedOnLoop === "restart" ? {
			...driving,
			loop: "once"
		} : driving, at, time);
	};
	const camera = cameraOf(doc);
	let moved;
	/** How far the camera has moved from its home (none while the camera itself is worked out). */
	const cameraMoved = () => {
		if (moved) return moved;
		const m = input.noCamera ? void 0 : cameraMatrixAt(doc, input);
		return moved = m ? cameraShift(doc, m) : [0, 0];
	};
	const pose = [];
	for (let index = 0; index < hierarchy.length; index++) {
		if (only && !only.has(index)) continue;
		const entry = hierarchy[index];
		const { node } = entry;
		const id = node.id;
		if (clocks) {
			now = clocks[index];
			local = clip ? playTime(clip.loop, clip.length, now, input.repeat) : 0;
		}
		let x = (node.x ?? 0) + track(id, "x", 0);
		let y = (node.y ?? 0) + track(id, "y", 0);
		let rotation = (node.rotation ?? 0) + track(id, "rotation", 0);
		/** Its Shake's move (`NodePose.jolt`). */
		let shaken;
		const skew = track(id, "skew", 0);
		let scale = (node.scale ?? 1) * track(id, "scale", 1);
		let scaleY = (node.scaleY ?? node.scale ?? 1) * track(id, "scaleY", 1, "scale");
		let opacity = (node.opacity ?? 1) * track(id, "opacity", 1);
		if (held(id, "visible", 1) < .5) opacity = 0;
		const states = node.type === "instance" ? instanceStates(id) : void 0;
		if (node.type === "instance" && !states && node.beforeStart === "hidden" && nestedClock(id).time < (node.start ?? 0)) opacity = 0;
		const lit = node.type === "light" ? LIGHT_DEFAULTS[node.kind] : void 0;
		let intensity = node.type === "light" ? (node.intensity ?? lit.intensity) + track(id, "intensity", 0) : 0;
		let scroll;
		const tiles = (node.type === "image" || node.type === "sprite") && !node.mesh;
		const wave = (period, phase = 0) => Math.sin(2 * Math.PI * now / period - phase);
		for (const b of node.behaviors ?? []) if (b.type === "sway") {
			const wind = b.amountParam !== void 0 ? params[b.amountParam] ?? 0 : 1;
			rotation += b.amount * Math.abs(wind) * wave(b.period, (b.phase ?? 0) + (b.lag ?? 0) * entry.swayDepth) + (b.push ?? 0) * wind;
		} else if (b.type === "bob") {
			y += b.amount * wave(b.period, b.phase ?? 0);
			if (b.tilt) rotation += b.tilt * wave(b.period, (b.phase ?? 0) - Math.PI / 2);
		} else if (b.type === "spin") rotation += b.rate * (b.param !== void 0 ? params[b.param] ?? 0 : now / 1e3);
		else if (b.type === "flicker") {
			const level = b.noise ? flame(now / b.period) : .5 + .5 * wave(b.period);
			const k = 1 - b.amount * level;
			if (b.target === "intensity") intensity *= k;
			else if (b.target === "scale") {
				scale *= k;
				scaleY *= k;
			} else opacity *= k;
		} else if (b.type === "shake") {
			const k = Math.min(1, Math.max(0, track(id, "shake", 1)));
			if (k > 0) {
				const seed = shakeSeed(id);
				const at = now / 1e3 * b.rate;
				const jolt = (offset) => (flame(at + seed + offset) - .5) * 2;
				const jx = b.amount * k * jolt(0);
				const jy = b.amount * k * jolt(101.3);
				x += jx;
				y += jy;
				shaken = [(shaken?.[0] ?? 0) + jx, (shaken?.[1] ?? 0) + jy];
				if (b.turn) rotation += b.turn * k * jolt(211.7);
			}
		} else if (b.type === "scroll") {
			const byCamera = b.param === "camera" && camera !== void 0;
			const by = b.param !== void 0 ? params[b.param] ?? 0 : now / 1e3;
			const dx = b.speedX * (byCamera ? cameraMoved()[0] : by);
			const dy = b.speedY * (byCamera ? cameraMoved()[1] : by);
			const tile = tiles ? b.tile : void 0;
			const alongX = tile === "x" || tile === "both";
			const alongY = tile === "y" || tile === "both";
			if (!alongX) x += dx;
			if (!alongY) y += dy;
			if (tile) scroll = {
				x: (scroll?.x ?? 0) + (alongX ? dx : 0),
				y: (scroll?.y ?? 0) + (alongY ? dy : 0),
				tile: scroll && scroll.tile !== tile ? "both" : tile
			};
		}
		rotation += input.springs?.[id] ?? 0;
		const turn = turns?.get(id);
		if (turn !== void 0) rotation = turn;
		const place = decided?.places.get(id);
		if (place) {
			x += place[0];
			y += place[1];
		}
		const parent = entry.parent >= 0 ? pose[entry.parent] : void 0;
		let matrix = multiply(parent?.matrix ?? IDENTITY, composeLocal(x, y, rotation, skew, scale, scaleY));
		if (node.type === "camera" && !input.noCamera && (node.follow || node.bounds && input.sizeOf)) matrix = cameraMatrixAt(doc, input) ?? matrix;
		if (node.type === "group" && node.origin) matrix = multiply(matrix, [
			1,
			0,
			0,
			1,
			-node.origin[0],
			-node.origin[1]
		]);
		const out = {
			id: node.id,
			x,
			y,
			rotation,
			skew,
			scale,
			scaleY,
			alpha: (parent?.alpha ?? 1) * opacity,
			matrix,
			...shaken ? { jolt: shaken } : {}
		};
		if (node.type === "instance") {
			const clock = nestedClock(id);
			const bar = barStart(clock.clip?.tracks[id]?.visible, clock.local);
			out.elapsed = (bar !== void 0 ? Math.max(clock.local - bar, 0) : Math.max(clock.time - (node.start ?? 0), 0)) * (node.speed ?? 1) + (node.phase ?? 0);
			const wanted = node.clip ?? input.clip;
			if (wanted !== void 0) out.clip = wanted;
			if (states) out.states = states;
			if (track(id, "facing", node.facing === "left" ? -1 : 1) < 0) out.mirrored = true;
		}
		if (node.type === "emitter" && node.particles === "animation") {
			const wanted = node.clip ?? input.clip;
			if (wanted !== void 0) out.clip = wanted;
		}
		for (const b of node.behaviors ?? []) {
			if (b.type === "tiltShift" && b.blur > 0) out.tiltShift = {
				y: b.focus + track(id, "focus", 0),
				band: b.band,
				blur: b.blur
			};
			if (b.type === "bloom") {
				const strength = b.strength * Math.min(1, Math.max(0, track(id, "bloom", 1)));
				if (strength > 0) out.bloom = {
					threshold: b.threshold,
					strength,
					radius: b.radius
				};
			}
		}
		const onPath = followers.get(id);
		if (onPath !== void 0) out.progress = track(id, "progress", onPath);
		if (node.behaviors?.some((b) => b.type === "trail")) out.trailStrength = Math.min(1, Math.max(0, track(id, "trail", 1)));
		if (blendable(node)) {
			const mode = blendModeOf(held(id, "blend", blendValue(restBlend(node))));
			if (mode !== "normal") out.blend = mode;
			const blur = ("blur" in node ? node.blur ?? 0 : 0) + track(id, "blur", 0);
			if (blur > 0) out.blur = blur;
			const motion = ("motionBlur" in node ? node.motionBlur ?? 0 : 0) + track(id, "motionBlur", 0);
			if (motion > 0) out.motionBlur = motion;
		}
		const look = blendable(node) ? node : void 0;
		const tint = look ? color(id, colorToNumber(look.tint ?? "#ffffff"), "tint") : 16777215;
		const tinted = mulTint(tint === 16777215 ? void 0 : rgbOf(tint), parent?.tint);
		if (tinted) out.tint = tinted;
		const amount = look ? Math.min(1, Math.max(0, (look.flash ?? 0) + track(id, "flash", 0))) : 0;
		const flash = composeFlash(look && amount > 0 ? [...rgbOf(colorToNumber(look.flashColor ?? "#ffffff")), amount] : void 0, parent?.flash);
		if (flash) out.flash = flash;
		const order = Math.round(track(id, "order", 0));
		if (order) out.order = order;
		if (scroll) out.scroll = scroll;
		if (node.type === "light") {
			const reaching = node.kind === "spot" ? LIGHT_DEFAULTS.spot : LIGHT_DEFAULTS.point;
			const sun = LIGHT_DEFAULTS.directional;
			out.light = {
				kind: node.kind,
				color: color(id, colorToNumber(node.color ?? lit.color)),
				intensity: Math.max(0, intensity) * out.alpha,
				radius: Math.max(1, (node.radius ?? reaching.radius) + track(id, "radius", 0)),
				falloff: node.falloff ?? reaching.falloff,
				height: node.height ?? reaching.height,
				elevation: node.elevation ?? sun.elevation
			};
			if (node.kind === "spot") {
				const spot = LIGHT_DEFAULTS.spot;
				out.light.cone = Math.min(179, Math.max(1, (node.cone ?? spot.cone) + track(id, "cone", 0)));
				out.light.softness = node.softness ?? spot.softness;
			}
		}
		if ((node.type === "image" || node.type === "sprite") && node.mesh) {
			const over = layerOf.get(id);
			const bent = sampleDeform(over ? over.clip.deform?.[id] : clip?.deform?.[id], over ? over.local : local);
			if (bent) out.deform = bent;
			const waved = node.behaviors?.filter((b) => b.type === "wave") ?? [];
			if (waved.length) out.deform = node.mesh.points.map(([u, v], i) => {
				let dx = bent?.[i]?.[0] ?? 0;
				let dy = bent?.[i]?.[1] ?? 0;
				for (const b of waved) {
					const pin = b.pin ?? "left";
					const s = pin === "left" ? u : pin === "right" ? 1 - u : pin === "top" ? v : 1 - v;
					const wind = b.amountParam !== void 0 ? Math.abs(params[b.amountParam] ?? 0) : 1;
					const lift = b.amount * wind * Math.max(0, s) * Math.sin(2 * Math.PI * now / b.period - 2 * Math.PI * (b.waves ?? 1) * s - (b.phase ?? 0));
					if (pin === "left" || pin === "right") dy += lift;
					else dx += lift;
				}
				return [dx, dy];
			});
		}
		if (node.type === "sprite") {
			const played = clipFrames(id);
			if (played.frames?.length === 0) out.alpha = 0;
			const sheet = node.sheet ? layerSheet(node, input.sheetOf?.(node.sheet.src)) : void 0;
			const override = played.clip ? node.spriteOverrides?.[played.clip.id] : void 0;
			out.spriteOverride = override;
			const start = played.clip ? Math.max(node.spriteStarts?.[played.clip.id] ?? 0, barStart(played.clip.tracks[id]?.visible, played.local) ?? 0) : 0;
			const keyAt = played.clip ? frameKeyAt(played.keys, played.local, start) : void 0;
			const key = keyAt?.play && sheet?.slices ? (({ play: _play, ...held }) => held)(keyAt) : keyAt;
			const allCells = !!key && !!node.sheet && !played.frames && sheet?.animated === false;
			const sequence = spriteSequence(node, played.frames, sheet, override, allCells);
			const time = played.clip ? played.local - start : now;
			if (played.clip) {
				out.spriteTime = time;
				if (time < 0) out.alpha = 0;
				const length = node.spriteLengths?.[played.clip.id] ?? spriteNaturalLength(node, played.frames, sheet, override);
				if (length !== void 0) {
					out.spriteLength = length;
					if (time >= length) out.alpha = 0;
				}
			}
			if (sequence?.length) {
				const mode = spriteMode(node, sheet, override);
				const seg = key ? keyedSegment(sequence, mode, key, played.local - key.t) : sequenceSegment(sequence, mode, time + spritePhase(node, sequence, sheet, override));
				const i = seg.index;
				const shown = sequence[i];
				const from = sequence[seg.from];
				const to = sequence[seg.to];
				const k = seg.tween;
				out.frame = i;
				const motion = k === null ? shown.motion : mixMotion(from.motion, to.motion, k);
				out.picture = pictureOf(shown, motion);
				if (seg.fade !== null && seg.from !== seg.to) {
					const amount = i === seg.from ? seg.fade : 1 - seg.fade;
					if (amount > 0) out.fade = {
						picture: pictureOf(i === seg.from ? to : from, motion),
						amount
					};
				}
				if (motion?.opacity !== void 0) out.alpha *= motion.opacity;
				const tintAt = k === null ? shown.tint ? frameRgb(shown.tint) : void 0 : from.tint || to.tint ? mixRgb(frameRgb(from.tint), frameRgb(to.tint), k) : void 0;
				const tinted = tintAt?.some((c) => c !== 1) ? mulTint(tintAt, out.tint) : void 0;
				if (tinted) out.tint = tinted;
				const flashAt = k === null ? shown.flash ? [...frameRgb(shown.flashColor), shown.flash] : void 0 : from.flash || to.flash ? [...mixRgb(frameRgb(from.flashColor), frameRgb(to.flashColor), k), (from.flash ?? 0) + ((to.flash ?? 0) - (from.flash ?? 0)) * k] : void 0;
				if (flashAt && flashAt[3] > 0) {
					const flash = composeFlash(flashAt, out.flash);
					if (flash) out.flash = flash;
				}
			} else if (node.sheet) {
				out.elapsed = time;
				if (key) out.frameKey = {
					frame: key.frame,
					...key.play ? { since: Math.max(0, played.local - key.t) } : {}
				};
			}
		}
		pose[index] = out;
	}
	return pose;
}
/** Look one node up by id in a pose. */
/**
* Where the clip bar showing a layer at `at` began: the last time its `visible` track turned on, or `undefined` when
* it has been on since the clip began (no in/out bars, or a first bar from the start).
*/
function barStart(keys, at) {
	if (!keys?.length) return void 0;
	const sorted = [...keys].sort((a, b) => a.t - b.t);
	let on = sorted[0].value >= .5;
	let from;
	for (const key of sorted) {
		if (key.t > at) break;
		const next = key.value >= .5;
		if (next && !on) from = key.t;
		on = next;
	}
	return from;
}
function poseOf(pose, id) {
	return pose.find((p) => p.id === id);
}
/** The pose of a state, fading in from the one before over the state's `blend`. An unknown state shows the rest pose. */
function sampleState(doc, play, extra = {}) {
	const state = doc.states?.find((s) => s.id === play.state);
	const before = play.previous && doc.states?.find((s) => s.id === play.previous.state);
	const blend = state?.blend ?? 0;
	const from = before && blend > 0 && play.time < blend ? {
		clip: before.clip,
		time: play.previous.time + play.time,
		weight: 1 - play.time / blend
	} : void 0;
	const layers = state?.layers?.map((l) => ({
		clip: l.clip,
		time: play.time,
		nodes: l.nodes
	}));
	return samplePose(doc, {
		clip: state?.clip,
		time: play.time,
		params: play.params,
		from,
		layers,
		...extra
	});
}
/** The state to go to now: the state's `next` once its clip has played to its end, else the state it is in. */
function nextState(doc, state, time) {
	const s = doc.states?.find((x) => x.id === state);
	const clip = s && doc.clips?.find((c) => c.id === s.clip);
	if (s?.next && clip && (clip.loop === "once" || clip.loop === "hold") && time >= clip.length) return s.next;
	return state;
}
/**
* The order nodes are drawn in at a pose, as indexes into the pose. Defaults to hierarchy order with
* sibling keys, and uses the custom artwork stack where one is authored.
*/
function drawOrderOf(doc, pose) {
	const entries = hierarchyOf(doc);
	if (!pose.some((p) => p?.order)) return applyDrawRanks(doc, entries.map((_, i) => i), pose);
	const children = /* @__PURE__ */ new Map();
	entries.forEach((e, i) => {
		const list = children.get(e.parent);
		if (list) list.push(i);
		else children.set(e.parent, [i]);
	});
	const out = [];
	const visit = (parent) => {
		const sorted = (children.get(parent) ?? []).map((i, place) => {
			const o = pose[i]?.order ?? 0;
			return {
				i,
				key: place + o + .5 * Math.sign(o)
			};
		}).sort((a, b) => a.key - b.key);
		for (const { i } of sorted) {
			out.push(i);
			visit(i);
		}
	};
	visit(-1);
	return applyDrawRanks(doc, out, pose);
}
/** A moment of the clip with nothing fading or layered over it: a step of a Spring's history. */
function historyInput(input) {
	const { from: _f, layers: _l, springs: _s, ...rest } = input;
	return {
		...rest,
		noSprings: true
	};
}
var historyKey = (input, what) => `${what}|${input.clip ?? ""}|${input.repeat ?? ""}|${JSON.stringify(input.params ?? {})}`;
/**
* The animation's own Springs, in its own space: the travel is its `distance` going by (the way it was drawn facing
* is forward), or with none the speed of the state that plays the clip, so a run's chains stream out in its editor.
*/
function ownSprings(doc, input) {
	const base = historyInput(input);
	const forward = doc.faces === "left" ? -1 : 1;
	const state = doc.states?.find((s) => s.clip === input.clip && s.speed !== void 0);
	const dt = 1e3 / 120;
	const distance = (ms) => paramsOf(doc, {
		...base,
		time: Math.max(0, ms)
	}).distance;
	return springTurns(doc, input.time, (ms) => {
		const at = {
			...base,
			time: ms
		};
		const params = paramsOf(doc, at);
		const now = params.distance;
		const was = distance(ms - dt);
		const travel = now !== void 0 && was !== void 0 && now !== was ? (now - was) * 1e3 / dt : state?.speed ?? 0;
		return {
			pose: solvedPose(doc, at),
			outer: IDENTITY,
			params,
			travel: forward * travel
		};
	}, springCache(doc, historyKey(input, "own")));
}
/**
* The Springs in the animations nested here, simulated where each instance moves on this animation's canvas: moved,
* turned and mirrored by its keys and facing, the air going by at this animation's travel speed (its `distance`,
* right positive) and its wind. Their turns go on the instance's pose (`springs`), for `instanceView`.
*/
function withNestedSprings(doc, input, pose) {
	let out = pose;
	const dt = 1e3 / 120;
	doc.nodes.forEach((node) => {
		if (node.type !== "instance") return;
		const inside = resolveAnimation(doc, node.src, input.animation);
		if (!inside || !hasSprings(inside)) return;
		const index = out.findIndex((p) => p.id === node.id);
		if (index < 0) return;
		const base = historyInput(input);
		const distance = (ms) => paramsOf(doc, {
			...base,
			time: Math.max(0, ms)
		}).distance ?? 0;
		const turns = springTurns(inside, input.time, (ms) => {
			const at = {
				...base,
				time: ms
			};
			const p = solvedPose(doc, at).find((x) => x.id === node.id);
			const view = instanceView(node, p, inside, p.matrix, { noSprings: true });
			const params = paramsOf(doc, at);
			const travel = ms >= dt ? (distance(ms) - distance(ms - dt)) * 1e3 / dt : 0;
			return {
				pose: view.pose,
				outer: view.base,
				params,
				travel
			};
		}, springCache(doc, historyKey(input, `nested:${node.id}`)));
		if (out === pose) out = [...pose];
		out[index] = {
			...out[index],
			springs: turns
		};
	});
	return out;
}
//#endregion
//#region ../animation/src/shape.ts
/** How far a circle's Bezier handle reaches, as a share of its radius, to draw a quarter turn. */
var KAPPA = .5522847498307936;
/** The color a shape layer is filled with. */
var shapeFill = (node) => node.fill ?? "#ffffff";
/** The commands that draw a form in a box of `w` by `h` pixels. */
function shapeCommands(form, w, h) {
	if (form.kind === "ellipse") return ellipse(w, h);
	if (form.kind === "rect") return rect(w, h, form.radius ?? 0);
	return bezier(form, w, h);
}
function rect(w, h, radius) {
	const r = Math.max(0, Math.min(radius, w / 2, h / 2));
	if (r === 0) return [
		[
			"M",
			0,
			0
		],
		[
			"L",
			w,
			0
		],
		[
			"L",
			w,
			h
		],
		[
			"L",
			0,
			h
		],
		["Z"]
	];
	const k = r * KAPPA;
	return [
		[
			"M",
			r,
			0
		],
		[
			"L",
			w - r,
			0
		],
		[
			"C",
			w - r + k,
			0,
			w,
			r - k,
			w,
			r
		],
		[
			"L",
			w,
			h - r
		],
		[
			"C",
			w,
			h - r + k,
			w - r + k,
			h,
			w - r,
			h
		],
		[
			"L",
			r,
			h
		],
		[
			"C",
			r - k,
			h,
			0,
			h - r + k,
			0,
			h - r
		],
		[
			"L",
			0,
			r
		],
		[
			"C",
			0,
			r - k,
			r - k,
			0,
			r,
			0
		],
		["Z"]
	];
}
function ellipse(w, h) {
	const rx = w / 2;
	const ry = h / 2;
	const kx = rx * KAPPA;
	const ky = ry * KAPPA;
	return [
		[
			"M",
			w,
			ry
		],
		[
			"C",
			w,
			ry + ky,
			rx + kx,
			h,
			rx,
			h
		],
		[
			"C",
			rx - kx,
			h,
			0,
			ry + ky,
			0,
			ry
		],
		[
			"C",
			0,
			ry - ky,
			rx - kx,
			0,
			rx,
			0
		],
		[
			"C",
			rx + kx,
			0,
			w,
			ry - ky,
			w,
			ry
		],
		["Z"]
	];
}
function bezier(form, w, h) {
	const pts = form.points;
	const first = pts[0];
	if (!first) return [];
	const out = [[
		"M",
		first.x * w,
		first.y * h
	]];
	const segment = (a, b) => {
		if (!a.out && !b.in) {
			out.push([
				"L",
				b.x * w,
				b.y * h
			]);
			return;
		}
		const [ox, oy] = a.out ?? [0, 0];
		const [ix, iy] = b.in ?? [0, 0];
		out.push([
			"C",
			(a.x + ox) * w,
			(a.y + oy) * h,
			(b.x + ix) * w,
			(b.y + iy) * h,
			b.x * w,
			b.y * h
		]);
	};
	for (let i = 1; i < pts.length; i++) segment(pts[i - 1], pts[i]);
	if (form.closed) segment(pts[pts.length - 1], first);
	out.push(["Z"]);
	return out;
}
/** Lays the commands on a pen, moved by `dx`, `dy`. */
function tracePath(pen, commands, dx = 0, dy = 0) {
	pen.beginPath?.();
	for (const c of commands) if (c[0] === "M") pen.moveTo?.(dx + c[1], dy + c[2]);
	else if (c[0] === "L") pen.lineTo?.(dx + c[1], dy + c[2]);
	else if (c[0] === "C") {
		if (pen.bezierCurveTo) pen.bezierCurveTo(dx + c[1], dy + c[2], dx + c[3], dy + c[4], dx + c[5], dy + c[6]);
		else pen.lineTo?.(dx + c[5], dy + c[6]);
		c[5];
		c[6];
	} else pen.closePath?.();
}
/**
* Where a form reaches, in the box's pixels. `tight` follows the curves (what the eye sees, for fitting the box to the
* points); otherwise the curves' control points are included, which is a little more and never less (for the canvas a
* shape is drawn on, so nothing is cut). Null for a form with no points.
*/
function commandBounds(commands, tight) {
	let b = null;
	const add = (x, y) => {
		b = b ? {
			x0: Math.min(b.x0, x),
			y0: Math.min(b.y0, y),
			x1: Math.max(b.x1, x),
			y1: Math.max(b.y1, y)
		} : {
			x0: x,
			y0: y,
			x1: x,
			y1: y
		};
	};
	let x = 0;
	let y = 0;
	for (const c of commands) if (c[0] === "M" || c[0] === "L") add(x = c[1], y = c[2]);
	else if (c[0] === "C") {
		if (tight) for (let i = 1; i <= 24; i++) {
			const t = i / 24;
			const m = 1 - t;
			add(m * m * m * x + 3 * m * m * t * c[1] + 3 * m * t * t * c[3] + t * t * t * c[5], m * m * m * y + 3 * m * m * t * c[2] + 3 * m * t * t * c[4] + t * t * t * c[6]);
		}
		else {
			add(c[1], c[2]);
			add(c[3], c[4]);
		}
		add(x = c[5], y = c[6]);
	}
	return b;
}
/** The part of the plane a shape is drawn on: its box and anything the shape reaches beyond it. */
function shapeExtent(form, w, h) {
	const b = commandBounds(shapeCommands(form, w, h), false);
	return {
		x0: Math.min(0, b?.x0 ?? 0),
		y0: Math.min(0, b?.y0 ?? 0),
		x1: Math.max(w, b?.x1 ?? w),
		y1: Math.max(h, b?.y1 ?? h)
	};
}
/** Most pixels along a raster's longer side. */
var MAX_RASTER = 4096;
var MIN_RASTER = 16;
/** Sizes kept for one shape, so zooming back and forth does not redraw. */
var KEEP_RASTERS = 3;
var rasters = /* @__PURE__ */ new WeakMap();
function makeCanvas$1(width, height) {
	if (typeof OffscreenCanvas !== "undefined") return new OffscreenCanvas(width, height);
	if (typeof document !== "undefined") {
		const canvas = document.createElement("canvas");
		canvas.width = width;
		canvas.height = height;
		return canvas;
	}
	return null;
}
/**
* The shape drawn once on a canvas of its own, in its color, for a renderer that draws pictures (WebGL). `pixels` is how
* many canvas pixels the layer's longer side covers now; the raster is made a power of two at least that big, so it
* stays sharp when drawn and is not made again for every small zoom. Null with no canvas to draw on. The canvas covers
* `shapeExtent`, so a shape that reaches past its box is not cut at it.
*/
function shapeRaster(node, w, h, pixels) {
	const bucket = Math.min(MAX_RASTER, Math.max(MIN_RASTER, 2 ** Math.ceil(Math.log2(Math.max(1, pixels)))));
	let kept = rasters.get(node);
	const cached = kept?.get(bucket);
	if (cached) return cached;
	const e = shapeExtent(node.form, w, h);
	const ew = e.x1 - e.x0;
	const eh = e.y1 - e.y0;
	const scale = bucket / Math.max(ew, eh, 1e-6);
	const canvas = makeCanvas$1(Math.max(1, Math.ceil(ew * scale)), Math.max(1, Math.ceil(eh * scale)));
	const ctx = canvas?.getContext("2d");
	if (!canvas || !ctx) return null;
	ctx.scale(scale, scale);
	tracePath(ctx, shapeCommands(node.form, w, h), -e.x0, -e.y0);
	ctx.fillStyle = shapeFill(node);
	ctx.fill();
	if (!kept) rasters.set(node, kept = /* @__PURE__ */ new Map());
	if (kept.size >= KEEP_RASTERS) kept.delete(kept.keys().next().value);
	kept.set(bucket, canvas);
	return canvas;
}
//#endregion
//#region ../animation/src/mesh.ts
/**
* The affine transform that takes the triangle `from` (three points) to `to`, as a canvas matrix [a, b, c, d, e, f].
* Null when `from` has no area (its points in a line).
*/
function triangleTransform(from, to) {
	const [[x0, y0], [x1, y1], [x2, y2]] = from;
	const [[u0, v0], [u1, v1], [u2, v2]] = to;
	const det = (x1 - x0) * (y2 - y0) - (x2 - x0) * (y1 - y0);
	if (Math.abs(det) < 1e-9) return null;
	const a = ((u1 - u0) * (y2 - y0) - (u2 - u0) * (y1 - y0)) / det;
	const c = ((u2 - u0) * (x1 - x0) - (u1 - u0) * (x2 - x0)) / det;
	const b = ((v1 - v0) * (y2 - y0) - (v2 - v0) * (y1 - y0)) / det;
	const d = ((v2 - v0) * (x1 - x0) - (v1 - v0) * (x2 - x0)) / det;
	return [
		a,
		b,
		c,
		d,
		u0 - a * x0 - c * y0,
		v0 - b * x0 - d * y0
	];
}
/** A triangle grown by `by` pixels away from its middle, so neighbors overlap instead of leaving a hairline. */
function grow(t, by) {
	const cx = (t[0][0] + t[1][0] + t[2][0]) / 3;
	const cy = (t[0][1] + t[1][1] + t[2][1]) / 3;
	return t.map(([x, y]) => {
		const dx = x - cx;
		const dy = y - cy;
		const len = Math.hypot(dx, dy) || 1;
		return [x + dx / len * by, y + dy / len * by];
	});
}
/**
* Draws `image` bent by a mesh: `uv` are the points on the picture (in its pixels), `xy` where they are now (in the
* canvas's current space), `triangles` three point indexes each. Each clip is grown by `seam` pixels (default 0.5).
*/
function drawMesh(ctx, image, uv, xy, triangles, seam = .5) {
	for (const [i, j, k] of triangles) {
		const from = [
			uv[i],
			uv[j],
			uv[k]
		];
		const to = [
			xy[i],
			xy[j],
			xy[k]
		];
		const m = triangleTransform(from, to);
		if (!m) continue;
		const clip = seam > 0 ? grow(to, seam) : to;
		ctx.save();
		ctx.beginPath();
		ctx.moveTo(clip[0][0], clip[0][1]);
		ctx.lineTo(clip[1][0], clip[1][1]);
		ctx.lineTo(clip[2][0], clip[2][1]);
		ctx.closePath();
		ctx.clip();
		ctx.transform(m[0], m[1], m[2], m[3], m[4], m[5]);
		ctx.drawImage(image, 0, 0);
		ctx.restore();
	}
}
/** A grid mesh over a `w` by `h` picture: `cols` by `rows` cells, two triangles each. */
function gridMesh(w, h, cols, rows) {
	const uv = [];
	for (let r = 0; r <= rows; r++) for (let c = 0; c <= cols; c++) uv.push([w * c / cols, h * r / rows]);
	const triangles = [];
	const at = (c, r) => r * (cols + 1) + c;
	for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
		triangles.push([
			at(c, r),
			at(c + 1, r),
			at(c, r + 1)
		]);
		triangles.push([
			at(c + 1, r),
			at(c + 1, r + 1),
			at(c, r + 1)
		]);
	}
	return {
		uv,
		triangles
	};
}
/**
* A grid mesh as the document keeps it: points as shares of the picture (0 to 1), `cols` by `rows` cells of two
* triangles each. About 100 triangles (7 by 7) suits most parts.
*/
function meshGrid(cols = 7, rows = 7) {
	const { uv, triangles } = gridMesh(1, 1, Math.max(1, cols), Math.max(1, rows));
	return {
		points: uv.map(([u, v]) => [Math.round(u * 1e4) / 1e4, Math.round(v * 1e4) / 1e4]),
		triangles
	};
}
/** Puts a mesh on a picture or sprite layer, or takes it away (`undefined`). Null for any other layer. */
function setMesh(doc, id, mesh) {
	const node = doc.nodes.find((n) => n.id === id);
	if (node?.type !== "image" && node?.type !== "sprite") return null;
	return {
		...doc,
		nodes: doc.nodes.map((n) => {
			if (n.id !== id || n.type !== "image" && n.type !== "sprite") return n;
			const { mesh: _old, ...rest } = n;
			return mesh ? {
				...rest,
				mesh
			} : rest;
		})
	};
}
/** How many triangles one mesh can have before the editor warns (the spike of 2026-11-30: about 3000 on screen). */
var MESH_TRIANGLES_WARN = 300;
/** Pixels fainter than this (of 255) count as empty when a mesh is traced. */
var SEEN = 16;
/**
* A mesh traced from a picture's pixels (`rgba`, `width` by `height`): a grid over the picture keeping only the cells
* that hold something visible, so the mesh follows the silhouette and spends no triangles on empty space. The grid is
* sized so the mesh has about `target` triangles (default 100). Points are shares of the picture. Null when nothing
* is visible.
*/
function meshFromAlpha(rgba, width, height, target = 100) {
	if (!(width > 0 && height > 0)) return null;
	const seen = (x, y) => (rgba[(y * width + x) * 4 + 3] ?? 0) >= SEEN;
	/** The cells of a `cols` by `rows` grid that hold a visible pixel. */
	const occupied = (cols, rows) => {
		const cells = new Array(cols * rows).fill(false);
		for (let y = 0; y < height; y++) {
			const r = Math.min(rows - 1, Math.floor(y * rows / height));
			for (let x = 0; x < width; x++) if (seen(x, y)) cells[r * cols + Math.min(cols - 1, Math.floor(x * cols / width))] = true;
		}
		return cells;
	};
	const aspect = width / height;
	let best = null;
	for (let n = 2; n <= 40; n++) {
		const cols = Math.max(1, Math.round(aspect >= 1 ? n : n * aspect));
		const rows = Math.max(1, Math.round(aspect >= 1 ? n / aspect : n));
		const cells = occupied(cols, rows);
		const kept = cells.filter(Boolean).length;
		if (!kept) return null;
		if (best && kept * 2 > target * 1.25) break;
		best = {
			cols,
			rows,
			cells
		};
	}
	if (!best) return null;
	const { cols, rows, cells } = best;
	const index = /* @__PURE__ */ new Map();
	const points = [];
	const corner = (c, r) => {
		const key = r * (cols + 1) + c;
		let i = index.get(key);
		if (i === void 0) {
			i = points.length;
			index.set(key, i);
			points.push([Math.round(c / cols * 1e4) / 1e4, Math.round(r / rows * 1e4) / 1e4]);
		}
		return i;
	};
	const triangles = [];
	for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
		if (!cells[r * cols + c]) continue;
		triangles.push([
			corner(c, r),
			corner(c + 1, r),
			corner(c, r + 1)
		]);
		triangles.push([
			corner(c + 1, r),
			corner(c + 1, r + 1),
			corner(c, r + 1)
		]);
	}
	return {
		points,
		triangles
	};
}
/**
* A simple mesh: four points, one in each corner of the picture, and two triangles, as Spine starts a mesh. Points are
* then moved, added (double-click) and removed by hand, for a few well-placed points instead of a traced grid.
*/
function meshBox() {
	return {
		points: [
			[0, 0],
			[1, 0],
			[1, 1],
			[0, 1]
		],
		triangles: [[
			0,
			1,
			2
		], [
			0,
			2,
			3
		]]
	};
}
/**
* Resets a picture's mesh to the simple mesh (four corners), as Spine's Reset does: its weights and every clip's bend
* keys for it go, as they no longer fit its points. Null for a layer without a mesh.
*/
function resetMesh(doc, id) {
	const node = doc.nodes.find((n) => n.id === id);
	if (node?.type !== "image" && node?.type !== "sprite" || !node.mesh) return null;
	const next = setMesh(doc, id, meshBox());
	if (!next?.clips) return next;
	return {
		...next,
		clips: next.clips.map((c) => {
			if (!c.deform?.[id]) return c;
			const { [id]: _gone, ...deform } = c.deform;
			const { deform: _old, ...rest } = c;
			return Object.keys(deform).length ? {
				...rest,
				deform
			} : rest;
		})
	};
}
//#endregion
//#region ../animation/src/weights.ts
/** How many bones one point follows at most, and the least share worth keeping. */
var MOST = 4;
var LEAST = .02;
/** Where a point is from a bone: the bone's start, its tip, and how far the point is from the line between them. */
function distanceToBone(at, bone, length) {
	const [sx, sy] = applyToPoint(bone, 0, 0);
	const [tx, ty] = applyToPoint(bone, length, 0);
	const dx = tx - sx;
	const dy = ty - sy;
	const span = dx * dx + dy * dy;
	const k = span > 0 ? Math.min(1, Math.max(0, ((at[0] - sx) * dx + (at[1] - sy) * dy) / span)) : 0;
	return Math.hypot(at[0] - (sx + k * dx), at[1] - (sy + k * dy));
}
var round$4 = (n) => Math.round(n * 100) / 100 || 0;
/**
* The bones a picture is best bound to: the bone it hangs from (its nearest bone above), the bone above that, and the
* bones below it. An upper-arm picture gets the upper arm, the shoulder's bone and the forearm, so it bends at the
* elbow.
*/
function bindBonesFor(doc, id) {
	const byId = new Map(doc.nodes.map((n) => [n.id, n]));
	let own;
	for (let at = byId.get(id)?.parent; at !== void 0; at = byId.get(at)?.parent) if (byId.get(at)?.type === "bone") {
		own = at;
		break;
	}
	if (!own) return [];
	const above = byId.get(own)?.parent;
	const below = doc.nodes.filter((n) => n.type === "bone" && n.parent === own).map((n) => n.id);
	return [
		own,
		...above && byId.get(above)?.type === "bone" ? [above] : [],
		...below
	];
}
/** Where each mesh point is in the picture's own pixels, at rest (`dx`, `dy`: the picture's top left from its pivot). */
function restPoints(mesh, w, h, dx, dy) {
	return mesh.points.map(([u, v]) => [dx + u * w, dy + v * h]);
}
/** The influences of one point at `world`: its nearest bones, weighted by closeness, as the bind keeps them. */
function influences(world, bones, far = (i) => distanceToBone(world, bones[i].matrix, bones[i].length)) {
	const near = bones.map((b, i) => {
		const d = far(i);
		const falloff = Math.max(4, b.length * .25);
		const near2 = d * d + falloff * falloff;
		return {
			i,
			w: 1 / (near2 * near2),
			inverse: b.inverse
		};
	}).sort((a, b) => b.w - a.w).slice(0, MOST);
	const total = near.reduce((s, n) => s + n.w, 0);
	const kept = near.filter((n) => n.w / total >= LEAST);
	const keptTotal = kept.reduce((s, n) => s + n.w, 0);
	return kept.map((n) => {
		const [x, y] = applyToPoint(n.inverse, world[0], world[1]);
		return [
			n.i,
			round$4(x),
			round$4(y),
			Math.round(n.w / keptTotal * 1e3) / 1e3
		];
	});
}
/**
* How far each point is from each bone going along the mesh (`shape`): from the points that lie on the bone, through
* the triangles' edges, as heat would spread. A point across a gap in the picture (an arm resting against the body, two
* legs side by side) is then far from a bone it is close to in a straight line, so that bone does not pull it.
*/
function shapeDistances(world, mesh, bones) {
	const near = neighbors(mesh);
	return bones.map((b) => {
		const straight = world.map((p) => distanceToBone(p, b.matrix, b.length));
		const least = Math.min(...straight);
		const reach = least + Math.max(4, b.length * .15);
		const root = straight.indexOf(least);
		const dist = world.map(() => Infinity);
		const stack = [root];
		dist[root] = straight[root];
		while (stack.length) {
			const i = stack.pop();
			for (const j of near[i]) if (dist[j] === Infinity && straight[j] <= reach) {
				dist[j] = straight[j];
				stack.push(j);
			}
		}
		const done = world.map(() => false);
		for (;;) {
			let i = -1;
			for (let k = 0; k < dist.length; k++) if (!done[k] && dist[k] < Infinity && (i < 0 || dist[k] < dist[i])) i = k;
			if (i < 0) break;
			done[i] = true;
			for (const j of near[i]) {
				const via = dist[i] + Math.hypot(world[j][0] - world[i][0], world[j][1] - world[i][1]);
				if (via < dist[j]) dist[j] = via;
			}
		}
		return dist.map((d, i) => d === Infinity ? straight[i] * 4 : Math.max(d, straight[i]));
	});
}
/**
* Binds a picture's mesh to bones (default `bindBonesFor`), at the rest pose: each point keeps where it is in each of
* its nearest bones' pixels and how much each counts. `size` is the picture's drawn size. Null without a mesh or bones.
*/
function bindMesh(doc, id, size, boneIds = bindBonesFor(doc, id), options = {}) {
	const node = doc.nodes.find((n) => n.id === id);
	if (node?.type !== "image" && node?.type !== "sprite" || !node.mesh || !boneIds.length) return null;
	const pose = samplePose(doc, { time: 0 });
	const entry = poseOf(pose, id);
	const bones = boneIds.map((b) => {
		const bone = doc.nodes.find((n) => n.id === b);
		const at = poseOf(pose, b);
		const inverse = at ? invert(at.matrix) : null;
		return bone?.type === "bone" && at && inverse ? {
			matrix: at.matrix,
			inverse,
			length: bone.length
		} : null;
	});
	if (!entry || bones.some((b) => !b)) return null;
	const [w, h] = size;
	const pivot = node.pivot ?? [.5, .5];
	const world = restPoints(node.mesh, w, h, -pivot[0] * w, -pivot[1] * h).map(([x, y]) => applyToPoint(entry.matrix, x, y));
	const rest = bones;
	const along = options.by === "distance" ? null : shapeDistances(world, node.mesh, rest);
	const points = world.map((p, i) => influences(p, rest, along ? (b) => along[b][i] : void 0));
	const mesh = {
		...node.mesh,
		bind: {
			bones: [...boneIds],
			points
		}
	};
	return {
		...doc,
		nodes: doc.nodes.map((n) => n.id === id ? {
			...n,
			mesh
		} : n)
	};
}
/** Takes a mesh's binding away: the points stay with the picture again. */
function unbindMesh(doc, id) {
	const node = doc.nodes.find((n) => n.id === id);
	if (node?.type !== "image" && node?.type !== "sprite" || !node.mesh?.bind) return null;
	const { bind: _bind, ...mesh } = node.mesh;
	return {
		...doc,
		nodes: doc.nodes.map((n) => n.id === id ? {
			...n,
			mesh
		} : n)
	};
}
/**
* Where a meshed picture's points are drawn now, in its own pixels (from its pivot): carried by its bones when it is
* bound, else where they rest; then moved by the clip's bend unless `bent` is false. `w`, `h`: its drawn size.
*/
function meshPointsNow(pose, node, at, w, h, bent = true) {
	const mesh = node.mesh;
	const pivot = node.pivot ?? [.5, .5];
	let points = restPoints(mesh, w, h, -pivot[0] * w, -pivot[1] * h);
	const bind = mesh.bind;
	const inverse = bind ? invert(at.matrix) : null;
	if (bind && inverse) {
		const bones = bind.bones.map((b) => poseOf(pose, b)?.matrix);
		const [i0, i1, i2, i3, i4, i5] = inverse;
		points = points.map((rest, i) => {
			let x = 0;
			let y = 0;
			let total = 0;
			const influences = bind.points[i];
			if (influences) for (let k = 0; k < influences.length; k++) {
				const inf = influences[k];
				const m = bones[inf[0]];
				if (!m) continue;
				const weight = inf[3];
				x += (m[0] * inf[1] + m[2] * inf[2] + m[4]) * weight;
				y += (m[1] * inf[1] + m[3] * inf[2] + m[5]) * weight;
				total += weight;
			}
			if (total <= 0) return rest;
			const px = x / total;
			const py = y / total;
			return [i0 * px + i2 * py + i4, i1 * px + i3 * py + i5];
		});
	}
	if (bent && at.deform) points = points.map(([x, y], i) => [x + (at.deform[i]?.[0] ?? 0) * w, y + (at.deform[i]?.[1] ?? 0) * h]);
	return points;
}
/**
* Re-binds some points after they moved in Setup (the mesh re-shaped), to the same bones, so a bound mesh keeps
* following them from the new places. Points not named keep their binding.
*/
function rebindPoints(doc, id, size, indexes) {
	const node = doc.nodes.find((n) => n.id === id);
	if (node?.type !== "image" && node?.type !== "sprite" || !node.mesh?.bind) return null;
	const fresh = bindMesh(doc, id, size, node.mesh.bind.bones)?.nodes.find((n) => n.id === id);
	if (!fresh || fresh.type !== "image" && fresh.type !== "sprite" || !fresh.mesh?.bind) return null;
	const keep = new Set(indexes);
	const points = node.mesh.bind.points.map((p, i) => keep.has(i) ? fresh.mesh.bind.points[i] : p);
	const mesh = {
		...node.mesh,
		bind: {
			...node.mesh.bind,
			points
		}
	};
	return {
		...doc,
		nodes: doc.nodes.map((n) => n.id === id ? {
			...n,
			mesh
		} : n)
	};
}
/** Colors for the bones of a binding, in their order: the pies, the overlay and the bones list use them. */
var WEIGHT_COLORS = [
	"#3b82f6",
	"#ec4899",
	"#22c55e",
	"#f59e0b",
	"#a855f7",
	"#06b6d4",
	"#ef4444",
	"#84cc16"
];
var weightColor = (index) => WEIGHT_COLORS[index % WEIGHT_COLORS.length];
/** A point's weights by bone index (0 for a bone it does not follow). */
function weightsOf(bind, point) {
	const out = bind.bones.map(() => 0);
	for (const [b, , , w] of bind.points[point] ?? []) out[b] = w;
	return out;
}
/** The rest pose's bones of a binding: their matrices, for placing a point in a bone it did not follow before. */
function restBones(doc, bind) {
	const pose = samplePose(doc, { time: 0 });
	return bind.bones.map((b) => poseOf(pose, b)?.matrix);
}
/** A point's place at rest, in the stage's pixels, from its influences. */
function restWorld(influence, bones) {
	let x = 0;
	let y = 0;
	let total = 0;
	for (const [b, bx, by, w] of influence) {
		const m = bones[b];
		if (!m) continue;
		const [wx, wy] = applyToPoint(m, bx, by);
		x += wx * w;
		y += wy * w;
		total += w;
	}
	return total > 0 ? [x / total, y / total] : [0, 0];
}
/** Writes a point's weights (by bone index) back as influences, placing it in any bone it now follows. */
function influencesFrom(weights, old, bones) {
	const world = restWorld(old, bones);
	const total = weights.reduce((s, w) => s + w, 0);
	const out = [];
	weights.forEach((w, b) => {
		if (w <= 0 || total <= 0) return;
		const known = old.find(([ob]) => ob === b);
		let x;
		let y;
		if (known) [, x, y] = known;
		else {
			const inverse = bones[b] ? invert(bones[b]) : null;
			if (!inverse) return;
			[x, y] = applyToPoint(inverse, world[0], world[1]);
		}
		out.push([
			b,
			round$4(x),
			round$4(y),
			Math.round(w / total * 1e3) / 1e3
		]);
	});
	return out.sort((a, b) => b[3] - a[3]).slice(0, MOST);
}
/** The mesh of a meshed node, and a way to put an edited binding back. */
function withBind(doc, id, edit) {
	const node = doc.nodes.find((n) => n.id === id);
	if (node?.type !== "image" && node?.type !== "sprite" || !node.mesh?.bind) return null;
	const bind = edit(node.mesh.bind, node.mesh);
	if (!bind) return null;
	const mesh = {
		...node.mesh,
		bind
	};
	return {
		...doc,
		nodes: doc.nodes.map((n) => n.id === id ? {
			...n,
			mesh
		} : n)
	};
}
/**
* Changes one bone's weight on some points: `set` to `value`, `add` or `remove` that much. The other bones that are not
* `locked` give or take the difference in proportion, so each point still adds up to 1; locked bones keep theirs.
*/
function setWeight(doc, id, indexes, bone, value, mode = "set", locked = /* @__PURE__ */ new Set()) {
	return withBind(doc, id, (bind) => {
		if (!(bone >= 0 && bone < bind.bones.length) || locked.has(bone)) return null;
		const bones = restBones(doc, bind);
		const lengths = bind.bones.map((b) => {
			const n = doc.nodes.find((x) => x.id === b);
			return n?.type === "bone" ? n.length : 0;
		});
		const chosen = new Set(indexes);
		const points = bind.points.map((old, i) => {
			if (!chosen.has(i)) return old;
			const w = weightsOf(bind, i);
			if (!w.some((x, b) => b !== bone && !locked.has(b) && x > 0)) {
				const at = restWorld(old, bones);
				let nearest = -1;
				let best = Infinity;
				bones.forEach((m, b) => {
					if (b === bone || locked.has(b) || !m) return;
					const d = distanceToBone(at, m, lengths[b] ?? 0);
					if (d < best) {
						best = d;
						nearest = b;
					}
				});
				if (nearest >= 0) w[nearest] = 1e-9;
			}
			const lockedSum = w.reduce((s, x, b) => locked.has(b) && b !== bone ? s + x : s, 0);
			const room = Math.max(0, 1 - lockedSum);
			const wanted = mode === "set" ? value : mode === "add" ? w[bone] + value : w[bone] - value;
			const target = Math.min(room, Math.max(0, wanted));
			const free = w.map((x, b) => b !== bone && !locked.has(b) ? x : 0);
			const freeSum = free.reduce((s, x) => s + x, 0);
			const rest = room - target;
			const others = free.map((x, b) => b === bone || locked.has(b) ? 0 : freeSum > 0 ? x / freeSum * rest : 0);
			return influencesFrom(w.map((x, b) => b === bone ? freeSum > 0 ? target : room : locked.has(b) ? x : others[b]), old, bones);
		});
		return {
			...bind,
			points
		};
	});
}
/** Neighbors of each point: the points it shares a triangle with. */
function neighbors(mesh) {
	const out = mesh.points.map(() => /* @__PURE__ */ new Set());
	for (const [a, b, c] of mesh.triangles) {
		out[a].add(b).add(c);
		out[b].add(a).add(c);
		out[c].add(a).add(b);
	}
	return out;
}
/** Evens out weights: each chosen point (all, by default) takes the average of itself and its neighbors. */
function smoothWeights(doc, id, indexes, locked = /* @__PURE__ */ new Set()) {
	return withBind(doc, id, (bind, mesh) => {
		const near = neighbors(mesh);
		const bones = restBones(doc, bind);
		const chosen = new Set(indexes ?? mesh.points.map((_, i) => i));
		const before = bind.points.map((_, i) => weightsOf(bind, i));
		const points = bind.points.map((old, i) => {
			if (!chosen.has(i)) return old;
			const group = [i, ...near[i]];
			const avg = bind.bones.map((_, b) => locked.has(b) ? before[i][b] : group.reduce((s, j) => s + before[j][b], 0) / group.length);
			const lockedSum = avg.reduce((s, x, b) => locked.has(b) ? s + x : s, 0);
			const freeSum = avg.reduce((s, x, b) => locked.has(b) ? s : s + x, 0);
			const room = Math.max(0, 1 - lockedSum);
			return influencesFrom(avg.map((x, b) => locked.has(b) ? x : freeSum > 0 ? x / freeSum * room : 0), old, bones);
		});
		return {
			...bind,
			points
		};
	});
}
/**
* Drops the small weights: each point keeps at most `maxBones` bones, and none under `threshold` (0 to 1); what is
* dropped goes to the bones kept, in proportion.
*/
function pruneWeights(doc, id, maxBones = 2, threshold = .1) {
	return withBind(doc, id, (bind) => {
		const bones = restBones(doc, bind);
		const points = bind.points.map((old, i) => {
			const w = weightsOf(bind, i);
			const keep = w.map((x, b) => ({
				x,
				b
			})).filter((e) => e.x > 0).sort((a, b) => b.x - a.x).slice(0, Math.max(1, maxBones)).filter((e, k) => k === 0 || e.x >= threshold);
			const kept = new Set(keep.map((e) => e.b));
			return influencesFrom(w.map((x, b) => kept.has(b) ? x : 0), old, bones);
		});
		return {
			...bind,
			points
		};
	});
}
/** Adds a bone to a binding, with no weight yet (paint it in, or press Auto). */
function addBindBone(doc, id, bone) {
	if (doc.nodes.find((n) => n.id === bone)?.type !== "bone") return null;
	return withBind(doc, id, (bind) => bind.bones.includes(bone) || bind.bones.length >= 32 ? null : {
		...bind,
		bones: [...bind.bones, bone]
	});
}
/**
* Takes a bone out of a binding: its weight goes to the point's other bones, in proportion; a point that followed it
* alone is bound again to its nearest remaining bone. Null when it is the last bone (unbind instead).
*/
function removeBindBone(doc, id, bone, size) {
	const node = doc.nodes.find((n) => n.id === id);
	if (node?.type !== "image" && node?.type !== "sprite" || !node.mesh?.bind) return null;
	const bind = node.mesh.bind;
	const gone = bind.bones.indexOf(bone);
	if (gone < 0 || bind.bones.length <= 1) return null;
	const bones = restBones(doc, bind);
	const alone = [];
	const points = bind.points.map((old, i) => {
		const w = weightsOf(bind, i);
		if (w.every((x, b) => b === gone || x === 0)) alone.push(i);
		return influencesFrom(w.map((x, b) => b === gone ? 0 : x), old, bones).map(([b, x, y, wt]) => [
			b > gone ? b - 1 : b,
			x,
			y,
			wt
		]);
	});
	const remaining = bind.bones.filter((_, b) => b !== gone);
	let next = {
		...doc,
		nodes: doc.nodes.map((n) => n.id === id ? {
			...n,
			mesh: {
				...node.mesh,
				bind: {
					bones: remaining,
					points
				}
			}
		} : n)
	};
	if (alone.length) next = rebindPoints(next, id, size, alone) ?? next;
	return next;
}
/** Hands all of one bone's weight to another, on some points (all by default): a point that followed `from` now
* follows `to` as much. */
function swapWeights(doc, id, from, to, indexes) {
	return withBind(doc, id, (bind) => {
		const n = bind.bones.length;
		if (!(from >= 0 && from < n && to >= 0 && to < n) || from === to) return null;
		const bones = restBones(doc, bind);
		const chosen = indexes ? new Set(indexes) : null;
		let changed = false;
		const points = bind.points.map((old, i) => {
			const w = weightsOf(bind, i);
			if (chosen && !chosen.has(i) || !w[from]) return old;
			changed = true;
			w[to] = w[to] + w[from];
			w[from] = 0;
			return influencesFrom(w, old, bones);
		});
		return changed ? {
			...bind,
			points
		} : null;
	});
}
/** The influences of a point at `world` (at rest) with these weights by bone index. */
function influencesAt(weights, world, bones) {
	const total = weights.reduce((s, w) => s + w, 0);
	const out = [];
	weights.forEach((w, b) => {
		const inverse = bones[b] ? invert(bones[b]) : null;
		if (w <= 0 || total <= 0 || !inverse) return;
		const [x, y] = applyToPoint(inverse, world[0], world[1]);
		out.push([
			b,
			round$4(x),
			round$4(y),
			Math.round(w / total * 1e3) / 1e3
		]);
	});
	return out.sort((a, b) => b[3] - a[3]).slice(0, MOST);
}
/** The share of the picture each of a triangle's corners has at `p` (barycentric), or null outside it. */
function inside(p, a, b, c) {
	const det = (b[1] - c[1]) * (a[0] - c[0]) + (c[0] - b[0]) * (a[1] - c[1]);
	if (Math.abs(det) < 1e-9) return null;
	const l1 = ((b[1] - c[1]) * (p[0] - c[0]) + (c[0] - b[0]) * (p[1] - c[1])) / det;
	const l2 = ((c[1] - a[1]) * (p[0] - c[0]) + (a[0] - c[0]) * (p[1] - c[1])) / det;
	const l3 = 1 - l1 - l2;
	const e = -1e-6;
	return l1 >= e && l2 >= e && l3 >= e ? [
		l1,
		l2,
		l3
	] : null;
}
/**
* Copies weights from another bound mesh (`from`) onto this one (`id`, drawn `size`), by where the points are at rest:
* a point over the other mesh takes the weights there (blended across its triangle), one outside it those of its
* nearest point. For a seam between two parts, or a part redrawn. The binding takes the other mesh's bones.
*/
function copyWeights(doc, from, id, size) {
	const source = doc.nodes.find((n) => n.id === from);
	const node = doc.nodes.find((n) => n.id === id);
	if (from === id || source?.type !== "image" && source?.type !== "sprite" || !source.mesh?.bind || node?.type !== "image" && node?.type !== "sprite" || !node.mesh) return null;
	const bind = source.mesh.bind;
	const bones = restBones(doc, bind);
	const there = bind.points.map((p) => restWorld(p, bones));
	const theirs = bind.points.map((_, i) => weightsOf(bind, i));
	const entry = poseOf(samplePose(doc, { time: 0 }), id);
	if (!entry) return null;
	const [w, h] = size;
	const pivot = node.pivot ?? [.5, .5];
	const points = restPoints(node.mesh, w, h, -pivot[0] * w, -pivot[1] * h).map(([x, y]) => applyToPoint(entry.matrix, x, y)).map((p) => {
		let weights = null;
		for (const [a, b, c] of source.mesh.triangles) {
			const k = inside(p, there[a], there[b], there[c]);
			if (!k) continue;
			weights = bind.bones.map((_, bone) => theirs[a][bone] * k[0] + theirs[b][bone] * k[1] + theirs[c][bone] * k[2]);
			break;
		}
		if (!weights) {
			let best = 0;
			there.forEach((q, j) => {
				if (Math.hypot(q[0] - p[0], q[1] - p[1]) < Math.hypot(there[best][0] - p[0], there[best][1] - p[1])) best = j;
			});
			weights = theirs[best];
		}
		return influencesAt(weights, p, bones);
	});
	if (points.some((p) => !p.length)) return null;
	const mesh = {
		...node.mesh,
		bind: {
			bones: [...bind.bones],
			points
		}
	};
	return {
		...doc,
		nodes: doc.nodes.map((n) => n.id === id ? {
			...n,
			mesh
		} : n)
	};
}
/**
* Welds points of a mesh into one, where they are on average: they then move and bend as one (closing a seam inside a
* picture, or tidying a traced mesh). Triangles that fold to a line go; the weights and every clip's bend keys are
* averaged. Null with fewer than two points, or when no triangle would be left. `merged` is the welded point's index.
*/
function weldPoints(doc, id, indexes) {
	const node = doc.nodes.find((n) => n.id === id);
	if (node?.type !== "image" && node?.type !== "sprite" || !node.mesh) return null;
	const mesh = node.mesh;
	const chosen = [...new Set(indexes)].filter((i) => i >= 0 && i < mesh.points.length).sort((a, b) => a - b);
	if (chosen.length < 2) return null;
	const keep = chosen[0];
	const gone = new Set(chosen.slice(1));
	const map = [];
	let next = 0;
	for (let i = 0; i < mesh.points.length; i++) map[i] = gone.has(i) ? -1 : next++;
	const to = (i) => map[gone.has(i) ? keep : i];
	const avg = (list) => list[0].map((_, k) => list.reduce((s, v) => s + v[k], 0) / list.length);
	const r4 = (n) => Math.round(n * 1e4) / 1e4 || 0;
	const merged = avg(chosen.map((i) => mesh.points[i])).map(r4);
	const points = mesh.points.map((p, i) => i === keep ? merged : p).filter((_, i) => !gone.has(i));
	const triangles = mesh.triangles.map(([a, b, c]) => [
		to(a),
		to(b),
		to(c)
	]).filter(([a, b, c]) => a !== b && b !== c && a !== c);
	if (!triangles.length || points.length < 3) return null;
	let bind = mesh.bind;
	if (bind) {
		const bones = restBones(doc, bind);
		const world = avg(chosen.map((i) => restWorld(bind.points[i], bones)));
		const weld = influencesAt(avg(chosen.map((i) => weightsOf(bind, i))), world, bones);
		bind = {
			...bind,
			points: bind.points.map((p, i) => i === keep ? weld : p).filter((_, i) => !gone.has(i))
		};
	}
	const clips = doc.clips?.map((c) => {
		const keys = c.deform?.[id];
		if (!keys) return c;
		return {
			...c,
			deform: {
				...c.deform,
				[id]: keys.map((k) => ({
					...k,
					offsets: k.offsets.map((o, i) => i === keep ? avg(chosen.map((j) => k.offsets[j] ?? [0, 0])).map(r4) : o).filter((_, i) => !gone.has(i))
				}))
			}
		};
	});
	const out = {
		...mesh,
		points,
		triangles,
		...bind ? { bind } : {}
	};
	return {
		doc: {
			...doc,
			nodes: doc.nodes.map((n) => n.id === id ? {
				...n,
				mesh: out
			} : n),
			...clips ? { clips } : {}
		},
		merged: map[keep]
	};
}
/** Barycentric shares of `p` in the triangle a, b, c (some below 0 when `p` is outside it); null when it is flat. */
function barycentric(p, a, b, c) {
	const det = (b[1] - c[1]) * (a[0] - c[0]) + (c[0] - b[0]) * (a[1] - c[1]);
	if (Math.abs(det) < 1e-9) return null;
	const l1 = ((b[1] - c[1]) * (p[0] - c[0]) + (c[0] - b[0]) * (p[1] - c[1])) / det;
	const l2 = ((c[1] - a[1]) * (p[0] - c[0]) + (a[0] - c[0]) * (p[1] - c[1])) / det;
	return [
		l1,
		l2,
		1 - l1 - l2
	];
}
var cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
function segmentDistance(p, a, b) {
	const dx = b[0] - a[0];
	const dy = b[1] - a[1];
	const span = dx * dx + dy * dy;
	const k = span > 0 ? Math.min(1, Math.max(0, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / span)) : 0;
	return Math.hypot(p[0] - (a[0] + k * dx), p[1] - (a[1] + k * dy));
}
/** Whether `d` is inside the circle through a, b, c (the Delaunay test), whichever way round the triangle goes. */
function inCircle(a, b, c, d) {
	const [ax, ay] = [a[0] - d[0], a[1] - d[1]];
	const [bx, by] = [b[0] - d[0], b[1] - d[1]];
	const [cx, cy] = [c[0] - d[0], c[1] - d[1]];
	const det = (ax * ax + ay * ay) * (bx * cy - cx * by) - (bx * bx + by * by) * (ax * cy - cx * ay) + (cx * cx + cy * cy) * (ax * by - bx * ay);
	return cross(a, b, c) > 0 ? det > 1e-9 : det < -1e-9;
}
/** Whether the segments p-q and r-s cross (not merely touch). */
function crosses(p, q, r, s) {
	const d1 = cross(p, q, r);
	const d2 = cross(p, q, s);
	const d3 = cross(r, s, p);
	const d4 = cross(r, s, q);
	return d1 * d2 < 0 && d3 * d4 < 0;
}
/**
* Flips the edges round point `n` to the Delaunay ones (Lawson), so new points make well-shaped triangles instead of
* slivers. An edge flips only inside a convex pair of triangles, so the mesh covers the same part of the picture.
*/
function legalize(triangles, at, n) {
	const tris = triangles.map((t) => [...t]);
	const stack = tris.filter((t) => t.includes(n)).map((t) => t.filter((i) => i !== n));
	for (let guard = 0; stack.length && guard < 1e3; guard++) {
		const [x, y] = stack.pop();
		const mine = tris.findIndex((t) => t.includes(n) && t.includes(x) && t.includes(y));
		const other = tris.findIndex((t) => !t.includes(n) && t.includes(x) && t.includes(y));
		if (mine < 0 || other < 0) continue;
		const z = tris[other].find((i) => i !== x && i !== y);
		if (!inCircle(at[n], at[x], at[y], at[z]) || !crosses(at[n], at[z], at[x], at[y])) continue;
		tris[mine] = [
			n,
			x,
			z
		];
		tris[other] = [
			n,
			z,
			y
		];
		stack.push([x, z], [z, y]);
	}
	return tris;
}
/** Fills a polygon (point indexes in order) with triangles by clipping ears; a fan when that fails. */
function earClip(poly, at) {
	const ring = [...poly];
	if (ring.length < 3) return [];
	let area = 0;
	for (let i = 0; i < ring.length; i++) {
		const a = at[ring[i]];
		const b = at[ring[(i + 1) % ring.length]];
		area += a[0] * b[1] - b[0] * a[1];
	}
	const sign = area >= 0 ? 1 : -1;
	const out = [];
	for (let guard = 0; ring.length > 3 && guard < 1e4; guard++) {
		let clipped = false;
		for (let i = 0; i < ring.length; i++) {
			const [p, c, nx] = [
				ring[(i + ring.length - 1) % ring.length],
				ring[i],
				ring[(i + 1) % ring.length]
			];
			if (cross(at[p], at[c], at[nx]) * sign <= 1e-12) continue;
			if (ring.some((q) => {
				if (q === p || q === c || q === nx) return false;
				const l = barycentric(at[q], at[p], at[c], at[nx]);
				return !!l && l.every((v) => v >= -1e-9);
			})) continue;
			out.push([
				p,
				c,
				nx
			]);
			ring.splice(i, 1);
			clipped = true;
			break;
		}
		if (!clipped) break;
	}
	if (ring.length === 3) out.push(ring);
	else for (let i = 1; i + 1 < ring.length; i++) out.push([
		ring[0],
		ring[i],
		ring[i + 1]
	]);
	return out;
}
var share = (n) => Math.min(1.5, Math.max(-.5, Math.round(n * 1e4) / 1e4 || 0));
/**
* Adds a point to a picture's mesh where the pointer is (`at`), given where the points are drawn now (`drawn`, in the
* same space, so a bent or bound mesh gets its point where it is clicked). Inside the mesh it splits the triangle under
* it; outside, it joins the nearest outer edge. The triangles round it are then evened out. The new point bends and
* follows bones as the place it lands on did: every clip's bend keys and the weights are blended from the triangle's
* corners. `size`: the picture's drawn size, so the triangles are judged in its pixels. Null without a mesh.
*/
function addMeshPoint(doc, id, drawn, at, size) {
	const node = doc.nodes.find((n) => n.id === id);
	if (node?.type !== "image" && node?.type !== "sprite" || !node.mesh) return null;
	const mesh = node.mesh;
	if (drawn.length !== mesh.points.length || mesh.points.length >= 2e3) return null;
	let tri = -1;
	let weights = null;
	for (let i = 0; i < mesh.triangles.length && tri < 0; i++) {
		const [a, b, c] = mesh.triangles[i];
		const l = barycentric(at, drawn[a], drawn[b], drawn[c]);
		if (l && l.every((v) => v >= -1e-9)) [tri, weights] = [i, l];
	}
	let edge = null;
	if (tri < 0) {
		const uses = /* @__PURE__ */ new Map();
		mesh.triangles.forEach((t, i) => [
			[t[0], t[1]],
			[t[1], t[2]],
			[t[2], t[0]]
		].forEach(([p, q]) => {
			const key = p < q ? `${p},${q}` : `${q},${p}`;
			uses.set(key, [...uses.get(key) ?? [], i]);
		}));
		let near = Infinity;
		for (const [key, owners] of uses) {
			if (owners.length !== 1) continue;
			const [p, q] = key.split(",").map(Number);
			const d = segmentDistance(at, drawn[p], drawn[q]);
			if (d < near) {
				near = d;
				edge = [p, q];
				tri = owners[0];
			}
		}
		if (tri < 0) return null;
		const [a, b, c] = mesh.triangles[tri];
		weights = barycentric(at, drawn[a], drawn[b], drawn[c]);
	}
	if (!weights) return null;
	const corners = mesh.triangles[tri];
	const l = weights;
	const blend = (get) => get(corners[0]).map((_, k) => l.reduce((s, w, j) => s + w * (get(corners[j])[k] ?? 0), 0));
	const n = mesh.points.length;
	const uv = blend((i) => mesh.points[i]).map(share);
	const points = [...mesh.points, uv];
	const px = points.map(([u, v]) => [u * size[0], v * size[1]]);
	const area = (t) => Math.abs(cross(px[t[0]], px[t[1]], px[t[2]]));
	let triangles;
	if (edge) triangles = [...mesh.triangles, [
		edge[0],
		edge[1],
		n
	]];
	else {
		const [a, b, c] = corners;
		const split = [
			[
				a,
				b,
				n
			],
			[
				b,
				c,
				n
			],
			[
				c,
				a,
				n
			]
		];
		triangles = mesh.triangles.filter((_, i) => i !== tri);
		for (const t of split) {
			if (area(t) > 1e-9) {
				triangles.push(t);
				continue;
			}
			const [p, q] = [t[0], t[1]];
			const across = triangles.findIndex((u) => !u.includes(n) && u.includes(p) && u.includes(q));
			if (across < 0) continue;
			const o = triangles[across].find((i) => i !== p && i !== q);
			triangles.splice(across, 1, [
				p,
				o,
				n
			], [
				o,
				q,
				n
			]);
		}
	}
	triangles = legalize(triangles, px, n).filter((t) => area(t) > 1e-9);
	let bind = mesh.bind;
	if (bind) {
		const bones = restBones(doc, bind);
		const world = blend((i) => restWorld(bind.points[i], bones));
		const w = blend((i) => weightsOf(bind, i)).map((v) => Math.max(0, v));
		const nearest = corners[l.indexOf(Math.max(...l))];
		const made = influencesAt(w, world, bones);
		bind = {
			...bind,
			points: [...bind.points, made.length ? made : bind.points[nearest]]
		};
	}
	const r4 = (v) => Math.round(v * 1e4) / 1e4 || 0;
	const clips = doc.clips?.map((c) => {
		const keys = c.deform?.[id];
		if (!keys) return c;
		return {
			...c,
			deform: {
				...c.deform,
				[id]: keys.map((k) => {
					const offsets = mesh.points.map((_, i) => k.offsets[i] ?? [0, 0]);
					const bend = blend((i) => offsets[i]).map(r4);
					return {
						...k,
						offsets: [...offsets, bend]
					};
				})
			}
		};
	});
	const out = {
		...mesh,
		points,
		triangles,
		...bind ? { bind } : {}
	};
	return {
		doc: {
			...doc,
			nodes: doc.nodes.map((m) => m.id === id ? {
				...m,
				mesh: out
			} : m),
			...clips ? { clips } : {}
		},
		index: n
	};
}
/**
* Removes points from a picture's mesh. The hole each leaves is filled again from the points round it, so the mesh
* closes up (a corner taken away cuts straight across between its neighbors); the weights and every clip's bend keys
* lose the point too. `size`: the picture's drawn size. Null when fewer than three points or no triangle would be left.
*/
function removeMeshPoints(doc, id, indexes, size) {
	const node = doc.nodes.find((n) => n.id === id);
	if (node?.type !== "image" && node?.type !== "sprite" || !node.mesh) return null;
	const mesh = node.mesh;
	const gone = [...new Set(indexes)].filter((i) => i >= 0 && i < mesh.points.length).sort((a, b) => b - a);
	if (!gone.length || mesh.points.length - gone.length < 3) return null;
	let points = [...mesh.points];
	let triangles = mesh.triangles.map((t) => [...t]);
	for (const r of gone) {
		const px = points.map(([u, v]) => [u * size[0], v * size[1]]);
		const fan = triangles.filter((t) => t.includes(r));
		triangles = triangles.filter((t) => !t.includes(r));
		const next = /* @__PURE__ */ new Map();
		for (const t of fan) {
			const [p, q] = t.filter((i) => i !== r);
			next.set(p, [...next.get(p) ?? [], q]);
			next.set(q, [...next.get(q) ?? [], p]);
		}
		if ([...next.values()].every((v) => v.length <= 2) && next.size >= 3) {
			const ends = [...next.keys()].filter((k) => next.get(k).length === 1);
			if (ends.length === 0 || ends.length === 2) {
				const ring = [ends[0] ?? [...next.keys()][0]];
				while (ring.length < next.size) {
					const step = next.get(ring[ring.length - 1]).find((k) => !ring.includes(k));
					if (step === void 0) break;
					ring.push(step);
				}
				if (ring.length === next.size) triangles.push(...earClip(ring, px));
			}
		}
		triangles = triangles.map((t) => t.map((i) => i > r ? i - 1 : i));
		points = points.filter((_, i) => i !== r);
	}
	if (!triangles.length) return null;
	const keep = (_, i) => !gone.includes(i);
	const bind = mesh.bind ? {
		...mesh.bind,
		points: mesh.bind.points.filter(keep)
	} : void 0;
	const clips = doc.clips?.map((c) => {
		const keys = c.deform?.[id];
		if (!keys) return c;
		return {
			...c,
			deform: {
				...c.deform,
				[id]: keys.map((k) => ({
					...k,
					offsets: k.offsets.filter(keep)
				}))
			}
		};
	});
	const out = {
		...mesh,
		points,
		triangles,
		...bind ? { bind } : {}
	};
	return {
		...doc,
		nodes: doc.nodes.map((m) => m.id === id ? {
			...m,
			mesh: out
		} : m),
		...clips ? { clips } : {}
	};
}
//#endregion
//#region ../animation/src/blur.ts
/** How much a matrix scales, on average over its two axes. */
var scaleOf = (m) => (Math.hypot(m[0], m[1]) + Math.hypot(m[2], m[3])) / 2;
/**
* A layer's blur and smear (`NodePose.blur`, `NodePose.motion`, in the animation's pixels) as they are on the canvas,
* through `base` (how the animation lands there). Undefined when neither shows (under a tenth of a pixel of blur, a
* smear under half a pixel).
*/
function canvasBlur(p, base) {
	if (!p || !p.blur && !p.motion && !p.tiltShift && !p.bloom) return void 0;
	const scale = scaleOf(base);
	const blur = (p.blur ?? 0) * scale;
	const camera = {
		...p.tiltShift && p.tiltShift.blur * scale >= .1 ? { tilt: {
			y: applyToPoint(base, 0, p.tiltShift.y)[1],
			half: p.tiltShift.band * scale / 2,
			blur: p.tiltShift.blur * scale
		} } : {},
		...p.bloom ? { bloom: {
			...p.bloom,
			radius: p.bloom.radius * scale
		} } : {}
	};
	const motion = p.motion ? [base[0] * p.motion[0] + base[2] * p.motion[1], base[1] * p.motion[0] + base[3] * p.motion[1]] : void 0;
	const moving = motion && Math.hypot(motion[0], motion[1]) >= .5;
	if (blur < .1 && !moving && !camera.tilt && !camera.bloom) return void 0;
	return {
		...blur >= .1 ? { blur } : {},
		...moving ? { motion } : {},
		...camera
	};
}
/**
* The screen effects (plan 035, "Screen effects move to the camera"): the camera's Tilt-shift and Bloom, over everything
* drawn, as they are on the canvas through `base`. A Tilt-shift on the camera measures its band in the frame's pixels
* (`focus` down from the frame's top), so the band stays where it is on the screen as the camera moves and zooms.
* Undefined without a camera, or when neither shows. Through a camera that is turned (in the editor, which shows the
* scene around the frame) the band stays across the canvas, at the height its middle is.
*/
function screenEffects(doc, pose, base) {
	const camera = doc.nodes.find((n) => n.type === "camera");
	const p = camera ? pose.find((q) => q.id === camera.id) : void 0;
	if (!p || !p.tiltShift && !p.bloom) return void 0;
	const m = multiply(base, p.matrix);
	const scale = scaleOf(m);
	const tilt = p.tiltShift && p.tiltShift.blur * scale >= .1 ? {
		y: applyToPoint(m, 0, p.tiltShift.y - doc.size.h / 2)[1],
		half: p.tiltShift.band * scale / 2,
		blur: p.tiltShift.blur * scale
	} : void 0;
	const bloom = p.bloom ? {
		...p.bloom,
		radius: p.bloom.radius * scale
	} : void 0;
	if (!tilt && !bloom) return void 0;
	return {
		...tilt ? { tilt } : {},
		...bloom ? { bloom } : {}
	};
}
/** How far past a layer's own edges its blur and smear reach, in canvas pixels. */
function blurReach(b) {
	if (!b) return 0;
	return Math.ceil((b.blur ?? 0) * 3 + (b.motion ? Math.max(Math.abs(b.motion[0]), Math.abs(b.motion[1])) : 0) + (b.tilt?.blur ?? 0) * 3 + (b.bloom?.radius ?? 0) * 3);
}
/**
* How many steps a smear of `length` pixels is drawn in: a copy every two pixels or so, at most 24 (each is a pass over
* the layer in Canvas2D). The smear is the layer drawn at `steps + 1` places, evenly from where it is back along its way.
*/
var motionSteps = (length) => Math.min(24, Math.max(1, Math.ceil(length / 2)));
//#endregion
//#region ../animation/src/particleShape.ts
/**
* Built-in particle shapes (plan 035, "Emitter (a layer)"): an emitter with a `form` draws each particle as that shape
* in its `color` (or each particle in one of its `colors`), with no picture. Each shape is drawn once on a small canvas of its own and kept, so both renderers
* draw it as they draw a picture (the WebGL one uploads it once, as a texture).
*/
/** How big a shape is drawn on its canvas, in pixels (then scaled to the particle's size). */
var SHAPE_PX = 64;
/** A shape particle's size when the layer sets none. */
var SHAPE_SIZE = [16, 16];
var shapes = /* @__PURE__ */ new Map();
function makeCanvas() {
	const canvas = typeof document !== "undefined" ? Object.assign(document.createElement("canvas"), {
		width: SHAPE_PX,
		height: SHAPE_PX
	}) : typeof OffscreenCanvas !== "undefined" ? new OffscreenCanvas(SHAPE_PX, SHAPE_PX) : null;
	const ctx = canvas?.getContext("2d");
	return canvas && ctx ? {
		canvas,
		ctx
	} : null;
}
/** A closed shape through `n` points round the middle, every other one at `inner` of the radius (a star) or not. */
function polygon(ctx, n, r, turn, inner) {
	const c = SHAPE_PX / 2;
	const count = inner ? n * 2 : n;
	ctx.beginPath();
	for (let i = 0; i < count; i++) {
		const a = turn + i * 2 * Math.PI / count;
		const at = inner && i % 2 ? r * inner : r;
		const x = c + Math.cos(a) * at;
		const y = c + Math.sin(a) * at;
		if (i) ctx.lineTo(x, y);
		else ctx.moveTo(x, y);
	}
	ctx.closePath();
	ctx.fill();
}
/** The picture of a shape in a color, made the first time it is asked for. Undefined where there is no canvas. */
function shapeImage(form, color) {
	const key = `${form}:${color}`;
	if (shapes.has(key)) return shapes.get(key) ?? void 0;
	const made = makeCanvas();
	if (!made) {
		shapes.set(key, null);
		return;
	}
	const { canvas, ctx } = made;
	const c = SHAPE_PX / 2;
	const r = 30;
	ctx.fillStyle = color;
	if (form === "glow") {
		const g = ctx.createRadialGradient(c, c, 0, c, c, c);
		g.addColorStop(0, color);
		g.addColorStop(.35, `${color}aa`);
		g.addColorStop(1, `${color}00`);
		ctx.fillStyle = g;
		ctx.fillRect(0, 0, SHAPE_PX, SHAPE_PX);
	} else if (form === "circle") {
		ctx.beginPath();
		ctx.arc(c, c, r, 0, Math.PI * 2);
		ctx.fill();
	} else if (form === "square") ctx.fillRect(2, 2, 60, 60);
	else if (form === "diamond") polygon(ctx, 4, r, -Math.PI / 2);
	else if (form === "hexagon") polygon(ctx, 6, r, 0);
	else polygon(ctx, 5, r, -Math.PI / 2, .45);
	const loaded = {
		image: canvas,
		width: SHAPE_PX,
		height: SHAPE_PX
	};
	shapes.set(key, loaded);
	return loaded;
}
/**
* What an emitter's particles are drawn with: its shape, else its picture (`image`, the renderer's lookup). With a mix
* of `colors`, particle `index`'s shape is in its own color (`particleColor`).
*/
function particleImage(node, image, index = 0) {
	if (node.form) return shapeImage(node.form, particleColor(node, index));
	return node.src !== void 0 ? image?.(node.src) : void 0;
}
/** A picture particle's size while its picture is not there (yet), when the layer sets none. */
var PICTURE_SIZE = [64, 64];
/**
* How big a particle is drawn: the layer's own size, else a shape's, else one frame of a spritesheet picture (not the
* whole sheet), else the whole picture.
*/
function particleSize(node, loaded) {
	if (node.size) return node.size;
	if (node.form) return SHAPE_SIZE;
	const cell = loaded?.sheet ? spriteCell(loaded.sheet, loaded.width, loaded.height) : null;
	if (cell) return [cell.width, cell.height];
	return loaded ? [loaded.width, loaded.height] : PICTURE_SIZE;
}
/**
* The part of its picture a particle shows. A spritesheet picture plays its frames from the particle's birth, as a
* sprite layer plays them (with Random start, each particle starts on a frame of its own); `null` draws the whole
* picture.
*/
function particleCell(node, loaded, particle) {
	const sheet = node.form ? null : loaded?.sheet;
	if (!sheet || !loaded) return null;
	const frame = spriteFrame(sheet, particle.age, `${node.id}:${particle.index}`);
	return spriteFrameRect(sheet, loaded.width, loaded.height, frame);
}
/**
* The color a particle (`index`) is drawn in while its picture is not there (yet): its shape's color, or one from its
* name.
*/
var particleStandIn = (node, fromName, index = 0) => node.form ? particleColor(node, index) : fromName(node.src ?? "");
//#endregion
//#region ../animation/src/drawList.ts
/**
* The box a tiled scroll's copies cover, in the layer's pixels, and where its corners are on the picture (past 0 to 1,
* where it repeats), so it can be drawn as one repeating surface with no seams between copies. Null with no copies.
*/
function scrollSurface(tiles, w, h) {
	const first = tiles[0];
	if (!first || w <= 0 || h <= 0) return null;
	const xs = tiles.map((t) => t[0]);
	const ys = tiles.map((t) => t[1]);
	const [l, t] = [Math.min(...xs), Math.min(...ys)];
	const [r, b] = [Math.max(...xs) + w, Math.max(...ys) + h];
	return {
		x: l,
		y: t,
		w: r - l,
		h: b - t,
		uv: [
			(l - first[0]) / w,
			(t - first[1]) / h,
			(r - first[0]) / w,
			(b - first[1]) / h
		]
	};
}
/** `hsl(h s% l%)` (a placeholder's color) as 0 to 1 per channel. */
/** A stand-in color, `#rrggbb` or `hsl(…)`, as 0 to 1 per channel. */
function standInRgb(css) {
	if (!css.startsWith("#")) return hslRgb(css);
	const n = parseInt(css.slice(1), 16);
	return [
		(n >> 16 & 255) / 255,
		(n >> 8 & 255) / 255,
		(n & 255) / 255
	];
}
function hslRgb(css) {
	const m = /hsl\((\d+(?:\.\d+)?)\s+(\d+(?:\.\d+)?)%\s+(\d+(?:\.\d+)?)%\)/.exec(css);
	if (!m) return [
		.5,
		.5,
		.5
	];
	const h = Number(m[1]) / 360;
	const s = Number(m[2]) / 100;
	const l = Number(m[3]) / 100;
	const q = l < .5 ? l * (1 + s) : l + s - l * s;
	const p = 2 * l - q;
	const channel = (t) => {
		const k = (t % 1 + 1) % 1;
		if (k < 1 / 6) return p + (q - p) * 6 * k;
		if (k < 1 / 2) return q;
		if (k < 2 / 3) return p + (q - p) * (2 / 3 - k) * 6;
		return p;
	};
	return [
		channel(h + 1 / 3),
		channel(h),
		channel(h - 1 / 3)
	];
}
/** `#rrggbb` as 0 to 1 per channel. */
function hexRgb(hex) {
	const n = parseInt(hex.slice(1, 7), 16) || 0;
	return [
		(n >> 16 & 255) / 255,
		(n >> 8 & 255) / 255,
		(n & 255) / 255
	];
}
/** The matrix's linear part with each axis made unit length: a turn, and a mirror where it has one. */
function turnOf(m) {
	const sx = Math.hypot(m[0], m[1]) || 1;
	const sy = Math.hypot(m[2], m[3]) || 1;
	return [
		m[0] / sx,
		m[1] / sx,
		m[2] / sy,
		m[3] / sy
	];
}
/** Two triangles covering the box (x, y, w, h) in the layer's pixels, through `m`, with the picture's part `uv`. */
function quad(m, x, y, w, h, uv) {
	const [u0, v0, u1, v1] = uv;
	const tl = applyToPoint(m, x, y);
	const tr = applyToPoint(m, x + w, y);
	const bl = applyToPoint(m, x, y + h);
	const br = applyToPoint(m, x + w, y + h);
	return {
		positions: [
			...tl,
			...tr,
			...bl,
			...tr,
			...br,
			...bl
		],
		uvs: [
			u0,
			v0,
			u1,
			v0,
			u0,
			v1,
			u1,
			v0,
			u1,
			v1,
			u0,
			v1
		]
	};
}
/** Every picture of `doc` at `pose`, drawn through `base`, in painter order (see `DrawItem`). */
function buildDrawList(doc, pose, base, options = {}) {
	return buildScene(doc, pose, base, options).items;
}
/**
* The pictures (`buildDrawList`) and the lights of `doc`, both in one walk through the drawing order, so each light
* knows which pictures are behind it. A nested animation's ambient lights stay out (as in `collectLights`). `screen`:
* the camera's Tilt-shift and Bloom, over everything drawn (`screenEffects`); an animation nested in another, or an
* Afterimage copy, has none of its own.
*/
function buildScene(doc, pose, base, options = {}) {
	pose = resolveSpriteLifetimes(doc, pose, (src) => options.image?.(src)?.sheet);
	const out = [];
	const lights = [];
	walk(doc, pose, base, options, out, lights, {
		next: 0,
		composites: 0
	});
	const screen = (options.depth ?? 0) === 0 && options.subtree === void 0 ? screenEffects(doc, pose, base) : void 0;
	return {
		items: out,
		lights,
		...screen ? { screen } : {}
	};
}
/** The options for an animation nested in this one: a copied layer's place means nothing there. */
function withoutSubtree(options) {
	const { subtree: _subtree, ...rest } = options;
	return rest;
}
function walk(doc, pose, base, options, out, lights, counter) {
	const hierarchy = hierarchyOf(doc);
	const composites = /* @__PURE__ */ new Map();
	const masked = maskedGroups(hierarchy);
	const sub = options.subtree;
	const top = sub === void 0 ? -1 : hierarchy[sub]?.parent ?? -1;
	const inSub = (j) => {
		for (let at = j; at >= 0; at = hierarchy[at].parent) if (at === sub) return true;
		return false;
	};
	for (const i of drawOrderOf(doc, pose)) {
		if (sub !== void 0 && !inSub(i)) continue;
		const { node } = hierarchy[i];
		const p = pose[i];
		if (!p) continue;
		let composite = options.composite;
		let blend = options.blend;
		let owner = composite ? -2 : -1;
		const chain = [];
		for (let at = i; at >= 0 && at !== top; at = hierarchy[at].parent) chain.unshift(at);
		for (const at of chain) {
			const own = pose[at]?.blend;
			const blurred = composite ? void 0 : canvasBlur(pose[at], base);
			if (!own && !blurred && (composite || !masked.has(at))) continue;
			if (composite) blend = own;
			else {
				let id = composites.get(at);
				if (id === void 0) composites.set(at, id = counter.composites++);
				composite = {
					id,
					blend: own ?? "normal",
					...blurred
				};
				owner = at;
			}
		}
		const maskAt = maskPartOf(hierarchy, i);
		if (maskAt >= 0 && hierarchy[maskAt].parent !== owner) continue;
		const tint = mulTint(p.tint, options.tint);
		const flash = composeFlash(p.flash, options.flash);
		const mixing = {
			...composite ? { composite } : {},
			...maskAt >= 0 ? { mask: true } : {},
			...blend ? { blend } : {},
			...options.fill ? { fill: options.fill } : {},
			...tint ? { tint } : {},
			...flash ? { flash } : {}
		};
		if (p.trail && p.alpha > 0) for (const copy of p.trail.copies) {
			const fill = p.trail.tint ? hexRgb(p.trail.tint) : void 0;
			const own = !composite;
			walk(doc, copy.pose, base, {
				...options,
				subtree: i,
				...fill ? { fill } : {},
				...own ? {
					composite: {
						id: counter.composites++,
						blend: p.trail.blend ?? "normal",
						alpha: copy.alpha,
						...canvasBlur(copy.pose[i], base)
					},
					blend: void 0
				} : {
					composite,
					alpha: (options.alpha ?? 1) * copy.alpha,
					blend: p.trail.blend ?? blend
				}
			}, out, [], counter);
		}
		if (p.light && p.alpha > 0 && !((options.depth ?? 0) > 0 && p.light.kind === "ambient")) lights.push({
			matrix: multiply(base, p.matrix),
			light: {
				...p.light,
				intensity: p.light.intensity * (options.alpha ?? 1)
			},
			order: counter.next
		});
		if (p.alpha <= 0) continue;
		const m = multiply(base, node.type === "sprite" ? pictureMatrix(p) : p.matrix);
		const alpha = Math.min(1, p.alpha * (options.alpha ?? 1));
		const emissive = Math.min(1, Math.max(node.emissive ?? 0, options.glow ?? 0));
		const pivot = node.pivot ?? [.5, .5];
		if (node.type === "instance") {
			const inside = resolveAnimation(doc, node.src, options.animation);
			if (inside && (options.depth ?? 0) < 8) {
				const view = instanceView(node, p, inside, m);
				walk(view.doc, view.pose, view.base, {
					...withoutSubtree(options),
					alpha,
					glow: emissive,
					depth: (options.depth ?? 0) + 1,
					...composite ? { composite } : {},
					...blend ? { blend } : {},
					tint,
					flash
				}, out, lights, counter);
			} else if (!inside && options.placeholders !== false) {
				const [w, h] = instanceSize(node);
				out.push({
					image: null,
					color: hslRgb(placeholderColor(node.src)),
					...quad(m, -pivot[0] * w, -pivot[1] * h, w, h, [
						0,
						0,
						1,
						1
					]),
					alpha,
					emissive,
					turn: turnOf(m),
					order: counter.next++,
					...mixing
				});
			}
			continue;
		}
		if (node.type === "emitter") {
			const particles = p.particles ?? [];
			const inside = node.particles === "animation" ? resolveAnimation(doc, node.src ?? "", options.animation) : void 0;
			if (inside) {
				if ((options.depth ?? 0) < 8) for (let k = particles.length - 1; k >= 0; k--) {
					const q = particles[k];
					if (q.alpha <= 0) continue;
					const copy = particleInstance(node, p, q);
					const view = instanceView(copy.node, copy.pose, inside, multiply(base, q.matrix), { noParticles: true });
					walk(view.doc, view.pose, view.base, {
						...withoutSubtree(options),
						alpha: Math.min(1, q.alpha * (options.alpha ?? 1)),
						glow: emissive,
						depth: (options.depth ?? 0) + 1,
						...composite ? { composite } : {},
						...blend ? { blend } : {},
						tint,
						flash
					}, out, [], counter);
				}
				continue;
			}
			const loaded = particleImage(node, options.image);
			if (!loaded && !node.form && options.placeholders === false) continue;
			const [w, h] = particleSize(node, loaded);
			const box = [
				-pivot[0] * w,
				-pivot[1] * h,
				w,
				h
			];
			const standIn = loaded ? void 0 : standInRgb(particleStandIn(node, placeholderColor));
			for (let k = particles.length - 1; k >= 0; k--) {
				const q = particles[k];
				const a = Math.min(1, q.alpha * (options.alpha ?? 1));
				if (a <= 0) continue;
				const look = node.colors ? particleImage(node, options.image, q.index) : loaded;
				const color = look ? void 0 : node.colors ? standInRgb(particleStandIn(node, placeholderColor, q.index)) : standIn;
				const pm = multiply(base, q.matrix);
				const cell = particleCell(node, loaded, q);
				const uv = cell && loaded ? [
					cell.x / loaded.width,
					cell.y / loaded.height,
					(cell.x + cell.width) / loaded.width,
					(cell.y + cell.height) / loaded.height
				] : [
					0,
					0,
					1,
					1
				];
				out.push({
					image: look?.image ?? null,
					...look?.normal ? { normal: look.normal } : {},
					...color ? { color } : {},
					...quad(pm, box[0], box[1], box[2], box[3], uv),
					alpha: a,
					emissive,
					turn: turnOf(pm),
					order: counter.next++,
					...mixing
				});
			}
			continue;
		}
		if (node.type === "shape") {
			const m = multiply(base, p.matrix);
			const [w, h] = drawnSize(node);
			const e = shapeExtent(node.form, w, h);
			const image = shapeRaster(node, w, h, Math.max(Math.hypot(m[0], m[1]) * (e.x1 - e.x0), Math.hypot(m[2], m[3]) * (e.y1 - e.y0)));
			if (!image) continue;
			out.push({
				order: counter.next++,
				image,
				alpha: Math.min(1, p.alpha * (options.alpha ?? 1)),
				emissive,
				turn: turnOf(m),
				...mixing,
				...quad(m, e.x0 - pivot[0] * w, e.y0 - pivot[1] * h, e.x1 - e.x0, e.y1 - e.y0, [
					0,
					0,
					1,
					1
				])
			});
			continue;
		}
		if (node.type !== "image" && node.type !== "sprite") continue;
		const shows = p.fade ? [[p, 1 - p.fade.amount], [{
			...p,
			picture: p.fade.picture
		}, p.fade.amount]] : [[p, 1]];
		for (const [shownPose, share] of shows) {
			const p = shownPose;
			const m = multiply(base, node.type === "sprite" ? pictureMatrix(p) : p.matrix);
			const alpha = Math.min(1, p.alpha * (options.alpha ?? 1)) * share;
			const src = shownPicture(node, p.picture)?.src ?? "";
			const loaded = options.image?.(src);
			const [w, h] = drawnSize(node, loaded, p.picture);
			const dx = -pivot[0] * w;
			const dy = -pivot[1] * h;
			const turn = turnOf(m);
			if (!loaded) {
				if (options.placeholders === false) continue;
				out.push({
					image: null,
					color: hslRgb(placeholderColor(src)),
					...quad(m, dx, dy, w, h, [
						0,
						0,
						1,
						1
					]),
					alpha,
					emissive,
					turn,
					order: counter.next++,
					...mixing
				});
				continue;
			}
			const rect = shownRect(node, p, loaded);
			const cell = rect ?? {
				x: 0,
				y: 0,
				width: loaded.width,
				height: loaded.height
			};
			const uv = [
				cell.x / loaded.width,
				cell.y / loaded.height,
				(cell.x + cell.width) / loaded.width,
				(cell.y + cell.height) / loaded.height
			];
			const item = {
				order: counter.next++,
				image: loaded.image,
				...loaded.normal ? { normal: loaded.normal } : {},
				alpha,
				emissive,
				turn,
				...mixing
			};
			if (node.mesh) {
				const xy = meshPointsNow(pose, node, p, w, h);
				const triangles = node.mesh.triangles;
				const points = node.mesh.points;
				const positions = new Array(triangles.length * 6);
				const uvs = new Array(triangles.length * 6);
				const [m0, m1, m2, m3, m4, m5] = m;
				const du = uv[2] - uv[0];
				const dv = uv[3] - uv[1];
				let n = 0;
				for (const tri of triangles) for (let c = 0; c < 3; c++) {
					const k = tri[c];
					const at = xy[k];
					const on = points[k];
					if (!at || !on) continue;
					positions[n] = m0 * at[0] + m2 * at[1] + m4;
					positions[n + 1] = m1 * at[0] + m3 * at[1] + m5;
					uvs[n] = uv[0] + on[0] * du;
					uvs[n + 1] = uv[1] + on[1] * dv;
					n += 2;
				}
				positions.length = n;
				uvs.length = n;
				out.push({
					...item,
					positions,
					uvs
				});
			} else if (p.scroll) {
				const tiles = scrollTiles(p.matrix, doc.size, {
					dx,
					dy,
					w,
					h
				}, p.scroll);
				const surface = rect ? null : scrollSurface(tiles, w, h);
				if (surface) out.push({
					...item,
					repeat: true,
					...quad(m, surface.x, surface.y, surface.w, surface.h, surface.uv)
				});
				else {
					const grow = .5 / Math.max((Math.hypot(m[0], m[1]) + Math.hypot(m[2], m[3])) / 2, 1e-6);
					const positions = [];
					const uvs = [];
					for (const [x, y] of tiles) {
						const tile = quad(m, x - grow, y - grow, w + grow * 2, h + grow * 2, uv);
						positions.push(...tile.positions);
						uvs.push(...tile.uvs);
					}
					out.push({
						...item,
						positions,
						uvs
					});
				}
			} else out.push({
				...item,
				...quad(m, dx, dy, w, h, uv)
			});
		}
	}
}
//#endregion
//#region ../animation/src/lightPreview.ts
var scratch = null;
function scratchCanvas(width, height) {
	if (!scratch) {
		if (typeof OffscreenCanvas !== "undefined") scratch = new OffscreenCanvas(width, height);
		else if (typeof document !== "undefined") scratch = document.createElement("canvas");
		else return null;
	}
	if (scratch.width !== width) scratch.width = width;
	if (scratch.height !== height) scratch.height = height;
	return scratch;
}
/** How big the rough preview's light map is, as a share of the canvas (see `drawLightPreview`). */
var LIGHT_MAP_SCALE = .25;
/** The animation has a light layer, so it is drawn lit (its nested animations' lights are found by `collectLights`). */
var isLit = (doc) => doc.nodes.some((n) => n.type === "light");
/**
* Every light that shines on the frame of `doc`: its own, and those of the animations nested in it (a car's headlights),
* carried out through where each nested animation is drawn (its place, turn, scale and mirroring at its own time) and
* faded by its opacity. A nested animation's ambient lights stay out: the scene's own ambient light sets its mood.
*/
function collectLights(doc, pose, base, animation, depth = 0, alpha = 1) {
	const out = [];
	hierarchyOf(doc).forEach(({ node }, i) => {
		const p = pose[i];
		if (!p) return;
		if (p.light && p.alpha > 0 && !(depth > 0 && p.light.kind === "ambient")) out.push({
			matrix: multiply(base, p.matrix),
			light: {
				...p.light,
				intensity: p.light.intensity * alpha
			}
		});
		if (node.type !== "instance" || depth >= 8 || p.alpha <= 0) return;
		const inside = resolveAnimation(doc, node.src, animation);
		if (!inside) return;
		const view = instanceView(node, p, inside, multiply(base, p.matrix));
		out.push(...collectLights(view.doc, view.pose, view.base, animation, depth + 1, alpha * p.alpha));
	});
	return out;
}
/** How far a light's reach goes on the canvas: its radius through the matrix's scale (the mean of its two axes). */
var scaleOf$1 = (m) => (Math.hypot(m[0], m[1]) + Math.hypot(m[2], m[3])) / 2;
/**
* Multiplies the light map of `lights` (from `collectLights`) over the frame of `doc` drawn on `ctx` (through `base`, as
* the renderer drew it). False when it could not: the host lacks what it needs, or there is no canvas to paint on.
*/
function drawLightPreview(ctx, doc, lights, base) {
	const c = ctx;
	if (!c.canvas || c.globalCompositeOperation === void 0 || !c.createRadialGradient) return false;
	if (!lights.length) return false;
	const S = LIGHT_MAP_SCALE;
	const sheet = scratchCanvas(Math.max(1, Math.ceil(c.canvas.width * S)), Math.max(1, Math.ceil(c.canvas.height * S)));
	const map = sheet?.getContext("2d");
	if (!sheet || !map) return false;
	const ambients = lights.filter(({ light }) => light.kind === "ambient").map(({ light }) => ({
		color: numberToColor(light.color),
		intensity: light.intensity
	}));
	const suns = lights.filter(({ light }) => light.kind === "directional").map(({ light }) => ({
		color: numberToColor(light.color),
		intensity: light.intensity,
		elevation: light.elevation
	}));
	const [r, g, b] = previewBase(ambients, suns);
	map.setTransform(1, 0, 0, 1, 0, 0);
	map.globalCompositeOperation = "source-over";
	map.clearRect(0, 0, sheet.width, sheet.height);
	map.setTransform(base[0] * S, base[1] * S, base[2] * S, base[3] * S, base[4] * S, base[5] * S);
	map.fillStyle = `rgb(${r}, ${g}, ${b})`;
	map.fillRect(0, 0, doc.size.w, doc.size.h);
	map.save();
	map.beginPath();
	map.rect(0, 0, doc.size.w, doc.size.h);
	map.clip();
	map.globalCompositeOperation = "lighter";
	for (const { matrix: m, light } of lights) {
		if (light.kind !== "point" && light.kind !== "spot" || light.intensity <= 0) continue;
		const reach = light.radius * scaleOf$1(m) * S;
		const [x, y] = [m[4] * S, m[5] * S];
		map.setTransform(1, 0, 0, 1, 0, 0);
		const glow = map.createRadialGradient(x, y, 0, x, y, reach);
		for (const [at, color] of previewGlowStops(numberToColor(light.color), light.intensity, light.falloff)) glow.addColorStop(at, color);
		map.fillStyle = glow;
		if (light.kind === "spot") {
			const a = Math.atan2(m[1], m[0]);
			const half = (light.cone ?? 40) * Math.PI / 360;
			map.save();
			map.beginPath();
			map.moveTo(x, y);
			map.arc(x, y, reach, a - half, a + half);
			map.closePath();
			map.clip();
			map.fillRect(x - reach, y - reach, reach * 2, reach * 2);
			map.restore();
		} else map.fillRect(x - reach, y - reach, reach * 2, reach * 2);
	}
	map.restore();
	c.save();
	c.setTransform(1, 0, 0, 1, 0, 0);
	c.globalCompositeOperation = "multiply";
	c.globalAlpha = 1;
	c.drawImage(sheet, 0, 0, sheet.width, sheet.height, 0, 0, c.canvas.width, c.canvas.height);
	c.restore();
	return true;
}
//#endregion
//#region ../animation/src/render.ts
/** Whether a host can draw a mesh (it has paths, clipping and transforms). */
function canMesh(ctx) {
	return !!(ctx.clip && ctx.transform && ctx.beginPath && ctx.moveTo && ctx.lineTo && ctx.closePath);
}
/**
* The canvases blended groups are drawn on, one per depth of groups inside blended groups, kept and reused (making a
* canvas each frame costs). Taken and given back in order, as the drawing nests.
*/
var layerPool = [];
var layersInUse = 0;
function poolLayer(width, height) {
	let layer = layerPool[layersInUse];
	if (!layer) {
		const ctx = (typeof OffscreenCanvas !== "undefined" ? new OffscreenCanvas(width, height) : typeof document !== "undefined" ? document.createElement("canvas") : null)?.getContext("2d");
		if (!ctx) return null;
		layer = ctx;
		layerPool.push(layer);
	}
	if (layer.canvas.width !== width) layer.canvas.width = width;
	if (layer.canvas.height !== height) layer.canvas.height = height;
	layersInUse++;
	return layer;
}
/** The sheet a sprite layer plays: the asset's setup with the layer's own speed, playback and offset on top. */
function sheetOf(node, loaded, override) {
	if (node.type !== "sprite" || !node.sheet || !loaded?.sheet) return null;
	const { fps, animated } = node.sheet;
	return {
		...loaded.sheet,
		...loaded.sheet.slices ? { animated: false } : animated !== void 0 ? { animated } : {},
		...override?.fps ?? fps ? { fps: override?.fps ?? fps } : {},
		playback: spriteMode(node, loaded.sheet, override),
		randomStart: spriteRandomStart(node, loaded.sheet, override)
	};
}
/** The cell a Sprite placement shows, with its current clip's optional starting-frame override. */
function layerFrame(sheet, node, elapsed, offset = node.type === "sprite" ? node.frameOffset ?? node.sheet?.offset ?? (sheet.slices ? sheet.firstFrame : 0) : 0) {
	if (sheet.slices) return Math.max(0, Math.min(Math.floor(offset), sheet.slices.length - 1));
	if (sheet.animated === false) {
		const n = Math.max(1, sheet.frameCount);
		return sheet.firstFrame + (Math.floor(offset) % n + n) % n;
	}
	return spriteFrame(sheet, elapsed + offset * 1e3 / sheet.fps, node.id);
}
/**
* The picture a picture or Sprite layer shows now: a Sprite's frame from its pose (`picture`), else its sheet, else its
* first frame. Null for any other layer.
*/
function shownPicture(node, picture) {
	if (node.type === "image") return { src: node.src };
	if (node.type !== "sprite") return null;
	if (picture) return picture;
	if (node.sheet) return { src: node.sheet.src };
	const first = node.frames?.[0];
	if (!first) return null;
	const { duration: _duration, ...pictureOfFirst } = first;
	return pictureOfFirst;
}
/**
* The part of the loaded picture a picture or Sprite layer draws now (null: all of it): the cell of a frame that names
* one, kept inside the sheet, or the cell a sheet played by time is on. Alignment changes only the destination matrix,
* never this source crop, so lining a frame up never resamples or shifts its pixels inside the file.
*/
function shownRect(node, p, loaded) {
	if (node.type !== "sprite" || !loaded) return null;
	if (p.picture) {
		const sheet = loaded.sheet;
		if (p.picture.cell === void 0 || !sheet) return null;
		const cell = Math.min(p.picture.cell, sheet.columns * sheet.rows - 1);
		return spriteFrameRect(sheet, loaded.width, loaded.height, cell);
	}
	const sheet = sheetOf(node, loaded, p.spriteOverride);
	if (!sheet) return null;
	const cell = p.frameKey ? keyedSheetCell(sheet, p.frameKey.frame, sheet.slices ? void 0 : p.frameKey.since) : layerFrame(sheet, node, p.elapsed ?? 0, p.spriteOverride?.offset);
	return spriteFrameRect(sheet, loaded.width, loaded.height, cell);
}
/** Most copies a tiled scroll draws, so a picture shrunk to almost nothing cannot draw without end. */
var MAX_TILES = 400;
/**
* Where the copies of a tiled scroll go, in the layer's own pixels: the box at `dx`, `dy` (its top left, from the
* pivot) moved by the scroll and wrapped by the box's size, repeated along the tiled axes until the frame is covered.
* `matrix` takes the layer's pixels to the animation's space, where the frame is `frame`. Empty when the layer is
* squashed flat.
*/
function scrollTiles(matrix, frame, box, scroll) {
	const back = invert(matrix);
	if (!back || box.w <= 0 || box.h <= 0) return [];
	const corners = [
		applyToPoint(back, 0, 0),
		applyToPoint(back, frame.w, 0),
		applyToPoint(back, 0, frame.h),
		applyToPoint(back, frame.w, frame.h)
	];
	const xs = corners.map((c) => c[0]);
	const ys = corners.map((c) => c[1]);
	const along = (tiled, at, by, size, lo, hi) => {
		if (!tiled) return [at];
		const shift = (by % size + size) % size + at;
		const first = shift - Math.ceil((shift - lo) / size) * size;
		const out = [];
		for (let v = first; v < hi && out.length <= 400; v += size) out.push(v);
		return out;
	};
	const tx = scroll.tile === "x" || scroll.tile === "both";
	const ty = scroll.tile === "y" || scroll.tile === "both";
	const cols = along(tx, box.dx, scroll.x, box.w, Math.min(...xs), Math.max(...xs));
	const rows = along(ty, box.dy, scroll.y, box.h, Math.min(...ys), Math.max(...ys));
	const out = [];
	for (const y of rows) for (const x of cols) {
		if (out.length >= 400) return out;
		out.push([x, y]);
	}
	return out;
}
var DEFAULT_SIZE = [64, 64];
/**
* How big a picture or sprite is drawn: its own size, else the loaded picture's (one cell of a sheet, when it shows a
* cell), else a small square. `picture` is the Sprite's frame now (its pose's), when known.
*/
function drawnSize(node, loaded, picture) {
	if ("size" in node && node.size) return node.size;
	const cellShown = picture ? picture.cell !== void 0 : node.type === "sprite" && !!node.sheet;
	const sheet = loaded && node.type === "sprite" && cellShown ? loaded.sheet : null;
	const held = node.type === "sprite" && sheet && spriteHolds(node, sheet) ? layerFrame({
		...sheet,
		animated: false
	}, node, 0) : void 0;
	const cell = sheet && loaded ? spriteCell(sheet, loaded.width, loaded.height, picture?.cell ?? held) : null;
	if (cell) return [cell.width, cell.height];
	return loaded ? [loaded.width, loaded.height] : DEFAULT_SIZE;
}
/** A stable color for an asset key, so the same part looks the same in every frame and run. */
function placeholderColor(src) {
	let h = 0;
	for (let i = 0; i < src.length; i++) h = h * 31 + src.charCodeAt(i) >>> 0;
	return `hsl(${h % 360} 55% 55%)`;
}
var DEFAULT_BONE = "#6eaaff";
/** `#rrggbb` as an `rgba()` string with the given alpha. A color that is not a plain hex falls back to the default. */
function hexAlpha(hex, alpha) {
	const m = /^#([0-9a-f]{6})$/i.exec(hex ?? "") ?? /^#([0-9a-f]{6})$/i.exec(DEFAULT_BONE);
	const n = parseInt(m[1], 16);
	return `rgba(${n >> 16 & 255}, ${n >> 8 & 255}, ${n & 255}, ${alpha})`;
}
/** A bone as a long diamond from its start to its tip, wide near the start, in its own color or the default blue. */
function drawBone(ctx, length, color, alpha = 1) {
	if (!ctx.beginPath || !ctx.moveTo || !ctx.lineTo || !ctx.closePath || !ctx.fill || !ctx.stroke) return;
	const half = Math.min(4.8, length * .2);
	const neck = length * .18;
	ctx.globalAlpha = alpha;
	ctx.beginPath();
	ctx.moveTo(0, 0);
	ctx.lineTo(neck, -half);
	ctx.lineTo(length, 0);
	ctx.lineTo(neck, half);
	ctx.closePath();
	ctx.fillStyle = hexAlpha(color, .35);
	ctx.fill();
	ctx.strokeStyle = hexAlpha(color, .95);
	ctx.lineWidth = 1;
	ctx.stroke();
}
/** Draws the animation inside an instance: its pose at the instance's time, from its 0, 0 at the instance's pivot. */
function drawInstance(ctx, node, p, inside, m, options, glowOnly, blend, sharp, particle = false) {
	const view = instanceView(node, p, inside, m, particle ? { noParticles: true } : {});
	const tint = mulTint(p.tint, options.tint);
	const flash = composeFlash(p.flash, options.flash);
	renderCanvas2D(ctx, view.doc, view.pose, {
		base: view.base,
		...options.placeholders !== void 0 ? { placeholders: options.placeholders } : {},
		...options.image ? { image: options.image } : {},
		...options.animation ? { animation: options.animation } : {},
		...options.offscreen ? { offscreen: options.offscreen } : {},
		...blend && blend !== "normal" ? { blend } : {},
		alpha: p.alpha * (options.alpha ?? 1),
		depth: (options.depth ?? 0) + 1,
		...glowOnly ? { glowOnly: true } : {},
		...sharp ? { sharp: true } : {},
		...tint ? { tint } : {},
		...flash ? { flash } : {}
	});
}
/**
* A picture's repeating pattern, made once and kept (making one from a large picture can copy it whole, which every
* frame of a scroll made playback lag). A pattern belongs to no one context; its transform is set at each use.
*/
var patterns = /* @__PURE__ */ new WeakMap();
function patternOf(ctx, image) {
	const known = patterns.get(image);
	if (known) return known;
	const made = ctx.createPattern?.(image, "repeat") ?? null;
	if (made) patterns.set(image, made);
	return made;
}
/** Draws a pose, parents before children, in the order the document lists siblings. */
function renderCanvas2D(ctx, doc, pose, options = {}) {
	const base = options.base ?? IDENTITY;
	pose = resolveSpriteLifetimes(doc, pose, (src) => options.image?.(src)?.sheet);
	const hierarchy = hierarchyOf(doc);
	ctx.save();
	/**
	* The blend a layer is drawn with when it is drawn on its own: its own, else that of the group it is in (a blended
	* group drawn without a canvas of its own to draw it on first), else what the animation is blended with. Inside the
	* group at `whole`, drawn whole on a canvas of its own, a layer's blend reaches no further than that group.
	*/
	const blendOf = (i, whole = -1) => {
		for (let at = i; at >= 0; at = hierarchy[at].parent) {
			if (at === whole) return options.blend ?? "normal";
			const own = pose[at]?.blend;
			if (own) return own;
		}
		return options.blend ?? "normal";
	};
	/** `inside` is in the group at `group` (at any depth). */
	const isInside = (inside, group) => {
		for (let at = hierarchy[inside].parent; at >= 0; at = hierarchy[at].parent) if (at === group) return true;
		return false;
	};
	const offscreen = options.offscreen ?? poolLayer;
	const masked = maskedGroups(hierarchy);
	/**
	* Draws the layers `list` names, in its order. A blended group or nested animation is drawn whole on a canvas of its
	* own first, its layers mixing with each other as they normally would, then blended as one picture onto what is
	* under it (as drawing tools do); a layer inside it blends with the group's other layers only.
	*/
	/**
	* An Afterimage: the layer at `i` and what is in it, as it was at each earlier moment, oldest first, behind it. Each
	* copy is drawn whole on a canvas of its own (so its parts do not show through each other), colored with the tint,
	* then laid down at its opacity and blend; without such a canvas each part is drawn faded by itself, untinted.
	*/
	const drawTrail = (target, i, whole, sharp) => {
		const trail = pose[i]?.trail;
		if (!trail) return;
		const blend = trail.blend ?? blendOf(i, whole);
		const size = target.canvas;
		const shared = {
			base,
			...options.image ? { image: options.image } : {},
			...options.animation ? { animation: options.animation } : {},
			...options.offscreen ? { offscreen: options.offscreen } : {},
			...options.depth !== void 0 ? { depth: options.depth } : {},
			lights: false,
			subtree: i,
			...sharp ? { sharp: true } : {}
		};
		for (const copy of trail.copies) {
			const layer = size && size.width && size.height ? offscreen(size.width, size.height) : null;
			if (!layer) {
				renderCanvas2D(target, doc, copy.pose, {
					...shared,
					alpha: (options.alpha ?? 1) * copy.alpha,
					...blend !== "normal" ? { blend } : {}
				});
				continue;
			}
			try {
				layer.setTransform(1, 0, 0, 1, 0, 0);
				layer.clearRect?.(0, 0, layer.canvas.width, layer.canvas.height);
				layer.globalAlpha = 1;
				layer.globalCompositeOperation = "source-over";
				renderCanvas2D(layer, doc, copy.pose, {
					...shared,
					...options.alpha !== void 0 ? { alpha: options.alpha } : {}
				});
				if (trail.tint) {
					layer.setTransform(1, 0, 0, 1, 0, 0);
					layer.globalAlpha = 1;
					layer.globalCompositeOperation = "source-atop";
					layer.fillStyle = trail.tint;
					layer.fillRect(0, 0, layer.canvas.width, layer.canvas.height);
					layer.globalCompositeOperation = "source-over";
				}
				target.setTransform(1, 0, 0, 1, 0, 0);
				target.globalAlpha = Math.min(1, copy.alpha);
				target.globalCompositeOperation = compositeOf(blend);
				target.drawImage(layer.canvas, 0, 0, layer.canvas.width, layer.canvas.height);
			} finally {
				if (!options.offscreen) layersInUse--;
			}
		}
	};
	/**
	* Lays a layer drawn on a canvas of its own onto `target` with its blend, smeared along `blur.motion` (the layer drawn
	* again at even steps back along its way, added up at an equal share each on one more canvas) and softly blurred by
	* `blur.blur` (the canvas's `filter`), both in canvas pixels.
	*/
	const layDown = (target, layer, blend, blur) => {
		const { width, height } = layer.canvas;
		let source = layer;
		const smear = blur?.motion ? offscreen(width, height) : null;
		try {
			if (smear && blur?.motion) {
				const [vx, vy] = blur.motion;
				const steps = motionSteps(Math.hypot(vx, vy));
				smear.setTransform(1, 0, 0, 1, 0, 0);
				smear.clearRect?.(0, 0, width, height);
				smear.globalCompositeOperation = "lighter";
				smear.globalAlpha = 1 / (steps + 1);
				for (let s = 0; s <= steps; s++) smear.drawImage(layer.canvas, -vx * s / steps, -vy * s / steps, width, height);
				smear.globalCompositeOperation = "source-over";
				smear.globalAlpha = 1;
				source = smear;
			}
			target.setTransform(1, 0, 0, 1, 0, 0);
			target.globalAlpha = 1;
			target.globalCompositeOperation = compositeOf(blend);
			const filtered = !!blur?.blur && target.filter !== void 0;
			if (filtered) target.filter = `blur(${blur.blur}px)`;
			target.drawImage(source.canvas, 0, 0, width, height);
			if (filtered) target.filter = "none";
		} finally {
			if (smear && !options.offscreen) layersInUse--;
		}
	};
	/**
	* Colors a picture drawn on a canvas of its own: multiplied by its tint (a `multiply` fill, then its own shape and
	* opacity put back from a copy with `destination-in`; exact where it is opaque, a half-clear edge comes out lighter,
	* toward the tint, the darker it is), then filled with its flash color that far (`source-atop`, exact).
	*/
	const colorLayer = (layer, tint, flash) => {
		const { width, height } = layer.canvas;
		layer.setTransform(1, 0, 0, 1, 0, 0);
		layer.globalAlpha = 1;
		const copy = tint ? offscreen(width, height) : null;
		try {
			if (tint && copy) {
				copy.setTransform(1, 0, 0, 1, 0, 0);
				copy.clearRect?.(0, 0, width, height);
				copy.globalAlpha = 1;
				copy.globalCompositeOperation = "source-over";
				copy.drawImage(layer.canvas, 0, 0, width, height);
				layer.globalCompositeOperation = "multiply";
				layer.fillStyle = cssRgb(tint);
				layer.fillRect(0, 0, width, height);
				layer.globalCompositeOperation = "destination-in";
				layer.drawImage(copy.canvas, 0, 0, width, height);
			}
			if (flash) {
				layer.globalCompositeOperation = "source-atop";
				layer.globalAlpha = flash[3];
				layer.fillStyle = cssRgb(flash);
				layer.fillRect(0, 0, width, height);
			}
		} finally {
			if (copy && !options.offscreen) layersInUse--;
			layer.globalCompositeOperation = "source-over";
			layer.globalAlpha = 1;
		}
	};
	/**
	* A group drawn whole on `layer` cut to its masks: they are drawn on one more canvas, and the group is kept only as far
	* as they are opaque (`destination-in`).
	*/
	const cutToMask = (layer, parts, group) => {
		const { width, height } = layer.canvas;
		const mask = offscreen(width, height);
		if (!mask) return;
		try {
			mask.setTransform(1, 0, 0, 1, 0, 0);
			mask.clearRect?.(0, 0, width, height);
			mask.globalAlpha = 1;
			drawRun(mask, parts, group, true, true);
			layer.setTransform(1, 0, 0, 1, 0, 0);
			layer.globalAlpha = 1;
			layer.globalCompositeOperation = "destination-in";
			layer.drawImage(mask.canvas, 0, 0, width, height);
			layer.globalCompositeOperation = "source-over";
		} finally {
			if (!options.offscreen) layersInUse--;
		}
	};
	const drawRun = (target, list, whole = -1, sharp = !!options.sharp, masks = false) => {
		for (let k = 0; k < list.length; k++) {
			const i = list[k];
			const node = hierarchy[i].node;
			const p = pose[i];
			if (!masks && maskPartOf(hierarchy, i) >= 0) continue;
			if (p?.trail && p.alpha > 0) drawTrail(target, i, whole, sharp);
			const mode = p?.blend;
			const blurred = p && p.alpha > 0 && !sharp ? canvasBlur(p, base) : void 0;
			const blur = blurred?.blur || blurred?.motion ? {
				...blurred.blur ? { blur: blurred.blur } : {},
				...blurred.motion ? { motion: blurred.motion } : {}
			} : void 0;
			const leaf = node.type === "image" || node.type === "sprite" || node.type === "shape" || node.type === "emitter";
			const tint = leaf ? mulTint(p?.tint, options.tint) : void 0;
			const flash = leaf ? composeFlash(p?.flash, options.flash) : void 0;
			const own = !!p && p.alpha > 0 && (!!mode && (node.type === "group" || node.type === "instance" || node.type === "emitter") || !!blur || !!tint || !!flash || masked.has(i) && !sharp);
			const size = target.canvas;
			const layer = own && size && size.width && size.height ? offscreen(size.width, size.height) : null;
			if (!own || !layer) {
				const filtered = !!blur?.blur && target.filter !== void 0;
				if (filtered) target.filter = `blur(${blur.blur}px)`;
				drawOne(target, i, 1, false, blendOf(i, whole), sharp);
				if (filtered) target.filter = "none";
				continue;
			}
			let end = k + 1;
			while (end < list.length && isInside(list[end], i)) end++;
			try {
				layer.setTransform(1, 0, 0, 1, 0, 0);
				layer.clearRect?.(0, 0, layer.canvas.width, layer.canvas.height);
				layer.globalAlpha = 1;
				if (node.type !== "group") drawOne(layer, i, 1, false, "normal", true);
				if (tint || flash) colorLayer(layer, tint, flash);
				const inside = list.slice(k + 1, end);
				drawRun(layer, inside, i, true);
				if (masked.has(i) && !sharp) cutToMask(layer, inside.filter((j) => {
					const at = maskPartOf(hierarchy, j);
					return at >= 0 && hierarchy[at].parent === i;
				}), i);
				layDown(target, layer, blendOf(i, whole), blur);
			} finally {
				if (!options.offscreen) layersInUse--;
			}
			k = end - 1;
		}
	};
	/**
	* Draws one layer, its opacity times `k` (a glowing layer drawn again over the lights); with `glowOnly`, an
	* instance draws only the glowing layers inside it.
	*/
	const drawOne = (ctx, i, k = 1, glowOnly = false, blend = blendOf(i), sharp = !!options.sharp, shown = pose[i]) => {
		const entry = hierarchy[i];
		const p = shown;
		if (!p || p.alpha <= 0) return;
		const { node } = entry;
		if (p.fade) {
			const { fade, ...rest } = p;
			drawOne(ctx, i, k * (1 - fade.amount), glowOnly, blend, sharp, rest);
			drawOne(ctx, i, k * fade.amount, glowOnly, blend, sharp, {
				...rest,
				picture: fade.picture
			});
			return;
		}
		const m = multiply(base, node.type === "sprite" ? pictureMatrix(p) : p.matrix);
		ctx.setTransform(m[0], m[1], m[2], m[3], m[4], m[5]);
		ctx.globalAlpha = Math.min(1, p.alpha * (options.alpha ?? 1) * k);
		ctx.globalCompositeOperation = compositeOf(blend);
		const pivot = node.pivot ?? [.5, .5];
		if (node.type === "instance") {
			const inside = resolveAnimation(doc, node.src, options.animation);
			if (inside) {
				if ((options.depth ?? 0) < 8) drawInstance(ctx, node, p, inside, m, options, glowOnly, blend, sharp);
			} else if (options.placeholders !== false) {
				const [w, h] = node.size ?? DEFAULT_SIZE;
				const dx = -pivot[0] * w;
				const dy = -pivot[1] * h;
				ctx.fillStyle = placeholderColor(node.src);
				ctx.fillRect(dx, dy, w, h);
				ctx.strokeStyle = "rgba(0,0,0,0.45)";
				ctx.lineWidth = 1;
				ctx.strokeRect(dx, dy, w, h);
			}
		}
		if (node.type === "emitter") {
			const inside = node.particles === "animation" ? resolveAnimation(doc, node.src ?? "", options.animation) : void 0;
			if (inside) {
				const particles = p.particles ?? [];
				const { tint: _tint, flash: _flash, ...uncolored } = options;
				if ((options.depth ?? 0) < 8) for (let n = particles.length - 1; n >= 0; n--) {
					const q = particles[n];
					if (q.alpha <= 0) continue;
					const copy = particleInstance(node, p, q);
					drawInstance(ctx, copy.node, {
						...copy.pose,
						alpha: q.alpha * k
					}, inside, multiply(base, q.matrix), uncolored, glowOnly, blend, sharp, true);
				}
				return;
			}
			const loaded = particleImage(node, options.image);
			if (!loaded && !node.form && options.placeholders === false) return;
			const [w, h] = particleSize(node, loaded);
			const dx = -pivot[0] * w;
			const dy = -pivot[1] * h;
			const particles = p.particles ?? [];
			for (let n = particles.length - 1; n >= 0; n--) {
				const q = particles[n];
				const a = Math.min(1, q.alpha * (options.alpha ?? 1) * k);
				if (a <= 0) continue;
				const pm = multiply(base, q.matrix);
				ctx.setTransform(pm[0], pm[1], pm[2], pm[3], pm[4], pm[5]);
				ctx.globalAlpha = a;
				const cell = particleCell(node, loaded, q);
				const look = node.colors ? particleImage(node, options.image, q.index) : loaded;
				if (look && cell) ctx.drawImage(look.image, cell.x, cell.y, cell.width, cell.height, dx, dy, w, h);
				else if (look) ctx.drawImage(look.image, dx, dy, w, h);
				else {
					ctx.fillStyle = particleStandIn(node, placeholderColor, q.index);
					ctx.fillRect(dx, dy, w, h);
				}
			}
		}
		if (node.type === "shape") {
			const [w, h] = drawnSize(node);
			tracePath(ctx, shapeCommands(node.form, w, h), -pivot[0] * w, -pivot[1] * h);
			ctx.fillStyle = shapeFill(node);
			ctx.fill?.();
		}
		if (node.type === "image" || node.type === "sprite") {
			const src = shownPicture(node, p.picture)?.src ?? "";
			const loaded = options.image?.(src);
			const [w, h] = drawnSize(node, loaded, p.picture);
			const dx = -pivot[0] * w;
			const dy = -pivot[1] * h;
			const rect = shownRect(node, p, loaded);
			const mesh = node.mesh;
			if (loaded && mesh && canMesh(ctx)) {
				const cell = rect ?? {
					x: 0,
					y: 0,
					width: loaded.width,
					height: loaded.height
				};
				const uv = mesh.points.map(([u, v]) => [cell.x + u * cell.width, cell.y + v * cell.height]);
				const xy = meshPointsNow(pose, node, p, w, h);
				drawMesh(ctx, loaded.image, uv, xy, mesh.triangles);
			} else if (loaded && p.scroll) {
				const tiles = scrollTiles(p.matrix, doc.size, {
					dx,
					dy,
					w,
					h
				}, p.scroll);
				const surface = rect ? null : scrollSurface(tiles, w, h);
				const pattern = surface && ctx.createPattern && typeof DOMMatrix !== "undefined" ? patternOf(ctx, loaded.image) : null;
				if (surface && pattern) {
					pattern.setTransform(new DOMMatrix([
						w / loaded.width,
						0,
						0,
						h / loaded.height,
						tiles[0][0],
						tiles[0][1]
					]));
					ctx.fillStyle = pattern;
					ctx.fillRect(surface.x, surface.y, surface.w, surface.h);
				} else {
					const grow = .5 / Math.max((Math.hypot(m[0], m[1]) + Math.hypot(m[2], m[3])) / 2, 1e-6);
					for (const [x, y] of tiles) if (rect) ctx.drawImage(loaded.image, rect.x, rect.y, rect.width, rect.height, x - grow, y - grow, w + grow * 2, h + grow * 2);
					else ctx.drawImage(loaded.image, x - grow, y - grow, w + grow * 2, h + grow * 2);
				}
			} else if (loaded && rect) ctx.drawImage(loaded.image, rect.x, rect.y, rect.width, rect.height, dx, dy, w, h);
			else if (loaded) ctx.drawImage(loaded.image, dx, dy, w, h);
			else if (options.placeholders !== false) {
				ctx.fillStyle = placeholderColor(src);
				ctx.fillRect(dx, dy, w, h);
				ctx.strokeStyle = "rgba(0,0,0,0.45)";
				ctx.lineWidth = 1;
				ctx.strokeRect(dx, dy, w, h);
			}
		}
	};
	const sub = options.subtree;
	const order = sub === void 0 ? drawOrderOf(doc, pose) : drawOrderOf(doc, pose).filter((j) => j === sub || isInside(j, sub));
	/** The glow pass: a glowing layer again, as strongly as it glows; inside an instance, its glowing layers. */
	const glowOne = (i) => {
		if (maskPartOf(hierarchy, i) >= 0) return;
		const node = hierarchy[i].node;
		const glow = node.emissive ?? 0;
		if (glow > 0) drawOne(ctx, i, glow);
		else if (node.type === "instance") drawOne(ctx, i, 1, true);
	};
	if (options.glowOnly) {
		order.forEach(glowOne);
		ctx.restore();
		return;
	}
	if (!options.overlaysOnly) drawRun(ctx, order, sub === void 0 ? -1 : hierarchy[sub]?.parent ?? -1);
	if (options.lights !== false && !options.overlaysOnly && (options.depth ?? 0) === 0) {
		const lights = collectLights(doc, pose, base, options.animation);
		if (lights.length && drawLightPreview(ctx, doc, lights, base)) order.forEach(glowOne);
	}
	ctx.globalCompositeOperation = "source-over";
	if (options.pivots) hierarchy.forEach(({ node }, i) => {
		const p = pose[i];
		if (!p || options.overlayHidden?.has(node.id)) return;
		const m = multiply(base, p.matrix);
		ctx.setTransform(m[0], m[1], m[2], m[3], m[4], m[5]);
		ctx.globalAlpha = 1;
		ctx.fillStyle = "#d22";
		const [ox, oy] = node.type === "group" && node.origin ? node.origin : [0, 0];
		ctx.fillRect(ox - 2, oy - 2, 4, 4);
	});
	if (options.bones) hierarchy.forEach(({ node }, i) => {
		const p = pose[i];
		if (!p || node.type !== "bone" || options.overlayHidden?.has(node.id)) return;
		const m = multiply(base, p.matrix);
		ctx.setTransform(m[0], m[1], m[2], m[3], m[4], m[5]);
		drawBone(ctx, node.length, node.color, Math.min(1, Math.max(0, options.boneAlpha ?? 1)));
	});
	ctx.restore();
}
//#endregion
//#region ../animation/src/ground.ts
/** Sets the ground line (`undefined` takes it away). */
function setGround(doc, y) {
	if (y === void 0) {
		if (doc.ground === void 0) return null;
		const { ground: _g, ...bare } = doc;
		return bare;
	}
	const at = Math.round(y * 10) / 10;
	return doc.ground === at ? null : {
		...doc,
		ground: at
	};
}
/** Sets how far below the ground line Land puts the art (0 takes it away). */
function setGroundOffset(doc, offset) {
	const at = Math.round(offset * 10) / 10;
	if ((doc.groundOffset ?? 0) === at) return null;
	if (at === 0) {
		const { groundOffset: _o, ...bare } = doc;
		return bare;
	}
	return {
		...doc,
		groundOffset: at
	};
}
/**
* The lowest point (largest y) of the layers `ids` (all of them if left out) as the boxes stand, or `undefined`.
* A picture's box often has empty margins; `shareOf` says where its visible part is, so what touches the ground is the
* art and not the box.
*/
function lowestY(boxes, ids, shareOf) {
	let pictures;
	let bones;
	for (const box of boxes) {
		if (ids && !ids.has(box.id)) continue;
		if (box.bone) bones = Math.max(bones ?? -Infinity, box.bone.tip.y, box.pivot.y);
		else if (box.corners) {
			const share = shareOf?.(box.id);
			const [tl, tr, , bl] = box.corners;
			const inside = (u, v) => tl.y + u * (tr.y - tl.y) + v * (bl.y - tl.y);
			const ys = share ? [
				inside(share[0], share[1]),
				inside(share[2], share[1]),
				inside(share[2], share[3]),
				inside(share[0], share[3])
			] : box.corners.map((c) => c.y);
			pictures = Math.max(pictures ?? -Infinity, ...ys);
		}
	}
	return pictures ?? bones;
}
/** The layer with no parent that `id` hangs from (itself when it has none). */
function rootOf(doc, id) {
	const byId = new Map(doc.nodes.map((n) => [n.id, n]));
	let node = byId.get(id);
	for (let guard = 0; node?.parent && guard < 1e4; guard++) node = byId.get(node.parent);
	return node?.id ?? id;
}
/** Where a new ground line goes: under the skeleton's lowest bone at rest, or most of the way down the stage. */
function defaultGround(doc) {
	const low = lowestY(boxesOf(doc, samplePose(doc, { time: 0 }), (node) => drawnSize(node)), new Set(hierarchyOf(doc).filter(({ node }) => node.type === "bone" || "size" in node && node.size).map(({ node }) => node.id)));
	return Math.round(low ?? doc.size.h * .85);
}
/**
* The layers that go with a top-level layer when the whole figure is placed: the layer itself, and the pin targets that
* sit at the top level for the legs inside it (they stay out of the body so the body can move, but a figure that
* is placed or landed takes them along, or its feet would be left behind).
*/
function figureOf(doc, rootId) {
	const byId = new Map(doc.nodes.map((n) => [n.id, n]));
	const inside = (id) => {
		for (let at = byId.get(id); at; at = at.parent ? byId.get(at.parent) : void 0) if (at.id === rootId) return true;
		return false;
	};
	const targets = ikConstraintsOf(doc).filter((c) => inside(c.bones[0]) && !byId.get(c.target)?.parent).map((c) => c.target);
	return [rootId, ...new Set(targets)];
}
/** The top-level layers that are figures: everything with no parent that is not a pin target of another. */
function figureRoots(doc) {
	const targets = new Set(ikConstraintsOf(doc).map((c) => c.target));
	return doc.nodes.filter((n) => !n.parent && !targets.has(n.id)).map((n) => n.id);
}
/**
* The left and right edges (x) of the layers `ids` as the boxes stand, pictures by their visible part, or `undefined`.
* What a figure is centered by: the art and not its empty margins.
*/
function spanX(boxes, ids, shareOf) {
	let pictures;
	let bones;
	const widen = (span, xs) => [Math.min(span?.[0] ?? Infinity, ...xs), Math.max(span?.[1] ?? -Infinity, ...xs)];
	for (const box of boxes) {
		if (ids && !ids.has(box.id)) continue;
		if (box.bone) bones = widen(bones, [box.bone.tip.x, box.pivot.x]);
		else if (box.corners) {
			const share = shareOf?.(box.id);
			const [tl, tr, , bl] = box.corners;
			const inside = (u, v) => tl.x + u * (tr.x - tl.x) + v * (bl.x - tl.x);
			pictures = widen(pictures, share ? [
				inside(share[0], share[1]),
				inside(share[2], share[1]),
				inside(share[2], share[3]),
				inside(share[0], share[3])
			] : box.corners.map((c) => c.x));
		}
	}
	return pictures ?? bones;
}
//#endregion
//#region ../animation/src/profile.ts
/**
* Sets what the animation is made for. Standard is the default and is stored as no field at all. Nothing is removed
* when the profile changes: layers the profile does not allow are reported by `profileIssues`, not deleted.
*/
function setProfile(doc, profile) {
	if ((doc.profile ?? "standard") === profile) return null;
	const { profile: _p, ...bare } = doc;
	if (profile === "standard") return bare;
	const ground = profile === "sprite" && bare.ground === void 0 ? defaultGround(bare) : bare.ground;
	return {
		...bare,
		profile,
		...ground !== void 0 ? { ground } : {}
	};
}
/** Behaviors that work on the whole screen, so they belong on the camera (plan 035, "Screen effects"). */
var SCREEN_EFFECTS = /* @__PURE__ */ new Set(["tiltShift", "bloom"]);
/**
* What the profile does not allow, each with what it is (the editor says it in words) and the id of what holds it: a
* layer, or a state, skin or clip (the ground line has none). A standard animation allows everything. Sound, video and
* text layers add their checks here when they exist (plan 035).
*/
function profileIssues(doc) {
	if (doc.profile === "frames") return framesIssues(doc);
	if (doc.profile !== "sprite" && doc.profile !== "effect") return [];
	const effect = doc.profile === "effect";
	const layers = doc.nodes.flatMap((n) => [
		...n.behaviors?.some((b) => b.type === "scroll") ? [{
			id: n.id,
			issue: "scroll"
		}] : [],
		...n.type === "emitter" && !effect ? [{
			id: n.id,
			issue: "emitter"
		}] : [],
		...n.type === "camera" ? [{
			id: n.id,
			issue: "camera"
		}] : [],
		...n.behaviors?.some((b) => SCREEN_EFFECTS.has(b.type)) ? [{
			id: n.id,
			issue: "screenEffect"
		}] : []
	]);
	if (!effect) return [...layers, ...inOutIssues(doc)];
	return [
		...layers,
		...(doc.states ?? []).map((s) => ({
			id: s.id,
			issue: "state"
		})),
		...(doc.skins ?? []).map((s) => ({
			id: s.id,
			issue: "skin"
		})),
		...(doc.clips ?? []).filter((c) => c.travel?.length).map((c) => ({
			id: c.id,
			issue: "travel"
		})),
		...doc.ground !== void 0 ? [{
			id: "",
			issue: "ground"
		}] : []
	];
}
/**
* A Sprite document (`frames`) holds its one Sprite layer (the first) and nothing else: any other layer is named
* (`layer`), and, as in an effect, its states, skins, travel speeds and ground line.
*/
function framesIssues(doc) {
	const sprite = doc.nodes.find((n) => n.type === "sprite");
	return [
		...doc.nodes.filter((n) => n !== sprite).map((n) => ({
			id: n.id,
			issue: "layer"
		})),
		...(doc.states ?? []).map((s) => ({
			id: s.id,
			issue: "state"
		})),
		...(doc.skins ?? []).map((s) => ({
			id: s.id,
			issue: "skin"
		})),
		...(doc.clips ?? []).filter((c) => c.travel?.length).map((c) => ({
			id: c.id,
			issue: "travel"
		})),
		...doc.ground !== void 0 ? [{
			id: "",
			issue: "ground"
		}] : []
	];
}
/** Layers a clip shows and hides with in/out bars (`visible` keys), each named once. */
function inOutIssues(doc) {
	return [...new Set((doc.clips ?? []).flatMap((c) => Object.entries(c.tracks).filter(([, own]) => own?.visible?.length).map(([id]) => id)))].map((id) => ({
		id,
		issue: "inOut"
	}));
}
//#endregion
//#region ../animation/src/events.ts
/**
* What a game hears and reads from an animation: the markers a clip passes (`markersPassed`) and where a named anchor
* is (`socketOf`: a muzzle, a hit box, an effect spawn). Both are pure, so a game can ask every frame.
*/
/**
* The event an effect's clip sends when it has played (plan 035, "A third profile, Effect"), so the game or scene that
* spawned it removes it. Not a marker name a person can type (those start with a letter), so it never clashes with one.
*/
var END_EVENT = "@end";
/**
* The markers a clip passes while its time goes from `from` (not included) to `to` (included), in order. Times are ms
* since the clip started playing, as the game counts them: a looping clip passes each marker once every round, a
* ping-pong clip passes it going and coming back, and a clip that plays once or holds passes it once. Start a new play
* with `from = -1` so a marker at 0 is heard. In an effect, a clip that plays once or holds also passes `END_EVENT` at
* its end, after any marker there.
*/
function markersPassed(doc, clipId, from, to) {
	const clip = doc.clips?.find((c) => c.id === clipId);
	const ends = doc.profile === "effect" && (clip?.loop === "once" || clip?.loop === "hold");
	if (!clip || !clip.markers?.length && !ends || !(to > from)) return [];
	const length = clip.length;
	const out = [];
	const found = (name, at) => {
		if (at > from && at <= to) out.push({
			name,
			at
		});
	};
	for (const marker of clip.markers ?? []) {
		const m = Math.min(marker.t, length);
		if (clip.loop === "once" || clip.loop === "hold") {
			found(marker.name, m);
			continue;
		}
		const round = clip.loop === "loop" ? length : 2 * length;
		const first = Math.max(0, Math.floor(from / round) - 1);
		const last = Math.floor(to / round) + 1;
		for (let k = first; k <= last; k++) {
			found(marker.name, k * round + m);
			if (clip.loop === "ping-pong" && m > 0 && m < length) found(marker.name, k * round + round - m);
		}
	}
	if (ends) found(END_EVENT, length);
	return out.sort((a, b) => a.at - b.at);
}
/**
* Where a node (usually an anchor) is in the animation's space, and which way its x axis points. With `mirror` the
* answer is for the flipped sprite, as a skin that mirrors draws it.
*/
function socketOf(doc, pose, id, mirror = false) {
	const index = doc.nodes.findIndex((n) => n.id === id);
	const node = pose.find((p) => p.id === id);
	if (index < 0 || !node) return void 0;
	const m = node.matrix;
	const [x, y] = applyToPoint(m, 0, 0);
	const rotation = Math.atan2(m[1], m[0]) * 180 / Math.PI;
	if (!mirror) return {
		x,
		y,
		rotation
	};
	const turned = 180 - rotation;
	return {
		x: doc.size.w - x,
		y,
		rotation: turned > 180 ? turned - 360 : turned
	};
}
//#endregion
//#region ../animation/src/statePlay.ts
/**
* Running a state machine the way a game does, one frame at a time, so the editor's preview and a game agree. A game
* keeps a `StatePlay`; each frame it calls `advanceState` with the ms that went by and draws `sampleState` of what comes
* back. Both are pure.
*/
/** Starts playing `to`: from nothing, a cut; from another state, a fade over `to`'s blend (the state before keeps playing under it). */
function switchState(play, to) {
	if (!play) return {
		state: to,
		time: 0
	};
	return {
		state: to,
		time: 0,
		previous: {
			state: play.state,
			time: play.time
		}
	};
}
/**
* Moves a play on by `ms`: the fade from the state before ends once the blend has run, a state that plays once moves
* to its `next` when its clip ends, and the markers its clip passed on the way are given back in order (a play just
* started hears a marker at 0).
*/
function advanceState(doc, play, ms) {
	const state = doc.states?.find((s) => s.id === play.state);
	const to = play.time + Math.max(ms, 0);
	const markers = state ? markersPassed(doc, state.clip, play.time === 0 ? -1 : play.time, to) : [];
	let next = {
		...play,
		time: to
	};
	if (next.previous && to >= (state?.blend ?? 0)) {
		const { previous: _previous, ...rest } = next;
		next = rest;
	}
	const after = nextState(doc, play.state, to);
	if (after !== play.state) next = switchState(next, after);
	return {
		play: next,
		markers
	};
}
/** How far a fade into the current state has got, 0 to 1, or null when there is none. */
function fadeProgress(doc, play) {
	if (!play.previous) return null;
	const blend = doc.states?.find((s) => s.id === play.state)?.blend ?? 0;
	return blend > 0 ? Math.min(play.time / blend, 1) : null;
}
//#endregion
//#region ../animation/src/roles.ts
/**
* Bone roles (plan 035): what a bone or anchor is in a body, so generators find it whatever it is called. A role is set
* on the node (`role: 'thigh-l'`); a document from before roles, or a node named like the role (`thigh-l`), is found by
* its id. Each role is on one node at most.
*/
var holdsRole = (n) => n.type === "bone" || n.type === "anchor";
/** The node that plays a role: the one that has it, or else one whose id is the role and that has none of its own. */
function nodeByRole(doc, role) {
	const holders = doc.nodes.filter(holdsRole);
	return holders.find((n) => n.role === role) ?? holders.find((n) => n.id === role && n.role === void 0);
}
/** Gives a node a role (or takes its role away with `undefined`). A node that had the role gives it up. */
function setRole(doc, id, role) {
	const node = doc.nodes.find((n) => n.id === id);
	if (!node || !holdsRole(node)) return null;
	return {
		...doc,
		nodes: doc.nodes.map((n) => {
			if (!holdsRole(n)) return n;
			if (n.id === id) {
				const { role: _old, ...rest } = n;
				return role === void 0 ? rest : {
					...rest,
					role
				};
			}
			if (role !== void 0 && n.role === role) {
				const { role: _taken, ...rest } = n;
				return rest;
			}
			return n;
		})
	};
}
/** The body part a name stands for, by the words people use for it (`upperLeg`, `calf`, `pelvis`). */
var PART_WORDS = {
	root: ["root", "base"],
	hips: [
		"hips",
		"hip",
		"pelvis"
	],
	spine: [
		"spine",
		"torso",
		"chest",
		"body"
	],
	neck: ["neck"],
	head: ["head"],
	shoulder: [
		"shoulder",
		"clavicle",
		"collar"
	],
	arm: ["arm", "upperarm"],
	forearm: ["forearm", "lowerarm"],
	hand: ["hand", "wrist"],
	thigh: [
		"thigh",
		"upperleg",
		"leg"
	],
	shin: [
		"shin",
		"lowerleg",
		"calf"
	],
	foot: ["foot", "ankle"]
};
var SIDED = /* @__PURE__ */ new Set([
	"shoulder",
	"arm",
	"forearm",
	"hand",
	"thigh",
	"shin",
	"foot"
]);
/**
* The role a name stands for, read the way people name bones: `thigh-l`, `Thigh_L`, `leftThigh`, `upperLeg.R`,
* `l_calf`. The words are split on `-`, `_`, `.`, spaces and capitals; `l`/`left` and `r`/`right` give the side. Null
* when the name matches no role, or a limb has no side.
*/
function roleFromName(name) {
	const words = name.replace(/([a-z])([A-Z])/g, "$1 $2").toLowerCase().split(/[\s._-]+/).filter(Boolean);
	const side = words.some((w) => w === "l" || w === "left") ? "l" : words.some((w) => w === "r" || w === "right") ? "r" : null;
	const rest = words.filter((w) => ![
		"l",
		"left",
		"r",
		"right"
	].includes(w)).join("");
	if (rest === "hip" && side) return `hip-${side}`;
	for (const [part, said] of Object.entries(PART_WORDS)) {
		if (!said.includes(rest)) continue;
		const role = SIDED.has(part) ? side ? `${part}-${side}` : null : part;
		return role && BONE_ROLES.includes(role) ? role : null;
	}
	return null;
}
/**
* Gives roles to the bones and anchors that have none, from their names (`roleFromName`), leaving roles already taken
* alone. Answers the document and how many roles it gave.
*/
function guessRoles(doc) {
	const taken = new Set(doc.nodes.flatMap((n) => holdsRole(n) && n.role ? [n.role] : []));
	let added = 0;
	const nodes = doc.nodes.map((n) => {
		if (!holdsRole(n) || n.role) return n;
		const role = roleFromName(n.id);
		if (!role || taken.has(role)) return n;
		taken.add(role);
		added++;
		return {
			...n,
			role
		};
	});
	return {
		doc: added ? {
			...doc,
			nodes
		} : doc,
		added
	};
}
//#endregion
//#region ../animation/src/twistBones.ts
/**
* Shoulder and hip bones (plan 035, Twist): a short bone above each upper arm and each thigh, so the walk and run can
* slide the shoulders and hips (the chest turning in a side view) without moving the arms' and legs' own turns. A
* chest picture bound to the spine takes the shoulder bones with it (they hang from the spine), and stretches and
* squeezes as they slide; a pelvis picture bound to the hips takes the hip bones.
*/
var PAIRS = [
	["shoulder-l", "arm-l"],
	["shoulder-r", "arm-r"],
	["hip-l", "thigh-l"],
	["hip-r", "thigh-r"]
];
/** How long a shoulder or hip bone is drawn, in pixels: short, as it only slides. */
var LENGTH = 8;
/** The shoulder and hip bones by role, or null when the rig lacks any of them. */
function twistBonesOf(doc) {
	const [sl, sr, hl, hr] = PAIRS.map(([role]) => nodeByRole(doc, role));
	return sl?.type === "bone" && sr?.type === "bone" && hl?.type === "bone" && hr?.type === "bone" ? {
		shoulderL: sl.id,
		shoulderR: sr.id,
		hipL: hl.id,
		hipR: hr.id
	} : null;
}
/**
* Puts a shoulder bone above each upper arm and a hip bone above each thigh that has none: where the limb starts, in its
* parent, so nothing moves (the limb then starts at the new bone's start and keeps its turn and keys). Answers the
* document and the bones made; null when there are no limbs to put them on, or every one has its bone already.
*/
function addTwistBones(doc) {
	let nodes = [...doc.nodes];
	const added = [];
	for (const [role, limbRole] of PAIRS) {
		const next = {
			...doc,
			nodes
		};
		if (nodeByRole(next, role)) continue;
		const limb = nodeByRole(next, limbRole);
		if (limb?.type !== "bone") continue;
		const id = uniqueNodeId(next, role);
		const bone = {
			id,
			type: "bone",
			role,
			length: LENGTH,
			...limb.parent !== void 0 ? { parent: limb.parent } : {},
			...limb.x ? { x: limb.x } : {},
			...limb.y ? { y: limb.y } : {},
			...limb.color ? { color: limb.color } : {}
		};
		const { x: _x, y: _y, ...moved } = limb;
		const at = nodes.findIndex((n) => n.id === limb.id);
		nodes = [
			...nodes.slice(0, at),
			bone,
			{
				...moved,
				parent: id
			},
			...nodes.slice(at + 1)
		];
		added.push(id);
	}
	return added.length ? {
		doc: {
			...doc,
			nodes
		},
		added
	} : null;
}
//#endregion
//#region ../animation/src/generate.ts
/**
* What the generators (walk, run, idle, jump) share: sampling a motion into keys, smooth bumps and easing, the legs of
* a rig found by role with the sums that keep a foot on the ground, and writing the result into a clip and the state
* that plays it. Every angle is in degrees and is added to the bone's rest turn, as keys are. On a rig facing right, a
* positive turn swings a hanging limb (a leg, an arm) back and tips an upright one (the spine) forward; `side` is -1
* for a rig facing left, which mirrors every turn.
*/
var RAD = Math.PI / 180;
/** A phase brought into 0 to 2 pi. */
var wrap = (phase) => (phase % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI);
/** A smooth rise and fall from 0 to `peak` and back, between `from` and `to` (0 outside). */
function bump(q, from, to, peak) {
	if (q < from || q > to) return 0;
	return peak * (1 - Math.cos(2 * Math.PI * (q - from) / (to - from))) / 2;
}
var round = (n) => Math.round(n * 100) / 100 || 0;
/** Keys per cycle of a looping motion: smooth enough to read as a curve, and few enough to edit. */
var STEPS = 16;
/** A looping track: `f` takes the phase (0 to 2 pi) and is sampled evenly, ending on the value it starts at. */
function cycle(length, f, steps = STEPS) {
	const keys = [];
	for (let i = 0; i <= steps; i++) {
		const phase = i === steps ? 0 : 2 * Math.PI * i / steps;
		keys.push({
			t: Math.round(length * i / steps),
			value: round(f(phase))
		});
	}
	return keys;
}
/** A track for a motion that plays once: `f` takes the share of the clip played (0 to 1), sampled `steps` times. */
function once(length, f, steps = 32) {
	const keys = [];
	for (let i = 0; i <= steps; i++) keys.push({
		t: Math.round(length * i / steps),
		value: round(f(i / steps))
	});
	return keys;
}
/** The value at `u` along points `[u, value]` (in order), eased in and out between each two. */
function through(points, u) {
	if (u <= points[0][0]) return points[0][1];
	for (let i = 1; i < points.length; i++) {
		const [u1, v1] = points[i];
		const [u0, v0] = points[i - 1];
		if (u <= u1) {
			const k = u1 > u0 ? (u - u0) / (u1 - u0) : 1;
			return v0 + (v1 - v0) * k * k * (3 - 2 * k);
		}
	}
	return points[points.length - 1][1];
}
/** A bone found by role (or named like it), or undefined. */
function boneOf(doc, role) {
	const node = nodeByRole(doc, role);
	return node?.type === "bone" ? node : void 0;
}
function legOf(doc, side) {
	const thigh = boneOf(doc, `thigh-${side}`);
	const shin = boneOf(doc, `shin-${side}`);
	if (!thigh || !shin) return null;
	const foot = boneOf(doc, `foot-${side}`);
	return {
		thigh: thigh.id,
		shin: shin.id,
		...foot ? { foot: foot.id } : {},
		thighLength: thigh.length,
		shinLength: shin.length,
		footLength: foot?.length ?? 0,
		shinRest: shin.rotation ?? 0,
		footRest: foot?.rotation ?? 0
	};
}
/** How far below the hip the ankle is with the thigh turned `thigh` and the knee `knee` from rest (degrees). */
function reachOf(leg, thigh, knee) {
	const a = thigh * RAD;
	return leg.thighLength * Math.cos(a) + leg.shinLength * Math.cos(a + (knee + leg.shinRest) * RAD);
}
/** How far below the hip the ankle is standing at rest. */
var standingOf = (leg) => reachOf(leg, 0, 0);
/**
* The thigh and knee turns (degrees, both 0 or more) that put the ankle `depth` below the hip and straight under it: the
* leg of a crouch with the foot planted. The knee goes forward. A depth past the leg's length stays straight.
*/
function crouchOf(leg, depth) {
	const lt = leg.thighLength;
	const ls = leg.shinLength;
	const d = Math.min(Math.max(depth, Math.abs(lt - ls) + .01), lt + ls);
	const hip = Math.acos(Math.min(1, Math.max(-1, (lt * lt + d * d - ls * ls) / (2 * lt * d))));
	const inner = Math.acos(Math.min(1, Math.max(-1, (lt * lt + ls * ls - d * d) / (2 * lt * ls))));
	return {
		thigh: hip / RAD,
		knee: (Math.PI - inner) / RAD
	};
}
/**
* How far the toes may point down (degrees) before they go through the ground, with the ankle `height` above it: the
* foot pivots on its toe. No limit when the foot cannot reach the ground (it is shorter than the height, or there is
* none): a foot pointed back along a tucked shin turns well past straight down.
*/
function toesDownMax(leg, height) {
	if (!(leg.footLength > 0) || height >= leg.footLength) return Infinity;
	return Math.asin(Math.max(0, height) / leg.footLength) / RAD;
}
/**
* The key that points a foot the way the character faces after the thigh and knee turned (so its sole is level), with
* the toes turned `toesDown` degrees down. Hanging from a shin that points down, a foot turned -90 points right.
*/
function footKey(leg, side, thigh, knee, toesDown) {
	return side * -90 - leg.footRest - (thigh + knee) + side * toesDown;
}
/**
* Writes generated tracks into a clip, made if it is not there: they replace the tracks of the same bones and leave the
* rest (a head turn, a tail, pictures). `loop` is kept for a clip that has one unless `forceLoop`. Markers of the same
* names are replaced. In a game sprite the clip gets a state of its own name when no state plays it, going on to
* `next` if that state exists. The bones moved get their side's color unless they have one.
*/
function writeClip(doc, id, tracks, options) {
	const existing = doc.clips?.find((c) => c.id === id);
	const names = new Set((options.markers ?? []).map((m) => m.name));
	const markers = [...(existing?.markers ?? []).filter((m) => !names.has(m.name)), ...options.markers ?? []].sort((a, b) => a.t - b.t);
	const clip = {
		...existing ?? {
			id,
			loop: options.loop,
			nestedOnLoop: "restart"
		},
		...options.forceLoop ? { loop: options.loop } : {},
		length: options.length,
		tracks: {
			...existing?.tracks ?? {},
			...tracks
		},
		...markers.length ? { markers } : {}
	};
	const clips = existing ? (doc.clips ?? []).map((c) => c.id === id ? clip : c) : [...doc.clips ?? [], clip];
	let states = doc.states?.map((s) => s.clip === id && (options.next !== void 0 || options.blend !== void 0) ? {
		...s,
		...options.next !== void 0 && doc.states?.some((x) => x.id === options.next) ? { next: options.next } : {},
		...options.blend !== void 0 ? { blend: options.blend } : {}
	} : s);
	if ((options.state || animationProfile(doc) === "sprite") && !states?.some((s) => s.clip === id) && !states?.some((s) => s.id === id)) {
		const next = options.next && states?.some((s) => s.id === options.next) ? options.next : void 0;
		states = [...states ?? [], {
			id,
			clip: id,
			...options.blend ? { blend: options.blend } : {},
			...next ? { next } : {}
		}];
	}
	if (options.speed !== void 0) {
		const speed = Math.round(options.speed);
		states = states?.map((st) => st.clip === id ? {
			...st,
			speed
		} : st);
	}
	const moved = new Set(Object.keys(tracks));
	const nodes = doc.nodes.map((n) => n.type === "bone" && moved.has(n.id) && !n.color ? {
		...n,
		color: defaultBoneColor(n.role ?? n.id)
	} : n);
	return {
		...doc,
		nodes,
		clips,
		...states ? { states } : {}
	};
}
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
function twistTracks(doc, side, twist, keys, armBack) {
	const bones = twistBonesOf(doc);
	if (!twist || !bones) return {};
	const pose = samplePose(doc, { time: 0 });
	/** Where `dx` pixels forward on the stage is, in a node's parent's own directions. */
	const along = (id) => {
		const parent = doc.nodes.find((n) => n.id === id)?.parent;
		const m = parent !== void 0 ? poseOf(pose, parent)?.matrix : void 0;
		if (!m) return [side, 0];
		const det = m[0] * m[3] - m[1] * m[2];
		if (Math.abs(det) < 1e-9) return [side, 0];
		return [m[3] * side / det, -m[1] * side / det];
	};
	const out = {};
	const slide = (id, amount) => {
		const [ux, uy] = along(id);
		const track = {};
		if (Math.abs(ux) > 1e-6) track.x = keys((p) => amount(p) * ux);
		if (Math.abs(uy) > 1e-6) track.y = keys((p) => amount(p) * uy);
		out[id] = track;
	};
	slide(bones.shoulderL, (p) => -twist * armBack(p));
	slide(bones.shoulderR, (p) => -twist * armBack(p + Math.PI));
	slide(bones.hipL, (p) => twist * HIP_TWIST * armBack(p));
	slide(bones.hipR, (p) => twist * HIP_TWIST * armBack(p + Math.PI));
	return out;
}
/** How far the hips counter-twist, as a share of the shoulders' twist. */
var HIP_TWIST = .4;
/** Adds tracks into a clip's tracks by node, keeping the tracks a node already has. */
function mergeTracks(into, add) {
	const out = { ...into };
	for (const [id, tracks] of Object.entries(add)) out[id] = {
		...out[id],
		...tracks
	};
	return out;
}
/**
* A head lean (plan 035, generators): the head tipped `degrees` forward (negative: back), held through the cycle, on
* the head bone, or the neck when the rig has no head bone; added to the turn the generator already gives it (a run's
* neck takes back some of the body's lean). Merged into `tracks`.
*/
function leanHead(doc, tracks, side, degrees, keys) {
	const bone = boneOf(doc, "head") ?? boneOf(doc, "neck");
	if (!degrees || !bone) return tracks;
	const had = tracks[bone.id]?.rotation;
	const turn = (p, length) => side * degrees + (had ? sampleTrack(had, p / (2 * Math.PI) * length) ?? 0 : 0);
	const length = had?.length ? had[had.length - 1].t : 0;
	return {
		...tracks,
		[bone.id]: {
			...tracks[bone.id],
			rotation: keys((p) => turn(p, length))
		}
	};
}
/**
* Notes on a clip which generator made its motion and with what settings (one note per generator and layer, replacing
* the one before), so Generate can open with them again. The document unchanged when there is no such clip.
*/
function rememberGenerated(doc, clipId, note) {
	if (!doc.clips?.some((c) => c.id === clipId)) return doc;
	return {
		...doc,
		clips: doc.clips.map((c) => {
			if (c.id !== clipId) return c;
			const others = (c.generated ?? []).filter((g) => !(g.by === note.by && g.layer === note.layer));
			return {
				...c,
				generated: [...others, note].slice(-32)
			};
		})
	};
}
/** The settings a generator was last made with in a clip (for that layer), if it noted them. */
function generatedSettings(doc, clipId, by, layer) {
	return (doc.clips?.find((c) => c.id === clipId))?.generated?.find((g) => g.by === by && g.layer === layer)?.settings;
}
/**
* How long a thigh bone is on the stage for each of its own pixels (what scales the rig), so a speed worked out from
* bone lengths is in the animation's pixels.
*/
function boneStageScale(doc, id) {
	const m = poseOf(samplePose(doc, { time: 0 }), id)?.matrix;
	return m ? (Math.hypot(m[0], m[1]) + Math.hypot(m[2], m[3])) / 2 : 1;
}
//#endregion
//#region ../animation/src/walk.ts
var WALK_BONES = {
	hips: "hips",
	thighL: "thigh-l",
	shinL: "shin-l",
	thighR: "thigh-r",
	shinR: "shin-r",
	armL: "arm-l",
	forearmL: "forearm-l",
	armR: "arm-r",
	forearmR: "forearm-r"
};
/**
* How a foot rolls through a step, in degrees from level (positive points the toes down), at points of the leg's phase
* (0 is the heel landing with the leg forward; the foot is on the ground until pi, then swings). The heel strikes with
* the toes up, the foot is flat through the middle of the step, the heel lifts and the ankle extends to push off, and
* the toes stay down through the swing before coming up for the next step, as in the walk chart of Richard Williams'
* The Animator's Survival Kit. For a stride of 28 degrees.
*/
var FOOT_ROLL = [
	[0, -20],
	[.2 * Math.PI, 0],
	[.55 * Math.PI, 0],
	[1.1 * Math.PI, 50],
	[1.5 * Math.PI, 30],
	[1.85 * Math.PI, -10],
	[2 * Math.PI, -20]
];
function footRoll(phase) {
	const p = wrap(phase);
	for (let i = 1; i < FOOT_ROLL.length; i++) {
		const [p1, v1] = FOOT_ROLL[i];
		const [p0, v0] = FOOT_ROLL[i - 1];
		if (p <= p1) return v0 + (v1 - v0) * (p - p0) / (p1 - p0);
	}
	return FOOT_ROLL[0][1];
}
/** The ids of the bones a walk moves in this document, found by role (or by name); null when one is missing. */
function walkBonesOf(doc) {
	const found = {};
	for (const [key, role] of Object.entries(WALK_BONES)) {
		const node = nodeByRole(doc, role);
		if (node?.type !== "bone") return null;
		found[key] = node.id;
	}
	return found;
}
var WALK_DEFAULTS = {
	length: 1e3,
	stride: 28,
	knee: 40,
	arms: 20,
	bounce: 4,
	twist: 2,
	head: 0
};
/**
* The tracks of a walk or a run. Left leg forward at phase 0 (its heel lands); the right leg is half a cycle behind. A
* leg is on the ground until pi and swings forward after it. The hips drop by what the lower leg falls short of
* standing (from the rig's own leg lengths), so a foot always reaches the ground; Bounce and Air lift the body on top,
* and a foot that leaves the ground then goes onto its toes, never through the ground.
*/
function gait(doc, bones, g) {
	const { side } = g;
	const keys = (f) => cycle(g.length, f, g.steps);
	const leg = (offset) => (phase) => side * -g.stride * Math.cos(phase + offset);
	const bend = (offset) => (phase) => side * bump(wrap(phase + offset), g.kneeFrom, 1.95 * Math.PI, g.knee);
	const arm = (offset) => (phase) => side * g.arms * Math.cos(phase + offset);
	const LAG = Math.PI / 3;
	const forearm = (offset) => (phase) => side * -(g.forearmRest + g.forearmSwing * ((1 - Math.cos(phase + offset - LAG)) / 2));
	const legs = {
		l: legOf(doc, "l") ?? legFrom(doc, bones.thighL, bones.shinL),
		r: legOf(doc, "r") ?? legFrom(doc, bones.thighR, bones.shinR)
	};
	const reachL = (p) => reachOf(legs.l, leg(0)(p), bend(0)(p));
	const reachR = (p) => reachOf(legs.r, leg(Math.PI)(p), bend(Math.PI)(p));
	const drop = (p) => Math.max(0, Math.min(standingOf(legs.l) - reachL(p), standingOf(legs.r) - reachR(p)));
	const lift = (p) => bump(wrap(p), .5 * Math.PI, Math.PI, g.bounce) + bump(wrap(p + Math.PI), .5 * Math.PI, Math.PI, g.bounce) + bump(wrap(p), .8 * Math.PI, 1.2 * Math.PI, g.air) + bump(wrap(p + Math.PI), .8 * Math.PI, 1.2 * Math.PI, g.air);
	const hipsY = (p) => drop(p) - lift(p);
	const tracks = {
		[bones.hips]: { y: keys(hipsY) },
		[bones.thighL]: { rotation: keys(leg(0)) },
		[bones.shinL]: { rotation: keys(bend(0)) },
		[bones.thighR]: { rotation: keys(leg(Math.PI)) },
		[bones.shinR]: { rotation: keys(bend(Math.PI)) },
		[bones.armL]: { rotation: keys(arm(0)) },
		[bones.forearmL]: { rotation: keys(forearm(0)) },
		[bones.armR]: { rotation: keys(arm(Math.PI)) },
		[bones.forearmR]: { rotation: keys(forearm(Math.PI)) }
	};
	const spine = boneOf(doc, "spine");
	if (spine && g.lean) tracks[spine.id] = { rotation: keys(() => side * g.lean) };
	for (const [key, l, reach] of [[
		"l",
		legs.l,
		reachL
	], [
		"r",
		legs.r,
		reachR
	]]) {
		if (!l.foot) continue;
		const offset = key === "l" ? 0 : Math.PI;
		const roll = g.stride / WALK_DEFAULTS.stride;
		const height = (p) => standingOf(l) - hipsY(p) - reach(p);
		const toesDown = (p) => {
			const q = wrap(p + offset);
			if (q >= .5 * Math.PI && q <= 1.1 * Math.PI) return Math.min(toesDownMax(l, height(p)), 75);
			return Math.min(roll * footRoll(q), toesDownMax(l, height(p)));
		};
		tracks[l.foot] = { rotation: keys((p) => footKey(l, side, leg(offset)(p), bend(offset)(p), toesDown(p))) };
	}
	return tracks;
}
/** A leg from two bones given by id, for a rig without roles. */
function legFrom(doc, thigh, shin) {
	const bone = (id) => {
		const n = doc.nodes.find((x) => x.id === id);
		return n?.type === "bone" ? n : void 0;
	};
	return {
		thigh,
		shin,
		thighLength: bone(thigh)?.length ?? 0,
		shinLength: bone(shin)?.length ?? 0,
		footLength: 0,
		shinRest: bone(shin)?.rotation ?? 0,
		footRest: 0
	};
}
/** The walk bones of a document: by role, then the ids given, then the Skeleton template's. Null when one is missing. */
function bonesFor(doc, given) {
	const bones = {
		...walkBonesOf(doc) ?? WALK_BONES,
		...given
	};
	const ids = new Set(doc.nodes.map((n) => n.id));
	return Object.values(bones).every((id) => ids.has(id)) ? bones : null;
}
/**
* Fills a clip with a walk for a character that faces right (or, with `facing: 'left'`, left): the thighs swing
* against each other, the knees bend late in the step and through the swing, the arms swing against the legs, the feet
* roll from heel to toe, and the body stays on the ground. The values are added to each bone's rest turn, so the rest
* pose is the standing pose the walk starts from. It replaces the tracks of these bones in the clip and leaves the rest
* (a head turn, a tail, pictures) as they are. Null when the document lacks one of the bones.
*/
function generateWalk(doc, options = {}) {
	const bones = bonesFor(doc, options.bones);
	const length = options.length ?? WALK_DEFAULTS.length;
	if (!bones || !(length >= 100 && length <= 6e4)) return null;
	const arms = options.arms ?? WALK_DEFAULTS.arms;
	const tracks = gait(doc, bones, {
		length,
		stride: options.stride ?? WALK_DEFAULTS.stride,
		knee: options.knee ?? WALK_DEFAULTS.knee,
		kneeFrom: .6 * Math.PI,
		arms,
		forearmRest: .3 * arms,
		forearmSwing: .6 * arms,
		bounce: options.bounce ?? WALK_DEFAULTS.bounce,
		air: 0,
		lean: 0,
		side: options.facing === "left" ? -1 : 1,
		steps: 16
	});
	Object.assign(tracks, mergeTracks(tracks, twistTracks(doc, options.facing === "left" ? -1 : 1, options.twist ?? WALK_DEFAULTS.twist, (f) => cycle(length, f, 16), Math.cos)));
	const leaned = leanHead(doc, tracks, options.facing === "left" ? -1 : 1, options.head ?? WALK_DEFAULTS.head, (f) => cycle(length, f, 16));
	const leg = legOf(doc, "l");
	const stride = (options.stride ?? WALK_DEFAULTS.stride) * Math.PI / 180;
	const speed = leg ? 2 * (leg.thighLength + leg.shinLength) * Math.sin(stride) * boneStageScale(doc, leg.thigh) * 1e3 / (length / 2) : void 0;
	return writeClip(doc, options.clip ?? "walk", leaned, {
		length,
		loop: "loop",
		...speed !== void 0 ? { speed } : {}
	});
}
//#endregion
//#region ../animation/src/idle.ts
var IDLE_DEFAULTS = {
	length: 2400,
	breath: 2,
	sway: 3
};
/**
* Fills a clip with an idle: a breath. Breathing out the body sinks a little, the knees giving just enough that the
* feet stay planted, the chest tips forward a touch while the head stays level, and the arms sway after it. It needs
* the legs and arms the walk needs; the spine, neck and head move when the rig has them.
*/
function generateIdle(doc, options = {}) {
	const bones = walkBonesOf(doc);
	const legs = {
		l: legOf(doc, "l"),
		r: legOf(doc, "r")
	};
	const length = options.length ?? IDLE_DEFAULTS.length;
	if (!bones || !legs.l || !legs.r || !(length >= 100 && length <= 6e4)) return null;
	const breath = options.breath ?? IDLE_DEFAULTS.breath;
	const sway = options.sway ?? IDLE_DEFAULTS.sway;
	const side = options.facing === "left" ? -1 : 1;
	const out = (p) => (1 - Math.cos(p)) / 2;
	const sink = (p) => breath * out(p);
	const tracks = {
		[bones.hips]: { y: cycle(length, sink) },
		[bones.armL]: { rotation: cycle(length, (p) => side * sway * Math.sin(p - Math.PI / 4)) },
		[bones.armR]: { rotation: cycle(length, (p) => side * sway * Math.sin(p - Math.PI / 3)) },
		[bones.forearmL]: { rotation: cycle(length, (p) => side * -sway * (.5 + .5 * out(p - 1))) },
		[bones.forearmR]: { rotation: cycle(length, (p) => side * -sway * (.5 + .5 * out(p - 1.2))) }
	};
	for (const leg of [legs.l, legs.r]) {
		const bent = (p) => crouchOf(leg, standingOf(leg) - sink(p));
		tracks[leg.thigh] = { rotation: cycle(length, (p) => side * -bent(p).thigh) };
		tracks[leg.shin] = { rotation: cycle(length, (p) => side * bent(p).knee) };
		if (leg.foot) tracks[leg.foot] = { rotation: cycle(length, (p) => footKey(leg, side, side * -bent(p).thigh, side * bent(p).knee, 0)) };
	}
	const spine = boneOf(doc, "spine");
	const neck = boneOf(doc, "neck");
	const tip = (p) => side * breath * .6 * out(p);
	if (spine) tracks[spine.id] = { rotation: cycle(length, tip) };
	if (spine && neck) tracks[neck.id] = { rotation: cycle(length, (p) => -tip(p)) };
	return writeClip(doc, options.clip ?? "idle", tracks, {
		length,
		loop: "loop"
	});
}
//#endregion
//#region ../animation/src/run.ts
var RUN_DEFAULTS = {
	length: 640,
	stride: 38,
	knee: 125,
	arms: 35,
	lean: 16,
	air: 14,
	flight: 40,
	reach: 70,
	pushOff: 115,
	twist: 5,
	head: 0
};
/**
* The thigh and knee (radians; the thigh's turn forward from straight down, the knee's bend) that put the ankle `x`
* in front of the hip and `depth` below it, the knee forward. Out of reach, the leg points at it, straight.
*/
function solve(leg, x, depth) {
	const lt = leg.thighLength;
	const ls = leg.shinLength;
	const d = Math.min(Math.max(Math.hypot(x, depth), Math.abs(lt - ls) + .01), lt + ls - .001);
	const inner = Math.acos(Math.min(1, Math.max(-1, (lt * lt + ls * ls - d * d) / (2 * lt * ls))));
	const atHip = Math.acos(Math.min(1, Math.max(-1, (lt * lt + d * d - ls * ls) / (2 * lt * d))));
	return {
		thigh: Math.atan2(x, depth) + atHip,
		knee: Math.PI - inner
	};
}
var ease = (k) => k * k * (3 - 2 * k);
/**
* Fills a clip with a run, after the run in Williams' The Animator's Survival Kit: contact, the down (the standing knee
* takes the weight), passing, the up, and a moment with both feet off the ground between steps.
*
* On the ground the foot is planted: it moves back under the body at an even speed (the speed the game moves the
* character), the hip dips in the down, and the thigh and knee are solved to reach it, so the knee bends as it
* should; near the end the heel peels off the toe. In the swing the heel comes up toward the backside, the knee drives
* forward and high, and the leg reaches for the next contact. The arms pump bent, the body leans forward. A foot never
* goes through the ground. It needs the legs and arms the walk needs (and feet, for the toes).
*/
function generateRun(doc, options = {}) {
	const bones = walkBonesOf(doc);
	const l = legOf(doc, "l");
	const r = legOf(doc, "r");
	const length = options.length ?? RUN_DEFAULTS.length;
	if (!bones || !l || !r || !(length >= 100 && length <= 6e4)) return null;
	const side = options.facing === "left" ? -1 : 1;
	const stride = (options.stride ?? RUN_DEFAULTS.stride) * RAD;
	const knee = (options.knee ?? RUN_DEFAULTS.knee) * RAD;
	const arms = options.arms ?? RUN_DEFAULTS.arms;
	const lean = options.lean ?? RUN_DEFAULTS.lean;
	/**
	* Lean from the ankle (default): the hips tilt with the body, so pelvis, chest and head make one line ahead of the
	* feet; the thighs turn back by as much, so the legs reach the ground as they would, and the feet are planted a
	* little further behind. From the waist: only the spine bends (a high lean then looks hunched).
	*/
	const fromAnkle = (options.leanFrom ?? "ankle") === "ankle" && lean !== 0;
	const tilt = fromAnkle ? lean * RAD : 0;
	/** Where each thigh starts, from the hip joint, at rest, and how far the tilt moves it (forward and down, in px). */
	const restPose = samplePose(doc, { time: 0 });
	const startOf = (id) => applyToPoint(poseOf(restPose, id).matrix, 0, 0);
	const tiltShift = (leg) => {
		if (!tilt) return [0, 0];
		const [hx, hy] = startOf(bones.hips);
		const [tx, ty] = startOf(leg.thigh);
		const ax = tx - hx;
		const ay = ty - hy;
		const a = side * tilt;
		const nx = ax * Math.cos(a) - ay * Math.sin(a);
		const ny = ax * Math.sin(a) + ay * Math.cos(a);
		return [side * (nx - ax), ny - ay];
	};
	const shifts = new Map([l, r].map((leg) => [leg, tiltShift(leg)]));
	const air = options.air ?? RUN_DEFAULTS.air;
	/** How much of a leg's cycle its foot is on the ground: a step (pi) less the leap, when both feet are up. */
	const flight = Math.min(.7, Math.max(.05, (options.flight ?? RUN_DEFAULTS.flight) / 100));
	const STANCE = Math.PI * (1 - flight);
	const full = l.thighLength + l.shinLength;
	const reach = full * Math.sin(stride);
	const behind = fromAnkle ? full * Math.sin(tilt) * .35 : 0;
	const landX = Math.min(100, Math.max(0, options.reach ?? RUN_DEFAULTS.reach)) / 100 * reach - behind;
	const leaveX = -(Math.min(200, Math.max(50, options.pushOff ?? RUN_DEFAULTS.pushOff)) / 100) * reach - behind;
	/** How high the ankle is off the ground on its own (the heel peeling off the planted toe, late on the ground). */
	const heel = (leg, q) => q < .55 * STANCE ? 0 : leg.footLength * .85 * ease(Math.min(1, (q - .55 * STANCE) / (.45 * STANCE)));
	/** The ankle in front of the hip while the foot is down: from landX back to leaveX, evenly. */
	const plantedX = (q) => landX + (leaveX - landX) * q / STANCE;
	/**
	* How far the hip is from the ankle while the foot is down, as a share of the leg: almost straight to land, giving
	* most in the down, straightening through the push, fully straight as the toe leaves.
	*/
	const span = (q) => full * through([
		[0, .995],
		[.3 * STANCE, .84],
		[.75 * STANCE, .97],
		[STANCE, .998]
	], q);
	/** How high the hip is over the ground with a foot down. */
	const hipOnGround = (q) => Math.sqrt(Math.max(0, span(q) ** 2 - plantedX(q) ** 2)) + heel(l, q);
	/** The hip's height over the ground at phase `p` (period pi: one step). Between steps it is thrown, by `air`. */
	const hip = (p) => {
		const u = wrap(p) % Math.PI;
		if (u < STANCE) return hipOnGround(u);
		const k = (u - STANCE) / (Math.PI - STANCE);
		return hipOnGround(STANCE) + (hipOnGround(0) - hipOnGround(STANCE)) * ease(k) + air * 4 * k * (1 - k);
	};
	/** A leg at phase `p` (`offset` 0 for the left, pi for the right): thigh and knee in radians, and the toes. */
	const legAt = (leg, offset, p) => {
		const q = wrap(p + offset);
		const [sx, sy] = shifts.get(leg) ?? [0, 0];
		const planted = (qq, pp) => solve(leg, plantedX(qq) - sx, hip(pp) - heel(leg, qq) - sy);
		if (q < STANCE) return {
			...planted(q, p),
			toes: Math.asin(Math.min(1, heel(leg, q) / (leg.footLength || 1))) / RAD
		};
		const k = (q - STANCE) / (2 * Math.PI - STANCE);
		const from = planted(STANCE, p - (q - STANCE));
		const to = planted(0, p + (2 * Math.PI - q));
		const drive = Math.min(85 * RAD, Math.max(35 * RAD, stride * 1.7));
		const thigh = through([
			[0, from.thigh],
			[.14, from.thigh * 1.12],
			[.34, from.thigh * .15],
			[.58, drive],
			[.74, Math.max(drive * .85, to.thigh)],
			[1, to.thigh]
		], k);
		const bend = through([
			[0, from.knee],
			[.14, from.knee + 12 * RAD],
			[.34, knee],
			[.58, knee * .85],
			[.74, 18 * RAD],
			[1, to.knee]
		], k);
		return {
			thigh,
			knee: bend,
			toes: (bend - thigh) / RAD + through([
				[0, 15],
				[.14, 22],
				[.34, 25],
				[.58, 5],
				[.85, -5],
				[1, 0]
			], k)
		};
	};
	const keys = (f) => cycle(length, f, 40);
	const tracks = { [bones.hips]: {
		y: keys((p) => standingOf(l) - hip(p)),
		...tilt ? { rotation: keys(() => side * tilt / RAD) } : {}
	} };
	for (const [leg, offset] of [[l, 0], [r, Math.PI]]) {
		const thigh = (p) => side * -legAt(leg, offset, p).thigh / RAD;
		const kneeKey = (p) => side * legAt(leg, offset, p).knee / RAD;
		tracks[leg.thigh] = { rotation: keys((p) => thigh(p) - side * tilt / RAD) };
		tracks[leg.shin] = { rotation: keys(kneeKey) };
		if (leg.foot) {
			const height = (p) => hip(p) - (shifts.get(leg)?.[1] ?? 0) - reachOf(leg, thigh(p), kneeKey(p)) - (standingOf(leg) - standingOf(l));
			tracks[leg.foot] = { rotation: keys((p) => footKey(leg, side, thigh(p), kneeKey(p), Math.min(legAt(leg, offset, p).toes, toesDownMax(leg, height(p))))) };
		}
	}
	const forward = (p) => legAt(l, 0, p).thigh;
	const samples = Array.from({ length: 96 }, (_, i) => forward(2 * Math.PI * i / 96));
	const most = Math.max(...samples);
	const least = Math.min(...samples);
	/** How far back the left arm is at phase `p`, -1 to 1 (the right arm is half a cycle later). */
	const evenBack = (p) => most > least ? 2 * (forward(p) - least) / (most - least) - 1 : Math.cos(p);
	const armBack = (p) => {
		const a = evenBack(p);
		return a < 0 ? -(Math.abs(a) ** .4) : a;
	};
	const LAG = Math.PI / 3;
	tracks[bones.armL] = { rotation: keys((p) => side * arms * armBack(p)) };
	tracks[bones.armR] = { rotation: keys((p) => side * arms * armBack(p + Math.PI)) };
	const loose = Math.min(1, Math.max(0, (arms - 30) / 40));
	const bentFront = 85;
	const bentBack = bentFront - 65 * loose;
	const elbow = (offset) => (p) => {
		const back = Math.max(0, armBack(p + offset - LAG));
		return side * -(bentFront + (bentBack - bentFront) * back);
	};
	tracks[bones.forearmL] = { rotation: keys(elbow(0)) };
	tracks[bones.forearmR] = { rotation: keys(elbow(Math.PI)) };
	const spine = boneOf(doc, "spine");
	const neck = boneOf(doc, "neck");
	if (spine && lean && !fromAnkle) tracks[spine.id] = { rotation: keys(() => side * lean) };
	if (spine && fromAnkle) tracks[spine.id] = { rotation: keys(() => 0) };
	if (spine && neck && lean) tracks[neck.id] = { rotation: keys(() => side * -lean * .8) };
	const leaned = leanHead(doc, mergeTracks(tracks, twistTracks(doc, side, options.twist ?? RUN_DEFAULTS.twist, keys, armBack)), side, options.head ?? RUN_DEFAULTS.head, keys);
	const ground = STANCE * (length / (2 * Math.PI));
	const speed = (landX - leaveX) * boneStageScale(doc, l.thigh) * 1e3 / ground;
	return writeClip(doc, options.clip ?? "run", leaned, {
		length,
		loop: "loop",
		speed
	});
}
//#endregion
//#region ../animation/src/physics.ts
/**
* How the character moves in the world (`physics` on the document): gravity and jump height, and the sums a jump
* needs. Under constant gravity a body thrown up at speed v rises to v^2 / 2g and comes back after 2v / g, so the time in
* the air follows from the height: higher jumps take longer, but not in proportion.
*/
/** Sets gravity and/or jump height (`undefined` for a field leaves it; the default value takes it away). */
function setPhysics(doc, patch) {
	const next = { ...doc.physics };
	if (patch.gravity !== void 0) {
		if (!(patch.gravity >= 1 && patch.gravity <= 1e5)) return null;
		next.gravity = Math.round(patch.gravity);
	}
	if (patch.jump !== void 0) {
		if (!(patch.jump >= 0 && patch.jump <= 1e5)) return null;
		next.jump = Math.round(patch.jump * 10) / 10;
	}
	if (next.gravity === doc.physics?.gravity && next.jump === doc.physics?.jump) return null;
	return {
		...doc,
		physics: next
	};
}
/** The speed (pixels per second, upward) that reaches `height` under `gravity`. */
var launchSpeed = (gravity, height) => Math.sqrt(2 * gravity * Math.max(0, height));
/** How long a jump of `height` is in the air under `gravity`, in ms (up and back down). */
var airTime = (gravity, height) => gravity > 0 ? 2e3 * launchSpeed(gravity, height) / gravity : 0;
/** How high above the ground a body thrown up to `height` is, `t` ms after it left (0 once it is back down). */
function heightAt(gravity, height, t) {
	const s = t / 1e3;
	const v = launchSpeed(gravity, height);
	return Math.max(0, v * s - gravity * s * s / 2);
}
//#endregion
//#region ../animation/src/jump.ts
var JUMP_DEFAULTS = { crouch: 16 };
/** How long each part on the ground takes, in ms: down into the crouch, the push, the landing, standing up again. */
var MS = {
	crouch: 260,
	push: 90,
	absorb: 110,
	settle: 220,
	rise: 220,
	fall: 260
};
/** How far the toes point down as the foot pushes off, in degrees. */
var PUSH_TOES = 50;
/**
* The poses. `onToes` is how far the body goes up as it rises onto its toes to push off (the heel lifts with the foot
* pointed, the toes still on the ground: a foot's length times the sine of `PUSH_TOES`); it stays up in the air, the
* legs reaching, and comes down as the heels do on landing. Without it the push was flat-footed, the toes kept out of
* the ground by keeping the foot level.
*/
function poses(crouch, onToes) {
	const lean = (sink) => crouch > 0 ? 20 * sink / crouch : 0;
	return {
		stand: {
			sink: 0,
			tuck: 0,
			arms: 0,
			elbow: 0,
			toes: 0,
			lean: 0
		},
		crouch: {
			sink: crouch,
			tuck: 0,
			arms: 55,
			elbow: 15,
			toes: 0,
			lean: lean(crouch)
		},
		takeoff: {
			sink: -onToes,
			tuck: 0,
			arms: -140,
			elbow: 10,
			toes: PUSH_TOES,
			lean: 4
		},
		rise: {
			sink: -onToes,
			tuck: .7,
			arms: -115,
			elbow: 15,
			toes: 55,
			lean: 0
		},
		top: {
			sink: -onToes,
			tuck: 1,
			arms: -100,
			elbow: 20,
			toes: 45,
			lean: 0
		},
		fall: {
			sink: -onToes * .6,
			tuck: .25,
			arms: -55,
			elbow: 25,
			toes: 35,
			lean: 2
		},
		contact: {
			sink: 0,
			tuck: 0,
			arms: -35,
			elbow: 30,
			toes: 0,
			lean: 6
		},
		absorbed: {
			sink: crouch * .8,
			tuck: 0,
			arms: -20,
			elbow: 30,
			toes: 0,
			lean: lean(crouch * .8)
		}
	};
}
/** The tracks of one clip: poses at moments (ms), eased between, and the body risen by `lift(ms)` (0: on the ground). */
function tracksOf(doc, bones, legs, side, length, moments, lift) {
	const at = (key, ms) => through(moments.map(([t, p]) => [t, p[key]]), ms);
	const steps = Math.max(8, Math.round(length / 30));
	const track = (f) => once(length, (u) => f(u * length), steps);
	const legTurns = (leg, ms) => {
		const bent = crouchOf(leg, standingOf(leg) - at("sink", ms));
		const tuck = at("tuck", ms);
		return {
			thigh: side * -(bent.thigh + 30 * tuck),
			knee: side * (bent.knee + 60 * tuck)
		};
	};
	const tracks = {};
	const root = boneOf(doc, "root");
	if (root && root.id !== bones.hips) {
		tracks[bones.hips] = { y: track((ms) => at("sink", ms)) };
		tracks[root.id] = { y: track((ms) => -lift(ms)) };
	} else tracks[bones.hips] = { y: track((ms) => at("sink", ms) - lift(ms)) };
	for (const leg of legs) {
		tracks[leg.thigh] = { rotation: track((ms) => legTurns(leg, ms).thigh) };
		tracks[leg.shin] = { rotation: track((ms) => legTurns(leg, ms).knee) };
		if (!leg.foot) continue;
		const height = (ms) => {
			const { thigh, knee } = legTurns(leg, ms);
			return standingOf(leg) - at("sink", ms) + lift(ms) - reachOf(leg, thigh, knee);
		};
		tracks[leg.foot] = { rotation: track((ms) => {
			const { thigh, knee } = legTurns(leg, ms);
			return footKey(leg, side, thigh, knee, Math.min(at("toes", ms), Math.max(0, toesDownMax(leg, height(ms)) - 2)));
		}) };
	}
	const arms = (ms) => side * at("arms", ms);
	const elbow = (ms) => side * -at("elbow", ms);
	tracks[bones.armL] = { rotation: track(arms) };
	tracks[bones.armR] = { rotation: track(arms) };
	tracks[bones.forearmL] = { rotation: track(elbow) };
	tracks[bones.forearmR] = { rotation: track(elbow) };
	const spine = boneOf(doc, "spine");
	if (spine) tracks[spine.id] = { rotation: track((ms) => side * at("lean", ms)) };
	return tracks;
}
var NO_LIFT = (_ms) => 0;
/**
* Fills a jump. The body crouches (knees bent, feet planted, arms back, leaning in), straightens and pushes off the toes
* with the arms swinging up, rises with the legs tucking, reaches down with the legs as it falls, lands with the knees
* taking the weight, and stands. How long it is in the air follows from the height and gravity, and the body rises
* and falls on gravity's curve. See `mode` for who moves the body. Every clip ends as its next begins, and the feet
* never go through the ground. It needs the legs and arms the walk needs.
*/
function generateJump(doc, options = {}) {
	const bones = walkBonesOf(doc);
	const l = legOf(doc, "l");
	const r = legOf(doc, "r");
	if (!bones || !l || !r) return null;
	const mode = options.mode ?? (doc.profile === "sprite" ? "inPlace" : "arc");
	const height = Math.max(0, options.height ?? doc.physics?.jump ?? 60);
	const gravity = options.gravity ?? gravityOf(doc);
	const crouch = options.crouch ?? JUMP_DEFAULTS.crouch;
	const side = options.facing === "left" ? -1 : 1;
	const air = airTime(gravity, height);
	const P = poses(crouch, Math.max(l.footLength, r.footLength) * Math.sin(PUSH_TOES * Math.PI / 180));
	const make = (length, moments, lift = NO_LIFT) => tracksOf(doc, bones, [l, r], side, length, moments, lift);
	if (mode === "arc") {
		const takeoff = MS.crouch + MS.push;
		const land = takeoff + air;
		const length = Math.round(land + MS.absorb + MS.settle);
		const lift = (ms) => ms > takeoff && ms < land ? heightAt(gravity, height, ms - takeoff) : 0;
		const tracks = make(length, [
			[0, P.stand],
			[MS.crouch, P.crouch],
			[takeoff, P.takeoff],
			[takeoff + air * .3, P.rise],
			[takeoff + air * .5, P.top],
			[takeoff + air * .85, P.fall],
			[land, P.contact],
			[land + MS.absorb, P.absorbed],
			[length, P.stand]
		], lift);
		return writeClip(setPhysics(doc, {
			jump: height,
			gravity
		}) ?? doc, "jump", tracks, {
			length,
			loop: "once",
			forceLoop: true,
			markers: [{
				t: Math.round(takeoff),
				name: "takeoff"
			}, {
				t: Math.round(land),
				name: "land"
			}],
			next: "idle"
		});
	}
	let next = setPhysics(doc, {
		jump: height,
		gravity
	}) ?? doc;
	const landLength = MS.absorb + MS.settle;
	next = writeClip(next, "land", make(landLength, [
		[0, P.contact],
		[MS.absorb, P.absorbed],
		[landLength, P.stand]
	]), {
		length: landLength,
		loop: "once",
		forceLoop: true,
		next: "idle",
		state: true
	});
	next = writeClip(next, "fall", make(MS.fall, [[0, P.top], [MS.fall, P.fall]]), {
		length: MS.fall,
		loop: "once",
		forceLoop: true,
		blend: 120,
		state: true
	});
	next = writeClip(next, "rise", make(MS.rise, [[0, P.takeoff], [MS.rise, P.rise]]), {
		length: MS.rise,
		loop: "once",
		forceLoop: true,
		state: true
	});
	const jumpLength = MS.crouch + MS.push;
	return writeClip(next, "jump", make(jumpLength, [
		[0, P.stand],
		[MS.crouch, P.crouch],
		[jumpLength, P.takeoff]
	]), {
		length: jumpLength,
		loop: "once",
		forceLoop: true,
		markers: [{
			t: jumpLength,
			name: "takeoff"
		}],
		next: "rise",
		state: true
	});
}
//#endregion
//#region ../animation/src/jumpPlay.ts
/** The jump `ms` after it started, or null when the animation lacks one of the four states. */
function jumpAt(doc, ms) {
	const state = (id) => doc.states?.find((s) => s.id === id);
	const clipOf = (id) => doc.clips?.find((c) => c.id === state(id)?.clip);
	const jump = clipOf("jump");
	const land = clipOf("land");
	if (!jump || !land || !state("rise") || !state("fall")) return null;
	const takeoff = jump.markers?.find((m) => m.name === "takeoff")?.t ?? jump.length;
	const air = airTime(gravityOf(doc), jumpHeightOf(doc));
	const top = takeoff + air / 2;
	const down = takeoff + air;
	const base = {
		takeoff,
		land: down
	};
	const lift = ms > takeoff && ms < down ? heightAt(gravityOf(doc), jumpHeightOf(doc), ms - takeoff) : 0;
	if (ms < takeoff) return {
		...base,
		play: {
			state: "jump",
			time: ms
		},
		lift: 0,
		done: false
	};
	if (ms < top) return {
		...base,
		play: {
			state: "rise",
			time: ms - takeoff
		},
		lift,
		done: false
	};
	if (ms < down) return {
		...base,
		play: {
			state: "fall",
			time: ms - top,
			previous: {
				state: "rise",
				time: top - takeoff
			}
		},
		lift,
		done: false
	};
	if (ms < down + land.length) return {
		...base,
		play: {
			state: "land",
			time: ms - down
		},
		lift: 0,
		done: false
	};
	const after = state("land").next;
	return {
		...base,
		play: after ? {
			state: after,
			time: ms - down - land.length,
			previous: {
				state: "land",
				time: land.length
			}
		} : {
			state: "land",
			time: land.length
		},
		lift: 0,
		done: true
	};
}
//#endregion
//#region ../animation/src/behaviors.ts
/**
* Generators for any layer (plan 035): they put behaviors on it rather than keys, so the motion runs in every clip and
* state and can follow a parameter the game sets (wind, distance). Each replaces a behavior of the same kind on the
* layer, and adds the parameter it listens to when the animation lacks it. Also the edits the inspector makes to a
* layer's behaviors.
*/
var MAX_BEHAVIORS = 8;
/** Puts `behavior` on a node, in place of one of the same kind. Null when the node is missing or full. */
function withBehavior(doc, id, behavior) {
	const node = doc.nodes.find((n) => n.id === id);
	if (!node) return null;
	const others = (node.behaviors ?? []).filter((b) => b.type !== behavior.type);
	if (others.length >= MAX_BEHAVIORS) return null;
	return {
		...doc,
		nodes: doc.nodes.map((n) => n.id === id ? {
			...n,
			behaviors: [...others, behavior]
		} : n)
	};
}
/** Adds a parameter the game sets, unless the animation has one of that name. */
function ensureParam(doc, param) {
	if (doc.params?.some((p) => p.id === param.id)) return doc;
	return {
		...doc,
		params: [...doc.params ?? [], param]
	};
}
var SWAY_DEFAULTS = {
	amount: 6,
	period: 1800,
	lag: .5,
	grow: .3,
	push: 8
};
/**
* The links of a sway chain: the chosen layer and everything of its kind under it, each with how many links it is
* below the top. Null when there is no such layer.
*/
function swayLinks(doc, id) {
	const top = doc.nodes.find((n) => n.id === id);
	if (!top) return null;
	const links = new Set(withDescendants(doc, id).filter((n) => doc.nodes.find((x) => x.id === n)?.type === top.type));
	const depth = (n) => {
		let d = 0;
		for (let at = n.parent; at !== void 0 && at !== id; at = doc.nodes.find((x) => x.id === at)?.parent) if (links.has(at)) d++;
		return n.id === id ? 0 : d + 1;
	};
	return doc.nodes.filter((n) => links.has(n.id)).map((node) => ({
		node,
		depth: depth(node)
	}));
}
/**
* Sways a chain: the chosen layer and everything of its kind under it (a bone's bones, a group's groups), each later and
* further than the one above, as a ball chain, a cloth strip or a tail hangs (ghost-descent's sway chain). Pictures in
* the links ride along with them.
*/
function addSwayChain(doc, id, options = {}) {
	const chain = swayLinks(doc, id);
	if (!chain) return null;
	const amount = options.amount ?? SWAY_DEFAULTS.amount;
	const grow = options.grow ?? SWAY_DEFAULTS.grow;
	const links = new Set(chain.map((l) => l.node.id));
	const depth = (n) => chain.find((l) => l.node.id === n.id)?.depth ?? 0;
	let next = options.wind ? ensureParam(doc, {
		id: "wind",
		default: 1,
		min: -3,
		max: 3
	}) : doc;
	for (const n of doc.nodes.filter((x) => links.has(x.id))) next = next && withBehavior(next, n.id, {
		type: "sway",
		amount: Math.round(amount * (1 + grow * depth(n)) * 100) / 100,
		period: options.period ?? SWAY_DEFAULTS.period,
		lag: options.lag ?? SWAY_DEFAULTS.lag,
		...options.wind ? {
			amountParam: "wind",
			push: Math.round((options.push ?? SWAY_DEFAULTS.push) * (1 + grow * depth(n)) * 100) / 100
		} : {}
	});
	return next;
}
var FLOAT_DEFAULTS = {
	amount: 6,
	period: 2600,
	tilt: 1.5
};
/** A hover: rises and sinks, nosing up a little before it climbs (ghost-descent's floating carriage). */
function addFloat(doc, id, options = {}) {
	return withBehavior(doc, id, {
		type: "bob",
		amount: options.amount ?? FLOAT_DEFAULTS.amount,
		period: options.period ?? FLOAT_DEFAULTS.period,
		tilt: options.tilt ?? FLOAT_DEFAULTS.tilt
	});
}
var SPIN_DEFAULTS = {
	rate: 90,
	radius: 20
};
/**
* Turns round: steadily, or as a wheel that rolls along the ground, so it turns exactly as far as the `distance`
* parameter (set by the game as the carriage moves) says, and never skids.
*/
function addSpin(doc, id, options = {}) {
	const node = doc.nodes.find((n) => n.id === id);
	if (!node) return null;
	if (options.by !== "distance") return withBehavior(doc, id, {
		type: "spin",
		rate: options.rate ?? SPIN_DEFAULTS.rate
	});
	const radius = options.radius ?? (node.size ? node.size[0] / 2 : SPIN_DEFAULTS.radius);
	if (!(radius > 0)) return null;
	const rate = Math.round(180 / (Math.PI * radius) * 1e4) / 1e4;
	return withBehavior(ensureParam(doc, {
		id: "distance",
		default: 0,
		min: -1e5,
		max: 1e5
	}), id, {
		type: "spin",
		rate,
		param: "distance"
	});
}
var FLICKER_DEFAULTS = {
	amount: .25,
	period: 180
};
/** A flame's flicker or a steady glow's pulse, on the opacity or the size (ghost-descent's lamps). */
function addFlicker(doc, id, options = {}) {
	return withBehavior(doc, id, {
		type: "flicker",
		amount: Math.min(1, Math.max(0, options.amount ?? FLICKER_DEFAULTS.amount)),
		period: options.period ?? FLICKER_DEFAULTS.period,
		...options.noise ?? true ? { noise: true } : {},
		...options.target && options.target !== "opacity" ? { target: options.target } : {}
	});
}
var SCROLL_DEFAULTS = {
	speedX: -40,
	speedY: 0,
	share: -.5
};
/** The axes a scroll moving this way repeats along: across, up and down, both for a slant, none when it is still. */
function scrollTile(speedX, speedY) {
	const x = Math.abs(speedX) > 1e-9;
	const y = Math.abs(speedY) > 1e-9;
	return x && y ? "both" : x ? "x" : y ? "y" : void 0;
}
/**
* A scroll's speed and direction from its two speeds: how fast, and which way in degrees (0 is right, 90 up, 180 left,
* 270 down, as on a compass rose drawn on the screen). A still one points right.
*/
function scrollPolar(speedX, speedY) {
	const speed = Math.hypot(speedX, speedY);
	const direction = speed ? Math.atan2(-speedY, speedX) * 180 / Math.PI : 0;
	const round = (n, k) => Math.round(n * k) / k || 0;
	return {
		speed: round(speed, 1e4),
		direction: round((direction % 360 + 360) % 360, 100)
	};
}
/** The two speeds of a scroll going `speed` toward `direction` degrees (0 right, 90 up), rounded. */
function scrollVector(speed, direction) {
	const a = direction * Math.PI / 180;
	const round = (n) => Math.round(n * 1e4) / 1e4 || 0;
	return {
		speedX: round(speed * Math.cos(a)),
		speedY: round(-speed * Math.sin(a))
	};
}
/**
* Slides a layer and, for a picture, repeats it edge to edge so it never runs out: clouds, water, an endless
* background. Steadily, or following the `distance` parameter (a background that keeps pace with a walk).
*/
function addScroll(doc, id, options = {}) {
	const distance = options.by === "distance";
	const speedX = options.speedX ?? (distance ? SCROLL_DEFAULTS.share : SCROLL_DEFAULTS.speedX);
	const speedY = options.speedY ?? SCROLL_DEFAULTS.speedY;
	const asked = options.tile ?? "auto";
	const tile = asked === "auto" ? scrollTile(speedX, speedY) ?? "none" : asked;
	return withBehavior(distance ? ensureParam(doc, {
		id: "distance",
		default: 0,
		min: -1e5,
		max: 1e5
	}) : doc, id, {
		type: "scroll",
		speedX,
		speedY,
		...tile !== "none" ? { tile } : {},
		...distance ? { param: "distance" } : {}
	});
}
var PARALLAX_DEFAULTS = { back: .2 };
/**
* The pictures Parallax scrolls, furthest back first (the order they are drawn in), each with its share of the full
* speed: the furthest at `back`, the front one at 1, the ones between evenly spaced. Which pictures: those in the group
* `id` (in groups inside it too); with a layer that is not a group, it and the pictures beside it (the same parent);
* with none, the pictures at the top level. A layer in `shares` keeps its own share. Empty when there is no picture.
*/
function parallaxLayers(doc, id, back = PARALLAX_DEFAULTS.back, shares = {}) {
	const chosen = id ? doc.nodes.find((n) => n.id === id) : void 0;
	if (id && !chosen) return [];
	const inGroup = chosen?.type === "group" ? new Set(withDescendants(doc, chosen.id)) : null;
	const parent = chosen && !inGroup ? chosen.parent : void 0;
	const pictures = hierarchyOf(doc).map((e) => e.node).filter((n) => (n.type === "image" || n.type === "sprite") && (inGroup ? n.id !== chosen.id && inGroup.has(n.id) : n.parent === parent));
	const last = pictures.length - 1;
	return pictures.map((n, i) => ({
		id: n.id,
		share: shares[n.id] ?? (last > 0 ? Math.round((back + (1 - back) * i / last) * 1e4) / 1e4 : 1)
	}));
}
/**
* Parallax: every picture `parallaxLayers` finds scrolls at its own share of one speed, the back ones slow and the
* front ones fast, so a few background layers read as depth. It writes a Scroll on each (in place of one it had), so
* making it again replaces them, and each can be changed later in the Inspector. Null when there is no picture.
*/
function addParallax(doc, id, options = {}) {
	const layers = parallaxLayers(doc, id, options.back, options.shares);
	if (!layers.length) return null;
	const distance = options.by === "distance";
	const speedX = options.speedX ?? (distance ? SCROLL_DEFAULTS.share : SCROLL_DEFAULTS.speedX);
	const speedY = options.speedY ?? SCROLL_DEFAULTS.speedY;
	const round = (n) => Math.round(n * 1e4) / 1e4 || 0;
	let next = doc;
	for (const layer of layers) next = next && addScroll(next, layer.id, {
		...options,
		speedX: round(speedX * layer.share),
		speedY: round(speedY * layer.share)
	});
	return next;
}
/** Changes a layer's behavior at `index` (the inspector). Null when there is none, or the result is not valid. */
function patchBehavior(doc, id, index, patch) {
	const node = doc.nodes.find((n) => n.id === id);
	const old = node?.behaviors?.[index];
	if (!node || !old) return null;
	const changed = {
		...old,
		...patch
	};
	for (const [key, value] of Object.entries(patch)) if (value === void 0) delete changed[key];
	const behaviors = node.behaviors.map((b, i) => i === index ? changed : b);
	return {
		...doc,
		nodes: doc.nodes.map((n) => n.id === id ? {
			...n,
			behaviors
		} : n)
	};
}
/**
* A scroll set to run steadily (`time`) or to follow the distance travelled (`distance`), keeping its direction and
* repeat. Its speed changes units (pixels a second, or pixels for each pixel travelled), so it starts again from that
* kind's default speed: 40 px/s, or half the distance. Following the distance adds the `distance` parameter when the
* animation has none. Null when the behavior at `index` is no scroll, or already runs that way.
*/
function setScrollPace(doc, id, index, pace) {
	const old = doc.nodes.find((n) => n.id === id)?.behaviors?.[index];
	if (old?.type !== "scroll" || old.param !== void 0 === (pace === "distance")) return null;
	const { direction } = scrollPolar(old.speedX, old.speedY);
	const speed = pace === "distance" ? Math.abs(SCROLL_DEFAULTS.share) : Math.abs(SCROLL_DEFAULTS.speedX);
	return patchBehavior(pace === "distance" ? ensureParam(doc, {
		id: "distance",
		default: 0,
		min: -1e5,
		max: 1e5
	}) : doc, id, index, {
		...scrollVector(speed, direction),
		param: pace === "distance" ? "distance" : void 0
	});
}
/** Whether anything in the animation follows the distance travelled (a scroll, a rolling wheel). */
function followsDistance(doc) {
	return doc.nodes.some((n) => n.behaviors?.some((b) => behaviorParam(b)?.id === "distance"));
}
var LIVE_SPRING_DEFAULTS = {
	stiffness: 3,
	damping: .3,
	gravity: 0,
	air: 10
};
/**
* A live Spring on a bone: it and the bones under it swing as it plays, from how they really move (a turn, the scene
* carrying it, the travel speed, the wind). Null on anything but a bone.
*/
function addSpring(doc, id, options = {}) {
	if (doc.nodes.find((n) => n.id === id)?.type !== "bone") return null;
	const next = options.wind ? ensureParam(doc, {
		id: "wind",
		default: 1,
		min: -3,
		max: 3
	}) : doc;
	const gravity = options.gravity ?? LIVE_SPRING_DEFAULTS.gravity;
	const air = options.air ?? LIVE_SPRING_DEFAULTS.air;
	return withBehavior(next, id, {
		type: "spring",
		stiffness: Math.min(50, Math.max(.05, options.stiffness ?? LIVE_SPRING_DEFAULTS.stiffness)),
		damping: Math.min(1, Math.max(0, options.damping ?? LIVE_SPRING_DEFAULTS.damping)),
		...gravity ? { gravity } : {},
		...air !== LIVE_SPRING_DEFAULTS.air ? { air } : {},
		...options.wind ? { param: "wind" } : {}
	});
}
/** Takes a layer's behavior at `index` away. */
function removeBehavior(doc, id, index) {
	const node = doc.nodes.find((n) => n.id === id);
	if (!node?.behaviors?.[index]) return null;
	const behaviors = node.behaviors.filter((_, i) => i !== index);
	return {
		...doc,
		nodes: doc.nodes.map((n) => {
			if (n.id !== id) return n;
			const { behaviors: _old, ...rest } = n;
			return behaviors.length ? {
				...rest,
				behaviors
			} : rest;
		})
	};
}
var WAVE_DEFAULTS = {
	amount: .08,
	period: 1400,
	waves: 1
};
/** A flag's or a cape's wave, on a meshed picture: still at the edge it is held by, growing toward the far end. */
function addWave(doc, id, options = {}) {
	const node = doc.nodes.find((n) => n.id === id);
	if (node?.type !== "image" && node?.type !== "sprite" || !node.mesh) return null;
	return withBehavior(options.wind ? ensureParam(doc, {
		id: "wind",
		default: 1,
		min: -3,
		max: 3
	}) : doc, id, {
		type: "wave",
		amount: Math.min(2, Math.max(0, options.amount ?? WAVE_DEFAULTS.amount)),
		period: options.period ?? WAVE_DEFAULTS.period,
		waves: options.waves ?? WAVE_DEFAULTS.waves,
		...options.pin && options.pin !== "left" ? { pin: options.pin } : {},
		...options.wind ? { amountParam: "wind" } : {}
	});
}
/**
* A sway chain written as rotation keys into one clip, instead of a behavior in every state: so a ponytail can sway
* gently in idle and hard in a run. The swing is the behavior's (each link later and further than the one above); the
* period is fitted so the clip holds a whole number of swings and loops cleanly. `push` leans the chain steadily. The
* keys add to what each link's rotation keys did in the clip; a sway behavior already on the links is taken off, so
* it does not sway twice. Wind cannot follow the game here (keys are fixed). Null without the clip or the layer.
*/
function bakeSwayChain(doc, clipId, id, options = {}) {
	const clip = doc.clips?.find((c) => c.id === clipId);
	const chain = swayLinks(doc, id);
	if (!clip || !chain) return null;
	const amount = options.amount ?? SWAY_DEFAULTS.amount;
	const grow = options.grow ?? SWAY_DEFAULTS.grow;
	const lag = options.lag ?? SWAY_DEFAULTS.lag;
	const push = options.push ?? 0;
	const swings = Math.max(1, Math.round(clip.length / Math.max(10, options.period ?? SWAY_DEFAULTS.period)));
	const period = clip.length / swings;
	const steps = Math.min(400, 16 * swings);
	const round = (n) => Math.round(n * 100) / 100 || 0;
	const tracks = { ...clip.tracks };
	for (const { node, depth } of chain) {
		const k = 1 + grow * depth;
		const own = clip.tracks[node.id]?.rotation;
		const keys = Array.from({ length: steps + 1 }, (_, i) => {
			const t = Math.round(clip.length * i / steps);
			const swing = amount * k * Math.sin(2 * Math.PI * t / period - lag * depth);
			return {
				t,
				value: round((sampleTrack(own, t) ?? 0) + swing + push * k)
			};
		});
		tracks[node.id] = {
			...tracks[node.id],
			rotation: keys
		};
	}
	const links = new Set(chain.map((l) => l.node.id));
	return {
		...doc,
		nodes: doc.nodes.map((n) => {
			if (!links.has(n.id) || !n.behaviors?.some((b) => b.type === "sway")) return n;
			const behaviors = n.behaviors.filter((b) => b.type !== "sway");
			const { behaviors: _old, ...rest } = n;
			return behaviors.length ? {
				...rest,
				behaviors
			} : rest;
		}),
		clips: doc.clips.map((c) => c.id === clipId ? {
			...c,
			tracks
		} : c)
	};
}
var TRAIL_DEFAULTS = {
	count: 4,
	gap: 40,
	opacity: .5,
	fade: .8
};
/**
* Afterimage: the layer and everything in it drawn again behind itself at a few earlier moments, each fainter (speed,
* a dash, an anime streak with Add and a tint). It shows only while the layer moves; its Trail keys say when it shows.
*/
function addTrail(doc, id, options = {}) {
	const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n));
	const fade = clamp(options.fade ?? TRAIL_DEFAULTS.fade, 0, 1);
	return withBehavior(doc, id, {
		type: "trail",
		count: clamp(Math.round(options.count ?? TRAIL_DEFAULTS.count), 1, 8),
		gap: clamp(options.gap ?? TRAIL_DEFAULTS.gap, 5, 2e3),
		opacity: clamp(options.opacity ?? TRAIL_DEFAULTS.opacity, 0, 1),
		...fade ? { fade } : {},
		...options.tint && /^#[0-9a-f]{6}$/i.test(options.tint) ? { tint: options.tint } : {},
		...options.blend && options.blend !== "normal" ? { blend: options.blend } : {}
	});
}
/** A Tilt-shift's band and blur, as shares of the animation's height where they depend on it. */
var TILT_SHIFT_DEFAULTS = {
	focus: .6,
	band: .2,
	blur: 6
};
/**
* Tilt-shift (plan 035, "Camera effects"): sharp in a band `band` pixels tall around `focus` pixels down, blurred
* beyond (up to `blur` pixels): a miniature look. On the camera (where Generate puts it) it is over the whole screen,
* measured down the frame; on another layer (as it was made before the camera), over that layer, down the animation.
* Left out: the band at 60% down, a fifth of the animation tall.
*/
function addTiltShift(doc, id, options = {}) {
	const h = doc.size.h;
	return withBehavior(doc, id, {
		type: "tiltShift",
		focus: Math.round(options.focus ?? h * TILT_SHIFT_DEFAULTS.focus),
		band: Math.max(0, Math.round(options.band ?? h * TILT_SHIFT_DEFAULTS.band)),
		blur: Math.min(100, Math.max(0, options.blur ?? TILT_SHIFT_DEFAULTS.blur))
	});
}
/**
* The animation with a camera, and the camera's name: its own, else a new one at its home, at the top (where the canvas
* was, so nothing moves on the screen). For the screen effects, which go on the camera.
*/
function withCamera(doc) {
	const camera = cameraOf(doc);
	if (camera) return {
		doc,
		id: camera.id
	};
	const id = uniqueNodeId(doc, "camera");
	const next = addNode(doc, newCamera(doc, id));
	return next ? {
		doc: next,
		id
	} : null;
}
/**
* Moves a layer's Tilt-shift and Bloom onto the camera (adding one at its home if there is none), with their Focus and
* Bloom keys in every clip, in place of any the camera has. They were made on a group holding the scene, in the
* animation's pixels; on the camera they are in the frame's, so the band, the blur and the spread are measured from the
* camera's frame at rest (its top and its zoom). Null when the layer has none, or the camera has no room for them.
*/
function moveScreenEffects(doc, from) {
	const node = doc.nodes.find((n) => n.id === from);
	const effects = node?.behaviors?.filter((b) => SCREEN_EFFECTS.has(b.type)) ?? [];
	if (!node || node.type === "camera" || !effects.length) return null;
	const made = withCamera(doc);
	if (!made) return null;
	const { id } = made;
	const camera = made.doc.nodes.find((n) => n.id === id);
	const zoom = Math.abs(camera.scale ?? 1) || 1;
	const top = (camera.y ?? 0) - doc.size.h / 2 * zoom;
	const moved = effects.map((b) => {
		if (b.type === "tiltShift") return {
			...b,
			focus: Math.round((b.focus - top) / zoom),
			band: Math.round(b.band / zoom),
			blur: Math.min(100, b.blur / zoom)
		};
		if (b.type === "bloom") return {
			...b,
			radius: Math.min(100, Math.max(1, b.radius / zoom))
		};
		return b;
	});
	const kept = (camera.behaviors ?? []).filter((b) => !moved.some((m) => m.type === b.type));
	if (kept.length + moved.length > MAX_BEHAVIORS) return null;
	const nodes = made.doc.nodes.map((n) => {
		if (n.id === id) return {
			...n,
			behaviors: [...kept, ...moved]
		};
		if (n.id !== from) return n;
		const rest = (n.behaviors ?? []).filter((b) => !SCREEN_EFFECTS.has(b.type));
		const { behaviors: _b, ...bare } = n;
		return rest.length ? {
			...bare,
			behaviors: rest
		} : bare;
	});
	const clips = made.doc.clips?.map((clip) => {
		const own = clip.tracks[from];
		if (!own || !own.focus && !own.bloom) return clip;
		const { focus, bloom, ...others } = own;
		const tracks = { ...clip.tracks };
		if (Object.keys(others).length) tracks[from] = others;
		else delete tracks[from];
		tracks[id] = {
			...tracks[id],
			...focus ? { focus: focus.map((k) => ({
				...k,
				value: k.value / zoom
			})) } : {},
			...bloom ? { bloom } : {}
		};
		return {
			...clip,
			tracks
		};
	});
	return {
		...made.doc,
		nodes,
		...clips ? { clips } : {}
	};
}
var BLOOM_DEFAULTS = {
	threshold: .7,
	strength: 1,
	radius: 8
};
/** Bloom: the bright parts of the layer and everything in it blurred and added back, so lights bleed into the dark. */
function addBloom(doc, id, options = {}) {
	const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n));
	return withBehavior(doc, id, {
		type: "bloom",
		threshold: clamp(options.threshold ?? BLOOM_DEFAULTS.threshold, 0, 1),
		strength: clamp(options.strength ?? BLOOM_DEFAULTS.strength, 0, 4),
		radius: clamp(options.radius ?? BLOOM_DEFAULTS.radius, 1, 100)
	});
}
var SHAKE_DEFAULTS = {
	amount: 6,
	turn: 2,
	rate: 18,
	decay: 400
};
/**
* Shake: the layer jolted about its place (`amount` px, `turn` degrees, `rate` jolts a second). With `decay` and a clip,
* an impact: its Shake keys in that clip go from full at the start down to nothing `decay` ms later (easing out), so it
* dies away; else it shakes all the time.
*/
function addShake(doc, id, options = {}) {
	const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n));
	const turn = clamp(options.turn ?? SHAKE_DEFAULTS.turn, 0, 180);
	const next = withBehavior(doc, id, {
		type: "shake",
		amount: clamp(options.amount ?? SHAKE_DEFAULTS.amount, 0, 1e3),
		...turn ? { turn } : {},
		rate: clamp(options.rate ?? SHAKE_DEFAULTS.rate, .1, 60)
	});
	const decay = options.decay ?? 0;
	if (!next || !options.clip || decay <= 0) return next;
	const clip = next.clips?.find((c) => c.id === options.clip);
	if (!clip) return next;
	const shake = [{
		t: 0,
		value: 1,
		ease: "out"
	}, {
		t: Math.min(decay, clip.length),
		value: 0
	}];
	return {
		...next,
		clips: next.clips.map((c) => c === clip ? {
			...c,
			tracks: {
				...c.tracks,
				[id]: {
					...c.tracks[id],
					shake
				}
			}
		} : c)
	};
}
//#endregion
//#region ../animation/src/nest.ts
/**
* Takes the layers `ids` (with what is inside them) out into a new animation kept inside this one (in `parts`), and
* leaves an instance named `name` in their place. The layers must share one parent. Their keys go into clips of the
* same names in the new animation, which the instance plays when the one it is in plays a clip of that name. What the
* layers need comes with them: the animation's profile, ground and size, the parameters their behaviors read, the
* constraints that are wholly inside, and the animations inside that they play. Null when the layers do not share a
* parent, nothing is left to select, a constraint reaches in or out, or the animation would end with no layer.
*/
function extractAnimation(doc, ids, name, sizeOf, shown) {
	const byId = new Map(doc.nodes.map((n) => [n.id, n]));
	const picked = ids.filter((id) => byId.has(id));
	if (!picked.length) return null;
	const inside = new Set(picked.flatMap((id) => withDescendants(doc, id)));
	const tops = doc.nodes.filter((n) => inside.has(n.id) && (n.parent === void 0 || !inside.has(n.parent)));
	if (!tops.length || new Set(tops.map((n) => n.parent)).size !== 1) return null;
	const kept = [];
	for (const c of doc.constraints ?? []) {
		const ends = constraintNodes(c);
		const n = ends.filter((id) => inside.has(id)).length;
		if (n === ends.length) kept.push(c);
		else if (n > 0) return null;
	}
	const parentId = tops[0].parent;
	const instanceId = uniqueNodeId(doc, name);
	const partId = uniquePartId(doc, name);
	const atRest = shown ?? samplePose(doc, { time: 0 });
	const matrixOf = new Map(atRest.map((p) => [p.id, p.matrix]));
	const parentMatrix = parentId !== void 0 ? matrixOf.get(parentId) : IDENTITY;
	const toParent = parentMatrix ? invert(parentMatrix) : null;
	const points = [];
	const boxes = boxesOf(doc, atRest, (n, picture) => [...n.size ?? sizeOf?.(n, picture) ?? [64, 64]]);
	const poses = new Map(atRest.map((p) => [p.id, p]));
	for (const n of doc.nodes) {
		if (!inside.has(n.id) || !toParent) continue;
		const box = boxes.find((b) => b.id === n.id), pose = poses.get(n.id);
		if (!box || !pose) continue;
		const corners = box.corners;
		if (corners) for (const p of corners) points.push(applyToPoint(toParent, p.x, p.y));
		else if (n.type === "light" && pose.light && !["ambient", "directional"].includes(n.kind)) {
			const r = pose.light.radius;
			const local = multiply(toParent, pose.matrix);
			for (const [x, y] of [
				[-r, -r],
				[r, -r],
				[r, r],
				[-r, r]
			]) points.push(applyToPoint(local, x, y));
		} else if (n.type === "emitter") {
			const [w, h] = n.area ?? [0, 0];
			const local = multiply(toParent, pose.matrix);
			for (const [x, y] of [
				[-w / 2, -h / 2],
				[w / 2, -h / 2],
				[w / 2, h / 2],
				[-w / 2, h / 2]
			]) points.push(applyToPoint(local, x, y));
			const [pw, ph] = n.size ?? sizeOf?.(n, void 0) ?? [16, 16];
			for (const particle of pose.particles ?? []) {
				const matrix = multiply(toParent, particle.matrix);
				for (const [x, y] of [
					[-pw / 2, -ph / 2],
					[pw / 2, -ph / 2],
					[pw / 2, ph / 2],
					[-pw / 2, ph / 2]
				]) points.push(applyToPoint(matrix, x, y));
			}
		} else if (n.type !== "group") points.push(applyToPoint(toParent, box.pivot.x, box.pivot.y));
	}
	for (const point of points) for (const axis of [0, 1]) if (Math.abs(point[axis] - Math.round(point[axis])) < 1e-8) point[axis] = Math.round(point[axis]);
	const left = points.length ? Math.floor(Math.min(...points.map((p) => p[0]))) : 0;
	const top = points.length ? Math.floor(Math.min(...points.map((p) => p[1]))) : 0;
	const frameW = points.length ? Math.max(1, Math.ceil(Math.max(...points.map((p) => p[0]))) - left) : doc.size.w;
	const frameH = points.length ? Math.max(1, Math.ceil(Math.max(...points.map((p) => p[1]))) - top) : doc.size.h;
	const childNodes = doc.nodes.filter((n) => inside.has(n.id)).map((n) => {
		if (n.parent !== void 0 && inside.has(n.parent)) return n;
		const { parent: _parent, ...rest } = n;
		return {
			...rest,
			x: (n.x ?? 0) - left,
			y: (n.y ?? 0) - top
		};
	});
	const clips = [];
	for (const clip of doc.clips ?? []) {
		const tracks = Object.fromEntries(Object.entries(clip.tracks).filter(([id]) => inside.has(id)));
		const frames = Object.fromEntries(Object.entries(clip.frames ?? {}).filter(([id]) => inside.has(id)));
		const framed = Object.keys(frames).length > 0;
		if (Object.keys(tracks).length || framed || childNodes.some((n) => n.type === "sprite" && (n.spriteLengths?.[clip.id] !== void 0 || n.spriteStarts?.[clip.id] !== void 0 || n.spriteOverrides?.[clip.id] !== void 0))) clips.push({
			id: clip.id,
			loop: clip.loop,
			length: clip.length,
			...clip.nestedOnLoop ? { nestedOnLoop: clip.nestedOnLoop } : {},
			tracks,
			...framed ? { frames } : {}
		});
	}
	const wanted = /* @__PURE__ */ new Set();
	for (const n of childNodes) for (const b of n.behaviors ?? []) {
		const param = behaviorParam(b);
		if (param) wanted.add(param.id);
	}
	const params = (doc.params ?? []).filter((p) => wanted.has(p.id));
	const playing = partsInUse({
		...doc,
		nodes: childNodes
	});
	const parts = Object.fromEntries(Object.entries(doc.parts ?? {}).filter(([id]) => playing.has(id)));
	const child = {
		format: doc.format,
		version: doc.version,
		size: {
			w: frameW,
			h: frameH
		},
		...doc.profile !== void 0 ? { profile: doc.profile } : {},
		...doc.ground !== void 0 ? { ground: doc.ground - top } : {},
		...doc.groundOffset !== void 0 ? { groundOffset: doc.groundOffset } : {},
		...doc.fps !== void 0 ? { fps: doc.fps } : {},
		...params.length ? { params } : {},
		nodes: childNodes,
		...clips.length ? { clips } : {},
		...kept.length ? { constraints: kept } : {},
		...Object.keys(parts).length ? { parts } : {}
	};
	const instance = {
		id: instanceId,
		type: "instance",
		src: partRef(partId),
		...parentId !== void 0 ? { parent: parentId } : {},
		pivot: [0, 0],
		size: [frameW, frameH],
		...left ? { x: left } : {},
		...top ? { y: top } : {}
	};
	const firstAt = doc.nodes.findIndex((n) => inside.has(n.id));
	const survivors = doc.nodes.filter((n) => !inside.has(n.id));
	const at = doc.nodes.slice(0, firstAt).filter((n) => !inside.has(n.id)).length;
	const cleaned = removeNodes({
		...doc,
		nodes: [...doc.nodes, instance]
	}, tops.map((n) => n.id));
	if (!cleaned || !survivors.length && cleaned.nodes.length < 1) return null;
	const rest = cleaned.nodes.filter((n) => n.id !== instanceId);
	const nodes = [
		...rest.slice(0, at),
		instance,
		...rest.slice(at)
	];
	const own = pruneParts({
		...cleaned,
		nodes
	}, Object.keys(parts));
	return {
		parent: {
			...own,
			parts: {
				...own.parts ?? {},
				[partId]: child
			}
		},
		child,
		instance: instanceId,
		part: partId
	};
}
/**
* Puts the layers of an instance's animation into this one, in a group that takes the instance's place, turn, size and
* opacity (so it looks and moves the same), and merges the inside clips' keys into the clips here of the same name. The
* skins the instance wears are applied. Layers whose ids are taken get new ones. What cannot be kept: a `phase`. Null
* when the instance is not there.
*/
function breakApart(doc, instanceId, inside) {
	const index = doc.nodes.findIndex((n) => n.id === instanceId);
	const node = doc.nodes[index];
	if (!node || node.type !== "instance") return null;
	const child = wearSkins(inside, node.wear ?? []).doc;
	const [w, h] = node.size ?? [child.size.w, child.size.h];
	const pivot = node.pivot ?? [.5, .5];
	const group = {
		id: node.id,
		type: "group",
		...node.parent !== void 0 ? { parent: node.parent } : {},
		...node.x !== void 0 ? { x: node.x } : {},
		...node.y !== void 0 ? { y: node.y } : {},
		...node.rotation !== void 0 ? { rotation: node.rotation } : {},
		scale: (node.scale ?? 1) * (w / child.size.w),
		scaleY: (node.scaleY ?? node.scale ?? 1) * (h / child.size.h),
		...node.opacity !== void 0 ? { opacity: node.opacity } : {},
		...node.behaviors ? { behaviors: node.behaviors } : {},
		origin: [pivot[0] * child.size.w, pivot[1] * child.size.h]
	};
	const taken = new Set(doc.nodes.map((n) => n.id));
	const renamed = /* @__PURE__ */ new Map();
	for (const n of child.nodes) {
		let id = n.id;
		for (let k = 2; taken.has(id); k++) id = `${n.id}-${k}`;
		taken.add(id);
		renamed.set(n.id, id);
	}
	const partsHere = { ...doc.parts ?? {} };
	const partIds = /* @__PURE__ */ new Map();
	for (const [id, part] of Object.entries(child.parts ?? {})) {
		let to = id;
		for (let k = 2; to in partsHere; k++) to = `${id}-${k}`;
		partsHere[to] = part;
		partIds.set(id, to);
	}
	const moved = child.nodes.map((n) => {
		const base = {
			...n,
			id: renamed.get(n.id),
			parent: n.parent === void 0 ? node.id : renamed.get(n.parent)
		};
		const inner = base.type === "instance" ? partIdOf(base.src) : null;
		return base.type === "instance" && inner !== null && partIds.has(inner) ? {
			...base,
			src: partRef(partIds.get(inner))
		} : base;
	});
	const nodes = [
		...doc.nodes.slice(0, index),
		group,
		...moved,
		...doc.nodes.slice(index + 1)
	];
	let clips = doc.clips;
	for (const c of child.clips ?? []) {
		const tracks = Object.fromEntries(Object.entries(c.tracks).map(([id, t]) => [renamed.get(id), t]));
		const frames = Object.fromEntries(Object.entries(c.frames ?? {}).map(([id, f]) => [renamed.get(id), f]));
		const framed = Object.keys(frames).length > 0;
		const own = clips?.find((x) => x.id === c.id);
		if (own) clips = clips.map((x) => x === own ? {
			...x,
			tracks: {
				...x.tracks,
				...tracks
			},
			...framed ? { frames: {
				...x.frames ?? {},
				...frames
			} } : {}
		} : x);
		else if ((clips?.length ?? 0) < 64) clips = [...clips ?? [], {
			id: c.id,
			loop: c.loop,
			length: c.length,
			...c.nestedOnLoop ? { nestedOnLoop: c.nestedOnLoop } : {},
			tracks,
			...framed ? { frames } : {}
		}];
	}
	return {
		...doc,
		nodes,
		...clips ? { clips } : {},
		...Object.keys(partsHere).length ? { parts: partsHere } : {}
	};
}
/** "Break apart" for an instance of an animation kept inside this one: its layers come out, and the animation goes if nothing else plays it. */
function breakPart(doc, instanceId) {
	const node = doc.nodes.find((n) => n.id === instanceId);
	const id = node?.type === "instance" ? partIdOf(node.src) : null;
	const inside = id !== null ? doc.parts?.[id] : void 0;
	if (id === null || !inside) return null;
	const apart = breakApart(doc, instanceId, inside);
	return apart ? pruneParts(apart, [id]) : null;
}
/**
* Turns an instance of a Library animation into one of its own copy kept inside this animation (so it can be edited
* here without changing the Library one). `inside` is the Library animation's document.
*/
function embedAnimation(doc, instanceId, inside, name) {
	const node = doc.nodes.find((n) => n.id === instanceId);
	if (!node || node.type !== "instance" || partIdOf(node.src) !== null) return null;
	if (Object.keys(doc.parts ?? {}).length >= 32) return null;
	const id = uniquePartId(doc, name);
	const next = setInstanceSource(doc, instanceId, partRef(id));
	return next ? {
		...next,
		parts: {
			...next.parts ?? {},
			[id]: inside
		}
	} : null;
}
/**
* "Export to Assets": the instance plays the Library animation `src` (made from `partDoc(doc, id)` by the caller)
* instead of the one kept inside, and that one goes if nothing else plays it. Every instance of the same part is
* pointed at it, so they keep looking the same.
*/
function exportPart(doc, part, src) {
	if (!doc.parts?.[part]) return null;
	const from = partRef(part);
	const nodes = doc.nodes.map((n) => n.type === "instance" && n.src === from ? {
		...n,
		src
	} : n);
	return pruneParts({
		...doc,
		nodes
	}, [part]);
}
/** Points an instance at another animation asset (after the one it was made into has got its name). */
function setInstanceSource(doc, id, src) {
	const node = doc.nodes.find((n) => n.id === id);
	if (!node || node.type !== "instance") return null;
	return {
		...doc,
		nodes: doc.nodes.map((n) => n.id === id ? {
			...n,
			src
		} : n)
	};
}
var INSTANCE_FIELDS = [
	"clip",
	"phase",
	"wear",
	"facing",
	"start",
	"beforeStart",
	"repeat",
	"speed"
];
/** A field at its default is left out of the document. */
var DEFAULT_FIELDS = {
	facing: "right",
	start: 0,
	beforeStart: "first",
	speed: 1
};
/**
* Changes how an instance plays: its clip, phase, skins, rest facing, and for a plain clip its start, repeat and speed
* (a field given as `undefined`, or at its default, goes back to its default).
*/
function setInstance(doc, id, fields) {
	const node = doc.nodes.find((n) => n.id === id);
	if (!node || node.type !== "instance") return null;
	const next = { ...node };
	for (const key of INSTANCE_FIELDS) {
		if (!(key in fields)) continue;
		const value = fields[key];
		if (value === void 0 || value === DEFAULT_FIELDS[key] || Array.isArray(value) && !value.length) delete next[key];
		else next[key] = value;
	}
	return {
		...doc,
		nodes: doc.nodes.map((n) => n.id === id ? next : n)
	};
}
/** How many layers of `doc` play the animation kept inside it as `part` (more than one: it is reused, like a wheel on a cart). */
function partUses(doc, part) {
	return doc.nodes.filter((n) => n.type === "instance" && n.src === partRef(part)).length;
}
/**
* Gives one instance an animation of its own: a copy of the one it plays, so changing it leaves the others that played
* the same one as they were. Null when the instance does not play an animation kept inside.
*/
function makePartUnique(doc, instanceId) {
	const node = doc.nodes.find((n) => n.id === instanceId);
	const id = node?.type === "instance" ? partIdOf(node.src) : null;
	const part = id !== null ? doc.parts?.[id] : void 0;
	if (id === null || !part || Object.keys(doc.parts ?? {}).length >= 32) return null;
	const to = uniquePartId(doc, id);
	const next = setInstanceSource(doc, instanceId, partRef(to));
	return next ? {
		...next,
		parts: {
			...next.parts,
			[to]: structuredClone(part)
		}
	} : null;
}
//#endregion
//#region ../animation/src/shapeEdit.ts
var MIN_POINTS = 2;
var CLAMP_POINT = [-10, 11];
var CLAMP_HANDLE = [-20, 20];
var clamp = (v, [lo, hi]) => Math.min(hi, Math.max(lo, v));
/** A handle shorter than this (in shares of the box) is no handle. */
var TINY = 1e-4;
var isShapeNode = (n) => n?.type === "shape";
function withForm(doc, id, make) {
	const node = doc.nodes.find((n) => n.id === id);
	if (!isShapeNode(node) || node.form.kind !== "bezier") return null;
	const form = make(node.form);
	if (!form) return null;
	return {
		...doc,
		nodes: doc.nodes.map((n) => n.id === id ? {
			...n,
			form
		} : n)
	};
}
/** A point with a handle set, or taken away when it is (nearly) nothing. */
function setHandle(p, which, v) {
	const { in: _in, out: _out, ...rest } = p;
	const keep = which === "in" ? { out: p.out } : { in: p.in };
	const own = v && Math.hypot(v[0], v[1]) > TINY ? { [which]: [clamp(v[0], CLAMP_HANDLE), clamp(v[1], CLAMP_HANDLE)] } : {};
	return {
		...rest,
		...keep.in ? { in: keep.in } : {},
		...keep.out ? { out: keep.out } : {},
		...own
	};
}
/**
* A new pen shape: a closed blob of four smooth points, which looks like an ellipse until a point is moved. `size` is its
* box in pixels.
*/
function newPenShape(id, size) {
	const k = .5522847498307936 / 2;
	const smooth = true;
	return {
		id,
		type: "shape",
		size,
		fill: "#ffffff",
		form: {
			kind: "bezier",
			closed: true,
			points: [
				{
					x: .5,
					y: 0,
					in: [-.2761423749153968, 0],
					out: [k, 0],
					smooth
				},
				{
					x: 1,
					y: .5,
					in: [0, -.2761423749153968],
					out: [0, k],
					smooth
				},
				{
					x: .5,
					y: 1,
					in: [k, 0],
					out: [-.2761423749153968, 0],
					smooth
				},
				{
					x: 0,
					y: .5,
					in: [0, k],
					out: [0, -.2761423749153968],
					smooth
				}
			]
		}
	};
}
/** Moves a point to `x`, `y`; its handles go with it. */
function moveShapePoint(doc, id, index, x, y) {
	return withForm(doc, id, (form) => {
		if (!form.points[index]) return null;
		const points = form.points.map((q, i) => i === index ? {
			...q,
			x: clamp(x, CLAMP_POINT),
			y: clamp(y, CLAMP_POINT)
		} : q);
		return {
			...form,
			points
		};
	});
}
/**
* Moves a point's handle so its tip is at `x`, `y`. On a smooth point the other handle turns to stay in line (it keeps its
* own length), so the curve has no kink there.
*/
function moveShapeHandle(doc, id, index, which, x, y) {
	return withForm(doc, id, (form) => {
		const p = form.points[index];
		if (!p) return null;
		const v = [x - p.x, y - p.y];
		let next = setHandle(p, which, v);
		if (p.smooth) {
			const other = which === "in" ? "out" : "in";
			const own = Math.hypot(v[0], v[1]);
			const was = p[other];
			const length = was ? Math.hypot(was[0], was[1]) : own;
			next = setHandle(next, other, own > TINY ? [-v[0] / own * length, -v[1] / own * length] : void 0);
		}
		return {
			...form,
			points: form.points.map((q, i) => i === index ? next : q)
		};
	});
}
/**
* Makes a point smooth (handles along the line between its neighbors, a sixth of the way to each, so the curve flows
* through it) or a corner (no handles).
*/
function setShapePointKind(doc, id, index, kind) {
	return withForm(doc, id, (form) => {
		const pts = form.points;
		const p = pts[index];
		if (!p) return null;
		if (kind === "corner") {
			const { in: _in, out: _out, smooth: _smooth, ...bare } = p;
			return {
				...form,
				points: pts.map((q, i) => i === index ? bare : q)
			};
		}
		const n = pts.length;
		const closed = !!form.closed;
		const prev = pts[index - 1] ?? (closed ? pts[n - 1] : void 0) ?? p;
		const next = pts[index + 1] ?? (closed ? pts[0] : void 0) ?? p;
		const t = [(next.x - prev.x) / 6, (next.y - prev.y) / 6];
		const withIn = setHandle({
			...p,
			smooth: true
		}, "in", [-t[0], -t[1]]);
		return {
			...form,
			points: pts.map((q, i) => i === index ? setHandle(withIn, "out", t) : q)
		};
	});
}
/** Takes a point away; two stay. */
function removeShapePoint(doc, id, index) {
	return withForm(doc, id, (form) => form.points.length <= MIN_POINTS || !form.points[index] ? null : {
		...form,
		points: form.points.filter((_, i) => i !== index)
	});
}
/** Opens or closes the shape: closed, its last point joins its first with an edge of its own. */
function setShapeClosed(doc, id, closed) {
	return withForm(doc, id, (form) => {
		const { closed: _closed, ...rest } = form;
		return closed ? {
			...rest,
			closed: true
		} : rest;
	});
}
var lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
/** The four control points of segment `i` (from point `i` to the next), in the box's pixels, or null past the last. */
function segmentCurve(form, i, w, h) {
	const pts = form.points;
	const a = pts[i];
	const b = pts[i + 1] ?? (form.closed && i === pts.length - 1 ? pts[0] : void 0);
	if (!a || !b) return null;
	const px = (p, v) => [(p.x + (v?.[0] ?? 0)) * w, (p.y + (v?.[1] ?? 0)) * h];
	return [
		px(a),
		px(a, a.out),
		px(b, b.in),
		px(b)
	];
}
var cubic = ([p0, c1, c2, p1], t) => {
	const u = 1 - t;
	return [u * u * u * p0[0] + 3 * u * u * t * c1[0] + 3 * u * t * t * c2[0] + t * t * t * p1[0], u * u * u * p0[1] + 3 * u * u * t * c1[1] + 3 * u * t * t * c2[1] + t * t * t * p1[1]];
};
/**
* The point of the shape's edges nearest `x`, `y` (in the box's pixels): the segment it is on, how far along that segment
* (0 to 1) and how far away it is. Null for a shape with no segments.
*/
function nearestOnShape(form, w, h, x, y) {
	if (form.kind !== "bezier") return null;
	let best = null;
	const STEPS = 48;
	for (let i = 0; i < form.points.length; i++) {
		const c = segmentCurve(form, i, w, h);
		if (!c) continue;
		for (let s = 0; s <= STEPS; s++) {
			const t = s / STEPS;
			const [qx, qy] = cubic(c, t);
			const d = Math.hypot(qx - x, qy - y);
			if (!best || d < best.distance) best = {
				segment: i,
				t,
				distance: d
			};
		}
	}
	return best;
}
/**
* Adds a point on segment `segment`, `t` of the way along it (0 to 1), without changing the shape: a curve is split in
* two (de Casteljau), a straight edge gets a corner on it. The new point is the one at index `segment + 1`.
*/
function insertShapePoint(doc, id, segment, t) {
	return withForm(doc, id, (form) => {
		const pts = form.points;
		const a = pts[segment];
		const bIndex = segment + 1 < pts.length ? segment + 1 : form.closed ? 0 : -1;
		const b = pts[bIndex];
		if (!a || !b || t <= 0 || t >= 1) return null;
		const at = [a.x, a.y];
		const to = [b.x, b.y];
		let mid;
		let left = a;
		let right = b;
		if (!a.out && !b.in) {
			const m = lerp(at, to, t);
			mid = {
				x: m[0],
				y: m[1]
			};
		} else {
			const c1 = [a.x + (a.out?.[0] ?? 0), a.y + (a.out?.[1] ?? 0)];
			const c2 = [b.x + (b.in?.[0] ?? 0), b.y + (b.in?.[1] ?? 0)];
			const q0 = lerp(at, c1, t);
			const q1 = lerp(c1, c2, t);
			const q2 = lerp(c2, to, t);
			const r0 = lerp(q0, q1, t);
			const r1 = lerp(q1, q2, t);
			const s = lerp(r0, r1, t);
			mid = {
				x: s[0],
				y: s[1],
				in: [r0[0] - s[0], r0[1] - s[1]],
				out: [r1[0] - s[0], r1[1] - s[1]],
				smooth: true
			};
			left = setHandle(a, "out", [q0[0] - a.x, q0[1] - a.y]);
			right = setHandle(b, "in", [q2[0] - b.x, q2[1] - b.y]);
		}
		const points = pts.map((p, i) => i === segment ? left : i === bIndex ? right : p);
		points.splice(segment + 1, 0, mid);
		return {
			...form,
			points
		};
	});
}
/**
* A rectangle or ellipse as a Bezier shape that draws the same, so its points can be moved. A bezier shape answers null
* (nothing to convert).
*/
function shapeToBezier(doc, id, w, h) {
	const node = doc.nodes.find((n) => n.id === id);
	if (!isShapeNode(node) || node.form.kind === "bezier") return null;
	const commands = shapeCommands(node.form, w, h);
	const points = [];
	let first = null;
	let previous = null;
	const share = (x, y) => [x / w, y / h];
	const push = (p) => {
		points.push(p);
		previous = p;
	};
	const replaceLast = (p) => {
		points[points.length - 1] = p;
		previous = p;
	};
	for (const c of commands) if (c[0] === "M") {
		first = share(c[1], c[2]);
		push({
			x: first[0],
			y: first[1]
		});
	} else if (c[0] === "L") {
		const [x, y] = share(c[1], c[2]);
		push({
			x,
			y
		});
	} else if (c[0] === "C" && previous) {
		const prev = previous;
		const o1 = share(c[1], c[2]);
		const i2 = share(c[3], c[4]);
		const end = share(c[5], c[6]);
		replaceLast(setHandle(prev, "out", [o1[0] - prev.x, o1[1] - prev.y]));
		if (first && Math.abs(end[0] - first[0]) < 1e-9 && Math.abs(end[1] - first[1]) < 1e-9) {
			const f = points[0];
			points[0] = setHandle(f, "in", [i2[0] - end[0], i2[1] - end[1]]);
		} else push(setHandle({
			x: end[0],
			y: end[1]
		}, "in", [i2[0] - end[0], i2[1] - end[1]]));
	}
	const smooth = (p) => {
		if (!p.in || !p.out) return p;
		const cross = p.in[0] * p.out[1] - p.in[1] * p.out[0];
		const dot = p.in[0] * p.out[0] + p.in[1] * p.out[1];
		return Math.abs(cross) < 1e-9 && dot < 0 ? {
			...p,
			smooth: true
		} : p;
	};
	const form = {
		kind: "bezier",
		closed: true,
		points: points.map(smooth)
	};
	return {
		...doc,
		nodes: doc.nodes.map((n) => n.id === id ? {
			...n,
			form
		} : n)
	};
}
/**
* Fits a pen shape's box to the shape, as drawing tools do, so the box (and its grips) wrap what is drawn after points are
* moved out of it. The shape and its pivot stay where they are on the stage: the box changes, the layer's place does not.
* `w`, `h` is the box now, in pixels. Null when the box already fits, or for a shape that is not a pen shape.
*/
function fitShapeBox(doc, id, w, h) {
	const node = doc.nodes.find((n) => n.id === id);
	if (!isShapeNode(node) || node.form.kind !== "bezier") return null;
	const b = commandBounds(shapeCommands(node.form, w, h), true);
	if (!b) return null;
	const nw = Math.max(1, b.x1 - b.x0);
	const nh = Math.max(1, b.y1 - b.y0);
	const same = (a, c) => Math.abs(a - c) < .5;
	if (same(b.x0, 0) && same(b.y0, 0) && same(nw, w) && same(nh, h)) return null;
	const pivot = node.pivot ?? [.5, .5];
	const toX = (u) => (u * w - b.x0) / nw;
	const toY = (v) => (v * h - b.y0) / nh;
	const form = {
		...node.form,
		points: node.form.points.map((p) => {
			const next = {
				...p,
				x: toX(p.x),
				y: toY(p.y)
			};
			if (p.in) next.in = [p.in[0] * w / nw, p.in[1] * h / nh];
			if (p.out) next.out = [p.out[0] * w / nw, p.out[1] * h / nh];
			return next;
		})
	};
	const fitted = {
		...node,
		form,
		size: [nw, nh],
		pivot: [toX(pivot[0]), toY(pivot[1])]
	};
	return {
		...doc,
		nodes: doc.nodes.map((n) => n.id === id ? fitted : n)
	};
}
//#endregion
//#region ../animation/src/webgl.ts
/**
* The lit WebGL renderer (plan 035, "Lighting"): draws a whole animation, every picture and mesh triangle on the GPU,
* lit per pixel by its ambient, directional, point and spot lights, with a picture's painted relief (normal map) where
* it has one. The sums follow the game's lit sprites (gr-downbeat `webglBackdrop.ts`): the light is the ambient light,
* plus each directional light by how much the surface faces it, plus each point light by how much the surface faces it,
* faded toward its reach; the picture's colors are multiplied by it. A picture without a relief faces the viewer and
* takes a point light at full strength (only its falloff), as the rough preview shows it. Glow mixes in the picture's
* own colors whatever the light.
*
* It draws on a canvas of its own; `renderAnimation` copies that onto the 2D canvas the editor draws on, so the
* backdrop, onion skins, bones and handles stay as they are. Anything that fails (no WebGL 2, a shader that does not
* compile, a lost context) makes `create` answer null or `render` false, and the caller draws with Canvas2D instead.
*/
/** Most lights a frame takes; past these the rest are left out (the strongest first). */
var MAX_POINT_LIGHTS = 32;
var MAX_DIRECTIONAL_LIGHTS = 4;
var VERTEX = `#version 300 es
in vec2 aPos;
in vec2 aUV;
uniform vec2 uSize;
uniform vec2 uOffset;
out vec2 vUV;
out vec2 vPos;
void main() {
  vUV = aUV;
  vPos = aPos;
  // Positions are the target canvas's pixels; this canvas is the box at uOffset, uSize big.
  vec2 at = aPos - uOffset;
  gl_Position = vec4(at.x / uSize.x * 2.0 - 1.0, 1.0 - at.y / uSize.y * 2.0, 0.0, 1.0);
}`;
var FRAGMENT = `#version 300 es
precision highp float;
in vec2 vUV;
in vec2 vPos;
uniform sampler2D uColor;
uniform sampler2D uNormal;
uniform bool uHasNormal;
uniform vec3 uTint;
uniform vec4 uFill;
uniform vec4 uFlash;
uniform float uAlpha;
uniform float uEmissive;
uniform mat2 uTurn;
uniform vec3 uAmbient;
uniform int uDirCount;
uniform vec3 uDirTo[4];
uniform vec3 uDirColor[4];
uniform int uPointCount;
uniform int uPointFrom;
uniform vec4 uPointPos[32];
uniform vec4 uPointColor[32];
uniform vec4 uPointSpot[32];
// Nonzero modes read a copy of the destination. Mode zero uses the GL blend function.
uniform int uDstBlend;
uniform sampler2D uDst;
out vec4 outColor;
void main() {
  vec4 c = texture(uColor, vUV);
  c.rgb *= uTint;
  if (c.a <= 0.0) discard;
  // An Afterimage copy's tint: its colors replaced, its shape kept (colors are premultiplied).
  c.rgb = mix(c.rgb, uFill.rgb * c.a, uFill.a);
  // The surface's direction: the relief's (green up), turned and mirrored with the picture; else facing the viewer.
  vec3 n = vec3(0.0, 0.0, 1.0);
  if (uHasNormal) {
    vec3 r = normalize(texture(uNormal, vUV).rgb * 2.0 - 1.0);
    vec2 s = uTurn * vec2(r.x, -r.y);
    n = normalize(vec3(s.x, -s.y, r.z));
  }
  vec3 light = uAmbient;
  for (int i = 0; i < 4; i++) {
    if (i >= uDirCount) break;
    light += uDirColor[i] * max(dot(n, uDirTo[i]), 0.0);
  }
  // Only the lights in front of this picture (from uPointFrom on): one behind it is hidden by it.
  for (int i = 0; i < 32; i++) {
    if (i >= uPointCount) break;
    if (i < uPointFrom) continue;
    vec4 at = uPointPos[i];
    vec2 dp = at.xy - vPos;
    float ratio = dot(dp, dp) / (at.w * at.w);
    if (ratio >= 1.0) continue;
    float falloff = uPointColor[i].a;
    float att = falloff < 0.5 ? (1.0 - ratio) * (1.0 - ratio)
      : falloff < 1.5 ? 1.0 - sqrt(ratio)
      : 1.0 - smoothstep(0.64, 1.0, ratio);
    vec4 spot = uPointSpot[i];
    if (spot.z <= 1.0) {
      float along = dot(normalize(-dp + vec2(1e-6)), spot.xy);
      att *= smoothstep(spot.z, spot.w, along);
    }
    float facing = uHasNormal ? max(dot(n, normalize(vec3(dp.x, -dp.y, at.z))), 0.0) : 1.0;
    light += uPointColor[i].rgb * facing * att;
  }
  vec3 lit = mix(c.rgb * light, c.rgb, uEmissive);
  // A flash fills it with its color that far, over the lights (a hit flash shows in the dark too).
  lit = mix(lit, uFlash.rgb * c.a, uFlash.a);
  outColor = vec4(lit, c.a) * uAlpha;
  if (uDstBlend > 0) {
    // Blend the overlapping color, then add the parts covered by only one layer.
    vec4 d = texelFetch(uDst, ivec2(gl_FragCoord.xy), 0);
    vec4 s = outColor;
    vec3 sd = s.rgb * d.a;
    vec3 ds = d.rgb * s.a;
    vec3 both;
    if (uDstBlend == 1) both = max(sd, ds);
    else if (uDstBlend == 2) both = min(sd, ds);
    else if (uDstBlend == 6) both = abs(ds - sd);
    else {
      vec3 src = clamp(s.rgb / max(s.a, 0.000001), 0.0, 1.0);
      vec3 dst = clamp(d.rgb / max(d.a, 0.000001), 0.0, 1.0);
      vec3 blended;
      if (uDstBlend == 4) {
        vec3 curve = mix(((16.0 * dst - 12.0) * dst + 4.0) * dst, sqrt(dst),
                         greaterThan(dst, vec3(0.25)));
        blended = mix(dst - (1.0 - 2.0 * src) * dst * (1.0 - dst),
                      dst + (2.0 * src - 1.0) * (curve - dst),
                      greaterThan(src, vec3(0.5)));
      } else {
        // Overlay branches on the backdrop, Hard light on the source.
        vec3 pivot = uDstBlend == 3 ? dst : src;
        blended = mix(2.0 * src * dst, 1.0 - 2.0 * (1.0 - src) * (1.0 - dst),
                      greaterThan(pivot, vec3(0.5)));
      }
      both = blended * s.a * d.a;
    }
    outColor = vec4(s.rgb * (1.0 - d.a) + d.rgb * (1.0 - s.a) + both, s.a + d.a - s.a * d.a);
  }
}`;
/** Most taps a soft blur takes each side of a pixel; past that the taps spread further apart. */
var MAX_BLUR_TAPS = 32;
/**
* One pass of a blur over a blended run's texture (plan 035, "Effects"): a Gaussian along one axis (`uMode` 0: taps
* `uStep` apart each way, `uSigma` taps wide), or a smear (`uMode` 1: the mean of taps 0 to `uTaps`, `uStep` apart,
* along the way the layer moved). Colors are premultiplied, so they are averaged as they are. Reads stay inside the
* drawn box (`uClamp`), whose edges are clear.
*/
var BLUR_FRAGMENT = `#version 300 es
precision highp float;
in vec2 vUV;
in vec2 vPos;
uniform sampler2D uSrc;
uniform vec2 uStep;
uniform int uTaps;
uniform int uMode;
uniform float uSigma;
uniform vec4 uClamp;
uniform vec2 uTilt;
uniform float uThreshold;
out vec4 outColor;
void main() {
  vec2 here = clamp(vUV, uClamp.xy, uClamp.zw);
  // A copy as it is (a mask laid over a masked group's surface).
  if (uMode == 4) {
    outColor = texture(uSrc, here);
    return;
  }
  // A Bloom's bright parts: each pixel kept by how far its brightest channel is past the threshold.
  if (uMode == 3) {
    vec4 c = texture(uSrc, here);
    float peak = max(c.r, max(c.g, c.b));
    outColor = c * clamp((peak - uThreshold) / max(1.0 - uThreshold, 0.001), 0.0, 1.0);
    return;
  }
  // A Tilt-shift: sharp within half the band of its middle, blurring up to the whole sigma a band's height further on.
  float sigma = uSigma;
  int taps = uTaps;
  if (uMode == 2) {
    float away = (abs(vPos.y - uTilt.x) - uTilt.y) / max(uTilt.y * 2.0, 1.0);
    sigma = uSigma * clamp(away, 0.0, 1.0);
    if (sigma < 0.25) {
      outColor = texture(uSrc, here);
      return;
    }
    taps = min(uTaps, int(ceil(sigma * 3.0)));
  }
  vec4 sum = vec4(0.0);
  float total = 0.0;
  for (int k = -${MAX_BLUR_TAPS}; k <= ${MAX_BLUR_TAPS}; k++) {
    if (k < (uMode == 1 ? 0 : -taps) || k > taps) continue;
    float w = uMode == 1 ? 1.0 : exp(-0.5 * float(k * k) / (sigma * sigma));
    vec2 at = clamp(vUV + uStep * float(k), uClamp.xy, uClamp.zw);
    sum += texture(uSrc, at) * w;
    total += w;
  }
  outColor = sum / total;
}`;
/** The first packed point light a picture at `order` takes: those in front of it, from there to the end. */
function firstLightFor(pointOrder, order) {
	let lo = 0;
	let hi = pointOrder.length;
	while (lo < hi) {
		const mid = lo + hi >> 1;
		if (pointOrder[mid] > order) hi = mid;
		else lo = mid + 1;
	}
	return lo;
}
var rgb01 = (n) => [
	(n >> 16 & 255) / 255,
	(n >> 8 & 255) / 255,
	(n & 255) / 255
];
var FALLOFF = {
	soft: 0,
	linear: 1,
	sharp: 2
};
/**
* The lights (`collectLights`) as the shader's uniforms. Directions follow the relief's convention (x right, y up, z
* toward the viewer). A directional light comes the way its layer is turned (0 from the left, as a bone points), standing
* at its elevation; a point light's reach and height grow with its layer's scale on the canvas. Ambient lights add up.
*/
function lightUniforms(lights) {
	const out = {
		ambient: [
			0,
			0,
			0
		],
		dirTo: [],
		dirColor: [],
		dirCount: 0,
		pointPos: [],
		pointColor: [],
		pointSpot: [],
		pointCount: 0,
		pointOrder: []
	};
	const scaleOf = (m) => (Math.hypot(m[0], m[1]) + Math.hypot(m[2], m[3])) / 2;
	const points = [];
	for (const { matrix: m, light, order } of lights) {
		const [r, g, b] = rgb01(light.color);
		const k = light.intensity;
		if (light.kind === "ambient") out.ambient = [
			out.ambient[0] + r * k,
			out.ambient[1] + g * k,
			out.ambient[2] + b * k
		];
		else if (light.kind === "directional") {
			if (out.dirCount >= 4) continue;
			const a = Math.atan2(m[1], m[0]);
			const e = light.elevation * Math.PI / 180;
			out.dirTo.push(-Math.cos(a) * Math.cos(e), Math.sin(a) * Math.cos(e), Math.sin(e));
			out.dirColor.push(r * k, g * k, b * k);
			out.dirCount++;
		} else {
			const scale = scaleOf(m);
			const reach = Math.max(1, light.radius * scale);
			const spot = light.kind === "spot" ? (() => {
				const a = Math.atan2(m[1], m[0]);
				const half = (light.cone ?? 45) * Math.PI / 360;
				const soft = Math.min(1, Math.max(0, light.softness ?? .3));
				return [
					Math.cos(a),
					Math.sin(a),
					Math.cos(half),
					Math.cos(half * (1 - soft))
				];
			})() : [
				0,
				0,
				2,
				2
			];
			points.push({
				strength: k * reach,
				pos: [
					m[4],
					m[5],
					light.height * scale,
					reach
				],
				color: [
					r * k,
					g * k,
					b * k,
					FALLOFF[light.falloff]
				],
				spot,
				order: order ?? Number.MAX_SAFE_INTEGER
			});
		}
	}
	points.sort((x, y) => y.strength - x.strength);
	const kept = points.slice(0, 32).sort((x, y) => x.order - y.order);
	for (const p of kept) {
		out.pointPos.push(...p.pos);
		out.pointColor.push(...p.color);
		out.pointSpot.push(...p.spot);
		out.pointOrder.push(p.order);
		out.pointCount++;
	}
	return out;
}
/**
* The whole pixels a draw list covers on a canvas `width` by `height`, a pixel to spare round it, within the canvas.
* Empty (no width or height) when nothing is on it.
*/
function coveredBox(items, width, height) {
	let [l, t, r, b] = [
		Infinity,
		Infinity,
		-Infinity,
		-Infinity
	];
	for (const item of items) {
		const pad = blurReach(item.composite);
		for (let i = 0; i + 1 < item.positions.length; i += 2) {
			const x = item.positions[i];
			const y = item.positions[i + 1];
			if (x - pad < l) l = x - pad;
			if (x + pad > r) r = x + pad;
			if (y - pad < t) t = y - pad;
			if (y + pad > b) b = y + pad;
		}
	}
	if (!(l <= r && t <= b)) return {
		x: 0,
		y: 0,
		width: 0,
		height: 0
	};
	const x = Math.max(0, Math.floor(l) - 1);
	const y = Math.max(0, Math.floor(t) - 1);
	const x2 = Math.min(width, Math.ceil(r) + 1);
	const y2 = Math.min(height, Math.ceil(b) + 1);
	return {
		x,
		y,
		width: Math.max(0, x2 - x),
		height: Math.max(0, y2 - y)
	};
}
/**
* The draw list cut where blends change (plan 035, "Effects"): runs of items drawn together, each then laid onto the
* target as one picture with its blend. Items in no composite are Normal runs; a composite (a blended picture, group or
* nested animation) is a run of its own. Without blends it is one run.
*/
function blendRuns(items) {
	const out = [];
	for (const item of items) {
		const id = item.composite?.id ?? -1;
		const last = out.at(-1);
		if (last && last.id === id) last.items.push(item);
		else out.push({
			items: [item],
			blend: item.composite?.blend ?? "normal",
			alpha: item.composite?.alpha ?? 1,
			...item.composite?.blur ? { blur: item.composite.blur } : {},
			...item.composite?.motion ? { motion: item.composite.motion } : {},
			...item.composite?.tilt ? { tilt: item.composite.tilt } : {},
			...item.composite?.bloom ? { bloom: item.composite.bloom } : {},
			id
		});
	}
	return out.map(({ id: _id, ...run }) => run);
}
/**
* A box on the target canvas as GL's pixels (rows from the bottom) on a canvas `c` that holds the drawing's `box` in its
* top left corner, cut to `box`.
*/
function glBox(own, c, box) {
	const left = Math.max(own.x, box.x) - box.x;
	const top = Math.max(own.y, box.y) - box.y;
	const right = Math.min(own.x + own.width, box.x + box.width) - box.x;
	const bottom = Math.min(own.y + own.height, box.y + box.height) - box.y;
	if (right <= left || bottom <= top) return {
		x: 0,
		y: 0,
		width: 0,
		height: 0
	};
	return {
		x: left,
		y: c.height - bottom,
		width: right - left,
		height: bottom - top
	};
}
var WHITE3 = [
	1,
	1,
	1
];
var NO_FILL = [
	0,
	0,
	0,
	0
];
var NO_TURN = [
	1,
	0,
	0,
	1
];
/** Blends that read what is drawn under them in the shader: GL's blend functions cannot make them. */
var DST_BLEND = {
	lighten: 1,
	darken: 2,
	overlay: 3,
	"soft-light": 4,
	"hard-light": 5,
	difference: 6
};
var readsDst = (blend) => blend !== void 0 && DST_BLEND[blend] !== void 0;
function compile(gl, type, source) {
	const shader = gl.createShader(type);
	if (!shader) return null;
	gl.shaderSource(shader, source);
	gl.compileShader(shader);
	if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
		gl.deleteShader(shader);
		return null;
	}
	return shader;
}
var LitRenderer = class LitRenderer {
	canvas;
	gl;
	program;
	blurProgram;
	textures = /* @__PURE__ */ new WeakMap();
	white;
	uniforms = /* @__PURE__ */ new Map();
	posBuffer;
	uvBuffer;
	lost = false;
	posAt;
	uvAt;
	posData = /* @__PURE__ */ new Float32Array(0);
	uvData = /* @__PURE__ */ new Float32Array(0);
	/** Where each item's triangles start in the frame's buffer. */
	firsts = /* @__PURE__ */ new Map();
	/** GL state as last set, so unchanged uniforms, textures and blends are not set again. */
	values = /* @__PURE__ */ new Map();
	bound = [
		null,
		null,
		null
	];
	unit = 0;
	/** The copy of what is drawn that Lighten and Darken read (unit 2), as big as the canvas. */
	dst = null;
	wraps = /* @__PURE__ */ new WeakMap();
	blendKey = "";
	constructor(canvas, gl, program, blurProgram) {
		this.canvas = canvas;
		this.gl = gl;
		this.program = program;
		this.blurProgram = blurProgram;
		this.posAt = gl.getAttribLocation(program, "aPos");
		this.uvAt = gl.getAttribLocation(program, "aUV");
		this.posBuffer = gl.createBuffer();
		this.uvBuffer = gl.createBuffer();
		this.white = gl.createTexture();
		gl.bindTexture(gl.TEXTURE_2D, this.white);
		gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([
			255,
			255,
			255,
			255
		]));
		canvas.addEventListener("webglcontextlost", () => this.lost = true);
	}
	/** A renderer with a canvas of its own, or null where WebGL 2 or the shader is not available. */
	static create() {
		try {
			const canvas = typeof document !== "undefined" ? document.createElement("canvas") : typeof OffscreenCanvas !== "undefined" ? new OffscreenCanvas(1, 1) : null;
			const gl = canvas?.getContext("webgl2", {
				premultipliedAlpha: true,
				antialias: true
			});
			if (!canvas || !gl) return null;
			const vs = compile(gl, gl.VERTEX_SHADER, VERTEX);
			const link = (source) => {
				const fs = compile(gl, gl.FRAGMENT_SHADER, source);
				const program = gl.createProgram();
				if (!vs || !fs || !program) return null;
				gl.attachShader(program, vs);
				gl.attachShader(program, fs);
				gl.bindAttribLocation(program, 0, "aPos");
				gl.bindAttribLocation(program, 1, "aUV");
				gl.linkProgram(program);
				return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
			};
			const program = link(FRAGMENT);
			if (!program) return null;
			return new LitRenderer(canvas, gl, program, link(BLUR_FRAGMENT));
		} catch {
			return null;
		}
	}
	at(name) {
		if (!this.uniforms.has(name)) this.uniforms.set(name, this.gl.getUniformLocation(this.program, name));
		return this.uniforms.get(name);
	}
	/** The texture of a picture, uploaded once (colors premultiplied by their opacity; a relief's directions as they are). */
	texture(image, premultiply) {
		const known = this.textures.get(image);
		if (known) return known;
		const gl = this.gl;
		const texture = gl.createTexture();
		if (!texture) return null;
		this.bind(this.unit, texture);
		gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, premultiply);
		gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
		this.wraps.set(texture, gl.CLAMP_TO_EDGE);
		this.textures.set(image, texture);
		return texture;
	}
	/**
	* Draws `doc` at `pose` through `base`, for a canvas `width` by `height` pixels, on this renderer's own canvas cut to
	* the box the animation covers there (so a small sprite costs a small copy), and hands the drawing to `copy` once, to
	* lay onto the target (Normal, at full opacity). Where blends change (`blendRuns`) each blended run (a blended layer,
	* group or nested animation, an Afterimage copy) is drawn on a texture of its own and laid over what is drawn so far
	* with its blend and opacity, all on the graphics card: a blended layer mixes with the animation under it, not with
	* the target's own drawing. (It was one copy onto the target per run, each waiting for the graphics card: five or six
	* a frame took 25 ms in a trace of 2026-12-04.) Answers false when it could not draw (a lost context): the caller
	* draws with Canvas2D. Without a light anywhere in it, the animation is drawn at full light, as it is.
	*/
	render(doc, pose, base, width, height, copy, options = {}) {
		const gl = this.gl;
		if (this.lost || gl.isContextLost()) return false;
		const scene = buildScene(doc, pose, base, options);
		gl.useProgram(this.program);
		const lit = scene.lights.length > 0;
		const lights = lightUniforms(scene.lights);
		gl.uniform3fv(this.at("uAmbient"), lit ? lights.ambient : [
			1,
			1,
			1
		]);
		gl.uniform1i(this.at("uDirCount"), lights.dirCount);
		if (lights.dirCount) {
			gl.uniform3fv(this.at("uDirTo"), lights.dirTo);
			gl.uniform3fv(this.at("uDirColor"), lights.dirColor);
		}
		gl.uniform1i(this.at("uPointCount"), lights.pointCount);
		if (lights.pointCount) {
			gl.uniform4fv(this.at("uPointPos"), lights.pointPos);
			gl.uniform4fv(this.at("uPointColor"), lights.pointColor);
			gl.uniform4fv(this.at("uPointSpot"), lights.pointSpot);
		}
		gl.uniform1i(this.at("uColor"), 0);
		gl.uniform1i(this.at("uNormal"), 1);
		gl.uniform1i(this.at("uDst"), 2);
		gl.enable(gl.BLEND);
		const runs = blendRuns(scene.items);
		const box = coveredBox(scene.items, width, height);
		if (!box.width || !box.height) return !gl.isContextLost();
		const c = this.canvas;
		if (box.width > c.width || box.height > c.height || c.width > box.width * 2 || c.height > box.height * 2) {
			c.width = Math.max(1, box.width);
			c.height = Math.max(1, box.height);
		}
		const layer = runs.some((run) => run.items[0]?.composite) ? this.layerFor(c, 0) : null;
		const screen = scene.screen && this.blurProgram ? this.layerFor(c, 3) : null;
		const quad = layer || screen ? this.upload(scene.items, c, box) : this.upload(scene.items);
		/** Where the animation is drawn: the canvas, or the screen effects' texture. */
		const target = screen?.framebuffer ?? null;
		gl.enable(gl.SCISSOR_TEST);
		gl.viewport(0, c.height - box.height, box.width, box.height);
		gl.scissor(0, c.height - box.height, box.width, box.height);
		gl.uniform2f(this.at("uSize"), box.width, box.height);
		gl.uniform2f(this.at("uOffset"), box.x, box.y);
		gl.clearColor(0, 0, 0, 0);
		gl.bindFramebuffer(gl.FRAMEBUFFER, null);
		gl.clear(gl.COLOR_BUFFER_BIT);
		if (screen) {
			gl.bindFramebuffer(gl.FRAMEBUFFER, target);
			gl.clear(gl.COLOR_BUFFER_BIT);
		}
		for (const run of runs) {
			const separate = layer && run.items[0]?.composite;
			const own = separate ? coveredBox(run.items, width, height) : null;
			if (own && (!own.width || !own.height)) continue;
			const scissor = own ? {
				x: own.x - box.x,
				y: c.height - (own.y - box.y) - own.height,
				width: own.width,
				height: own.height
			} : null;
			if (separate && scissor) {
				gl.scissor(scissor.x, scissor.y, scissor.width, scissor.height);
				gl.bindFramebuffer(gl.FRAMEBUFFER, layer.framebuffer);
				gl.clear(gl.COLOR_BUFFER_BIT);
			}
			for (const item of run.items) {
				if (item.mask) continue;
				this.blendFor(item.blend);
				if (readsDst(item.blend)) this.readDst(c, glBox(coveredBox([item], Infinity, Infinity), c, box));
				this.drawItem(item, firstLightFor(lights.pointOrder, item.order));
			}
			if (separate && run.items.some((item) => item.mask)) this.cutToMask(layer, run.items, lights.pointOrder, c, box, scissor, quad);
			if (separate) {
				const done = this.blurred(layer, run, c, box, scissor, quad);
				gl.bindFramebuffer(gl.FRAMEBUFFER, target);
				if (readsDst(run.blend)) this.readDst(c, scissor);
				this.drawLayer(done.texture, run.blend, run.alpha, quad);
				if (done.bloom) this.drawLayer(done.bloom.texture, "add", run.alpha * done.bloom.strength, quad);
				gl.scissor(0, c.height - box.height, box.width, box.height);
			}
		}
		if (screen && scene.screen) {
			const whole = {
				x: 0,
				y: c.height - box.height,
				width: box.width,
				height: box.height
			};
			const done = this.blurred(screen, scene.screen, c, box, whole, quad);
			gl.bindFramebuffer(gl.FRAMEBUFFER, null);
			this.drawLayer(done.texture, "normal", 1, quad);
			if (done.bloom) this.drawLayer(done.bloom.texture, "add", done.bloom.strength, quad);
		}
		gl.disable(gl.SCISSOR_TEST);
		if (gl.isContextLost()) return false;
		copy(box, "normal", 1);
		return !gl.isContextLost();
	}
	/**
	* The textures a blended run is drawn on (0) and blurred through (0 and 1 in turn, a Bloom's glow in 2), and the one
	* the whole animation is drawn on when the camera has screen effects (3), each as big as the canvas (made again when
	* the canvas changes size). Filtered linearly, so a blur's taps can fall between pixels; laid down pixel
	* for pixel, that changes nothing.
	*/
	layers = [
		null,
		null,
		null,
		null
	];
	layerFor(c, index) {
		const gl = this.gl;
		const known = this.layers[index];
		if (known && known.w === c.width && known.h === c.height) return known;
		const texture = known?.texture ?? gl.createTexture();
		const framebuffer = known?.framebuffer ?? gl.createFramebuffer();
		if (!texture || !framebuffer) return null;
		this.bind(this.unit, texture);
		gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, c.width, c.height, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
		this.wraps.set(texture, gl.CLAMP_TO_EDGE);
		gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer);
		gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);
		const complete = gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE;
		gl.bindFramebuffer(gl.FRAMEBUFFER, null);
		const made = {
			framebuffer,
			texture,
			w: c.width,
			h: c.height
		};
		this.layers[index] = made;
		return complete ? made : null;
	}
	/**
	* A run's texture blurred (plan 035, "Effects"): smeared along the way it moves, blurred softly along x and then y,
	* then a Tilt-shift's blur (along x and y, each pixel by how far it is from the sharp band), each pass from one texture
	* into the other. A Bloom then takes its bright parts into a third texture and blurs them there. Answers the texture
	* that holds the result (the run's own when it is not blurred, or the blur cannot be done) and the bloom to add over
	* it, with its strength.
	*/
	blurred(layer, run, c, box, own, quad) {
		const program = this.blurProgram;
		if (!program || !run.blur && !run.motion && !run.tilt && !run.bloom) return { texture: layer.texture };
		const other = this.layerFor(c, 1);
		const third = run.bloom ? this.layerFor(c, 2) : null;
		if (!other) return { texture: layer.texture };
		const gl = this.gl;
		const passes = [];
		/** A Gaussian of `sigma` pixels along x then y: three sigmas each way, taps a pixel apart or further past the most. */
		const gaussian = (sigma, mode, into) => {
			const spacing = Math.max(1, sigma * 3 / MAX_BLUR_TAPS);
			const taps = Math.ceil(sigma * 3 / spacing);
			const at = sigma / spacing;
			passes.push({
				step: [spacing, 0],
				taps,
				mode,
				sigma: at,
				...into ? { into } : {}
			});
			passes.push({
				step: [0, spacing],
				taps,
				mode,
				sigma: at,
				...into ? { into } : {}
			});
		};
		if (run.motion) {
			const steps = motionSteps(Math.hypot(run.motion[0], run.motion[1]));
			passes.push({
				step: [run.motion[0] / steps, run.motion[1] / steps],
				taps: steps,
				mode: 1,
				sigma: 1
			});
		}
		if (run.blur) gaussian(run.blur, 0);
		if (run.tilt) gaussian(run.tilt.blur, 2);
		if (run.bloom && third) {
			passes.push({
				step: [0, 0],
				taps: 0,
				mode: 3,
				sigma: 1,
				into: "bloom"
			});
			gaussian(run.bloom.radius, 0, "bloom");
		}
		gl.useProgram(program);
		const at = (name) => {
			let known = this.blurUniforms.get(name);
			if (known === void 0) this.blurUniforms.set(name, known = gl.getUniformLocation(program, name));
			return known;
		};
		gl.uniform2f(at("uSize"), box.width, box.height);
		gl.uniform2f(at("uOffset"), box.x, box.y);
		gl.uniform1i(at("uSrc"), 0);
		if (run.tilt) gl.uniform2f(at("uTilt"), run.tilt.y, run.tilt.half);
		if (run.bloom) gl.uniform1f(at("uThreshold"), run.bloom.threshold);
		const [hw, hh] = [.5 / c.width, .5 / c.height];
		gl.uniform4f(at("uClamp"), own.x / c.width + hw, own.y / c.height + hh, (own.x + own.width) / c.width - hw, (own.y + own.height) / c.height - hh);
		gl.disable(gl.BLEND);
		const surfaces = [
			layer,
			other,
			...third ? [third] : []
		];
		let from = layer;
		let glow = null;
		for (const pass of passes) {
			const source = pass.into ? glow ?? from : from;
			const to = surfaces.find((t) => t !== from && t !== glow);
			if (!to) break;
			gl.bindFramebuffer(gl.FRAMEBUFFER, to.framebuffer);
			gl.clear(gl.COLOR_BUFFER_BIT);
			this.useTexture(0, source.texture, gl.CLAMP_TO_EDGE);
			gl.uniform2f(at("uStep"), pass.step[0] / c.width, -pass.step[1] / c.height);
			gl.uniform1i(at("uTaps"), Math.min(MAX_BLUR_TAPS, pass.taps));
			gl.uniform1i(at("uMode"), pass.mode);
			gl.uniform1f(at("uSigma"), pass.sigma);
			gl.drawArrays(gl.TRIANGLES, quad, 6);
			if (pass.into) glow = to;
			else from = to;
		}
		gl.enable(gl.BLEND);
		gl.useProgram(this.program);
		return {
			texture: from.texture,
			...glow && run.bloom ? { bloom: {
				texture: glow.texture,
				strength: run.bloom.strength
			} } : {}
		};
	}
	/**
	* A masked group's run cut to its masks: they are drawn on a texture of their own, which is then laid over the run's
	* with a blend that keeps the run only as far as the masks are opaque (`destination-in`), copied through the blur
	* program as it is (the lit shader leaves out clear pixels, which would leave the run uncut there).
	*/
	cutToMask(layer, items, pointOrder, c, box, own, quad) {
		const gl = this.gl;
		const program = this.blurProgram;
		const mask = this.layerFor(c, 2);
		if (!program || !mask) return;
		gl.bindFramebuffer(gl.FRAMEBUFFER, mask.framebuffer);
		gl.clear(gl.COLOR_BUFFER_BIT);
		for (const item of items) {
			if (!item.mask) continue;
			this.blendFor(item.blend);
			if (readsDst(item.blend)) this.readDst(c, glBox(coveredBox([item], Infinity, Infinity), c, box));
			this.drawItem(item, firstLightFor(pointOrder, item.order));
		}
		gl.bindFramebuffer(gl.FRAMEBUFFER, layer.framebuffer);
		gl.useProgram(program);
		const at = (name) => {
			let known = this.blurUniforms.get(name);
			if (known === void 0) this.blurUniforms.set(name, known = gl.getUniformLocation(program, name));
			return known;
		};
		gl.uniform2f(at("uSize"), box.width, box.height);
		gl.uniform2f(at("uOffset"), box.x, box.y);
		gl.uniform1i(at("uSrc"), 0);
		const [hw, hh] = [.5 / c.width, .5 / c.height];
		gl.uniform4f(at("uClamp"), own.x / c.width + hw, own.y / c.height + hh, (own.x + own.width) / c.width - hw, (own.y + own.height) / c.height - hh);
		gl.uniform1i(at("uMode"), 4);
		this.useTexture(0, mask.texture, gl.CLAMP_TO_EDGE);
		this.blendKey = "";
		gl.blendFunc(gl.ZERO, gl.SRC_ALPHA);
		gl.drawArrays(gl.TRIANGLES, quad, 6);
		gl.useProgram(this.program);
	}
	blurUniforms = /* @__PURE__ */ new Map();
	/**
	* Lays a blended run's texture over what is drawn, with its blend and opacity (colors premultiplied), through the
	* same shader at full glow (its colors as they are). Multiply is the full sum, `s·d + d·(1 − sa) + s·(1 − da)`, in
	* two passes, so over nothing it shows as it is, as Canvas2D's multiply does. Destination-dependent modes read a copy of what
	* is drawn (`readDst`, made first by the caller).
	*/
	drawLayer(texture, blend, alpha, quad) {
		const gl = this.gl;
		this.uniform("uPointFrom", 0);
		this.useTexture(0, texture, gl.CLAMP_TO_EDGE);
		this.useTexture(1, this.white, gl.CLAMP_TO_EDGE);
		this.uniform("uHasNormal", 0);
		this.uniform("uTint", WHITE3);
		this.uniform("uFill", NO_FILL);
		this.uniform("uFlash", NO_FILL);
		this.uniform("uAlpha", alpha, true);
		this.uniform("uEmissive", 1, true);
		this.uniform("uTurn", NO_TURN);
		if (blend === "multiply") {
			this.blendKey = "";
			this.uniform("uDstBlend", 0);
			gl.blendFuncSeparate(gl.DST_COLOR, gl.ONE_MINUS_SRC_ALPHA, gl.ZERO, gl.ONE);
			gl.drawArrays(gl.TRIANGLES, quad, 6);
			gl.blendFuncSeparate(gl.ONE_MINUS_DST_ALPHA, gl.ONE, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
		} else this.blendFor(blend === "normal" ? void 0 : blend);
		gl.drawArrays(gl.TRIANGLES, quad, 6);
	}
	/**
	* Every item's triangles (and, for blended runs, the quad a run's texture is laid with: the box in the canvas's top
	* left corner, the texture's rows counting from the bottom) in one buffer, uploaded once a frame; each draw takes its
	* part. Answers where the quad starts. (Two uploads and two new arrays a picture, every frame, were much of the
	* renderer's own time.)
	*/
	upload(items, c, box) {
		const gl = this.gl;
		let count = box ? 6 : 0;
		for (const item of items) count += item.positions.length >> 1;
		if (this.posData.length < count * 2) {
			const size = Math.max(count * 2, this.posData.length * 2, 1024);
			this.posData = new Float32Array(size);
			this.uvData = new Float32Array(size);
		}
		let at = 0;
		this.firsts.clear();
		for (const item of items) {
			this.firsts.set(item, at >> 1);
			this.posData.set(item.positions, at);
			this.uvData.set(item.uvs, at);
			at += item.positions.length;
		}
		const quad = at >> 1;
		if (c && box) {
			const [x0, y0, x1, y1] = [
				box.x,
				box.y,
				box.x + box.width,
				box.y + box.height
			];
			const u1 = box.width / c.width;
			const [vTop, vBottom] = [1, (c.height - box.height) / c.height];
			this.posData.set([
				x0,
				y0,
				x1,
				y0,
				x0,
				y1,
				x0,
				y1,
				x1,
				y0,
				x1,
				y1
			], at);
			this.uvData.set([
				0,
				vTop,
				u1,
				vTop,
				0,
				vBottom,
				0,
				vBottom,
				u1,
				vTop,
				u1,
				vBottom
			], at);
			at += 12;
		}
		gl.bindBuffer(gl.ARRAY_BUFFER, this.posBuffer);
		gl.bufferData(gl.ARRAY_BUFFER, this.posData, gl.DYNAMIC_DRAW, 0, at);
		gl.enableVertexAttribArray(this.posAt);
		gl.vertexAttribPointer(this.posAt, 2, gl.FLOAT, false, 0, 0);
		gl.bindBuffer(gl.ARRAY_BUFFER, this.uvBuffer);
		gl.bufferData(gl.ARRAY_BUFFER, this.uvData, gl.DYNAMIC_DRAW, 0, at);
		gl.enableVertexAttribArray(this.uvAt);
		gl.vertexAttribPointer(this.uvAt, 2, gl.FLOAT, false, 0, 0);
		return quad;
	}
	/**
	* Copies what the bound framebuffer holds in `region` (GL's pixels, rows from the bottom) onto unit 2, where Lighten
	* and Darken read it at the same place. Unit 0 is left active, so a picture uploaded next does not take its place.
	*/
	readDst(c, region) {
		const gl = this.gl;
		if (!region.width || !region.height) return;
		const dst = this.dst;
		if (!dst || dst.w !== c.width || dst.h !== c.height) {
			const texture = dst?.texture ?? gl.createTexture();
			if (!texture) return;
			this.useTexture(2, texture, gl.CLAMP_TO_EDGE);
			gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, c.width, c.height, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
			gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
			gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
			this.dst = {
				texture,
				w: c.width,
				h: c.height
			};
		} else this.useTexture(2, dst.texture, gl.CLAMP_TO_EDGE);
		gl.copyTexSubImage2D(gl.TEXTURE_2D, 0, region.x, region.y, region.x, region.y, region.width, region.height);
		gl.activeTexture(gl.TEXTURE0);
		this.unit = 0;
	}
	/** Binds `texture` on `unit` with its edges wrapped as asked, skipping what is already so. */
	useTexture(unit, texture, wrap) {
		const gl = this.gl;
		if (this.unit !== unit) {
			gl.activeTexture(gl.TEXTURE0 + unit);
			this.unit = unit;
		}
		this.bind(unit, texture);
		if (texture && this.wraps.get(texture) !== wrap) {
			gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wrap);
			gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, wrap);
			this.wraps.set(texture, wrap);
		}
	}
	bind(unit, texture) {
		if (this.bound[unit] === texture) return;
		this.gl.bindTexture(this.gl.TEXTURE_2D, texture);
		this.bound[unit] = texture;
	}
	/** Sets a uniform (an int, or a float with `float`; three, four or a 2×2 matrix), skipping an unchanged value. */
	uniform(name, value, float = false) {
		const known = this.values.get(name);
		if (typeof value === "number") {
			if (known === value) return;
			this.values.set(name, value);
			if (float) this.gl.uniform1f(this.at(name), value);
			else this.gl.uniform1i(this.at(name), value);
			return;
		}
		if (Array.isArray(known) && known.length === value.length && known.every((v, i) => v === value[i])) return;
		const copy = [...value];
		this.values.set(name, copy);
		const at = this.at(name);
		if (name === "uTurn") this.gl.uniformMatrix2fv(at, false, copy);
		else if (value.length === 3) this.gl.uniform3fv(at, copy);
		else this.gl.uniform4fv(at, copy);
	}
	/**
	* The blend function for an item inside its run (colors are premultiplied). Add adds; Screen adds what is left to
	* light; Multiply darkens what is under it, where something is (over nothing it is lost, as a run is cleared clear;
	* only a blend inside a blended group meets that). Destination-dependent modes are worked out in the shader from a copy of
	* what is under them, and replace it.
	*/
	blendFor(blend) {
		const gl = this.gl;
		const key = blend ?? "normal";
		if (this.blendKey === key) return;
		this.blendKey = key;
		this.uniform("uDstBlend", DST_BLEND[key] ?? 0);
		if (readsDst(blend)) gl.blendFunc(gl.ONE, gl.ZERO);
		else if (blend === "add") gl.blendFunc(gl.ONE, gl.ONE);
		else if (blend === "screen") gl.blendFuncSeparate(gl.ONE, gl.ONE_MINUS_SRC_COLOR, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
		else if (blend === "multiply") gl.blendFuncSeparate(gl.DST_COLOR, gl.ONE_MINUS_SRC_ALPHA, gl.ZERO, gl.ONE);
		else gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
	}
	drawItem(item, firstLight) {
		const gl = this.gl;
		if (!item.positions.length) return;
		this.uniform("uPointFrom", firstLight);
		const wrap = item.repeat ? gl.REPEAT : gl.CLAMP_TO_EDGE;
		const color = item.image ? this.texture(item.image, true) : this.white;
		const normal = item.normal ? this.texture(item.normal, false) : null;
		this.useTexture(0, color, wrap);
		this.useTexture(1, normal ?? this.white, wrap);
		this.uniform("uHasNormal", normal ? 1 : 0);
		const [r, g, b] = item.color ?? WHITE3;
		const tint = item.tint;
		this.uniform("uTint", tint ? [
			r * tint[0],
			g * tint[1],
			b * tint[2]
		] : item.color ?? WHITE3);
		this.uniform("uFill", item.fill ? [...item.fill, 1] : NO_FILL);
		this.uniform("uFlash", item.flash ?? NO_FILL);
		this.uniform("uAlpha", item.alpha, true);
		this.uniform("uEmissive", item.emissive, true);
		this.uniform("uTurn", item.turn);
		gl.drawArrays(gl.TRIANGLES, this.firsts.get(item) ?? 0, item.positions.length >> 1);
	}
};
//#endregion
//#region ../animation/src/renderAnimation.ts
/**
* Draws an animation the best way the host can (plan 035, "Lighting"), as PixiJS, Rive and the Spine player do: with
* the WebGL renderer wherever there is WebGL 2, lit or not (the graphics card turns, scales and blends large pictures
* where Canvas2D lags), drawn on a canvas of its own cut to the animation's box and copied onto `ctx` (so a game drawing
* with Canvas2D needs nothing else), then its pivots and bones over it with Canvas2D. Without WebGL, or when it fails,
* Canvas2D draws it, with the rough light preview. One WebGL renderer serves every animation on the page. Answers which
* one drew.
*/
var lit;
/** How many lost WebGL contexts have been replaced; past `MAX_RETRIES` it stays on Canvas2D. */
var retries = 0;
var MAX_RETRIES = 3;
function renderAnimation(ctx, doc, pose, options = {}) {
	const { webgl, ...rest } = options;
	const canvas = ctx.canvas;
	const base = options.base ?? IDENTITY;
	if (webgl !== false && canvas && lit !== null) {
		lit ??= LitRenderer.create();
		const renderer = lit;
		const drew = renderer?.render(doc, pose, base, canvas.width, canvas.height, (box, blend, alpha) => {
			ctx.save();
			ctx.setTransform(1, 0, 0, 1, 0, 0);
			ctx.globalAlpha = alpha;
			ctx.globalCompositeOperation = compositeOf(blend);
			ctx.drawImage(renderer.canvas, 0, 0, box.width, box.height, box.x, box.y, box.width, box.height);
			ctx.restore();
		}, {
			...options.image ? { image: options.image } : {},
			...options.animation ? { animation: options.animation } : {},
			...options.placeholders !== void 0 ? { placeholders: options.placeholders } : {},
			...options.alpha !== void 0 ? { alpha: options.alpha } : {}
		}) ?? false;
		if (renderer && drew) {
			if (options.pivots || options.bones) renderCanvas2D(ctx, doc, pose, {
				...rest,
				overlaysOnly: true
			});
			return "webgl";
		}
		lit = renderer && retries++ < MAX_RETRIES ? void 0 : null;
	}
	renderCanvas2D(ctx, doc, pose, rest);
	return "canvas";
}
//#endregion
//#region ../animation/src/constraint.ts
/**
* Whether a bone is a foot: a short end bone (no bone inside it) of a limb of two bones, such as a foot at the end of
* a shin that is inside a thigh. A forearm is not one (it is nearly as long as its arm), and a hand is not a bone.
*/
function isFoot(doc, id) {
	const bone = doc.nodes.find((n) => n.id === id);
	if (bone?.type !== "bone" || !bone.parent) return false;
	if (doc.nodes.some((n) => n.parent === id && n.type === "bone")) return false;
	const lower = doc.nodes.find((n) => n.id === bone.parent);
	if (lower?.type !== "bone" || !lower.parent) return false;
	return doc.nodes.find((n) => n.id === lower.parent)?.type === "bone" && bone.length <= lower.length * .6;
}
/** The lower bone of the limb a bone belongs to for pinning: a foot belongs to its shin, any other bone to itself. */
var limbOf = (doc, id) => isFoot(doc, id) ? doc.nodes.find((n) => n.id === id)?.parent ?? id : id;
/** The IK constraint that turns the bone `lowerId` (the lower of its two bones, or its foot), if it has one. */
function constraintOf(doc, boneId) {
	const lowerId = limbOf(doc, boneId);
	return ikConstraintsOf(doc).find((c) => c.bones[1] === lowerId || c.foot === boneId);
}
/** Whether a bone can be pinned: it is inside another bone (a shin in a thigh) and has no constraint yet. A foot pins its leg. */
function canPin(doc, boneId) {
	const lowerId = limbOf(doc, boneId);
	const lower = doc.nodes.find((n) => n.id === lowerId);
	const upper = lower?.type === "bone" ? doc.nodes.find((n) => n.id === lower.parent) : void 0;
	return lower?.type === "bone" && upper?.type === "bone";
}
/**
* Pins the tip of a bone where it is: a target anchor is put there, outside the body (so moving the hips does not move
* it), and a two-bone IK constraint ties the bone and the one it is inside to it. From then on the limb reaches the
* target whatever the body does, and moving or keying the target moves the limb. A nearly straight limb bends the way
* the bone inside the pinned one (a foot) points.
*/
function pinLimb(doc, pose, boneId) {
	if (!canPin(doc, boneId) || constraintOf(doc, boneId)) return null;
	const lowerId = limbOf(doc, boneId);
	const lower = doc.nodes.find((n) => n.id === lowerId);
	const entry = poseOf(pose, lowerId);
	if (lower?.type !== "bone" || !lower.parent || !entry) return null;
	const [x, y] = applyToPoint(entry.matrix, lower.length, 0);
	const foot = isFoot(doc, boneId) ? doc.nodes.find((n) => n.id === boneId) : doc.nodes.find((n) => n.parent === lowerId && n.type === "bone" && isFoot(doc, n.id));
	const footPose = foot ? poseOf(pose, foot.id) : void 0;
	const bend = bendSideOf(doc, pose, lowerId, footPose ? {
		x: footPose.matrix[0],
		y: footPose.matrix[1]
	} : void 0);
	if (bend === null) return null;
	const target = uniqueNodeId(doc, `${lowerId}-target`);
	const withTarget = addNode(doc, {
		id: target,
		type: "anchor",
		x: Math.round(x * 10) / 10,
		y: Math.round(y * 10) / 10,
		...footPose ? { rotation: Math.round(Math.atan2(footPose.matrix[1], footPose.matrix[0]) * 180 / Math.PI * 10) / 10 } : {}
	});
	if (!withTarget) return null;
	const ids = new Set((withTarget.constraints ?? []).map((c) => c.id));
	let id = `${lowerId}-ik`;
	for (let n = 2; ids.has(id); n++) id = `${lowerId}-ik-${n}`;
	const constraint = {
		id,
		type: "ik",
		bones: [lower.parent, lowerId],
		target,
		bend,
		...foot ? { foot: foot.id } : {}
	};
	return {
		doc: {
			...withTarget,
			constraints: [...withTarget.constraints ?? [], constraint]
		},
		target
	};
}
/**
* Takes the constraint off a bone, and its target with it when that is a bare anchor (what pinning made), so the limb
* goes back to the turns it has of its own.
*/
function unpinLimb(doc, boneId) {
	const c = constraintOf(doc, boneId);
	if (!c) return null;
	const target = doc.nodes.find((n) => n.id === c.target);
	const bare = target?.type === "anchor" && !doc.nodes.some((n) => n.parent === target.id);
	const rest = doc.constraints.filter((x) => x !== c);
	const next = { ...doc };
	if (rest.length) next.constraints = rest;
	else delete next.constraints;
	return bare ? removeNodes(next, [c.target]) ?? next : next;
}
//#endregion
//#region ../animation/src/origin.ts
var RAD$2 = Math.PI / 180;
var round2 = (n) => Math.round(n * 100) / 100;
/**
* Moves a group's pivot (its `origin`) to a point in the group's own pixels, without moving anything on the stage:
* the group's place changes by the same amount, as it would if the pivot of a picture were moved. The children are not
* touched. The point is in the space the children are placed in, so it does not depend on what a clip adds.
*/
function setOrigin(doc, id, to) {
	const node = doc.nodes.find((n) => n.id === id);
	if (!node || node.type !== "group") return null;
	const [ox, oy] = node.origin ?? [0, 0];
	const dx = to.x - ox;
	const dy = to.y - oy;
	const scale = node.scale ?? 1;
	const scaleY = node.scaleY ?? node.scale ?? 1;
	const cos = Math.cos((node.rotation ?? 0) * RAD$2);
	const sin = Math.sin((node.rotation ?? 0) * RAD$2);
	const x = (node.x ?? 0) + cos * scale * dx - sin * scaleY * dy;
	const y = (node.y ?? 0) + sin * scale * dx + cos * scaleY * dy;
	const next = { ...node };
	const at = [round2(to.x), round2(to.y)];
	if (at[0] === 0 && at[1] === 0) delete next.origin;
	else next.origin = at;
	const rx = round2(x);
	const ry = round2(y);
	if (rx === 0) delete next.x;
	else next.x = rx;
	if (ry === 0) delete next.y;
	else next.y = ry;
	return {
		...doc,
		nodes: doc.nodes.map((n) => n.id === id ? next : n)
	};
}
/**
* The center of what a group holds, at rest, in the group's own pixels: the middle of the box around its pictures'
* corners (or around the pivots of its parts when it holds no pictures). `null` when it holds nothing.
*/
function contentCenter(doc, id, sizeOf) {
	const group = doc.nodes.find((n) => n.id === id);
	if (!group || group.type !== "group") return null;
	const pose = samplePose(doc, { time: 0 });
	const inside = new Set(withDescendants(doc, id));
	inside.delete(id);
	if (inside.size === 0) return null;
	const mine = hierarchyOf(doc).findIndex((e) => e.node.id === id);
	const inverse = mine < 0 || !pose[mine] ? null : invert(pose[mine].matrix);
	if (!inverse) return null;
	let minX = Infinity;
	let minY = Infinity;
	let maxX = -Infinity;
	let maxY = -Infinity;
	const take = (p) => {
		const [x, y] = applyToPoint(inverse, p.x, p.y);
		minX = Math.min(minX, x);
		minY = Math.min(minY, y);
		maxX = Math.max(maxX, x);
		maxY = Math.max(maxY, y);
	};
	const boxes = boxesOf(doc, pose, sizeOf).filter((b) => inside.has(b.id));
	const drawn = boxes.filter((b) => b.corners);
	for (const b of drawn.length ? drawn : boxes) if (b.corners) b.corners.forEach(take);
	else take(b.pivot);
	if (!Number.isFinite(minX)) return null;
	return {
		x: (minX + maxX) / 2,
		y: (minY + maxY) / 2
	};
}
/** Puts a group's pivot in the middle of what it holds. Nothing changes on the stage. `null` for an empty group. */
function centerOrigin(doc, id, sizeOf) {
	const center = contentCenter(doc, id, sizeOf);
	return center ? setOrigin(doc, id, center) : null;
}
//#endregion
//#region ../animation/src/clipboard.ts
/**
* Copy and paste of layers and of keys, as text, so they can go between animations (and into a note). Both are plain
* functions of documents like the other edits: a paste gives a new document, or `null` when it does not fit.
*/
var MAX_NODES = 2e3;
var MAX_CLIPS = 64;
var MAX_PARTS_PASTE = 32;
/** The layers (and everything inside them) with what the clips do to them, ready to paste. `null` when nothing is chosen. */
function copyLayers(doc, ids) {
	const chosen = new Set(ids.flatMap((id) => withDescendants(doc, id)));
	if (!chosen.size) return null;
	const nodes = doc.nodes.filter((n) => chosen.has(n.id)).map((n) => {
		const copy = clone$1(n);
		if (copy.parent !== void 0 && !chosen.has(copy.parent)) delete copy.parent;
		return copy;
	});
	const clips = [];
	for (const clip of doc.clips ?? []) {
		const tracks = {};
		for (const id of chosen) if (clip.tracks[id]) tracks[id] = clone$1(clip.tracks[id]);
		const frames = {};
		for (const id of chosen) if (clip.frames?.[id]) frames[id] = clone$1(clip.frames[id]);
		const framed = Object.keys(frames).length > 0;
		if (Object.keys(tracks).length || framed || nodes.some((n) => n.type === "sprite" && (n.spriteLengths?.[clip.id] !== void 0 || n.spriteStarts?.[clip.id] !== void 0 || n.spriteOverrides?.[clip.id] !== void 0))) clips.push({
			id: clip.id,
			length: clip.length,
			loop: clip.loop,
			tracks,
			...framed ? { frames } : {}
		});
	}
	const parts = {};
	for (const n of nodes) {
		const id = partPlayedBy(n);
		if (id !== null && doc.parts?.[id]) parts[id] = clone$1(doc.parts[id]);
	}
	return {
		format: "vortex-animation-layers",
		version: 1,
		nodes,
		clips,
		...Object.keys(parts).length ? { parts } : {}
	};
}
/** Reads text as copied layers, or `null` when it is something else. */
function parseLayerClipboard(text) {
	try {
		const parsed = LayerClipboardSchema.safeParse(JSON.parse(text));
		return parsed.success ? parsed.data : null;
	} catch {
		return null;
	}
}
/**
* Pastes layers as the last (front-most) children of `parent`, or at the top level. They get new ids where theirs are
* taken, and their keys join the clips of the same name (a clip the document lacks is added). `ids` are the new ids of
* the pasted top-level layers.
*/
function pasteLayers(doc, board, parent, offset = 0) {
	if (parent !== void 0 && !doc.nodes.some((n) => n.id === parent)) return null;
	if (doc.nodes.length + board.nodes.length > MAX_NODES) return null;
	const renamed = /* @__PURE__ */ new Map();
	const added = [];
	for (const node of board.nodes) {
		const taken = {
			...doc,
			nodes: [...doc.nodes, ...added]
		};
		renamed.set(node.id, uniqueNodeId(taken, node.id));
		added.push({
			...node,
			id: renamed.get(node.id)
		});
	}
	let withParts = doc;
	const partIds = /* @__PURE__ */ new Map();
	for (const [id, part] of Object.entries(board.parts ?? {})) {
		const same = withParts.parts?.[id];
		if (same && JSON.stringify(same) === JSON.stringify(part)) {
			partIds.set(id, id);
			continue;
		}
		const to = uniquePartId(withParts, id);
		withParts = {
			...withParts,
			parts: {
				...withParts.parts ?? {},
				[to]: part
			}
		};
		partIds.set(id, to);
	}
	if (Object.keys(withParts.parts ?? {}).length > MAX_PARTS_PASTE) return null;
	const roots = [];
	const pasted = board.nodes.map((node, i) => {
		const copy = { ...added[i] };
		const inner = partPlayedBy(copy);
		if ((copy.type === "instance" || copy.type === "emitter") && inner !== null && partIds.has(inner)) copy.src = partRef(partIds.get(inner));
		if (node.parent !== void 0 && renamed.has(node.parent)) copy.parent = renamed.get(node.parent);
		else {
			if (parent === void 0) delete copy.parent;
			else copy.parent = parent;
			roots.push(copy.id);
			if (offset && doc.nodes.some((n) => n.id === node.id)) {
				copy.x = (copy.x ?? 0) + offset;
				copy.y = (copy.y ?? 0) + offset;
			}
		}
		return copy;
	});
	let clips = doc.clips ?? [];
	for (const source of board.clips) {
		const tracks = {};
		for (const [id, own] of Object.entries(source.tracks)) if (renamed.has(id)) tracks[renamed.get(id)] = own;
		const frames = {};
		for (const [id, own] of Object.entries(source.frames ?? {})) if (renamed.has(id)) frames[renamed.get(id)] = own;
		const framed = Object.keys(frames).length > 0;
		if (!Object.keys(tracks).length && !framed && !board.nodes.some((n) => n.type === "sprite" && (n.spriteLengths?.[source.id] !== void 0 || n.spriteStarts?.[source.id] !== void 0 || n.spriteOverrides?.[source.id] !== void 0))) continue;
		const existing = clips.find((c) => c.id === source.id);
		if (existing) clips = clips.map((c) => c === existing ? {
			...c,
			tracks: {
				...c.tracks,
				...tracks
			},
			...framed ? { frames: {
				...c.frames ?? {},
				...frames
			} } : {}
		} : c);
		else if (clips.length < MAX_CLIPS) clips = [...clips, {
			id: source.id,
			length: source.length,
			loop: source.loop,
			nestedOnLoop: "restart",
			tracks,
			...framed ? { frames } : {}
		}];
	}
	const next = {
		...withParts,
		nodes: [...doc.nodes, ...pasted]
	};
	if (clips.length) next.clips = clips;
	return {
		doc: next,
		ids: roots
	};
}
/** Copies each chosen layer (with what is inside it) next to the original, in front of it. `ids` are the copies. */
function duplicateLayers(doc, ids) {
	const tops = ids.filter((id) => !ids.some((other) => other !== id && withDescendants(doc, other).includes(id)));
	let next = doc;
	const made = [];
	for (const id of tops) {
		const original = next.nodes.find((n) => n.id === id);
		const board = copyLayers(next, [id]);
		if (!original || !board) return null;
		const pasted = pasteLayers(next, board, original.parent);
		if (!pasted) return null;
		next = pasted.doc;
		const siblings = next.nodes.filter((n) => n.parent === original.parent && !pasted.ids.includes(n.id));
		const after = siblings[siblings.findIndex((n) => n.id === id) + 1];
		if (after) next = moveNode(next, pasted.ids[0], { before: after.id }) ?? next;
		made.push(...pasted.ids);
	}
	return made.length ? {
		doc: next,
		ids: made
	} : null;
}
/** The chosen keys, with their times relative to the earliest. */
function copyKeys(doc, clipId, refs) {
	const clip = doc.clips?.find((c) => c.id === clipId);
	if (!clip || !refs.length) return null;
	const found = [];
	const bends = [];
	const states = [];
	const frameKeys = [];
	for (const ref of refs) {
		if (ref.track === "frame") {
			const key = clip.tracks[ref.node]?.frame?.find((k) => Math.abs(k.t - ref.t) < KEY_EPSILON);
			if (key) frameKeys.push({
				node: ref.node,
				t: key.t,
				frame: key.frame,
				...key.play ? { play: true } : {}
			});
			continue;
		}
		if (ref.track === "state") {
			const key = clip.tracks[ref.node]?.state?.find((k) => Math.abs(k.t - ref.t) < KEY_EPSILON);
			if (key) states.push({
				node: ref.node,
				t: key.t,
				state: key.state,
				...key.restart ? { restart: true } : {}
			});
			continue;
		}
		if (ref.track === "deform") {
			const bend = clip.deform?.[ref.node]?.find((k) => Math.abs(k.t - ref.t) < KEY_EPSILON);
			if (bend) bends.push({
				node: ref.node,
				t: bend.t,
				offsets: bend.offsets.map(([x, y]) => [x, y]),
				...bend.ease ? { ease: bend.ease } : {},
				...bend.curve ? { curve: bend.curve } : {}
			});
			continue;
		}
		if (isClipKeyTrack(ref.track)) continue;
		const key = clip.tracks[ref.node]?.[ref.track]?.find((f) => Math.abs(f.t - ref.t) < KEY_EPSILON);
		if (key) found.push({
			node: ref.node,
			track: ref.track,
			t: key.t,
			value: key.value,
			...key.ease ? { ease: key.ease } : {},
			...key.curve ? { curve: key.curve } : {}
		});
	}
	if (!found.length && !bends.length && !states.length && !frameKeys.length) return null;
	const first = Math.min(...found.map((k) => k.t), ...bends.map((k) => k.t), ...states.map((k) => k.t), ...frameKeys.map((k) => k.t));
	const dt = (t) => Math.round((t - first) * 10) / 10;
	return {
		format: "vortex-animation-keys",
		version: 1,
		keys: found.map(({ t, ...rest }) => ({
			...rest,
			dt: dt(t)
		})),
		...bends.length ? { bends: bends.map(({ t, ...rest }) => ({
			...rest,
			dt: dt(t)
		})) } : {},
		...states.length ? { states: states.map(({ t, ...rest }) => ({
			...rest,
			dt: dt(t)
		})) } : {},
		...frameKeys.length ? { frameKeys: frameKeys.map(({ t, ...rest }) => ({
			...rest,
			dt: dt(t)
		})) } : {}
	};
}
/** Reads text as copied keys, or `null` when it is something else. */
function parseKeyClipboard(text) {
	try {
		const parsed = KeyClipboardSchema.safeParse(JSON.parse(text));
		return parsed.success ? parsed.data : null;
	} catch {
		return null;
	}
}
/**
* Pastes keys so the earliest lands at `t`. Keys copied from one layer go onto `target` (the selected layer); keys from
* several go onto the layers of the same name. `mirror` flips what turns or moves sideways (x, rotation, skew), for the
* other side of a walk cycle. A key that lands on another replaces it. `refs` are the pasted keys.
*/
function pasteKeys(doc, clipId, board, t, target, mirror = false) {
	const sources = /* @__PURE__ */ new Set([
		...board.keys.map((k) => k.node),
		...(board.bends ?? []).map((k) => k.node),
		...(board.states ?? []).map((k) => k.node),
		...(board.frameKeys ?? []).map((k) => k.node)
	]);
	let next = doc;
	const refs = [];
	for (const key of board.keys) {
		const node = sources.size === 1 && target !== void 0 ? target : key.node;
		if (!next?.nodes.some((n) => n.id === node)) continue;
		const flip = mirror && (key.track === "x" || key.track === "rotation" || key.track === "skew" || key.track === "facing");
		const at = t + key.dt;
		const made = setKey(next, clipId, node, key.track, at, flip ? -key.value : key.value, key.ease, key.curve);
		if (!made) continue;
		next = made;
		const clip = made.clips?.find((c) => c.id === clipId);
		refs.push({
			node,
			track: key.track,
			t: Math.min(Math.max(at, 0), clip?.length ?? at)
		});
	}
	for (const bend of board.bends ?? []) {
		const node = sources.size === 1 && target !== void 0 ? target : bend.node;
		const found = next?.nodes.find((n) => n.id === node);
		const mesh = found && (found.type === "image" || found.type === "sprite") ? found.mesh : void 0;
		const clip = next?.clips?.find((c) => c.id === clipId);
		if (!next || !mesh || !clip || mesh.points.length !== bend.offsets.length) continue;
		const at = Math.round(Math.min(Math.max(t + bend.dt, 0), clip.length));
		const keys = (clip.deform?.[node] ?? []).filter((k) => Math.abs(k.t - at) >= KEY_EPSILON);
		const key = {
			t: at,
			offsets: bend.offsets.map(([x, y]) => [x, y]),
			...bend.ease ? { ease: bend.ease } : {},
			...bend.curve ? { curve: bend.curve } : {}
		};
		next = {
			...next,
			clips: next.clips.map((c) => c.id === clipId ? {
				...c,
				deform: {
					...c.deform ?? {},
					[node]: [...keys, key].sort((a, b) => a.t - b.t)
				}
			} : c)
		};
		refs.push({
			node,
			track: DEFORM_TRACK,
			t: at
		});
	}
	for (const key of board.states ?? []) {
		const node = sources.size === 1 && target !== void 0 ? target : key.node;
		const made = next && setStateKey(next, clipId, node, t + key.dt, key.state, key.restart === true);
		if (!made) continue;
		next = made;
		const clip = made.clips?.find((c) => c.id === clipId);
		refs.push({
			node,
			track: STATE_TRACK,
			t: Math.min(Math.max(t + key.dt, 0), clip?.length ?? 0)
		});
	}
	for (const key of board.frameKeys ?? []) {
		const node = sources.size === 1 && target !== void 0 ? target : key.node;
		const made = next && setFrameKey(next, clipId, node, t + key.dt, key.frame, key.play === true);
		if (!made) continue;
		next = made;
		const clip = made.clips?.find((c) => c.id === clipId);
		refs.push({
			node,
			track: FRAME_TRACK,
			t: Math.round(Math.min(Math.max(t + key.dt, 0), clip?.length ?? 0) * 10) / 10
		});
	}
	return next && refs.length ? {
		doc: next,
		refs
	} : null;
}
//#endregion
//#region ../animation/src/follow.ts
var SPRING_DEFAULTS = {
	stiffness: 3,
	damping: .3
};
var JIGGLE_DEFAULTS = {
	...SPRING_DEFAULTS,
	amount: .5
};
/** Simulation steps a second, and keys a second at most. */
var RATE = 120;
var KEYS_PER_SECOND = 24;
/** The times a clip is simulated at (ms), and which of them are kept as keys, with the warm-up for a loop. */
function schedule(clip) {
	const loops = clip.loop === "loop" || clip.loop === "ping-pong";
	const total = loops ? clip.length * 2 : clip.length;
	const every = Math.max(1e3 / KEYS_PER_SECOND, clip.length / 400);
	const out = [];
	let next = 0;
	for (let i = 0;; i++) {
		const at = Math.min(total, i * 1e3 / RATE);
		const local = loops ? at - clip.length : at;
		let keep = null;
		if (local >= next - 1e-6 && local >= 0) {
			keep = Math.round(next);
			next += every;
		}
		out.push({
			at,
			keep
		});
		if (at >= total) break;
	}
	const last = out[out.length - 1];
	if (last.keep === null || last.keep < clip.length) last.keep = Math.round(clip.length);
	return out;
}
/** A spring pulling `p` (moving at `v`) toward `target` for one step, with a steady `push` (wind, gravity) on it. */
function spring(p, v, target, k, c, dt, push = [0, 0]) {
	v[0] += (k * (target[0] - p[0]) - c * v[0] + push[0]) * dt;
	v[1] += (k * (target[1] - p[1]) - c * v[1] + push[1]) * dt;
	p[0] += v[0] * dt;
	p[1] += v[1] * dt;
}
function constants(options) {
	const w = 2 * Math.PI * Math.max(.05, options.stiffness ?? SPRING_DEFAULTS.stiffness);
	const zeta = Math.min(1, Math.max(0, options.damping ?? SPRING_DEFAULTS.damping));
	return {
		k: w * w,
		c: 2 * zeta * w
	};
}
/**
* The steady push at `at` ms of a clip `length` long: gravity down, and the wind, varied by its gusts on a pattern of
* whole cycles of the clip (so a loop ends as it starts).
*/
function pushAt(options, length, at) {
	const wind = options.wind ?? 0;
	const gust = Math.min(1, Math.max(0, options.gust ?? 0));
	const u = 2 * Math.PI * at / Math.max(1, length);
	return [wind * (1 + gust * (.6 * Math.sin(u) + .4 * Math.sin(3 * u + 1.3))), options.gravity ?? 0];
}
var wrapAngle = (a) => Math.atan2(Math.sin(a), Math.cos(a));
var round$3 = (n) => Math.round(n * 100) / 100 || 0;
/** A chain's links: the bone and the bones under it, parents first. */
function chainOf(doc, id) {
	const ids = new Set(withDescendants(doc, id));
	return doc.nodes.filter((n) => n.type === "bone" && ids.has(n.id));
}
/**
* Follow-through for a bone chain: `id` and the bones under it turn after the motion that carries them, in the clip
* `clipId`, written as their rotation keys (in place of the ones they had; what the keys did is kept underneath). Null
* without the clip or a bone.
*/
function bakeFollowThrough(doc, clipId, id, options = {}) {
	const clip = doc.clips?.find((c) => c.id === clipId);
	const chain = chainOf(doc, id);
	if (!clip || !chain.length || chain[0].id !== id) return null;
	const { k, c } = constants(options);
	const dt = 1 / RATE;
	const index = new Map(chain.map((b, i) => [b.id, i]));
	const sim = chain.map(() => ({
		p: [0, 0],
		v: [0, 0],
		started: false
	}));
	const keys = chain.map(() => []);
	for (const { at, keep } of schedule(clip)) {
		const pose = samplePose(doc, {
			clip: clipId,
			time: at
		});
		const now = [];
		chain.forEach((bone, i) => {
			const m = poseOf(pose, bone.id).matrix;
			const keyedStart = applyToPoint(m, 0, 0);
			const keyedTip = applyToPoint(m, bone.length, 0);
			const keyed = Math.atan2(keyedTip[1] - keyedStart[1], keyedTip[0] - keyedStart[0]);
			const up = bone.parent !== void 0 ? index.get(bone.parent) : void 0;
			let start = keyedStart;
			let target = keyed;
			if (up !== void 0) {
				const parent = now[up];
				const turn = parent.angle - parent.keyed;
				const dx = keyedStart[0] - parent.keyedStart[0];
				const dy = keyedStart[1] - parent.keyedStart[1];
				start = [parent.start[0] + dx * Math.cos(turn) - dy * Math.sin(turn), parent.start[1] + dx * Math.sin(turn) + dy * Math.cos(turn)];
				target = keyed + turn;
			}
			const goal = [start[0] + bone.length * Math.cos(target), start[1] + bone.length * Math.sin(target)];
			const s = sim[i];
			if (!s.started) {
				s.p = [...goal];
				s.started = true;
			} else {
				const before = [...s.p];
				spring(s.p, s.v, goal, k, c, dt, pushAt(options, clip.length, at));
				const d = Math.hypot(s.p[0] - start[0], s.p[1] - start[1]) || 1;
				s.p = [start[0] + (s.p[0] - start[0]) / d * bone.length, start[1] + (s.p[1] - start[1]) / d * bone.length];
				s.v = [(s.p[0] - before[0]) / dt, (s.p[1] - before[1]) / dt];
			}
			const angle = bone.length > 0 ? Math.atan2(s.p[1] - start[1], s.p[0] - start[0]) : target;
			now.push({
				start,
				angle,
				keyedStart,
				keyed
			});
			if (keep !== null) {
				const flip = m[0] * m[3] - m[1] * m[2] < 0 ? -1 : 1;
				const lag = wrapAngle(angle - target) * 180 / Math.PI;
				const own = sampleTrack(clip.tracks[bone.id]?.rotation, keep) ?? 0;
				const list = keys[i];
				const value = round$3(own + flip * lag);
				const old = list.findIndex((f) => f.t === keep);
				if (old >= 0) list[old] = {
					t: keep,
					value
				};
				else list.push({
					t: keep,
					value
				});
			}
		});
	}
	if (clip.loop === "loop") {
		for (const list of keys) if (list.length > 1) list[list.length - 1].value = list[0].value;
	}
	const tracks = { ...clip.tracks };
	chain.forEach((bone, i) => tracks[bone.id] = {
		...tracks[bone.id],
		rotation: keys[i]
	});
	return {
		...doc,
		clips: doc.clips.map((x) => x.id === clipId ? {
			...x,
			tracks
		} : x)
	};
}
/**
* Jiggle for a meshed picture: its mesh points lag behind the motion, more the further they are from the picture's
* pivot (where it is held), written as the clip's bend keys for it (in place of the ones it had; their bend is kept
* underneath). `size` is the picture's drawn size. Null without the clip or a mesh.
*/
function bakeJiggle(doc, clipId, id, size, options = {}) {
	const clip = doc.clips?.find((c) => c.id === clipId);
	const node = doc.nodes.find((n) => n.id === id);
	if (!clip || node?.type !== "image" && node?.type !== "sprite" || !node.mesh) return null;
	const [w, h] = size;
	if (!(w > 0 && h > 0)) return null;
	const { k, c } = constants(options);
	const dt = 1 / RATE;
	const own = clip.deform?.[id];
	const pivot = node.pivot ?? [.5, .5];
	const reach = node.mesh.points.map(([u, v]) => Math.hypot((u - pivot[0]) * w, (v - pivot[1]) * h));
	const far = Math.max(...reach) || 1;
	const amount = Math.min(1, Math.max(0, options.amount ?? JIGGLE_DEFAULTS.amount));
	const share = reach.map((r) => r / far * amount);
	let sim = null;
	const keys = [];
	for (const { at, keep } of schedule(clip)) {
		const pose = samplePose(doc, {
			clip: clipId,
			time: at
		});
		const entry = poseOf(pose, id);
		const bend = sampleDeform(own, clip.loop === "loop" || clip.loop === "ping-pong" ? at % clip.length : at);
		const plain = meshPointsNow(pose, node, entry, w, h, false);
		const world = plain.map(([x, y], i) => [x + (bend?.[i]?.[0] ?? 0) * w, y + (bend?.[i]?.[1] ?? 0) * h]).map(([x, y]) => applyToPoint(entry.matrix, x, y));
		if (!sim) sim = world.map((p) => ({
			p: [...p],
			v: [0, 0]
		}));
		else {
			const push = pushAt(options, clip.length, at);
			sim.forEach((s, i) => spring(s.p, s.v, world[i], k, c, dt, push));
		}
		if (keep === null) continue;
		const inverse = invert(entry.matrix);
		if (!inverse) continue;
		const offsets = sim.map((s, i) => {
			const q = world[i];
			const blended = [q[0] + (s.p[0] - q[0]) * share[i], q[1] + (s.p[1] - q[1]) * share[i]];
			const [x, y] = applyToPoint(inverse, blended[0], blended[1]);
			const clamp = (n) => Math.min(10, Math.max(-10, Math.round(n * 1e4) / 1e4 || 0));
			return [clamp((x - plain[i][0]) / w), clamp((y - plain[i][1]) / h)];
		});
		const old = keys.findIndex((key) => key.t === keep);
		if (old >= 0) keys[old] = {
			t: keep,
			offsets
		};
		else keys.push({
			t: keep,
			offsets
		});
	}
	if (clip.loop === "loop" && keys.length > 1) keys[keys.length - 1].offsets = keys[0].offsets;
	return {
		...doc,
		clips: doc.clips.map((x) => x.id === clipId ? {
			...x,
			deform: {
				...x.deform ?? {},
				[id]: keys
			}
		} : x)
	};
}
//#endregion
//#region ../animation/src/bounce.ts
var BOUNCE_DEFAULTS = {
	height: 120,
	bounces: 3,
	keep: .5,
	squash: .2
};
var round$2 = (n) => Math.round(n * 100) / 100 || 0;
/**
* Writes the bounce into `clipId` for the layer `id`: its `y` keys (and `scaleY` with squash) are replaced; the rest of
* the clip is left alone. It lands where the layer is at the start of the clip (its rest place moved by any `y` key
* there), so a layer placed in Animate does not fall to where it rests in Setup. Null without the clip or the layer.
*/
function generateBounce(doc, clipId, id, options = {}) {
	const clip = doc.clips?.find((c) => c.id === clipId);
	if (!clip || !doc.nodes.some((n) => n.id === id)) return null;
	const height = Math.max(0, options.height ?? BOUNCE_DEFAULTS.height);
	const bounces = Math.max(0, Math.min(12, Math.round(options.bounces ?? BOUNCE_DEFAULTS.bounces)));
	const keep = Math.min(.95, Math.max(0, options.keep ?? BOUNCE_DEFAULTS.keep));
	const squash = Math.min(.9, Math.max(0, options.squash ?? BOUNCE_DEFAULTS.squash));
	const peaks = Array.from({ length: bounces }, (_, i) => height * keep ** (i + 1));
	const times = [1, ...peaks.map((h) => 2 * Math.sqrt(h / (height || 1)))];
	const unit = clip.length * .85 / times.reduce((s, x) => s + x, 0);
	const base = sampleTrack(clip.tracks[id]?.y, 0) ?? 0;
	const y = [{
		t: 0,
		value: round$2(base - height),
		ease: "in"
	}];
	const scaleY = [{
		t: 0,
		value: 1
	}];
	let at = unit;
	const land = (t, i) => {
		const ms = Math.round(t);
		y.push({
			t: ms,
			value: round$2(base),
			ease: "out"
		});
		if (!squash) return;
		const flat = squash * keep ** i;
		const near = Math.min(40, unit * .15);
		if (ms - near > (scaleY[scaleY.length - 1]?.t ?? 0)) scaleY.push({
			t: Math.round(ms - near),
			value: 1
		});
		scaleY.push({
			t: ms,
			value: round$2(1 - flat)
		});
		scaleY.push({
			t: Math.round(ms + near),
			value: 1
		});
	};
	land(at, 0);
	peaks.forEach((h, i) => {
		const half = times[i + 1] / 2 * unit;
		y.push({
			t: Math.round(at + half),
			value: round$2(base - h),
			ease: "in"
		});
		at += half * 2;
		land(at, i + 1);
	});
	delete y[y.length - 1].ease;
	const own = {
		...clip.tracks[id],
		y
	};
	if (squash) own.scaleY = scaleY;
	else delete own.scaleY;
	return {
		...doc,
		clips: doc.clips.map((c) => c.id === clipId ? {
			...c,
			tracks: {
				...c.tracks,
				[id]: own
			}
		} : c)
	};
}
//#endregion
//#region ../animation/src/reparent.ts
/**
* Moving a layer into another layer (or out of one) without it jumping: a node's place, turn and scale are measured
* from its parent, so the same numbers under a new parent would put it somewhere else (often off the stage, under a
* turned bone). Like Spine and every layer editor, this keeps it where it is on the stage at rest and works out its
* numbers from the new parent. Its keys are left as they are: they add to its rest values, so they still move it the
* same way relative to where it rests.
*/
var RAD$1 = Math.PI / 180;
var round$1 = (n, places = 100) => Math.round(n * places) / places || 0;
/** The rest pose with no behaviors or constraints: where every layer is in Setup. */
function restPose(doc) {
	const { constraints: _c, ...rest } = doc;
	return samplePose({
		...rest,
		nodes: doc.nodes.map((n) => {
			const { behaviors: _b, ...plain } = n;
			return plain;
		})
	}, { time: 0 });
}
/**
* `moveNode`, keeping the moved layer where it is on the stage: it gets the place, turn and scale under its new
* parent that draw it where it was. A parent that is squashed or skewed can only be followed in place, turn and the
* nearest scale (a node has no rest skew). Null where `moveNode` is.
*/
function moveNodeKeepingPlace(doc, id, to) {
	const moved = moveNode(doc, id, to);
	if (!moved) return null;
	const before = doc.nodes.find((n) => n.id === id);
	const after = moved.nodes.find((n) => n.id === id);
	if (before.parent === after.parent) return moved;
	const pose = restPose(doc);
	const world = poseOf(pose, id)?.matrix;
	if (!world) return moved;
	const origin = after.type === "group" && after.origin ? after.origin : [0, 0];
	const own = multiply(world, [
		1,
		0,
		0,
		1,
		origin[0],
		origin[1]
	]);
	const parent = after.parent !== void 0 ? poseOf(pose, after.parent)?.matrix : void 0;
	const inverse = parent ? invert(parent) : [
		1,
		0,
		0,
		1,
		0,
		0
	];
	if (!inverse) return moved;
	const [a, b, c, d, e, f] = multiply(inverse, own);
	let sx = Math.hypot(a, b);
	const rotation = Math.atan2(b, a) / RAD$1;
	const cos = Math.cos(rotation * RAD$1);
	let sy = -Math.sin(rotation * RAD$1) * c + cos * d;
	if (sx < 1e-9) sx = 0;
	if (Math.abs(sy) < 1e-9) sy = 0;
	const next = {
		...after,
		x: round$1(e),
		y: round$1(f)
	};
	const turn = round$1(rotation, 1e3);
	if (turn) next.rotation = turn;
	else delete next.rotation;
	const scale = round$1(sx, 1e4);
	const scaleY = round$1(sy, 1e4);
	if (Math.abs(scale - 1) > 1e-4) next.scale = scale;
	else delete next.scale;
	if (Math.abs(scaleY - (next.scale === void 0 ? 1 : scale)) > 1e-4) next.scaleY = scaleY;
	else delete next.scaleY;
	if (!next.x) delete next.x;
	if (!next.y) delete next.y;
	return {
		...moved,
		nodes: moved.nodes.map((n) => n.id === id ? next : n)
	};
}
/**
* `addNode` into `parent`, drawn upright and at its own size on the stage at rest, as a picture dropped onto a turned
* bone is in Spine: its place (`x`, `y`) is in the parent's pixels, but its turn and scale are worked out so the bone's
* turn and scale do not tip or stretch it. With no parent it is `addNode`. Null where `addNode` is.
*/
function addNodeUpright(doc, node, parent) {
	if (parent === void 0) return addNode(doc, node);
	const matrix = poseOf(restPose(doc), parent)?.matrix;
	if (!matrix || !doc.nodes.some((n) => n.id === parent)) return addNode(doc, node, parent);
	const [x, y] = applyToPoint(matrix, node.x ?? 0, node.y ?? 0);
	const { parent: _parent, ...free } = node;
	const top = addNode(doc, {
		...free,
		x: round$1(x),
		y: round$1(y)
	});
	return top && moveNodeKeepingPlace(top, node.id, { parent });
}
//#endregion
//#region ../animation/src/frameKeys.ts
/**
* The frame a Sprite layer shows at `t` ms of a clip, numbered as its Frame keys number frames (plan 035, "Frame keys"):
* a cell after its sheet's first, or a place in the frame list it plays. What a new Frame key starts from (Key frame
* here, the row's diamond), so keying changes nothing on the stage. Null when the layer is not a Sprite or its sheet's
* grid is not known.
*/
function shownSpriteFrame(doc, clipId, nodeId, t, sheetOf) {
	const node = doc.nodes.find((n) => n.id === nodeId);
	if (node?.type !== "sprite") return null;
	const clip = doc.clips?.find((c) => c.id === clipId);
	const p = poseOf(samplePose(doc, {
		clip: clipId,
		time: t,
		sheetOf
	}), nodeId);
	if (!p) return null;
	const sheet = node.sheet && !clip?.frames?.[nodeId] ? sheetOf(node.sheet.src) : null;
	if (node.sheet && !clip?.frames?.[nodeId]) return sheet && p.picture?.cell !== void 0 ? Math.max(0, p.picture.cell - sheet.firstFrame) : null;
	return p.frame ?? null;
}
//#endregion
//#region ../animation/src/flip.ts
/**
* Flip rig (plan 035, rig tools): mirrors an animation left to right, for a rig built facing the wrong way. Everything
* ends up where its mirror image was, in the rest pose and at every moment of every clip, and bones still point along
* their length. Bones keep their names, roles and colors (`thigh-l` is now on the other side). Doing it twice gives the
* animation back.
*
* The sums. With F the mirror of the frame (x to width - x) and Fy the flip of a node's own y, every node that is not a
* picture gets the matrix F M Fy: its place and turn mirrored, and its own frame still turning the right way, so a bone's
* tip is where the mirrored tip was. In its parent's terms: a top-level node goes to width - x with the turn 180 - turn;
* one inside another keeps x and gets -y and -turn. A picture or nested animation (whose own content is drawn) gets
* F M instead, its content mirrored: the turn 180 - turn and a negative width scale under a parent of the first kind.
* A node inside a picture keeps its place and only flips its height scale. Keys follow the same rules (they add to the
* rest), and so does what is in a node's frame: a group's origin, a mesh's binding (a point's place in each bone), the
* skins' rest changes, a behavior's turn or rise, and an IK joint's bend (the joint's frames are mirrored).
*/
var neg = (n) => -n || 0;
/** Pictures and nested animations: what draws content of its own, which must come out mirrored. */
var drawsContent = (n) => !!n && (n.type === "image" || n.type === "sprite" || n.type === "instance");
var turn180 = (r) => {
	const t = ((180 - r + 180) % 360 + 360) % 360 - 180;
	return Math.round(t * 1e3) / 1e3 || 0;
};
function ruleOf(doc, n) {
	if (n.parent === void 0) return "top";
	return drawsContent(doc.nodes.find((x) => x.id === n.parent)) ? "inPicture" : "inside";
}
function flipNode(doc, n) {
	const out = { ...n };
	const rule = ruleOf(doc, n);
	const set = (key, value, keep) => {
		if (value === void 0 || value === keep) delete out[key];
		else out[key] = value;
	};
	const content = drawsContent(n);
	if (rule === "top") {
		set("x", Math.round((doc.size.w - (n.x ?? 0)) * 1e3) / 1e3, 0);
		set("rotation", content ? neg(n.rotation ?? 0) : turn180(n.rotation ?? 0), 0);
	} else if (rule === "inside") {
		set("y", neg(n.y ?? 0), 0);
		set("rotation", content ? turn180(n.rotation ?? 0) : neg(n.rotation ?? 0), 0);
	}
	if (content && rule !== "inPicture") {
		const scale = n.scale ?? 1;
		out.scale = neg(scale);
		out.scaleY = n.scaleY ?? scale;
	} else if (!content && rule === "inPicture") out.scaleY = neg(n.scaleY ?? n.scale ?? 1);
	if (n.type === "group" && n.origin) out.origin = [n.origin[0], neg(n.origin[1])];
	if ((n.type === "image" || n.type === "sprite") && n.mesh?.bind) out.mesh = {
		...n.mesh,
		bind: {
			...n.mesh.bind,
			points: n.mesh.bind.points.map((p) => p.map(([b, bx, by, w]) => [
				b,
				bx,
				neg(by),
				w
			]))
		}
	};
	if (n.behaviors && rule !== "inPicture") out.behaviors = n.behaviors.map((b) => flipBehavior(b, rule === "inside"));
	return out;
}
/** A behavior's turns reversed (a sway, a hover's tilt, a spin), and a hover's rise inside another node. */
function flipBehavior(b, inside) {
	if (b.type === "sway") return {
		...b,
		amount: neg(b.amount),
		...b.push !== void 0 ? { push: neg(b.push) } : {}
	};
	if (b.type === "bob") return {
		...b,
		...inside ? { amount: neg(b.amount) } : {},
		...b.tilt !== void 0 ? { tilt: neg(b.tilt) } : {}
	};
	if (b.type === "spin") return {
		...b,
		rate: neg(b.rate)
	};
	if (b.type === "scroll") {
		const tiledX = b.tile === "x" || b.tile === "both";
		const tiledY = b.tile === "y" || b.tile === "both";
		if (!inside && !tiledX) return {
			...b,
			speedX: neg(b.speedX)
		};
		if (inside && !tiledY) return {
			...b,
			speedY: neg(b.speedY)
		};
	}
	return b;
}
function flipTracks(tracks, rule) {
	if (rule === "inPicture") return tracks;
	const out = { ...tracks };
	const names = rule === "top" ? [
		"x",
		"rotation",
		"skew"
	] : [
		"y",
		"rotation",
		"skew"
	];
	for (const name of names) {
		const keys = tracks[name];
		if (keys) out[name] = keys.map((k) => ({
			...k,
			value: neg(k.value)
		}));
	}
	return out;
}
function flipClip(doc, clip) {
	const tracks = {};
	for (const [id, own] of Object.entries(clip.tracks)) {
		const node = doc.nodes.find((n) => n.id === id);
		tracks[id] = node ? flipTracks(own, ruleOf(doc, node)) : own;
	}
	const generated = clip.generated?.map((g) => g.settings.facing === "left" || g.settings.facing === "right" ? {
		...g,
		settings: {
			...g.settings,
			facing: g.settings.facing === "left" ? "right" : "left"
		}
	} : g);
	return {
		...clip,
		tracks,
		...generated ? { generated } : {}
	};
}
/** Mirrors the whole animation left to right (see above). Embedded animations (`parts`) are left as they are: an
* instance of one is drawn mirrored, as a picture is. */
function flipRig(doc) {
	const rules = new Map(doc.nodes.map((n) => [n.id, ruleOf(doc, n)]));
	return {
		...doc,
		nodes: doc.nodes.map((n) => flipNode(doc, n)),
		...doc.clips ? { clips: doc.clips.map((c) => flipClip(doc, c)) } : {},
		...doc.constraints ? { constraints: doc.constraints.map((c) => c.type === "ik" ? {
			...c,
			bend: c.bend === 1 ? -1 : 1
		} : c) } : {},
		...doc.skins ? { skins: doc.skins.map((s) => s.rest ? {
			...s,
			rest: Object.fromEntries(Object.entries(s.rest).map(([id, r]) => {
				const rule = rules.get(id) ?? "inside";
				if (rule === "inPicture") return [id, r];
				return [id, {
					...r,
					...rule === "top" && r.x !== void 0 ? { x: neg(r.x) } : {},
					...rule === "inside" && r.y !== void 0 ? { y: neg(r.y) } : {},
					...r.rotation !== void 0 ? { rotation: neg(r.rotation) } : {}
				}];
			}))
		} : s) } : {}
	};
}
//#endregion
//#region ../animation/src/spriteFrames.ts
/**
* Editing a Sprite's frames in a clip (plan 035, "Frame animation"). A clip's frames are laid end to end from its start;
* a Sprite with none in the clip plays its own sheet or frame list, which `clipSpriteFrames` lays out across the clip so
* the timeline shows what plays, and the first edit gives the clip that list as its own. Plain functions of documents and
* lists: each edit gives a new list, or a new document (`null` when nothing changes).
*/
/** Most frames one clip gives one Sprite (the schema's limit). */
var MAX_CLIP_FRAMES = 256;
/** The shortest a frame may be, in ms. */
var MIN_FRAME_MS = 1;
/**
* One round of a Sprite's own playback: its frame list, or its sheet's cells at the sheet's speed (the layer's speed and
* start frame over the asset's). `sheetOf` gives an asset's sheet setup. Null when there is nothing to show.
*/
function ownCycle(doc, nodeId, sheetOf) {
	const node = doc.nodes.find((n) => n.id === nodeId);
	if (node?.type !== "sprite") return null;
	if (node.frames?.length) return {
		frames: node.frames.map((f) => ({ ...f })),
		playback: node.playback
	};
	if (!node.sheet) return null;
	const src = node.sheet.src;
	const sheet = layerSheet(node, sheetOf(src));
	if (!sheet) return {
		frames: [{
			src,
			duration: 1e3
		}],
		playback: "once"
	};
	const n = Math.max(1, sheet.frameCount);
	const start = (Math.floor(node.sheet.offset ?? 0) % n + n) % n;
	if (sheet.animated === false) return {
		frames: spriteSequence(node, void 0, sheet),
		playback: "once"
	};
	const duration = 1e3 / (node.sheet.fps ?? sheet.fps);
	return {
		frames: Array.from({ length: n }, (_, i) => ({
			src,
			cell: sheet.firstFrame + (start + i) % n,
			duration
		})),
		playback: node.sheet.playback ?? sheet.playback
	};
}
/**
* A round of frames played to fill `length` ms as its playback does: round and round, back and forth (the ends not
* repeated), or once. At most `MAX_CLIP_FRAMES`; the last frame is held from there.
*/
function unrollFrames(cycle, playback, length) {
	if (!cycle.length) return [];
	const round = playback === "ping-pong" && cycle.length > 1 ? [...cycle, ...cycle.slice(1, -1).reverse()] : [...cycle];
	if (playback === "once") return round.slice(0, 256).map((f) => ({ ...f }));
	const out = [];
	let at = 0;
	for (let i = 0; at < length && out.length < 256; i++) {
		const f = round[i % round.length];
		out.push({ ...f });
		at += f.duration;
	}
	return out;
}
/** What a Sprite shows in a clip: the clip's own frames, else its own playback laid out across the clip. */
function clipSpriteFrames(doc, clipId, nodeId, sheetOf) {
	const clip = doc.clips?.find((c) => c.id === clipId);
	const node = doc.nodes.find((n) => n.id === nodeId);
	if (!clip || node?.type !== "sprite") return null;
	const own = clip.frames?.[nodeId];
	if (own) return {
		frames: own.map((f) => ({ ...f })),
		own: true
	};
	const cycle = ownCycle(doc, nodeId, sheetOf);
	return cycle ? {
		frames: unrollFrames(cycle.frames, cycle.playback, clip.length),
		own: false
	} : null;
}
/** Gives a Sprite these frames in a clip (empty: shows nothing; `null`: restores its own playback). */
function setClipFrames(doc, clipId, nodeId, frames) {
	const clip = doc.clips?.find((c) => c.id === clipId);
	if (!clip || doc.nodes.find((n) => n.id === nodeId)?.type !== "sprite") return null;
	const list = frames?.slice(0, 256).map((f) => ({ ...f })) ?? [];
	const rest = Object.fromEntries(Object.entries(clip.frames ?? {}).filter(([id]) => id !== nodeId));
	const all = frames !== null ? {
		...rest,
		[nodeId]: list
	} : rest;
	if (JSON.stringify(all) === JSON.stringify(clip.frames ?? {})) return null;
	const { frames: _old, ...bare } = clip;
	const next = Object.keys(all).length ? {
		...bare,
		frames: all
	} : bare;
	return {
		...doc,
		clips: doc.clips.map((c) => c === clip ? next : c)
	};
}
/** Where each frame starts, from 0, and where the last ends. */
function frameStarts(frames) {
	const out = [0];
	for (const f of frames) out.push(out[out.length - 1] + f.duration);
	return out;
}
/** One frame made `duration` ms long (at least `MIN_FRAME_MS`); the later ones move along with its end. */
function resizeFrame(frames, index, duration) {
	return frames.map((f, i) => i === index ? {
		...f,
		duration: Math.min(6e4, Math.max(1, duration))
	} : { ...f });
}
/** A frame moved from `from` to `to` (its place in the new order). */
function moveFrame(frames, from, to) {
	const out = frames.map((f) => ({ ...f }));
	if (from < 0 || from >= out.length) return out;
	const [moved] = out.splice(from, 1);
	out.splice(Math.min(Math.max(to, 0), out.length), 0, moved);
	return out;
}
/** The frames without the one at `index`. */
function removeFrame(frames, index) {
	return frames.filter((_, i) => i !== index).map((f) => ({ ...f }));
}
/** Selected frames, in their original order, inserted at `to` in the list with those frames removed. */
function moveFrames(frames, indices, to) {
	const picked = new Set(indices);
	const moved = frames.filter((_, i) => picked.has(i)).map((f) => ({ ...f }));
	const rest = frames.filter((_, i) => !picked.has(i)).map((f) => ({ ...f }));
	rest.splice(Math.min(Math.max(Math.trunc(to), 0), rest.length), 0, ...moved);
	return rest;
}
/** The list without the selected frames; repeated or missing indices have no additional effect. */
function removeFrames(frames, indices) {
	const picked = new Set(indices);
	return frames.filter((_, i) => !picked.has(i)).map((f) => ({ ...f }));
}
/** Gives every selected frame the same length, leaving its picture and other settings intact. */
function setFrameLengths(frames, indices, duration) {
	const picked = new Set(indices);
	const length = Number.isFinite(duration) ? Math.min(6e4, Math.max(1, duration)) : NaN;
	return frames.map((f, i) => ({
		...f,
		duration: picked.has(i) && Number.isFinite(length) ? length : f.duration
	}));
}
/** Frames put in before `index` (the end when past it), up to `MAX_CLIP_FRAMES` in all. */
function insertFrames(frames, index, added) {
	const out = frames.map((f) => ({ ...f }));
	const room = Math.max(0, 256 - out.length);
	out.splice(Math.min(Math.max(index, 0), out.length), 0, ...added.slice(0, room).map((f) => ({ ...f })));
	return out;
}
/** The frame at `index` shows another picture (or cell), keeping its length. */
function replaceFrame(frames, index, picture) {
	return frames.map((f, i) => {
		if (i !== index) return { ...f };
		const { cell: _cell, ...rest } = f;
		return picture.cell === void 0 ? {
			...rest,
			src: picture.src
		} : {
			...rest,
			src: picture.src,
			cell: picture.cell
		};
	});
}
//#endregion
//#region ../animation/src/inOut.ts
/**
* Where the layer is shown in a clip of `length` ms, in order. A track holds its first key before it, as `sampleTrack`
* does, so a layer that comes in later has a 0 key at the start. With no keys it is shown throughout.
*/
function visibleStretches(keys, length) {
	if (!keys?.length) return length > 0 ? [{
		from: 0,
		to: length
	}] : [];
	const sorted = [...keys].sort((a, b) => a.t - b.t);
	const out = [];
	let on = sorted[0].value >= .5;
	let since = 0;
	for (const key of sorted) {
		const at = Math.min(Math.max(key.t, 0), length);
		const next = key.value >= .5;
		if (next === on) continue;
		if (on && at > since) out.push({
			from: since,
			to: at
		});
		on = next;
		since = at;
	}
	if (on && length > since) out.push({
		from: since,
		to: length
	});
	return out;
}
/** Stretches in order, inside the clip, without empty ones; touching or overlapping ones join. */
function tidyStretches(stretches, length) {
	const out = [];
	for (const s of [...stretches].sort((a, b) => a.from - b.from)) {
		const from = Math.min(Math.max(s.from, 0), length);
		const to = Math.min(Math.max(s.to, 0), length);
		if (to <= from) continue;
		const last = out.at(-1);
		if (last && from <= last.to) last.to = Math.max(last.to, to);
		else out.push({
			from,
			to
		});
	}
	return out;
}
/**
* The fewest held keys that show the layer in these stretches: none when it is shown throughout, else a key at the
* start (shown or not) and one at each edge inside the clip.
*/
function stretchKeys(stretches, length) {
	const tidy = tidyStretches(stretches, length);
	if (tidy.length === 1 && tidy[0].from === 0 && tidy[0].to === length) return [];
	const key = (t, value) => ({
		t: Math.round(t * 10) / 10,
		value,
		ease: "hold"
	});
	const keys = [key(0, tidy[0]?.from === 0 ? 1 : 0)];
	for (const s of tidy) {
		if (s.from > 0) keys.push(key(s.from, 1));
		if (s.to < length) keys.push(key(s.to, 0));
	}
	return keys;
}
/** The document with the layer's `visible` track in the clip written from these stretches (left out when it needs none). */
function setVisibleStretches(doc, clipId, nodeId, stretches) {
	const clip = doc.clips?.find((c) => c.id === clipId);
	if (!clip || !doc.nodes.some((n) => n.id === nodeId)) return null;
	const keys = stretchKeys(stretches, clip.length);
	const { visible: _old, ...rest } = clip.tracks[nodeId] ?? {};
	const own = keys.length ? {
		...rest,
		visible: keys
	} : rest;
	const others = Object.fromEntries(Object.entries(clip.tracks).filter(([id]) => id !== nodeId));
	const tracks = Object.keys(own).length ? {
		...others,
		[nodeId]: own
	} : others;
	const next = {
		...clip,
		tracks
	};
	if (JSON.stringify(next) === JSON.stringify(clip)) return null;
	return {
		...doc,
		clips: doc.clips.map((c) => c.id === clipId ? next : c)
	};
}
/**
* One edge of a stretch dragged to `to`: kept between its neighbors and the clip, and at least `min` ms from its
* other edge.
*/
function moveStretchEdge(stretches, index, edge, to, length, min = 1) {
	const s = stretches[index];
	if (!s) return [...stretches];
	const before = stretches[index - 1]?.to ?? 0;
	const after = stretches[index + 1]?.from ?? length;
	const moved = edge === "from" ? {
		from: Math.min(Math.max(to, before), s.to - min),
		to: s.to
	} : {
		from: s.from,
		to: Math.max(Math.min(to, after), s.from + min)
	};
	return stretches.map((x, i) => i === index ? moved : x);
}
/**
* A whole stretch moved by `delta` ms, kept between its neighbors and the clip's start. The last one may slide past
* the clip's end, which cuts it there (at least `min` ms stays).
*/
function moveStretch(stretches, index, delta, length, min = 1) {
	const s = stretches[index];
	if (!s) return [...stretches];
	const before = stretches[index - 1]?.to ?? 0;
	const next = stretches[index + 1];
	const most = next ? next.from - s.to : Math.max(0, length - min - s.from);
	const by = Math.min(Math.max(delta, before - s.from), most);
	return stretches.map((x, i) => i === index ? {
		from: x.from + by,
		to: Math.min(x.to + by, length)
	} : x);
}
/** An edge put back: out to its neighbor, or to the clip's start or end (double-clicking it). */
function resetStretchEdge(stretches, index, edge, length) {
	return moveStretchEdge(stretches, index, edge, edge === "from" ? stretches[index - 1]?.to ?? 0 : stretches[index + 1]?.from ?? length, length);
}
/** A stretch cut in two at `at`, with a gap of `gap` ms after it; nothing changes where there is no room. */
function splitStretch(stretches, at, gap) {
	const index = stretches.findIndex((s) => at > s.from && at + gap < s.to);
	if (index < 0) return [...stretches];
	const s = stretches[index];
	return [
		...stretches.slice(0, index),
		{
			from: s.from,
			to: at
		},
		{
			from: at + gap,
			to: s.to
		},
		...stretches.slice(index + 1)
	];
}
/** A new stretch from `at` in a gap, to the next stretch or the clip's end. */
function showFrom(stretches, at, length) {
	if (at < 0 || at >= length || stretches.some((s) => at >= s.from && at < s.to)) return [...stretches];
	const next = stretches.find((s) => s.from > at)?.from ?? length;
	return tidyStretches([...stretches, {
		from: at,
		to: next
	}], length);
}
/** The bars a layer's row shows: its stretches; a Sprite plays again from its first frame in each, for its length. */
function layerBars(stretches, length, sprite) {
	const out = [];
	stretches.forEach((s, stretch) => {
		const from = sprite ? Math.max(s.from, sprite.start) : s.from;
		const end = sprite ? from + sprite.length : Infinity;
		const to = Math.min(s.to, end, length);
		if (to > from) out.push({
			from,
			to,
			stretch,
			spriteEnds: !!sprite && end <= s.to && end <= length
		});
	});
	return out;
}
/** Whether a layer's row is untouched: shown throughout, and a Sprite on it starts at the start and fills the clip. */
function shownThroughout(stretches, length, sprite) {
	return stretches.length === 1 && stretches[0].from === 0 && stretches[0].to >= length && (!sprite || sprite.start === 0 && sprite.length >= length);
}
/**
* How far a bar may move by `delta` ms: between its neighbors and the clip's start, sliding past the clip's end (the
* stretch is cut there), as long as its keys stay inside the clip. A Sprite's own playing span moves with it; while
* its layer is shown throughout only that span moves.
*/
function barShift(stretches, index, delta, length, sprite, keys = [], min = 1) {
	const whole = shownThroughout(stretches, length) && !!sprite;
	let by;
	if (whole) by = Math.min(Math.max(delta, -sprite.start), Math.max(0, length - min - sprite.start));
	else {
		const s = stretches[index];
		if (!s) return 0;
		by = moveStretch(stretches, index, delta, length, min)[index].from - s.from;
		if (sprite) by = Math.max(by, -sprite.start);
	}
	if (keys.length) by = Math.min(Math.max(by, -Math.min(...keys)), length - Math.max(...keys));
	return by;
}
/**
* A bar moved with what it shows: the stretch moves by `delta` ms (kept between its neighbors and the clip), and the
* layer's keys inside it, on every track and its bend keys, move the same distance. One document, one undo step.
*/
function moveLayerStretch(doc, clipId, nodeId, index, delta, min = 1) {
	const clip = doc.clips?.find((c) => c.id === clipId);
	const node = doc.nodes.find((n) => n.id === nodeId);
	if (!clip || !node) return null;
	const stretches = visibleStretches(clip.tracks[nodeId]?.visible, clip.length);
	const s = stretches[index];
	if (!s) return null;
	const sprite = node.type === "sprite" ? {
		start: node.spriteStarts?.[clipId] ?? 0,
		length: node.spriteLengths?.[clipId] ?? spriteNaturalLength(node, clip.frames?.[nodeId], void 0, node.spriteOverrides?.[clipId]) ?? clip.length
	} : null;
	const bar = layerBars(stretches, clip.length, sprite).find((b) => b.stretch === index) ?? s;
	const inside = (t) => t >= bar.from - .05 && t <= bar.to + .05;
	const refs = [...Object.entries(clip.tracks[nodeId] ?? {}).flatMap(([track, keys]) => track === "visible" || track === "state" || !Array.isArray(keys) ? [] : keys.filter((k) => inside(k.t)).map((k) => ({
		node: nodeId,
		track,
		t: k.t
	}))), ...(clip.deform?.[nodeId] ?? []).filter((k) => inside(k.t)).map((k) => ({
		node: nodeId,
		track: "deform",
		t: k.t
	}))];
	const by = barShift(stretches, index, delta, clip.length, sprite, refs.map((r) => r.t), min);
	if (Math.abs(by) < .01) return null;
	let next = doc;
	if (!(sprite && shownThroughout(stretches, clip.length))) {
		const moved = stretches.map((x, i) => i === index ? {
			from: x.from + by,
			to: Math.min(x.to + by, clip.length)
		} : x);
		next = setVisibleStretches(next, clipId, nodeId, moved) ?? next;
	}
	if (sprite) next = setSpriteStart(next, clipId, nodeId, sprite.start + by) ?? next;
	return refs.length ? moveKeys(next, clipId, refs, by) ?? next : next;
}
//#endregion
//#region ../animation/src/ranges.ts
/** The range of a clip by name, cut to the clip's length; undefined when there is none or nothing is left of it. */
function rangeOf(clip, name) {
	const r = clip?.ranges?.find((x) => x.name === name);
	if (!clip || !r) return void 0;
	const start = Math.min(Math.max(r.start, 0), clip.length);
	const end = Math.min(Math.max(r.end, 0), clip.length);
	return end > start ? {
		name: r.name,
		start,
		end,
		length: end - start
	} : void 0;
}
/**
* Where in the clip a play of the range is, `elapsed` ms after it started: the range's start plus the time, held at its
* end when it plays once, wrapped round it when it repeats. `done` is a play that has run out.
*/
function rangeClipTime(range, elapsed, repeat = false) {
	const t = Math.max(0, elapsed);
	if (repeat) return {
		time: range.start + t % range.length,
		done: false
	};
	return {
		time: range.start + Math.min(t, range.length),
		done: t >= range.length
	};
}
/**
* The markers heard while a play of the range goes from `from` (not included) to `to` (included), in ms since it started,
* with their times counted from the range's start. Markers inside the range count, one at its start too (start a play
* with `from = -1`). A play that is not repeated ends with `END_EVENT` at the range's length, after any marker there; one
* that repeats hears each marker every lap.
*/
function rangeMarkersPassed(doc, clipId, range, from, to, repeat = false) {
	const clip = doc.clips?.find((c) => c.id === clipId);
	if (!clip || !(to > from)) return [];
	const inside = (clip.markers ?? []).filter((m) => m.t >= range.start && m.t <= range.end);
	const out = [];
	const laps = repeat ? [Math.max(0, Math.floor(from / range.length) - 1), Math.floor(to / range.length) + 1] : [0, 0];
	for (let lap = laps[0]; lap <= laps[1]; lap++) {
		const base = lap * range.length;
		for (const m of inside) {
			const at = base + (m.t - range.start);
			if (at > from && at <= to) out.push({
				name: m.name,
				at
			});
		}
	}
	if (!repeat && range.length > from && range.length <= to) out.push({
		name: END_EVENT,
		at: range.length
	});
	return out.sort((a, b) => a.at - b.at);
}
//#endregion
export { BLOOM_DEFAULTS, BONE_HALF, BOUNCE_DEFAULTS, COLOR_TRACKS, DEFORM_TRACK, EASE, EMITTER_DEFAULTS, EMITTER_SHAPE, END_EVENT, FLICKER_DEFAULTS, FLOAT_DEFAULTS, FRAME_TRACK, GROUP_KEYED_TRACKS, HELD_TRACKS, IDENTITY, IDLE_DEFAULTS, INSTANCE_KEYED_TRACKS, JIGGLE_DEFAULTS, JUMP_DEFAULTS, KEYED_TRACKS, KEY_EPSILON, LIGHT_ARROW_PX, LIGHT_HIT, LIGHT_KEYED_TRACKS, LIGHT_MAP_SCALE, LIVE_SPRING_DEFAULTS, LitRenderer, MAX_CANVAS, MAX_CLIP_FRAMES, MAX_DEPTH, MAX_DIRECTIONAL_LIGHTS, MAX_POINT_LIGHTS, MAX_TILES, MESH_TRIANGLES_WARN, MIN_FRAME_MS, PARALLAX_DEFAULTS, PARAMS_NODE, PARTICLE_COPIES_WARN, PATH_HIT, RAD, RUN_DEFAULTS, SCREEN_EFFECTS, SCROLL_DEFAULTS, SHAKE_DEFAULTS, SHAPE_SIZE, SPIN_DEFAULTS, SPRING_AIR, SPRING_DEFAULTS, SPRING_RATE, STATE_TRACK, STRENGTH_TRACKS, SWAY_DEFAULTS, TILT_SHIFT_DEFAULTS, TRAIL_DEFAULTS, TRAVEL_TRACK, WALK_BONES, WALK_DEFAULTS, WAVE_DEFAULTS, WEIGHT_COLORS, addBindBone, addBloom, addClip, addFlicker, addFloat, addMarker, addMeshPoint, addNode, addNodeUpright, addParallax, addParticleColor, addRange, addScroll, addShake, addSkin, addSpin, addSpring, addState, addStateLayer, addSwayChain, addTiltShift, addTrail, addTwistBones, addWave, advanceState, airTime, applyToPoint, bakeFollowThrough, bakeJiggle, bakeSwayChain, barShift, bendSideOf, bezierAt, bindBonesFor, bindMesh, blendModeOf, blendRuns, blendValue, blendable, blurReach, boneFromDrag, boneOf, boneStageScale, boundsRect, boxesOf, breakApart, breakPart, buildDrawList, buildHierarchy, buildScene, bump, cameraHome, cameraMatrixAt, cameraOf, cameraShift, cameraView, canFollowPath, canPin, canvasBlur, centerOrigin, clampShift, clickTarget, clipEnd, clipFrameIndex, clipKeyTracks, clipKeyValue, clipParams, clipSpriteFrames, clipTime, cloneKeysBy, collectLights, commandBounds, composeFlash, composeLocal, compositeOf, constraintOf, contentCenter, copyKeys, copyLayers, copyMarkerName, copyWeights, cornerScale, coveredBox, crouchOf, cssRgb, cycle, defaultGround, distanceToPolyline, docAt, drawLightPreview, drawMesh, drawOrderOf, drawStackRows, drawnSize, duplicateClip, duplicateLayers, duplicateState, easeIntegral, easeOf, embedAnimation, ensureParam, enterTarget, exportPart, extractAnimation, fadeProgress, figureOf, figureRoots, firstLightFor, fitShapeBox, flaggedIds, flipRig, followPath, followedMatrix, followsDistance, footKey, frameKeyAt, frameKeyValue, frameStart, frameStarts, frameTweens, generateBounce, generateIdle, generateJump, generateRun, generateWalk, generatedSettings, glBox, gridMesh, groupChain, groupClockOf, groupNodes, grow, guessRoles, handleAt, handlesOf, hasKey, hasSprings, heightAt, hexRgb, hierarchyOf, hitTest, hslRgb, insertFrames, insertPathPoint, insertShapePoint, instanceSize, instanceView, invert, isClipKeyTrack, isFoot, isHeldKeyRow, isInside, isLit, isMask, isNodeId, isShapeNode, jumpAt, keptInside, keyAt, keyPose, keyTimes, keyValueFor, keyedSegment, keyedSheetCell, keyedTracksOf, launchSpeed, layerBars, layerFrame, layerSheet, leanHead, legOf, lightUniforms, lowestY, makePartUnique, markersPassed, maskPartOf, maskedGroups, mergeTracks, meshBox, meshFromAlpha, meshGrid, meshPointsNow, mirrorBase, mixMotion, motionSteps, moveDrawLayer, moveDrawLayers, moveFrame, moveFrames, moveKeys, moveLayerStretch, moveMarker, moveMeshPoints, moveNode, moveNodeKeepingPlace, movePathPoint, moveScreenEffects, moveShapeHandle, moveShapePoint, moveStretch, moveStretchEdge, movedRest, mulTint, multiply, nearestOnShape, newCamera, newEmitter, newPath, newPenShape, nextMarkerName, nextRangeName, nextState, nodeByRole, nodeClocks, once, onionTimes, originOf, ownCycle, parallaxLayers, paramOfTrack, paramTrack, paramsOf, parentMatrixOf, parseKeyClipboard, parseLayerClipboard, partDoc, partPlayedBy, partUses, particleAt, particleBirths, particleCell, particleColor, particleCopies, particleImage, particleInstance, particleRandom, particleSize, particleStandIn, partsInUse, pasteKeys, pasteLayers, patchBehavior, patchClip, patchEmitter, patchNode, patchPath, pathFollowOf, pathInsertIndex, pathLength, pathPolyline, pathSpanLines, pathSpans, pictureMatrix, pinLimb, pivotMoved, placeholderColor, playTime, pointOnPath, poseOf, profileIssues, pruneParts, pruneWeights, rangeClipTime, rangeMarkersPassed, rangeOf, rateAt, rateClock, rateKeys, reachGrips, reachOf, rebindPoints, rememberGenerated, removeBehavior, removeBindBone, removeClip, removeFrame, removeFrames, removeKeys, removeMarker, removeMeshPoints, removeNodes, removeParticleColor, removePathPoint, removeRange, removeShapePoint, removeSkin, removeStateLayer, renameClip, renameMarker, renameNode, renamePart, renameRange, renameSkin, renameState, renderAnimation, renderCanvas2D, repeatPlays, replaceFrame, resetMesh, resetStretchEdge, resizeCanvas, resizeFrame, resolveAnimation, resolveSpriteLifetimes, restBlend, restPatch, restValue, rgbOf, roleFromName, rootOf, round, sampleColorTrack, sampleDeform, samplePose, sampleState, sampleTrack, scaleOf, scaledAbout, scaledRest, sceneRect, screenEffects, scrollPolar, scrollSurface, scrollTile, scrollTiles, scrollVector, sequenceIndex, sequenceLength, sequenceSegment, setClipFrames, setClipKey, setClipState, setCurve, setDeformPoint, setDeformPoints, setEase, setFps, setFrameKey, setFrameLengths, setGround, setGroundOffset, setImageSource, setInstance, setInstanceSource, setKey, setMesh, setOrigin, setPathFollow, setPhysics, setProfile, setRangeEnds, setRole, setScrollPace, setShapeClosed, setShapePointKind, setShownValue, setSkinMirror, setSkinPicture, setSkinRest, setSlot, setSpriteLength, setSpriteOverride, setSpriteStart, setStateKey, setStateLink, setVisibleStretches, setWeight, shapeCommands, shapeExtent, shapeFill, shapeImage, shapeRaster, shapeToBezier, sheetOf, showFrom, shownPicture, shownRect, shownSpriteFrame, shownThroughout, shownValue, slotsOf, slugId, smoothWeights, snapTime, socketOf, solveTwoBone, spanX, splitStretch, springCache, springChains, springTurns, spriteDefaultMode, spriteFrameIndex, spriteHolds, spriteMode, spriteNaturalLength, spritePhase, spriteRandomStart, spriteSequence, standingOf, stateKeyValue, stateOfClip, statePlayAt, stateSwitches, stateTravelDistance, stateTravelSpeed, stepKey, stopFollowingPath, stretchClip, stretchKeys, stretchedFrames, swapWeights, switchState, through, tidyStretches, timeWhenClockRead, toesDownMax, tracePath, trackIntegral, travelDistance, triangleTransform, turnOf, turnedRest, twistBonesOf, twistTracks, unbindMesh, uniqueClipId, uniqueNodeId, uniquePartId, uniqueStateId, unpinLimb, unrollFrames, visibleStretches, walkBonesOf, wearSkins, weightColor, weightsOf, weldPoints, wholePercents, withCamera, withDescendants, withDocAt, wrap, writeClip };
