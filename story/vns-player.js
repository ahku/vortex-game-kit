//#region \0rolldown/runtime.js
var e = (e, t) => () => (t || (e((t = { exports: {} }).exports, t), e = null), t.exports);
//#endregion
//#region ../../node_modules/.pnpm/@vue+shared@3.5.43/node_modules/@vue/shared/dist/shared.esm-bundler.js
// @__NO_SIDE_EFFECTS__
function t(e) {
	let t = /* @__PURE__ */ Object.create(null);
	for (let n of e.split(",")) t[n] = 1;
	return (e) => e in t;
}
var n = {}, r = [], i = () => {}, a = () => !1, o = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && (e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), s = (e) => e.startsWith("onUpdate:"), c = Object.assign, l = (e, t) => {
	let n = e.indexOf(t);
	n > -1 && e.splice(n, 1);
}, u = Object.prototype.hasOwnProperty, d = (e, t) => u.call(e, t), f = Array.isArray, p = (e) => S(e) === "[object Map]", m = (e) => S(e) === "[object Set]", h = (e) => S(e) === "[object Date]", g = (e) => typeof e == "function", _ = (e) => typeof e == "string", v = (e) => typeof e == "symbol", y = (e) => typeof e == "object" && !!e, b = (e) => (y(e) || g(e)) && g(e.then) && g(e.catch), x = Object.prototype.toString, S = (e) => x.call(e), C = (e) => S(e).slice(8, -1), w = (e) => S(e) === "[object Object]", T = (e) => _(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, E = /* @__PURE__ */ t(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"), ee = (e) => {
	let t = /* @__PURE__ */ Object.create(null);
	return ((n) => t[n] || (t[n] = e(n)));
}, te = /-\w/g, D = ee((e) => e.replace(te, (e) => e.slice(1).toUpperCase())), ne = /\B([A-Z])/g, O = ee((e) => e.replace(ne, "-$1").toLowerCase()), re = ee((e) => e.charAt(0).toUpperCase() + e.slice(1)), k = ee((e) => e ? `on${re(e)}` : ""), A = (e, t) => !Object.is(e, t), j = (e, ...t) => {
	for (let n = 0; n < e.length; n++) e[n](...t);
}, M = (e, t, n, r = !1) => {
	Object.defineProperty(e, t, {
		configurable: !0,
		enumerable: !1,
		writable: r,
		value: n
	});
}, ie = (e) => {
	let t = parseFloat(e);
	return isNaN(t) ? e : t;
}, ae = (e) => {
	let t = _(e) ? Number(e) : NaN;
	return isNaN(t) ? e : t;
}, oe, se = () => oe ||= typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
function N(e) {
	if (f(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) {
			let r = e[n], i = _(r) ? de(r) : N(r);
			if (i) for (let e in i) t[e] = i[e];
		}
		return t;
	}
	if (_(e) || y(e)) return e;
}
var ce = /;(?![^(]*\))/g, le = /:([^]+)/, ue = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function de(e) {
	let t = {};
	return e.replace(ue, (e) => e.startsWith("/*") ? "" : e).split(ce).forEach((e) => {
		if (e) {
			let n = e.split(le);
			n.length > 1 && (t[n[0].trim()] = n[1].trim());
		}
	}), t;
}
function fe(e) {
	let t = "";
	if (_(e)) t = e;
	else if (f(e)) for (let n = 0; n < e.length; n++) {
		let r = fe(e[n]);
		r && (t += r + " ");
	}
	else if (y(e)) for (let n in e) e[n] && (t += n + " ");
	return t.trim();
}
var pe = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", me = /* @__PURE__ */ t(pe);
pe + "";
function he(e) {
	return !!e || e === "";
}
function ge(e, t, n) {
	if (e.length !== t.length) return !1;
	let r = !0;
	for (let i = 0; r && i < e.length; i++) r = be(e[i], t[i], n);
	return r;
}
function _e(e, t, n) {
	if (e.size !== t.size) return !1;
	let r = Array.from(t), i = new Uint8Array(r.length);
	for (let t of e) {
		let e = -1;
		for (let a = 0; a < r.length; a++) if (!i[a] && be(t, r[a], n)) {
			e = a;
			break;
		}
		if (e < 0) return !1;
		i[e] = 1;
	}
	return !0;
}
function ve(e, t, n) {
	let r = p(e), i = p(t);
	if (r || i || (r = m(e), i = m(t), r || i)) return r && i ? _e(e, t, n) : !1;
	if (Object.keys(e).length !== Object.keys(t).length) return !1;
	for (let r in e) {
		let i = e.hasOwnProperty(r), a = t.hasOwnProperty(r);
		if (i && !a || !i && a || !be(e[r], t[r], n)) return !1;
	}
	return String(e) === String(t);
}
function ye(e, t, n, r) {
	n ||= [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()];
	let [i, a] = n;
	if (i.has(e) || a.has(t)) return i.get(e) === t && a.get(t) === e;
	i.set(e, t), a.set(t, e);
	let o = r(e, t, n);
	return i.delete(e), a.delete(t), o;
}
function be(e, t, n) {
	if (e === t) return !0;
	let r = h(e), i = h(t);
	return r || i ? r && i ? e.getTime() === t.getTime() : !1 : (r = v(e), i = v(t), r || i ? e === t : (r = f(e), i = f(t), r || i ? r && i ? ye(e, t, n, ge) : !1 : (r = y(e), i = y(t), r || i ? !r || !i ? !1 : ye(e, t, n, ve) : String(e) === String(t))));
}
var xe = (e) => !!(e && e.__v_isRef === !0), P = (e) => _(e) ? e : e == null ? "" : f(e) || y(e) && (e.toString === x || !g(e.toString)) ? xe(e) ? P(e.value) : JSON.stringify(e, Se, 2) : String(e), Se = (e, t) => xe(t) ? Se(e, t.value) : p(t) ? { [`Map(${t.size})`]: [...t.entries()].reduce((e, [t, n], r) => (e[Ce(t, r) + " =>"] = n, e), {}) } : m(t) ? { [`Set(${t.size})`]: [...t.values()].map((e) => Ce(e)) } : v(t) ? Ce(t) : y(t) && !f(t) && !w(t) ? String(t) : t, Ce = (e, t = "") => v(e) ? `Symbol(${e.description ?? t})` : e, we, Te = class {
	constructor(e = !1) {
		this.detached = e, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !e && we && (we.active ? (this.parent = we, this.index = (we.scopes || (we.scopes = [])).push(this) - 1) : (this._active = !1, this._warnOnRun = !1));
	}
	get active() {
		return this._active;
	}
	pause() {
		if (this._active) {
			this._isPaused = !0;
			let e, t;
			if (this.scopes) {
				let n = this.scopes.slice();
				for (e = 0, t = n.length; e < t; e++) n[e].pause();
			}
			for (e = 0, t = this.effects.length; e < t; e++) this.effects[e].pause();
		}
	}
	resume() {
		if (this._active && this._isPaused) {
			this._isPaused = !1;
			let e, t;
			if (this.scopes) {
				let n = this.scopes.slice();
				for (e = 0, t = n.length; e < t; e++) n[e].resume();
			}
			let n = this.effects.slice();
			for (e = 0, t = n.length; e < t; e++) n[e].resume();
		}
	}
	run(e) {
		if (this._active) {
			let t = we;
			try {
				return we = this, e();
			} finally {
				we = t;
			}
		}
	}
	on() {
		++this._on === 1 && (this.prevScope = we, we = this);
	}
	off() {
		if (this._on > 0 && --this._on === 0) {
			if (we === this) we = this.prevScope;
			else {
				let e = we;
				for (; e;) {
					if (e.prevScope === this) {
						e.prevScope = this.prevScope;
						break;
					}
					e = e.prevScope;
				}
			}
			this.prevScope = void 0;
		}
	}
	stop(e) {
		if (this._active) {
			this._active = !1;
			let t, n;
			for (t = 0, n = this.effects.length; t < n; t++) this.effects[t].stop();
			for (this.effects.length = 0, t = 0, n = this.cleanups.length; t < n; t++) this.cleanups[t]();
			if (this.cleanups.length = 0, this.scopes) {
				let e = this.scopes.slice();
				for (t = 0, n = e.length; t < n; t++) e[t].stop(!0);
				this.scopes.length = 0;
			}
			if (!this.detached && this.parent && !e) {
				let e = this.parent.scopes.pop();
				e && e !== this && (this.parent.scopes[this.index] = e, e.index = this.index);
			}
			this.parent = void 0;
		}
	}
};
function Ee() {
	return we;
}
var De, Oe = /* @__PURE__ */ new WeakSet(), ke = class {
	constructor(e) {
		this.fn = e, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, we && (we.active ? we.effects.push(this) : this.flags &= -2);
	}
	pause() {
		this.flags |= 64;
	}
	resume() {
		this.flags & 64 && (this.flags &= -65, Oe.has(this) && (Oe.delete(this), this.trigger()));
	}
	notify() {
		this.flags & 2 && !(this.flags & 32) || this.flags & 8 || Ne(this);
	}
	run() {
		if (!(this.flags & 1)) return this.fn();
		this.flags |= 2, Ke(this), Ie(this);
		let e = De, t = He;
		De = this, He = !0;
		try {
			return this.fn();
		} finally {
			Le(this), De = e, He = t, this.flags &= -3;
		}
	}
	stop() {
		if (this.flags & 1) {
			for (let e = this.deps; e; e = e.nextDep) Be(e);
			this.deps = this.depsTail = void 0, Ke(this), this.onStop && this.onStop(), this.flags &= -2;
		}
	}
	trigger() {
		this.flags & 64 ? Oe.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
	}
	runIfDirty() {
		Re(this) && this.run();
	}
	get dirty() {
		return Re(this);
	}
}, Ae = 0, je, Me;
function Ne(e, t = !1) {
	e.flags |= 8, t ? (e.next = Me, Me = e) : (e.next = je, je = e);
}
function Pe() {
	Ae++;
}
function Fe() {
	if (--Ae > 0) return;
	if (Me) {
		let e = Me;
		for (Me = void 0; e;) {
			let t = e.next;
			e.next = void 0, e.flags &= -9, e = t;
		}
	}
	let e;
	for (; je;) {
		let t = je;
		for (je = void 0; t;) {
			let n = t.next;
			if (t.next = void 0, t.flags &= -9, t.flags & 1) try {
				t.trigger();
			} catch (t) {
				e ||= t;
			}
			t = n;
		}
	}
	if (e) throw e;
}
function Ie(e) {
	for (let t = e.deps; t; t = t.nextDep) t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function Le(e) {
	let t, n = e.depsTail, r = n;
	for (; r;) {
		let e = r.prevDep;
		r.version === -1 ? (r === n && (n = e), Be(r), Ve(r)) : t = r, r.dep.activeLink = r.prevActiveLink, r.prevActiveLink = void 0, r = e;
	}
	e.deps = t, e.depsTail = n;
}
function Re(e) {
	for (let t = e.deps; t; t = t.nextDep) if (t.dep.version !== t.version || t.dep.computed && (ze(t.dep.computed) || t.dep.version !== t.version)) return !0;
	return !!e._dirty;
}
function ze(e) {
	if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === qe) || (e.globalVersion = qe, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Re(e)))) return;
	e.flags |= 2;
	let t = e.dep, n = De, r = He;
	De = e, He = !0;
	try {
		Ie(e);
		let n = e.fn(e._value);
		(t.version === 0 || A(n, e._value)) && (e.flags |= 128, e._value = n, t.version++);
	} catch (e) {
		throw t.version++, e;
	} finally {
		De = n, He = r, Le(e), e.flags &= -3;
	}
}
function Be(e, t = !1) {
	let { dep: n, prevSub: r, nextSub: i } = e;
	if (r && (r.nextSub = i, e.prevSub = void 0), i && (i.prevSub = r, e.nextSub = void 0), n.subs === e && (n.subs = r, !r && n.computed)) {
		n.computed.flags &= -5;
		for (let e = n.computed.deps; e; e = e.nextDep) Be(e, !0);
	}
	!t && !--n.sc && n.map && n.map.delete(n.key);
}
function Ve(e) {
	let { prevDep: t, nextDep: n } = e;
	t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
var He = !0, Ue = [];
function We() {
	Ue.push(He), He = !1;
}
function Ge() {
	let e = Ue.pop();
	He = e === void 0 || e;
}
function Ke(e) {
	let { cleanup: t } = e;
	if (e.cleanup = void 0, t) {
		let e = De;
		De = void 0;
		try {
			t();
		} finally {
			De = e;
		}
	}
}
var qe = 0, Je = class {
	constructor(e, t) {
		this.sub = e, this.dep = t, this.version = t.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
	}
}, Ye = class {
	constructor(e) {
		this.computed = e, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
	}
	track(e) {
		if (!De || !He || De === this.computed) return;
		let t = this.activeLink;
		if (t === void 0 || t.sub !== De) t = this.activeLink = new Je(De, this), De.deps ? (t.prevDep = De.depsTail, De.depsTail.nextDep = t, De.depsTail = t) : De.deps = De.depsTail = t, Xe(t);
		else if (t.version === -1 && (t.version = this.version, t.nextDep)) {
			let e = t.nextDep;
			e.prevDep = t.prevDep, t.prevDep && (t.prevDep.nextDep = e), t.prevDep = De.depsTail, t.nextDep = void 0, De.depsTail.nextDep = t, De.depsTail = t, De.deps === t && (De.deps = e);
		}
		return t;
	}
	trigger(e) {
		this.version++, qe++, this.notify(e);
	}
	notify(e) {
		Pe();
		try {
			for (let e = this.subs; e; e = e.prevSub) e.sub.notify() && e.sub.dep.notify();
		} finally {
			Fe();
		}
	}
};
function Xe(e) {
	if (e.dep.sc++, e.sub.flags & 4) {
		let t = e.dep.computed;
		if (t && !e.dep.subs) {
			t.flags |= 20;
			for (let e = t.deps; e; e = e.nextDep) Xe(e);
		}
		let n = e.dep.subs;
		n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
	}
}
var Ze = /* @__PURE__ */ new WeakMap(), Qe = /* @__PURE__ */ Symbol(""), $e = /* @__PURE__ */ Symbol(""), et = /* @__PURE__ */ Symbol("");
function tt(e, t, n) {
	if (He && De) {
		let t = Ze.get(e);
		t || Ze.set(e, t = /* @__PURE__ */ new Map());
		let r = t.get(n);
		r || (t.set(n, r = new Ye()), r.map = t, r.key = n), r.track();
	}
}
function nt(e, t, n, r, i, a) {
	let o = Ze.get(e);
	if (!o) {
		qe++;
		return;
	}
	let s = (e) => {
		e && e.trigger();
	};
	if (Pe(), t === "clear") o.forEach(s);
	else {
		let i = f(e), a = i && T(n);
		if (i && n === "length") {
			let e = Number(r);
			o.forEach((t, n) => {
				(n === "length" || n === et || !v(n) && n >= e) && s(t);
			});
		} else switch ((n !== void 0 || o.has(void 0)) && s(o.get(n)), a && s(o.get(et)), t) {
			case "add":
				i ? a && s(o.get("length")) : (s(o.get(Qe)), p(e) && s(o.get($e)));
				break;
			case "delete":
				i || (s(o.get(Qe)), p(e) && s(o.get($e)));
				break;
			case "set": p(e) && s(o.get(Qe));
		}
	}
	Fe();
}
function rt(e) {
	let t = /* @__PURE__ */ Wt(e);
	return t === e || (tt(t, "iterate", et), /* @__PURE__ */ Ht(e)) ? t : /* @__PURE__ */ Vt(e) ? /* @__PURE__ */ Bt(e) ? t.map((e) => qt(Kt(e))) : t.map(qt) : t.map(Kt);
}
function it(e) {
	return tt(e = /* @__PURE__ */ Wt(e), "iterate", et), e;
}
function at(e, t) {
	return /* @__PURE__ */ Vt(e) ? qt(/* @__PURE__ */ Bt(e) ? Kt(t) : t) : Kt(t);
}
var ot = {
	__proto__: null,
	[Symbol.iterator]() {
		return st(this, Symbol.iterator, (e) => at(this, e));
	},
	concat(...e) {
		return rt(this).concat(...e.map((e) => f(e) ? rt(e) : e));
	},
	entries() {
		return st(this, "entries", (e) => (e[1] = at(this, e[1]), e));
	},
	every(e, t) {
		return lt(this, "every", e, t, void 0, arguments);
	},
	filter(e, t) {
		return lt(this, "filter", e, t, (e) => e.map((e) => at(this, e)), arguments);
	},
	find(e, t) {
		return lt(this, "find", e, t, (e) => at(this, e), arguments);
	},
	findIndex(e, t) {
		return lt(this, "findIndex", e, t, void 0, arguments);
	},
	findLast(e, t) {
		return lt(this, "findLast", e, t, (e) => at(this, e), arguments);
	},
	findLastIndex(e, t) {
		return lt(this, "findLastIndex", e, t, void 0, arguments);
	},
	forEach(e, t) {
		return lt(this, "forEach", e, t, void 0, arguments);
	},
	includes(...e) {
		return dt(this, "includes", e);
	},
	indexOf(...e) {
		return dt(this, "indexOf", e);
	},
	join(e) {
		return rt(this).join(e);
	},
	lastIndexOf(...e) {
		return dt(this, "lastIndexOf", e);
	},
	map(e, t) {
		return lt(this, "map", e, t, void 0, arguments);
	},
	pop() {
		return ft(this, "pop");
	},
	push(...e) {
		return ft(this, "push", e);
	},
	reduce(e, ...t) {
		return ut(this, "reduce", e, t);
	},
	reduceRight(e, ...t) {
		return ut(this, "reduceRight", e, t);
	},
	shift() {
		return ft(this, "shift");
	},
	some(e, t) {
		return lt(this, "some", e, t, void 0, arguments);
	},
	splice(...e) {
		return ft(this, "splice", e);
	},
	toReversed() {
		return rt(this).toReversed();
	},
	toSorted(e) {
		return rt(this).toSorted(e);
	},
	toSpliced(...e) {
		return rt(this).toSpliced(...e);
	},
	unshift(...e) {
		return ft(this, "unshift", e);
	},
	values() {
		return st(this, "values", (e) => at(this, e));
	}
};
function st(e, t, n) {
	let r = it(e), i = r[t]();
	return r !== e && !/* @__PURE__ */ Ht(e) && (i._next = i.next, i.next = () => {
		let e = i._next();
		return e.done || (e.value = n(e.value)), e;
	}), i;
}
var ct = Array.prototype;
function lt(e, t, n, r, i, a) {
	let o = it(e), s = o !== e && !/* @__PURE__ */ Ht(e), c = o[t];
	if (c !== ct[t]) {
		let t = c.apply(e, a);
		return s ? Kt(t) : t;
	}
	let l = n;
	o !== e && (s ? l = function(t, r) {
		return n.call(this, at(e, t), r, e);
	} : n.length > 2 && (l = function(t, r) {
		return n.call(this, t, r, e);
	}));
	let u = c.call(o, l, r);
	return s && i ? i(u) : u;
}
function ut(e, t, n, r) {
	let i = it(e), a = i !== e && !/* @__PURE__ */ Ht(e), o = n, s = !1;
	i !== e && (a ? (s = r.length === 0, o = function(t, r, i) {
		return s && (s = !1, t = at(e, t)), n.call(this, t, at(e, r), i, e);
	}) : n.length > 3 && (o = function(t, r, i) {
		return n.call(this, t, r, i, e);
	}));
	let c = i[t](o, ...r);
	return s ? at(e, c) : c;
}
function dt(e, t, n) {
	let r = /* @__PURE__ */ Wt(e);
	tt(r, "iterate", et);
	let i = r[t](...n);
	return (i === -1 || i === !1) && /* @__PURE__ */ Ut(n[0]) ? (n[0] = /* @__PURE__ */ Wt(n[0]), r[t](...n)) : i;
}
function ft(e, t, n = []) {
	We(), Pe();
	let r = (/* @__PURE__ */ Wt(e))[t].apply(e, n);
	return Fe(), Ge(), r;
}
var pt = /* @__PURE__ */ t("__proto__,__v_isRef,__isVue"), mt = new Set(/* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(v));
function ht(e) {
	v(e) || (e = String(e));
	let t = /* @__PURE__ */ Wt(this);
	return tt(t, "has", e), t.hasOwnProperty(e);
}
var gt = class {
	constructor(e = !1, t = !1) {
		this._isReadonly = e, this._isShallow = t;
	}
	get(e, t, n) {
		if (t === "__v_skip") return e.__v_skip;
		let r = this._isReadonly, i = this._isShallow;
		if (t === "__v_isReactive") return !r;
		if (t === "__v_isReadonly") return r;
		if (t === "__v_isShallow") return i;
		if (t === "__v_raw") return n === (r ? i ? Pt : Nt : i ? Mt : jt).get(e) || Object.getPrototypeOf(e) === Object.getPrototypeOf(n) ? e : void 0;
		let a = f(e);
		if (!r) {
			let e;
			if (a && (e = ot[t])) return e;
			if (t === "hasOwnProperty") return ht;
		}
		let o = Reflect.get(e, t, /* @__PURE__ */ Jt(e) ? e : n);
		if ((v(t) ? mt.has(t) : pt(t)) || (r || tt(e, "get", t), i)) return o;
		if (/* @__PURE__ */ Jt(o)) {
			let e = a && T(t) ? o : o.value;
			return r && y(e) ? /* @__PURE__ */ Rt(e) : e;
		}
		return y(o) ? r ? /* @__PURE__ */ Rt(o) : /* @__PURE__ */ It(o) : o;
	}
}, _t = class extends gt {
	constructor(e = !1) {
		super(!1, e);
	}
	set(e, t, n, r) {
		let i = e[t], a = f(e) && T(t);
		if (!this._isShallow) {
			let e = /* @__PURE__ */ Vt(i);
			if (!/* @__PURE__ */ Ht(n) && !/* @__PURE__ */ Vt(n) && (i = /* @__PURE__ */ Wt(i), n = /* @__PURE__ */ Wt(n)), !a && /* @__PURE__ */ Jt(i) && !/* @__PURE__ */ Jt(n)) return e || (i.value = n), !0;
		}
		let o = a ? Number(t) < e.length : d(e, t), s = Reflect.set(e, t, n, /* @__PURE__ */ Jt(e) ? e : r);
		return e === /* @__PURE__ */ Wt(r) && s && (o ? A(n, i) && nt(e, "set", t, n, i) : nt(e, "add", t, n)), s;
	}
	deleteProperty(e, t) {
		let n = d(e, t), r = e[t], i = Reflect.deleteProperty(e, t);
		return i && n && nt(e, "delete", t, void 0, r), i;
	}
	has(e, t) {
		let n = Reflect.has(e, t);
		return (!v(t) || !mt.has(t)) && tt(e, "has", t), n;
	}
	ownKeys(e) {
		return tt(e, "iterate", f(e) ? "length" : Qe), Reflect.ownKeys(e);
	}
}, vt = class extends gt {
	constructor(e = !1) {
		super(!0, e);
	}
	set(e, t) {
		return !0;
	}
	deleteProperty(e, t) {
		return !0;
	}
}, yt = /* @__PURE__ */ new _t(), bt = /* @__PURE__ */ new vt(), xt = /* @__PURE__ */ new _t(!0), St = (e) => e, Ct = (e) => Reflect.getPrototypeOf(e);
function wt(e, t, n) {
	return function(...r) {
		let i = this.__v_raw, a = /* @__PURE__ */ Wt(i), o = p(a), s = e === "entries" || e === Symbol.iterator && o, l = e === "keys" && o, u = i[e](...r), d = n ? St : t ? qt : Kt;
		return !t && tt(a, "iterate", l ? $e : Qe), c(Object.create(u), { next() {
			let { value: e, done: t } = u.next();
			return t ? {
				value: e,
				done: t
			} : {
				value: s ? [d(e[0]), d(e[1])] : d(e),
				done: t
			};
		} });
	};
}
function Tt(e) {
	return function(...t) {
		return e === "delete" ? !1 : e === "clear" ? void 0 : this;
	};
}
function Et(e, t) {
	let n = {
		get(n) {
			let r = this.__v_raw, i = /* @__PURE__ */ Wt(r), a = /* @__PURE__ */ Wt(n);
			e || (A(n, a) && tt(i, "get", n), tt(i, "get", a));
			let { has: o } = Ct(i), s = t ? St : e ? qt : Kt;
			if (o.call(i, n)) return s(r.get(n));
			if (o.call(i, a)) return s(r.get(a));
			r !== i && r.get(n);
		},
		get size() {
			let t = this.__v_raw;
			return !e && tt(/* @__PURE__ */ Wt(t), "iterate", Qe), t.size;
		},
		has(t) {
			let n = this.__v_raw, r = /* @__PURE__ */ Wt(n), i = /* @__PURE__ */ Wt(t);
			return e || (A(t, i) && tt(r, "has", t), tt(r, "has", i)), t === i ? n.has(t) : n.has(t) || n.has(i);
		},
		forEach(n, r) {
			let i = this, a = i.__v_raw, o = /* @__PURE__ */ Wt(a), s = t ? St : e ? qt : Kt;
			return !e && tt(o, "iterate", Qe), a.forEach((e, t) => n.call(r, s(e), s(t), i));
		}
	};
	return c(n, e ? {
		add: Tt("add"),
		set: Tt("set"),
		delete: Tt("delete"),
		clear: Tt("clear")
	} : {
		add(e) {
			let n = /* @__PURE__ */ Wt(this), r = Ct(n), i = /* @__PURE__ */ Wt(e), a = !t && !/* @__PURE__ */ Ht(e) && !/* @__PURE__ */ Vt(e) ? i : e;
			return r.has.call(n, a) || A(e, a) && r.has.call(n, e) || A(i, a) && r.has.call(n, i) || (n.add(a), nt(n, "add", a, a)), this;
		},
		set(e, n) {
			!t && !/* @__PURE__ */ Ht(n) && !/* @__PURE__ */ Vt(n) && (n = /* @__PURE__ */ Wt(n));
			let r = /* @__PURE__ */ Wt(this), { has: i, get: a } = Ct(r), o = i.call(r, e);
			o ||= (e = /* @__PURE__ */ Wt(e), i.call(r, e));
			let s = a.call(r, e);
			return r.set(e, n), o ? A(n, s) && nt(r, "set", e, n, s) : nt(r, "add", e, n), this;
		},
		delete(e) {
			let t = /* @__PURE__ */ Wt(this), { has: n, get: r } = Ct(t), i = n.call(t, e);
			i ||= (e = /* @__PURE__ */ Wt(e), n.call(t, e));
			let a = r ? r.call(t, e) : void 0, o = t.delete(e);
			return i && nt(t, "delete", e, void 0, a), o;
		},
		clear() {
			let e = /* @__PURE__ */ Wt(this), t = e.size !== 0, n = e.clear();
			return t && nt(e, "clear", void 0, void 0, void 0), n;
		}
	}), [
		"keys",
		"values",
		"entries",
		Symbol.iterator
	].forEach((r) => {
		n[r] = wt(r, e, t);
	}), n;
}
function Dt(e, t) {
	let n = Et(e, t);
	return (t, r, i) => r === "__v_isReactive" ? !e : r === "__v_isReadonly" ? e : r === "__v_raw" ? t : Reflect.get(d(n, r) && r in t ? n : t, r, i);
}
var Ot = { get: /* @__PURE__ */ Dt(!1, !1) }, kt = { get: /* @__PURE__ */ Dt(!1, !0) }, At = { get: /* @__PURE__ */ Dt(!0, !1) }, jt = /* @__PURE__ */ new WeakMap(), Mt = /* @__PURE__ */ new WeakMap(), Nt = /* @__PURE__ */ new WeakMap(), Pt = /* @__PURE__ */ new WeakMap();
function Ft(e) {
	switch (e) {
		case "Object":
		case "Array": return 1;
		case "Map":
		case "Set":
		case "WeakMap":
		case "WeakSet": return 2;
		default: return 0;
	}
}
// @__NO_SIDE_EFFECTS__
function It(e) {
	return /* @__PURE__ */ Vt(e) ? e : zt(e, !1, yt, Ot, jt);
}
// @__NO_SIDE_EFFECTS__
function Lt(e) {
	return zt(e, !1, xt, kt, Mt);
}
// @__NO_SIDE_EFFECTS__
function Rt(e) {
	return zt(e, !0, bt, At, Nt);
}
function zt(e, t, n, r, i) {
	if (!y(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e)) return e;
	let a = i.get(e);
	if (a) return a;
	let o = Ft(C(e));
	if (o === 0) return e;
	let s = new Proxy(e, o === 2 ? r : n);
	return i.set(e, s), s;
}
// @__NO_SIDE_EFFECTS__
function Bt(e) {
	return /* @__PURE__ */ Vt(e) ? /* @__PURE__ */ Bt(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function Vt(e) {
	return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function Ht(e) {
	return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function Ut(e) {
	return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function Wt(e) {
	let t = e && e.__v_raw;
	return t ? /* @__PURE__ */ Wt(t) : e;
}
function Gt(e) {
	return !d(e, "__v_skip") && Object.isExtensible(e) && M(e, "__v_skip", !0), e;
}
var Kt = (e) => y(e) ? /* @__PURE__ */ It(e) : e, qt = (e) => y(e) ? /* @__PURE__ */ Rt(e) : e;
// @__NO_SIDE_EFFECTS__
function Jt(e) {
	return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function F(e) {
	return Xt(e, !1);
}
// @__NO_SIDE_EFFECTS__
function Yt(e) {
	return Xt(e, !0);
}
function Xt(e, t) {
	return /* @__PURE__ */ Jt(e) ? e : new Zt(e, t);
}
var Zt = class {
	constructor(e, t) {
		this.dep = new Ye(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = t ? e : /* @__PURE__ */ Wt(e), this._value = t ? e : Kt(e), this.__v_isShallow = t;
	}
	get value() {
		return this.dep.track(), this._value;
	}
	set value(e) {
		let t = this._rawValue, n = this.__v_isShallow || /* @__PURE__ */ Ht(e) || /* @__PURE__ */ Vt(e);
		e = n ? e : /* @__PURE__ */ Wt(e), A(e, t) && (this._rawValue = e, this._value = n ? e : Kt(e), this.dep.trigger());
	}
};
function I(e) {
	return /* @__PURE__ */ Jt(e) ? e.value : e;
}
var Qt = {
	get: (e, t, n) => t === "__v_raw" ? e : I(Reflect.get(e, t, n)),
	set: (e, t, n, r) => {
		let i = e[t];
		return /* @__PURE__ */ Jt(i) && !/* @__PURE__ */ Jt(n) ? (i.value = n, !0) : Reflect.set(e, t, n, r);
	}
};
function $t(e) {
	return /* @__PURE__ */ Bt(e) ? e : new Proxy(e, Qt);
}
var en = class {
	constructor(e) {
		this.__v_isRef = !0, this._value = void 0;
		let t = this.dep = new Ye(), { get: n, set: r } = e(t.track.bind(t), t.trigger.bind(t));
		this._get = n, this._set = r;
	}
	get value() {
		return this._value = this._get();
	}
	set value(e) {
		this._set(e);
	}
};
function tn(e) {
	return new en(e);
}
var nn = class {
	constructor(e, t, n) {
		this.fn = e, this.setter = t, this._value = void 0, this.dep = new Ye(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = qe - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !t, this.isSSR = n;
	}
	notify() {
		if (this.flags |= 16, !(this.flags & 8) && De !== this) return Ne(this, !0), !0;
	}
	get value() {
		let e = this.dep.track();
		return ze(this), e && (e.version = this.dep.version), this._value;
	}
	set value(e) {
		this.setter && this.setter(e);
	}
};
// @__NO_SIDE_EFFECTS__
function rn(e, t, n = !1) {
	let r, i;
	return g(e) ? r = e : (r = e.get, i = e.set), new nn(r, i, n);
}
var an = {}, on = /* @__PURE__ */ new WeakMap(), sn = void 0;
function cn(e, t = !1, n = sn) {
	if (n) {
		let t = on.get(n);
		t || on.set(n, t = []), t.push(e);
	}
}
function ln(e, t, r = n) {
	let { immediate: a, deep: o, once: s, scheduler: c, augmentJob: u, call: d } = r, p = (e) => o ? e : /* @__PURE__ */ Ht(e) || o === !1 || o === 0 ? un(e, 1) : un(e), m, h, _, v, y = !1, b = !1;
	if (/* @__PURE__ */ Jt(e) ? (h = () => e.value, y = /* @__PURE__ */ Ht(e)) : /* @__PURE__ */ Bt(e) ? (h = () => p(e), y = !0) : f(e) ? (b = !0, y = e.some((e) => /* @__PURE__ */ Bt(e) || /* @__PURE__ */ Ht(e)), h = () => e.map((e) => {
		if (/* @__PURE__ */ Jt(e)) return e.value;
		if (/* @__PURE__ */ Bt(e)) return p(e);
		if (g(e)) return d ? d(e, 2) : e();
	})) : h = g(e) ? t ? d ? () => d(e, 2) : e : () => {
		if (_) {
			We();
			try {
				_();
			} finally {
				Ge();
			}
		}
		let t = sn;
		sn = m;
		try {
			return d ? d(e, 3, [v]) : e(v);
		} finally {
			sn = t;
		}
	} : i, t && o) {
		let e = h, t = o === !0 ? Infinity : o;
		h = () => un(e(), t);
	}
	let x = Ee(), S = () => {
		m.stop(), x && x.active && l(x.effects, m);
	};
	if (s && t) {
		let e = t;
		t = (...t) => {
			let n = e(...t);
			return S(), n;
		};
	}
	let C = b ? Array(e.length).fill(an) : an, w = (e) => {
		if (m.flags & 1 && (m.dirty || e)) {
			if (t) {
				let n = m.run();
				if (e || o || y || (b ? n.some((e, t) => A(e, C[t])) : A(n, C))) {
					_ && _();
					let e = sn;
					sn = m;
					try {
						let e = [
							n,
							C === an ? void 0 : b && C[0] === an ? [] : C,
							v
						];
						C = n, d ? d(t, 3, e) : t(...e);
					} finally {
						sn = e;
					}
				}
			} else m.run();
		}
	};
	return u && u(w), m = new ke(h), m.scheduler = c ? () => c(w, !1) : w, v = (e) => cn(e, !1, m), _ = m.onStop = () => {
		let e = on.get(m);
		if (e) {
			if (d) d(e, 4);
			else for (let t of e) t();
			on.delete(m);
		}
	}, t ? a ? w(!0) : C = m.run() : c ? c(w.bind(null, !0), !0) : m.run(), S.pause = m.pause.bind(m), S.resume = m.resume.bind(m), S.stop = S, S;
}
function un(e, t = Infinity, n) {
	if (t <= 0 || !y(e) || e.__v_skip || (n ||= /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t)) return e;
	if (n.set(e, t), t--, /* @__PURE__ */ Jt(e)) un(e.value, t, n);
	else if (f(e)) for (let r = 0; r < e.length; r++) un(e[r], t, n);
	else if (m(e) || p(e)) e.forEach((e) => {
		un(e, t, n);
	});
	else if (w(e)) {
		for (let r in e) un(e[r], t, n);
		for (let r of Object.getOwnPropertySymbols(e)) Object.prototype.propertyIsEnumerable.call(e, r) && un(e[r], t, n);
	}
	return e;
}
//#endregion
//#region ../../node_modules/.pnpm/@vue+runtime-core@3.5.43/node_modules/@vue/runtime-core/dist/runtime-core.esm-bundler.js
function dn(e, t, n, r) {
	try {
		return r ? e(...r) : e();
	} catch (e) {
		pn(e, t, n);
	}
}
function fn(e, t, n, r) {
	if (g(e)) {
		let i = dn(e, t, n, r);
		return i && b(i) && i.catch((e) => {
			pn(e, t, n);
		}), i;
	}
	if (f(e)) {
		let i = [];
		for (let a = 0; a < e.length; a++) i.push(fn(e[a], t, n, r));
		return i;
	}
}
function pn(e, t, r, i = !0) {
	let a = t ? t.vnode : null, { errorHandler: o, throwUnhandledErrorInProduction: s } = t && t.appContext.config || n;
	if (t) {
		let n = t.parent, i = t.proxy, a = `https://vuejs.org/error-reference/#runtime-${r}`;
		for (; n;) {
			let t = n.ec;
			if (t) {
				for (let n = 0; n < t.length; n++) if (t[n](e, i, a) === !1) return;
			}
			n = n.parent;
		}
		if (o) {
			We(), dn(o, null, 10, [
				e,
				i,
				a
			]), Ge();
			return;
		}
	}
	mn(e, r, a, i, s);
}
function mn(e, t, n, r = !0, i = !1) {
	if (i) throw e;
	console.error(e);
}
var hn = [], gn = -1, _n = [], vn = null, yn = 0, bn = /* @__PURE__ */ Promise.resolve(), xn = null;
function Sn(e) {
	let t = xn || bn;
	return e ? t.then(this ? e.bind(this) : e) : t;
}
function Cn(e) {
	let t = gn + 1, n = hn.length;
	for (; t < n;) {
		let r = t + n >>> 1, i = hn[r], a = kn(i);
		a < e || a === e && i.flags & 2 ? t = r + 1 : n = r;
	}
	return t;
}
function wn(e) {
	if (!(e.flags & 1)) {
		let t = kn(e), n = hn[hn.length - 1];
		!n || !(e.flags & 2) && t >= kn(n) ? hn.push(e) : hn.splice(Cn(t), 0, e), e.flags |= 1, Tn();
	}
}
function Tn() {
	xn ||= bn.then(An);
}
function En(e) {
	if (!f(e)) vn && e.id === -1 ? vn.splice(yn + 1, 0, e) : e.flags & 1 || (_n.push(e), e.flags |= 1);
	else for (let t = 0; t < e.length; t++) _n.push(e[t]);
	Tn();
}
function Dn(e, t, n = gn + 1) {
	for (; n < hn.length; n++) {
		let t = hn[n];
		if (t && t.flags & 2) {
			if (e && t.id !== e.uid) continue;
			hn.splice(n, 1), n--, t.flags & 4 && (t.flags &= -2), t(), t.flags & 4 || (t.flags &= -2);
		}
	}
}
function On(e) {
	if (_n.length) {
		let e = [...new Set(_n)].sort((e, t) => kn(e) - kn(t));
		if (_n.length = 0, vn) {
			for (let t = 0; t < e.length; t++) vn.push(e[t]);
			return;
		}
		for (vn = e, yn = 0; yn < vn.length; yn++) {
			let e = vn[yn];
			e.flags & 4 && (e.flags &= -2), e.flags & 8 || e(), e.flags &= -2;
		}
		vn = null, yn = 0;
	}
}
var kn = (e) => e.id == null ? e.flags & 2 ? -1 : Infinity : e.id;
function An(e) {
	try {
		for (gn = 0; gn < hn.length; gn++) {
			let e = hn[gn];
			e && !(e.flags & 8) && (e.flags & 4 && (e.flags &= -2), dn(e, e.i, e.i ? 15 : 14), e.flags & 4 || (e.flags &= -2));
		}
	} finally {
		for (; gn < hn.length; gn++) {
			let e = hn[gn];
			e && (e.flags &= -2);
		}
		gn = -1, hn.length = 0, On(e), xn = null, (hn.length || _n.length) && An(e);
	}
}
var jn = null, Mn = null;
function Nn(e) {
	let t = jn;
	return jn = e, Mn = e && e.type.__scopeId || null, t;
}
function Pn(e, t = jn, n) {
	if (!t || e._n) return e;
	let r = (...n) => {
		r._d && ma(-1);
		let i = Nn(t), a = ua.length, o;
		try {
			o = e(...n);
		} finally {
			for (let e = ua.length; e > a; e--) fa();
			Nn(i), r._d && ma(1);
		}
		return o;
	};
	return r._n = !0, r._c = !0, r._d = !0, r;
}
function Fn(e, t, n, r) {
	let i = e.dirs, a = t && t.dirs;
	for (let o = 0; o < i.length; o++) {
		let s = i[o];
		a && (s.oldValue = a[o].value);
		let c = s.dir[r];
		c && (We(), fn(c, n, 8, [
			e.el,
			s,
			e,
			t
		]), Ge());
	}
}
function In(e, t) {
	if (Pa) {
		let n = Pa.provides, r = Pa.parent && Pa.parent.provides;
		r === n && (n = Pa.provides = Object.create(r)), n[e] = t;
	}
}
function Ln(e, t, n = !1) {
	let r = Fa();
	if (r || hi) {
		let i = hi ? hi._context.provides : r ? r.parent == null || r.ce ? r.vnode.appContext && r.vnode.appContext.provides : r.parent.provides : void 0;
		if (i && e in i) return i[e];
		if (arguments.length > 1) return n && g(t) ? t.call(r && r.proxy) : t;
	}
}
var Rn = /* @__PURE__ */ Symbol.for("v-scx"), zn = () => Ln(Rn);
function Bn(e, t) {
	return Hn(e, null, { flush: "sync" });
}
function Vn(e, t, n) {
	return Hn(e, t, n);
}
function Hn(e, t, r = n) {
	let { immediate: a, deep: o, flush: s, once: l } = r, u = c({}, r), d = t && a || !t && s !== "post", f;
	if (Va) {
		if (s === "sync") {
			let e = zn();
			f = e.__watcherHandles ||= [];
		} else if (!d) {
			let e = () => {};
			return e.stop = i, e.resume = i, e.pause = i, e;
		}
	}
	let p = Pa;
	u.call = (e, t, n) => fn(e, p, t, n);
	let m = !1;
	s === "post" ? u.scheduler = (e) => {
		qi(e, p && p.suspense);
	} : s !== "sync" && (m = !0, u.scheduler = (e, t) => {
		t ? e() : wn(e);
	}), u.augmentJob = (e) => {
		t && (e.flags |= 4), m && (e.flags |= 2, p && (e.id = p.uid, e.i = p));
	};
	let h = ln(e, t, u);
	return Va && (f ? f.push(h) : d && h()), h;
}
function Un(e, t, n) {
	let r = this.proxy, i = _(e) ? e.includes(".") ? Wn(r, e) : () => r[e] : e.bind(r, r), a;
	g(t) ? a = t : (a = t.handler, n = t);
	let o = Ra(this), s = Hn(i, a.bind(r), n);
	return o(), s;
}
function Wn(e, t) {
	let n = t.split(".");
	return () => {
		let t = e;
		for (let e = 0; e < n.length && t; e++) t = t[n[e]];
		return t;
	};
}
var Gn = /* @__PURE__ */ Symbol("_vte"), Kn = (e) => e.__isTeleport, qn = /* @__PURE__ */ Symbol("_leaveCb"), Jn = /* @__PURE__ */ Symbol("_enterCb");
function Yn() {
	let e = {
		isMounted: !1,
		isLeaving: !1,
		isUnmounting: !1,
		leavingVNodes: /* @__PURE__ */ new Map()
	};
	return Tr(() => {
		e.isMounted = !0;
	}), Or(() => {
		e.isUnmounting = !0;
	}), e;
}
var Xn = [Function, Array], Zn = {
	mode: String,
	appear: Boolean,
	persisted: Boolean,
	onBeforeEnter: Xn,
	onEnter: Xn,
	onAfterEnter: Xn,
	onEnterCancelled: Xn,
	onBeforeLeave: Xn,
	onLeave: Xn,
	onAfterLeave: Xn,
	onLeaveCancelled: Xn,
	onBeforeAppear: Xn,
	onAppear: Xn,
	onAfterAppear: Xn,
	onAppearCancelled: Xn
}, Qn = (e) => {
	let t = e.subTree;
	return t.component ? Qn(t.component) : t;
}, $n = {
	name: "BaseTransition",
	props: Zn,
	setup(e, { slots: t }) {
		let n = Fa(), r = Yn();
		return () => {
			let i = t.default && sr(t.default(), !0), a = i && i.length ? er(i) : n.subTree ? B() : void 0;
			if (!a) return;
			let o = /* @__PURE__ */ Wt(e), { mode: s } = o;
			if (r.isLeaving) return ir(a);
			let c = ar(a);
			if (!c) return ir(a);
			let l = rr(c, o, r, n, (e) => l = e);
			c.type !== ca && or(c, l);
			let u = n.subTree && ar(n.subTree);
			if (u && u.type !== ca && !va(u, c) && Qn(n).type !== ca) {
				let e = rr(u, o, r, n);
				if (or(u, e), s === "out-in" && c.type !== ca) return r.isLeaving = !0, e.afterLeave = () => {
					r.isLeaving = !1, n.job.flags & 8 || n.update(), delete e.afterLeave, u = void 0;
				}, ir(a);
				s === "in-out" && c.type !== ca ? e.delayLeave = (e, t, n) => {
					let i = nr(r, u);
					i[String(u.key)] = u, e[qn] = () => {
						t(), e[qn] = void 0, delete l.delayedLeave, u = void 0;
					}, l.delayedLeave = () => {
						n(), delete l.delayedLeave, u = void 0;
					};
				} : u = void 0;
			} else u &&= void 0;
			return a;
		};
	}
};
function er(e) {
	let t = e[0];
	if (e.length > 1) {
		for (let n of e) if (n.type !== ca) {
			t = n;
			break;
		}
	}
	return t;
}
var tr = $n;
function nr(e, t) {
	let { leavingVNodes: n } = e, r = n.get(t.type);
	return r || (r = /* @__PURE__ */ Object.create(null), n.set(t.type, r)), r;
}
function rr(e, t, n, r, i) {
	let { appear: a, mode: o, persisted: s = !1, onBeforeEnter: c, onEnter: l, onAfterEnter: u, onEnterCancelled: d, onBeforeLeave: p, onLeave: m, onAfterLeave: h, onLeaveCancelled: g, onBeforeAppear: _, onAppear: v, onAfterAppear: y, onAppearCancelled: b } = t, x = String(e.key), S = nr(n, e), C = (e, t) => {
		e && fn(e, r, 9, t);
	}, w = (e, t) => {
		let n = t[1];
		C(e, t), f(e) ? e.every((e) => e.length <= 1) && n() : e.length <= 1 && n();
	}, T = {
		mode: o,
		persisted: s,
		beforeEnter(t) {
			let r = c;
			if (!n.isMounted) {
				if (a) r = _ || c;
				else return;
			}
			t[qn] && t[qn](!0);
			let i = S[x];
			i && va(e, i) && i.el[qn] && i.el[qn](), C(r, [t]);
		},
		enter(t) {
			if (S[x] === e) return;
			let r = l, i = u, o = d;
			if (!n.isMounted) {
				if (a) r = v || l, i = y || u, o = b || d;
				else return;
			}
			let s = !1;
			t[Jn] = (e) => {
				s || (s = !0, C(e ? o : i, [t]), T.delayedLeave && T.delayedLeave(), t[Jn] = void 0);
			};
			let c = t[Jn].bind(null, !1);
			r ? w(r, [t, c]) : c();
		},
		leave(t, r) {
			let i = String(e.key);
			if (t[Jn] && t[Jn](!0), n.isUnmounting) return r();
			C(p, [t]);
			let a = !1;
			t[qn] = (n) => {
				a || (a = !0, r(), C(n ? g : h, [t]), t[qn] = void 0, S[i] === e && delete S[i]);
			};
			let o = t[qn].bind(null, !1);
			S[i] = e, m ? w(m, [t, o]) : o();
		},
		clone(e) {
			let a = rr(e, t, n, r, i);
			return i && i(a), a;
		}
	};
	return T;
}
function ir(e) {
	if (_r(e)) return e = wa(e), e.children = null, e;
}
function ar(e) {
	if (!_r(e)) return Kn(e.type) && e.children ? er(e.children) : e;
	if (e.component) return e.component.subTree;
	let { shapeFlag: t, children: n } = e;
	if (n) {
		if (t & 16) return n[0];
		if (t & 32 && g(n.default)) return n.default();
	}
}
function or(e, t) {
	if (e.shapeFlag & 6 && e.component) {
		e.transition = t;
		let n = e.component.subTree;
		or(Kn(n.type) && ar(n) || n, t);
	} else e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
function sr(e, t = !1, n) {
	let r = [], i = 0;
	for (let a = 0; a < e.length; a++) {
		let o = e[a], s = n == null ? o.key : String(n) + String(o.key == null ? a : o.key);
		o.type === oa ? (o.patchFlag & 128 && i++, r = r.concat(sr(o.children, t, s))) : (t || o.type !== ca) && r.push(s == null ? o : wa(o, { key: s }));
	}
	if (i > 1) for (let e = 0; e < r.length; e++) r[e].patchFlag = -2;
	return r;
}
// @__NO_SIDE_EFFECTS__
function cr(e, t) {
	return g(e) ? /* @__PURE__ */ c({ name: e.name }, t, { setup: e }) : e;
}
function lr() {
	let e = Fa();
	return e ? (e.appContext.config.idPrefix || "v") + "-" + e.ids[0] + e.ids[1]++ : "";
}
function ur(e) {
	e.ids = [
		e.ids[0] + e.ids[2]++ + "-",
		0,
		0
	];
}
function dr(e) {
	let t = Fa(), r = /* @__PURE__ */ Yt(null);
	if (t) {
		let i = t.refs === n ? t.refs = {} : t.refs;
		Object.defineProperty(i, e, {
			enumerable: !0,
			get: () => r.value,
			set: (e) => r.value = e
		});
	}
	return r;
}
function fr(e, t) {
	let n;
	return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
var pr = /* @__PURE__ */ new WeakMap();
function mr(e, t, r, i, o = !1) {
	if (f(e)) {
		e.forEach((e, n) => mr(e, t && (f(t) ? t[n] : t), r, i, o));
		return;
	}
	if (gr(i) && !o) {
		i.shapeFlag & 512 && i.type.__asyncResolved && i.component.subTree.component && mr(e, t, r, i.component.subTree);
		return;
	}
	let s = i.shapeFlag & 4 ? Ja(i.component) : i.el, c = o ? null : s, { i: u, r: p } = e, m = t && t.r, h = u.refs === n ? u.refs = {} : u.refs, v = u.setupState, y = /* @__PURE__ */ Wt(v), b = v === n ? a : (e) => !fr(h, e) && d(y, e), x = (e, t) => !(t && fr(h, t));
	if (m != null && m !== p) {
		if (hr(t), _(m)) h[m] = null, b(m) && (v[m] = null);
		else if (/* @__PURE__ */ Jt(m)) {
			let e = t;
			x(m, e.k) && (m.value = null), e.k && (h[e.k] = null);
		}
	}
	if (g(p)) dn(p, u, 12, [c, h]);
	else {
		let t = _(p), n = /* @__PURE__ */ Jt(p);
		if (t || n) {
			let i = () => {
				if (e.f) {
					let n = t ? b(p) ? v[p] : h[p] : x(p) || !e.k ? p.value : h[e.k];
					if (o) f(n) && l(n, s);
					else if (f(n)) n.includes(s) || n.push(s);
					else if (t) h[p] = [s], b(p) && (v[p] = h[p]);
					else {
						let t = [s];
						x(p, e.k) && (p.value = t), e.k && (h[e.k] = t);
					}
				} else t ? (h[p] = c, b(p) && (v[p] = c)) : n && (x(p, e.k) && (p.value = c), e.k && (h[e.k] = c));
			};
			if (c) {
				let t = () => {
					i(), pr.delete(e);
				};
				t.id = -1, pr.set(e, t), qi(t, r);
			} else hr(e), i();
		}
	}
}
function hr(e) {
	let t = pr.get(e);
	t && (t.flags |= 8, pr.delete(e));
}
se().requestIdleCallback, se().cancelIdleCallback;
var gr = (e) => !!e.type.__asyncLoader, _r = (e) => e.type.__isKeepAlive;
function vr(e, t) {
	br(e, "a", t);
}
function yr(e, t) {
	br(e, "da", t);
}
function br(e, t, n = Pa) {
	let r = e.__wdc ||= () => {
		let t = n;
		for (; t;) {
			if (t.isDeactivated) return;
			t = t.parent;
		}
		return e();
	};
	if (Sr(t, r, n), n) {
		let e = n.parent;
		for (; e && e.parent;) _r(e.parent.vnode) && xr(r, t, n, e), e = e.parent;
	}
}
function xr(e, t, n, r) {
	let i = Sr(t, e, r, !0);
	kr(() => {
		l(r[t], i);
	}, n);
}
function Sr(e, t, n = Pa, r = !1) {
	if (n) {
		let i = n[e] || (n[e] = []), a = t.__weh ||= (...r) => {
			We();
			let i = Ra(n), a = fn(t, n, e, r);
			return i(), Ge(), a;
		};
		return r ? i.unshift(a) : i.push(a), a;
	}
}
var Cr = (e) => (t, n = Pa) => {
	(!Va || e === "sp") && Sr(e, (...e) => t(...e), n);
}, wr = Cr("bm"), Tr = Cr("m"), Er = Cr("bu"), Dr = Cr("u"), Or = Cr("bum"), kr = Cr("um"), Ar = Cr("sp"), jr = Cr("rtg"), Mr = Cr("rtc");
function Nr(e, t = Pa) {
	Sr("ec", e, t);
}
var Pr = "components";
function Fr(e, t) {
	return Lr(Pr, e, !0, t) || e;
}
var Ir = /* @__PURE__ */ Symbol.for("v-ndc");
function Lr(e, t, n = !0, r = !1) {
	let i = jn || Pa;
	if (i) {
		let n = i.type;
		if (e === Pr) {
			let e = Ya(n, !1);
			if (e && (e === t || e === D(t) || e === re(D(t)))) return n;
		}
		let a = Rr(i[e] || n[e], t) || Rr(i.appContext[e], t);
		return !a && r ? n : a;
	}
}
function Rr(e, t) {
	return e && (e[t] || e[D(t)] || e[re(D(t))]);
}
function zr(e, t, n, r) {
	let i, a = n && n[r], o = f(e);
	if (o || _(e)) {
		let n = o && /* @__PURE__ */ Bt(e), r = !1, s = !1;
		n && (r = !/* @__PURE__ */ Ht(e), s = /* @__PURE__ */ Vt(e), e = it(e)), i = Array(e.length);
		for (let n = 0, o = e.length; n < o; n++) i[n] = t(r ? s ? qt(Kt(e[n])) : Kt(e[n]) : e[n], n, void 0, a && a[n]);
	} else if (typeof e == "number") {
		i = Array(e);
		for (let n = 0; n < e; n++) i[n] = t(n + 1, n, void 0, a && a[n]);
	} else if (y(e)) {
		if (e[Symbol.iterator]) i = Array.from(e, (e, n) => t(e, n, void 0, a && a[n]));
		else {
			let n = Object.keys(e);
			i = Array(n.length);
			for (let r = 0, o = n.length; r < o; r++) {
				let o = n[r];
				i[r] = t(e[o], o, r, a && a[r]);
			}
		}
	} else i = [];
	return n && (n[r] = i), i;
}
function Br(e, t, n, r, i, a) {
	if (n ??= {}, jn.ce || jn.parent && gr(jn.parent) && jn.parent.ce) {
		let e = a != null && n.key == null ? c({}, n, { key: a }) : n, i = Object.keys(e).length > 0;
		return t !== "default" && (e.name = t), L(), ga(oa, null, [xa("slot", e, r && r())], i ? -2 : 64);
	}
	let o = e[t];
	o && o._c && (o._d = !1);
	let s = ua.length;
	L();
	let l;
	try {
		let i = o && Vr(o(n)), s = n.key || a || i && i.key;
		l = ga(oa, { key: (s && !v(s) ? s : `_${t}`) + (!i && r ? "_fb" : "") }, i || (r ? r() : []), i && e._ === 1 ? 64 : -2);
	} catch (e) {
		for (let e = ua.length; e > s; e--) fa();
		throw e;
	} finally {
		o && o._c && (o._d = !0);
	}
	return !i && l.scopeId && (l.slotScopeIds = [l.scopeId + "-s"]), l;
}
function Vr(e) {
	return e.some((e) => !_a(e) || !(e.type === ca || e.type === oa && !Vr(e.children))) ? e : null;
}
var Hr = (e) => e ? Ba(e) ? Ja(e) : Hr(e.parent) : null, Ur = /* @__PURE__ */ c(/* @__PURE__ */ Object.create(null), {
	$: (e) => e,
	$el: (e) => e.vnode.el,
	$data: (e) => e.data,
	$props: (e) => e.props,
	$attrs: (e) => e.attrs,
	$slots: (e) => e.slots,
	$refs: (e) => e.refs,
	$parent: (e) => Hr(e.parent),
	$root: (e) => Hr(e.root),
	$host: (e) => e.ce,
	$emit: (e) => e.emit,
	$options: (e) => ni(e),
	$forceUpdate: (e) => e.f ||= () => {
		wn(e.update);
	},
	$nextTick: (e) => e.n ||= Sn.bind(e.proxy),
	$watch: (e) => Un.bind(e)
}), Wr = (e, t) => e !== n && !e.__isScriptSetup && d(e, t), Gr = {
	get({ _: e }, t) {
		if (t === "__v_skip") return !0;
		let { ctx: r, setupState: i, data: a, props: o, accessCache: s, type: c, appContext: l } = e;
		if (t[0] !== "$") {
			let e = s[t];
			if (e !== void 0) switch (e) {
				case 1: return i[t];
				case 2: return a[t];
				case 4: return r[t];
				case 3: return o[t];
			}
			else if (Wr(i, t)) return s[t] = 1, i[t];
			else if (a !== n && d(a, t)) return s[t] = 2, a[t];
			else if (d(o, t)) return s[t] = 3, o[t];
			else if (r !== n && d(r, t)) return s[t] = 4, r[t];
			else Zr && (s[t] = 0);
		}
		let u = Ur[t], f, p;
		if (u) return t === "$attrs" && tt(e.attrs, "get", ""), u(e);
		if ((f = c.__cssModules) && (f = f[t])) return f;
		if (r !== n && d(r, t)) return s[t] = 4, r[t];
		if (p = l.config.globalProperties, d(p, t)) return p[t];
	},
	set({ _: e }, t, r) {
		let { data: i, setupState: a, ctx: o } = e;
		return Wr(a, t) ? (a[t] = r, !0) : i !== n && d(i, t) ? (i[t] = r, !0) : d(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (o[t] = r, !0);
	},
	has({ _: { data: e, setupState: t, accessCache: r, ctx: i, appContext: a, props: o, type: s } }, c) {
		let l;
		return !!(r[c] || e !== n && c[0] !== "$" && d(e, c) || Wr(t, c) || d(o, c) || d(i, c) || d(Ur, c) || d(a.config.globalProperties, c) || (l = s.__cssModules) && l[c]);
	},
	defineProperty(e, t, n) {
		return n.get == null ? d(n, "value") && this.set(e, t, n.value, null) : e._.accessCache[t] = 0, Reflect.defineProperty(e, t, n);
	}
};
function Kr() {
	return Jr("useSlots").slots;
}
function qr() {
	return Jr("useAttrs").attrs;
}
function Jr(e) {
	let t = Fa();
	return t.setupContext ||= qa(t);
}
function Yr(e) {
	return f(e) ? e.reduce((e, t) => (e[t] = null, e), {}) : e;
}
function Xr(e, t) {
	return !e || !t ? e || t : f(e) && f(t) ? e.concat(t) : c({}, Yr(e), Yr(t));
}
var Zr = !0;
function Qr(e) {
	let t = ni(e), n = e.proxy, r = e.ctx;
	Zr = !1, t.beforeCreate && ei(t.beforeCreate, e, "bc");
	let { data: a, computed: o, methods: s, watch: c, provide: l, inject: u, created: d, beforeMount: p, mounted: m, beforeUpdate: h, updated: _, activated: v, deactivated: b, beforeDestroy: x, beforeUnmount: S, destroyed: C, unmounted: w, render: T, renderTracked: E, renderTriggered: ee, errorCaptured: te, serverPrefetch: D, expose: ne, inheritAttrs: O, components: re, directives: k, filters: A } = t;
	if (u && $r(u, r, null), s) for (let e in s) {
		let t = s[e];
		g(t) && (r[e] = t.bind(n));
	}
	if (a) {
		let t = a.call(n, n);
		y(t) && (e.data = /* @__PURE__ */ It(t));
	}
	if (Zr = !0, o) for (let e in o) {
		let t = o[e], a = V({
			get: g(t) ? t.bind(n, n) : g(t.get) ? t.get.bind(n, n) : i,
			set: !g(t) && g(t.set) ? t.set.bind(n) : i
		});
		Object.defineProperty(r, e, {
			enumerable: !0,
			configurable: !0,
			get: () => a.value,
			set: (e) => a.value = e
		});
	}
	if (c) for (let e in c) ti(c[e], r, n, e);
	if (l) {
		let e = g(l) ? l.call(n) : l;
		Reflect.ownKeys(e).forEach((t) => {
			In(t, e[t]);
		});
	}
	d && ei(d, e, "c");
	function j(e, t) {
		f(t) ? t.forEach((t) => e(t.bind(n))) : t && e(t.bind(n));
	}
	if (j(wr, p), j(Tr, m), j(Er, h), j(Dr, _), j(vr, v), j(yr, b), j(Nr, te), j(Mr, E), j(jr, ee), j(Or, S), j(kr, w), j(Ar, D), f(ne)) {
		if (ne.length) {
			let t = e.exposed ||= {};
			ne.forEach((e) => {
				Object.defineProperty(t, e, {
					get: () => n[e],
					set: (t) => n[e] = t,
					enumerable: !0
				});
			});
		} else e.exposed ||= {};
	}
	T && e.render === i && (e.render = T), O != null && (e.inheritAttrs = O), re && (e.components = re), k && (e.directives = k), D && ur(e);
}
function $r(e, t, n = i) {
	f(e) && (e = si(e));
	for (let n in e) {
		let r = e[n], i;
		i = y(r) ? "default" in r ? Ln(r.from || n, r.default, !0) : Ln(r.from || n) : Ln(r), /* @__PURE__ */ Jt(i) ? Object.defineProperty(t, n, {
			enumerable: !0,
			configurable: !0,
			get: () => i.value,
			set: (e) => i.value = e
		}) : t[n] = i;
	}
}
function ei(e, t, n) {
	fn(f(e) ? e.map((e) => e.bind(t.proxy)) : e.bind(t.proxy), t, n);
}
function ti(e, t, n, r) {
	let i = r.includes(".") ? Wn(n, r) : () => n[r];
	if (_(e)) {
		let n = t[e];
		g(n) && Vn(i, n);
	} else if (g(e)) Vn(i, e.bind(n));
	else if (y(e)) {
		if (f(e)) e.forEach((e) => ti(e, t, n, r));
		else {
			let r = g(e.handler) ? e.handler.bind(n) : t[e.handler];
			g(r) && Vn(i, r, e);
		}
	}
}
function ni(e) {
	let t = e.type, { mixins: n, extends: r } = t, { mixins: i, optionsCache: a, config: { optionMergeStrategies: o } } = e.appContext, s = a.get(t), c;
	return s ? c = s : !i.length && !n && !r ? c = t : (c = {}, i.length && i.forEach((e) => ri(c, e, o, !0)), ri(c, t, o)), y(t) && a.set(t, c), c;
}
function ri(e, t, n, r = !1) {
	let { mixins: i, extends: a } = t;
	a && ri(e, a, n, !0), i && i.forEach((t) => ri(e, t, n, !0));
	for (let i in t) if (!(r && i === "expose")) {
		let r = ii[i] || n && n[i];
		e[i] = r ? r(e[i], t[i]) : t[i];
	}
	return e;
}
var ii = {
	data: ai,
	props: ui,
	emits: ui,
	methods: li,
	computed: li,
	beforeCreate: ci,
	created: ci,
	beforeMount: ci,
	mounted: ci,
	beforeUpdate: ci,
	updated: ci,
	beforeDestroy: ci,
	beforeUnmount: ci,
	destroyed: ci,
	unmounted: ci,
	activated: ci,
	deactivated: ci,
	errorCaptured: ci,
	serverPrefetch: ci,
	components: li,
	directives: li,
	watch: di,
	provide: ai,
	inject: oi
};
function ai(e, t) {
	return t ? e ? function() {
		return c(g(e) ? e.call(this, this) : e, g(t) ? t.call(this, this) : t);
	} : t : e;
}
function oi(e, t) {
	return li(si(e), si(t));
}
function si(e) {
	if (f(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) t[e[n]] = e[n];
		return t;
	}
	return e;
}
function ci(e, t) {
	return e ? [...new Set([].concat(e, t))] : t;
}
function li(e, t) {
	return e ? c(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function ui(e, t) {
	return e ? f(e) && f(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : c(/* @__PURE__ */ Object.create(null), Yr(e), Yr(t ?? {})) : t;
}
function di(e, t) {
	if (!e) return t;
	if (!t) return e;
	let n = c(/* @__PURE__ */ Object.create(null), e);
	for (let r in t) n[r] = ci(e[r], t[r]);
	return n;
}
function fi() {
	return {
		app: null,
		config: {
			isNativeTag: a,
			performance: !1,
			globalProperties: {},
			optionMergeStrategies: {},
			errorHandler: void 0,
			warnHandler: void 0,
			compilerOptions: {}
		},
		mixins: [],
		components: {},
		directives: {},
		provides: /* @__PURE__ */ Object.create(null),
		optionsCache: /* @__PURE__ */ new WeakMap(),
		propsCache: /* @__PURE__ */ new WeakMap(),
		emitsCache: /* @__PURE__ */ new WeakMap()
	};
}
var pi = 0;
function mi(e, t) {
	return function(n, r = null) {
		g(n) || (n = c({}, n)), r != null && !y(r) && (r = null);
		let i = fi(), a = /* @__PURE__ */ new WeakSet(), o = [], s = !1, l = i.app = {
			_uid: pi++,
			_component: n,
			_props: r,
			_container: null,
			_context: i,
			_instance: null,
			version: Qa,
			get config() {
				return i.config;
			},
			set config(e) {},
			use(e, ...t) {
				return a.has(e) || (e && g(e.install) ? (a.add(e), e.install(l, ...t)) : g(e) && (a.add(e), e(l, ...t))), l;
			},
			mixin(e) {
				return i.mixins.includes(e) || i.mixins.push(e), l;
			},
			component(e, t) {
				return t ? (i.components[e] = t, l) : i.components[e];
			},
			directive(e, t) {
				return t ? (i.directives[e] = t, l) : i.directives[e];
			},
			mount(a, o, c) {
				if (!s) {
					let u = l._ceVNode || xa(n, r);
					return u.appContext = i, c === !0 ? c = "svg" : c === !1 && (c = void 0), o && t ? t(u, a) : e(u, a, c), s = !0, l._container = a, a.__vue_app__ = l, Ja(u.component);
				}
			},
			onUnmount(e) {
				o.push(e);
			},
			unmount() {
				s && (fn(o, l._instance, 16), e(null, l._container), delete l._container.__vue_app__);
			},
			provide(e, t) {
				return i.provides[e] = t, l;
			},
			runWithContext(e) {
				let t = hi;
				hi = l;
				try {
					return e();
				} finally {
					hi = t;
				}
			}
		};
		return l;
	};
}
var hi = null;
function gi(e, t, r = n) {
	let i = Fa(), a = D(t), o = O(t), s = _i(e, a), c = tn((s, c) => {
		let l, u = n, d;
		return Bn(() => {
			let t = e[a];
			A(l, t) && (l = t, c());
		}), {
			get() {
				return s(), r.get ? r.get(l) : l;
			},
			set(e) {
				let s = r.set ? r.set(e) : e;
				if (!A(s, l) && !(u !== n && A(e, u))) return;
				let f = i.vnode.props, p = !!(f && (t in f || a in f || o in f) && (`onUpdate:${t}` in f || `onUpdate:${a}` in f || `onUpdate:${o}` in f));
				p || (l = e, c()), i.emit(`update:${t}`, s), A(e, u) && (A(e, s) && !A(s, d) || p && u !== n && !A(s, l)) && c(), u = e, d = s;
			}
		};
	});
	return c[Symbol.iterator] = () => {
		let e = 0;
		return { next() {
			return e < 2 ? {
				value: e++ ? s || n : c,
				done: !1
			} : { done: !0 };
		} };
	}, c;
}
var _i = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${D(t)}Modifiers`] || e[`${O(t)}Modifiers`];
function vi(e, t, ...r) {
	if (e.isUnmounted) return;
	let i = e.vnode.props || n, a = r, o = t.startsWith("update:"), s = o && _i(i, t.slice(7));
	s && (s.trim && (a = r.map((e) => _(e) ? e.trim() : e)), s.number && (a = a.map(ie)));
	let c, l = i[c = k(t)] || i[c = k(D(t))];
	!l && o && (l = i[c = k(O(t))]), l && fn(l, e, 6, a);
	let u = i[c + "Once"];
	if (u) {
		if (!e.emitted) e.emitted = {};
		else if (e.emitted[c]) return;
		e.emitted[c] = !0, fn(u, e, 6, a);
	}
}
var yi = /* @__PURE__ */ new WeakMap();
function bi(e, t, n = !1) {
	let r = n ? yi : t.emitsCache, i = r.get(e);
	if (i !== void 0) return i;
	let a = e.emits, o = {}, s = !1;
	if (!g(e)) {
		let r = (e) => {
			let n = bi(e, t, !0);
			n && (s = !0, c(o, n));
		};
		!n && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
	}
	return !a && !s ? (y(e) && r.set(e, null), null) : (f(a) ? a.forEach((e) => o[e] = null) : c(o, a), y(e) && r.set(e, o), o);
}
function xi(e, t) {
	return !e || !o(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), d(e, t[0].toLowerCase() + t.slice(1)) || d(e, O(t)) || d(e, t));
}
function Si(e) {
	let { type: t, vnode: n, proxy: r, withProxy: i, propsOptions: [a], slots: o, attrs: c, emit: l, render: u, renderCache: d, props: f, data: p, setupState: m, ctx: h, inheritAttrs: g } = e, _ = Nn(e), v, y;
	try {
		if (n.shapeFlag & 4) {
			let e = i || r, t = e;
			v = Ea(u.call(t, e, d, f, m, p, h)), y = c;
		} else {
			let e = t;
			v = Ea(e.length > 1 ? e(f, {
				attrs: c,
				slots: o,
				emit: l
			}) : e(f, null)), y = t.props ? c : Ci(c);
		}
	} catch (t) {
		ua.length = 0, pn(t, e, 1), v = xa(ca);
	}
	let b = v;
	if (y && g !== !1) {
		let e = Object.keys(y), { shapeFlag: t } = b;
		e.length && t & 7 && (a && e.some(s) && (y = wi(y, a)), b = wa(b, y, !1, !0));
	}
	return n.dirs && (b = wa(b, null, !1, !0), b.dirs = b.dirs ? b.dirs.concat(n.dirs) : n.dirs), n.transition && or(Kn(b.type) && ar(b) || b, n.transition), v = b, Nn(_), v;
}
var Ci = (e) => {
	let t;
	for (let n in e) (n === "class" || n === "style" || o(n)) && ((t ||= {})[n] = e[n]);
	return t;
}, wi = (e, t) => {
	let n = {};
	for (let r in e) (!s(r) || !(r.slice(9) in t)) && (n[r] = e[r]);
	return n;
};
function Ti(e, t, n) {
	let { props: r, children: i, component: a } = e, { props: o, children: s, patchFlag: c } = t, l = a.emitsOptions;
	if (t.dirs || t.transition) return !0;
	if (n && c >= 0) {
		if (c & 1024) return !0;
		if (c & 16) return r ? Ei(r, o, l) : !!o;
		if (c & 8) {
			let e = t.dynamicProps;
			for (let t = 0; t < e.length; t++) {
				let n = e[t];
				if (Di(o, r, n) && !xi(l, n)) return !0;
			}
		}
	} else return (i || s) && (!s || !s.$stable) ? !0 : r === o ? !1 : r ? !o || Ei(r, o, l) : !!o;
	return !1;
}
function Ei(e, t, n) {
	let r = Object.keys(t);
	if (r.length !== Object.keys(e).length) return !0;
	for (let i = 0; i < r.length; i++) {
		let a = r[i];
		if (Di(t, e, a) && !xi(n, a)) return !0;
	}
	return !1;
}
function Di(e, t, n) {
	let r = e[n], i = t[n];
	return n === "style" && y(r) && y(i) ? !be(r, i) : r !== i;
}
function Oi({ vnode: e, parent: t, suspense: n }, r) {
	for (; t;) {
		let n = t.subTree;
		if (n.suspense && n.suspense.activeBranch === e && (n.suspense.vnode.el = n.el = r, e = n), n === e) (e = t.vnode).el = r, t = t.parent;
		else break;
	}
	n && n.activeBranch === e && (n.vnode.el = r);
}
var ki = {}, Ai = () => Object.create(ki), ji = (e) => Object.getPrototypeOf(e) === ki;
function Mi(e, t, n, r = !1) {
	let i = {}, a = Ai();
	e.propsDefaults = /* @__PURE__ */ Object.create(null), Pi(e, t, i, a);
	for (let t in e.propsOptions[0]) t in i || (i[t] = void 0);
	e.props = n ? r ? i : /* @__PURE__ */ Lt(i) : e.type.props ? i : a, e.attrs = a;
}
function Ni(e, t, n, r) {
	let { props: i, attrs: a, vnode: { patchFlag: o } } = e, s = /* @__PURE__ */ Wt(i), [c] = e.propsOptions, l = !1;
	if ((r || o > 0) && !(o & 16)) {
		if (o & 8) {
			let n = e.vnode.dynamicProps;
			for (let r = 0; r < n.length; r++) {
				let o = n[r];
				if (xi(e.emitsOptions, o)) continue;
				let u = t[o];
				if (c) {
					if (d(a, o)) u !== a[o] && (a[o] = u, l = !0);
					else {
						let t = D(o);
						i[t] = Fi(c, s, t, u, e, !1);
					}
				} else u !== a[o] && (a[o] = u, l = !0);
			}
		}
	} else {
		Pi(e, t, i, a) && (l = !0);
		let r;
		for (let a in s) (!t || !d(t, a) && ((r = O(a)) === a || !d(t, r))) && (c ? n && (n[a] !== void 0 || n[r] !== void 0) && (i[a] = Fi(c, s, a, void 0, e, !0)) : delete i[a]);
		if (a !== s) for (let e in a) (!t || !d(t, e)) && (delete a[e], l = !0);
	}
	l && nt(e.attrs, "set", "");
}
function Pi(e, t, r, i) {
	let [a, o] = e.propsOptions, s = !1, c;
	if (t) for (let n in t) {
		if (E(n)) continue;
		let l = t[n], u;
		a && d(a, u = D(n)) ? !o || !o.includes(u) ? r[u] = l : (c ||= {})[u] = l : xi(e.emitsOptions, n) || (!(n in i) || l !== i[n]) && (i[n] = l, s = !0);
	}
	if (o) {
		let t = /* @__PURE__ */ Wt(r), i = c || n;
		for (let n = 0; n < o.length; n++) {
			let s = o[n];
			r[s] = Fi(a, t, s, i[s], e, !d(i, s));
		}
	}
	return s;
}
function Fi(e, t, n, r, i, a) {
	let o = e[n];
	if (o != null) {
		let e = d(o, "default");
		if (e && r === void 0) {
			let e = o.default;
			if (o.type !== Function && !o.skipFactory && g(e)) {
				let { propsDefaults: a } = i;
				if (n in a) r = a[n];
				else {
					let o = Ra(i);
					r = a[n] = e.call(null, t), o();
				}
			} else r = e;
			i.ce && i.ce._setProp(n, r);
		}
		o[0] && (a && !e ? r = !1 : o[1] && (r === "" || r === O(n)) && (r = !0));
	}
	return r;
}
var Ii = /* @__PURE__ */ new WeakMap();
function Li(e, t, i = !1) {
	let a = i ? Ii : t.propsCache, o = a.get(e);
	if (o) return o;
	let s = e.props, l = {}, u = [], p = !1;
	if (!g(e)) {
		let n = (e) => {
			p = !0;
			let [n, r] = Li(e, t, !0);
			c(l, n), r && u.push(...r);
		};
		!i && t.mixins.length && t.mixins.forEach(n), e.extends && n(e.extends), e.mixins && e.mixins.forEach(n);
	}
	if (!s && !p) return y(e) && a.set(e, r), r;
	if (f(s)) for (let e = 0; e < s.length; e++) {
		let t = D(s[e]);
		Ri(t) && (l[t] = n);
	}
	else if (s) for (let e in s) {
		let t = D(e);
		if (Ri(t)) {
			let n = s[e], r = l[t] = f(n) || g(n) ? { type: n } : c({}, n), i = r.type, a = !1, o = !0;
			if (f(i)) for (let e = 0; e < i.length; ++e) {
				let t = i[e], n = g(t) && t.name;
				if (n === "Boolean") {
					a = !0;
					break;
				}
				n === "String" && (o = !1);
			}
			else a = g(i) && i.name === "Boolean";
			r[0] = a, r[1] = o, (a || d(r, "default")) && u.push(t);
		}
	}
	let m = [l, u];
	return y(e) && a.set(e, m), m;
}
function Ri(e) {
	return e[0] !== "$" && !E(e);
}
var zi = (e) => e === "_" || e === "_ctx" || e === "$stable", Bi = (e) => f(e) ? e.map(Ea) : [Ea(e)], Vi = (e, t, n) => {
	if (t._n) return t;
	let r = Pn((...e) => Bi(t(...e)), n);
	return r._c = !1, r;
}, Hi = (e, t, n) => {
	let r = e._ctx;
	for (let n in e) {
		if (zi(n)) continue;
		let i = e[n];
		if (g(i)) t[n] = Vi(n, i, r);
		else if (i != null) {
			let e = Bi(i);
			t[n] = () => e;
		}
	}
}, Ui = (e, t) => {
	let n = Bi(t);
	e.slots.default = () => n;
}, Wi = (e, t, n) => {
	for (let r in t) (n || !zi(r)) && (e[r] = t[r]);
}, Gi = (e, t, n) => {
	let r = e.slots = Ai();
	if (e.vnode.shapeFlag & 32) {
		let e = t._;
		e ? (Wi(r, t, n), n && M(r, "_", e, !0)) : Hi(t, r);
	} else t && Ui(e, t);
}, Ki = (e, t, r) => {
	let { vnode: i, slots: a } = e, o = !0, s = n;
	if (i.shapeFlag & 32) {
		let e = t._;
		e ? r && e === 1 ? o = !1 : Wi(a, t, r) : (o = !t.$stable, Hi(t, a)), s = t;
	} else t && (Ui(e, t), s = { default: 1 });
	if (o) for (let e in a) !zi(e) && s[e] == null && delete a[e];
}, qi = aa;
function Ji(e) {
	return Yi(e);
}
function Yi(e, t) {
	let a = se();
	a.__VUE__ = !0;
	let { insert: o, remove: s, patchProp: c, createElement: l, createText: u, createComment: d, setText: f, setElementText: p, parentNode: m, nextSibling: h, setScopeId: g = i, insertStaticContent: _ } = e, v = (e, t, n, i = null, a = null, o = null, s = void 0, c = null, l = !!t.dynamicChildren) => {
		if (e === t) return;
		e && !va(e, t) && (i = he(e), ue(e, a, o, !0), e = null), t.patchFlag === -2 && (l = !1, t.dynamicChildren = null), t.dynamicChildren && e && e.dynamicChildren && e.dynamicChildren.hasOnce && (t.dynamicChildren === r && (t.dynamicChildren = []), t.dynamicChildren.hasOnce = !0);
		let { type: u, ref: d, shapeFlag: f } = t;
		switch (u) {
			case sa:
				y(e, t, n, i);
				break;
			case ca:
				b(e, t, n, i);
				break;
			case la:
				e ?? x(t, n, i, s);
				break;
			case oa:
				re(e, t, n, i, a, o, s, c, l);
				break;
			default: f & 1 ? w(e, t, n, i, a, o, s, c, l) : f & 6 ? k(e, t, n, i, a, o, s, c, l) : (f & 64 || f & 128) && u.process(e, t, n, i, a, o, s, c, l, ve);
		}
		d != null && a ? mr(d, e && e.ref, o, t || e, !t) : d == null && e && e.ref != null && mr(e.ref, null, o, e, !0);
	}, y = (e, t, n, r) => {
		if (e == null) o(t.el = u(t.children), n, r);
		else {
			let n = t.el = e.el;
			t.children !== e.children && f(n, t.children);
		}
	}, b = (e, t, n, r) => {
		e == null ? o(t.el = d(t.children || ""), n, r) : t.el = e.el;
	}, x = (e, t, n, r) => {
		[e.el, e.anchor] = _(e.children, t, n, r, e.el, e.anchor);
	}, S = ({ el: e, anchor: t }, n, r) => {
		let i;
		for (; e && e !== t;) i = h(e), o(e, n, r), e = i;
		o(t, n, r);
	}, C = ({ el: e, anchor: t }) => {
		let n;
		for (; e && e !== t;) n = h(e), s(e), e = n;
		s(t);
	}, w = (e, t, n, r, i, a, o, s, c) => {
		if (t.type === "svg" ? o = "svg" : t.type === "math" && (o = "mathml"), e == null) T(t, n, r, i, a, o, s, c);
		else {
			let n = e.el && e.el._isVueCE ? e.el : null;
			try {
				n && n._beginPatch(), D(e, t, i, a, o, s, c);
			} finally {
				n && n._endPatch();
			}
		}
	}, T = (e, t, n, r, i, a, s, u) => {
		let d, f, { props: m, shapeFlag: h, transition: g, dirs: _ } = e;
		if (d = e.el = l(e.type, a, m && m.is, m), h & 8 ? p(d, e.children) : h & 16 && te(e.children, d, null, r, i, Xi(e, a), s, u), _ && Fn(e, null, r, "created"), ee(d, e, e.scopeId, s, r), m) {
			for (let e in m) e !== "value" && !E(e) && c(d, e, null, m[e], a, r);
			"value" in m && c(d, "value", null, m.value, a), (f = m.onVnodeBeforeMount) && Aa(f, r, e);
		}
		_ && Fn(e, null, r, "beforeMount");
		let v = Qi(i, g);
		v && g.beforeEnter(d), o(d, t, n), ((f = m && m.onVnodeMounted) || v || _) && qi(() => {
			try {
				f && Aa(f, r, e), v && g.enter(d), _ && Fn(e, null, r, "mounted");
			} finally {}
		}, i);
	}, ee = (e, t, n, r, i) => {
		if (n && g(e, n), r) for (let t = 0; t < r.length; t++) g(e, r[t]);
		if (i) {
			let n = i.subTree;
			if (t === n || ia(n.type) && (n.ssContent === t || n.ssFallback === t)) {
				let t = i.vnode;
				ee(e, t, t.scopeId, t.slotScopeIds, i.parent);
			}
		}
	}, te = (e, t, n, r, i, a, o, s, c = 0) => {
		for (let l = c; l < e.length; l++) {
			let c = e[l] = s ? Da(e[l]) : Ea(e[l]);
			v(null, c, t, n, r, i, a, o, s);
		}
	}, D = (e, t, r, i, a, o, s) => {
		let l = t.el = e.el, { patchFlag: u, dynamicChildren: d, dirs: f } = t;
		u |= e.patchFlag & 16;
		let m = e.props || n, h = t.props || n, g;
		if (r && Zi(r, !1), (g = h.onVnodeBeforeUpdate) && Aa(g, r, t, e), f && Fn(t, e, r, "beforeUpdate"), r && Zi(r, !0), d && (!e.dynamicChildren || e.dynamicChildren.length !== d.length) && (u = 0, s = !1, d = null), (m.innerHTML && h.innerHTML == null || m.textContent && h.textContent == null) && p(l, ""), d ? ne(e.dynamicChildren, d, l, r, i, Xi(t, a), o) : s || oe(e, t, l, null, r, i, Xi(t, a), o, !1), u > 0) {
			if (u & 16) O(l, m, h, r, a);
			else if (u & 2 && m.class !== h.class && c(l, "class", null, h.class, a), u & 4 && c(l, "style", m.style, h.style, a), u & 8) {
				let e = t.dynamicProps;
				for (let t = 0; t < e.length; t++) {
					let n = e[t], i = m[n], o = h[n];
					(o !== i || n === "value") && c(l, n, i, o, a, r);
				}
			}
			u & 1 && e.children !== t.children && p(l, t.children);
		} else !s && d == null && O(l, m, h, r, a);
		((g = h.onVnodeUpdated) || f) && qi(() => {
			g && Aa(g, r, t, e), f && Fn(t, e, r, "updated");
		}, i);
	}, ne = (e, t, n, r, i, a, o) => {
		for (let s = 0; s < t.length; s++) {
			let c = e[s], l = t[s], u = c.el && (c.type === oa || !va(c, l) || c.shapeFlag & 198) ? m(c.el) : n;
			v(c, l, u, null, r, i, a, o, !0);
		}
	}, O = (e, t, r, i, a) => {
		if (t !== r) {
			if (t !== n) for (let n in t) !E(n) && !(n in r) && c(e, n, t[n], null, a, i);
			for (let n in r) {
				if (E(n)) continue;
				let o = r[n], s = t[n];
				o !== s && n !== "value" && c(e, n, s, o, a, i);
			}
			"value" in r && c(e, "value", t.value, r.value, a);
		}
	}, re = (e, t, n, r, i, a, s, c, l) => {
		let d = t.el = e ? e.el : u(""), f = t.anchor = e ? e.anchor : u(""), { patchFlag: p, dynamicChildren: m, slotScopeIds: h } = t;
		h && (c = c ? c.concat(h) : h), e == null ? (o(d, n, r), o(f, n, r), te(t.children || [], n, f, i, a, s, c, l)) : p > 0 && p & 64 && m && e.dynamicChildren && e.dynamicChildren.length === m.length ? (ne(e.dynamicChildren, m, n, i, a, s, c), (t.key != null || i && t === i.subTree) && $i(e, t, !0)) : oe(e, t, n, f, i, a, s, c, l);
	}, k = (e, t, n, r, i, a, o, s, c) => {
		t.slotScopeIds = s, e == null ? t.shapeFlag & 512 ? i.ctx.activate(t, n, r, o, c) : A(t, n, r, i, a, o, c) : M(e, t, c);
	}, A = (e, t, n, r, i, a, o) => {
		let s = e.component = Na(e, r, i);
		if (_r(e) && (s.ctx.renderer = ve), Ha(s, !1, o), s.asyncDep) {
			if (i && i.registerDep(s, ie, o), !e.el) {
				let r = s.subTree = xa(ca);
				b(null, r, t, n), e.placeholder = r.el;
			}
		} else ie(s, e, t, n, i, a, o);
	}, M = (e, t, n) => {
		let r = t.component = e.component;
		if (Ti(e, t, n)) {
			if (r.asyncDep && !r.asyncResolved) {
				t.el = e.el, ae(r, t, n);
				return;
			}
			r.next = t, r.update();
		} else t.el = e.el, r.vnode = t;
	}, ie = (e, t, n, r, i, a, o) => {
		let s = () => {
			if (e.isMounted) {
				let { next: t, bu: n, u: r, parent: s, vnode: c } = e;
				{
					let n = ta(e);
					if (n) {
						t && (t.el = c.el, ae(e, t, o)), n.asyncDep.then(() => {
							qi(() => {
								e.isUnmounted || l();
							}, i);
						});
						return;
					}
				}
				let u = t, d;
				Zi(e, !1), t ? (t.el = c.el, ae(e, t, o)) : t = c, n && j(n), (d = t.props && t.props.onVnodeBeforeUpdate) && Aa(d, s, t, c), Zi(e, !0);
				let f = Si(e), p = e.subTree;
				e.subTree = f, v(p, f, m(p.el), he(p), e, i, a), t.el = f.el, u === null && Oi(e, f.el), r && qi(r, i), (d = t.props && t.props.onVnodeUpdated) && qi(() => Aa(d, s, t, c), i);
			} else {
				let o, { el: s, props: c } = t, { bm: l, m: u, parent: d, root: f, type: p } = e, m = gr(t);
				if (Zi(e, !1), l && j(l), !m && (o = c && c.onVnodeBeforeMount) && Aa(o, d, t), Zi(e, !0), s && be) {
					let t = () => {
						e.subTree = Si(e), be(s, e.subTree, e, i, null);
					};
					m && p.__asyncHydrate ? p.__asyncHydrate(s, e, t) : t();
				} else {
					f.ce && f.ce._hasShadowRoot() && f.ce._injectChildStyle(p, e.parent ? e.parent.type : void 0);
					let o = e.subTree = Si(e);
					v(null, o, n, r, e, i, a), t.el = o.el;
				}
				if (u && qi(u, i), !m && (o = c && c.onVnodeMounted)) {
					let e = t;
					qi(() => Aa(o, d, e), i);
				}
				(t.shapeFlag & 256 || d && gr(d.vnode) && d.vnode.shapeFlag & 256) && e.a && qi(e.a, i), e.isMounted = !0, t = n = r = null;
			}
		};
		e.scope.on();
		let c = e.effect = new ke(s);
		e.scope.off();
		let l = e.update = c.run.bind(c), u = e.job = c.runIfDirty.bind(c);
		u.i = e, u.id = e.uid, c.scheduler = () => wn(u), Zi(e, !0), l();
	}, ae = (e, t, n) => {
		t.component = e;
		let r = e.vnode.props;
		e.vnode = t, e.next = null, Ni(e, t.props, r, n), Ki(e, t.children, n), We(), Dn(e), Ge();
	}, oe = (e, t, n, r, i, a, o, s, c = !1) => {
		let l = e && e.children, u = e ? e.shapeFlag : 0, d = t.children, { patchFlag: f, shapeFlag: m } = t;
		if (f > 0) {
			if (f & 128) {
				ce(l, d, n, r, i, a, o, s, c);
				return;
			}
			if (f & 256) {
				N(l, d, n, r, i, a, o, s, c);
				return;
			}
		}
		m & 8 ? (u & 16 && me(l, i, a), d !== l && p(n, d)) : u & 16 ? m & 16 ? ce(l, d, n, r, i, a, o, s, c) : me(l, i, a, !0) : (u & 8 && p(n, ""), m & 16 && te(d, n, r, i, a, o, s, c));
	}, N = (e, t, n, i, a, o, s, c, l) => {
		e ||= r, t ||= r;
		let u = e.length, d = t.length, f = Math.min(u, d), p = 0;
		for (; p < f; p++) {
			let r = t[p] = l ? Da(t[p]) : Ea(t[p]);
			v(e[p], r, n, null, a, o, s, c, l);
		}
		u > d ? me(e, a, o, !0, !1, f) : te(t, n, i, a, o, s, c, l, f);
	}, ce = (e, t, n, i, a, o, s, c, l) => {
		let u = 0, d = t.length, f = e.length - 1, p = d - 1;
		for (; u <= f && u <= p;) {
			let r = e[u], i = t[u] = l ? Da(t[u]) : Ea(t[u]);
			if (va(r, i)) v(r, i, n, null, a, o, s, c, l);
			else break;
			u++;
		}
		for (; u <= f && u <= p;) {
			let r = e[f], i = t[p] = l ? Da(t[p]) : Ea(t[p]);
			if (va(r, i)) v(r, i, n, null, a, o, s, c, l);
			else break;
			f--, p--;
		}
		if (u > f) {
			if (u <= p) {
				let e = p + 1, r = e < d ? t[e].el : i;
				for (; u <= p;) v(null, t[u] = l ? Da(t[u]) : Ea(t[u]), n, r, a, o, s, c, l), u++;
			}
		} else if (u > p) for (; u <= f;) ue(e[u], a, o, !0), u++;
		else {
			let m = u, h = u, g = /* @__PURE__ */ new Map();
			for (u = h; u <= p; u++) {
				let e = t[u] = l ? Da(t[u]) : Ea(t[u]);
				e.key != null && g.set(e.key, u);
			}
			let _, y = 0, b = p - h + 1, x = !1, S = 0, C = Array(b);
			for (u = 0; u < b; u++) C[u] = 0;
			for (u = m; u <= f; u++) {
				let r = e[u];
				if (y >= b) {
					ue(r, a, o, !0);
					continue;
				}
				let i;
				if (r.key != null) i = g.get(r.key);
				else for (_ = h; _ <= p; _++) if (C[_ - h] === 0 && va(r, t[_])) {
					i = _;
					break;
				}
				i === void 0 ? ue(r, a, o, !0) : (C[i - h] = u + 1, i >= S ? S = i : x = !0, v(r, t[i], n, null, a, o, s, c, l), y++);
			}
			let w = x ? ea(C) : r;
			for (_ = w.length - 1, u = b - 1; u >= 0; u--) {
				let e = h + u, r = t[e], f = t[e + 1], p = e + 1 < d ? f.el || ra(f) : i;
				C[u] === 0 ? v(null, r, n, p, a, o, s, c, l) : x && (_ < 0 || u !== w[_] ? le(r, n, p, 2) : _--);
			}
		}
	}, le = (e, t, n, r, i = null) => {
		let { el: a, type: c, transition: l, children: u, shapeFlag: d } = e;
		if (d & 6) le(e.component.subTree, t, n, r);
		else if (d & 128) e.suspense.move(t, n, r);
		else if (d & 64) c.move(e, t, n, ve);
		else if (c === oa) {
			o(a, t, n);
			for (let e = 0; e < u.length; e++) le(u[e], t, n, r);
			o(e.anchor, t, n);
		} else if (c === la) S(e, t, n);
		else if (r !== 2 && d & 1 && l) {
			if (r === 0) l.persisted && !a[qn] ? o(a, t, n) : (l.beforeEnter(a), o(a, t, n), qi(() => l.enter(a), i));
			else {
				let { leave: r, delayLeave: i, afterLeave: c } = l, u = () => {
					e.ctx.isUnmounted ? s(a) : o(a, t, n);
				}, d = () => {
					let e = a._isLeaving || !!a[qn];
					a._isLeaving && a[qn](!0), l.persisted && !e ? u() : r(a, () => {
						u(), c && c();
					});
				};
				i ? i(a, u, d) : d();
			}
		} else o(a, t, n);
	}, ue = (e, t, n, r = !1, i = !1) => {
		let { type: a, props: o, ref: s, children: c, dynamicChildren: l, shapeFlag: u, patchFlag: d, dirs: f, cacheIndex: p, memo: m } = e;
		if ((d === -2 || l && l.hasOnce) && (i = !1), s != null && (We(), mr(s, null, n, e, !0), Ge()), p != null && (!e.ctx || e.ctx === t) && (t.renderCache[p] = void 0), u & 256) {
			t.ctx.deactivate(e);
			return;
		}
		let h = u & 1 && f, g = !gr(e), _;
		if (g && (_ = o && o.onVnodeBeforeUnmount) && Aa(_, t, e), u & 6) pe(e.component, n, r);
		else {
			if (u & 128) {
				e.suspense.unmount(n, r);
				return;
			}
			h && Fn(e, null, t, "beforeUnmount"), u & 64 ? e.type.remove(e, t, n, ve, r) : l && !l.hasOnce && (a !== oa || d > 0 && d & 64) ? me(l, t, n, !1, !0) : (a === oa && d & 384 || !i && u & 16) && me(c, t, n), r && de(e);
		}
		let v = m != null && p == null;
		(g && (_ = o && o.onVnodeUnmounted) || h || v) && qi(() => {
			_ && Aa(_, t, e), h && Fn(e, null, t, "unmounted"), v && (e.el = null);
		}, n);
	}, de = (e) => {
		let { type: t, el: n, anchor: r, transition: i } = e;
		if (t === oa) {
			fe(n, r);
			return;
		}
		if (t === la) {
			C(e), i && !i.persisted && i.afterLeave && i.afterLeave();
			return;
		}
		let a = () => {
			s(n), i && !i.persisted && i.afterLeave && i.afterLeave();
		};
		if (e.shapeFlag & 1 && i && !i.persisted) {
			let { leave: t, delayLeave: r } = i, o = () => t(n, a);
			r ? r(e.el, a, o) : o();
		} else a();
	}, fe = (e, t) => {
		let n;
		for (; e !== t;) n = h(e), s(e), e = n;
		s(t);
	}, pe = (e, t, n) => {
		let { bum: r, scope: i, job: a, subTree: o, um: s, m: c, a: l } = e;
		na(c), na(l), r && j(r), i.stop(), a ? (a.flags |= 8, ue(o, e, t, n)) : e.vnode.el && o && (o.transition = e.vnode.transition, ue(o, e, t, n)), s && qi(s, t), qi(() => {
			e.isUnmounted = !0;
		}, t);
	}, me = (e, t, n, r = !1, i = !1, a = 0) => {
		for (let o = a; o < e.length; o++) ue(e[o], t, n, r, i);
	}, he = (e) => {
		if (e.shapeFlag & 6) return he(e.component.subTree);
		if (e.shapeFlag & 128) return e.suspense.next();
		let t = h(e.anchor || e.el), n = t && t[Gn];
		return n ? h(n) : t;
	}, ge = !1, _e = (e, t, n) => {
		let r;
		e == null ? t._vnode && (ue(t._vnode, null, null, !0), r = t._vnode.component) : v(t._vnode || null, e, t, null, null, null, n), t._vnode = e, ge ||= (ge = !0, Dn(r), On(), !1);
	}, ve = {
		p: v,
		um: ue,
		m: le,
		r: de,
		mt: A,
		mc: te,
		pc: oe,
		pbc: ne,
		n: he,
		o: e
	}, ye, be;
	return t && ([ye, be] = t(ve)), {
		render: _e,
		hydrate: ye,
		createApp: mi(_e, ye)
	};
}
function Xi({ type: e, props: t }, n) {
	return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function Zi({ effect: e, job: t }, n) {
	n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function Qi(e, t) {
	return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function $i(e, t, n = !1) {
	let r = e.children, i = t.children;
	if (f(r) && f(i)) for (let e = 0; e < r.length; e++) {
		let t = r[e], a = i[e];
		a.shapeFlag & 1 && !a.dynamicChildren && ((a.patchFlag <= 0 || a.patchFlag === 32) && (a = i[e] = Da(i[e]), a.el = t.el), !n && a.patchFlag !== -2 && $i(t, a)), a.type === sa && (a.patchFlag === -1 && (a = i[e] = Da(a)), a.el = t.el), a.type === ca && !a.el && (a.el = t.el);
	}
}
function ea(e) {
	let t = e.slice(), n = [0], r, i, a, o, s, c = e.length;
	for (r = 0; r < c; r++) {
		let c = e[r];
		if (c !== 0) {
			if (i = n[n.length - 1], e[i] < c) {
				t[r] = i, n.push(r);
				continue;
			}
			for (a = 0, o = n.length - 1; a < o;) s = a + o >> 1, e[n[s]] < c ? a = s + 1 : o = s;
			c < e[n[a]] && (a > 0 && (t[r] = n[a - 1]), n[a] = r);
		}
	}
	for (a = n.length, o = n[a - 1]; a-- > 0;) n[a] = o, o = t[o];
	return n;
}
function ta(e) {
	let t = e.subTree.component;
	if (t) return t.asyncDep && !t.asyncResolved ? t : ta(t);
}
function na(e) {
	if (e) for (let t = 0; t < e.length; t++) e[t].flags |= 8;
}
function ra(e) {
	if (e.placeholder) return e.placeholder;
	let t = e.component;
	return t ? ra(t.subTree) : null;
}
var ia = (e) => e.__isSuspense;
function aa(e, t) {
	t && t.pendingBranch ? f(e) ? t.effects.push(...e) : t.effects.push(e) : En(e);
}
var oa = /* @__PURE__ */ Symbol.for("v-fgt"), sa = /* @__PURE__ */ Symbol.for("v-txt"), ca = /* @__PURE__ */ Symbol.for("v-cmt"), la = /* @__PURE__ */ Symbol.for("v-stc"), ua = [], da = null;
function L(e = !1) {
	ua.push(da = e ? null : []);
}
function fa() {
	ua.pop(), da = ua[ua.length - 1] || null;
}
var pa = 1;
function ma(e, t = !1) {
	pa += e, e < 0 && da && t && (da.hasOnce = !0);
}
function ha(e) {
	return e.dynamicChildren = pa > 0 ? da || r : null, fa(), pa > 0 && da && da.push(e), e;
}
function R(e, t, n, r, i, a) {
	return ha(z(e, t, n, r, i, a, !0));
}
function ga(e, t, n, r, i) {
	return ha(xa(e, t, n, r, i, !0));
}
function _a(e) {
	return e ? e.__v_isVNode === !0 : !1;
}
function va(e, t) {
	return e.type === t.type && e.key === t.key;
}
var ya = ({ key: e }) => e ?? null, ba = ({ ref: e, ref_key: t, ref_for: n }) => (typeof e == "number" && (e = "" + e), e == null ? null : _(e) || /* @__PURE__ */ Jt(e) || g(e) ? {
	i: jn,
	r: e,
	k: t,
	f: !!n
} : e);
function z(e, t = null, n = null, r = 0, i = null, a = e === oa ? 0 : 1, o = !1, s = !1) {
	let c = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e,
		props: t,
		key: t && ya(t),
		ref: t && ba(t),
		scopeId: Mn,
		slotScopeIds: null,
		children: n,
		component: null,
		suspense: null,
		ssContent: null,
		ssFallback: null,
		dirs: null,
		transition: null,
		el: null,
		anchor: null,
		target: null,
		targetStart: null,
		targetAnchor: null,
		staticCount: 0,
		shapeFlag: a,
		patchFlag: r,
		dynamicProps: i,
		dynamicChildren: null,
		appContext: null,
		ctx: jn
	};
	return s ? (Oa(c, n), a & 128 && e.normalize(c)) : n && (c.shapeFlag |= _(n) ? 8 : 16), pa > 0 && !o && da && (c.patchFlag > 0 || a & 6) && c.patchFlag !== 32 && da.push(c), c;
}
var xa = Sa;
function Sa(e, t = null, n = null, r = 0, i = null, a = !1) {
	if ((!e || e === Ir) && (e = ca), _a(e)) {
		let r = wa(e, t, !0);
		return n && Oa(r, n), pa > 0 && !a && da && (r.shapeFlag & 6 ? da[da.indexOf(e)] = r : da.push(r)), r.patchFlag = -2, r;
	}
	if (Xa(e) && (e = e.__vccOpts), t) {
		t = Ca(t);
		let { class: e, style: n } = t;
		e && !_(e) && (t.class = fe(e)), y(n) && (/* @__PURE__ */ Ut(n) && !f(n) && (n = c({}, n)), t.style = N(n));
	}
	let o = _(e) ? 1 : ia(e) ? 128 : Kn(e) ? 64 : y(e) ? 4 : g(e) ? 2 : 0;
	return z(e, t, n, r, i, o, a, !0);
}
function Ca(e) {
	return e ? /* @__PURE__ */ Ut(e) || ji(e) ? c({}, e) : e : null;
}
function wa(e, t, n = !1, r = !1) {
	let { props: i, ref: a, patchFlag: o, children: s, transition: c } = e, l = t ? ka(i || {}, t) : i, u = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e.type,
		props: l,
		key: l && ya(l),
		ref: t && t.ref ? n && a ? f(a) ? a.concat(ba(t)) : [a, ba(t)] : ba(t) : a,
		scopeId: e.scopeId,
		slotScopeIds: e.slotScopeIds,
		children: s,
		target: e.target,
		targetStart: e.targetStart,
		targetAnchor: e.targetAnchor,
		staticCount: e.staticCount,
		shapeFlag: e.shapeFlag,
		patchFlag: t && e.type !== oa ? o === -1 ? 16 : o | 16 : o,
		dynamicProps: e.dynamicProps,
		dynamicChildren: e.dynamicChildren,
		appContext: e.appContext,
		dirs: e.dirs,
		transition: c,
		component: e.component,
		suspense: e.suspense,
		ssContent: e.ssContent && wa(e.ssContent),
		ssFallback: e.ssFallback && wa(e.ssFallback),
		placeholder: e.placeholder,
		el: e.el,
		anchor: e.anchor,
		ctx: e.ctx,
		ce: e.ce,
		cacheIndex: e.cacheIndex
	};
	return c && r && or(u, c.clone(u)), u;
}
function Ta(e = " ", t = 0) {
	return xa(sa, null, e, t);
}
function B(e = "", t = !1) {
	return t ? (L(), ga(ca, null, e)) : xa(ca, null, e);
}
function Ea(e) {
	return e == null || typeof e == "boolean" ? xa(ca) : f(e) ? xa(oa, null, e.slice()) : _a(e) ? Da(e) : xa(sa, null, String(e));
}
function Da(e) {
	return e.el === null && e.patchFlag !== -1 || e.memo ? e : wa(e);
}
function Oa(e, t) {
	let n = 0, { shapeFlag: r } = e;
	if (t == null) t = null;
	else if (f(t)) n = 16;
	else if (typeof t == "object") {
		if (r & 65) {
			let n = t.default;
			n && (n._c && (n._d = !1), Oa(e, n()), n._c && (n._d = !0));
			return;
		}
		{
			n = 32;
			let r = t._;
			!r && !ji(t) ? t._ctx = jn : r === 3 && jn && (jn.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
		}
	} else if (g(t)) {
		if (r & 65) {
			Oa(e, { default: t });
			return;
		}
		t = {
			default: t,
			_ctx: jn
		}, n = 32;
	} else t = String(t), r & 64 ? (n = 16, t = [Ta(t)]) : n = 8;
	e.children = t, e.shapeFlag |= n;
}
function ka(...e) {
	let t = {};
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		for (let e in r) if (e === "class") t.class !== r.class && (t.class = fe([t.class, r.class]));
		else if (e === "style") t.style = N([t.style, r.style]);
		else if (o(e)) {
			let n = t[e], i = r[e];
			i && n !== i && !(f(n) && n.includes(i)) ? t[e] = n ? [].concat(n, i) : i : i == null && n == null && !s(e) && (t[e] = i);
		} else e !== "" && (t[e] = r[e]);
	}
	return t;
}
function Aa(e, t, n, r = null) {
	fn(e, t, 7, [n, r]);
}
var ja = fi(), Ma = 0;
function Na(e, t, r) {
	let i = e.type, a = (t ? t.appContext : e.appContext) || ja, o = {
		uid: Ma++,
		vnode: e,
		type: i,
		parent: t,
		appContext: a,
		root: null,
		next: null,
		subTree: null,
		effect: null,
		update: null,
		job: null,
		scope: new Te(!0),
		render: null,
		proxy: null,
		exposed: null,
		exposeProxy: null,
		withProxy: null,
		provides: t ? t.provides : Object.create(a.provides),
		ids: t ? t.ids : [
			"",
			0,
			0
		],
		accessCache: null,
		renderCache: [],
		components: null,
		directives: null,
		propsOptions: Li(i, a),
		emitsOptions: bi(i, a),
		emit: null,
		emitted: null,
		propsDefaults: n,
		inheritAttrs: i.inheritAttrs,
		ctx: n,
		data: n,
		props: n,
		attrs: n,
		slots: n,
		refs: n,
		setupState: n,
		setupContext: null,
		suspense: r,
		suspenseId: r ? r.pendingId : 0,
		asyncDep: null,
		asyncResolved: !1,
		isMounted: !1,
		isUnmounted: !1,
		isDeactivated: !1,
		bc: null,
		c: null,
		bm: null,
		m: null,
		bu: null,
		u: null,
		um: null,
		bum: null,
		da: null,
		a: null,
		rtg: null,
		rtc: null,
		ec: null,
		sp: null
	};
	return o.ctx = { _: o }, o.root = t ? t.root : o, o.emit = vi.bind(null, o), e.ce && e.ce(o), o;
}
var Pa = null, Fa = () => Pa || jn, Ia, La;
{
	let e = se(), t = (t, n) => {
		let r;
		return (r = e[t]) || (r = e[t] = []), r.push(n), (e) => {
			r.length > 1 ? r.forEach((t) => t(e)) : r[0](e);
		};
	};
	Ia = t("__VUE_INSTANCE_SETTERS__", (e) => Pa = e), La = t("__VUE_SSR_SETTERS__", (e) => Va = e);
}
var Ra = (e) => {
	let t = Pa;
	return Ia(e), e.scope.on(), () => {
		e.scope.off(), Ia(t);
	};
}, za = () => {
	Pa && Pa.scope.off(), Ia(null);
};
function Ba(e) {
	return e.vnode.shapeFlag & 4;
}
var Va = !1;
function Ha(e, t = !1, n = !1) {
	t && La(t);
	let { props: r, children: i } = e.vnode, a = Ba(e);
	Mi(e, r, a, t), Gi(e, i, n || t);
	let o = a ? Ua(e, t) : void 0;
	return t && La(!1), o;
}
function Ua(e, t) {
	let n = e.type;
	e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, Gr);
	let { setup: r } = n;
	if (r) {
		We();
		let n = e.setupContext = r.length > 1 ? qa(e) : null, i = Ra(e), a = dn(r, e, 0, [e.props, n]), o = b(a);
		if (Ge(), i(), (o || e.sp) && !gr(e) && ur(e), o) {
			if (a.then(za, za), t) return a.then((n) => {
				La(!0);
				try {
					Wa(e, n, t);
				} finally {
					La(!1);
				}
			}).catch((t) => {
				pn(t, e, 0);
			});
			e.asyncDep = a;
		} else Wa(e, a, t);
	} else Ga(e, t);
}
function Wa(e, t, n) {
	g(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : y(t) && (e.setupState = $t(t)), Ga(e, n);
}
function Ga(e, t, n) {
	let r = e.type;
	e.render ||= r.render || i;
	{
		let t = Ra(e);
		We();
		try {
			Qr(e);
		} finally {
			Ge(), t();
		}
	}
}
var Ka = { get(e, t) {
	return tt(e, "get", ""), e[t];
} };
function qa(e) {
	return {
		attrs: new Proxy(e.attrs, Ka),
		slots: e.slots,
		emit: e.emit,
		expose: (t) => {
			e.exposed = t || {};
		}
	};
}
function Ja(e) {
	return e.exposed ? e.exposeProxy ||= new Proxy($t(Gt(e.exposed)), {
		get(t, n) {
			if (n in t) return t[n];
			if (n in Ur) return Ur[n](e);
		},
		has(e, t) {
			return t in e || t in Ur;
		}
	}) : e.proxy;
}
function Ya(e, t = !0) {
	return g(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function Xa(e) {
	return g(e) && "__vccOpts" in e;
}
var V = (e, t) => /* @__PURE__ */ rn(e, t, Va);
function Za(e, t, n) {
	try {
		ma(-1);
		let r = arguments.length;
		return r === 2 ? y(t) && !f(t) ? _a(t) ? xa(e, null, [t]) : xa(e, t) : xa(e, null, t) : (r > 3 ? n = Array.prototype.slice.call(arguments, 2) : r === 3 && _a(n) && (n = [n]), xa(e, t, n));
	} finally {
		ma(1);
	}
}
var Qa = "3.5.43", $a = void 0, eo = typeof window < "u" && window.trustedTypes;
if (eo) try {
	$a = /* @__PURE__ */ eo.createPolicy("vue", { createHTML: (e) => e });
} catch {}
var to = $a ? (e) => $a.createHTML(e) : (e) => e, no = "http://www.w3.org/2000/svg", ro = "http://www.w3.org/1998/Math/MathML", io = typeof document < "u" ? document : null, ao = io && /* @__PURE__ */ io.createElement("template"), oo = {
	insert: (e, t, n) => {
		t.insertBefore(e, n || null);
	},
	remove: (e) => {
		let t = e.parentNode;
		t && t.removeChild(e);
	},
	createElement: (e, t, n, r) => {
		let i = t === "svg" ? io.createElementNS(no, e) : t === "mathml" ? io.createElementNS(ro, e) : n ? io.createElement(e, { is: n }) : io.createElement(e);
		return e === "select" && r && r.multiple != null && i.setAttribute("multiple", r.multiple), i;
	},
	createText: (e) => io.createTextNode(e),
	createComment: (e) => io.createComment(e),
	setText: (e, t) => {
		e.nodeValue = t;
	},
	setElementText: (e, t) => {
		e.textContent = t;
	},
	parentNode: (e) => e.parentNode,
	nextSibling: (e) => e.nextSibling,
	querySelector: (e) => io.querySelector(e),
	setScopeId(e, t) {
		e.setAttribute(t, "");
	},
	insertStaticContent(e, t, n, r, i, a) {
		let o = n ? n.previousSibling : t.lastChild;
		if (i && (i === a || i.nextSibling)) for (; t.insertBefore(i.cloneNode(!0), n), i !== a && (i = i.nextSibling););
		else {
			ao.innerHTML = to(r === "svg" ? `<svg>${e}</svg>` : r === "mathml" ? `<math>${e}</math>` : e);
			let i = ao.content;
			if (r === "svg" || r === "mathml") {
				let e = i.firstChild;
				for (; e.firstChild;) i.appendChild(e.firstChild);
				i.removeChild(e);
			}
			t.insertBefore(i, n);
		}
		return [o ? o.nextSibling : t.firstChild, n ? n.previousSibling : t.lastChild];
	}
}, so = "transition", co = "animation", lo = /* @__PURE__ */ Symbol("_vtc"), uo = {
	name: String,
	type: String,
	css: {
		type: Boolean,
		default: !0
	},
	duration: [
		String,
		Number,
		Object
	],
	enterFromClass: String,
	enterActiveClass: String,
	enterToClass: String,
	appearFromClass: String,
	appearActiveClass: String,
	appearToClass: String,
	leaveFromClass: String,
	leaveActiveClass: String,
	leaveToClass: String
}, fo = /* @__PURE__ */ c({}, Zn, uo), po = /* @__PURE__ */ ((e) => (e.displayName = "Transition", e.props = fo, e))((e, { slots: t }) => Za(tr, go(e), t)), mo = (e, t = []) => {
	f(e) ? e.forEach((e) => e(...t)) : e && e(...t);
}, ho = (e) => e ? f(e) ? e.some((e) => e.length > 1) : e.length > 1 : !1;
function go(e) {
	let t = {};
	for (let n in e) n in uo || (t[n] = e[n]);
	if (e.css === !1) return t;
	let { name: n = "v", type: r, duration: i, enterFromClass: a = `${n}-enter-from`, enterActiveClass: o = `${n}-enter-active`, enterToClass: s = `${n}-enter-to`, appearFromClass: l = a, appearActiveClass: u = o, appearToClass: d = s, leaveFromClass: f = `${n}-leave-from`, leaveActiveClass: p = `${n}-leave-active`, leaveToClass: m = `${n}-leave-to` } = e, h = _o(i), g = h && h[0], _ = h && h[1], { onBeforeEnter: v, onEnter: y, onEnterCancelled: b, onLeave: x, onLeaveCancelled: S, onBeforeAppear: C = v, onAppear: w = y, onAppearCancelled: T = b } = t, E = (e, t, n, r) => {
		e._enterCancelled = r, bo(e, t ? d : s), bo(e, t ? u : o), n && n();
	}, ee = (e, t) => {
		e._isLeaving = !1, bo(e, f), bo(e, m), bo(e, p), t && t();
	}, te = (e) => (t, n) => {
		let i = e ? w : y, o = () => E(t, e, n);
		mo(i, [t, o]), xo(() => {
			bo(t, e ? l : a), yo(t, e ? d : s), ho(i) || Co(t, r, g, o);
		});
	};
	return c(t, {
		onBeforeEnter(e) {
			mo(v, [e]), yo(e, a), yo(e, o);
		},
		onBeforeAppear(e) {
			mo(C, [e]), yo(e, l), yo(e, u);
		},
		onEnter: te(!1),
		onAppear: te(!0),
		onLeave(e, t) {
			e._isLeaving = !0;
			let n = () => ee(e, t);
			yo(e, f), e._enterCancelled ? (yo(e, p), Do(e)) : (Do(e), yo(e, p)), xo(() => {
				e._isLeaving && (bo(e, f), yo(e, m), ho(x) || Co(e, r, _, n));
			}), mo(x, [e, n]);
		},
		onEnterCancelled(e) {
			E(e, !1, void 0, !0), mo(b, [e]);
		},
		onAppearCancelled(e) {
			E(e, !0, void 0, !0), mo(T, [e]);
		},
		onLeaveCancelled(e) {
			ee(e), mo(S, [e]);
		}
	});
}
function _o(e) {
	if (e == null) return null;
	if (y(e)) return [vo(e.enter), vo(e.leave)];
	{
		let t = vo(e);
		return [t, t];
	}
}
function vo(e) {
	return ae(e);
}
function yo(e, t) {
	t.split(/\s+/).forEach((t) => t && e.classList.add(t)), (e[lo] || (e[lo] = /* @__PURE__ */ new Set())).add(t);
}
function bo(e, t) {
	t.split(/\s+/).forEach((t) => t && e.classList.remove(t));
	let n = e[lo];
	n && (n.delete(t), n.size || (e[lo] = void 0));
}
function xo(e) {
	requestAnimationFrame(() => {
		requestAnimationFrame(e);
	});
}
var So = 0;
function Co(e, t, n, r) {
	let i = e._endId = ++So, a = () => {
		i === e._endId && r();
	};
	if (n != null) return setTimeout(a, n);
	let { type: o, timeout: s, propCount: c } = wo(e, t);
	if (!o) return r();
	let l = o + "end", u = 0, d = () => {
		e.removeEventListener(l, f), a();
	}, f = (t) => {
		t.target === e && ++u >= c && d();
	};
	setTimeout(() => {
		u < c && d();
	}, s + 1), e.addEventListener(l, f);
}
function wo(e, t) {
	let n = window.getComputedStyle(e), r = (e) => (n[e] || "").split(", "), i = r(`${so}Delay`), a = r(`${so}Duration`), o = To(i, a), s = r(`${co}Delay`), c = r(`${co}Duration`), l = To(s, c), u = null, d = 0, f = 0;
	t === so ? o > 0 && (u = so, d = o, f = a.length) : t === co ? l > 0 && (u = co, d = l, f = c.length) : (d = Math.max(o, l), u = d > 0 ? o > l ? so : co : null, f = u ? u === so ? a.length : c.length : 0);
	let p = u === so && /\b(?:transform|all)(?:,|$)/.test(r(`${so}Property`).toString());
	return {
		type: u,
		timeout: d,
		propCount: f,
		hasTransform: p
	};
}
function To(e, t) {
	for (; e.length < t.length;) e = e.concat(e);
	return Math.max(...t.map((t, n) => Eo(t) + Eo(e[n])));
}
function Eo(e) {
	return e === "auto" ? 0 : Number(e.slice(0, -1).replace(",", ".")) * 1e3;
}
function Do(e) {
	return (e ? e.ownerDocument : document).body.offsetHeight;
}
function Oo(e, t, n) {
	let r = e[lo];
	r && (t = (t ? [t, ...r] : [...r]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
var ko = /* @__PURE__ */ Symbol("_vod"), Ao = /* @__PURE__ */ Symbol("_vsh"), jo = /* @__PURE__ */ Symbol(""), Mo = /(?:^|;)\s*display\s*:/;
function No(e, t, n) {
	let r = e.style, i = _(n), a = !1;
	if (n && !i) {
		if (t) {
			if (_(t)) for (let e of t.split(";")) {
				let t = e.slice(0, e.indexOf(":")).trim();
				n[t] ?? Fo(r, t, "");
			}
			else for (let e in t) n[e] ?? Fo(r, e, "");
		}
		for (let i in n) {
			i === "display" && (a = !0);
			let o = n[i];
			o == null ? Fo(r, i, "") : zo(e, i, !_(t) && t ? t[i] : void 0, o) || Fo(r, i, o);
		}
	} else if (i) {
		if (t !== n) {
			let e = r[jo];
			e && (n += ";" + e), r.cssText = n, a = Mo.test(n);
		}
	} else t && e.removeAttribute("style");
	ko in e && (e[ko] = a ? r.display : "", e[Ao] && (r.display = "none"));
}
var Po = /\s*!important$/;
function Fo(e, t, n) {
	if (f(n)) n.forEach((n) => Fo(e, t, n));
	else if (n ??= "", t.startsWith("--")) Po.test(n) ? e.setProperty(t, n.replace(Po, ""), "important") : e.setProperty(t, n);
	else {
		let r = Ro(e, t);
		Po.test(n) ? e.setProperty(O(r), n.replace(Po, ""), "important") : e[r] = n;
	}
}
var Io = [
	"Webkit",
	"Moz",
	"ms"
], Lo = {};
function Ro(e, t) {
	let n = Lo[t];
	if (n) return n;
	let r = D(t);
	if (r !== "filter" && r in e) return Lo[t] = r;
	r = re(r);
	for (let n = 0; n < Io.length; n++) {
		let i = Io[n] + r;
		if (i in e) return Lo[t] = i;
	}
	return t;
}
function zo(e, t, n, r) {
	return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && _(r) && n === r;
}
var Bo = "http://www.w3.org/1999/xlink";
function Vo(e, t, n, r, i, a = me(t)) {
	r && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(Bo, t.slice(6, t.length)) : e.setAttributeNS(Bo, t, n) : n == null || a && !he(n) ? e.removeAttribute(t) : e.setAttribute(t, a ? "" : v(n) ? String(n) : n);
}
function Ho(e, t, n, r, i) {
	if (t === "innerHTML" || t === "textContent") {
		n != null && (e[t] = t === "innerHTML" ? to(n) : n);
		return;
	}
	let a = e.tagName;
	if (t === "value" && a !== "PROGRESS" && !a.includes("-")) {
		let r = a === "OPTION" ? e.getAttribute("value") || "" : e.value, i = n == null ? e.type === "checkbox" ? "on" : "" : String(n);
		(r !== i || !("_value" in e)) && (e.value = i), n ?? e.removeAttribute(t), e._value = n;
		return;
	}
	let o = !1;
	if (n === "" || n == null) {
		let r = typeof e[t];
		r === "boolean" ? n = he(n) : n == null && r === "string" ? (n = "", o = !0) : r === "number" && (n = 0, o = !0);
	}
	try {
		e[t] = n;
	} catch {}
	o && e.removeAttribute(i || t);
}
function Uo(e, t, n, r) {
	e.addEventListener(t, n, r);
}
function Wo(e, t, n, r) {
	e.removeEventListener(t, n, r);
}
var Go = /* @__PURE__ */ Symbol("_vei");
function Ko(e, t, n, r, i = null) {
	let a = e[Go] || (e[Go] = {}), o = a[t];
	if (r && o) o.value = r;
	else {
		let [n, s] = Yo(t);
		r ? Uo(e, n, a[t] = $o(r, i), s) : o && (Wo(e, n, o, s), a[t] = void 0);
	}
}
var qo = /(Once|Passive|Capture)$/, Jo = /^on:?(?:Once|Passive|Capture)$/;
function Yo(e) {
	let t, n;
	for (; (n = e.match(qo)) && !Jo.test(e);) t ||= {}, e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
	return [e[2] === ":" ? e.slice(3) : O(e.slice(2)), t];
}
var Xo = 0, Zo = /* @__PURE__ */ Promise.resolve(), Qo = () => Xo ||= (Zo.then(() => Xo = 0), Date.now());
function $o(e, t) {
	let n = (e) => {
		if (!e._vts) e._vts = Date.now();
		else if (e._vts <= n.attached) return;
		let r = n.value;
		if (f(r)) {
			let n = e.stopImmediatePropagation;
			e.stopImmediatePropagation = () => {
				n.call(e), e._stopped = !0;
			};
			let i = r.slice(), a = [e];
			for (let n = 0; n < i.length && !e._stopped; n++) {
				let e = i[n];
				e && fn(e, t, 5, a);
			}
		} else fn(r, t, 5, [e]);
	};
	return n.value = e, n.attached = Qo(), n;
}
var es = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, ts = (e, t, n, r, i, a) => {
	let c = i === "svg";
	t === "class" ? Oo(e, r, c) : t === "style" ? No(e, n, r) : o(t) ? s(t) || Ko(e, t, n, r, a) : (t[0] === "." ? (t = t.slice(1), 1) : t[0] === "^" ? (t = t.slice(1), 0) : ns(e, t, r, c)) ? (Ho(e, t, r), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && Vo(e, t, r, c, a, t !== "value")) : e._isVueCE && (rs(e, t) || e._def.__asyncLoader && (/[A-Z]/.test(t) || !_(r))) ? Ho(e, D(t), r, a, t) : (t === "true-value" ? e._trueValue = r : t === "false-value" && (e._falseValue = r), Vo(e, t, r, c));
};
function ns(e, t, n, r) {
	if (r) return !!(t === "innerHTML" || t === "textContent" || t in e && es(t) && g(n));
	if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA") return !1;
	if (t === "width" || t === "height") {
		let t = e.tagName;
		if (t === "IMG" || t === "VIDEO" || t === "CANVAS" || t === "SOURCE") return !1;
	}
	return es(t) && _(n) ? !1 : t in e;
}
function rs(e, t) {
	let n = e._def.props;
	if (!n) return !1;
	let r = D(t);
	return Array.isArray(n) ? n.some((e) => D(e) === r) : Object.keys(n).some((e) => D(e) === r);
}
var is = {};
// @__NO_SIDE_EFFECTS__
function as(e, t, n) {
	let r = /* @__PURE__ */ cr(e, t);
	w(r) && (r = c({}, r, t));
	class i extends ss {
		constructor(e) {
			super(r, e, n);
		}
	}
	return i.def = r, i;
}
var os = typeof HTMLElement < "u" ? HTMLElement : class {}, ss = class e extends os {
	constructor(e, t = {}, n = Ts) {
		super(), this._def = e, this._props = t, this._createApp = n, this._isVueCE = !0, this._instance = null, this._app = null, this._nonce = this._def.nonce, this._connected = !1, this._resolved = !1, this._patching = !1, this._dirty = !1, this._numberProps = null, this._styleChildren = /* @__PURE__ */ new WeakSet(), this._styleAnchors = /* @__PURE__ */ new WeakMap(), this._ob = null, this.shadowRoot && n !== Ts ? this._root = this.shadowRoot : e.shadowRoot === !1 ? this._root = this : (this.attachShadow(c({}, e.shadowRootOptions, { mode: "open" })), this._root = this.shadowRoot);
	}
	connectedCallback() {
		if (!this.isConnected) return;
		!this.shadowRoot && !this._resolved && this._parseSlots(), this._connected = !0;
		let t = this;
		for (; t &&= t.assignedSlot || t.parentNode || t.host;) if (t instanceof e) {
			this._parent = t;
			break;
		}
		this._instance || (this._resolved ? this._mount(this._def) : t && t._pendingResolve ? this._pendingResolve = t._pendingResolve.then(() => {
			if (this._pendingResolve = void 0, this.isConnected) return this._resolveDef();
		}) : this._resolveDef());
	}
	_setParent(e = this._parent) {
		e && (this._instance.parent = e._instance, this._inheritParentContext(e));
	}
	_inheritParentContext(e = this._parent) {
		e && this._app && Object.setPrototypeOf(this._app._context.provides, e._instance.provides);
	}
	disconnectedCallback() {
		this._connected = !1, Sn(() => {
			this._connected || (this._ob &&= (this._ob.disconnect(), null), this._app && this._app.unmount(), this._instance && (this._instance.ce = void 0), this._app = this._instance = null, this._teleportTargets &&= (this._teleportTargets.clear(), void 0));
		});
	}
	_processMutations(e) {
		for (let t of e) this._setAttr(t.attributeName);
	}
	_resolveDef() {
		if (this._pendingResolve) return this._pendingResolve;
		for (let e = 0; e < this.attributes.length; e++) this._setAttr(this.attributes[e].name);
		this._ob = new MutationObserver(this._processMutations.bind(this)), this._ob.observe(this, { attributes: !0 });
		let e = (e, t = !1) => {
			this._resolved = !0, this._pendingResolve = void 0;
			let { props: n, styles: r } = e, i;
			if (n && !f(n)) for (let e in n) {
				let t = n[e];
				(t === Number || t && t.type === Number) && (e in this._props && (this._props[e] = ae(this._props[e])), (i ||= /* @__PURE__ */ Object.create(null))[D(e)] = !0);
			}
			this._numberProps = i, this._resolveProps(e), this.shadowRoot && this._applyStyles(r), this._mount(e);
		}, t = this._def.__asyncLoader;
		if (t) return this._pendingResolve = t().then((t) => {
			t.configureApp = this._def.configureApp, e(this._def = t, !0);
		}), this._pendingResolve;
		e(this._def);
	}
	_mount(e) {
		this._app = this._createApp(e), this._inheritParentContext(), e.configureApp && e.configureApp(this._app), this._app._ceVNode = this._createVNode(), this._app.mount(this._root);
		let t = this._instance && this._instance.exposed;
		if (t) for (let e in t) d(this, e) || Object.defineProperty(this, e, { get: () => I(t[e]) });
	}
	_resolveProps(e) {
		let { props: t } = e, n = f(t) ? t : Object.keys(t || {});
		for (let e of Object.keys(this)) e[0] !== "_" && n.includes(e) && this._setProp(e, this[e]);
		for (let e of n.map(D)) Object.defineProperty(this, e, {
			get() {
				return this._getProp(e);
			},
			set(t) {
				this._setProp(e, t, !0, !this._patching);
			}
		});
	}
	_setAttr(e) {
		if (e.startsWith("data-v-")) return;
		let t = this.hasAttribute(e), n = t ? this.getAttribute(e) : is, r = D(e);
		t && this._numberProps && this._numberProps[r] && (n = ae(n)), this._setProp(r, n, !1, !0);
	}
	_getProp(e) {
		return this._props[e];
	}
	_setProp(e, t, n = !0, r = !1) {
		if (t !== this._props[e] && (this._dirty = !0, t === is ? delete this._props[e] : (this._props[e] = t, e === "key" && this._app && (this._app._ceVNode.key = t)), r && this._instance && this._update(), n)) {
			let n = this._ob;
			n && (this._processMutations(n.takeRecords()), n.disconnect()), t === !0 ? this.setAttribute(O(e), "") : typeof t == "string" || typeof t == "number" ? this.setAttribute(O(e), t + "") : t || this.removeAttribute(O(e)), n && n.observe(this, { attributes: !0 });
		}
	}
	_update() {
		let e = this._createVNode();
		this._app && (e.appContext = this._app._context), ws(e, this._root);
	}
	_createVNode() {
		let e = {};
		this.shadowRoot || (e.onVnodeMounted = e.onVnodeUpdated = this._renderSlots.bind(this));
		let t = xa(this._def, c(e, this._props));
		return this._instance || (t.ce = (e) => {
			this._instance = e, e.ce = this, e.isCE = !0;
			let t = (e, t) => {
				this.dispatchEvent(new CustomEvent(e, w(t[0]) ? c({ detail: t }, t[0]) : { detail: t }));
			};
			e.emit = (e, ...n) => {
				t(e, n), O(e) !== e && t(O(e), n);
			}, this._setParent();
		}), t;
	}
	_applyStyles(e, t, n) {
		if (!e) return;
		if (t) {
			if (t === this._def || this._styleChildren.has(t)) return;
			this._styleChildren.add(t);
		}
		let r = this._nonce, i = this.shadowRoot, a = n ? this._getStyleAnchor(n) || this._getStyleAnchor(this._def) : this._getRootStyleInsertionAnchor(i), o = null;
		for (let s = e.length - 1; s >= 0; s--) {
			let c = document.createElement("style");
			r && c.setAttribute("nonce", r), c.textContent = e[s], i.insertBefore(c, o || a), o = c, s === 0 && (n || this._styleAnchors.set(this._def, c), t && this._styleAnchors.set(t, c));
		}
	}
	_getStyleAnchor(e) {
		if (!e) return null;
		let t = this._styleAnchors.get(e);
		return t && t.parentNode === this.shadowRoot ? t : (t && this._styleAnchors.delete(e), null);
	}
	_getRootStyleInsertionAnchor(e) {
		for (let t = 0; t < e.childNodes.length; t++) {
			let n = e.childNodes[t];
			if (!(n instanceof HTMLStyleElement)) return n;
		}
		return null;
	}
	_parseSlots() {
		let e = this._slots = {}, t;
		for (; t = this.firstChild;) {
			let n = t.nodeType === 1 && t.getAttribute("slot") || "default";
			(e[n] || (e[n] = [])).push(t), this.removeChild(t);
		}
	}
	_renderSlots() {
		let e = this._getSlots(), t = this._instance.type.__scopeId;
		for (let n = 0; n < e.length; n++) {
			let r = e[n], i = r.getAttribute("name") || "default", a = this._slots[i], o = r.parentNode;
			if (a) for (let e of a) {
				if (t && e.nodeType === 1) {
					let n = t + "-s", r = document.createTreeWalker(e, 1);
					e.setAttribute(n, "");
					let i;
					for (; i = r.nextNode();) i.setAttribute(n, "");
				}
				o.insertBefore(e, r);
			}
			else for (; r.firstChild;) o.insertBefore(r.firstChild, r);
			o.removeChild(r);
		}
	}
	_getSlots() {
		let e = [this];
		this._teleportTargets && e.push(...this._teleportTargets);
		let t = /* @__PURE__ */ new Set();
		for (let n of e) {
			let e = n.querySelectorAll("slot");
			for (let n = 0; n < e.length; n++) t.add(e[n]);
		}
		return Array.from(t);
	}
	_injectChildStyle(e, t) {
		this._applyStyles(e.styles, e, t);
	}
	_beginPatch() {
		this._patching = !0, this._dirty = !1;
	}
	_endPatch() {
		this._patching = !1, this._dirty && this._instance && this._update();
	}
	_hasShadowRoot() {
		return this._def.shadowRoot !== !1;
	}
	_removeChildStyle(e) {}
}, cs = /* @__PURE__ */ new WeakMap(), ls = /* @__PURE__ */ new WeakMap(), us = /* @__PURE__ */ Symbol("_moveCb"), ds = /* @__PURE__ */ Symbol("_enterCb"), fs = /* @__PURE__ */ ((e) => (delete e.props.mode, e))({
	name: "TransitionGroup",
	props: /* @__PURE__ */ c({}, fo, {
		tag: String,
		moveClass: String
	}),
	setup(e, { slots: t }) {
		let n = Fa(), r = Yn(), i, a;
		return Dr(() => {
			if (!i.length) return;
			let t = e.moveClass || `${e.name || "v"}-move`;
			if (!_s(i[0].el, n.vnode.el, t)) {
				i = [];
				return;
			}
			i.forEach(ps), i.forEach(ms);
			let r = i.filter(hs);
			Do(n.vnode.el), r.forEach((e) => {
				let n = e.el, r = n.style;
				yo(n, t), r.transform = r.webkitTransform = r.transitionDuration = "";
				let i = n[us] = (e) => {
					e && e.target !== n || (!e || e.propertyName.endsWith("transform")) && (n.removeEventListener("transitionend", i), n[us] = null, bo(n, t));
				};
				n.addEventListener("transitionend", i);
			}), i = [];
		}), () => {
			let o = /* @__PURE__ */ Wt(e), s = go(o), c = o.tag || oa;
			if (i = [], a) for (let e = 0; e < a.length; e++) {
				let t = a[e];
				t.el && t.el instanceof Element && !t.el[Ao] && (i.push(t), or(t, rr(t, s, r, n)), cs.set(t, gs(t.el)));
			}
			a = t.default ? sr(t.default()) : [];
			for (let e = 0; e < a.length; e++) {
				let t = a[e];
				t.key != null && or(t, rr(t, s, r, n));
			}
			return xa(c, null, a);
		};
	}
});
function ps(e) {
	let t = e.el;
	t[us] && t[us](), t[ds] && t[ds]();
}
function ms(e) {
	ls.set(e, gs(e.el));
}
function hs(e) {
	let t = cs.get(e), n = ls.get(e), r = t.left - n.left, i = t.top - n.top;
	if (r || i) {
		let t = e.el, n = t.style, a = t.getBoundingClientRect(), o = 1, s = 1;
		return t.offsetWidth && (o = a.width / t.offsetWidth), t.offsetHeight && (s = a.height / t.offsetHeight), (!Number.isFinite(o) || o === 0) && (o = 1), (!Number.isFinite(s) || s === 0) && (s = 1), Math.abs(o - 1) < .01 && (o = 1), Math.abs(s - 1) < .01 && (s = 1), n.transform = n.webkitTransform = `translate(${r / o}px,${i / s}px)`, n.transitionDuration = "0s", e;
	}
}
function gs(e) {
	let t = e.getBoundingClientRect();
	return {
		left: t.left,
		top: t.top
	};
}
function _s(e, t, n) {
	let r = e.cloneNode(), i = e[lo];
	i && i.forEach((e) => {
		e.split(/\s+/).forEach((e) => e && r.classList.remove(e));
	}), n.split(/\s+/).forEach((e) => e && r.classList.add(e)), r.style.display = "none";
	let a = t.nodeType === 1 ? t : t.parentNode;
	a.appendChild(r);
	let { hasTransform: o } = wo(r);
	return a.removeChild(r), o;
}
var vs = [
	"ctrl",
	"shift",
	"alt",
	"meta"
], ys = {
	stop: (e) => e.stopPropagation(),
	prevent: (e) => e.preventDefault(),
	self: (e) => e.target !== e.currentTarget,
	ctrl: (e) => !e.ctrlKey,
	shift: (e) => !e.shiftKey,
	alt: (e) => !e.altKey,
	meta: (e) => !e.metaKey,
	left: (e) => "button" in e && e.button !== 0,
	middle: (e) => "button" in e && e.button !== 1,
	right: (e) => "button" in e && e.button !== 2,
	exact: (e, t) => vs.some((n) => e[`${n}Key`] && !t.includes(n))
}, bs = (e, t) => {
	if (!e) return e;
	let n = e._withMods ||= {}, r = t.join(".");
	return n[r] || (n[r] = ((n, ...r) => {
		for (let e = 0; e < t.length; e++) {
			let r = ys[t[e]];
			if (r && r(n, t)) return;
		}
		return e(n, ...r);
	}));
}, xs = /* @__PURE__ */ c({ patchProp: ts }, oo), Ss;
function Cs() {
	return Ss ||= Ji(xs);
}
var ws = ((...e) => {
	Cs().render(...e);
}), Ts = ((...e) => {
	let t = Cs().createApp(...e), { mount: n } = t;
	return t.mount = (e) => {
		let r = Ds(e);
		if (!r) return;
		let i = t._component;
		!g(i) && !i.render && !i.template && (i.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
		let a = n(r, !1, Es(r));
		return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), a;
	}, t;
});
function Es(e) {
	if (e instanceof SVGElement) return "svg";
	if (typeof MathMLElement == "function" && e instanceof MathMLElement) return "mathml";
}
function Ds(e) {
	return _(e) ? document.querySelector(e) : e;
}
//#endregion
//#region src/shims/UModal.vue
var Os = /* @__PURE__ */ cr({
	__name: "UModal",
	setup(e) {
		return (e, t) => B("", !0);
	}
}), ks = "[role=\"dialog\"][data-state=\"open\"], [role=\"alertdialog\"][data-state=\"open\"]";
function As(e) {
	let t = e.querySelectorAll(ks);
	return t[t.length - 1] ?? null;
}
//#endregion
//#region ../../apps/studio/app/utils/dialogEscape.ts
var js = "[aria-expanded=\"true\"][aria-controls]", Ms = "[role=\"listbox\"], [role=\"menu\"], [data-reka-select-content]";
function Ns(e, t) {
	let n = e;
	return typeof n?.closest == "function" && (n.closest(Ms) || n.closest(js)) ? !0 : !!As(t)?.querySelector(`${js}, ${Ms}`);
}
function Ps(e, t, n = document) {
	if (e.key !== "Escape" || e.defaultPrevented || e.isComposing || !t) return !1;
	let r = As(n);
	return !r || !r.contains(t) ? !1 : !Ns(e.target, n);
}
//#endregion
//#region ../../apps/studio/app/composables/useDialogEscape.ts
function Fs(e, t) {
	let n = (n) => {
		Ps(n, e.value) && (n.preventDefault(), t());
	};
	Tr(() => document.addEventListener("keydown", n, !0)), Or(() => document.removeEventListener("keydown", n, !0));
}
//#endregion
//#region ../../node_modules/.pnpm/zod@4.6.5/node_modules/zod/v4/core/util.js
function Is(e) {
	let t = Object.values(e).filter((e) => typeof e == "number");
	return Object.entries(e).filter(([e, n]) => t.indexOf(+e) === -1).map(([e, t]) => t);
}
function Ls(e, t = "|") {
	return e.map((e) => uc(e)).join(t);
}
function Rs(e, t) {
	return typeof t == "bigint" ? t.toString() : t;
}
var zs = class {
	constructor(e) {
		this._getter = e, this._value = void 0;
	}
	get value() {
		let e = this._getter;
		return e !== void 0 && (this._value = e(), this._getter = void 0), this._value;
	}
};
function Bs(e) {
	return new zs(e);
}
function Vs(e) {
	return e == null;
}
function Hs(e) {
	let t = +!!e.startsWith("^"), n = e.endsWith("$") ? e.length - 1 : e.length;
	return e.slice(t, n);
}
function Us(e, t) {
	let n = e / t, r = Math.round(n), i = 4 * 2 ** -52 * Math.max(Math.abs(n), 1);
	return Math.abs(n - r) < i ? 0 : n - r;
}
var Ws = /* @__PURE__*/ Symbol("evaluating");
function Gs(e, t, n) {
	let r;
	Object.defineProperty(e, t, {
		get() {
			if (r !== Ws) return r === void 0 && (r = Ws, r = n()), r;
		},
		set(n) {
			Object.defineProperty(e, t, { value: n });
		},
		configurable: !0
	});
}
function Ks(e, t, n) {
	Object.defineProperty(e, t, {
		value: n,
		writable: !0,
		enumerable: !0,
		configurable: !0
	});
}
function qs(e) {
	let t = Object.getOwnPropertyDescriptor(e, "shape");
	return t?.get ? t.get.raw : t?.value;
}
function Js(e) {
	return qs(e._zod.def) ?? e._zod.def.shape;
}
function Ys(e, t, n) {
	Object.defineProperty(e, t, {
		get() {
			let e = n();
			return Ks(this, t, e), e;
		},
		enumerable: !0,
		configurable: !0
	});
}
function Xs(e, t, n) {
	t in e ? Ks(e, t, n) : e[t] = n;
}
function Zs(e, t, n, r) {
	let i = Js(t);
	for (let a of n) {
		let n = Object.getOwnPropertyDescriptor(i, a);
		n.enumerable && (n.get ? Ys(e, a, () => {
			let e = t._zod.def.shape[a];
			return r ? r(e, a) : e;
		}) : Xs(e, a, r ? r(n.value, a) : n.value));
	}
}
function Qs(e, t) {
	for (let n of Reflect.ownKeys(t)) {
		let r = Object.getOwnPropertyDescriptor(t, n);
		r.enumerable && (r.get ? Ys(e, n, () => t[n]) : Xs(e, n, r.value));
	}
}
function $s(...e) {
	let t = {};
	for (let n of e) {
		let e = Object.getOwnPropertyDescriptors(n);
		Object.assign(t, e);
	}
	return Object.defineProperties({}, t);
}
function ec(e) {
	return JSON.stringify(e);
}
function tc(e) {
	return e.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "");
}
var nc = "captureStackTrace" in Error ? Error.captureStackTrace : (...e) => {};
function rc(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
var ic = /* @__PURE__*/ Bs(() => {
	if ($c.jitless || typeof navigator < "u" && navigator?.userAgent?.includes("Cloudflare")) return !1;
	try {
		return Function(""), !0;
	} catch {
		return !1;
	}
});
function ac(e) {
	if (rc(e) === !1) return !1;
	let t = e.constructor;
	if (t === void 0 || typeof t != "function") return !0;
	let n = t.prototype;
	return rc(n) !== !1 && Object.prototype.hasOwnProperty.call(n, "isPrototypeOf") !== !1;
}
function oc(e) {
	return ac(e) ? { ...e } : Array.isArray(e) ? [...e] : e instanceof Map ? new Map(e) : e instanceof Set ? new Set(e) : e;
}
var sc = /* @__PURE__*/ new Set([
	"string",
	"number",
	"symbol"
]);
function cc(e) {
	return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function lc(e, t, n) {
	let r = new e._zod.constr(t ?? e._zod.def);
	return (!t || n?.parent) && (r._zod.parent = e), r;
}
function H(e) {
	let t = e;
	if (!t) return {};
	if (typeof t == "string") return { error: () => t };
	if (t?.message !== void 0) {
		if (t?.error !== void 0) throw Error("Cannot specify both `message` and `error` params");
		t.error = t.message;
	}
	return delete t.message, typeof t.error == "string" ? {
		...t,
		error: () => t.error
	} : t;
}
function uc(e) {
	return typeof e == "bigint" ? e.toString() + "n" : typeof e == "string" ? `"${e}"` : `${e}`;
}
function dc(e) {
	return Object.keys(e).filter((t) => e[t]._zod.optin !== void 0 && e[t]._zod.optout === "optional");
}
var fc = {
	safeint: [-(2 ** 53 - 1), 2 ** 53 - 1],
	int32: [-2147483648, 2147483647],
	uint32: [0, 4294967295],
	float32: [-34028234663852886e22, 34028234663852886e22],
	float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
}, pc = {
	int64: [/* @__PURE__*/ BigInt("-9223372036854775808"), /* @__PURE__*/ BigInt("9223372036854775807")],
	uint64: [/* @__PURE__*/ BigInt(0), /* @__PURE__*/ BigInt("18446744073709551615")]
};
function mc(e, t) {
	let n = e._zod.def, r = n.checks;
	if (r && r.length > 0) throw Error(".pick() cannot be used on object schemas containing refinements");
	let i = {};
	return Zs(i, e, hc(e, t)), lc(e, $s(n, {
		shape: i,
		checks: []
	}));
}
function hc(e, t) {
	let n = Js(e), r = [];
	for (let e of Reflect.ownKeys(t)) {
		if (!Object.getOwnPropertyDescriptor(n, e)?.enumerable) throw Error(`Unrecognized key: "${String(e)}"`);
		t[e] && r.push(e);
	}
	return r;
}
function gc(e, t) {
	let n = e._zod.def, r = n.checks;
	if (r && r.length > 0) throw Error(".omit() cannot be used on object schemas containing refinements");
	let i = new Set(hc(e, t)), a = {};
	return Zs(a, e, Reflect.ownKeys(Js(e)).filter((e) => !i.has(e))), lc(e, $s(n, {
		shape: a,
		checks: []
	}));
}
function _c(e, t) {
	if (!ac(t)) throw Error("Invalid input to extend: expected a plain object");
	let n = e._zod.def.checks;
	if (n && n.length > 0) {
		let n = Js(e);
		for (let e of Reflect.ownKeys(t)) if (Object.getOwnPropertyDescriptor(n, e) !== void 0) throw Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.");
	}
	return lc(e, $s(e._zod.def, { shape: vc(e, t) }));
}
function vc(e, t) {
	let n = {};
	return Zs(n, e, Reflect.ownKeys(Js(e))), Qs(n, t), n;
}
function yc(e, t) {
	if (!ac(t)) throw Error("Invalid input to safeExtend: expected a plain object");
	return lc(e, $s(e._zod.def, { shape: vc(e, t) }));
}
function bc(e, t) {
	if (!t?._zod?.def) throw Error("Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.");
	if (e._zod.def.checks?.length) throw Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.");
	let n = {};
	return Zs(n, e, Reflect.ownKeys(Js(e))), Zs(n, t, Reflect.ownKeys(Js(t))), lc(e, $s(e._zod.def, {
		shape: n,
		get catchall() {
			return t._zod.def.catchall;
		},
		checks: t._zod.def.checks ?? []
	}));
}
function xc(e, t, n, r = "partial") {
	let i = t._zod.def.checks;
	if (i && i.length > 0) throw Error(`.${r}() cannot be used on object schemas containing refinements`);
	let a = n ? new Set(hc(t, n)) : void 0, o = {};
	return Zs(o, t, Reflect.ownKeys(Js(t)), e && ((t, n) => a && !a.has(n) ? t : new e({
		type: "optional",
		innerType: t
	}))), lc(t, $s(t._zod.def, {
		shape: o,
		checks: []
	}));
}
function Sc(e, t, n) {
	let r = n ? new Set(hc(t, n)) : void 0, i = {};
	return Zs(i, t, Reflect.ownKeys(Js(t)), (t, n) => r && !r.has(n) ? t : new e({
		type: "nonoptional",
		innerType: t
	})), lc(t, $s(t._zod.def, { shape: i }));
}
function Cc(e, t = 0) {
	if (e.aborted === !0) return !0;
	for (let n = t; n < e.issues.length; n++) if (e.issues[n]?.continue !== !0) return !0;
	return !1;
}
function wc(e, t = 0) {
	if (e.aborted === !0) return !0;
	for (let n = t; n < e.issues.length; n++) if (e.issues[n]?.continue === !1) return !0;
	return !1;
}
function Tc(e, t) {
	return t.map((t) => {
		var n;
		return (n = t).path ?? (n.path = []), t.path.unshift(e), t;
	});
}
function Ec(e) {
	return typeof e == "string" ? e : e?.message;
}
function Dc(e, t, n) {
	var r;
	for (let i = t; i < e.length; i++) (r = e[i]).schema ?? (r.schema = n);
}
function Oc(e, t, n) {
	var r;
	let i = e.inst?._zod?.traits;
	i?.has("$ZodType") && (i.has("$ZodCheck") ? (r = e).schema ?? (r.schema = e.inst) : e.schema = e.inst);
	let a = e.schema === e.inst ? void 0 : e.schema?._zod.def?.error, o = e.message ? e.message : Ec(e.inst?._zod.def?.error?.(e)) ?? Ec(a?.(e)) ?? Ec(t?.error?.(e)) ?? Ec(n.customError?.(e)) ?? Ec(n.localeError?.(e)) ?? "Invalid input", s = {};
	for (let t of Object.keys(e)) t !== "inst" && t !== "schema" && t !== "continue" && t !== "input" && t !== "__proto__" && (s[t] = e[t]);
	return s.path ??= [], s.message = o, t?.reportInput && (s.input = e.input), s;
}
var kc = /[\uD800-\uDBFF]/;
function Ac(e) {
	let t = e.length;
	if (!kc.test(e)) return t;
	let n = t;
	for (let r = 0; r < t - 1; r++) (e.charCodeAt(r) & 64512) == 55296 && (e.charCodeAt(r + 1) & 64512) == 56320 && (n--, r++);
	return n;
}
function jc(e) {
	return Array.isArray(e) ? "array" : typeof e == "string" ? "string" : "unknown";
}
function Mc(e) {
	let t = typeof e;
	switch (t) {
		case "number": return Number.isNaN(e) ? "nan" : "number";
		case "object": {
			if (e === null) return "null";
			if (Array.isArray(e)) return "array";
			let t = e;
			if (t && Object.getPrototypeOf(t) !== Object.prototype && "constructor" in t && t.constructor) return t.constructor.name;
		}
	}
	return t;
}
function Nc(...e) {
	let [t, n, r] = e;
	return typeof t == "string" ? {
		message: t,
		code: "custom",
		input: n,
		inst: r
	} : { ...t };
}
function Pc(e, t) {
	for (let n in t) {
		let r = Object.getOwnPropertyDescriptor(t, n);
		r.get ? Object.defineProperty(e, n, {
			...r,
			enumerable: !1
		}) : Rc(e, n, r.value);
	}
}
function Fc(e, t, n, r = !0) {
	return Object.defineProperty(e, t, {
		configurable: !0,
		writable: !0,
		enumerable: r,
		value: n
	}), n;
}
function Ic(e, t, n) {
	return Fc(e, t, n, !1);
}
function Lc(e, t) {
	for (let n in e) {
		let r = e[n];
		Object.defineProperty(t, n, {
			configurable: !0,
			enumerable: !0,
			get() {
				return Fc(this, n, r(this));
			},
			set(e) {
				Fc(this, n, e);
			}
		});
	}
	return t;
}
function Rc(e, t, n) {
	Object.defineProperty(e, t, {
		configurable: !0,
		get() {
			return this == null ? n : Fc(this, t, n.bind(this));
		},
		set(e) {
			Fc(this, t, e);
		}
	});
}
function zc(e, t) {
	let n = Object.getPrototypeOf(e);
	return t in n ? void 0 : n;
}
var Bc, Vc = !1, Hc = {
	configurable: !0,
	get() {
		Vc = !0;
	}
};
function Uc(e, t, n) {
	let r = Object.getPrototypeOf(e._zod);
	t in r && Bc !== e._zod ? Bc = void 0 : (Bc = e._zod, Object.defineProperty(r, t, {
		configurable: !0,
		get() {
			Object.defineProperty(this, t, Hc);
			let e = Vc;
			Vc = !1;
			try {
				let r = n(this);
				return Vc ? delete this[t] : Object.defineProperty(this, t, {
					configurable: !0,
					writable: !0,
					value: r
				}), Vc ||= e, r;
			} catch (n) {
				throw delete this[t], Vc ||= e, n;
			}
		},
		set(e) {
			Object.defineProperty(this, t, {
				configurable: !0,
				writable: !0,
				value: e
			});
		}
	}));
}
function Wc(e, t, n, r) {
	let i = zc(e, t);
	i && Object.defineProperty(i, t, {
		configurable: !0,
		get() {
			let e = {
				configurable: !0,
				writable: !0,
				enumerable: r,
				value: void 0
			};
			return Object.defineProperty(this, t, e), e.value = n(this), Object.defineProperty(this, t, e), e.value;
		},
		set(e) {
			Object.defineProperty(this, t, {
				configurable: !0,
				writable: !0,
				enumerable: r,
				value: e
			});
		}
	});
}
var Gc = "~constantCatch";
function Kc(e) {
	let t = () => e;
	return t[Gc] = !0, t;
}
//#endregion
//#region ../../node_modules/.pnpm/zod@4.6.5/node_modules/zod/v4/core/core.js
var qc, Jc = {
	value: void 0,
	enumerable: !1
}, Yc = "captureStackTrace" in Error ? Error : null;
function Xc(e) {
	let t = Yc;
	if (t) {
		let n = t.stackTraceLimit;
		if (typeof n == "number") {
			try {
				t.stackTraceLimit = 0;
			} catch {
				return Yc = null, new e();
			}
			try {
				return new e();
			} finally {
				t.stackTraceLimit = n;
			}
		}
	}
	return new e();
}
function U(e, t, n, r) {
	let i = {};
	function a(e) {
		this.def = e, this.constr = d, this.traits = /* @__PURE__ */ new Set();
	}
	a.prototype = i;
	let o = n, s = o && /* @__PURE__ */ new WeakSet();
	function c(n, r) {
		if (!n._zod) {
			Jc.value = new a(r);
			try {
				Object.defineProperty(n, "_zod", Jc);
			} finally {
				Jc.value = void 0;
			}
		} else if (n._zod.traits.has(e)) return;
		if (n._zod.traits.add(e), t(n, r), s) {
			let e = Object.getPrototypeOf(n), t = n._zod.constr.prototype, r = e;
			for (; r && r !== t;) r = Object.getPrototypeOf(r);
			let i = r ?? e;
			s.has(i) || (s.add(i), Pc(i, o));
		}
		let i = d.prototype;
		for (let e in i) Object.prototype.hasOwnProperty.call(i, e) && (e in n || (n[e] = i[e].bind(n)));
	}
	let l = r?.Parent ?? Object;
	class u extends l {}
	Object.defineProperty(u, "name", { value: e });
	function d(e) {
		let t = r?.Parent ? Xc(u) : this;
		c(t, e);
		let n = t._zod.deferred;
		if (n) {
			for (let e of n) e();
			t._zod.deferred = void 0;
		}
		let i = globalThis.__zod_globalConfig?.postProcessor;
		return i && i(t), t;
	}
	return Object.defineProperty(d, "init", { value: c }), Object.defineProperty(d, Symbol.hasInstance, { value: (t) => r?.Parent && t instanceof r.Parent ? !0 : t?._zod?.traits?.has(e) }), Object.defineProperty(d, "name", { value: e }), d;
}
var Zc = class extends Error {
	constructor() {
		super("Encountered Promise during synchronous parse. Use .parseAsync() instead.");
	}
}, Qc = class extends Error {
	constructor(e) {
		super(`Encountered unidirectional transform during encode: ${e}`), this.name = "ZodEncodeError";
	}
};
(qc = globalThis).__zod_globalConfig ?? (qc.__zod_globalConfig = {});
var $c = globalThis.__zod_globalConfig;
function el(e) {
	return e && Object.assign($c, e), $c;
}
//#endregion
//#region ../../node_modules/.pnpm/zod@4.6.5/node_modules/zod/v4/core/errors.js
function tl() {
	let e = this._zod;
	return e.message ??= JSON.stringify(e.def, Rs, 2), e.message;
}
function nl(e) {
	this._zod.message = e;
}
var rl = {
	get: tl,
	set: nl,
	enumerable: !0,
	configurable: !0
}, il = {
	value: void 0,
	enumerable: !1
}, al = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]), ol = (e, t) => {
	e.name = "$ZodError", il.value = t, Object.defineProperty(e, "issues", il), il.value = void 0, Object.defineProperty(e, "message", rl);
	let n = Object.getPrototypeOf(e);
	al.has(n) || (al.add(n), Object.defineProperty(n, "toString", {
		configurable: !0,
		enumerable: !1,
		get() {
			let e = () => this.message;
			return Object.defineProperty(this, "toString", {
				value: e,
				configurable: !0,
				writable: !0
			}), e;
		},
		set(e) {
			Object.defineProperty(this, "toString", {
				value: e,
				configurable: !0,
				writable: !0
			});
		}
	}));
}, sl = U("$ZodError", ol);
U("$ZodError", ol, void 0, { Parent: Error });
function cl(e, t, n) {
	return Object.prototype.hasOwnProperty.call(e, t) || (t === "__proto__" ? Object.defineProperty(e, t, {
		value: n(),
		writable: !0,
		enumerable: !0,
		configurable: !0
	}) : e[t] = n()), e[t];
}
function ll(e, t = (e) => e.message) {
	let n = {}, r = [];
	for (let i of e.issues) i.path.length > 0 ? cl(n, i.path[0], () => []).push(t(i)) : r.push(t(i));
	return {
		formErrors: r,
		fieldErrors: n
	};
}
function ul(e, t = (e) => e.message) {
	let n = { _errors: [] }, r = (e, i = []) => {
		for (let a of e.issues) if (a.code === "invalid_union" && a.errors.length) a.errors.map((e) => r({ issues: e }, [...i, ...a.path]));
		else if (a.code === "invalid_key") r({ issues: a.issues }, [...i, ...a.path]);
		else if (a.code === "invalid_element") r({ issues: a.issues }, [...i, ...a.path]);
		else {
			let e = [...i, ...a.path];
			if (e.length === 0) n._errors.push(t(a));
			else {
				let r = n, i = 0;
				for (; i < e.length;) {
					let n = e[i], o = i === e.length - 1;
					if (n === "_errors") {
						o && r._errors.push(t(a)), i++;
						continue;
					}
					Object.prototype.hasOwnProperty.call(r, n) || Object.defineProperty(r, n, {
						value: { _errors: [] },
						enumerable: !0,
						writable: !0,
						configurable: !0
					});
					let s = r[n];
					o && s._errors.push(t(a)), r = s, i++;
				}
			}
		}
	};
	return r(e), n;
}
//#endregion
//#region ../../node_modules/.pnpm/zod@4.6.5/node_modules/zod/v4/core/parse.js
function dl(e, t) {
	return {
		callee: t?.callee ?? e,
		Err: t?.Err
	};
}
var fl = (e) => {
	let t = (n, r, i, a) => {
		let o = i ? {
			...i,
			async: !1
		} : { async: !1 }, s = n._zod.run({
			value: r,
			issues: []
		}, o);
		if (s instanceof Promise) throw new Zc();
		if (s.issues.length) {
			let n = new ((a?.Err) ?? e)(s.issues.map((e) => Oc(e, o, el())));
			throw nc(n, a?.callee ?? t), n;
		}
		return s.value;
	};
	return t;
}, pl = (e) => {
	let t = async (n, r, i, a) => {
		let o = i ? {
			...i,
			async: !0
		} : { async: !0 }, s = n._zod.run({
			value: r,
			issues: []
		}, o);
		if (s instanceof Promise && (s = await s), s.issues.length) {
			let n = new ((a?.Err) ?? e)(s.issues.map((e) => Oc(e, o, el())));
			throw nc(n, a?.callee ?? t), n;
		}
		return s.value;
	};
	return t;
}, ml = (e) => (t, n, r) => {
	let i = r ? {
		...r,
		async: !1
	} : { async: !1 }, a = t._zod.run({
		value: n,
		issues: []
	}, i);
	if (a instanceof Promise) throw new Zc();
	return a.issues.length ? hl(e, a.issues, i) : {
		success: !0,
		data: a.value
	};
};
function hl(e, t, n) {
	let r;
	return {
		success: !1,
		get error() {
			return r || (r = new e(t.map((e) => Oc(e, n, el()))), t = void 0, n = void 0), r;
		},
		set error(e) {
			r = e, t = void 0, n = void 0;
		}
	};
}
var gl = (e) => async (t, n, r) => {
	let i = r ? {
		...r,
		async: !0
	} : { async: !0 }, a = t._zod.run({
		value: n,
		issues: []
	}, i);
	return a instanceof Promise && (a = await a), a.issues.length ? hl(e, a.issues, i) : {
		success: !0,
		data: a.value
	};
}, _l = /* @__PURE__ */ Symbol.for("zod.compile.invalid"), vl = /* @__PURE__ */ Symbol.for("zod.compile.fallback"), yl = ((e, t, n) => {
	let r = e._zod.bag.validator;
	if (r !== void 0) {
		if (r(t) !== _l) return !0;
		if (r.definite === !0 && n === void 0) return !1;
	}
	return bl(e, t, n);
});
function bl(e, t, n) {
	let r = n ? {
		...n,
		async: !1,
		abortEarly: !0
	} : {
		async: !1,
		abortEarly: !0
	}, i = e._zod.bag.fallbackRun, a;
	if (i ? (r[vl] = !0, a = i({
		value: t,
		issues: []
	}, r)) : a = e._zod.run({
		value: t,
		issues: []
	}, r), a instanceof Promise) throw new Zc();
	return a.issues.length === 0;
}
var xl = async (e, t, n) => {
	let r = n ? {
		...n,
		async: !0,
		abortEarly: !0
	} : {
		async: !0,
		abortEarly: !0
	}, i = e._zod.run({
		value: t,
		issues: []
	}, r);
	return i instanceof Promise && (i = await i), i.issues.length === 0;
}, Sl = (e) => {
	let t = fl(e), n = (e, r, i, a) => {
		let o = i ? {
			...i,
			direction: "backward"
		} : { direction: "backward" };
		return t(e, r, o, dl(n, a));
	};
	return n;
}, Cl = (e) => {
	let t = fl(e), n = (e, r, i, a) => t(e, r, i, dl(n, a));
	return n;
}, wl = (e) => {
	let t = pl(e), n = async (e, r, i, a) => {
		let o = i ? {
			...i,
			direction: "backward"
		} : { direction: "backward" };
		return await t(e, r, o, dl(n, a));
	};
	return n;
}, Tl = (e) => {
	let t = pl(e), n = async (e, r, i, a) => await t(e, r, i, dl(n, a));
	return n;
}, El = (e) => (t, n, r) => {
	let i = r ? {
		...r,
		direction: "backward"
	} : { direction: "backward" };
	return ml(e)(t, n, i);
}, Dl = (e) => (t, n, r) => ml(e)(t, n, r), Ol = (e) => async (t, n, r) => {
	let i = r ? {
		...r,
		direction: "backward"
	} : { direction: "backward" };
	return gl(e)(t, n, i);
}, kl = (e) => async (t, n, r) => gl(e)(t, n, r), Al = /^[cC][0-9a-z]{6,}$/, jl = /^[0-9a-z]+$/, Ml = /^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/, Nl = /^[0-9a-vA-V]{20}$/, Pl = /^[A-Za-z0-9]{27}$/, Fl = /^[a-zA-Z0-9_-]{21}$/;
function Il(e) {
	return RegExp(`^[a-zA-Z0-9_-]{${e}}$`);
}
var Ll = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/, Rl = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/, zl = (e) => e ? RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${e}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`) : /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/, Bl = /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/, Vl = "^(?=[\\s\\S]*[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u20E3])[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$";
function Hl() {
	return new RegExp(Vl, "u");
}
var Ul = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/, Wl = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/, Gl = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/, Kl = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/, ql = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/, Jl = /^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/, Yl = /^https?$/, Xl = /^\+[1-9]\d{6,14}$/, Zl = "(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))";
function Ql(e) {
	return RegExp(`^${e}$`);
}
var $l = /*@__PURE__*/ Ql(Zl);
function eu(e) {
	let t = "(?:[01]\\d|2[0-3]):[0-5]\\d";
	return typeof e.precision == "number" ? e.precision === -1 ? `${t}` : e.precision === 0 ? `${t}:[0-5]\\d` : `${t}:[0-5]\\d\\.\\d{${e.precision}}` : e.seconds ? `${t}:[0-5]\\d(?:\\.\\d+)?` : `${t}(?::[0-5]\\d(?:\\.\\d+)?)?`;
}
function tu(e) {
	return RegExp(`^${eu(e)}$`);
}
function nu(e) {
	let t = ["Z"];
	e.offset && t.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)");
	let n = `${eu({
		precision: e.precision,
		seconds: !0
	})}(?:${t.join("|")})`, r = e.local ? `${n}|${eu({ precision: e.precision })}` : n;
	return RegExp(`^${Zl}T(?:${r})$`);
}
var ru = /^[\s\S]{0,}$/, iu = /^-?\d+$/, au = /^-?\d+(?:\.\d+)?$/, ou = /^(?:true|false)$/i, su = /^null$/i, cu = /^[^A-Z]*$/, lu = /^[^a-z]*$/, uu = /*@__PURE__*/ U("$ZodCheck", (e, t) => {
	var n;
	e._zod ??= {}, e._zod.def = t, (n = e._zod).onattach ?? (n.onattach = []);
}), du = (e) => {
	let t = e.value;
	return !Vs(t) && t.length !== void 0;
}, fu = {
	number: "number",
	bigint: "bigint",
	object: "date"
}, pu = /*@__PURE__*/ U("$ZodCheckLessThan", (e, t) => {
	uu.init(e, t);
	let n = fu[typeof t.value];
	e._zod.check = (r) => {
		(t.inclusive ? r.value <= t.value : r.value < t.value) || r.issues.push({
			origin: fu[typeof r.value] ?? n,
			code: "too_big",
			maximum: typeof t.value == "object" ? t.value.getTime() : t.value,
			input: r.value,
			inclusive: t.inclusive,
			inst: e,
			continue: !t.abort
		});
	};
}), mu = /*@__PURE__*/ U("$ZodCheckGreaterThan", (e, t) => {
	uu.init(e, t);
	let n = fu[typeof t.value];
	e._zod.check = (r) => {
		(t.inclusive ? r.value >= t.value : r.value > t.value) || r.issues.push({
			origin: fu[typeof r.value] ?? n,
			code: "too_small",
			minimum: typeof t.value == "object" ? t.value.getTime() : t.value,
			input: r.value,
			inclusive: t.inclusive,
			inst: e,
			continue: !t.abort
		});
	};
}), hu = /*@__PURE__*/ U("$ZodCheckMultipleOf", (e, t) => {
	uu.init(e, t), e._zod.check = (n) => {
		if (typeof n.value != typeof t.value) throw Error("Cannot mix number and bigint in multiple_of check.");
		(typeof n.value == "bigint" ? t.value !== BigInt(0) && n.value % t.value === BigInt(0) : Us(n.value, t.value) === 0) || n.issues.push({
			origin: typeof n.value,
			code: "not_multiple_of",
			divisor: t.value,
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), gu = /*@__PURE__*/ U("$ZodCheckNumberFormat", (e, t) => {
	uu.init(e, t), t.format = t.format || "float64";
	let n = t.format?.includes("int"), r = n ? "int" : "number", [i, a] = fc[t.format];
	e._zod.check = (o) => {
		let s = o.value;
		if (n) {
			if (!Number.isInteger(s)) {
				o.issues.push({
					expected: r,
					format: t.format,
					code: "invalid_type",
					continue: !1,
					input: s,
					inst: e
				});
				return;
			}
			if (!Number.isSafeInteger(s)) {
				s > 0 ? o.issues.push({
					input: s,
					code: "too_big",
					maximum: 2 ** 53 - 1,
					note: "Integers must be within the safe integer range.",
					inst: e,
					origin: r,
					inclusive: !0,
					continue: !t.abort
				}) : o.issues.push({
					input: s,
					code: "too_small",
					minimum: -(2 ** 53 - 1),
					note: "Integers must be within the safe integer range.",
					inst: e,
					origin: r,
					inclusive: !0,
					continue: !t.abort
				});
				return;
			}
		}
		s < i && o.issues.push({
			origin: "number",
			input: s,
			code: "too_small",
			minimum: i,
			inclusive: !0,
			inst: e,
			continue: !t.abort
		}), s > a && o.issues.push({
			origin: "number",
			input: s,
			code: "too_big",
			maximum: a,
			inclusive: !0,
			inst: e,
			continue: !t.abort
		});
	};
}), _u = /*@__PURE__*/ U("$ZodCheckMaxLength", (e, t) => {
	var n;
	uu.init(e, t), (n = e._zod.def).when ?? (n.when = du), e._zod.check = (n) => {
		let r = n.value, i = r.length;
		if ((typeof r == "string" && i > t.maximum ? Ac(r) : i) <= t.maximum) return;
		let a = jc(r);
		n.issues.push({
			origin: a,
			code: "too_big",
			maximum: t.maximum,
			inclusive: !0,
			input: r,
			inst: e,
			continue: !t.abort
		});
	};
}), vu = /*@__PURE__*/ U("$ZodCheckMinLength", (e, t) => {
	var n;
	uu.init(e, t), (n = e._zod.def).when ?? (n.when = du), e._zod.check = (n) => {
		let r = n.value, i = r.length;
		if ((typeof r == "string" && i >= t.minimum && i < t.minimum * 2 ? Ac(r) : i) >= t.minimum) return;
		let a = jc(r);
		n.issues.push({
			origin: a,
			code: "too_small",
			minimum: t.minimum,
			inclusive: !0,
			input: r,
			inst: e,
			continue: !t.abort
		});
	};
}), yu = /*@__PURE__*/ U("$ZodCheckLengthEquals", (e, t) => {
	var n;
	uu.init(e, t), (n = e._zod.def).when ?? (n.when = du), e._zod.check = (n) => {
		let r = n.value, i = r.length, a = typeof r == "string" && i >= t.length && i <= t.length * 2 ? Ac(r) : i;
		if (a === t.length) return;
		let o = jc(r), s = a > t.length;
		n.issues.push({
			origin: o,
			...s ? {
				code: "too_big",
				maximum: t.length
			} : {
				code: "too_small",
				minimum: t.length
			},
			inclusive: !0,
			exact: !0,
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), bu = /*@__PURE__*/ U("$ZodCheckStringFormat", (e, t) => {
	var n, r;
	uu.init(e, t), t.pattern ? (n = e._zod).check ?? (n.check = (n) => {
		t.pattern.lastIndex = 0, !t.pattern.test(n.value) && n.issues.push({
			origin: "string",
			code: "invalid_format",
			format: t.format,
			input: n.value,
			...t.pattern ? { pattern: t.pattern.toString() } : {},
			inst: e,
			continue: !t.abort
		});
	}) : (r = e._zod).check ?? (r.check = () => {});
}), xu = /*@__PURE__*/ U("$ZodCheckRegex", (e, t) => {
	bu.init(e, t), e._zod.check = (n) => {
		t.pattern.lastIndex = 0, !t.pattern.test(n.value) && n.issues.push({
			origin: "string",
			code: "invalid_format",
			format: "regex",
			input: n.value,
			pattern: t.pattern.toString(),
			inst: e,
			continue: !t.abort
		});
	};
}), Su = /*@__PURE__*/ U("$ZodCheckLowerCase", (e, t) => {
	t.pattern ??= cu, bu.init(e, t);
}), Cu = /*@__PURE__*/ U("$ZodCheckUpperCase", (e, t) => {
	t.pattern ??= lu, bu.init(e, t);
}), wu = /*@__PURE__*/ U("$ZodCheckIncludes", (e, t) => {
	uu.init(e, t);
	let n = cc(t.includes);
	t.pattern = new RegExp(typeof t.position == "number" ? `^.{${t.position},}${n}` : n), e._zod.check = (n) => {
		n.value.includes(t.includes, t.position) || n.issues.push({
			origin: "string",
			code: "invalid_format",
			format: "includes",
			includes: t.includes,
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), Tu = /*@__PURE__*/ U("$ZodCheckStartsWith", (e, t) => {
	uu.init(e, t);
	let n = RegExp(`^${cc(t.prefix)}.*`);
	t.pattern ??= n, e._zod.check = (n) => {
		n.value.startsWith(t.prefix) || n.issues.push({
			origin: "string",
			code: "invalid_format",
			format: "starts_with",
			prefix: t.prefix,
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), Eu = /*@__PURE__*/ U("$ZodCheckEndsWith", (e, t) => {
	uu.init(e, t);
	let n = RegExp(`.*${cc(t.suffix)}$`);
	t.pattern ??= n, e._zod.check = (n) => {
		n.value.endsWith(t.suffix) || n.issues.push({
			origin: "string",
			code: "invalid_format",
			format: "ends_with",
			suffix: t.suffix,
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), Du = /*@__PURE__*/ U("$ZodCheckOverwrite", (e, t) => {
	uu.init(e, t), e._zod.check = (e) => {
		e.value = t.tx(e.value);
	};
}), Ou = class {
	constructor(e = [], t = {}) {
		this.content = [], this.indent = 0, this.args = e, this.closed = t;
	}
	indented(e) {
		this.indent += 1;
		try {
			e(this);
		} finally {
			--this.indent;
		}
	}
	write(e) {
		if (typeof e == "function") {
			e(this, { execution: "sync" }), e(this, { execution: "async" });
			return;
		}
		let t = e.split("\n").filter((e) => e), n = Math.min(...t.map((e) => e.length - e.trimStart().length)), r = t.map((e) => e.slice(n)).map((e) => " ".repeat(this.indent * 2) + e);
		for (let e of r) this.content.push(e);
	}
	compile() {
		let e = Function, t = this?.content ?? [""];
		return new e(...Object.keys(this.closed), `return function (${this.args.join(", ")}) {\n${t.join("\n")}\n};`)(...Object.values(this.closed));
	}
}, ku = {
	major: 4,
	minor: 6,
	patch: 5
}, Au = /*@__PURE__*/ U("$ZodType", (e, t) => {
	var n;
	e ??= {}, e._zod.def = t, e._zod.bag = e._zod.bag || {}, e._zod.version = ku;
	let r = e._zod.def.checks, i = e._zod.traits.has("$ZodCheck") ? [e, ...r ?? []] : r?.length ? [...r] : [];
	for (let t of i) for (let n of t._zod.onattach) n(e);
	if (i.length === 0) (n = e._zod).deferred ?? (n.deferred = []), e._zod.deferred?.push(() => {
		e._zod.run = e._zod.parse;
	});
	else {
		let t = (t, n, r) => {
			if (t.memo) return t;
			let i = Cc(t), a;
			for (let o of n) {
				if (o._zod.def.when) {
					if (wc(t) || !o._zod.def.when(t)) continue;
				} else if (i) continue;
				let n = t.issues.length, s = o._zod.check(t);
				if (s instanceof Promise && r?.async === !1) throw new Zc();
				if (a || s instanceof Promise) a = (a ?? Promise.resolve()).then(async () => {
					await s, t.issues.length !== n && (Dc(t.issues, n, e), i ||= Cc(t, n));
				});
				else {
					if (t.issues.length === n) continue;
					Dc(t.issues, n, e), i ||= Cc(t, n);
				}
			}
			return a ? a.then(() => t) : t;
		}, n = (n, r, a) => {
			if (Cc(n)) return n.aborted = !0, n;
			let o = t(r, i, a);
			if (o instanceof Promise) {
				if (a.async === !1) throw new Zc();
				return o.then((t) => e._zod.parse(t, a));
			}
			return e._zod.parse(o, a);
		};
		e._zod.run = (r, a) => {
			if (a.skipChecks) return e._zod.parse(r, a);
			if (a.direction === "backward") {
				let t = e._zod.parse({
					value: r.value,
					issues: []
				}, {
					...a,
					skipChecks: !0
				});
				return t instanceof Promise ? t.then((e) => n(e, r, a)) : n(t, r, a);
			}
			let o = e._zod.parse(r, a);
			if (o instanceof Promise) {
				if (a.async === !1) throw new Zc();
				return o.then((e) => t(e, i, a));
			}
			return t(o, i, a);
		};
	}
}, {
	get "~standard"() {
		return Ic(this, "~standard", Nu(this));
	},
	set "~standard"(e) {
		Fc(this, "~standard", e);
	}
}), ju = (e, t) => e.issues.length ? { issues: e.issues.map((e) => Oc(e, t, el())) } : { value: e.value };
async function Mu(e, t) {
	let n = { async: !0 };
	return ju(await e._zod.run({
		value: t,
		issues: []
	}, n), n);
}
function Nu(e) {
	return {
		validate: (t) => {
			let n = { async: !1 };
			try {
				let r = e._zod.run({
					value: t,
					issues: []
				}, n);
				if (!(r instanceof Promise)) return ju(r, n);
			} catch {}
			return Mu(e, t);
		},
		vendor: "zod",
		version: 1
	};
}
var Pu = /*@__PURE__*/ U("$ZodString", (e, t) => {
	Au.init(e, t), e._zod.pattern = t.pattern ?? ru, e._zod.parse = (n, r) => {
		if (t.coerce) try {
			n.value = String(n.value);
		} catch {}
		return typeof n.value == "string" || n.issues.push({
			expected: "string",
			code: "invalid_type",
			input: n.value,
			inst: e
		}), n;
	};
}), Fu = /*@__PURE__*/ U("$ZodStringFormat", (e, t) => {
	bu.init(e, t), Pu.init(e, t);
}), Iu = /*@__PURE__*/ U("$ZodGUID", (e, t) => {
	t.pattern ??= Rl, Fu.init(e, t);
}), Lu = /*@__PURE__*/ U("$ZodUUID", (e, t) => {
	if (t.version) {
		let e = {
			v1: 1,
			v2: 2,
			v3: 3,
			v4: 4,
			v5: 5,
			v6: 6,
			v7: 7,
			v8: 8
		}[t.version];
		if (e === void 0) throw Error(`Invalid UUID version: "${t.version}"`);
		t.pattern ??= zl(e);
	} else t.pattern ??= zl();
	Fu.init(e, t);
}), Ru = /*@__PURE__*/ U("$ZodEmail", (e, t) => {
	t.pattern ??= Bl, Fu.init(e, t);
});
function zu(e) {
	try {
		return typeof URL < "u" && typeof URL.canParse == "function" ? URL.canParse(e) : (new URL(e), !0);
	} catch {
		return !1;
	}
}
function Bu(e, t) {
	return !("normalize" in t) && !("hostname" in t) && !("protocol" in t) ? zu(e) || 2 : Vu(e, t);
}
function Vu(e, t) {
	if (!t.normalize && t.protocol?.source === Yl.source && !/^https?:\/\//i.test(e)) return 1;
	try {
		if (typeof URL < "u") {
			let t = URL;
			if (typeof t.parse == "function") return t.parse(e) ?? 2;
		}
		return new URL(e);
	} catch {
		return 2;
	}
}
var Hu = /[\t\n\r]/g;
function Uu(e) {
	return e.replace(Hu, "");
}
function Wu(e, t) {
	return t.lastIndex = 0, t.test(e.hostname);
}
function Gu(e, t) {
	return t.lastIndex = 0, t.test(e.protocol.endsWith(":") ? e.protocol.slice(0, -1) : e.protocol);
}
var Ku = /*@__PURE__*/ U("$ZodURL", (e, t) => {
	Fu.init(e, t), e._zod.check = (n) => {
		try {
			let r = n.value.trim(), i = Bu(r, t);
			if (i === 1) {
				n.issues.push({
					code: "invalid_format",
					format: "url",
					note: "Invalid URL format",
					input: n.value,
					inst: e,
					continue: !t.abort
				});
				return;
			}
			if (i === 2) {
				n.issues.push({
					code: "invalid_format",
					format: "url",
					input: n.value,
					inst: e,
					continue: !t.abort
				});
				return;
			}
			if (i === !0) {
				n.value = Uu(r);
				return;
			}
			t.hostname && !Wu(i, t.hostname) && n.issues.push({
				code: "invalid_format",
				format: "url",
				note: "Invalid hostname",
				pattern: t.hostname.source,
				input: n.value,
				inst: e,
				continue: !t.abort
			}), t.protocol && !Gu(i, t.protocol) && n.issues.push({
				code: "invalid_format",
				format: "url",
				note: "Invalid protocol",
				pattern: t.protocol.source,
				input: n.value,
				inst: e,
				continue: !t.abort
			}), n.value = t.normalize ? i.href : Uu(r);
			return;
		} catch {
			n.issues.push({
				code: "invalid_format",
				format: "url",
				input: n.value,
				inst: e,
				continue: !t.abort
			});
		}
	};
}), qu = /*@__PURE__*/ U("$ZodEmoji", (e, t) => {
	t.pattern ??= Hl(), Fu.init(e, t);
}), Ju = /*@__PURE__*/ U("$ZodNanoID", (e, t) => {
	if (t.length !== void 0 && (!Number.isInteger(t.length) || t.length < 1)) throw Error(`Invalid nanoid length: ${t.length}`);
	t.pattern ??= t.length === void 0 ? Fl : Il(t.length), Fu.init(e, t);
}), Yu = /*@__PURE__*/ U("$ZodCUID", (e, t) => {
	t.pattern ??= Al, Fu.init(e, t);
}), Xu = /*@__PURE__*/ U("$ZodCUID2", (e, t) => {
	t.pattern ??= jl, Fu.init(e, t);
}), Zu = /*@__PURE__*/ U("$ZodULID", (e, t) => {
	t.pattern ??= Ml, Fu.init(e, t);
}), Qu = /*@__PURE__*/ U("$ZodXID", (e, t) => {
	t.pattern ??= Nl, Fu.init(e, t);
}), $u = /*@__PURE__*/ U("$ZodKSUID", (e, t) => {
	t.pattern ??= Pl, Fu.init(e, t);
}), ed = /*@__PURE__*/ U("$ZodISODateTime", (e, t) => {
	t.pattern ??= nu(t), Fu.init(e, t);
}), td = /*@__PURE__*/ U("$ZodISODate", (e, t) => {
	t.pattern ??= $l, Fu.init(e, t);
}), nd = /*@__PURE__*/ U("$ZodISOTime", (e, t) => {
	t.pattern ??= tu(t), Fu.init(e, t);
}), rd = /*@__PURE__*/ U("$ZodISODuration", (e, t) => {
	t.pattern ??= Ll, Fu.init(e, t);
}), id = /*@__PURE__*/ U("$ZodIPv4", (e, t) => {
	t.pattern ??= Ul, Fu.init(e, t);
}), ad = /^[0-9a-fA-F:.]+$/;
function od(e) {
	return ad.test(e) ? zu(`http://[${e}]`) : !1;
}
var sd = /*@__PURE__*/ U("$ZodIPv6", (e, t) => {
	t.pattern ??= Wl, Fu.init(e, t), e._zod.check = (n) => {
		od(n.value) || n.issues.push({
			code: "invalid_format",
			format: "ipv6",
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), cd = /*@__PURE__*/ U("$ZodCIDRv4", (e, t) => {
	t.pattern ??= Gl, Fu.init(e, t);
});
function ld(e) {
	let t = e.split("/");
	if (t.length !== 2) return !1;
	let [n, r] = t;
	if (!r) return !1;
	let i = Number(r);
	return `${i}` !== r || i < 0 || i > 128 ? !1 : od(n);
}
var ud = /*@__PURE__*/ U("$ZodCIDRv6", (e, t) => {
	t.pattern ??= Kl, Fu.init(e, t), e._zod.check = (n) => {
		ld(n.value) || n.issues.push({
			code: "invalid_format",
			format: "cidrv6",
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
});
function dd(e) {
	if (e === "") return !0;
	if (/\s/.test(e) || e.length % 4 != 0) return !1;
	try {
		return atob(e), !0;
	} catch {
		return !1;
	}
}
var fd = /^[0-9a-zA-Z+/]*={0,2}$/, pd = /*@__PURE__*/ U("$ZodBase64", (e, t) => {
	t.pattern ??= fd, Fu.init(e, t), e._zod.check = (n) => {
		dd(n.value) || n.issues.push({
			code: "invalid_format",
			format: "base64",
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), md = /^[A-Za-z0-9_-]*$/;
function hd(e) {
	if (!md.test(e)) return !1;
	let t = e.replace(/[-_]/g, (e) => e === "-" ? "+" : "/");
	return dd(t.padEnd(Math.ceil(t.length / 4) * 4, "="));
}
var gd = /*@__PURE__*/ U("$ZodBase64URL", (e, t) => {
	t.pattern ??= md, Fu.init(e, t), e._zod.check = (n) => {
		hd(n.value) || n.issues.push({
			code: "invalid_format",
			format: "base64url",
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), _d = /*@__PURE__*/ U("$ZodE164", (e, t) => {
	t.pattern ??= Xl, Fu.init(e, t);
});
function vd(e, t = null) {
	try {
		let n = e.split(".");
		if (n.length !== 3) return !1;
		let [r] = n;
		if (!r) return !1;
		let i = JSON.parse(atob(r));
		return !("typ" in i && i?.typ !== "JWT" || !i.alg || t && (!("alg" in i) || i.alg !== t));
	} catch {
		return !1;
	}
}
var yd = /*@__PURE__*/ U("$ZodJWT", (e, t) => {
	Fu.init(e, t), e._zod.check = (n) => {
		vd(n.value, t.alg) || n.issues.push({
			code: "invalid_format",
			format: "jwt",
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), bd = /*@__PURE__*/ U("$ZodNumber", (e, t) => {
	Au.init(e, t), e._zod.pattern = au, e._zod.parse = (n, r) => {
		if (t.coerce) try {
			n.value = Number(n.value);
		} catch {}
		let i = n.value;
		if (typeof i == "number" && !Number.isNaN(i) && Number.isFinite(i)) return n;
		let a = typeof i == "number" ? Number.isNaN(i) ? "NaN" : Number.isFinite(i) ? void 0 : String(i) : void 0;
		return n.issues.push({
			expected: "number",
			code: "invalid_type",
			input: i,
			inst: e,
			...a ? { received: a } : {}
		}), n;
	};
}), xd = /*@__PURE__*/ U("$ZodNumberFormat", (e, t) => {
	gu.init(e, t), bd.init(e, t);
}), Sd = /*@__PURE__*/ U("$ZodBoolean", (e, t) => {
	Au.init(e, t), e._zod.pattern = ou, e._zod.parse = (n, r) => {
		if (t.coerce) try {
			n.value = !!n.value;
		} catch {}
		let i = n.value;
		return typeof i == "boolean" || n.issues.push({
			expected: "boolean",
			code: "invalid_type",
			input: i,
			inst: e
		}), n;
	};
}), Cd = /*@__PURE__*/ U("$ZodNull", (e, t) => {
	Au.init(e, t), e._zod.pattern = su, e._zod.values = /* @__PURE__ */ new Set([null]), e._zod.parse = (t, n) => {
		let r = t.value;
		return r === null || t.issues.push({
			expected: "null",
			code: "invalid_type",
			input: r,
			inst: e
		}), t;
	};
}), wd = /*@__PURE__*/ U("$ZodUnknown", (e, t) => {
	Au.init(e, t), e._zod.parse = (e) => e;
}), Td = /*@__PURE__*/ U("$ZodNever", (e, t) => {
	Au.init(e, t), e._zod.parse = (t, n) => (t.issues.push({
		expected: "never",
		code: "invalid_type",
		input: t.value,
		inst: e
	}), t);
});
function Ed(e, t, n) {
	e.issues.length && t.issues.push(...Tc(n, e.issues)), t.value[n] = e.value;
}
var Dd = /*@__PURE__*/ U("$ZodArray", (e, t) => {
	Au.init(e, t);
	let n = $c.memoizer;
	n?.attach(e), e._zod.parse = (r, i) => {
		let a = r.value;
		if (!Array.isArray(a)) return r.issues.push({
			expected: "array",
			code: "invalid_type",
			input: a,
			inst: e
		}), r;
		r.value = n ? n.alloc(e, r, Array(a.length), i) : Array(a.length);
		let o = [], s = i?.abortEarly;
		for (let e = 0; e < a.length; e++) {
			let n = a[e], c = t.element._zod.run({
				value: n,
				issues: []
			}, i);
			if (c instanceof Promise) o.push(c.then((t) => Ed(t, r, e)));
			else if (Ed(c, r, e), s && c.issues.length !== 0 && Cc(c)) break;
		}
		return o.length ? Promise.all(o).then(() => r) : r;
	};
});
function Od(e, t, n, r, i, a) {
	let o = n in r, s = a === "optional";
	if (o || !s || i !== "optional") {
		if (e.issues.length) {
			if (i !== void 0 && s && !o) return;
			t.issues.push(...Tc(n, e.issues));
		}
		!o && i === void 0 ? e.issues.length || t.issues.push({
			code: "invalid_type",
			expected: "nonoptional",
			input: void 0,
			path: [n]
		}) : e.value === void 0 ? (o || i === "defaulted" && !s) && (t.value[n] = void 0) : t.value[n] = e.value;
	}
}
var kd = [];
function Ad(e) {
	let t = Object.keys(e.shape), n = Object.getOwnPropertySymbols(e.shape), r = n.length ? n : kd, i = r.length ? [...t, ...r] : t;
	for (let t of i) if (!e.shape?.[t]?._zod?.traits?.has("$ZodType")) throw Error(`Invalid element at key "${String(t)}": expected a Zod schema`);
	let a = dc(e.shape);
	return {
		...e,
		allKeys: i,
		symbolKeys: r,
		keySet: new Set(t),
		numKeys: t.length,
		optionalKeys: new Set(a)
	};
}
function jd(e, t, n, r, i, a, o) {
	let s = [], c = i.keySet, l = i.catchall._zod, u = l.def.type, d = l.optin, f = l.optout, p = 0;
	for (let i in t) {
		if (o && n.issues.length !== p) {
			if (Cc(n, p)) break;
			p = n.issues.length;
		}
		if (c.has(i)) continue;
		if (i === "__proto__") {
			u === "never" && s.push(i);
			continue;
		}
		if (u === "never") {
			s.push(i);
			continue;
		}
		let a = l.run({
			value: t[i],
			issues: []
		}, r);
		a instanceof Promise ? e.push(a.then((e) => Od(e, n, i, t, d, f))) : Od(a, n, i, t, d, f);
	}
	return s.length && n.issues.push({
		code: "unrecognized_keys",
		keys: s,
		input: t,
		inst: a,
		continue: !0
	}), e.length ? Promise.all(e).then(() => n) : n;
}
var Md = /*@__PURE__*/ U("$ZodObject", (e, t) => {
	Au.init(e, t);
	let n = Object.getOwnPropertyDescriptor(t, "shape"), r = n?.get ? n.get.raw : t.shape ?? {};
	if (r) {
		let e = () => {
			let n = { ...r };
			return Object.defineProperty(t, "shape", { value: n }), e.raw = n, n;
		};
		e.raw = r, Object.defineProperty(t, "shape", { get: e });
	}
	let i = Bs(() => Ad(t));
	Uc(e, "propValues", (e) => {
		let t = e.def.shape, n = {};
		for (let e in t) {
			let r = t[e]._zod;
			if (r.values) {
				Object.prototype.hasOwnProperty.call(n, e) || Ks(n, e, /* @__PURE__ */ new Set());
				for (let t of r.values) n[e].add(t);
				r.optin !== void 0 && n[e].add(void 0);
			}
		}
		return n;
	});
	let a = rc, o = t.catchall, s, c = $c.memoizer;
	c?.attach(e), e._zod.parse = (t, n) => {
		s ??= i.value;
		let r = t.value;
		if (!a(r)) return t.issues.push({
			expected: "object",
			code: "invalid_type",
			input: r,
			inst: e
		}), t;
		t.value = c ? c.alloc(e, t, {}, n) : {};
		let l = [], u = s.shape, d = n?.abortEarly, f = t.issues.length;
		for (let e of s.allKeys) {
			if (d && t.issues.length !== f) {
				if (Cc(t, f)) break;
				f = t.issues.length;
			}
			if (e === "__proto__") continue;
			let i = u[e], a = i._zod.optin, o = i._zod.optout, s = i._zod.run({
				value: r[e],
				issues: []
			}, n);
			s instanceof Promise ? l.push(s.then((n) => Od(n, t, e, r, a, o))) : Od(s, t, e, r, a, o);
		}
		return o ? jd(l, r, t, n, i.value, e, d === !0) : l.length ? Promise.all(l).then(() => t) : t;
	};
}), Nd = /*@__PURE__*/ U("$ZodObjectJIT", (e, t) => {
	Md.init(e, t);
	let n = e._zod.parse, r = Bs(() => Ad(t)), i = $c.memoizer, a = (t) => {
		let n = r.value, a = n.symbolKeys, o = new Ou(["payload", "ctx"], {
			shape: t,
			inst: e,
			memo: i,
			syms: a
		}), s = (e) => `shape[${e}]._zod.run({ value: input[${e}], issues: [] }, ctx)`, c = (e, t) => `
          let ${e}_ab = false;
          for (let i = 0; i < ${e}.issues.length; i++) {
            const iss = ${e}.issues[i];
            iss.path = iss.path ? [${t}, ...iss.path] : [${t}];
            payload.issues.push(iss);
            if (iss.continue !== true) ${e}_ab = true;
          }
          if (${e}_ab && ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }`;
		o.write("const input = payload.value;");
		let l = Object.create(null), u = 0;
		for (let e of n.allKeys) l[e] = `key_${u++}`;
		o.write(i ? "const newResult = memo.alloc(inst, payload, {}, ctx);" : "const newResult = {};");
		for (let e of n.allKeys) {
			if (e === "__proto__") continue;
			let n = l[e], r = typeof e == "symbol" ? `syms[${a.indexOf(e)}]` : ec(e), i = `${r} in input`, u = t[e], d = u?._zod?.optin, f = d !== void 0, p = u?._zod?.optout === "optional";
			if (o.write(`const ${n} = ${s(r)};`), f && p) {
				let e = d === "optional" ? `${n}_present` : `${n}.value !== undefined || ${n}_present`;
				o.write(`
        const ${n}_present = ${i};
        if (!${n}.issues.length || ${n}_present) {
          if (${n}.issues.length) {${c(n, r)}
          }

          if (${e}) {
            newResult[${r}] = ${n}.value;
          }
        }

      `);
			} else f ? (o.write(`
        if (${n}.issues.length) {${c(n, r)}
        }
      `), d === "defaulted" ? o.write(`newResult[${r}] = ${n}.value;`) : o.write(`
        if (${n}.value !== undefined || ${i}) {
          newResult[${r}] = ${n}.value;
        }
      `)) : o.write(`
        const ${n}_present = ${i};
        if (${n}.issues.length) {${c(n, r)}
        }
        if (!${n}_present && !${n}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${r}]
          });
          if (ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }
        }

        if (${n}_present) {
          newResult[${r}] = ${n}.value;
        }

      `);
		}
		return o.write("payload.value = newResult;"), o.write("return payload;"), o.compile();
	}, o, s = rc, c = !$c.jitless, l = c && ic.value, u = t.catchall, d;
	e._zod.parse = (i, f) => {
		d ??= r.value;
		let p = i.value;
		return s(p) ? c && l && f?.async === !1 && f.jitless !== !0 ? (o ||= a(t.shape), i = o(i, f), u ? jd([], p, i, f, d, e, f?.abortEarly === !0) : i) : n(i, f) : (i.issues.push({
			expected: "object",
			code: "invalid_type",
			input: p,
			inst: e
		}), i);
	};
});
function Pd(e, t, n, r) {
	for (let n of e) if (n.issues.length === 0) return t.value = n.value, t;
	let i = e.filter((e) => !Cc(e));
	return i.length === 1 ? (t.value = i[0].value, i[0]) : (t.issues.push({
		code: "invalid_union",
		input: t.value,
		inst: n,
		errors: e.map((e) => e.issues.map((e) => Oc(e, r, el())))
	}), t);
}
var Fd = /*@__PURE__*/ U("$ZodUnion", (e, t) => {
	Au.init(e, t), Uc(e, "optin", (e) => e.def.options.some((e) => e._zod.optin === "defaulted") ? "defaulted" : e.def.options.some((e) => e._zod.optin !== void 0) ? "optional" : void 0), Uc(e, "optout", (e) => e.def.options.some((e) => e._zod.optout === "optional") ? "optional" : void 0), Uc(e, "values", (e) => {
		if (e.def.options.every((e) => e._zod.values)) return new Set(e.def.options.flatMap((e) => Array.from(e._zod.values)));
	}), Uc(e, "pattern", (e) => {
		if (e.def.options.every((e) => e._zod.pattern)) {
			let t = e.def.options.map((e) => e._zod.pattern);
			return RegExp(`^(${t.map((e) => Hs(e.source)).join("|")})$`);
		}
	});
	let n = t.options.length === 1 ? t.options[0]._zod.run : null;
	e._zod.parse = (r, i) => {
		if (n) return n(r, i);
		let a = !1, o = [];
		for (let e of t.options) {
			let t = e._zod.run({
				value: r.value,
				issues: []
			}, i);
			if (t instanceof Promise) o.push(t), a = !0;
			else {
				if (t.issues.length === 0) return t;
				o.push(t);
			}
		}
		return a ? Promise.all(o).then((t) => Pd(t, r, e, i)) : Pd(o, r, e, i);
	};
});
function Id(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e.options) {
		let r = n._zod.propValues?.[e.discriminator];
		if (!r || r.size === 0) throw Error(`Invalid discriminated union option at index "${e.options.indexOf(n)}"`);
		for (let e of r) if (t.has(e)) {
			if (e !== void 0) throw Error(`Duplicate discriminator value "${String(e)}"`);
			t.set(e, null);
		} else t.set(e, n);
	}
	return t;
}
var Ld = /*@__PURE__*/ U("$ZodDiscriminatedUnion", (e, t) => {
	t.inclusive = !1, Fd.init(e, t);
	let n = e._zod.parse;
	Uc(e, "propValues", (e) => {
		let t = {}, n = 0;
		for (let r of e.def.options) {
			let i = r._zod.propValues;
			if (!i || Object.keys(i).length === 0) throw Error(`Invalid discriminated union option at index "${e.def.options.indexOf(r)}"`);
			i[e.def.discriminator]?.has(void 0) && n++;
			for (let [e, n] of Object.entries(i)) {
				Object.prototype.hasOwnProperty.call(t, e) || Ks(t, e, /* @__PURE__ */ new Set());
				for (let r of n) t[e].add(r);
			}
		}
		return !e.def.unionFallback && n > 1 && t[e.def.discriminator]?.delete(void 0), t;
	}), t.options.forEach((e, n) => {
		let r = qs(e._zod.def);
		if (r && !Object.prototype.hasOwnProperty.call(r, t.discriminator)) throw Error(`Invalid discriminated union option at index "${n}"`);
	});
	let r = Bs(() => Id(t));
	e._zod.parse = (i, a) => {
		let o = i.value;
		if (!rc(o)) return i.issues.push({
			code: "invalid_type",
			expected: "object",
			input: o,
			inst: e
		}), i;
		let s = o?.[t.discriminator], c = r.value.get(s);
		return c && (s !== void 0 || a.direction !== "backward") ? c._zod.run(i, a) : t.unionFallback || a.direction === "backward" ? n(i, a) : (i.issues.push({
			code: "invalid_union",
			errors: [],
			note: "No matching discriminator",
			discriminator: t.discriminator,
			options: Array.from(r.value.keys()).filter((e) => r.value.get(e) !== null),
			input: o,
			path: [t.discriminator],
			inst: e
		}), i);
	};
}), Rd = /*@__PURE__*/ U("$ZodIntersection", (e, t) => {
	Au.init(e, t), e._zod.parse = (e, n) => {
		let r = e.value, i = t.left._zod.run({
			value: r,
			issues: []
		}, n), a = t.right._zod.run({
			value: r,
			issues: []
		}, n);
		return i instanceof Promise || a instanceof Promise ? Promise.all([i, a]).then(([t, n]) => Bd(e, t, n)) : Bd(e, i, a);
	};
});
function zd(e, t) {
	if (e === t || e instanceof Date && t instanceof Date && +e == +t) return {
		valid: !0,
		data: e
	};
	if (ac(e) && ac(t)) {
		let n = Object.keys(t), r = Object.keys(e).filter((e) => n.indexOf(e) !== -1), i = {
			...e,
			...t
		};
		Object.prototype.hasOwnProperty.call(i, "__proto__") && delete i.__proto__;
		for (let n of r) {
			if (n === "__proto__") continue;
			let r = zd(e[n], t[n]);
			if (!r.valid) return {
				valid: !1,
				mergeErrorPath: [n, ...r.mergeErrorPath]
			};
			i[n] = r.data;
		}
		return {
			valid: !0,
			data: i
		};
	}
	if (Array.isArray(e) && Array.isArray(t)) {
		if (e.length !== t.length) return {
			valid: !1,
			mergeErrorPath: []
		};
		let n = [];
		for (let r = 0; r < e.length; r++) {
			let i = e[r], a = t[r], o = zd(i, a);
			if (!o.valid) return {
				valid: !1,
				mergeErrorPath: [r, ...o.mergeErrorPath]
			};
			n.push(o.data);
		}
		return {
			valid: !0,
			data: n
		};
	}
	return {
		valid: !1,
		mergeErrorPath: []
	};
}
function Bd(e, t, n) {
	let r = /* @__PURE__ */ new Map(), i, a = /* @__PURE__ */ new Map(), o = (e, t) => {
		let n;
		if (e.code === "unrecognized_keys" && !e.path?.length) i ??= e, n = e.keys;
		else if (e.code === "invalid_key" && e.origin === "record" && e.path?.length === 1) {
			let t = String(e.path[0]);
			a.has(t) || a.set(t, e), n = [t];
		} else return !1;
		for (let e of n) r.has(e) || r.set(e, {}), r.get(e)[t] = !0;
		return !0;
	};
	for (let n of t.issues) o(n, "l") || e.issues.push(n);
	for (let t of n.issues) o(t, "r") || e.issues.push(t);
	let s = [...r].filter(([, e]) => e.l && e.r).map(([e]) => e);
	if (s.length) {
		let t = i ? s.filter((e) => i.keys.includes(e)) : [];
		t.length && e.issues.push({
			...i,
			keys: t
		});
		for (let n of s) !t.includes(n) && a.has(n) && e.issues.push(a.get(n));
	}
	let c = zd(t.value, n.value);
	if (!c.valid) {
		if (Cc(e)) return e;
		throw Error(`Unmergable intersection. Error path: ${JSON.stringify(c.mergeErrorPath)}`);
	}
	return e.value = c.data, e;
}
var Vd = /*@__PURE__*/ U("$ZodTuple", (e, t) => {
	Au.init(e, t);
	let n = t.items, r = $c.memoizer;
	r?.attach(e), e._zod.parse = (i, a) => {
		let o = i.value;
		if (!Array.isArray(o)) return i.issues.push({
			input: o,
			inst: e,
			expected: "tuple",
			code: "invalid_type"
		}), i;
		i.value = r ? r.alloc(e, i, [], a) : [];
		let s = [], c = Hd(n, "optin"), l = Hd(n, "optout");
		if (!t.rest) {
			if (o.length < c) return i.issues.push({
				code: "too_small",
				minimum: c,
				inclusive: !0,
				input: o,
				inst: e,
				origin: "array"
			}), i;
			o.length > n.length && i.issues.push({
				code: "too_big",
				maximum: n.length,
				inclusive: !0,
				input: o,
				inst: e,
				origin: "array"
			});
		}
		let u = Array(n.length), d = t.rest ? a?.abortEarly : void 0, f = !1;
		for (let e = 0; e < n.length; e++) {
			let t = n[e]._zod.run({
				value: o[e],
				issues: []
			}, a);
			t instanceof Promise ? s.push(t.then((t) => {
				u[e] = t;
			})) : (u[e] = t, d && !f && t.issues.length && (f = Cc(t)));
		}
		if (t.rest && !f) {
			let e = n.length - 1, r = o.slice(n.length), c = i.issues.length;
			for (let n of r) {
				if (d && i.issues.length !== c) {
					if (Cc(i, c)) break;
					c = i.issues.length;
				}
				e++;
				let r = t.rest._zod.run({
					value: n,
					issues: []
				}, a);
				r instanceof Promise ? s.push(r.then((t) => Ud(t, i, e))) : Ud(r, i, e);
			}
		}
		return s.length ? Promise.all(s).then(() => Wd(u, i, n, o, l)) : Wd(u, i, n, o, l);
	};
});
function Hd(e, t) {
	for (let n = e.length - 1; n >= 0; n--) if (!(t === "optin" ? e[n]._zod.optin !== void 0 : e[n]._zod.optout === "optional")) return n + 1;
	return 0;
}
function Ud(e, t, n) {
	e.issues.length && t.issues.push(...Tc(n, e.issues)), t.value[n] = e.value;
}
function Wd(e, t, n, r, i) {
	for (let a = 0; a < n.length; a++) {
		let o = e[a], s = a < r.length;
		if (!s && a >= i && n[a]._zod.optin === "optional") {
			t.value.length = a;
			break;
		}
		if (o.issues.length) {
			if (!s && a >= i) {
				t.value.length = a;
				break;
			}
			t.issues.push(...Tc(a, o.issues));
		}
		t.value[a] = o.value;
	}
	for (let e = t.value.length - 1; e >= r.length && n[e]._zod.optout === "optional" && t.value[e] === void 0; e--) t.value.length = e;
	return t;
}
var Gd = /*@__PURE__*/ U("$ZodRecord", (e, t) => {
	Au.init(e, t);
	let n = $c.memoizer;
	n?.attach(e), e._zod.parse = (r, i) => {
		let a = r.value;
		if (!ac(a)) return r.issues.push({
			expected: "record",
			code: "invalid_type",
			input: a,
			inst: e
		}), r;
		let o = [], s = t.keyType._zod.values;
		if (s && !t.partial) {
			r.value = n ? n.alloc(e, r, {}, i) : {};
			let c = /* @__PURE__ */ new Set();
			for (let n of s) if (typeof n == "string" || typeof n == "number" || typeof n == "symbol") {
				if (c.add(typeof n == "number" ? n.toString() : n), n === "__proto__") continue;
				let s = t.keyType._zod.run({
					value: n,
					issues: []
				}, i);
				if (s instanceof Promise) throw Error("Async schemas not supported in object keys currently");
				if (s.issues.length) {
					r.issues.push({
						code: "invalid_key",
						origin: "record",
						issues: s.issues.map((e) => Oc(e, i, el())),
						input: n,
						path: [n],
						inst: e
					});
					continue;
				}
				let l = s.value;
				if (l === "__proto__") continue;
				let u = t.valueType._zod.run({
					value: a[n],
					issues: []
				}, i);
				u instanceof Promise ? o.push(u.then((e) => {
					e.issues.length && r.issues.push(...Tc(n, e.issues)), r.value[l] = e.value;
				})) : (u.issues.length && r.issues.push(...Tc(n, u.issues)), r.value[l] = u.value);
			}
			let l;
			for (let e in a) if (!c.has(e)) {
				if (t.mode === "loose") {
					if (e === "__proto__") continue;
					r.value[e] = a[e];
				} else l ??= [], l.push(e);
			}
			l && l.length > 0 && r.issues.push({
				code: "unrecognized_keys",
				input: a,
				inst: e,
				keys: l,
				continue: !0
			});
		} else {
			r.value = n ? n.alloc(e, r, {}, i) : {};
			let c;
			for (let n of Reflect.ownKeys(a)) {
				if (n === "__proto__" || !Object.prototype.propertyIsEnumerable.call(a, n)) continue;
				let l = t.keyType._zod.run({
					value: n,
					issues: []
				}, i);
				if (l instanceof Promise) throw Error("Async schemas not supported in object keys currently");
				if (typeof n == "string" && au.test(n) && l.issues.length) {
					let e = t.keyType._zod.run({
						value: Number(n),
						issues: []
					}, i);
					if (e instanceof Promise) throw Error("Async schemas not supported in object keys currently");
					e.issues.length === 0 && (l = e);
				}
				if (l.issues.length) {
					t.mode === "loose" ? r.value[n] = a[n] : s ? (c ??= [], c.push(n)) : r.issues.push({
						code: "invalid_key",
						origin: "record",
						issues: l.issues.map((e) => Oc(e, i, el())),
						input: n,
						path: [n],
						inst: e
					});
					continue;
				}
				let u = l.value;
				if (u === "__proto__") continue;
				let d = t.valueType._zod.run({
					value: a[n],
					issues: []
				}, i);
				d instanceof Promise ? o.push(d.then((e) => {
					e.issues.length && r.issues.push(...Tc(n, e.issues)), r.value[u] = e.value;
				})) : (d.issues.length && r.issues.push(...Tc(n, d.issues)), r.value[u] = d.value);
			}
			c && c.length > 0 && r.issues.push({
				code: "unrecognized_keys",
				input: a,
				inst: e,
				keys: c,
				continue: !0
			});
		}
		return o.length ? Promise.all(o).then(() => r) : r;
	};
}), Kd = /*@__PURE__*/ U("$ZodEnum", (e, t) => {
	Au.init(e, t);
	let n = Is(t.entries), r = new Set(n);
	e._zod.values = r, Uc(e, "pattern", (e) => {
		let t = Is(e.def.entries).filter((e) => sc.has(typeof e));
		return RegExp(t.length ? `^(${t.map((e) => cc(e.toString())).join("|")})$` : "^[^\\s\\S]$");
	}), e._zod.parse = (t, i) => {
		let a = t.value;
		return r.has(a) || t.issues.push({
			code: "invalid_value",
			values: n,
			input: a,
			inst: e
		}), t;
	};
}), qd = /*@__PURE__*/ U("$ZodLiteral", (e, t) => {
	Au.init(e, t);
	let n = new Set(t.values);
	e._zod.values = n, Uc(e, "pattern", (e) => {
		let t = e.def.values;
		return RegExp(t.length ? `^(${t.map((e) => typeof e == "string" ? cc(e) : e ? cc(e.toString()) : String(e)).join("|")})$` : "^[^\\s\\S]$");
	}), e._zod.parse = (r, i) => {
		let a = r.value;
		return n.has(a) || r.issues.push({
			code: "invalid_value",
			values: t.values,
			input: a,
			inst: e
		}), r;
	};
}), Jd = /*@__PURE__*/ U("$ZodTransform", (e, t) => {
	Au.init(e, t), e._zod.optin = "optional", $c.memoizer?.guard(e), e._zod.parse = (n, r) => {
		if (r.direction === "backward") throw new Qc(e.constructor.name);
		let i = t.transform(n.value, n);
		if (r.async) return (i instanceof Promise ? i : Promise.resolve(i)).then((e) => (n.value = e, n));
		if (i instanceof Promise) throw new Zc();
		return n.value = i, n;
	};
});
function Yd(e, t) {
	return e.value = t.issues.length ? void 0 : t.value, e;
}
var Xd = /*@__PURE__*/ U("$ZodOptional", (e, t) => {
	Au.init(e, t), Uc(e, "optin", (e) => e.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional"), e._zod.optout = "optional", Uc(e, "values", (e) => {
		let t = e.def.innerType._zod.values;
		return t ? /* @__PURE__ */ new Set([...t, void 0]) : void 0;
	}), Uc(e, "pattern", (e) => {
		let t = e.def.innerType._zod.pattern;
		return t ? RegExp(`^(${Hs(t.source)})?$`) : void 0;
	}), e._zod.parse = (e, n) => {
		if (e.value === void 0) {
			if (t.innerType._zod.optin !== "defaulted") return e;
			let r = t.innerType._zod.run({
				value: e.value,
				issues: []
			}, n);
			return r instanceof Promise ? r.then((t) => Yd(e, t)) : Yd(e, r);
		}
		return t.innerType._zod.run(e, n);
	};
}), Zd = /*@__PURE__*/ U("$ZodExactOptional", (e, t) => {
	Xd.init(e, t), Uc(e, "values", (e) => e.def.innerType._zod.values), Uc(e, "pattern", (e) => e.def.innerType._zod.pattern), e._zod.parse = (e, n) => t.innerType._zod.run(e, n);
}), Qd = /*@__PURE__*/ U("$ZodNullable", (e, t) => {
	Au.init(e, t), Uc(e, "optin", (e) => e.def.innerType._zod.optin), Uc(e, "optout", (e) => e.def.innerType._zod.optout), Uc(e, "pattern", (e) => {
		let t = e.def.innerType._zod.pattern;
		return t ? RegExp(`^(${Hs(t.source)}|null)$`) : void 0;
	}), Uc(e, "values", (e) => e.def.innerType._zod.values ? /* @__PURE__ */ new Set([...e.def.innerType._zod.values, null]) : void 0), e._zod.parse = (e, n) => e.value === null ? e : t.innerType._zod.run(e, n);
}), $d = /*@__PURE__*/ U("$ZodDefault", (e, t) => {
	Au.init(e, t), e._zod.optin = "defaulted", Uc(e, "values", (e) => e.def.innerType._zod.values), e._zod.parse = (e, n) => {
		if (n.direction === "backward") return t.innerType._zod.run(e, n);
		if (e.value === void 0) return e.value = t.defaultValue, e;
		let r = t.innerType._zod.run(e, n);
		return r instanceof Promise ? r.then((e) => ef(e, t)) : ef(r, t);
	};
});
function ef(e, t) {
	return e.value === void 0 && (e.value = t.defaultValue), e;
}
var tf = /*@__PURE__*/ U("$ZodPrefault", (e, t) => {
	Au.init(e, t), e._zod.optin = "defaulted", Uc(e, "values", (e) => e.def.innerType._zod.values), e._zod.parse = (e, n) => (n.direction === "backward" || e.value === void 0 && (e.value = t.defaultValue), t.innerType._zod.run(e, n));
}), nf = /*@__PURE__*/ U("$ZodNonOptional", (e, t) => {
	Au.init(e, t), Uc(e, "values", (e) => {
		let t = e.def.innerType._zod.values;
		return t ? new Set([...t].filter((e) => e !== void 0)) : void 0;
	}), e._zod.parse = (n, r) => {
		let i = t.innerType._zod.run(n, r);
		return i instanceof Promise ? i.then((t) => rf(t, e)) : rf(i, e);
	};
});
function rf(e, t) {
	return !e.issues.length && e.value === void 0 && e.issues.push({
		code: "invalid_type",
		expected: "nonoptional",
		input: e.value,
		inst: t
	}), e;
}
function af(e, t, n, r) {
	return t.issues.length ? (e.value = n.catchValue({
		...t,
		value: e.value,
		error: { issues: t.issues.map((e) => Oc(e, r, el())) },
		input: e.value
	}), e) : (e.value = t.value, t.memo && (e.memo = !0), e);
}
var of = /*@__PURE__*/ U("$ZodCatch", (e, t) => {
	Au.init(e, t), Uc(e, "optin", (e) => e.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional"), Uc(e, "optout", (e) => e.def.innerType._zod.optout), Uc(e, "values", (e) => e.def.innerType._zod.values), e._zod.parse = (e, n) => {
		if (n.direction === "backward") return t.innerType._zod.run(e, n);
		let r = t.innerType._zod.run({
			value: e.value,
			issues: []
		}, n);
		return r instanceof Promise ? r.then((r) => af(e, r, t, n)) : af(e, r, t, n);
	};
}), sf = /*@__PURE__*/ U("$ZodPipe", (e, t) => {
	Au.init(e, t), Uc(e, "values", (e) => e.def.in._zod.values), Uc(e, "optin", (e) => e.def.in._zod.optin), Uc(e, "optout", (e) => e.def.out._zod.optout), Uc(e, "propValues", (e) => e.def.in._zod.propValues), e._zod.parse = (e, n) => {
		if (n.direction === "backward") {
			let r = t.out._zod.run(e, n);
			return r instanceof Promise ? r.then((e) => cf(e, t.in, n)) : cf(r, t.in, n);
		}
		let r = t.in._zod.run(e, n);
		return r instanceof Promise ? r.then((e) => cf(e, t.out, n)) : cf(r, t.out, n);
	};
});
function cf(e, t, n) {
	return e.issues.some((e) => e.code !== "unrecognized_keys") ? (e.aborted = !0, e) : t._zod.run({
		value: e.value,
		issues: e.issues
	}, n);
}
var lf = /*@__PURE__*/ U("$ZodReadonly", (e, t) => {
	Au.init(e, t), Uc(e, "propValues", (e) => e.def.innerType._zod.propValues), Uc(e, "values", (e) => e.def.innerType._zod.values), Uc(e, "optin", (e) => e.def.innerType?._zod?.optin), Uc(e, "optout", (e) => e.def.innerType?._zod?.optout), e._zod.parse = (e, n) => {
		if (n.direction === "backward") return t.innerType._zod.run(e, n);
		let r = t.innerType._zod.run(e, n);
		return r instanceof Promise ? r.then(uf) : uf(r);
	};
});
function uf(e) {
	return e.memo || (e.value = Object.freeze(e.value)), e;
}
var df = /*@__PURE__*/ U("$ZodLazy", (e, t) => {
	Au.init(e, t), Gs(e._zod, "innerType", () => {
		let e = t;
		return e._cachedInner ||= t.getter(), e._cachedInner;
	}), Uc(e, "pattern", (e) => e.innerType?._zod?.pattern), Uc(e, "propValues", (e) => e.innerType?._zod?.propValues), Uc(e, "optin", (e) => e.innerType?._zod?.optin ?? void 0), Uc(e, "optout", (e) => e.innerType?._zod?.optout ?? void 0), e._zod.parse = (t, n) => e._zod.innerType._zod.run(t, n);
}), ff = /*@__PURE__*/ U("$ZodCustom", (e, t) => {
	uu.init(e, t), Au.init(e, t), e._zod.parse = (e, t) => e, e._zod.check = (n) => {
		let r = n.value, i = t.fn(r);
		if (i instanceof Promise) return i.then((t) => pf(t, n, r, e));
		pf(i, n, r, e);
	};
});
function pf(e, t, n, r) {
	if (!e) {
		let e = {
			code: "custom",
			input: n,
			inst: r,
			path: [...r._zod.def.path ?? []],
			continue: !r._zod.def.abort
		};
		r._zod.def.params && (e.params = r._zod.def.params), t.issues.push(Nc(e));
	}
}
//#endregion
//#region ../../node_modules/.pnpm/zod@4.6.5/node_modules/zod/v4/core/memoizer.js
var mf = class extends Error {
	constructor() {
		super("Cannot parse a reference cycle that closes through a transform"), this.name = "ZodCyclicError";
	}
}, hf = "~memo", gf = [];
function _f(e) {
	return typeof e == "object" && !!e;
}
function vf(e) {
	return e.map((e) => e.path ? {
		...e,
		path: e.path.slice()
	} : { ...e });
}
var yf = /*@__PURE__*/ new WeakMap(), bf = 0, xf = 1, Sf = 2;
function Cf(e, t, n) {
	let r = yf.get(e);
	if (r !== void 0) return r ? Sf : bf;
	if (t.has(e)) return Sf;
	t.add(e);
	let i = bf, a = (e) => {
		if (i !== Sf && e?._zod) {
			let r = Cf(e, t, n);
			r > i && (i = r);
		}
	}, o = (e, r) => {
		let i = bf;
		for (let a of Reflect.ownKeys(e)) {
			let o = Object.getOwnPropertyDescriptor(e, a);
			if (r && !o.enumerable) continue;
			let s = o.get ? xf : o.value?._zod ? Cf(o.value, t, n) : bf;
			s > i && (i = s);
		}
		return i;
	}, s = (e) => {
		e > i && (i = e);
	}, c = e._zod.def;
	switch (c.type) {
		case "object": {
			let e = qs(c);
			s(e ? o(e, !0) : xf), a(c.catchall);
			break;
		}
		case "array":
			a(c.element);
			break;
		case "tuple":
			for (let e of c.items) a(e);
			a(c.rest);
			break;
		case "record":
		case "map":
			a(c.keyType), a(c.valueType);
			break;
		case "set":
			a(c.valueType);
			break;
		case "union":
			for (let e of c.options) a(e);
			break;
		case "intersection":
			a(c.left), a(c.right);
			break;
		case "optional":
		case "nullable":
		case "default":
		case "prefault":
		case "catch":
		case "readonly":
		case "nonoptional":
		case "promise":
		case "success":
			a(c.innerType);
			break;
		case "pipe":
			a(c.in), a(c.out);
			break;
		case "function":
			a(c.input), a(c.output);
			break;
		case "lazy": {
			let r = c._cachedInner ?? (n ? e._zod.innerType : void 0);
			s(r ? Cf(r, t, !1) : xf);
			break;
		}
		case "template_literal":
		case "string":
		case "number":
		case "int":
		case "boolean":
		case "bigint":
		case "symbol":
		case "undefined":
		case "null":
		case "void":
		case "never":
		case "any":
		case "unknown":
		case "date":
		case "nan":
		case "enum":
		case "literal":
		case "file":
		case "transform":
		case "custom": break;
		default: for (let e in c) {
			let t = Object.getOwnPropertyDescriptor(c, e);
			if (!t || t.get) continue;
			let n = t.value;
			if (n && typeof n == "object") {
				if (n._zod) a(n);
				else if (Array.isArray(n)) for (let e of n) a(e);
			}
		}
	}
	return t.delete(e), wf(e, i);
}
function wf(e, t) {
	return t !== xf && yf.set(e, t === Sf), t;
}
function Tf(e, t) {
	let n = e.buckets.get(t);
	return n || (n = /* @__PURE__ */ new WeakMap(), e.buckets.set(t, n)), n;
}
var Ef, Df = [], Of = {
	alloc(e, t, n) {
		let r = Ef;
		if (!r) return n;
		Ef = void 0;
		let i = {
			value: n,
			issues: null
		};
		return r.set(t.value, i), Df.push(i), n;
	},
	guard(e) {
		var t;
		(t = e._zod).deferred ?? (t.deferred = []), e._zod.deferred.push(() => {
			let t = e._zod.parse, n = (e, n) => {
				if (n.direction !== "backward" && Af(n, e.value)) throw new mf();
				return t(e, n);
			};
			e._zod.parse = n, e._zod.run === t && (e._zod.run = n);
		});
	},
	attach(e) {
		var t;
		let n, r = !1, i, a;
		(t = e._zod).deferred ?? (t.deferred = []), e._zod.deferred.push(() => {
			let t = e._zod.parse, o = (s, c) => {
				if (n === void 0) {
					let i = Cf(e, /* @__PURE__ */ new Set(), !1);
					if (i === bf) return e._zod.parse = t, e._zod.run === o && (e._zod.run = t), t(s, c);
					i === Sf || r ? n = !0 : r = !0;
				}
				let l = s.value;
				if (!_f(l)) return t(s, c);
				let u = c[hf];
				u || (u = {
					buckets: /* @__PURE__ */ new WeakMap(),
					backEdges: void 0
				}, c[hf] = u);
				let d;
				i === c ? d = a : (d = Tf(u, e), i = c, a = d);
				let f = d.get(l);
				if (f) return s.value = f.value, f.issues ? f.issues.length && s.issues.push(...vf(f.issues)) : (s.memo = !0, u.backEdges ?? (u.backEdges = /* @__PURE__ */ new WeakSet()), u.backEdges.add(f.value)), s;
				Ef = d;
				let p = Df.length, m = t(s, c);
				Ef = void 0;
				let h = Df.length > p ? Df.pop() : void 0;
				return m instanceof Promise ? m.then((e) => (h && (h.issues = e.issues.length ? vf(e.issues) : gf), e)) : (h && (h.issues = m.issues.length ? vf(m.issues) : gf), m);
			};
			e._zod.parse = o, e._zod.run === t && (e._zod.run = o);
		});
	}
};
function kf() {
	return Of;
}
function Af(e, t) {
	let n = e[hf]?.backEdges;
	return n !== void 0 && _f(t) && n.has(t);
}
//#endregion
//#region ../../node_modules/.pnpm/zod@4.6.5/node_modules/zod/v4/locales/en.js
var jf = () => {
	let e = {
		string: {
			unit: "characters",
			verb: "to have"
		},
		file: {
			unit: "bytes",
			verb: "to have"
		},
		array: {
			unit: "items",
			verb: "to have"
		},
		set: {
			unit: "items",
			verb: "to have"
		},
		map: {
			unit: "entries",
			verb: "to have"
		}
	};
	function t(t) {
		return e[t] ?? null;
	}
	let n = {
		regex: "input",
		email: "email address",
		url: "URL",
		emoji: "emoji",
		uuid: "UUID",
		uuidv4: "UUIDv4",
		uuidv6: "UUIDv6",
		nanoid: "nanoid",
		guid: "GUID",
		cuid: "cuid",
		cuid2: "cuid2",
		ulid: "ULID",
		xid: "XID",
		ksuid: "KSUID",
		datetime: "ISO datetime",
		date: "ISO date",
		time: "ISO time",
		duration: "ISO duration",
		ipv4: "IPv4 address",
		ipv6: "IPv6 address",
		mac: "MAC address",
		cidrv4: "IPv4 range",
		cidrv6: "IPv6 range",
		base64: "base64-encoded string",
		base64url: "base64url-encoded string",
		json_string: "JSON string",
		e164: "E.164 number",
		currency_code: "currency code",
		credit_card: "credit card number",
		iban: "IBAN",
		jwt: "JWT",
		template_literal: "input"
	}, r = { nan: "NaN" };
	function i(e, t) {
		return e === "number" && typeof t == "number" && !Number.isFinite(t) ? String(t) : r[e] ?? e;
	}
	return (e) => {
		switch (e.code) {
			case "invalid_type": return `Invalid input: expected ${i(e.expected)}, received ${i(Mc(e.input), e.input)}`;
			case "invalid_value": return e.values.length === 1 ? `Invalid input: expected ${uc(e.values[0])}` : `Invalid option: expected one of ${Ls(e.values, "|")}`;
			case "too_big": {
				let n = e.exact ? "exactly " : e.inclusive ? "<=" : "<", r = t(e.origin);
				return r ? `Too big: expected ${e.origin ?? "value"} to have ${n}${e.maximum.toString()} ${r.unit ?? "elements"}` : `Too big: expected ${e.origin ?? "value"} to be ${n}${e.maximum.toString()}`;
			}
			case "too_small": {
				let n = e.exact ? "exactly " : e.inclusive ? ">=" : ">", r = t(e.origin);
				return r ? `Too small: expected ${e.origin} to have ${n}${e.minimum.toString()} ${r.unit}` : `Too small: expected ${e.origin} to be ${n}${e.minimum.toString()}`;
			}
			case "invalid_format": {
				let t = e;
				return t.format === "starts_with" ? `Invalid string: must start with "${t.prefix}"` : t.format === "ends_with" ? `Invalid string: must end with "${t.suffix}"` : t.format === "includes" ? `Invalid string: must include "${t.includes}"` : t.format === "regex" ? `Invalid string: must match pattern ${t.pattern}` : `Invalid ${n[t.format] ?? e.format}`;
			}
			case "not_multiple_of": return `Invalid number: must be a multiple of ${e.divisor}`;
			case "unrecognized_keys": return `Unrecognized key${e.keys.length > 1 ? "s" : ""}: ${Ls(e.keys, ", ")}`;
			case "invalid_key": return `Invalid key in ${e.origin}`;
			case "invalid_union": return e.options && Array.isArray(e.options) && e.options.length > 0 ? `Invalid discriminator value. Expected ${e.options.map((e) => `'${e}'`).join(" | ")}` : e.inclusive === !1 ? "Invalid input: more than one option matched" : "Invalid input";
			case "invalid_element": return `Invalid value in ${e.origin}`;
			default: return "Invalid input";
		}
	};
};
function Mf() {
	return { localeError: jf() };
}
//#endregion
//#region ../../node_modules/.pnpm/zod@4.6.5/node_modules/zod/v4/core/registries.js
var Nf, Pf = class {
	constructor() {
		this._map = /* @__PURE__ */ new WeakMap(), this._idmap = /* @__PURE__ */ new Map();
	}
	add(e, ...t) {
		let n = t[0];
		return this._map.set(e, n), n && typeof n == "object" && "id" in n && this._idmap.set(n.id, e), this;
	}
	clear() {
		return this._map = /* @__PURE__ */ new WeakMap(), this._idmap = /* @__PURE__ */ new Map(), this;
	}
	remove(e) {
		let t = this._map.get(e);
		return t && typeof t == "object" && "id" in t && this._idmap.delete(t.id), this._map.delete(e), this;
	}
	get(e) {
		let t = e._zod.parent;
		if (t) {
			let n = { ...this.get(t) ?? {} };
			delete n.id;
			let r = {
				...n,
				...this._map.get(e)
			};
			return Object.keys(r).length ? r : void 0;
		}
		return this._map.get(e);
	}
	has(e) {
		return this._map.has(e);
	}
};
function Ff() {
	return new Pf();
}
(Nf = globalThis).__zod_globalRegistry ?? (Nf.__zod_globalRegistry = Ff());
var If = globalThis.__zod_globalRegistry;
//#endregion
//#region ../../node_modules/.pnpm/zod@4.6.5/node_modules/zod/v4/core/api.js
function Lf(e) {
	return e.checks &&= [...e.checks], e;
}
// @__NO_SIDE_EFFECTS__
function Rf(e, t) {
	return new e(Lf({
		type: "string",
		...H(t)
	}));
}
// @__NO_SIDE_EFFECTS__
function zf(e, t) {
	return new e({
		type: "string",
		format: "email",
		check: "string_format",
		abort: !1,
		...H(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Bf(e, t) {
	return new e({
		type: "string",
		format: "guid",
		check: "string_format",
		abort: !1,
		...H(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Vf(e, t) {
	return new e({
		type: "string",
		format: "uuid",
		check: "string_format",
		abort: !1,
		...H(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Hf(e, t) {
	return new e({
		type: "string",
		format: "uuid",
		check: "string_format",
		abort: !1,
		version: "v4",
		...H(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Uf(e, t) {
	return new e({
		type: "string",
		format: "uuid",
		check: "string_format",
		abort: !1,
		version: "v6",
		...H(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Wf(e, t) {
	return new e({
		type: "string",
		format: "uuid",
		check: "string_format",
		abort: !1,
		version: "v7",
		...H(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Gf(e, t) {
	return new e({
		type: "string",
		format: "url",
		check: "string_format",
		abort: !1,
		...H(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Kf(e, t) {
	return new e({
		type: "string",
		format: "emoji",
		check: "string_format",
		abort: !1,
		...H(t)
	});
}
// @__NO_SIDE_EFFECTS__
function qf(e, t) {
	return new e({
		type: "string",
		format: "nanoid",
		check: "string_format",
		abort: !1,
		...H(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Jf(e, t) {
	return new e({
		type: "string",
		format: "cuid",
		check: "string_format",
		abort: !1,
		...H(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Yf(e, t) {
	return new e({
		type: "string",
		format: "cuid2",
		check: "string_format",
		abort: !1,
		...H(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Xf(e, t) {
	return new e({
		type: "string",
		format: "ulid",
		check: "string_format",
		abort: !1,
		...H(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Zf(e, t) {
	return new e({
		type: "string",
		format: "xid",
		check: "string_format",
		abort: !1,
		...H(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Qf(e, t) {
	return new e({
		type: "string",
		format: "ksuid",
		check: "string_format",
		abort: !1,
		...H(t)
	});
}
// @__NO_SIDE_EFFECTS__
function $f(e, t) {
	return new e({
		type: "string",
		format: "ipv4",
		check: "string_format",
		abort: !1,
		...H(t)
	});
}
// @__NO_SIDE_EFFECTS__
function ep(e, t) {
	return new e({
		type: "string",
		format: "ipv6",
		check: "string_format",
		abort: !1,
		...H(t)
	});
}
// @__NO_SIDE_EFFECTS__
function tp(e, t) {
	return new e({
		type: "string",
		format: "cidrv4",
		check: "string_format",
		abort: !1,
		...H(t)
	});
}
// @__NO_SIDE_EFFECTS__
function np(e, t) {
	return new e({
		type: "string",
		format: "cidrv6",
		check: "string_format",
		abort: !1,
		...H(t)
	});
}
// @__NO_SIDE_EFFECTS__
function rp(e, t) {
	return new e({
		type: "string",
		format: "base64",
		check: "string_format",
		abort: !1,
		...H(t)
	});
}
// @__NO_SIDE_EFFECTS__
function ip(e, t) {
	return new e({
		type: "string",
		format: "base64url",
		check: "string_format",
		abort: !1,
		...H(t)
	});
}
// @__NO_SIDE_EFFECTS__
function ap(e, t) {
	return new e({
		type: "string",
		format: "e164",
		check: "string_format",
		abort: !1,
		...H(t)
	});
}
// @__NO_SIDE_EFFECTS__
function op(e, t) {
	return new e({
		type: "string",
		format: "jwt",
		check: "string_format",
		abort: !1,
		...H(t)
	});
}
// @__NO_SIDE_EFFECTS__
function sp(e, t) {
	return new e({
		type: "string",
		format: "datetime",
		check: "string_format",
		offset: !1,
		local: !1,
		precision: null,
		...H(t)
	});
}
// @__NO_SIDE_EFFECTS__
function cp(e, t) {
	return new e({
		type: "string",
		format: "date",
		check: "string_format",
		...H(t)
	});
}
// @__NO_SIDE_EFFECTS__
function lp(e, t) {
	return new e({
		type: "string",
		format: "time",
		check: "string_format",
		precision: null,
		...H(t)
	});
}
// @__NO_SIDE_EFFECTS__
function up(e, t) {
	return new e({
		type: "string",
		format: "duration",
		check: "string_format",
		...H(t)
	});
}
// @__NO_SIDE_EFFECTS__
function dp(e, t) {
	return new e(Lf({
		type: "number",
		checks: [],
		...H(t)
	}));
}
// @__NO_SIDE_EFFECTS__
function fp(e, t) {
	return new e({
		type: "number",
		check: "number_format",
		abort: !1,
		format: "safeint",
		...H(t)
	});
}
// @__NO_SIDE_EFFECTS__
function pp(e, t) {
	return new e({
		type: "boolean",
		...H(t)
	});
}
// @__NO_SIDE_EFFECTS__
function mp(e, t) {
	return new e({
		type: "null",
		...H(t)
	});
}
// @__NO_SIDE_EFFECTS__
function hp(e) {
	return new e({ type: "unknown" });
}
// @__NO_SIDE_EFFECTS__
function gp(e, t) {
	return new e({
		type: "never",
		...H(t)
	});
}
// @__NO_SIDE_EFFECTS__
function _p(e, t) {
	return new pu({
		check: "less_than",
		...H(t),
		value: e,
		inclusive: !1
	});
}
// @__NO_SIDE_EFFECTS__
function vp(e, t) {
	return new pu({
		check: "less_than",
		...H(t),
		value: e,
		inclusive: !0
	});
}
// @__NO_SIDE_EFFECTS__
function yp(e, t) {
	return new mu({
		check: "greater_than",
		...H(t),
		value: e,
		inclusive: !1
	});
}
// @__NO_SIDE_EFFECTS__
function bp(e, t) {
	return new mu({
		check: "greater_than",
		...H(t),
		value: e,
		inclusive: !0
	});
}
// @__NO_SIDE_EFFECTS__
function xp(e, t) {
	return new hu({
		check: "multiple_of",
		...H(t),
		value: e
	});
}
// @__NO_SIDE_EFFECTS__
function Sp(e, t) {
	return new _u({
		check: "max_length",
		...H(t),
		maximum: e
	});
}
// @__NO_SIDE_EFFECTS__
function Cp(e, t) {
	return new vu({
		check: "min_length",
		...H(t),
		minimum: e
	});
}
// @__NO_SIDE_EFFECTS__
function wp(e, t) {
	return new yu({
		check: "length_equals",
		...H(t),
		length: e
	});
}
// @__NO_SIDE_EFFECTS__
function Tp(e, t) {
	return new xu({
		check: "string_format",
		format: "regex",
		...H(t),
		pattern: e
	});
}
// @__NO_SIDE_EFFECTS__
function Ep(e) {
	return new Su({
		check: "string_format",
		format: "lowercase",
		...H(e)
	});
}
// @__NO_SIDE_EFFECTS__
function Dp(e) {
	return new Cu({
		check: "string_format",
		format: "uppercase",
		...H(e)
	});
}
// @__NO_SIDE_EFFECTS__
function Op(e, t) {
	return new wu({
		check: "string_format",
		format: "includes",
		...H(t),
		includes: e
	});
}
// @__NO_SIDE_EFFECTS__
function kp(e, t) {
	return new Tu({
		check: "string_format",
		format: "starts_with",
		...H(t),
		prefix: e
	});
}
// @__NO_SIDE_EFFECTS__
function Ap(e, t) {
	return new Eu({
		check: "string_format",
		format: "ends_with",
		...H(t),
		suffix: e
	});
}
// @__NO_SIDE_EFFECTS__
function jp(e) {
	return new Du({
		check: "overwrite",
		tx: e
	});
}
// @__NO_SIDE_EFFECTS__
function Mp(e) {
	return /* @__PURE__ */ jp((t) => t.normalize(e));
}
// @__NO_SIDE_EFFECTS__
function Np() {
	return /* @__PURE__ */ jp((e) => e.trim());
}
// @__NO_SIDE_EFFECTS__
function Pp() {
	return /* @__PURE__ */ jp((e) => e.toLowerCase());
}
// @__NO_SIDE_EFFECTS__
function Fp() {
	return /* @__PURE__ */ jp((e) => e.toUpperCase());
}
// @__NO_SIDE_EFFECTS__
function Ip() {
	return /* @__PURE__ */ jp((e) => tc(e));
}
// @__NO_SIDE_EFFECTS__
function Lp(e, t, n) {
	return new e({
		type: "array",
		element: t,
		...H(n)
	});
}
// @__NO_SIDE_EFFECTS__
function Rp(e, t, n) {
	return new e({
		type: "custom",
		check: "custom",
		fn: t,
		...H(n)
	});
}
// @__NO_SIDE_EFFECTS__
function zp(e, t) {
	let n = /* @__PURE__ */ Bp((t) => (t.addIssue = (e) => {
		if (typeof e == "string") t.issues.push(Nc(e, t.value, n._zod.def));
		else {
			let r = e;
			r.fatal && (r.continue = !1), r.code ??= "custom", "input" in r || (r.input = t.value), r.inst ??= n, r.continue ??= !n._zod.def.abort, t.issues.push(Nc(r));
		}
	}, e(t.value, t)), t);
	return n;
}
// @__NO_SIDE_EFFECTS__
function Bp(e, t) {
	let n = new uu({
		check: "custom",
		...H(t)
	});
	return n._zod.check = e, n;
}
//#endregion
//#region ../../node_modules/.pnpm/zod@4.6.5/node_modules/zod/v4/core/to-json-schema.js
function Vp(e, ...t) {
	for (let n of t) for (let t of Reflect.ownKeys(n)) Object.prototype.propertyIsEnumerable.call(n, t) && Ks(e, t, n[t]);
	return e;
}
function Hp(e) {
	let t = e?.target ?? "draft-2020-12";
	return t === "draft-4" && (t = "draft-04"), t === "draft-7" && (t = "draft-07"), {
		processors: e.processors ?? {},
		metadataRegistry: e?.metadata ?? If,
		target: t,
		unrepresentable: e?.unrepresentable ?? "throw",
		override: e?.override ?? (() => {}),
		io: e?.io ?? "output",
		counter: 0,
		seen: /* @__PURE__ */ new Map(),
		sharedDefsExtractedFor: void 0,
		sharedEmitDoneFor: void 0,
		cycles: e?.cycles ?? "ref",
		reused: e?.reused ?? "inline",
		intersections: [],
		deferred: [],
		external: e?.external ?? void 0
	};
}
function Up(e, t, n, r, i) {
	let a = typeof t.unrepresentable == "function" ? t.unrepresentable({
		zodSchema: e,
		path: r.path,
		message: i
	}) : t.unrepresentable;
	if (a === "any") return !1;
	if (a === void 0 || a === "throw") throw Error(i);
	return Object.assign(n, a), !0;
}
function Wp(e, t, n = {
	path: [],
	schemaPath: []
}) {
	var r;
	let i = e._zod.def, a = t.seen.get(e);
	if (a) return a.count++, n.schemaPath.includes(e) && (a.cycle = n.path), a.schema;
	let o = {
		schema: {},
		count: 1,
		cycle: void 0,
		path: n.path
	};
	t.seen.set(e, o), t.sharedDefsExtractedFor = void 0, t.sharedEmitDoneFor = void 0;
	let s = e._zod.toJSONSchema?.();
	if (s) o.schema = s;
	else {
		let r = {
			...n,
			schemaPath: [...n.schemaPath, e],
			path: n.path
		};
		if (e._zod.processJSONSchema) e._zod.processJSONSchema(t, o.schema, r);
		else {
			let n = o.schema, a = t.processors[i.type];
			if (!a) throw Error(`[toJSONSchema]: Non-representable type encountered: ${i.type}`);
			a(e, t, n, r);
		}
		let a = e._zod.parent;
		a && (o.ref ||= a, Wp(a, t, r), t.seen.get(a).isParent = !0);
	}
	let c = t.metadataRegistry.get(e);
	return c && Vp(o.schema, c), t.io === "input" && em(e) && (delete o.schema.examples, delete o.schema.default), t.io === "input" && "_prefault" in o.schema && ((r = o.schema).default ?? (r.default = o.schema._prefault)), delete o.schema._prefault, t.seen.get(e).schema;
}
function Gp(e) {
	return e.replace(/~/g, "~0").replace(/\//g, "~1");
}
function Kp(e, t) {
	let n = e.seen.get(t);
	if (!n) throw Error("Unprocessed schema. This is a bug in Zod.");
	if (e.external && e.sharedDefsExtractedFor === e.external) return;
	let r = /* @__PURE__ */ new Map();
	for (let t of e.seen.entries()) {
		let n = e.metadataRegistry.get(t[0])?.id;
		if (n) {
			let e = r.get(n);
			if (e && e !== t[0]) throw Error(`Duplicate schema id "${n}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);
			r.set(n, t[0]);
		}
	}
	let i = (t) => {
		let r = e.target === "draft-2020-12" ? "$defs" : "definitions";
		if (e.external) {
			let n = e.external.registry.get(t[0])?.id, i = e.external.uri ?? ((e) => e);
			if (n) return { ref: i(n) };
			let a = t[1].defId ?? t[1].schema.id ?? `schema${e.counter++}`;
			return t[1].defId = a, {
				defId: a,
				ref: `${i("__shared")}#/${r}/${Gp(a)}`
			};
		}
		let i = `#/${r}/`;
		if (t[1] === n && !t[1].schema.id) return { ref: "#" };
		let a = t[1].schema.id ?? `__schema${e.counter++}`;
		return {
			defId: a,
			ref: i + Gp(a)
		};
	}, a = (e) => {
		if (e[1].schema.$ref) return;
		let t = e[1], { ref: n, defId: r } = i(e);
		t.def = { ...t.schema }, r && (t.defId = r);
		let a = t.schema;
		for (let e in a) delete a[e];
		a.$ref = n;
	};
	if (e.cycles === "throw") for (let t of e.seen.entries()) {
		let e = t[1];
		if (e.cycle) throw Error(`Cycle detected: #/${e.cycle?.join("/")}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`);
	}
	for (let n of e.seen.entries()) {
		let r = n[1];
		if (t === n[0]) a(n);
		else {
			if (e.external) {
				let r = e.external.registry.get(n[0])?.id;
				if (t !== n[0] && r) {
					a(n);
					continue;
				}
			}
			(e.metadataRegistry.get(n[0])?.id || r.cycle || r.count > 1 && e.reused === "ref") && a(n);
		}
	}
	e.external && (e.sharedDefsExtractedFor = e.external);
}
function qp(e) {
	let t = e.anyOf;
	if (!Array.isArray(t) || t.length === 0 || e.type !== void 0) return;
	let n = [];
	for (let e of t) {
		if (!e || typeof e != "object") return;
		qp(e);
		let t = Object.keys(e);
		if (t.length !== 1 || t[0] !== "type") return;
		let r = e.type;
		for (let e of Array.isArray(r) ? r : [r]) {
			if (typeof e != "string") return;
			n.includes(e) || n.push(e);
		}
	}
	delete e.anyOf, e.type = n.length === 1 ? n[0] : n;
}
var Jp = /* @__PURE__ */ new Set([
	"type",
	"properties",
	"required",
	"additionalProperties"
]), Yp = ["oneOf", "anyOf"];
function Xp(e) {
	let t = e.additionalProperties;
	return t === void 0 || t === !1 || typeof t != "object" || !t ? null : Object.keys(t).length ? t : null;
}
function Zp(e) {
	let t = [];
	for (let n of e) {
		if (typeof n != "object" || n.type !== "object") return null;
		for (let e in n) if (!Jp.has(e)) return null;
		t.push(n);
	}
	let n = {}, r = /* @__PURE__ */ new Set();
	for (let e of t) {
		for (let r in e.properties) {
			if (Object.prototype.hasOwnProperty.call(n, r)) continue;
			let e = [];
			for (let n of t) {
				let t = n.properties?.[r] ?? Xp(n);
				t != null && (e.some((e) => JSON.stringify(e) === JSON.stringify(t)) || e.push(t));
			}
			Ks(n, r, e.length === 1 ? e[0] : Zp(e) ?? { allOf: e });
		}
		for (let t of e.required ?? []) r.add(t);
	}
	let i = {
		type: "object",
		properties: n
	};
	if (r.size && (i.required = [...r]), t.every((e) => e.additionalProperties === !1)) i.additionalProperties = !1;
	else {
		let e = [];
		for (let n of t) {
			let t = Xp(n);
			t && !e.some((e) => JSON.stringify(e) === JSON.stringify(t)) && e.push(t);
		}
		e.length === 1 ? i.additionalProperties = e[0] : e.length > 1 && (i.additionalProperties = { allOf: e });
	}
	return i;
}
function Qp(e) {
	let t = e.allOf;
	if (!Array.isArray(t) || t.length < 2) return;
	for (let t of Jp) if (t in e) return;
	let n = t.filter((e) => Yp.some((t) => Array.isArray(e[t]))), r = null;
	if (!n.length) r = Zp(t);
	else {
		let e = n[0], i = Yp.find((t) => Array.isArray(e[t]));
		if (Object.keys(e).length !== 1) return;
		let a = t.filter((t) => t !== e), o = e[i].map((e) => Zp([...a, e]));
		if (o.some((e) => !e)) return;
		r = { [i]: o };
	}
	r && (delete e.allOf, Vp(e, r));
}
function $p(e, t) {
	let n = e.seen.get(t);
	if (!n) throw Error("Unprocessed schema. This is a bug in Zod.");
	let r = (t) => {
		let n = e.seen.get(t);
		if (n.ref === null) return;
		let i = n.def ?? n.schema, a = { ...i }, o = n.ref;
		if (n.ref = null, o) {
			r(o);
			let n = e.seen.get(o), s = n.schema;
			if (s.$ref && (e.target === "draft-07" || e.target === "draft-04" || e.target === "openapi-3.0") ? (i.allOf = i.allOf ?? [], i.allOf.push(s)) : Vp(i, s), Vp(i, a), t._zod.parent === o) for (let e in i) e !== "$ref" && e !== "allOf" && (e in a || delete i[e]);
			if (s.$ref && n.def) for (let e in i) e !== "$ref" && e !== "allOf" && e in n.def && JSON.stringify(i[e]) === JSON.stringify(n.def[e]) && delete i[e];
		}
		let s = t._zod.parent;
		if (s && s !== o) {
			r(s);
			let t = e.seen.get(s);
			if (t?.schema.$ref && (i.$ref = t.schema.$ref, t.def)) for (let e in i) e !== "$ref" && e !== "allOf" && e in t.def && JSON.stringify(i[e]) === JSON.stringify(t.def[e]) && delete i[e];
		}
		e.override({
			zodSchema: t,
			jsonSchema: i,
			path: n.path ?? []
		});
	};
	if (!e.external || e.sharedEmitDoneFor !== e.external) {
		for (let t of [...e.seen.entries()].reverse()) r(t[0]);
		if (e.target !== "openapi-3.0") for (let t of e.seen.entries()) qp(t[1].def ?? t[1].schema);
		for (let t of e.deferred) t();
		if (e.intersections.length) {
			let t = /* @__PURE__ */ new Map();
			for (let n of e.seen.values()) for (let e of [n.schema, n.def]) {
				let n = e?.allOf;
				if (!Array.isArray(n)) continue;
				let r = t.get(n);
				r ? r.push(e) : t.set(n, [e]);
			}
			for (let n of e.intersections) for (let e of t.get(n) ?? []) Qp(e);
		}
	}
	let i = {};
	if (e.target === "draft-2020-12" ? i.$schema = "https://json-schema.org/draft/2020-12/schema" : e.target === "draft-07" ? i.$schema = "http://json-schema.org/draft-07/schema#" : e.target === "draft-04" ? i.$schema = "http://json-schema.org/draft-04/schema#" : e.target, e.external?.uri) {
		let n = e.external.registry.get(t)?.id;
		if (!n) throw Error("Schema is missing an `id` property");
		i.$id = e.external.uri(n);
	}
	Vp(i, n.defId ? n.schema : n.def ?? n.schema);
	let a = e.metadataRegistry.get(t)?.id;
	a !== void 0 && i.id === a && delete i.id;
	let o = e.external?.defs ?? {};
	if (!e.external || e.sharedEmitDoneFor !== e.external) for (let t of e.seen.entries()) {
		let e = t[1];
		e.def && e.defId && (e.def.id === e.defId && delete e.def.id, Ks(o, e.defId, e.def));
	}
	e.external && (e.sharedEmitDoneFor = e.external), e.external || Object.keys(o).length > 0 && (e.target === "draft-2020-12" ? i.$defs = o : i.definitions = o);
	try {
		let n = JSON.parse(JSON.stringify(i));
		return Object.defineProperty(n, "~standard", {
			value: {
				...t["~standard"],
				jsonSchema: {
					input: nm(t, "input", e.processors),
					output: nm(t, "output", e.processors)
				}
			},
			enumerable: !1,
			writable: !1
		}), n;
	} catch {
		throw Error("Error converting schema to JSON.");
	}
}
function em(e, t) {
	let n = t ?? { seen: /* @__PURE__ */ new Set() };
	if (n.seen.has(e)) return !1;
	n.seen.add(e);
	let r = e._zod.def;
	if (r.type === "transform") return !0;
	if (r.type === "array") return em(r.element, n);
	if (r.type === "set") return em(r.valueType, n);
	if (r.type === "lazy") return em(r.getter(), n);
	if (r.type === "promise" || r.type === "optional" || r.type === "nonoptional" || r.type === "nullable" || r.type === "readonly" || r.type === "default" || r.type === "prefault" || r.type === "catch") return em(r.innerType, n);
	if (r.type === "intersection") return em(r.left, n) || em(r.right, n);
	if (r.type === "record" || r.type === "map") return em(r.keyType, n) || em(r.valueType, n);
	if (r.type === "pipe") return e._zod.traits.has("$ZodCodec") ? !0 : em(r.in, n) || em(r.out, n);
	if (r.type === "object") {
		for (let e in r.shape) if (em(r.shape[e], n)) return !0;
		return !1;
	}
	if (r.type === "union") {
		for (let e of r.options) if (em(e, n)) return !0;
		return !1;
	}
	if (r.type === "tuple") {
		for (let e of r.items) if (em(e, n)) return !0;
		return !!(r.rest && em(r.rest, n));
	}
	return !1;
}
var tm = (e, t = {}) => (n) => {
	let r = Hp({
		...n,
		processors: t
	});
	return Wp(e, r), Kp(r, e), $p(r, e);
}, nm = (e, t, n = {}) => (r) => {
	let { libraryOptions: i, target: a } = r ?? {}, o = Hp({
		...i ?? {},
		target: a,
		io: t,
		processors: n
	});
	return Wp(e, o), Kp(o, e), $p(o, e);
}, rm = (e, t, n) => {
	(e[t] === void 0 || n > e[t]) && (e[t] = n);
}, im = (e, t, n) => {
	(e[t] === void 0 || n < e[t]) && (e[t] = n);
}, am = (e, t) => {
	rm(e, "minimum", t), im(e, "maximum", t);
}, om = (e, t) => {
	e.multipleOf ??= [], e.multipleOf.includes(t) || e.multipleOf.push(t);
}, sm = (e, t) => {
	e.patterns ??= /* @__PURE__ */ new Set(), e.patterns.add(t);
}, cm = (e, t) => {
	e.mime = e.mime ? e.mime.filter((e) => t.includes(e)) : [...t];
}, lm = (e, t) => {
	e.format = t, t.includes("int") && (e.isInt = !0);
}, um = (e, t) => rm(e, "minimum", t.minimum), dm = (e, t) => im(e, "maximum", t.maximum), fm = (e) => (t, n) => {
	lm(t, n.format);
	let [r, i] = e[n.format];
	rm(t, "minimum", r), im(t, "maximum", i);
}, pm = {
	greater_than: (e, t) => rm(e, t.inclusive ? "minimum" : "exclusiveMinimum", t.value),
	less_than: (e, t) => im(e, t.inclusive ? "maximum" : "exclusiveMaximum", t.value),
	multiple_of: (e, t) => om(e, t.value),
	number_format: fm(fc),
	bigint_format: fm(pc),
	min_length: um,
	max_length: dm,
	length_equals: (e, t) => am(e, t.length),
	min_size: um,
	max_size: dm,
	size_equals: (e, t) => am(e, t.size),
	string_format: (e, t) => {
		lm(e, t.format), t.pattern && sm(e, t.pattern), (t.format === "base64" || t.format === "base64url") && (e.contentEncoding = t.format), (t.local || t.precision === -1) && (e.laxFormat = !0);
	},
	mime_type: (e, t) => cm(e, t.mime)
};
function mm(e) {
	let t = {}, n = e._zod.def, r = e._zod.traits.has("$ZodCheck") ? [e, ...n.checks ?? []] : n.checks ?? [];
	for (let e of r) pm[e._zod.def.check]?.(t, e._zod.def);
	let i = e._zod.bag;
	i.minimum !== void 0 && rm(t, "minimum", i.minimum), i.exclusiveMinimum !== void 0 && rm(t, "exclusiveMinimum", i.exclusiveMinimum), i.maximum !== void 0 && im(t, "maximum", i.maximum), i.exclusiveMaximum !== void 0 && im(t, "exclusiveMaximum", i.exclusiveMaximum), i.multipleOf !== void 0 && om(t, i.multipleOf), i.format !== void 0 && (t.format ??= i.format, i.format.includes("int") && (t.isInt = !0)), i.mime && cm(t, i.mime);
	for (let e of i.patterns ?? []) sm(t, e);
	return t;
}
var hm = {
	guid: "uuid",
	url: "uri",
	datetime: "date-time",
	json_string: "json-string",
	regex: ""
}, gm = /* @__PURE__ */ new Map([[fd, ql], [md, Jl]]), _m = (e) => gm.get(e) ?? e, vm = (e, t, n, r) => {
	let i = n;
	i.type = "string";
	let { minimum: a, maximum: o, format: s, patterns: c, contentEncoding: l, laxFormat: u } = mm(e);
	if (typeof a == "number" && (i.minLength = a), typeof o == "number" && (i.maxLength = o), s && (i.format = hm[s] ?? s, i.format === "" && delete i.format, (s === "time" || u) && delete i.format), l && (i.contentEncoding = l), c && c.size > 0) {
		let e = [...c].map(_m);
		e.length === 1 ? i.pattern = e[0].source : e.length > 1 && (i.allOf = [...e.map((e) => ({
			...t.target === "draft-07" || t.target === "draft-04" || t.target === "openapi-3.0" ? { type: "string" } : {},
			pattern: e.source
		}))]);
	}
}, ym = (e, t, n, r) => {
	let i = n, { minimum: a, maximum: o, multipleOf: s, exclusiveMaximum: c, exclusiveMinimum: l, isInt: u } = mm(e);
	i.type = u ? "integer" : "number";
	let d = typeof l == "number" && l >= (a ?? -Infinity), f = typeof c == "number" && c <= (o ?? Infinity), p = t.target === "draft-04" || t.target === "openapi-3.0";
	if (d ? p ? (i.minimum = l, i.exclusiveMinimum = !0) : i.exclusiveMinimum = l : typeof a == "number" && (i.minimum = a), f ? p ? (i.maximum = c, i.exclusiveMaximum = !0) : i.exclusiveMaximum = c : typeof o == "number" && (i.maximum = o), s) {
		let n = /* @__PURE__ */ new Set();
		for (let a of s) Number.isFinite(a) && a !== 0 ? n.add(Math.abs(a)) : Up(e, t, i, r, `A multipleOf divisor of ${a} cannot be represented in JSON Schema`);
		let [a, ...o] = n;
		a !== void 0 && (i.multipleOf = a), o.length && (i.allOf = [...i.allOf ?? [], ...o.map((e) => ({ multipleOf: e }))]);
	}
}, bm = (e, t, n, r) => {
	n.type = "boolean";
}, xm = (e, t, n, r) => {
	t.target === "openapi-3.0" ? (n.type = "string", n.nullable = !0, n.enum = [null]) : n.type = "null";
}, Sm = (e, t, n, r) => {
	n.not = {};
}, Cm = (e, t, n, r) => {
	let i = e._zod.def, a = Is(i.entries);
	a.length === 0 ? n.not = {} : (a.every((e) => typeof e == "number") && (n.type = "number"), a.every((e) => typeof e == "string") && (n.type = "string"), n.enum = a);
}, wm = (e, t, n, r) => {
	let i = e._zod.def;
	if (i.values.length === 0) {
		n.not = {};
		return;
	}
	let a = [];
	for (let o of i.values) if (o === void 0) {
		if (Up(e, t, n, r, "Literal `undefined` cannot be represented in JSON Schema")) return;
	} else if (typeof o == "bigint") {
		if (Up(e, t, n, r, "BigInt literals cannot be represented in JSON Schema")) return;
		a.push(Number(o));
	} else a.push(o);
	if (a.length !== 0) {
		if (a.length === 1) {
			let e = a[0];
			n.type = e === null ? "null" : typeof e, t.target === "draft-04" || t.target === "openapi-3.0" ? n.enum = [e] : n.const = e;
		} else a.every((e) => typeof e == "number") && (n.type = "number"), a.every((e) => typeof e == "string") && (n.type = "string"), a.every((e) => typeof e == "boolean") && (n.type = "boolean"), a.every((e) => e === null) && (n.type = "null"), n.enum = a;
	}
}, Tm = (e, t, n, r) => {
	Up(e, t, n, r, "Custom types cannot be represented in JSON Schema");
}, Em = (e, t, n, r) => {
	Up(e, t, n, r, "Transforms cannot be represented in JSON Schema");
}, Dm = (e, t, n, r) => {
	let i = n, a = e._zod.def, { minimum: o, maximum: s } = mm(e);
	typeof o == "number" && (i.minItems = o), typeof s == "number" && (i.maxItems = s), i.type = "array", i.items = Wp(a.element, t, {
		...r,
		path: [...r.path, "items"]
	});
};
function Om(e) {
	let t = e._zod.def;
	return t.type === "pipe" && t.in._zod.traits.has("$ZodTransform") ? Om(t.out) : t.type === "catch" ? Om(t.innerType) : e._zod.optin;
}
var km = (e, t, n, r) => {
	let i = n, a = e._zod.def, o = a.shape;
	if (Object.getOwnPropertySymbols(o).length && Up(e, t, i, r, "Symbol keys cannot be represented in JSON Schema")) return;
	i.type = "object", i.properties = {};
	for (let e in o) Ks(i.properties, e, Wp(o[e], t, {
		...r,
		path: [
			...r.path,
			"properties",
			e
		]
	}));
	let s = [];
	for (let e of Object.keys(o)) {
		let n = a.shape[e];
		(t.io === "input" ? Om(n) === void 0 : n._zod.optout === void 0) && s.push(e);
	}
	s.length > 0 && (i.required = s), a.catchall?._zod.def.type === "never" ? i.additionalProperties = !1 : a.catchall ? a.catchall && (i.additionalProperties = Wp(a.catchall, t, {
		...r,
		path: [...r.path, "additionalProperties"]
	})) : t.io === "output" && (i.additionalProperties = !1);
}, Am = (e, t, n, r) => {
	let i = e._zod.def, a = i.inclusive === !1, o = i.options.map((e, n) => Wp(e, t, {
		...r,
		path: [
			...r.path,
			a ? "oneOf" : "anyOf",
			n
		]
	}));
	a ? n.oneOf = o : n.anyOf = o;
}, jm = (e, t, n, r) => {
	let i = e._zod.def, a = Wp(i.left, t, {
		...r,
		path: [
			...r.path,
			"allOf",
			0
		]
	}), o = Wp(i.right, t, {
		...r,
		path: [
			...r.path,
			"allOf",
			1
		]
	}), s = (e) => "allOf" in e && Object.keys(e).length === 1, c = [...s(a) ? a.allOf : [a], ...s(o) ? o.allOf : [o]];
	n.allOf = c, t.intersections.push(c);
}, Mm = (e, t, n, r) => {
	let i = n, a = e._zod.def;
	i.type = "array";
	let o = t.target === "draft-2020-12" ? "prefixItems" : "items", s = t.target === "draft-2020-12" || t.target === "openapi-3.0" ? "items" : "additionalItems", c = a.items.map((e, n) => Wp(e, t, {
		...r,
		path: [
			...r.path,
			o,
			n
		]
	})), l = a.rest ? Wp(a.rest, t, {
		...r,
		path: [
			...r.path,
			s,
			...t.target === "openapi-3.0" ? [a.items.length] : []
		]
	}) : null, u = a.items.length;
	for (; u > 0;) {
		let e = a.items[u - 1];
		if (!(t.io === "input" ? Om(e) !== void 0 : e._zod.optout === "optional")) break;
		u--;
	}
	let d = a.items.length, f = !a.rest;
	t.target === "draft-2020-12" ? (i.prefixItems = c, f ? i.items = !1 : l && (i.items = l), u > 0 && (i.minItems = u), f && (i.maxItems = d)) : t.target === "openapi-3.0" ? (i.items = { anyOf: c }, l && i.items.anyOf.push(l), u > 0 && (i.minItems = u), f && (i.maxItems = d)) : (i.items = c, f ? i.additionalItems = !1 : l && (i.additionalItems = l), u > 0 && (i.minItems = u), f && (i.maxItems = d));
	let { minimum: p, maximum: m } = mm(e);
	typeof p == "number" && (i.minItems = p), typeof m == "number" && (i.maxItems = m);
};
function Nm(e, t, n) {
	if (t.$ref) {
		if (n.has(t)) return t;
		n.add(t);
		let r = e.get(t)?.def;
		if (!r) return t;
		let i = Nm(e, r, n);
		return i === r ? t : i;
	}
	for (let r of ["anyOf", "oneOf"]) {
		let i = t[r];
		if (!Array.isArray(i)) continue;
		let a = i.map((t) => Nm(e, t, n));
		a.some((e, t) => e !== i[t]) && (t = {
			...t,
			[r]: a
		});
	}
	let r = Array.isArray(t.type) ? t.type : [t.type], i = !r.includes("string") && r.some((e) => e === "number" || e === "integer"), a = t.enum ?? (t.const === void 0 ? void 0 : [t.const]);
	if (!i && !a?.some((e) => typeof e == "number")) return t;
	let { minimum: o, maximum: s, exclusiveMinimum: c, exclusiveMaximum: l, multipleOf: u, format: d, id: f, ...p } = t;
	return p.enum ? p.enum = p.enum.map((e) => typeof e == "number" ? String(e) : e) : typeof p.const == "number" && (p.const = String(p.const)), i && (p.type = "string", a || (p.pattern = (r.includes("number") ? au : iu).source)), p;
}
var Pm = /* @__PURE__ */ new WeakMap();
function Fm(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e.seen.values()) n.def && !t.has(n.schema) && t.set(n.schema, n);
	let n = /* @__PURE__ */ new Map();
	for (let r of Pm.get(e) ?? []) {
		let i = e.seen.get(r), a = (i?.def ?? i?.schema)?.propertyNames;
		if (!a || a === !0 || n.has(a)) continue;
		let o = Nm(t, a, /* @__PURE__ */ new Set());
		o !== a && n.set(a, o);
	}
	if (n.size) for (let t of e.seen.values()) for (let e of [t.schema, t.def]) {
		let t = e && n.get(e.propertyNames);
		t && (e.propertyNames = t);
	}
}
var Im = (e, t, n, r) => {
	let i = n, a = e._zod.def;
	i.type = "object";
	let o = a.keyType, s = mm(o).patterns;
	if (a.mode === "loose" && s && s.size > 0) {
		let e = Wp(a.valueType, t, {
			...r,
			path: [
				...r.path,
				"patternProperties",
				"*"
			]
		});
		i.patternProperties = {};
		for (let t of s) Ks(i.patternProperties, _m(t).source, e);
	} else {
		if (t.target === "draft-07" || t.target === "draft-2020-12") {
			i.propertyNames = Wp(a.keyType, t, {
				...r,
				path: [...r.path, "propertyNames"]
			});
			let n = Pm.get(t);
			n || (n = [], Pm.set(t, n), t.deferred.push(() => Fm(t))), n.push(e);
		}
		i.additionalProperties = Wp(a.valueType, t, {
			...r,
			path: [...r.path, "additionalProperties"]
		});
	}
	let c = o._zod.values, l = t.io === "input" && Om(a.valueType) !== void 0;
	if (c && !a.partial && !l) {
		let e = [...c].filter((e) => typeof e == "string" || typeof e == "number");
		e.length > 0 && (i.required = e.map(String));
	}
}, Lm = (e, t, n, r) => {
	let i = e._zod.def, a = Wp(i.innerType, t, r), o = t.seen.get(e);
	t.target === "openapi-3.0" ? (o.ref = i.innerType, n.nullable = !0) : n.anyOf = [a, { type: "null" }];
}, Rm = (e, t, n, r) => {
	let i = e._zod.def;
	Wp(i.innerType, t, r);
	let a = t.seen.get(e);
	a.ref = i.innerType;
}, zm = Symbol();
function Bm(e, t, n, r, i) {
	let a = !1, o = JSON.stringify(e, (e, t) => typeof t == "bigint" ? (a = !0, null) : t);
	return a ? (Up(t, n, r, i, "BigInt defaults cannot be represented in JSON Schema"), zm) : JSON.parse(o);
}
var Vm = (e, t, n, r) => {
	let i = e._zod.def;
	Wp(i.innerType, t, r);
	let a = t.seen.get(e);
	a.ref = i.innerType;
	let o = Bm(i.defaultValue, e, t, n, r);
	o !== zm && (n.default = o);
}, Hm = (e, t, n, r) => {
	let i = e._zod.def;
	Wp(i.innerType, t, r);
	let a = t.seen.get(e);
	if (a.ref = i.innerType, t.io !== "input") return;
	let o = Bm(i.defaultValue, e, t, n, r);
	o !== zm && (n._prefault = o);
}, Um = (e, t, n, r) => {
	let i = e._zod.def;
	Wp(i.innerType, t, r);
	let a = t.seen.get(e);
	a.ref = i.innerType;
	let o;
	try {
		o = i.catchValue(void 0);
	} catch {
		Up(e, t, n, r, "Dynamic catch values are not supported in JSON Schema");
		return;
	}
	n.default = o;
}, Wm = (e, t, n, r) => {
	let i = e._zod.def, a = i.in._zod.traits.has("$ZodTransform"), o = t.io === "input" ? a ? i.out : i.in : i.out;
	Wp(o, t, r);
	let s = t.seen.get(e);
	s.ref = o;
}, Gm = (e, t, n, r) => {
	let i = e._zod.def;
	Wp(i.innerType, t, r);
	let a = t.seen.get(e);
	a.ref = i.innerType, n.readOnly = !0;
}, Km = (e, t, n, r) => {
	let i = e._zod.def;
	Wp(i.innerType, t, r);
	let a = t.seen.get(e);
	a.ref = i.innerType;
}, qm = (e, t, n, r) => {
	let i = e._zod.innerType;
	Wp(i, t, r);
	let a = t.seen.get(e);
	a.ref = i;
}, Jm = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]);
function Ym(e, t, n) {
	Object.defineProperty(e, t, {
		configurable: !0,
		enumerable: !1,
		get() {
			let e = n(this);
			return Object.defineProperty(this, t, {
				value: e,
				configurable: !0,
				writable: !0
			}), e;
		},
		set(e) {
			Object.defineProperty(this, t, {
				value: e,
				configurable: !0,
				writable: !0
			});
		}
	});
}
var Xm = /*@__PURE__*/ U("ZodError", (e, t) => {
	sl.init(e, t), e.name = "ZodError";
	let n = Object.getPrototypeOf(e);
	Jm.has(n) || (Jm.add(n), Ym(n, "format", (e) => (t) => ul(e, t)), Ym(n, "flatten", (e) => (t) => ll(e, t)), Ym(n, "addIssue", (e) => (t) => {
		e.issues.push(t), e.message = JSON.stringify(e.issues, Rs, 2);
	}), Ym(n, "addIssues", (e) => (t) => {
		e.issues.push(...t), e.message = JSON.stringify(e.issues, Rs, 2);
	}), Object.defineProperty(n, "isEmpty", {
		configurable: !0,
		enumerable: !1,
		get() {
			return this.issues.length === 0;
		}
	}));
}, void 0, { Parent: Error }), Zm = /* @__PURE__ */ fl(Xm), Qm = /* @__PURE__ */ pl(Xm), $m = /* @__PURE__ */ ml(Xm), eh = /* @__PURE__ */ gl(Xm), th = /* @__PURE__ */ Sl(Xm), nh = /* @__PURE__ */ Cl(Xm), rh = /* @__PURE__ */ wl(Xm), ih = /* @__PURE__ */ Tl(Xm), ah = /* @__PURE__ */ El(Xm), oh = /* @__PURE__ */ Dl(Xm), sh = /* @__PURE__ */ Ol(Xm), ch = /* @__PURE__ */ kl(Xm);
//#endregion
//#region ../../node_modules/.pnpm/zod@4.6.5/node_modules/zod/v4/classic/schemas.js
function lh() {
	$c.localeError || el(Mf());
}
function uh() {
	$c.memoizer || el({ memoizer: kf() });
}
var dh = /*@__PURE__*/ U("ZodType", (e, t) => (lh(), Au.init(e, t), e.def = t, e.type = t.type, e), {
	check(...e) {
		let t = this.def;
		return this.clone($s(t, { checks: [...t.checks ?? [], ...e.map((e) => typeof e == "function" ? { _zod: {
			check: e,
			def: { check: "custom" },
			onattach: []
		} } : e)] }), { parent: !0 });
	},
	with(...e) {
		return this.check(...e);
	},
	clone(e, t) {
		return lc(this, e, t);
	},
	brand() {
		return this;
	},
	register(e, t) {
		return e.add(this, t), this;
	},
	refine(e, t) {
		return this.check(Mg(e, t));
	},
	superRefine(e, t) {
		return this.check(Ng(e, t));
	},
	overwrite(e) {
		return this.check(/* @__PURE__ */ jp(e));
	},
	optional() {
		return fg(this);
	},
	exactOptional() {
		return mg(this);
	},
	nullable() {
		return gg(this);
	},
	nullish() {
		return fg(gg(this));
	},
	nonoptional(e) {
		return Sg(this, e);
	},
	array() {
		return q(this);
	},
	or(e) {
		return Qh([this, e]);
	},
	and(e) {
		return ng(this, e);
	},
	transform(e) {
		return Eg(this, ug(e));
	},
	default(e) {
		return vg(this, e);
	},
	prefault(e) {
		return bg(this, e);
	},
	catch(e) {
		return wg(this, e);
	},
	pipe(e) {
		return Eg(this, e);
	},
	readonly() {
		return Og(this);
	},
	describe(e) {
		let t = this.clone();
		return If.add(t, { description: e }), t;
	},
	meta(...e) {
		if (e.length === 0) return If.get(this);
		let t = this.clone();
		return If.add(t, e[0]), t;
	},
	isOptional() {
		return this.safeParse(void 0).success;
	},
	isNullable() {
		return this.safeParse(null).success;
	},
	apply(e, ...t) {
		return t.length === 0 ? e(this) : e(this, ...t);
	},
	get "~standard"() {
		return Ic(this, "~standard", {
			...Nu(this),
			jsonSchema: {
				input: nm(this, "input"),
				output: nm(this, "output")
			}
		});
	},
	set "~standard"(e) {
		Fc(this, "~standard", e);
	},
	parse: function e(t, n) {
		return Zm(this, t, n, { callee: e });
	},
	parseAsync: async function e(t, n) {
		return await Qm(this, t, n, { callee: e });
	},
	safeParse(e, t) {
		return $m(this, e, t);
	},
	async safeParseAsync(e, t) {
		return eh(this, e, t);
	},
	get spa() {
		return this?.safeParseAsync;
	},
	set spa(e) {
		Fc(this, "spa", e);
	},
	validate(e, t) {
		return yl(this, e, t);
	},
	validateAsync(e, t) {
		return xl(this, e, t);
	},
	encode: function e(t, n) {
		return th(this, t, n, { callee: e });
	},
	decode: function e(t, n) {
		return nh(this, t, n, { callee: e });
	},
	encodeAsync: async function e(t, n) {
		return await rh(this, t, n, { callee: e });
	},
	decodeAsync: async function e(t, n) {
		return await ih(this, t, n, { callee: e });
	},
	safeEncode(e, t) {
		return ah(this, e, t);
	},
	safeDecode(e, t) {
		return oh(this, e, t);
	},
	async safeEncodeAsync(e, t) {
		return sh(this, e, t);
	},
	async safeDecodeAsync(e, t) {
		return ch(this, e, t);
	},
	toJSONSchema(e) {
		return tm(this, {})(e);
	},
	get description() {
		return If.get(this)?.description;
	},
	get _def() {
		return this._zod.def;
	}
}), fh = /*@__PURE__*/ U("_ZodString", (e, t) => {
	Pu.init(e, t), dh.init(e, t), e._zod.processJSONSchema = (t, n, r) => vm(e, t, n, r);
}, /*@__PURE__*/ Lc({
	format: (e) => mm(e).format ?? null,
	minLength: (e) => mm(e).minimum ?? null,
	maxLength: (e) => mm(e).maximum ?? null
}, {
	regex(...e) {
		return this.check(/* @__PURE__ */ Tp(...e));
	},
	includes(...e) {
		return this.check(/* @__PURE__ */ Op(...e));
	},
	startsWith(...e) {
		return this.check(/* @__PURE__ */ kp(...e));
	},
	endsWith(...e) {
		return this.check(/* @__PURE__ */ Ap(...e));
	},
	min(...e) {
		return this.check(/* @__PURE__ */ Cp(...e));
	},
	max(...e) {
		return this.check(/* @__PURE__ */ Sp(...e));
	},
	length(...e) {
		return this.check(/* @__PURE__ */ wp(...e));
	},
	nonempty(...e) {
		return this.check(/* @__PURE__ */ Cp(1, ...e));
	},
	lowercase(e) {
		return this.check(/* @__PURE__ */ Ep(e));
	},
	uppercase(e) {
		return this.check(/* @__PURE__ */ Dp(e));
	},
	trim() {
		return this.check(/* @__PURE__ */ Np());
	},
	normalize(...e) {
		return this.check(/* @__PURE__ */ Mp(...e));
	},
	toLowerCase() {
		return this.check(/* @__PURE__ */ Pp());
	},
	toUpperCase() {
		return this.check(/* @__PURE__ */ Fp());
	},
	slugify() {
		return this.check(/* @__PURE__ */ Ip());
	}
})), ph = /*@__PURE__*/ U("ZodString", (e, t) => {
	Pu.init(e, t), fh.init(e, t);
}, {
	email(e) {
		return this.check(/* @__PURE__ */ zf(yh, e));
	},
	url(e) {
		return this.check(/* @__PURE__ */ Gf(Sh, e));
	},
	jwt(e) {
		return this.check(/* @__PURE__ */ op(Lh, e));
	},
	emoji(e) {
		return this.check(/* @__PURE__ */ Kf(Ch, e));
	},
	guid(e) {
		return this.check(/* @__PURE__ */ Bf(bh, e));
	},
	uuid(e) {
		return this.check(/* @__PURE__ */ Vf(xh, e));
	},
	uuidv4(e) {
		return this.check(/* @__PURE__ */ Hf(xh, e));
	},
	uuidv6(e) {
		return this.check(/* @__PURE__ */ Uf(xh, e));
	},
	uuidv7(e) {
		return this.check(/* @__PURE__ */ Wf(xh, e));
	},
	nanoid(e) {
		return this.check(/* @__PURE__ */ qf(wh, e));
	},
	cuid(e) {
		return this.check(/* @__PURE__ */ Jf(Th, e));
	},
	cuid2(e) {
		return this.check(/* @__PURE__ */ Yf(Eh, e));
	},
	ulid(e) {
		return this.check(/* @__PURE__ */ Xf(Dh, e));
	},
	base64(e) {
		return this.check(/* @__PURE__ */ rp(Ph, e));
	},
	base64url(e) {
		return this.check(/* @__PURE__ */ ip(Fh, e));
	},
	xid(e) {
		return this.check(/* @__PURE__ */ Zf(Oh, e));
	},
	ksuid(e) {
		return this.check(/* @__PURE__ */ Qf(kh, e));
	},
	ipv4(e) {
		return this.check(/* @__PURE__ */ $f(Ah, e));
	},
	ipv6(e) {
		return this.check(/* @__PURE__ */ ep(jh, e));
	},
	cidrv4(e) {
		return this.check(/* @__PURE__ */ tp(Mh, e));
	},
	cidrv6(e) {
		return this.check(/* @__PURE__ */ np(Nh, e));
	},
	e164(e) {
		return this.check(/* @__PURE__ */ ap(Ih, e));
	},
	datetime(e) {
		return this.check(/* @__PURE__ */ sp(hh, e));
	},
	date(e) {
		return this.check(/* @__PURE__ */ cp(gh, e));
	},
	time(e) {
		return this.check(/* @__PURE__ */ lp(_h, e));
	},
	duration(e) {
		return this.check(/* @__PURE__ */ up(vh, e));
	}
});
function W(e) {
	return /* @__PURE__ */ Rf(ph, e);
}
var mh = /*@__PURE__*/ U("ZodStringFormat", (e, t) => {
	Fu.init(e, t), fh.init(e, t);
}), hh = /*@__PURE__*/ U("ZodISODateTime", (e, t) => {
	ed.init(e, t), mh.init(e, t);
}), gh = /*@__PURE__*/ U("ZodISODate", (e, t) => {
	td.init(e, t), mh.init(e, t);
}), _h = /*@__PURE__*/ U("ZodISOTime", (e, t) => {
	nd.init(e, t), mh.init(e, t);
}), vh = /*@__PURE__*/ U("ZodISODuration", (e, t) => {
	rd.init(e, t), mh.init(e, t);
}), yh = /*@__PURE__*/ U("ZodEmail", (e, t) => {
	Ru.init(e, t), mh.init(e, t);
}), bh = /*@__PURE__*/ U("ZodGUID", (e, t) => {
	Iu.init(e, t), mh.init(e, t);
}), xh = /*@__PURE__*/ U("ZodUUID", (e, t) => {
	Lu.init(e, t), mh.init(e, t);
}), Sh = /*@__PURE__*/ U("ZodURL", (e, t) => {
	Ku.init(e, t), mh.init(e, t);
}), Ch = /*@__PURE__*/ U("ZodEmoji", (e, t) => {
	qu.init(e, t), mh.init(e, t);
}), wh = /*@__PURE__*/ U("ZodNanoID", (e, t) => {
	Ju.init(e, t), mh.init(e, t);
}), Th = /*@__PURE__*/ U("ZodCUID", (e, t) => {
	Yu.init(e, t), mh.init(e, t);
}), Eh = /*@__PURE__*/ U("ZodCUID2", (e, t) => {
	Xu.init(e, t), mh.init(e, t);
}), Dh = /*@__PURE__*/ U("ZodULID", (e, t) => {
	Zu.init(e, t), mh.init(e, t);
}), Oh = /*@__PURE__*/ U("ZodXID", (e, t) => {
	Qu.init(e, t), mh.init(e, t);
}), kh = /*@__PURE__*/ U("ZodKSUID", (e, t) => {
	$u.init(e, t), mh.init(e, t);
}), Ah = /*@__PURE__*/ U("ZodIPv4", (e, t) => {
	id.init(e, t), mh.init(e, t);
}), jh = /*@__PURE__*/ U("ZodIPv6", (e, t) => {
	sd.init(e, t), mh.init(e, t);
}), Mh = /*@__PURE__*/ U("ZodCIDRv4", (e, t) => {
	cd.init(e, t), mh.init(e, t);
}), Nh = /*@__PURE__*/ U("ZodCIDRv6", (e, t) => {
	ud.init(e, t), mh.init(e, t);
}), Ph = /*@__PURE__*/ U("ZodBase64", (e, t) => {
	pd.init(e, t), mh.init(e, t);
}), Fh = /*@__PURE__*/ U("ZodBase64URL", (e, t) => {
	gd.init(e, t), mh.init(e, t);
}), Ih = /*@__PURE__*/ U("ZodE164", (e, t) => {
	_d.init(e, t), mh.init(e, t);
}), Lh = /*@__PURE__*/ U("ZodJWT", (e, t) => {
	yd.init(e, t), mh.init(e, t);
}), Rh = /*@__PURE__*/ U("ZodNumber", (e, t) => {
	bd.init(e, t), dh.init(e, t), e._zod.processJSONSchema = (t, n, r) => ym(e, t, n, r), e.isFinite = !0;
}, /*@__PURE__*/ Lc({
	minValue: (e) => {
		let { minimum: t, exclusiveMinimum: n } = mm(e);
		return Math.max(t ?? -Infinity, n ?? -Infinity);
	},
	maxValue: (e) => {
		let { maximum: t, exclusiveMaximum: n } = mm(e);
		return Math.min(t ?? Infinity, n ?? Infinity);
	},
	isInt: (e) => {
		let { isInt: t, multipleOf: n } = mm(e);
		return !!t || !!n?.some(Number.isSafeInteger);
	},
	format: (e) => mm(e).format ?? null
}, {
	gt(e, t) {
		return this.check(/* @__PURE__ */ yp(e, t));
	},
	gte(e, t) {
		return this.check(/* @__PURE__ */ bp(e, t));
	},
	min(e, t) {
		return this.check(/* @__PURE__ */ bp(e, t));
	},
	lt(e, t) {
		return this.check(/* @__PURE__ */ _p(e, t));
	},
	lte(e, t) {
		return this.check(/* @__PURE__ */ vp(e, t));
	},
	max(e, t) {
		return this.check(/* @__PURE__ */ vp(e, t));
	},
	int(e) {
		return this.check(Bh(e));
	},
	safe(e) {
		return this.check(Bh(e));
	},
	positive(e) {
		return this.check(/* @__PURE__ */ yp(0, e));
	},
	nonnegative(e) {
		return this.check(/* @__PURE__ */ bp(0, e));
	},
	negative(e) {
		return this.check(/* @__PURE__ */ _p(0, e));
	},
	nonpositive(e) {
		return this.check(/* @__PURE__ */ vp(0, e));
	},
	multipleOf(e, t) {
		return this.check(/* @__PURE__ */ xp(e, t));
	},
	step(e, t) {
		return this.check(/* @__PURE__ */ xp(e, t));
	},
	finite() {
		return this;
	}
}));
function G(e) {
	return /* @__PURE__ */ dp(Rh, e);
}
var zh = /*@__PURE__*/ U("ZodNumberFormat", (e, t) => {
	xd.init(e, t), Rh.init(e, t);
});
function Bh(e) {
	return /* @__PURE__ */ fp(zh, e);
}
var Vh = /*@__PURE__*/ U("ZodBoolean", (e, t) => {
	Sd.init(e, t), dh.init(e, t), e._zod.processJSONSchema = (t, n, r) => bm(e, t, n, r);
});
function K(e) {
	return /* @__PURE__ */ pp(Vh, e);
}
var Hh = /*@__PURE__*/ U("ZodNull", (e, t) => {
	Cd.init(e, t), dh.init(e, t), e._zod.processJSONSchema = (t, n, r) => xm(e, t, n, r);
});
function Uh(e) {
	return /* @__PURE__ */ mp(Hh, e);
}
var Wh = /*@__PURE__*/ U("ZodUnknown", (e, t) => {
	wd.init(e, t), dh.init(e, t), e._zod.processJSONSchema = (e, t, n) => void 0;
});
function Gh() {
	return /* @__PURE__ */ hp(Wh);
}
var Kh = /*@__PURE__*/ U("ZodNever", (e, t) => {
	Td.init(e, t), dh.init(e, t), e._zod.processJSONSchema = (t, n, r) => Sm(e, t, n, r);
});
function qh(e) {
	return /* @__PURE__ */ gp(Kh, e);
}
var Jh = /*@__PURE__*/ U("ZodArray", (e, t) => {
	uh(), Dd.init(e, t), dh.init(e, t), e._zod.processJSONSchema = (t, n, r) => Dm(e, t, n, r), e.element = t.element;
}, {
	min(e, t) {
		return this.check(/* @__PURE__ */ Cp(e, t));
	},
	nonempty(e) {
		return this.check(/* @__PURE__ */ Cp(1, e));
	},
	max(e, t) {
		return this.check(/* @__PURE__ */ Sp(e, t));
	},
	length(e, t) {
		return this.check(/* @__PURE__ */ wp(e, t));
	},
	unwrap() {
		return this.element;
	}
});
function q(e, t) {
	return /* @__PURE__ */ Lp(Jh, e, t);
}
var Yh = /*@__PURE__*/ U("ZodObject", (e, t) => {
	uh(), Nd.init(e, t), dh.init(e, t), e._zod.processJSONSchema = (t, n, r) => km(e, t, n, r), Wc(e, "shape", (e) => e._zod.def.shape, !1);
}, {
	keyof() {
		return Y(Object.keys(this._zod.def.shape));
	},
	catchall(e) {
		return this.clone($s(this._zod.def, { catchall: e }));
	},
	passthrough() {
		return this.clone($s(this._zod.def, { catchall: Gh() }));
	},
	loose() {
		return this.clone($s(this._zod.def, { catchall: Gh() }));
	},
	strict() {
		return this.clone($s(this._zod.def, { catchall: qh() }));
	},
	strip() {
		return this.clone($s(this._zod.def, { catchall: void 0 }));
	},
	extend(e) {
		return _c(this, e);
	},
	safeExtend(e) {
		return yc(this, e);
	},
	merge(e) {
		return bc(this, e);
	},
	pick(e) {
		return mc(this, e);
	},
	omit(e) {
		return gc(this, e);
	},
	partial(...e) {
		return xc(dg, this, e[0]);
	},
	exactPartial(...e) {
		return xc(pg, this, e[0], "exactPartial");
	},
	required(...e) {
		return Sc(xg, this, e[0]);
	}
});
function Xh(e, t) {
	return new Yh({
		type: "object",
		shape: e ?? {},
		...H(t)
	});
}
function J(e, t) {
	return new Yh({
		type: "object",
		shape: e,
		catchall: qh(),
		...H(t)
	});
}
var Zh = /*@__PURE__*/ U("ZodUnion", (e, t) => {
	Fd.init(e, t), dh.init(e, t), e._zod.processJSONSchema = (t, n, r) => Am(e, t, n, r), e.options = t.options;
});
function Qh(e, t) {
	return new Zh({
		type: "union",
		options: e,
		...H(t)
	});
}
var $h = /*@__PURE__*/ U("ZodDiscriminatedUnion", (e, t) => {
	Zh.init(e, t), Ld.init(e, t);
});
function eg(e, t, n) {
	return new $h({
		type: "union",
		options: t,
		discriminator: e,
		...H(n)
	});
}
var tg = /*@__PURE__*/ U("ZodIntersection", (e, t) => {
	Rd.init(e, t), dh.init(e, t), e._zod.processJSONSchema = (t, n, r) => jm(e, t, n, r);
});
function ng(e, t) {
	return new tg({
		type: "intersection",
		left: e,
		right: t
	});
}
var rg = /*@__PURE__*/ U("ZodTuple", (e, t) => {
	uh(), Vd.init(e, t), dh.init(e, t), e._zod.processJSONSchema = (t, n, r) => Mm(e, t, n, r);
}, {
	rest(e) {
		return this.clone({
			...this._zod.def,
			rest: e
		});
	},
	partial() {
		let e = this._zod.def;
		if (e.checks?.length) throw Error(".partial() cannot be used on tuple schemas containing refinements");
		return this.clone({
			...e,
			items: e.items.map((e) => new dg({
				type: "optional",
				innerType: e
			}))
		});
	}
});
function ig(e, t, n) {
	let r = t instanceof Au;
	return new rg({
		type: "tuple",
		items: e,
		rest: r ? t : null,
		...H(r ? n : t)
	});
}
var ag = /*@__PURE__*/ U("ZodRecord", (e, t) => {
	uh(), Gd.init(e, t), dh.init(e, t), e._zod.processJSONSchema = (t, n, r) => Im(e, t, n, r), e.keyType = t.keyType, e.valueType = t.valueType;
});
function og(e, t, n) {
	return !t || !t._zod ? new ag({
		type: "record",
		keyType: W(),
		valueType: e,
		...H(t)
	}) : new ag({
		type: "record",
		keyType: e,
		valueType: t,
		...H(n)
	});
}
var sg = /*@__PURE__*/ U("ZodEnum", (e, t) => {
	Kd.init(e, t), dh.init(e, t), e._zod.processJSONSchema = (t, n, r) => Cm(e, t, n, r), e.enum = t.entries, e.options = [...e._zod.values];
	let n = new Set(Object.keys(t.entries));
	e.extract = (e, r) => {
		let i = {};
		for (let r of e) if (n.has(r)) i[r] = t.entries[r];
		else throw Error(`Key ${r} not found in enum`);
		return new sg({
			...t,
			checks: [],
			...H(r),
			entries: i
		});
	}, e.exclude = (e, r) => {
		let i = { ...t.entries };
		for (let t of e) if (n.has(t)) delete i[t];
		else throw Error(`Key ${t} not found in enum`);
		return new sg({
			...t,
			checks: [],
			...H(r),
			entries: i
		});
	};
});
function Y(e, t) {
	return new sg({
		type: "enum",
		entries: Array.isArray(e) ? Object.fromEntries(e.map((e) => [e, e])) : e,
		...H(t)
	});
}
var cg = /*@__PURE__*/ U("ZodLiteral", (e, t) => {
	qd.init(e, t), dh.init(e, t), e._zod.processJSONSchema = (t, n, r) => wm(e, t, n, r), e.values = new Set(t.values), Object.defineProperty(e, "value", { get() {
		if (t.values.length > 1) throw Error("This schema contains multiple valid literal values. Use `.values` instead.");
		return t.values[0];
	} });
});
function X(e, t) {
	return new cg({
		type: "literal",
		values: Array.isArray(e) ? e : [e],
		...H(t)
	});
}
var lg = /*@__PURE__*/ U("ZodTransform", (e, t) => {
	uh(), Jd.init(e, t), dh.init(e, t), e._zod.processJSONSchema = (t, n, r) => Em(e, t, n, r), e._zod.parse = (n, r) => {
		if (r.direction === "backward") throw new Qc(e.constructor.name);
		n.addIssue = (r) => {
			if (typeof r == "string") n.issues.push(Nc(r, n.value, t));
			else {
				let t = r;
				t.fatal && (t.continue = !1), t.code ??= "custom", "input" in t || (t.input = n.value), t.inst ??= e, n.issues.push(Nc(t));
			}
		};
		let i = t.transform(n.value, n);
		return i instanceof Promise ? i.then((e) => (n.value = e, n)) : (n.value = i, n);
	};
});
function ug(e) {
	return new lg({
		type: "transform",
		transform: e
	});
}
var dg = /*@__PURE__*/ U("ZodOptional", (e, t) => {
	Xd.init(e, t), dh.init(e, t), e._zod.processJSONSchema = (t, n, r) => Km(e, t, n, r), e.unwrap = () => e._zod.def.innerType;
});
function fg(e) {
	return new dg({
		type: "optional",
		innerType: e
	});
}
var pg = /*@__PURE__*/ U("ZodExactOptional", (e, t) => {
	Zd.init(e, t), dh.init(e, t), e._zod.processJSONSchema = (t, n, r) => Km(e, t, n, r), e.unwrap = () => e._zod.def.innerType;
});
function mg(e) {
	return new pg({
		type: "optional",
		innerType: e
	});
}
var hg = /*@__PURE__*/ U("ZodNullable", (e, t) => {
	Qd.init(e, t), dh.init(e, t), e._zod.processJSONSchema = (t, n, r) => Lm(e, t, n, r), e.unwrap = () => e._zod.def.innerType;
});
function gg(e) {
	return new hg({
		type: "nullable",
		innerType: e
	});
}
var _g = /*@__PURE__*/ U("ZodDefault", (e, t) => {
	$d.init(e, t), dh.init(e, t), e._zod.processJSONSchema = (t, n, r) => Vm(e, t, n, r), e.unwrap = () => e._zod.def.innerType, e.removeDefault = e.unwrap;
});
function vg(e, t) {
	return new _g({
		type: "default",
		innerType: e,
		get defaultValue() {
			return typeof t == "function" ? t() : oc(t);
		}
	});
}
var yg = /*@__PURE__*/ U("ZodPrefault", (e, t) => {
	tf.init(e, t), dh.init(e, t), e._zod.processJSONSchema = (t, n, r) => Hm(e, t, n, r), e.unwrap = () => e._zod.def.innerType;
});
function bg(e, t) {
	return new yg({
		type: "prefault",
		innerType: e,
		get defaultValue() {
			return typeof t == "function" ? t() : oc(t);
		}
	});
}
var xg = /*@__PURE__*/ U("ZodNonOptional", (e, t) => {
	nf.init(e, t), dh.init(e, t), e._zod.processJSONSchema = (t, n, r) => Rm(e, t, n, r), e.unwrap = () => e._zod.def.innerType;
});
function Sg(e, t) {
	return new xg({
		type: "nonoptional",
		innerType: e,
		...H(t)
	});
}
var Cg = /*@__PURE__*/ U("ZodCatch", (e, t) => {
	of.init(e, t), dh.init(e, t), e._zod.processJSONSchema = (t, n, r) => Um(e, t, n, r), e.unwrap = () => e._zod.def.innerType, e.removeCatch = e.unwrap;
});
function wg(e, t) {
	return new Cg({
		type: "catch",
		innerType: e,
		catchValue: typeof t == "function" ? t : Kc(t)
	});
}
var Tg = /*@__PURE__*/ U("ZodPipe", (e, t) => {
	sf.init(e, t), dh.init(e, t), e._zod.processJSONSchema = (t, n, r) => Wm(e, t, n, r), e.in = t.in, e.out = t.out;
});
function Eg(e, t) {
	return new Tg({
		type: "pipe",
		in: e,
		out: t
	});
}
var Dg = /*@__PURE__*/ U("ZodReadonly", (e, t) => {
	lf.init(e, t), dh.init(e, t), e._zod.processJSONSchema = (t, n, r) => Gm(e, t, n, r), e.unwrap = () => e._zod.def.innerType;
});
function Og(e) {
	return new Dg({
		type: "readonly",
		innerType: e
	});
}
var kg = /*@__PURE__*/ U("ZodLazy", (e, t) => {
	df.init(e, t), dh.init(e, t), e._zod.processJSONSchema = (t, n, r) => qm(e, t, n, r), e.unwrap = () => e._zod.def.getter();
});
function Ag(e) {
	return new kg({
		type: "lazy",
		getter: e
	});
}
var jg = /*@__PURE__*/ U("ZodCustom", (e, t) => {
	ff.init(e, t), dh.init(e, t), e._zod.processJSONSchema = (t, n, r) => Tm(e, t, n, r);
});
function Mg(e, t = {}) {
	return /* @__PURE__ */ Rp(jg, e, t);
}
function Ng(e, t) {
	return /* @__PURE__ */ zp(e, t);
}
function Pg(e) {
	let t = Ag(() => Qh([
		W(e),
		G(),
		K(),
		Uh(),
		q(t),
		og(W(), t)
	]));
	return t;
}
//#endregion
//#region ../schema/src/common.ts
var Z = W().regex(/^[A-Za-z][A-Za-z0-9_-]{0,63}$/, "must start with a letter and use only letters, digits, _ or -"), Fg = Z;
W().regex(/^[a-z0-9][a-z0-9_./-]{0,127}$/, "asset keys use lower-case letters, digits, _ . / -");
var Ig = (e) => [...e].some((e) => e.charCodeAt(0) <= 31 || e.charCodeAt(0) === 127), Lg = W().min(1).max(255).refine((e) => e === e.trim() && !Ig(e) && !e.startsWith("asset:"), "a file name has no control characters, no spaces at the ends and does not start with \"asset:\""), Rg = /^asset:([A-Za-z0-9_-]{1,64})$/, zg = Qh([W().regex(Rg), Lg]), Bg = Qh([X(""), zg]), Vg = W().regex(/^[A-Za-z][A-Za-z0-9_.-]{0,63}$/, "flag names start with a letter; letters, digits, _ . - allowed"), Hg = Qh([
	K(),
	G(),
	W()
]), Ug = W().regex(/^[a-z]{2,3}(-[A-Za-z0-9]{2,8})*$/, "use a language tag such as en or zh-Hans"), Wg = Y([
	"far-left",
	"left",
	"center",
	"right",
	"far-right"
]), Gg = J({
	x: G().min(0).max(1),
	y: G().min(0).max(1),
	scale: G().positive().max(10).optional()
}), Kg = W().regex(/^#[0-9a-fA-F]{6}$/, "use a color written as #rrggbb, such as #000000"), qg = G().int().min(0).max(6e5), Jg = G().min(0).max(1), Yg = Ag(() => Qh([
	J({
		flag: Vg,
		is: Hg
	}),
	J({
		flag: Vg,
		isNot: Hg
	}),
	J({
		flag: Vg,
		gt: G()
	}),
	J({
		flag: Vg,
		gte: G()
	}),
	J({
		flag: Vg,
		lt: G()
	}),
	J({
		flag: Vg,
		lte: G()
	}),
	J({ completed: Z }),
	J({ and: q(Yg).min(1) }),
	J({ or: q(Yg).min(1) }),
	J({ not: Yg })
])), Xg = Qh([J({
	flag: Vg,
	to: Hg
}), J({
	flag: Vg,
	add: G()
})]);
function Zg(e, t = /* @__PURE__ */ new Set()) {
	return "flag" in e ? t.add(e.flag) : "and" in e ? e.and.forEach((e) => Zg(e, t)) : "or" in e ? e.or.forEach((e) => Zg(e, t)) : "not" in e && Zg(e.not, t), t;
}
function Qg(e) {
	return "completed" in e ? !0 : "and" in e ? e.and.some(Qg) : "or" in e ? e.or.some(Qg) : "not" in e && Qg(e.not);
}
var $g = Y([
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
]), e_ = G().min(.1).max(5), t_ = G().min(.1).max(5), n_ = {
	durationMs: qg.optional(),
	intensity: Jg.optional(),
	speed: e_.optional(),
	size: t_.optional()
}, r_ = (e, t) => ({
	label: e,
	min: 0,
	max: 1,
	step: .05,
	default: t
}), i_ = (e = "Speed") => ({
	label: e,
	min: .25,
	max: 4,
	step: .05,
	default: 1
}), a_ = (e) => ({
	label: e,
	min: .25,
	max: 4,
	step: .05,
	default: 1
}), o_ = {
	shake: {
		label: "Shake",
		defaultDurationMs: 700,
		params: {
			intensity: r_("Strength", .7),
			speed: i_("Shakes per second")
		}
	},
	"flash-white": {
		label: "White flash",
		defaultDurationMs: 400,
		params: { intensity: r_("Brightness", .9) }
	},
	"flash-red": {
		label: "Red flash",
		defaultDurationMs: 500,
		params: { intensity: r_("Brightness", .8) }
	},
	zoom: {
		label: "Zoom pulse",
		defaultDurationMs: 1200,
		params: { intensity: r_("How far", .6) }
	},
	blur: {
		label: "Blur",
		defaultDurationMs: 1500,
		params: { intensity: r_("Amount", .6) }
	},
	glitch: {
		label: "Glitch",
		defaultDurationMs: 700,
		params: {
			intensity: r_("Strength", .7),
			speed: i_("Glitch rate")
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
			intensity: r_("Visibility", .7),
			speed: i_("Fall speed"),
			size: a_("Drop length")
		}
	},
	snow: {
		label: "Snow",
		defaultDurationMs: 5e3,
		params: {
			intensity: r_("Visibility", .8),
			speed: i_("Fall speed"),
			size: a_("Flake size")
		}
	},
	embers: {
		label: "Embers",
		defaultDurationMs: 5e3,
		params: {
			intensity: r_("Visibility", .8),
			speed: i_("Rise speed"),
			size: a_("Ember size")
		}
	},
	"dream-glow": {
		label: "Dream glow",
		defaultDurationMs: 4e3,
		params: {
			intensity: r_("Glow", .7),
			speed: i_("Pulse rate"),
			size: a_("Spread")
		}
	},
	"old-film": {
		label: "Old film",
		defaultDurationMs: 6e3,
		params: {
			intensity: r_("Grain", .7),
			speed: i_("Flicker rate")
		}
	},
	vignette: {
		label: "Vignette",
		defaultDurationMs: 3e3,
		params: {
			intensity: r_("Darkness", .85),
			size: a_("Reach")
		}
	}
};
function s_(e) {
	let t = o_[e.name];
	return {
		name: e.name,
		durationMs: e.durationMs ?? t.defaultDurationMs,
		intensity: e.intensity ?? t.params.intensity?.default ?? .7,
		speed: e.speed ?? t.params.speed?.default ?? 1,
		size: e.size ?? t.params.size?.default ?? 1
	};
}
var c_ = Y([
	"both",
	"stage",
	"dialog",
	"none"
]), l_ = (e) => e === "both" || e === "stage", u_ = (e) => e === "both" || e === "dialog", d_ = Y([
	"left",
	"right",
	"follow"
]), f_ = Y([
	"off",
	"subtle",
	"strong"
]), p_ = Y([
	"cut",
	"fade",
	"slide"
]), m_ = J({
	show: c_.optional(),
	faceSide: d_.optional(),
	tone: f_.optional(),
	dim: f_.optional(),
	shrink: K().optional(),
	animation: p_.optional()
});
function h_(e) {
	return {
		dim: e?.dim ?? e?.tone ?? "subtle",
		shrink: e?.shrink ?? !1
	};
}
var g_ = {
	show: "both",
	faceSide: "left",
	tone: "subtle",
	animation: "fade"
};
function __(e) {
	return {
		show: e?.show ?? g_.show,
		faceSide: e?.faceSide ?? g_.faceSide,
		tone: e?.tone ?? g_.tone,
		animation: e?.animation ?? g_.animation
	};
}
var v_ = {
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
}, y_ = .5, b_ = .9;
function x_(e, t = 0) {
	if (e === "off") return {
		brightness: 1,
		saturate: 1,
		scale: 1
	};
	let n = v_[e];
	return {
		...n,
		brightness: 1 - Math.min(b_, 1 - n.brightness + t)
	};
}
var S_ = Y([
	"face",
	"temporary",
	"stage",
	"leave"
]), C_ = Y(["back", "front"]), w_ = Y(["replace", "share"]), T_ = J({
	picture: S_.optional(),
	slot: Wg.optional(),
	pos: Gg.optional(),
	ifTaken: w_.optional(),
	flip: K().optional(),
	layer: C_.optional(),
	faceSide: d_.optional(),
	show: c_.optional(),
	toneDown: K().optional(),
	animation: p_.optional()
}), E_ = [
	"left",
	"center",
	"right"
], D_ = qg, O_ = Qh([Wg, Gg]), k_ = Y([
	"top-left",
	"top",
	"top-right",
	"left",
	"center",
	"right",
	"bottom-left",
	"bottom",
	"bottom-right"
]), A_ = Y(["cover", "contain"]), j_ = Y([
	"fade",
	"left",
	"right",
	"top",
	"bottom"
]), M_ = Y([
	"linear",
	"in",
	"out",
	"inOut"
]), N_ = (e, t) => q(J({
	t: qg,
	value: G().min(e).max(t),
	ease: M_.optional()
})).max(200), P_ = J({
	x: N_(-5, 5).optional(),
	y: N_(-5, 5).optional(),
	scale: N_(0, 8).optional(),
	scaleY: N_(0, 8).optional(),
	rotation: N_(-3600, 3600).optional(),
	opacity: N_(0, 1).optional()
}), F_ = {
	locked: X(!0).optional(),
	hidden: X(!0).optional()
}, I_ = eg("type", [
	J({
		type: X("image"),
		...F_,
		startTime: D_,
		endTime: D_.optional(),
		label: W().max(120).optional(),
		src: Bg,
		position: O_.optional(),
		focus: k_.optional(),
		pivot: k_.optional(),
		fit: A_.optional(),
		rotation: G().min(-360).max(360).optional(),
		flipX: X(!0).optional(),
		flipY: X(!0).optional(),
		scale: G().min(.1).max(4).optional(),
		offset: J({
			x: G().min(-1).max(1),
			y: G().min(-1).max(1)
		}).optional(),
		fadeInMs: qg.optional(),
		fadeOutMs: qg.optional(),
		enter: j_.optional(),
		exit: j_.optional(),
		animation: P_.optional(),
		animated: X(!0).optional()
	}),
	J({
		type: X("video"),
		...F_,
		startTime: D_,
		endTime: D_.optional(),
		label: W().max(120).optional(),
		src: Bg,
		position: O_.optional(),
		focus: k_.optional(),
		pivot: k_.optional(),
		fit: A_.optional(),
		rotation: G().min(-360).max(360).optional(),
		flipX: X(!0).optional(),
		flipY: X(!0).optional(),
		scale: G().min(.1).max(4).optional(),
		offset: J({
			x: G().min(-1).max(1),
			y: G().min(-1).max(1)
		}).optional(),
		loop: K().optional(),
		fadeInMs: qg.optional(),
		fadeOutMs: qg.optional(),
		enter: j_.optional(),
		exit: j_.optional(),
		animation: P_.optional(),
		animated: X(!0).optional()
	}),
	J({
		type: X("text"),
		...F_,
		startTime: D_,
		endTime: D_.optional(),
		label: W().max(120).optional(),
		textKey: Fg,
		position: O_.optional(),
		align: Y([
			"left",
			"center",
			"right"
		]).optional(),
		font: Y(["serif", "sans"]).optional(),
		bold: K().optional(),
		italic: K().optional(),
		shadow: K().optional(),
		size: G().min(.5).max(30).optional(),
		color: Kg.optional(),
		fadeInMs: qg.optional(),
		fadeOutMs: qg.optional(),
		enter: j_.optional(),
		exit: j_.optional(),
		animation: P_.optional(),
		animated: X(!0).optional()
	}),
	J({
		type: X("color"),
		...F_,
		startTime: D_,
		endTime: D_.optional(),
		label: W().max(120).optional(),
		color: Kg.optional(),
		strength: Jg.optional(),
		fadeInMs: qg.optional(),
		fadeOutMs: qg.optional(),
		animation: P_.optional(),
		animated: X(!0).optional()
	}),
	J({
		type: X("animation"),
		...F_,
		startTime: D_,
		endTime: D_.optional(),
		label: W().max(120).optional(),
		src: Bg,
		clip: Z.optional(),
		state: Z.optional(),
		range: Z.optional(),
		loop: K().optional(),
		speed: G().min(.1).max(4).optional(),
		position: O_.optional(),
		scale: G().min(.1).max(4).optional(),
		offset: J({
			x: G().min(-1).max(1),
			y: G().min(-1).max(1)
		}).optional(),
		fadeInMs: qg.optional(),
		fadeOutMs: qg.optional()
	}),
	J({
		type: X("sound"),
		startTime: D_,
		endTime: D_.optional(),
		fadeOutMs: qg.optional(),
		label: W().max(120).optional(),
		src: Bg,
		volume: Jg.optional()
	}),
	J({
		type: X("voice"),
		startTime: D_,
		endTime: D_.optional(),
		fadeOutMs: qg.optional(),
		label: W().max(120).optional(),
		src: Bg,
		volume: Jg.optional(),
		duckMusic: K().optional()
	}),
	J({
		type: X("music_stop"),
		startTime: D_,
		label: W().max(120).optional(),
		fadeMs: qg.optional()
	}),
	J({
		type: X("music"),
		startTime: D_,
		endTime: D_.optional(),
		fadeOutMs: qg.optional(),
		label: W().max(120).optional(),
		src: Bg,
		fadeMs: qg.optional(),
		volume: Jg.optional()
	}),
	J({
		type: X("effect"),
		startTime: D_,
		label: W().max(120).optional(),
		name: $g,
		...n_
	}),
	J({
		type: X("end_scene"),
		startTime: D_
	})
]), L_ = J({
	imageFadeInMs: qg.optional(),
	imageFadeOutMs: qg.optional(),
	imageEnter: j_.optional(),
	imageExit: j_.optional()
}), R_ = J({
	label: W().max(120).optional(),
	defaults: L_.optional(),
	items: q(I_)
}), z_ = Y([
	"dawn",
	"day",
	"dusk",
	"night",
	"storm",
	"dream"
]), B_ = Y([
	"fade",
	"cut",
	"blur"
]), V_ = .25, H_ = G().min(V_).max(2), U_ = J({
	fit: Y([
		"contain",
		"cover",
		"stretch"
	]),
	width: G().min(.02).max(2),
	height: G().min(.02).max(2),
	focus: k_.optional()
}), W_ = Y(["shadow", "border"]), G_ = {
	brightness: {
		min: V_,
		max: 2
	},
	contrast: {
		min: .25,
		max: 2
	},
	saturation: {
		min: 0,
		max: 2
	},
	temperature: {
		min: -1,
		max: 1
	}
}, K_ = J({
	temperature: G().min(-1).max(1).optional(),
	brightness: G().min(G_.brightness.min).max(G_.brightness.max).optional(),
	contrast: G().min(G_.contrast.min).max(G_.contrast.max).optional(),
	saturation: G().min(G_.saturation.min).max(G_.saturation.max).optional()
}), q_ = K_, J_ = eg("op", [
	J({
		op: X("bg"),
		asset: zg,
		fadeMs: qg.optional(),
		style: B_.optional()
	}),
	J({
		op: X("music"),
		asset: zg.nullable(),
		fadeMs: qg.optional(),
		volume: Jg.optional()
	}),
	J({
		op: X("sfx"),
		asset: zg,
		volume: Jg.optional()
	}),
	J({
		op: X("enter"),
		who: Z,
		slot: Wg.optional(),
		pos: Gg.optional(),
		expr: W().max(64).optional(),
		share: K().optional(),
		flip: K().optional(),
		layer: C_.optional(),
		animation: p_.optional(),
		fadeMs: qg.optional()
	}),
	J({
		op: X("exit"),
		who: Z,
		animation: p_.optional(),
		fadeMs: qg.optional()
	}),
	J({
		op: X("expr"),
		who: Z,
		expr: W().max(64)
	}),
	J({
		op: X("show"),
		id: Z,
		asset: zg,
		slot: Wg.optional(),
		pos: Gg.optional(),
		layer: Y(["back", "front"]).optional(),
		frame: U_.optional(),
		style: W_.optional(),
		adjust: K_.optional(),
		flipX: X(!0).optional(),
		flipY: X(!0).optional(),
		fadeMs: qg.optional()
	}),
	J({
		op: X("hide"),
		id: Z,
		fadeMs: qg.optional()
	}),
	J({
		op: X("effect"),
		name: $g,
		...n_
	}),
	J({
		op: X("tone"),
		mood: z_,
		fadeMs: qg.optional()
	}),
	J({
		op: X("dim"),
		amount: Jg
	}),
	J({
		op: X("backdrop"),
		brightness: H_.optional(),
		blur: Jg.optional()
	}),
	J({
		op: X("light"),
		who: Z,
		brightness: H_,
		adjust: K_.omit({ brightness: !0 }).optional()
	}),
	J({
		op: X("clear"),
		what: Y([
			"portraits",
			"objects",
			"all"
		]),
		animation: p_.optional(),
		when: Y(["with", "before"]).optional()
	})
]), Y_ = J({
	autoplay: K().optional(),
	pauseGame: K().optional(),
	durationMs: G().int().min(0).max(6e5).optional()
});
function X_(e, t, n) {
	let r = n?.autoplay ?? t?.autoplay ?? !1, i = n?.durationMs ?? t?.durationMs;
	return {
		autoplay: r,
		pauseGame: !r || (n?.pauseGame ?? t?.pauseGame ?? !1),
		allowManualAdvance: !r || (e?.autoplayAllowManualAdvance ?? !0),
		delayMs: e?.autoplayDelayMs ?? 600,
		...i === void 0 ? {} : { durationMs: i }
	};
}
var Z_ = J({
	delayMs: G().int().min(0).max(6e5).optional(),
	allowManualAdvance: K().optional(),
	pauseGame: K().optional()
});
function Q_(e = {}) {
	return {
		autoplay: !0,
		delayMs: e.delayMs ?? 600,
		allowManualAdvance: e.allowManualAdvance ?? !0,
		pauseGame: e.pauseGame ?? !1
	};
}
var $_ = Y(["top", "bottom"]), ev = [
	"bubble",
	"face-box",
	"box"
], tv = Y(["inside", "outside"]), nv = ["standard", "long"], rv = Y([
	"portrait-short",
	"portrait-long",
	"together",
	"text-short",
	"text-long"
]), iv = [
	"left",
	"center",
	"right"
], av = Y(["filled", "outlined"]), ov = J({
	mode: Y([...ev, "auto"]).optional(),
	position: $_.optional(),
	facePlacement: tv.optional(),
	enter: rv.optional()
}), sv = J({
	mode: Y(nv).optional(),
	position: $_.optional(),
	align: Y(iv).optional(),
	horizontalAlign: Y(iv).optional()
}), cv = J({
	line: ov.optional(),
	narration: sv.optional()
}), lv = {
	mode: "face-box",
	position: "bottom",
	facePlacement: "inside",
	enter: "portrait-short"
}, uv = {
	mode: "standard",
	position: "top",
	align: "left",
	horizontalAlign: "left"
}, dv = (e) => e ? "box" : "face-box", fv = (e, t) => {
	let n = e?.mode ?? t?.line?.mode;
	return n === void 0 || n === "auto";
};
function pv(e, t, n) {
	return {
		mode: fv(e, t) ? dv(n?.stagePortrait) : e?.mode ?? t?.line?.mode,
		position: e?.position ?? t?.line?.position ?? lv.position,
		facePlacement: e?.facePlacement ?? t?.line?.facePlacement ?? lv.facePlacement,
		enter: e?.enter ?? t?.line?.enter ?? lv.enter
	};
}
function mv(e, t) {
	return {
		mode: e?.mode ?? t?.narration?.mode ?? uv.mode,
		position: e?.position ?? t?.narration?.position ?? uv.position,
		align: e?.align ?? t?.narration?.align ?? uv.align,
		horizontalAlign: e?.horizontalAlign ?? t?.narration?.horizontalAlign ?? e?.align ?? t?.narration?.align ?? uv.horizontalAlign
	};
}
//#endregion
//#region ../schema/src/steps.ts
var hv = {
	id: Z,
	when: Yg.optional(),
	stage: q(J_).optional(),
	note: W().max(500).optional(),
	hidden: K().optional(),
	inRoute: Z.optional()
}, gv = J({
	...hv,
	type: X("narration"),
	presentation: sv.optional(),
	playback: Y_.optional(),
	text: Fg,
	voice: zg.optional(),
	duckMusic: K().optional()
}), _v = Y([
	"crossfade",
	"cut",
	"in-out"
]), vv = J({
	...hv,
	type: X("line"),
	presentation: ov.optional(),
	playback: Y_.optional(),
	speaker: Z,
	expr: W().max(64).optional(),
	exprChange: _v.optional(),
	portrait: T_.optional(),
	text: Fg,
	voice: zg.optional(),
	duckMusic: K().optional()
}), yv = J({
	...hv,
	type: X("sequence"),
	ref: Z,
	blocking: K().default(!0),
	skippable: K().default(!0),
	trigger: Y(["auto", "onClick"]).default("auto"),
	skipPromptKey: Fg.optional(),
	hold: K().default(!1),
	keepDialog: K().default(!1),
	layer: Y(["behind", "front"]).default("behind"),
	fadeInMs: G().int().min(0).max(1e4).optional()
}), bv = J({
	...hv,
	type: X("play-scene"),
	asset: Bg,
	blocking: K().default(!0),
	skippable: K().default(!0),
	keepDialog: K().default(!1),
	until: Z.optional()
}), xv = J({
	...hv,
	type: X("hold-end"),
	start: Z,
	ending: Y(["fade", "cut"]).default("fade"),
	fadeMs: G().int().min(0).max(1e4).default(500)
}), Sv = J({
	...hv,
	type: X("delay"),
	ms: qg,
	skippable: K().default(!1)
}), Cv = Y([
	"picture",
	"music",
	"dialog"
]), wv = Y([
	"out",
	"in",
	"through"
]), Tv = G().int().min(0).max(1e4), Ev = J({
	...hv,
	type: X("transition"),
	mode: wv.default("through"),
	color: Kg.default("#000000"),
	affects: q(Cv).min(1).refine((e) => new Set(e).size === e.length, "list each part once").default(["picture", "music"]),
	outMs: Tv.default(1e3),
	holdMs: Tv.default(500),
	inMs: Tv.default(1e3),
	skippable: K().default(!1)
}), Dv = J({
	...hv,
	type: X("event"),
	name: Z,
	params: og(W(), Pg()).optional(),
	outcomes: q(Z).min(1),
	default: Z,
	resultFlag: Vg.optional()
}), Ov = J({
	...hv,
	type: X("set"),
	set: q(Xg).min(1)
}), kv = J({
	id: Z,
	text: Fg,
	when: Yg.optional(),
	set: q(Xg).optional()
}), Av = J({
	...hv,
	type: X("choice"),
	prompt: Fg.optional(),
	options: q(kv).min(2)
}), jv = J({
	...hv,
	type: X("end"),
	exit: Z
}), Mv = J({
	...hv,
	type: X("leave"),
	from: Y(["scene", "fork"]).default("scene")
}), Nv = J({
	...hv,
	type: X("goto"),
	scene: Z.optional(),
	mark: Z.optional()
}), Pv = J({
	...hv,
	type: X("mark"),
	label: W().max(80).default("")
}), Fv = J({
	id: Z,
	label: W().max(80).optional(),
	when: Yg.optional()
}), Iv = J({
	...hv,
	type: X("fork"),
	routes: q(Fv).min(1)
}), Lv = eg("type", [
	J({
		...hv,
		type: X("autoplay-start"),
		settings: Z_.optional()
	}),
	J({
		...hv,
		type: X("autoplay-end"),
		start: Z
	}),
	gv,
	vv,
	yv,
	bv,
	Sv,
	Ev,
	xv,
	Dv,
	Ov,
	Av,
	jv,
	Iv,
	Mv,
	Nv,
	Pv
]);
//#endregion
//#region ../schema/src/routes.ts
function Rv(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) if (n.type === "fork") for (let e of n.routes) t.has(e.id) || t.set(e.id, {
		fork: n,
		route: e
	});
	return t;
}
function zv(e, t) {
	let n = [], r = /* @__PURE__ */ new Set(), i = e.inRoute;
	for (; i && !r.has(i);) {
		r.add(i);
		let e = t.get(i);
		if (!e) break;
		n.unshift(e), i = e.fork.inRoute;
	}
	return n;
}
function Bv(e, t) {
	let n = [];
	for (let { fork: r, route: i } of zv(e, t)) r.when && n.push(r.when), i.when && n.push(i.when);
	if (e.when && n.push(e.when), n.length !== 0) return n.length === 1 ? n[0] : { and: n };
}
function Vv(e) {
	if (!e.some((e) => e.type === "fork" || e.inRoute)) return [...e];
	let t = Rv(e);
	return e.map((e) => {
		let n = Bv(e, t);
		if (!n && !e.inRoute && e.type !== "fork") return e;
		let r = { ...e };
		return delete r.inRoute, delete r.when, e.type === "fork" && (delete r.routes, r.type = "set", r.set = []), n && (r.when = n), r;
	});
}
function Hv(e, t) {
	let n = e[t];
	if (n?.type !== "fork") return t;
	let r = Rv(e), i = t;
	return e.forEach((e, t) => {
		t > i && zv(e, r).some((e) => e.fork === n) && (i = t);
	}), i;
}
function Uv(e, t) {
	let n = e[t];
	if (n?.type !== "leave") return;
	if (n.from === "scene") return "scene";
	let r = zv(n, Rv(e)).at(-1)?.fork;
	if (!r) return;
	let i = e[Hv(e, e.indexOf(r)) + 1];
	return i ? i.id : "scene";
}
//#endregion
//#region ../schema/src/transition.ts
var Wv = {
	mode: "through",
	color: "#000000",
	affects: ["picture", "music"],
	outMs: 1e3,
	holdMs: 500,
	inMs: 1e3,
	skippable: !1
};
function Gv(e) {
	let t = e.mode ?? Wv.mode;
	return {
		mode: t,
		color: e.color ?? Wv.color,
		affects: [...e.affects ?? Wv.affects],
		outMs: t === "in" ? 0 : e.outMs ?? Wv.outMs,
		holdMs: t === "through" ? e.holdMs ?? Wv.holdMs : 0,
		inMs: t === "out" ? 0 : e.inMs ?? Wv.inMs,
		skippable: e.skippable ?? Wv.skippable
	};
}
//#endregion
//#region ../schema/src/character.ts
var Kv = J({
	x: G().min(-100).max(200),
	y: G().min(-100).max(200),
	zoom: G().min(.05).max(8)
}), qv = J({
	x: G().min(0).max(1),
	y: G().min(0).max(1),
	size: G().min(.02).max(1)
}), Jv = {
	x: .49,
	y: .22,
	size: .37
}, Yv = Y([
	"right",
	"left",
	"front"
]), Xv = J({
	scale: G().min(.3).max(2).optional(),
	lift: G().min(-.5).max(.5).optional(),
	sameAs: W().min(1).max(64).optional(),
	flip: K().optional(),
	head: qv.optional(),
	looks: Yv.optional()
}), Zv = J({
	id: Z,
	variantOf: Z.optional(),
	group: W().min(1).max(64).optional(),
	speakerBadge: av.optional(),
	names: og(Ug, W().min(1).max(80)).refine((e) => Object.keys(e).length > 0, "at least one name"),
	fullNames: og(Ug, W().min(1).max(160)).optional(),
	faceCrops: og(W().max(64), Kv).optional(),
	color: W().regex(/^#[0-9a-fA-F]{6}$/).optional(),
	label: W().max(80).optional(),
	note: W().max(2e3).optional(),
	expressions: og(W().max(64), zg).default({}),
	faces: og(W().max(64), zg).optional(),
	expressionOrder: q(W().max(64)).max(200).optional(),
	defaultExpression: W().max(64).optional(),
	home: Wg.optional(),
	faceSide: d_.optional(),
	dimExtra: G().min(0).max(y_).optional(),
	looks: Yv.optional(),
	fits: og(W().max(64), Xv).optional()
}), Qv = Qh([Zv.extend({ variantOf: qh().optional() }), Zv.extend({
	variantOf: Z,
	names: Zv.shape.names.optional(),
	expressions: Zv.shape.expressions.removeDefault().optional()
})]);
function $v(e, t, n) {
	let r = (e) => e.split("-")[0].toLowerCase(), i = (t) => e[t] ?? Object.entries(e).find(([e]) => r(e) === r(t))?.[1];
	return i(t) ?? i(n) ?? Object.values(e)[0];
}
function ey(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let t of e) n.set(t.id, t);
	for (let e of t) n.set(e.id, e);
	return [...n.values()];
}
var ty = [
	"names",
	"fullNames",
	"color",
	"speakerBadge",
	"home",
	"faceSide",
	"dimExtra"
], ny = [
	"expressions",
	"faces",
	"faceCrops",
	"expressionOrder",
	"defaultExpression",
	"fits",
	"looks"
];
function ry(e) {
	let t = new Map(e.map((e) => [e.id, e]));
	return e.flatMap((e) => {
		let n = e.variantOf === void 0 ? void 0 : t.get(e.variantOf);
		if (n?.variantOf !== void 0) return [];
		let r = { ...e };
		if (delete r.variantOf, n) {
			for (let e of ty) r[e] === void 0 && n[e] !== void 0 && Object.assign(r, { [e]: n[e] });
			if (e.expressions === void 0 && e.faces === void 0) for (let e of ny) delete r[e], n[e] !== void 0 && Object.assign(r, { [e]: n[e] });
		}
		return !r.names || Object.keys(r.names).length === 0 ? [] : [{
			...r,
			names: r.names,
			expressions: r.expressions ?? {}
		}];
	});
}
function iy(e) {
	let t = /* @__PURE__ */ new Set([...Object.keys(e.expressions), ...Object.keys(e.faces ?? {})]), n = (e.expressionOrder ?? []).filter((e) => t.has(e));
	return [.../* @__PURE__ */ new Set([...n, ...t])];
}
function ay(e) {
	let t = iy(e);
	return e.defaultExpression && t.includes(e.defaultExpression) ? e.defaultExpression : t[0];
}
function oy(e, t) {
	return t !== void 0 && iy(e).includes(t) ? t : ay(e);
}
function sy(e, t) {
	if (!e) return;
	let n = oy(e, t);
	if (n === void 0) return;
	let r = e.faces?.[n];
	if (r) return {
		asset: r,
		art: !1,
		expression: n
	};
	let i = e.expressions[n];
	return i ? {
		asset: i,
		art: !0,
		expression: n
	} : void 0;
}
function cy(e, t) {
	if (!e) return;
	let n = t === void 0 ? void 0 : e.expressions[t];
	if (n && t !== void 0) return {
		asset: n,
		expression: t
	};
	let r = ay(e), i = r === void 0 ? void 0 : e.expressions[r];
	if (i && r !== void 0) return {
		asset: i,
		expression: r
	};
	for (let t of iy(e)) {
		let n = e.expressions[t];
		if (n) return {
			asset: n,
			expression: t
		};
	}
}
function ly(e, t) {
	return cy(e, t)?.asset;
}
function uy(e, t) {
	let n = cy(e, t);
	if (!n || !e) return;
	let r = e.fits?.[n.expression];
	if (!r?.sameAs) return r;
	let i = /* @__PURE__ */ new Set([n.expression]), a = r;
	for (; a.sameAs;) {
		if (i.has(a.sameAs) || !e.expressions[a.sameAs]) return {
			scale: r.scale,
			lift: r.lift,
			flip: r.flip,
			looks: r.looks
		};
		i.add(a.sameAs), a = e.fits?.[a.sameAs] ?? {};
	}
	return {
		scale: a.scale,
		lift: a.lift,
		flip: r.flip,
		looks: r.looks
	};
}
function dy(e, t) {
	return uy(e, t)?.looks ?? e?.looks;
}
function fy(e, t) {
	return e === void 0 || e === "front" ? !1 : t < .4 ? e === "left" : t > .6 && e === "right";
}
function py(e, t) {
	let n = cy(e, t);
	if (!n || !e) return;
	let r = ay(e);
	return e.fits?.[n.expression]?.head ?? (r === void 0 ? void 0 : e.fits?.[r]?.head) ?? Jv;
}
function my(e, t) {
	return sy(e, t)?.asset;
}
var hy = Y([
	"world",
	"continent",
	"country",
	"region",
	"city",
	"town",
	"village",
	"building",
	"interior",
	"landmark",
	"nature",
	"water",
	"other"
]), gy = J({
	id: Z,
	names: og(Ug, W().min(1).max(80)).refine((e) => Object.keys(e).length > 0, "at least one name"),
	kind: hy.optional(),
	descriptions: og(Ug, W().max(5e3)).optional(),
	image: Bg.optional(),
	offMap: X(!0).optional(),
	parent: Z.optional(),
	note: W().max(2e3).optional()
});
function _y(e, t, n = "en") {
	return $v(e.names, t, n) ?? e.id;
}
//#endregion
//#region ../schema/src/lighting.ts
var vy = J({
	id: Z,
	name: W().trim().min(1).max(80),
	adjust: q_
}), yy = [
	{
		id: "day",
		name: "Day",
		adjust: {}
	},
	{
		id: "evening",
		name: "Evening",
		adjust: {
			brightness: .85,
			temperature: .3,
			saturation: .9
		}
	},
	{
		id: "night",
		name: "Night",
		adjust: {
			brightness: .65,
			temperature: -.3,
			saturation: .8
		}
	}
], by = (e) => yy.some((t) => t.id === e), xy = q(vy).max(50).superRefine((e, t) => {
	let n = /* @__PURE__ */ new Set();
	for (let [r, i] of e.entries()) (n.has(i.id) || by(i.id)) && t.addIssue({
		code: "custom",
		message: "Lighting preset IDs must be unique and cannot replace a built-in preset.",
		path: [r, "id"]
	}), n.add(i.id);
});
J({
	format: X("vortex-lighting-preset"),
	version: X(1),
	name: vy.shape.name,
	adjust: q_
});
var Sy = Y([
	"slow",
	"normal",
	"fast",
	"instant"
]), Cy = {
	slow: 12,
	normal: 24,
	fast: 48,
	instant: 0
}, wy = (e) => Cy[e ?? "normal"], Ty = 1500, Ey = Y([
	"title",
	"corner",
	"quiet"
]), Dy = J({
	people: K().optional(),
	world: K().optional(),
	music: K().optional()
}), Oy = Y(["serif", "default"]), ky = {
	stage: "rgb(18 21 26 / 0.85)",
	night: "rgb(0 0 0 / 0.7)",
	deep: "rgb(0 0 0 / 0.9)",
	dusk: "rgb(30 27 75 / 0.8)",
	paper: "rgb(255 255 255 / 0.85)",
	clear: "rgb(0 0 0 / 0)"
}, Ay = {
	warm: "#eec68b",
	soft: "rgb(255 255 255 / 0.15)",
	bright: "rgb(255 255 255 / 0.55)",
	dark: "rgb(0 0 0 / 0.45)",
	none: "rgb(0 0 0 / 0)"
}, jy = {
	story: "#fff3e2",
	white: "#ffffff",
	cream: "#fdf6e3",
	ink: "#111111"
}, My = {
	ink: "rgb(0 0 0 / 0.85)",
	dusk: "rgb(30 27 75 / 0.9)",
	paper: "rgb(255 255 255 / 0.9)",
	clear: "rgb(0 0 0 / 0)"
}, Ny = {
	speaker: "",
	bright: "rgb(255 255 255 / 0.55)",
	dark: "rgb(0 0 0 / 0.45)",
	none: "rgb(0 0 0 / 0)"
}, Py = (e) => Qh([Y(Object.keys(e)), Kg]), Fy = Y([
	"square",
	"rounded",
	"round"
]), Iy = J({
	box: K().optional(),
	background: Py(ky).optional(),
	border: Py(Ay).optional(),
	text: Py(jy).optional(),
	corners: Fy.optional()
}), Ly = J({
	box: K().optional(),
	background: Py(My).optional(),
	border: Py(Ny).optional(),
	corners: Fy.optional()
}), Ry = J({
	lightingPresets: xy.optional(),
	presentation: cv.optional(),
	advancedSteps: K().optional(),
	textSpeed: Sy.optional(),
	autoplayDelayMs: G().int().min(0).max(6e5).optional(),
	autoplayAllowManualAdvance: K().optional(),
	textStyle: Oy.optional(),
	sceneFadeOutMs: G().int().min(0).max(1e4).optional(),
	sceneFadeInMs: G().int().min(0).max(1e4).optional(),
	sceneGapMs: G().int().min(0).max(1e4).optional(),
	sceneTitleMs: G().int().min(0).max(1e4).optional(),
	sceneTitleGapMs: G().int().min(0).max(1e4).optional(),
	sceneStart: Ey.optional(),
	sceneReset: Dy.optional(),
	portraits: m_.optional(),
	styles: J({
		narration: Iy.optional(),
		line: Iy.optional(),
		nameTag: Ly.optional()
	}).optional()
}), zy = {
	narration: {
		box: !1,
		background: ky.stage,
		border: Ay.warm,
		text: jy.white,
		corners: "rounded"
	},
	line: {
		box: !0,
		background: ky.stage,
		border: Ay.warm,
		text: jy.story,
		corners: "rounded"
	}
}, By = (e, t, n) => e === void 0 ? n : t[e] ?? e;
function Vy(e, t) {
	let n = zy[e], r = t?.styles?.[e];
	return {
		box: r?.box ?? n.box,
		background: By(r?.background, ky, n.background),
		border: By(r?.border, Ay, n.border),
		text: By(r?.text, jy, n.text),
		corners: r?.corners ?? n.corners
	};
}
var Hy = {
	box: !0,
	background: My.ink,
	border: "",
	corners: "rounded"
};
function Uy(e) {
	let t = e?.styles?.nameTag;
	return {
		box: t?.box ?? Hy.box,
		background: By(t?.background, My, Hy.background),
		border: By(t?.border, Ny, Hy.border),
		corners: t?.corners ?? Hy.corners
	};
}
//#endregion
//#region ../schema/src/story.ts
var Wy = J({
	name: Lg,
	role: Y([
		"portrait",
		"background",
		"scene",
		"object",
		"music",
		"sfx",
		"voice",
		"video"
	]),
	description: W().min(1).max(500)
}), Gy = J({
	type: Y([
		"boolean",
		"number",
		"string"
	]),
	default: Hg,
	description: W().max(300).optional()
}), Ky = J({
	exits: q(Z).default([]),
	reads: q(Vg).default([]),
	sets: q(Vg).default([]),
	hostEvents: q(Z).default([]),
	characters: q(Z).default([]),
	assets: q(zg).default([])
}), qy = Y(["overlay", "full"]), Jy = J({
	description: W().max(200).optional(),
	presentation: qy.optional()
}), Yy = J({
	id: Z,
	meta: J({
		title: W().min(1).max(120),
		subtitle: W().max(200).optional(),
		location: W().max(120).optional(),
		place: Z.optional(),
		time: W().max(60).optional(),
		displayTitle: Fg.optional(),
		displaySubtitle: Fg.optional(),
		start: Ey.optional(),
		reset: Dy.optional(),
		backgroundAsset: zg.optional()
	}),
	trigger: Jy.optional(),
	when: Yg.optional(),
	after: Qh([J({ scene: Z }), J({ end: X(!0) })]).optional(),
	playback: Y_.optional(),
	steps: q(Lv)
}), Xy = (e) => e.trigger?.presentation ?? "overlay", Zy = J({
	schemaVersion: X(1),
	id: Z,
	meta: J({
		title: W().min(1).max(160),
		episode: G().int().min(0).optional(),
		summary: W().max(1e3).optional(),
		titleKey: Fg.optional(),
		summaryKey: Fg.optional(),
		authors: q(W().max(80)).optional()
	}),
	languages: J({
		source: Ug,
		available: q(Ug).default([])
	}),
	settings: Ry.optional(),
	requestedFiles: q(Wy).max(100).optional(),
	contract: Ky.prefault({}),
	flags: og(Vg, Gy).default({}),
	scenes: q(Yy).min(1),
	sequences: og(Z, R_).default({}),
	characters: q(Qv).default([]).refine((e) => new Set(e.map((e) => e.id)).size === e.length, "duplicate character id"),
	places: q(gy).optional()
}), Qy = Qh([W(), J({
	text: W(),
	sourceHash: W().regex(/^[0-9a-f]{8}$/).optional()
})]), $y = J({
	schemaVersion: X(1),
	lang: Ug,
	entries: og(Fg, Qy)
});
function eb(e) {
	if (e !== void 0) return typeof e == "string" ? e : e.text;
}
//#endregion
//#region ../schema/src/spriteSheet.ts
var tb = ig([
	G().int().min(0).max(65536),
	G().int().min(0).max(65536),
	G().int().min(1).max(65536),
	G().int().min(1).max(65536)
]), nb = J({
	width: G().positive().max(1e5),
	height: G().positive().max(1e5).optional()
}), rb = J({
	columns: G().int().min(1).max(256),
	rows: G().int().min(1).max(256),
	margin: G().int().min(0).max(4096),
	spacing: G().int().min(0).max(4096),
	firstFrame: G().int().min(0),
	frameCount: G().int().min(1).max(4096),
	fps: G().min(.1).max(120),
	playback: Y([
		"loop",
		"once",
		"ping-pong"
	]),
	randomStart: K().optional(),
	animated: K().optional(),
	slices: q(tb).min(1).max(256).optional(),
	sliceNames: q(W().trim().max(80)).max(256).optional(),
	sliceSizes: q(nb.nullable()).max(256).optional()
}).superRefine((e, t) => {
	e.sliceSizes && (!e.slices || e.sliceSizes.length > e.slices.length) && t.addIssue({
		code: "custom",
		message: "Slice sizes must belong to existing slices."
	}), e.sliceNames && (!e.slices || e.sliceNames.length > e.slices.length) && t.addIssue({
		code: "custom",
		message: "Slice names must belong to existing slices."
	}), (e.columns * e.rows > 4096 || e.firstFrame + e.frameCount > e.columns * e.rows) && t.addIssue({
		code: "custom",
		message: "Frames must fit inside the sheet."
	}), e.slices && (e.columns !== e.slices.length || e.rows !== 1 || e.margin !== 0 || e.spacing !== 0) && t.addIssue({
		code: "custom",
		message: "A sliced sheet is one row of its cels, with no margin or spacing."
	}), e.slices && e.animated !== !1 && (e.animated !== !0 || e.playback !== "once" || e.randomStart) && t.addIssue({
		code: "custom",
		message: "An atlas can only play an explicit one-shot sequence."
	});
});
J({
	opacity: G().min(0).max(1),
	blendMode: Y([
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
	])
});
var ib = J({
	kind: Y([
		"background",
		"portrait",
		"object",
		"scene",
		"effect",
		"music",
		"sfx",
		"voice",
		"video"
	]),
	url: W().max(2048).optional(),
	hash: W().max(128).optional(),
	width: G().int().positive().optional(),
	height: G().int().positive().optional(),
	durationMs: qg.optional(),
	bytes: G().int().nonnegative().optional(),
	credit: W().max(500).optional(),
	sheet: rb.optional()
}), ab = J({
	schemaVersion: X(1),
	assets: og(zg, ib),
	imageSizes: og(W().max(40), G().int().positive()).optional()
}), ob = {
	image: ".png,.jpg,.jpeg,.webp,image/png,image/jpeg,image/webp",
	audio: ".mp3,.ogg,audio/mpeg,audio/ogg",
	video: ".mp4,.webm,video/mp4,video/webm",
	animation: ".json,application/json",
	scene: ".json,application/json",
	worldmap: ".json,application/json"
};
[
	ob.image,
	ob.audio,
	ob.video
].join(",");
var sb = {
	thumbnail: 320,
	dialogPortrait: 560,
	avatar: 320,
	stagePortrait: 1300,
	sequencePicture: 1300,
	background: 1920
}, cb = (e) => e.normalize("NFC").toLowerCase(), lb = (e) => cb(e).replace(/[\s_-]+/g, ""), ub = (e) => Rg.exec(e)?.[1] ?? null, db = W().regex(/^#[0-9a-fA-F]{6}$/);
J({
	color: db,
	intensity: G().min(0).max(4)
}), J({
	enabled: K().optional(),
	color: db,
	intensity: G().min(0).max(4),
	angle: G().min(-3600).max(3600),
	elevation: G().min(0).max(90)
});
var fb = [
	"ambient",
	"point",
	"spot",
	"directional"
], pb = "vortex-animation", mb = Y([
	"linear",
	"in",
	"out",
	"inOut",
	"hold",
	"back",
	"bounce",
	"elastic"
]);
mb.options;
var hb = ig([
	G().min(0).max(1),
	G().min(-2).max(3),
	G().min(0).max(1),
	G().min(-2).max(3)
]), gb = [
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
], _b = J({
	name: Z,
	start: G().min(0).max(36e5),
	end: G().min(0).max(36e5)
}).refine((e) => e.end > e.start, { message: "A range ends after it starts" }), vb = J({
	t: G().min(0).max(36e5),
	value: G().min(-1e5).max(1e5),
	ease: mb.optional(),
	curve: hb.optional()
}), yb = q(vb).max(500), bb = q(vb.extend({ value: G().int().min(0).max(16777215) })).max(500), xb = J({
	t: G().min(0).max(36e5),
	state: Z,
	restart: X(!0).optional()
}), Sb = J({
	t: G().min(0).max(36e5),
	frame: G().int().min(0).max(4095),
	play: X(!0).optional()
}), Cb = J({
	x: yb.optional(),
	y: yb.optional(),
	rotation: yb.optional(),
	scale: yb.optional(),
	scaleY: yb.optional(),
	opacity: yb.optional(),
	skew: yb.optional(),
	order: yb.optional(),
	intensity: yb.optional(),
	radius: yb.optional(),
	cone: yb.optional(),
	color: bb.optional(),
	facing: yb.optional(),
	blend: yb.optional(),
	trail: yb.optional(),
	blur: yb.optional(),
	motionBlur: yb.optional(),
	tint: bb.optional(),
	flash: yb.optional(),
	focus: yb.optional(),
	bloom: yb.optional(),
	shake: yb.optional(),
	progress: yb.optional(),
	visible: yb.optional(),
	rate: yb.optional(),
	state: q(xb).max(500).optional(),
	frame: q(Sb).max(500).optional()
}), wb = Y([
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
]), Tb = W().regex(/^#[0-9a-fA-F]{6}$/), Eb = {
	blend: wb.exclude(["normal"]).optional(),
	blur: G().min(0).max(200).optional(),
	motionBlur: G().min(0).max(4).optional(),
	tint: Tb.optional(),
	flash: G().min(0).max(1).optional(),
	flashColor: Tb.optional(),
	mask: X(!0).optional()
}, Db = eg("type", [
	J({
		type: X("sway"),
		amount: G().min(-360).max(360),
		period: G().min(10).max(6e5),
		lag: G().min(-20).max(20).optional(),
		phase: G().min(-20).max(20).optional(),
		amountParam: Z.optional(),
		push: G().min(-360).max(360).optional()
	}),
	J({
		type: X("bob"),
		amount: G().min(-1e4).max(1e4),
		period: G().min(10).max(6e5),
		tilt: G().min(-360).max(360).optional(),
		phase: G().min(-20).max(20).optional()
	}),
	J({
		type: X("spin"),
		rate: G().min(-1e5).max(1e5),
		param: Z.optional()
	}),
	J({
		type: X("flicker"),
		amount: G().min(0).max(1),
		period: G().min(10).max(6e5),
		noise: K().optional(),
		target: Y([
			"opacity",
			"scale",
			"intensity"
		]).optional()
	}),
	J({
		type: X("wave"),
		amount: G().min(0).max(2),
		period: G().min(10).max(6e5),
		waves: G().min(0).max(20).optional(),
		pin: Y([
			"left",
			"right",
			"top",
			"bottom"
		]).optional(),
		phase: G().min(-20).max(20).optional(),
		amountParam: Z.optional()
	}),
	J({
		type: X("scroll"),
		speedX: G().min(-1e5).max(1e5),
		speedY: G().min(-1e5).max(1e5),
		tile: Y([
			"x",
			"y",
			"both"
		]).optional(),
		param: Z.optional()
	}),
	J({
		type: X("spring"),
		stiffness: G().min(.05).max(50),
		damping: G().min(0).max(1),
		gravity: G().min(-1e5).max(1e5).optional(),
		air: G().min(0).max(1e3).optional(),
		param: Z.optional()
	}),
	J({
		type: X("trail"),
		count: G().int().min(1).max(8),
		gap: G().min(5).max(2e3),
		opacity: G().min(0).max(1),
		fade: G().min(0).max(1).optional(),
		tint: W().regex(/^#[0-9a-fA-F]{6}$/).optional(),
		blend: wb.exclude(["normal"]).optional()
	}),
	J({
		type: X("tiltShift"),
		focus: G().min(-1e5).max(1e5),
		band: G().min(0).max(1e5),
		blur: G().min(0).max(100)
	}),
	J({
		type: X("shake"),
		amount: G().min(0).max(1e3),
		turn: G().min(0).max(180).optional(),
		rate: G().min(.1).max(60)
	}),
	J({
		type: X("bloom"),
		threshold: G().min(0).max(1),
		strength: G().min(0).max(4),
		radius: G().min(1).max(100)
	})
]);
function Ob(e) {
	if ((e.type === "sway" || e.type === "wave") && e.amountParam !== void 0) return {
		id: e.amountParam,
		field: "amountParam"
	};
	if ((e.type === "spin" || e.type === "scroll" || e.type === "spring") && e.param !== void 0) return {
		id: e.param,
		field: "param"
	};
}
var kb = ig([G().min(-1).max(2), G().min(-1).max(2)]), Ab = {
	id: Z,
	parent: Z.optional(),
	x: G().min(-1e5).max(1e5).optional(),
	y: G().min(-1e5).max(1e5).optional(),
	rotation: G().min(-3600).max(3600).optional(),
	scale: G().min(-1e3).max(1e3).optional(),
	scaleY: G().min(-1e3).max(1e3).optional(),
	pivot: kb.optional(),
	size: ig([G().min(1).max(1e5), G().min(1).max(1e5)]).optional(),
	opacity: G().min(0).max(1).optional(),
	label: W().trim().min(1).max(512).optional(),
	drawRank: G().int().min(0).max(1999).optional(),
	autoName: K().optional(),
	locked: K().optional(),
	hidden: K().optional(),
	behaviors: q(Db).max(8).optional(),
	emissive: G().min(0).max(1).optional()
}, jb = [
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
], Mb = Y(jb), Nb = J({
	bones: q(Z).min(1).max(32),
	points: q(q(ig([
		G().int().min(0),
		G().min(-1e5).max(1e5),
		G().min(-1e5).max(1e5),
		G().min(0).max(1)
	])).min(1).max(4)).max(2e3)
}), Pb = J({
	points: q(ig([G().min(-.5).max(1.5), G().min(-.5).max(1.5)])).min(3).max(2e3),
	triangles: q(ig([
		G().int().min(0),
		G().int().min(0),
		G().int().min(0)
	])).min(1).max(4e3),
	bind: Nb.optional()
}).refine((e) => e.triangles.every((t) => t.every((t) => t < e.points.length)), { message: "A triangle names a point the mesh does not have." }).refine((e) => !e.bind || e.bind.points.length === e.points.length && e.bind.points.every((t) => t.every(([t]) => t < e.bind.bones.length)), { message: "A bound mesh needs an influence list for every point, naming its own bones." }), Fb = J({
	x: G().min(-1e5).max(1e5).optional(),
	y: G().min(-1e5).max(1e5).optional(),
	rotation: G().min(-36e3).max(36e3).optional(),
	scaleX: G().min(0).max(100).optional(),
	scaleY: G().min(0).max(100).optional(),
	opacity: G().min(0).max(1).optional()
}), Ib = J({
	src: zg,
	cell: G().int().min(0).max(4095).optional(),
	duration: G().min(1).max(6e4),
	x: G().min(-1e5).max(1e5).optional(),
	y: G().min(-1e5).max(1e5).optional(),
	scaleX: G().min(.01).max(100).optional(),
	scaleY: G().min(.01).max(100).optional(),
	motion: Fb.optional(),
	tween: mb.optional(),
	curve: hb.optional(),
	crossfade: K().optional(),
	crossfadeDuration: G().min(1).max(6e4).optional(),
	tint: Tb.optional(),
	flash: G().min(0).max(1).optional(),
	flashColor: Tb.optional()
}), Lb = J({
	src: zg,
	fps: G().min(.1).max(120).optional(),
	playback: Y([
		"loop",
		"once",
		"ping-pong"
	]).optional(),
	offset: G().int().min(0).max(4096).optional(),
	animated: K().optional()
}), Rb = (e, t) => ig([G().min(e).max(t), G().min(e).max(t)]), zb = {
	src: zg.optional(),
	form: Y([
		"glow",
		"circle",
		"square",
		"diamond",
		"hexagon",
		"star"
	]).optional(),
	color: W().regex(/^#[0-9a-fA-F]{6}$/).optional(),
	colors: q(J({
		color: W().regex(/^#[0-9a-fA-F]{6}$/),
		share: G().min(0).max(100)
	})).min(2).max(8).optional(),
	particles: X("animation").optional(),
	clip: Z.optional(),
	rate: G().min(0).max(1e3).optional(),
	burst: G().int().min(1).max(256).optional(),
	every: G().min(1).max(36e5).optional(),
	lifetime: G().min(1).max(6e4),
	lifetimeSpread: G().min(0).max(1).optional(),
	speed: G().min(0).max(1e5).optional(),
	speedSpread: G().min(0).max(1).optional(),
	direction: G().min(-3600).max(3600).optional(),
	spread: G().min(0).max(360).optional(),
	gravity: G().min(-1e5).max(1e5).optional(),
	wind: G().min(-1e5).max(1e5).optional(),
	lifeOpacity: Rb(0, 1).optional(),
	lifeScale: Rb(0, 100).optional(),
	lifeTurn: Rb(-3600, 3600).optional(),
	shape: Y([
		"point",
		"line",
		"box"
	]).optional(),
	area: ig([G().min(0).max(1e5), G().min(0).max(1e5)]).optional(),
	seed: G().int().min(0).max(2 ** 31 - 1).optional(),
	follow: X(!0).optional()
};
function Bb(e) {
	let t = e.lifetime * (1 + (e.lifetimeSpread ?? 0));
	if (e.burst !== void 0) {
		let n = e.every === void 0 ? 1 : Math.ceil(t / e.every);
		return e.burst * n;
	}
	return Math.ceil((e.rate ?? 0) * t / 1e3);
}
var Vb = J({
	x: G().min(-10).max(11),
	y: G().min(-10).max(11),
	in: ig([G().min(-20).max(20), G().min(-20).max(20)]).optional(),
	out: ig([G().min(-20).max(20), G().min(-20).max(20)]).optional(),
	smooth: X(!0).optional()
}), Hb = eg("kind", [
	J({
		kind: X("rect"),
		radius: G().min(0).max(1e5).optional()
	}),
	J({ kind: X("ellipse") }),
	J({
		kind: X("bezier"),
		points: q(Vb).min(2).max(64),
		closed: X(!0).optional()
	})
]), Ub = eg("type", [
	J({
		...Ab,
		type: X("group"),
		...Eb,
		origin: ig([G().min(-1e5).max(1e5), G().min(-1e5).max(1e5)]).optional()
	}),
	J({
		...Ab,
		type: X("anchor"),
		role: Mb.optional()
	}),
	J({
		...Ab,
		type: X("bone"),
		length: G().min(1).max(1e5),
		color: W().regex(/^#[0-9a-fA-F]{6}$/).optional(),
		role: Mb.optional()
	}),
	J({
		...Ab,
		type: X("instance"),
		...Eb,
		src: zg,
		clip: Z.optional(),
		phase: G().min(-36e5).max(36e5).optional(),
		wear: q(Z).max(16).optional(),
		facing: Y(["right", "left"]).optional(),
		start: G().min(0).max(36e5).optional(),
		beforeStart: Y(["first", "hidden"]).optional(),
		repeat: Qh([G().int().min(1).max(1e4), X("forever")]).optional(),
		speed: G().min(0).max(100).optional()
	}),
	J({
		...Ab,
		type: X("image"),
		...Eb,
		src: zg,
		slot: Z.optional(),
		mesh: Pb.optional()
	}),
	J({
		...Ab,
		type: X("shape"),
		...Eb,
		form: Hb,
		fill: Tb.optional()
	}),
	J({
		...Ab,
		type: X("light"),
		kind: Y(fb),
		color: db.optional(),
		intensity: G().min(0).max(4).optional(),
		radius: G().min(1).max(1e5).optional(),
		falloff: Y([
			"soft",
			"linear",
			"sharp"
		]).optional(),
		height: G().min(0).max(1e5).optional(),
		elevation: G().min(0).max(90).optional(),
		cone: G().min(1).max(179).optional(),
		softness: G().min(0).max(1).optional()
	}),
	J({
		...Ab,
		type: X("emitter"),
		...Eb,
		...zb
	}),
	J({
		...Ab,
		type: X("path"),
		points: q(ig([G().min(-1e5).max(1e5), G().min(-1e5).max(1e5)])).min(2).max(64),
		closed: X(!0).optional(),
		straight: X(!0).optional()
	}),
	J({
		...Ab,
		type: X("sprite"),
		...Eb,
		frameCanvas: ig([G().int().min(1).max(1e5), G().int().min(1).max(1e5)]).optional(),
		frameOrigin: ig([G().min(-1e7).max(1e7), G().min(-1e7).max(1e7)]).optional(),
		frameDuration: G().min(1).max(6e4).optional(),
		frameOffset: G().int().min(0).max(4095).optional(),
		randomStart: K().optional(),
		framePlayback: Y([
			"loop",
			"once",
			"ping-pong"
		]).optional(),
		spriteOverrides: og(Z, J({
			playback: Y([
				"loop",
				"once",
				"ping-pong"
			]).optional(),
			offset: G().int().min(0).max(4095).optional(),
			randomStart: K().optional(),
			fps: G().min(.1).max(120).optional()
		})).optional(),
		spriteLengths: og(Z, G().min(1).max(36e5)).optional(),
		spriteStarts: og(Z, G().min(0).max(36e5)).optional(),
		frames: q(Ib).min(1).max(256).optional(),
		sheet: Lb.optional(),
		playback: Y([
			"loop",
			"once",
			"ping-pong"
		]).default("loop"),
		mesh: Pb.optional()
	}),
	J({
		...Ab,
		type: X("camera"),
		follow: J({
			target: Z,
			offset: ig([G().min(-1e5).max(1e5), G().min(-1e5).max(1e5)]).optional(),
			lag: G().min(0).max(1e4).optional()
		}).optional(),
		bounds: Z.optional()
	})
]), Wb = J({
	id: Z,
	default: G(),
	min: G().optional(),
	max: G().optional()
}), Gb = Y([
	"loop",
	"ping-pong",
	"once",
	"hold"
]), Kb = J({
	t: G().min(0).max(36e5),
	offsets: q(ig([G().min(-10).max(10), G().min(-10).max(10)])).max(2e3),
	ease: mb.optional(),
	curve: hb.optional()
}), qb = J({
	id: Z,
	loop: Gb,
	length: G().min(1).max(36e5),
	nestedOnLoop: Y(["restart", "play-on"]).optional(),
	tracks: og(Z, Cb),
	markers: q(J({
		t: G().min(0).max(36e5),
		name: Z
	})).max(200).optional(),
	ranges: q(_b).max(100).optional(),
	deform: og(Z, q(Kb).max(500)).optional(),
	frames: og(Z, q(Ib).max(256)).optional(),
	travel: yb.optional(),
	params: og(Z, yb).optional(),
	generated: q(J({
		by: W().min(1).max(40),
		layer: Z.optional(),
		settings: og(W().max(40), Qh([G().min(-1e6).max(1e6), W().max(80)]))
	})).max(32).optional()
}), Jb = J({
	id: Z,
	clip: Z,
	blend: G().min(0).max(1e4).optional(),
	next: Z.optional(),
	speed: G().min(0).max(1e5).optional(),
	layers: q(J({
		clip: Z,
		nodes: q(Z).min(1).max(256)
	})).max(8).optional()
}), Yb = J({
	id: Z,
	mirror: K().optional(),
	pictures: og(Z, zg).optional(),
	rest: og(Z, J({
		x: G().min(-1e5).max(1e5).optional(),
		y: G().min(-1e5).max(1e5).optional(),
		rotation: G().min(-3600).max(3600).optional()
	})).optional()
}), Xb = [
	"standard",
	"sprite",
	"effect",
	"frames"
], Zb = eg("type", [J({
	id: Z,
	type: X("ik"),
	bones: ig([Z, Z]),
	target: Z,
	bend: Qh([X(1), X(-1)]),
	mix: G().min(0).max(1).optional(),
	foot: Z.optional()
}), J({
	id: Z,
	type: X("path"),
	node: Z,
	path: Z,
	progress: G().min(-1e3).max(1e3).optional(),
	turn: X(!0).optional()
})]), Qb = (e) => e.startsWith("part:") ? e.slice(5) : null, $b = J({
	format: X(pb),
	version: X(1),
	size: J({
		w: G().min(1).max(1e5),
		h: G().min(1).max(1e5)
	}),
	profile: Y(Xb).optional(),
	frameSources: q(zg).max(1e4).optional(),
	ground: G().min(-1e5).max(1e5).optional(),
	groundOffset: G().min(-1e3).max(1e3).optional(),
	faces: Y(["right", "left"]).optional(),
	fps: G().min(1).max(240).optional(),
	physics: J({
		gravity: G().min(1).max(1e5).optional(),
		jump: G().min(0).max(1e5).optional()
	}).optional(),
	params: q(Wb).max(64).optional(),
	nodes: q(Ub).max(2e3),
	clips: q(qb).max(64).optional(),
	states: q(Jb).max(64).optional(),
	skins: q(Yb).max(64).optional(),
	constraints: q(Zb).max(64).optional(),
	get parts() {
		return og(Z, $b).optional();
	}
}).superRefine((e, t) => {
	let n = (e, n) => t.addIssue({
		code: "custom",
		message: e,
		path: n
	});
	Object.keys(e.parts ?? {}).length > 32 && n("At most 32 animations inside one.", ["parts"]), ex(e) > 5 && n("Animations can be nested 5 deep at most.", ["parts"]), e.nodes.forEach((t, r) => {
		let i = t.type === "instance" || t.type === "emitter" && t.particles === "animation" ? Qb(t.src ?? "") : null;
		i !== null && !(e.parts && i in e.parts) && n(`The animation "${i}" is not inside this one.`, [
			"nodes",
			r,
			"src"
		]), (i !== null && t.type === "emitter" ? e.parts?.[i] : void 0)?.nodes.some((e) => e.type === "emitter") && n(`The animation "${i}" holds an emitter, so it cannot be a particle.`, [
			"nodes",
			r,
			"src"
		]);
	});
	let r = /* @__PURE__ */ new Map();
	e.nodes.forEach((e, t) => {
		r.has(e.id) && n(`Node "${e.id}" is used twice.`, [
			"nodes",
			t,
			"id"
		]), r.set(e.id, e);
	});
	let i = /* @__PURE__ */ new Set();
	e.nodes.forEach((e, t) => {
		let r = e.type === "bone" || e.type === "anchor" ? e.role : void 0;
		r !== void 0 && (i.has(r) && n(`The role "${r}" is on two nodes.`, [
			"nodes",
			t,
			"role"
		]), i.add(r));
	}), e.nodes.forEach((t, i) => {
		if (t.type === "sprite" && !t.frames && !t.sheet && e.profile !== "frames" && !e.clips?.some((e) => e.frames?.[t.id] !== void 0) && n(`Sprite "${t.id}" needs frames or a sheet.`, ["nodes", i]), t.type === "emitter" && t.form === void 0 && t.src === void 0 && n(`Emitter "${t.id}" needs a picture, an animation or a shape.`, ["nodes", i]), t.type === "emitter" && t.particles === "animation" && t.src === void 0 && n(`Emitter "${t.id}" needs the animation its particles are.`, [
			"nodes",
			i,
			"src"
		]), t.type === "emitter" && Bb(t) > 256 && n(`Emitter "${t.id}" would keep more than 256 particles alive.`, ["nodes", i]), t.type === "emitter" && t.parent !== void 0 && r.get(t.parent)?.type === "emitter" && n("An emitter holds no layers.", [
			"nodes",
			i,
			"parent"
		]), t.parent !== void 0 && r.get(t.parent)?.type === "camera" && n("A camera holds no layers.", [
			"nodes",
			i,
			"parent"
		]), t.type !== "camera") return;
		e.nodes.findIndex((e) => e.type === "camera") !== i && n("An animation has one camera.", ["nodes", i]);
		let a = t.follow?.target;
		a !== void 0 && (a === t.id || !r.has(a)) && n(`The camera cannot follow "${a}".`, [
			"nodes",
			i,
			"follow",
			"target"
		]), t.bounds !== void 0 && (t.bounds === t.id || !r.has(t.bounds)) && n(`The camera cannot be kept inside "${t.bounds}".`, [
			"nodes",
			i,
			"bounds"
		]);
	});
	let a = e.nodes.some((e) => e.type === "camera"), o = /* @__PURE__ */ new Set();
	(e.params ?? []).forEach((e, t) => {
		o.has(e.id) && n(`Parameter "${e.id}" is used twice.`, [
			"params",
			t,
			"id"
		]), o.add(e.id);
	}), e.nodes.forEach((e, t) => {
		e.parent !== void 0 && !r.has(e.parent) && n(`Parent "${e.parent}" does not exist.`, [
			"nodes",
			t,
			"parent"
		]), e.behaviors?.forEach((e, r) => {
			let i = Ob(e), s = e.type === "scroll" && e.param === "camera" && a;
			i && !o.has(i.id) && !s && n(`Parameter "${i.id}" does not exist.`, [
				"nodes",
				t,
				"behaviors",
				r,
				i.field
			]);
		});
		let i = /* @__PURE__ */ new Set([e.id]);
		for (let a = e.parent; a !== void 0; a = r.get(a)?.parent) {
			if (i.has(a)) {
				n(`Node "${e.id}" is its own ancestor.`, [
					"nodes",
					t,
					"parent"
				]);
				break;
			}
			i.add(a);
		}
	});
	let s = /* @__PURE__ */ new Set();
	e.nodes.forEach((e, t) => {
		e.type === "image" && e.slot !== void 0 && (s.has(e.slot) && n(`Slot "${e.slot}" is used twice.`, [
			"nodes",
			t,
			"slot"
		]), s.add(e.slot));
	});
	let c = /* @__PURE__ */ new Set();
	(e.skins ?? []).forEach((e, t) => {
		c.has(e.id) && n(`Skin "${e.id}" is used twice.`, [
			"skins",
			t,
			"id"
		]), c.add(e.id);
		for (let r of Object.keys(e.pictures ?? {})) s.has(r) || n(`Slot "${r}" does not exist.`, [
			"skins",
			t,
			"pictures",
			r
		]);
		for (let i of Object.keys(e.rest ?? {})) r.has(i) || n(`Node "${i}" does not exist.`, [
			"skins",
			t,
			"rest",
			i
		]);
	});
	let l = /* @__PURE__ */ new Set();
	(e.constraints ?? []).forEach((t, i) => {
		if (l.has(t.id) && n(`Constraint "${t.id}" is used twice.`, [
			"constraints",
			i,
			"id"
		]), l.add(t.id), t.type === "path") {
			for (let e of [t.node, t.path]) r.has(e) || n(`Node "${e}" does not exist.`, ["constraints", i]);
			r.has(t.path) && r.get(t.path)?.type !== "path" && n(`"${t.path}" is not a path.`, [
				"constraints",
				i,
				"path"
			]), t.node === t.path && n("A path cannot follow itself.", [
				"constraints",
				i,
				"node"
			]);
			for (let e = r.get(t.path)?.parent; e !== void 0; e = r.get(e)?.parent) if (e === t.node) {
				n("The path cannot be inside the layer that follows it.", [
					"constraints",
					i,
					"path"
				]);
				break;
			}
			(e.constraints ?? []).some((e, n) => n < i && e.type === "path" && e.node === t.node) && n(`"${t.node}" already follows a path.`, [
				"constraints",
				i,
				"node"
			]);
			return;
		}
		let [a, o] = t.bones;
		for (let e of [
			a,
			o,
			t.target
		]) r.has(e) || n(`Node "${e}" does not exist.`, ["constraints", i]);
		r.get(a)?.type !== "bone" || r.get(o)?.type !== "bone" ? n("An IK constraint turns bones.", [
			"constraints",
			i,
			"bones"
		]) : r.get(o)?.parent !== a && n(`Bone "${o}" must be inside "${a}".`, [
			"constraints",
			i,
			"bones"
		]), t.foot !== void 0 && r.get(t.foot)?.parent !== o && n(`Bone "${t.foot}" must be inside "${o}".`, [
			"constraints",
			i,
			"foot"
		]);
		for (let e = r.get(t.target)?.parent; e !== void 0; e = r.get(e)?.parent) if (e === a || e === o) {
			n("The target cannot be inside the bones it moves.", [
				"constraints",
				i,
				"target"
			]);
			break;
		}
	});
	let u = /* @__PURE__ */ new Set();
	(e.clips ?? []).forEach((e, t) => {
		u.has(e.id) && n(`Clip "${e.id}" is used twice.`, [
			"clips",
			t,
			"id"
		]), u.add(e.id);
		for (let [i, a] of Object.entries(e.tracks)) r.has(i) ? a.frame?.length && r.get(i)?.type !== "sprite" && n("Only a Sprite layer has Frame keys.", [
			"clips",
			t,
			"tracks",
			i,
			"frame"
		]) : n(`Node "${i}" does not exist.`, [
			"clips",
			t,
			"tracks",
			i
		]);
		for (let r of Object.keys(e.params ?? {})) o.has(r) || n(`Parameter "${r}" does not exist.`, [
			"clips",
			t,
			"params",
			r
		]);
		for (let i of Object.keys(e.frames ?? {})) r.get(i)?.type !== "sprite" && n(`Sprite "${i}" does not exist.`, [
			"clips",
			t,
			"frames",
			i
		]);
	}), (e.states ?? []).forEach((t, i) => {
		u.has(t.clip) || n(`Clip "${t.clip}" does not exist.`, [
			"states",
			i,
			"clip"
		]), t.layers?.forEach((e, t) => {
			u.has(e.clip) || n(`Clip "${e.clip}" does not exist.`, [
				"states",
				i,
				"layers",
				t,
				"clip"
			]), e.nodes.forEach((e, a) => {
				r.has(e) || n(`Node "${e}" does not exist.`, [
					"states",
					i,
					"layers",
					t,
					"nodes",
					a
				]);
			});
		}), t.next !== void 0 && !(e.states ?? []).some((e) => e.id === t.next) && n(`State "${t.next}" does not exist.`, [
			"states",
			i,
			"next"
		]);
	});
});
function ex(e) {
	let t = 0;
	for (let n of Object.values(e.parts ?? {})) t = Math.max(t, ex(n));
	return 1 + t;
}
var tx = {
	blue: "#6eaaff",
	green: "#4ade80",
	red: "#f87171",
	yellow: "#facc15",
	violet: "#a78bfa"
};
function nx(e) {
	return /-l(-|$)/.test(e) ? tx.green : /-r(-|$)/.test(e) ? tx.red : tx.yellow;
}
//#endregion
//#region ../schema/src/frameAnimationDoc.ts
var rx = ig([G().min(-1e5).max(1e5), G().min(-1e5).max(1e5)]), ix = ig([G().min(1).max(1e5), G().min(1).max(1e5)]);
Qh([J({
	format: X("vortex-frame-animation"),
	version: X(1),
	canvas: ix,
	origin: rx,
	frames: q(Ib).max(256),
	frameSources: q(Ib.shape.src).max(1e4).optional(),
	playback: Y([
		"loop",
		"once",
		"ping-pong"
	]),
	randomStart: K().optional(),
	fps: G().min(1).max(240).optional(),
	pivot: ig([G().min(0).max(1), G().min(0).max(1)]).optional(),
	imageSize: ix.optional()
}), $b]), J({
	format: X("vortex-animation-layers"),
	version: X(1),
	nodes: q(Ub).min(1).max(2e3),
	clips: q(J({
		id: Z,
		length: G().min(1).max(36e5),
		loop: Gb,
		tracks: og(Z, Cb),
		frames: og(Z, q(Ib).min(1).max(256)).optional()
	})).max(64),
	parts: og(Z, $b).optional()
}), J({
	format: X("vortex-animation-keys"),
	version: X(1),
	keys: q(J({
		node: Z,
		track: Y(gb),
		dt: G().min(0).max(36e5),
		value: G(),
		ease: mb.optional(),
		curve: hb.optional()
	})).max(2e3),
	bends: q(J({
		node: Z,
		dt: G().min(0).max(36e5),
		offsets: q(ig([G().min(-10).max(10), G().min(-10).max(10)])).max(2e3),
		ease: mb.optional(),
		curve: hb.optional()
	})).max(500).optional(),
	states: q(J({
		node: Z,
		dt: G().min(0).max(36e5),
		state: Z,
		restart: X(!0).optional()
	})).max(500).optional(),
	frameKeys: q(J({
		node: Z,
		dt: G().min(0).max(36e5),
		frame: G().int().min(0).max(4095),
		play: X(!0).optional()
	})).max(500).optional()
}).refine((e) => e.keys.length > 0 || !!e.bends?.length || !!e.states?.length || !!e.frameKeys?.length, { message: "Nothing was copied." });
//#endregion
//#region ../schema/src/animationTemplates.ts
var ax = {
	format: pb,
	version: 1
};
function ox(e) {
	let t = (e) => jb.includes(e);
	return e.map((e) => {
		let n = (e.type === "bone" || e.type === "anchor") && t(e.id) ? { role: e.id } : {};
		return e.type === "bone" ? {
			...e,
			color: nx(e.id),
			...n
		} : e.type === "anchor" ? {
			...e,
			...n
		} : e;
	});
}
function sx(e) {
	let t = structuredClone(e), n = (e, t, n, r, i = {}) => ({
		id: e,
		parent: t,
		type: "image",
		src: `obj/${e}`,
		...i.x ? { x: i.x } : {},
		rotation: n,
		scale: i.scale ?? .16,
		pivot: r
	}), r = [.5, 0], i = [.5, 1], a = [
		n("sin-left-thigh", "thigh-l", -90, r),
		n("sin-left-lower-leg", "shin-l", -90, r),
		n("sin-right-thigh", "thigh-r", -90, r),
		n("sin-right-lower-leg", "shin-r", -90, r),
		n("sin-body", "spine", 90, i, {
			x: -24,
			scale: .2
		}),
		n("sin-head", "head", 90, i, { x: -14 }),
		n("sin-left-upper-arm", "arm-l", -100, r),
		n("sin-left-forearm", "forearm-l", -100, r),
		n("sin-right-upper-arm", "arm-r", -80, r),
		n("sin-right-forearm", "forearm-r", -80, r),
		{ ...n("sin-sword", "hand-r", -170, [.1, .5]) }
	], o = t.nodes.map((e) => e.id === "foot-l" || e.id === "foot-r" ? {
		...e,
		rotation: 90,
		length: 26
	} : e);
	return {
		...t,
		nodes: [...o, ...a]
	};
}
var cx = {
	blank: {
		...ax,
		size: {
			w: 640,
			h: 360
		},
		nodes: []
	},
	character: {
		...ax,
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
		...ax,
		size: {
			w: 640,
			h: 360
		},
		fps: 24,
		nodes: ox([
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
		...ax,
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
		...ax,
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
({ ...cx }), sx(cx.skeleton);
//#endregion
//#region ../schema/src/characterGroup.ts
var lx = J({
	id: W().min(1).max(64),
	parentId: W().min(1).max(64).nullable().default(null),
	names: Zv.shape.names,
	position: G().int().min(0).default(0)
}), ux = "vortex-worldmap", dx = G().finite(), fx = ig([dx, dx]), px = q(fx).min(3), mx = G().int().min(0), hx = W().max(120), gx = W().regex(/^#[0-9a-fA-F]{6}$/), _x = J({
	id: mx,
	name: hx.optional(),
	color: gx.optional(),
	biome: W().max(40).optional(),
	alpha: G().min(0).max(1).optional(),
	points: px,
	holes: q(px).optional()
}), vx = J({
	id: mx,
	kind: Y(["country", "faction"]),
	name: hx.optional(),
	color: gx.optional(),
	alpha: G().min(0).max(1).optional(),
	parts: q(q(px).min(1)),
	place: Z.optional()
}), yx = J({
	id: mx,
	kind: W().max(40),
	name: hx.optional(),
	width: dx.optional(),
	color: gx.optional(),
	parent: mx.optional(),
	from: G().min(0).max(16).optional(),
	level: Qh([
		X(1),
		X(2),
		X(3),
		X(4)
	]).optional(),
	smooth: G().min(0).max(1).optional(),
	points: q(fx).min(2)
}), bx = J({
	width: G().min(.5).max(200).optional(),
	from: G().min(0).max(16).optional(),
	level: Qh([
		X(1),
		X(2),
		X(3),
		X(4)
	]).optional(),
	dash: K().optional(),
	smooth: G().min(0).max(1).optional(),
	color: gx.optional()
}), xx = J({
	opacity: G().min(0).max(1).optional(),
	brightness: G().min(0).max(200).optional(),
	contrast: G().min(0).max(200).optional(),
	saturation: G().min(0).max(200).optional(),
	tint: gx.optional(),
	tintEnabled: X(!1).optional(),
	tintStrength: G().min(0).max(100).optional(),
	from: G().min(0).max(16).optional()
}), Sx = J({
	kind: W().max(40),
	layer: W().max(40),
	biome: W().max(40).optional(),
	rows: q(q(dx).min(7).max(9))
}), Cx = J({
	id: mx,
	text: W().max(200),
	x: dx,
	y: dx,
	w: dx,
	h: dx,
	font: dx,
	rotation: dx.optional(),
	color: gx.optional(),
	italic: X(!0).optional(),
	region: X(!0).optional(),
	family: Y([
		"medieval",
		"gothic",
		"vampire",
		"royal",
		"classic"
	]).optional(),
	level: Qh([
		X(1),
		X(2),
		X(3),
		X(4)
	]).optional(),
	from: G().min(0).max(16).optional(),
	place: Z.optional(),
	names: og(Ug, W().min(1).max(200)).optional()
}), wx = J({
	id: mx,
	kind: W().max(40).optional(),
	src: Bg,
	x: dx,
	y: dx,
	w: dx,
	h: dx,
	rotation: dx.optional()
}), Tx = J({
	point: fx.optional(),
	line: q(fx).min(2).optional(),
	territory: mx.optional()
}), Ex = J({
	theme: W().max(40).default("parchment"),
	aged: K().default(!1),
	frame: K().default(!1),
	corners: K().optional()
}), Dx = J({
	name: W().min(1).max(80),
	src: zg,
	crop: J({
		x: G().int().min(0).max(65536),
		y: G().int().min(0).max(65536),
		w: G().int().min(1).max(65536),
		h: G().int().min(1).max(65536)
	}).optional()
}), Ox = /^my-[0-9]{1,6}$/, kx = J({
	name: W().max(100),
	x: dx,
	y: dx,
	rx: G().min(.01).max(2),
	ry: G().min(.01).max(2),
	color: gx,
	strength: G().min(.05).max(.8)
}), Ax = J({
	mode: Y([
		"deep",
		"light",
		"erase"
	]),
	radius: G().positive(),
	strength: G().min(.05).max(1).optional(),
	points: q(fx).min(1).max(5e3)
}), jx = J({
	enabled: X(!1).optional(),
	paperEdge: X(!1).optional(),
	shallow: gx.optional(),
	middle: gx.optional(),
	deep: gx.optional(),
	shelf: G().min(10).max(100).optional(),
	zones: q(kx).max(60).optional(),
	strokes: q(Ax).max(4e3).optional()
});
J({
	format: X(ux),
	version: X(1),
	size: J({
		w: G().positive(),
		h: G().positive()
	}),
	style: Ex,
	land: q(_x),
	territories: q(vx),
	paths: q(yx),
	stamps: q(Sx),
	labels: q(Cx),
	pictures: q(wx),
	stampImages: og(W().regex(Ox), Dx).optional(),
	looks: q(xx).optional(),
	sea: jx.optional(),
	roadTypes: og(W().max(40), bx).optional(),
	placements: og(Z, Tx)
}), J({
	vortex: X("worldmap"),
	version: X(1),
	labels: q(Cx.omit({
		id: !0,
		place: !0
	})).max(2e3),
	pictures: q(wx.omit({ id: !0 })).max(2e3),
	paths: q(yx.omit({ id: !0 })).max(2e3).default([]),
	stamps: q(J({
		kind: W().max(40),
		layer: W().max(40),
		biome: W().max(40).optional(),
		rows: q(J({
			row: q(G().finite()).length(7),
			look: xx.optional()
		})).max(2e4)
	})).max(200),
	images: og(W().regex(Ox), Dx).optional()
}), (/* @__PURE__ */ e(((e, t) => {
	(function(n, r) {
		typeof e == "object" && t !== void 0 ? t.exports = r() : typeof define == "function" && define.amd ? define(r) : (n = typeof globalThis < "u" ? globalThis : n || self, n.polygonClipping = r());
	})(e, (function() {
		function e(e, t) {
			var n = {
				label: 0,
				sent: function() {
					if (a[0] & 1) throw a[1];
					return a[1];
				},
				trys: [],
				ops: []
			}, r, i, a, o = {
				next: s(0),
				throw: s(1),
				return: s(2)
			};
			return typeof Symbol == "function" && (o[Symbol.iterator] = function() {
				return this;
			}), o;
			function s(e) {
				return function(t) {
					return c([e, t]);
				};
			}
			function c(o) {
				if (r) throw TypeError("Generator is already executing.");
				for (; n;) try {
					if (r = 1, i && (a = o[0] & 2 ? i.return : o[0] ? i.throw || ((a = i.return) && a.call(i), 0) : i.next) && !(a = a.call(i, o[1])).done) return a;
					switch (i = 0, a && (o = [o[0] & 2, a.value]), o[0]) {
						case 0:
						case 1:
							a = o;
							break;
						case 4: return n.label++, {
							value: o[1],
							done: !1
						};
						case 5:
							n.label++, i = o[1], o = [0];
							continue;
						case 7:
							o = n.ops.pop(), n.trys.pop();
							continue;
						default:
							if (a = n.trys, !(a = a.length > 0 && a[a.length - 1]) && (o[0] === 6 || o[0] === 2)) {
								n = 0;
								continue;
							}
							if (o[0] === 3 && (!a || o[1] > a[0] && o[1] < a[3])) {
								n.label = o[1];
								break;
							}
							if (o[0] === 6 && n.label < a[1]) {
								n.label = a[1], a = o;
								break;
							}
							if (a && n.label < a[2]) {
								n.label = a[2], n.ops.push(o);
								break;
							}
							a[2] && n.ops.pop(), n.trys.pop();
							continue;
					}
					o = t.call(e, n);
				} catch (e) {
					o = [6, e], i = 0;
				} finally {
					r = a = 0;
				}
				if (o[0] & 5) throw o[1];
				return {
					value: o[0] ? o[1] : void 0,
					done: !0
				};
			}
		}
		var t = function() {
			function e(e, t) {
				this.next = null, this.key = e, this.data = t, this.left = null, this.right = null;
			}
			return e;
		}();
		function n(e, t) {
			return e > t ? 1 : e < t ? -1 : 0;
		}
		function r(e, n, r) {
			for (var i = new t(null, null), a = i, o = i;;) {
				var s = r(e, n.key);
				if (s < 0) {
					if (n.left === null) break;
					if (r(e, n.left.key) < 0) {
						var c = n.left;
						if (n.left = c.right, c.right = n, n = c, n.left === null) break;
					}
					o.left = n, o = n, n = n.left;
				} else if (s > 0) {
					if (n.right === null) break;
					if (r(e, n.right.key) > 0) {
						var c = n.right;
						if (n.right = c.left, c.left = n, n = c, n.right === null) break;
					}
					a.right = n, a = n, n = n.right;
				} else break;
			}
			return a.right = n.left, o.left = n.right, n.left = i.right, n.right = i.left, n;
		}
		function i(e, n, i, a) {
			var o = new t(e, n);
			if (i === null) return o.left = o.right = null, o;
			i = r(e, i, a);
			var s = a(e, i.key);
			return s < 0 ? (o.left = i.left, o.right = i, i.left = null) : s >= 0 && (o.right = i.right, o.left = i, i.right = null), o;
		}
		function a(e, t, n) {
			var i = null, a = null;
			if (t) {
				t = r(e, t, n);
				var o = n(t.key, e);
				o === 0 ? (i = t.left, a = t.right) : o < 0 ? (a = t.right, t.right = null, i = t) : (i = t.left, t.left = null, a = t);
			}
			return {
				left: i,
				right: a
			};
		}
		function o(e, t, n) {
			return t === null ? e : (e === null || (t = r(e.key, t, n), t.left = e), t);
		}
		function s(e, t, n, r, i) {
			if (e) {
				r("" + t + (n ? "└── " : "├── ") + i(e) + "\n");
				var a = t + (n ? "    " : "│   ");
				e.left && s(e.left, a, !1, r, i), e.right && s(e.right, a, !0, r, i);
			}
		}
		var c = function() {
			function c(e) {
				e === void 0 && (e = n), this._root = null, this._size = 0, this._comparator = e;
			}
			return c.prototype.insert = function(e, t) {
				return this._size++, this._root = i(e, t, this._root, this._comparator);
			}, c.prototype.add = function(e, n) {
				var i = new t(e, n);
				this._root === null && (i.left = i.right = null, this._size++, this._root = i);
				var a = this._comparator, o = r(e, this._root, a), s = a(e, o.key);
				return s === 0 ? this._root = o : (s < 0 ? (i.left = o.left, i.right = o, o.left = null) : s > 0 && (i.right = o.right, i.left = o, o.right = null), this._size++, this._root = i), this._root;
			}, c.prototype.remove = function(e) {
				this._root = this._remove(e, this._root, this._comparator);
			}, c.prototype._remove = function(e, t, n) {
				var i;
				return t === null ? null : (t = r(e, t, n), n(e, t.key) === 0 ? (t.left === null ? i = t.right : (i = r(e, t.left, n), i.right = t.right), this._size--, i) : t);
			}, c.prototype.pop = function() {
				var e = this._root;
				if (e) {
					for (; e.left;) e = e.left;
					return this._root = r(e.key, this._root, this._comparator), this._root = this._remove(e.key, this._root, this._comparator), {
						key: e.key,
						data: e.data
					};
				}
				return null;
			}, c.prototype.findStatic = function(e) {
				for (var t = this._root, n = this._comparator; t;) {
					var r = n(e, t.key);
					if (r === 0) return t;
					t = r < 0 ? t.left : t.right;
				}
				return null;
			}, c.prototype.find = function(e) {
				return this._root && (this._root = r(e, this._root, this._comparator), this._comparator(e, this._root.key) !== 0) ? null : this._root;
			}, c.prototype.contains = function(e) {
				for (var t = this._root, n = this._comparator; t;) {
					var r = n(e, t.key);
					if (r === 0) return !0;
					t = r < 0 ? t.left : t.right;
				}
				return !1;
			}, c.prototype.forEach = function(e, t) {
				for (var n = this._root, r = [], i = !1; !i;) n === null ? r.length === 0 ? i = !0 : (n = r.pop(), e.call(t, n), n = n.right) : (r.push(n), n = n.left);
				return this;
			}, c.prototype.range = function(e, t, n, r) {
				for (var i = [], a = this._comparator, o = this._root, s; i.length !== 0 || o;) if (o) i.push(o), o = o.left;
				else {
					if (o = i.pop(), s = a(o.key, t), s > 0) break;
					if (a(o.key, e) >= 0 && n.call(r, o)) return this;
					o = o.right;
				}
				return this;
			}, c.prototype.keys = function() {
				var e = [];
				return this.forEach(function(t) {
					var n = t.key;
					return e.push(n);
				}), e;
			}, c.prototype.values = function() {
				var e = [];
				return this.forEach(function(t) {
					var n = t.data;
					return e.push(n);
				}), e;
			}, c.prototype.min = function() {
				return this._root ? this.minNode(this._root).key : null;
			}, c.prototype.max = function() {
				return this._root ? this.maxNode(this._root).key : null;
			}, c.prototype.minNode = function(e) {
				if (e === void 0 && (e = this._root), e) for (; e.left;) e = e.left;
				return e;
			}, c.prototype.maxNode = function(e) {
				if (e === void 0 && (e = this._root), e) for (; e.right;) e = e.right;
				return e;
			}, c.prototype.at = function(e) {
				for (var t = this._root, n = !1, r = 0, i = []; !n;) if (t) i.push(t), t = t.left;
				else if (i.length > 0) {
					if (t = i.pop(), r === e) return t;
					r++, t = t.right;
				} else n = !0;
				return null;
			}, c.prototype.next = function(e) {
				var t = this._root, n = null;
				if (e.right) {
					for (n = e.right; n.left;) n = n.left;
					return n;
				}
				for (var r = this._comparator; t;) {
					var i = r(e.key, t.key);
					if (i === 0) break;
					i < 0 ? (n = t, t = t.left) : t = t.right;
				}
				return n;
			}, c.prototype.prev = function(e) {
				var t = this._root, n = null;
				if (e.left !== null) {
					for (n = e.left; n.right;) n = n.right;
					return n;
				}
				for (var r = this._comparator; t;) {
					var i = r(e.key, t.key);
					if (i === 0) break;
					i < 0 ? t = t.left : (n = t, t = t.right);
				}
				return n;
			}, c.prototype.clear = function() {
				return this._root = null, this._size = 0, this;
			}, c.prototype.toList = function() {
				return d(this._root);
			}, c.prototype.load = function(e, t, n) {
				t === void 0 && (t = []), n === void 0 && (n = !1);
				var r = e.length, i = this._comparator;
				if (n && m(e, t, 0, r - 1, i), this._root === null) this._root = l(e, t, 0, r), this._size = r;
				else {
					var a = p(this.toList(), u(e, t), i);
					r = this._size + r, this._root = f({ head: a }, 0, r);
				}
				return this;
			}, c.prototype.isEmpty = function() {
				return this._root === null;
			}, Object.defineProperty(c.prototype, "size", {
				get: function() {
					return this._size;
				},
				enumerable: !0,
				configurable: !0
			}), Object.defineProperty(c.prototype, "root", {
				get: function() {
					return this._root;
				},
				enumerable: !0,
				configurable: !0
			}), c.prototype.toString = function(e) {
				e === void 0 && (e = function(e) {
					return String(e.key);
				});
				var t = [];
				return s(this._root, "", !0, function(e) {
					return t.push(e);
				}, e), t.join("");
			}, c.prototype.update = function(e, t, n) {
				var r = this._comparator, s = a(e, this._root, r), c = s.left, l = s.right;
				r(e, t) < 0 ? l = i(t, n, l, r) : c = i(t, n, c, r), this._root = o(c, l, r);
			}, c.prototype.split = function(e) {
				return a(e, this._root, this._comparator);
			}, c.prototype[Symbol.iterator] = function() {
				var t, n, r;
				return e(this, function(e) {
					switch (e.label) {
						case 0: t = this._root, n = [], r = !1, e.label = 1;
						case 1: return r ? [3, 6] : t === null ? [3, 2] : (n.push(t), t = t.left, [3, 5]);
						case 2: return n.length === 0 ? [3, 4] : (t = n.pop(), [4, t]);
						case 3: return e.sent(), t = t.right, [3, 5];
						case 4: r = !0, e.label = 5;
						case 5: return [3, 1];
						case 6: return [2];
					}
				});
			}, c;
		}();
		function l(e, n, r, i) {
			var a = i - r;
			if (a > 0) {
				var o = r + Math.floor(a / 2), s = e[o], c = n[o], u = new t(s, c);
				return u.left = l(e, n, r, o), u.right = l(e, n, o + 1, i), u;
			}
			return null;
		}
		function u(e, n) {
			for (var r = new t(null, null), i = r, a = 0; a < e.length; a++) i = i.next = new t(e[a], n[a]);
			return i.next = null, r.next;
		}
		function d(e) {
			for (var n = e, r = [], i = !1, a = new t(null, null), o = a; !i;) n ? (r.push(n), n = n.left) : r.length > 0 ? (n = o = o.next = r.pop(), n = n.right) : i = !0;
			return o.next = null, a.next;
		}
		function f(e, t, n) {
			var r = n - t;
			if (r > 0) {
				var i = t + Math.floor(r / 2), a = f(e, t, i), o = e.head;
				return o.left = a, e.head = e.head.next, o.right = f(e, i + 1, n), o;
			}
			return null;
		}
		function p(e, n, r) {
			for (var i = new t(null, null), a = i, o = e, s = n; o !== null && s !== null;) r(o.key, s.key) < 0 ? (a.next = o, o = o.next) : (a.next = s, s = s.next), a = a.next;
			return o === null ? s !== null && (a.next = s) : a.next = o, i.next;
		}
		function m(e, t, n, r, i) {
			if (!(n >= r)) {
				for (var a = e[n + r >> 1], o = n - 1, s = r + 1;;) {
					do
						o++;
					while (i(e[o], a) < 0);
					do
						s--;
					while (i(e[s], a) > 0);
					if (o >= s) break;
					var c = e[o];
					e[o] = e[s], e[s] = c, c = t[o], t[o] = t[s], t[s] = c;
				}
				m(e, t, n, s, i), m(e, t, s + 1, r, i);
			}
		}
		let h = (e, t) => e.ll.x <= t.x && t.x <= e.ur.x && e.ll.y <= t.y && t.y <= e.ur.y, g = (e, t) => {
			if (t.ur.x < e.ll.x || e.ur.x < t.ll.x || t.ur.y < e.ll.y || e.ur.y < t.ll.y) return null;
			let n = e.ll.x < t.ll.x ? t.ll.x : e.ll.x, r = e.ur.x < t.ur.x ? e.ur.x : t.ur.x, i = e.ll.y < t.ll.y ? t.ll.y : e.ll.y, a = e.ur.y < t.ur.y ? e.ur.y : t.ur.y;
			return {
				ll: {
					x: n,
					y: i
				},
				ur: {
					x: r,
					y: a
				}
			};
		}, _ = 2 ** -52;
		_ === void 0 && (_ = 2 ** -52);
		let v = _ * _, y = (e, t) => {
			if (-_ < e && e < _ && -_ < t && t < _) return 0;
			let n = e - t;
			return n * n < v * e * t ? 0 : e < t ? -1 : 1;
		};
		class b {
			constructor() {
				this.reset();
			}
			reset() {
				this.xRounder = new x(), this.yRounder = new x();
			}
			round(e, t) {
				return {
					x: this.xRounder.round(e),
					y: this.yRounder.round(t)
				};
			}
		}
		class x {
			constructor() {
				this.tree = new c(), this.round(0);
			}
			round(e) {
				let t = this.tree.add(e), n = this.tree.prev(t);
				if (n !== null && y(t.key, n.key) === 0) return this.tree.remove(e), n.key;
				let r = this.tree.next(t);
				return r !== null && y(t.key, r.key) === 0 ? (this.tree.remove(e), r.key) : e;
			}
		}
		let S = new b(), C = 134217729;
		function w(e, t, n, r, i) {
			let a, o, s, c, l = t[0], u = r[0], d = 0, f = 0;
			u > l == u > -l ? (a = l, l = t[++d]) : (a = u, u = r[++f]);
			let p = 0;
			if (d < e && f < n) for (u > l == u > -l ? (o = l + a, s = a - (o - l), l = t[++d]) : (o = u + a, s = a - (o - u), u = r[++f]), a = o, s !== 0 && (i[p++] = s); d < e && f < n;) u > l == u > -l ? (o = a + l, c = o - a, s = a - (o - c) + (l - c), l = t[++d]) : (o = a + u, c = o - a, s = a - (o - c) + (u - c), u = r[++f]), a = o, s !== 0 && (i[p++] = s);
			for (; d < e;) o = a + l, c = o - a, s = a - (o - c) + (l - c), l = t[++d], a = o, s !== 0 && (i[p++] = s);
			for (; f < n;) o = a + u, c = o - a, s = a - (o - c) + (u - c), u = r[++f], a = o, s !== 0 && (i[p++] = s);
			return (a !== 0 || p === 0) && (i[p++] = a), p;
		}
		function T(e, t) {
			let n = t[0];
			for (let r = 1; r < e; r++) n += t[r];
			return n;
		}
		function E(e) {
			return new Float64Array(e);
		}
		let ee = E(4), te = E(8), D = E(12), ne = E(16), O = E(4);
		function re(e, t, n, r, i, a, o) {
			let s, c, l, u, d, f, p, m, h, g, _, v, y, b, x, S, E, re, k = e - i, A = n - i, j = t - a, M = r - a;
			b = k * M, f = C * k, p = f - (f - k), m = k - p, f = C * M, h = f - (f - M), g = M - h, x = m * g - (b - p * h - m * h - p * g), S = j * A, f = C * j, p = f - (f - j), m = j - p, f = C * A, h = f - (f - A), g = A - h, E = m * g - (S - p * h - m * h - p * g), _ = x - E, d = x - _, ee[0] = x - (_ + d) + (d - E), v = b + _, d = v - b, y = b - (v - d) + (_ - d), _ = y - S, d = y - _, ee[1] = y - (_ + d) + (d - S), re = v + _, d = re - v, ee[2] = v - (re - d) + (_ - d), ee[3] = re;
			let ie = T(4, ee), ae = 22204460492503146e-32 * o;
			if (ie >= ae || -ie >= ae || (d = e - k, s = e - (k + d) + (d - i), d = n - A, l = n - (A + d) + (d - i), d = t - j, c = t - (j + d) + (d - a), d = r - M, u = r - (M + d) + (d - a), s === 0 && c === 0 && l === 0 && u === 0) || (ae = 11093356479670487e-47 * o + 33306690738754706e-32 * Math.abs(ie), ie += k * u + M * s - (j * l + A * c), ie >= ae || -ie >= ae)) return ie;
			b = s * M, f = C * s, p = f - (f - s), m = s - p, f = C * M, h = f - (f - M), g = M - h, x = m * g - (b - p * h - m * h - p * g), S = c * A, f = C * c, p = f - (f - c), m = c - p, f = C * A, h = f - (f - A), g = A - h, E = m * g - (S - p * h - m * h - p * g), _ = x - E, d = x - _, O[0] = x - (_ + d) + (d - E), v = b + _, d = v - b, y = b - (v - d) + (_ - d), _ = y - S, d = y - _, O[1] = y - (_ + d) + (d - S), re = v + _, d = re - v, O[2] = v - (re - d) + (_ - d), O[3] = re;
			let oe = w(4, ee, 4, O, te);
			b = k * u, f = C * k, p = f - (f - k), m = k - p, f = C * u, h = f - (f - u), g = u - h, x = m * g - (b - p * h - m * h - p * g), S = j * l, f = C * j, p = f - (f - j), m = j - p, f = C * l, h = f - (f - l), g = l - h, E = m * g - (S - p * h - m * h - p * g), _ = x - E, d = x - _, O[0] = x - (_ + d) + (d - E), v = b + _, d = v - b, y = b - (v - d) + (_ - d), _ = y - S, d = y - _, O[1] = y - (_ + d) + (d - S), re = v + _, d = re - v, O[2] = v - (re - d) + (_ - d), O[3] = re;
			let se = w(oe, te, 4, O, D);
			b = s * u, f = C * s, p = f - (f - s), m = s - p, f = C * u, h = f - (f - u), g = u - h, x = m * g - (b - p * h - m * h - p * g), S = c * l, f = C * c, p = f - (f - c), m = c - p, f = C * l, h = f - (f - l), g = l - h, E = m * g - (S - p * h - m * h - p * g), _ = x - E, d = x - _, O[0] = x - (_ + d) + (d - E), v = b + _, d = v - b, y = b - (v - d) + (_ - d), _ = y - S, d = y - _, O[1] = y - (_ + d) + (d - S), re = v + _, d = re - v, O[2] = v - (re - d) + (_ - d), O[3] = re;
			let N = w(se, D, 4, O, ne);
			return ne[N - 1];
		}
		function k(e, t, n, r, i, a) {
			let o = (t - a) * (n - i), s = (e - i) * (r - a), c = o - s, l = Math.abs(o + s);
			return Math.abs(c) >= 33306690738754716e-32 * l ? c : -re(e, t, n, r, i, a, l);
		}
		let A = (e, t) => e.x * t.y - e.y * t.x, j = (e, t) => e.x * t.x + e.y * t.y, M = (e, t, n) => {
			let r = k(e.x, e.y, t.x, t.y, n.x, n.y);
			return r > 0 ? -1 : +(r < 0);
		}, ie = (e) => Math.sqrt(j(e, e)), ae = (e, t, n) => {
			let r = {
				x: t.x - e.x,
				y: t.y - e.y
			}, i = {
				x: n.x - e.x,
				y: n.y - e.y
			};
			return A(i, r) / ie(i) / ie(r);
		}, oe = (e, t, n) => {
			let r = {
				x: t.x - e.x,
				y: t.y - e.y
			}, i = {
				x: n.x - e.x,
				y: n.y - e.y
			};
			return j(i, r) / ie(i) / ie(r);
		}, se = (e, t, n) => t.y === 0 ? null : {
			x: e.x + t.x / t.y * (n - e.y),
			y: n
		}, N = (e, t, n) => t.x === 0 ? null : {
			x: n,
			y: e.y + t.y / t.x * (n - e.x)
		}, ce = (e, t, n, r) => {
			if (t.x === 0) return N(n, r, e.x);
			if (r.x === 0) return N(e, t, n.x);
			if (t.y === 0) return se(n, r, e.y);
			if (r.y === 0) return se(e, t, n.y);
			let i = A(t, r);
			if (i == 0) return null;
			let a = {
				x: n.x - e.x,
				y: n.y - e.y
			}, o = A(a, t) / i, s = A(a, r) / i, c = e.x + s * t.x, l = n.x + o * r.x, u = e.y + s * t.y, d = n.y + o * r.y;
			return {
				x: (c + l) / 2,
				y: (u + d) / 2
			};
		};
		class le {
			static compare(e, t) {
				let n = le.comparePoints(e.point, t.point);
				return n === 0 ? (e.point !== t.point && e.link(t), e.isLeft === t.isLeft ? de.compare(e.segment, t.segment) : e.isLeft ? 1 : -1) : n;
			}
			static comparePoints(e, t) {
				return e.x < t.x ? -1 : e.x > t.x ? 1 : e.y < t.y ? -1 : +(e.y > t.y);
			}
			constructor(e, t) {
				e.events === void 0 ? e.events = [this] : e.events.push(this), this.point = e, this.isLeft = t;
			}
			link(e) {
				if (e.point === this.point) throw Error("Tried to link already linked events");
				let t = e.point.events;
				for (let e = 0, n = t.length; e < n; e++) {
					let n = t[e];
					this.point.events.push(n), n.point = this.point;
				}
				this.checkForConsuming();
			}
			checkForConsuming() {
				let e = this.point.events.length;
				for (let t = 0; t < e; t++) {
					let n = this.point.events[t];
					if (n.segment.consumedBy === void 0) for (let r = t + 1; r < e; r++) {
						let e = this.point.events[r];
						e.consumedBy === void 0 && n.otherSE.point.events === e.otherSE.point.events && n.segment.consume(e.segment);
					}
				}
			}
			getAvailableLinkedEvents() {
				let e = [];
				for (let t = 0, n = this.point.events.length; t < n; t++) {
					let n = this.point.events[t];
					n !== this && !n.segment.ringOut && n.segment.isInResult() && e.push(n);
				}
				return e;
			}
			getLeftmostComparator(e) {
				let t = /* @__PURE__ */ new Map(), n = (n) => {
					let r = n.otherSE;
					t.set(n, {
						sine: ae(this.point, e.point, r.point),
						cosine: oe(this.point, e.point, r.point)
					});
				};
				return (e, r) => {
					t.has(e) || n(e), t.has(r) || n(r);
					let { sine: i, cosine: a } = t.get(e), { sine: o, cosine: s } = t.get(r);
					return i >= 0 && o >= 0 ? a < s ? 1 : a > s ? -1 : 0 : i < 0 && o < 0 ? a < s ? -1 : +(a > s) : o < i ? -1 : +(o > i);
				};
			}
		}
		let ue = 0;
		class de {
			static compare(e, t) {
				let n = e.leftSE.point.x, r = t.leftSE.point.x, i = e.rightSE.point.x, a = t.rightSE.point.x;
				if (a < n) return 1;
				if (i < r) return -1;
				let o = e.leftSE.point.y, s = t.leftSE.point.y, c = e.rightSE.point.y, l = t.rightSE.point.y;
				if (n < r) {
					if (s < o && s < c) return 1;
					if (s > o && s > c) return -1;
					let n = e.comparePoint(t.leftSE.point);
					if (n < 0) return 1;
					if (n > 0) return -1;
					let r = t.comparePoint(e.rightSE.point);
					return r === 0 ? -1 : r;
				}
				if (n > r) {
					if (o < s && o < l) return -1;
					if (o > s && o > l) return 1;
					let n = t.comparePoint(e.leftSE.point);
					if (n !== 0) return n;
					let r = e.comparePoint(t.rightSE.point);
					return r < 0 ? 1 : r > 0 ? -1 : 1;
				}
				if (o < s) return -1;
				if (o > s) return 1;
				if (i < a) {
					let n = t.comparePoint(e.rightSE.point);
					if (n !== 0) return n;
				}
				if (i > a) {
					let n = e.comparePoint(t.rightSE.point);
					if (n < 0) return 1;
					if (n > 0) return -1;
				}
				if (i !== a) {
					let e = c - o, t = i - n, u = l - s, d = a - r;
					if (e > t && u < d) return 1;
					if (e < t && u > d) return -1;
				}
				return i > a ? 1 : i < a || c < l ? -1 : c > l ? 1 : e.id < t.id ? -1 : +(e.id > t.id);
			}
			constructor(e, t, n, r) {
				this.id = ++ue, this.leftSE = e, e.segment = this, e.otherSE = t, this.rightSE = t, t.segment = this, t.otherSE = e, this.rings = n, this.windings = r;
			}
			static fromRing(e, t, n) {
				let r, i, a, o = le.comparePoints(e, t);
				if (o < 0) r = e, i = t, a = 1;
				else if (o > 0) r = t, i = e, a = -1;
				else throw Error(`Tried to create degenerate segment at [${e.x}, ${e.y}]`);
				let s = new le(r, !0), c = new le(i, !1);
				return new de(s, c, [n], [a]);
			}
			replaceRightSE(e) {
				this.rightSE = e, this.rightSE.segment = this, this.rightSE.otherSE = this.leftSE, this.leftSE.otherSE = this.rightSE;
			}
			bbox() {
				let e = this.leftSE.point.y, t = this.rightSE.point.y;
				return {
					ll: {
						x: this.leftSE.point.x,
						y: e < t ? e : t
					},
					ur: {
						x: this.rightSE.point.x,
						y: e > t ? e : t
					}
				};
			}
			vector() {
				return {
					x: this.rightSE.point.x - this.leftSE.point.x,
					y: this.rightSE.point.y - this.leftSE.point.y
				};
			}
			isAnEndpoint(e) {
				return e.x === this.leftSE.point.x && e.y === this.leftSE.point.y || e.x === this.rightSE.point.x && e.y === this.rightSE.point.y;
			}
			comparePoint(e) {
				if (this.isAnEndpoint(e)) return 0;
				let t = this.leftSE.point, n = this.rightSE.point, r = this.vector();
				if (t.x === n.x) return e.x === t.x ? 0 : e.x < t.x ? 1 : -1;
				let i = (e.y - t.y) / r.y, a = t.x + i * r.x;
				if (e.x === a) return 0;
				let o = (e.x - t.x) / r.x, s = t.y + o * r.y;
				return e.y === s ? 0 : e.y < s ? -1 : 1;
			}
			getIntersection(e) {
				let t = this.bbox(), n = e.bbox(), r = g(t, n);
				if (r === null) return null;
				let i = this.leftSE.point, a = this.rightSE.point, o = e.leftSE.point, s = e.rightSE.point, c = h(t, o) && this.comparePoint(o) === 0, l = h(n, i) && e.comparePoint(i) === 0, u = h(t, s) && this.comparePoint(s) === 0, d = h(n, a) && e.comparePoint(a) === 0;
				if (l && c) return d && !u ? a : !d && u ? s : null;
				if (l) return u && i.x === s.x && i.y === s.y ? null : i;
				if (c) return d && a.x === o.x && a.y === o.y ? null : o;
				if (d && u) return null;
				if (d) return a;
				if (u) return s;
				let f = ce(i, this.vector(), o, e.vector());
				return f === null || !h(r, f) ? null : S.round(f.x, f.y);
			}
			split(e) {
				let t = [], n = e.events !== void 0, r = new le(e, !0), i = new le(e, !1), a = this.rightSE;
				this.replaceRightSE(i), t.push(i), t.push(r);
				let o = new de(r, a, this.rings.slice(), this.windings.slice());
				return le.comparePoints(o.leftSE.point, o.rightSE.point) > 0 && o.swapEvents(), le.comparePoints(this.leftSE.point, this.rightSE.point) > 0 && this.swapEvents(), n && (r.checkForConsuming(), i.checkForConsuming()), t;
			}
			swapEvents() {
				let e = this.rightSE;
				this.rightSE = this.leftSE, this.leftSE = e, this.leftSE.isLeft = !0, this.rightSE.isLeft = !1;
				for (let e = 0, t = this.windings.length; e < t; e++) this.windings[e] *= -1;
			}
			consume(e) {
				let t = this, n = e;
				for (; t.consumedBy;) t = t.consumedBy;
				for (; n.consumedBy;) n = n.consumedBy;
				let r = de.compare(t, n);
				if (r !== 0) {
					if (r > 0) {
						let e = t;
						t = n, n = e;
					}
					if (t.prev === n) {
						let e = t;
						t = n, n = e;
					}
					for (let e = 0, r = n.rings.length; e < r; e++) {
						let r = n.rings[e], i = n.windings[e], a = t.rings.indexOf(r);
						a === -1 ? (t.rings.push(r), t.windings.push(i)) : t.windings[a] += i;
					}
					n.rings = null, n.windings = null, n.consumedBy = t, n.leftSE.consumedBy = t.leftSE, n.rightSE.consumedBy = t.rightSE;
				}
			}
			prevInResult() {
				return this._prevInResult === void 0 && (this._prevInResult = this.prev ? this.prev.isInResult() ? this.prev : this.prev.prevInResult() : null), this._prevInResult;
			}
			beforeState() {
				if (this._beforeState !== void 0) return this._beforeState;
				if (!this.prev) this._beforeState = {
					rings: [],
					windings: [],
					multiPolys: []
				};
				else {
					let e = this.prev.consumedBy || this.prev;
					this._beforeState = e.afterState();
				}
				return this._beforeState;
			}
			afterState() {
				if (this._afterState !== void 0) return this._afterState;
				let e = this.beforeState();
				this._afterState = {
					rings: e.rings.slice(0),
					windings: e.windings.slice(0),
					multiPolys: []
				};
				let t = this._afterState.rings, n = this._afterState.windings, r = this._afterState.multiPolys;
				for (let e = 0, r = this.rings.length; e < r; e++) {
					let r = this.rings[e], i = this.windings[e], a = t.indexOf(r);
					a === -1 ? (t.push(r), n.push(i)) : n[a] += i;
				}
				let i = [], a = [];
				for (let e = 0, r = t.length; e < r; e++) {
					if (n[e] === 0) continue;
					let r = t[e], o = r.poly;
					if (a.indexOf(o) === -1) {
						if (r.isExterior) i.push(o);
						else {
							a.indexOf(o) === -1 && a.push(o);
							let e = i.indexOf(r.poly);
							e !== -1 && i.splice(e, 1);
						}
					}
				}
				for (let e = 0, t = i.length; e < t; e++) {
					let t = i[e].multiPoly;
					r.indexOf(t) === -1 && r.push(t);
				}
				return this._afterState;
			}
			isInResult() {
				if (this.consumedBy) return !1;
				if (this._isInResult !== void 0) return this._isInResult;
				let e = this.beforeState().multiPolys, t = this.afterState().multiPolys;
				switch (P.type) {
					case "union": {
						let n = e.length === 0, r = t.length === 0;
						this._isInResult = n !== r;
						break;
					}
					case "intersection": {
						let n, r;
						e.length < t.length ? (n = e.length, r = t.length) : (n = t.length, r = e.length), this._isInResult = r === P.numMultiPolys && n < r;
						break;
					}
					case "xor": {
						let n = Math.abs(e.length - t.length);
						this._isInResult = n % 2 == 1;
						break;
					}
					case "difference": {
						let n = (e) => e.length === 1 && e[0].isSubject;
						this._isInResult = n(e) !== n(t);
						break;
					}
					default: throw Error(`Unrecognized operation type found ${P.type}`);
				}
				return this._isInResult;
			}
		}
		class fe {
			constructor(e, t, n) {
				if (!Array.isArray(e) || e.length === 0 || (this.poly = t, this.isExterior = n, this.segments = [], typeof e[0][0] != "number" || typeof e[0][1] != "number")) throw Error("Input geometry is not a valid Polygon or MultiPolygon");
				let r = S.round(e[0][0], e[0][1]);
				this.bbox = {
					ll: {
						x: r.x,
						y: r.y
					},
					ur: {
						x: r.x,
						y: r.y
					}
				};
				let i = r;
				for (let t = 1, n = e.length; t < n; t++) {
					if (typeof e[t][0] != "number" || typeof e[t][1] != "number") throw Error("Input geometry is not a valid Polygon or MultiPolygon");
					let n = S.round(e[t][0], e[t][1]);
					(n.x !== i.x || n.y !== i.y) && (this.segments.push(de.fromRing(i, n, this)), n.x < this.bbox.ll.x && (this.bbox.ll.x = n.x), n.y < this.bbox.ll.y && (this.bbox.ll.y = n.y), n.x > this.bbox.ur.x && (this.bbox.ur.x = n.x), n.y > this.bbox.ur.y && (this.bbox.ur.y = n.y), i = n);
				}
				(r.x !== i.x || r.y !== i.y) && this.segments.push(de.fromRing(i, r, this));
			}
			getSweepEvents() {
				let e = [];
				for (let t = 0, n = this.segments.length; t < n; t++) {
					let n = this.segments[t];
					e.push(n.leftSE), e.push(n.rightSE);
				}
				return e;
			}
		}
		class pe {
			constructor(e, t) {
				if (!Array.isArray(e)) throw Error("Input geometry is not a valid Polygon or MultiPolygon");
				this.exteriorRing = new fe(e[0], this, !0), this.bbox = {
					ll: {
						x: this.exteriorRing.bbox.ll.x,
						y: this.exteriorRing.bbox.ll.y
					},
					ur: {
						x: this.exteriorRing.bbox.ur.x,
						y: this.exteriorRing.bbox.ur.y
					}
				}, this.interiorRings = [];
				for (let t = 1, n = e.length; t < n; t++) {
					let n = new fe(e[t], this, !1);
					n.bbox.ll.x < this.bbox.ll.x && (this.bbox.ll.x = n.bbox.ll.x), n.bbox.ll.y < this.bbox.ll.y && (this.bbox.ll.y = n.bbox.ll.y), n.bbox.ur.x > this.bbox.ur.x && (this.bbox.ur.x = n.bbox.ur.x), n.bbox.ur.y > this.bbox.ur.y && (this.bbox.ur.y = n.bbox.ur.y), this.interiorRings.push(n);
				}
				this.multiPoly = t;
			}
			getSweepEvents() {
				let e = this.exteriorRing.getSweepEvents();
				for (let t = 0, n = this.interiorRings.length; t < n; t++) {
					let n = this.interiorRings[t].getSweepEvents();
					for (let t = 0, r = n.length; t < r; t++) e.push(n[t]);
				}
				return e;
			}
		}
		class me {
			constructor(e, t) {
				if (!Array.isArray(e)) throw Error("Input geometry is not a valid Polygon or MultiPolygon");
				try {
					typeof e[0][0][0] == "number" && (e = [e]);
				} catch {}
				this.polys = [], this.bbox = {
					ll: {
						x: Infinity,
						y: Infinity
					},
					ur: {
						x: -Infinity,
						y: -Infinity
					}
				};
				for (let t = 0, n = e.length; t < n; t++) {
					let n = new pe(e[t], this);
					n.bbox.ll.x < this.bbox.ll.x && (this.bbox.ll.x = n.bbox.ll.x), n.bbox.ll.y < this.bbox.ll.y && (this.bbox.ll.y = n.bbox.ll.y), n.bbox.ur.x > this.bbox.ur.x && (this.bbox.ur.x = n.bbox.ur.x), n.bbox.ur.y > this.bbox.ur.y && (this.bbox.ur.y = n.bbox.ur.y), this.polys.push(n);
				}
				this.isSubject = t;
			}
			getSweepEvents() {
				let e = [];
				for (let t = 0, n = this.polys.length; t < n; t++) {
					let n = this.polys[t].getSweepEvents();
					for (let t = 0, r = n.length; t < r; t++) e.push(n[t]);
				}
				return e;
			}
		}
		class he {
			static factory(e) {
				let t = [];
				for (let n = 0, r = e.length; n < r; n++) {
					let r = e[n];
					if (!r.isInResult() || r.ringOut) continue;
					let i = null, a = r.leftSE, o = r.rightSE, s = [a], c = a.point, l = [];
					for (; i = a, a = o, s.push(a), a.point !== c;) for (;;) {
						let e = a.getAvailableLinkedEvents();
						if (e.length === 0) {
							let e = s[0].point, t = s[s.length - 1].point;
							throw Error(`Unable to complete output ring starting at [${e.x}, ${e.y}]. Last matching segment found ends at [${t.x}, ${t.y}].`);
						}
						if (e.length === 1) {
							o = e[0].otherSE;
							break;
						}
						let n = null;
						for (let e = 0, t = l.length; e < t; e++) if (l[e].point === a.point) {
							n = e;
							break;
						}
						if (n !== null) {
							let e = l.splice(n)[0], r = s.splice(e.index);
							r.unshift(r[0].otherSE), t.push(new he(r.reverse()));
							continue;
						}
						l.push({
							index: s.length,
							point: a.point
						});
						let r = a.getLeftmostComparator(i);
						o = e.sort(r)[0].otherSE;
						break;
					}
					t.push(new he(s));
				}
				return t;
			}
			constructor(e) {
				this.events = e;
				for (let t = 0, n = e.length; t < n; t++) e[t].segment.ringOut = this;
				this.poly = null;
			}
			getGeom() {
				let e = this.events[0].point, t = [e];
				for (let n = 1, r = this.events.length - 1; n < r; n++) {
					let r = this.events[n].point, i = this.events[n + 1].point;
					M(r, e, i) !== 0 && (t.push(r), e = r);
				}
				if (t.length === 1) return null;
				let n = t[0], r = t[1];
				M(n, e, r) === 0 && t.shift(), t.push(t[0]);
				let i = this.isExteriorRing() ? 1 : -1, a = this.isExteriorRing() ? 0 : t.length - 1, o = this.isExteriorRing() ? t.length : -1, s = [];
				for (let e = a; e != o; e += i) s.push([t[e].x, t[e].y]);
				return s;
			}
			isExteriorRing() {
				if (this._isExteriorRing === void 0) {
					let e = this.enclosingRing();
					this._isExteriorRing = !e || !e.isExteriorRing();
				}
				return this._isExteriorRing;
			}
			enclosingRing() {
				return this._enclosingRing === void 0 && (this._enclosingRing = this._calcEnclosingRing()), this._enclosingRing;
			}
			_calcEnclosingRing() {
				let e = this.events[0];
				for (let t = 1, n = this.events.length; t < n; t++) {
					let n = this.events[t];
					le.compare(e, n) > 0 && (e = n);
				}
				let t = e.segment.prevInResult(), n = t ? t.prevInResult() : null;
				for (;;) {
					if (!t) return null;
					if (!n) return t.ringOut;
					if (n.ringOut !== t.ringOut) return n.ringOut.enclosingRing() === t.ringOut ? t.ringOut.enclosingRing() : t.ringOut;
					t = n.prevInResult(), n = t ? t.prevInResult() : null;
				}
			}
		}
		class ge {
			constructor(e) {
				this.exteriorRing = e, e.poly = this, this.interiorRings = [];
			}
			addInterior(e) {
				this.interiorRings.push(e), e.poly = this;
			}
			getGeom() {
				let e = [this.exteriorRing.getGeom()];
				if (e[0] === null) return null;
				for (let t = 0, n = this.interiorRings.length; t < n; t++) {
					let n = this.interiorRings[t].getGeom();
					n !== null && e.push(n);
				}
				return e;
			}
		}
		class _e {
			constructor(e) {
				this.rings = e, this.polys = this._composePolys(e);
			}
			getGeom() {
				let e = [];
				for (let t = 0, n = this.polys.length; t < n; t++) {
					let n = this.polys[t].getGeom();
					n !== null && e.push(n);
				}
				return e;
			}
			_composePolys(e) {
				let t = [];
				for (let n = 0, r = e.length; n < r; n++) {
					let r = e[n];
					if (!r.poly) {
						if (r.isExteriorRing()) t.push(new ge(r));
						else {
							let e = r.enclosingRing();
							e.poly || t.push(new ge(e)), e.poly.addInterior(r);
						}
					}
				}
				return t;
			}
		}
		class ve {
			constructor(e) {
				let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : de.compare;
				this.queue = e, this.tree = new c(t), this.segments = [];
			}
			process(e) {
				let t = e.segment, n = [];
				if (e.consumedBy) return e.isLeft ? this.queue.remove(e.otherSE) : this.tree.remove(t), n;
				let r = e.isLeft ? this.tree.add(t) : this.tree.find(t);
				if (!r) throw Error(`Unable to find segment #${t.id} [${t.leftSE.point.x}, ${t.leftSE.point.y}] -> [${t.rightSE.point.x}, ${t.rightSE.point.y}] in SweepLine tree.`);
				let i = r, a = r, o, s;
				for (; o === void 0;) i = this.tree.prev(i), i === null ? o = null : i.key.consumedBy === void 0 && (o = i.key);
				for (; s === void 0;) a = this.tree.next(a), a === null ? s = null : a.key.consumedBy === void 0 && (s = a.key);
				if (e.isLeft) {
					let r = null;
					if (o) {
						let e = o.getIntersection(t);
						if (e !== null && (t.isAnEndpoint(e) || (r = e), !o.isAnEndpoint(e))) {
							let t = this._splitSafely(o, e);
							for (let e = 0, r = t.length; e < r; e++) n.push(t[e]);
						}
					}
					let i = null;
					if (s) {
						let e = s.getIntersection(t);
						if (e !== null && (t.isAnEndpoint(e) || (i = e), !s.isAnEndpoint(e))) {
							let t = this._splitSafely(s, e);
							for (let e = 0, r = t.length; e < r; e++) n.push(t[e]);
						}
					}
					if (r !== null || i !== null) {
						let e = null;
						e = r === null ? i : i === null || le.comparePoints(r, i) <= 0 ? r : i, this.queue.remove(t.rightSE), n.push(t.rightSE);
						let a = t.split(e);
						for (let e = 0, t = a.length; e < t; e++) n.push(a[e]);
					}
					n.length > 0 ? (this.tree.remove(t), n.push(e)) : (this.segments.push(t), t.prev = o);
				} else {
					if (o && s) {
						let e = o.getIntersection(s);
						if (e !== null) {
							if (!o.isAnEndpoint(e)) {
								let t = this._splitSafely(o, e);
								for (let e = 0, r = t.length; e < r; e++) n.push(t[e]);
							}
							if (!s.isAnEndpoint(e)) {
								let t = this._splitSafely(s, e);
								for (let e = 0, r = t.length; e < r; e++) n.push(t[e]);
							}
						}
					}
					this.tree.remove(t);
				}
				return n;
			}
			_splitSafely(e, t) {
				this.tree.remove(e);
				let n = e.rightSE;
				this.queue.remove(n);
				let r = e.split(t);
				return r.push(n), e.consumedBy === void 0 && this.tree.add(e), r;
			}
		}
		let ye = typeof process < "u" && process.env.POLYGON_CLIPPING_MAX_QUEUE_SIZE || 1e6, be = typeof process < "u" && process.env.POLYGON_CLIPPING_MAX_SWEEPLINE_SEGMENTS || 1e6;
		class xe {
			run(e, t, n) {
				P.type = e, S.reset();
				let r = [new me(t, !0)];
				for (let e = 0, t = n.length; e < t; e++) r.push(new me(n[e], !1));
				if (P.numMultiPolys = r.length, P.type === "difference") {
					let e = r[0], t = 1;
					for (; t < r.length;) g(r[t].bbox, e.bbox) === null ? r.splice(t, 1) : t++;
				}
				if (P.type === "intersection") for (let e = 0, t = r.length; e < t; e++) {
					let t = r[e];
					for (let n = e + 1, i = r.length; n < i; n++) if (g(t.bbox, r[n].bbox) === null) return [];
				}
				let i = new c(le.compare);
				for (let e = 0, t = r.length; e < t; e++) {
					let t = r[e].getSweepEvents();
					for (let e = 0, n = t.length; e < n; e++) if (i.insert(t[e]), i.size > ye) throw Error("Infinite loop when putting segment endpoints in a priority queue (queue size too big).");
				}
				let a = new ve(i), o = i.size, s = i.pop();
				for (; s;) {
					let e = s.key;
					if (i.size === o) {
						let t = e.segment;
						throw Error(`Unable to pop() ${e.isLeft ? "left" : "right"} SweepEvent [${e.point.x}, ${e.point.y}] from segment #${t.id} [${t.leftSE.point.x}, ${t.leftSE.point.y}] -> [${t.rightSE.point.x}, ${t.rightSE.point.y}] from queue.`);
					}
					if (i.size > ye) throw Error("Infinite loop when passing sweep line over endpoints (queue size too big).");
					if (a.segments.length > be) throw Error("Infinite loop when passing sweep line over endpoints (too many sweep line segments).");
					let t = a.process(e);
					for (let e = 0, n = t.length; e < n; e++) {
						let n = t[e];
						n.consumedBy === void 0 && i.insert(n);
					}
					o = i.size, s = i.pop();
				}
				S.reset();
				let l = he.factory(a.segments);
				return new _e(l).getGeom();
			}
		}
		let P = new xe();
		return {
			union: function(e) {
				var t = [...arguments].slice(1);
				return P.run("union", e, t);
			},
			intersection: function(e) {
				var t = [...arguments].slice(1);
				return P.run("intersection", e, t);
			},
			xor: function(e) {
				var t = [...arguments].slice(1);
				return P.run("xor", e, t);
			},
			difference: function(e) {
				var t = [...arguments].slice(1);
				return P.run("difference", e, t);
			}
		};
	}));
})))();
//#endregion
//#region ../schema/src/worldMapChanges.ts
var Mx = G().finite(), Nx = ig([Mx, Mx]), Px = W().regex(/^#[0-9a-fA-F]{6}$/);
eg("op", [
	J({
		op: X("pin"),
		place: Z,
		at: Nx.optional(),
		from: J({
			place: Z,
			bearing: Mx,
			distance: Mx.positive()
		}).optional(),
		sea: X(!0).optional()
	}),
	J({
		op: X("label"),
		place: Z,
		text: W().min(1).max(200).optional(),
		at: Nx.optional(),
		level: Qh([
			X(1),
			X(2),
			X(3),
			X(4)
		]).optional(),
		region: X(!0).optional()
	}),
	J({
		op: X("territory"),
		place: Z,
		around: q(Z).min(1).max(50).optional(),
		center: Nx.optional(),
		radius: Mx.positive().optional(),
		name: W().min(1).max(120).optional(),
		color: Px.optional(),
		alpha: G().min(0).max(1).optional(),
		kind: Y(["country", "faction"]).optional()
	})
]);
//#endregion
//#region ../schema/src/worldMapRoute.ts
var Fx = [
	"trail",
	"road",
	"highway",
	"railway"
], Ix = G().finite(), Lx = G().min(0).max(1), Rx = ig([Lx, Lx]), zx = W().regex(/^#[0-9a-fA-F]{6}$/), Bx = {
	lands: 30,
	places: 300,
	territories: 60,
	roads: 100,
	scenery: 60
}, Vx = {
	mountain: 145,
	peak: 106,
	hill: 126,
	forest: 135,
	pine: 95,
	oak: 62,
	dunes: 120
};
J({
	name: W().min(1).max(120),
	size: ig([Ix.min(1e3).max(2e4), Ix.min(1e3).max(2e4)]).optional(),
	seed: G().int().min(0).max(2e9).optional(),
	lands: q(J({
		name: W().min(1).max(120).optional(),
		center: Rx,
		size: ig([Lx.min(.02), Lx.min(.02)]),
		shape: Y(["compact", "ragged"]).optional(),
		rotation: Ix.optional(),
		biome: W().min(1).max(40).optional()
	})).min(1).max(Bx.lands),
	places: q(J({
		place: Z,
		at: Rx.optional(),
		from: J({
			place: Z,
			bearing: Ix,
			distance: Ix.positive().max(1)
		}).optional(),
		no_label: X(!0).optional()
	})).max(Bx.places).optional(),
	territories: q(J({
		place: Z,
		around: q(Z).min(1).max(50).optional(),
		center: Rx.optional(),
		radius: Ix.positive().max(1).optional(),
		name: W().min(1).max(120).optional(),
		color: zx.optional(),
		alpha: G().min(0).max(1).optional(),
		kind: Y(["country", "faction"]).optional()
	})).max(Bx.territories).optional(),
	roads: q(J({
		kind: Y([
			...Fx,
			"river",
			"border"
		]),
		name: W().min(1).max(120).optional(),
		through: q(Z).min(2).max(20)
	})).max(Bx.roads).optional(),
	scenery: q(J({
		kind: Y(Object.keys(Vx)),
		center: Rx,
		size: ig([Lx.min(.01), Lx.min(.01)]),
		density: Y([
			"sparse",
			"normal",
			"dense"
		]).optional()
	})).max(Bx.scenery).optional()
}), Xh({
	x: G(),
	y: G()
});
//#endregion
//#region ../schema/src/workspace.ts
var Hx = J({
	schemaVersion: X(1),
	flags: og(Vg, Gy)
});
J({
	id: Z,
	name: W().min(1).max(80),
	fonts: J({
		body: W().max(200),
		name: W().max(200).optional()
	}),
	textSpeedCps: G().positive().max(500).default(40),
	fadeMs: G().int().min(0).max(5e3).default(400),
	imageFadeInMs: G().int().min(0).max(5e3).optional(),
	imageFadeOutMs: G().int().min(0).max(5e3).optional(),
	imageEnter: j_.optional(),
	imageExit: j_.optional(),
	dialogBox: J({
		anchor: Y(["bottom", "top"]).default("bottom"),
		opacity: G().min(0).max(1).default(.85),
		nameplate: K().default(!0)
	})
});
//#endregion
//#region ../schema/src/collection.ts
var Ux = J({
	id: Z,
	story: Z,
	kind: Y(["main", "side"]),
	title: W().max(120).optional(),
	unlock: Yg.optional(),
	position: J({
		x: G(),
		y: G()
	}).optional()
});
J({
	schemaVersion: X(1),
	id: Z,
	meta: J({ title: W().min(1).max(160) }),
	nodes: q(Ux),
	edges: q(J({
		from: Z,
		to: Z
	})).default([])
}), J({
	schemaVersion: X(1),
	story: Zy,
	strings: og(Ug, $y),
	assets: ab,
	characters: q(Qv).default([]),
	characterGroups: q(lx).optional(),
	places: q(gy).optional(),
	registry: Hx.optional()
}).transform((e) => ({
	...e,
	characters: ry(ey(e.characters, e.story.characters)),
	story: {
		...e.story,
		characters: []
	}
})), J({
	story: Zy,
	strings: og(Ug, $y)
});
//#endregion
//#region ../schema/src/validate.ts
function Wx(e) {
	return e.resultFlag ?? `${e.id}_result`;
}
function* Gx(e) {
	for (let t = 0; t < e.scenes.length; t++) {
		let n = e.scenes[t];
		for (let e = 0; e < n.steps.length; e++) yield {
			step: n.steps[e],
			path: `scenes[${t}].steps[${e}]`,
			sceneIndex: t
		};
	}
}
function Kx(e) {
	switch (e.type) {
		case "narration":
		case "line": return [e.text];
		case "choice": return [...e.prompt ? [e.prompt] : [], ...e.options.map((e) => e.text)];
		case "sequence": return e.skipPromptKey ? [e.skipPromptKey] : [];
		default: return [];
	}
}
function qx(e) {
	let t = [], n = [];
	e.type === "line" && t.push(e.speaker), (e.type === "line" || e.type === "narration") && e.voice && n.push(e.voice), e.type === "play-scene" && e.asset && n.push(e.asset);
	for (let r of e.stage ?? []) (r.op === "enter" || r.op === "exit" || r.op === "expr") && t.push(r.who), (r.op === "bg" || r.op === "sfx" || r.op === "show") && n.push(r.asset), r.op === "music" && r.asset && n.push(r.asset);
	return {
		who: t,
		assets: n
	};
}
function Jx(e) {
	let t = [];
	if (e.when && t.push(e.when), e.type === "fork") for (let n of e.routes) n.when && t.push(n.when);
	if (e.type === "choice") for (let n of e.options) n.when && t.push(n.when);
	return t;
}
function Yx(e) {
	let t = [];
	if (e.type === "set") for (let n of e.set) t.push(n.flag);
	if (e.type === "choice") for (let n of e.options) for (let e of n.set ?? []) t.push(e.flag);
	return e.type === "event" && t.push(Wx(e)), t;
}
var Xx = (e) => [...new Set(e)].sort();
function Zx(e) {
	let t = /* @__PURE__ */ new Set();
	for (let n of e.scenes) n.when && Zg(n.when, t);
	let n = [];
	for (let { step: r } of Gx(e)) {
		for (let e of Jx(r)) Zg(e, t);
		r.type === "event" && n.push(r);
	}
	return n.filter((e) => e.outcomes.length > 1 && t.has(Wx(e))).map((e) => e.id);
}
function Qx(e) {
	let t = new Set(Object.keys(e.flags)), n = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Set();
	for (let { step: t } of Gx(e)) t.type === "event" && (o.add(t.name), t.resultFlag || n.add(Wx(t)));
	let l = (e) => !t.has(e) && !n.has(e);
	for (let t of e.scenes) if (t.when) for (let e of Zg(t.when)) l(e) && r.add(e);
	for (let { step: t } of Gx(e)) {
		for (let e of Jx(t)) for (let t of Zg(e)) l(t) && r.add(t);
		for (let e of Yx(t)) l(e) && i.add(e);
		t.type === "end" && t.exit !== "done" && a.add(t.exit);
		let e = qx(t);
		e.who.forEach((e) => s.add(e)), e.assets.forEach((e) => c.add(e));
	}
	for (let t of Object.values(e.sequences)) for (let e of t.items) "src" in e && e.src && c.add(e.src);
	for (let t of e.scenes) t.meta.backgroundAsset && c.add(t.meta.backgroundAsset);
	return {
		exits: Xx(a),
		reads: Xx(r),
		sets: Xx(i),
		hostEvents: Xx(o),
		characters: Xx(s),
		assets: Xx(c)
	};
}
var $x = /* @__PURE__ */ new Set([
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
function eS(e, t = {}) {
	let n = [], r = (e, t, r, i) => n.push({
		level: e,
		code: t,
		message: r,
		path: i
	}), i = (e, t, n) => r("error", e, t, n), a = (e, t, n) => r("warning", e, t, n), o = /* @__PURE__ */ new Set();
	e.scenes.forEach((e, t) => {
		o.has(e.id) && i("duplicate-id", `Scene id "${e.id}" is used more than once.`, `scenes[${t}]`), o.add(e.id);
	});
	let s = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Set();
	for (let { step: t, path: n } of Gx(e)) s.has(t.id) && i("duplicate-id", `Step id "${t.id}" is used more than once.`, n), s.add(t.id), t.type === "mark" && c.add(t.id);
	e.scenes.forEach((e, t) => {
		let n = /* @__PURE__ */ new Set();
		e.steps.forEach((e, r) => {
			if (e.type !== "mark") return;
			let i = e.label.trim().toLowerCase();
			i && n.has(i) && a("duplicate-mark-label", `Two loop points in this scene are called "${e.label}".`, `scenes[${t}].steps[${r}]`), n.add(i);
		});
	}), e.scenes.forEach((e, t) => {
		let n = /* @__PURE__ */ new Map();
		e.steps.forEach((e, r) => {
			if (e.type === "fork") for (let a of e.routes) n.has(a.id) ? i("duplicate-id", `Route id "${a.id}" is used more than once in the scene.`, `scenes[${t}].steps[${r}]`) : n.set(a.id, r);
		}), e.steps.forEach((e, r) => {
			if (!e.inRoute) return;
			let a = n.get(e.inRoute), o = `scenes[${t}].steps[${r}]`;
			a === void 0 ? i("unknown-route", `Step "${e.id}" is in route "${e.inRoute}", which no fork has.`, o) : a >= r && i("route-before-fork", `Step "${e.id}" comes before the fork of its route.`, o);
		});
	});
	let l = new Set(Object.keys(e.flags)), u = /* @__PURE__ */ new Set();
	for (let { step: t } of Gx(e)) t.type === "event" && !t.resultFlag && u.add(Wx(t));
	let d = new Set(Object.keys(t.registry?.flags ?? {})), f = /* @__PURE__ */ new Set([...e.contract.reads, ...e.contract.sets]), p = (e) => l.has(e) || u.has(e) || d.has(e) || f.has(e);
	for (let e of l) d.has(e) && i("flag-shadows-shared", `Local flag "${e}" has the same name as a shared flag in the workspace.`, `flags.${e}`);
	let m = t.characters || e.characters.length > 0 ? new Map(ry(ey(t.characters ?? [], e.characters)).map((e) => [e.id, e])) : void 0, h = /* @__PURE__ */ new Set(), g = /* @__PURE__ */ new Set(), _ = (t, n, r) => {
		p(t) ? d.has(t) && !l.has(t) && !u.has(t) && ((n === "read" ? e.contract.reads : e.contract.sets).includes(t) || a(n === "read" ? "contract-reads-missing" : "contract-sets-missing", `Shared flag "${t}" is ${n === "read" ? "read" : "set"} but not listed in the contract.`, r)) : i("unknown-flag", `Flag "${t}" is not declared in the story, the workspace registry or the contract.`, r);
	};
	for (let t of [e.meta.titleKey, e.meta.summaryKey]) t && g.add(t);
	for (let t of e.scenes) for (let e of [t.meta.displayTitle, t.meta.displaySubtitle]) e && g.add(e);
	let v = /* @__PURE__ */ new Set(["done", ...e.contract.exits]), y = /* @__PURE__ */ new Map(), b = /* @__PURE__ */ new Set();
	for (let { step: t, path: n } of Gx(e)) t.type === "sequence" && t.hold && y.set(t.id, n), t.type === "hold-end" && (y.has(t.start) ? b.add(t.start) : a("hold-end-without-start", `This end step has no held sequence before it (step "${t.start}").`, `${n}.start`));
	for (let [e, t] of y) b.has(e) || a("hold-never-ends", "This held sequence is never ended, so it stays to the end.", t);
	let x = /* @__PURE__ */ new Map();
	for (let { step: t } of Gx(e)) x.set(t.id, t.hidden === !0);
	for (let { step: t, path: n } of Gx(e)) t.type === "hold-end" && y.has(t.start) && x.get(t.start) !== (t.hidden === !0) && a("hold-half-hidden", "A held sequence and its end step must both be hidden or both shown.", n);
	for (let [t, n] of e.scenes.entries()) {
		let e = [];
		for (let [r, i] of n.steps.entries()) {
			let n = `scenes[${t}].steps[${r}]`;
			if (i.type === "autoplay-start" && e.push(i), i.type === "autoplay-end") {
				let t = e.at(-1);
				!t || t.id !== i.start ? a("autoplay-unpaired", "Autoplay end must follow its matching start in the same scene, without crossing another block.", n) : (e.pop(), !!t.hidden != !!i.hidden && a("autoplay-half-hidden", "Autoplay start and end must be hidden or shown together.", n), t.inRoute !== i.inRoute && a("autoplay-route", "Autoplay start and end must belong to the same route.", n));
			}
		}
		for (let r of e) a("autoplay-never-ends", "Autoplay start needs a matching end in this scene.", `scenes[${t}].steps[${n.steps.indexOf(r)}]`);
	}
	let S = [...Gx(e)].filter(({ step: e }) => e.hidden === !0 && (e.stage ?? []).some((e) => $x.has(e.op)));
	S.length > 0 && a("hidden-sets-stage", S.length === 1 ? "A hidden step sets up the stage, so the steps after it see a different stage." : `${S.length} hidden steps set up the stage, so the steps after them see a different stage.`, S[0].path);
	let C = null, w = "";
	for (let { step: t, path: n } of Gx(e)) {
		if (w = n, t.type === "transition" && !t.when) {
			let e = t.mode ?? "through";
			e === "out" ? C = n : (e === "in" && C === null && a("fade-in-without-out", "This fade in has no fade out before it, so it does nothing.", n), C = null);
		}
		t.type === "end" && C !== null && (a("ends-faded-out", "The story ends while the screen is still faded out.", n), C = null);
	}
	C !== null && a("ends-faded-out", "The story ends while the screen is still faded out.", w);
	let T = new Set(e.scenes.filter((e) => e.trigger).map((e) => e.id));
	e.scenes.forEach((e, t) => {
		if (!e.trigger) return;
		let n = new Set(e.steps.filter((e) => e.type === "mark").map((e) => e.id));
		e.steps.forEach((e, r) => {
			let a = `scenes[${t}].steps[${r}]`;
			e.type === "end" && i("end-in-triggered", "A scene the game starts has no Ending: it ends when it runs out of steps, or at a Leave scene step.", a), e.type === "event" && i("event-in-triggered", "A scene the game starts cannot hand over to the game: it has no game events.", a), e.type === "goto" && (e.scene !== void 0 || e.mark !== void 0 && !n.has(e.mark)) && i("goto-out-of-triggered", "A Go to step in a scene the game starts can only go to a loop point of the same scene.", a);
		});
	}), e.scenes.forEach((e, t) => {
		if (e.trigger && e.after && i("triggered-after", "A scene the game starts has no \"after\": it ends when it runs out of steps.", `scenes[${t}].after`), e.after && "scene" in e.after && T.has(e.after.scene) && i("into-triggered", `The scene "${e.after.scene}" is started by the game, so no scene can continue with it.`, `scenes[${t}].after`), e.after && "scene" in e.after && !o.has(e.after.scene) && a("unknown-scene", `The scene "${e.after.scene}" that this scene continues with does not exist.`, `scenes[${t}].after`), e.when) {
			for (let n of Zg(e.when)) _(n, "read", `scenes[${t}].when`);
			Qg(e.when) && a("completed-in-story", "\"completed\" conditions only work in collections, not inside a story.", `scenes[${t}].when`);
		}
	});
	let E = /* @__PURE__ */ new Map();
	for (let { step: t, path: n } of Gx(e)) t.type === "event" && E.set(Wx(t), {
		outcomes: t.outcomes,
		path: n
	});
	let ee = /* @__PURE__ */ new Set(), te = (e, t) => {
		if ("flag" in e) {
			let n = E.get(e.flag);
			if (!n) return;
			ee.add(e.flag);
			let r = "is" in e ? e.is : "isNot" in e ? e.isNot : void 0;
			typeof r == "string" && !n.outcomes.includes(r) && a("unknown-outcome", `"${e.flag}" is never "${r}": the event reports ${n.outcomes.map((e) => `"${e}"`).join(", ")}.`, t);
		} else "and" in e ? e.and.forEach((e) => te(e, t)) : "or" in e ? e.or.forEach((e) => te(e, t)) : "not" in e && te(e.not, t);
	};
	e.scenes.forEach((e, t) => {
		e.when && te(e.when, `scenes[${t}].when`);
	});
	for (let { step: t, path: n } of Gx(e)) for (let e of Jx(t)) te(e, `${n}.when`);
	for (let [e, { outcomes: t, path: n }] of E) t.length > 1 && !ee.has(e) && a("event-result-unused", "Nothing in the story reads the result of this event, so every outcome plays the same.", n);
	for (let { step: n, path: r } of Gx(e)) {
		n.type === "goto" && (n.scene !== void 0 && n.mark !== void 0 ? i("goto-target", "A Go to step has a scene or a loop point, not both.", r) : n.scene === void 0 && n.mark === void 0 ? a("goto-target", "This Go to step has nowhere to go.", r) : n.scene !== void 0 && !o.has(n.scene) ? a("unknown-scene", `The scene "${n.scene}" this step goes to does not exist.`, r) : n.scene !== void 0 && T.has(n.scene) ? i("into-triggered", `The scene "${n.scene}" is started by the game, so a Go to step cannot go to it.`, r) : n.mark !== void 0 && !c.has(n.mark) && a("unknown-mark", "The loop point this step goes back to does not exist.", r)), n.type === "leave" && n.from === "fork" && !n.inRoute && a("leave-fork-outside", "Leave fork does nothing outside a fork route.", r);
		for (let e of Jx(n)) {
			for (let t of Zg(e)) _(t, "read", `${r}.when`);
			Qg(e) && a("completed-in-story", "\"completed\" conditions only work in collections, not inside a story.", `${r}.when`);
		}
		for (let e of Yx(n)) _(e, "set", r);
		if (n.type === "sequence" && (h.add(n.ref), n.ref in e.sequences || i("unknown-sequence", `Sequence "${n.ref}" is not defined.`, `${r}.ref`)), n.type === "play-scene" && !n.asset && a("no-scene", "This step has no scene to play.", `${r}.asset`), n.type === "event" && (n.outcomes.includes(n.default) || i("bad-default-outcome", `Default outcome "${n.default}" is not one of the outcomes.`, `${r}.default`), new Set(n.outcomes).size !== n.outcomes.length && i("duplicate-outcome", "Outcomes must be unique.", `${r}.outcomes`)), n.type === "choice") {
			let e = /* @__PURE__ */ new Set();
			n.options.forEach((t, n) => {
				e.has(t.id) && i("duplicate-id", `Option id "${t.id}" is used more than once.`, `${r}.options[${n}]`), e.add(t.id);
			});
		}
		n.type === "end" && !v.has(n.exit) && i("unknown-exit", `Exit "${n.exit}" is not "done" or listed in the contract.`, `${r}.exit`);
		for (let e of Kx(n)) g.add(e), t.strings && !(e in t.strings.entries) && i("missing-string", `String "${e}" is missing from the ${t.strings.lang} table.`, r);
		let s = qx(n);
		if (m && !n.hidden) {
			for (let e of s.who) m.has(e) || i("unknown-character", `Character "${e}" is neither in the workspace nor in the story.`, r);
			let e = [];
			n.type === "line" && e.push([n.speaker, n.expr]);
			for (let t of n.stage ?? []) (t.op === "enter" || t.op === "expr") && e.push([t.who, t.expr]);
			let t = [];
			n.type === "line" && (n.portrait?.picture === "temporary" || n.portrait?.picture === "stage") && t.push([n.speaker, n.expr]);
			for (let e of n.stage ?? []) e.op === "enter" && t.push([e.who, e.expr]);
			for (let [e, n] of t) {
				let t = m.get(e);
				t && !ly(t, n) && a("no-stage-picture", `Character "${e}" has no stage picture${n ? ` for "${n}"` : ""}, so a placeholder is drawn.`, r);
			}
			for (let [t, n] of e) {
				let e = m.get(t), i = e ? iy(e) : [];
				e && n && i.length > 0 && !i.includes(n) && a("unknown-expression", `Character "${t}" has no expression "${n}".`, r);
			}
		}
		if (t.assets && !n.hidden) for (let e of s.assets) e in t.assets.assets || a("unresolved-asset", `Asset "${e}" is not in the asset manifest (placeholder).`, r);
	}
	t.assets && e.scenes.forEach((e, n) => {
		let r = e.meta.backgroundAsset;
		r && !(r in t.assets.assets) && a("unresolved-asset", `Asset "${r}" is not in the asset manifest (placeholder).`, `scenes[${n}].meta.backgroundAsset`);
	});
	for (let [n, r] of Object.entries(e.sequences)) h.has(n) || a("unused-sequence", `Sequence "${n}" is never played.`, `sequences.${n}`), r.items.forEach((e, r) => {
		let o = `sequences.${n}.items[${r}]`;
		if (e.type === "text" && (g.add(e.textKey), t.strings && !(e.textKey in t.strings.entries) && i("missing-string", `String "${e.textKey}" is missing from the ${t.strings.lang} table.`, o)), (e.type === "image" || e.type === "text" || e.type === "video" || e.type === "animation" || e.type === "color") && e.endTime !== void 0 && e.endTime <= e.startTime && i("bad-timing", "endTime must be after startTime.", o), "animation" in e && e.animation) {
			let t = "endTime" in e && e.endTime !== void 0 ? e.endTime - e.startTime : void 0;
			for (let [n, r] of Object.entries(e.animation)) {
				let e = r.map((e) => e.t);
				e.every((t, n) => n === 0 || t > e[n - 1]) || i("bad-keyframes", `Keyframes of "${n}" must be in time order, one per time.`, `${o}.animation.${n}`), t !== void 0 && e.some((e) => e > t) && a("keyframe-after-end", `A keyframe of "${n}" is after the item ends and is never reached.`, `${o}.animation.${n}`);
			}
		}
		"src" in e && e.src === "" && a("placeholder-asset", "Item has no asset linked yet.", o), "src" in e && e.src && t.assets && !(e.src in t.assets.assets) && a("unresolved-asset", `Asset "${e.src}" is not in the asset manifest (placeholder).`, o);
	});
	if (t.strings) for (let e of Object.keys(t.strings.entries)) g.has(e) || a("unused-string", `String "${e}" is not used by any step.`, `strings.${e}`);
	let D = Qx(e), ne = (e, t) => t.filter((t) => !e.includes(t));
	for (let [t, n] of [["hostEvents", "contract-host-events-missing"], ["characters", "contract-characters-missing"]]) {
		let r = ne(e.contract[t], D[t]);
		r.length && a(n, `Contract.${t} is missing: ${r.join(", ")}.`, `contract.${t}`);
	}
	return n;
}
var tS = (e) => e.some((e) => e.level === "error");
//#endregion
//#region ../schema/src/sceneReset.ts
function nS(e, t) {
	let n = e.meta.reset, r = t?.sceneReset;
	return {
		people: n?.people ?? r?.people ?? !1,
		world: n?.world ?? r?.world ?? !1,
		music: n?.music ?? r?.music ?? !1
	};
}
function rS(e) {
	return [
		...e.people ? [{
			op: "clear",
			what: "all",
			when: "before"
		}] : [],
		...e.world ? [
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
		...e.music ? [{
			op: "music",
			asset: null
		}] : []
	];
}
//#endregion
//#region ../schema/src/sceneDoc.ts
var iS = "vortex-scene", aS = Y([
	"visual",
	"audio",
	"camera",
	"event"
]), oS = J({
	id: Z,
	name: W().max(80),
	kind: aS,
	muted: X(!0).optional(),
	locked: X(!0).optional(),
	hidden: X(!0).optional()
}), sS = Y([
	"once",
	"loop",
	"hold",
	"fit"
]), cS = Y([
	"linear",
	"smooth",
	"slow",
	"fast"
]), lS = {
	fadeInMs: qg.optional(),
	fadeOutMs: qg.optional(),
	fadeCurve: cS.optional()
}, uS = [
	"down",
	"up",
	"left",
	"right"
];
Y(uS);
var dS = Y([...uS, "zoom"]), fS = {
	slideIn: dS.optional(),
	slideOut: dS.optional(),
	slideDistance: G().min(.01).max(1).optional(),
	inFade: X(!1).optional(),
	outFade: X(!1).optional()
}, pS = qg, mS = {
	id: Z,
	track: Z,
	start: pS,
	length: G().int().min(0).max(6e5),
	label: W().max(120).optional(),
	disabled: X(!0).optional()
}, hS = pS.optional(), gS = G().min(.1).max(4).optional(), _S = (e, t) => q(J({
	t: pS,
	value: G().min(e).max(t),
	ease: mb.optional()
})).max(200), vS = J({
	x: _S(-5, 5).optional(),
	y: _S(-5, 5).optional(),
	scale: _S(0, 8).optional(),
	rotation: _S(-3600, 3600).optional(),
	opacity: _S(0, 1).optional(),
	animated: K().optional(),
	rest: J({
		x: G().min(-5).max(5).optional(),
		y: G().min(-5).max(5).optional(),
		scale: G().min(0).max(8).optional(),
		rotation: G().min(-3600).max(3600).optional(),
		opacity: G().min(0).max(1).optional()
	}).optional()
}), yS = J({
	size: G().min(.3).max(6).optional(),
	color: Kg.optional(),
	bold: K().optional(),
	caps: X(!0).optional(),
	tracking: G().min(0).max(1).optional(),
	lineHeight: G().min(.8).max(3).optional(),
	before: G().min(0).max(10).optional(),
	after: G().min(0).max(10).optional()
}), bS = J({
	heading: yS.optional(),
	sub: yS.optional(),
	text: yS.optional(),
	role: yS.optional(),
	columns: G().min(0).max(10).optional(),
	gap: G().min(0).max(20).optional(),
	fade: G().min(0).max(50).optional(),
	leadMs: G().int().min(0).max(6e4).optional(),
	trailMs: G().int().min(0).max(6e4).optional()
}), xS = J({
	style: Y(["typewriter", "fade"]),
	unit: Y([
		"letter",
		"word",
		"line"
	]).optional(),
	ms: G().int().min(100).max(6e4).optional()
}), SS = Xh({
	side: Y([
		"left",
		"right",
		"top",
		"bottom"
	]).optional(),
	at: G().min(0).max(1).optional(),
	length: G().min(.1).max(4).optional(),
	tip: Y([
		"center",
		"start",
		"end",
		"free"
	]).optional(),
	skew: G().min(-8).max(8).optional(),
	style: Y(["filled", "outline"]).optional(),
	maxLength: G().min(.1).max(4).optional(),
	width: G().min(.1).max(4).optional(),
	aim: X(!0).optional()
}), CS = J({
	fill: Kg.optional(),
	opacity: G().min(0).max(1).optional(),
	radius: G().min(0).max(4).optional(),
	padding: G().min(0).max(4).optional(),
	border: Kg.optional(),
	borderWidth: G().min(.02).max(.5).optional(),
	borderStyle: Y([
		"solid",
		"dashed",
		"dotted"
	]).optional(),
	tail: SS.optional(),
	avatar: J({
		image: Bg,
		crop: Kv.optional(),
		side: Y(["left", "right"]).optional(),
		size: G().min(1).max(16).optional()
	}).optional(),
	nameColor: Kg.optional(),
	nameStyle: Y(["tab", "inline"]).optional(),
	nameFont: Y([
		"serif",
		"sans",
		"mono"
	]).optional(),
	nameCase: Y([
		"upper",
		"lower",
		"title"
	]).optional(),
	nameSize: G().min(.4).max(2).optional(),
	image: Bg.optional(),
	slice: G().int().min(1).max(512).optional()
}), wS = eg("type", [
	J({
		...mS,
		type: X("animation"),
		...lS,
		...fS,
		src: Bg,
		clip: Z.optional(),
		state: Z.optional(),
		range: Z.optional(),
		params: og(Z, G()).optional(),
		trimIn: hS,
		loop: sS.optional(),
		speed: gS,
		transform: vS.optional()
	}),
	J({
		...mS,
		type: X("image"),
		...lS,
		...fS,
		src: Bg,
		cell: G().int().min(0).max(4095).optional(),
		transform: vS.optional()
	}),
	J({
		...mS,
		type: X("video"),
		...lS,
		...fS,
		src: Bg,
		volume: Jg.optional(),
		muted: X(!0).optional(),
		trimIn: hS,
		loop: sS.optional(),
		speed: gS,
		transform: vS.optional()
	}),
	J({
		...mS,
		type: X("sound"),
		src: Bg,
		trimIn: hS,
		volume: Jg.optional(),
		pan: G().min(-1).max(1).optional(),
		...lS
	}),
	J({
		...mS,
		type: X("music"),
		src: Bg,
		trimIn: hS,
		volume: Jg.optional(),
		duck: X(!1).optional(),
		duckLevel: Jg.optional(),
		...lS
	}),
	J({
		...mS,
		type: X("text"),
		...lS,
		...fS,
		key: Z,
		follow: Z.optional(),
		credits: bS.optional(),
		reveal: xS.optional(),
		width: G().min(.05).max(1).optional(),
		size: G().min(.5).max(60).optional(),
		font: Y([
			"serif",
			"sans",
			"mono"
		]).optional(),
		bold: X(!0).optional(),
		italic: X(!0).optional(),
		align: Y([
			"left",
			"center",
			"right"
		]).optional(),
		color: Kg.optional(),
		shadow: Qh([X(!1), J({
			color: Kg.optional(),
			opacity: G().min(0).max(1).optional(),
			blur: G().min(0).max(2).optional(),
			x: G().min(-1).max(1).optional(),
			y: G().min(-1).max(1).optional()
		})]).optional(),
		outline: J({
			color: Kg.optional(),
			width: G().min(.01).max(.5).optional()
		}).optional(),
		lineHeight: G().min(.8).max(3).optional(),
		tracking: G().min(-.1).max(1).optional(),
		casing: Y([
			"upper",
			"lower",
			"title"
		]).optional(),
		underline: X(!0).optional(),
		strike: X(!0).optional(),
		panel: CS.optional(),
		nameKey: Z.optional(),
		transform: vS.optional()
	}),
	J({
		...mS,
		type: X("camera"),
		x: _S(-5, 5).optional(),
		y: _S(-5, 5).optional(),
		zoom: _S(.1, 10).optional()
	}),
	J({
		...mS,
		type: X("event"),
		name: Z,
		payload: og(W(), Pg()).optional()
	})
]), TS = {
	animation: "visual",
	image: "visual",
	video: "visual",
	text: "visual",
	sound: "audio",
	music: "audio",
	camera: "camera",
	event: "event"
}, ES = J({
	name: Z,
	start: pS,
	end: pS
}).refine((e) => e.end > e.start, { message: "A section ends after it starts" }), DS = J({
	axis: Y(["x", "y"]),
	at: G().min(-16384).max(16384)
}), OS = J({
	format: X(iS),
	version: X(1),
	size: J({
		w: G().int().min(16).max(8192),
		h: G().int().min(16).max(8192)
	}),
	fps: G().int().min(1).max(120).default(30),
	tracks: q(oS).max(64),
	items: q(wS).max(2e3),
	sections: q(ES).max(100).optional(),
	languages: q(W().min(2).max(16)).min(1).max(32).optional(),
	texts: og(Z, og(W(), W().max(8e3))).optional(),
	guides: q(DS).max(200).optional(),
	markers: q(J({
		t: pS,
		name: W().trim().min(1).max(64)
	})).max(200).optional()
}).superRefine((e, t) => {
	let n = new Map(e.tracks.map((e) => [e.id, e]));
	n.size !== e.tracks.length && t.addIssue({
		code: "custom",
		message: "Track ids must be unique",
		path: ["tracks"]
	});
	let r = /* @__PURE__ */ new Set();
	e.items.forEach((e, i) => {
		r.has(e.id) && t.addIssue({
			code: "custom",
			message: "Item ids must be unique",
			path: [
				"items",
				i,
				"id"
			]
		}), r.add(e.id);
		let a = n.get(e.track);
		a ? a.kind !== TS[e.type] && t.addIssue({
			code: "custom",
			message: `A ${e.type} item belongs on a ${TS[e.type]} track`,
			path: [
				"items",
				i,
				"track"
			]
		}) : t.addIssue({
			code: "custom",
			message: "Item is on an unknown track",
			path: [
				"items",
				i,
				"track"
			]
		});
	});
});
function kS(e) {
	let t = 0;
	for (let n of e.items) t = Math.max(t, n.start + n.length);
	return t;
}
function AS(e, t) {
	let n = null;
	for (let r of e.items) r.type !== "event" || r.disabled || r.name !== t || (n === null || r.start < n) && (n = r.start);
	return n;
}
//#endregion
//#region ../schema/src/sceneEdit.ts
var jS = (e) => e.languages ?? ["en"], MS = "vortex-timeline", NS = Y(["storyline", "character"]), PS = Y([
	"story",
	"character",
	"world"
]), FS = Y([
	"span",
	"beat",
	"milestone"
]), IS = Y([
	"text",
	"characters",
	"places"
]), LS = Y([
	"after",
	"before",
	"at"
]), RS = W().regex(/^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/), zS = J({
	targetId: Z,
	relation: LS,
	offset: G().finite().min(0).optional()
}), BS = J({
	id: Z,
	name: W().max(120),
	subtitle: W().max(80).optional(),
	color: Kg.optional(),
	kind: NS.optional(),
	group: PS.optional(),
	characterId: Z.optional(),
	useCharacterName: K().optional(),
	language: Ug.optional(),
	hidden: K().optional(),
	locked: K().optional(),
	translations: og(Ug, W().max(120)).optional()
}), VS = J({
	title: W().max(200).optional(),
	note: W().max(5e4).optional(),
	sourceHash: W().max(64).optional()
}), HS = J({
	fromId: Z,
	toId: Z,
	width: G().finite().positive().max(1e4).optional(),
	label: W().max(120).optional(),
	color: Kg.optional(),
	size: G().finite().positive().optional(),
	language: Ug.optional()
}), US = J({
	id: Z,
	kind: FS,
	title: W().max(200),
	note: W().max(5e4).optional(),
	language: Ug.optional(),
	laneId: Z.optional(),
	order: G().finite().optional(),
	row: G().int().min(0).max(50).optional(),
	start: G().finite().min(0).optional(),
	year: W().max(40).optional(),
	storyId: RS.optional(),
	linkedTimelineId: RS.optional(),
	subTimeline: Ag(() => WS).optional(),
	characterIds: q(Z).max(64).optional(),
	placeId: Z.optional(),
	placeIds: q(Z).max(64).optional(),
	display: IS.optional(),
	image: J({
		src: zg,
		focus: k_.optional()
	}).optional(),
	anchor: zS.optional(),
	endAnchor: zS.optional(),
	duration: G().finite().positive().optional(),
	fuzzy: X(!0).optional(),
	color: Kg.optional(),
	locked: K().optional(),
	translations: og(Ug, VS).optional()
}), WS = J({
	format: X(MS),
	version: X(1),
	groups: q(PS).max(3).optional(),
	lanes: q(BS).max(200),
	items: q(US).max(5e3),
	gaps: q(HS).max(2e3).optional()
}), GS = (e) => e === "zh" ? "zh-Hans" : e, KS = (e) => /^zh(?:[-_]hans(?:[-_][a-z0-9]{2,8})*)?$/i.test(e.trim()) ? "zh" : e.trim(), qS = (e, t) => GS(KS(e)) === GS(KS(t)), JS = (e) => `vns.lang.${e}`;
function YS(e) {
	let t = e.toLowerCase();
	return t === "zh" || /^zh-(cn|sg|hans)/.test(t) ? "zh-Hans" : t.startsWith("zh") ? "zh-Hant" : t.split("-")[0] ?? t;
}
function XS(e, t, n) {
	let r = [.../* @__PURE__ */ new Set([e.source, ...e.available])], i = (e) => r.find((t) => qS(t, e));
	if (t) {
		let e = i(t);
		if (e) return e;
	}
	for (let e of n) {
		let t = i(YS(e));
		if (t) return t;
	}
	return e.source;
}
function ZS(e) {
	let t = GS(e);
	if (t === "zh-Hans") return "zh";
	if (t.split("-")[0] === "en") return "en";
}
function QS(e) {
	return /^zh(-(hans|cn|sg))?$/i.test(e) ? "中文" : new Intl.DisplayNames([e], { type: "language" }).of(e) ?? e;
}
function $S(e) {
	return /\p{Script=Latin}/u.test(QS(e)) ? e.split("-")[0].toUpperCase() : QS(e);
}
function eC(e) {
	let t = $S(e);
	return /\p{Script=Latin}/u.test(t) ? t : Array.from(t)[0] ?? t;
}
//#endregion
//#region ../../apps/studio/app/composables/usePlayerI18n.ts
var tC = Symbol("playerLang"), nC = Symbol("playerWords");
function rC(e) {
	let t = Ln(nC, null);
	if (t) {
		let n = e ?? Ln(tC, null);
		return {
			t: (e, r = {}) => t.t(e, r, n?.value),
			ready: t.ready,
			locale: /* @__PURE__ */ F(n?.value ?? "en")
		};
	}
	let n = useI18n(), r = e ?? Ln(tC, null), { $i18n: i } = useNuxtApp(), a = V(() => r ? ZS(r.value) : void 0), o = /* @__PURE__ */ F(0);
	Vn(a, async (e) => {
		e && e !== n.locale.value && (await i.loadLocaleMessages(e), o.value++);
	}, { immediate: !0 });
	let s = V(() => {
		o.value;
		let e = a.value;
		return !e || e === n.locale.value || n.availableLocales.includes(e);
	});
	function c(e, t = {}) {
		if (o.value, !s.value) return "";
		let r = a.value;
		return r ? n.t(e, t, { locale: r }) : n.t(e, t);
	}
	return {
		t: c,
		ready: s,
		locale: n.locale
	};
}
//#endregion
//#region ../../apps/studio/app/components/player/Flags.vue?vue&type=script&setup=true&lang.ts
var iC = { class: "text-muted" }, aC = { class: "text-highlighted" }, oC = /* @__PURE__ */ cr({
	__name: "Flags",
	props: /*@__PURE__*/ Xr({ flags: { type: Object } }, {
		open: {
			type: Boolean,
			required: !0
		},
		openModifiers: {}
	}),
	emits: ["update:open"],
	setup(e) {
		let t = gi(e, "open"), n = dr("bodyRoot");
		Fs(n, () => {
			t.value = !1;
		});
		let { t: r } = rC();
		return (i, a) => {
			let o = Os;
			return L(), ga(o, {
				open: t.value,
				"onUpdate:open": a[0] ||= (e) => t.value = e,
				title: I(r)("player.flags"),
				description: I(r)("player.flagsHint")
			}, {
				body: Pn(() => [z("dl", {
					ref_key: "bodyRoot",
					ref: n,
					class: "grid grid-cols-[auto_1fr] gap-x-6 gap-y-1 font-mono text-sm"
				}, [(L(!0), R(oa, null, zr(e.flags, (e, t) => (L(), R(oa, { key: t }, [z("dt", iC, P(t), 1), z("dd", aC, P(String(e)), 1)], 64))), 128))], 512)]),
				_: 1
			}, 8, [
				"open",
				"title",
				"description"
			]);
		};
	}
}), sC = {
	check: "<path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\" d=\"M20 6L9 17l-5-5\"/>",
	clapperboard: "<path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\" d=\"m12.296 3.464l3.02 3.956M20.2 6L3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3zM3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zm3.18-5.724l3.1 3.899\"/>",
	"copy-plus": "<g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\"><path d=\"M15 12v6m-3-3h6\"/><rect width=\"14\" height=\"14\" x=\"8\" y=\"8\" rx=\"2\" ry=\"2\"/><path d=\"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2\"/></g>",
	flag: "<path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\" d=\"M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528\"/>",
	"git-branch": "<g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\"><path d=\"M15 6a9 9 0 0 0-9 9V3\"/><circle cx=\"18\" cy=\"6\" r=\"3\"/><circle cx=\"6\" cy=\"18\" r=\"3\"/></g>",
	house: "<g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\"><path d=\"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8\"/><path d=\"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\"/></g>",
	image: "<g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\"><rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" ry=\"2\"/><circle cx=\"9\" cy=\"9\" r=\"2\"/><path d=\"m21 15l-3.086-3.086a2 2 0 0 0-2.828 0L6 21\"/></g>",
	maximize: "<path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\" d=\"M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3M3 16v3a2 2 0 0 0 2 2h3m8 0h3a2 2 0 0 0 2-2v-3\"/>",
	"message-circle": "<path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\" d=\"M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092a10 10 0 1 0-4.777-4.719\"/>",
	minimize: "<path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\" d=\"M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3M3 16h3a2 2 0 0 1 2 2v3m8 0v-3a2 2 0 0 1 2-2h3\"/>",
	pause: "<g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\"><rect width=\"5\" height=\"18\" x=\"14\" y=\"3\" rx=\"1\"/><rect width=\"5\" height=\"18\" x=\"5\" y=\"3\" rx=\"1\"/></g>",
	play: "<path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\" d=\"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z\"/>",
	save: "<g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\"><path d=\"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z\"/><path d=\"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7M7 3v4a1 1 0 0 0 1 1h7\"/></g>",
	"scroll-text": "<g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\"><path d=\"M15 12h-5m5-4h-5m9 9V5a2 2 0 0 0-2-2H4\"/><path d=\"M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3\"/></g>",
	"volume-2": "<path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\" d=\"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298zM16 9a5 5 0 0 1 0 6m3.364 3.364a9 9 0 0 0 0-12.728\"/>",
	"volume-x": "<path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\" d=\"M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298zm5.5 9.798l5-5m-5 0l5 5\"/>"
}, cC = ["viewBox", "innerHTML"], lC = /* @__PURE__ */ cr({
	__name: "UIcon",
	props: { name: { type: String } },
	setup(e) {
		let t = e, n = V(() => sC[t.name.replace(/^i-lucide-/, "")] ?? "");
		return (e, t) => (L(), R("svg", {
			class: "vn-ui-icon",
			viewBox: `0 0 ${I(24)} ${I(24)}`,
			width: "1em",
			height: "1em",
			"aria-hidden": "true",
			innerHTML: n.value
		}, null, 8, cC));
	}
}), uC = [
	"data-variant",
	"data-color",
	"data-size",
	"data-icon-only"
], dC = /* @__PURE__ */ cr({
	__name: "UButton",
	props: {
		icon: { type: String },
		label: { type: String },
		color: { type: String },
		variant: { type: String },
		size: { type: String },
		square: { type: Boolean }
	},
	setup(e) {
		let t = Kr();
		return (n, r) => {
			let i = lC;
			return L(), R("button", {
				type: "button",
				class: "vn-ui-button",
				"data-variant": e.variant,
				"data-color": e.color,
				"data-size": e.size,
				"data-icon-only": e.icon && !e.label && !I(t).default ? "" : void 0
			}, [e.icon ? (L(), ga(i, {
				key: 0,
				name: e.icon
			}, null, 8, ["name"])) : B("", !0), Br(n.$slots, "default", {}, () => [Ta(P(e.label), 1)])], 8, uC);
		};
	}
});
//#endregion
//#region ../engine/src/conditions.ts
function fC(e, t) {
	if ("flag" in e) {
		let n = t.getFlag(e.flag);
		return "is" in e ? n !== void 0 && n === e.is : "isNot" in e ? n === void 0 || n !== e.isNot : typeof n == "number" ? "gt" in e ? n > e.gt : "gte" in e ? n >= e.gte : "lt" in e ? n < e.lt : n <= e.lte : !1;
	}
	return "completed" in e ? t.isCompleted?.(e.completed) ?? !1 : "and" in e ? e.and.every((e) => fC(e, t)) : "or" in e ? e.or.some((e) => fC(e, t)) : !fC(e.not, t);
}
function pC(e, t) {
	return "to" in t ? t.to : (typeof e == "number" ? e : 0) + t.add;
}
function mC(e, t) {
	let n = {};
	for (let [e, r] of Object.entries(t?.flags ?? {})) n[e] = r.default;
	for (let [t, r] of Object.entries(e.flags)) n[t] = r.default;
	return n;
}
//#endregion
//#region ../engine/src/scenes.ts
function hC(e, t, n, r, i, a = 0, o = !1) {
	return {
		id: e,
		type: "transition",
		mode: t,
		color: "#000000",
		affects: o ? ["picture", "dialog"] : ["picture"],
		outMs: n,
		holdMs: a,
		inMs: r,
		skippable: !1,
		...i ? { stage: i } : {}
	};
}
function gC(e) {
	let t = e.settings?.sceneFadeOutMs ?? 500, n = e.settings?.sceneFadeInMs ?? 500, r = e.settings?.sceneGapMs ?? 1500, i = e.settings?.sceneTitleMs ?? 3500, a = e.settings?.sceneTitleGapMs ?? 1e3, o = e.scenes.filter((e) => !e.trigger), s = [...o, ...e.scenes.filter((e) => e.trigger)], c = new Set(e.scenes.filter((e) => e.trigger).map((e) => e.id)), l = [], u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Map();
	s.forEach((o, s) => {
		let f = [], p = c.has(o.id), m = p ? 0 : t, h = p ? 0 : n, g = p ? 0 : r, _ = p ? 0 : i, v = p ? "quiet" : o.meta.start ?? e.settings?.sceneStart ?? "title";
		o.steps.forEach((e, t) => {
			e.type === "leave" && u.set(e.id, Uv(o.steps, t)), e.type === "goto" && e.scene !== void 0 && e.mark === void 0 && u.set(e.id, { scene: e.scene }), e.type === "goto" && e.mark !== void 0 && e.scene === void 0 && u.set(e.id, { mark: e.mark });
		});
		let y = s > 0 ? g : 0, b = p && Xy(o) === "overlay" ? void 0 : o.meta.backgroundAsset, x = b ? [{
			op: "bg",
			asset: b
		}] : [], S = p || s === 0 ? [] : rS(nS(o, e.settings)), C = (s > 0 ? m > 0 || h > 0 || y > 0 : h > 0) || x.length > 0 || S.length > 0, w = Rv(o.steps);
		Vv(o.steps).forEach((e, t) => {
			let n = t === 0, r = zv(o.steps[t], w).map(({ fork: e, route: t }) => {
				let n = [e.when, t.when].filter((e) => e !== void 0);
				return {
					fork: e.id,
					route: t.id,
					...n.length > 0 ? { when: n.length === 1 ? n[0] : { and: n } } : {}
				};
			}), i = o.steps[t].when, a = r.length > 0 ? {
				chain: r,
				...i ? { own: i } : {}
			} : {};
			if (n && C && e.type !== "transition") {
				let t = !e.hidden && !e.when, { stage: n, ...r } = e, i = t ? (n ?? []).filter((e) => e.op === "effect" || e.op === "sfx") : [], s = t ? (n ?? []).filter((e) => e.op !== "effect" && e.op !== "sfx") : [], c = [
					...S,
					...x,
					...s
				];
				f.push({
					sceneId: o.id,
					sceneStart: !1,
					step: hC(`scene-in:${o.id}`, "through", 0, h, c.length > 0 ? c : void 0, y)
				}), f.push({
					sceneId: o.id,
					sceneStart: !0,
					step: t ? {
						...r,
						...i.length ? { stage: i } : {}
					} : e,
					...a
				});
			} else {
				let t = n && e.type === "transition" && (x.length > 0 || S.length > 0) ? {
					...e,
					stage: [
						...S,
						...x,
						...e.stage ?? []
					]
				} : e;
				f.push({
					sceneId: o.id,
					sceneStart: n,
					step: t,
					...a
				});
			}
		});
		let T = o.meta, E = f.findIndex((e) => e.sceneStart);
		if (_ > 0 && v === "title" && (T.title?.trim() || T.displayTitle) && E >= 0) {
			let e = f[E], t = e.step.type === "transition" ? E + 1 : E;
			f[E] = {
				...e,
				sceneStart: !1
			}, f.splice(t, 0, {
				sceneId: o.id,
				sceneStart: !1,
				title: _,
				step: {
					id: `scene-title:${o.id}`,
					type: "delay",
					ms: _,
					skippable: !0
				}
			}), a > 0 && f.splice(t + 1, 0, {
				sceneId: o.id,
				sceneStart: !1,
				step: {
					id: `scene-title-tail:${o.id}`,
					type: "delay",
					ms: a,
					skippable: !0
				}
			});
		}
		if (m > 0) {
			let e = (e) => {
				for (let t = e - 1; t >= 0; t--) if (!f[t].step.hidden) return t;
				return -1;
			}, t = f.length, n = e(f.length);
			n >= 0 && f[n].step.type === "end" && (t = n, n = e(n));
			let r = f[n]?.step;
			if (r && r.type !== "transition") {
				let e = r.type === "sequence" && r.blocking && !r.hold ? r : null;
				e && (f[n] = {
					...f[n],
					step: {
						...e,
						hold: !0
					}
				});
				let i = n;
				for (; i > 0 && (f[i].step.hidden || f[i].step.type === "set");) i--;
				let a = ["line", "narration"].includes(f[i]?.step.type ?? ""), s = [{
					sceneId: o.id,
					sceneStart: !1,
					step: hC(`scene-out:${o.id}`, "out", m, 0, void 0, 0, a)
				}];
				e && s.push({
					sceneId: o.id,
					sceneStart: !1,
					step: {
						id: `scene-hold-end:${o.id}`,
						type: "hold-end",
						start: e.id,
						ending: "cut",
						fadeMs: 0
					}
				}), f.splice(t, 0, ...s), d.set(o.id, s[0].step.id);
			}
		}
		if (o.after && !p) {
			let e = `scene-after:${o.id}`;
			f.push({
				sceneId: o.id,
				sceneStart: !1,
				step: {
					id: e,
					type: "leave",
					from: "scene"
				}
			}), u.set(e, "end" in o.after ? "end" : { scene: o.after.scene });
		}
		v === "quiet" && (f = f.map((e) => e.sceneStart ? {
			...e,
			quiet: !0
		} : e)), v === "corner" && (f = f.map((e) => e.sceneStart ? {
			...e,
			corner: !0
		} : e));
		let ee = o.when;
		ee && (f = f.map((e) => ({
			...e,
			step: {
				...e.step,
				when: e.step.when ? { and: [ee, e.step.when] } : ee
			},
			...e.chain ? { own: e.own ? { and: [ee, e.own] } : ee } : {}
		}))), l.push(...f);
	});
	let f = /* @__PURE__ */ new Map();
	for (let e of l) f.has(e.sceneId) || f.set(e.sceneId, e.step.id);
	let p = o.map((e) => e.id), m = new Set(l.map((e) => e.step.id));
	return l.map((e) => {
		if (e.step.type !== "leave" && e.step.type !== "goto" || !u.has(e.step.id)) return e;
		let t = u.get(e.step.id);
		if (t === void 0) return e;
		if (t === "end") return {
			...e,
			jump: null
		};
		if (typeof t == "object" && "mark" in t) return m.has(t.mark) ? {
			...e,
			jump: t.mark
		} : e;
		if (typeof t == "object") {
			let n = f.get(t.scene);
			return n === void 0 ? e : {
				...e,
				jump: n
			};
		}
		if (t !== "scene") return {
			...e,
			jump: t
		};
		if (c.has(e.sceneId)) return {
			...e,
			jump: null
		};
		let n = d.get(e.sceneId);
		if (n) return {
			...e,
			jump: n
		};
		for (let t = p.indexOf(e.sceneId) + 1; t < p.length; t++) {
			let n = f.get(p[t]);
			if (n) return {
				...e,
				jump: n
			};
		}
		return {
			...e,
			jump: null
		};
	});
}
//#endregion
//#region ../engine/src/stage.ts
function _C() {
	return {
		background: null,
		music: null,
		tone: null,
		portraits: {},
		objects: {},
		veil: null
	};
}
function vC(e, ...t) {
	let n = { ...e };
	for (let e of t) delete n[e];
	return n;
}
function yC(e, t) {
	return Object.fromEntries(Object.entries(e).filter(([e]) => e !== t));
}
var bC = (e) => typeof e == "function" ? { defaultExpression: e } : e ?? {};
function xC(e, t, n) {
	return Object.entries(e.portraits).filter(([e, r]) => e !== n && r.slot === t && !r.pos).map(([e]) => e);
}
function SC(e, t, n = {}) {
	let r = bC(n).defaultExpression ?? (() => void 0);
	switch (t.op) {
		case "bg": return {
			...e,
			background: t.asset
		};
		case "music": return {
			...e,
			music: t.asset === null ? null : {
				asset: t.asset,
				volume: t.volume ?? 1
			}
		};
		case "tone": return {
			...e,
			tone: t.mood
		};
		case "dim": {
			let n = { ...e };
			return delete n.dim, t.amount > 0 ? {
				...n,
				dim: t.amount
			} : n;
		}
		case "backdrop": {
			let n = { ...e };
			delete n.backdrop;
			let r = t.brightness !== void 0 && t.brightness !== 1 ? t.brightness : void 0, i = t.blur ? t.blur : void 0;
			return r !== void 0 || i !== void 0 ? {
				...n,
				backdrop: {
					...r === void 0 ? {} : { brightness: r },
					...i === void 0 ? {} : { blur: i }
				}
			} : n;
		}
		case "light": {
			let n = e.portraits[t.who];
			if (!n) return e;
			let r = vC(vC(n, "brightness"), "adjust");
			return {
				...e,
				portraits: {
					...e.portraits,
					[t.who]: {
						...r,
						...t.brightness === 1 ? {} : { brightness: t.brightness },
						...t.adjust ? { adjust: t.adjust } : {}
					}
				}
			};
		}
		case "enter": {
			let n = t.expr ?? r(t.who), i = t.share === !1 && t.slot && !t.pos ? xC(e, t.slot, t.who).reduce(yC, e.portraits) : e.portraits;
			return {
				...e,
				portraits: {
					...i,
					[t.who]: {
						...t.slot ? { slot: t.slot } : {},
						...t.pos ? { pos: t.pos } : {},
						...n ? { expr: n } : {},
						...t.flip ? { flip: !0 } : {},
						...t.layer ? { layer: t.layer } : {}
					}
				}
			};
		}
		case "exit": return {
			...e,
			portraits: yC(e.portraits, t.who)
		};
		case "expr": {
			let n = e.portraits[t.who];
			if (!n) return e;
			let r = vC(n, "exprChange");
			return {
				...e,
				portraits: {
					...e.portraits,
					[t.who]: {
						...r,
						expr: t.expr
					}
				}
			};
		}
		case "show": return {
			...e,
			objects: {
				...e.objects,
				[t.id]: {
					asset: t.asset,
					...t.slot ? { slot: t.slot } : {},
					...t.pos ? { pos: t.pos } : {},
					layer: t.layer ?? "front",
					...t.frame ? { frame: t.frame } : {},
					...t.adjust ? { adjust: t.adjust } : {},
					...t.flipX ? { flipX: !0 } : {},
					...t.flipY ? { flipY: !0 } : {},
					...t.style ? { style: t.style } : {}
				}
			}
		};
		case "hide": return {
			...e,
			objects: yC(e.objects, t.id)
		};
		case "clear": return {
			...e,
			...t.what === "objects" ? {} : { portraits: {} },
			...t.what === "portraits" ? {} : { objects: {} }
		};
		case "sfx":
		case "effect": return e;
	}
}
function CC(e, t, n) {
	return t.reduce((e, t) => SC(e, t, n), e);
}
function wC(e) {
	let t = Object.entries(e.portraits).filter(([, e]) => e.temporary).map(([e]) => e);
	return t.length === 0 ? e : {
		...e,
		portraits: t.reduce(yC, e.portraits)
	};
}
function TC(e, t, n) {
	let r = t.speaker, i = t.portrait, a = e.portraits[r], o = i?.layer ?? a?.layer, s = a ? vC(a, "exprChange") : {}, c = a && t.expr && t.expr !== (a.expr ?? n.defaultExpression?.(r)) && t.exprChange ? { exprChange: t.exprChange } : {}, l = (t) => ({
		...e,
		portraits: {
			...e.portraits,
			[r]: {
				...t,
				...o ? { layer: o } : {}
			}
		}
	}), u = i?.show === void 0 ? n.stageByDefault !== !1 : l_(i.show), d = !(t.stage ?? []).some((e) => e.op === "enter" && e.who === r && (e.slot !== void 0 || e.pos !== void 0)) && (i?.faceSide === "left" || i?.faceSide === "right") ? i.faceSide : void 0, f = i?.picture ?? (a || u && (t.expr || n.defaultExpression?.(r) || n.hasPicture?.(r)) ? "temporary" : "face");
	if (f === "face") return e;
	if (f === "leave") return a ? l({
		...s,
		...t.expr ? { expr: t.expr } : {},
		...c,
		temporary: !0
	}) : e;
	let p = t.expr ?? a?.expr ?? n.defaultExpression?.(r), m = i?.flip ?? a?.flip;
	if (a && !a.temporary && f === "temporary") {
		let e = i?.slot ?? (i?.pos ? void 0 : d), n = i?.pos !== void 0 || e !== void 0, r = vC(s, "slot", "pos");
		return l({
			...n ? r : s,
			...i?.pos ? { pos: i.pos } : e ? { slot: e } : {},
			...t.expr ? { expr: t.expr } : {},
			...c
		});
	}
	let h = i?.pos, g = h ? void 0 : i?.slot ?? d ?? a?.slot ?? n.home?.(r) ?? n.speakerSide?.(r, i) ?? "left", _ = e.portraits;
	if (g) {
		let n = new Set((t.stage ?? []).flatMap((e) => e.op === "enter" ? [e.who] : [])), a = xC(e, g, r).filter((e) => !n.has(e));
		f === "stage" && (_ = ((i?.ifTaken ?? "replace") === "replace" ? a : a.slice(0, a.length - 1)).reduce(yC, _));
	}
	return {
		...e,
		portraits: {
			..._,
			[r]: {
				...g ? { slot: g } : {},
				...h ? { pos: h } : {},
				...p ? { expr: p } : {},
				...c,
				...m ? { flip: !0 } : {},
				...o ? { layer: o } : {},
				...a?.brightness ? { brightness: a.brightness } : {},
				...a?.adjust ? { adjust: a.adjust } : {},
				...f === "temporary" ? { temporary: !0 } : {}
			}
		}
	};
}
function EC(e, t, n) {
	let r = bC(n), i = t.stage ?? [], a = CC(t.type === "transition" && Gv(t).mode === "out" ? e : wC(e), i.filter((e) => e.op !== "light"), r);
	if (t.type === "autoplay-start" && (a = {
		...a,
		autoplay: [...(a.autoplay ?? []).filter((e) => e.start !== t.id), {
			start: t.id,
			settings: Q_(t.settings)
		}]
	}), t.type === "autoplay-end") {
		let e = a.autoplay?.findIndex((e) => e.start === t.start) ?? -1;
		if (e >= 0) {
			let t = a.autoplay.slice(0, e);
			a = { ...a }, t.length ? a.autoplay = t : delete a.autoplay;
		}
	}
	if (t.type === "line" && (a = TC(a, t, r)), a = CC(a, i.filter((e) => e.op === "light"), r), t.type !== "transition") return a;
	let o = Gv(t);
	return {
		...a,
		veil: o.mode === "out" ? {
			color: o.color,
			affects: o.affects
		} : null
	};
}
function DC() {
	let e = /* @__PURE__ */ new Set(), t = null, n = {}, r = [], i = /* @__PURE__ */ new Map(), a = {}, o = "en", s = {}, c = {}, l = [], u = {}, d = _C(), f = "idle", p = -1, m = /* @__PURE__ */ new Map(), h, g, _ = null, v = /* @__PURE__ */ new Set(), y = /* @__PURE__ */ new Set(), b = (e) => v.has(e.name) || y.has(e.id), x = !1, S = /* @__PURE__ */ new Map(), C = 0, w = null, T = (t, ...n) => {
		for (let r of [...e]) r[t]?.apply(r, n);
	}, E = () => {
		if (!t) throw Error("No story loaded. Call load() first.");
		return t;
	}, ee = (e) => {
		let t = eb(a[o]?.entries[e]);
		if (t !== void 0) return t;
		let n = E().story.languages.source;
		return eb(a[n]?.entries[e]) ?? `⟦${e}⟧`;
	}, te = (e) => E().characters.find((t) => t.id === e), D = (e) => {
		let t = te(e)?.names;
		return t ? $v(t, o, E().story.languages.source) ?? e : e;
	}, ne = (e) => {
		let t = e ? E().places?.find((t) => t.id === e) : void 0;
		return t ? _y(t, o, E().story.languages.source) : "";
	}, O = {
		defaultExpression: (e) => te(e)?.defaultExpression,
		hasPicture: (e) => Object.keys(te(e)?.expressions ?? {}).length > 0,
		home: (e) => te(e)?.home,
		speakerSide: (e, t) => {
			let n = __(E().story.settings?.portraits);
			if (!u_(t?.show ?? n.show)) return;
			let r = t?.faceSide ?? te(e)?.faceSide ?? n.faceSide;
			return r === "follow" ? void 0 : r;
		},
		get stageByDefault() {
			return l_(__(E().story.settings?.portraits).show);
		}
	}, re = (e) => s[e], k = (e, t) => {
		let n = s[e];
		s = {
			...s,
			[e]: t
		}, n !== t && T("flagChanged", e, t, n);
	}, A = {
		getFlag: re,
		isCompleted: (e) => n.isCompleted?.(e) ?? !1
	}, j = (e) => x || e.when === void 0 || fC(e.when, A), M = (e) => {
		let t = e.chain;
		if (x || !t || S.size === 0) return j(e.step);
		let n = !1;
		for (let e of t) {
			let t = S.get(e.fork);
			if (t !== void 0) {
				if (t !== e.route) return !1;
				n = !0;
			}
		}
		if (!n) return j(e.step);
		let r = t.flatMap((e) => !S.has(e.fork) && e.when ? [e.when] : []);
		return e.own && r.push(e.own), r.every((e) => fC(e, A));
	}, ie = (e, t) => {
		_ = {
			view: e,
			stage: d
		}, T("view", e, d, t);
	}, ae = (e) => e.filter((e) => e.op === "effect" || e.op === "sfx"), oe = (e, t = !1) => {
		let n = E().story, r = n.scenes.find((t) => t.steps.some((t) => t.id === e.id)), i = d.autoplay?.at(-1)?.settings, a = e.type === "line" || e.type === "narration" ? e.playback?.durationMs : void 0, o = (e.type === "line" || e.type === "narration") && (r?.playback || e.playback || n.settings?.autoplayDelayMs !== void 0 || n.settings?.autoplayAllowManualAdvance !== void 0) ? X_(n.settings, r?.playback, e.playback) : void 0, s = i ? {
			...i,
			...a === void 0 ? {} : { durationMs: a }
		} : o, c = s ? { playback: s } : {};
		switch (e.type) {
			case "narration": return {
				kind: "narration",
				presentation: mv(e.presentation, n.settings?.presentation),
				...c,
				stepId: e.id,
				text: ee(e.text),
				...e.voice ? { voice: e.voice } : {},
				...e.voice && e.duckMusic === !1 ? { duckMusic: !1 } : {}
			};
			case "line": {
				let t = te(e.speaker)?.color, r = te(e.speaker)?.speakerBadge;
				return {
					kind: "line",
					presentation: pv(e.presentation, n.settings?.presentation, { stagePortrait: !!e.speaker && !!d.portraits[e.speaker] && Object.keys(te(e.speaker)?.expressions ?? {}).length > 0 }),
					...r ? { speakerBadge: r } : {},
					...c,
					stepId: e.id,
					speaker: e.speaker,
					speakerName: D(e.speaker),
					...t ? { speakerColor: t } : {},
					...e.expr ? { expr: e.expr } : {},
					...e.portrait ? { portrait: e.portrait } : {},
					text: ee(e.text),
					...e.voice ? { voice: e.voice } : {},
					...e.voice && e.duckMusic === !1 ? { duckMusic: !1 } : {}
				};
			}
			case "choice": {
				let t = e.options.filter((e) => j(e)).map((e) => ({
					id: e.id,
					text: ee(e.text)
				}));
				return {
					kind: "choice",
					stepId: e.id,
					...e.prompt ? { prompt: ee(e.prompt) } : {},
					options: t
				};
			}
			case "sequence": return {
				kind: "sequence",
				...c,
				stepId: e.id,
				sequenceId: e.ref,
				sequence: E().story.sequences[e.ref] ?? { items: [] },
				blocking: e.blocking,
				hold: !!e.hold,
				keepDialog: !!e.keepDialog,
				layer: e.layer === "front" ? "front" : "behind",
				...e.fadeInMs ? { fadeInMs: e.fadeInMs } : {},
				skippable: e.skippable,
				trigger: e.trigger,
				...e.skipPromptKey ? { skipPrompt: ee(e.skipPromptKey) } : {}
			};
			case "play-scene": return {
				kind: "scene",
				...c,
				stepId: e.id,
				asset: e.asset,
				blocking: e.blocking,
				keepDialog: !!e.keepDialog,
				skippable: e.skippable,
				...e.until ? { until: e.until } : {}
			};
			case "delay": return {
				kind: "delay",
				...c,
				stepId: e.id,
				ms: e.ms,
				skippable: !!e.skippable
			};
			case "transition": return {
				kind: "transition",
				...c,
				stepId: e.id,
				...Gv(e),
				covered: t
			};
			case "hold-end": return {
				kind: "hold-end",
				stepId: e.id,
				start: e.start,
				ending: e.ending,
				fadeMs: e.fadeMs
			};
			case "event": return {
				kind: "waiting-for-host",
				stepId: e.id,
				event: e.name,
				params: e.params ?? {}
			};
			default: return null;
		}
	}, se = (e) => {
		let t = E().story.scenes.find((t) => t.id === e).meta;
		return {
			sceneId: e,
			title: t.displayTitle ? ee(t.displayTitle) : t.title,
			...t.displaySubtitle ? { subtitle: ee(t.displaySubtitle) } : t.subtitle ? { subtitle: t.subtitle } : {},
			...ne(t.place) || t.location ? { location: ne(t.place) || t.location } : {},
			...t.time ? { time: t.time } : {}
		};
	}, N = (e) => {
		let t = E().story.scenes.find((t) => t.id === e);
		return (t.trigger ? "quiet" : t.meta.start ?? E().story.settings?.sceneStart ?? "title") === "corner" ? {
			...se(e),
			corner: !0
		} : se(e);
	}, ce = (e) => {
		let t = w;
		t && (w = null, {phase: f, cursor: p, stage: d, exitName: g, current: _, chosenRoutes: S} = t.outer, T("playEnd", {
			sceneId: t.sceneId,
			exit: e
		}));
	}, le = (e) => {
		w ? ce(e) : (f = "ended", g = e, ie({
			kind: "ended",
			exit: e
		}, []), T("exit", e));
	}, ue = (e, t = !1) => {
		let n = e, a = 0;
		for (;;) {
			let o = r[n], s = w ? n >= w.from && n < w.to : n < C;
			if (!o || !s) return le("done");
			let { step: c } = o;
			if (d.autoplay) {
				let e = d.autoplay.filter((e) => {
					let t = r.findIndex((t) => t.step.id === e.start), i = r.findIndex((t) => t.step.type === "autoplay-end" && t.step.start === e.start);
					return t >= 0 && i >= 0 && n >= t && n <= i && r[t]?.sceneId === o.sceneId;
				});
				e.length !== d.autoplay.length && (d = { ...d }, e.length ? d.autoplay = e : delete d.autoplay);
			}
			if (!(t && n === e) && (c.hidden || !M(o)) || c.type === "choice" && !c.options.some((e) => j(e))) {
				n++;
				continue;
			}
			if (p = n, !w) {
				if (h !== void 0 && o.sceneId !== h) for (let [e, t] of [...m]) t !== o.sceneId && (m.delete(e), ie({
					kind: "hold-end",
					stepId: `scene-end:${e}`,
					start: e,
					ending: "cut",
					fadeMs: 0,
					force: !0
				}, []));
				h = o.sceneId;
			}
			w || l.push(c.id);
			let g = c.stage ?? [], _ = d.veil !== null;
			d = EC(d, c, O), o.sceneStart && !o.quiet ? T("scene", o.corner ? {
				...se(o.sceneId),
				corner: !0
			} : se(o.sceneId)) : o.title !== void 0 && T("scene", {
				...se(o.sceneId),
				durationMs: o.title
			});
			for (let e of ae(g)) T("transient", e);
			switch (c.type) {
				case "narration":
				case "line":
					f = "showing", ie(oe(c), g);
					return;
				case "set":
					for (let e of c.set) k(e.flag, pC(re(e.flag), e));
					n++;
					continue;
				case "choice":
					f = "choice", ie(oe(c), g);
					return;
				case "sequence": {
					let e = oe(c);
					if (c.hold && !w && m.set(c.id, o.sceneId), c.blocking) {
						f = "sequence", ie(e, g);
						return;
					}
					ie(e, g), n++;
					continue;
				}
				case "play-scene": {
					if (!c.asset) {
						n++;
						continue;
					}
					let e = oe(c);
					if (c.blocking) {
						f = "scene", ie(e, g);
						return;
					}
					ie(e, g), n++;
					continue;
				}
				case "delay":
					f = "delay", ie(oe(c), g);
					return;
				case "transition":
					f = "transition", ie(oe(c, _), g);
					return;
				case "hold-end":
					ie(oe(c), g), n++;
					continue;
				case "event":
					if (b(c)) {
						f = "waiting", ie(oe(c), g), u[c.id] = (u[c.id] ?? 0) + 1, T("hostEvent", {
							stepId: c.id,
							visit: u[c.id],
							name: c.name,
							params: c.params ?? {},
							outcomes: c.outcomes
						});
						return;
					}
					k(Wx(c), c.default), n++;
					continue;
				case "autoplay-start":
				case "autoplay-end":
				case "mark":
					n++;
					continue;
				case "leave":
				case "goto":
					if (o.jump === void 0) {
						n++;
						continue;
					}
					if (o.jump === null) {
						le("done");
						return;
					}
					if (++a > 1e3) {
						le("loop");
						return;
					}
					n = i.get(o.jump) ?? n + 1;
					continue;
				case "end":
					le(c.exit);
					return;
			}
		}
	}, de = (e) => r[e]?.step;
	return {
		apiVersion: 1,
		get lang() {
			return o;
		},
		load(e, x = {}) {
			let S = eS(e.story, {
				...e.strings[e.story.languages.source] ? { strings: e.strings[e.story.languages.source] } : {},
				...e.registry ? { registry: e.registry } : {},
				characters: e.characters,
				assets: e.assets
			});
			if (tS(S)) {
				let t = S.filter((e) => e.level === "error").slice(0, 5);
				throw Error(`Story "${e.story.id}" is invalid:\n` + t.map((e) => `- ${e.path}: ${e.message}`).join("\n"));
			}
			t = e, n = x, r = gC(e.story), w = null;
			let T = new Set(e.story.scenes.filter((e) => e.trigger).map((e) => e.id)), E = r.findIndex((e) => T.has(e.sceneId));
			C = E < 0 ? r.length : E, i = new Map(r.map((e, t) => [e.step.id, t])), a = e.strings, o = x.lang && a[x.lang] ? x.lang : e.story.languages.source, v = new Set(x.hostEvents ?? []), y = new Set(x.hostEventSteps ?? []);
			let ee = [];
			for (let t of e.story.contract.reads.length ? e.story.contract.reads : []) x.hostFlags?.[t] === void 0 && e.registry?.flags[t] === void 0 && ee.push(`Shared flag "${t}" was not provided by the host.`);
			for (let { step: e } of r) e.type === "event" && !b(e) && ee.push(`Host event "${e.name}" is not handled; step "${e.id}" will use its default outcome "${e.default}".`);
			return c = {
				...mC(e.story, e.registry),
				...x.hostFlags ?? {}
			}, s = { ...c }, l = [], m.clear(), h = void 0, u = {}, d = _C(), f = "idle", p = -1, g = void 0, _ = null, { warnings: [...new Set(ee)] };
		},
		start(e = {}) {
			E(), w = null, s = {
				...c,
				...e.flags ?? {}
			}, l = [], m.clear(), h = void 0, u = {}, d = _C(), g = void 0, _ = null, x = !1, S = /* @__PURE__ */ new Map();
			let t = 0, n = e.from;
			if (n) {
				let a = i.get(n.stepId);
				if (a === void 0 || r[a].sceneId !== n.sceneId) throw Error(`Cannot start at unknown step "${n.sceneId}/${n.stepId}".`);
				t = a;
				let o = E().story.scenes.find((e) => e.id === n.sceneId), s = o?.steps[0];
				if (e.withOpening && o && !o.trigger && s?.id === n.stepId && !s.hidden && !s.when) {
					let e = r.findIndex((e) => e.sceneId === n.sceneId);
					if (e >= 0 && e < a && (t = e), r[t]?.step.id === `scene-in:${n.sceneId}`) {
						let e = r[t + 1];
						e?.sceneId === n.sceneId && e.step.id === `scene-title:${n.sceneId}` && (t += 1);
					}
				}
				let c = 0, u = E().story.scenes.find((e) => e.id === n.sceneId);
				if (u?.trigger) {
					for (c = a; c > 0 && r[c - 1].sceneId === n.sceneId;) c--;
					let e = a;
					for (; r[e]?.sceneId === n.sceneId;) e++;
					w = {
						sceneId: u.id,
						presentation: Xy(u),
						from: c,
						to: e,
						outer: {
							phase: "idle",
							cursor: -1,
							stage: _C(),
							exitName: void 0,
							current: null,
							chosenRoutes: /* @__PURE__ */ new Map()
						}
					};
				}
				for (let e of r[a].chain ?? []) S.set(e.fork, e.route);
				let f = /* @__PURE__ */ new Map();
				for (let e = c; e < t; e++) {
					let t = r[e].step;
					if (!t.hidden && M(r[e])) {
						if (w || l.push(t.id), d = EC(d, t, O), t.type === "set") for (let e of t.set) k(e.flag, pC(re(e.flag), e));
						else t.type === "event" && !b(t) ? k(Wx(t), t.default) : t.type === "sequence" && t.hold ? (f.set(t.id, t), m.set(t.id, r[e].sceneId)) : t.type === "hold-end" && (f.delete(t.start), m.delete(t.start));
					}
				}
				for (let [e] of [...f]) m.get(e) !== r[t].sceneId && (f.delete(e), m.delete(e));
				for (let e of f.values()) {
					let t = oe(e);
					t?.kind === "sequence" && ie({
						...t,
						blocking: !1,
						played: !0
					}, []);
				}
			}
			x = !!e.ignoreConditions, ue(t, n !== void 0);
		},
		play(e) {
			let t = E().story.scenes.find((t) => t.id === e);
			if (!t?.trigger) return { status: "unknown" };
			if (w || f !== "idle" && f !== "ended" && f !== "waiting") return { status: "busy" };
			if (!x && t.when && !fC(t.when, A)) return { status: "skipped" };
			let n = r.findIndex((t) => t.sceneId === e);
			if (n < 0) return { status: "skipped" };
			let i = n;
			for (; r[i]?.sceneId === e;) i++;
			let a = Xy(t);
			return w = {
				sceneId: e,
				presentation: a,
				from: n,
				to: i,
				outer: {
					phase: f,
					cursor: p,
					stage: d,
					exitName: g,
					current: _,
					chosenRoutes: S
				}
			}, d = _C(), S = /* @__PURE__ */ new Map(), g = void 0, f = "idle", p = -1, _ = null, T("playStart", {
				sceneId: e,
				presentation: a
			}), ue(n), {
				status: "started",
				presentation: a
			};
		},
		cancelPlay() {
			w && ce("cancelled");
		},
		getPlaying: () => w ? {
			sceneId: w.sceneId,
			presentation: w.presentation
		} : null,
		advance() {
			f === "showing" && ue(p + 1);
		},
		choose(e) {
			if (f !== "choice") throw Error("There is no choice to answer right now.");
			let t = de(p);
			if (t?.type !== "choice") throw Error("Internal error: not at a choice step.");
			let n = t.options.find((t) => t.id === e && j(t));
			if (!n) throw Error(`"${e}" is not an available option at "${t.id}".`);
			for (let e of n.set ?? []) k(e.flag, pC(re(e.flag), e));
			ue(p + 1);
		},
		resume(e) {
			if (f !== "waiting") throw Error("The engine is not waiting for the host.");
			let t = de(p);
			if (t?.type !== "event") throw Error("Internal error: not at an event step.");
			if (e === "error" && !t.outcomes.includes("error") && (e = t.default), !t.outcomes.includes(e)) throw Error(`"${e}" is not an outcome of event "${t.name}" (expected: ${t.outcomes.join(", ")}).`);
			k(Wx(t), e), ue(p + 1);
		},
		sequenceDone() {
			f === "sequence" && ue(p + 1);
		},
		sceneDone() {
			f === "scene" && ue(p + 1);
		},
		delayDone() {
			f === "delay" && ue(p + 1);
		},
		transitionDone() {
			f === "transition" && ue(p + 1);
		},
		setLanguage(e) {
			if (!t) return;
			o = a[e] ? e : t.story.languages.source;
			let n = de(p);
			if (!n || f === "idle" || f === "ended") return;
			let r = oe(n);
			r && ie(r, []);
		},
		getView: () => _,
		getFlags: () => ({ ...s }),
		getFlag: re,
		setFlag(e, t) {
			k(e, t);
		},
		snapshot() {
			let e = E(), t = w ? w.outer : {
				phase: f,
				cursor: p,
				exitName: g
			}, n = r[t.cursor];
			return {
				apiVersion: 1,
				storyId: e.story.id,
				schemaVersion: e.schemaVersion,
				lang: o,
				cursor: t.phase === "idle" || t.phase === "ended" || !n ? null : {
					sceneId: n.sceneId,
					stepId: n.step.id
				},
				...t.exitName === void 0 ? {} : { ended: t.exitName },
				flags: { ...s },
				history: [...l],
				visits: { ...u }
			};
		},
		restore(e) {
			let t = E();
			if (e.apiVersion !== 1) throw Error(`Snapshot is for engine API ${e.apiVersion}, this is 1.`);
			if (e.storyId !== t.story.id) throw Error(`Snapshot belongs to story "${e.storyId}", not "${t.story.id}".`);
			o = a[e.lang] ? e.lang : t.story.languages.source, w = null, s = { ...e.flags }, l = [...e.history], u = { ...e.visits ?? {} }, d = _C();
			let n = !1;
			if (l.forEach((e, t) => {
				let a = i.get(e), o = a === void 0 ? void 0 : r[a].step;
				t === l.length - 1 && (n = d.veil !== null), o && (d = EC(d, o, O));
			}), g = e.ended, e.ended !== void 0) {
				f = "ended", p = -1, ie({
					kind: "ended",
					exit: e.ended
				}, []);
				return;
			}
			if (!e.cursor) {
				f = "idle", p = -1, _ = null;
				return;
			}
			let c = i.get(e.cursor.stepId);
			if (c === void 0) throw Error(`Snapshot refers to unknown step "${e.cursor.stepId}".`);
			p = c;
			let m = r[c].step;
			switch (T("scene", N(r[c].sceneId)), m.type) {
				case "choice":
					f = "choice";
					break;
				case "sequence":
					f = "sequence";
					break;
				case "play-scene":
					f = "scene";
					break;
				case "delay":
					f = "delay";
					break;
				case "transition":
					f = "transition";
					break;
				case "event":
					f = "waiting";
					break;
				default: f = "showing";
			}
			let h = oe(m, n);
			h && ie(h, []), m.type === "event" && b(m) && T("hostEvent", {
				stepId: m.id,
				visit: u[m.id] ?? 1,
				name: m.name,
				params: m.params ?? {},
				outcomes: m.outcomes
			});
		},
		subscribe(t) {
			return e.add(t), () => e.delete(t);
		}
	};
}
//#endregion
//#region ../engine/src/markup.ts
var OC = /\[(\/?)([a-z][a-z0-9-]*)(?::([^\]]*))?\]/gi;
function kC(e) {
	let t = [], n = [], r = 0, i = (e) => {
		e && t.push({
			kind: "text",
			text: e,
			tags: [...n]
		});
	};
	for (let a of e.matchAll(OC)) {
		i(e.slice(r, a.index)), r = (a.index ?? 0) + a[0].length;
		let o = a[1] === "/", s = (a[2] ?? "").toLowerCase();
		if (s === "pause" && !o) {
			let e = Number(a[3]);
			t.push({
				kind: "pause",
				ms: Number.isFinite(e) && e >= 0 ? e : 0
			});
		} else if (o) {
			let e = n.lastIndexOf(s);
			e >= 0 && n.splice(e, 1);
		} else n.push(s);
	}
	return i(e.slice(r)), t;
}
function AC(e) {
	return e.replace(OC, "");
}
//#endregion
//#region ../engine/src/animation.ts
var jC = {
	linear: (e) => e,
	in: (e) => e * e * e,
	out: (e) => 1 - (1 - e) ** 3,
	inOut: (e) => e < .5 ? 4 * e * e * e : 1 - (-2 * e + 2) ** 3 / 2
};
function MC(e, t) {
	if (!e || e.length === 0) return;
	let n = e.every((t, n) => n === 0 || t.t >= e[n - 1].t) ? e : [...e].sort((e, t) => e.t - t.t), r = n[0], i = n[n.length - 1];
	if (t <= r.t) return r.value;
	if (t >= i.t) return i.value;
	let a = 1;
	for (; n[a].t < t;) a++;
	let o = n[a - 1], s = n[a], c = s.t - o.t;
	if (c <= 0) return s.value;
	let l = jC[o.ease ?? "linear"]((t - o.t) / c);
	return o.value + (s.value - o.value) * l;
}
var NC = {
	x: 0,
	y: 0,
	scale: 1,
	scaleY: 1,
	rotation: 0,
	opacity: 1
};
function PC(e, t) {
	let n = { ...NC };
	if (!e) return n;
	for (let r of Object.keys(NC)) {
		let i = MC(e[r], t);
		i !== void 0 && (n[r] = i);
	}
	return n;
}
//#endregion
//#region ../engine/src/sequence.ts
function FC(e) {
	let t = 0;
	for (let n of e.items) {
		let e = "endTime" in n && n.endTime !== void 0 ? n.endTime : n.startTime;
		t = Math.max(t, e);
	}
	return t;
}
function IC(e, t) {
	return e.items.filter((e) => (e.type === "image" || e.type === "text" || e.type === "video" || e.type === "color") && !e.hidden && t >= e.startTime && (e.endTime === void 0 || t < e.endTime));
}
function LC(e, t, n) {
	let r = e.items.filter((e) => e.type !== "image" && e.type !== "text" && e.type !== "video" && e.type !== "color" && e.startTime >= t && e.startTime < n);
	for (let i of e.items) {
		if (i.type !== "music" || i.endTime === void 0 || i.endTime <= i.startTime) continue;
		let a = i.endTime, o = Math.min(i.fadeOutMs ?? 1500, a - i.startTime), s = a - o;
		s < t || s >= n || e.items.some((e) => e !== i && e.type === "music" && e.startTime > i.startTime && e.startTime <= a) || r.push({
			type: "music_stop",
			startTime: s,
			fadeMs: o
		});
	}
	return r;
}
var RC = (e) => GC(e) ?? FC(e);
function zC(e, t, n) {
	return {
		inMs: t.fadeInMs ?? e.defaults?.imageFadeInMs ?? n?.imageFadeInMs ?? 300,
		outMs: t.fadeOutMs ?? e.defaults?.imageFadeOutMs ?? n?.imageFadeOutMs ?? 300
	};
}
function BC(e, t, n, r) {
	let { inMs: i, outMs: a } = zC(e, t, r), o = 1;
	return i > 0 && (o = Math.min(o, (n - t.startTime) / i)), a > 0 && (o = Math.min(o, ((t.endTime ?? RC(e)) - n) / a)), Math.max(0, Math.min(1, o));
}
function VC(e, t, n) {
	return {
		enter: ("enter" in t ? t.enter : void 0) ?? e.defaults?.imageEnter ?? n?.imageEnter ?? "fade",
		exit: ("exit" in t ? t.exit : void 0) ?? e.defaults?.imageExit ?? n?.imageExit ?? "fade"
	};
}
var HC = {
	left: {
		x: -1,
		y: 0
	},
	right: {
		x: 1,
		y: 0
	},
	top: {
		x: 0,
		y: -1
	},
	bottom: {
		x: 0,
		y: 1
	}
};
function UC(e, t, n, r) {
	let { inMs: i, outMs: a } = zC(e, t, r), { enter: o, exit: s } = VC(e, t, r), c = 0, l = 0;
	if (o !== "fade" && i > 0) {
		let e = 1 - Math.min(1, Math.max(0, (n - t.startTime) / i)), r = HC[o], a = e ** 3;
		c += r.x * a, l += r.y * a;
	}
	if (s !== "fade" && a > 0) {
		let r = 1 - Math.min(1, Math.max(0, ((t.endTime ?? RC(e)) - n) / a)), i = HC[s], o = r ** 3;
		c += i.x * o, l += i.y * o;
	}
	return {
		x: c,
		y: l
	};
}
function WC(e, t) {
	return !("exit" in t && t.exit !== void 0) && (t.endTime === void 0 || t.endTime >= RC(e));
}
function GC(e) {
	let t = e.items.filter((e) => e.type === "end_scene").map((e) => e.startTime);
	return t.length ? Math.min(...t) : void 0;
}
function KC(e, t, n, r) {
	let i = qC(t) ? {
		x: 0,
		y: 0
	} : UC(e, t, n, r), a = PC(t.animation, n - t.startTime), o = t.animation?.scale !== void 0;
	return {
		opacity: Math.max(0, Math.min(1, (t.animation?.opacity?.length ? 1 : BC(e, t, n, r)) * a.opacity)),
		x: i.x + a.x,
		y: i.y + a.y,
		scale: a.scale,
		scaleY: t.animation?.scaleY === void 0 && o ? a.scale : a.scaleY,
		rotation: a.rotation
	};
}
var qC = (e) => e.animated === !0 || e.animation !== void 0 && Object.values(e.animation).some((e) => e?.length);
function JC(e, t, n) {
	let r = Math.max(0, t - e.startTime) / 1e3;
	return e.loop && n !== void 0 && n > 0 ? r % n : r;
}
function YC(e, t, n) {
	let r = Math.abs(e - t);
	return n !== void 0 && n > 0 && (r = Math.min(r, n - r % n)), r * 1e3 > 150;
}
function XC(e, t) {
	let n = [...t].sort((e, t) => e.index - t.index), r = [];
	for (let t of e) {
		for (; n.length > 0 && n[0].index < t.index;) r.push(n.shift());
		r.push(t);
	}
	return [...r, ...n];
}
//#endregion
//#region ../engine/src/autoplay.ts
function ZC(e, t, n) {
	let r = 0, i = 0, a = !1;
	return { tick(o, s, c) {
		if (!s) return !1;
		if (r += Math.max(0, o), n !== void 0) return r >= n && !c;
		if (!a && r >= e && !c) return a = !0, t === 0;
		if (a) {
			if (c) return a = !1, i = 0, !1;
			i += Math.max(0, o);
		}
		return a && i >= t;
	} };
}
var QC = (e) => Math.min(1, Math.max(0, e)), $C = {
	linear: (e) => e,
	smooth: (e) => e * e * (3 - 2 * e),
	slow: (e) => e * e,
	fast: (e) => 1 - (1 - e) * (1 - e)
};
function ew(e, t) {
	if (e.type === "camera" || e.type === "event") return 1;
	let n = t - e.start, r = e.fadeInMs ?? 0, i = e.fadeOutMs ?? 0, a = $C[e.fadeCurve ?? "linear"];
	return (r > 0 && !("inFade" in e && e.inFade === !1) ? a(QC(n / r)) : 1) * (i > 0 && !("outFade" in e && e.outFade === !1) ? a(QC((e.length - n) / i)) : 1);
}
function tw(e, t, n) {
	if (t.type !== "music" || t.duck === !1) return 1;
	let r = new Set(e.tracks.filter((e) => e.kind === "audio" && e.muted).map((e) => e.id)), i = 0;
	for (let t of e.items) {
		if (t.type !== "sound" || t.disabled || r.has(t.track)) continue;
		let e = t.start + t.length, a = n < t.start ? t.start - n : n > e ? n - e : 0;
		if (i = Math.max(i, QC(1 - a / 300)), i === 1) break;
	}
	return 1 - (1 - (t.duckLevel ?? .3)) * i;
}
function nw(e, t, n) {
	return t.type !== "sound" && t.type !== "music" ? 0 : QC(t.volume ?? 1) * ew(t, n) * tw(e, t, n);
}
var rw = (e) => e.type === "sound" ? Math.min(1, Math.max(-1, e.pan ?? 0)) : 0, iw = (e, t) => e.length === 0 ? t === e.start : t >= e.start && t < e.start + e.length;
function aw(e, t) {
	let n = [];
	for (let r of e.tracks) if (!(r.kind !== "audio" || r.muted)) for (let i of e.items) i.track === r.id && !i.disabled && iw(i, t) && n.push(i);
	return n;
}
function ow(e, t, n) {
	let r = "trimIn" in e ? e.trimIn ?? 0 : 0, i = "speed" in e ? e.speed ?? 1 : 1, a = "loop" in e ? e.loop ?? "once" : "once", o = Math.max(0, t - e.start);
	if (!n || n <= 0) return {
		time: r + o * i,
		done: !1
	};
	let s = Math.max(1, n - r);
	if (a === "loop") return {
		time: r + o * i % s,
		done: !1
	};
	if (a === "fit") return {
		time: r + o * (Math.max(1, Math.round(e.length * i / s)) * s / Math.max(1, e.length)) % s,
		done: !1
	};
	let c = o * i;
	return {
		time: r + Math.min(c, s),
		done: c >= s && a === "once"
	};
}
//#endregion
//#region ../../apps/studio/app/utils/clock.ts
var sw = (e, t) => new Intl.DateTimeFormat(t, {
	dateStyle: "short",
	timeStyle: "short",
	hourCycle: "h23"
}).format(e), cw = { class: "min-w-0 text-sm" }, lw = { class: "font-medium text-highlighted" }, uw = {
	key: 0,
	class: "truncate text-muted"
}, dw = {
	key: 1,
	class: "text-muted"
}, fw = { class: "flex shrink-0 gap-2" }, pw = /* @__PURE__ */ cr({
	__name: "SaveSlots",
	props: /*@__PURE__*/ Xr({ slots: { type: Array } }, {
		open: {
			type: Boolean,
			required: !0
		},
		openModifiers: {}
	}),
	emits: /*@__PURE__*/ Xr(["save", "load"], ["update:open"]),
	setup(e, { emit: t }) {
		let n = gi(e, "open"), r = t, i = dr("bodyRoot");
		Fs(i, () => {
			n.value = !1;
		});
		let { t: a, locale: o } = rC(), s = (e) => sw(e, o.value);
		return (t, o) => {
			let c = dC, l = Os;
			return L(), ga(l, {
				open: n.value,
				"onUpdate:open": o[0] ||= (e) => n.value = e,
				title: I(a)("player.saveLoad")
			}, {
				body: Pn(() => [z("ul", {
					ref_key: "bodyRoot",
					ref: i,
					class: "grid gap-3"
				}, [(L(!0), R(oa, null, zr(e.slots, (e, t) => (L(), R("li", {
					key: t,
					class: "grid gap-2 rounded-md border border-default p-3 sm:flex sm:items-center sm:justify-between sm:gap-3"
				}, [z("div", cw, [z("p", lw, P(I(a)("player.slot", { n: t + 1 })), 1), e ? (L(), R("p", uw, P(s(e.savedAt)) + " · " + P(I(AC)(e.label)), 1)) : (L(), R("p", dw, P(I(a)("player.slotEmpty")), 1))]), z("div", fw, [xa(c, {
					size: "sm",
					onClick: (e) => r("save", t + 1)
				}, {
					default: Pn(() => [Ta(P(I(a)("player.save")), 1)]),
					_: 1
				}, 8, ["onClick"]), xa(c, {
					size: "sm",
					color: "neutral",
					variant: "subtle",
					disabled: !e,
					onClick: (e) => r("load", t + 1)
				}, {
					default: Pn(() => [Ta(P(I(a)("player.load")), 1)]),
					_: 1
				}, 8, ["disabled", "onClick"])])]))), 128))], 512)]),
				_: 1
			}, 8, ["open", "title"]);
		};
	}
});
//#endregion
//#region ../../apps/studio/app/utils/sizedUrl.ts
function mw(e, t) {
	return e?.startsWith("/api/") ? `${e}${e.includes("?") ? "&" : "?"}w=${t}` : e;
}
//#endregion
//#region ../../apps/studio/app/components/player/Log.vue?vue&type=script&setup=true&lang.ts
var hw = ["src", "alt"], gw = { class: "min-w-0" }, _w = { class: "text-default" }, vw = {
	key: 0,
	class: "text-sm text-muted"
}, yw = /* @__PURE__ */ cr({
	__name: "Log",
	props: /*@__PURE__*/ Xr({ entries: { type: Array } }, {
		open: {
			type: Boolean,
			required: !0
		},
		openModifiers: {}
	}),
	emits: ["update:open"],
	setup(e) {
		let t = gi(e, "open"), n = dr("bodyRoot");
		Fs(n, () => {
			t.value = !1;
		});
		let { t: r } = rC();
		return (i, a) => {
			let o = Os;
			return L(), ga(o, {
				open: t.value,
				"onUpdate:open": a[0] ||= (e) => t.value = e,
				title: I(r)("player.log")
			}, {
				body: Pn(() => [z("ol", {
					ref_key: "bodyRoot",
					ref: n,
					class: "grid max-h-[60vh] gap-3 overflow-auto pr-1"
				}, [(L(!0), R(oa, null, zr(e.entries, (e) => (L(), R("li", {
					key: e.stepId,
					class: "flex items-start gap-3 text-sm"
				}, [e.face ? (L(), R("img", {
					key: 0,
					src: ("sizedUrl" in i ? i.sizedUrl : I(mw))(e.face.url, I(sb).thumbnail),
					alt: e.face.label,
					class: "size-8 shrink-0 rounded-full object-cover"
				}, null, 8, hw)) : B("", !0), z("p", gw, [e.speaker ? (L(), R("span", {
					key: 0,
					class: "mr-2 font-semibold",
					style: N({ color: e.color })
				}, P(e.speaker), 5)) : B("", !0), z("span", _w, P(I(AC)(e.text)), 1)])]))), 128)), e.entries.length ? B("", !0) : (L(), R("li", vw, P(I(r)("player.logEmpty")), 1))], 512)]),
				_: 1
			}, 8, ["open", "title"]);
		};
	}
}), bw = /* @__PURE__ */ cr({
	__name: "UFormField",
	setup(e) {
		return (e, t) => B("", !0);
	}
}), xw = /* @__PURE__ */ cr({
	__name: "USelect",
	setup(e) {
		return (e, t) => B("", !0);
	}
}), Sw = {
	key: 1,
	class: "text-sm text-highlighted"
}, Cw = { class: "flex w-full justify-end" }, ww = /* @__PURE__ */ cr({
	__name: "CopyDialog",
	props: {
		open: { type: Boolean },
		slug: { type: String },
		projects: { type: Array }
	},
	emits: ["update:open"],
	setup(e, { emit: t }) {
		let n = e, r = t, { t: i } = rC(), a = useToast(), o = /* @__PURE__ */ F("");
		Vn(() => n.open, (e) => {
			e && (o.value = n.projects[0]?.id ?? "");
		});
		let s = V(() => n.projects.map((e) => ({
			label: e.name,
			value: e.id
		}))), c = /* @__PURE__ */ F(!1);
		async function l() {
			if (o.value && !c.value) {
				c.value = !0;
				try {
					let e = await $fetch(`/api/play/${encodeURIComponent(n.slug)}/copy`, {
						method: "POST",
						body: { targetWorkspaceId: o.value }
					});
					r("update:open", !1), a.add({
						title: i("player.copy.done"),
						color: "success"
					}), await navigateTo(`/w/${e.workspaceId}/stories/${e.storyId}`);
				} catch {
					a.add({
						title: i("player.copy.failed"),
						color: "error"
					});
				} finally {
					c.value = !1;
				}
			}
		}
		return (t, n) => {
			let a = xw, u = bw, d = dC, f = Os;
			return L(), ga(f, {
				open: e.open,
				title: I(i)("player.copy.title"),
				description: I(i)("player.copy.help"),
				"onUpdate:open": n[1] ||= (e) => r("update:open", e)
			}, {
				body: Pn(() => [e.projects.length > 1 ? (L(), ga(u, {
					key: 0,
					label: I(i)("player.copy.target")
				}, {
					default: Pn(() => [xa(a, {
						modelValue: I(o),
						"onUpdate:modelValue": n[0] ||= (e) => /* @__PURE__ */ Jt(o) ? o.value = e : null,
						items: I(s),
						class: "w-full"
					}, null, 8, ["modelValue", "items"])]),
					_: 1
				}, 8, ["label"])) : (L(), R("p", Sw, P(e.projects[0]?.name), 1))]),
				footer: Pn(() => [z("div", Cw, [xa(d, {
					icon: "i-lucide-copy-plus",
					loading: I(c),
					label: I(i)("player.copy.confirm"),
					onClick: l
				}, null, 8, ["loading", "label"])])]),
				_: 1
			}, 8, [
				"open",
				"title",
				"description"
			]);
		};
	}
});
//#endregion
//#region ../../apps/studio/app/utils/stageInformation.ts
function Tw(e, t) {
	let n = e.story.meta.titleKey;
	return n && (eb(e.strings[t]?.entries[n]) || eb(e.strings[e.story.languages.source]?.entries[n])) || e.story.meta.title;
}
var Ew = /* @__PURE__ */ new WeakMap();
function Dw(e, t) {
	let n = Ew.get(e.story);
	return n || (n = new Map(gC(e.story).map((e, t) => [e.step.id, t])), Ew.set(e.story, n)), n.get(t);
}
function Ow(e, t, n, { showBeforeTitle: r = !1 } = {}) {
	let i = e.story.scenes.filter((e) => !e.trigger), a = i.findIndex((e) => e.steps.some((e) => e.id === n) || n === `scene-title:${e.id}` || n === `scene-title-tail:${e.id}` || n === `scene-out:${e.id}` || n === `scene-hold-end:${e.id}` || n === `scene-after:${e.id}`), o = i[a];
	if (!o || (o.meta.start ?? e.story.settings?.sceneStart) === "quiet") return null;
	if (!r && n) {
		let t = Dw(e, n), r = Dw(e, `scene-title:${o.id}`);
		if (t !== void 0 && r !== void 0 && t < r) return null;
	}
	let s = (n) => n ? eb(e.strings[t]?.entries[n]) || eb(e.strings[e.story.languages.source]?.entries[n]) : void 0, c = o.meta.title?.trim(), l = c && !/^scene\s*\d+$/i.test(c) ? c : "";
	return {
		title: s(o.meta.displayTitle) || l,
		subtitle: s(o.meta.displaySubtitle),
		number: a + 1,
		corner: !0
	};
}
//#endregion
//#region ../../apps/studio/app/utils/titleScreen.ts
function kw(e) {
	return e && e > 0 ? String(e).padStart(2, "0") : void 0;
}
function Aw(e, t) {
	let n = e.story.meta.summaryKey;
	return n && (eb(e.strings[t]?.entries[n]) || eb(e.strings[e.story.languages.source]?.entries[n])) || e.story.meta.summary;
}
function jw(e) {
	let t = e.story.scenes.find((e) => !e.trigger);
	if (!t) return;
	let n = t.steps.find((e) => !e.hidden), r = n?.when ? void 0 : n?.stage?.find((e) => e.op === "bg"), i = t.meta.backgroundAsset ?? (r?.op === "bg" ? r.asset : void 0), a = i ? e.assets.assets[i] : void 0;
	return a && [
		"background",
		"scene",
		"object",
		"portrait"
	].includes(a.kind) ? a.url : void 0;
}
//#endregion
//#region ../../apps/studio/app/components/player/TitleScreen.vue?vue&type=script&setup=true&lang.ts
var Mw = ["src"], Nw = {
	key: 0,
	class: "vn-title-episode"
}, Pw = { class: "vn-title-heading" }, Fw = {
	key: 1,
	class: "vn-title-summary"
}, Iw = { class: "vn-title-actions" }, Lw = ["aria-label"], Rw = {
	key: 3,
	class: "vn-title-warnings"
}, zw = /* @__PURE__ */ cr({
	__name: "TitleScreen",
	props: {
		bundle: { type: null },
		lang: { type: String },
		canContinue: { type: Boolean },
		warnings: { type: Array }
	},
	emits: [
		"start",
		"continue",
		"language"
	],
	setup(e, { emit: t }) {
		let n = e, r = t, { t: i, ready: a } = rC(), o = V(() => kw(n.bundle.story.meta.episode)), s = V(() => Tw(n.bundle, n.lang)), c = V(() => Aw(n.bundle, n.lang)), l = V(() => mw(jw(n.bundle), sb.background)), u = /* @__PURE__ */ F(!1);
		Vn(l, () => u.value = !1);
		let d = V(() => n.bundle.story.languages.available), f = QS, p = $S;
		return (t, n) => {
			let m = dC;
			return L(), R("div", {
				class: "vn-title-screen",
				onClick: n[3] ||= bs(() => {}, ["stop"])
			}, [
				I(l) && !I(u) ? (L(), R("img", {
					key: 0,
					src: I(l),
					class: "vn-title-art",
					alt: "",
					onError: n[0] ||= (e) => u.value = !0
				}, null, 40, Mw)) : B("", !0),
				n[4] ||= z("div", {
					class: "vn-title-treatment",
					"aria-hidden": "true"
				}, null, -1),
				z("div", {
					class: "vn-title-content",
					style: N(I(a) ? void 0 : { visibility: "hidden" })
				}, [
					I(o) ? (L(), R("p", Nw, P(I(i)("player.episode", { n: I(o) })), 1)) : B("", !0),
					z("h1", Pw, P(I(s)), 1),
					I(c) ? (L(), R("p", Fw, P(I(c)), 1)) : B("", !0),
					z("div", Iw, [xa(m, {
						type: "button",
						color: "neutral",
						variant: "soft",
						class: "vn-question-answer",
						onClick: n[1] ||= (e) => r("start")
					}, {
						default: Pn(() => [Ta(P(I(i)("player.start")), 1)]),
						_: 1
					}), e.canContinue ? (L(), ga(m, {
						key: 0,
						type: "button",
						color: "neutral",
						variant: "soft",
						class: "vn-question-answer vn-answer-secondary",
						onClick: n[2] ||= (e) => r("continue")
					}, {
						default: Pn(() => [Ta(P(I(i)("player.continue")), 1)]),
						_: 1
					})) : B("", !0)]),
					I(d).length > 1 ? (L(), R("div", {
						key: 2,
						class: "vn-title-languages",
						role: "group",
						"aria-label": I(i)("player.storyLanguage")
					}, [(L(!0), R(oa, null, zr(I(d), (t) => (L(), ga(m, {
						key: t,
						size: "sm",
						color: "neutral",
						variant: "outline",
						class: fe({ "is-active bg-white/10": t === e.lang }),
						"aria-pressed": t === e.lang,
						"aria-label": I(f)(t),
						title: I(f)(t),
						onClick: (e) => r("language", t)
					}, {
						default: Pn(() => [Ta(P(I(p)(t)), 1)]),
						_: 2
					}, 1032, [
						"class",
						"aria-pressed",
						"aria-label",
						"title",
						"onClick"
					]))), 128))], 8, Lw)) : B("", !0),
					e.warnings.length ? (L(), R("ul", Rw, [(L(!0), R(oa, null, zr(e.warnings, (e) => (L(), R("li", { key: e }, P(e), 1))), 128))])) : B("", !0)
				], 4)
			]);
		};
	}
});
//#endregion
//#region ../../apps/studio/app/utils/keepPlayerStageFocus.ts
function Bw(e) {
	if (e.button !== 0) return;
	e.preventDefault();
	let t = e.currentTarget;
	t instanceof HTMLElement && t.closest(".vn-player")?.focus({ preventScroll: !0 });
}
//#endregion
//#region ../../apps/studio/app/components/player/Toolbar.vue?vue&type=script&setup=true&lang.ts
var Vw = {
	key: 6,
	ref: "languageRoot",
	class: "relative"
}, Hw = ["aria-label"], Uw = ["aria-selected"], Ww = ["onClick"], Gw = /* @__PURE__ */ cr({
	__name: "Toolbar",
	props: {
		muted: { type: Boolean },
		languages: { type: Array },
		lang: { type: String },
		fullscreen: { type: Boolean },
		canCopy: { type: Boolean },
		autoplay: { type: Boolean },
		speed: { type: null },
		testing: { type: Boolean },
		showEveryStep: { type: Boolean },
		minimal: { type: Boolean }
	},
	emits: [
		"log",
		"saves",
		"flags",
		"mute",
		"autoplay",
		"speed",
		"fullscreen",
		"title",
		"copy",
		"conditions",
		"language"
	],
	setup(e, { emit: t }) {
		let n = e, r = t, { t: i } = rC(), a = V(() => n.languages ?? []), o = /* @__PURE__ */ F(!1), s = dr("languageRoot");
		function c() {
			let e = a.value;
			e.length === 2 ? r("language", e.find((e) => e !== n.lang) ?? e[0]) : o.value = !o.value;
		}
		function l(e) {
			o.value = !1, e !== n.lang && r("language", e);
		}
		function u(e) {
			o.value && !s.value?.contains(e.target) && (o.value = !1);
		}
		return Tr(() => document.addEventListener("pointerdown", u)), Or(() => document.removeEventListener("pointerdown", u)), (t, n) => {
			let s = dC, u = lC;
			return L(), R("div", {
				class: "vn-toolbar absolute right-[1.4cqw] bottom-[1.4cqw] z-40 flex max-w-[calc(100%-24px)] flex-wrap justify-end gap-1",
				onClick: n[11] ||= bs(() => {}, ["stop"])
			}, [
				e.minimal ? B("", !0) : (L(), ga(s, {
					key: 0,
					icon: "i-lucide-scroll-text",
					color: "neutral",
					variant: "subtle",
					size: "sm",
					"aria-label": I(i)("player.log"),
					onMousedown: "keepPlayerStageFocus" in t ? t.keepPlayerStageFocus : I(Bw),
					onClick: n[0] ||= (e) => r("log")
				}, null, 8, ["aria-label", "onMousedown"])),
				e.minimal ? B("", !0) : (L(), ga(s, {
					key: 1,
					icon: "i-lucide-save",
					color: "neutral",
					variant: "subtle",
					size: "sm",
					"aria-label": I(i)("player.saveLoad"),
					onMousedown: "keepPlayerStageFocus" in t ? t.keepPlayerStageFocus : I(Bw),
					onClick: n[1] ||= (e) => r("saves")
				}, null, 8, ["aria-label", "onMousedown"])),
				e.testing && !e.minimal ? (L(), ga(s, {
					key: 2,
					icon: "i-lucide-git-branch",
					color: e.showEveryStep ? "primary" : "neutral",
					variant: e.showEveryStep ? "solid" : "subtle",
					size: "sm",
					"aria-label": I(i)("player.showEveryStep"),
					"aria-pressed": !!e.showEveryStep,
					title: e.showEveryStep ? I(i)("player.followingNo") : I(i)("player.followingYes"),
					onMousedown: "keepPlayerStageFocus" in t ? t.keepPlayerStageFocus : I(Bw),
					onClick: n[2] ||= (e) => r("conditions")
				}, null, 8, [
					"color",
					"variant",
					"aria-label",
					"aria-pressed",
					"title",
					"onMousedown"
				])) : B("", !0),
				e.minimal ? B("", !0) : (L(), ga(s, {
					key: 3,
					icon: "i-lucide-flag",
					color: "neutral",
					variant: "subtle",
					size: "sm",
					"aria-label": I(i)("player.flags"),
					onMousedown: "keepPlayerStageFocus" in t ? t.keepPlayerStageFocus : I(Bw),
					onClick: n[3] ||= (e) => r("flags")
				}, null, 8, ["aria-label", "onMousedown"])),
				e.minimal ? B("", !0) : (L(), ga(s, {
					key: 4,
					icon: e.autoplay ? "i-lucide-pause" : "i-lucide-play",
					color: e.autoplay ? "primary" : "neutral",
					variant: e.autoplay ? "soft" : "subtle",
					size: "sm",
					"aria-label": e.autoplay ? I(i)("player.autoplayStop") : I(i)("player.autoplay"),
					"aria-pressed": !!e.autoplay,
					title: e.autoplay ? I(i)("player.autoplayStop") : I(i)("player.autoplay"),
					onMousedown: "keepPlayerStageFocus" in t ? t.keepPlayerStageFocus : I(Bw),
					onClick: n[4] ||= (e) => r("autoplay")
				}, null, 8, [
					"icon",
					"color",
					"variant",
					"aria-label",
					"aria-pressed",
					"title",
					"onMousedown"
				])),
				e.autoplay ? (L(), ga(s, {
					key: 5,
					color: "primary",
					variant: "soft",
					size: "sm",
					label: I(i)(`player.speed.${e.speed ?? "normal"}`),
					"aria-label": I(i)("player.speedLabel", { speed: I(i)(`player.speed.${e.speed ?? "normal"}`) }),
					title: I(i)("player.speedLabel", { speed: I(i)(`player.speed.${e.speed ?? "normal"}`) }),
					onMousedown: "keepPlayerStageFocus" in t ? t.keepPlayerStageFocus : I(Bw),
					onClick: n[5] ||= (e) => r("speed")
				}, null, 8, [
					"label",
					"aria-label",
					"title",
					"onMousedown"
				])) : B("", !0),
				I(a).length > 1 ? (L(), R("div", Vw, [xa(s, {
					color: "neutral",
					variant: "subtle",
					size: "sm",
					square: "",
					class: "size-8 justify-center overflow-hidden p-0 text-xs font-semibold",
					label: ("storyLanguageShort" in t ? t.storyLanguageShort : I(eC))(e.lang ?? I(a)[0]),
					"aria-label": I(i)("player.storyLanguage"),
					"aria-expanded": I(a).length > 2 ? I(o) : void 0,
					title: I(i)("player.storyLanguage"),
					onMousedown: "keepPlayerStageFocus" in t ? t.keepPlayerStageFocus : I(Bw),
					onClick: c
				}, null, 8, [
					"label",
					"aria-label",
					"aria-expanded",
					"title",
					"onMousedown"
				]), I(o) ? (L(), R("ul", {
					key: 0,
					role: "listbox",
					"aria-label": I(i)("player.storyLanguage"),
					class: "absolute right-0 bottom-full mb-1 grid min-w-full gap-px overflow-hidden rounded-md border border-default bg-elevated p-1 shadow-lg"
				}, [(L(!0), R(oa, null, zr(I(a), (r) => (L(), R("li", {
					key: r,
					role: "option",
					"aria-selected": r === e.lang
				}, [z("button", {
					type: "button",
					class: fe(["flex w-full cursor-pointer items-center justify-between gap-3 rounded px-2 py-1 text-left text-sm whitespace-nowrap hover:bg-white/10", r === e.lang ? "bg-white/10 text-white" : "text-white/70"]),
					onMousedown: n[6] ||= (...e) => ("keepPlayerStageFocus" in t ? t.keepPlayerStageFocus : I(Bw)) && ("keepPlayerStageFocus" in t ? t.keepPlayerStageFocus : I(Bw))(...e),
					onClick: (e) => l(r)
				}, [Ta(P(("storyLanguageName" in t ? t.storyLanguageName : I(QS))(r)) + " ", 1), r === e.lang ? (L(), ga(u, {
					key: 0,
					name: "i-lucide-check",
					class: "size-3.5"
				})) : B("", !0)], 42, Ww)], 8, Uw))), 128))], 8, Hw)) : B("", !0)], 512)) : B("", !0),
				xa(s, {
					icon: e.muted ? "i-lucide-volume-x" : "i-lucide-volume-2",
					color: "neutral",
					variant: "subtle",
					size: "sm",
					"aria-label": e.muted ? I(i)("player.unmute") : I(i)("player.mute"),
					onMousedown: "keepPlayerStageFocus" in t ? t.keepPlayerStageFocus : I(Bw),
					onClick: n[7] ||= (e) => r("mute")
				}, null, 8, [
					"icon",
					"aria-label",
					"onMousedown"
				]),
				e.minimal ? B("", !0) : (L(), ga(s, {
					key: 7,
					icon: e.fullscreen ? "i-lucide-minimize" : "i-lucide-maximize",
					color: "neutral",
					variant: "subtle",
					size: "sm",
					"aria-label": e.fullscreen ? I(i)("player.exitFullscreen") : I(i)("player.fullscreen"),
					onMousedown: "keepPlayerStageFocus" in t ? t.keepPlayerStageFocus : I(Bw),
					onClick: n[8] ||= (e) => r("fullscreen")
				}, null, 8, [
					"icon",
					"aria-label",
					"onMousedown"
				])),
				e.canCopy && !e.minimal ? (L(), ga(s, {
					key: 8,
					icon: "i-lucide-copy-plus",
					color: "neutral",
					variant: "subtle",
					size: "sm",
					"aria-label": I(i)("player.copyToProject"),
					onMousedown: "keepPlayerStageFocus" in t ? t.keepPlayerStageFocus : I(Bw),
					onClick: n[9] ||= (e) => r("copy")
				}, null, 8, ["aria-label", "onMousedown"])) : B("", !0),
				e.minimal ? B("", !0) : (L(), ga(s, {
					key: 9,
					icon: "i-lucide-house",
					color: "neutral",
					variant: "subtle",
					size: "sm",
					"aria-label": I(i)("player.toTitle"),
					onMousedown: "keepPlayerStageFocus" in t ? t.keepPlayerStageFocus : I(Bw),
					onClick: n[10] ||= (e) => r("title")
				}, null, 8, ["aria-label", "onMousedown"]))
			]);
		};
	}
}), Kw = { class: "vn-end-content" }, qw = { class: "vn-end-heading" }, Jw = { class: "vn-title-actions" }, Yw = { class: "vn-end-flags" }, Xw = { class: "vn-end-exit" }, Zw = /* @__PURE__ */ cr({
	__name: "EndScreen",
	props: {
		exit: { type: String },
		flags: { type: Object }
	},
	emits: ["restart", "title"],
	setup(e, { emit: t }) {
		let n = e, r = t, { t: i } = rC(), a = V(() => Object.entries(n.flags));
		return (t, n) => {
			let o = dC;
			return L(), R("div", {
				class: "vn-end-screen",
				onClick: n[2] ||= bs(() => {}, ["stop"])
			}, [z("div", Kw, [
				z("h2", qw, P(I(i)("player.theEnd")), 1),
				n[3] ||= z("span", {
					class: "vn-end-rule",
					"aria-hidden": "true"
				}, null, -1),
				z("div", Jw, [xa(o, {
					size: "lg",
					class: "vn-question-answer",
					onClick: n[0] ||= (e) => r("restart")
				}, {
					default: Pn(() => [Ta(P(I(i)("player.playAgain")), 1)]),
					_: 1
				}), xa(o, {
					size: "lg",
					color: "neutral",
					variant: "subtle",
					class: "vn-question-answer vn-answer-secondary",
					onClick: n[1] ||= (e) => r("title")
				}, {
					default: Pn(() => [Ta(P(I(i)("player.toTitle")), 1)]),
					_: 1
				})]),
				z("details", Yw, [
					z("summary", null, P(I(i)("player.endDetails")), 1),
					z("h3", null, P(I(i)("player.endingName")), 1),
					z("p", Xw, [z("span", null, P(I(i)("player.exit")), 1), z("span", null, P(e.exit), 1)]),
					I(a).length ? (L(), R(oa, { key: 0 }, [
						z("h3", null, P(I(i)("player.flags")), 1),
						z("p", null, P(I(i)("player.flagsHelp")), 1),
						z("dl", null, [(L(!0), R(oa, null, zr(I(a), ([e, t]) => (L(), R(oa, { key: e }, [z("dt", null, P(e), 1), z("dd", null, P(String(t)), 1)], 64))), 128))])
					], 64)) : B("", !0)
				])
			])]);
		};
	}
}), Qw = /* @__PURE__ */ cr({
	__name: "UCard",
	setup(e) {
		return (e, t) => B("", !0);
	}
}), $w = /* @__PURE__ */ cr({
	__name: "UProgress",
	setup(e) {
		return (e, t) => B("", !0);
	}
}), eT = { class: "grid gap-3" }, tT = { class: "text-sm text-muted" }, nT = { class: "grid gap-2" }, rT = {
	class: "min-h-6 text-sm text-highlighted",
	"aria-live": "polite"
}, iT = { class: "flex flex-wrap gap-2" }, aT = 2e3, oT = /* @__PURE__ */ cr({
	__name: "MockBattle",
	props: {
		params: { type: Object },
		outcomes: { type: Array }
	},
	emits: ["outcome"],
	setup(e, { emit: t }) {
		let n = e, r = t, { t: i } = rC(), a = V(() => Number(n.params.difficulty ?? 1)), o = V(() => Number(n.params.waves ?? 1)), s = V(() => String(n.params.enemy ?? "enemy")), c = /* @__PURE__ */ F(1), l = /* @__PURE__ */ F(100), u = /* @__PURE__ */ F(40), d = /* @__PURE__ */ F(""), f = !1;
		function p(e) {
			f || (f = !0, r("outcome", e));
		}
		let m;
		Tr(() => {
			m = setInterval(() => {
				if (f) return;
				let e = 8 + Math.floor(Math.random() * 7 * a.value);
				l.value = Math.max(0, l.value - e), d.value = i("player.battle.enemyHit", {
					enemy: s.value,
					n: e
				}), l.value === 0 && p("lose");
			}, aT);
		}), Or(() => clearInterval(m));
		function h() {
			if (f) return;
			let e = 12 + Math.floor(Math.random() * 14);
			if (u.value = Math.max(0, u.value - e), d.value = i("player.battle.hit", { n: e }), u.value === 0) {
				if (c.value >= o.value) return p("win");
				c.value += 1, u.value = 40 + 10 * a.value, d.value = i("player.battle.nextWave", { n: c.value });
			}
		}
		return (t, n) => {
			let r = $w, f = dC;
			return L(), R("div", eT, [
				z("p", tT, P(I(i)("player.battle.title", {
					enemy: I(s),
					wave: I(c),
					waves: I(o)
				})), 1),
				z("div", nT, [xa(r, {
					"model-value": I(l),
					max: 100,
					color: "success",
					size: "md",
					"aria-label": I(i)("player.battle.you")
				}, null, 8, ["model-value", "aria-label"]), xa(r, {
					"model-value": I(u),
					max: 40 + 10 * I(a),
					color: "error",
					size: "md",
					"aria-label": I(s)
				}, null, 8, [
					"model-value",
					"max",
					"aria-label"
				])]),
				z("p", rT, P(I(d)), 1),
				z("div", iT, [xa(f, { onClick: h }, {
					default: Pn(() => [Ta(P(I(i)("player.battle.attack")), 1)]),
					_: 1
				}), e.outcomes.includes("flee") ? (L(), ga(f, {
					key: 0,
					color: "neutral",
					variant: "subtle",
					onClick: n[0] ||= (e) => p("flee")
				}, {
					default: Pn(() => [Ta(P(I(i)("player.battle.flee")), 1)]),
					_: 1
				})) : B("", !0)])
			]);
		};
	}
}), sT = Array.isArray, cT = (e) => {
	if (!e && e !== 0 && e !== 0n) return "";
	if (typeof e == "string") return e;
	if (typeof e == "number") return e === e ? "" + e : "";
	if (typeof e == "bigint") return "" + e;
	let t = "";
	if (sT(e)) {
		let n = e.length;
		for (let r = 0; r < n; r++) {
			let n = e[r];
			if (!n && n !== 0 && n !== 0n) continue;
			let i = typeof n == "string" ? n : cT(n);
			i && (t && (t += " "), t += i);
		}
		return t;
	}
	if (typeof e == "object") for (let n in e) e[n] && (t && (t += " "), t += n);
	return t;
}, lT = /\s+/g, uT = Array.isArray, dT = (e) => typeof e != "string" || !e ? e : e.replace(lT, " ").trim(), fT = (e) => {
	let t = e.length;
	if (t === 0) return !1;
	let n = e.charCodeAt(0), r = e.charCodeAt(t - 1);
	if (n === 32 || r === 32 || n >= 9 && n <= 13 || n === 160 || r >= 9 && r <= 13 || r === 160) return !0;
	for (let n = 0; n < t; n++) {
		let r = e.charCodeAt(n);
		if (r >= 9 && r <= 13 || r === 160 || r === 32 && n + 1 < t && e.charCodeAt(n + 1) === 32) return !0;
	}
	return !1;
}, pT = (...e) => {
	let t = cT(e);
	if (t) return fT(t) ? dT(t) : t;
}, mT = (e) => e === !1 ? "false" : e === !0 ? "true" : e === 0 ? "0" : e, hT = (e) => {
	if (!e || typeof e != "object") return !0;
	for (let t in e) return !1;
	return !0;
}, gT = (e, t) => {
	if (e === t) return !0;
	if (!e || !t) return !1;
	let n = e, r = t, i = Object.keys(n), a = Object.keys(r);
	if (i.length !== a.length) return !1;
	for (let e = 0; e < i.length; e++) {
		let t = i[e];
		if (!a.includes(t) || n[t] !== r[t]) return !1;
	}
	return !0;
}, _T = (e, t) => {
	let n = e;
	for (let e in t) if (Object.hasOwn(t, e)) {
		let r = t[e];
		n[e] = e in n ? pT(n[e], r) : r;
	}
	return e;
}, vT = (e, t) => {
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		uT(r) ? vT(r, t) : r && t.push(r);
	}
}, yT = (...e) => {
	let t = [];
	vT(e, t);
	let n = [];
	for (let e = 0; e < t.length; e++) t[e] && n.push(t[e]);
	return n;
}, bT = (e, t) => {
	let n = e, r = t, i = {};
	for (let e in n) {
		let t = n[e];
		if (e in r) {
			let n = r[e];
			i[e] = uT(t) || uT(n) ? yT(n, t) : typeof t == "object" && typeof n == "object" && t && n ? bT(t, n) : n + " " + t;
		} else i[e] = t;
	}
	for (let e in r) e in n || (i[e] = r[e]);
	return i;
}, xT = {
	twMerge: !0,
	twMergeConfig: {}
}, ST = 256, CT = 128, wT = /* @__PURE__ */ Symbol("tv-cache-miss"), TT = (e) => e?.class != null && e.class !== "" || e?.className != null && e.className !== "", ET = (e) => {
	if (e === void 0) return "";
	if (e === null) return "null";
	if (typeof e == "string") return e;
	if (typeof e == "boolean") return e ? "true" : "false";
	if (typeof e == "number") return e === 0 ? "0" : String(e);
	if (typeof e == "bigint") return String(e);
	let t = mT(e), n = typeof t;
	if (n === "string" || n === "number" || n === "boolean" || n === "bigint") return String(t);
	if (n === "object") try {
		return JSON.stringify(t);
	} catch {
		return null;
	}
	return null;
}, DT = (e, t) => {
	if (t === void 0) return e;
	if (t === null) return e + "null";
	let n = typeof t;
	if (n === "string" || n === "number" || n === "boolean" || n === "bigint") return e + String(t);
	if (Array.isArray(t)) return e + t.join("\0");
	try {
		return e + JSON.stringify(t);
	} catch {
		return e + "?";
	}
}, OT = (e, t, n, r) => {
	let i = "", a = /* @__PURE__ */ Object.create(null);
	for (let r = 0; r < e.length; r++) {
		let o = e[r];
		a[o] = 1;
		let s = t[o];
		n && n[o] !== void 0 && (s = n[o]);
		let c = ET(s);
		if (c === null) return null;
		i += o + ":" + c + ";";
	}
	let o = [];
	for (let e in t) e === "class" || e === "className" || a[e] || (a[e] = 1, o.push(e));
	if (n) for (let e in n) e === "class" || e === "className" || a[e] || n[e] === void 0 || (a[e] = 1, o.push(e));
	o.length > 1 && o.sort();
	for (let e = 0; e < o.length; e++) {
		let r = o[e], a = t[r];
		n && n[r] !== void 0 && (a = n[r]);
		let s = ET(a);
		if (s === null) return null;
		i += r + ":" + s + ";";
	}
	return i;
}, kT = (e, t) => {
	let n = "";
	for (let t = 0; t < e.length; t++) {
		let { conditionKeys: r, source: i } = e[t];
		for (let e = 0; e < r.length; e++) {
			let t = r[e];
			n += t + "=", n = DT(n, i[t]), n += ",";
		}
		n += "c=", n = DT(n, i.class), n += "|cn=", n = DT(n, i.className), n += ";";
	}
	for (let e = 0; e < t.length; e++) {
		let { conditionKeys: r, source: i } = t[e];
		for (let e = 0; e < r.length; e++) {
			let t = r[e];
			n += t + "=", n = DT(n, i[t]), n += ",";
		}
		Array.isArray(i.slots) && (n += "slots=" + i.slots.join(",") + ","), n += "c=", n = DT(n, i.class), n += "|cn=", n = DT(n, i.className), n += ";";
	}
	return n;
}, AT = (e = ST) => {
	let t = /* @__PURE__ */ new Map(), n = null;
	return {
		get(e) {
			if (t.has(e)) return t.get(e);
			if (n?.has(e)) {
				let r = n.get(e);
				return t.set(e, r), r;
			}
			return wT;
		},
		set(r, i) {
			t.size >= e && (n = t, t = /* @__PURE__ */ new Map()), t.set(r, i);
		}
	};
}, jT = (e = ST) => {
	let t = AT(e);
	return {
		get(e) {
			return t.get(e);
		},
		set(e, n) {
			t.set(e, n);
		}
	};
}, MT = (e = CT) => {
	let t = /* @__PURE__ */ new Map(), n = null, r = 0;
	return {
		get(e, i) {
			let a = t.get(e);
			if (a) {
				let e = a.get(i);
				if (e !== void 0 || a.has(i)) return e;
			}
			if (n) {
				let a = n.get(e);
				if (a) {
					let n = a.get(i);
					if (n !== void 0 || a.has(i)) {
						let a = t.get(e);
						return a || (a = /* @__PURE__ */ new Map(), t.set(e, a)), a.has(i) || r++, a.set(i, n), n;
					}
				}
			}
			return wT;
		},
		set(i, a, o) {
			r >= e && (n = t, t = /* @__PURE__ */ new Map(), r = 0);
			let s = t.get(i);
			s || (s = /* @__PURE__ */ new Map(), t.set(i, s)), s.has(a) || r++, s.set(a, o);
		}
	};
}, NT = (e, t) => {
	let n = null;
	return (r, i) => {
		if (!TT(i)) return r;
		let a = i.class, o = i.className;
		if (a != null && a !== "" && typeof a != "string" || o != null && o !== "" && typeof o != "string") return e(t, r, a, o);
		n ??= MT();
		let s = r ?? "", c = (typeof a == "string" ? a : "") + "\0" + (typeof o == "string" ? o : ""), l = n.get(s, c);
		if (l !== wT) return l;
		let u = e(t, r, a, o);
		return n.set(s, c, u), u;
	};
};
function PT() {
	let e = null, t = {}, n = !1;
	return {
		get cachedTwMerge() {
			return e;
		},
		set cachedTwMerge(t) {
			e = t;
		},
		get cachedTwMergeConfig() {
			return t;
		},
		set cachedTwMergeConfig(e) {
			t = e;
		},
		get didTwMergeConfigChange() {
			return n;
		},
		set didTwMergeConfigChange(e) {
			n = e;
		},
		reset() {
			e = null, t = {}, n = !1;
		}
	};
}
var FT = PT(), IT = (e) => {
	!hT(e.twMergeConfig) && !gT(e.twMergeConfig, FT.cachedTwMergeConfig) && (FT.didTwMergeConfigChange = !0, FT.cachedTwMergeConfig = e.twMergeConfig);
}, LT = (e, t) => {
	let n = [];
	for (let r = 0; r < t.length; r++) {
		let i = t[r], a = e[i];
		n.push({
			key: i,
			values: a,
			isEmpty: hT(a)
		});
	}
	return n;
}, RT = (e) => {
	if (!Array.isArray(e) || e.length === 0) return [];
	let t = [];
	for (let n = 0; n < e.length; n++) {
		let r = e[n], i = [];
		for (let e in r) e !== "class" && e !== "className" && i.push(e);
		t.push({
			conditionKeys: i,
			source: r
		});
	}
	return t;
}, zT = (e) => {
	if (!Array.isArray(e) || e.length === 0) return [];
	let t = [];
	for (let n = 0; n < e.length; n++) {
		let r = e[n], i = [];
		for (let e in r) e !== "slots" && e !== "class" && e !== "className" && i.push(e);
		t.push({
			conditionKeys: i,
			source: r
		});
	}
	return t;
}, BT = (e) => {
	let t = {};
	for (let n = 0; n < e.length; n++) {
		let r = e[n], i = r.source.slots;
		if (Array.isArray(i)) for (let e = 0; e < i.length; e++) {
			let n = i[e];
			t[n] || (t[n] = []), t[n].push(r);
		}
	}
	return t;
}, VT = (e, t) => {
	let { extend: n = null, slots: r = {}, variants: i = {}, compoundVariants: a = [], compoundSlots: o = [], defaultVariants: s = {} } = e, c = {
		...xT,
		...t
	}, l = e.slots !== void 0, u = n?.base ? pT(n.base, e?.base) : e?.base, d = n?.variants && !hT(n.variants) ? bT(i, n.variants) : i, f = n?.defaultVariants && !hT(n.defaultVariants) ? {
		...n.defaultVariants,
		...s
	} : s;
	IT(c);
	let p = !n?.slots || hT(n.slots), m = l ? p && n?.base ? pT(e?.base, n.base) : typeof e?.base == "string" || e?.base == null ? e.base : pT(e.base) : void 0, h = l ? {
		base: m,
		...r
	} : {}, g = p ? h : _T({ ...n?.slots }, hT(h) ? { base: e?.base } : h), _ = !n?.compoundVariants || hT(n.compoundVariants) ? a : yT(n?.compoundVariants, a), v = !n?.compoundSlots || hT(n.compoundSlots) ? o : yT(n?.compoundSlots, o), y = Object.keys(d);
	return {
		config: c,
		extend: n,
		base: u,
		variants: d,
		defaultVariants: f,
		slots: g,
		compoundVariants: _,
		compoundSlots: v,
		compiledVariants: null,
		compiledCompoundVariants: null,
		compiledCompoundSlots: null,
		compiledCompoundSlotsBySlot: null,
		deferredError: _ && !Array.isArray(_) ? /* @__PURE__ */ TypeError(`The "compoundVariants" prop must be an array. Received: ${typeof _}`) : v && !Array.isArray(v) ? /* @__PURE__ */ TypeError(`The "compoundSlots" prop must be an array. Received: ${typeof v}`) : null,
		mode: l || !p ? "slots" : y.length === 0 ? "plain" : "variants",
		slotKeys: null,
		variantKeys: y
	};
}, HT = (e) => (e.compiledVariants === null && (e.compiledVariants = LT(e.variants, e.variantKeys), e.compiledCompoundVariants = RT(e.compoundVariants), e.compiledCompoundSlots = zT(e.compoundSlots), e.compiledCompoundSlotsBySlot = BT(e.compiledCompoundSlots), e.slotKeys = e.slots && typeof e.slots == "object" ? Object.keys(e.slots) : []), e), UT = [], WT = [], GT = [], KT = [], qT = [], JT = (e, t, n) => {
	let r = {};
	for (let t in e) r[t] = e[t];
	if (t) for (let e in t) t[e] !== void 0 && (r[e] = t[e]);
	if (n) for (let e in n) n[e] !== void 0 && (r[e] = n[e]);
	return r;
}, YT = (e) => e == null || e === !1, XT = (e, t) => {
	if (!Array.isArray(e)) return e === t || YT(e) && YT(t);
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		if (r === t || YT(r) && YT(t)) return !0;
	}
	return !1;
}, ZT = (e, t, n, r) => {
	if (e.isEmpty) return null;
	let i = r?.[e.key] ?? n?.[e.key];
	if (i === null) return null;
	let a = mT(i);
	if (typeof a == "object") return null;
	let o = t?.[e.key], s = a ?? mT(o);
	return e.values[s || "false"];
}, QT = (e, t) => {
	let { conditionKeys: n, source: r } = e;
	for (let e = 0; e < n.length; e++) {
		let i = n[e];
		if (!XT(r[i], t[i])) return !1;
	}
	return !0;
}, $T = (e, t, n) => {
	typeof n == "string" ? t === "base" && e.push(n) : n && typeof n == "object" && n[t] && e.push(n[t]);
}, eE = (e, t, n) => {
	let r = WT;
	r.length = 0;
	for (let i = 0; i < e.length; i++) {
		let a = ZT(e[i], t, n);
		a && r.push(a);
	}
	return r;
}, tE = (e, t, n, r, i) => {
	let a = WT;
	a.length = 0;
	for (let o = 0; o < t.length; o++) {
		let s = ZT(t[o], n, r, i), c = e === "base" && typeof s == "string" ? s : s && s[e];
		c && a.push(c);
	}
	return a;
}, nE = (e, t) => {
	let n = GT;
	n.length = 0;
	for (let r = 0; r < e.length; r++) {
		let i = e[r];
		QT(i, t) && (i.source.class && n.push(i.source.class), i.source.className && n.push(i.source.className));
	}
	return n;
}, rE = (e, t, n) => {
	let r = KT;
	r.length = 0;
	for (let i = 0; i < t.length; i++) {
		let a = t[i];
		QT(a, n) && ($T(r, e, a.source.class), $T(r, e, a.source.className));
	}
	return r;
}, iE = (e, t) => {
	let n = qT;
	n.length = 0;
	for (let r = 0; r < e.length; r++) {
		let i = e[r];
		QT(i, t) && (i.source.class && n.push(i.source.class), i.source.className && n.push(i.source.className));
	}
	return n;
}, aE = (e, t) => {
	let { base: n, config: r } = e, i = wT, a = NT(t, r);
	return ((e) => (i === wT && (i = t(r, n)), a(i, e)));
}, oE = (e, t) => {
	let { base: n, config: r, defaultVariants: i, deferredError: a, variantKeys: o } = e, s = e.compiledCompoundVariants, c = e.compiledVariants, l = UT, u = null, d = NT(t, r), f = 1, p = (e) => {
		let a = s.length > 0 ? nE(s, JT(i, e)) : void 0;
		return t(r, n, eE(c, i, e), a);
	};
	return ((t) => {
		if (a) throw a;
		(c === null || s === null) && (HT(e), c = e.compiledVariants, s = e.compiledCompoundVariants, l = e.compiledCompoundSlots ?? UT);
		let n;
		if (f > 0) f--, n = p(t);
		else {
			u ??= jT();
			let e = OT(o, i, t);
			if (e !== null) {
				let r = s.length > 0 || l.length > 0 ? kT(s, l) : "", i = e + "#" + r, a = u.get(i);
				a === wT ? (n = p(t), u.set(i, n)) : n = a;
			} else n = p(t);
		}
		return d(n, t);
	});
}, sE = (e, t) => {
	let { config: n, defaultVariants: r, deferredError: i, slots: a, variantKeys: o } = e, s = null, c = null, l = null, u = null, d = !1, f = null, p = null, m = 1, h = () => {
		if (l !== null) return;
		(e.compiledVariants === null || e.compiledCompoundVariants === null || e.compiledCompoundSlots === null || e.compiledCompoundSlotsBySlot === null || e.slotKeys === null) && HT(e);
		let i = e.compiledVariants;
		s = e.compiledCompoundVariants, c = e.compiledCompoundSlots;
		let o = e.compiledCompoundSlotsBySlot;
		l = e.slotKeys, d = s.length > 0 || c.length > 0, f = NT(t, n);
		let p = Array(l.length);
		for (let e = 0; e < l.length; e++) {
			let c = l[e], u = o[c] ?? UT;
			p[e] = (e, o) => {
				let l = d ? JT(r, e, o) : void 0, f = l ? rE(c, s, l) : void 0, p = l ? iE(u, l) : void 0;
				return t(n, a[c], tE(c, i, r, e, o), f, p);
			};
		}
		u = p;
	}, g = (e) => {
		let t = l, n = u, r = f, i = {};
		for (let a = 0; a < t.length; a++) {
			let o = n[a], s = o(e);
			i[t[a]] = (t) => {
				if (t == null) return s;
				let n = !1;
				for (let e in t) if (e !== "class" && e !== "className" && t[e] !== void 0) {
					n = !0;
					break;
				}
				return r(n ? o(e, t) : s, t);
			};
		}
		return i;
	};
	return ((e) => {
		if (i) throw i;
		if (h(), m > 0) return m--, g(e);
		let t = OT(o, r, e);
		if (t === null) return g(e);
		let n = d ? kT(s, c) : "", a = t + "#" + n;
		p ??= AT();
		let l = p.get(a);
		if (l !== wT) return l;
		let u = g(e);
		return p.set(a, u), u;
	});
}, cE = (e, t) => {
	if (e.mode === "plain") return aE(e, t);
	let n;
	return ((r) => (n ??= e.mode === "slots" ? sE(e, t) : oE(e, t), n(r)));
}, lE = (e, t) => {
	e.variantKeys = t.variantKeys, e.extend = t.extend, e.base = t.base, e.slots = t.slots, e.variants = t.variants, e.defaultVariants = t.defaultVariants, e.compoundSlots = t.compoundSlots, e.compoundVariants = t.compoundVariants;
}, uE = (e) => {
	let t = (t, n) => {
		let r = VT(t, n), i = cE(r, e);
		return lE(i, r), i;
	};
	return {
		tv: t,
		createTV: (e) => (n, r) => t(n, r ? bT(e, r) : e)
	};
}, dE = (e, t) => {
	let n = e.length, r = t.length, i = Array(n + r);
	for (let t = 0; t < n; t++) i[t] = e[t];
	for (let e = 0; e < r; e++) i[n + e] = t[e];
	return i;
}, fE = (e, t) => ({
	classGroupId: e,
	validator: t
}), pE = (e = /* @__PURE__ */ new Map(), t = null, n) => ({
	nextPart: e,
	validators: t,
	classGroupId: n
}), mE = "-", hE = [], gE = "arbitrary..", _E = (e) => {
	let t = bE(e), { conflictingClassGroups: n, conflictingClassGroupModifiers: r } = e;
	return {
		getClassGroupId: (e) => {
			if (e[0] === "[" && e[e.length - 1] === "]") return yE(e);
			let n = e.split(mE);
			return vE(n, +(n[0] === "" && n.length > 1), t);
		},
		getConflictingClassGroupIds: (e, t) => {
			if (t) {
				let t = r[e], i = n[e];
				return t ? i ? dE(i, t) : t : i || hE;
			}
			return n[e] || hE;
		}
	};
}, vE = (e, t, n) => {
	if (e.length - t === 0) return n.classGroupId;
	let r = e[t], i = n.nextPart.get(r);
	if (i) {
		let n = vE(e, t + 1, i);
		if (n) return n;
	}
	let a = n.validators;
	if (a === null) return;
	let o = t === 0 ? e.join(mE) : e.slice(t).join(mE), s = a.length;
	for (let e = 0; e < s; e++) {
		let t = a[e];
		if (t.validator(o)) return t.classGroupId;
	}
}, yE = (e) => {
	let t = e.slice(1, -1), n = t.indexOf(":");
	if (n === -1) return;
	let r = t.slice(0, n);
	return r ? gE + r : void 0;
}, bE = (e) => {
	let { theme: t, classGroups: n } = e;
	return xE(n, t);
}, xE = (e, t) => {
	let n = pE();
	for (let r in e) {
		let i = e[r];
		SE(i, n, r, t);
	}
	return n;
}, SE = (e, t, n, r) => {
	let i = e.length;
	for (let a = 0; a < i; a++) {
		let i = e[a];
		CE(i, t, n, r);
	}
}, CE = (e, t, n, r) => {
	typeof e == "string" ? wE(e, t, n) : typeof e == "function" ? TE(e, t, n, r) : EE(e, t, n, r);
}, wE = (e, t, n) => {
	let r = e === "" ? t : DE(t, e);
	r.classGroupId = n;
}, TE = (e, t, n, r) => {
	OE(e) ? SE(e(r), t, n, r) : (t.validators === null && (t.validators = []), t.validators.push(fE(n, e)));
}, EE = (e, t, n, r) => {
	let i = Object.entries(e), a = i.length;
	for (let e = 0; e < a; e++) {
		let [a, o] = i[e];
		SE(o, DE(t, a), n, r);
	}
}, DE = (e, t) => {
	let n = e, r = t.split(mE), i = r.length;
	for (let e = 0; e < i; e++) {
		let t = r[e], i = n.nextPart.get(t);
		i || (i = pE(), n.nextPart.set(t, i)), n = i;
	}
	return n;
}, OE = (e) => "isThemeGetter" in e && e.isThemeGetter === !0, kE = "!", AE = 58, jE = 47, ME = 91, NE = 93, PE = 40, FE = 41, IE = 33, LE = (e, t, n, r) => ({
	modifiers: e,
	hasImportantModifier: t,
	baseClassName: n,
	maybePostfixModifierPosition: r,
	isExternal: void 0
}), RE = (e) => {
	let t = [], n = 0, r = 0, i = 0, a, o = e.length;
	for (let s = 0; s < o; s++) {
		let o = e.charCodeAt(s);
		if (n === 0 && r === 0) {
			if (o === AE) {
				t.push(e.slice(i, s)), i = s + 1;
				continue;
			}
			if (o === jE) {
				a = s;
				continue;
			}
		}
		o === ME ? n++ : o === NE ? n-- : o === PE ? r++ : o === FE && r--;
	}
	let s = t.length === 0 ? e : e.slice(i), c = s, l = !1, u = s.length - 1;
	s.charCodeAt(u) === IE ? (c = s.slice(0, -1), l = !0) : s.charCodeAt(0) === IE && (c = s.slice(1), l = !0);
	let d = a && a > i ? a - i : void 0;
	return LE(t, l, c, d);
}, zE = (e) => {
	let t = new Set(e.orderSensitiveModifiers);
	return (e) => {
		let n = [], r = [];
		for (let i = 0; i < e.length; i++) {
			let a = e[i], o = a[0] === "[", s = t.has(a);
			if (o || s) {
				if (r.length > 0) {
					r.sort();
					for (let e = 0; e < r.length; e++) n.push(r[e]);
					r = [];
				}
				n.push(a);
			} else r.push(a);
		}
		if (r.length > 0) {
			r.sort();
			for (let e = 0; e < r.length; e++) n.push(r[e]);
		}
		return n;
	};
}, BE = {
	isExternal: !0,
	classId: -1,
	conflictIds: []
}, VE = 4096, HE = 16384, UE = (e) => {
	let t = zE(e), n = WE(e), { getClassGroupId: r, getConflictingClassGroupIds: i } = _E(e), a = /* @__PURE__ */ Object.create(null), o = /* @__PURE__ */ Object.create(null), s = 0, c = /* @__PURE__ */ new Int32Array(256), l = 0, u = /* @__PURE__ */ new Uint8Array(64), d = !1, f = (e) => {
		let t = [], n = e.length, r = -1;
		d = !1;
		for (let i = 0; i < n; i++) {
			let n = e.charCodeAt(i);
			n === 32 ? r !== -1 && (t.push(e.slice(r, i)), r = -1) : n >= 9 && n <= 13 ? (d = !0, r !== -1 && (t.push(e.slice(r, i)), r = -1)) : r === -1 && (r = i);
		}
		return r !== -1 && t.push(e.slice(r)), t;
	}, p = /* @__PURE__ */ new Map(), m = 0, h = (e) => {
		let t = p.get(e);
		if (t === void 0 && (t = m++, p.set(e, t), t >= c.length)) {
			let e = new Int32Array(c.length * 2);
			e.set(c), c = e;
		}
		return t;
	}, g = (e) => {
		let { isExternal: a, modifiers: o, hasImportantModifier: s, baseClassName: c, maybePostfixModifierPosition: l } = RE(e);
		if (a) return BE;
		let u = !!l, d;
		if (u) {
			let e = c.substring(0, l);
			d = r(e);
			let t = d && n[d] ? r(c) : void 0;
			t && t !== d && (d = t, u = !1);
		} else d = r(c);
		if (!d) {
			if (!u || (d = r(c), !d)) return BE;
			u = !1;
		}
		let f = o.length === 0 ? "" : o.length === 1 ? o[0] : t(o).join(":"), p = s ? f + kE : f, m = i(d, u), g = [];
		for (let e = 0; e < m.length; e++) g.push(h(p + m[e]));
		return {
			isExternal: !1,
			classId: h(p + d),
			conflictIds: g
		};
	}, _ = (e) => {
		let t = a[e];
		return t === void 0 && (t = o[e], t === void 0 && (t = g(e)), a[e] = t, ++s > VE && (s = 0, o = a, a = /* @__PURE__ */ Object.create(null))), t;
	};
	return {
		parseClassName: RE,
		sortModifiers: t,
		postfixLookupClassGroupIds: n,
		getClassGroupId: r,
		getConflictingClassGroupIds: i,
		getClassDescriptor: _,
		mergeClassList: (e) => {
			let t = f(e), n = t.length;
			if (n === 1) return t[0];
			m > HE && (p.clear(), m = 0, a = /* @__PURE__ */ Object.create(null), o = /* @__PURE__ */ Object.create(null), s = 0), l = l + 1 | 0, l === 0 && (l = 1);
			let r = l;
			if (n > u.length) {
				let e = u.length;
				for (; e < n;) e *= 2;
				u = new Uint8Array(e);
			}
			let i = !1, h = 0;
			for (let e = n - 1; e >= 0; --e) {
				let n = t[e];
				h += n.length;
				let a = _(n);
				if (a.isExternal) {
					u[e] = 1;
					continue;
				}
				let o = a.classId;
				if (c[o] === r) {
					u[e] = 0, i = !0;
					continue;
				}
				c[o] = r;
				let s = a.conflictIds;
				for (let e = 0; e < s.length; e++) c[s[e]] = r;
				u[e] = 1;
			}
			if (!i && !d && e.length === h + n - 1) return e;
			let g = "";
			for (let e = 0; e < n; e++) u[e] === 1 && (g && (g += " "), g += t[e]);
			return g;
		}
	};
}, WE = (e) => {
	let t = /* @__PURE__ */ Object.create(null), n = e.postfixLookupClassGroups;
	if (n) for (let e = 0; e < n.length; e++) t[n[e]] = !0;
	return t;
}, GE = 500, KE = (e) => {
	let t, n, r = /* @__PURE__ */ Object.create(null), i = /* @__PURE__ */ Object.create(null), a = 0, o = (r) => (t = UE(e()), n = t.mergeClassList, c.mergeString = s, s(r)), s = (e) => {
		let t = r[e];
		return t === void 0 && (t = i[e], t === void 0 && (t = n(e)), r[e] = t, ++a > GE && (a = 0, i = r, r = /* @__PURE__ */ Object.create(null))), t;
	}, c = (...e) => c.mergeString(cT(e));
	return c.mergeString = o, c;
}, qE = [], JE = (e) => {
	let t = (t) => t[e] || qE;
	return t.isThemeGetter = !0, t;
}, YE = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, XE = /^\((?:(\w[\w-]*):)?(.+)\)$/i, ZE = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/, QE = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, $E = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, eD = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/, tD = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, nD = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, rD = Number, iD = Number.isNaN, aD = Number.isInteger, oD = (e) => ZE.test(e), sD = (e) => !!e && !iD(rD(e)), cD = (e) => !!e && aD(rD(e)), lD = (e) => e.endsWith("%") && sD(e.slice(0, -1)), uD = (e) => QE.test(e), dD = () => !0, fD = (e) => $E.test(e) && !eD.test(e), pD = () => !1, mD = (e) => tD.test(e), hD = (e) => nD.test(e), gD = (e) => !Q(e) && !$(e), _D = (e) => e.startsWith("@container") && (e[10] === "/" && e[11] !== void 0 || e[11] === "s" && e[16] !== void 0 && e.startsWith("-size/", 10) || e[11] === "n" && e[18] !== void 0 && e.startsWith("-normal/", 10)), vD = (e) => ND(e, LD, pD), Q = (e) => YE.test(e), yD = (e) => ND(e, RD, fD), bD = (e) => ND(e, zD, sD), xD = (e) => ND(e, VD, dD), SD = (e) => ND(e, BD, pD), CD = (e) => ND(e, FD, pD), wD = (e) => ND(e, ID, hD), TD = (e) => ND(e, HD, mD), $ = (e) => XE.test(e), ED = (e) => PD(e, RD), DD = (e) => PD(e, BD), OD = (e) => PD(e, FD), kD = (e) => PD(e, LD), AD = (e) => PD(e, ID), jD = (e) => PD(e, HD, !0), MD = (e) => PD(e, VD, !0), ND = (e, t, n) => {
	let r = YE.exec(e);
	return r ? r[1] ? t(r[1]) : n(r[2]) : !1;
}, PD = (e, t, n = !1) => {
	let r = XE.exec(e);
	return r ? r[1] ? t(r[1]) : n : !1;
}, FD = (e) => e === "position" || e === "percentage", ID = (e) => e === "image" || e === "url", LD = (e) => e === "length" || e === "size" || e === "bg-size", RD = (e) => e === "length", zD = (e) => e === "number", BD = (e) => e === "family-name", VD = (e) => e === "number" || e === "weight", HD = (e) => e === "shadow", UD = () => {
	let e = JE("color"), t = JE("font"), n = JE("text"), r = JE("font-weight"), i = JE("tracking"), a = JE("leading"), o = JE("breakpoint"), s = JE("container"), c = JE("spacing"), l = JE("radius"), u = JE("shadow"), d = JE("inset-shadow"), f = JE("text-shadow"), p = JE("drop-shadow"), m = JE("blur"), h = JE("perspective"), g = JE("aspect"), _ = JE("ease"), v = JE("animate"), y = () => [
		"auto",
		"avoid",
		"all",
		"avoid-page",
		"page",
		"left",
		"right",
		"column"
	], b = () => [
		"center",
		"top",
		"bottom",
		"left",
		"right",
		"top-left",
		"left-top",
		"top-right",
		"right-top",
		"bottom-right",
		"right-bottom",
		"bottom-left",
		"left-bottom"
	], x = () => [
		...b(),
		$,
		Q
	], S = () => [
		"auto",
		"hidden",
		"clip",
		"visible",
		"scroll"
	], C = () => [
		"auto",
		"contain",
		"none"
	], w = () => [
		$,
		Q,
		c
	], T = () => [
		oD,
		"full",
		"auto",
		...w()
	], E = () => [
		cD,
		"none",
		"subgrid",
		$,
		Q
	], ee = () => [
		"auto",
		{ span: [
			"full",
			cD,
			$,
			Q
		] },
		cD,
		$,
		Q
	], te = () => [
		cD,
		"auto",
		$,
		Q
	], D = () => [
		"auto",
		"min",
		"max",
		"fr",
		$,
		Q
	], ne = () => [
		"start",
		"end",
		"center",
		"between",
		"around",
		"evenly",
		"stretch",
		"baseline",
		"center-safe",
		"end-safe"
	], O = () => [
		"start",
		"end",
		"center",
		"stretch",
		"center-safe",
		"end-safe"
	], re = () => ["auto", ...w()], k = () => [
		oD,
		"auto",
		"full",
		"dvw",
		"dvh",
		"lvw",
		"lvh",
		"svw",
		"svh",
		"min",
		"max",
		"fit",
		...w()
	], A = () => [
		oD,
		"screen",
		"full",
		"dvw",
		"lvw",
		"svw",
		"min",
		"max",
		"fit",
		...w()
	], j = () => [
		oD,
		"screen",
		"full",
		"lh",
		"dvh",
		"lvh",
		"svh",
		"min",
		"max",
		"fit",
		...w()
	], M = () => [
		e,
		$,
		Q
	], ie = () => [
		...b(),
		OD,
		CD,
		{ position: [$, Q] }
	], ae = () => ["no-repeat", { repeat: [
		"",
		"x",
		"y",
		"space",
		"round"
	] }], oe = () => [
		"auto",
		"cover",
		"contain",
		kD,
		vD,
		{ size: [$, Q] }
	], se = () => [
		lD,
		ED,
		yD
	], N = () => [
		"",
		"none",
		"full",
		l,
		$,
		Q
	], ce = () => [
		"",
		sD,
		ED,
		yD
	], le = () => [
		"solid",
		"dashed",
		"dotted",
		"double"
	], ue = () => [
		"normal",
		"multiply",
		"screen",
		"overlay",
		"darken",
		"lighten",
		"color-dodge",
		"color-burn",
		"hard-light",
		"soft-light",
		"difference",
		"exclusion",
		"hue",
		"saturation",
		"color",
		"luminosity"
	], de = () => [
		sD,
		lD,
		OD,
		CD
	], fe = () => [
		"",
		"none",
		m,
		$,
		Q
	], pe = () => [
		"none",
		sD,
		$,
		Q
	], me = () => [
		"none",
		sD,
		$,
		Q
	], he = () => [
		sD,
		$,
		Q
	], ge = () => [
		oD,
		"full",
		...w()
	];
	return {
		theme: {
			animate: [
				"spin",
				"ping",
				"pulse",
				"bounce"
			],
			aspect: ["video"],
			blur: [uD],
			breakpoint: [uD],
			color: [dD],
			container: [uD],
			"drop-shadow": [uD],
			ease: [
				"in",
				"out",
				"in-out"
			],
			font: [gD],
			"font-weight": [
				"thin",
				"extralight",
				"light",
				"normal",
				"medium",
				"semibold",
				"bold",
				"extrabold",
				"black"
			],
			"inset-shadow": [uD],
			leading: [
				"none",
				"tight",
				"snug",
				"normal",
				"relaxed",
				"loose"
			],
			perspective: [
				"dramatic",
				"near",
				"normal",
				"midrange",
				"distant",
				"none"
			],
			radius: [uD],
			shadow: [uD],
			spacing: ["px", sD],
			text: [uD],
			"text-shadow": [uD],
			tracking: [
				"tighter",
				"tight",
				"normal",
				"wide",
				"wider",
				"widest"
			]
		},
		classGroups: {
			aspect: [{ aspect: [
				"auto",
				"square",
				oD,
				Q,
				$,
				g
			] }],
			container: ["container"],
			"container-type": [{ "@container": [
				"",
				"normal",
				"size",
				$,
				Q
			] }],
			"container-named": [_D],
			columns: [{ columns: [
				sD,
				Q,
				$,
				s
			] }],
			"break-after": [{ "break-after": y() }],
			"break-before": [{ "break-before": y() }],
			"break-inside": [{ "break-inside": [
				"auto",
				"avoid",
				"avoid-page",
				"avoid-column"
			] }],
			"box-decoration": [{ "box-decoration": ["slice", "clone"] }],
			box: [{ box: ["border", "content"] }],
			display: [
				"block",
				"inline-block",
				"inline",
				"flex",
				"inline-flex",
				"table",
				"inline-table",
				"table-caption",
				"table-cell",
				"table-column",
				"table-column-group",
				"table-footer-group",
				"table-header-group",
				"table-row-group",
				"table-row",
				"flow-root",
				"grid",
				"inline-grid",
				"contents",
				"list-item",
				"hidden"
			],
			sr: ["sr-only", "not-sr-only"],
			float: [{ float: [
				"right",
				"left",
				"none",
				"start",
				"end"
			] }],
			clear: [{ clear: [
				"left",
				"right",
				"both",
				"none",
				"start",
				"end"
			] }],
			isolation: ["isolate", "isolation-auto"],
			"object-fit": [{ object: [
				"contain",
				"cover",
				"fill",
				"none",
				"scale-down"
			] }],
			"object-position": [{ object: x() }],
			overflow: [{ overflow: S() }],
			"overflow-x": [{ "overflow-x": S() }],
			"overflow-y": [{ "overflow-y": S() }],
			overscroll: [{ overscroll: C() }],
			"overscroll-x": [{ "overscroll-x": C() }],
			"overscroll-y": [{ "overscroll-y": C() }],
			position: [
				"static",
				"fixed",
				"absolute",
				"relative",
				"sticky"
			],
			inset: [{ inset: T() }],
			"inset-x": [{ "inset-x": T() }],
			"inset-y": [{ "inset-y": T() }],
			start: [{
				"inset-s": T(),
				start: T()
			}],
			end: [{
				"inset-e": T(),
				end: T()
			}],
			"inset-bs": [{ "inset-bs": T() }],
			"inset-be": [{ "inset-be": T() }],
			top: [{ top: T() }],
			right: [{ right: T() }],
			bottom: [{ bottom: T() }],
			left: [{ left: T() }],
			visibility: [
				"visible",
				"invisible",
				"collapse"
			],
			z: [{ z: [
				cD,
				"auto",
				$,
				Q
			] }],
			basis: [{ basis: [
				oD,
				"full",
				"auto",
				s,
				...w()
			] }],
			"flex-direction": [{ flex: [
				"row",
				"row-reverse",
				"col",
				"col-reverse"
			] }],
			"flex-wrap": [{ flex: [
				"nowrap",
				"wrap",
				"wrap-reverse"
			] }],
			flex: [{ flex: [
				sD,
				oD,
				"auto",
				"initial",
				"none",
				Q
			] }],
			grow: [{ grow: [
				"",
				sD,
				$,
				Q
			] }],
			shrink: [{ shrink: [
				"",
				sD,
				$,
				Q
			] }],
			order: [{ order: [
				cD,
				"first",
				"last",
				"none",
				$,
				Q
			] }],
			"grid-cols": [{ "grid-cols": E() }],
			"col-start-end": [{ col: ee() }],
			"col-start": [{ "col-start": te() }],
			"col-end": [{ "col-end": te() }],
			"grid-rows": [{ "grid-rows": E() }],
			"row-start-end": [{ row: ee() }],
			"row-start": [{ "row-start": te() }],
			"row-end": [{ "row-end": te() }],
			"grid-flow": [{ "grid-flow": [
				"row",
				"col",
				"dense",
				"row-dense",
				"col-dense"
			] }],
			"auto-cols": [{ "auto-cols": D() }],
			"auto-rows": [{ "auto-rows": D() }],
			gap: [{ gap: w() }],
			"gap-x": [{ "gap-x": w() }],
			"gap-y": [{ "gap-y": w() }],
			"justify-content": [{ justify: [...ne(), "normal"] }],
			"justify-items": [{ "justify-items": [...O(), "normal"] }],
			"justify-self": [{ "justify-self": ["auto", ...O()] }],
			"align-content": [{ content: ["normal", ...ne()] }],
			"align-items": [{ items: [...O(), { baseline: ["", "last"] }] }],
			"align-self": [{ self: [
				"auto",
				...O(),
				{ baseline: ["", "last"] }
			] }],
			"place-content": [{ "place-content": ne() }],
			"place-items": [{ "place-items": [...O(), "baseline"] }],
			"place-self": [{ "place-self": ["auto", ...O()] }],
			p: [{ p: w() }],
			px: [{ px: w() }],
			py: [{ py: w() }],
			ps: [{ ps: w() }],
			pe: [{ pe: w() }],
			pbs: [{ pbs: w() }],
			pbe: [{ pbe: w() }],
			pt: [{ pt: w() }],
			pr: [{ pr: w() }],
			pb: [{ pb: w() }],
			pl: [{ pl: w() }],
			m: [{ m: re() }],
			mx: [{ mx: re() }],
			my: [{ my: re() }],
			ms: [{ ms: re() }],
			me: [{ me: re() }],
			mbs: [{ mbs: re() }],
			mbe: [{ mbe: re() }],
			mt: [{ mt: re() }],
			mr: [{ mr: re() }],
			mb: [{ mb: re() }],
			ml: [{ ml: re() }],
			"space-x": [{ "space-x": w() }],
			"space-x-reverse": ["space-x-reverse"],
			"space-y": [{ "space-y": w() }],
			"space-y-reverse": ["space-y-reverse"],
			size: [{ size: k() }],
			"inline-size": [{ inline: ["auto", ...A()] }],
			"min-inline-size": [{ "min-inline": ["auto", ...A()] }],
			"max-inline-size": [{ "max-inline": ["none", ...A()] }],
			"block-size": [{ block: ["auto", ...j()] }],
			"min-block-size": [{ "min-block": ["auto", ...j()] }],
			"max-block-size": [{ "max-block": ["none", ...j()] }],
			w: [{ w: [
				s,
				"screen",
				...k()
			] }],
			"min-w": [{ "min-w": [
				s,
				"screen",
				"none",
				...k()
			] }],
			"max-w": [{ "max-w": [
				s,
				"screen",
				"none",
				"prose",
				{ screen: [o] },
				...k()
			] }],
			h: [{ h: [
				"screen",
				"lh",
				...k()
			] }],
			"min-h": [{ "min-h": [
				"screen",
				"lh",
				"none",
				...k()
			] }],
			"max-h": [{ "max-h": [
				"screen",
				"lh",
				...k()
			] }],
			"font-size": [{ text: [
				"base",
				n,
				ED,
				yD
			] }],
			"font-smoothing": ["antialiased", "subpixel-antialiased"],
			"font-style": ["italic", "not-italic"],
			"font-weight": [{ font: [
				r,
				MD,
				xD
			] }],
			"font-stretch": [{ "font-stretch": [
				"ultra-condensed",
				"extra-condensed",
				"condensed",
				"semi-condensed",
				"normal",
				"semi-expanded",
				"expanded",
				"extra-expanded",
				"ultra-expanded",
				lD,
				Q
			] }],
			"font-family": [{ font: [
				DD,
				SD,
				t
			] }],
			"font-features": [{ "font-features": [Q] }],
			"fvn-normal": ["normal-nums"],
			"fvn-ordinal": ["ordinal"],
			"fvn-slashed-zero": ["slashed-zero"],
			"fvn-figure": ["lining-nums", "oldstyle-nums"],
			"fvn-spacing": ["proportional-nums", "tabular-nums"],
			"fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
			tracking: [{ tracking: [
				i,
				$,
				Q
			] }],
			"line-clamp": [{ "line-clamp": [
				sD,
				"none",
				$,
				bD
			] }],
			leading: [{ leading: [a, ...w()] }],
			"list-image": [{ "list-image": [
				"none",
				$,
				Q
			] }],
			"list-style-position": [{ list: ["inside", "outside"] }],
			"list-style-type": [{ list: [
				"disc",
				"decimal",
				"none",
				$,
				Q
			] }],
			"text-alignment": [{ text: [
				"left",
				"center",
				"right",
				"justify",
				"start",
				"end"
			] }],
			"placeholder-color": [{ placeholder: M() }],
			"text-color": [{ text: M() }],
			"text-decoration": [
				"underline",
				"overline",
				"line-through",
				"no-underline"
			],
			"text-decoration-style": [{ decoration: [...le(), "wavy"] }],
			"text-decoration-thickness": [{ decoration: [
				sD,
				"from-font",
				"auto",
				$,
				yD
			] }],
			"text-decoration-color": [{ decoration: M() }],
			"underline-offset": [{ "underline-offset": [
				sD,
				"auto",
				$,
				Q
			] }],
			"text-transform": [
				"uppercase",
				"lowercase",
				"capitalize",
				"normal-case"
			],
			"text-overflow": [
				"truncate",
				"text-ellipsis",
				"text-clip"
			],
			"text-wrap": [{ text: [
				"wrap",
				"nowrap",
				"balance",
				"pretty"
			] }],
			indent: [{ indent: w() }],
			"tab-size": [{ tab: [
				cD,
				$,
				Q
			] }],
			"vertical-align": [{ align: [
				"baseline",
				"top",
				"middle",
				"bottom",
				"text-top",
				"text-bottom",
				"sub",
				"super",
				$,
				Q
			] }],
			whitespace: [{ whitespace: [
				"normal",
				"nowrap",
				"pre",
				"pre-line",
				"pre-wrap",
				"break-spaces"
			] }],
			break: [{ break: [
				"normal",
				"words",
				"all",
				"keep"
			] }],
			wrap: [{ wrap: [
				"break-word",
				"anywhere",
				"normal"
			] }],
			hyphens: [{ hyphens: [
				"none",
				"manual",
				"auto"
			] }],
			content: [{ content: [
				"none",
				$,
				Q
			] }],
			"bg-attachment": [{ bg: [
				"fixed",
				"local",
				"scroll"
			] }],
			"bg-clip": [{ "bg-clip": [
				"border",
				"padding",
				"content",
				"text"
			] }],
			"bg-origin": [{ "bg-origin": [
				"border",
				"padding",
				"content"
			] }],
			"bg-position": [{ bg: ie() }],
			"bg-repeat": [{ bg: ae() }],
			"bg-size": [{ bg: oe() }],
			"bg-image": [{ bg: [
				"none",
				{
					linear: [
						{ to: [
							"t",
							"tr",
							"r",
							"br",
							"b",
							"bl",
							"l",
							"tl"
						] },
						cD,
						$,
						Q
					],
					radial: [
						"",
						$,
						Q
					],
					conic: [
						cD,
						$,
						Q
					]
				},
				AD,
				wD
			] }],
			"bg-color": [{ bg: M() }],
			"gradient-from-pos": [{ from: se() }],
			"gradient-via-pos": [{ via: se() }],
			"gradient-to-pos": [{ to: se() }],
			"gradient-from": [{ from: M() }],
			"gradient-via": [{ via: M() }],
			"gradient-to": [{ to: M() }],
			rounded: [{ rounded: N() }],
			"rounded-s": [{ "rounded-s": N() }],
			"rounded-e": [{ "rounded-e": N() }],
			"rounded-t": [{ "rounded-t": N() }],
			"rounded-r": [{ "rounded-r": N() }],
			"rounded-b": [{ "rounded-b": N() }],
			"rounded-l": [{ "rounded-l": N() }],
			"rounded-ss": [{ "rounded-ss": N() }],
			"rounded-se": [{ "rounded-se": N() }],
			"rounded-ee": [{ "rounded-ee": N() }],
			"rounded-es": [{ "rounded-es": N() }],
			"rounded-tl": [{ "rounded-tl": N() }],
			"rounded-tr": [{ "rounded-tr": N() }],
			"rounded-br": [{ "rounded-br": N() }],
			"rounded-bl": [{ "rounded-bl": N() }],
			"border-w": [{ border: ce() }],
			"border-w-x": [{ "border-x": ce() }],
			"border-w-y": [{ "border-y": ce() }],
			"border-w-s": [{ "border-s": ce() }],
			"border-w-e": [{ "border-e": ce() }],
			"border-w-bs": [{ "border-bs": ce() }],
			"border-w-be": [{ "border-be": ce() }],
			"border-w-t": [{ "border-t": ce() }],
			"border-w-r": [{ "border-r": ce() }],
			"border-w-b": [{ "border-b": ce() }],
			"border-w-l": [{ "border-l": ce() }],
			"divide-x": [{ "divide-x": ce() }],
			"divide-x-reverse": ["divide-x-reverse"],
			"divide-y": [{ "divide-y": ce() }],
			"divide-y-reverse": ["divide-y-reverse"],
			"border-style": [{ border: [
				...le(),
				"hidden",
				"none"
			] }],
			"divide-style": [{ divide: [
				...le(),
				"hidden",
				"none"
			] }],
			"border-color": [{ border: M() }],
			"border-color-x": [{ "border-x": M() }],
			"border-color-y": [{ "border-y": M() }],
			"border-color-s": [{ "border-s": M() }],
			"border-color-e": [{ "border-e": M() }],
			"border-color-bs": [{ "border-bs": M() }],
			"border-color-be": [{ "border-be": M() }],
			"border-color-t": [{ "border-t": M() }],
			"border-color-r": [{ "border-r": M() }],
			"border-color-b": [{ "border-b": M() }],
			"border-color-l": [{ "border-l": M() }],
			"divide-color": [{ divide: M() }],
			"outline-style": [{ outline: [
				...le(),
				"none",
				"hidden"
			] }],
			"outline-offset": [{ "outline-offset": [
				sD,
				$,
				Q
			] }],
			"outline-w": [{ outline: [
				"",
				sD,
				ED,
				yD
			] }],
			"outline-color": [{ outline: M() }],
			shadow: [{ shadow: [
				"",
				"none",
				u,
				jD,
				TD
			] }],
			"shadow-color": [{ shadow: M() }],
			"inset-shadow": [{ "inset-shadow": [
				"none",
				d,
				jD,
				TD
			] }],
			"inset-shadow-color": [{ "inset-shadow": M() }],
			"ring-w": [{ ring: ce() }],
			"ring-w-inset": ["ring-inset"],
			"ring-color": [{ ring: M() }],
			"ring-offset-w": [{ "ring-offset": [sD, yD] }],
			"ring-offset-color": [{ "ring-offset": M() }],
			"inset-ring-w": [{ "inset-ring": ce() }],
			"inset-ring-color": [{ "inset-ring": M() }],
			"text-shadow": [{ "text-shadow": [
				"none",
				f,
				jD,
				TD
			] }],
			"text-shadow-color": [{ "text-shadow": M() }],
			opacity: [{ opacity: [
				sD,
				$,
				Q
			] }],
			"mix-blend": [{ "mix-blend": [
				...ue(),
				"plus-darker",
				"plus-lighter"
			] }],
			"bg-blend": [{ "bg-blend": ue() }],
			"mask-clip": [{ "mask-clip": [
				"border",
				"padding",
				"content",
				"fill",
				"stroke",
				"view"
			] }, "mask-no-clip"],
			"mask-composite": [{ mask: [
				"add",
				"subtract",
				"intersect",
				"exclude"
			] }],
			"mask-image-linear-pos": [{ "mask-linear": [sD] }],
			"mask-image-linear-from-pos": [{ "mask-linear-from": de() }],
			"mask-image-linear-to-pos": [{ "mask-linear-to": de() }],
			"mask-image-linear-from-color": [{ "mask-linear-from": M() }],
			"mask-image-linear-to-color": [{ "mask-linear-to": M() }],
			"mask-image-t-from-pos": [{ "mask-t-from": de() }],
			"mask-image-t-to-pos": [{ "mask-t-to": de() }],
			"mask-image-t-from-color": [{ "mask-t-from": M() }],
			"mask-image-t-to-color": [{ "mask-t-to": M() }],
			"mask-image-r-from-pos": [{ "mask-r-from": de() }],
			"mask-image-r-to-pos": [{ "mask-r-to": de() }],
			"mask-image-r-from-color": [{ "mask-r-from": M() }],
			"mask-image-r-to-color": [{ "mask-r-to": M() }],
			"mask-image-b-from-pos": [{ "mask-b-from": de() }],
			"mask-image-b-to-pos": [{ "mask-b-to": de() }],
			"mask-image-b-from-color": [{ "mask-b-from": M() }],
			"mask-image-b-to-color": [{ "mask-b-to": M() }],
			"mask-image-l-from-pos": [{ "mask-l-from": de() }],
			"mask-image-l-to-pos": [{ "mask-l-to": de() }],
			"mask-image-l-from-color": [{ "mask-l-from": M() }],
			"mask-image-l-to-color": [{ "mask-l-to": M() }],
			"mask-image-x-from-pos": [{ "mask-x-from": de() }],
			"mask-image-x-to-pos": [{ "mask-x-to": de() }],
			"mask-image-x-from-color": [{ "mask-x-from": M() }],
			"mask-image-x-to-color": [{ "mask-x-to": M() }],
			"mask-image-y-from-pos": [{ "mask-y-from": de() }],
			"mask-image-y-to-pos": [{ "mask-y-to": de() }],
			"mask-image-y-from-color": [{ "mask-y-from": M() }],
			"mask-image-y-to-color": [{ "mask-y-to": M() }],
			"mask-image-radial": [{ "mask-radial": [$, Q] }],
			"mask-image-radial-from-pos": [{ "mask-radial-from": de() }],
			"mask-image-radial-to-pos": [{ "mask-radial-to": de() }],
			"mask-image-radial-from-color": [{ "mask-radial-from": M() }],
			"mask-image-radial-to-color": [{ "mask-radial-to": M() }],
			"mask-image-radial-shape": [{ "mask-radial": ["circle", "ellipse"] }],
			"mask-image-radial-size": [{ "mask-radial": [{
				closest: ["side", "corner"],
				farthest: ["side", "corner"]
			}] }],
			"mask-image-radial-pos": [{ "mask-radial-at": b() }],
			"mask-image-conic-pos": [{ "mask-conic": [sD] }],
			"mask-image-conic-from-pos": [{ "mask-conic-from": de() }],
			"mask-image-conic-to-pos": [{ "mask-conic-to": de() }],
			"mask-image-conic-from-color": [{ "mask-conic-from": M() }],
			"mask-image-conic-to-color": [{ "mask-conic-to": M() }],
			"mask-mode": [{ mask: [
				"alpha",
				"luminance",
				"match"
			] }],
			"mask-origin": [{ "mask-origin": [
				"border",
				"padding",
				"content",
				"fill",
				"stroke",
				"view"
			] }],
			"mask-position": [{ mask: ie() }],
			"mask-repeat": [{ mask: ae() }],
			"mask-size": [{ mask: oe() }],
			"mask-type": [{ "mask-type": ["alpha", "luminance"] }],
			"mask-image": [{ mask: [
				"none",
				$,
				Q
			] }],
			filter: [{ filter: [
				"",
				"none",
				$,
				Q
			] }],
			blur: [{ blur: fe() }],
			brightness: [{ brightness: [
				sD,
				$,
				Q
			] }],
			contrast: [{ contrast: [
				sD,
				$,
				Q
			] }],
			"drop-shadow": [{ "drop-shadow": [
				"",
				"none",
				p,
				jD,
				TD
			] }],
			"drop-shadow-color": [{ "drop-shadow": M() }],
			grayscale: [{ grayscale: [
				"",
				sD,
				$,
				Q
			] }],
			"hue-rotate": [{ "hue-rotate": [
				sD,
				$,
				Q
			] }],
			invert: [{ invert: [
				"",
				sD,
				$,
				Q
			] }],
			saturate: [{ saturate: [
				sD,
				$,
				Q
			] }],
			sepia: [{ sepia: [
				"",
				sD,
				$,
				Q
			] }],
			"backdrop-filter": [{ "backdrop-filter": [
				"",
				"none",
				$,
				Q
			] }],
			"backdrop-blur": [{ "backdrop-blur": fe() }],
			"backdrop-brightness": [{ "backdrop-brightness": [
				sD,
				$,
				Q
			] }],
			"backdrop-contrast": [{ "backdrop-contrast": [
				sD,
				$,
				Q
			] }],
			"backdrop-grayscale": [{ "backdrop-grayscale": [
				"",
				sD,
				$,
				Q
			] }],
			"backdrop-hue-rotate": [{ "backdrop-hue-rotate": [
				sD,
				$,
				Q
			] }],
			"backdrop-invert": [{ "backdrop-invert": [
				"",
				sD,
				$,
				Q
			] }],
			"backdrop-opacity": [{ "backdrop-opacity": [
				sD,
				$,
				Q
			] }],
			"backdrop-saturate": [{ "backdrop-saturate": [
				sD,
				$,
				Q
			] }],
			"backdrop-sepia": [{ "backdrop-sepia": [
				"",
				sD,
				$,
				Q
			] }],
			"border-collapse": [{ border: ["collapse", "separate"] }],
			"border-spacing": [{ "border-spacing": w() }],
			"border-spacing-x": [{ "border-spacing-x": w() }],
			"border-spacing-y": [{ "border-spacing-y": w() }],
			"table-layout": [{ table: ["auto", "fixed"] }],
			caption: [{ caption: ["top", "bottom"] }],
			transition: [{ transition: [
				"",
				"all",
				"colors",
				"opacity",
				"shadow",
				"transform",
				"none",
				$,
				Q
			] }],
			"transition-behavior": [{ transition: ["normal", "discrete"] }],
			duration: [{ duration: [
				sD,
				"initial",
				$,
				Q
			] }],
			ease: [{ ease: [
				"linear",
				"initial",
				_,
				$,
				Q
			] }],
			delay: [{ delay: [
				sD,
				$,
				Q
			] }],
			animate: [{ animate: [
				"none",
				v,
				$,
				Q
			] }],
			backface: [{ backface: ["hidden", "visible"] }],
			perspective: [{ perspective: [
				h,
				$,
				Q
			] }],
			"perspective-origin": [{ "perspective-origin": x() }],
			rotate: [{ rotate: pe() }],
			"rotate-x": [{ "rotate-x": pe() }],
			"rotate-y": [{ "rotate-y": pe() }],
			"rotate-z": [{ "rotate-z": pe() }],
			scale: [{ scale: me() }],
			"scale-x": [{ "scale-x": me() }],
			"scale-y": [{ "scale-y": me() }],
			"scale-z": [{ "scale-z": me() }],
			"scale-3d": ["scale-3d"],
			skew: [{ skew: he() }],
			"skew-x": [{ "skew-x": he() }],
			"skew-y": [{ "skew-y": he() }],
			transform: [{ transform: [
				$,
				Q,
				"",
				"none",
				"gpu",
				"cpu"
			] }],
			"transform-origin": [{ origin: x() }],
			"transform-style": [{ transform: ["3d", "flat"] }],
			translate: [{ translate: ge() }],
			"translate-x": [{ "translate-x": ge() }],
			"translate-y": [{ "translate-y": ge() }],
			"translate-z": [{ "translate-z": ge() }],
			"translate-none": ["translate-none"],
			zoom: [{ zoom: [
				cD,
				$,
				Q
			] }],
			accent: [{ accent: M() }],
			appearance: [{ appearance: ["none", "auto"] }],
			"caret-color": [{ caret: M() }],
			"color-scheme": [{ scheme: [
				"normal",
				"dark",
				"light",
				"light-dark",
				"only-dark",
				"only-light"
			] }],
			cursor: [{ cursor: [
				"auto",
				"default",
				"pointer",
				"wait",
				"text",
				"move",
				"help",
				"not-allowed",
				"none",
				"context-menu",
				"progress",
				"cell",
				"crosshair",
				"vertical-text",
				"alias",
				"copy",
				"no-drop",
				"grab",
				"grabbing",
				"all-scroll",
				"col-resize",
				"row-resize",
				"n-resize",
				"e-resize",
				"s-resize",
				"w-resize",
				"ne-resize",
				"nw-resize",
				"se-resize",
				"sw-resize",
				"ew-resize",
				"ns-resize",
				"nesw-resize",
				"nwse-resize",
				"zoom-in",
				"zoom-out",
				$,
				Q
			] }],
			"field-sizing": [{ "field-sizing": ["fixed", "content"] }],
			"pointer-events": [{ "pointer-events": ["auto", "none"] }],
			resize: [{ resize: [
				"none",
				"",
				"y",
				"x"
			] }],
			"scroll-behavior": [{ scroll: ["auto", "smooth"] }],
			"scrollbar-thumb-color": [{ "scrollbar-thumb": M() }],
			"scrollbar-track-color": [{ "scrollbar-track": M() }],
			"scrollbar-gutter": [{ "scrollbar-gutter": [
				"auto",
				"stable",
				"both"
			] }],
			"scrollbar-w": [{ scrollbar: [
				"auto",
				"thin",
				"none"
			] }],
			"scroll-m": [{ "scroll-m": w() }],
			"scroll-mx": [{ "scroll-mx": w() }],
			"scroll-my": [{ "scroll-my": w() }],
			"scroll-ms": [{ "scroll-ms": w() }],
			"scroll-me": [{ "scroll-me": w() }],
			"scroll-mbs": [{ "scroll-mbs": w() }],
			"scroll-mbe": [{ "scroll-mbe": w() }],
			"scroll-mt": [{ "scroll-mt": w() }],
			"scroll-mr": [{ "scroll-mr": w() }],
			"scroll-mb": [{ "scroll-mb": w() }],
			"scroll-ml": [{ "scroll-ml": w() }],
			"scroll-p": [{ "scroll-p": w() }],
			"scroll-px": [{ "scroll-px": w() }],
			"scroll-py": [{ "scroll-py": w() }],
			"scroll-ps": [{ "scroll-ps": w() }],
			"scroll-pe": [{ "scroll-pe": w() }],
			"scroll-pbs": [{ "scroll-pbs": w() }],
			"scroll-pbe": [{ "scroll-pbe": w() }],
			"scroll-pt": [{ "scroll-pt": w() }],
			"scroll-pr": [{ "scroll-pr": w() }],
			"scroll-pb": [{ "scroll-pb": w() }],
			"scroll-pl": [{ "scroll-pl": w() }],
			"snap-align": [{ snap: [
				"start",
				"end",
				"center",
				"align-none"
			] }],
			"snap-stop": [{ snap: ["normal", "always"] }],
			"snap-type": [{ snap: [
				"none",
				"x",
				"y",
				"both"
			] }],
			"snap-strictness": [{ snap: ["mandatory", "proximity"] }],
			touch: [{ touch: [
				"auto",
				"none",
				"manipulation"
			] }],
			"touch-x": [{ "touch-pan": [
				"x",
				"left",
				"right"
			] }],
			"touch-y": [{ "touch-pan": [
				"y",
				"up",
				"down"
			] }],
			"touch-pz": ["touch-pinch-zoom"],
			select: [{ select: [
				"none",
				"text",
				"all",
				"auto"
			] }],
			"will-change": [{ "will-change": [
				"auto",
				"scroll",
				"contents",
				"transform",
				$,
				Q
			] }],
			fill: [{ fill: ["none", ...M()] }],
			"stroke-w": [{ stroke: [
				sD,
				ED,
				yD,
				bD
			] }],
			stroke: [{ stroke: ["none", ...M()] }],
			"forced-color-adjust": [{ "forced-color-adjust": ["auto", "none"] }]
		},
		conflictingClassGroups: {
			"container-named": ["container-type"],
			overflow: ["overflow-x", "overflow-y"],
			overscroll: ["overscroll-x", "overscroll-y"],
			inset: [
				"inset-x",
				"inset-y",
				"inset-bs",
				"inset-be",
				"start",
				"end",
				"top",
				"right",
				"bottom",
				"left"
			],
			"inset-x": ["right", "left"],
			"inset-y": ["top", "bottom"],
			flex: [
				"basis",
				"grow",
				"shrink"
			],
			gap: ["gap-x", "gap-y"],
			p: [
				"px",
				"py",
				"ps",
				"pe",
				"pbs",
				"pbe",
				"pt",
				"pr",
				"pb",
				"pl"
			],
			px: ["pr", "pl"],
			py: ["pt", "pb"],
			m: [
				"mx",
				"my",
				"ms",
				"me",
				"mbs",
				"mbe",
				"mt",
				"mr",
				"mb",
				"ml"
			],
			mx: ["mr", "ml"],
			my: ["mt", "mb"],
			size: ["w", "h"],
			"font-size": ["leading"],
			"fvn-normal": [
				"fvn-ordinal",
				"fvn-slashed-zero",
				"fvn-figure",
				"fvn-spacing",
				"fvn-fraction"
			],
			"fvn-ordinal": ["fvn-normal"],
			"fvn-slashed-zero": ["fvn-normal"],
			"fvn-figure": ["fvn-normal"],
			"fvn-spacing": ["fvn-normal"],
			"fvn-fraction": ["fvn-normal"],
			"line-clamp": ["display", "overflow"],
			rounded: [
				"rounded-s",
				"rounded-e",
				"rounded-t",
				"rounded-r",
				"rounded-b",
				"rounded-l",
				"rounded-ss",
				"rounded-se",
				"rounded-ee",
				"rounded-es",
				"rounded-tl",
				"rounded-tr",
				"rounded-br",
				"rounded-bl"
			],
			"rounded-s": ["rounded-ss", "rounded-es"],
			"rounded-e": ["rounded-se", "rounded-ee"],
			"rounded-t": ["rounded-tl", "rounded-tr"],
			"rounded-r": ["rounded-tr", "rounded-br"],
			"rounded-b": ["rounded-br", "rounded-bl"],
			"rounded-l": ["rounded-tl", "rounded-bl"],
			"border-spacing": ["border-spacing-x", "border-spacing-y"],
			"border-w": [
				"border-w-x",
				"border-w-y",
				"border-w-s",
				"border-w-e",
				"border-w-bs",
				"border-w-be",
				"border-w-t",
				"border-w-r",
				"border-w-b",
				"border-w-l"
			],
			"border-w-x": ["border-w-r", "border-w-l"],
			"border-w-y": ["border-w-t", "border-w-b"],
			"border-color": [
				"border-color-x",
				"border-color-y",
				"border-color-s",
				"border-color-e",
				"border-color-bs",
				"border-color-be",
				"border-color-t",
				"border-color-r",
				"border-color-b",
				"border-color-l"
			],
			"border-color-x": ["border-color-r", "border-color-l"],
			"border-color-y": ["border-color-t", "border-color-b"],
			translate: [
				"translate-x",
				"translate-y",
				"translate-none"
			],
			"translate-none": [
				"translate",
				"translate-x",
				"translate-y",
				"translate-z"
			],
			"scroll-m": [
				"scroll-mx",
				"scroll-my",
				"scroll-ms",
				"scroll-me",
				"scroll-mbs",
				"scroll-mbe",
				"scroll-mt",
				"scroll-mr",
				"scroll-mb",
				"scroll-ml"
			],
			"scroll-mx": ["scroll-mr", "scroll-ml"],
			"scroll-my": ["scroll-mt", "scroll-mb"],
			"scroll-p": [
				"scroll-px",
				"scroll-py",
				"scroll-ps",
				"scroll-pe",
				"scroll-pbs",
				"scroll-pbe",
				"scroll-pt",
				"scroll-pr",
				"scroll-pb",
				"scroll-pl"
			],
			"scroll-px": ["scroll-pr", "scroll-pl"],
			"scroll-py": ["scroll-pt", "scroll-pb"],
			touch: [
				"touch-x",
				"touch-y",
				"touch-pz"
			],
			"touch-x": ["touch"],
			"touch-y": ["touch"],
			"touch-pz": ["touch"]
		},
		conflictingClassGroupModifiers: { "font-size": ["leading"] },
		postfixLookupClassGroups: ["container-type"],
		orderSensitiveModifiers: [
			"*",
			"**",
			"after",
			"backdrop",
			"before",
			"details-content",
			"file",
			"first-letter",
			"first-line",
			"marker",
			"placeholder",
			"selection"
		]
	};
}, WD = (e, { extend: t = {}, override: n = {} }) => (KD(e.theme, n.theme), KD(e.classGroups, n.classGroups), KD(e.conflictingClassGroups, n.conflictingClassGroups), KD(e.conflictingClassGroupModifiers, n.conflictingClassGroupModifiers), GD(e, "postfixLookupClassGroups", n.postfixLookupClassGroups), GD(e, "orderSensitiveModifiers", n.orderSensitiveModifiers), qD(e.theme, t.theme), qD(e.classGroups, t.classGroups), qD(e.conflictingClassGroups, t.conflictingClassGroups), qD(e.conflictingClassGroupModifiers, t.conflictingClassGroupModifiers), JD(e, t, "postfixLookupClassGroups"), JD(e, t, "orderSensitiveModifiers"), e), GD = (e, t, n) => {
	n !== void 0 && (e[t] = n);
}, KD = (e, t) => {
	if (t) for (let n in t) GD(e, n, t[n]);
}, qD = (e, t) => {
	if (t) for (let n in t) JD(e, t, n);
}, JD = (e, t, n) => {
	let r = t[n];
	r !== void 0 && (e[n] = e[n] ? e[n].concat(r) : r);
}, YD = (e) => KE(e ? typeof e == "function" ? () => e(UD()) : () => WD(UD(), e) : UD), XD = (e) => {
	if (hT(e)) return;
	let t = e, n = { ...t.extend ?? {} };
	for (let e of [
		"theme",
		"classGroups",
		"conflictingClassGroups",
		"conflictingClassGroupModifiers",
		"postfixLookupClassGroups",
		"orderSensitiveModifiers",
		"cacheSize",
		"prefix",
		"separator",
		"experimentalParseClassName"
	]) t[e] !== void 0 && n[e] === void 0 && (n[e] = t[e]);
	let r = {};
	if (Object.keys(n).length > 0 && (r.extend = n), t.override != null && !hT(t.override) && (r.override = t.override), r.extend || r.override) return r;
}, ZD = (e) => {
	let t = YD(XD(e));
	return (e) => t.mergeString(e);
}, QD, $D = () => (QD ||= YD(), QD), eO = () => ((!FT.cachedTwMerge || FT.didTwMergeConfigChange) && (FT.didTwMergeConfigChange = !1, FT.cachedTwMerge = ZD(FT.cachedTwMergeConfig)), FT.cachedTwMerge), tO = (e) => {
	let t = e?.twMergeConfig;
	t && !hT(t) && (gT(t, FT.cachedTwMergeConfig) || (FT.cachedTwMergeConfig = t, FT.didTwMergeConfigChange = !0));
}, nO = (e) => cT(e);
(() => {
	let e = /* @__PURE__ */ Error();
	return !("line" in e) && !("lineNumber" in e);
})();
var rO = FT.reset.bind(FT);
FT.reset = () => {
	QD = void 0, rO();
};
var iO = (e, t) => {
	let n = nO(e);
	return !n || !(t?.twMerge ?? !0) ? n || void 0 : n.indexOf(" ") === -1 ? n : (tO(t), (t?.twMergeConfig && !hT(t.twMergeConfig) ? eO() : $D().mergeString)(n) || void 0);
}, aO = uE((e, ...t) => iO(t, e)), oO = aO.tv;
aO.createTV;
//#endregion
//#region ../../apps/studio/app/components/ui/StatusPill.vue
var sO = /* @__PURE__ */ cr({
	__name: "StatusPill",
	props: { tone: { type: null } },
	setup(e) {
		let t = oO({
			base: "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset",
			variants: { tone: {
				done: "bg-success/10 text-success ring-success/30",
				next: "bg-primary/10 text-primary ring-primary/30",
				later: "bg-elevated text-muted ring-default"
			} },
			defaultVariants: { tone: "later" }
		}), n = e;
		return (e, r) => (L(), R("span", { class: fe(I(t)({ tone: n.tone })) }, [Br(e.$slots, "default")], 2));
	}
}), cO = { class: "flex items-center justify-between gap-3" }, lO = { class: "font-semibold text-highlighted" }, uO = { class: "grid gap-4" }, dO = { class: "text-sm text-muted" }, fO = { class: "flex flex-wrap gap-2" }, pO = {
	key: 2,
	class: "grid gap-1.5 rounded-md border border-default bg-elevated/40 p-2"
}, mO = { class: "text-xs font-medium text-highlighted" }, hO = { class: "flex flex-wrap gap-2" }, gO = { class: "text-xs text-muted" }, _O = { class: "cursor-pointer" }, vO = { class: "mt-1 overflow-auto rounded bg-elevated p-2" }, yO = /* @__PURE__ */ cr({
	__name: "HostEvent",
	props: {
		event: { type: Object },
		testing: { type: Boolean }
	},
	emits: ["resume"],
	setup(e, { emit: t }) {
		let n = t, { t: r } = rC();
		return (t, i) => {
			let a = sO, o = oT, s = dC, c = Qw;
			return L(), R("div", {
				class: "absolute inset-0 z-40 grid place-items-center bg-black/70 p-[3cqw]",
				onClick: i[1] ||= bs(() => {}, ["stop"])
			}, [xa(c, { class: "w-[min(34rem,90%)]" }, {
				header: Pn(() => [z("div", cO, [z("h2", lO, P(I(r)("player.hostEvent", { name: e.event.name })), 1), xa(a, { tone: "next" }, {
					default: Pn(() => [Ta(P(I(r)("player.mockHost")), 1)]),
					_: 1
				})])]),
				default: Pn(() => [z("div", uO, [
					e.event.name === "battle" ? (L(), ga(o, {
						key: 0,
						params: e.event.params,
						outcomes: e.event.outcomes,
						onOutcome: i[0] ||= (e) => n("resume", e)
					}, null, 8, ["params", "outcomes"])) : (L(), R(oa, { key: 1 }, [z("p", dO, P(I(r)("player.hostEventHint")), 1), z("div", fO, [(L(!0), R(oa, null, zr(e.event.outcomes, (e) => (L(), ga(s, {
						key: e,
						onClick: (t) => n("resume", e)
					}, {
						default: Pn(() => [Ta(P(e), 1)]),
						_: 2
					}, 1032, ["onClick"]))), 128))])], 64)),
					e.testing ? (L(), R("div", pO, [z("p", mO, P(I(r)("player.pickResult")), 1), z("div", hO, [(L(!0), R(oa, null, zr(e.event.outcomes, (e) => (L(), ga(s, {
						key: `pick-${e}`,
						color: "neutral",
						variant: "outline",
						size: "sm",
						onClick: (t) => n("resume", e)
					}, {
						default: Pn(() => [Ta(P(e), 1)]),
						_: 2
					}, 1032, ["onClick"]))), 128))])])) : B("", !0),
					z("details", gO, [z("summary", _O, P(I(r)("player.params")), 1), z("pre", vO, P(JSON.stringify(e.event.params, null, 2)), 1)])
				])]),
				_: 1
			})]);
		};
	}
}), bO = .3;
function xO(e) {
	let { doc: t, at: n, playing: r, urlOf: i, rate: a } = e, o = null, s = /* @__PURE__ */ new Map(), c = (e) => `${e.id}|${"src" in e ? e.src : ""}`;
	function l(e) {
		if (!("src" in e) || !e.src) return null;
		let t = c(e), n = s.get(t);
		if (n) return n;
		let r = i(e.src);
		if (!r) return null;
		o ??= new AudioContext();
		let a = new Audio();
		a.preload = "auto", a.src = r;
		let l = o.createMediaElementSource(a), u = o.createGain(), d = o.createStereoPanner();
		l.connect(u).connect(d).connect(o.destination);
		let f = {
			key: t,
			el: a,
			gain: u,
			pan: d,
			source: l
		};
		return s.set(t, f), f;
	}
	function u(e) {
		e.el.pause(), e.el.removeAttribute("src"), e.source.disconnect(), e.gain.disconnect(), e.pan.disconnect(), s.delete(e.key);
	}
	function d() {
		let e = /* @__PURE__ */ new Map();
		if (r.value) {
			for (let r of aw(t.value, n.value)) e.set(c(r), r);
			o?.state === "suspended" && o.resume();
		}
		let i = new Set(t.value.items.map(c));
		for (let t of [...s.values()]) i.has(t.key) ? e.has(t.key) || t.el.pause() : u(t);
		for (let [, r] of e) {
			let e = l(r);
			if (!e) continue;
			let i = Number.isFinite(e.el.duration) ? e.el.duration * 1e3 : void 0, { time: o, done: s } = ow(r, n.value, i);
			if (s) {
				e.el.pause();
				continue;
			}
			let c = o / 1e3, u = ("speed" in r ? r.speed : void 0) ?? 1;
			e.el.playbackRate = Math.min(16, Math.max(.0625, (a?.value ?? 1) * u)), e.el.paused ? (e.el.currentTime = c, e.el.play().catch(() => void 0)) : Math.abs(e.el.currentTime - c) > bO && (e.el.currentTime = c), e.gain.gain.value = nw(t.value, r, n.value), e.pan.pan.value = rw(r);
		}
	}
	Vn([
		n,
		r,
		t,
		() => a?.value
	], d), Or(() => {
		for (let e of [...s.values()]) u(e);
		o?.close(), o = null;
	});
}
//#endregion
//#region ../../apps/studio/shared/assetLookup.ts
function SO(e, t) {
	let n = CO(e, t);
	if (n || !t || ub(t)) return n;
	let r = e.filter((e) => lb(e.slug) === lb(t));
	if (r.length > 0) return r.length === 1 ? r[0] : void 0;
	let i = lb(t.split("/").pop() ?? ""), a = e.filter((e) => lb(e.slug.split("/").pop() ?? "") === i);
	return a.length === 1 ? a[0] : void 0;
}
function CO(e, t) {
	if (!t) return;
	let n = ub(t);
	return n ? e.find((e) => e.id === n) : e.find((e) => e.slug === t);
}
//#endregion
//#region ../../apps/studio/app/utils/assetContext.ts
var wO = Symbol.for("vns:asset-context");
//#endregion
//#region ../../apps/studio/app/utils/sceneHost.ts
function TO(e) {
	let t = V(() => Object.entries(e()).map(([e, t]) => ({
		id: ub(e) ?? e,
		slug: e,
		updatedAt: 0,
		url: t.url,
		...t.sheet ? { spriteSheet: t.sheet } : {}
	}))), n = V(() => new Map(t.value.map((e) => [e.id, e.url])));
	return {
		assets: t,
		fileUrl: (e) => n.value.get(e.id) ?? "",
		canUpload: /* @__PURE__ */ F(!1)
	};
}
var EO = Symbol("scene-host"), DO = /* @__PURE__ */ cr({
	__name: "SceneRun",
	props: {
		doc: { type: null },
		bundle: { type: null },
		hostPaused: { type: Boolean },
		skippable: { type: Boolean },
		until: { type: String },
		lang: { type: String },
		behind: { type: Boolean },
		overlay: { type: Boolean }
	},
	emits: ["done"],
	setup(e, { emit: t }) {
		let n = e, r = t, { t: i } = useI18n(), a = TO(() => Object.fromEntries(Object.entries(n.bundle.assets.assets).flatMap(([e, t]) => t.url ? [[e, {
			url: t.url,
			...t.sheet ? { sheet: t.sheet } : {}
		}]] : [])));
		In(wO, a), In(EO, { bundle: () => n.bundle });
		let o = V(() => {
			let e = kS(n.doc), t = n.until ? AS(n.doc, n.until) : null;
			return t === null ? e : Math.min(e, t);
		}), s = /* @__PURE__ */ F(0), c = /* @__PURE__ */ F(!0), l = V(() => n.lang && jS(n.doc).includes(n.lang) ? n.lang : void 0), u = 0, d = 0, f = !1;
		function p(e) {
			f || (f = !0, c.value = !1, cancelAnimationFrame(u), r("done", e));
		}
		function m(e) {
			let t = e - d;
			if (d = e, n.hostPaused || (s.value = Math.min(o.value, s.value + t)), s.value >= o.value) return p(!1);
			u = requestAnimationFrame(m);
		}
		Tr(() => {
			if (o.value <= 0) return p(!1);
			d = performance.now(), u = requestAnimationFrame(m);
		}), Or(() => {
			f = !0, cancelAnimationFrame(u);
		});
		let h = V(() => c.value && !n.hostPaused);
		xO({
			doc: V(() => n.doc),
			at: s,
			playing: h,
			urlOf: (e) => {
				let t = SO(a.assets.value, e);
				return t ? a.fileUrl(t) : null;
			}
		});
		let g = V(() => n.doc.size.w / n.doc.size.h);
		return (t, n) => {
			let r = Fr("SceneFrame"), a = dC;
			return L(), R("div", {
				class: fe(["[container-type:size] absolute inset-0", [e.behind ? "z-0" : "z-10", e.overlay ? "pointer-events-none" : "bg-black"]]),
				onClick: n[1] ||= bs(() => {}, ["stop"])
			}, [z("div", {
				class: "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 overflow-hidden",
				style: N({
					aspectRatio: String(I(g)),
					width: `min(100cqw, ${I(g)} * 100cqh)`
				})
			}, [xa(r, {
				doc: e.doc,
				at: I(s),
				playing: I(c) && !e.hostPaused,
				language: I(l)
			}, null, 8, [
				"doc",
				"at",
				"playing",
				"language"
			])], 4), e.skippable && !e.overlay ? (L(), ga(a, {
				key: 0,
				class: "absolute bottom-[max(16px,2.5%)] left-1/2 -translate-x-1/2",
				color: "neutral",
				variant: "subtle",
				size: "sm",
				onClick: n[0] ||= bs((e) => p(!0), ["stop"])
			}, {
				default: Pn(() => [Ta(P(I(i)("player.skip")), 1)]),
				_: 1
			})) : B("", !0)], 2);
		};
	}
}), OO = /* @__PURE__ */ cr({
	__name: "Scene",
	props: {
		asset: { type: String },
		bundle: { type: null },
		audio: { type: null },
		hostPaused: { type: Boolean },
		skippable: { type: Boolean },
		until: { type: String },
		lang: { type: String },
		behind: { type: Boolean },
		overlay: { type: Boolean },
		beforePlay: { type: Function }
	},
	emits: ["done"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = /* @__PURE__ */ Yt(null), a = !1;
		Or(() => a = !0);
		function o(e) {
			let t = new Set(e.tracks.filter((e) => e.muted).map((e) => e.id));
			return e.items.some((e) => !e.disabled && !t.has(e.track) && (e.type === "sound" || e.type === "music" || e.type === "video" && !e.muted && (e.volume ?? 1) > 0));
		}
		return Tr(async () => {
			let e = n.bundle.assets.assets[n.asset]?.url;
			if (!e) return r("done", !1);
			try {
				let t = await $fetch(e, { responseType: "text" }), s = OS.safeParse(JSON.parse(t));
				if (!s.success) return r("done", !1);
				if (await n.beforePlay?.(o(s.data)), a) return;
				i.value = s.data;
			} catch {
				r("done", !1);
			}
		}), (t, n) => {
			let a = DO;
			return I(i) ? (L(), ga(a, {
				key: 0,
				doc: I(i),
				bundle: e.bundle,
				"host-paused": e.hostPaused,
				skippable: e.skippable,
				until: e.until,
				lang: e.lang,
				behind: e.behind,
				overlay: e.overlay,
				onDone: n[0] ||= (e) => r("done", e)
			}, null, 8, [
				"doc",
				"bundle",
				"host-paused",
				"skippable",
				"until",
				"lang",
				"behind",
				"overlay"
			])) : B("", !0);
		};
	}
}), kO = Symbol("rich-placeholders");
function AO(e) {
	let t = 0;
	for (let n of e.trim().toLowerCase()) t = t * 31 + n.codePointAt(0) >>> 0;
	return t % 360;
}
function jO(e) {
	let t = AO(e);
	return {
		fill: `linear-gradient(135deg, hsl(${t} 45% 26% / 0.85), hsl(${t} 40% 14% / 0.9))`,
		border: `hsl(${t} 70% 68% / 0.9)`,
		text: `hsl(${t} 80% 92%)`
	};
}
//#endregion
//#region ../../apps/studio/app/components/player/Placeholder.vue?vue&type=script&setup=true&lang.ts
var MO = ["aria-label"], NO = { class: "line-clamp-3 text-[2.2cqw] leading-tight font-medium break-words" }, PO = ["aria-label"], FO = /* @__PURE__ */ cr({
	__name: "Placeholder",
	props: {
		label: { type: String },
		kind: { type: String }
	},
	setup(e) {
		let t = e, n = Ln(kO, !1), r = V(() => jO(t.label));
		return (t, i) => {
			let a = lC;
			return I(n) ? (L(), R("div", {
				key: 0,
				class: "grid size-full place-content-center place-items-center gap-[0.6cqw] overflow-hidden rounded-md border-2 border-dashed p-[1.5cqw] text-center",
				style: N({
					background: I(r).fill,
					borderColor: I(r).border,
					color: I(r).text
				}),
				role: "img",
				"aria-label": e.label
			}, [xa(a, {
				name: e.kind === "video" ? "i-lucide-film" : "i-lucide-image",
				class: "size-[3.2cqw] opacity-80"
			}, null, 8, ["name"]), z("span", NO, P(e.label), 1)], 12, MO)) : (L(), R("div", {
				key: 1,
				class: "grid size-full place-items-center rounded-md border border-dashed border-white/40 bg-white/10 p-2 text-center text-[1.6cqw] text-white/70",
				role: "img",
				"aria-label": e.label
			}, P(e.label), 9, PO));
		};
	}
}), IO = {
	"top-left": "0% 0%",
	top: "50% 0%",
	"top-right": "100% 0%",
	left: "0% 50%",
	center: "50% 50%",
	right: "100% 50%",
	"bottom-left": "0% 100%",
	bottom: "50% 100%",
	"bottom-right": "100% 100%"
}, LO = ["src", "alt"], RO = /* @__PURE__ */ cr({
	__name: "Asset",
	props: {
		url: {
			default: void 0,
			type: null
		},
		label: { type: String },
		fit: {
			default: "contain",
			type: String
		},
		focus: {
			default: void 0,
			type: null
		},
		filter: {
			default: void 0,
			type: null
		},
		flipX: {
			type: Boolean,
			default: void 0
		},
		flipY: {
			type: Boolean,
			default: void 0
		},
		width: {
			default: sb.background,
			type: null
		}
	},
	emits: ["load"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = V(() => {
			let e = {};
			return n.focus && (e.objectPosition = IO[n.focus]), n.filter && (e.filter = n.filter), (n.flipX || n.flipY) && (e.transform = `scale(${n.flipX ? -1 : 1}, ${n.flipY ? -1 : 1})`), Object.keys(e).length > 0 ? e : void 0;
		});
		function a(e) {
			let t = e.target;
			t.naturalWidth > 0 && t.naturalHeight > 0 && r("load", t.naturalWidth / t.naturalHeight);
		}
		return (t, r) => {
			let o = FO;
			return e.url ? (L(), R("img", {
				key: 0,
				src: ("sizedUrl" in t ? t.sizedUrl : I(mw))(n.url, n.width),
				alt: e.label,
				draggable: "false",
				class: fe(["size-full select-none", e.fit === "cover" ? "object-cover" : e.fit === "fill" ? "object-fill" : "object-contain"]),
				style: N(I(i)),
				onLoad: a
			}, null, 46, LO)) : (L(), ga(o, {
				key: 1,
				label: e.label,
				kind: "image"
			}, null, 8, ["label"]));
		};
	}
}), zO = [
	"src",
	"aria-label",
	"loop"
], BO = /* @__PURE__ */ cr({
	__name: "SequenceVideo",
	props: {
		item: { type: Object },
		url: {
			default: void 0,
			type: null
		},
		at: { type: Number },
		playing: { type: Boolean },
		label: { type: String },
		fit: {
			default: "cover",
			type: String
		},
		focus: {
			default: void 0,
			type: null
		}
	},
	setup(e) {
		let t = e, n = dr("el");
		function r() {
			let e = n.value;
			if (!e || e.readyState === 0) return;
			let r = Number.isFinite(e.duration) && e.duration > 0 ? e.duration : void 0, i = t.item.loop === !0, a = JC(t.item, t.at, r);
			!i && r !== void 0 && a >= r ? (e.paused || e.pause(), Math.abs(e.currentTime - r) > .05 && (e.currentTime = r)) : t.playing ? (!e.seeking && YC(e.currentTime, a, i ? r : void 0) && (e.currentTime = a), e.paused && e.play().catch(() => void 0)) : (e.paused || e.pause(), !e.seeking && Math.abs(e.currentTime - a) > .02 && (e.currentTime = a));
		}
		return Vn(() => [t.at, t.playing], r, { flush: "post" }), (t, i) => {
			let a = FO;
			return e.url ? (L(), R("video", {
				key: 0,
				ref_key: "el",
				ref: n,
				src: e.url,
				"aria-label": e.label,
				loop: e.item.loop === !0,
				muted: "",
				playsinline: "",
				disablepictureinpicture: "",
				preload: "auto",
				class: fe(["size-full select-none", e.fit === "cover" ? "object-cover" : "object-contain"]),
				style: N(e.focus ? { objectPosition: I(IO)[e.focus] } : void 0),
				onLoadedmetadata: r,
				onLoadeddata: r
			}, null, 46, zO)) : (L(), ga(a, {
				key: 1,
				label: e.label,
				kind: "video"
			}, null, 8, ["label"]));
		};
	}
});
//#endregion
//#region ../../apps/studio/app/utils/sequenceAudio.ts
function VO(e) {
	if (e.endTime !== void 0) return {
		afterMs: Math.max(0, e.endTime - e.startTime),
		fadeMs: e.fadeOutMs ?? 0
	};
}
function HO(e, t) {
	switch (t.type) {
		case "sound":
			t.src && e.playSfx(t.src, t.volume ?? 1, VO(t));
			break;
		case "voice":
			t.src && e.playVoice(t.src, {
				volume: t.volume ?? 1,
				duck: t.duckMusic !== !1,
				layer: !0,
				end: VO(t)
			});
			break;
		case "music":
			t.src && e.setMusic(t.src, {
				volume: t.volume ?? 1,
				fadeMs: t.fadeMs ?? 600
			});
			break;
		case "music_stop": e.setMusic(null, { fadeMs: t.fadeMs ?? 1500 });
	}
}
//#endregion
//#region ../../apps/studio/app/constants/effects.ts
var UO = {
	shake: {
		target: "world",
		motion: "vn-shake"
	},
	zoom: {
		target: "world",
		motion: "vn-zoom"
	},
	blur: {
		target: "world",
		motion: "vn-blur"
	},
	glitch: {
		target: "world",
		motion: "vn-glitch"
	},
	"flash-white": {
		target: "overlay",
		motion: "vn-fx-flash-white"
	},
	"flash-red": {
		target: "overlay",
		motion: "vn-fx-flash-red"
	},
	"fade-black": {
		target: "overlay",
		motion: "vn-fx-fade-black"
	},
	rain: {
		target: "overlay",
		motion: "vn-fx-rain"
	},
	snow: {
		target: "overlay",
		motion: "vn-fx-snow"
	},
	embers: {
		target: "overlay",
		motion: "vn-fx-embers"
	},
	"dream-glow": {
		target: "overlay",
		motion: "vn-fx-dream-glow"
	},
	"old-film": {
		target: "overlay",
		motion: "vn-fx-old-film"
	},
	vignette: {
		target: "overlay",
		motion: "vn-fx-vignette"
	}
}, WO = {
	"far-left": .1,
	left: .28,
	center: .5,
	right: .72,
	"far-right": .9
}, GO = (e, t) => e === void 0 || Math.abs(e - t) < 1e-6;
function KO(e) {
	if (!e.flipX && !e.flipY) return "";
	let [t, n] = (e.pivot ? IO[e.pivot] : "50% 50%").split(" ").map((e) => parseFloat(e) / 100);
	return `${`translate(${e.flipX ? (1 - 2 * t) * 100 : 0}%, ${e.flipY ? (1 - 2 * n) * 100 : 0}%)`} scale(${e.flipX ? -1 : 1}, ${e.flipY ? -1 : 1})`;
}
function qO(e, t) {
	let n = JO(e, t), r = KO(e);
	return r ? {
		...n,
		transform: [n.transform, r].filter(Boolean).join(" ")
	} : n;
}
function JO(e, t) {
	let n = t.x || t.y ? `translate(${t.x * 100}cqw, ${t.y * 56.25}cqw)` : "", r = (t.rotation ?? 0) + (qC(e) ? 0 : e.rotation ?? 0), i = Math.abs(r) > 1e-6 ? `rotate(${r}deg)` : "", a = t.scale ?? 1, o = t.scaleY ?? a, s = GO(a, 1) && GO(o, 1) ? "" : GO(a, o) ? `scale(${a})` : `scale(${a}, ${o})`, c = e.position, l = qC(e), u = l ? void 0 : e.offset, d = l ? void 0 : e.scale;
	if (!c) {
		let t = [
			n,
			u ? `translate(${u.x * 100}%, ${u.y * 100}%)` : "",
			i,
			d !== void 0 && d !== 1 ? `scale(${d})` : "",
			s
		].filter(Boolean), r = {
			inset: "0",
			width: "100%",
			height: "100%",
			...e.pivot ? { transformOrigin: IO[e.pivot] } : {}
		};
		return t.length ? {
			...r,
			transform: t.join(" ")
		} : r;
	}
	let f = typeof c == "string" ? WO[c] : c.x, p = typeof c == "string" ? .5 : c.y, m = typeof c == "string" ? 1 : c.scale ?? 1;
	return {
		...e.pivot ? { transformOrigin: IO[e.pivot] } : {},
		left: `${f * 100}%`,
		top: `${p * 100}%`,
		width: `${40 * m}%`,
		aspectRatio: "4 / 3",
		transform: [
			"translate(-50%, -50%)",
			n,
			i,
			s
		].filter(Boolean).join(" ")
	};
}
var YO = {
	serif: "var(--font-serif)",
	sans: "var(--font-sans)"
};
function XO(e, t, n) {
	let r = e.position, i = r === void 0 ? .5 : typeof r == "string" ? WO[r] : r.x, a = r === void 0 || typeof r == "string" ? .5 : r.y, o = r === void 0 ? .8 : .4 * (typeof r == "string" ? 1 : r.scale ?? 1), s = t.x || t.y ? `translate(${t.x * 100}cqw, ${t.y * 56.25}cqw)` : "", c = t.rotation && Math.abs(t.rotation) > 1e-6 ? `rotate(${t.rotation}deg)` : "", l = t.scale ?? 1, u = t.scaleY ?? l, d = GO(l, 1) && GO(u, 1) ? "" : GO(l, u) ? `scale(${l})` : `scale(${l}, ${u})`;
	return {
		left: `${i * 100}%`,
		top: `${a * 100}%`,
		width: `${o * 100}%`,
		transform: [
			"translate(-50%, -50%)",
			s,
			c,
			d
		].filter(Boolean).join(" "),
		textAlign: e.align ?? "center",
		fontSize: `${e.size ?? 4}cqw`,
		lineHeight: "1.3",
		color: e.color ?? "#ffffff",
		textShadow: e.shadow === !1 ? "none" : "0 0.15cqw 0.6cqw rgba(0, 0, 0, 0.75)",
		whiteSpace: "pre-wrap",
		...e.bold ? { fontWeight: "700" } : {},
		...e.italic ? { fontStyle: "italic" } : {},
		fontFamily: e.font ? YO[e.font] : n === "default" ? "var(--font-story-sans)" : YO.serif
	};
}
var ZO = {
	b: "font-bold",
	i: "italic",
	loud: "vn-text-loud",
	whisper: "vn-text-whisper"
};
function QO(e) {
	return kC(e).flatMap((e) => e.kind === "text" ? [{
		text: e.text,
		classes: e.tags.map((e) => ZO[e]).filter((e) => !!e)
	}] : []);
}
//#endregion
//#region ../../apps/studio/app/utils/preload.ts
function $O(e, t) {
	let n = /^scene-(?:in|title|title-tail):(.+)$/.exec(t);
	if (n) {
		let t = e.story.scenes.find((e) => e.id === n[1]);
		return t ? {
			scene: t,
			from: 0
		} : null;
	}
	let r = e.story.scenes.find((e) => e.steps.some((e) => e.id === t));
	return r ? {
		scene: r,
		from: r.steps.findIndex((e) => e.id === t)
	} : null;
}
function ek(e, t, n = 6) {
	let r = $O(e, t);
	if (!r) return [];
	let { scene: i, from: a } = r, o = /* @__PURE__ */ new Map(), s = (e, t, n) => o.set(`${n}:${e}:${t ?? ""}`, {
		who: e,
		expr: t,
		kind: n
	});
	for (let e of i.steps.slice(a, a + 1 + n)) {
		e.type === "line" && (s(e.speaker, e.expr, "face"), e.portrait?.picture !== "face" && s(e.speaker, e.expr, "stage"));
		for (let t of e.stage ?? []) (t.op === "enter" || t.op === "expr") && s(t.who, t.expr, "stage");
	}
	let c = [];
	for (let { who: t, expr: n, kind: r } of o.values()) {
		let i = e.characters.find((e) => e.id === t), a = r === "face" ? my(i, n) : ly(i, n), o = a ? e.assets.assets[a]?.url : void 0;
		o && c.push({
			url: o,
			width: r === "face" ? sb.dialogPortrait : sb.stagePortrait
		});
	}
	return c;
}
function tk(e, t) {
	let n = /* @__PURE__ */ new Set();
	for (let r of e.items) {
		let e = r.type === "video" && r.src ? t.assets.assets[r.src]?.url : void 0;
		e && n.add(e);
	}
	return [...n];
}
function nk(e, t, n = 4) {
	let r = $O(e, t);
	if (!r) return [];
	let { scene: i, from: a } = r, o = /* @__PURE__ */ new Set();
	for (let t of i.steps.slice(a, a + 1 + n)) {
		let n = t.type === "sequence" ? e.story.sequences[t.ref] : void 0;
		if (n) for (let t of tk(n, e)) o.add(t);
	}
	return [...o];
}
function rk(e, t) {
	let n = /* @__PURE__ */ new Set();
	for (let r of e.items) {
		let e = r.type === "image" && r.src ? t.assets.assets[r.src]?.url : void 0, i = e ? mw(e, sb.background) : void 0;
		i && n.add(i);
	}
	return [...n];
}
function ik(e, t, n = 6) {
	let r = $O(e, t);
	if (!r) return [];
	let { scene: i, from: a } = r, o = /* @__PURE__ */ new Set();
	for (let t of i.steps.slice(a, a + 1 + n)) {
		let n = t.type === "sequence" ? e.story.sequences[t.ref] : void 0;
		if (n) for (let t of rk(n, e)) o.add(t);
	}
	return [...o];
}
var ak = /* @__PURE__ */ new Set();
function ok(e, t = 2500) {
	if (typeof Image > "u") return Promise.resolve();
	let n = [];
	for (let t of new Set(e)) {
		let e = new Image();
		e.src = t, ak.add(e), n.push(e.decode ? e.decode().catch(() => void 0) : Promise.resolve());
	}
	return Promise.race([Promise.all(n).then(() => void 0), new Promise((e) => setTimeout(e, t))]);
}
function sk(e, t, n = 6) {
	let r = $O(e, t);
	if (!r) return [];
	let i = /* @__PURE__ */ new Set();
	r.scene.meta.backgroundAsset && i.add(r.scene.meta.backgroundAsset);
	for (let e of r.scene.steps.slice(r.from, r.from + 1 + n)) for (let t of e.stage ?? []) t.op === "bg" && t.asset && i.add(t.asset);
	let a = [];
	for (let t of i) {
		let n = e.assets.assets[t]?.url, r = n ? mw(n, sb.background) : void 0;
		r && a.push(r);
	}
	return a;
}
//#endregion
//#region ../../apps/studio/app/components/player/Sequence.vue?vue&type=script&setup=true&lang.ts
var ck = { class: "grid gap-[1.4cqw] rounded-[1cqw] bg-default p-[2.4cqw] text-center text-default" }, lk = { class: "text-[2.2cqw]" }, uk = { class: "flex justify-center gap-[1cqw]" }, dk = /* @__PURE__ */ cr({
	__name: "Sequence",
	props: {
		sequence: { type: null },
		bundle: { type: null },
		audio: { type: Object },
		overlay: {
			type: Boolean,
			default: !1
		},
		hold: {
			type: Boolean,
			default: !1
		},
		frozen: {
			type: Boolean,
			default: !1
		},
		behind: {
			type: Boolean,
			default: !1
		},
		hostPaused: {
			type: Boolean,
			default: !1
		},
		fadeInMs: {
			default: void 0,
			type: null
		},
		leavingMs: {
			default: null,
			type: [Number, null]
		},
		skippable: {
			type: Boolean,
			default: !0
		},
		trigger: {
			default: "auto",
			type: String
		},
		skipPrompt: {
			default: void 0,
			type: null
		},
		lang: {
			default: void 0,
			type: String
		}
	},
	emits: [
		"done",
		"skipped",
		"played",
		"ready",
		"effect"
	],
	setup(e, { emit: t }) {
		let n = (e) => e.type === "image" || e.type === "video" || e.type === "color", r = e, i = t, { t: a } = rC(), o = /* @__PURE__ */ F(r.trigger === "onClick" && !r.overlay), s = /* @__PURE__ */ F(!1), c = V(() => RC(r.sequence)), l = /* @__PURE__ */ F(r.frozen ? c.value : 0), u = 0, d = 0, f = 0, p = !1, m = /* @__PURE__ */ F(!1);
		function h(e = !1) {
			p || (p = !0, cancelAnimationFrame(u), e && i("skipped"), i("done"));
		}
		let g = !1;
		function _() {
			o.value = !1, d = performance.now(), f = -1, g = !0, u = requestAnimationFrame(v);
		}
		function v(e) {
			if (m.value || r.hostPaused) {
				d = e, u = requestAnimationFrame(v);
				return;
			}
			let t = l.value + (g ? Math.min(e - d, 34) : e - d);
			g = !1, d = e;
			for (let e of LC(r.sequence, f < 0 ? 0 : f, t)) e.type === "effect" ? i("effect", {
				op: "effect",
				name: e.name,
				durationMs: e.durationMs,
				intensity: e.intensity,
				speed: e.speed,
				size: e.size
			}) : HO(r.audio, e);
			f = t, t >= c.value && r.hold && r.overlay ? (l.value = c.value, i("played")) : (l.value = t, t >= c.value ? h() : u = requestAnimationFrame(v));
		}
		Tr(() => {
			r.frozen ? (l.value = c.value, x().then(() => {
				y || i("ready");
			})) : x().then(() => {
				!y && !o.value && _();
			});
		});
		let y = !1;
		Or(() => {
			y = !0;
		});
		let b = dr("box");
		async function x() {
			await Sn();
			let e = [...b.value?.querySelectorAll("img") ?? []].map((e) => e.decode ? e.decode().catch(() => void 0) : null);
			await Promise.race([Promise.all(e), new Promise((e) => setTimeout(e, 1500))]);
		}
		Or(() => cancelAnimationFrame(u));
		function S() {
			r.skipPrompt ? (s.value = !0, m.value = !0) : h(!0);
		}
		function C(e) {
			s.value = !1, m.value = !1, e && h(!0);
		}
		let w = (e) => r.hold && WC(r.sequence, e), T = V(() => r.sequence.items.filter((e) => e.type === "animation" && !e.hidden)), E = V(() => {
			let e = l.value, t = IC(r.sequence, e).filter(n);
			if (!r.hold) return t;
			let i = r.sequence.items.filter((r) => n(r) && !r.hidden && e >= r.startTime && w(r) && !t.includes(r));
			return [...t, ...i];
		}), ee = V(() => XC(E.value.map((e) => {
			let t = r.sequence.items.indexOf(e);
			return {
				kind: "image",
				key: `i${t}`,
				index: t,
				img: e
			};
		}), T.value.map((e) => {
			let t = r.sequence.items.indexOf(e);
			return {
				kind: "animation",
				key: `an${t}`,
				index: t,
				item: e
			};
		}))), te = V(() => !o.value && !m.value && !r.hostPaused && !r.frozen && l.value < c.value), D = [];
		Tr(() => {
			for (let e of tk(r.sequence, r.bundle)) {
				let t = document.createElement("video");
				t.preload = "auto", t.muted = !0, t.src = e, D.push(t);
			}
		}), Or(() => {
			for (let e of D) e.removeAttribute("src"), e.load();
			D.length = 0;
		});
		function ne(e) {
			let t = w(e) ? {
				...e,
				endTime: 2 ** 53 - 1
			} : e, n = KC(r.sequence, t, l.value);
			return {
				background: e.color ?? "#000000",
				opacity: String(n.opacity * (e.strength ?? .6))
			};
		}
		function O(e) {
			let t = w(e) ? {
				...e,
				endTime: 2 ** 53 - 1
			} : e, n = KC(r.sequence, t, l.value);
			return {
				opacity: String(n.opacity),
				...qO(t, n)
			};
		}
		let re = V(() => IC(r.sequence, l.value).filter((e) => e.type === "text"));
		function k(e) {
			let t = r.bundle.story.languages.source;
			return eb(r.bundle.strings[r.lang ?? t]?.entries[e]) ?? eb(r.bundle.strings[t]?.entries[e]) ?? "";
		}
		function A(e) {
			let t = KC(r.sequence, e, l.value);
			return {
				opacity: String(t.opacity),
				...XO(e, t, r.bundle.story.settings?.textStyle)
			};
		}
		let j = (e) => e ? r.bundle.assets.assets[e]?.url : void 0, M = /* @__PURE__ */ F(!r.fadeInMs);
		Tr(() => {
			M.value || requestAnimationFrame(() => requestAnimationFrame(() => M.value = !0));
		});
		let ie = V(() => {
			if (r.leavingMs !== null) return {
				opacity: 0,
				transition: `opacity ${r.leavingMs}ms linear`
			};
			if (r.fadeInMs) return {
				opacity: +!!M.value,
				transition: `opacity ${r.fadeInMs}ms ease`
			};
		});
		return (t, n) => {
			let r = Fr("EditorSequenceAnimation"), i = BO, u = RO, d = dC;
			return L(), R("div", {
				ref_key: "box",
				ref: b,
				class: fe(["absolute inset-0", [e.behind ? "z-10" : "z-30", e.overlay ? "pointer-events-none" : ""]]),
				style: N(I(ie)),
				onClick: n[4] ||= bs((e) => I(o) ? _() : void 0, ["stop"])
			}, [
				(L(!0), R(oa, null, zr(I(ee), (t) => (L(), R(oa, { key: t.key }, [t.kind === "animation" ? (L(), ga(r, {
					key: 0,
					item: t.item,
					at: I(l),
					end: t.item.endTime ?? I(c),
					bundle: e.bundle
				}, null, 8, [
					"item",
					"at",
					"end",
					"bundle"
				])) : (L(!0), R(oa, { key: 1 }, zr([t.img], (t) => (L(), R(oa, { key: e.sequence.items.indexOf(t) }, [t.type === "color" ? (L(), R("div", {
					key: 0,
					class: "absolute inset-0",
					style: N(ne(t))
				}, null, 4)) : (L(), R("div", {
					key: 1,
					class: "absolute",
					style: N(O(t))
				}, [t.type === "video" ? (L(), ga(i, {
					key: 0,
					item: t,
					url: j(t.src),
					at: I(l),
					playing: I(te),
					label: t.label ?? t.src ?? "video",
					focus: t.focus,
					fit: t.fit ?? "cover"
				}, null, 8, [
					"item",
					"url",
					"at",
					"playing",
					"label",
					"focus",
					"fit"
				])) : (L(), ga(u, {
					key: 1,
					url: j(t.src),
					label: t.label ?? t.src ?? "image",
					focus: t.focus,
					fit: t.fit ?? "cover"
				}, null, 8, [
					"url",
					"label",
					"focus",
					"fit"
				]))], 4))], 64))), 128))], 64))), 128)),
				(L(!0), R(oa, null, zr(I(re), (e, t) => (L(), R("div", {
					key: `t${e.startTime}-${t}`,
					class: "absolute",
					style: N(A(e))
				}, [(L(!0), R(oa, null, zr(I(QO)(k(e.textKey)), (e, t) => (L(), R("span", {
					key: t,
					class: fe(e.classes)
				}, P(e.text), 3))), 128))], 4))), 128)),
				I(o) ? (L(), R("button", {
					key: 0,
					type: "button",
					class: "absolute inset-0 grid cursor-pointer place-items-center text-[2.6cqw] text-white",
					onClick: n[0] ||= bs((e) => _(), ["stop"])
				}, P(I(a)("player.clickToPlay")), 1)) : B("", !0),
				!e.overlay && e.skippable && !I(o) && !I(s) ? (L(), ga(d, {
					key: 1,
					class: fe(["absolute left-1/2 -translate-x-1/2", e.behind ? "top-[2cqw]" : "bottom-[max(16px,2.5%)]"]),
					color: "neutral",
					variant: "subtle",
					size: "sm",
					onClick: bs(S, ["stop"])
				}, {
					default: Pn(() => [Ta(P(I(a)("player.skip")), 1)]),
					_: 1
				}, 8, ["class"])) : B("", !0),
				I(s) ? (L(), R("div", {
					key: 2,
					class: "absolute inset-0 grid place-items-center bg-black/60",
					onClick: n[3] ||= bs(() => {}, ["stop"])
				}, [z("div", ck, [z("p", lk, P(e.skipPrompt), 1), z("div", uk, [xa(d, {
					color: "primary",
					onClick: n[1] ||= (e) => C(!0)
				}, {
					default: Pn(() => [Ta(P(I(a)("player.yes")), 1)]),
					_: 1
				}), xa(d, {
					color: "neutral",
					variant: "subtle",
					onClick: n[2] ||= (e) => C(!1)
				}, {
					default: Pn(() => [Ta(P(I(a)("player.no")), 1)]),
					_: 1
				})])])])) : B("", !0)
			], 6);
		};
	}
}), fk = ["data-static"], pk = { class: "vn-question-content" }, mk = ["aria-label"], hk = /* @__PURE__ */ cr({
	__name: "Choices",
	props: {
		view: { type: Object },
		static: { type: Boolean }
	},
	emits: ["choose", "prompt"],
	setup(e, { emit: t }) {
		let n = t;
		return (t, r) => {
			let i = dC;
			return L(), R("div", {
				class: "vn-question",
				"data-static": !!e.static,
				onClick: r[1] ||= bs(() => {}, ["stop"]),
				onDblclick: r[2] ||= (e) => n("prompt")
			}, [z("div", pk, [e.view.prompt ? (L(), R("p", {
				key: 0,
				class: "vn-question-prompt",
				onClick: r[0] ||= (e) => n("prompt")
			}, P(e.view.prompt), 1)) : B("", !0), z("div", {
				class: "vn-question-answers",
				role: "group",
				"aria-label": e.view.prompt
			}, [(L(!0), R(oa, null, zr(e.view.options, (e, r) => (L(), ga(i, {
				key: e.id,
				type: "button",
				color: "neutral",
				variant: "soft",
				class: "vn-question-answer",
				"data-option": e.id,
				style: N({ "--i": r + 1 }),
				"aria-keyshortcuts": r < 9 ? String(r + 1) : void 0,
				onMousedown: "keepPlayerStageFocus" in t ? t.keepPlayerStageFocus : I(Bw),
				onClick: (t) => n("choose", e.id)
			}, {
				default: Pn(() => [Ta(P(e.text), 1)]),
				_: 2
			}, 1032, [
				"data-option",
				"style",
				"aria-keyshortcuts",
				"onMousedown",
				"onClick"
			]))), 128))], 8, mk)])], 40, fk);
		};
	}
}), gk = [
	"src",
	"alt",
	"loading"
], _k = /* @__PURE__ */ cr({
	__name: "PortraitImage",
	props: {
		url: { type: String },
		label: { type: String },
		crop: { type: null },
		flip: { type: Boolean },
		lazy: { type: Boolean }
	},
	setup(e) {
		let t = e, n = /* @__PURE__ */ F(1);
		function r(e) {
			let t = e.target;
			t.naturalWidth && t.naturalHeight && (n.value = t.naturalWidth / t.naturalHeight);
		}
		function i(e, t, n) {
			let r = Math.min(100, Math.max(0, e)), i = e - r, a = `(${t} - ${n})`;
			return `calc(${a} * ${r / 100} + clamp(-1 * ${t}, (${a} + 0.01px) * 1000000, ${t}) * ${i / 100})`;
		}
		let a = V(() => {
			let e = `max(100cqw, calc(100cqh * ${n.value})) * ${t.crop?.zoom ?? 1}`;
			return {
				width: `calc(${e})`,
				left: i(t.crop?.x ?? 50, "100cqw", `(${e})`),
				top: i(t.crop?.y ?? 0, "100cqh", `(${e}) / ${n.value}`)
			};
		});
		return (t, n) => (L(), R("span", {
			class: "[container-type:size] relative block size-full overflow-hidden",
			style: N(e.flip ? { transform: "scaleX(-1)" } : void 0)
		}, [z("img", {
			src: e.url,
			alt: e.label ?? "",
			loading: e.lazy ? "lazy" : void 0,
			draggable: "false",
			class: "absolute h-auto max-h-none max-w-none select-none",
			style: N(I(a)),
			onLoad: r
		}, null, 44, gk)], 4));
	}
}), vk = [
	"data-position",
	"data-mode",
	"data-horizontal-align"
], yk = /* @__PURE__ */ cr({
	__name: "NarrationBackdrop",
	props: {
		position: { type: String },
		mode: { type: String },
		horizontalAlign: { type: String }
	},
	setup(e) {
		let t = Array.from({ length: 8 }, (e, t) => {
			let n = t * 12.5, r = (t + 1) * 12.5;
			return {
				blur: (8 - t) / 8,
				mask: `linear-gradient(var(--vn-treatment-direction), transparent ${Math.max(0, n - 2)}%, black ${n === 0 ? 0 : n + 1}%, black ${r - 1}%, transparent ${Math.min(100, r + 2)}%)`
			};
		});
		return (n, r) => (L(), R("div", {
			class: "vn-narration-treatment",
			"data-position": e.position,
			"data-mode": e.mode,
			"data-horizontal-align": e.horizontalAlign,
			"aria-hidden": "true"
		}, [(L(!0), R(oa, null, zr(I(t), (e, t) => (L(), R("div", {
			key: t,
			class: "vn-narration-blur-band",
			style: N({
				backdropFilter: `blur(calc(var(--vn-treatment-blur) * ${e.blur}))`,
				WebkitBackdropFilter: `blur(calc(var(--vn-treatment-blur) * ${e.blur}))`,
				maskImage: e.mask,
				WebkitMaskImage: e.mask
			})
		}, null, 4))), 128)), r[0] ||= z("div", { class: "vn-narration-shade" }, null, -1)], 8, vk));
	}
}), bk = 620 / 941, xk = {
	"far-left": .1,
	left: .23,
	center: .5,
	right: .77,
	"far-right": .9
};
//#endregion
//#region ../../apps/studio/app/utils/speakerBadge.ts
function Sk(e) {
	let t = (e.slice(1).match(/.{2}/g)?.map((e) => parseInt(e, 16) / 255) ?? [
		.6,
		.5,
		.4
	]).map((e) => e <= .04045 ? e / 12.92 : ((e + .055) / 1.055) ** 2.4);
	return .2126 * t[0] + .7152 * t[1] + .0722 * t[2] > .179 ? "#080a0d" : "#fff3e2";
}
function Ck(e) {
	return e < 40 ? "waiting" : e < 200 ? "entering" : "ready";
}
function wk(e, t) {
	return t.bubble && !!e?.bubble && !!t.speaker && e.speaker !== t.speaker;
}
function Tk(e) {
	return e < 300 ? "waiting" : e < 600 ? "entering" : "ready";
}
function Ek(e, t, n = !1) {
	return t.bubble && !n && !(e?.bubble && t.speaker && e.speaker === t.speaker);
}
var Dk = 300, Ok = 1e3;
function kk(e) {
	switch (e) {
		case "portrait-short": return {
			boxWait: Dk,
			portraitDelay: 0
		};
		case "portrait-long": return {
			boxWait: Ok,
			portraitDelay: 0
		};
		case "text-short": return {
			boxWait: 0,
			portraitDelay: Dk
		};
		case "text-long": return {
			boxWait: 0,
			portraitDelay: Ok
		};
		default: return {
			boxWait: 0,
			portraitDelay: 0
		};
	}
}
function Ak(e, t) {
	return t !== null && !(e && e.kind === t.kind && e.position === t.position);
}
function jk(e, t) {
	return e < t ? "waiting" : e < t + 260 ? "entering" : "ready";
}
var Mk = (e) => e + 100, Nk = (e, t, n) => Math.max(t, Math.min(Math.max(t, n), e));
function Pk(e, t, n) {
	let r = Math.min(16, e.width * .03), i = Math.min(40, e.height * .18), a = n.x + n.radius + 40, o = n.x - n.radius - 40 - t.width, s = e.width - a - r, c = n.x - n.radius - 40 - r, l = Math.max(s, c) >= t.width, u = Nk(l ? s >= c ? a : o : n.x - t.width / 2, r, e.width - r - t.width), d = n.y - n.radius - 40 - t.height, f = Nk(l ? n.y - t.height * .4 : d >= r ? d : n.y + n.radius + 40, r, e.height - i - r - t.height), p = n.x < u || n.x > u + t.width || n.y < f || n.y > f + t.height, m;
	if (n.tail && p && n.x >= 0 && n.x <= e.width && n.y >= 0 && n.y <= e.height - i) {
		let r = n.x - u, i = n.y - f, a = Math.min(Math.max(4, e.width * (7.5 / 1672)), t.width / 8, t.height / 8), o = Nk(r, a * 2, t.width - a * 2), s = Nk(i, a * 2, t.height - a * 2), c = r < 0 || r > t.width, l = r < 0 ? .5 : r > t.width ? t.width - .5 : o, d = c ? s : i < 0 ? .5 : t.height - .5, p = Math.hypot(r - l, i - d), h = Math.min(Math.max(0, p - n.radius), Math.max(7, e.width * (12 / 1672)));
		if (h > 3) {
			let e = l + (r - l) / p * h, t = d + (i - d) / p * h;
			m = c ? `M ${l} ${d - a} L ${e} ${t} L ${l} ${d + a}` : `M ${l - a} ${d} L ${e} ${t} L ${l + a} ${d}`;
		}
	}
	return {
		x: u,
		y: f,
		tail: m
	};
}
//#endregion
//#region ../../apps/studio/app/composables/useSpeechBubble.ts
function Fk(e, t, n, r) {
	let i = /* @__PURE__ */ Yt(null), a = 0;
	function o() {
		let t = e.value, a = t?.parentElement;
		if (!t || !a) return;
		let o = a.getBoundingClientRect(), s = a.clientWidth, c = a.clientHeight;
		if (!s || !c || !o.width || !o.height) return;
		let l = s / o.width, u = c / o.height, d = Array.from(a.querySelectorAll("[data-stage-portrait]")).find((e) => e.dataset.stagePortrait === n.value && e.dataset.present === "true"), f = d?.querySelector("[data-bubble-head]"), p = d?.querySelector("img"), m = f?.getBoundingClientRect(), h = d?.getBoundingClientRect(), g = m && p?.complete && p.naturalWidth ? {
			x: (m.left + m.width / 2 - o.left) * l,
			y: (m.top + m.height / 2 - o.top) * u,
			radius: Math.max(m.width * l, m.height * u) / 2,
			tail: !0
		} : {
			x: h ? (h.left + h.width / 2 - o.left) * l : r.value * s,
			y: h ? (h.top - o.top) * u + h.height * u * .15 : c * .3,
			radius: 0,
			tail: !1
		}, _ = t.getBoundingClientRect(), v = _.width * l, y = _.height * u, b = {
			...Pk({
				width: s,
				height: c
			}, {
				width: v,
				height: y
			}, g),
			width: v,
			height: y,
			portraitPending: !!p && !p.complete || d?.dataset.hopping === "true"
		}, x = i.value;
		(!x || Math.abs(x.x - b.x) > .1 || Math.abs(x.y - b.y) > .1 || x.width !== b.width || x.height !== b.height || x.tail !== b.tail || x.portraitPending !== b.portraitPending) && (i.value = b);
	}
	function s() {
		o(), a = requestAnimationFrame(s);
	}
	return Vn(t, (e) => {
		cancelAnimationFrame(a), i.value = null, e && Sn(() => {
			t.value && s();
		});
	}, { immediate: !0 }), Or(() => cancelAnimationFrame(a)), i;
}
//#endregion
//#region ../../apps/studio/app/utils/typewriter.ts
function Ik(e, t) {
	let n = [], r = t > 0 ? 1e3 / t : 0, i = 0;
	for (let t of kC(e)) if (t.kind === "pause") r > 0 && (i += t.ms);
	else for (let e of Array.from(t.text)) n.push({
		ch: e,
		tags: t.tags,
		at: i
	}), i += r;
	return {
		chars: n,
		total: n.length ? n[n.length - 1]?.at ?? 0 : 0
	};
}
function Lk(e, t) {
	let n = 0, r = e.length;
	for (; n < r;) {
		let i = n + r >> 1;
		(e[i]?.at ?? 0) <= t ? n = i + 1 : r = i;
	}
	return n;
}
function Rk(e, t) {
	let n = [];
	for (let r of e.slice(0, t)) {
		let e = n[n.length - 1];
		e && e.tags === r.tags ? e.text += r.ch : n.push({
			tags: r.tags,
			text: r.ch
		});
	}
	return n;
}
//#endregion
//#region ../../apps/studio/app/components/player/Dialog.vue?vue&type=script&setup=true&lang.ts
var zk = [
	"part",
	"data-gradient-border",
	"data-mode",
	"data-face-placement",
	"data-face-side",
	"data-bubble-entrance",
	"data-box-entrance",
	"data-position",
	"data-align",
	"data-horizontal-align",
	"aria-label"
], Bk = ["viewBox"], Vk = ["d"], Hk = [
	"part",
	"data-inline",
	"data-corners",
	"data-badge"
], Uk = ["part"], Wk = ["part", "data-fade"], Gk = {
	class: "whitespace-pre-wrap",
	"aria-live": "polite"
}, Kk = {
	key: 0,
	class: "invisible"
}, qk = {
	key: 2,
	class: "vn-continue-arrow",
	"aria-hidden": "true"
}, Jk = /* @__PURE__ */ cr({
	inheritAttrs: !1,
	__name: "Dialog",
	props: {
		view: { type: Object },
		cps: {
			default: 24,
			type: Number
		},
		bubbleX: {
			default: xk.left,
			type: Number
		},
		hideContinue: {
			type: Boolean,
			default: !1
		},
		allowAdvance: {
			type: Boolean,
			default: !0
		},
		face: {
			default: void 0,
			type: null
		},
		settings: {
			default: void 0,
			type: null
		}
	},
	emits: ["advance", "finished"],
	setup(e, { expose: t, emit: n }) {
		let r = e, i = n, { t: a } = rC(), o = qr();
		function s(e) {
			return o["data-dialog-playback"] === "automatic" ? `${e} ${e.replace("dialog", "dialog-automatic")}` : e;
		}
		let c = V(() => r.view.kind === "line" ? pv(r.view.presentation, r.settings?.presentation) : mv(r.view.presentation, r.settings?.presentation)), l = V(() => r.view.kind === "line" && c.value.mode === "bubble"), u = V(() => r.view.kind === "line" ? pv(r.view.presentation, r.settings?.presentation).enter : "portrait-short"), d = dr("panel"), f = Fk(d, l, V(() => r.view.kind === "line" ? r.view.speaker : void 0), V(() => r.bubbleX)), p = V(() => l.value ? {
			left: `${f.value?.x ?? 0}px`,
			top: `${f.value?.y ?? 0}px`,
			visibility: f.value ? "visible" : "hidden"
		} : {}), m = V(() => r.view.kind === "narration" ? mv(r.view.presentation, r.settings?.presentation) : null), h = V(() => r.view.kind === "line" && c.value.mode === "face-box" ? r.face : void 0), g = V(() => h.value && r.view.kind === "line" ? c.value.facePlacement : void 0);
		Vn(() => r.view.stepId, () => {
			d.value && d.value.querySelector(".vn-dialog-content")?.scrollTo(0, 0);
		});
		let _ = V(() => Uy(r.settings)), v = V(() => Vy(r.view.kind, r.settings)), y = V(() => [void 0, "warm"].includes(r.settings?.styles?.[r.view.kind]?.border)), b = V(() => {
			let e = m.value;
			return e && (e.mode === "long" || e.align === "center") ? e.align : "left";
		}), x = V(() => ({
			color: v.value.text,
			"--vn-panel-background": v.value.background,
			"--vn-panel-border": v.value.border,
			"--vn-text-align": b.value,
			"--vn-story-font": r.settings?.textStyle === "default" ? "var(--font-story-sans)" : "var(--font-serif)",
			...v.value.box ? {
				backgroundColor: v.value.background,
				borderColor: y.value ? "transparent" : v.value.border
			} : {}
		})), S = V(() => {
			if (r.view.kind !== "line") return {};
			let e = r.view.speakerBadge === "filled" && _.value.box, t = r.view.speakerColor ?? (e ? "#9c8768" : "#EEC68B");
			return {
				color: e ? Sk(t) : t,
				backgroundColor: _.value.box ? e ? t : _.value.background : "transparent",
				borderColor: e ? t : _.value.border || t
			};
		}), C = {
			shake: "vn-text-shake",
			wave: "vn-text-wave",
			whisper: "vn-text-whisper",
			loud: "vn-text-loud",
			b: "font-bold",
			i: "italic"
		}, w = window.matchMedia("(prefers-reduced-motion: reduce)").matches, T = V(() => Ik(r.view.text, w ? 0 : r.cps)), E = /* @__PURE__ */ F(r.cps <= 0 ? T.value.chars.length : 0), ee = V(() => l.value ? null : r.view.kind === "line" ? {
			kind: "line",
			position: c.value.position
		} : v.value.box ? {
			kind: "narration",
			position: c.value.position
		} : null), te = V(() => !!ee.value && r.cps > 0 && !w), D = /* @__PURE__ */ F((l.value || ee.value) && r.cps > 0 && !w ? "waiting" : "ready"), ne = V(() => l.value && r.cps > 0 && !w), O = V(() => D.value === "waiting" || D.value === "entering"), re = V(() => !O.value && E.value >= T.value.chars.length), k = null, A = !1, j = !1, M = /* @__PURE__ */ F(!1), ie = null, ae = !1, oe = null, se = 0;
		function ce() {
			return !!d.value?.parentElement?.querySelector("[data-stage-portrait][data-present='true'][class*='-enter-active']");
		}
		function le(e) {
			if (!e) return !1;
			let t = d.value?.parentElement?.querySelector(`[data-stage-portrait="${CSS.escape(e)}"][data-present='true']`);
			return !!t && !/-enter-active/.test(t.className);
		}
		function ue() {
			let e = r.view.kind === "line" ? r.view.speaker : void 0;
			return !!e && !!d.value?.parentElement?.querySelector(`[data-stage-portrait="${CSS.escape(e)}"][data-hopping='true']`);
		}
		let de = 0, pe = null, me = !1;
		function he(e) {
			if (ne.value && !A && ue() && (A = !0, j = !1, M.value = !1, D.value = "waiting", E.value = 0, pe = null), ne.value && A && ue()) {
				pe = null, de = requestAnimationFrame(he);
				return;
			}
			if (!l.value && r.cps > 0 && !w && ue()) {
				me = !0, pe = null, E.value = 0, de = requestAnimationFrame(he);
				return;
			}
			if ((A || j) && (!f.value || f.value.portraitPending) || ae && se++ < 1) {
				de = requestAnimationFrame(he);
				return;
			}
			pe ??= e;
			let t = e - pe;
			ae && oe === null && (oe = ce() ? kk(u.value).boxWait : 0);
			let n = A ? 600 : j ? 200 : me ? 300 : ae ? Mk(oe ?? 0) : 0;
			D.value = A ? Tk(t) : j ? Ck(t) : ae ? jk(t, oe ?? 0) : "ready", E.value = t < n ? 0 : Lk(T.value.chars, t - n), re.value || (de = requestAnimationFrame(he));
		}
		function ge() {
			cancelAnimationFrame(de);
			let e = {
				bubble: l.value,
				speaker: r.view.kind === "line" ? r.view.speaker : void 0
			}, t = le(e.speaker);
			A = ne.value && Ek(k, e, t), j = ne.value && !A && wk(k, e), M.value = j, k = e, ae = te.value && Ak(ie, ee.value), ie = ee.value, oe = null, se = 0, me = !1, w || r.cps <= 0 ? (D.value = "ready", E.value = T.value.chars.length) : (E.value = 0, D.value = A || j || ae ? "waiting" : "ready", pe = null, de = requestAnimationFrame(he));
		}
		Vn(() => [
			r.view.stepId,
			r.view.text,
			l.value,
			r.cps
		], ge), Tr(ge), Vn(() => re.value && r.view.stepId, (e) => {
			e && i("finished");
		}, { immediate: !0 }), Or(() => cancelAnimationFrame(de));
		let _e = V(() => {
			let e = 0;
			return Rk(T.value.chars, T.value.chars.length).map((t) => {
				let n = t.tags.map((e) => C[e]).filter((e) => !!e), r = t.tags.some((e) => e === "wave" || e === "shake"), i = Array.from(t.text), a = e;
				e += i.length;
				let o = Math.max(0, Math.min(i.length, E.value - a));
				return {
					classes: n,
					seen: i.slice(0, o).join(""),
					hidden: i.slice(o).join(""),
					chars: r ? i.map((e, t) => ({
						ch: e,
						n: a + t,
						hidden: a + t >= E.value
					})) : null
				};
			});
		});
		function ve() {
			r.allowAdvance && (re.value ? i("advance") : (cancelAnimationFrame(de), D.value = "skipped", E.value = T.value.chars.length));
		}
		return t({ activate: ve }), (t, n) => {
			let r = yk, i = _k, o = FO;
			return L(), R(oa, null, [I(m) && !I(v).box ? (L(), ga(r, {
				key: 0,
				position: I(m).position,
				mode: I(m).mode,
				"horizontal-align": I(m).horizontalAlign,
				style: N(t.$attrs.style)
			}, null, 8, [
				"position",
				"mode",
				"horizontal-align",
				"style"
			])) : B("", !0), z("div", ka({
				ref_key: "panel",
				ref: d
			}, t.$attrs, {
				class: ["vn-dialog vn-story-panel select-none", [
					`vn-story-panel--${e.view.kind}`,
					{
						"vn-story-panel--framed": I(v).box,
						"vn-story-panel--face": !!I(h)
					},
					`vn-story-panel--${I(v).corners}`
				]],
				part: s("dialog"),
				"data-gradient-border": I(v).box && I(y),
				"data-mode": I(c).mode,
				"data-face-placement": I(g),
				"data-face-side": I(h)?.side,
				"data-bubble-entrance": I(ne) ? I(D) : void 0,
				"data-box-entrance": I(te) ? I(D) : void 0,
				"data-position": I(c).position,
				"data-align": I(b),
				"data-horizontal-align": I(m)?.horizontalAlign,
				style: [
					I(x),
					I(p),
					{
						"--vn-bubble-enter-duration": `${I(M) ? I(160) : I(300)}ms`,
						"--vn-box-enter-duration": `${I(260)}ms`
					}
				],
				role: "region",
				"aria-label": I(a)("player.dialog"),
				onClick: bs(ve, ["stop"])
			}), [
				I(l) && I(f)?.tail && I(v).box ? (L(), R("svg", {
					key: 0,
					class: "vn-bubble-tail",
					viewBox: `0 0 ${I(f).width} ${I(f).height}`,
					"aria-hidden": "true",
					width: "100%",
					height: "100%"
				}, [z("path", { d: I(f).tail }, null, 8, Vk)], 8, Bk)) : B("", !0),
				e.view.kind === "line" ? (L(), R("div", {
					key: 1,
					class: fe(["vn-speaker-badge", { "vn-speaker-badge--plain": !I(_).box }]),
					part: s("dialog-name"),
					"data-inline": I(l),
					"data-corners": I(_).corners,
					"data-badge": e.view.speakerBadge ?? "outlined",
					style: N(I(l) ? { color: e.view.kind === "line" ? e.view.speakerColor : void 0 } : I(S))
				}, [Br(t.$slots, "speaker", {}, () => [Ta(P(e.view.speakerName), 1)])], 14, Hk)) : B("", !0),
				z("div", { class: fe(["vn-dialog-content", { "vn-dialog-content--right": I(g) === "inside" && I(h)?.side === "right" }]) }, [I(h) ? (L(), R("div", {
					key: 0,
					class: fe(["vn-dialog-face", { "vn-dialog-face--outside": I(g) === "outside" }]),
					part: s("dialog-face")
				}, [I(h).url ? (L(), ga(i, {
					key: 0,
					url: ("sizedUrl" in t ? t.sizedUrl : I(mw))(I(h).url, I(sb).dialogPortrait) ?? I(h).url,
					label: I(h).label,
					crop: I(h).crop
				}, null, 8, [
					"url",
					"label",
					"crop"
				])) : (L(), ga(o, {
					key: 1,
					label: I(h).label,
					kind: "image"
				}, null, 8, ["label"]))], 10, Uk)) : B("", !0), (L(), R("div", {
					key: e.view.stepId,
					class: "vn-story-text",
					part: s("dialog-text"),
					"data-fade": e.cps > 0
				}, [Br(t.$slots, "text", {}, () => [z("p", Gk, [(L(!0), R(oa, null, zr(I(_e), (e, t) => (L(), R(oa, { key: t }, [e.chars ? (L(!0), R(oa, { key: 0 }, zr(e.chars, (t) => (L(), R("span", {
					key: t.n,
					class: fe([
						e.classes,
						"whitespace-pre",
						t.hidden ? "invisible" : ""
					]),
					style: N({ "--vn-char": String(t.n) })
				}, P(t.ch), 7))), 128)) : (L(), R("span", {
					key: 1,
					class: fe(e.classes)
				}, [Ta(P(e.seen), 1), e.hidden ? (L(), R("span", Kk, P(e.hidden), 1)) : B("", !0)], 2))], 64))), 128))])])], 8, Wk))], 2),
				I(re) && !e.hideContinue && !e.view.playback?.autoplay ? (L(), R("span", qk, "▼")) : B("", !0)
			], 16, zk)], 64);
		};
	}
});
//#endregion
//#region ../../apps/studio/app/constants/sceneCard.ts
function Yk(e, t = 500, n = 500) {
	let r = Math.max(0, e ?? 3500), i = Math.min(t, r * .45), a = Math.min(n, r * .3);
	return {
		enter: i,
		shadeDelay: 2 / 9 * i,
		textDelay: 0,
		exit: a,
		exitAt: r - a
	};
}
//#endregion
//#region ../../apps/studio/app/components/player/SceneCard.vue?vue&type=script&setup=true&lang.ts
var Xk = {
	key: 0,
	class: "vn-scene-corner-label"
}, Zk = {
	key: 1,
	class: "vn-scene-corner-title"
}, Qk = {
	key: 2,
	class: "vn-scene-corner-subtitle"
}, $k = ["data-shown", "data-instant"], eA = { class: "vn-scene-opening-copy" }, tA = {
	key: 0,
	class: "vn-scene-opening-label"
}, nA = { class: "vn-scene-opening-title" }, rA = {
	key: 1,
	class: "vn-scene-opening-subtitle"
}, iA = /* @__PURE__ */ cr({
	__name: "SceneCard",
	props: {
		card: { type: [Object, null] },
		fadeInMs: {
			default: void 0,
			type: Number
		},
		fadeOutMs: {
			default: void 0,
			type: Number
		},
		static: { type: Boolean },
		autoplay: {
			type: Boolean,
			default: !0
		},
		veil: {
			default: null,
			type: [Object, null]
		}
	},
	emits: ["afterLeave"],
	setup(e, { emit: t }) {
		let { t: n } = rC(), r = t, i = e, a = V(() => {
			let e = i.veil;
			if (e?.affects.includes("picture")) return {
				opacity: 1 - e.opacity,
				transition: e.ms > 0 ? `opacity ${e.ms}ms linear` : "none"
			};
		}), o = window.matchMedia("(prefers-reduced-motion: reduce)").matches, s = V(() => !!i.static || o), c = /* @__PURE__ */ F(s.value), l = /* @__PURE__ */ F(i.card?.durationMs), u = V(() => Yk(l.value, i.fadeInMs, i.fadeOutMs)), d, f = 0;
		function p() {
			clearTimeout(d), cancelAnimationFrame(f);
		}
		Vn(() => i.card, (e) => {
			p(), e && (l.value = e.durationMs, e.corner || s.value ? c.value = !0 : (c.value = !1, e.durationMs !== 0 && (f = requestAnimationFrame(() => {
				f = requestAnimationFrame(() => c.value = !0);
			}), e.durationMs !== void 0 && i.autoplay !== !1 && (d = setTimeout(() => c.value = !1, u.value.exitAt)))));
		}, { immediate: !0 }), Vn(() => i.autoplay, (e) => {
			clearTimeout(d), !(!i.card || i.card.corner || s.value) && (c.value = !0, e !== !1 && i.card.durationMs !== void 0 && (d = setTimeout(() => c.value = !1, u.value.exitAt)));
		}), Or(p);
		let m = V(() => ({
			"--vn-scene-enter": `${s.value ? 0 : u.value.enter}ms`,
			"--vn-scene-shade-delay": `${s.value ? 0 : u.value.shadeDelay}ms`,
			"--vn-scene-text-delay": `${s.value ? 0 : u.value.textDelay}ms`,
			"--vn-scene-text-enter": `${s.value ? 0 : u.value.enter}ms`,
			"--vn-scene-exit": `${s.value ? 0 : u.value.exit}ms`
		}));
		return (t, i) => (L(), R(oa, null, [z("div", {
			class: "pointer-events-none absolute inset-0 z-[36]",
			style: N(I(a))
		}, [xa(po, {
			name: I(s) ? "" : "vn-scene-corner",
			duration: I(s) ? 0 : {
				enter: I(700),
				leave: 300
			},
			appear: !I(s)
		}, {
			default: Pn(() => [e.card?.corner ? (L(), R("div", {
				key: `corner-${e.card.number}-${e.card.title}`,
				"data-testid": "scene-corner",
				class: "vn-scene-corner"
			}, [
				e.card.number ? (L(), R("p", Xk, P(I(n)("player.sceneNumber", { n: String(e.card.number).padStart(2, "0") })), 1)) : B("", !0),
				e.card.title ? (L(), R("p", Zk, P(e.card.title), 1)) : B("", !0),
				e.card.subtitle ? (L(), R("p", Qk, P(e.card.subtitle), 1)) : B("", !0)
			])) : B("", !0)]),
			_: 1
		}, 8, [
			"name",
			"duration",
			"appear"
		])], 4), xa(po, {
			name: I(s) ? "" : "vn-scene-opening",
			duration: I(s) ? 0 : {
				enter: I(u).enter + I(u).shadeDelay,
				leave: I(c) ? I(u).exit : 0
			},
			appear: !I(s),
			onAfterLeave: i[0] ||= (e) => r("afterLeave")
		}, {
			default: Pn(() => [e.card && !e.card.corner ? (L(), R("div", {
				key: `opening-${e.card.number}-${e.card.title}`,
				class: "vn-scene-opening",
				"data-shown": I(c),
				"data-instant": I(s),
				style: N(I(m))
			}, [
				i[1] ||= z("div", { class: "vn-scene-opening-blur" }, null, -1),
				i[2] ||= z("div", { class: "vn-scene-opening-shade" }, null, -1),
				z("div", eA, [
					e.card.number ? (L(), R("p", tA, P(I(n)("player.sceneNumber", { n: String(e.card.number).padStart(2, "0") })), 1)) : B("", !0),
					z("h2", nA, P(e.card.title), 1),
					e.card.subtitle || e.card.location || e.card.time ? (L(), R("p", rA, P(e.card.subtitle || [e.card.location, e.card.time].filter(Boolean).join(" · ")), 1)) : B("", !0)
				])
			], 12, $k)) : B("", !0)]),
			_: 1
		}, 8, [
			"name",
			"duration",
			"appear"
		])], 64));
	}
});
//#endregion
//#region ../../apps/studio/app/utils/storyProgress.ts
function aA(e) {
	let t = gC(e).filter((t) => !e.scenes.find((e) => e.id === t.sceneId)?.trigger), n = new Map(t.map((e, t) => [e.step.id, t])), r = new Set(t.filter(({ step: e }) => !e.hidden && (e.type === "line" || e.type === "narration")).map(({ step: e }) => e.id));
	return (e) => {
		let i = e.stepId ? n.get(e.stepId) : void 0, a = e.history ? e.history.filter((e) => r.has(e)).length : i === void 0 ? 0 : t.slice(0, i + 1).filter(({ step: e }) => r.has(e.id)).length;
		if (e.ended) return {
			current: a,
			total: a,
			approximate: !1,
			ratio: 1
		};
		let o = /* @__PURE__ */ new Set();
		function s(t) {
			if (!t || e.ignoreConditions) return !0;
			if ("flag" in t) return o.has(t.flag) ? void 0 : fC(t, { getFlag: (t) => e.flags[t] });
			if ("completed" in t) return;
			if ("not" in t) {
				let e = s(t.not);
				return e === void 0 ? void 0 : !e;
			}
			let n = ("and" in t ? t.and : t.or).map(s);
			return "and" in t ? n.includes(!1) ? !1 : !n.includes(void 0) || void 0 : n.includes(!0) ? !0 : n.includes(void 0) ? void 0 : !1;
		}
		let c = 0, l = !e.history && t.some(({ step: e }) => !!e.when), u = /* @__PURE__ */ new Set(), d = i === void 0 ? 0 : i + 1;
		function f(e) {
			if (e.type === "choice") for (let t of e.options) for (let e of t.set ?? []) o.add(e.flag);
			if (e.type === "event" && o.add(Wx(e)), e.type === "set") for (let t of e.set) o.add(t.flag);
		}
		for (i !== void 0 && f(t[i].step); d < t.length;) {
			if (u.has(d)) {
				l = !0, c += 1;
				break;
			}
			u.add(d);
			let e = t[d], i = e.step, a = !i.hidden && s(i.when);
			if (a === !1) d++;
			else {
				if (a === void 0 && (l = !0), r.has(i.id) && (c += a === void 0 ? .5 : 1), i.type === "end") {
					if (a === !0) break;
					l = !0;
				}
				if (f(i), e.jump !== void 0) {
					if (a === void 0) {
						l = !0, d++;
						continue;
					}
					if (e.jump === null) break;
					let t = n.get(e.jump);
					if (t !== void 0) {
						d = t;
						continue;
					}
				}
				d++;
			}
		}
		let p = Math.max(a, Math.round(a + c));
		return {
			current: a,
			total: p,
			approximate: l,
			ratio: Math.min(.99, p ? a / p : 0)
		};
	};
}
function oA(e, t, n = !1) {
	let r = Math.max(0, Math.min(1, e.ratio));
	if (n || r >= 1) return r;
	let i = Math.min(.95, r);
	return !t || e.current === 0 || e.current < t.current ? i : Math.max(t.ratio, i);
}
//#endregion
//#region ../../apps/studio/app/components/player/StageInformation.vue?vue&type=script&setup=true&lang.ts
var sA = ["title"], cA = [
	"data-complete",
	"aria-label",
	"aria-valuenow"
], lA = {
	class: "vn-stage-progress-ring",
	viewBox: "0 0 32 32",
	"aria-hidden": "true"
}, uA = ["id"], dA = ["stroke", "stroke-dashoffset"], fA = ["data-ready", "aria-hidden"], pA = { class: "vn-stage-continue-full" }, mA = { class: "vn-stage-continue-compact" }, hA = 11.5, gA = /* @__PURE__ */ cr({
	__name: "StageInformation",
	props: {
		bundle: { type: null },
		lang: { type: String },
		stepId: { type: null },
		progress: { type: Object },
		ready: { type: Boolean },
		openingCard: { type: Boolean },
		veil: { type: [Object, null] },
		preview: { type: Boolean },
		continueOnly: { type: Boolean }
	},
	setup(e) {
		let t = e, n = V(() => t.lang);
		In(tC, n);
		let { t: r } = rC(n), i = V(() => {
			let e = Tw(t.bundle, t.lang), n = kw(t.bundle.story.meta.episode);
			return n ? `${r("player.episode", { n })} – ${e}` : e;
		}), a = V(() => Ow(t.bundle, t.lang, t.stepId, { showBeforeTitle: !!t.preview })), o = /* @__PURE__ */ F(!1);
		Tr(() => {
			o.value = window.matchMedia("(pointer: coarse)").matches;
		});
		let s = 2 * Math.PI * hA, c = lr(), l = /* @__PURE__ */ F(oA(t.progress, null, !!t.preview)), u = t.progress.current;
		Vn(() => [
			t.progress.current,
			t.progress.ratio,
			t.preview
		], ([e, t, n]) => {
			l.value = oA({
				current: e,
				ratio: t
			}, {
				current: u,
				ratio: l.value
			}, !!n), u = e;
		});
		let d = V(() => l.value >= 1), f = V(() => s * (1 - l.value)), p = V(() => `url(#${c})`);
		return (t, n) => {
			let u = iA;
			return L(), R(oa, null, [
				e.continueOnly ? B("", !0) : (L(), R("div", {
					key: 0,
					class: "vn-stage-heading",
					title: I(i)
				}, P(I(i)), 9, sA)),
				e.continueOnly ? B("", !0) : (L(), R("div", {
					key: 1,
					role: "progressbar",
					class: "vn-stage-progress",
					"data-complete": I(d),
					"aria-label": I(r)("player.progress"),
					"aria-valuemin": 0,
					"aria-valuemax": 100,
					"aria-valuenow": Math.round(I(l) * 100)
				}, [(L(), R("svg", lA, [
					z("defs", null, [z("linearGradient", {
						id: I(c),
						x1: "0%",
						y1: "0%",
						x2: "100%",
						y2: "100%"
					}, [...n[0] ||= [
						z("stop", {
							offset: "0%",
							"stop-color": "#b8935c"
						}, null, -1),
						z("stop", {
							offset: "55%",
							"stop-color": "#eec68b"
						}, null, -1),
						z("stop", {
							offset: "100%",
							"stop-color": "#ffe9cb"
						}, null, -1)
					]], 8, uA)]),
					z("circle", {
						class: "vn-stage-progress-track",
						cx: "16",
						cy: "16",
						r: hA
					}),
					z("circle", {
						class: "vn-stage-progress-arc",
						cx: "16",
						cy: "16",
						r: hA,
						stroke: I(p),
						"stroke-dasharray": s,
						"stroke-dashoffset": I(f)
					}, null, 8, dA),
					n[1] ||= z("polygon", {
						class: "vn-stage-progress-gem",
						points: "16,13.4 18.6,16 16,18.6 13.4,16"
					}, null, -1)
				]))], 8, cA)),
				e.continueOnly ? B("", !0) : (L(), ga(u, {
					key: 2,
					card: e.openingCard ? null : I(a),
					static: e.preview,
					veil: e.veil ?? null
				}, null, 8, [
					"card",
					"static",
					"veil"
				])),
				z("div", {
					class: "vn-stage-continue",
					"data-ready": !!e.ready && !e.preview,
					"aria-hidden": !e.ready || e.preview,
					role: "status"
				}, [z("span", pA, P(I(r)(I(o) ? "player.advanceTouch" : "player.advanceDesktop")), 1), z("span", mA, P(I(r)("player.continue")), 1)], 8, fA)
			], 64);
		};
	}
}), _A = /* @__PURE__ */ cr({
	__name: "Veil",
	props: { veil: { type: [Object, null] } },
	setup(e) {
		return (t, n) => e.veil && e.veil.affects.includes("picture") ? (L(), R("div", {
			key: 0,
			class: "pointer-events-none absolute inset-0 z-[15]",
			"aria-hidden": "true",
			style: N({
				backgroundColor: e.veil.color,
				opacity: e.veil.opacity,
				transition: e.veil.ms > 0 ? `opacity ${e.veil.ms}ms linear` : "none"
			})
		}, null, 4)) : B("", !0);
	}
}), vA = {
	shake: 160,
	glitch: 350
};
function yA(e) {
	let t = e.filter((e) => UO[e.name].target === "world");
	if (!t.length) return;
	let n = {}, r = [];
	for (let e of t) {
		let t = UO[e.name].motion, i = vA[e.name];
		if (i !== void 0) {
			let n = i / e.speed, a = Math.max(1, Math.round(e.durationMs / n));
			r.push(`${t} ${n.toFixed(1)}ms linear ${a}`);
		} else r.push(`${t} ${e.durationMs}ms ease-in-out 1`);
		n[`--vn-i-${e.name}`] = String(e.intensity), n[`--vn-size-${e.name}`] = String(e.size);
	}
	return n.animation = r.join(", "), n;
}
function bA(e) {
	return {
		"--vn-ms": `${e.durationMs}ms`,
		"--vn-i": String(e.intensity),
		"--vn-speed": String(e.speed),
		"--vn-size": String(e.size)
	};
}
//#endregion
//#region ../../apps/studio/app/components/player/Effects.vue?vue&type=script&setup=true&lang.ts
var xA = {
	class: "pointer-events-none absolute inset-0 z-10",
	"aria-hidden": "true"
}, SA = /* @__PURE__ */ cr({
	__name: "Effects",
	props: { effects: { type: Array } },
	setup(e) {
		let t = (e) => e.filter((e) => UO[e.name].target === "overlay");
		return (n, r) => (L(), R("div", xA, [(L(!0), R(oa, null, zr(t(e.effects), (e) => (L(), R("div", {
			key: e.id,
			class: fe(["vn-fx", I(UO)[e.name].motion]),
			style: N(("overlayVars" in n ? n.overlayVars : I(bA))(e))
		}, null, 6))), 128))]));
	}
}), CA = ["src", "alt"], wA = /* @__PURE__ */ cr({
	__name: "PortraitArt",
	props: {
		url: { type: String },
		label: { type: String },
		flip: { type: Boolean },
		head: { type: [Object, null] },
		change: { type: null }
	},
	setup(e) {
		let t = e, n = /* @__PURE__ */ Yt({
			url: t.url,
			label: t.label,
			flip: t.flip,
			head: t.head,
			change: t.change
		}), r = V(() => n.value.change === "cut" ? "vn-expr-cut" : n.value.change === "in-out" ? "vn-expr-inout" : "vn-expr"), i = /* @__PURE__ */ F(!1), a = /* @__PURE__ */ F(!1), o = dr("root");
		Tr(() => {
			let e = o.value?.$el?.querySelector("img");
			if (!e || e.complete && e.naturalWidth > 0) return;
			i.value = !0;
			let t = () => {
				requestAnimationFrame(() => a.value = !0);
			};
			e.addEventListener("load", t, { once: !0 }), e.addEventListener("error", t, { once: !0 });
		});
		let s = V(() => i.value ? {
			opacity: +!!a.value,
			transition: a.value ? "opacity var(--vn-fade, 400ms) ease-in-out" : "none"
		} : void 0);
		return Vn(() => [
			t.url,
			t.label,
			t.flip,
			t.head,
			t.change
		], ([e, t, r, i, a], o, s) => {
			if (e === n.value.url) {
				n.value = {
					url: e,
					label: t,
					flip: r,
					head: i,
					change: a
				};
				return;
			}
			let c = !1;
			s(() => {
				c = !0;
			});
			let l = new Image();
			l.src = mw(e, sb.stagePortrait) ?? e;
			let u = () => {
				c || (n.value = {
					url: e,
					label: t,
					flip: r,
					head: i,
					change: a
				});
			};
			l.decode ? l.decode().then(u, u) : (l.onload = u, l.onerror = u, l.complete && u());
		}), (e, t) => (L(), ga(fs, {
			ref_key: "root",
			ref: o,
			name: I(r),
			tag: "div",
			class: "grid h-full grid-rows-[100%]",
			duration: I(n).change === "in-out" ? 250 : void 0,
			style: N(I(s))
		}, {
			default: Pn(() => [I(n).head ? (L(), R("span", {
				key: "bubble-head",
				"data-bubble-head": "",
				"aria-hidden": "true",
				class: "pointer-events-none invisible absolute aspect-square -translate-x-1/2 -translate-y-1/2",
				style: N(I(n).head)
			}, null, 4)) : B("", !0), (L(), R("img", {
				key: I(n).url,
				src: ("sizedUrl" in e ? e.sizedUrl : I(mw))(I(n).url, I(sb).stagePortrait),
				alt: I(n).label,
				draggable: "false",
				class: "col-start-1 row-start-1 h-full w-auto max-w-none justify-self-center select-none",
				style: N(I(n).flip ? { transform: "scaleX(-1)" } : void 0)
			}, null, 12, CA))]),
			_: 1
		}, 8, [
			"name",
			"duration",
			"style"
		]));
	}
}), TA = /* @__PURE__ */ It({});
function EA(e, t) {
	e && Number.isFinite(t) && t > 0 && TA[e] !== t && (TA[e] = t);
}
//#endregion
//#region ../story-edit/src/handover/games.ts
var DA = [{
	id: "game",
	name: "Any game",
	icon: "i-lucide-gamepad-2",
	help: "A game that answers win or lose. Works with any host that handles the event \"game\".",
	actionKey: "action",
	actionWhenUnset: "play",
	actions: [{
		id: "play",
		label: "Play the game",
		params: [{
			key: "id",
			label: "What to start",
			type: "string",
			help: "An id the game understands: a level, an encounter. Leave it empty for the default."
		}],
		outcomes: [
			{
				id: "win",
				label: "Win"
			},
			{
				id: "lose",
				label: "Lose"
			},
			{
				id: "give_up",
				label: "Give up"
			}
		],
		default: "win",
		resultFlag: "game_result"
	}, {
		id: "signal",
		label: "Message game",
		help: "Sends the game a message, such as a ping or a hello. The story carries on at once; the game decides what, if anything, to do with it.",
		params: [{
			key: "signal",
			label: "Message",
			type: "string",
			required: !0,
			slug: !0,
			help: "A short name for the message, in lowercase words joined by hyphens, such as introduce-enemy or hello. A game ignores a message it does not know."
		}],
		oneWay: !0,
		outcomes: [{
			id: "sent",
			label: "Sent"
		}],
		default: "sent",
		card: "Sends the game a message: {signal}"
	}]
}], OA = (e) => DA.find((t) => t.id === e);
//#endregion
//#region ../story-edit/src/handover/describe.ts
function kA(e, t) {
	if (!e.actionKey) return e.actions[0];
	let n = t.params?.[e.actionKey] ?? e.actionWhenUnset;
	return e.actions.find((e) => e.id === n);
}
//#endregion
//#region ../story-edit/src/handover/span.ts
function AA(e) {
	let t = OA(e.name), n = t ? kA(t, e) : void 0;
	return n?.overlay ? n.overlay === "leave" ? "leave" : (e.params?.presentation ?? n.fixed?.presentation) === "overlay" ? "enter" : null : null;
}
function jA(e) {
	let t = /* @__PURE__ */ new Map(), n = "story";
	for (let r of e) {
		if (r.trigger !== void 0) {
			if (r.trigger?.presentation !== "full") for (let e of r.steps) e.hidden || t.set(e.id, "over");
			continue;
		}
		let e = n === "story" ? "story" : "unsure";
		for (let n of r.steps) {
			if (n.hidden || (e !== "story" && t.set(n.id, e), n.type !== "event")) continue;
			let r = AA(n);
			r && (e = n.inRoute ? "unsure" : r === "enter" ? "over" : "story");
		}
		n = e;
	}
	return t;
}
[.../* @__PURE__ */ new Set([
	"line",
	"narration",
	"delay",
	"sequence",
	"hold-end"
])];
//#endregion
//#region ../story-edit/src/utils/objectEdit.ts
var MA = {
	"far-left": .1,
	left: .28,
	center: .5,
	right: .72,
	"far-right": .9
}, NA = .462, PA = {
	width: .1,
	height: .1
}, FA = {
	width: .36,
	height: .27
}, IA = {
	columns: 32,
	rows: 18,
	x: 1 / 32,
	y: 1 / 18
}, LA = {
	x: IA.x / 2,
	y: IA.y / 2
};
function RA(e, t, n, r = !1) {
	if (r) return Math.round(e * 1e3) / 1e3;
	let i = 0, a = Infinity;
	for (let r of [
		e - t,
		e,
		e + t
	]) {
		let e = Math.round(r / n) * n - r;
		Math.abs(e) < a && (i = e, a = Math.abs(e));
	}
	return Math.round((e + i) * 1e3) / 1e3;
}
function zA(e) {
	let t = Math.max(-1, Math.min(1, e));
	return `${1 + t * .2} 0 0 0 0 0 1 0 0 0 0 0 ${1 - t * .2} 0 0 0 0 0 1 0`;
}
function BA(e, t) {
	if (!e) return;
	let n = [];
	if (e.brightness !== void 0 && e.brightness !== 1 && n.push(`brightness(${e.brightness})`), e.contrast !== void 0 && e.contrast !== 1 && n.push(`contrast(${e.contrast})`), e.saturation !== void 0 && e.saturation !== 1 && n.push(`saturate(${e.saturation})`), e.temperature) {
		if (t) n.push(`url(#${t})`);
		else {
			let t = `<svg xmlns="http://www.w3.org/2000/svg"><filter id="temperature" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="${zA(e.temperature)}"/></filter></svg>`;
			n.push(`url("data:image/svg+xml,${encodeURIComponent(t)}#temperature")`);
		}
	}
	return n.length > 0 ? n.join(" ") : void 0;
}
function VA(e, t) {
	let n = e > 0 ? e : 4 / 3;
	return (n >= FA.width / FA.height ? FA.width : FA.height * n) * t;
}
//#endregion
//#region ../../apps/studio/app/utils/stageTarget.ts
var HA = (e, t) => !e || !t || e.kind !== t.kind ? !1 : "id" in e && "id" in t ? e.id === t.id : !0, UA = {
	"aria-hidden": "true",
	width: "0",
	height: "0",
	class: "pointer-events-none absolute"
}, WA = ["id"], GA = ["values"], KA = [
	"onPointerdown",
	"onPointermove",
	"onPointerup",
	"onClick"
], qA = [
	"title",
	"onPointerdown",
	"onPointermove",
	"onPointerup"
], JA = [
	"data-stage-portrait",
	"data-present",
	"data-hopping",
	"onPointerdown",
	"onPointermove",
	"onPointerup",
	"onClick"
], YA = [
	"data-head-dragging",
	"onPointerdown",
	"onPointermove",
	"onClick"
], XA = [
	"title",
	"onPointerdown",
	"onPointermove"
], ZA = ["title"], QA = [
	"title",
	"onPointerdown",
	"onPointermove",
	"onPointerup",
	"onDblclick"
], $A = [
	"onPointerdown",
	"onPointermove",
	"onPointerup",
	"onClick"
], ej = [
	"title",
	"onPointerdown",
	"onPointermove",
	"onPointerup"
], tj = .14, nj = 3, rj = .3, ij = 400, aj = 4 / 3, oj = /* @__PURE__ */ cr({
	__name: "Stage",
	props: {
		stage: { type: Object },
		bundle: { type: null },
		fadeMs: { type: Number },
		bgStyle: { type: null },
		worldStyle: { type: Object },
		selectable: { type: Boolean },
		portraitsOnly: { type: Boolean },
		noTint: { type: Boolean },
		seeThrough: { type: Boolean },
		speaker: { type: null },
		toneDown: { type: Boolean },
		selected: { type: [Object, null] },
		movable: { type: Boolean },
		headGuide: { type: String },
		headEditable: { type: Boolean },
		animation: { type: null },
		enterDelayMs: { type: Number }
	},
	emits: [
		"pick",
		"place",
		"placeObject",
		"head",
		"headPick"
	],
	setup(e, { emit: t }) {
		let n = e, { t: r } = rC(), i = t, a = oO({
			base: "",
			variants: {
				selectable: { true: "cursor-pointer hover:outline-2 hover:outline-primary/60" },
				selected: { true: "outline-3 outline-primary hover:outline-primary" }
			}
		}), o = (e) => !!n.selectable && (!n.portraitsOnly || e.kind === "portrait"), s = (e) => o(e) ? a({
			selectable: !0,
			selected: HA(n.selected ?? null, e)
		}) : "";
		function c(e, t) {
			o(e) && (t.stopPropagation(), i("pick", e));
		}
		let l = oO({
			base: "absolute inset-0 transition-colors duration-1000",
			variants: { mood: {
				dawn: "bg-tone-dawn",
				day: "bg-tone-day",
				dusk: "bg-tone-dusk",
				night: "bg-tone-night",
				storm: "bg-tone-storm",
				dream: "bg-tone-dream"
			} },
			defaultVariants: { mood: "day" }
		}), u = (e) => e ? n.bundle.assets.assets[e]?.url : void 0, d = (e) => n.bundle.characters.find((t) => t.id === e), f = V(() => __(n.bundle.story.settings?.portraits)), p = V(() => ({
			on: !!n.speaker && !!n.stage.portraits[n.speaker] && Object.keys(n.stage.portraits).length > 1,
			emphasis: h_(n.bundle.story.settings?.portraits)
		}));
		function m(e) {
			let { on: t, emphasis: r } = p.value;
			if (!t) return null;
			let i = r.dim, a = n.toneDown === !1 ? "off" : n.toneDown === !0 && i === "off" ? "subtle" : i;
			return a !== "off" || r.shrink ? {
				brightness: x_(a, d(e)?.dimExtra).brightness,
				scale: r.shrink ? .96 : 1
			} : null;
		}
		let h = lr().replace(/[^a-zA-Z0-9_-]/g, ""), g = (e) => `${h}-temperature-${String(e).replace(/[^a-zA-Z0-9_-]/g, "_")}`, _ = V(() => [...new Set([...Object.values(n.stage.portraits).map((e) => e.adjust?.temperature), ...Object.values(n.stage.objects).map((e) => e.adjust?.temperature)].filter((e) => !!e))]), v = /* @__PURE__ */ Yt([]), y;
		Vn(_, (e) => {
			v.value = [.../* @__PURE__ */ new Set([...v.value, ...e])], clearTimeout(y), typeof window < "u" && (y = setTimeout(() => {
				v.value = e;
			}, Math.max(n.fadeMs, 1100)));
		}, { immediate: !0 }), Or(() => clearTimeout(y));
		let b = (e) => BA(e, e?.temperature ? g(e.temperature) : void 0), x = (e, t) => (e.brightness ?? 1) * t, S = V(() => {
			let e = n.stage.backdrop;
			return {
				filter: [e?.brightness === void 0 ? "" : `brightness(${e.brightness})`, e?.blur ? `blur(${e.blur * nj}cqw)` : ""].filter(Boolean).join(" ") || "none",
				transform: e?.blur ? `scale(${1 + e.blur * nj * .025})` : "none"
			};
		}), C = /* @__PURE__ */ It({}), w = /* @__PURE__ */ It({}), T = {}, E = /* @__PURE__ */ It({}), ee = {};
		function te(e) {
			for (let t of ee[e] ?? []) clearTimeout(t);
			ee[e] = [], Reflect.deleteProperty(C, e), w[e] = void 0;
		}
		function D(e, t) {
			te(e);
			let n = A.value?.querySelector(`[data-stage-portrait="${CSS.escape(e)}"]`);
			E[e] = n?.style.filter || "none", C[e] = t, w[e] = "out";
			let r = (t, n) => (ee[e] ??= []).push(setTimeout(n, t));
			r(ij, () => {
				Reflect.deleteProperty(C, e), w[e] = "jump";
			}), r(650, () => w[e] = "in"), r(1050, () => te(e));
		}
		Or(() => Object.keys(ee).forEach(te));
		function ne(e) {
			let t = e;
			t.style.filter = getComputedStyle(t).filter;
		}
		let O = V(() => {
			let e = Object.entries(n.stage.portraits), t = /* @__PURE__ */ new Map();
			for (let [n, r] of e) {
				if (r.pos) continue;
				let e = r.slot ?? "center";
				t.set(e, [...t.get(e) ?? [], n]);
			}
			return e.map(([e, r], i) => {
				let a = d(e), o = r.expr ?? a?.defaultExpression, s = ly(a, o), c = uy(a, o), l = r.pos ? [e] : t.get(r.slot ?? "center") ?? [e], f = (l.indexOf(e) - (l.length - 1) / 2) * tj, p = k.value?.who === e ? k.value : null, h = (r.pos ? r.pos.x : xk[r.slot ?? "center"]) + f, g = p?.mode === "move" ? p.x : C[e] ?? h, _ = n.speaker === e, v = _ ? null : m(e), y = (p?.mode === "resize" ? p.scale : r.pos?.scale ?? 1) * (c?.scale ?? 1) * (v?.scale ?? 1), S = p?.mode === "move" && p.y !== void 0 ? p.y : r.pos?.y, T = S === void 0 ? 0 : (1 - S) * 100, ee = u(s), te = ee ? py(a, o) : void 0, D = [
					c?.flip === !0,
					fy(dy(a, o), g),
					r.flip === !0
				].filter(Boolean).length % 2 == 1;
				return {
					who: e,
					x: g,
					homeX: h,
					hop: w[e],
					headRaw: te ?? null,
					head: te ? {
						left: `${(D ? 1 - te.x : te.x) * 100}%`,
						top: `${te.y * 100}%`,
						height: `${te.size * 100}%`
					} : null,
					fitScale: c?.scale ?? 1,
					current: r,
					label: `${e}${o ? ` (${o})` : ""}`,
					url: ee,
					flip: D,
					style: {
						left: `${g * 100}%`,
						...w[e] ? { opacity: +(w[e] === "in") } : {},
						bottom: `${T + (c?.lift ?? 0) * 100}%`,
						height: `${bk * 100 * y}%`,
						zIndex: r.layer === "back" ? 1 + i : r.layer === "front" ? 50 + i : _ ? 30 : 10 + i,
						"--vn-slide": h < .5 ? "-40%" : "40%",
						...w[e] === "out" ? { filter: E[e] ?? "none" } : { filter: b({
							...r.adjust,
							brightness: x(r, v?.brightness ?? 1)
						}) },
						...ee ? {} : { aspectRatio: "3 / 5" }
					}
				};
			});
		}), re = V(() => n.animation ?? f.value.animation), k = /* @__PURE__ */ F(null);
		Vn(() => O.value.map((e) => [e.who, e.homeX]), (e) => {
			let t = /* @__PURE__ */ new Set();
			for (let [r, i] of e) {
				t.add(r);
				let e = T[r];
				T[r] = i, e !== void 0 && re.value !== "cut" && !n.selectable && k.value?.who !== r && Math.abs(i - e) >= rj && D(r, e);
			}
			for (let e of Object.keys(T)) t.has(e) || Reflect.deleteProperty(T, e);
		}, { flush: "pre" });
		let A = dr("root"), j = !1, M = (e, t, n) => Math.min(n, Math.max(t, e)), ie = (e, t = 3) => Math.round(e * 10 ** t) / 10 ** t, ae = (e) => HA(n.selected ?? null, {
			kind: "portrait",
			id: e
		}), oe = (e) => !!n.movable && !!n.selectable && ae(e);
		function se(e) {
			let t = A.value?.getBoundingClientRect();
			return !t || t.width === 0 ? null : {
				x: (e.clientX - t.left) / t.width,
				y: (e.clientY - t.top) / t.height,
				w: t.width,
				h: t.height
			};
		}
		function ce(e) {
			return E_.reduce((t, n) => Math.abs(xk[n] - e) < Math.abs(xk[t] - e) ? n : t);
		}
		function le(e, t) {
			if (!oe(e.who) || t.button !== 0) return;
			let n = se(t);
			n && (t.currentTarget.setPointerCapture(t.pointerId), k.value = {
				who: e.who,
				mode: "move",
				x: e.x,
				y: e.current.pos?.y,
				scale: e.current.pos?.scale ?? 1,
				free: !1,
				grab: n.x - e.x,
				grabY: n.y - (e.current.pos?.y ?? 1),
				startX: t.clientX,
				startY: t.clientY,
				moved: !1
			});
		}
		function ue(e, t) {
			oe(e.who) && t.button === 0 && (t.stopPropagation(), t.currentTarget.setPointerCapture(t.pointerId), k.value = {
				who: e.who,
				mode: "resize",
				x: e.x,
				y: e.current.pos?.y,
				scale: e.current.pos?.scale ?? 1,
				free: !0,
				grab: 0,
				grabY: 0,
				startX: t.clientX,
				startY: t.clientY,
				moved: !1
			});
		}
		function de(e, t) {
			let n = k.value;
			if (!n || n.who !== e.who) return;
			let r = se(t);
			if (r && !(!n.moved && Math.hypot(t.clientX - n.startX, t.clientY - n.startY) < 4)) {
				if (n.moved = !0, n.mode === "resize") {
					let t = e.current.pos ? e.current.pos.y : 1, i = M(t - r.y, .12, 1.4);
					n.scale = M(ie(i / bk / e.fitScale, 2), .3, 3);
				} else n.free = t.shiftKey, n.x = M(r.x - n.grab, 0, 1), n.y = n.free ? M(ie(r.y - n.grabY), .5, 1) : void 0;
			}
		}
		function pe(e) {
			let t = k.value;
			if (k.value = null, t && t.who === e.who && t.moved) {
				if (j = !0, t.mode === "resize") {
					let n = e.current.pos ?? {
						x: ie(xk[e.current.slot ?? "center"]),
						y: 1
					};
					i("place", e.who, { pos: {
						x: n.x,
						y: n.y,
						scale: t.scale
					} });
				} else t.free ? i("place", e.who, { pos: {
					x: ie(t.x),
					y: t.y ?? 1,
					...e.current.pos?.scale === void 0 ? {} : { scale: e.current.pos.scale }
				} }) : i("place", e.who, { slot: ce(t.x) });
			}
		}
		let me = [
			{
				name: "nw",
				style: {
					left: "14.6%",
					top: "14.6%"
				},
				cursor: "cursor-nwse-resize"
			},
			{
				name: "ne",
				style: {
					left: "85.4%",
					top: "14.6%"
				},
				cursor: "cursor-nesw-resize"
			},
			{
				name: "sw",
				style: {
					left: "14.6%",
					top: "85.4%"
				},
				cursor: "cursor-nesw-resize"
			},
			{
				name: "se",
				style: {
					left: "85.4%",
					top: "85.4%"
				},
				cursor: "cursor-nwse-resize"
			}
		], he = /* @__PURE__ */ F(null);
		function ge(e, t, r) {
			if (!n.headEditable) {
				r.stopPropagation();
				return;
			}
			if (r.button !== 0) return;
			let i = r.currentTarget.closest("[data-head-guide]"), a = i?.closest("[data-stage-portrait]");
			if (!i || !a) return;
			r.stopPropagation(), r.preventDefault(), r.currentTarget.setPointerCapture(r.pointerId);
			let o = a.getBoundingClientRect(), s = i.getBoundingClientRect(), c = s.left + s.width / 2, l = s.top + s.height / 2;
			he.value = {
				who: e.who,
				mode: t,
				flip: e.flip,
				host: a,
				grabX: (r.clientX - c) / o.width,
				grabY: (r.clientY - l) / o.height,
				centerX: c,
				centerY: l,
				startReach: Math.hypot(r.clientX - c, r.clientY - l),
				startSize: e.headRaw?.size ?? 0
			};
		}
		function _e(e, t) {
			let n = he.value;
			if (!n || n.who !== e.who || !e.head) return;
			let r = n.host.getBoundingClientRect();
			if (!r.width || !r.height) return;
			let a = e.headRaw;
			if (!a) return;
			if (n.mode === "move") {
				let o = (t.clientX - r.left) / r.width - n.grabX, s = (t.clientY - r.top) / r.height - n.grabY;
				i("head", e.who, {
					x: ie(M(n.flip ? 1 - o : o, 0, 1), 3),
					y: ie(M(s, 0, 1), 3),
					size: a.size
				});
				return;
			}
			let o = Math.hypot(t.clientX - n.centerX, t.clientY - n.centerY);
			n.startReach <= 0 || i("head", e.who, {
				x: a.x,
				y: a.y,
				size: ie(M(n.startSize * (o / n.startReach), .02, .6), 3)
			});
		}
		function ve(e) {
			let t = e.current.pos;
			t?.scale !== void 0 && i("place", e.who, { pos: {
				x: t.x,
				y: t.y
			} });
		}
		function ye(e, t) {
			j ? (j = !1, t.stopPropagation()) : c({
				kind: "portrait",
				id: e
			}, t);
		}
		let be = V(() => k.value?.mode === "move" && k.value.moved && !k.value.free ? E_.map((e) => ({
			pos: e,
			x: xk[e],
			near: ce(k.value.x) === e
		})) : []), xe = /* @__PURE__ */ Yt(null), P = (e) => HA(n.selected ?? null, {
			kind: "object",
			id: e
		}), Se = (e) => !!n.movable && !!n.selectable && P(e), Ce = [
			{
				name: "nw",
				sx: -1,
				sy: -1,
				style: {
					left: "0%",
					top: "0%"
				},
				cursor: "cursor-nwse-resize"
			},
			{
				name: "ne",
				sx: 1,
				sy: -1,
				style: {
					left: "100%",
					top: "0%"
				},
				cursor: "cursor-nesw-resize"
			},
			{
				name: "sw",
				sx: -1,
				sy: 1,
				style: {
					left: "0%",
					top: "100%"
				},
				cursor: "cursor-nesw-resize"
			},
			{
				name: "se",
				sx: 1,
				sy: 1,
				style: {
					left: "100%",
					top: "100%"
				},
				cursor: "cursor-nwse-resize"
			}
		], we = Array.from({ length: IA.columns - 1 }, (e, t) => ({
			at: (t + 1) * IA.x,
			middle: t + 1 === IA.columns / 2
		})), Te = Array.from({ length: IA.rows - 1 }, (e, t) => ({
			at: (t + 1) * IA.y,
			middle: t + 1 === IA.rows / 2
		})), Ee = V(() => !!xe.value?.moved && !xe.value.released && !xe.value.free), De = {
			contain: "contain",
			cover: "cover",
			stretch: "fill"
		}, Oe = V(() => {
			let e = Vy("line", n.bundle.story.settings);
			return {
				borderWidth: "var(--vn-border-width, max(2px, 0.119617cqw))",
				borderStyle: "solid",
				borderColor: `color-mix(in srgb, ${e.border} 85%, transparent)`,
				borderRadius: e.corners === "square" ? "0" : e.corners === "round" ? "1.2cqw" : "max(4px, 0.359cqw)",
				boxSizing: "border-box",
				overflow: "hidden"
			};
		}), ke = { filter: "drop-shadow(0 0.6cqw 1.1cqw rgb(0 0 0 / 0.65))" }, Ae = (e) => Object.entries(n.stage.objects).filter(([, t]) => t.layer === e).map(([e, t]) => {
			let n = xe.value?.id === e ? xe.value : null, r = u(t.asset), i = t.frame, a;
			if (n) a = {
				left: `${n.x * 100}%`,
				top: `${n.y * 100}%`,
				width: `${n.width * 100}%`,
				height: `${n.height * 100}%`
			};
			else {
				let e = t.pos ? t.pos.x : MA[t.slot ?? "center"], n = t.pos ? t.pos.y : NA;
				if (a = {
					left: `${e * 100}%`,
					top: `${n * 100}%`
				}, i) a.width = `${i.width * 100}%`, a.height = `${i.height * 100}%`;
				else {
					let e = (r ? TA[r] : void 0) ?? aj;
					a.width = `${VA(e, t.pos?.scale ?? 1) * 100}%`, a.aspectRatio = String(e);
				}
			}
			return {
				id: e,
				url: r,
				label: t.asset,
				fit: De[i?.fit ?? "contain"],
				focus: i?.focus,
				filter: b(t.adjust),
				flipX: !!t.flipX,
				flipY: !!t.flipY,
				dress: t.style === "border" ? Oe.value : t.style === "shadow" ? ke : {},
				style: a
			};
		});
		function je(e, t, n, r) {
			if (!Se(e.id) || n.button !== 0) return;
			let i = n.currentTarget.closest("[data-stage-object]"), a = A.value?.getBoundingClientRect();
			if (!i || !a || a.width === 0) return;
			n.stopPropagation(), n.currentTarget.setPointerCapture(n.pointerId);
			let o = i.getBoundingClientRect(), s = o.width / a.width, c = o.height / a.height, l = (o.left + o.width / 2 - a.left) / a.width, u = (o.top + o.height / 2 - a.top) / a.height, d = (n.clientX - a.left) / a.width, f = (n.clientY - a.top) / a.height;
			xe.value = {
				id: e.id,
				mode: t,
				x: l,
				y: u,
				width: s,
				height: c,
				grabX: d - l,
				grabY: f - u,
				anchorX: l - (r?.sx ?? 0) * (s / 2),
				anchorY: u - (r?.sy ?? 0) * (c / 2),
				offsetX: r ? d - (l + r.sx * (s / 2)) : 0,
				offsetY: r ? f - (u + r.sy * (c / 2)) : 0,
				startCenterX: l,
				startCenterY: u,
				ratio: c > 0 ? s / c : 1,
				stage: {
					left: a.left,
					top: a.top,
					width: a.width,
					height: a.height
				},
				startX: n.clientX,
				startY: n.clientY,
				free: n.shiftKey,
				moved: !1,
				released: !1
			};
		}
		let Me = (e, t, n) => {
			let r = Math.round(e / t) * t;
			return !n && Math.abs(e - r) <= t * .45 ? r : e;
		}, Ne = null, Pe = 0;
		function Fe(e, t) {
			let n = xe.value;
			n && !n.released && n.id === e && (Ne = {
				id: e,
				clientX: t.clientX,
				clientY: t.clientY,
				shift: t.shiftKey,
				alt: t.altKey
			}, Pe ||= requestAnimationFrame(Ie));
		}
		function Ie() {
			Pe = 0;
			let e = Ne;
			Ne = null;
			let t = xe.value;
			if (!e || !t || t.released || t.id !== e.id || !t.moved && Math.hypot(e.clientX - t.startX, e.clientY - t.startY) < 4) return;
			let n = e.shift, r = (e.clientX - t.stage.left) / t.stage.width, i = (e.clientY - t.stage.top) / t.stage.height;
			if (t.mode === "move") {
				xe.value = {
					...t,
					free: n,
					moved: !0,
					x: M(RA(r - t.grabX, t.width / 2, LA.x, n), 0, 1),
					y: M(RA(i - t.grabY, t.height / 2, LA.y, n), 0, 1)
				};
				return;
			}
			let a = M(Me(r - t.offsetX, LA.x, !1), 0, 1), o = M(Me(i - t.offsetY, LA.y, !1), 0, 1), s = e.alt, c = s ? t.startCenterX : t.anchorX, l = s ? t.startCenterY : t.anchorY, u = s ? 2 : 1, d = a >= c ? 1 : -1, f = o >= l ? 1 : -1, p = u * Math.abs(a - c), m = u * Math.abs(o - l);
			if (e.shift) p = Math.max(PA.width, p), m = Math.max(PA.height, m);
			else {
				p = Math.max(p, m * t.ratio);
				let e = s ? 2 * Math.min(c, 1 - c) : d > 0 ? 1 - c : c, n = s ? 2 * Math.min(l, 1 - l) : f > 0 ? 1 - l : l;
				p = Math.min(p, e, n * t.ratio), p = Math.max(p, PA.width, PA.height * t.ratio), m = p / t.ratio;
			}
			xe.value = {
				...t,
				free: !1,
				moved: !0,
				width: ie(p),
				height: ie(m),
				x: ie(s ? c : c + d * p / 2),
				y: ie(s ? l : l + f * m / 2)
			};
		}
		let Le = 0;
		function Re(e) {
			Pe && (cancelAnimationFrame(Pe), Ie());
			let t = xe.value;
			if (!t || t.id !== e || t.released) return;
			if (!t.moved) {
				xe.value = null;
				return;
			}
			j = !0;
			let r = n.stage.objects[e];
			Be = r, xe.value = {
				...t,
				released: !0
			}, clearTimeout(Le), Le = window.setTimeout(() => {
				xe.value?.released && (xe.value = null);
			}, 600);
			let a = {
				x: ie(t.x),
				y: ie(t.y)
			};
			t.mode === "resize" ? i("placeObject", e, a, {
				fit: r?.frame?.fit ?? "cover",
				width: t.width,
				height: t.height,
				...r?.frame?.focus ? { focus: r.frame.focus } : {}
			}) : i("placeObject", e, {
				...a,
				...r?.pos?.scale === void 0 ? {} : { scale: r.pos.scale }
			});
		}
		function ze() {
			Pe && cancelAnimationFrame(Pe), Pe = 0, Ne = null, xe.value = null;
		}
		let Be;
		Vn(() => n.stage.objects[xe.value?.id ?? ""], (e) => {
			xe.value?.released && e !== Be && (xe.value = null);
		}), Or(() => {
			cancelAnimationFrame(Pe), clearTimeout(Le);
		});
		let Ve = () => {
			j = !1;
		};
		function He(e, t) {
			j ? (j = !1, t.stopPropagation()) : c({
				kind: "object",
				id: e
			}, t);
		}
		let Ue = V(() => Ae("back")), We = V(() => Ae("front"));
		return (t, n) => {
			let a = RO, d = wA, f = lC;
			return L(), R("div", {
				ref_key: "root",
				ref: A,
				class: fe(["absolute inset-0 overflow-hidden", e.seeThrough ? "" : "bg-black"]),
				style: N({
					"--vn-fade": `${e.fadeMs}ms`,
					"--vn-portrait-enter-delay": `${e.enterDelayMs ?? 0}ms`
				})
			}, [(L(), R("svg", UA, [z("defs", null, [(L(!0), R(oa, null, zr(I(v), (e) => (L(), R("filter", {
				id: g(e),
				key: e,
				"color-interpolation-filters": "sRGB"
			}, [z("feColorMatrix", {
				type: "matrix",
				values: I(zA)(e)
			}, null, 8, GA)], 8, WA))), 128))])])), z("div", {
				class: "absolute inset-0 will-change-transform",
				style: N(e.worldStyle)
			}, [
				z("div", {
					class: "vn-backdrop pointer-events-none absolute inset-0",
					style: N(I(S))
				}, [xa(po, { name: e.bgStyle === "cut" || e.bgStyle === "blur" ? `vn-bg-${e.bgStyle}` : "vn-fade" }, {
					default: Pn(() => [e.stage.background && !e.seeThrough ? (L(), R("div", {
						key: e.stage.background,
						"data-stage-background": "",
						class: fe(["pointer-events-auto absolute inset-0", o({ kind: "background" }) ? "cursor-pointer" : ""]),
						onClick: n[0] ||= (e) => c({ kind: "background" }, e)
					}, [xa(a, {
						url: u(e.stage.background),
						label: e.stage.background,
						fit: "cover"
					}, null, 8, ["url", "label"])], 2)) : B("", !0)]),
					_: 1
				}, 8, ["name"])], 4),
				xa(fs, {
					name: "vn-fade",
					tag: "div",
					class: "pointer-events-none absolute inset-0"
				}, {
					default: Pn(() => [(L(!0), R(oa, null, zr(I(Ue), (e) => (L(), R("div", {
						key: e.id,
						"data-stage-object": "",
						class: fe(["pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2", [s({
							kind: "object",
							id: e.id
						}), Se(e.id) ? "cursor-grab touch-none active:cursor-grabbing" : ""]]),
						style: N(e.style),
						onPointerdown: (t) => je(e, "move", t),
						onPointermove: (t) => Fe(e.id, t),
						onPointerup: (t) => Re(e.id),
						onPointercancel: ze,
						onClick: (t) => He(e.id, t)
					}, [z("div", {
						class: "size-full",
						style: N(e.dress)
					}, [xa(a, {
						url: e.url,
						label: e.label,
						fit: e.fit,
						focus: e.focus,
						filter: e.filter,
						"flip-x": e.flipX,
						"flip-y": e.flipY,
						onLoad: (t) => I(EA)(e.url, t)
					}, null, 8, [
						"url",
						"label",
						"fit",
						"focus",
						"filter",
						"flip-x",
						"flip-y",
						"onLoad"
					])], 4), Se(e.id) ? (L(), R(oa, { key: 0 }, zr(Ce, (t) => z("span", {
						key: t.name,
						"data-object-handle": "",
						class: fe(["absolute size-[1.6cqw] min-h-2.5 min-w-2.5 -translate-x-1/2 -translate-y-1/2 touch-none rounded-sm border-2 border-primary bg-white shadow", t.cursor]),
						style: N(t.style),
						title: I(r)("editor.object.resizeHandle"),
						onPointerdown: (n) => je(e, "resize", n, t),
						onPointermove: (t) => Fe(e.id, t),
						onPointerup: (t) => Re(e.id),
						onPointercancel: ze,
						onClick: bs(Ve, ["stop"])
					}, null, 46, qA)), 64)) : B("", !0)], 46, KA))), 128))]),
					_: 1
				}),
				e.seeThrough ? B("", !0) : (L(), R("div", {
					key: 0,
					class: "pointer-events-none absolute inset-0 bg-black",
					style: N({
						opacity: e.stage.dim ?? 0,
						transition: "opacity var(--vn-fade) linear"
					})
				}, null, 4)),
				e.noTint ? B("", !0) : (L(), R("div", {
					key: 1,
					class: fe([I(l)({ mood: e.stage.tone ?? "day" }), "pointer-events-none"])
				}, null, 2)),
				xa(fs, {
					name: `vn-portrait-${I(re)}`,
					duration: {
						enter: I(re) === "cut" ? e.enterDelayMs ?? 0 : e.fadeMs + (e.enterDelayMs ?? 0),
						leave: I(re) === "cut" ? 0 : e.fadeMs
					},
					"data-enter-delayed": !!e.enterDelayMs,
					tag: "div",
					class: "pointer-events-none absolute inset-0",
					onBeforeLeave: ne
				}, {
					default: Pn(() => [(L(!0), R(oa, null, zr(I(O), (t) => (L(), R("div", {
						key: t.who,
						"data-stage-portrait": t.who,
						"data-present": !!e.stage.portraits[t.who],
						"data-hopping": t.hop && t.hop !== "in" ? "true" : void 0,
						class: fe(["pointer-events-auto absolute -translate-x-1/2", [
							s({
								kind: "portrait",
								id: t.who
							}),
							I(k)?.who === t.who || t.hop === "jump" || e.selectable ? "" : t.hop ? "transition-opacity ease-in-out" : "transition-[left,bottom,height,filter] duration-1000 ease-in-out",
							oe(t.who) ? "cursor-grab touch-none active:cursor-grabbing" : ""
						]]),
						style: N(t.hop ? {
							...t.style,
							transitionDuration: `${ij}ms`
						} : t.style),
						onPointerdown: (e) => le(t, e),
						onPointermove: (e) => de(t, e),
						onPointerup: (e) => pe(t),
						onPointercancel: n[7] ||= (e) => k.value = null,
						onClick: (e) => ye(t.who, e)
					}, [
						t.url ? (L(), ga(d, {
							key: 0,
							url: t.url,
							label: t.label,
							flip: t.flip,
							head: t.head,
							change: t.current.exprChange
						}, null, 8, [
							"url",
							"label",
							"flip",
							"head",
							"change"
						])) : (L(), ga(a, {
							key: 1,
							url: t.url,
							label: t.label,
							width: I(sb).stagePortrait
						}, null, 8, [
							"url",
							"label",
							"width"
						])),
						t.head && e.headGuide ? (L(), R("span", {
							key: 2,
							class: fe(["absolute z-20 aspect-square -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-dashed border-amber-300 shadow-[0_0_0_1px_rgb(0_0_0/0.45)] transition-opacity", [e.headGuide === "focus" ? "bg-amber-300/25 opacity-100" : "bg-amber-300/10 opacity-75", e.headEditable ? "group pointer-events-auto cursor-move touch-none" : "pointer-events-auto cursor-pointer"]]),
							style: N(t.head),
							"data-head-dragging": I(he)?.who === t.who || void 0,
							"data-head-guide": "",
							onPointerdown: (e) => ge(t, "move", e),
							onPointermove: (e) => _e(t, e),
							onPointerup: n[3] ||= (e) => he.value = null,
							onPointercancel: n[4] ||= (e) => he.value = null,
							onClick: bs((n) => !e.headEditable && i("headPick", t.who), ["stop"])
						}, [e.headEditable ? (L(), R(oa, { key: 0 }, zr(me, (e) => z("span", {
							key: e.name,
							"data-head-handle": "",
							class: fe(["absolute size-[1.6cqw] min-h-2.5 min-w-2.5 -translate-x-1/2 -translate-y-1/2 touch-none rounded-sm border border-amber-300 bg-white shadow", e.cursor]),
							style: N(e.style),
							title: I(r)("editor.portrait.headResize"),
							onPointerdown: (e) => ge(t, "size", e),
							onPointermove: (e) => _e(t, e),
							onPointerup: n[1] ||= (e) => he.value = null,
							onPointercancel: n[2] ||= (e) => he.value = null
						}, null, 46, XA)), 64)) : B("", !0)], 46, YA)) : B("", !0),
						e.selectable && e.speaker === t.who ? (L(), R("span", {
							key: 3,
							class: fe(["absolute top-[2%] z-10 grid size-[2.4cqw] min-h-4 min-w-4 place-items-center rounded-full bg-primary text-white shadow ring-2 ring-white", t.x > .5 ? "right-[4%]" : "left-[4%]"]),
							title: I(r)("editor.speakerMarker", { name: t.label })
						}, [xa(f, {
							name: "i-lucide-message-circle",
							class: "size-[65%]"
						})], 10, ZA)) : B("", !0),
						oe(t.who) ? (L(), R("span", {
							key: 4,
							"data-resize": "",
							class: "absolute top-0 left-1/2 size-[2.2cqw] min-h-3 min-w-3 -translate-x-1/2 -translate-y-1/2 cursor-ns-resize touch-none rounded-full border-2 border-white bg-primary shadow",
							title: I(r)("editor.portrait.resizeHandle"),
							onPointerdown: (e) => ue(t, e),
							onPointermove: (e) => de(t, e),
							onPointerup: (e) => pe(t),
							onPointercancel: n[5] ||= (e) => k.value = null,
							onDblclick: bs((e) => ve(t), ["stop"]),
							onClick: n[6] ||= bs(() => {}, ["stop"])
						}, null, 40, QA)) : B("", !0)
					], 46, JA))), 128))]),
					_: 1
				}, 8, [
					"name",
					"duration",
					"data-enter-delayed"
				]),
				(L(!0), R(oa, null, zr(I(be), (e) => (L(), R("div", {
					key: e.pos,
					class: fe(["pointer-events-none absolute inset-y-0 z-40 w-[10%] -translate-x-1/2 border-x border-dashed transition-colors", e.near ? "border-primary bg-primary/20" : "border-white/30"]),
					style: N({ left: `${e.x * 100}%` })
				}, null, 6))), 128)),
				I(Ee) ? (L(), R(oa, { key: 2 }, [(L(!0), R(oa, null, zr(I(we), (e) => (L(), R("div", {
					key: `gx${e.at}`,
					class: fe(["pointer-events-none absolute inset-y-0 z-110 w-px", e.middle ? "bg-white/35" : "bg-white/12"]),
					style: N({ left: `${e.at * 100}%` })
				}, null, 6))), 128)), (L(!0), R(oa, null, zr(I(Te), (e) => (L(), R("div", {
					key: `gy${e.at}`,
					class: fe(["pointer-events-none absolute inset-x-0 z-110 h-px", e.middle ? "bg-white/35" : "bg-white/12"]),
					style: N({ top: `${e.at * 100}%` })
				}, null, 6))), 128))], 64)) : B("", !0),
				xa(fs, {
					name: "vn-fade",
					tag: "div",
					class: "pointer-events-none absolute inset-0 z-100"
				}, {
					default: Pn(() => [(L(!0), R(oa, null, zr(I(We), (e) => (L(), R("div", {
						key: e.id,
						"data-stage-object": "",
						class: fe(["pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2", [s({
							kind: "object",
							id: e.id
						}), Se(e.id) ? "cursor-grab touch-none active:cursor-grabbing" : ""]]),
						style: N(e.style),
						onPointerdown: (t) => je(e, "move", t),
						onPointermove: (t) => Fe(e.id, t),
						onPointerup: (t) => Re(e.id),
						onPointercancel: ze,
						onClick: (t) => He(e.id, t)
					}, [z("div", {
						class: "size-full",
						style: N(e.dress)
					}, [xa(a, {
						url: e.url,
						label: e.label,
						fit: e.fit,
						focus: e.focus,
						filter: e.filter,
						"flip-x": e.flipX,
						"flip-y": e.flipY,
						onLoad: (t) => I(EA)(e.url, t)
					}, null, 8, [
						"url",
						"label",
						"fit",
						"focus",
						"filter",
						"flip-x",
						"flip-y",
						"onLoad"
					])], 4), Se(e.id) ? (L(), R(oa, { key: 0 }, zr(Ce, (t) => z("span", {
						key: t.name,
						"data-object-handle": "",
						class: fe(["absolute size-[1.6cqw] min-h-2.5 min-w-2.5 -translate-x-1/2 -translate-y-1/2 touch-none rounded-sm border-2 border-primary bg-white shadow", t.cursor]),
						style: N(t.style),
						title: I(r)("editor.object.resizeHandle"),
						onPointerdown: (n) => je(e, "resize", n, t),
						onPointermove: (t) => Fe(e.id, t),
						onPointerup: (t) => Re(e.id),
						onPointercancel: ze,
						onClick: bs(Ve, ["stop"])
					}, null, 46, ej)), 64)) : B("", !0)], 46, $A))), 128))]),
					_: 1
				})
			], 4)], 6);
		};
	}
}), sj = {
	class: "pointer-events-none absolute inset-0",
	style: {
		"background-color": "#26262c",
		"background-image": "repeating-conic-gradient(#33333b 0% 25%, #26262c 0% 50%)",
		"background-size": "4cqw 4cqw"
	}
}, cj = {
	key: 0,
	class: "absolute top-[3cqw] left-1/2 -translate-x-1/2 rounded-full bg-black/50 px-[2cqw] py-[0.6cqw] text-[1.8cqw] whitespace-nowrap text-white/80"
}, lj = /* @__PURE__ */ cr({
	__name: "Checkerboard",
	props: { label: { type: String } },
	setup(e) {
		return (t, n) => (L(), R("div", sj, [e.label ? (L(), R("p", cj, P(e.label), 1)) : B("", !0)]));
	}
});
//#endregion
//#region ../../apps/studio/app/utils/portrait.ts
function uj(e, t, n) {
	let r = e.characters.find((e) => e.id === t.speaker), i = t.portrait?.faceSide ?? r?.faceSide ?? __(e.story.settings?.portraits).faceSide;
	if (i !== "follow") return i;
	let a = t.speaker ? n?.portraits[t.speaker] : void 0;
	return (a?.pos ? a.pos.x : a?.slot ? xk[a.slot] : .5) > .6 ? "right" : "left";
}
function dj(e, t, n) {
	if (t.kind !== "line" || !t.speaker) return;
	let r = t.portrait?.show ?? __(e.story.settings?.portraits).show;
	if (r === "stage" || r === "none") return;
	let i = e.characters.find((e) => e.id === t.speaker), a = sy(i, t.expr ?? n?.portraits[t.speaker]?.expr), o = a?.asset;
	if (o) return {
		url: e.assets.assets[o]?.url,
		label: o,
		side: uj(e, t, n),
		...a && i?.faceCrops?.[a.expression] ? { crop: i.faceCrops[a.expression] } : {}
	};
}
function fj(e) {
	return e?.kind === "line" ? {
		speaker: e.speaker,
		toneDown: e.portrait?.toneDown
	} : {
		speaker: void 0,
		toneDown: void 0
	};
}
function pj(e, t) {
	let n = __(e.story.settings?.portraits).animation;
	if (!t) return n;
	let r = e.story.scenes.flatMap((e) => e.steps).find((e) => e.id === t);
	if (!r) return n;
	if (r.type === "line" && r.portrait?.animation) return r.portrait.animation;
	for (let e of [...r.stage ?? []].reverse()) if ((e.op === "enter" || e.op === "exit" || e.op === "clear") && e.animation) return e.animation;
	return n;
}
function mj(e, t, n) {
	let r = e.characters.find((e) => e.id === t.speaker), i = t.speaker ? n?.portraits[t.speaker] : void 0;
	return i?.pos?.x ?? t.portrait?.pos?.x ?? xk[i?.slot ?? t.portrait?.slot ?? r?.home ?? "left"];
}
function hj(e, t) {
	let n = (t) => `vns:save:${e}:${t}`, r = (r) => {
		try {
			let i = t?.getItem(n(r));
			if (!i) return;
			let a = JSON.parse(i);
			return a.snapshot?.storyId === e ? a : void 0;
		} catch {
			return;
		}
	}, i = (e, r) => {
		try {
			return t?.setItem(n(e), JSON.stringify(r)), t !== null;
		} catch {
			return !1;
		}
	};
	return {
		read: r,
		write: i,
		auto: () => r("auto"),
		writeAuto: (e, t) => i("auto", {
			snapshot: e,
			savedAt: Date.now(),
			label: t
		}),
		clear(e) {
			try {
				t?.removeItem(n(e));
			} catch {}
		},
		slots: () => Array.from({ length: 3 }, (e, t) => r(`slot${t + 1}`))
	};
}
//#endregion
//#region ../../apps/studio/app/utils/audio.ts
var gj = .35, _j = 200, vj = 600, yj = 10 ** (-36 / 20);
function bj(e) {
	return e <= 0 ? 0 : e >= 1 ? 1 : (10 ** (-36 * (1 - e) / 20) - yj) / (1 - yj);
}
var xj = class {
	resolve;
	create;
	music = null;
	muted = !1;
	suspended = !1;
	master = 1;
	fading = /* @__PURE__ */ new Set();
	effects = /* @__PURE__ */ new Set();
	voices = /* @__PURE__ */ new Set();
	endings = /* @__PURE__ */ new Set();
	duck = 1;
	duckTimer;
	cover = 1;
	coverTimer;
	constructor(e, t = (e) => new Audio(e)) {
		this.resolve = e, this.create = t;
	}
	get isMuted() {
		return this.muted;
	}
	get currentMusic() {
		return this.music?.key ?? null;
	}
	suspend() {
		this.suspended || (this.suspended = !0, this.music?.el.pause());
	}
	resume() {
		this.suspended && (this.suspended = !1, this.music && Promise.resolve(this.music.el.play()).catch(() => void 0));
	}
	setMuted(e) {
		this.muted = e, this.music && (this.music.el.volume = this.musicVolume(this.music)), this.syncVoices();
	}
	setMasterVolume(e) {
		this.master = Math.min(1, Math.max(0, e)), this.music && (this.music.el.volume = this.musicVolume(this.music)), this.syncVoices();
	}
	syncVoices() {
		for (let e of this.voices) e.el.volume = this.effective(e.level);
	}
	setMusic(e, t = {}) {
		let n = t.volume ?? 1, r = t.fadeMs ?? 800;
		if (this.music && this.music.key === e) {
			this.fade(this.music, n, r);
			return;
		}
		let i = this.music;
		if (this.music = null, i && this.fade(i, 0, r, () => this.dispose(i)), e === null) return;
		let a = this.resolve(e);
		if (!a) return;
		let o = this.create(a);
		o.loop = !0, o.volume = 0, t.offsetMs && t.offsetMs > 0 && this.seek(o, t.offsetMs);
		let s = {
			key: e,
			el: o,
			level: 0
		};
		this.music = s, this.suspended || Promise.resolve(o.play()).catch(() => void 0), this.fade(s, n, r);
	}
	seek(e, t) {
		let n = () => {
			let n = e.duration, r = t / 1e3;
			try {
				e.currentTime = n !== void 0 && Number.isFinite(n) && n > 0 ? r % n : r;
			} catch {}
		};
		n(), (e.duration === void 0 || !Number.isFinite(e.duration)) && (e.onloadedmetadata = n);
	}
	playSfx(e, t = 1, n) {
		this.playOnce(e, t, n);
	}
	playVoice(e, t = {}) {
		t.layer || this.stopVoice({ keepLayered: !0 });
		let n = this.resolve(e);
		if (!n || this.muted || this.suspended) return;
		let r = this.create(n), i = t.volume ?? 1;
		r.volume = this.effective(i);
		let a = {
			el: r,
			ducking: t.duck !== !1,
			layered: !!t.layer,
			level: i
		};
		this.voices.add(a);
		let o = () => this.release(a);
		r.onended = o, r.onerror = o, t.end && (a.cancelEnd = this.scheduleEnd(r, r.volume, t.end, o)), this.syncDuck(), Promise.resolve(r.play()).catch(o);
	}
	get speaking() {
		for (let e of this.voices) if (!e.layered) return !0;
		return !1;
	}
	stopVoice(e = {}) {
		for (let t of [...this.voices]) e.keepLayered && t.layered || (t.cancelEnd?.(), t.el.onended = null, t.el.onerror = null, t.el.pause(), t.el.currentTime = 0, this.voices.delete(t));
		this.syncDuck();
	}
	release(e) {
		e.cancelEnd?.(), this.voices.delete(e), this.syncDuck();
	}
	syncDuck() {
		let e = [...this.voices].some((e) => e.ducking);
		this.rampDuck(e ? gj : 1);
	}
	rampDuck(e) {
		this.duckTimer && clearInterval(this.duckTimer);
		let t = this.duck, n = e < t ? _j : vj, r = Date.now(), i = () => {
			this.music && (this.music.el.volume = this.musicVolume(this.music));
		};
		t !== e && (this.duckTimer = setInterval(() => {
			let a = Math.min(1, (Date.now() - r) / n);
			this.duck = t + (e - t) * a, i(), a >= 1 && (clearInterval(this.duckTimer), this.duckTimer = void 0);
		}, 40));
	}
	musicVolume(e) {
		return this.effective(e.level * this.duck * this.cover);
	}
	fadeMusicTo(e, t, n = !1) {
		this.coverTimer && clearInterval(this.coverTimer), this.coverTimer = void 0;
		let r = Math.min(1, Math.max(0, e)), i = this.cover, a = () => {
			this.music && (this.music.el.volume = this.musicVolume(this.music));
		};
		if (t <= 0 || i === r) {
			this.cover = r, a();
			return;
		}
		let o = Date.now();
		this.coverTimer = setInterval(() => {
			let e = Math.min(1, (Date.now() - o) / t), s = n ? bj(e) : e;
			this.cover = i + (r - i) * s, a(), e >= 1 && (clearInterval(this.coverTimer), this.coverTimer = void 0);
		}, 40);
	}
	stopSounds() {
		this.stopVoice();
		for (let e of this.effects) e.onended = null, e.onerror = null, e.pause(), e.currentTime = 0;
		this.effects.clear();
	}
	stopAll() {
		this.stopVoice();
		for (let e of [...this.endings]) e();
		for (let e of this.effects) e.onended = null, e.onerror = null, e.pause(), e.currentTime = 0;
		if (this.effects.clear(), this.music) {
			let e = this.music;
			this.music = null, this.dispose(e);
		}
		for (let e of [...this.fading]) this.dispose(e);
		this.fadeMusicTo(1, 0);
	}
	scheduleEnd(e, t, n, r) {
		let i = Math.min(Math.max(n.fadeMs ?? 0, 0), n.afterMs), a = {}, o = () => {
			clearTimeout(a.cut), clearTimeout(a.fadeStart), clearInterval(a.fade), this.endings.delete(o);
		};
		return this.endings.add(o), i > 0 && (a.fadeStart = setTimeout(() => {
			let n = Date.now();
			a.fade = setInterval(() => {
				let r = Math.min(1, (Date.now() - n) / i);
				e.volume = this.muted ? 0 : t * (1 - r);
			}, 40);
		}, n.afterMs - i)), a.cut = setTimeout(() => {
			o(), e.onended = null, e.onerror = null, e.pause(), e.currentTime = 0, r();
		}, n.afterMs), o;
	}
	playOnce(e, t, n) {
		let r = this.resolve(e);
		if (!r || this.muted || this.suspended) return;
		let i = this.create(r);
		i.volume = this.effective(t), this.effects.add(i);
		let a, o = () => {
			a?.(), this.effects.delete(i);
		};
		i.onended = o, i.onerror = o, n && (a = this.scheduleEnd(i, i.volume, n, o)), Promise.resolve(i.play()).catch(o);
	}
	effective(e) {
		return this.muted ? 0 : Math.min(1, Math.max(0, e * this.master));
	}
	fade(e, t, n, r) {
		e.timer && clearInterval(e.timer);
		let i = e.level;
		if (n <= 0 || i === t) {
			e.level = t, e.el.volume = this.musicVolume(e), r?.();
			return;
		}
		this.fading.add(e);
		let a = Date.now();
		e.timer = setInterval(() => {
			let o = Math.min(1, (Date.now() - a) / n);
			e.level = i + (t - i) * o, e.el.volume = this.musicVolume(e), o >= 1 && (clearInterval(e.timer), e.timer = void 0, this.fading.delete(e), r?.());
		}, 40);
	}
	dispose(e) {
		e.timer && clearInterval(e.timer), this.fading.delete(e), e.el.pause(), e.el.currentTime = 0;
	}
}, Sj = 2600, Cj = 400, wj = 1200, Tj = 400, Ej = 2500, Dj = "vns.muted";
function Oj(e, t, n = {}) {
	let r = n.engine !== void 0, i = n.engine ?? DC(), a = n.persist ?? !0, o = hj(e.story.id, a ? kj() : null), s = n.audio ?? new xj((t) => e.assets.assets[t]?.url), c = /* @__PURE__ */ F(!1), l = /* @__PURE__ */ F(r ? "playing" : "title"), u = /* @__PURE__ */ Yt(null), d = /* @__PURE__ */ Yt(_C()), f = /* @__PURE__ */ F(Cj), p = /* @__PURE__ */ F("fade"), m = /* @__PURE__ */ F(null), h = /* @__PURE__ */ F(null), g = /* @__PURE__ */ F(null), _ = /* @__PURE__ */ F([]), v = /* @__PURE__ */ F([]), y = /* @__PURE__ */ F([]), b = /* @__PURE__ */ F([]), x = /* @__PURE__ */ F(null), S = /* @__PURE__ */ Yt({}), C = a ? kj() : null, w = /* @__PURE__ */ F(t ?? (a ? XS(e.story.languages, (() => {
		try {
			return C?.getItem(JS(e.story.id)) ?? null;
		} catch {
			return null;
		}
	})(), navigator.languages ?? []) : e.story.languages.source)), T = n.mute ? null : kj(), E = /* @__PURE__ */ F(n.mute?.current() ?? !1), ee = n.mute?.subscribe((e) => E.value = e);
	try {
		n.mute || (E.value = T?.getItem(Dj) === "1");
	} catch {}
	!n.audio && !n.mute && s.setMuted(E.value);
	let te = /* @__PURE__ */ F([]), D = /* @__PURE__ */ F(!1), ne = /* @__PURE__ */ F(null), O = /* @__PURE__ */ F(o.slots()), re = 1, k = [], A = !1, j, M = !0;
	function ie() {
		clearTimeout(j);
		let e = m.value;
		e && !e.corner && (M || e.durationMs === void 0) && (j = setTimeout(() => m.value = null, e.durationMs ?? Sj));
	}
	let ae = null;
	r || (te.value = i.load(e, {
		lang: w.value,
		hostEvents: e.story.contract.hostEvents,
		...n.stopAtBranchingEvents ? { hostEventSteps: Zx(e.story) } : {}
	}).warnings), w.value = i.lang, S.value = i.getFlags(), D.value = o.auto() !== void 0;
	function oe(e, t) {
		let n = re++, r = s_(e);
		_.value = [..._.value, {
			id: n,
			...r,
			...t ? { owner: t } : {}
		}], setTimeout(() => {
			_.value = _.value.filter((e) => e.id !== n);
		}, r.durationMs + 100);
	}
	function se(t) {
		if (t.kind !== "line" && t.kind !== "narration") return;
		let n = t.kind === "line" ? dj(e, t, d.value) : void 0, r = {
			stepId: t.stepId,
			...t.kind === "line" ? {
				speaker: t.speakerName,
				...t.speakerColor ? { color: t.speakerColor } : {}
			} : {},
			...n?.url ? { face: {
				url: n.url,
				label: n.label
			} } : {},
			text: t.text
		};
		b.value[b.value.length - 1]?.stepId === t.stepId ? b.value = [...b.value.slice(0, -1), r] : b.value = [...b.value, r];
	}
	let N = null, ce = !1;
	function le(e, t) {
		let n = t.find((e) => e.op === "music"), i = e.music?.asset ?? null, a = s.currentMusic !== i && (!r || ce);
		ce = !1, (n || i !== N || a) && (N = i, s.setMusic(e.music?.asset ?? null, {
			volume: e.music?.volume ?? 1,
			fadeMs: n && "fadeMs" in n ? n.fadeMs : void 0
		}));
	}
	let ue = (e) => {
		let t = e.flatMap((e) => "fadeMs" in e && e.fadeMs !== void 0 ? [e.fadeMs] : []);
		return t.length ? Math.max(...t) : Cj;
	}, de = (e) => e.filter((e) => e.op === "bg").at(-1)?.style ?? "fade", fe = !1, pe;
	function me() {
		clearTimeout(pe), pe = void 0, fe = !1;
	}
	let he = (e) => +!e.veil?.affects.includes("music"), ge = !1;
	function _e(e) {
		let t = e.veil;
		t ? h.value = {
			color: t.color,
			affects: t.affects,
			opacity: 1,
			ms: 0
		} : h.value && h.value.opacity !== 0 && (h.value = {
			...h.value,
			opacity: 0,
			ms: 0
		}), fe || s.fadeMusicTo(+!t?.affects.includes("music"), 0);
	}
	function ve() {
		if (ae) for (let e of ae.timers) clearTimeout(e);
		ae = null, g.value = null;
	}
	function ye(e, t, n) {
		ve(), u.value = e;
		let r = e.affects.includes("picture"), i = e.affects.includes("music"), a = e.mode === "through" && r, o = !1, c = () => {
			o || (o = !0, f.value = a ? 0 : ue(n), p.value = de(n), d.value = t, le(t, n));
		};
		a || c();
		let l = [], m = (e, t) => void l.push(setTimeout(t, e)), _ = (t, n) => {
			h.value = {
				color: e.color,
				affects: e.affects,
				opacity: t,
				ms: n
			};
		}, v = 30 + e.outMs, y = v + e.holdMs, b = y + e.inMs;
		_(+!!e.covered, 0), e.mode !== "in" && (e.affects.includes("dialog") && (g.value = {
			opacity: 1,
			ms: 0
		}), m(30, () => {
			_(1, e.outMs), i && s.fadeMusicTo(0, e.outMs), g.value &&= {
				opacity: 0,
				ms: e.outMs
			};
		})), a && m(v, c), e.mode !== "out" && m(y, () => {
			_(0, e.inMs), i && s.fadeMusicTo(1, e.inMs);
		}), m(b, () => be()), ae = {
			stepId: e.stepId,
			timers: l,
			land: () => {
				c(), _e(t);
			}
		};
	}
	function be() {
		let e = ae;
		if (e) {
			ae = null;
			for (let t of e.timers) clearTimeout(t);
			g.value = null, e.land(), i.transitionDone();
		}
	}
	let xe = {
		view(t, n, r) {
			if (t.kind === "transition") ae?.stepId === t.stepId ? u.value = t : ye(t, n, r);
			else {
				if (_e(n), m.value?.durationMs !== void 0 && (t.kind !== "delay" || !t.stepId.startsWith("scene-title:")) && (clearTimeout(j), m.value = null), u.value = t, d.value = n, (t.kind === "line" || t.kind === "narration" || t.kind === "choice" || t.kind === "delay") && k[k.length - 1]?.stepId !== t.stepId) {
					let n = e.story.scenes.find((e) => e.steps.some((e) => e.id === t.stepId))?.id;
					n && k.push({
						sceneId: n,
						stepId: t.stepId
					});
				}
				if (f.value = ue(r), p.value = de(r), le(n, r), (t.kind === "line" || t.kind === "narration") && (t.voice ? s.playVoice(t.voice, { duck: t.duckMusic !== !1 }) : s.stopVoice({ keepLayered: !0 })), t.kind === "sequence" && !t.blocking && (v.value = [...v.value, {
					id: re++,
					sequenceId: t.sequenceId,
					sequence: t.sequence,
					stepId: t.stepId,
					layer: t.layer,
					hold: t.hold,
					leavingMs: null,
					played: t.played ?? !1,
					frozen: t.played ?? !1,
					endAfterMs: null
				}]), t.kind === "scene" && !t.blocking && (y.value = [...y.value, {
					id: re++,
					view: t
				}]), t.kind === "hold-end" && we(t.start, t.ending === "cut" ? 0 : t.fadeMs, t.force), se(t), t.kind === "narration" || t.kind === "line" || t.kind === "choice") {
					let e = t.kind === "choice" ? t.prompt ?? "" : t.text;
					o.writeAuto(i.snapshot(), e.slice(0, 80)), D.value = !0;
				}
			}
		},
		transient(e) {
			e.op === "effect" ? oe(e) : s.playSfx(e.asset, e.volume ?? 1);
		},
		scene(t) {
			m.value = {
				...t,
				number: e.story.scenes.filter((e) => !e.trigger).findIndex((e) => e.id === t.sceneId) + 1
			}, ie();
		},
		hostEvent(e) {
			r || (x.value = e);
		},
		flagChanged() {
			S.value = i.getFlags();
		}
	}, P = i.subscribe(xe), Se = r ? i.getView() : null;
	Se && xe.view?.(Se.view, Se.stage, []);
	function Ce(e, t) {
		let n = () => {
			v.value = v.value.filter((t) => !e.includes(t.id));
		};
		t <= 0 ? n() : (v.value = v.value.map((n) => e.includes(n.id) ? {
			...n,
			leavingMs: t
		} : n), setTimeout(n, t + 50));
	}
	function we(e, t, n = !1) {
		let r = v.value.filter((t) => t.hold && t.stepId === e);
		if (Ce(r.filter((e) => n || e.played).map((e) => e.id), t), n) return;
		let i = r.filter((e) => !e.played).map((e) => e.id);
		i.length && (v.value = v.value.map((e) => i.includes(e.id) ? {
			...e,
			endAfterMs: t
		} : e));
	}
	function Te(e) {
		let t = v.value.find((t) => t.id === e);
		t && !t.played && (v.value = v.value.map((t) => t.id === e ? {
			...t,
			played: !0
		} : t), t.endAfterMs !== null && Ce([e], t.endAfterMs));
	}
	let Ee = null, De;
	function Oe(e) {
		let t = v.value.find((t) => t.id === e);
		t && t.ready === !1 && (v.value = v.value.map((t) => t.id === e ? {
			...t,
			ready: !0
		} : t)), Ee === e && (Ee = null, clearTimeout(De), i.sequenceDone());
	}
	function ke() {
		Ee = null, clearTimeout(De), me(), ve(), _.value = [], v.value = [], y.value = [], x.value = null, m.value = null;
	}
	return {
		engine: i,
		audio: s,
		paused: c,
		bundle: e,
		screen: l,
		view: u,
		stage: d,
		fadeMs: f,
		bgStyle: p,
		sceneCard: m,
		veil: h,
		dialogFade: g,
		effects: _,
		overlays: v,
		sceneOverlays: y,
		log: b,
		hostEvent: x,
		flags: S,
		lang: w,
		muted: E,
		warnings: te,
		hasAutosave: D,
		heldDelay: ne,
		slots: O,
		triggerEffect: oe,
		restoreMusic() {
			ce = !0;
		},
		setPaused(e) {
			c.value !== e && (c.value = e, e && s.stopVoice());
		},
		setSceneTitleAutoplay(e) {
			M = e, ie();
		},
		begin(e, t = {}) {
			ke(), b.value = [], k = [], ne.value = null, A = !!t.ignoreConditions, l.value = "playing", i.start({
				...e ? {
					from: e,
					...t.withOpening ? { withOpening: !0 } : {}
				} : {},
				...t.ignoreConditions ? { ignoreConditions: !0 } : {}
			});
		},
		continueGame() {
			let e = o.auto();
			return e ? (ke(), l.value = "playing", w.value = e.snapshot.lang, i.restore(e.snapshot), S.value = i.getFlags(), !0) : !1;
		},
		advance: () => i.advance(),
		speaking: () => s.speaking,
		delayDone() {
			ne.value = null, i.delayDone();
		},
		transitionDone: be,
		back() {
			let e = u.value && "stepId" in u.value ? u.value.stepId : null, t = k[k.length - 1]?.stepId === e ? k.pop() : void 0, n = k.pop();
			if (!n) return t && k.push(t), !1;
			let r = b.value.findIndex((e) => e.stepId === n.stepId);
			return r >= 0 && (b.value = b.value.slice(0, r)), ke(), s.stopVoice(), ne.value = null, i.start({
				from: n,
				...A ? { ignoreConditions: !0 } : {}
			}), u.value?.kind === "delay" && (ne.value = u.value.stepId), !0;
		},
		choose: (e) => i.choose(e),
		sequenceSkipped(e) {
			_.value = _.value.filter((t) => t.owner !== e), s.stopSounds();
		},
		sequenceDone() {
			let e = u.value;
			if (e?.kind === "sequence" && e.hold && e.blocking) {
				let t = re++;
				Ee = t, clearTimeout(De), De = setTimeout(() => Oe(t), 2e3), v.value = [...v.value, {
					id: t,
					sequenceId: e.sequenceId,
					sequence: e.sequence,
					stepId: e.stepId,
					layer: e.layer,
					hold: !0,
					leavingMs: null,
					played: !0,
					frozen: !0,
					endAfterMs: null,
					ready: !1
				}];
			} else i.sequenceDone();
		},
		overlayReady: Oe,
		sceneDone() {
			fe = ge, i.sceneDone(), ge && (ge = !1, pe = setTimeout(() => {
				me(), s.fadeMusicTo(he(d.value), Ej, !0);
			}, Tj));
		},
		sceneBeforePlay(e) {
			let t = fe;
			return me(), ge = e && s.currentMusic !== null, ge ? (s.fadeMusicTo(0, wj), new Promise((e) => setTimeout(e, 1250))) : (t && s.fadeMusicTo(he(d.value), Ej, !0), Promise.resolve());
		},
		finishSceneOverlay(e) {
			y.value = y.value.filter((t) => t.id !== e);
		},
		resume(e) {
			x.value = null, i.resume(e);
		},
		holdPlayed: Te,
		finishOverlay(e) {
			v.value = v.value.filter((t) => t.id !== e);
		},
		setLanguage(t) {
			i.setLanguage(t), w.value = i.lang;
			try {
				C?.setItem(JS(e.story.id), w.value);
			} catch {}
		},
		toggleMute() {
			if (n.mute) n.mute.set(!E.value);
			else {
				E.value = !E.value, s.setMuted(E.value);
				try {
					T?.setItem(Dj, E.value ? "1" : "0");
				} catch {}
			}
		},
		save(e) {
			let t = u.value, n = t && (t.kind === "line" || t.kind === "narration") ? t.text.slice(0, 80) : "", r = o.write(`slot${e}`, {
				snapshot: i.snapshot(),
				savedAt: Date.now(),
				label: n
			});
			return O.value = o.slots(), r;
		},
		load(e) {
			let t = o.read(`slot${e}`);
			return t ? (ke(), l.value = "playing", w.value = t.snapshot.lang, i.restore(t.snapshot), S.value = i.getFlags(), !0) : !1;
		},
		toTitle() {
			s.stopAll(), ke(), h.value = null, d.value = _C(), u.value = null, l.value = "title", D.value = o.auto() !== void 0;
		},
		watchVisibility() {
			if (n.audio) return () => void 0;
			let e = () => document.hidden ? s.suspend() : s.resume(), t = () => s.suspend();
			return document.addEventListener("visibilitychange", e), window.addEventListener("pagehide", t), window.addEventListener("pageshow", e), e(), () => {
				document.removeEventListener("visibilitychange", e), window.removeEventListener("pagehide", t), window.removeEventListener("pageshow", e);
			};
		},
		dispose() {
			P(), ee?.(), n.audio || s.stopAll(), me(), ve(), clearTimeout(j);
		}
	};
}
function kj() {
	try {
		return window.localStorage;
	} catch {
		return null;
	}
}
//#endregion
//#region src/shims/nuxt.ts
var Aj = /* @__PURE__ */ new Map();
function jj(e, t) {
	return Aj.has(e) || Aj.set(e, /* @__PURE__ */ F(t())), Aj.get(e);
}
function Mj() {
	return { query: {} };
}
//#endregion
//#region ../../apps/studio/app/composables/useStageLayout.ts
function Nj() {
	let e = Mj();
	return jj("stage-layout", () => e.query.stageLayout === "classic" ? "classic" : "corners");
}
//#endregion
//#region ../../apps/studio/app/utils/autoplay.ts
var Pj = [
	"slow",
	"normal",
	"fast"
], Fj = {
	slow: 1.6,
	normal: 1,
	fast: .55
};
function Ij(e) {
	return Pj[(Pj.indexOf(e) + 1) % Pj.length];
}
function Lj(e, t = "normal") {
	let n = Math.min(7e3, Math.max(1400, 900 + e * 45));
	return Math.round(Math.max(700, n * Fj[t]));
}
//#endregion
//#region ../../apps/studio/app/components/player/Player.vue?vue&type=script&setup=true&lang.ts
var Rj = ["lang"], zj = ["data-stage-layout", "data-text-style"], Bj = {
	key: 4,
	class: "pointer-events-none absolute top-[1.2cqw] left-1/2 z-50 -translate-x-1/2 rounded-full bg-red-600/90 px-[1.4cqw] py-[0.4cqw] text-[1.4cqw] leading-none font-semibold tracking-wide text-white uppercase",
	role: "status"
}, Vj = { class: "sr-only" }, Hj = "vns.autoplaySpeed", Uj = 320, Wj = 220, Gj = 200, Kj = 1e3, qj = /*#__PURE__*/ ((e, t) => {
	let n = e.__vccOpts || e;
	for (let [e, r] of t) n[e] = r;
	return n;
})(/* @__PURE__ */ cr({
	__name: "Player",
	props: {
		bundle: { type: null },
		lang: {
			default: void 0,
			type: String
		},
		embedded: { type: Boolean },
		sceneTitleAutoplay: {
			type: Boolean,
			default: !0
		},
		from: {
			default: void 0,
			type: Object
		},
		withOpening: {
			type: Boolean,
			default: !1
		},
		copyProjects: {
			default: void 0,
			type: Array
		},
		slug: {
			default: void 0,
			type: String
		},
		engine: {
			default: void 0,
			type: Object
		},
		audio: {
			default: void 0,
			type: Object
		},
		mute: {
			default: void 0,
			type: Object
		},
		mode: {
			default: "full",
			type: String
		},
		paused: {
			type: Boolean,
			default: !1
		},
		controls: {
			type: Boolean,
			default: !0
		},
		active: {
			type: Boolean,
			default: !0
		},
		language: {
			default: void 0,
			type: String
		}
	},
	emits: [
		"exit",
		"restart",
		"gameplay"
	],
	setup(e, { emit: t }) {
		let n = e, r = t, i = n.engine !== void 0, a = Oj(n.bundle, n.lang, {
			persist: !n.embedded && !i,
			stopAtBranchingEvents: !!n.embedded,
			...n.engine ? { engine: n.engine } : {},
			...n.audio ? { audio: n.audio } : {},
			...n.mute ? { mute: n.mute } : {}
		});
		Vn(() => n.paused, (e) => a.setPaused(!!e), { immediate: !0 }), Vn(() => [n.active, n.mode], ([e, t], [n]) => {
			i && e && !n && t === "full" && a.restoreMusic();
		}), Vn(() => n.language, (e) => {
			i && e && e !== a.lang.value && a.setLanguage(e);
		}, { immediate: !0 }), Vn(() => n.sceneTitleAutoplay, (e) => a.setSceneTitleAutoplay(e !== !1), {
			immediate: !0,
			flush: "sync"
		});
		let o = /* @__PURE__ */ F(!1);
		Vn(a.sceneCard, (e) => {
			e && !e.corner && (o.value = !0);
		}, { flush: "sync" });
		function s() {
			(!a.sceneCard.value || a.sceneCard.value.corner) && (o.value = !1);
		}
		let c = V(() => jA(n.bundle.story.scenes)), l = jj("preview-show-every-step", () => !1), u = V(() => !!n.embedded && l.value);
		In(tC, a.lang);
		let { t: d } = rC(a.lang), f = /* @__PURE__ */ F(!1), p = Nj(), m = dr("root"), h = dr("stageEl"), g = oO({
			slots: {
				outer: "grid w-full place-items-center bg-black",
				stage: "vn-player @container relative aspect-video overflow-hidden bg-black text-white outline-none"
			},
			variants: {
				embedded: {
					false: {
						outer: "h-dvh",
						stage: "w-[min(100vw,calc(100dvh*16/9))]"
					},
					true: {
						outer: "h-full",
						stage: "w-full"
					}
				},
				overlay: { true: {
					outer: "bg-transparent",
					stage: "self-end bg-transparent"
				} }
			}
		}), _ = /* @__PURE__ */ F(!1);
		function v() {
			_.value = !!m.value && document.fullscreenElement === m.value;
		}
		function y() {
			document.fullscreenElement ? document.exitFullscreen() : m.value?.requestFullscreen?.().then(() => h.value?.focus({ preventScroll: !0 }));
		}
		let b = V(() => g({
			embedded: (!!n.embedded || i) && !_.value,
			overlay: i && n.mode === "overlay"
		})), x = () => void 0, S = /* @__PURE__ */ F(!!n.from);
		Tr(() => {
			if (x = a.watchVisibility(), n.from) {
				let e = n.from;
				ok(ne(e.stepId)).then(() => {
					C || (a.begin(e, {
						ignoreConditions: u.value,
						withOpening: n.withOpening
					}), S.value = !1);
				});
			}
			n.embedded && setTimeout(() => h.value?.focus({ preventScroll: !0 }), 80), document.addEventListener("fullscreenchange", v);
		});
		let C = !1;
		Or(() => {
			C = !0, document.removeEventListener("fullscreenchange", v), document.fullscreenElement === m.value && document.exitFullscreen(), x(), a.dispose();
		});
		let w = V(() => {
			let e = a.view.value;
			return e && "stepId" in e ? e.stepId : void 0;
		}), T = V(() => i ? n.mode === "overlay" : !!w.value && c.value.get(w.value) === "over");
		function E(e) {
			if (!e.startsWith("scene-in:")) return !1;
			let t = n.bundle.story, r = t.scenes.findIndex((t) => `scene-in:${t.id}` === e), i = t.scenes[r];
			return !!i && r > 0 && nS(i, t.settings).people;
		}
		let ee = /* @__PURE__ */ F(!1), te;
		Vn(() => a.stage.value, (e, t) => {
			let r = w.value;
			if (!r || !t || te) return;
			let i = n.bundle.story.scenes.flatMap((e) => e.steps).find((e) => e.id === r)?.stage?.some((e) => e.op === "clear" && e.what !== "objects" && e.when === "before") || E(r), o = Object.keys(t.portraits).length > Object.keys(e.portraits).length;
			i && o && pj(n.bundle, r) !== "cut" && (ee.value = !0, te = setTimeout(() => {
				ee.value = !1, te = void 0;
			}, a.fadeMs.value));
		}), Or(() => clearTimeout(te));
		let D = /* @__PURE__ */ new Set();
		function ne(e) {
			let t = [...sk(n.bundle, e), ...ik(n.bundle, e)];
			for (let { url: r, width: i } of ek(n.bundle, e)) {
				let e = mw(r, i);
				e && t.push(e);
			}
			for (let e of t) D.add(e);
			return t;
		}
		let O = /* @__PURE__ */ F(null), re = [];
		Or(() => re.forEach(clearTimeout));
		function k(e, t = !1) {
			if (O.value) return;
			let r = n.bundle.story.settings, i = r?.sceneFadeOutMs ?? 500, a = r?.sceneFadeInMs ?? 500, o = r?.sceneGapMs ?? 1500, s = (e, t) => void re.push(setTimeout(t, e));
			O.value = {
				opacity: 0,
				ms: 0
			}, s(30, () => O.value = {
				opacity: 1,
				ms: i
			}), s(30 + i + o, () => {
				e(), t ? (O.value = {
					opacity: 0,
					ms: a
				}, s(a + 50, () => O.value = null)) : s(120, () => O.value = null);
			});
		}
		let A = [];
		Or(() => {
			for (let e of A) e.removeAttribute("src"), e.load();
			A.length = 0;
		}), Vn(w, (e) => {
			if (e) {
				for (let { url: t, width: r } of ek(n.bundle, e)) {
					let e = mw(t, r);
					e && !D.has(e) && (D.add(e), ok([e]));
				}
				for (let t of ik(n.bundle, e)) D.has(t) || (D.add(t), ok([t]));
				for (let t of nk(n.bundle, e)) {
					if (D.has(t)) continue;
					D.add(t);
					let e = document.createElement("video");
					e.preload = "auto", e.muted = !0, e.src = t, A.push(e);
				}
			}
		}, { immediate: !0 });
		let j = dr("dialog"), M = /* @__PURE__ */ F(!1);
		function ie() {
			try {
				let e = localStorage.getItem(Hj);
				return Pj.find((t) => t === e) ?? "normal";
			} catch {
				return "normal";
			}
		}
		let ae = /* @__PURE__ */ F(ie());
		function oe() {
			ae.value = Ij(ae.value);
			try {
				localStorage.setItem(Hj, ae.value);
			} catch {}
		}
		let se = /* @__PURE__ */ F(null);
		function ce() {
			M.value = !M.value;
		}
		let le = /* @__PURE__ */ F(!1), ue = /* @__PURE__ */ F(!1), de = /* @__PURE__ */ F(!1), pe = V(() => yA(a.effects.value)), me = V(() => {
			let e = a.view.value;
			return e && (e.kind === "line" || e.kind === "narration") ? e : null;
		}), he = /* @__PURE__ */ F(me.value);
		Vn(() => [me.value, a.view.value], ([e, t]) => {
			(e || t && t.kind !== "sequence") && (he.value = e);
		});
		let ge = V(() => {
			if (me.value?.kind !== "line") return 0;
			let e = pv(me.value.presentation, n.bundle.story.settings?.presentation);
			return e.mode === "bubble" ? 0 : kk(e.enter).portraitDelay;
		}), _e = V(() => aA(n.bundle.story)), ve = V(() => {
			a.view.value, a.flags.value;
			let e = a.engine.snapshot();
			return _e.value({
				stepId: e.cursor?.stepId,
				history: e.history,
				flags: e.flags,
				ended: a.view.value?.kind === "ended",
				ignoreConditions: u.value
			});
		}), ye = /* @__PURE__ */ F(!1), be;
		Tr(() => {
			be = setInterval(() => {
				ye.value = a.speaking();
			}, 50);
		}), Or(() => clearInterval(be)), Vn(me, () => {
			ye.value = a.speaking();
		});
		let xe = V(() => !!me.value && se.value === me.value.stepId && !ye.value && Oe.value && !ee.value && !Ee.value && !a.hostEvent.value), Se = V(() => {
			let e = a.view.value, t = !!e?.playback?.autoplay && !e.playback.pauseGame && (e.kind !== "sequence" || e.trigger !== "onClick");
			return i && n.mode === "overlay" && t ? "active" : "paused";
		});
		Vn(Se, (e) => r("gameplay", e), { immediate: !0 });
		let Ce = V(() => {
			let e = a.view.value;
			return e?.kind === "choice" ? e : null;
		}), we = V(() => {
			let e = a.view.value;
			return e?.kind === "sequence" && e.blocking ? e : null;
		}), Te = V(() => {
			let e = a.view.value;
			return e?.kind === "scene" && e.blocking ? e : null;
		}), Ee = V(() => le.value || ue.value || de.value || f.value);
		Vn(me, () => {
			se.value = null;
		}, { flush: "sync" });
		let De = V(() => me.value?.playback?.autoplay ?? !1), Oe = V(() => !De.value || me.value?.playback?.allowManualAdvance !== !1);
		Vn(() => [
			me.value,
			M.value,
			ae.value
		], (e, t, r) => {
			let i = me.value;
			if (!i || !M.value && !i.playback?.autoplay) return;
			let o = ZC(Lj(Ik(i.text, 0).chars.length, De.value ? "normal" : ae.value), i.playback?.delayMs ?? 600, De.value ? i.playback?.durationMs : void 0), s = performance.now(), c = () => {
				s = performance.now();
			};
			document.addEventListener("visibilitychange", c);
			let l = setInterval(() => {
				let e = performance.now(), t = e - s;
				s = e, !(document.hidden || n.paused || Ee.value || ee.value || a.screen.value !== "playing") && o.tick(t, se.value === i.stepId, a.speaking()) && (clearInterval(l), a.advance());
			}, 50);
			r(() => {
				clearInterval(l), document.removeEventListener("visibilitychange", c);
			});
		});
		let ke = V(() => {
			let e = a.view.value;
			return e?.kind === "delay" ? e : null;
		}), Ae = 0;
		Vn(() => ke.value?.stepId, (e) => {
			Ae = e ? performance.now() : 0;
		}, {
			immediate: !0,
			flush: "sync"
		});
		function je() {
			if (n.embedded) return !1;
			let e = ke.value;
			return e?.stepId.startsWith("scene-title:") ? performance.now() - Ae < Math.min(Ty, e.ms) : !1;
		}
		Vn(() => [
			ke.value?.stepId,
			ke.value?.stepId.startsWith("scene-title:") ? n.sceneTitleAutoplay : void 0,
			ke.value?.stepId.startsWith("scene-title-tail:") ? o.value : !1
		], ([e], t, r) => {
			let i = ke.value;
			if (!e || !i || e.startsWith("scene-title:") && n.sceneTitleAutoplay === !1 || e.startsWith("scene-title-tail:") && o.value) return;
			if (!i.playback?.autoplay) {
				let e = setTimeout(() => a.delayDone(), i.ms);
				r(() => clearTimeout(e));
				return;
			}
			let s = ZC(0, 0, i.ms), c = performance.now(), l = () => {
				c = performance.now();
			};
			document.addEventListener("visibilitychange", l);
			let u = setInterval(() => {
				let e = performance.now(), t = e - c;
				c = e, !(document.hidden || Ee.value || ee.value) && s.tick(t, !0, !1) && (clearInterval(u), a.delayDone());
			}, 50);
			r(() => {
				clearInterval(u), document.removeEventListener("visibilitychange", l);
			});
		}, { immediate: !0 });
		let Me = V(() => {
			let e = a.view.value;
			return e?.kind === "transition" ? e : null;
		}), Ne = V(() => {
			let e = a.view.value;
			return e?.kind === "ended" && a.overlays.value.length === 0 ? e : null;
		}), Pe = /* @__PURE__ */ Yt(null);
		Vn(() => a.view.value, (e) => {
			e?.kind === "line" || e?.kind === "narration" ? Pe.value = e : e && e.kind !== "sequence" && e.kind !== "scene" && e.kind !== "hold-end" && e.kind !== "transition" && (Pe.value = null);
		});
		let Fe = V(() => we.value?.keepDialog || Te.value?.keepDialog || Me.value && a.dialogFade.value ? Pe.value : null), Ie = V(() => {
			let e = Me.value ? a.dialogFade.value : null;
			return e ? {
				opacity: e.opacity,
				transition: e.ms > 0 ? `opacity ${e.ms}ms linear` : "none"
			} : void 0;
		}), Le = V(() => {
			let e = a.veil.value;
			return e?.affects.includes("picture") ? {
				opacity: 1 - e.opacity,
				transition: e.ms > 0 ? `opacity ${e.ms}ms linear` : "none"
			} : void 0;
		});
		function Re() {
			if (!window.matchMedia("(pointer: coarse)").matches) {
				let e = window.getSelection();
				if (e && !e.isCollapsed && e.toString().trim()) return;
			}
			Me.value && (Me.value.skippable || n.embedded) ? a.transitionDone() : ke.value && (ke.value.skippable || n.embedded) ? je() || a.delayDone() : me.value && j.value?.activate();
		}
		function ze(e) {
			let t = n.bundle.story.scenes.flatMap((e) => e.steps.map((t) => ({
				sceneId: e.id,
				step: t
			}))), r = new Set(e > 0 ? [
				"narration",
				"line",
				"choice",
				"sequence",
				"delay",
				"transition"
			] : [
				"narration",
				"line",
				"choice",
				"sequence"
			]), i = w.value, o = -1;
			if (!i && a.view.value?.kind === "ended") {
				if (e > 0 || (i = a.log.value[a.log.value.length - 1]?.stepId ?? t.filter((e) => r.has(e.step.type)).pop()?.step.id, o = t.findIndex((e) => e.step.id === i), o < 0)) return !1;
				o -= e;
			}
			if (!i) return !1;
			let s = o >= 0 ? o : t.findIndex((e) => e.step.id === i);
			if (s < 0) return !1;
			for (let n = s + e; n >= 0 && n < t.length; n += e) {
				let i = t[n];
				if (!i.step.hidden && r.has(i.step.type) && !(e < 0 && i.step.type === "sequence" && t[s]?.step.type !== "sequence")) return a.begin({
					sceneId: i.sceneId,
					stepId: i.step.id
				}, { ignoreConditions: u.value }), !0;
			}
			return !1;
		}
		let Be = /* @__PURE__ */ F(!1), Ve = typeof navigator < "u" && /Mac|iPhone|iPad/.test(navigator.platform);
		function He(e) {
			return e.code !== "KeyD" || !e.ctrlKey || e.metaKey ? !1 : Ve ? !e.altKey : e.altKey;
		}
		function Ue(e) {
			!n.embedded && !Be.value && e.preventDefault();
		}
		function We(e) {
			if (!n.active) return;
			let t = e.target instanceof HTMLElement ? e.target : null;
			if (!t?.closest("input, textarea, select, button, [contenteditable=\"true\"]")) {
				if (n.embedded) {
					let e = m.value?.closest("[role=\"dialog\"]") ?? m.value;
					if (!(t && e?.contains(t))) return;
				}
				if (!n.embedded && He(e)) e.preventDefault(), Be.value = !Be.value;
				else if (!(a.screen.value !== "playing" || le.value || ue.value || de.value)) {
					if (e.key === " " || e.key === "Enter" || e.key === "ArrowRight" || e.key === "ArrowDown") Me.value && (Me.value.skippable || n.embedded) ? (e.preventDefault(), a.transitionDone()) : ke.value && (ke.value.skippable || n.embedded) ? (e.preventDefault(), je() || a.delayDone()) : me.value ? (i && Se.value !== "active" && e.stopPropagation(), e.preventDefault(), i && Se.value === "active" || j.value?.activate()) : n.embedded && !e.altKey && (e.key === "ArrowRight" || e.key === "ArrowDown") && ze(1) && e.preventDefault();
					else if (e.key === "ArrowLeft") {
						if (!n.embedded && !Be.value) return;
						e.altKey && n.embedded ? ze(-1) && e.preventDefault() : a.back() && e.preventDefault();
					} else if (!i && (e.key === "a" || e.key === "A") && !e.altKey && !e.ctrlKey && !e.metaKey) e.preventDefault(), ce();
					else if (!i && (e.key === "f" || e.key === "F") && !e.altKey && !e.ctrlKey && !e.metaKey) e.preventDefault(), y();
					else if (Ce.value && /^[1-9]$/.test(e.key)) {
						let t = Ce.value.options[Number(e.key) - 1];
						t && Je(t.id);
					}
				}
			}
		}
		let Ge = {
			"--vn-choice-hold": `${Uj}ms`,
			"--vn-choice-fade": `${Wj}ms`,
			"--vn-choice-others": `${Gj}ms`
		}, Ke = /* @__PURE__ */ F(!1), qe;
		function Je(e) {
			if (Ke.value) return;
			let t = m.value?.querySelector(`.vn-question [data-option="${CSS.escape(e)}"]`);
			!t || window.matchMedia("(prefers-reduced-motion: reduce)").matches ? a.choose(e) : (t.setAttribute("data-chosen", "true"), Ke.value = !0, qe = setTimeout(() => {
				Ke.value = !1, a.choose(e);
			}, Kj));
		}
		Or(() => clearTimeout(qe)), Tr(() => {
			window.addEventListener("keydown", We, i), window.addEventListener("contextmenu", Ue);
		}), Or(() => {
			window.removeEventListener("keydown", We, i), window.removeEventListener("contextmenu", Ue);
		});
		function Ye() {
			i ? r("restart") : a.begin(void 0, { ignoreConditions: u.value });
		}
		function Xe() {
			l.value = !l.value;
			let e = w.value, t = e ? n.bundle.story.scenes.find((t) => t.steps.some((t) => t.id === e)) : null;
			a.begin(t && e ? {
				sceneId: t.id,
				stepId: e
			} : n.from, { ignoreConditions: u.value });
		}
		function Ze(e) {
			a.load(e) && (ue.value = !1);
		}
		return (t, n) => {
			let c = lj, u = oj, g = SA, v = _A, x = iA, C = gA, E = Jk, te = hk, D = dk, ne = OO, re = yO, A = Zw, ie = Gw, _e = zw, ye = ww, be = yw, Se = pw, Ee = oC;
			return L(), R("div", {
				ref_key: "root",
				ref: m,
				"data-owns-keys": "",
				class: fe(I(b).outer()),
				lang: I(GS)(I(a).lang.value)
			}, [
				z("div", {
					ref_key: "stageEl",
					ref: h,
					class: fe(I(b).stage()),
					"data-stage-layout": I(p),
					"data-text-style": e.bundle.story.settings?.textStyle ?? "serif",
					tabindex: "-1",
					onClick: Re
				}, [
					I(T) && !i ? (L(), ga(c, {
						key: 0,
						label: e.embedded ? void 0 : I(d)("player.gameHere")
					}, null, 8, ["label"])) : B("", !0),
					xa(u, ka({
						stage: I(a).stage.value,
						"see-through": I(T),
						"no-tint": i && I(T),
						bundle: e.bundle,
						"fade-ms": I(a).fadeMs.value,
						"bg-style": I(a).bgStyle.value,
						"world-style": I(pe),
						animation: ("portraitAnimationOf" in t ? t.portraitAnimationOf : I(pj))(e.bundle, I(w)),
						"enter-delay-ms": I(ge)
					}, ("stageLook" in t ? t.stageLook : I(fj))(I(he))), null, 16, [
						"stage",
						"see-through",
						"no-tint",
						"bundle",
						"fade-ms",
						"bg-style",
						"world-style",
						"animation",
						"enter-delay-ms"
					]),
					xa(g, { effects: I(a).effects.value }, null, 8, ["effects"]),
					xa(v, { veil: I(a).veil.value }, null, 8, ["veil"]),
					xa(x, {
						card: I(a).sceneCard.value?.corner ? null : I(a).sceneCard.value,
						"fade-in-ms": e.bundle.story.settings?.sceneFadeInMs ?? I(500),
						"fade-out-ms": e.bundle.story.settings?.sceneFadeOutMs ?? I(500),
						autoplay: e.sceneTitleAutoplay,
						onAfterLeave: s
					}, null, 8, [
						"card",
						"fade-in-ms",
						"fade-out-ms",
						"autoplay"
					]),
					I(a).screen.value === "playing" ? (L(), R(oa, { key: 1 }, [
						xa(C, {
							"continue-only": i && I(T),
							bundle: e.bundle,
							lang: I(a).lang.value,
							"step-id": I(w),
							progress: I(ve),
							ready: I(xe),
							"opening-card": I(o),
							veil: I(a).veil.value
						}, null, 8, [
							"continue-only",
							"bundle",
							"lang",
							"step-id",
							"progress",
							"ready",
							"opening-card",
							"veil"
						]),
						I(me) && !I(ee) ? (L(), ga(E, {
							key: 0,
							ref_key: "dialog",
							ref: j,
							view: I(me),
							face: ("dialogFace" in t ? t.dialogFace : I(dj))(e.bundle, I(me), I(a).stage.value),
							"bubble-x": ("bubbleOriginX" in t ? t.bubbleOriginX : I(mj))(e.bundle, I(me), I(a).stage.value),
							cps: I(wy)(e.bundle.story.settings?.textSpeed),
							settings: e.bundle.story.settings,
							"allow-advance": I(Oe),
							"hide-continue": "",
							"data-dialog-playback": I(De) ? "automatic" : "interactive",
							onAdvance: I(a).advance,
							onFinished: n[0] ||= (e) => se.value = I(me)?.stepId ?? null
						}, null, 8, [
							"view",
							"face",
							"bubble-x",
							"cps",
							"settings",
							"allow-advance",
							"data-dialog-playback",
							"onAdvance"
						])) : B("", !0),
						xa(po, { name: "vn-question" }, {
							default: Pn(() => [I(Ce) && !I(ee) ? (L(), ga(te, {
								key: 0,
								view: I(Ce),
								"data-leaving": I(Ke) || void 0,
								style: Ge,
								onChoose: Je
							}, null, 8, ["view", "data-leaving"])) : B("", !0)]),
							_: 1
						}),
						I(Fe) ? (L(), ga(E, {
							key: `kept-${I(Fe).stepId}`,
							class: "pointer-events-none",
							view: I(Fe),
							face: ("dialogFace" in t ? t.dialogFace : I(dj))(e.bundle, I(Fe), I(a).stage.value),
							"bubble-x": ("bubbleOriginX" in t ? t.bubbleOriginX : I(mj))(e.bundle, I(Fe), I(a).stage.value),
							cps: 0,
							settings: e.bundle.story.settings,
							style: N(I(Ie)),
							"hide-continue": ""
						}, null, 8, [
							"view",
							"face",
							"bubble-x",
							"settings",
							"style"
						])) : B("", !0),
						I(we) && !I(ee) ? (L(), ga(D, {
							key: I(we).stepId,
							hold: I(we).hold,
							"fade-in-ms": I(we).fadeInMs,
							behind: !!I(Fe),
							sequence: I(we).sequence,
							bundle: e.bundle,
							audio: I(a).audio,
							"host-paused": I(a).paused.value,
							skippable: I(we).skippable,
							trigger: I(we).trigger,
							"skip-prompt": I(we).skipPrompt,
							lang: I(a).lang.value,
							onEffect: n[1] ||= (e) => I(a).triggerEffect(e, I(we)?.stepId),
							onSkipped: n[2] ||= (e) => I(we) && I(a).sequenceSkipped(I(we).stepId),
							onDone: I(a).sequenceDone
						}, null, 8, [
							"hold",
							"fade-in-ms",
							"behind",
							"sequence",
							"bundle",
							"audio",
							"host-paused",
							"skippable",
							"trigger",
							"skip-prompt",
							"lang",
							"onDone"
						])) : B("", !0),
						I(Te) ? (L(), ga(ne, {
							key: I(Te).stepId,
							asset: I(Te).asset,
							bundle: e.bundle,
							"host-paused": I(a).paused.value,
							skippable: I(Te).skippable,
							until: I(Te).until,
							lang: I(a).lang.value,
							behind: !!I(Fe),
							"before-play": I(a).sceneBeforePlay,
							onDone: I(a).sceneDone
						}, null, 8, [
							"asset",
							"bundle",
							"host-paused",
							"skippable",
							"until",
							"lang",
							"behind",
							"before-play",
							"onDone"
						])) : B("", !0),
						(L(!0), R(oa, null, zr(I(a).sceneOverlays.value, (t) => (L(), ga(ne, {
							key: t.id,
							asset: t.view.asset,
							bundle: e.bundle,
							"host-paused": I(a).paused.value,
							skippable: !1,
							until: t.view.until,
							lang: I(a).lang.value,
							behind: "",
							overlay: "",
							onDone: (e) => I(a).finishSceneOverlay(t.id)
						}, null, 8, [
							"asset",
							"bundle",
							"host-paused",
							"until",
							"lang",
							"onDone"
						]))), 128)),
						(L(!0), R(oa, null, zr(I(a).overlays.value, (t) => (L(), ga(D, {
							key: t.id,
							sequence: t.sequence,
							bundle: e.bundle,
							audio: I(a).audio,
							"host-paused": I(a).paused.value,
							overlay: "",
							hold: t.hold,
							frozen: t.frozen,
							behind: t.layer === "behind",
							lang: I(a).lang.value,
							"leaving-ms": t.leavingMs,
							style: N(t.ready === !1 ? { opacity: 0 } : t.layer === "front" ? I(Le) : void 0),
							onEffect: I(a).triggerEffect,
							onPlayed: (e) => I(a).holdPlayed(t.id),
							onReady: (e) => I(a).overlayReady(t.id),
							onDone: (e) => I(a).finishOverlay(t.id)
						}, null, 8, [
							"sequence",
							"bundle",
							"audio",
							"host-paused",
							"hold",
							"frozen",
							"behind",
							"lang",
							"leaving-ms",
							"style",
							"onEffect",
							"onPlayed",
							"onReady",
							"onDone"
						]))), 128)),
						I(a).hostEvent.value ? (L(), ga(re, {
							key: 4,
							event: I(a).hostEvent.value,
							testing: !!e.embedded,
							onResume: I(a).resume
						}, null, 8, [
							"event",
							"testing",
							"onResume"
						])) : B("", !0),
						I(Ne) ? (L(), ga(A, {
							key: 5,
							exit: I(Ne).exit,
							flags: I(a).flags.value,
							onRestart: Ye,
							onTitle: n[3] ||= (e) => i ? r("exit") : I(a).toTitle()
						}, null, 8, ["exit", "flags"])) : B("", !0),
						e.controls ? (L(), ga(ie, {
							key: 6,
							minimal: i,
							"can-copy": (e.copyProjects?.length ?? 0) > 0 && !!e.slug,
							muted: I(a).muted.value,
							languages: e.bundle.story.languages.available,
							lang: I(a).lang.value,
							fullscreen: I(_),
							autoplay: I(M),
							testing: !!e.embedded,
							"show-every-step": I(l),
							speed: I(ae),
							onConditions: Xe,
							onLanguage: I(a).setLanguage,
							onAutoplay: ce,
							onSpeed: oe,
							onFullscreen: y,
							onLog: n[4] ||= (e) => le.value = !0,
							onSaves: n[5] ||= (e) => ue.value = !0,
							onFlags: n[6] ||= (e) => de.value = !0,
							onMute: I(a).toggleMute,
							onTitle: I(a).toTitle,
							onCopy: n[7] ||= (e) => f.value = !0
						}, null, 8, [
							"can-copy",
							"muted",
							"languages",
							"lang",
							"fullscreen",
							"autoplay",
							"testing",
							"show-every-step",
							"speed",
							"onLanguage",
							"onMute",
							"onTitle"
						])) : B("", !0)
					], 64)) : I(S) ? B("", !0) : (L(), ga(_e, {
						key: 2,
						bundle: e.bundle,
						lang: I(a).lang.value,
						"can-continue": I(a).hasAutosave.value,
						warnings: I(a).warnings.value,
						onStart: n[8] ||= (e) => k(() => I(a).begin()),
						onContinue: n[9] ||= (e) => k(() => I(a).continueGame(), !0),
						onLanguage: I(a).setLanguage
					}, null, 8, [
						"bundle",
						"lang",
						"can-continue",
						"warnings",
						"onLanguage"
					])),
					I(O) ? (L(), R("div", {
						key: 3,
						class: "absolute inset-0 z-[60] bg-black",
						"aria-hidden": "true",
						style: N({
							opacity: I(O).opacity,
							transition: I(O).ms > 0 ? `opacity ${I(O).ms}ms linear` : "none"
						})
					}, null, 4)) : B("", !0),
					I(Be) ? (L(), R("div", Bj, " Debug mode ")) : B("", !0)
				], 10, zj),
				e.slug && e.copyProjects?.length ? (L(), ga(ye, {
					key: 0,
					open: I(f),
					"onUpdate:open": n[10] ||= (e) => /* @__PURE__ */ Jt(f) ? f.value = e : null,
					slug: e.slug,
					projects: e.copyProjects
				}, null, 8, [
					"open",
					"slug",
					"projects"
				])) : B("", !0),
				xa(be, {
					open: I(le),
					"onUpdate:open": n[11] ||= (e) => /* @__PURE__ */ Jt(le) ? le.value = e : null,
					entries: I(a).log.value
				}, null, 8, ["open", "entries"]),
				xa(Se, {
					open: I(ue),
					"onUpdate:open": n[12] ||= (e) => /* @__PURE__ */ Jt(ue) ? ue.value = e : null,
					slots: I(a).slots.value,
					onSave: I(a).save,
					onLoad: Ze
				}, null, 8, [
					"open",
					"slots",
					"onSave"
				]),
				xa(Ee, {
					open: I(de),
					"onUpdate:open": n[13] ||= (e) => /* @__PURE__ */ Jt(de) ? de.value = e : null,
					flags: I(a).flags.value
				}, null, 8, ["open", "flags"]),
				z("span", Vj, P(I(d)("player.hint")), 1)
			], 10, Rj);
		};
	}
}), [["styles", ["@media (pointer:coarse){.vn-player[data-v-852fdd4f]{-webkit-user-select:none;user-select:none}}"]], ["__scopeId", "data-v-852fdd4f"]]), Jj = {
	en: {
		progress: "Story progress",
		progressExact: "{current} / {total}",
		progressEstimate: "{current} / {total}",
		sceneNumber: "Scene {n}",
		advanceTouch: "Tap to continue",
		advanceDesktop: "Click to continue",
		loading: "Loading",
		gameHere: "The game plays here",
		dialog: "Dialogue",
		hint: "Press Space, Enter or click to continue. Press 1-9 to choose.",
		start: "Start",
		continue: "Continue",
		episode: "Episode {n}",
		storyLanguage: "Story language",
		log: "Backlog",
		logEmpty: "Nothing yet.",
		saveLoad: "Save and load",
		slot: "Slot {n}",
		slotEmpty: "Empty",
		save: "Save",
		load: "Load",
		flags: "Flags",
		flagsHint: "Current flag values, for testing.",
		mute: "Mute",
		unmute: "Unmute",
		autoplay: "Autoplay (A)",
		autoplayStop: "Stop autoplay (A)",
		speed: {
			slow: "Slow",
			normal: "Normal",
			fast: "Fast"
		},
		speedLabel: "Autoplay speed: {speed}. Click to change.",
		fullscreen: "Fullscreen (F)",
		exitFullscreen: "Leave fullscreen (F)",
		toTitle: "Title screen",
		playAgain: "Play again",
		theEnd: "The end",
		endDetails: "Ending details",
		endingName: "Ending name",
		flagsHelp: "What the story remembered while you played.",
		exit: "Exit",
		skip: "Skip",
		yes: "Yes",
		no: "No",
		clickToPlay: "Click to play",
		hostEvent: "Host event: {name}",
		mockHost: "Mock host",
		pickResult: "Test: pick the result",
		showEveryStep: "Show every step, ignoring conditions",
		followingYes: "Following the story's conditions. Click to ignore them and play every step.",
		followingNo: "Ignoring conditions: every step plays. Click to follow the conditions.",
		params: "Parameters",
		hostEventHint: "In a real game this is where gameplay happens. Pick an outcome to continue the story.",
		battle: {
			title: "{enemy}, wave {wave} of {waves}",
			you: "You",
			attack: "Attack",
			flee: "Flee",
			hit: "You hit for {n}.",
			enemyHit: "{enemy} hits you for {n}.",
			nextWave: "Wave {n}!"
		},
		list: {
			addedIn: "Added in v{version}",
			title: "Demos",
			intro: "Stories bundled with the studio for testing the player. All art and audio are generated placeholders.",
			play: "Play",
			languages: "Languages",
			loading: "Loading stories…",
			empty: "No stories found. Run the examples build.",
			error: "Could not load this story."
		},
		copyToProject: "Copy to my project",
		copy: {
			title: "Copy this story to my project",
			help: "Add a copy of this story, with its characters and media, to a project of yours. The original is not changed.",
			target: "Copy to",
			confirm: "Copy",
			done: "Copied to your project.",
			failed: "Could not copy the story."
		}
	},
	zh: {
		progress: "故事进度",
		progressExact: "{current} / {total}",
		progressEstimate: "{current} / {total}",
		sceneNumber: "场景 {n}",
		advanceTouch: "轻触继续",
		advanceDesktop: "点击继续",
		loading: "加载中",
		gameHere: "游戏在这里进行",
		dialog: "对话",
		hint: "按空格、回车或点击继续。按 1-9 选择。",
		start: "开始",
		continue: "继续",
		episode: "第 {n} 集",
		storyLanguage: "故事语言",
		log: "回顾",
		logEmpty: "暂无内容。",
		saveLoad: "存档与读档",
		slot: "存档 {n}",
		slotEmpty: "空",
		save: "保存",
		load: "读取",
		flags: "标记",
		flagsHint: "当前标记的值，用于测试。",
		mute: "静音",
		unmute: "取消静音",
		autoplay: "自动播放 (A)",
		autoplayStop: "停止自动播放 (A)",
		speed: {
			slow: "慢",
			normal: "正常",
			fast: "快"
		},
		speedLabel: "自动播放速度：{speed}。点击切换。",
		fullscreen: "全屏 (F)",
		exitFullscreen: "退出全屏 (F)",
		toTitle: "标题画面",
		playAgain: "再玩一次",
		theEnd: "完",
		endDetails: "结局详情",
		endingName: "结局名称",
		flagsHelp: "故事在游玩中记住的标记。",
		exit: "结局",
		skip: "跳过",
		yes: "是",
		no: "否",
		clickToPlay: "点击播放",
		hostEvent: "宿主事件：{name}",
		mockHost: "模拟宿主",
		pickResult: "测试：选择结果",
		showEveryStep: "显示每一步，忽略条件",
		followingYes: "正在遵循故事的条件。点击后忽略条件，播放每一步。",
		followingNo: "正在忽略条件，播放每一步。点击后遵循条件。",
		params: "参数",
		hostEventHint: "在真实游戏中，这里会进入玩法。选择一个结果以继续故事。",
		battle: {
			title: "{enemy}，第 {wave} / {waves} 波",
			you: "你",
			attack: "攻击",
			flee: "逃跑",
			hit: "你造成了 {n} 点伤害。",
			enemyHit: "{enemy}对你造成 {n} 点伤害。",
			nextWave: "第 {n} 波！"
		},
		list: {
			addedIn: "新增于 v{version}",
			title: "演示",
			intro: "随工作室附带的测试故事，用于测试播放器。所有图片和音频均为自动生成的占位素材。",
			play: "试玩",
			languages: "语言",
			loading: "正在加载故事……",
			empty: "没有找到故事。请先运行示例构建。",
			error: "无法加载这个故事。"
		},
		copyToProject: "复制到我的项目",
		copy: {
			title: "把这个故事复制到我的项目",
			help: "把这个故事连同角色和素材复制一份到你的项目里。原故事不会改动。",
			target: "复制到",
			confirm: "复制",
			done: "已复制到你的项目。",
			failed: "无法复制这个故事。"
		}
	}
};
function Yj(e, t) {
	let n = e;
	for (let e of t) {
		if (n === void 0 || typeof n == "string") return;
		n = n[e];
	}
	return typeof n == "string" ? n : void 0;
}
function Xj(e = /* @__PURE__ */ F({})) {
	return {
		ready: V(() => !0),
		t(t, n = {}, r) {
			let i = r ? ZS(r) ?? "en" : "en", a = t.replace(/^player\./, "").split(".");
			return (e.value[t] ?? Yj(Jj[i], a) ?? Yj(Jj.en, a) ?? t).replace(/\{(\w+)\}/g, (e, t) => String(n[t] ?? `{${t}}`));
		}
	};
}
//#endregion
//#region src/contract.ts
var Zj = 1, Qj = "/*! tailwindcss v4.3.3 | MIT License | https://tailwindcss.com */\n@layer properties{@supports (((-webkit-hyphens:none)) and (not (margin-trim:inline))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-translate-x:0;--tw-translate-y:0;--tw-translate-z:0;--tw-rotate-x:initial;--tw-rotate-y:initial;--tw-rotate-z:initial;--tw-skew-x:initial;--tw-skew-y:initial;--tw-border-style:solid;--tw-leading:initial;--tw-font-weight:initial;--tw-tracking:initial;--tw-shadow:0 0 #0000;--tw-shadow-color:initial;--tw-shadow-alpha:100%;--tw-inset-shadow:0 0 #0000;--tw-inset-shadow-color:initial;--tw-inset-shadow-alpha:100%;--tw-ring-color:initial;--tw-ring-shadow:0 0 #0000;--tw-inset-ring-color:initial;--tw-inset-ring-shadow:0 0 #0000;--tw-ring-inset:initial;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-offset-shadow:0 0 #0000;--tw-outline-style:solid;--tw-blur:initial;--tw-brightness:initial;--tw-contrast:initial;--tw-grayscale:initial;--tw-hue-rotate:initial;--tw-invert:initial;--tw-opacity:initial;--tw-saturate:initial;--tw-sepia:initial;--tw-drop-shadow:initial;--tw-drop-shadow-color:initial;--tw-drop-shadow-alpha:100%;--tw-drop-shadow-size:initial;--tw-duration:initial;--tw-ease:initial}}}@layer theme{:root,:host{--font-sans:system-ui, -apple-system, \"Segoe UI\", \"PingFang SC\", \"Microsoft YaHei\", \"Noto Sans SC\", sans-serif;--font-serif:Georgia, \"Times New Roman\", \"Songti SC\", \"Noto Serif SC\", \"Source Han Serif SC\", serif;--font-mono:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, \"Liberation Mono\", \"Courier New\", monospace;--color-red-600:oklch(57.7% .245 27.325);--color-amber-300:oklch(87.9% .169 91.605);--color-blue-200:oklch(88.2% .059 254.128);--color-blue-500:oklch(62.3% .214 259.815);--color-blue-700:oklch(48.8% .243 264.376);--color-neutral-200:oklch(92.2% 0 none);--color-black:#000;--color-white:#fff;--spacing:.25rem;--text-xs:.75rem;--text-xs--line-height:calc(1 / .75);--text-sm:.875rem;--text-sm--line-height:calc(1.25 / .875);--font-weight-medium:500;--font-weight-semibold:600;--font-weight-bold:700;--tracking-wide:.025em;--leading-tight:1.25;--radius-sm:.25rem;--radius-md:.375rem;--ease-out:cubic-bezier(0, 0, .2, 1);--ease-in-out:cubic-bezier(.4, 0, .2, 1);--aspect-video:16 / 9;--default-transition-duration:.15s;--default-transition-timing-function:cubic-bezier(.4, 0, .2, 1);--default-font-family:var(--font-sans);--default-mono-font-family:var(--font-mono);--color-tone-dawn:#ffaa7833;--color-tone-day:#fff0;--color-tone-dusk:#ff6e3c3d;--color-tone-night:#0a145080;--color-tone-storm:#0f192d8c;--color-tone-dream:#a078ff42;--color-fx-rain:#c8dcff8c;--color-fx-snow:#ffffffd9;--color-fx-ember:#ff963ce6;--color-fx-flash-white:#fff;--color-fx-flash-red:#dc1e1e;--color-fx-black:#000;--color-fx-glow:#ffe6ff80;--font-story-sans:Arial, sans-serif;--color-brand-400:#d9bc88;--color-brand-700:#8e6c3c}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;tab-size:4;line-height:1.5;font-family:var(--default-font-family,-apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", \"Noto Sans\", Arial, sans-serif, \"Apple Color Emoji\", \"Segoe UI Emoji\", \"Segoe UI Symbol\", \"Noto Color Emoji\");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, \"Liberation Mono\", \"Courier New\", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring:where(:not(iframe)){outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab, red, red)){::placeholder{color:color-mix(in oklab, currentcolor 50%, transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){appearance:button}::file-selector-button{appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}}@layer components{@keyframes vn-shake{0%,to{translate:0;rotate:0deg}15%{translate:calc(var(--vn-i-shake,.7) * -4%) calc(var(--vn-i-shake,.7) * 1.6%);rotate:calc(var(--vn-i-shake,.7) * -.5deg)}35%{translate:calc(var(--vn-i-shake,.7) * 3.6%) calc(var(--vn-i-shake,.7) * -2%);rotate:calc(var(--vn-i-shake,.7) * .4deg)}55%{translate:calc(var(--vn-i-shake,.7) * -2.8%) calc(var(--vn-i-shake,.7) * 2.4%);rotate:calc(var(--vn-i-shake,.7) * -.3deg)}75%{translate:calc(var(--vn-i-shake,.7) * 2%) calc(var(--vn-i-shake,.7) * -1.2%);rotate:calc(var(--vn-i-shake,.7) * .2deg)}}@keyframes vn-zoom{0%,to{scale:1}50%{scale:calc(1 + var(--vn-i-zoom,.6) * .2)}}@keyframes vn-blur{0%,to{filter:blur()}40%,60%{filter:blur(calc(var(--vn-i-blur,.6) * 16px))}}@keyframes vn-glitch{0%,to{filter:none;translate:0}15%{translate:calc(var(--vn-i-glitch,.7) * 3%) 0;filter:hue-rotate(90deg)saturate(2)}30%{translate:calc(var(--vn-i-glitch,.7) * -3.4%) 0;filter:hue-rotate(-60deg)contrast(1.4)}45%{translate:0 calc(var(--vn-i-glitch,.7) * 1.4%);filter:invert(.2)saturate(3)}60%{translate:calc(var(--vn-i-glitch,.7) * 2.4%) 0;filter:hue-rotate(180deg)}80%{translate:calc(var(--vn-i-glitch,.7) * -1.2%) 0;filter:none}}.vn-fx{pointer-events:none;position:absolute;inset:0;overflow:hidden}.vn-fx:before{content:\"\";position:absolute;inset:-10%}@keyframes vn-flash{0%{opacity:0}12%{opacity:var(--vn-i,.9)}to{opacity:0}}@keyframes vn-fade-black{0%{opacity:0}40%,60%{opacity:1}to{opacity:0}}@keyframes vn-ambient{0%{opacity:0}10%,85%{opacity:var(--vn-i,.8)}to{opacity:0}}.vn-fx-flash-white{background:var(--color-fx-flash-white);animation:vn-flash var(--vn-ms,.4s) ease-out forwards}.vn-fx-flash-red{background:var(--color-fx-flash-red);animation:vn-flash var(--vn-ms,.5s) ease-out forwards}.vn-fx-fade-black{background:var(--color-fx-black);animation:vn-fade-black var(--vn-ms,2s) ease-in-out forwards}@keyframes vn-rain-fall{to{background-position:calc(-42px * var(--vn-size,1)) calc(180px * var(--vn-size,1)), calc(-71px * var(--vn-size,1)) calc(260px * var(--vn-size,1))}}.vn-fx-rain{animation:vn-ambient var(--vn-ms,5s) linear forwards}.vn-fx-rain:before{background-image:linear-gradient(105deg, transparent 47%, var(--color-fx-rain) 50%, transparent 53%), linear-gradient(105deg, transparent 48%, var(--color-fx-rain) 50%, transparent 52%);background-size:calc(42px * var(--vn-size,1)) calc(90px * var(--vn-size,1)), calc(71px * var(--vn-size,1)) calc(130px * var(--vn-size,1));animation:vn-rain-fall calc(.45s / var(--vn-speed,1)) linear infinite}@keyframes vn-snow-fall{to{background-position:calc(90px * var(--vn-size,1)) calc(440px * var(--vn-size,1)), calc(-160px * var(--vn-size,1)) calc(570px * var(--vn-size,1))}}.vn-fx-snow{animation:vn-ambient var(--vn-ms,5s) linear forwards}.vn-fx-snow:before{background-image:radial-gradient(circle, var(--color-fx-snow) 0 calc(2px * var(--vn-size,1)), transparent calc(3px * var(--vn-size,1))), radial-gradient(circle, var(--color-fx-snow) 0 calc(3px * var(--vn-size,1)), transparent calc(4px * var(--vn-size,1)));background-size:calc(90px * var(--vn-size,1)) calc(110px * var(--vn-size,1)), calc(160px * var(--vn-size,1)) calc(190px * var(--vn-size,1));animation:vn-snow-fall calc(6s / var(--vn-speed,1)) linear infinite}@keyframes vn-ember-rise{to{background-position:calc(120px * var(--vn-size,1)) calc(-420px * var(--vn-size,1)), calc(-230px * var(--vn-size,1)) calc(-690px * var(--vn-size,1))}}.vn-fx-embers{animation:vn-ambient var(--vn-ms,5s) linear forwards}.vn-fx-embers:before{background-image:radial-gradient(circle, var(--color-fx-ember) 0 calc(2px * var(--vn-size,1)), transparent calc(4px * var(--vn-size,1))), radial-gradient(circle, var(--color-fx-ember) 0 calc(3px * var(--vn-size,1)), transparent calc(5px * var(--vn-size,1)));background-size:calc(120px * var(--vn-size,1)) calc(140px * var(--vn-size,1)), calc(230px * var(--vn-size,1)) calc(230px * var(--vn-size,1));animation:vn-ember-rise calc(5s / var(--vn-speed,1)) linear infinite}@keyframes vn-glow-pulse{50%{opacity:.7;transform:scale(1.12)}}.vn-fx-dream-glow{animation:vn-ambient var(--vn-ms,4s) ease-in-out forwards;mix-blend-mode:screen}.vn-fx-dream-glow:before{background:radial-gradient(circle at 50% 40%, var(--color-fx-glow), transparent calc(65% * var(--vn-size,1)));animation:vn-glow-pulse calc(2.4s / var(--vn-speed,1)) ease-in-out infinite}@keyframes vn-film-flicker{0%,to{opacity:.55}30%{opacity:.85}60%{opacity:.4}}.vn-fx-old-film{animation:vn-ambient var(--vn-ms,6s) linear forwards;-webkit-backdrop-filter:sepia(.8)contrast(1.1)brightness(.95);backdrop-filter:sepia(.8)contrast(1.1)brightness(.95)}.vn-fx-old-film:before{animation:vn-film-flicker calc(.18s / var(--vn-speed,1)) steps(2) infinite;background:repeating-linear-gradient(0deg,#0000001a 0 1px,#0000 1px 4px)}.vn-fx-vignette{animation:vn-ambient var(--vn-ms,3s) linear forwards;background:radial-gradient(ellipse at center, transparent max(0%, calc(70% - var(--vn-size,1) * 25%)), #000000d9 100%)}@keyframes vn-text-shake{25%{translate:1px -1px}50%{translate:-1px 1px}75%{translate:1px 1px}}@keyframes vn-text-wave{50%{translate:0 -.25em}}.vn-text-shake{animation:.12s linear infinite vn-text-shake;display:inline-block}.vn-text-wave{animation:1s ease-in-out infinite vn-text-wave;animation-delay:calc(var(--vn-char,0) * 70ms);display:inline-block}.vn-text-whisper{opacity:.75;font-size:max(18px,.82em);font-style:italic}.vn-text-loud{font-size:1.25em;font-weight:700}.vn-ui-button{color:var(--ui-text);background:var(--ui-bg-accented);border-radius:.375rem;justify-content:center;align-items:center;gap:.375rem;padding:.375rem .625rem;font-size:.875rem;font-weight:500;line-height:1.25;display:inline-flex}@supports (color:color-mix(in lab, red, red)){.vn-ui-button{background:color-mix(in srgb, var(--ui-bg-accented) 60%, transparent)}}.vn-ui-button{box-shadow:inset 0 0 0 1px var(--ui-border-accented);cursor:pointer}.vn-ui-button:hover{background:var(--ui-bg-accented)}.vn-ui-button:focus-visible{outline:2px solid var(--ui-primary);outline-offset:2px}.vn-ui-button[data-icon-only]{padding:.375rem}.vn-ui-button[data-size=lg]{padding:.625rem 1.25rem;font-size:1rem}.vn-ui-button[data-color=primary][data-variant=solid],.vn-ui-button:not([data-color]):not([data-variant]),.vn-ui-button[data-color=primary]:not([data-variant=soft]):not([data-variant=subtle]){color:var(--ui-text-inverted);background:var(--ui-primary);box-shadow:none}.vn-ui-button[data-color=primary][data-variant=soft]{color:var(--ui-primary);background:var(--ui-primary)}@supports (color:color-mix(in lab, red, red)){.vn-ui-button[data-color=primary][data-variant=soft]{background:color-mix(in srgb, var(--ui-primary) 15%, transparent)}}.vn-ui-button[data-color=primary][data-variant=soft]{box-shadow:none}}@layer utilities{.\\@container,.\\[container-type\\:inline-size\\]{container-type:inline-size}.\\[container-type\\:size\\]{container-type:size}.pointer-events-auto{pointer-events:auto}.pointer-events-none{pointer-events:none}.collapse{visibility:collapse}.invisible{visibility:hidden}.visible{visibility:visible}.sr-only{clip-path:inset(50%);white-space:nowrap;border-width:0;width:1px;height:1px;margin:-1px;padding:0;position:absolute;overflow:hidden}.absolute{position:absolute}.fixed{position:fixed}.relative{position:relative}.static{position:static}.inset-0{inset:0}.inset-x-0{inset-inline:0}.inset-y-0{inset-block:0}.top-0{top:0}.top-1\\/2{top:50%}.top-\\[1\\.2cqw\\]{top:1.2cqw}.top-\\[2\\%\\]{top:2%}.top-\\[2cqw\\]{top:2cqw}.top-\\[3cqw\\]{top:3cqw}.right-0{right:0}.right-\\[1\\.4cqw\\]{right:1.4cqw}.right-\\[4\\%\\]{right:4%}.bottom-\\[1\\.4cqw\\]{bottom:1.4cqw}.bottom-\\[max\\(16px\\,2\\.5\\%\\)\\]{bottom:max(16px,2.5%)}.bottom-full{bottom:100%}.left-0{left:0}.left-1\\/2{left:50%}.left-\\[4\\%\\]{left:4%}.z-0{z-index:0}.z-10{z-index:10}.z-20{z-index:20}.z-30{z-index:30}.z-40{z-index:40}.z-50{z-index:50}.z-100{z-index:100}.z-110{z-index:110}.z-\\[15\\]{z-index:15}.z-\\[36\\]{z-index:36}.z-\\[60\\]{z-index:60}.col-start-1{grid-column-start:1}.row-start-1{grid-row-start:1}.container{width:100%}@media (width>=40rem){.container{max-width:40rem}}@media (width>=48rem){.container{max-width:48rem}}@media (width>=64rem){.container{max-width:64rem}}@media (width>=80rem){.container{max-width:80rem}}@media (width>=96rem){.container{max-width:96rem}}.mt-1{margin-top:var(--spacing)}.mr-2{margin-right:calc(var(--spacing) * 2)}.mb-1{margin-bottom:var(--spacing)}.line-clamp-3{-webkit-line-clamp:3;-webkit-box-orient:vertical;display:-webkit-box;overflow:hidden}.block{display:block}.flex{display:flex}.grid{display:grid}.hidden{display:none}.inline{display:inline}.inline-flex{display:inline-flex}.table{display:table}.aspect-square{aspect-ratio:1}.aspect-video{aspect-ratio:var(--aspect-video)}.size-3\\.5{width:calc(var(--spacing) * 3.5);height:calc(var(--spacing) * 3.5)}.size-8{width:calc(var(--spacing) * 8);height:calc(var(--spacing) * 8)}.size-\\[1\\.6cqw\\]{width:1.6cqw;height:1.6cqw}.size-\\[2\\.2cqw\\]{width:2.2cqw;height:2.2cqw}.size-\\[2\\.4cqw\\]{width:2.4cqw;height:2.4cqw}.size-\\[3\\.2cqw\\]{width:3.2cqw;height:3.2cqw}.size-\\[65\\%\\]{width:65%;height:65%}.size-full{width:100%;height:100%}.h-0\\.5{height:calc(var(--spacing) * .5)}.h-auto{height:auto}.h-dvh{height:100dvh}.h-full{height:100%}.h-px{height:1px}.max-h-\\[60vh\\]{max-height:60vh}.max-h-none{max-height:none}.min-h-2\\.5{min-height:calc(var(--spacing) * 2.5)}.min-h-3{min-height:calc(var(--spacing) * 3)}.min-h-4{min-height:calc(var(--spacing) * 4)}.min-h-6{min-height:calc(var(--spacing) * 6)}.min-h-screen{min-height:100vh}.w-1\\/3{width:33.3333%}.w-40{width:calc(var(--spacing) * 40)}.w-\\[10\\%\\]{width:10%}.w-\\[min\\(34rem\\,90\\%\\)\\]{width:min(34rem,90%)}.w-\\[min\\(100vw\\,calc\\(100dvh\\*16\\/9\\)\\)\\]{width:min(100vw,177.778dvh)}.w-auto{width:auto}.w-full{width:100%}.w-px{width:1px}.max-w-\\[calc\\(100\\%-24px\\)\\]{max-width:calc(100% - 24px)}.max-w-none{max-width:none}.min-w-0{min-width:0}.min-w-2\\.5{min-width:calc(var(--spacing) * 2.5)}.min-w-3{min-width:calc(var(--spacing) * 3)}.min-w-4{min-width:calc(var(--spacing) * 4)}.min-w-full{min-width:100%}.shrink{flex-shrink:1}.shrink-0{flex-shrink:0}.grow{flex-grow:1}.origin-top-left{transform-origin:0 0}.-translate-x-1\\/2{--tw-translate-x:calc(calc(1 / 2 * 100%) * -1);translate:var(--tw-translate-x) var(--tw-translate-y)}.-translate-y-1\\/2{--tw-translate-y:calc(calc(1 / 2 * 100%) * -1);translate:var(--tw-translate-x) var(--tw-translate-y)}.transform{transform:var(--tw-rotate-x,) var(--tw-rotate-y,) var(--tw-rotate-z,) var(--tw-skew-x,) var(--tw-skew-y,)}.cursor-grab{cursor:grab}.cursor-move{cursor:move}.cursor-nesw-resize{cursor:nesw-resize}.cursor-ns-resize{cursor:ns-resize}.cursor-nwse-resize{cursor:nwse-resize}.cursor-pointer{cursor:pointer}.touch-none{touch-action:none}.resize{resize:both}.grid-cols-\\[auto_1fr\\]{grid-template-columns:auto 1fr}.grid-rows-\\[100\\%\\]{grid-template-rows:100%}.flex-wrap{flex-wrap:wrap}.place-content-center{place-content:center}.place-items-center{place-items:center}.items-center{align-items:center}.items-start{align-items:flex-start}.justify-between{justify-content:space-between}.justify-center{justify-content:center}.justify-end{justify-content:flex-end}.gap-1{gap:var(--spacing)}.gap-1\\.5{gap:calc(var(--spacing) * 1.5)}.gap-2{gap:calc(var(--spacing) * 2)}.gap-3{gap:calc(var(--spacing) * 3)}.gap-4{gap:calc(var(--spacing) * 4)}.gap-\\[0\\.6cqw\\]{gap:.6cqw}.gap-\\[1\\.4cqw\\]{gap:1.4cqw}.gap-\\[1cqw\\]{gap:1cqw}.gap-px{gap:1px}.gap-x-6{column-gap:calc(var(--spacing) * 6)}.gap-y-1{row-gap:var(--spacing)}.self-end{align-self:flex-end}.justify-self-center{justify-self:center}.truncate{text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.overflow-auto{overflow:auto}.overflow-hidden{overflow:hidden}.rounded{border-radius:.25rem}.rounded-\\[1cqw\\]{border-radius:1cqw}.rounded-full{border-radius:2147483647px}.rounded-md{border-radius:var(--radius-md)}.rounded-sm{border-radius:var(--radius-sm)}.border{border-style:var(--tw-border-style);border-width:1px}.border-2{border-style:var(--tw-border-style);border-width:2px}.border-x{border-inline-style:var(--tw-border-style);border-inline-width:1px}.border-dashed{--tw-border-style:dashed;border-style:dashed}.border-\\[color-mix\\(in_oklab\\,var\\(--ui-border-accented\\)_40\\%\\,white\\)\\]{border-color:var(--ui-border-accented)}@supports (color:color-mix(in lab, red, red)){.border-\\[color-mix\\(in_oklab\\,var\\(--ui-border-accented\\)_40\\%\\,white\\)\\]{border-color:color-mix(in oklab,var(--ui-border-accented) 40%,white)}}.border-\\[color-mix\\(in_oklab\\,var\\(--ui-error\\)_55\\%\\,white\\)\\]{border-color:var(--ui-error)}@supports (color:color-mix(in lab, red, red)){.border-\\[color-mix\\(in_oklab\\,var\\(--ui-error\\)_55\\%\\,white\\)\\]{border-color:color-mix(in oklab,var(--ui-error) 55%,white)}}.border-\\[color-mix\\(in_oklab\\,var\\(--ui-info\\)_55\\%\\,white\\)\\]{border-color:var(--ui-info)}@supports (color:color-mix(in lab, red, red)){.border-\\[color-mix\\(in_oklab\\,var\\(--ui-info\\)_55\\%\\,white\\)\\]{border-color:color-mix(in oklab,var(--ui-info) 55%,white)}}.border-\\[color-mix\\(in_oklab\\,var\\(--ui-success\\)_55\\%\\,white\\)\\]{border-color:var(--ui-success)}@supports (color:color-mix(in lab, red, red)){.border-\\[color-mix\\(in_oklab\\,var\\(--ui-success\\)_55\\%\\,white\\)\\]{border-color:color-mix(in oklab,var(--ui-success) 55%,white)}}.border-\\[color-mix\\(in_oklab\\,var\\(--ui-warning\\)_55\\%\\,white\\)\\]{border-color:var(--ui-warning)}@supports (color:color-mix(in lab, red, red)){.border-\\[color-mix\\(in_oklab\\,var\\(--ui-warning\\)_55\\%\\,white\\)\\]{border-color:color-mix(in oklab,var(--ui-warning) 55%,white)}}.border-accented{border-color:var(--ui-border-accented);border-color:var(--ui-bg-accented)}.border-amber-300{border-color:var(--color-amber-300)}.border-default{border-color:var(--ui-border)}.border-error\\/40{border-color:var(--ui-error)}@supports (color:color-mix(in lab, red, red)){.border-error\\/40{border-color:color-mix(in oklab, var(--ui-error) 40%, transparent)}}.border-error\\/60{border-color:var(--ui-error)}@supports (color:color-mix(in lab, red, red)){.border-error\\/60{border-color:color-mix(in oklab, var(--ui-error) 60%, transparent)}}.border-info\\/40{border-color:var(--ui-info)}@supports (color:color-mix(in lab, red, red)){.border-info\\/40{border-color:color-mix(in oklab, var(--ui-info) 40%, transparent)}}.border-info\\/60{border-color:var(--ui-info)}@supports (color:color-mix(in lab, red, red)){.border-info\\/60{border-color:color-mix(in oklab, var(--ui-info) 60%, transparent)}}.border-primary{border-color:var(--ui-primary)}.border-success\\/40{border-color:var(--ui-success)}@supports (color:color-mix(in lab, red, red)){.border-success\\/40{border-color:color-mix(in oklab, var(--ui-success) 40%, transparent)}}.border-success\\/60{border-color:var(--ui-success)}@supports (color:color-mix(in lab, red, red)){.border-success\\/60{border-color:color-mix(in oklab, var(--ui-success) 60%, transparent)}}.border-warning\\/40{border-color:var(--ui-warning)}@supports (color:color-mix(in lab, red, red)){.border-warning\\/40{border-color:color-mix(in oklab, var(--ui-warning) 40%, transparent)}}.border-warning\\/60{border-color:var(--ui-warning)}@supports (color:color-mix(in lab, red, red)){.border-warning\\/60{border-color:color-mix(in oklab, var(--ui-warning) 60%, transparent)}}.border-white{border-color:var(--color-white)}.border-white\\/30{border-color:#ffffff4d}@supports (color:color-mix(in lab, red, red)){.border-white\\/30{border-color:color-mix(in oklab, var(--color-white) 30%, transparent)}}.border-white\\/40{border-color:#fff6}@supports (color:color-mix(in lab, red, red)){.border-white\\/40{border-color:color-mix(in oklab, var(--color-white) 40%, transparent)}}.bg-accented{background-color:var(--ui-bg-accented)}.bg-amber-300\\/10{background-color:#ffd2361a}@supports (color:color-mix(in lab, red, red)){.bg-amber-300\\/10{background-color:color-mix(in oklab, var(--color-amber-300) 10%, transparent)}}.bg-amber-300\\/25{background-color:#ffd23640}@supports (color:color-mix(in lab, red, red)){.bg-amber-300\\/25{background-color:color-mix(in oklab, var(--color-amber-300) 25%, transparent)}}.bg-black{background-color:var(--color-black)}.bg-black\\/50{background-color:#00000080}@supports (color:color-mix(in lab, red, red)){.bg-black\\/50{background-color:color-mix(in oklab, var(--color-black) 50%, transparent)}}.bg-black\\/60{background-color:#0009}@supports (color:color-mix(in lab, red, red)){.bg-black\\/60{background-color:color-mix(in oklab, var(--color-black) 60%, transparent)}}.bg-black\\/70{background-color:#000000b3}@supports (color:color-mix(in lab, red, red)){.bg-black\\/70{background-color:color-mix(in oklab, var(--color-black) 70%, transparent)}}.bg-blue-500\\/10{background-color:#3080ff1a}@supports (color:color-mix(in lab, red, red)){.bg-blue-500\\/10{background-color:color-mix(in oklab, var(--color-blue-500) 10%, transparent)}}.bg-blue-500\\/20{background-color:#3080ff33}@supports (color:color-mix(in lab, red, red)){.bg-blue-500\\/20{background-color:color-mix(in oklab, var(--color-blue-500) 20%, transparent)}}.bg-default{background-color:var(--ui-bg)}.bg-elevated,.bg-elevated\\/40{background-color:var(--ui-bg-elevated)}@supports (color:color-mix(in lab, red, red)){.bg-elevated\\/40{background-color:color-mix(in oklab, var(--ui-bg-elevated) 40%, transparent)}}.bg-error,.bg-error\\/20{background-color:var(--ui-error)}@supports (color:color-mix(in lab, red, red)){.bg-error\\/20{background-color:color-mix(in oklab, var(--ui-error) 20%, transparent)}}.bg-error\\/45{background-color:var(--ui-error)}@supports (color:color-mix(in lab, red, red)){.bg-error\\/45{background-color:color-mix(in oklab, var(--ui-error) 45%, transparent)}}.bg-info\\/20{background-color:var(--ui-info)}@supports (color:color-mix(in lab, red, red)){.bg-info\\/20{background-color:color-mix(in oklab, var(--ui-info) 20%, transparent)}}.bg-info\\/45{background-color:var(--ui-info)}@supports (color:color-mix(in lab, red, red)){.bg-info\\/45{background-color:color-mix(in oklab, var(--ui-info) 45%, transparent)}}.bg-neutral-200{background-color:var(--color-neutral-200)}.bg-primary,.bg-primary\\/10{background-color:var(--ui-primary)}@supports (color:color-mix(in lab, red, red)){.bg-primary\\/10{background-color:color-mix(in oklab, var(--ui-primary) 10%, transparent)}}.bg-primary\\/20{background-color:var(--ui-primary)}@supports (color:color-mix(in lab, red, red)){.bg-primary\\/20{background-color:color-mix(in oklab, var(--ui-primary) 20%, transparent)}}.bg-red-600\\/90{background-color:#e40014e6}@supports (color:color-mix(in lab, red, red)){.bg-red-600\\/90{background-color:color-mix(in oklab, var(--color-red-600) 90%, transparent)}}.bg-success\\/10{background-color:var(--ui-success)}@supports (color:color-mix(in lab, red, red)){.bg-success\\/10{background-color:color-mix(in oklab, var(--ui-success) 10%, transparent)}}.bg-success\\/20{background-color:var(--ui-success)}@supports (color:color-mix(in lab, red, red)){.bg-success\\/20{background-color:color-mix(in oklab, var(--ui-success) 20%, transparent)}}.bg-success\\/45{background-color:var(--ui-success)}@supports (color:color-mix(in lab, red, red)){.bg-success\\/45{background-color:color-mix(in oklab, var(--ui-success) 45%, transparent)}}.bg-tone-dawn{background-color:var(--color-tone-dawn)}.bg-tone-day{background-color:var(--color-tone-day)}.bg-tone-dream{background-color:var(--color-tone-dream)}.bg-tone-dusk{background-color:var(--color-tone-dusk)}.bg-tone-night{background-color:var(--color-tone-night)}.bg-tone-storm{background-color:var(--color-tone-storm)}.bg-transparent{background-color:#0000}.bg-warning\\/20{background-color:var(--ui-warning)}@supports (color:color-mix(in lab, red, red)){.bg-warning\\/20{background-color:color-mix(in oklab, var(--ui-warning) 20%, transparent)}}.bg-warning\\/45{background-color:var(--ui-warning)}@supports (color:color-mix(in lab, red, red)){.bg-warning\\/45{background-color:color-mix(in oklab, var(--ui-warning) 45%, transparent)}}.bg-white{background-color:var(--color-white)}.bg-white\\/10{background-color:#ffffff1a}@supports (color:color-mix(in lab, red, red)){.bg-white\\/10{background-color:color-mix(in oklab, var(--color-white) 10%, transparent)}}.bg-white\\/12{background-color:#ffffff1f}@supports (color:color-mix(in lab, red, red)){.bg-white\\/12{background-color:color-mix(in oklab, var(--color-white) 12%, transparent)}}.bg-white\\/35{background-color:#ffffff59}@supports (color:color-mix(in lab, red, red)){.bg-white\\/35{background-color:color-mix(in oklab, var(--color-white) 35%, transparent)}}.bg-\\[repeating-linear-gradient\\(-45deg\\,var\\(--ui-bg-accented\\)_0_12px\\,var\\(--ui-border-accented\\)_12px_24px\\)\\]{background-image:repeating-linear-gradient(-45deg,var(--ui-bg-accented) 0 12px,var(--ui-border-accented) 12px 24px)}.bg-\\[repeating-linear-gradient\\(-45deg\\,var\\(--ui-bg-elevated\\)_0_12px\\,var\\(--ui-bg-accented\\)_12px_24px\\)\\]{background-image:repeating-linear-gradient(-45deg,var(--ui-bg-elevated) 0 12px,var(--ui-bg-accented) 12px 24px)}.object-contain{object-fit:contain}.object-cover{object-fit:cover}.object-fill{object-fit:fill}.p-0{padding:0}.p-1{padding:var(--spacing)}.p-2{padding:calc(var(--spacing) * 2)}.p-3{padding:calc(var(--spacing) * 3)}.p-6{padding:calc(var(--spacing) * 6)}.p-\\[1\\.5cqw\\]{padding:1.5cqw}.p-\\[2\\.4cqw\\]{padding:2.4cqw}.p-\\[3cqw\\]{padding:3cqw}.px-2{padding-inline:calc(var(--spacing) * 2)}.px-2\\.5{padding-inline:calc(var(--spacing) * 2.5)}.px-\\[1\\.4cqw\\]{padding-inline:1.4cqw}.px-\\[2cqw\\]{padding-inline:2cqw}.py-0\\.5{padding-block:calc(var(--spacing) * .5)}.py-1{padding-block:var(--spacing)}.py-\\[0\\.4cqw\\]{padding-block:.4cqw}.py-\\[0\\.6cqw\\]{padding-block:.6cqw}.pr-1{padding-right:var(--spacing)}.text-center{text-align:center}.text-left{text-align:left}.font-mono{font-family:var(--font-mono)}.text-sm{font-size:var(--text-sm);line-height:var(--tw-leading,var(--text-sm--line-height))}.text-xs{font-size:var(--text-xs);line-height:var(--tw-leading,var(--text-xs--line-height))}.text-\\[1\\.4cqw\\]{font-size:1.4cqw}.text-\\[1\\.6cqw\\]{font-size:1.6cqw}.text-\\[1\\.8cqw\\]{font-size:1.8cqw}.text-\\[2\\.2cqw\\]{font-size:2.2cqw}.text-\\[2\\.6cqw\\]{font-size:2.6cqw}.leading-none{--tw-leading:1;line-height:1}.leading-tight{--tw-leading:var(--leading-tight);line-height:var(--leading-tight)}.font-bold{--tw-font-weight:var(--font-weight-bold);font-weight:var(--font-weight-bold)}.font-medium{--tw-font-weight:var(--font-weight-medium);font-weight:var(--font-weight-medium)}.font-semibold{--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}.tracking-wide{--tw-tracking:var(--tracking-wide);letter-spacing:var(--tracking-wide)}.break-words{overflow-wrap:break-word}.whitespace-nowrap{white-space:nowrap}.whitespace-pre{white-space:pre}.whitespace-pre-wrap{white-space:pre-wrap}.text-blue-700{color:var(--color-blue-700)}.text-default{color:var(--ui-text)}.text-highlighted{color:var(--ui-text-highlighted)}.text-muted{color:var(--ui-text-muted)}.text-primary{color:var(--ui-primary)}.text-success{color:var(--ui-success)}.text-white{color:var(--color-white)}.text-white\\/70{color:#ffffffb3}@supports (color:color-mix(in lab, red, red)){.text-white\\/70{color:color-mix(in oklab, var(--color-white) 70%, transparent)}}.text-white\\/80{color:#fffc}@supports (color:color-mix(in lab, red, red)){.text-white\\/80{color:color-mix(in oklab, var(--color-white) 80%, transparent)}}.lowercase{text-transform:lowercase}.uppercase{text-transform:uppercase}.italic{font-style:italic}.opacity-75{opacity:.75}.opacity-80{opacity:.8}.opacity-100{opacity:1}.shadow{--tw-shadow:0 1px 3px 0 var(--tw-shadow-color,#0000001a), 0 1px 2px -1px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-\\[0_0_0_1px_rgb\\(0_0_0\\/0\\.45\\)\\]{--tw-shadow:0 0 0 1px var(--tw-shadow-color,#00000073);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-lg{--tw-shadow:0 10px 15px -3px var(--tw-shadow-color,#0000001a), 0 4px 6px -4px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.ring,.ring-1{--tw-ring-shadow:var(--tw-ring-inset,) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.ring-2{--tw-ring-shadow:var(--tw-ring-inset,) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.ring-blue-500\\/60{--tw-ring-color:#3080ff99}@supports (color:color-mix(in lab, red, red)){.ring-blue-500\\/60{--tw-ring-color:color-mix(in oklab, var(--color-blue-500) 60%, transparent)}}.ring-primary\\/30{--tw-ring-color:var(--ui-primary)}@supports (color:color-mix(in lab, red, red)){.ring-primary\\/30{--tw-ring-color:color-mix(in oklab, var(--ui-primary) 30%, transparent)}}.ring-success\\/30{--tw-ring-color:var(--ui-success)}@supports (color:color-mix(in lab, red, red)){.ring-success\\/30{--tw-ring-color:color-mix(in oklab, var(--ui-success) 30%, transparent)}}.ring-white{--tw-ring-color:var(--color-white)}.outline{outline-style:var(--tw-outline-style);outline-width:1px}.outline-3{outline-style:var(--tw-outline-style);outline-width:3px}.outline-primary{outline-color:var(--ui-primary)}.blur{--tw-blur:blur(8px);filter:var(--tw-blur,) var(--tw-brightness,) var(--tw-contrast,) var(--tw-grayscale,) var(--tw-hue-rotate,) var(--tw-invert,) var(--tw-saturate,) var(--tw-sepia,) var(--tw-drop-shadow,)}.invert{--tw-invert:invert(100%);filter:var(--tw-blur,) var(--tw-brightness,) var(--tw-contrast,) var(--tw-grayscale,) var(--tw-hue-rotate,) var(--tw-invert,) var(--tw-saturate,) var(--tw-sepia,) var(--tw-drop-shadow,)}.filter{filter:var(--tw-blur,) var(--tw-brightness,) var(--tw-contrast,) var(--tw-grayscale,) var(--tw-hue-rotate,) var(--tw-invert,) var(--tw-saturate,) var(--tw-sepia,) var(--tw-drop-shadow,)}.transition{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to,opacity,box-shadow,transform,translate,scale,rotate,filter,-webkit-backdrop-filter,backdrop-filter,display,content-visibility,overlay,pointer-events;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[left\\,bottom\\,height\\,filter\\]{transition-property:left,bottom,height,filter;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-colors{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-opacity{transition-property:opacity;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.duration-1000{--tw-duration:1s;transition-duration:1s}.ease-in-out{--tw-ease:var(--ease-in-out);transition-timing-function:var(--ease-in-out)}.ease-out{--tw-ease:var(--ease-out);transition-timing-function:var(--ease-out)}.will-change-transform{will-change:transform}.outline-none{--tw-outline-style:none;outline-style:none}.select-none{-webkit-user-select:none;user-select:none}.\\[pause\\:800\\]{pause:800}.\\[pause\\:N\\]{pause:N}.\\[pause\\:ms\\]{pause:ms}.ring-inset{--tw-ring-inset:inset}@media (hover:hover){.hover\\:bg-primary\\/40:hover{background-color:var(--ui-primary)}@supports (color:color-mix(in lab, red, red)){.hover\\:bg-primary\\/40:hover{background-color:color-mix(in oklab, var(--ui-primary) 40%, transparent)}}.hover\\:bg-white\\/10:hover{background-color:#ffffff1a}@supports (color:color-mix(in lab, red, red)){.hover\\:bg-white\\/10:hover{background-color:color-mix(in oklab, var(--color-white) 10%, transparent)}}.hover\\:outline-2:hover{outline-style:var(--tw-outline-style);outline-width:2px}.hover\\:outline-primary:hover,.hover\\:outline-primary\\/60:hover{outline-color:var(--ui-primary)}@supports (color:color-mix(in lab, red, red)){.hover\\:outline-primary\\/60:hover{outline-color:color-mix(in oklab, var(--ui-primary) 60%, transparent)}}}.focus-visible\\:bg-primary\\/60:focus-visible{background-color:var(--ui-primary)}@supports (color:color-mix(in lab, red, red)){.focus-visible\\:bg-primary\\/60:focus-visible{background-color:color-mix(in oklab, var(--ui-primary) 60%, transparent)}}.focus-visible\\:outline-none:focus-visible{--tw-outline-style:none;outline-style:none}.active\\:cursor-grabbing:active{cursor:grabbing}@media (width>=40rem){.sm\\:flex{display:flex}.sm\\:items-center{align-items:center}.sm\\:justify-between{justify-content:space-between}.sm\\:gap-3{gap:calc(var(--spacing) * 3)}}@media (prefers-color-scheme:dark){.dark\\:text-blue-200{color:var(--color-blue-200)}}}.vn-bg-cut-enter-active,.vn-bg-cut-leave-active{transition:none}.vn-bg-cut-leave-active{opacity:0}.vn-bg-blur-enter-active,.vn-bg-blur-leave-active{transition:opacity var(--vn-fade,.4s) ease, filter var(--vn-fade,.4s) ease, transform var(--vn-fade,.4s) ease}.vn-bg-blur-enter-from,.vn-bg-blur-leave-to{opacity:0;filter:blur(1.4cqw);transform:scale(1.06)}.vn-portrait-cut-enter-active,.vn-portrait-cut-leave-active{transition:none}.vn-portrait-fade-leave-active{transition:opacity var(--vn-fade,.4s) ease-in-out}.vn-portrait-fade-enter-active{transition:opacity var(--vn-fade,.4s) ease-in-out var(--vn-portrait-enter-delay,0s)}.vn-portrait-fade-enter-from,.vn-portrait-fade-leave-to{opacity:0}.vn-portrait-slide-leave-active{transition:opacity var(--vn-fade,.4s) ease-in-out, transform var(--vn-fade,.4s) ease-in-out}.vn-portrait-slide-enter-active{transition:opacity var(--vn-fade,.4s) ease-in-out var(--vn-portrait-enter-delay,0s), transform var(--vn-fade,.4s) ease-in-out var(--vn-portrait-enter-delay,0s)}[data-enter-delayed=true]>.vn-portrait-cut-enter-from{opacity:0}[data-enter-delayed=true]>.vn-portrait-cut-enter-active{transition:opacity 0s linear var(--vn-portrait-enter-delay,0s)}.vn-portrait-slide-enter-from,.vn-portrait-slide-leave-to{opacity:0;transform:translateX(var(--vn-slide,0%))}.vn-expr-enter-active,.vn-expr-leave-active{transition:opacity .25s}.vn-expr-enter-from,.vn-expr-leave-to{opacity:0}.vn-expr-inout-enter-active{transition:opacity .25s}.vn-expr-inout-enter-from{opacity:0}@media (prefers-reduced-motion:reduce){.vn-expr-inout-enter-active{transition:none}}.vn-fade-enter-active,.vn-fade-leave-active{transition:opacity var(--vn-fade,.4s) ease}.vn-fade-enter-from,.vn-fade-leave-to{opacity:0}.vn-backdrop{transition:filter var(--vn-fade,.4s) ease, transform var(--vn-fade,.4s) ease}@media (prefers-reduced-motion:reduce){.vn-backdrop{transition:none}}.vn-story-panel{--vn-story-font:var(--font-serif);z-index:20;font-family:var(--vn-story-font);overflow-wrap:anywhere;text-align:var(--vn-text-align,left);scrollbar-width:thin;max-height:74%;position:absolute;overflow:clip auto}.vn-story-panel--line{text-wrap:pretty;width:63.4%;min-height:5.98cqw;padding:2.27cqw 1.675cqw 1.675cqw;font-size:clamp(20px,1.5354cqw,32px);line-height:1.4;left:50%;overflow:visible;transform:translate(-50%)}.vn-story-panel--line[data-position=top]{top:8.18%}.vn-story-panel--line[data-position=bottom]{bottom:max(9.5%,3.6cqw)}.vn-story-panel--framed{--vn-border-width:max(2px, .119617cqw);border:var(--vn-border-width) solid;box-shadow:0 1.435cqw .718cqw -1.136cqw #000000a8,0 .897cqw 1.495cqw #0003,0 1.495cqw .598cqw #0003,inset 0 .239cqw .239cqw #00000040}.vn-story-panel--framed[data-gradient-border=true]{background-clip:padding-box;overflow:visible}.vn-story-panel--framed[data-gradient-border=true]:before{content:\"\";inset:calc(-1 * var(--vn-border-width));border-radius:inherit;padding:var(--vn-border-width);pointer-events:none;-webkit-mask-composite:xor;-webkit-mask-source-type:auto,auto;-webkit-mask-composite:xor;-webkit-mask-source-type:auto,auto;background:linear-gradient(#eec68bcc 0%,#f2d09ecc 19.714%,#fff1dccc 32.695%,#f2cf9ccc 44.233%,#9c8768cc 100%);position:absolute;-webkit-mask-image:linear-gradient(#fff 0 0),linear-gradient(#fff 0 0);mask-image:linear-gradient(#fff 0 0),linear-gradient(#fff 0 0);-webkit-mask-position:0 0,0 0;mask-position:0 0,0 0;-webkit-mask-size:auto,auto;mask-size:auto,auto;-webkit-mask-repeat:repeat,repeat;mask-repeat:repeat,repeat;-webkit-mask-clip:content-box,border-box;mask-clip:content-box,border-box;-webkit-mask-origin:content-box,border-box;mask-origin:content-box,border-box;-webkit-mask-composite:xor;mask-composite:exclude;-webkit-mask-source-type:auto,auto;mask-mode:match-source,match-source}.vn-story-panel--rounded{border-radius:max(4px,.359cqw)}.vn-story-panel--square{border-radius:0}.vn-story-panel--round{border-radius:1.2cqw}.vn-dialog-content{align-items:flex-start;gap:1.435cqw;display:flex}.vn-dialog-content--right{flex-direction:row-reverse}.vn-story-text{min-width:0;font:inherit;line-height:inherit;text-align:inherit;flex:1}.vn-story-text p{margin:0}.vn-dialog-face{aspect-ratio:1;background:#12151ad9;border:1px solid #9c876866;border-radius:.239cqw;flex:0 0 clamp(32px,6.58cqw,110px);width:clamp(32px,6.58cqw,110px);overflow:hidden}.vn-story-panel--line[data-face-placement=outside]{--vn-outside-face-size:clamp(80px, 14.5cqw, 242px);--vn-outside-face-gap:1.435cqw}.vn-story-panel--line[data-face-placement=outside][data-face-side=left]{left:calc(50% + (var(--vn-outside-face-size) + var(--vn-outside-face-gap)) / 2)}.vn-story-panel--line[data-face-placement=outside][data-face-side=right]{left:calc(50% - (var(--vn-outside-face-size) + var(--vn-outside-face-gap)) / 2)}.vn-dialog-face--outside{width:var(--vn-outside-face-size);border-width:var(--vn-border-width,max(2px, .119617cqw));border-style:solid;border-color:var(--vn-panel-border,#eec68b);flex:none;position:absolute}@supports (color:color-mix(in lab, red, red)){.vn-dialog-face--outside{border-color:color-mix(in srgb, var(--vn-panel-border,#eec68b) 85%, transparent)}}.vn-dialog-face--outside{background:var(--vn-panel-background,#12151ad9);border-radius:max(4px,.359cqw);box-shadow:0 1.435cqw .718cqw -1.136cqw #000000a8,0 .897cqw 1.495cqw #0003,0 1.495cqw .598cqw #0003}.vn-story-panel--line[data-face-placement=outside][data-face-side=left] .vn-dialog-face--outside{right:calc(100% + var(--vn-border-width,0px) + var(--vn-outside-face-gap))}.vn-story-panel--line[data-face-placement=outside][data-face-side=right] .vn-dialog-face--outside{left:calc(100% + var(--vn-border-width,0px) + var(--vn-outside-face-gap))}.vn-story-panel--line[data-face-placement=outside][data-position=bottom] .vn-dialog-face--outside{bottom:calc(-1 * var(--vn-border-width,0px))}.vn-story-panel--line[data-face-placement=outside][data-position=top] .vn-dialog-face--outside{top:calc(-1 * var(--vn-border-width,0px))}.vn-story-panel--square .vn-dialog-face--outside{border-radius:0}.vn-story-panel--round .vn-dialog-face--outside{border-radius:1.2cqw}.vn-speaker-badge{overflow-wrap:anywhere;border:max(2px,.16cqw) solid;border-radius:.239cqw;max-width:calc(100% - 3.35cqw);padding:.24cqw .598cqw;font-size:clamp(16px,1.316cqw,26px);font-weight:600;line-height:1.2;position:absolute;top:-1.316cqw;left:1.675cqw}.vn-speaker-badge--plain{background:0 0!important;border-color:#0000!important}.vn-speaker-badge[data-corners=square]{border-radius:0}.vn-speaker-badge[data-corners=round]{border-radius:1.2cqw}.vn-story-panel--line .vn-story-text{scrollbar-width:thin;max-height:32cqw;overflow-y:auto}.vn-continue-arrow{opacity:.7;font-size:max(16px,.9em);position:absolute;bottom:.3cqw;right:.6cqw}.vn-story-panel--narration{text-shadow:0 .299cqw .239cqw #00000040;text-wrap:pretty;width:59.81%;font-size:clamp(20px,1.7746cqw,36px);line-height:1.6;left:20.095%}.vn-story-panel--narration[data-mode=standard][data-position=top]{top:10.52%}.vn-story-panel--narration[data-mode=standard][data-position=bottom]{bottom:max(15.3%,40px)}.vn-story-panel--narration[data-mode=long]{transform:translateY(-50%)}.vn-story-panel--narration[data-mode=long][data-position=top]{top:43.9%}.vn-story-panel--narration[data-mode=long][data-position=bottom]{top:56.1%}.vn-story-panel--narration[data-mode=long][data-horizontal-align=left]{left:7.18%}.vn-story-panel--narration[data-mode=long][data-horizontal-align=right]{left:auto;right:7.18%}.vn-story-panel--narration.vn-story-panel--framed{padding:1.675cqw}.vn-narration-treatment{--vn-treatment-direction:to bottom;--vn-treatment-blur:.457536cqw;--vn-treatment-dark:.8;--vn-treatment-mid:.63;--vn-treatment-mid-stop:16.8292%;--vn-treatment-clear-stop:82.6955%;pointer-events:none;z-index:19;width:100%;height:31.46%;position:absolute;top:0;left:0}.vn-narration-treatment[data-position=bottom]{--vn-treatment-direction:to top;top:auto;bottom:0}.vn-narration-treatment[data-mode=standard][data-position=bottom]{--vn-treatment-mid-stop:19.1647%;--vn-treatment-clear-stop:90%}.vn-narration-treatment[data-mode=long]{height:76.09%}.vn-narration-treatment[data-mode=long][data-horizontal-align=left],.vn-narration-treatment[data-mode=long][data-horizontal-align=right]{--vn-treatment-dark:.6;--vn-treatment-mid:.5;width:76.5%;height:100%;top:0;bottom:0}.vn-narration-treatment[data-mode=long][data-horizontal-align=left]{--vn-treatment-direction:to right}.vn-narration-treatment[data-mode=long][data-horizontal-align=right]{--vn-treatment-direction:to left;left:auto;right:0}.vn-narration-blur-band,.vn-narration-shade{position:absolute;inset:0}.vn-narration-blur-band,.vn-narration-shade,.vn-story-panel--narration .vn-story-text[data-fade=true]{opacity:1;transition:opacity .9s ease-in-out}.vn-narration-shade{transition-delay:.2s}@starting-style{.vn-narration-blur-band,.vn-narration-shade,.vn-story-panel--narration .vn-story-text[data-fade=true]{opacity:0}}@media (prefers-reduced-motion:reduce){.vn-narration-blur-band,.vn-narration-shade,.vn-story-panel--narration .vn-story-text[data-fade=true]{transition:none}}.vn-narration-shade{background:linear-gradient(var(--vn-treatment-direction), rgb(0 0 0/var(--vn-treatment-dark)) 0%, rgb(0 0 0/var(--vn-treatment-mid)) var(--vn-treatment-mid-stop), #0000 var(--vn-treatment-clear-stop))}@container (width<=640px){.vn-story-panel--narration[data-mode=long][data-position=top]{max-height:60%;top:calc(44% - 17.6px)}.vn-story-panel--narration[data-mode=long][data-position=bottom]{max-height:60%;top:calc(56% - 22.4px)}.vn-story-panel--line{width:88%;padding:3cqw 2cqw 2cqw}.vn-story-panel--line[data-face-placement=outside]{--vn-outside-face-size:clamp(68px, 22cqw, 128px);--vn-outside-face-gap:2cqw;width:calc(88% - var(--vn-outside-face-size) - var(--vn-outside-face-gap));transform:none}.vn-story-panel--line[data-face-placement=outside][data-face-side=left]{left:auto;right:6%}.vn-story-panel--line[data-face-placement=outside][data-face-side=right]{left:6%;right:auto}.vn-story-panel--narration{width:82%;left:9%}.vn-story-panel--narration[data-mode=long][data-horizontal-align=left]{left:7.18%}.vn-story-panel--narration[data-mode=long][data-horizontal-align=right]{right:7.18%}}.vn-background-selection{pointer-events:none;z-index:50;outline-offset:-3px;position:absolute;inset:0}.vn-editor-stage:has([data-stage-background]:hover)>.vn-background-selection:not([data-selected=true]){outline:2px solid var(--ui-primary)}@supports (color:color-mix(in lab, red, red)){.vn-editor-stage:has([data-stage-background]:hover)>.vn-background-selection:not([data-selected=true]){outline:2px solid color-mix(in srgb, var(--ui-primary) 60%, transparent)}}.vn-editor-stage>.vn-background-selection[data-selected=true]{outline:3px solid var(--ui-primary)}.vn-story-panel--line[data-mode=bubble]{flex-direction:column;gap:max(6px,.4785cqw);width:max-content;min-width:min(max(180px,16.746cqw),100% - 32px);max-width:min(max(240px,24.82cqw),100% - 32px);min-height:0;max-height:calc(100% - min(40px,18cqh) - 32px);padding:max(10px,1.316cqw) max(12px,1.495cqw);font-size:clamp(18px,1.1962cqw,24px);line-height:1.3;display:flex;bottom:auto;transform:translate(0)}.vn-story-panel--line[data-mode=bubble] .vn-speaker-badge{color:#9c8768;background:0 0;border:0;border-radius:0;flex:none;max-width:100%;padding:0;font-size:clamp(16px,1.0766cqw,22px);position:static}.vn-story-panel--line[data-mode=bubble] .vn-dialog-content{scrollbar-width:thin;min-height:0;overflow-y:auto}.vn-story-panel--line[data-mode=bubble] .vn-story-text{max-height:none;overflow:visible}.vn-bubble-tail{inset:calc(-1 * var(--vn-border-width));width:calc(100% + 2 * var(--vn-border-width));height:calc(100% + 2 * var(--vn-border-width));pointer-events:none;fill:var(--vn-panel-border);fill-opacity:.6;stroke:none;stroke-linejoin:round;position:absolute;overflow:visible}.vn-story-panel--line[data-mode=bubble][data-bubble-entrance=waiting]{opacity:0;pointer-events:none;transition:none;translate:0 6px}.vn-story-panel--line[data-mode=bubble][data-bubble-entrance=entering]{opacity:1;transition:opacity var(--vn-bubble-enter-duration) ease-out, translate var(--vn-bubble-enter-duration) ease-out;translate:0}@media (prefers-reduced-motion:reduce){.vn-story-panel--line[data-mode=bubble][data-bubble-entrance]{opacity:1;transition:none;translate:none}}.vn-story-panel[data-box-entrance][data-position=top]{--vn-box-from:calc(max(10px, 1.2cqw) * -1)}.vn-story-panel[data-box-entrance][data-position=bottom]{--vn-box-from:max(10px, 1.2cqw)}.vn-story-panel[data-box-entrance=waiting]{opacity:0;translate:0 var(--vn-box-from,0);pointer-events:none;transition:none}.vn-story-panel[data-box-entrance=entering]{opacity:1;transition:opacity calc(var(--vn-box-enter-duration) * .7) ease-out, translate var(--vn-box-enter-duration) ease-out;translate:0}@media (prefers-reduced-motion:reduce){.vn-story-panel[data-box-entrance]{opacity:1;transition:none;translate:none}}.vn-story-panel--line[data-mode=bubble].vn-story-panel--framed{--vn-border-width:max(2px, .0598cqw)}.vn-story-panel--line[data-mode=bubble][data-gradient-border=true]:before{background:linear-gradient(#ffe8c599,#eec68b99)}.vn-story-panel--line[data-mode=bubble] .vn-story-text{opacity:.9}.vn-story-panel--line[data-mode=bubble] .vn-speaker-badge{color:#eec68bcc}.vn-story-panel--line[data-mode=bubble].vn-story-panel--rounded{border-radius:max(4px,.359cqw)}.vn-story-panel--line[data-mode=bubble][data-bubble-entrance=ready],.vn-story-panel--line[data-mode=bubble][data-bubble-entrance=skipped]{opacity:1;transition:none;translate:none}.vn-stage-heading{pointer-events:none;z-index:35;white-space:nowrap;text-overflow:ellipsis;max-width:calc(100% - 140px);font:.7177cqw/1.25 var(--font-story-sans);letter-spacing:.2em;text-transform:uppercase;color:#ffffff80;text-shadow:0 1px 4px #000;position:absolute;top:max(12px,1.675cqw);left:max(12px,1.914cqw);overflow:hidden}.vn-stage-progress{pointer-events:none;z-index:40;box-sizing:border-box;-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px);background:#10131a8c;border-radius:999px;place-items:center;width:clamp(24px,1.85cqw,34px);height:clamp(24px,1.85cqw,34px);display:grid;position:absolute;top:max(12px,1.3744cqw);right:max(12px,1.555cqw);box-shadow:0 2px 10px #00000073,inset 0 0 0 1px #eec68b38}.vn-stage-progress-ring{width:100%;height:100%;overflow:visible}.vn-stage-progress-track{fill:none;stroke:#eec68b33;stroke-width:2.2px}.vn-stage-progress-arc{fill:none;stroke-width:2.4px;stroke-linecap:round;transform-origin:16px 16px;transition:stroke-dashoffset .4s ease-out;transform:rotate(-90deg)}.vn-stage-progress-gem{fill:#eec68b6b;transition:fill .3s ease-out,filter .3s ease-out}.vn-stage-progress[data-complete=true]{box-shadow:0 2px 12px #00000080,inset 0 0 0 1px #ffe9cb73}.vn-stage-progress[data-complete=true] .vn-stage-progress-arc{filter:drop-shadow(0 0 3px #eec68b8c)}.vn-stage-progress[data-complete=true] .vn-stage-progress-gem{fill:#ffe9cb;filter:drop-shadow(0 0 4px #eec68bbf)}.vn-scene-corner{pointer-events:none;z-index:30;text-align:left;color:#fff;opacity:.7;border-left:.2392cqw solid #9c8768;row-gap:.42cqw;max-width:min(30%,360px);padding:.7177cqw 0 .7177cqw 1.1354cqw;display:grid;position:absolute;bottom:max(16px,1.555cqw);left:max(12px,1.435cqw)}.vn-scene-corner-label{font:600 .5981cqw/1.2 var(--font-story-sans);letter-spacing:.34em;text-transform:uppercase;color:#eec68b;opacity:.8}.vn-scene-corner-title{overflow-wrap:anywhere;min-width:0;max-width:min(100%,13.5167cqw);font:1.546cqw/1.143 var(--vn-scene-title-font,var(--font-serif));opacity:.8}.vn-scene-corner-subtitle{font:.7775cqw/1.231 var(--font-story-sans);color:#fffc;opacity:.8}.vn-stage-continue{pointer-events:none;z-index:35;text-align:center;-webkit-backdrop-filter:blur(12px);color:#fff3e2c4;max-width:40%;font:600 11px/1.3 var(--font-story-sans);letter-spacing:.16em;text-transform:uppercase;opacity:0;transform-origin:50%;--vn-continue-cycle:1.1s;--vn-continue-delay:.9s;background:#080a0e33;border-radius:6px;padding:7px 12px;transition:opacity .3s ease-out;position:absolute;bottom:max(22px,4%);left:50%;transform:translate(-50%)}.vn-stage-continue:after{content:\"\";border-inline:7px solid #0000;border-top:7px solid #f4efe5;margin-left:-7px;position:absolute;top:calc(100% + 2px);left:50%}.vn-stage-continue[data-ready=true]{opacity:1;animation:vn-continue-pulse var(--vn-continue-cycle) ease-in-out var(--vn-continue-delay) infinite;transition-duration:.9s;transition-timing-function:ease-in-out}.vn-stage-continue[data-ready=true]:after{animation:vn-continue-bob var(--vn-continue-cycle) ease-in-out var(--vn-continue-delay) infinite}@keyframes vn-continue-pulse{0%,to{opacity:1;transform:scale(1)translate(-50%)}50%{opacity:.9;color:#fff;transform:scale(1)translate(-50%)}}@keyframes vn-continue-bob{0%,to{transform:translateY(0)}50%{transform:translateY(3px)}}.vn-stage-continue-compact{display:none}@container (width<=1000px){.vn-scene-corner-subtitle{display:none}}@container (width<=640px){:is(:is(.vn-player,.vn-editor-stage)[data-stage-layout=classic]:has(.vn-stage-heading) .vn-story-panel--narration[data-mode=standard][data-position=top],:is(.vn-player,.vn-editor-stage)[data-stage-layout=classic]:has(.vn-stage-heading) .vn-story-panel--line:not([data-mode=bubble])[data-position=top]){top:max(10.52%,28px)}.vn-stage-heading{letter-spacing:.06em;max-width:calc(100% - 120px);top:12px}.vn-scene-corner{max-width:30%;padding-left:8px}.vn-scene-corner-label{display:none}.vn-scene-corner-title{white-space:nowrap;text-overflow:ellipsis;overflow:hidden}.vn-stage-continue-full{display:none}.vn-stage-continue-compact{display:inline}.vn-stage-continue{max-width:30%}}:is(.vn-player,.vn-editor-stage)[data-stage-layout=corners] .vn-scene-corner{top:max(12px,1.675cqw);bottom:auto}:is(.vn-player,.vn-editor-stage)[data-stage-layout=corners] .vn-toolbar{top:1.4cqw;bottom:auto}:is(.vn-player,.vn-editor-stage)[data-stage-layout=corners] .vn-stage-heading{max-width:28%;top:auto;bottom:max(16px,1.255cqw);left:max(12px,1.435cqw)}:is(.vn-player,.vn-editor-stage)[data-stage-layout=corners] .vn-stage-progress{top:auto;bottom:max(14px,1.155cqw);right:max(12px,1.335cqw)}@container (width<=640px){:is(.vn-player,.vn-editor-stage)[data-stage-layout=corners] .vn-stage-heading{bottom:12px}:is(.vn-player,.vn-editor-stage)[data-stage-layout=corners] .vn-story-panel--narration[data-mode=standard][data-position=top]{top:max(10.52%,44px)}:is(.vn-player,.vn-editor-stage)[data-stage-layout=corners] .vn-story-panel--line:not([data-mode=bubble])[data-position=top]{top:max(8.18%,44px)}}@media (prefers-reduced-motion:reduce){.vn-stage-progress-arc,.vn-stage-progress-gem,.vn-stage-continue,.vn-stage-continue[data-ready=true],.vn-stage-continue[data-ready=true]:after{transition:none;animation:none}}.vn-scene-opening{pointer-events:none;z-index:25;place-items:center;display:grid;position:absolute;inset:0}.vn-scene-opening-blur,.vn-scene-opening-shade{position:absolute;inset:0}.vn-scene-opening-blur{-webkit-backdrop-filter:blur(.35885cqw);transition:backdrop-filter var(--vn-scene-enter) ease-in-out}.vn-scene-opening-shade{opacity:1;transition:opacity var(--vn-scene-enter) ease-in-out var(--vn-scene-shade-delay);background:#0000004d}.vn-scene-opening-copy{text-align:center;color:#fff;opacity:1;filter:blur();width:100%;max-width:38cqw;max-height:80%;transition:opacity var(--vn-scene-text-enter) ease-in-out var(--vn-scene-text-delay), transform var(--vn-scene-text-enter) ease-in-out var(--vn-scene-text-delay), filter var(--vn-scene-text-enter) ease-in-out var(--vn-scene-text-delay);justify-items:center;margin-top:-5cqh;display:grid;position:relative;overflow-y:auto;transform:translateY(0)}.vn-scene-opening-label{font:600 max(10px, .7177cqw)/1.25 var(--font-story-sans);letter-spacing:.34em;text-transform:uppercase;color:#eec68b;opacity:.8;margin-bottom:2.25cqw;font-weight:600}.vn-scene-opening-title{overflow-wrap:anywhere;width:100%;font:max(28px, 5.0239cqw)/.95238 var(--vn-scene-title-font,var(--font-serif));padding-bottom:.14em}.vn-scene-opening-subtitle{font:max(14px, .95694cqw)/1.1875 var(--font-story-sans);color:#fff9;margin-top:1.9139cqw}.vn-scene-opening:is([data-shown=false],.vn-scene-opening-leave-to) .vn-scene-opening-blur{-webkit-backdrop-filter:blur()}.vn-scene-opening:is([data-shown=false],.vn-scene-opening-leave-to) .vn-scene-opening-shade{opacity:0}.vn-scene-opening:is([data-shown=false],.vn-scene-opening-leave-to) .vn-scene-opening-copy{opacity:0;filter:blur(1.5px);transform:translateY(3px)}.vn-scene-opening[data-shown=false]>*,.vn-scene-opening.vn-scene-opening-leave-active>*{transition-duration:var(--vn-scene-exit);transition-delay:0s}.vn-scene-opening[data-instant=true]>*{transition:none}.vn-scene-corner-enter-active{transition:opacity .7s ease-in-out}.vn-scene-corner-leave-active{transition:opacity .3s ease-out}.vn-scene-corner-enter-from,.vn-scene-corner-leave-to{opacity:0}.vn-question{z-index:35;-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px);background:#0006;place-items:center;padding:4cqw;animation:.5s ease-in-out both vn-question-shade-in;display:grid;position:absolute;inset:0;overflow-y:auto}@keyframes vn-question-shade-in{0%{background-color:#0000}to{background-color:#0009}}.vn-question[data-static=true]{animation:none}.vn-question-prompt,.vn-question-answer{animation:vn-question-rise var(--vn-choice-in,.4s) ease-out calc(var(--vn-choice-in-delay,.2s) + var(--vn-choice-in-step,.1s) * var(--i,0)) both}@keyframes vn-question-rise{0%{opacity:0;transform:translateY(1.2cqw)}}.vn-question[data-static=true] .vn-question-prompt,.vn-question[data-static=true] .vn-question-answer{animation:none}.vn-question-leave-active,.vn-question[data-leaving=true]{pointer-events:none;animation:vn-question-shade-out var(--vn-choice-fade,.25s) ease-in-out var(--vn-choice-hold,.15s) both}.vn-question-leave-active .vn-question-prompt,.vn-question-leave-active .vn-question-answer:not([data-chosen=true]),.vn-question[data-leaving=true] .vn-question-prompt,.vn-question[data-leaving=true] .vn-question-answer:not([data-chosen=true]){animation:vn-question-content-out var(--vn-choice-others,.2s) ease-in-out both}.vn-question-leave-active .vn-question-answer[data-chosen=true],.vn-question[data-leaving=true] .vn-question-answer[data-chosen=true]{animation:vn-answer-grow calc(var(--vn-choice-hold,.15s) + var(--vn-choice-fade,.25s)) ease-out both, vn-question-content-out var(--vn-choice-fade,.25s) ease-in var(--vn-choice-hold,.15s) both}@keyframes vn-question-shade-out{0%{-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px);background-color:#0009}to{-webkit-backdrop-filter:blur();backdrop-filter:blur();background-color:#0000}}@keyframes vn-question-content-out{to{opacity:0}}@keyframes vn-answer-grow{to{transform:scale(1.08)}}@media (prefers-reduced-motion:reduce){.vn-question,.vn-question *,.vn-question-leave-active,.vn-question-leave-active *{animation:none}}.vn-question-content{justify-items:center;row-gap:4cqw;width:100%;margin:auto;display:grid;transform:translateY(-2cqh)}.vn-question-prompt{color:#fff3e2;text-align:center;max-width:85%;font:max(18px, 2.8708cqw)/1.2 var(--font-serif);text-shadow:0 2px 8px #000000b3;overflow-wrap:anywhere}.vn-question-answers{gap:max(10px,1.4354cqw);width:min(80cqw,max(240px,21.5311cqw));display:grid}.vn-question-answer{color:#fff3e2cc;min-height:max(40px,4.3062cqw);font:max(18px, 1.4746cqw)/1.2 var(--font-serif);white-space:normal;overflow-wrap:anywhere;text-align:center;background:linear-gradient(#49576acc,#2f3a4acc);border:max(1px,.1196cqw) solid #7e91a980;border-radius:max(5px,.7177cqw);justify-content:center;padding:max(8px,.8373cqw) max(12px,1.1962cqw);transition:background .18s,border-color .18s,color .18s,box-shadow .18s;box-shadow:0 4px 12px #0003,inset 0 1px #ffffff0f}@media (hover:hover){.vn-question-answer:hover{color:#fff3e2;background:linear-gradient(#6b7787e6,#404d60e6);border-color:#eee3d0b3}}.vn-question-answer:focus-visible{outline-offset:3px;outline:2px solid #eec68b}.vn-question-answer:active{color:#eec68b;background:linear-gradient(#8c8b86f2,#444f60f2);border-color:#c7ae87}.vn-question-answer.vn-answer-secondary{color:#fff3e2a6;background:linear-gradient(#1a202ad9,#0d1118d9);border-color:#7e91a980;box-shadow:0 4px 12px #0003,inset 0 1px #ffffff0f}@media (hover:hover){.vn-question-answer.vn-answer-secondary:hover{color:#fff3e2e6;background:linear-gradient(#28313fe6,#151b25e6);border-color:#eee3d0b3}}.vn-question-answer.vn-answer-secondary:active{color:#eec68b;background:linear-gradient(#343a42f2,#151b25f2);border-color:#c7ae87}@media (prefers-reduced-motion:reduce){.vn-scene-opening>*,.vn-scene-corner-enter-active,.vn-scene-corner-leave-active,.vn-question-answer{transition:none}}:is(.vn-player,.vn-editor-stage)[data-text-style=default]{--vn-scene-title-font:var(--font-story-sans)}.vn-title-screen{z-index:50;color:#fff;text-align:center;background:radial-gradient(at 50% 30%,#1b2938,#080a0d 75%);place-items:safe center;padding:max(20px,3cqw);display:grid;position:absolute;inset:0;overflow-y:auto}.vn-title-art,.vn-title-treatment{pointer-events:none;width:100%;height:100%;position:absolute;inset:0}.vn-title-art{object-fit:cover;filter:blur(6px);opacity:.6}.vn-title-treatment{background:linear-gradient(#080a0d4d,#080a0dcc)}.vn-title-content{justify-items:center;gap:max(18px,1.9139cqw);width:100%;max-width:70cqw;margin:auto;padding-block:1cqw;display:grid;position:relative}.vn-title-episode{font:600 max(12px, 1cqw)/1.3 var(--font-story-sans);letter-spacing:.3em;text-transform:uppercase;color:#eec68bcc}.vn-title-heading{max-width:100%;font:max(32px, 5.0239cqw)/1.08 var(--vn-scene-title-font,var(--font-serif));color:#ffffffe6;overflow-wrap:anywhere;font-weight:400}.vn-title-summary{max-width:54cqw;font:max(16px, 1.0766cqw)/1.6 var(--font-story-sans);color:#fff9}.vn-title-actions{flex-wrap:wrap;justify-content:center;gap:max(10px,.7177cqw);margin-top:.6cqw;display:flex}.vn-title-actions .vn-question-answer{min-width:max(100px,7.177cqw);min-height:max(36px,2.3923cqw);font:max(16px, 1.0766cqw)/1.2 var(--vn-scene-title-font,var(--font-serif));border-width:1px;border-radius:max(5px,.3589cqw);padding:max(8px,.4785cqw) max(20px,1.4354cqw)}.vn-title-languages{font-family:var(--font-story-sans);border:1px solid #7e91a940;border-radius:max(5px,.3589cqw);flex-wrap:wrap;justify-content:center;gap:0;display:flex;overflow:hidden}.vn-title-languages button{box-shadow:none;border-radius:0}.vn-title-languages .is-active{color:#fff;background-color:#7e91a966}.vn-title-warnings{text-align:left;max-width:54cqw;font:12px/1.5 var(--font-sans);color:var(--ui-text-muted)}@container (width<=640px){.vn-title-screen{place-items:start center}.vn-title-content,.vn-title-summary,.vn-title-warnings{max-width:100%}}.vn-end-screen{z-index:30;color:#fff;text-align:center;background:radial-gradient(at 50% 40%,#1b2938d1,#080a0df0 75%);place-items:safe center;padding:max(20px,3cqw);animation:.7s ease-out both vn-end-fade;display:grid;position:absolute;inset:0;overflow-y:auto}.vn-end-content{justify-items:center;gap:max(16px,1.6cqw);width:100%;max-width:60cqw;margin:auto;display:grid}.vn-end-heading{font:max(40px, 6cqw)/1.05 var(--vn-scene-title-font,var(--font-serif));letter-spacing:.02em;color:#ffffffeb;font-weight:400;animation:.8s ease-out .2s both vn-end-rise}.vn-end-rule{background:linear-gradient(90deg,#0000,#eec68b,#0000);width:max(48px,5cqw);height:1px;animation:.8s ease-out .35s both vn-end-rise;display:block}.vn-end-flags{width:min(30rem,100%);font:12px/1.5 var(--font-sans);text-align:left;color:#ffffff8c;background:#ffffff08;border:1px solid #7e91a938;border-radius:6px;margin-top:.6cqw;padding:8px 12px;animation:.8s ease-out .75s both vn-end-rise}.vn-end-flags summary{cursor:pointer;opacity:.8;letter-spacing:.12em;text-transform:uppercase}.vn-end-flags summary:hover{opacity:1}.vn-end-flags[open] summary{margin-bottom:8px}.vn-end-flags h3{color:#ffffffb3;margin:10px 0 2px;font-weight:600}.vn-end-flags h3+p{color:#fff6;margin-bottom:6px;font-size:11px}.vn-end-exit{font-family:var(--font-mono);color:#fffc;gap:16px;display:flex}.vn-end-exit span:first-child{color:#ffffff80}.vn-end-flags dl{max-height:10rem;font-family:var(--font-mono);grid-template-columns:auto 1fr;gap:2px 16px;display:grid;overflow:auto}.vn-end-flags dd{color:#ffffffd9}@keyframes vn-end-fade{0%{opacity:0}}@keyframes vn-end-rise{0%{opacity:0;transform:translateY(1cqw)}}@media (prefers-reduced-motion:reduce){.vn-end-screen,.vn-end-heading,.vn-end-rule,.vn-end-screen .vn-title-actions,.vn-end-flags{animation:none}}:host{--ui-primary:var(--color-brand-400);--ui-bg:#0e1219;--ui-bg-muted:#121821;--ui-bg-elevated:#151b25;--ui-bg-accented:#1e2633;--ui-border:#232b39;--ui-border-accented:#3b4659;--ui-text-dimmed:#6b7585;--ui-text-muted:#98a2b3;--ui-text-toned:#bcc3cf;--ui-text:#e6e1d6;--ui-text-highlighted:#f4efe5;--ui-text-inverted:#0e1219;--ui-error:#e07a7e;--ui-success:#76c99f;--ui-warning:#e2b86b;--ui-info:#7aa7e0;--lightningcss-light: ;--lightningcss-dark:initial;color-scheme:dark;display:block}.vn-ui-icon{flex:none;width:1.25rem;height:1.25rem}:host{pointer-events:auto}:host([data-gameplay=active]){pointer-events:none}:host([data-gameplay=active]) :is(.vn-story-panel,.vn-toolbar){pointer-events:auto}@property --tw-translate-x{syntax:\"*\";inherits:false;initial-value:0}@property --tw-translate-y{syntax:\"*\";inherits:false;initial-value:0}@property --tw-translate-z{syntax:\"*\";inherits:false;initial-value:0}@property --tw-rotate-x{syntax:\"*\";inherits:false}@property --tw-rotate-y{syntax:\"*\";inherits:false}@property --tw-rotate-z{syntax:\"*\";inherits:false}@property --tw-skew-x{syntax:\"*\";inherits:false}@property --tw-skew-y{syntax:\"*\";inherits:false}@property --tw-border-style{syntax:\"*\";inherits:false;initial-value:solid}@property --tw-leading{syntax:\"*\";inherits:false}@property --tw-font-weight{syntax:\"*\";inherits:false}@property --tw-tracking{syntax:\"*\";inherits:false}@property --tw-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-shadow-color{syntax:\"*\";inherits:false}@property --tw-shadow-alpha{syntax:\"<percentage>\";inherits:false;initial-value:100%}@property --tw-inset-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-inset-shadow-color{syntax:\"*\";inherits:false}@property --tw-inset-shadow-alpha{syntax:\"<percentage>\";inherits:false;initial-value:100%}@property --tw-ring-color{syntax:\"*\";inherits:false}@property --tw-ring-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-inset-ring-color{syntax:\"*\";inherits:false}@property --tw-inset-ring-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-ring-inset{syntax:\"*\";inherits:false}@property --tw-ring-offset-width{syntax:\"<length>\";inherits:false;initial-value:0}@property --tw-ring-offset-color{syntax:\"*\";inherits:false;initial-value:#fff}@property --tw-ring-offset-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-outline-style{syntax:\"*\";inherits:false;initial-value:solid}@property --tw-blur{syntax:\"*\";inherits:false}@property --tw-brightness{syntax:\"*\";inherits:false}@property --tw-contrast{syntax:\"*\";inherits:false}@property --tw-grayscale{syntax:\"*\";inherits:false}@property --tw-hue-rotate{syntax:\"*\";inherits:false}@property --tw-invert{syntax:\"*\";inherits:false}@property --tw-opacity{syntax:\"*\";inherits:false}@property --tw-saturate{syntax:\"*\";inherits:false}@property --tw-sepia{syntax:\"*\";inherits:false}@property --tw-drop-shadow{syntax:\"*\";inherits:false}@property --tw-drop-shadow-color{syntax:\"*\";inherits:false}@property --tw-drop-shadow-alpha{syntax:\"<percentage>\";inherits:false;initial-value:100%}@property --tw-drop-shadow-size{syntax:\"*\";inherits:false}@property --tw-duration{syntax:\"*\";inherits:false}@property --tw-ease{syntax:\"*\";inherits:false}", $j = /* @__PURE__ */ as({
	...qj,
	inheritAttrs: !1,
	styles: [...qj.styles ?? [], Qj]
}, { configureApp(e) {
	e.provide(nC, Xj());
} });
function eM() {
	if (typeof document > "u" || document.getElementById("vns-player-properties")) return;
	let e = Qj.match(/@property\s+--[\w-]+\s*\{[^}]*\}/g);
	if (!e?.length) return;
	let t = document.createElement("style");
	t.id = "vns-player-properties", t.textContent = e.join("\n"), document.head.append(t);
}
function tM(e = "vns-player") {
	eM(), customElements.get(e) || customElements.define(e, $j);
}
//#endregion
export { Zj as PLAYER_CONTRACT, $j as PlayerElement, tM as defineVnsPlayer };
