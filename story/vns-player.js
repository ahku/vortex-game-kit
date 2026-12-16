//#region ../../node_modules/.pnpm/@vue+shared@3.5.43/node_modules/@vue/shared/dist/shared.esm-bundler.js
// @__NO_SIDE_EFFECTS__
function e(e) {
	let t = /* @__PURE__ */ Object.create(null);
	for (let n of e.split(",")) t[n] = 1;
	return (e) => e in t;
}
var t = {}, n = [], r = () => {}, i = () => !1, a = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && (e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), o = (e) => e.startsWith("onUpdate:"), s = Object.assign, c = (e, t) => {
	let n = e.indexOf(t);
	n > -1 && e.splice(n, 1);
}, l = Object.prototype.hasOwnProperty, u = (e, t) => l.call(e, t), d = Array.isArray, f = (e) => x(e) === "[object Map]", p = (e) => x(e) === "[object Set]", m = (e) => x(e) === "[object Date]", h = (e) => typeof e == "function", g = (e) => typeof e == "string", _ = (e) => typeof e == "symbol", v = (e) => typeof e == "object" && !!e, y = (e) => (v(e) || h(e)) && h(e.then) && h(e.catch), b = Object.prototype.toString, x = (e) => b.call(e), S = (e) => x(e).slice(8, -1), C = (e) => x(e) === "[object Object]", w = (e) => g(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, T = /* @__PURE__ */ e(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"), E = (e) => {
	let t = /* @__PURE__ */ Object.create(null);
	return ((n) => t[n] || (t[n] = e(n)));
}, D = /-\w/g, O = E((e) => e.replace(D, (e) => e.slice(1).toUpperCase())), ee = /\B([A-Z])/g, te = E((e) => e.replace(ee, "-$1").toLowerCase()), ne = E((e) => e.charAt(0).toUpperCase() + e.slice(1)), re = E((e) => e ? `on${ne(e)}` : ""), k = (e, t) => !Object.is(e, t), ie = (e, ...t) => {
	for (let n = 0; n < e.length; n++) e[n](...t);
}, ae = (e, t, n, r = !1) => {
	Object.defineProperty(e, t, {
		configurable: !0,
		enumerable: !1,
		writable: r,
		value: n
	});
}, A = (e) => {
	let t = parseFloat(e);
	return isNaN(t) ? e : t;
}, oe = (e) => {
	let t = g(e) ? Number(e) : NaN;
	return isNaN(t) ? e : t;
}, se, ce = () => se ||= typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
function le(e) {
	if (d(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) {
			let r = e[n], i = g(r) ? pe(r) : le(r);
			if (i) for (let e in i) t[e] = i[e];
		}
		return t;
	}
	if (g(e) || v(e)) return e;
}
var ue = /;(?![^(]*\))/g, de = /:([^]+)/, fe = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function pe(e) {
	let t = {};
	return e.replace(fe, (e) => e.startsWith("/*") ? "" : e).split(ue).forEach((e) => {
		if (e) {
			let n = e.split(de);
			n.length > 1 && (t[n[0].trim()] = n[1].trim());
		}
	}), t;
}
function j(e) {
	let t = "";
	if (g(e)) t = e;
	else if (d(e)) for (let n = 0; n < e.length; n++) {
		let r = j(e[n]);
		r && (t += r + " ");
	}
	else if (v(e)) for (let n in e) e[n] && (t += n + " ");
	return t.trim();
}
var me = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", he = /* @__PURE__ */ e(me);
me + "";
function ge(e) {
	return !!e || e === "";
}
function _e(e, t, n) {
	if (e.length !== t.length) return !1;
	let r = !0;
	for (let i = 0; r && i < e.length; i++) r = xe(e[i], t[i], n);
	return r;
}
function ve(e, t, n) {
	if (e.size !== t.size) return !1;
	let r = Array.from(t), i = new Uint8Array(r.length);
	for (let t of e) {
		let e = -1;
		for (let a = 0; a < r.length; a++) if (!i[a] && xe(t, r[a], n)) {
			e = a;
			break;
		}
		if (e < 0) return !1;
		i[e] = 1;
	}
	return !0;
}
function ye(e, t, n) {
	let r = f(e), i = f(t);
	if (r || i || (r = p(e), i = p(t), r || i)) return r && i ? ve(e, t, n) : !1;
	if (Object.keys(e).length !== Object.keys(t).length) return !1;
	for (let r in e) {
		let i = e.hasOwnProperty(r), a = t.hasOwnProperty(r);
		if (i && !a || !i && a || !xe(e[r], t[r], n)) return !1;
	}
	return String(e) === String(t);
}
function be(e, t, n, r) {
	n ||= [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()];
	let [i, a] = n;
	if (i.has(e) || a.has(t)) return i.get(e) === t && a.get(t) === e;
	i.set(e, t), a.set(t, e);
	let o = r(e, t, n);
	return i.delete(e), a.delete(t), o;
}
function xe(e, t, n) {
	if (e === t) return !0;
	let r = m(e), i = m(t);
	return r || i ? r && i ? e.getTime() === t.getTime() : !1 : (r = _(e), i = _(t), r || i ? e === t : (r = d(e), i = d(t), r || i ? r && i ? be(e, t, n, _e) : !1 : (r = v(e), i = v(t), r || i ? !r || !i ? !1 : be(e, t, n, ye) : String(e) === String(t))));
}
var Se = (e) => !!(e && e.__v_isRef === !0), M = (e) => g(e) ? e : e == null ? "" : d(e) || v(e) && (e.toString === b || !h(e.toString)) ? Se(e) ? M(e.value) : JSON.stringify(e, Ce, 2) : String(e), Ce = (e, t) => Se(t) ? Ce(e, t.value) : f(t) ? { [`Map(${t.size})`]: [...t.entries()].reduce((e, [t, n], r) => (e[we(t, r) + " =>"] = n, e), {}) } : p(t) ? { [`Set(${t.size})`]: [...t.values()].map((e) => we(e)) } : _(t) ? we(t) : v(t) && !d(t) && !C(t) ? String(t) : t, we = (e, t = "") => _(e) ? `Symbol(${e.description ?? t})` : e, Te, Ee = class {
	constructor(e = !1) {
		this.detached = e, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !e && Te && (Te.active ? (this.parent = Te, this.index = (Te.scopes || (Te.scopes = [])).push(this) - 1) : (this._active = !1, this._warnOnRun = !1));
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
			let t = Te;
			try {
				return Te = this, e();
			} finally {
				Te = t;
			}
		}
	}
	on() {
		++this._on === 1 && (this.prevScope = Te, Te = this);
	}
	off() {
		if (this._on > 0 && --this._on === 0) {
			if (Te === this) Te = this.prevScope;
			else {
				let e = Te;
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
function De() {
	return Te;
}
var Oe, ke = /* @__PURE__ */ new WeakSet(), Ae = class {
	constructor(e) {
		this.fn = e, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, Te && (Te.active ? Te.effects.push(this) : this.flags &= -2);
	}
	pause() {
		this.flags |= 64;
	}
	resume() {
		this.flags & 64 && (this.flags &= -65, ke.has(this) && (ke.delete(this), this.trigger()));
	}
	notify() {
		this.flags & 2 && !(this.flags & 32) || this.flags & 8 || Pe(this);
	}
	run() {
		if (!(this.flags & 1)) return this.fn();
		this.flags |= 2, qe(this), Le(this);
		let e = Oe, t = Ue;
		Oe = this, Ue = !0;
		try {
			return this.fn();
		} finally {
			Re(this), Oe = e, Ue = t, this.flags &= -3;
		}
	}
	stop() {
		if (this.flags & 1) {
			for (let e = this.deps; e; e = e.nextDep) Ve(e);
			this.deps = this.depsTail = void 0, qe(this), this.onStop && this.onStop(), this.flags &= -2;
		}
	}
	trigger() {
		this.flags & 64 ? ke.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
	}
	runIfDirty() {
		ze(this) && this.run();
	}
	get dirty() {
		return ze(this);
	}
}, je = 0, Me, Ne;
function Pe(e, t = !1) {
	e.flags |= 8, t ? (e.next = Ne, Ne = e) : (e.next = Me, Me = e);
}
function Fe() {
	je++;
}
function Ie() {
	if (--je > 0) return;
	if (Ne) {
		let e = Ne;
		for (Ne = void 0; e;) {
			let t = e.next;
			e.next = void 0, e.flags &= -9, e = t;
		}
	}
	let e;
	for (; Me;) {
		let t = Me;
		for (Me = void 0; t;) {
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
function Le(e) {
	for (let t = e.deps; t; t = t.nextDep) t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function Re(e) {
	let t, n = e.depsTail, r = n;
	for (; r;) {
		let e = r.prevDep;
		r.version === -1 ? (r === n && (n = e), Ve(r), He(r)) : t = r, r.dep.activeLink = r.prevActiveLink, r.prevActiveLink = void 0, r = e;
	}
	e.deps = t, e.depsTail = n;
}
function ze(e) {
	for (let t = e.deps; t; t = t.nextDep) if (t.dep.version !== t.version || t.dep.computed && (Be(t.dep.computed) || t.dep.version !== t.version)) return !0;
	return !!e._dirty;
}
function Be(e) {
	if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === Je) || (e.globalVersion = Je, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !ze(e)))) return;
	e.flags |= 2;
	let t = e.dep, n = Oe, r = Ue;
	Oe = e, Ue = !0;
	try {
		Le(e);
		let n = e.fn(e._value);
		(t.version === 0 || k(n, e._value)) && (e.flags |= 128, e._value = n, t.version++);
	} catch (e) {
		throw t.version++, e;
	} finally {
		Oe = n, Ue = r, Re(e), e.flags &= -3;
	}
}
function Ve(e, t = !1) {
	let { dep: n, prevSub: r, nextSub: i } = e;
	if (r && (r.nextSub = i, e.prevSub = void 0), i && (i.prevSub = r, e.nextSub = void 0), n.subs === e && (n.subs = r, !r && n.computed)) {
		n.computed.flags &= -5;
		for (let e = n.computed.deps; e; e = e.nextDep) Ve(e, !0);
	}
	!t && !--n.sc && n.map && n.map.delete(n.key);
}
function He(e) {
	let { prevDep: t, nextDep: n } = e;
	t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
var Ue = !0, We = [];
function Ge() {
	We.push(Ue), Ue = !1;
}
function Ke() {
	let e = We.pop();
	Ue = e === void 0 || e;
}
function qe(e) {
	let { cleanup: t } = e;
	if (e.cleanup = void 0, t) {
		let e = Oe;
		Oe = void 0;
		try {
			t();
		} finally {
			Oe = e;
		}
	}
}
var Je = 0, Ye = class {
	constructor(e, t) {
		this.sub = e, this.dep = t, this.version = t.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
	}
}, Xe = class {
	constructor(e) {
		this.computed = e, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
	}
	track(e) {
		if (!Oe || !Ue || Oe === this.computed) return;
		let t = this.activeLink;
		if (t === void 0 || t.sub !== Oe) t = this.activeLink = new Ye(Oe, this), Oe.deps ? (t.prevDep = Oe.depsTail, Oe.depsTail.nextDep = t, Oe.depsTail = t) : Oe.deps = Oe.depsTail = t, Ze(t);
		else if (t.version === -1 && (t.version = this.version, t.nextDep)) {
			let e = t.nextDep;
			e.prevDep = t.prevDep, t.prevDep && (t.prevDep.nextDep = e), t.prevDep = Oe.depsTail, t.nextDep = void 0, Oe.depsTail.nextDep = t, Oe.depsTail = t, Oe.deps === t && (Oe.deps = e);
		}
		return t;
	}
	trigger(e) {
		this.version++, Je++, this.notify(e);
	}
	notify(e) {
		Fe();
		try {
			for (let e = this.subs; e; e = e.prevSub) e.sub.notify() && e.sub.dep.notify();
		} finally {
			Ie();
		}
	}
};
function Ze(e) {
	if (e.dep.sc++, e.sub.flags & 4) {
		let t = e.dep.computed;
		if (t && !e.dep.subs) {
			t.flags |= 20;
			for (let e = t.deps; e; e = e.nextDep) Ze(e);
		}
		let n = e.dep.subs;
		n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
	}
}
var Qe = /* @__PURE__ */ new WeakMap(), $e = /* @__PURE__ */ Symbol(""), et = /* @__PURE__ */ Symbol(""), tt = /* @__PURE__ */ Symbol("");
function nt(e, t, n) {
	if (Ue && Oe) {
		let t = Qe.get(e);
		t || Qe.set(e, t = /* @__PURE__ */ new Map());
		let r = t.get(n);
		r || (t.set(n, r = new Xe()), r.map = t, r.key = n), r.track();
	}
}
function rt(e, t, n, r, i, a) {
	let o = Qe.get(e);
	if (!o) {
		Je++;
		return;
	}
	let s = (e) => {
		e && e.trigger();
	};
	if (Fe(), t === "clear") o.forEach(s);
	else {
		let i = d(e), a = i && w(n);
		if (i && n === "length") {
			let e = Number(r);
			o.forEach((t, n) => {
				(n === "length" || n === tt || !_(n) && n >= e) && s(t);
			});
		} else switch ((n !== void 0 || o.has(void 0)) && s(o.get(n)), a && s(o.get(tt)), t) {
			case "add":
				i ? a && s(o.get("length")) : (s(o.get($e)), f(e) && s(o.get(et)));
				break;
			case "delete":
				i || (s(o.get($e)), f(e) && s(o.get(et)));
				break;
			case "set": f(e) && s(o.get($e));
		}
	}
	Ie();
}
function it(e) {
	let t = /* @__PURE__ */ Gt(e);
	return t === e || (nt(t, "iterate", tt), /* @__PURE__ */ Ut(e)) ? t : /* @__PURE__ */ Ht(e) ? /* @__PURE__ */ Vt(e) ? t.map((e) => Jt(qt(e))) : t.map(Jt) : t.map(qt);
}
function at(e) {
	return nt(e = /* @__PURE__ */ Gt(e), "iterate", tt), e;
}
function ot(e, t) {
	return /* @__PURE__ */ Ht(e) ? Jt(/* @__PURE__ */ Vt(e) ? qt(t) : t) : qt(t);
}
var st = {
	__proto__: null,
	[Symbol.iterator]() {
		return ct(this, Symbol.iterator, (e) => ot(this, e));
	},
	concat(...e) {
		return it(this).concat(...e.map((e) => d(e) ? it(e) : e));
	},
	entries() {
		return ct(this, "entries", (e) => (e[1] = ot(this, e[1]), e));
	},
	every(e, t) {
		return ut(this, "every", e, t, void 0, arguments);
	},
	filter(e, t) {
		return ut(this, "filter", e, t, (e) => e.map((e) => ot(this, e)), arguments);
	},
	find(e, t) {
		return ut(this, "find", e, t, (e) => ot(this, e), arguments);
	},
	findIndex(e, t) {
		return ut(this, "findIndex", e, t, void 0, arguments);
	},
	findLast(e, t) {
		return ut(this, "findLast", e, t, (e) => ot(this, e), arguments);
	},
	findLastIndex(e, t) {
		return ut(this, "findLastIndex", e, t, void 0, arguments);
	},
	forEach(e, t) {
		return ut(this, "forEach", e, t, void 0, arguments);
	},
	includes(...e) {
		return ft(this, "includes", e);
	},
	indexOf(...e) {
		return ft(this, "indexOf", e);
	},
	join(e) {
		return it(this).join(e);
	},
	lastIndexOf(...e) {
		return ft(this, "lastIndexOf", e);
	},
	map(e, t) {
		return ut(this, "map", e, t, void 0, arguments);
	},
	pop() {
		return pt(this, "pop");
	},
	push(...e) {
		return pt(this, "push", e);
	},
	reduce(e, ...t) {
		return dt(this, "reduce", e, t);
	},
	reduceRight(e, ...t) {
		return dt(this, "reduceRight", e, t);
	},
	shift() {
		return pt(this, "shift");
	},
	some(e, t) {
		return ut(this, "some", e, t, void 0, arguments);
	},
	splice(...e) {
		return pt(this, "splice", e);
	},
	toReversed() {
		return it(this).toReversed();
	},
	toSorted(e) {
		return it(this).toSorted(e);
	},
	toSpliced(...e) {
		return it(this).toSpliced(...e);
	},
	unshift(...e) {
		return pt(this, "unshift", e);
	},
	values() {
		return ct(this, "values", (e) => ot(this, e));
	}
};
function ct(e, t, n) {
	let r = at(e), i = r[t]();
	return r !== e && !/* @__PURE__ */ Ut(e) && (i._next = i.next, i.next = () => {
		let e = i._next();
		return e.done || (e.value = n(e.value)), e;
	}), i;
}
var lt = Array.prototype;
function ut(e, t, n, r, i, a) {
	let o = at(e), s = o !== e && !/* @__PURE__ */ Ut(e), c = o[t];
	if (c !== lt[t]) {
		let t = c.apply(e, a);
		return s ? qt(t) : t;
	}
	let l = n;
	o !== e && (s ? l = function(t, r) {
		return n.call(this, ot(e, t), r, e);
	} : n.length > 2 && (l = function(t, r) {
		return n.call(this, t, r, e);
	}));
	let u = c.call(o, l, r);
	return s && i ? i(u) : u;
}
function dt(e, t, n, r) {
	let i = at(e), a = i !== e && !/* @__PURE__ */ Ut(e), o = n, s = !1;
	i !== e && (a ? (s = r.length === 0, o = function(t, r, i) {
		return s && (s = !1, t = ot(e, t)), n.call(this, t, ot(e, r), i, e);
	}) : n.length > 3 && (o = function(t, r, i) {
		return n.call(this, t, r, i, e);
	}));
	let c = i[t](o, ...r);
	return s ? ot(e, c) : c;
}
function ft(e, t, n) {
	let r = /* @__PURE__ */ Gt(e);
	nt(r, "iterate", tt);
	let i = r[t](...n);
	return (i === -1 || i === !1) && /* @__PURE__ */ Wt(n[0]) ? (n[0] = /* @__PURE__ */ Gt(n[0]), r[t](...n)) : i;
}
function pt(e, t, n = []) {
	Ge(), Fe();
	let r = (/* @__PURE__ */ Gt(e))[t].apply(e, n);
	return Ie(), Ke(), r;
}
var mt = /* @__PURE__ */ e("__proto__,__v_isRef,__isVue"), ht = new Set(/* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(_));
function gt(e) {
	_(e) || (e = String(e));
	let t = /* @__PURE__ */ Gt(this);
	return nt(t, "has", e), t.hasOwnProperty(e);
}
var _t = class {
	constructor(e = !1, t = !1) {
		this._isReadonly = e, this._isShallow = t;
	}
	get(e, t, n) {
		if (t === "__v_skip") return e.__v_skip;
		let r = this._isReadonly, i = this._isShallow;
		if (t === "__v_isReactive") return !r;
		if (t === "__v_isReadonly") return r;
		if (t === "__v_isShallow") return i;
		if (t === "__v_raw") return n === (r ? i ? Ft : Pt : i ? Nt : Mt).get(e) || Object.getPrototypeOf(e) === Object.getPrototypeOf(n) ? e : void 0;
		let a = d(e);
		if (!r) {
			let e;
			if (a && (e = st[t])) return e;
			if (t === "hasOwnProperty") return gt;
		}
		let o = Reflect.get(e, t, /* @__PURE__ */ Yt(e) ? e : n);
		if ((_(t) ? ht.has(t) : mt(t)) || (r || nt(e, "get", t), i)) return o;
		if (/* @__PURE__ */ Yt(o)) {
			let e = a && w(t) ? o : o.value;
			return r && v(e) ? /* @__PURE__ */ zt(e) : e;
		}
		return v(o) ? r ? /* @__PURE__ */ zt(o) : /* @__PURE__ */ Lt(o) : o;
	}
}, vt = class extends _t {
	constructor(e = !1) {
		super(!1, e);
	}
	set(e, t, n, r) {
		let i = e[t], a = d(e) && w(t);
		if (!this._isShallow) {
			let e = /* @__PURE__ */ Ht(i);
			if (!/* @__PURE__ */ Ut(n) && !/* @__PURE__ */ Ht(n) && (i = /* @__PURE__ */ Gt(i), n = /* @__PURE__ */ Gt(n)), !a && /* @__PURE__ */ Yt(i) && !/* @__PURE__ */ Yt(n)) return e || (i.value = n), !0;
		}
		let o = a ? Number(t) < e.length : u(e, t), s = Reflect.set(e, t, n, /* @__PURE__ */ Yt(e) ? e : r);
		return e === /* @__PURE__ */ Gt(r) && s && (o ? k(n, i) && rt(e, "set", t, n, i) : rt(e, "add", t, n)), s;
	}
	deleteProperty(e, t) {
		let n = u(e, t), r = e[t], i = Reflect.deleteProperty(e, t);
		return i && n && rt(e, "delete", t, void 0, r), i;
	}
	has(e, t) {
		let n = Reflect.has(e, t);
		return (!_(t) || !ht.has(t)) && nt(e, "has", t), n;
	}
	ownKeys(e) {
		return nt(e, "iterate", d(e) ? "length" : $e), Reflect.ownKeys(e);
	}
}, yt = class extends _t {
	constructor(e = !1) {
		super(!0, e);
	}
	set(e, t) {
		return !0;
	}
	deleteProperty(e, t) {
		return !0;
	}
}, bt = /* @__PURE__ */ new vt(), xt = /* @__PURE__ */ new yt(), St = /* @__PURE__ */ new vt(!0), Ct = (e) => e, wt = (e) => Reflect.getPrototypeOf(e);
function Tt(e, t, n) {
	return function(...r) {
		let i = this.__v_raw, a = /* @__PURE__ */ Gt(i), o = f(a), c = e === "entries" || e === Symbol.iterator && o, l = e === "keys" && o, u = i[e](...r), d = n ? Ct : t ? Jt : qt;
		return !t && nt(a, "iterate", l ? et : $e), s(Object.create(u), { next() {
			let { value: e, done: t } = u.next();
			return t ? {
				value: e,
				done: t
			} : {
				value: c ? [d(e[0]), d(e[1])] : d(e),
				done: t
			};
		} });
	};
}
function Et(e) {
	return function(...t) {
		return e === "delete" ? !1 : e === "clear" ? void 0 : this;
	};
}
function Dt(e, t) {
	let n = {
		get(n) {
			let r = this.__v_raw, i = /* @__PURE__ */ Gt(r), a = /* @__PURE__ */ Gt(n);
			e || (k(n, a) && nt(i, "get", n), nt(i, "get", a));
			let { has: o } = wt(i), s = t ? Ct : e ? Jt : qt;
			if (o.call(i, n)) return s(r.get(n));
			if (o.call(i, a)) return s(r.get(a));
			r !== i && r.get(n);
		},
		get size() {
			let t = this.__v_raw;
			return !e && nt(/* @__PURE__ */ Gt(t), "iterate", $e), t.size;
		},
		has(t) {
			let n = this.__v_raw, r = /* @__PURE__ */ Gt(n), i = /* @__PURE__ */ Gt(t);
			return e || (k(t, i) && nt(r, "has", t), nt(r, "has", i)), t === i ? n.has(t) : n.has(t) || n.has(i);
		},
		forEach(n, r) {
			let i = this, a = i.__v_raw, o = /* @__PURE__ */ Gt(a), s = t ? Ct : e ? Jt : qt;
			return !e && nt(o, "iterate", $e), a.forEach((e, t) => n.call(r, s(e), s(t), i));
		}
	};
	return s(n, e ? {
		add: Et("add"),
		set: Et("set"),
		delete: Et("delete"),
		clear: Et("clear")
	} : {
		add(e) {
			let n = /* @__PURE__ */ Gt(this), r = wt(n), i = /* @__PURE__ */ Gt(e), a = !t && !/* @__PURE__ */ Ut(e) && !/* @__PURE__ */ Ht(e) ? i : e;
			return r.has.call(n, a) || k(e, a) && r.has.call(n, e) || k(i, a) && r.has.call(n, i) || (n.add(a), rt(n, "add", a, a)), this;
		},
		set(e, n) {
			!t && !/* @__PURE__ */ Ut(n) && !/* @__PURE__ */ Ht(n) && (n = /* @__PURE__ */ Gt(n));
			let r = /* @__PURE__ */ Gt(this), { has: i, get: a } = wt(r), o = i.call(r, e);
			o ||= (e = /* @__PURE__ */ Gt(e), i.call(r, e));
			let s = a.call(r, e);
			return r.set(e, n), o ? k(n, s) && rt(r, "set", e, n, s) : rt(r, "add", e, n), this;
		},
		delete(e) {
			let t = /* @__PURE__ */ Gt(this), { has: n, get: r } = wt(t), i = n.call(t, e);
			i ||= (e = /* @__PURE__ */ Gt(e), n.call(t, e));
			let a = r ? r.call(t, e) : void 0, o = t.delete(e);
			return i && rt(t, "delete", e, void 0, a), o;
		},
		clear() {
			let e = /* @__PURE__ */ Gt(this), t = e.size !== 0, n = e.clear();
			return t && rt(e, "clear", void 0, void 0, void 0), n;
		}
	}), [
		"keys",
		"values",
		"entries",
		Symbol.iterator
	].forEach((r) => {
		n[r] = Tt(r, e, t);
	}), n;
}
function Ot(e, t) {
	let n = Dt(e, t);
	return (t, r, i) => r === "__v_isReactive" ? !e : r === "__v_isReadonly" ? e : r === "__v_raw" ? t : Reflect.get(u(n, r) && r in t ? n : t, r, i);
}
var kt = { get: /* @__PURE__ */ Ot(!1, !1) }, At = { get: /* @__PURE__ */ Ot(!1, !0) }, jt = { get: /* @__PURE__ */ Ot(!0, !1) }, Mt = /* @__PURE__ */ new WeakMap(), Nt = /* @__PURE__ */ new WeakMap(), Pt = /* @__PURE__ */ new WeakMap(), Ft = /* @__PURE__ */ new WeakMap();
function It(e) {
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
function Lt(e) {
	return /* @__PURE__ */ Ht(e) ? e : Bt(e, !1, bt, kt, Mt);
}
// @__NO_SIDE_EFFECTS__
function Rt(e) {
	return Bt(e, !1, St, At, Nt);
}
// @__NO_SIDE_EFFECTS__
function zt(e) {
	return Bt(e, !0, xt, jt, Pt);
}
function Bt(e, t, n, r, i) {
	if (!v(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e)) return e;
	let a = i.get(e);
	if (a) return a;
	let o = It(S(e));
	if (o === 0) return e;
	let s = new Proxy(e, o === 2 ? r : n);
	return i.set(e, s), s;
}
// @__NO_SIDE_EFFECTS__
function Vt(e) {
	return /* @__PURE__ */ Ht(e) ? /* @__PURE__ */ Vt(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function Ht(e) {
	return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function Ut(e) {
	return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function Wt(e) {
	return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function Gt(e) {
	let t = e && e.__v_raw;
	return t ? /* @__PURE__ */ Gt(t) : e;
}
function Kt(e) {
	return !u(e, "__v_skip") && Object.isExtensible(e) && ae(e, "__v_skip", !0), e;
}
var qt = (e) => v(e) ? /* @__PURE__ */ Lt(e) : e, Jt = (e) => v(e) ? /* @__PURE__ */ zt(e) : e;
// @__NO_SIDE_EFFECTS__
function Yt(e) {
	return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function N(e) {
	return Zt(e, !1);
}
// @__NO_SIDE_EFFECTS__
function Xt(e) {
	return Zt(e, !0);
}
function Zt(e, t) {
	return /* @__PURE__ */ Yt(e) ? e : new Qt(e, t);
}
var Qt = class {
	constructor(e, t) {
		this.dep = new Xe(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = t ? e : /* @__PURE__ */ Gt(e), this._value = t ? e : qt(e), this.__v_isShallow = t;
	}
	get value() {
		return this.dep.track(), this._value;
	}
	set value(e) {
		let t = this._rawValue, n = this.__v_isShallow || /* @__PURE__ */ Ut(e) || /* @__PURE__ */ Ht(e);
		e = n ? e : /* @__PURE__ */ Gt(e), k(e, t) && (this._rawValue = e, this._value = n ? e : qt(e), this.dep.trigger());
	}
};
function P(e) {
	return /* @__PURE__ */ Yt(e) ? e.value : e;
}
var $t = {
	get: (e, t, n) => t === "__v_raw" ? e : P(Reflect.get(e, t, n)),
	set: (e, t, n, r) => {
		let i = e[t];
		return /* @__PURE__ */ Yt(i) && !/* @__PURE__ */ Yt(n) ? (i.value = n, !0) : Reflect.set(e, t, n, r);
	}
};
function en(e) {
	return /* @__PURE__ */ Vt(e) ? e : new Proxy(e, $t);
}
var tn = class {
	constructor(e) {
		this.__v_isRef = !0, this._value = void 0;
		let t = this.dep = new Xe(), { get: n, set: r } = e(t.track.bind(t), t.trigger.bind(t));
		this._get = n, this._set = r;
	}
	get value() {
		return this._value = this._get();
	}
	set value(e) {
		this._set(e);
	}
};
function nn(e) {
	return new tn(e);
}
var rn = class {
	constructor(e, t, n) {
		this.fn = e, this.setter = t, this._value = void 0, this.dep = new Xe(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = Je - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !t, this.isSSR = n;
	}
	notify() {
		if (this.flags |= 16, !(this.flags & 8) && Oe !== this) return Pe(this, !0), !0;
	}
	get value() {
		let e = this.dep.track();
		return Be(this), e && (e.version = this.dep.version), this._value;
	}
	set value(e) {
		this.setter && this.setter(e);
	}
};
// @__NO_SIDE_EFFECTS__
function an(e, t, n = !1) {
	let r, i;
	return h(e) ? r = e : (r = e.get, i = e.set), new rn(r, i, n);
}
var on = {}, sn = /* @__PURE__ */ new WeakMap(), cn = void 0;
function ln(e, t = !1, n = cn) {
	if (n) {
		let t = sn.get(n);
		t || sn.set(n, t = []), t.push(e);
	}
}
function un(e, n, i = t) {
	let { immediate: a, deep: o, once: s, scheduler: l, augmentJob: u, call: f } = i, p = (e) => o ? e : /* @__PURE__ */ Ut(e) || o === !1 || o === 0 ? dn(e, 1) : dn(e), m, g, _, v, y = !1, b = !1;
	if (/* @__PURE__ */ Yt(e) ? (g = () => e.value, y = /* @__PURE__ */ Ut(e)) : /* @__PURE__ */ Vt(e) ? (g = () => p(e), y = !0) : d(e) ? (b = !0, y = e.some((e) => /* @__PURE__ */ Vt(e) || /* @__PURE__ */ Ut(e)), g = () => e.map((e) => {
		if (/* @__PURE__ */ Yt(e)) return e.value;
		if (/* @__PURE__ */ Vt(e)) return p(e);
		if (h(e)) return f ? f(e, 2) : e();
	})) : g = h(e) ? n ? f ? () => f(e, 2) : e : () => {
		if (_) {
			Ge();
			try {
				_();
			} finally {
				Ke();
			}
		}
		let t = cn;
		cn = m;
		try {
			return f ? f(e, 3, [v]) : e(v);
		} finally {
			cn = t;
		}
	} : r, n && o) {
		let e = g, t = o === !0 ? Infinity : o;
		g = () => dn(e(), t);
	}
	let x = De(), S = () => {
		m.stop(), x && x.active && c(x.effects, m);
	};
	if (s && n) {
		let e = n;
		n = (...t) => {
			let n = e(...t);
			return S(), n;
		};
	}
	let C = b ? Array(e.length).fill(on) : on, w = (e) => {
		if (m.flags & 1 && (m.dirty || e)) {
			if (n) {
				let t = m.run();
				if (e || o || y || (b ? t.some((e, t) => k(e, C[t])) : k(t, C))) {
					_ && _();
					let e = cn;
					cn = m;
					try {
						let e = [
							t,
							C === on ? void 0 : b && C[0] === on ? [] : C,
							v
						];
						C = t, f ? f(n, 3, e) : n(...e);
					} finally {
						cn = e;
					}
				}
			} else m.run();
		}
	};
	return u && u(w), m = new Ae(g), m.scheduler = l ? () => l(w, !1) : w, v = (e) => ln(e, !1, m), _ = m.onStop = () => {
		let e = sn.get(m);
		if (e) {
			if (f) f(e, 4);
			else for (let t of e) t();
			sn.delete(m);
		}
	}, n ? a ? w(!0) : C = m.run() : l ? l(w.bind(null, !0), !0) : m.run(), S.pause = m.pause.bind(m), S.resume = m.resume.bind(m), S.stop = S, S;
}
function dn(e, t = Infinity, n) {
	if (t <= 0 || !v(e) || e.__v_skip || (n ||= /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t)) return e;
	if (n.set(e, t), t--, /* @__PURE__ */ Yt(e)) dn(e.value, t, n);
	else if (d(e)) for (let r = 0; r < e.length; r++) dn(e[r], t, n);
	else if (p(e) || f(e)) e.forEach((e) => {
		dn(e, t, n);
	});
	else if (C(e)) {
		for (let r in e) dn(e[r], t, n);
		for (let r of Object.getOwnPropertySymbols(e)) Object.prototype.propertyIsEnumerable.call(e, r) && dn(e[r], t, n);
	}
	return e;
}
//#endregion
//#region ../../node_modules/.pnpm/@vue+runtime-core@3.5.43/node_modules/@vue/runtime-core/dist/runtime-core.esm-bundler.js
function fn(e, t, n, r) {
	try {
		return r ? e(...r) : e();
	} catch (e) {
		mn(e, t, n);
	}
}
function pn(e, t, n, r) {
	if (h(e)) {
		let i = fn(e, t, n, r);
		return i && y(i) && i.catch((e) => {
			mn(e, t, n);
		}), i;
	}
	if (d(e)) {
		let i = [];
		for (let a = 0; a < e.length; a++) i.push(pn(e[a], t, n, r));
		return i;
	}
}
function mn(e, n, r, i = !0) {
	let a = n ? n.vnode : null, { errorHandler: o, throwUnhandledErrorInProduction: s } = n && n.appContext.config || t;
	if (n) {
		let t = n.parent, i = n.proxy, a = `https://vuejs.org/error-reference/#runtime-${r}`;
		for (; t;) {
			let n = t.ec;
			if (n) {
				for (let t = 0; t < n.length; t++) if (n[t](e, i, a) === !1) return;
			}
			t = t.parent;
		}
		if (o) {
			Ge(), fn(o, null, 10, [
				e,
				i,
				a
			]), Ke();
			return;
		}
	}
	hn(e, r, a, i, s);
}
function hn(e, t, n, r = !0, i = !1) {
	if (i) throw e;
	console.error(e);
}
var gn = [], _n = -1, vn = [], yn = null, bn = 0, xn = /* @__PURE__ */ Promise.resolve(), Sn = null;
function Cn(e) {
	let t = Sn || xn;
	return e ? t.then(this ? e.bind(this) : e) : t;
}
function wn(e) {
	let t = _n + 1, n = gn.length;
	for (; t < n;) {
		let r = t + n >>> 1, i = gn[r], a = An(i);
		a < e || a === e && i.flags & 2 ? t = r + 1 : n = r;
	}
	return t;
}
function Tn(e) {
	if (!(e.flags & 1)) {
		let t = An(e), n = gn[gn.length - 1];
		!n || !(e.flags & 2) && t >= An(n) ? gn.push(e) : gn.splice(wn(t), 0, e), e.flags |= 1, En();
	}
}
function En() {
	Sn ||= xn.then(jn);
}
function Dn(e) {
	if (!d(e)) yn && e.id === -1 ? yn.splice(bn + 1, 0, e) : e.flags & 1 || (vn.push(e), e.flags |= 1);
	else for (let t = 0; t < e.length; t++) vn.push(e[t]);
	En();
}
function On(e, t, n = _n + 1) {
	for (; n < gn.length; n++) {
		let t = gn[n];
		if (t && t.flags & 2) {
			if (e && t.id !== e.uid) continue;
			gn.splice(n, 1), n--, t.flags & 4 && (t.flags &= -2), t(), t.flags & 4 || (t.flags &= -2);
		}
	}
}
function kn(e) {
	if (vn.length) {
		let e = [...new Set(vn)].sort((e, t) => An(e) - An(t));
		if (vn.length = 0, yn) {
			for (let t = 0; t < e.length; t++) yn.push(e[t]);
			return;
		}
		for (yn = e, bn = 0; bn < yn.length; bn++) {
			let e = yn[bn];
			e.flags & 4 && (e.flags &= -2), e.flags & 8 || e(), e.flags &= -2;
		}
		yn = null, bn = 0;
	}
}
var An = (e) => e.id == null ? e.flags & 2 ? -1 : Infinity : e.id;
function jn(e) {
	try {
		for (_n = 0; _n < gn.length; _n++) {
			let e = gn[_n];
			e && !(e.flags & 8) && (e.flags & 4 && (e.flags &= -2), fn(e, e.i, e.i ? 15 : 14), e.flags & 4 || (e.flags &= -2));
		}
	} finally {
		for (; _n < gn.length; _n++) {
			let e = gn[_n];
			e && (e.flags &= -2);
		}
		_n = -1, gn.length = 0, kn(e), Sn = null, (gn.length || vn.length) && jn(e);
	}
}
var Mn = null, Nn = null;
function Pn(e) {
	let t = Mn;
	return Mn = e, Nn = e && e.type.__scopeId || null, t;
}
function Fn(e, t = Mn, n) {
	if (!t || e._n) return e;
	let r = (...n) => {
		r._d && ma(-1);
		let i = Pn(t), a = ua.length, o;
		try {
			o = e(...n);
		} finally {
			for (let e = ua.length; e > a; e--) fa();
			Pn(i), r._d && ma(1);
		}
		return o;
	};
	return r._n = !0, r._c = !0, r._d = !0, r;
}
function In(e, t, n, r) {
	let i = e.dirs, a = t && t.dirs;
	for (let o = 0; o < i.length; o++) {
		let s = i[o];
		a && (s.oldValue = a[o].value);
		let c = s.dir[r];
		c && (Ge(), pn(c, n, 8, [
			e.el,
			s,
			e,
			t
		]), Ke());
	}
}
function Ln(e, t) {
	if (Ma) {
		let n = Ma.provides, r = Ma.parent && Ma.parent.provides;
		r === n && (n = Ma.provides = Object.create(r)), n[e] = t;
	}
}
function Rn(e, t, n = !1) {
	let r = Na();
	if (r || hi) {
		let i = hi ? hi._context.provides : r ? r.parent == null || r.ce ? r.vnode.appContext && r.vnode.appContext.provides : r.parent.provides : void 0;
		if (i && e in i) return i[e];
		if (arguments.length > 1) return n && h(t) ? t.call(r && r.proxy) : t;
	}
}
var zn = /* @__PURE__ */ Symbol.for("v-scx"), Bn = () => Rn(zn);
function Vn(e, t) {
	return Un(e, null, { flush: "sync" });
}
function Hn(e, t, n) {
	return Un(e, t, n);
}
function Un(e, n, i = t) {
	let { immediate: a, deep: o, flush: c, once: l } = i, u = s({}, i), d = n && a || !n && c !== "post", f;
	if (za) {
		if (c === "sync") {
			let e = Bn();
			f = e.__watcherHandles ||= [];
		} else if (!d) {
			let e = () => {};
			return e.stop = r, e.resume = r, e.pause = r, e;
		}
	}
	let p = Ma;
	u.call = (e, t, n) => pn(e, p, t, n);
	let m = !1;
	c === "post" ? u.scheduler = (e) => {
		qi(e, p && p.suspense);
	} : c !== "sync" && (m = !0, u.scheduler = (e, t) => {
		t ? e() : Tn(e);
	}), u.augmentJob = (e) => {
		n && (e.flags |= 4), m && (e.flags |= 2, p && (e.id = p.uid, e.i = p));
	};
	let h = un(e, n, u);
	return za && (f ? f.push(h) : d && h()), h;
}
function Wn(e, t, n) {
	let r = this.proxy, i = g(e) ? e.includes(".") ? Gn(r, e) : () => r[e] : e.bind(r, r), a;
	h(t) ? a = t : (a = t.handler, n = t);
	let o = Ia(this), s = Un(i, a.bind(r), n);
	return o(), s;
}
function Gn(e, t) {
	let n = t.split(".");
	return () => {
		let t = e;
		for (let e = 0; e < n.length && t; e++) t = t[n[e]];
		return t;
	};
}
var Kn = /* @__PURE__ */ Symbol("_vte"), qn = (e) => e.__isTeleport, Jn = /* @__PURE__ */ Symbol("_leaveCb"), Yn = /* @__PURE__ */ Symbol("_enterCb");
function Xn() {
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
var Zn = [Function, Array], Qn = {
	mode: String,
	appear: Boolean,
	persisted: Boolean,
	onBeforeEnter: Zn,
	onEnter: Zn,
	onAfterEnter: Zn,
	onEnterCancelled: Zn,
	onBeforeLeave: Zn,
	onLeave: Zn,
	onAfterLeave: Zn,
	onLeaveCancelled: Zn,
	onBeforeAppear: Zn,
	onAppear: Zn,
	onAfterAppear: Zn,
	onAppearCancelled: Zn
}, $n = (e) => {
	let t = e.subTree;
	return t.component ? $n(t.component) : t;
}, er = {
	name: "BaseTransition",
	props: Qn,
	setup(e, { slots: t }) {
		let n = Na(), r = Xn();
		return () => {
			let i = t.default && cr(t.default(), !0), a = i && i.length ? tr(i) : n.subTree ? B() : void 0;
			if (!a) return;
			let o = /* @__PURE__ */ Gt(e), { mode: s } = o;
			if (r.isLeaving) return ar(a);
			let c = or(a);
			if (!c) return ar(a);
			let l = ir(c, o, r, n, (e) => l = e);
			c.type !== ca && sr(c, l);
			let u = n.subTree && or(n.subTree);
			if (u && u.type !== ca && !_a(u, c) && $n(n).type !== ca) {
				let e = ir(u, o, r, n);
				if (sr(u, e), s === "out-in" && c.type !== ca) return r.isLeaving = !0, e.afterLeave = () => {
					r.isLeaving = !1, n.job.flags & 8 || n.update(), delete e.afterLeave, u = void 0;
				}, ar(a);
				s === "in-out" && c.type !== ca ? e.delayLeave = (e, t, n) => {
					let i = rr(r, u);
					i[String(u.key)] = u, e[Jn] = () => {
						t(), e[Jn] = void 0, delete l.delayedLeave, u = void 0;
					}, l.delayedLeave = () => {
						n(), delete l.delayedLeave, u = void 0;
					};
				} : u = void 0;
			} else u &&= void 0;
			return a;
		};
	}
};
function tr(e) {
	let t = e[0];
	if (e.length > 1) {
		for (let n of e) if (n.type !== ca) {
			t = n;
			break;
		}
	}
	return t;
}
var nr = er;
function rr(e, t) {
	let { leavingVNodes: n } = e, r = n.get(t.type);
	return r || (r = /* @__PURE__ */ Object.create(null), n.set(t.type, r)), r;
}
function ir(e, t, n, r, i) {
	let { appear: a, mode: o, persisted: s = !1, onBeforeEnter: c, onEnter: l, onAfterEnter: u, onEnterCancelled: f, onBeforeLeave: p, onLeave: m, onAfterLeave: h, onLeaveCancelled: g, onBeforeAppear: _, onAppear: v, onAfterAppear: y, onAppearCancelled: b } = t, x = String(e.key), S = rr(n, e), C = (e, t) => {
		e && pn(e, r, 9, t);
	}, w = (e, t) => {
		let n = t[1];
		C(e, t), d(e) ? e.every((e) => e.length <= 1) && n() : e.length <= 1 && n();
	}, T = {
		mode: o,
		persisted: s,
		beforeEnter(t) {
			let r = c;
			if (!n.isMounted) {
				if (a) r = _ || c;
				else return;
			}
			t[Jn] && t[Jn](!0);
			let i = S[x];
			i && _a(e, i) && i.el[Jn] && i.el[Jn](), C(r, [t]);
		},
		enter(t) {
			if (S[x] === e) return;
			let r = l, i = u, o = f;
			if (!n.isMounted) {
				if (a) r = v || l, i = y || u, o = b || f;
				else return;
			}
			let s = !1;
			t[Yn] = (e) => {
				s || (s = !0, C(e ? o : i, [t]), T.delayedLeave && T.delayedLeave(), t[Yn] = void 0);
			};
			let c = t[Yn].bind(null, !1);
			r ? w(r, [t, c]) : c();
		},
		leave(t, r) {
			let i = String(e.key);
			if (t[Yn] && t[Yn](!0), n.isUnmounting) return r();
			C(p, [t]);
			let a = !1;
			t[Jn] = (n) => {
				a || (a = !0, r(), C(n ? g : h, [t]), t[Jn] = void 0, S[i] === e && delete S[i]);
			};
			let o = t[Jn].bind(null, !1);
			S[i] = e, m ? w(m, [t, o]) : o();
		},
		clone(e) {
			let a = ir(e, t, n, r, i);
			return i && i(a), a;
		}
	};
	return T;
}
function ar(e) {
	if (_r(e)) return e = Sa(e), e.children = null, e;
}
function or(e) {
	if (!_r(e)) return qn(e.type) && e.children ? tr(e.children) : e;
	if (e.component) return e.component.subTree;
	let { shapeFlag: t, children: n } = e;
	if (n) {
		if (t & 16) return n[0];
		if (t & 32 && h(n.default)) return n.default();
	}
}
function sr(e, t) {
	if (e.shapeFlag & 6 && e.component) {
		e.transition = t;
		let n = e.component.subTree;
		sr(qn(n.type) && or(n) || n, t);
	} else e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
function cr(e, t = !1, n) {
	let r = [], i = 0;
	for (let a = 0; a < e.length; a++) {
		let o = e[a], s = n == null ? o.key : String(n) + String(o.key == null ? a : o.key);
		o.type === oa ? (o.patchFlag & 128 && i++, r = r.concat(cr(o.children, t, s))) : (t || o.type !== ca) && r.push(s == null ? o : Sa(o, { key: s }));
	}
	if (i > 1) for (let e = 0; e < r.length; e++) r[e].patchFlag = -2;
	return r;
}
// @__NO_SIDE_EFFECTS__
function lr(e, t) {
	return h(e) ? /* @__PURE__ */ s({ name: e.name }, t, { setup: e }) : e;
}
function ur(e) {
	e.ids = [
		e.ids[0] + e.ids[2]++ + "-",
		0,
		0
	];
}
function dr(e) {
	let n = Na(), r = /* @__PURE__ */ Xt(null);
	if (n) {
		let i = n.refs === t ? n.refs = {} : n.refs;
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
function mr(e, n, r, a, o = !1) {
	if (d(e)) {
		e.forEach((e, t) => mr(e, n && (d(n) ? n[t] : n), r, a, o));
		return;
	}
	if (gr(a) && !o) {
		a.shapeFlag & 512 && a.type.__asyncResolved && a.component.subTree.component && mr(e, n, r, a.component.subTree);
		return;
	}
	let s = a.shapeFlag & 4 ? Ka(a.component) : a.el, l = o ? null : s, { i: f, r: p } = e, m = n && n.r, _ = f.refs === t ? f.refs = {} : f.refs, v = f.setupState, y = /* @__PURE__ */ Gt(v), b = v === t ? i : (e) => !fr(_, e) && u(y, e), x = (e, t) => !(t && fr(_, t));
	if (m != null && m !== p) {
		if (hr(n), g(m)) _[m] = null, b(m) && (v[m] = null);
		else if (/* @__PURE__ */ Yt(m)) {
			let e = n;
			x(m, e.k) && (m.value = null), e.k && (_[e.k] = null);
		}
	}
	if (h(p)) fn(p, f, 12, [l, _]);
	else {
		let t = g(p), n = /* @__PURE__ */ Yt(p);
		if (t || n) {
			let i = () => {
				if (e.f) {
					let n = t ? b(p) ? v[p] : _[p] : x(p) || !e.k ? p.value : _[e.k];
					if (o) d(n) && c(n, s);
					else if (d(n)) n.includes(s) || n.push(s);
					else if (t) _[p] = [s], b(p) && (v[p] = _[p]);
					else {
						let t = [s];
						x(p, e.k) && (p.value = t), e.k && (_[e.k] = t);
					}
				} else t ? (_[p] = l, b(p) && (v[p] = l)) : n && (x(p, e.k) && (p.value = l), e.k && (_[e.k] = l));
			};
			if (l) {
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
ce().requestIdleCallback, ce().cancelIdleCallback;
var gr = (e) => !!e.type.__asyncLoader, _r = (e) => e.type.__isKeepAlive;
function vr(e, t) {
	br(e, "a", t);
}
function yr(e, t) {
	br(e, "da", t);
}
function br(e, t, n = Ma) {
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
		c(r[t], i);
	}, n);
}
function Sr(e, t, n = Ma, r = !1) {
	if (n) {
		let i = n[e] || (n[e] = []), a = t.__weh ||= (...r) => {
			Ge();
			let i = Ia(n), a = pn(t, n, e, r);
			return i(), Ke(), a;
		};
		return r ? i.unshift(a) : i.push(a), a;
	}
}
var Cr = (e) => (t, n = Ma) => {
	(!za || e === "sp") && Sr(e, (...e) => t(...e), n);
}, wr = Cr("bm"), Tr = Cr("m"), Er = Cr("bu"), Dr = Cr("u"), Or = Cr("bum"), kr = Cr("um"), Ar = Cr("sp"), jr = Cr("rtg"), Mr = Cr("rtc");
function Nr(e, t = Ma) {
	Sr("ec", e, t);
}
var Pr = "components";
function Fr(e, t) {
	return Lr(Pr, e, !0, t) || e;
}
var Ir = /* @__PURE__ */ Symbol.for("v-ndc");
function Lr(e, t, n = !0, r = !1) {
	let i = Mn || Ma;
	if (i) {
		let n = i.type;
		if (e === Pr) {
			let e = qa(n, !1);
			if (e && (e === t || e === O(t) || e === ne(O(t)))) return n;
		}
		let a = Rr(i[e] || n[e], t) || Rr(i.appContext[e], t);
		return !a && r ? n : a;
	}
}
function Rr(e, t) {
	return e && (e[t] || e[O(t)] || e[ne(O(t))]);
}
function zr(e, t, n, r) {
	let i, a = n && n[r], o = d(e);
	if (o || g(e)) {
		let n = o && /* @__PURE__ */ Vt(e), r = !1, s = !1;
		n && (r = !/* @__PURE__ */ Ut(e), s = /* @__PURE__ */ Ht(e), e = at(e)), i = Array(e.length);
		for (let n = 0, o = e.length; n < o; n++) i[n] = t(r ? s ? Jt(qt(e[n])) : qt(e[n]) : e[n], n, void 0, a && a[n]);
	} else if (typeof e == "number") {
		i = Array(e);
		for (let n = 0; n < e; n++) i[n] = t(n + 1, n, void 0, a && a[n]);
	} else if (v(e)) {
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
	if (n ??= {}, Mn.ce || Mn.parent && gr(Mn.parent) && Mn.parent.ce) {
		let e = a != null && n.key == null ? s({}, n, { key: a }) : n, i = Object.keys(e).length > 0;
		return t !== "default" && (e.name = t), F(), L(oa, null, [z("slot", e, r && r())], i ? -2 : 64);
	}
	let o = e[t];
	o && o._c && (o._d = !1);
	let c = ua.length;
	F();
	let l;
	try {
		let i = o && Vr(o(n)), s = n.key || a || i && i.key;
		l = L(oa, { key: (s && !_(s) ? s : `_${t}`) + (!i && r ? "_fb" : "") }, i || (r ? r() : []), i && e._ === 1 ? 64 : -2);
	} catch (e) {
		for (let e = ua.length; e > c; e--) fa();
		throw e;
	} finally {
		o && o._c && (o._d = !0);
	}
	return !i && l.scopeId && (l.slotScopeIds = [l.scopeId + "-s"]), l;
}
function Vr(e) {
	return e.some((e) => !ga(e) || !(e.type === ca || e.type === oa && !Vr(e.children))) ? e : null;
}
var Hr = (e) => e ? Ra(e) ? Ka(e) : Hr(e.parent) : null, Ur = /* @__PURE__ */ s(/* @__PURE__ */ Object.create(null), {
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
		Tn(e.update);
	},
	$nextTick: (e) => e.n ||= Cn.bind(e.proxy),
	$watch: (e) => Wn.bind(e)
}), Wr = (e, n) => e !== t && !e.__isScriptSetup && u(e, n), Gr = {
	get({ _: e }, n) {
		if (n === "__v_skip") return !0;
		let { ctx: r, setupState: i, data: a, props: o, accessCache: s, type: c, appContext: l } = e;
		if (n[0] !== "$") {
			let e = s[n];
			if (e !== void 0) switch (e) {
				case 1: return i[n];
				case 2: return a[n];
				case 4: return r[n];
				case 3: return o[n];
			}
			else if (Wr(i, n)) return s[n] = 1, i[n];
			else if (a !== t && u(a, n)) return s[n] = 2, a[n];
			else if (u(o, n)) return s[n] = 3, o[n];
			else if (r !== t && u(r, n)) return s[n] = 4, r[n];
			else Zr && (s[n] = 0);
		}
		let d = Ur[n], f, p;
		if (d) return n === "$attrs" && nt(e.attrs, "get", ""), d(e);
		if ((f = c.__cssModules) && (f = f[n])) return f;
		if (r !== t && u(r, n)) return s[n] = 4, r[n];
		if (p = l.config.globalProperties, u(p, n)) return p[n];
	},
	set({ _: e }, n, r) {
		let { data: i, setupState: a, ctx: o } = e;
		return Wr(a, n) ? (a[n] = r, !0) : i !== t && u(i, n) ? (i[n] = r, !0) : u(e.props, n) || n[0] === "$" && n.slice(1) in e ? !1 : (o[n] = r, !0);
	},
	has({ _: { data: e, setupState: n, accessCache: r, ctx: i, appContext: a, props: o, type: s } }, c) {
		let l;
		return !!(r[c] || e !== t && c[0] !== "$" && u(e, c) || Wr(n, c) || u(o, c) || u(i, c) || u(Ur, c) || u(a.config.globalProperties, c) || (l = s.__cssModules) && l[c]);
	},
	defineProperty(e, t, n) {
		return n.get == null ? u(n, "value") && this.set(e, t, n.value, null) : e._.accessCache[t] = 0, Reflect.defineProperty(e, t, n);
	}
};
function Kr() {
	return Jr("useSlots").slots;
}
function qr() {
	return Jr("useAttrs").attrs;
}
function Jr(e) {
	let t = Na();
	return t.setupContext ||= Ga(t);
}
function Yr(e) {
	return d(e) ? e.reduce((e, t) => (e[t] = null, e), {}) : e;
}
function Xr(e, t) {
	return !e || !t ? e || t : d(e) && d(t) ? e.concat(t) : s({}, Yr(e), Yr(t));
}
var Zr = !0;
function Qr(e) {
	let t = ni(e), n = e.proxy, i = e.ctx;
	Zr = !1, t.beforeCreate && ei(t.beforeCreate, e, "bc");
	let { data: a, computed: o, methods: s, watch: c, provide: l, inject: u, created: f, beforeMount: p, mounted: m, beforeUpdate: g, updated: _, activated: y, deactivated: b, beforeDestroy: x, beforeUnmount: S, destroyed: C, unmounted: w, render: T, renderTracked: E, renderTriggered: D, errorCaptured: O, serverPrefetch: ee, expose: te, inheritAttrs: ne, components: re, directives: k, filters: ie } = t;
	if (u && $r(u, i, null), s) for (let e in s) {
		let t = s[e];
		h(t) && (i[e] = t.bind(n));
	}
	if (a) {
		let t = a.call(n, n);
		v(t) && (e.data = /* @__PURE__ */ Lt(t));
	}
	if (Zr = !0, o) for (let e in o) {
		let t = o[e], a = V({
			get: h(t) ? t.bind(n, n) : h(t.get) ? t.get.bind(n, n) : r,
			set: !h(t) && h(t.set) ? t.set.bind(n) : r
		});
		Object.defineProperty(i, e, {
			enumerable: !0,
			configurable: !0,
			get: () => a.value,
			set: (e) => a.value = e
		});
	}
	if (c) for (let e in c) ti(c[e], i, n, e);
	if (l) {
		let e = h(l) ? l.call(n) : l;
		Reflect.ownKeys(e).forEach((t) => {
			Ln(t, e[t]);
		});
	}
	f && ei(f, e, "c");
	function ae(e, t) {
		d(t) ? t.forEach((t) => e(t.bind(n))) : t && e(t.bind(n));
	}
	if (ae(wr, p), ae(Tr, m), ae(Er, g), ae(Dr, _), ae(vr, y), ae(yr, b), ae(Nr, O), ae(Mr, E), ae(jr, D), ae(Or, S), ae(kr, w), ae(Ar, ee), d(te)) {
		if (te.length) {
			let t = e.exposed ||= {};
			te.forEach((e) => {
				Object.defineProperty(t, e, {
					get: () => n[e],
					set: (t) => n[e] = t,
					enumerable: !0
				});
			});
		} else e.exposed ||= {};
	}
	T && e.render === r && (e.render = T), ne != null && (e.inheritAttrs = ne), re && (e.components = re), k && (e.directives = k), ee && ur(e);
}
function $r(e, t, n = r) {
	d(e) && (e = si(e));
	for (let n in e) {
		let r = e[n], i;
		i = v(r) ? "default" in r ? Rn(r.from || n, r.default, !0) : Rn(r.from || n) : Rn(r), /* @__PURE__ */ Yt(i) ? Object.defineProperty(t, n, {
			enumerable: !0,
			configurable: !0,
			get: () => i.value,
			set: (e) => i.value = e
		}) : t[n] = i;
	}
}
function ei(e, t, n) {
	pn(d(e) ? e.map((e) => e.bind(t.proxy)) : e.bind(t.proxy), t, n);
}
function ti(e, t, n, r) {
	let i = r.includes(".") ? Gn(n, r) : () => n[r];
	if (g(e)) {
		let n = t[e];
		h(n) && Hn(i, n);
	} else if (h(e)) Hn(i, e.bind(n));
	else if (v(e)) {
		if (d(e)) e.forEach((e) => ti(e, t, n, r));
		else {
			let r = h(e.handler) ? e.handler.bind(n) : t[e.handler];
			h(r) && Hn(i, r, e);
		}
	}
}
function ni(e) {
	let t = e.type, { mixins: n, extends: r } = t, { mixins: i, optionsCache: a, config: { optionMergeStrategies: o } } = e.appContext, s = a.get(t), c;
	return s ? c = s : !i.length && !n && !r ? c = t : (c = {}, i.length && i.forEach((e) => ri(c, e, o, !0)), ri(c, t, o)), v(t) && a.set(t, c), c;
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
		return s(h(e) ? e.call(this, this) : e, h(t) ? t.call(this, this) : t);
	} : t : e;
}
function oi(e, t) {
	return li(si(e), si(t));
}
function si(e) {
	if (d(e)) {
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
	return e ? s(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function ui(e, t) {
	return e ? d(e) && d(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : s(/* @__PURE__ */ Object.create(null), Yr(e), Yr(t ?? {})) : t;
}
function di(e, t) {
	if (!e) return t;
	if (!t) return e;
	let n = s(/* @__PURE__ */ Object.create(null), e);
	for (let r in t) n[r] = ci(e[r], t[r]);
	return n;
}
function fi() {
	return {
		app: null,
		config: {
			isNativeTag: i,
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
		h(n) || (n = s({}, n)), r != null && !v(r) && (r = null);
		let i = fi(), a = /* @__PURE__ */ new WeakSet(), o = [], c = !1, l = i.app = {
			_uid: pi++,
			_component: n,
			_props: r,
			_container: null,
			_context: i,
			_instance: null,
			version: Xa,
			get config() {
				return i.config;
			},
			set config(e) {},
			use(e, ...t) {
				return a.has(e) || (e && h(e.install) ? (a.add(e), e.install(l, ...t)) : h(e) && (a.add(e), e(l, ...t))), l;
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
			mount(a, o, s) {
				if (!c) {
					let u = l._ceVNode || z(n, r);
					return u.appContext = i, s === !0 ? s = "svg" : s === !1 && (s = void 0), o && t ? t(u, a) : e(u, a, s), c = !0, l._container = a, a.__vue_app__ = l, Ka(u.component);
				}
			},
			onUnmount(e) {
				o.push(e);
			},
			unmount() {
				c && (pn(o, l._instance, 16), e(null, l._container), delete l._container.__vue_app__);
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
function gi(e, n, r = t) {
	let i = Na(), a = O(n), o = te(n), s = _i(e, a), c = nn((s, c) => {
		let l, u = t, d;
		return Vn(() => {
			let t = e[a];
			k(l, t) && (l = t, c());
		}), {
			get() {
				return s(), r.get ? r.get(l) : l;
			},
			set(e) {
				let s = r.set ? r.set(e) : e;
				if (!k(s, l) && !(u !== t && k(e, u))) return;
				let f = i.vnode.props, p = !!(f && (n in f || a in f || o in f) && (`onUpdate:${n}` in f || `onUpdate:${a}` in f || `onUpdate:${o}` in f));
				p || (l = e, c()), i.emit(`update:${n}`, s), k(e, u) && (k(e, s) && !k(s, d) || p && u !== t && !k(s, l)) && c(), u = e, d = s;
			}
		};
	});
	return c[Symbol.iterator] = () => {
		let e = 0;
		return { next() {
			return e < 2 ? {
				value: e++ ? s || t : c,
				done: !1
			} : { done: !0 };
		} };
	}, c;
}
var _i = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${O(t)}Modifiers`] || e[`${te(t)}Modifiers`];
function vi(e, n, ...r) {
	if (e.isUnmounted) return;
	let i = e.vnode.props || t, a = r, o = n.startsWith("update:"), s = o && _i(i, n.slice(7));
	s && (s.trim && (a = r.map((e) => g(e) ? e.trim() : e)), s.number && (a = a.map(A)));
	let c, l = i[c = re(n)] || i[c = re(O(n))];
	!l && o && (l = i[c = re(te(n))]), l && pn(l, e, 6, a);
	let u = i[c + "Once"];
	if (u) {
		if (!e.emitted) e.emitted = {};
		else if (e.emitted[c]) return;
		e.emitted[c] = !0, pn(u, e, 6, a);
	}
}
var yi = /* @__PURE__ */ new WeakMap();
function bi(e, t, n = !1) {
	let r = n ? yi : t.emitsCache, i = r.get(e);
	if (i !== void 0) return i;
	let a = e.emits, o = {}, c = !1;
	if (!h(e)) {
		let r = (e) => {
			let n = bi(e, t, !0);
			n && (c = !0, s(o, n));
		};
		!n && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
	}
	return !a && !c ? (v(e) && r.set(e, null), null) : (d(a) ? a.forEach((e) => o[e] = null) : s(o, a), v(e) && r.set(e, o), o);
}
function xi(e, t) {
	return !e || !a(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), u(e, t[0].toLowerCase() + t.slice(1)) || u(e, te(t)) || u(e, t));
}
function Si(e) {
	let { type: t, vnode: n, proxy: r, withProxy: i, propsOptions: [a], slots: s, attrs: c, emit: l, render: u, renderCache: d, props: f, data: p, setupState: m, ctx: h, inheritAttrs: g } = e, _ = Pn(e), v, y;
	try {
		if (n.shapeFlag & 4) {
			let e = i || r, t = e;
			v = wa(u.call(t, e, d, f, m, p, h)), y = c;
		} else {
			let e = t;
			v = wa(e.length > 1 ? e(f, {
				attrs: c,
				slots: s,
				emit: l
			}) : e(f, null)), y = t.props ? c : Ci(c);
		}
	} catch (t) {
		ua.length = 0, mn(t, e, 1), v = z(ca);
	}
	let b = v;
	if (y && g !== !1) {
		let e = Object.keys(y), { shapeFlag: t } = b;
		e.length && t & 7 && (a && e.some(o) && (y = wi(y, a)), b = Sa(b, y, !1, !0));
	}
	return n.dirs && (b = Sa(b, null, !1, !0), b.dirs = b.dirs ? b.dirs.concat(n.dirs) : n.dirs), n.transition && sr(qn(b.type) && or(b) || b, n.transition), v = b, Pn(_), v;
}
var Ci = (e) => {
	let t;
	for (let n in e) (n === "class" || n === "style" || a(n)) && ((t ||= {})[n] = e[n]);
	return t;
}, wi = (e, t) => {
	let n = {};
	for (let r in e) (!o(r) || !(r.slice(9) in t)) && (n[r] = e[r]);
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
	return n === "style" && v(r) && v(i) ? !xe(r, i) : r !== i;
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
	e.props = n ? r ? i : /* @__PURE__ */ Rt(i) : e.type.props ? i : a, e.attrs = a;
}
function Ni(e, t, n, r) {
	let { props: i, attrs: a, vnode: { patchFlag: o } } = e, s = /* @__PURE__ */ Gt(i), [c] = e.propsOptions, l = !1;
	if ((r || o > 0) && !(o & 16)) {
		if (o & 8) {
			let n = e.vnode.dynamicProps;
			for (let r = 0; r < n.length; r++) {
				let o = n[r];
				if (xi(e.emitsOptions, o)) continue;
				let d = t[o];
				if (c) {
					if (u(a, o)) d !== a[o] && (a[o] = d, l = !0);
					else {
						let t = O(o);
						i[t] = Fi(c, s, t, d, e, !1);
					}
				} else d !== a[o] && (a[o] = d, l = !0);
			}
		}
	} else {
		Pi(e, t, i, a) && (l = !0);
		let r;
		for (let a in s) (!t || !u(t, a) && ((r = te(a)) === a || !u(t, r))) && (c ? n && (n[a] !== void 0 || n[r] !== void 0) && (i[a] = Fi(c, s, a, void 0, e, !0)) : delete i[a]);
		if (a !== s) for (let e in a) (!t || !u(t, e)) && (delete a[e], l = !0);
	}
	l && rt(e.attrs, "set", "");
}
function Pi(e, n, r, i) {
	let [a, o] = e.propsOptions, s = !1, c;
	if (n) for (let t in n) {
		if (T(t)) continue;
		let l = n[t], d;
		a && u(a, d = O(t)) ? !o || !o.includes(d) ? r[d] = l : (c ||= {})[d] = l : xi(e.emitsOptions, t) || (!(t in i) || l !== i[t]) && (i[t] = l, s = !0);
	}
	if (o) {
		let n = /* @__PURE__ */ Gt(r), i = c || t;
		for (let t = 0; t < o.length; t++) {
			let s = o[t];
			r[s] = Fi(a, n, s, i[s], e, !u(i, s));
		}
	}
	return s;
}
function Fi(e, t, n, r, i, a) {
	let o = e[n];
	if (o != null) {
		let e = u(o, "default");
		if (e && r === void 0) {
			let e = o.default;
			if (o.type !== Function && !o.skipFactory && h(e)) {
				let { propsDefaults: a } = i;
				if (n in a) r = a[n];
				else {
					let o = Ia(i);
					r = a[n] = e.call(null, t), o();
				}
			} else r = e;
			i.ce && i.ce._setProp(n, r);
		}
		o[0] && (a && !e ? r = !1 : o[1] && (r === "" || r === te(n)) && (r = !0));
	}
	return r;
}
var Ii = /* @__PURE__ */ new WeakMap();
function Li(e, r, i = !1) {
	let a = i ? Ii : r.propsCache, o = a.get(e);
	if (o) return o;
	let c = e.props, l = {}, f = [], p = !1;
	if (!h(e)) {
		let t = (e) => {
			p = !0;
			let [t, n] = Li(e, r, !0);
			s(l, t), n && f.push(...n);
		};
		!i && r.mixins.length && r.mixins.forEach(t), e.extends && t(e.extends), e.mixins && e.mixins.forEach(t);
	}
	if (!c && !p) return v(e) && a.set(e, n), n;
	if (d(c)) for (let e = 0; e < c.length; e++) {
		let n = O(c[e]);
		Ri(n) && (l[n] = t);
	}
	else if (c) for (let e in c) {
		let t = O(e);
		if (Ri(t)) {
			let n = c[e], r = l[t] = d(n) || h(n) ? { type: n } : s({}, n), i = r.type, a = !1, o = !0;
			if (d(i)) for (let e = 0; e < i.length; ++e) {
				let t = i[e], n = h(t) && t.name;
				if (n === "Boolean") {
					a = !0;
					break;
				}
				n === "String" && (o = !1);
			}
			else a = h(i) && i.name === "Boolean";
			r[0] = a, r[1] = o, (a || u(r, "default")) && f.push(t);
		}
	}
	let m = [l, f];
	return v(e) && a.set(e, m), m;
}
function Ri(e) {
	return e[0] !== "$" && !T(e);
}
var zi = (e) => e === "_" || e === "_ctx" || e === "$stable", Bi = (e) => d(e) ? e.map(wa) : [wa(e)], Vi = (e, t, n) => {
	if (t._n) return t;
	let r = Fn((...e) => Bi(t(...e)), n);
	return r._c = !1, r;
}, Hi = (e, t, n) => {
	let r = e._ctx;
	for (let n in e) {
		if (zi(n)) continue;
		let i = e[n];
		if (h(i)) t[n] = Vi(n, i, r);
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
		e ? (Wi(r, t, n), n && ae(r, "_", e, !0)) : Hi(t, r);
	} else t && Ui(e, t);
}, Ki = (e, n, r) => {
	let { vnode: i, slots: a } = e, o = !0, s = t;
	if (i.shapeFlag & 32) {
		let e = n._;
		e ? r && e === 1 ? o = !1 : Wi(a, n, r) : (o = !n.$stable, Hi(n, a)), s = n;
	} else n && (Ui(e, n), s = { default: 1 });
	if (o) for (let e in a) !zi(e) && s[e] == null && delete a[e];
}, qi = aa;
function Ji(e) {
	return Yi(e);
}
function Yi(e, i) {
	let a = ce();
	a.__VUE__ = !0;
	let { insert: o, remove: s, patchProp: c, createElement: l, createText: u, createComment: d, setText: f, setElementText: p, parentNode: m, nextSibling: h, setScopeId: g = r, insertStaticContent: _ } = e, v = (e, t, r, i = null, a = null, o = null, s = void 0, c = null, l = !!t.dynamicChildren) => {
		if (e === t) return;
		e && !_a(e, t) && (i = _e(e), pe(e, a, o, !0), e = null), t.patchFlag === -2 && (l = !1, t.dynamicChildren = null), t.dynamicChildren && e && e.dynamicChildren && e.dynamicChildren.hasOnce && (t.dynamicChildren === n && (t.dynamicChildren = []), t.dynamicChildren.hasOnce = !0);
		let { type: u, ref: d, shapeFlag: f } = t;
		switch (u) {
			case sa:
				y(e, t, r, i);
				break;
			case ca:
				b(e, t, r, i);
				break;
			case la:
				e ?? x(t, r, i, s);
				break;
			case oa:
				re(e, t, r, i, a, o, s, c, l);
				break;
			default: f & 1 ? w(e, t, r, i, a, o, s, c, l) : f & 6 ? k(e, t, r, i, a, o, s, c, l) : (f & 64 || f & 128) && u.process(e, t, r, i, a, o, s, c, l, be);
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
		if (t.type === "svg" ? o = "svg" : t.type === "math" && (o = "mathml"), e == null) E(t, n, r, i, a, o, s, c);
		else {
			let n = e.el && e.el._isVueCE ? e.el : null;
			try {
				n && n._beginPatch(), ee(e, t, i, a, o, s, c);
			} finally {
				n && n._endPatch();
			}
		}
	}, E = (e, t, n, r, i, a, s, u) => {
		let d, f, { props: m, shapeFlag: h, transition: g, dirs: _ } = e;
		if (d = e.el = l(e.type, a, m && m.is, m), h & 8 ? p(d, e.children) : h & 16 && O(e.children, d, null, r, i, Xi(e, a), s, u), _ && In(e, null, r, "created"), D(d, e, e.scopeId, s, r), m) {
			for (let e in m) e !== "value" && !T(e) && c(d, e, null, m[e], a, r);
			"value" in m && c(d, "value", null, m.value, a), (f = m.onVnodeBeforeMount) && Oa(f, r, e);
		}
		_ && In(e, null, r, "beforeMount");
		let v = Qi(i, g);
		v && g.beforeEnter(d), o(d, t, n), ((f = m && m.onVnodeMounted) || v || _) && qi(() => {
			try {
				f && Oa(f, r, e), v && g.enter(d), _ && In(e, null, r, "mounted");
			} finally {}
		}, i);
	}, D = (e, t, n, r, i) => {
		if (n && g(e, n), r) for (let t = 0; t < r.length; t++) g(e, r[t]);
		if (i) {
			let n = i.subTree;
			if (t === n || ia(n.type) && (n.ssContent === t || n.ssFallback === t)) {
				let t = i.vnode;
				D(e, t, t.scopeId, t.slotScopeIds, i.parent);
			}
		}
	}, O = (e, t, n, r, i, a, o, s, c = 0) => {
		for (let l = c; l < e.length; l++) {
			let c = e[l] = s ? Ta(e[l]) : wa(e[l]);
			v(null, c, t, n, r, i, a, o, s);
		}
	}, ee = (e, n, r, i, a, o, s) => {
		let l = n.el = e.el, { patchFlag: u, dynamicChildren: d, dirs: f } = n;
		u |= e.patchFlag & 16;
		let m = e.props || t, h = n.props || t, g;
		if (r && Zi(r, !1), (g = h.onVnodeBeforeUpdate) && Oa(g, r, n, e), f && In(n, e, r, "beforeUpdate"), r && Zi(r, !0), d && (!e.dynamicChildren || e.dynamicChildren.length !== d.length) && (u = 0, s = !1, d = null), (m.innerHTML && h.innerHTML == null || m.textContent && h.textContent == null) && p(l, ""), d ? te(e.dynamicChildren, d, l, r, i, Xi(n, a), o) : s || le(e, n, l, null, r, i, Xi(n, a), o, !1), u > 0) {
			if (u & 16) ne(l, m, h, r, a);
			else if (u & 2 && m.class !== h.class && c(l, "class", null, h.class, a), u & 4 && c(l, "style", m.style, h.style, a), u & 8) {
				let e = n.dynamicProps;
				for (let t = 0; t < e.length; t++) {
					let n = e[t], i = m[n], o = h[n];
					(o !== i || n === "value") && c(l, n, i, o, a, r);
				}
			}
			u & 1 && e.children !== n.children && p(l, n.children);
		} else !s && d == null && ne(l, m, h, r, a);
		((g = h.onVnodeUpdated) || f) && qi(() => {
			g && Oa(g, r, n, e), f && In(n, e, r, "updated");
		}, i);
	}, te = (e, t, n, r, i, a, o) => {
		for (let s = 0; s < t.length; s++) {
			let c = e[s], l = t[s], u = c.el && (c.type === oa || !_a(c, l) || c.shapeFlag & 198) ? m(c.el) : n;
			v(c, l, u, null, r, i, a, o, !0);
		}
	}, ne = (e, n, r, i, a) => {
		if (n !== r) {
			if (n !== t) for (let t in n) !T(t) && !(t in r) && c(e, t, n[t], null, a, i);
			for (let t in r) {
				if (T(t)) continue;
				let o = r[t], s = n[t];
				o !== s && t !== "value" && c(e, t, s, o, a, i);
			}
			"value" in r && c(e, "value", n.value, r.value, a);
		}
	}, re = (e, t, n, r, i, a, s, c, l) => {
		let d = t.el = e ? e.el : u(""), f = t.anchor = e ? e.anchor : u(""), { patchFlag: p, dynamicChildren: m, slotScopeIds: h } = t;
		h && (c = c ? c.concat(h) : h), e == null ? (o(d, n, r), o(f, n, r), O(t.children || [], n, f, i, a, s, c, l)) : p > 0 && p & 64 && m && e.dynamicChildren && e.dynamicChildren.length === m.length ? (te(e.dynamicChildren, m, n, i, a, s, c), (t.key != null || i && t === i.subTree) && $i(e, t, !0)) : le(e, t, n, f, i, a, s, c, l);
	}, k = (e, t, n, r, i, a, o, s, c) => {
		t.slotScopeIds = s, e == null ? t.shapeFlag & 512 ? i.ctx.activate(t, n, r, o, c) : ae(t, n, r, i, a, o, c) : A(e, t, c);
	}, ae = (e, t, n, r, i, a, o) => {
		let s = e.component = ja(e, r, i);
		if (_r(e) && (s.ctx.renderer = be), Ba(s, !1, o), s.asyncDep) {
			if (i && i.registerDep(s, oe, o), !e.el) {
				let r = s.subTree = z(ca);
				b(null, r, t, n), e.placeholder = r.el;
			}
		} else oe(s, e, t, n, i, a, o);
	}, A = (e, t, n) => {
		let r = t.component = e.component;
		if (Ti(e, t, n)) {
			if (r.asyncDep && !r.asyncResolved) {
				t.el = e.el, se(r, t, n);
				return;
			}
			r.next = t, r.update();
		} else t.el = e.el, r.vnode = t;
	}, oe = (e, t, n, r, i, a, o) => {
		let s = () => {
			if (e.isMounted) {
				let { next: t, bu: n, u: r, parent: s, vnode: c } = e;
				{
					let n = ta(e);
					if (n) {
						t && (t.el = c.el, se(e, t, o)), n.asyncDep.then(() => {
							qi(() => {
								e.isUnmounted || l();
							}, i);
						});
						return;
					}
				}
				let u = t, d;
				Zi(e, !1), t ? (t.el = c.el, se(e, t, o)) : t = c, n && ie(n), (d = t.props && t.props.onVnodeBeforeUpdate) && Oa(d, s, t, c), Zi(e, !0);
				let f = Si(e), p = e.subTree;
				e.subTree = f, v(p, f, m(p.el), _e(p), e, i, a), t.el = f.el, u === null && Oi(e, f.el), r && qi(r, i), (d = t.props && t.props.onVnodeUpdated) && qi(() => Oa(d, s, t, c), i);
			} else {
				let o, { el: s, props: c } = t, { bm: l, m: u, parent: d, root: f, type: p } = e, m = gr(t);
				if (Zi(e, !1), l && ie(l), !m && (o = c && c.onVnodeBeforeMount) && Oa(o, d, t), Zi(e, !0), s && Se) {
					let t = () => {
						e.subTree = Si(e), Se(s, e.subTree, e, i, null);
					};
					m && p.__asyncHydrate ? p.__asyncHydrate(s, e, t) : t();
				} else {
					f.ce && f.ce._hasShadowRoot() && f.ce._injectChildStyle(p, e.parent ? e.parent.type : void 0);
					let o = e.subTree = Si(e);
					v(null, o, n, r, e, i, a), t.el = o.el;
				}
				if (u && qi(u, i), !m && (o = c && c.onVnodeMounted)) {
					let e = t;
					qi(() => Oa(o, d, e), i);
				}
				(t.shapeFlag & 256 || d && gr(d.vnode) && d.vnode.shapeFlag & 256) && e.a && qi(e.a, i), e.isMounted = !0, t = n = r = null;
			}
		};
		e.scope.on();
		let c = e.effect = new Ae(s);
		e.scope.off();
		let l = e.update = c.run.bind(c), u = e.job = c.runIfDirty.bind(c);
		u.i = e, u.id = e.uid, c.scheduler = () => Tn(u), Zi(e, !0), l();
	}, se = (e, t, n) => {
		t.component = e;
		let r = e.vnode.props;
		e.vnode = t, e.next = null, Ni(e, t.props, r, n), Ki(e, t.children, n), Ge(), On(e), Ke();
	}, le = (e, t, n, r, i, a, o, s, c = !1) => {
		let l = e && e.children, u = e ? e.shapeFlag : 0, d = t.children, { patchFlag: f, shapeFlag: m } = t;
		if (f > 0) {
			if (f & 128) {
				de(l, d, n, r, i, a, o, s, c);
				return;
			}
			if (f & 256) {
				ue(l, d, n, r, i, a, o, s, c);
				return;
			}
		}
		m & 8 ? (u & 16 && ge(l, i, a), d !== l && p(n, d)) : u & 16 ? m & 16 ? de(l, d, n, r, i, a, o, s, c) : ge(l, i, a, !0) : (u & 8 && p(n, ""), m & 16 && O(d, n, r, i, a, o, s, c));
	}, ue = (e, t, r, i, a, o, s, c, l) => {
		e ||= n, t ||= n;
		let u = e.length, d = t.length, f = Math.min(u, d), p = 0;
		for (; p < f; p++) {
			let n = t[p] = l ? Ta(t[p]) : wa(t[p]);
			v(e[p], n, r, null, a, o, s, c, l);
		}
		u > d ? ge(e, a, o, !0, !1, f) : O(t, r, i, a, o, s, c, l, f);
	}, de = (e, t, r, i, a, o, s, c, l) => {
		let u = 0, d = t.length, f = e.length - 1, p = d - 1;
		for (; u <= f && u <= p;) {
			let n = e[u], i = t[u] = l ? Ta(t[u]) : wa(t[u]);
			if (_a(n, i)) v(n, i, r, null, a, o, s, c, l);
			else break;
			u++;
		}
		for (; u <= f && u <= p;) {
			let n = e[f], i = t[p] = l ? Ta(t[p]) : wa(t[p]);
			if (_a(n, i)) v(n, i, r, null, a, o, s, c, l);
			else break;
			f--, p--;
		}
		if (u > f) {
			if (u <= p) {
				let e = p + 1, n = e < d ? t[e].el : i;
				for (; u <= p;) v(null, t[u] = l ? Ta(t[u]) : wa(t[u]), r, n, a, o, s, c, l), u++;
			}
		} else if (u > p) for (; u <= f;) pe(e[u], a, o, !0), u++;
		else {
			let m = u, h = u, g = /* @__PURE__ */ new Map();
			for (u = h; u <= p; u++) {
				let e = t[u] = l ? Ta(t[u]) : wa(t[u]);
				e.key != null && g.set(e.key, u);
			}
			let _, y = 0, b = p - h + 1, x = !1, S = 0, C = Array(b);
			for (u = 0; u < b; u++) C[u] = 0;
			for (u = m; u <= f; u++) {
				let n = e[u];
				if (y >= b) {
					pe(n, a, o, !0);
					continue;
				}
				let i;
				if (n.key != null) i = g.get(n.key);
				else for (_ = h; _ <= p; _++) if (C[_ - h] === 0 && _a(n, t[_])) {
					i = _;
					break;
				}
				i === void 0 ? pe(n, a, o, !0) : (C[i - h] = u + 1, i >= S ? S = i : x = !0, v(n, t[i], r, null, a, o, s, c, l), y++);
			}
			let w = x ? ea(C) : n;
			for (_ = w.length - 1, u = b - 1; u >= 0; u--) {
				let e = h + u, n = t[e], f = t[e + 1], p = e + 1 < d ? f.el || ra(f) : i;
				C[u] === 0 ? v(null, n, r, p, a, o, s, c, l) : x && (_ < 0 || u !== w[_] ? fe(n, r, p, 2) : _--);
			}
		}
	}, fe = (e, t, n, r, i = null) => {
		let { el: a, type: c, transition: l, children: u, shapeFlag: d } = e;
		if (d & 6) fe(e.component.subTree, t, n, r);
		else if (d & 128) e.suspense.move(t, n, r);
		else if (d & 64) c.move(e, t, n, be);
		else if (c === oa) {
			o(a, t, n);
			for (let e = 0; e < u.length; e++) fe(u[e], t, n, r);
			o(e.anchor, t, n);
		} else if (c === la) S(e, t, n);
		else if (r !== 2 && d & 1 && l) {
			if (r === 0) l.persisted && !a[Jn] ? o(a, t, n) : (l.beforeEnter(a), o(a, t, n), qi(() => l.enter(a), i));
			else {
				let { leave: r, delayLeave: i, afterLeave: c } = l, u = () => {
					e.ctx.isUnmounted ? s(a) : o(a, t, n);
				}, d = () => {
					let e = a._isLeaving || !!a[Jn];
					a._isLeaving && a[Jn](!0), l.persisted && !e ? u() : r(a, () => {
						u(), c && c();
					});
				};
				i ? i(a, u, d) : d();
			}
		} else o(a, t, n);
	}, pe = (e, t, n, r = !1, i = !1) => {
		let { type: a, props: o, ref: s, children: c, dynamicChildren: l, shapeFlag: u, patchFlag: d, dirs: f, cacheIndex: p, memo: m } = e;
		if ((d === -2 || l && l.hasOnce) && (i = !1), s != null && (Ge(), mr(s, null, n, e, !0), Ke()), p != null && (!e.ctx || e.ctx === t) && (t.renderCache[p] = void 0), u & 256) {
			t.ctx.deactivate(e);
			return;
		}
		let h = u & 1 && f, g = !gr(e), _;
		if (g && (_ = o && o.onVnodeBeforeUnmount) && Oa(_, t, e), u & 6) he(e.component, n, r);
		else {
			if (u & 128) {
				e.suspense.unmount(n, r);
				return;
			}
			h && In(e, null, t, "beforeUnmount"), u & 64 ? e.type.remove(e, t, n, be, r) : l && !l.hasOnce && (a !== oa || d > 0 && d & 64) ? ge(l, t, n, !1, !0) : (a === oa && d & 384 || !i && u & 16) && ge(c, t, n), r && j(e);
		}
		let v = m != null && p == null;
		(g && (_ = o && o.onVnodeUnmounted) || h || v) && qi(() => {
			_ && Oa(_, t, e), h && In(e, null, t, "unmounted"), v && (e.el = null);
		}, n);
	}, j = (e) => {
		let { type: t, el: n, anchor: r, transition: i } = e;
		if (t === oa) {
			me(n, r);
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
	}, me = (e, t) => {
		let n;
		for (; e !== t;) n = h(e), s(e), e = n;
		s(t);
	}, he = (e, t, n) => {
		let { bum: r, scope: i, job: a, subTree: o, um: s, m: c, a: l } = e;
		na(c), na(l), r && ie(r), i.stop(), a ? (a.flags |= 8, pe(o, e, t, n)) : e.vnode.el && o && (o.transition = e.vnode.transition, pe(o, e, t, n)), s && qi(s, t), qi(() => {
			e.isUnmounted = !0;
		}, t);
	}, ge = (e, t, n, r = !1, i = !1, a = 0) => {
		for (let o = a; o < e.length; o++) pe(e[o], t, n, r, i);
	}, _e = (e) => {
		if (e.shapeFlag & 6) return _e(e.component.subTree);
		if (e.shapeFlag & 128) return e.suspense.next();
		let t = h(e.anchor || e.el), n = t && t[Kn];
		return n ? h(n) : t;
	}, ve = !1, ye = (e, t, n) => {
		let r;
		e == null ? t._vnode && (pe(t._vnode, null, null, !0), r = t._vnode.component) : v(t._vnode || null, e, t, null, null, null, n), t._vnode = e, ve ||= (ve = !0, On(r), kn(), !1);
	}, be = {
		p: v,
		um: pe,
		m: fe,
		r: j,
		mt: ae,
		mc: O,
		pc: le,
		pbc: te,
		n: _e,
		o: e
	}, xe, Se;
	return i && ([xe, Se] = i(be)), {
		render: ye,
		hydrate: xe,
		createApp: mi(ye, xe)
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
	if (d(r) && d(i)) for (let e = 0; e < r.length; e++) {
		let t = r[e], a = i[e];
		a.shapeFlag & 1 && !a.dynamicChildren && ((a.patchFlag <= 0 || a.patchFlag === 32) && (a = i[e] = Ta(i[e]), a.el = t.el), !n && a.patchFlag !== -2 && $i(t, a)), a.type === sa && (a.patchFlag === -1 && (a = i[e] = Ta(a)), a.el = t.el), a.type === ca && !a.el && (a.el = t.el);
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
	t && t.pendingBranch ? d(e) ? t.effects.push(...e) : t.effects.push(e) : Dn(e);
}
var oa = /* @__PURE__ */ Symbol.for("v-fgt"), sa = /* @__PURE__ */ Symbol.for("v-txt"), ca = /* @__PURE__ */ Symbol.for("v-cmt"), la = /* @__PURE__ */ Symbol.for("v-stc"), ua = [], da = null;
function F(e = !1) {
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
	return e.dynamicChildren = pa > 0 ? da || n : null, fa(), pa > 0 && da && da.push(e), e;
}
function I(e, t, n, r, i, a) {
	return ha(R(e, t, n, r, i, a, !0));
}
function L(e, t, n, r, i) {
	return ha(z(e, t, n, r, i, !0));
}
function ga(e) {
	return e ? e.__v_isVNode === !0 : !1;
}
function _a(e, t) {
	return e.type === t.type && e.key === t.key;
}
var va = ({ key: e }) => e ?? null, ya = ({ ref: e, ref_key: t, ref_for: n }) => (typeof e == "number" && (e = "" + e), e == null ? null : g(e) || /* @__PURE__ */ Yt(e) || h(e) ? {
	i: Mn,
	r: e,
	k: t,
	f: !!n
} : e);
function R(e, t = null, n = null, r = 0, i = null, a = e === oa ? 0 : 1, o = !1, s = !1) {
	let c = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e,
		props: t,
		key: t && va(t),
		ref: t && ya(t),
		scopeId: Nn,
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
		ctx: Mn
	};
	return s ? (Ea(c, n), a & 128 && e.normalize(c)) : n && (c.shapeFlag |= g(n) ? 8 : 16), pa > 0 && !o && da && (c.patchFlag > 0 || a & 6) && c.patchFlag !== 32 && da.push(c), c;
}
var z = ba;
function ba(e, t = null, n = null, r = 0, i = null, a = !1) {
	if ((!e || e === Ir) && (e = ca), ga(e)) {
		let r = Sa(e, t, !0);
		return n && Ea(r, n), pa > 0 && !a && da && (r.shapeFlag & 6 ? da[da.indexOf(e)] = r : da.push(r)), r.patchFlag = -2, r;
	}
	if (Ja(e) && (e = e.__vccOpts), t) {
		t = xa(t);
		let { class: e, style: n } = t;
		e && !g(e) && (t.class = j(e)), v(n) && (/* @__PURE__ */ Wt(n) && !d(n) && (n = s({}, n)), t.style = le(n));
	}
	let o = g(e) ? 1 : ia(e) ? 128 : qn(e) ? 64 : v(e) ? 4 : h(e) ? 2 : 0;
	return R(e, t, n, r, i, o, a, !0);
}
function xa(e) {
	return e ? /* @__PURE__ */ Wt(e) || ji(e) ? s({}, e) : e : null;
}
function Sa(e, t, n = !1, r = !1) {
	let { props: i, ref: a, patchFlag: o, children: s, transition: c } = e, l = t ? Da(i || {}, t) : i, u = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e.type,
		props: l,
		key: l && va(l),
		ref: t && t.ref ? n && a ? d(a) ? a.concat(ya(t)) : [a, ya(t)] : ya(t) : a,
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
		ssContent: e.ssContent && Sa(e.ssContent),
		ssFallback: e.ssFallback && Sa(e.ssFallback),
		placeholder: e.placeholder,
		el: e.el,
		anchor: e.anchor,
		ctx: e.ctx,
		ce: e.ce,
		cacheIndex: e.cacheIndex
	};
	return c && r && sr(u, c.clone(u)), u;
}
function Ca(e = " ", t = 0) {
	return z(sa, null, e, t);
}
function B(e = "", t = !1) {
	return t ? (F(), L(ca, null, e)) : z(ca, null, e);
}
function wa(e) {
	return e == null || typeof e == "boolean" ? z(ca) : d(e) ? z(oa, null, e.slice()) : ga(e) ? Ta(e) : z(sa, null, String(e));
}
function Ta(e) {
	return e.el === null && e.patchFlag !== -1 || e.memo ? e : Sa(e);
}
function Ea(e, t) {
	let n = 0, { shapeFlag: r } = e;
	if (t == null) t = null;
	else if (d(t)) n = 16;
	else if (typeof t == "object") {
		if (r & 65) {
			let n = t.default;
			n && (n._c && (n._d = !1), Ea(e, n()), n._c && (n._d = !0));
			return;
		}
		{
			n = 32;
			let r = t._;
			!r && !ji(t) ? t._ctx = Mn : r === 3 && Mn && (Mn.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
		}
	} else if (h(t)) {
		if (r & 65) {
			Ea(e, { default: t });
			return;
		}
		t = {
			default: t,
			_ctx: Mn
		}, n = 32;
	} else t = String(t), r & 64 ? (n = 16, t = [Ca(t)]) : n = 8;
	e.children = t, e.shapeFlag |= n;
}
function Da(...e) {
	let t = {};
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		for (let e in r) if (e === "class") t.class !== r.class && (t.class = j([t.class, r.class]));
		else if (e === "style") t.style = le([t.style, r.style]);
		else if (a(e)) {
			let n = t[e], i = r[e];
			i && n !== i && !(d(n) && n.includes(i)) ? t[e] = n ? [].concat(n, i) : i : i == null && n == null && !o(e) && (t[e] = i);
		} else e !== "" && (t[e] = r[e]);
	}
	return t;
}
function Oa(e, t, n, r = null) {
	pn(e, t, 7, [n, r]);
}
var ka = fi(), Aa = 0;
function ja(e, n, r) {
	let i = e.type, a = (n ? n.appContext : e.appContext) || ka, o = {
		uid: Aa++,
		vnode: e,
		type: i,
		parent: n,
		appContext: a,
		root: null,
		next: null,
		subTree: null,
		effect: null,
		update: null,
		job: null,
		scope: new Ee(!0),
		render: null,
		proxy: null,
		exposed: null,
		exposeProxy: null,
		withProxy: null,
		provides: n ? n.provides : Object.create(a.provides),
		ids: n ? n.ids : [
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
		propsDefaults: t,
		inheritAttrs: i.inheritAttrs,
		ctx: t,
		data: t,
		props: t,
		attrs: t,
		slots: t,
		refs: t,
		setupState: t,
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
	return o.ctx = { _: o }, o.root = n ? n.root : o, o.emit = vi.bind(null, o), e.ce && e.ce(o), o;
}
var Ma = null, Na = () => Ma || Mn, Pa, Fa;
{
	let e = ce(), t = (t, n) => {
		let r;
		return (r = e[t]) || (r = e[t] = []), r.push(n), (e) => {
			r.length > 1 ? r.forEach((t) => t(e)) : r[0](e);
		};
	};
	Pa = t("__VUE_INSTANCE_SETTERS__", (e) => Ma = e), Fa = t("__VUE_SSR_SETTERS__", (e) => za = e);
}
var Ia = (e) => {
	let t = Ma;
	return Pa(e), e.scope.on(), () => {
		e.scope.off(), Pa(t);
	};
}, La = () => {
	Ma && Ma.scope.off(), Pa(null);
};
function Ra(e) {
	return e.vnode.shapeFlag & 4;
}
var za = !1;
function Ba(e, t = !1, n = !1) {
	t && Fa(t);
	let { props: r, children: i } = e.vnode, a = Ra(e);
	Mi(e, r, a, t), Gi(e, i, n || t);
	let o = a ? Va(e, t) : void 0;
	return t && Fa(!1), o;
}
function Va(e, t) {
	let n = e.type;
	e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, Gr);
	let { setup: r } = n;
	if (r) {
		Ge();
		let n = e.setupContext = r.length > 1 ? Ga(e) : null, i = Ia(e), a = fn(r, e, 0, [e.props, n]), o = y(a);
		if (Ke(), i(), (o || e.sp) && !gr(e) && ur(e), o) {
			if (a.then(La, La), t) return a.then((n) => {
				Fa(!0);
				try {
					Ha(e, n, t);
				} finally {
					Fa(!1);
				}
			}).catch((t) => {
				mn(t, e, 0);
			});
			e.asyncDep = a;
		} else Ha(e, a, t);
	} else Ua(e, t);
}
function Ha(e, t, n) {
	h(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : v(t) && (e.setupState = en(t)), Ua(e, n);
}
function Ua(e, t, n) {
	let i = e.type;
	e.render ||= i.render || r;
	{
		let t = Ia(e);
		Ge();
		try {
			Qr(e);
		} finally {
			Ke(), t();
		}
	}
}
var Wa = { get(e, t) {
	return nt(e, "get", ""), e[t];
} };
function Ga(e) {
	return {
		attrs: new Proxy(e.attrs, Wa),
		slots: e.slots,
		emit: e.emit,
		expose: (t) => {
			e.exposed = t || {};
		}
	};
}
function Ka(e) {
	return e.exposed ? e.exposeProxy ||= new Proxy(en(Kt(e.exposed)), {
		get(t, n) {
			if (n in t) return t[n];
			if (n in Ur) return Ur[n](e);
		},
		has(e, t) {
			return t in e || t in Ur;
		}
	}) : e.proxy;
}
function qa(e, t = !0) {
	return h(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function Ja(e) {
	return h(e) && "__vccOpts" in e;
}
var V = (e, t) => /* @__PURE__ */ an(e, t, za);
function Ya(e, t, n) {
	try {
		ma(-1);
		let r = arguments.length;
		return r === 2 ? v(t) && !d(t) ? ga(t) ? z(e, null, [t]) : z(e, t) : z(e, null, t) : (r > 3 ? n = Array.prototype.slice.call(arguments, 2) : r === 3 && ga(n) && (n = [n]), z(e, t, n));
	} finally {
		ma(1);
	}
}
var Xa = "3.5.43", Za = void 0, Qa = typeof window < "u" && window.trustedTypes;
if (Qa) try {
	Za = /* @__PURE__ */ Qa.createPolicy("vue", { createHTML: (e) => e });
} catch {}
var $a = Za ? (e) => Za.createHTML(e) : (e) => e, eo = "http://www.w3.org/2000/svg", to = "http://www.w3.org/1998/Math/MathML", no = typeof document < "u" ? document : null, ro = no && /* @__PURE__ */ no.createElement("template"), io = {
	insert: (e, t, n) => {
		t.insertBefore(e, n || null);
	},
	remove: (e) => {
		let t = e.parentNode;
		t && t.removeChild(e);
	},
	createElement: (e, t, n, r) => {
		let i = t === "svg" ? no.createElementNS(eo, e) : t === "mathml" ? no.createElementNS(to, e) : n ? no.createElement(e, { is: n }) : no.createElement(e);
		return e === "select" && r && r.multiple != null && i.setAttribute("multiple", r.multiple), i;
	},
	createText: (e) => no.createTextNode(e),
	createComment: (e) => no.createComment(e),
	setText: (e, t) => {
		e.nodeValue = t;
	},
	setElementText: (e, t) => {
		e.textContent = t;
	},
	parentNode: (e) => e.parentNode,
	nextSibling: (e) => e.nextSibling,
	querySelector: (e) => no.querySelector(e),
	setScopeId(e, t) {
		e.setAttribute(t, "");
	},
	insertStaticContent(e, t, n, r, i, a) {
		let o = n ? n.previousSibling : t.lastChild;
		if (i && (i === a || i.nextSibling)) for (; t.insertBefore(i.cloneNode(!0), n), i !== a && (i = i.nextSibling););
		else {
			ro.innerHTML = $a(r === "svg" ? `<svg>${e}</svg>` : r === "mathml" ? `<math>${e}</math>` : e);
			let i = ro.content;
			if (r === "svg" || r === "mathml") {
				let e = i.firstChild;
				for (; e.firstChild;) i.appendChild(e.firstChild);
				i.removeChild(e);
			}
			t.insertBefore(i, n);
		}
		return [o ? o.nextSibling : t.firstChild, n ? n.previousSibling : t.lastChild];
	}
}, ao = "transition", oo = "animation", so = /* @__PURE__ */ Symbol("_vtc"), co = {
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
}, lo = /* @__PURE__ */ s({}, Qn, co), uo = /* @__PURE__ */ ((e) => (e.displayName = "Transition", e.props = lo, e))((e, { slots: t }) => Ya(nr, mo(e), t)), fo = (e, t = []) => {
	d(e) ? e.forEach((e) => e(...t)) : e && e(...t);
}, po = (e) => e ? d(e) ? e.some((e) => e.length > 1) : e.length > 1 : !1;
function mo(e) {
	let t = {};
	for (let n in e) n in co || (t[n] = e[n]);
	if (e.css === !1) return t;
	let { name: n = "v", type: r, duration: i, enterFromClass: a = `${n}-enter-from`, enterActiveClass: o = `${n}-enter-active`, enterToClass: c = `${n}-enter-to`, appearFromClass: l = a, appearActiveClass: u = o, appearToClass: d = c, leaveFromClass: f = `${n}-leave-from`, leaveActiveClass: p = `${n}-leave-active`, leaveToClass: m = `${n}-leave-to` } = e, h = ho(i), g = h && h[0], _ = h && h[1], { onBeforeEnter: v, onEnter: y, onEnterCancelled: b, onLeave: x, onLeaveCancelled: S, onBeforeAppear: C = v, onAppear: w = y, onAppearCancelled: T = b } = t, E = (e, t, n, r) => {
		e._enterCancelled = r, vo(e, t ? d : c), vo(e, t ? u : o), n && n();
	}, D = (e, t) => {
		e._isLeaving = !1, vo(e, f), vo(e, m), vo(e, p), t && t();
	}, O = (e) => (t, n) => {
		let i = e ? w : y, o = () => E(t, e, n);
		fo(i, [t, o]), yo(() => {
			vo(t, e ? l : a), _o(t, e ? d : c), po(i) || xo(t, r, g, o);
		});
	};
	return s(t, {
		onBeforeEnter(e) {
			fo(v, [e]), _o(e, a), _o(e, o);
		},
		onBeforeAppear(e) {
			fo(C, [e]), _o(e, l), _o(e, u);
		},
		onEnter: O(!1),
		onAppear: O(!0),
		onLeave(e, t) {
			e._isLeaving = !0;
			let n = () => D(e, t);
			_o(e, f), e._enterCancelled ? (_o(e, p), To(e)) : (To(e), _o(e, p)), yo(() => {
				e._isLeaving && (vo(e, f), _o(e, m), po(x) || xo(e, r, _, n));
			}), fo(x, [e, n]);
		},
		onEnterCancelled(e) {
			E(e, !1, void 0, !0), fo(b, [e]);
		},
		onAppearCancelled(e) {
			E(e, !0, void 0, !0), fo(T, [e]);
		},
		onLeaveCancelled(e) {
			D(e), fo(S, [e]);
		}
	});
}
function ho(e) {
	if (e == null) return null;
	if (v(e)) return [go(e.enter), go(e.leave)];
	{
		let t = go(e);
		return [t, t];
	}
}
function go(e) {
	return oe(e);
}
function _o(e, t) {
	t.split(/\s+/).forEach((t) => t && e.classList.add(t)), (e[so] || (e[so] = /* @__PURE__ */ new Set())).add(t);
}
function vo(e, t) {
	t.split(/\s+/).forEach((t) => t && e.classList.remove(t));
	let n = e[so];
	n && (n.delete(t), n.size || (e[so] = void 0));
}
function yo(e) {
	requestAnimationFrame(() => {
		requestAnimationFrame(e);
	});
}
var bo = 0;
function xo(e, t, n, r) {
	let i = e._endId = ++bo, a = () => {
		i === e._endId && r();
	};
	if (n != null) return setTimeout(a, n);
	let { type: o, timeout: s, propCount: c } = So(e, t);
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
function So(e, t) {
	let n = window.getComputedStyle(e), r = (e) => (n[e] || "").split(", "), i = r(`${ao}Delay`), a = r(`${ao}Duration`), o = Co(i, a), s = r(`${oo}Delay`), c = r(`${oo}Duration`), l = Co(s, c), u = null, d = 0, f = 0;
	t === ao ? o > 0 && (u = ao, d = o, f = a.length) : t === oo ? l > 0 && (u = oo, d = l, f = c.length) : (d = Math.max(o, l), u = d > 0 ? o > l ? ao : oo : null, f = u ? u === ao ? a.length : c.length : 0);
	let p = u === ao && /\b(?:transform|all)(?:,|$)/.test(r(`${ao}Property`).toString());
	return {
		type: u,
		timeout: d,
		propCount: f,
		hasTransform: p
	};
}
function Co(e, t) {
	for (; e.length < t.length;) e = e.concat(e);
	return Math.max(...t.map((t, n) => wo(t) + wo(e[n])));
}
function wo(e) {
	return e === "auto" ? 0 : Number(e.slice(0, -1).replace(",", ".")) * 1e3;
}
function To(e) {
	return (e ? e.ownerDocument : document).body.offsetHeight;
}
function Eo(e, t, n) {
	let r = e[so];
	r && (t = (t ? [t, ...r] : [...r]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
var Do = /* @__PURE__ */ Symbol("_vod"), Oo = /* @__PURE__ */ Symbol("_vsh"), ko = /* @__PURE__ */ Symbol(""), Ao = /(?:^|;)\s*display\s*:/;
function jo(e, t, n) {
	let r = e.style, i = g(n), a = !1;
	if (n && !i) {
		if (t) {
			if (g(t)) for (let e of t.split(";")) {
				let t = e.slice(0, e.indexOf(":")).trim();
				n[t] ?? No(r, t, "");
			}
			else for (let e in t) n[e] ?? No(r, e, "");
		}
		for (let i in n) {
			i === "display" && (a = !0);
			let o = n[i];
			o == null ? No(r, i, "") : Lo(e, i, !g(t) && t ? t[i] : void 0, o) || No(r, i, o);
		}
	} else if (i) {
		if (t !== n) {
			let e = r[ko];
			e && (n += ";" + e), r.cssText = n, a = Ao.test(n);
		}
	} else t && e.removeAttribute("style");
	Do in e && (e[Do] = a ? r.display : "", e[Oo] && (r.display = "none"));
}
var Mo = /\s*!important$/;
function No(e, t, n) {
	if (d(n)) n.forEach((n) => No(e, t, n));
	else if (n ??= "", t.startsWith("--")) Mo.test(n) ? e.setProperty(t, n.replace(Mo, ""), "important") : e.setProperty(t, n);
	else {
		let r = Io(e, t);
		Mo.test(n) ? e.setProperty(te(r), n.replace(Mo, ""), "important") : e[r] = n;
	}
}
var Po = [
	"Webkit",
	"Moz",
	"ms"
], Fo = {};
function Io(e, t) {
	let n = Fo[t];
	if (n) return n;
	let r = O(t);
	if (r !== "filter" && r in e) return Fo[t] = r;
	r = ne(r);
	for (let n = 0; n < Po.length; n++) {
		let i = Po[n] + r;
		if (i in e) return Fo[t] = i;
	}
	return t;
}
function Lo(e, t, n, r) {
	return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && g(r) && n === r;
}
var Ro = "http://www.w3.org/1999/xlink";
function zo(e, t, n, r, i, a = he(t)) {
	r && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(Ro, t.slice(6, t.length)) : e.setAttributeNS(Ro, t, n) : n == null || a && !ge(n) ? e.removeAttribute(t) : e.setAttribute(t, a ? "" : _(n) ? String(n) : n);
}
function Bo(e, t, n, r, i) {
	if (t === "innerHTML" || t === "textContent") {
		n != null && (e[t] = t === "innerHTML" ? $a(n) : n);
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
		r === "boolean" ? n = ge(n) : n == null && r === "string" ? (n = "", o = !0) : r === "number" && (n = 0, o = !0);
	}
	try {
		e[t] = n;
	} catch {}
	o && e.removeAttribute(i || t);
}
function Vo(e, t, n, r) {
	e.addEventListener(t, n, r);
}
function Ho(e, t, n, r) {
	e.removeEventListener(t, n, r);
}
var Uo = /* @__PURE__ */ Symbol("_vei");
function Wo(e, t, n, r, i = null) {
	let a = e[Uo] || (e[Uo] = {}), o = a[t];
	if (r && o) o.value = r;
	else {
		let [n, s] = qo(t);
		r ? Vo(e, n, a[t] = Zo(r, i), s) : o && (Ho(e, n, o, s), a[t] = void 0);
	}
}
var Go = /(Once|Passive|Capture)$/, Ko = /^on:?(?:Once|Passive|Capture)$/;
function qo(e) {
	let t, n;
	for (; (n = e.match(Go)) && !Ko.test(e);) t ||= {}, e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
	return [e[2] === ":" ? e.slice(3) : te(e.slice(2)), t];
}
var Jo = 0, Yo = /* @__PURE__ */ Promise.resolve(), Xo = () => Jo ||= (Yo.then(() => Jo = 0), Date.now());
function Zo(e, t) {
	let n = (e) => {
		if (!e._vts) e._vts = Date.now();
		else if (e._vts <= n.attached) return;
		let r = n.value;
		if (d(r)) {
			let n = e.stopImmediatePropagation;
			e.stopImmediatePropagation = () => {
				n.call(e), e._stopped = !0;
			};
			let i = r.slice(), a = [e];
			for (let n = 0; n < i.length && !e._stopped; n++) {
				let e = i[n];
				e && pn(e, t, 5, a);
			}
		} else pn(r, t, 5, [e]);
	};
	return n.value = e, n.attached = Xo(), n;
}
var Qo = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, $o = (e, t, n, r, i, s) => {
	let c = i === "svg";
	t === "class" ? Eo(e, r, c) : t === "style" ? jo(e, n, r) : a(t) ? o(t) || Wo(e, t, n, r, s) : (t[0] === "." ? (t = t.slice(1), 1) : t[0] === "^" ? (t = t.slice(1), 0) : es(e, t, r, c)) ? (Bo(e, t, r), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && zo(e, t, r, c, s, t !== "value")) : e._isVueCE && (ts(e, t) || e._def.__asyncLoader && (/[A-Z]/.test(t) || !g(r))) ? Bo(e, O(t), r, s, t) : (t === "true-value" ? e._trueValue = r : t === "false-value" && (e._falseValue = r), zo(e, t, r, c));
};
function es(e, t, n, r) {
	if (r) return !!(t === "innerHTML" || t === "textContent" || t in e && Qo(t) && h(n));
	if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA") return !1;
	if (t === "width" || t === "height") {
		let t = e.tagName;
		if (t === "IMG" || t === "VIDEO" || t === "CANVAS" || t === "SOURCE") return !1;
	}
	return Qo(t) && g(n) ? !1 : t in e;
}
function ts(e, t) {
	let n = e._def.props;
	if (!n) return !1;
	let r = O(t);
	return Array.isArray(n) ? n.some((e) => O(e) === r) : Object.keys(n).some((e) => O(e) === r);
}
var ns = {};
// @__NO_SIDE_EFFECTS__
function rs(e, t, n) {
	let r = /* @__PURE__ */ lr(e, t);
	C(r) && (r = s({}, r, t));
	class i extends as {
		constructor(e) {
			super(r, e, n);
		}
	}
	return i.def = r, i;
}
var is = typeof HTMLElement < "u" ? HTMLElement : class {}, as = class e extends is {
	constructor(e, t = {}, n = Cs) {
		super(), this._def = e, this._props = t, this._createApp = n, this._isVueCE = !0, this._instance = null, this._app = null, this._nonce = this._def.nonce, this._connected = !1, this._resolved = !1, this._patching = !1, this._dirty = !1, this._numberProps = null, this._styleChildren = /* @__PURE__ */ new WeakSet(), this._styleAnchors = /* @__PURE__ */ new WeakMap(), this._ob = null, this.shadowRoot && n !== Cs ? this._root = this.shadowRoot : e.shadowRoot === !1 ? this._root = this : (this.attachShadow(s({}, e.shadowRootOptions, { mode: "open" })), this._root = this.shadowRoot);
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
		this._connected = !1, Cn(() => {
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
			if (n && !d(n)) for (let e in n) {
				let t = n[e];
				(t === Number || t && t.type === Number) && (e in this._props && (this._props[e] = oe(this._props[e])), (i ||= /* @__PURE__ */ Object.create(null))[O(e)] = !0);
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
		if (t) for (let e in t) u(this, e) || Object.defineProperty(this, e, { get: () => P(t[e]) });
	}
	_resolveProps(e) {
		let { props: t } = e, n = d(t) ? t : Object.keys(t || {});
		for (let e of Object.keys(this)) e[0] !== "_" && n.includes(e) && this._setProp(e, this[e]);
		for (let e of n.map(O)) Object.defineProperty(this, e, {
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
		let t = this.hasAttribute(e), n = t ? this.getAttribute(e) : ns, r = O(e);
		t && this._numberProps && this._numberProps[r] && (n = oe(n)), this._setProp(r, n, !1, !0);
	}
	_getProp(e) {
		return this._props[e];
	}
	_setProp(e, t, n = !0, r = !1) {
		if (t !== this._props[e] && (this._dirty = !0, t === ns ? delete this._props[e] : (this._props[e] = t, e === "key" && this._app && (this._app._ceVNode.key = t)), r && this._instance && this._update(), n)) {
			let n = this._ob;
			n && (this._processMutations(n.takeRecords()), n.disconnect()), t === !0 ? this.setAttribute(te(e), "") : typeof t == "string" || typeof t == "number" ? this.setAttribute(te(e), t + "") : t || this.removeAttribute(te(e)), n && n.observe(this, { attributes: !0 });
		}
	}
	_update() {
		let e = this._createVNode();
		this._app && (e.appContext = this._app._context), Ss(e, this._root);
	}
	_createVNode() {
		let e = {};
		this.shadowRoot || (e.onVnodeMounted = e.onVnodeUpdated = this._renderSlots.bind(this));
		let t = z(this._def, s(e, this._props));
		return this._instance || (t.ce = (e) => {
			this._instance = e, e.ce = this, e.isCE = !0;
			let t = (e, t) => {
				this.dispatchEvent(new CustomEvent(e, C(t[0]) ? s({ detail: t }, t[0]) : { detail: t }));
			};
			e.emit = (e, ...n) => {
				t(e, n), te(e) !== e && t(te(e), n);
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
}, os = /* @__PURE__ */ new WeakMap(), ss = /* @__PURE__ */ new WeakMap(), cs = /* @__PURE__ */ Symbol("_moveCb"), ls = /* @__PURE__ */ Symbol("_enterCb"), us = /* @__PURE__ */ ((e) => (delete e.props.mode, e))({
	name: "TransitionGroup",
	props: /* @__PURE__ */ s({}, lo, {
		tag: String,
		moveClass: String
	}),
	setup(e, { slots: t }) {
		let n = Na(), r = Xn(), i, a;
		return Dr(() => {
			if (!i.length) return;
			let t = e.moveClass || `${e.name || "v"}-move`;
			if (!hs(i[0].el, n.vnode.el, t)) {
				i = [];
				return;
			}
			i.forEach(ds), i.forEach(fs);
			let r = i.filter(ps);
			To(n.vnode.el), r.forEach((e) => {
				let n = e.el, r = n.style;
				_o(n, t), r.transform = r.webkitTransform = r.transitionDuration = "";
				let i = n[cs] = (e) => {
					e && e.target !== n || (!e || e.propertyName.endsWith("transform")) && (n.removeEventListener("transitionend", i), n[cs] = null, vo(n, t));
				};
				n.addEventListener("transitionend", i);
			}), i = [];
		}), () => {
			let o = /* @__PURE__ */ Gt(e), s = mo(o), c = o.tag || oa;
			if (i = [], a) for (let e = 0; e < a.length; e++) {
				let t = a[e];
				t.el && t.el instanceof Element && !t.el[Oo] && (i.push(t), sr(t, ir(t, s, r, n)), os.set(t, ms(t.el)));
			}
			a = t.default ? cr(t.default()) : [];
			for (let e = 0; e < a.length; e++) {
				let t = a[e];
				t.key != null && sr(t, ir(t, s, r, n));
			}
			return z(c, null, a);
		};
	}
});
function ds(e) {
	let t = e.el;
	t[cs] && t[cs](), t[ls] && t[ls]();
}
function fs(e) {
	ss.set(e, ms(e.el));
}
function ps(e) {
	let t = os.get(e), n = ss.get(e), r = t.left - n.left, i = t.top - n.top;
	if (r || i) {
		let t = e.el, n = t.style, a = t.getBoundingClientRect(), o = 1, s = 1;
		return t.offsetWidth && (o = a.width / t.offsetWidth), t.offsetHeight && (s = a.height / t.offsetHeight), (!Number.isFinite(o) || o === 0) && (o = 1), (!Number.isFinite(s) || s === 0) && (s = 1), Math.abs(o - 1) < .01 && (o = 1), Math.abs(s - 1) < .01 && (s = 1), n.transform = n.webkitTransform = `translate(${r / o}px,${i / s}px)`, n.transitionDuration = "0s", e;
	}
}
function ms(e) {
	let t = e.getBoundingClientRect();
	return {
		left: t.left,
		top: t.top
	};
}
function hs(e, t, n) {
	let r = e.cloneNode(), i = e[so];
	i && i.forEach((e) => {
		e.split(/\s+/).forEach((e) => e && r.classList.remove(e));
	}), n.split(/\s+/).forEach((e) => e && r.classList.add(e)), r.style.display = "none";
	let a = t.nodeType === 1 ? t : t.parentNode;
	a.appendChild(r);
	let { hasTransform: o } = So(r);
	return a.removeChild(r), o;
}
var gs = [
	"ctrl",
	"shift",
	"alt",
	"meta"
], _s = {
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
	exact: (e, t) => gs.some((n) => e[`${n}Key`] && !t.includes(n))
}, vs = (e, t) => {
	if (!e) return e;
	let n = e._withMods ||= {}, r = t.join(".");
	return n[r] || (n[r] = ((n, ...r) => {
		for (let e = 0; e < t.length; e++) {
			let r = _s[t[e]];
			if (r && r(n, t)) return;
		}
		return e(n, ...r);
	}));
}, ys = /* @__PURE__ */ s({ patchProp: $o }, io), bs;
function xs() {
	return bs ||= Ji(ys);
}
var Ss = ((...e) => {
	xs().render(...e);
}), Cs = ((...e) => {
	let t = xs().createApp(...e), { mount: n } = t;
	return t.mount = (e) => {
		let r = Ts(e);
		if (!r) return;
		let i = t._component;
		!h(i) && !i.render && !i.template && (i.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
		let a = n(r, !1, ws(r));
		return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), a;
	}, t;
});
function ws(e) {
	if (e instanceof SVGElement) return "svg";
	if (typeof MathMLElement == "function" && e instanceof MathMLElement) return "mathml";
}
function Ts(e) {
	return g(e) ? document.querySelector(e) : e;
}
//#endregion
//#region src/shims/UModal.vue
var Es = /* @__PURE__ */ lr({
	__name: "UModal",
	setup(e) {
		return (e, t) => B("", !0);
	}
}), Ds = "[role=\"dialog\"][data-state=\"open\"], [role=\"alertdialog\"][data-state=\"open\"]";
function Os(e) {
	let t = e.querySelectorAll(Ds);
	return t[t.length - 1] ?? null;
}
//#endregion
//#region ../../apps/studio/app/utils/dialogEscape.ts
var ks = "[aria-expanded=\"true\"][aria-controls]", As = "[role=\"listbox\"], [role=\"menu\"], [data-reka-select-content]";
function js(e, t) {
	let n = e;
	return typeof n?.closest == "function" && (n.closest(As) || n.closest(ks)) ? !0 : !!Os(t)?.querySelector(`${ks}, ${As}`);
}
function Ms(e, t, n = document) {
	if (e.key !== "Escape" || e.defaultPrevented || e.isComposing || !t) return !1;
	let r = Os(n);
	return !r || !r.contains(t) ? !1 : !js(e.target, n);
}
//#endregion
//#region ../../apps/studio/app/composables/useDialogEscape.ts
function Ns(e, t) {
	let n = (n) => {
		Ms(n, e.value) && (n.preventDefault(), t());
	};
	Tr(() => document.addEventListener("keydown", n, !0)), Or(() => document.removeEventListener("keydown", n, !0));
}
//#endregion
//#region ../../node_modules/.pnpm/zod@4.6.5/node_modules/zod/v4/core/util.js
function Ps(e) {
	let t = Object.values(e).filter((e) => typeof e == "number");
	return Object.entries(e).filter(([e, n]) => t.indexOf(+e) === -1).map(([e, t]) => t);
}
function Fs(e, t = "|") {
	return e.map((e) => cc(e)).join(t);
}
function Is(e, t) {
	return typeof t == "bigint" ? t.toString() : t;
}
var Ls = class {
	constructor(e) {
		this._getter = e, this._value = void 0;
	}
	get value() {
		let e = this._getter;
		return e !== void 0 && (this._value = e(), this._getter = void 0), this._value;
	}
};
function Rs(e) {
	return new Ls(e);
}
function zs(e) {
	return e == null;
}
function Bs(e) {
	let t = +!!e.startsWith("^"), n = e.endsWith("$") ? e.length - 1 : e.length;
	return e.slice(t, n);
}
function Vs(e, t) {
	let n = e / t, r = Math.round(n), i = 4 * 2 ** -52 * Math.max(Math.abs(n), 1);
	return Math.abs(n - r) < i ? 0 : n - r;
}
var Hs = /* @__PURE__*/ Symbol("evaluating");
function Us(e, t, n) {
	let r;
	Object.defineProperty(e, t, {
		get() {
			if (r !== Hs) return r === void 0 && (r = Hs, r = n()), r;
		},
		set(n) {
			Object.defineProperty(e, t, { value: n });
		},
		configurable: !0
	});
}
function Ws(e, t, n) {
	Object.defineProperty(e, t, {
		value: n,
		writable: !0,
		enumerable: !0,
		configurable: !0
	});
}
function Gs(e) {
	let t = Object.getOwnPropertyDescriptor(e, "shape");
	return t?.get ? t.get.raw : t?.value;
}
function Ks(e) {
	return Gs(e._zod.def) ?? e._zod.def.shape;
}
function qs(e, t, n) {
	Object.defineProperty(e, t, {
		get() {
			let e = n();
			return Ws(this, t, e), e;
		},
		enumerable: !0,
		configurable: !0
	});
}
function Js(e, t, n) {
	t in e ? Ws(e, t, n) : e[t] = n;
}
function Ys(e, t, n, r) {
	let i = Ks(t);
	for (let a of n) {
		let n = Object.getOwnPropertyDescriptor(i, a);
		n.enumerable && (n.get ? qs(e, a, () => {
			let e = t._zod.def.shape[a];
			return r ? r(e, a) : e;
		}) : Js(e, a, r ? r(n.value, a) : n.value));
	}
}
function Xs(e, t) {
	for (let n of Reflect.ownKeys(t)) {
		let r = Object.getOwnPropertyDescriptor(t, n);
		r.enumerable && (r.get ? qs(e, n, () => t[n]) : Js(e, n, r.value));
	}
}
function Zs(...e) {
	let t = {};
	for (let n of e) {
		let e = Object.getOwnPropertyDescriptors(n);
		Object.assign(t, e);
	}
	return Object.defineProperties({}, t);
}
function Qs(e) {
	return JSON.stringify(e);
}
function $s(e) {
	return e.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "");
}
var ec = "captureStackTrace" in Error ? Error.captureStackTrace : (...e) => {};
function tc(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
var nc = /* @__PURE__*/ Rs(() => {
	if (Zc.jitless || typeof navigator < "u" && navigator?.userAgent?.includes("Cloudflare")) return !1;
	try {
		return Function(""), !0;
	} catch {
		return !1;
	}
});
function rc(e) {
	if (tc(e) === !1) return !1;
	let t = e.constructor;
	if (t === void 0 || typeof t != "function") return !0;
	let n = t.prototype;
	return tc(n) !== !1 && Object.prototype.hasOwnProperty.call(n, "isPrototypeOf") !== !1;
}
function ic(e) {
	return rc(e) ? { ...e } : Array.isArray(e) ? [...e] : e instanceof Map ? new Map(e) : e instanceof Set ? new Set(e) : e;
}
var ac = /* @__PURE__*/ new Set([
	"string",
	"number",
	"symbol"
]);
function oc(e) {
	return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function sc(e, t, n) {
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
function cc(e) {
	return typeof e == "bigint" ? e.toString() + "n" : typeof e == "string" ? `"${e}"` : `${e}`;
}
function lc(e) {
	return Object.keys(e).filter((t) => e[t]._zod.optin !== void 0 && e[t]._zod.optout === "optional");
}
var uc = {
	safeint: [-(2 ** 53 - 1), 2 ** 53 - 1],
	int32: [-2147483648, 2147483647],
	uint32: [0, 4294967295],
	float32: [-34028234663852886e22, 34028234663852886e22],
	float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
}, dc = {
	int64: [/* @__PURE__*/ BigInt("-9223372036854775808"), /* @__PURE__*/ BigInt("9223372036854775807")],
	uint64: [/* @__PURE__*/ BigInt(0), /* @__PURE__*/ BigInt("18446744073709551615")]
};
function fc(e, t) {
	let n = e._zod.def, r = n.checks;
	if (r && r.length > 0) throw Error(".pick() cannot be used on object schemas containing refinements");
	let i = {};
	return Ys(i, e, pc(e, t)), sc(e, Zs(n, {
		shape: i,
		checks: []
	}));
}
function pc(e, t) {
	let n = Ks(e), r = [];
	for (let e of Reflect.ownKeys(t)) {
		if (!Object.getOwnPropertyDescriptor(n, e)?.enumerable) throw Error(`Unrecognized key: "${String(e)}"`);
		t[e] && r.push(e);
	}
	return r;
}
function mc(e, t) {
	let n = e._zod.def, r = n.checks;
	if (r && r.length > 0) throw Error(".omit() cannot be used on object schemas containing refinements");
	let i = new Set(pc(e, t)), a = {};
	return Ys(a, e, Reflect.ownKeys(Ks(e)).filter((e) => !i.has(e))), sc(e, Zs(n, {
		shape: a,
		checks: []
	}));
}
function hc(e, t) {
	if (!rc(t)) throw Error("Invalid input to extend: expected a plain object");
	let n = e._zod.def.checks;
	if (n && n.length > 0) {
		let n = Ks(e);
		for (let e of Reflect.ownKeys(t)) if (Object.getOwnPropertyDescriptor(n, e) !== void 0) throw Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.");
	}
	return sc(e, Zs(e._zod.def, { shape: gc(e, t) }));
}
function gc(e, t) {
	let n = {};
	return Ys(n, e, Reflect.ownKeys(Ks(e))), Xs(n, t), n;
}
function _c(e, t) {
	if (!rc(t)) throw Error("Invalid input to safeExtend: expected a plain object");
	return sc(e, Zs(e._zod.def, { shape: gc(e, t) }));
}
function vc(e, t) {
	if (!t?._zod?.def) throw Error("Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.");
	if (e._zod.def.checks?.length) throw Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.");
	let n = {};
	return Ys(n, e, Reflect.ownKeys(Ks(e))), Ys(n, t, Reflect.ownKeys(Ks(t))), sc(e, Zs(e._zod.def, {
		shape: n,
		get catchall() {
			return t._zod.def.catchall;
		},
		checks: t._zod.def.checks ?? []
	}));
}
function yc(e, t, n, r = "partial") {
	let i = t._zod.def.checks;
	if (i && i.length > 0) throw Error(`.${r}() cannot be used on object schemas containing refinements`);
	let a = n ? new Set(pc(t, n)) : void 0, o = {};
	return Ys(o, t, Reflect.ownKeys(Ks(t)), e && ((t, n) => a && !a.has(n) ? t : new e({
		type: "optional",
		innerType: t
	}))), sc(t, Zs(t._zod.def, {
		shape: o,
		checks: []
	}));
}
function bc(e, t, n) {
	let r = n ? new Set(pc(t, n)) : void 0, i = {};
	return Ys(i, t, Reflect.ownKeys(Ks(t)), (t, n) => r && !r.has(n) ? t : new e({
		type: "nonoptional",
		innerType: t
	})), sc(t, Zs(t._zod.def, { shape: i }));
}
function xc(e, t = 0) {
	if (e.aborted === !0) return !0;
	for (let n = t; n < e.issues.length; n++) if (e.issues[n]?.continue !== !0) return !0;
	return !1;
}
function Sc(e, t = 0) {
	if (e.aborted === !0) return !0;
	for (let n = t; n < e.issues.length; n++) if (e.issues[n]?.continue === !1) return !0;
	return !1;
}
function Cc(e, t) {
	return t.map((t) => {
		var n;
		return (n = t).path ?? (n.path = []), t.path.unshift(e), t;
	});
}
function wc(e) {
	return typeof e == "string" ? e : e?.message;
}
function Tc(e, t, n) {
	var r;
	for (let i = t; i < e.length; i++) (r = e[i]).schema ?? (r.schema = n);
}
function Ec(e, t, n) {
	var r;
	let i = e.inst?._zod?.traits;
	i?.has("$ZodType") && (i.has("$ZodCheck") ? (r = e).schema ?? (r.schema = e.inst) : e.schema = e.inst);
	let a = e.schema === e.inst ? void 0 : e.schema?._zod.def?.error, o = e.message ? e.message : wc(e.inst?._zod.def?.error?.(e)) ?? wc(a?.(e)) ?? wc(t?.error?.(e)) ?? wc(n.customError?.(e)) ?? wc(n.localeError?.(e)) ?? "Invalid input", s = {};
	for (let t of Object.keys(e)) t !== "inst" && t !== "schema" && t !== "continue" && t !== "input" && t !== "__proto__" && (s[t] = e[t]);
	return s.path ??= [], s.message = o, t?.reportInput && (s.input = e.input), s;
}
var Dc = /[\uD800-\uDBFF]/;
function Oc(e) {
	let t = e.length;
	if (!Dc.test(e)) return t;
	let n = t;
	for (let r = 0; r < t - 1; r++) (e.charCodeAt(r) & 64512) == 55296 && (e.charCodeAt(r + 1) & 64512) == 56320 && (n--, r++);
	return n;
}
function kc(e) {
	return Array.isArray(e) ? "array" : typeof e == "string" ? "string" : "unknown";
}
function Ac(e) {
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
function jc(...e) {
	let [t, n, r] = e;
	return typeof t == "string" ? {
		message: t,
		code: "custom",
		input: n,
		inst: r
	} : { ...t };
}
function Mc(e, t) {
	for (let n in t) {
		let r = Object.getOwnPropertyDescriptor(t, n);
		r.get ? Object.defineProperty(e, n, {
			...r,
			enumerable: !1
		}) : Ic(e, n, r.value);
	}
}
function Nc(e, t, n, r = !0) {
	return Object.defineProperty(e, t, {
		configurable: !0,
		writable: !0,
		enumerable: r,
		value: n
	}), n;
}
function Pc(e, t, n) {
	return Nc(e, t, n, !1);
}
function Fc(e, t) {
	for (let n in e) {
		let r = e[n];
		Object.defineProperty(t, n, {
			configurable: !0,
			enumerable: !0,
			get() {
				return Nc(this, n, r(this));
			},
			set(e) {
				Nc(this, n, e);
			}
		});
	}
	return t;
}
function Ic(e, t, n) {
	Object.defineProperty(e, t, {
		configurable: !0,
		get() {
			return this == null ? n : Nc(this, t, n.bind(this));
		},
		set(e) {
			Nc(this, t, e);
		}
	});
}
function Lc(e, t) {
	let n = Object.getPrototypeOf(e);
	return t in n ? void 0 : n;
}
var Rc, zc = !1, Bc = {
	configurable: !0,
	get() {
		zc = !0;
	}
};
function Vc(e, t, n) {
	let r = Object.getPrototypeOf(e._zod);
	t in r && Rc !== e._zod ? Rc = void 0 : (Rc = e._zod, Object.defineProperty(r, t, {
		configurable: !0,
		get() {
			Object.defineProperty(this, t, Bc);
			let e = zc;
			zc = !1;
			try {
				let r = n(this);
				return zc ? delete this[t] : Object.defineProperty(this, t, {
					configurable: !0,
					writable: !0,
					value: r
				}), zc ||= e, r;
			} catch (n) {
				throw delete this[t], zc ||= e, n;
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
function Hc(e, t, n, r) {
	let i = Lc(e, t);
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
var Uc = "~constantCatch";
function Wc(e) {
	let t = () => e;
	return t[Uc] = !0, t;
}
//#endregion
//#region ../../node_modules/.pnpm/zod@4.6.5/node_modules/zod/v4/core/core.js
var Gc, Kc = {
	value: void 0,
	enumerable: !1
}, qc = "captureStackTrace" in Error ? Error : null;
function Jc(e) {
	let t = qc;
	if (t) {
		let n = t.stackTraceLimit;
		if (typeof n == "number") {
			try {
				t.stackTraceLimit = 0;
			} catch {
				return qc = null, new e();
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
			Kc.value = new a(r);
			try {
				Object.defineProperty(n, "_zod", Kc);
			} finally {
				Kc.value = void 0;
			}
		} else if (n._zod.traits.has(e)) return;
		if (n._zod.traits.add(e), t(n, r), s) {
			let e = Object.getPrototypeOf(n), t = n._zod.constr.prototype, r = e;
			for (; r && r !== t;) r = Object.getPrototypeOf(r);
			let i = r ?? e;
			s.has(i) || (s.add(i), Mc(i, o));
		}
		let i = d.prototype;
		for (let e in i) Object.prototype.hasOwnProperty.call(i, e) && (e in n || (n[e] = i[e].bind(n)));
	}
	let l = r?.Parent ?? Object;
	class u extends l {}
	Object.defineProperty(u, "name", { value: e });
	function d(e) {
		let t = r?.Parent ? Jc(u) : this;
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
var Yc = class extends Error {
	constructor() {
		super("Encountered Promise during synchronous parse. Use .parseAsync() instead.");
	}
}, Xc = class extends Error {
	constructor(e) {
		super(`Encountered unidirectional transform during encode: ${e}`), this.name = "ZodEncodeError";
	}
};
(Gc = globalThis).__zod_globalConfig ?? (Gc.__zod_globalConfig = {});
var Zc = globalThis.__zod_globalConfig;
function Qc(e) {
	return e && Object.assign(Zc, e), Zc;
}
//#endregion
//#region ../../node_modules/.pnpm/zod@4.6.5/node_modules/zod/v4/core/errors.js
function $c() {
	let e = this._zod;
	return e.message ??= JSON.stringify(e.def, Is, 2), e.message;
}
function el(e) {
	this._zod.message = e;
}
var tl = {
	get: $c,
	set: el,
	enumerable: !0,
	configurable: !0
}, nl = {
	value: void 0,
	enumerable: !1
}, rl = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]), il = (e, t) => {
	e.name = "$ZodError", nl.value = t, Object.defineProperty(e, "issues", nl), nl.value = void 0, Object.defineProperty(e, "message", tl);
	let n = Object.getPrototypeOf(e);
	rl.has(n) || (rl.add(n), Object.defineProperty(n, "toString", {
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
}, al = U("$ZodError", il);
U("$ZodError", il, void 0, { Parent: Error });
function ol(e, t, n) {
	return Object.prototype.hasOwnProperty.call(e, t) || (t === "__proto__" ? Object.defineProperty(e, t, {
		value: n(),
		writable: !0,
		enumerable: !0,
		configurable: !0
	}) : e[t] = n()), e[t];
}
function sl(e, t = (e) => e.message) {
	let n = {}, r = [];
	for (let i of e.issues) i.path.length > 0 ? ol(n, i.path[0], () => []).push(t(i)) : r.push(t(i));
	return {
		formErrors: r,
		fieldErrors: n
	};
}
function cl(e, t = (e) => e.message) {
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
function ll(e, t) {
	return {
		callee: t?.callee ?? e,
		Err: t?.Err
	};
}
var ul = (e) => {
	let t = (n, r, i, a) => {
		let o = i ? {
			...i,
			async: !1
		} : { async: !1 }, s = n._zod.run({
			value: r,
			issues: []
		}, o);
		if (s instanceof Promise) throw new Yc();
		if (s.issues.length) {
			let n = new ((a?.Err) ?? e)(s.issues.map((e) => Ec(e, o, Qc())));
			throw ec(n, a?.callee ?? t), n;
		}
		return s.value;
	};
	return t;
}, dl = (e) => {
	let t = async (n, r, i, a) => {
		let o = i ? {
			...i,
			async: !0
		} : { async: !0 }, s = n._zod.run({
			value: r,
			issues: []
		}, o);
		if (s instanceof Promise && (s = await s), s.issues.length) {
			let n = new ((a?.Err) ?? e)(s.issues.map((e) => Ec(e, o, Qc())));
			throw ec(n, a?.callee ?? t), n;
		}
		return s.value;
	};
	return t;
}, fl = (e) => (t, n, r) => {
	let i = r ? {
		...r,
		async: !1
	} : { async: !1 }, a = t._zod.run({
		value: n,
		issues: []
	}, i);
	if (a instanceof Promise) throw new Yc();
	return a.issues.length ? pl(e, a.issues, i) : {
		success: !0,
		data: a.value
	};
};
function pl(e, t, n) {
	let r;
	return {
		success: !1,
		get error() {
			return r || (r = new e(t.map((e) => Ec(e, n, Qc()))), t = void 0, n = void 0), r;
		},
		set error(e) {
			r = e, t = void 0, n = void 0;
		}
	};
}
var ml = (e) => async (t, n, r) => {
	let i = r ? {
		...r,
		async: !0
	} : { async: !0 }, a = t._zod.run({
		value: n,
		issues: []
	}, i);
	return a instanceof Promise && (a = await a), a.issues.length ? pl(e, a.issues, i) : {
		success: !0,
		data: a.value
	};
}, hl = /* @__PURE__ */ Symbol.for("zod.compile.invalid"), gl = /* @__PURE__ */ Symbol.for("zod.compile.fallback"), _l = ((e, t, n) => {
	let r = e._zod.bag.validator;
	if (r !== void 0) {
		if (r(t) !== hl) return !0;
		if (r.definite === !0 && n === void 0) return !1;
	}
	return vl(e, t, n);
});
function vl(e, t, n) {
	let r = n ? {
		...n,
		async: !1,
		abortEarly: !0
	} : {
		async: !1,
		abortEarly: !0
	}, i = e._zod.bag.fallbackRun, a;
	if (i ? (r[gl] = !0, a = i({
		value: t,
		issues: []
	}, r)) : a = e._zod.run({
		value: t,
		issues: []
	}, r), a instanceof Promise) throw new Yc();
	return a.issues.length === 0;
}
var yl = async (e, t, n) => {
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
}, bl = (e) => {
	let t = ul(e), n = (e, r, i, a) => {
		let o = i ? {
			...i,
			direction: "backward"
		} : { direction: "backward" };
		return t(e, r, o, ll(n, a));
	};
	return n;
}, xl = (e) => {
	let t = ul(e), n = (e, r, i, a) => t(e, r, i, ll(n, a));
	return n;
}, Sl = (e) => {
	let t = dl(e), n = async (e, r, i, a) => {
		let o = i ? {
			...i,
			direction: "backward"
		} : { direction: "backward" };
		return await t(e, r, o, ll(n, a));
	};
	return n;
}, Cl = (e) => {
	let t = dl(e), n = async (e, r, i, a) => await t(e, r, i, ll(n, a));
	return n;
}, wl = (e) => (t, n, r) => {
	let i = r ? {
		...r,
		direction: "backward"
	} : { direction: "backward" };
	return fl(e)(t, n, i);
}, Tl = (e) => (t, n, r) => fl(e)(t, n, r), El = (e) => async (t, n, r) => {
	let i = r ? {
		...r,
		direction: "backward"
	} : { direction: "backward" };
	return ml(e)(t, n, i);
}, Dl = (e) => async (t, n, r) => ml(e)(t, n, r), Ol = /^[cC][0-9a-z]{6,}$/, kl = /^[0-9a-z]+$/, Al = /^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/, jl = /^[0-9a-vA-V]{20}$/, Ml = /^[A-Za-z0-9]{27}$/, Nl = /^[a-zA-Z0-9_-]{21}$/;
function Pl(e) {
	return RegExp(`^[a-zA-Z0-9_-]{${e}}$`);
}
var Fl = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/, Il = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/, Ll = (e) => e ? RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${e}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`) : /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/, Rl = /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/, zl = "^(?=[\\s\\S]*[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u20E3])[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$";
function Bl() {
	return new RegExp(zl, "u");
}
var Vl = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/, Hl = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/, Ul = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/, Wl = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/, Gl = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/, Kl = /^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/, ql = /^https?$/, Jl = /^\+[1-9]\d{6,14}$/, Yl = "(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))";
function Xl(e) {
	return RegExp(`^${e}$`);
}
var Zl = /*@__PURE__*/ Xl(Yl);
function Ql(e) {
	let t = "(?:[01]\\d|2[0-3]):[0-5]\\d";
	return typeof e.precision == "number" ? e.precision === -1 ? `${t}` : e.precision === 0 ? `${t}:[0-5]\\d` : `${t}:[0-5]\\d\\.\\d{${e.precision}}` : e.seconds ? `${t}:[0-5]\\d(?:\\.\\d+)?` : `${t}(?::[0-5]\\d(?:\\.\\d+)?)?`;
}
function $l(e) {
	return RegExp(`^${Ql(e)}$`);
}
function eu(e) {
	let t = ["Z"];
	e.offset && t.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)");
	let n = `${Ql({
		precision: e.precision,
		seconds: !0
	})}(?:${t.join("|")})`, r = e.local ? `${n}|${Ql({ precision: e.precision })}` : n;
	return RegExp(`^${Yl}T(?:${r})$`);
}
var tu = /^[\s\S]{0,}$/, nu = /^-?\d+$/, ru = /^-?\d+(?:\.\d+)?$/, iu = /^(?:true|false)$/i, au = /^null$/i, ou = /^[^A-Z]*$/, su = /^[^a-z]*$/, cu = /*@__PURE__*/ U("$ZodCheck", (e, t) => {
	var n;
	e._zod ??= {}, e._zod.def = t, (n = e._zod).onattach ?? (n.onattach = []);
}), lu = (e) => {
	let t = e.value;
	return !zs(t) && t.length !== void 0;
}, uu = {
	number: "number",
	bigint: "bigint",
	object: "date"
}, du = /*@__PURE__*/ U("$ZodCheckLessThan", (e, t) => {
	cu.init(e, t);
	let n = uu[typeof t.value];
	e._zod.check = (r) => {
		(t.inclusive ? r.value <= t.value : r.value < t.value) || r.issues.push({
			origin: uu[typeof r.value] ?? n,
			code: "too_big",
			maximum: typeof t.value == "object" ? t.value.getTime() : t.value,
			input: r.value,
			inclusive: t.inclusive,
			inst: e,
			continue: !t.abort
		});
	};
}), fu = /*@__PURE__*/ U("$ZodCheckGreaterThan", (e, t) => {
	cu.init(e, t);
	let n = uu[typeof t.value];
	e._zod.check = (r) => {
		(t.inclusive ? r.value >= t.value : r.value > t.value) || r.issues.push({
			origin: uu[typeof r.value] ?? n,
			code: "too_small",
			minimum: typeof t.value == "object" ? t.value.getTime() : t.value,
			input: r.value,
			inclusive: t.inclusive,
			inst: e,
			continue: !t.abort
		});
	};
}), pu = /*@__PURE__*/ U("$ZodCheckMultipleOf", (e, t) => {
	cu.init(e, t), e._zod.check = (n) => {
		if (typeof n.value != typeof t.value) throw Error("Cannot mix number and bigint in multiple_of check.");
		(typeof n.value == "bigint" ? t.value !== BigInt(0) && n.value % t.value === BigInt(0) : Vs(n.value, t.value) === 0) || n.issues.push({
			origin: typeof n.value,
			code: "not_multiple_of",
			divisor: t.value,
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), mu = /*@__PURE__*/ U("$ZodCheckNumberFormat", (e, t) => {
	cu.init(e, t), t.format = t.format || "float64";
	let n = t.format?.includes("int"), r = n ? "int" : "number", [i, a] = uc[t.format];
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
}), hu = /*@__PURE__*/ U("$ZodCheckMaxLength", (e, t) => {
	var n;
	cu.init(e, t), (n = e._zod.def).when ?? (n.when = lu), e._zod.check = (n) => {
		let r = n.value, i = r.length;
		if ((typeof r == "string" && i > t.maximum ? Oc(r) : i) <= t.maximum) return;
		let a = kc(r);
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
}), gu = /*@__PURE__*/ U("$ZodCheckMinLength", (e, t) => {
	var n;
	cu.init(e, t), (n = e._zod.def).when ?? (n.when = lu), e._zod.check = (n) => {
		let r = n.value, i = r.length;
		if ((typeof r == "string" && i >= t.minimum && i < t.minimum * 2 ? Oc(r) : i) >= t.minimum) return;
		let a = kc(r);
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
}), _u = /*@__PURE__*/ U("$ZodCheckLengthEquals", (e, t) => {
	var n;
	cu.init(e, t), (n = e._zod.def).when ?? (n.when = lu), e._zod.check = (n) => {
		let r = n.value, i = r.length, a = typeof r == "string" && i >= t.length && i <= t.length * 2 ? Oc(r) : i;
		if (a === t.length) return;
		let o = kc(r), s = a > t.length;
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
}), vu = /*@__PURE__*/ U("$ZodCheckStringFormat", (e, t) => {
	var n, r;
	cu.init(e, t), t.pattern ? (n = e._zod).check ?? (n.check = (n) => {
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
}), yu = /*@__PURE__*/ U("$ZodCheckRegex", (e, t) => {
	vu.init(e, t), e._zod.check = (n) => {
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
}), bu = /*@__PURE__*/ U("$ZodCheckLowerCase", (e, t) => {
	t.pattern ??= ou, vu.init(e, t);
}), xu = /*@__PURE__*/ U("$ZodCheckUpperCase", (e, t) => {
	t.pattern ??= su, vu.init(e, t);
}), Su = /*@__PURE__*/ U("$ZodCheckIncludes", (e, t) => {
	cu.init(e, t);
	let n = oc(t.includes);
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
}), Cu = /*@__PURE__*/ U("$ZodCheckStartsWith", (e, t) => {
	cu.init(e, t);
	let n = RegExp(`^${oc(t.prefix)}.*`);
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
}), wu = /*@__PURE__*/ U("$ZodCheckEndsWith", (e, t) => {
	cu.init(e, t);
	let n = RegExp(`.*${oc(t.suffix)}$`);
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
}), Tu = /*@__PURE__*/ U("$ZodCheckOverwrite", (e, t) => {
	cu.init(e, t), e._zod.check = (e) => {
		e.value = t.tx(e.value);
	};
}), Eu = class {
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
}, Du = {
	major: 4,
	minor: 6,
	patch: 5
}, Ou = /*@__PURE__*/ U("$ZodType", (e, t) => {
	var n;
	e ??= {}, e._zod.def = t, e._zod.bag = e._zod.bag || {}, e._zod.version = Du;
	let r = e._zod.def.checks, i = e._zod.traits.has("$ZodCheck") ? [e, ...r ?? []] : r?.length ? [...r] : [];
	for (let t of i) for (let n of t._zod.onattach) n(e);
	if (i.length === 0) (n = e._zod).deferred ?? (n.deferred = []), e._zod.deferred?.push(() => {
		e._zod.run = e._zod.parse;
	});
	else {
		let t = (t, n, r) => {
			if (t.memo) return t;
			let i = xc(t), a;
			for (let o of n) {
				if (o._zod.def.when) {
					if (Sc(t) || !o._zod.def.when(t)) continue;
				} else if (i) continue;
				let n = t.issues.length, s = o._zod.check(t);
				if (s instanceof Promise && r?.async === !1) throw new Yc();
				if (a || s instanceof Promise) a = (a ?? Promise.resolve()).then(async () => {
					await s, t.issues.length !== n && (Tc(t.issues, n, e), i ||= xc(t, n));
				});
				else {
					if (t.issues.length === n) continue;
					Tc(t.issues, n, e), i ||= xc(t, n);
				}
			}
			return a ? a.then(() => t) : t;
		}, n = (n, r, a) => {
			if (xc(n)) return n.aborted = !0, n;
			let o = t(r, i, a);
			if (o instanceof Promise) {
				if (a.async === !1) throw new Yc();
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
				if (a.async === !1) throw new Yc();
				return o.then((e) => t(e, i, a));
			}
			return t(o, i, a);
		};
	}
}, {
	get "~standard"() {
		return Pc(this, "~standard", ju(this));
	},
	set "~standard"(e) {
		Nc(this, "~standard", e);
	}
}), ku = (e, t) => e.issues.length ? { issues: e.issues.map((e) => Ec(e, t, Qc())) } : { value: e.value };
async function Au(e, t) {
	let n = { async: !0 };
	return ku(await e._zod.run({
		value: t,
		issues: []
	}, n), n);
}
function ju(e) {
	return {
		validate: (t) => {
			let n = { async: !1 };
			try {
				let r = e._zod.run({
					value: t,
					issues: []
				}, n);
				if (!(r instanceof Promise)) return ku(r, n);
			} catch {}
			return Au(e, t);
		},
		vendor: "zod",
		version: 1
	};
}
var Mu = /*@__PURE__*/ U("$ZodString", (e, t) => {
	Ou.init(e, t), e._zod.pattern = t.pattern ?? tu, e._zod.parse = (n, r) => {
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
}), Nu = /*@__PURE__*/ U("$ZodStringFormat", (e, t) => {
	vu.init(e, t), Mu.init(e, t);
}), Pu = /*@__PURE__*/ U("$ZodGUID", (e, t) => {
	t.pattern ??= Il, Nu.init(e, t);
}), Fu = /*@__PURE__*/ U("$ZodUUID", (e, t) => {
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
		t.pattern ??= Ll(e);
	} else t.pattern ??= Ll();
	Nu.init(e, t);
}), Iu = /*@__PURE__*/ U("$ZodEmail", (e, t) => {
	t.pattern ??= Rl, Nu.init(e, t);
});
function Lu(e) {
	try {
		return typeof URL < "u" && typeof URL.canParse == "function" ? URL.canParse(e) : (new URL(e), !0);
	} catch {
		return !1;
	}
}
function Ru(e, t) {
	return !("normalize" in t) && !("hostname" in t) && !("protocol" in t) ? Lu(e) || 2 : zu(e, t);
}
function zu(e, t) {
	if (!t.normalize && t.protocol?.source === ql.source && !/^https?:\/\//i.test(e)) return 1;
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
var Bu = /[\t\n\r]/g;
function Vu(e) {
	return e.replace(Bu, "");
}
function Hu(e, t) {
	return t.lastIndex = 0, t.test(e.hostname);
}
function Uu(e, t) {
	return t.lastIndex = 0, t.test(e.protocol.endsWith(":") ? e.protocol.slice(0, -1) : e.protocol);
}
var Wu = /*@__PURE__*/ U("$ZodURL", (e, t) => {
	Nu.init(e, t), e._zod.check = (n) => {
		try {
			let r = n.value.trim(), i = Ru(r, t);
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
				n.value = Vu(r);
				return;
			}
			t.hostname && !Hu(i, t.hostname) && n.issues.push({
				code: "invalid_format",
				format: "url",
				note: "Invalid hostname",
				pattern: t.hostname.source,
				input: n.value,
				inst: e,
				continue: !t.abort
			}), t.protocol && !Uu(i, t.protocol) && n.issues.push({
				code: "invalid_format",
				format: "url",
				note: "Invalid protocol",
				pattern: t.protocol.source,
				input: n.value,
				inst: e,
				continue: !t.abort
			}), n.value = t.normalize ? i.href : Vu(r);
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
}), Gu = /*@__PURE__*/ U("$ZodEmoji", (e, t) => {
	t.pattern ??= Bl(), Nu.init(e, t);
}), Ku = /*@__PURE__*/ U("$ZodNanoID", (e, t) => {
	if (t.length !== void 0 && (!Number.isInteger(t.length) || t.length < 1)) throw Error(`Invalid nanoid length: ${t.length}`);
	t.pattern ??= t.length === void 0 ? Nl : Pl(t.length), Nu.init(e, t);
}), qu = /*@__PURE__*/ U("$ZodCUID", (e, t) => {
	t.pattern ??= Ol, Nu.init(e, t);
}), Ju = /*@__PURE__*/ U("$ZodCUID2", (e, t) => {
	t.pattern ??= kl, Nu.init(e, t);
}), Yu = /*@__PURE__*/ U("$ZodULID", (e, t) => {
	t.pattern ??= Al, Nu.init(e, t);
}), Xu = /*@__PURE__*/ U("$ZodXID", (e, t) => {
	t.pattern ??= jl, Nu.init(e, t);
}), Zu = /*@__PURE__*/ U("$ZodKSUID", (e, t) => {
	t.pattern ??= Ml, Nu.init(e, t);
}), Qu = /*@__PURE__*/ U("$ZodISODateTime", (e, t) => {
	t.pattern ??= eu(t), Nu.init(e, t);
}), $u = /*@__PURE__*/ U("$ZodISODate", (e, t) => {
	t.pattern ??= Zl, Nu.init(e, t);
}), ed = /*@__PURE__*/ U("$ZodISOTime", (e, t) => {
	t.pattern ??= $l(t), Nu.init(e, t);
}), td = /*@__PURE__*/ U("$ZodISODuration", (e, t) => {
	t.pattern ??= Fl, Nu.init(e, t);
}), nd = /*@__PURE__*/ U("$ZodIPv4", (e, t) => {
	t.pattern ??= Vl, Nu.init(e, t);
}), rd = /^[0-9a-fA-F:.]+$/;
function id(e) {
	return rd.test(e) ? Lu(`http://[${e}]`) : !1;
}
var ad = /*@__PURE__*/ U("$ZodIPv6", (e, t) => {
	t.pattern ??= Hl, Nu.init(e, t), e._zod.check = (n) => {
		id(n.value) || n.issues.push({
			code: "invalid_format",
			format: "ipv6",
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), od = /*@__PURE__*/ U("$ZodCIDRv4", (e, t) => {
	t.pattern ??= Ul, Nu.init(e, t);
});
function sd(e) {
	let t = e.split("/");
	if (t.length !== 2) return !1;
	let [n, r] = t;
	if (!r) return !1;
	let i = Number(r);
	return `${i}` !== r || i < 0 || i > 128 ? !1 : id(n);
}
var cd = /*@__PURE__*/ U("$ZodCIDRv6", (e, t) => {
	t.pattern ??= Wl, Nu.init(e, t), e._zod.check = (n) => {
		sd(n.value) || n.issues.push({
			code: "invalid_format",
			format: "cidrv6",
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
});
function ld(e) {
	if (e === "") return !0;
	if (/\s/.test(e) || e.length % 4 != 0) return !1;
	try {
		return atob(e), !0;
	} catch {
		return !1;
	}
}
var ud = /^[0-9a-zA-Z+/]*={0,2}$/, dd = /*@__PURE__*/ U("$ZodBase64", (e, t) => {
	t.pattern ??= ud, Nu.init(e, t), e._zod.check = (n) => {
		ld(n.value) || n.issues.push({
			code: "invalid_format",
			format: "base64",
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), fd = /^[A-Za-z0-9_-]*$/;
function pd(e) {
	if (!fd.test(e)) return !1;
	let t = e.replace(/[-_]/g, (e) => e === "-" ? "+" : "/");
	return ld(t.padEnd(Math.ceil(t.length / 4) * 4, "="));
}
var md = /*@__PURE__*/ U("$ZodBase64URL", (e, t) => {
	t.pattern ??= fd, Nu.init(e, t), e._zod.check = (n) => {
		pd(n.value) || n.issues.push({
			code: "invalid_format",
			format: "base64url",
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), hd = /*@__PURE__*/ U("$ZodE164", (e, t) => {
	t.pattern ??= Jl, Nu.init(e, t);
});
function gd(e, t = null) {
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
var _d = /*@__PURE__*/ U("$ZodJWT", (e, t) => {
	Nu.init(e, t), e._zod.check = (n) => {
		gd(n.value, t.alg) || n.issues.push({
			code: "invalid_format",
			format: "jwt",
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), vd = /*@__PURE__*/ U("$ZodNumber", (e, t) => {
	Ou.init(e, t), e._zod.pattern = ru, e._zod.parse = (n, r) => {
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
}), yd = /*@__PURE__*/ U("$ZodNumberFormat", (e, t) => {
	mu.init(e, t), vd.init(e, t);
}), bd = /*@__PURE__*/ U("$ZodBoolean", (e, t) => {
	Ou.init(e, t), e._zod.pattern = iu, e._zod.parse = (n, r) => {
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
}), xd = /*@__PURE__*/ U("$ZodNull", (e, t) => {
	Ou.init(e, t), e._zod.pattern = au, e._zod.values = /* @__PURE__ */ new Set([null]), e._zod.parse = (t, n) => {
		let r = t.value;
		return r === null || t.issues.push({
			expected: "null",
			code: "invalid_type",
			input: r,
			inst: e
		}), t;
	};
}), Sd = /*@__PURE__*/ U("$ZodUnknown", (e, t) => {
	Ou.init(e, t), e._zod.parse = (e) => e;
}), Cd = /*@__PURE__*/ U("$ZodNever", (e, t) => {
	Ou.init(e, t), e._zod.parse = (t, n) => (t.issues.push({
		expected: "never",
		code: "invalid_type",
		input: t.value,
		inst: e
	}), t);
});
function wd(e, t, n) {
	e.issues.length && t.issues.push(...Cc(n, e.issues)), t.value[n] = e.value;
}
var Td = /*@__PURE__*/ U("$ZodArray", (e, t) => {
	Ou.init(e, t);
	let n = Zc.memoizer;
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
			if (c instanceof Promise) o.push(c.then((t) => wd(t, r, e)));
			else if (wd(c, r, e), s && c.issues.length !== 0 && xc(c)) break;
		}
		return o.length ? Promise.all(o).then(() => r) : r;
	};
});
function Ed(e, t, n, r, i, a) {
	let o = n in r, s = a === "optional";
	if (o || !s || i !== "optional") {
		if (e.issues.length) {
			if (i !== void 0 && s && !o) return;
			t.issues.push(...Cc(n, e.issues));
		}
		!o && i === void 0 ? e.issues.length || t.issues.push({
			code: "invalid_type",
			expected: "nonoptional",
			input: void 0,
			path: [n]
		}) : e.value === void 0 ? (o || i === "defaulted" && !s) && (t.value[n] = void 0) : t.value[n] = e.value;
	}
}
var Dd = [];
function Od(e) {
	let t = Object.keys(e.shape), n = Object.getOwnPropertySymbols(e.shape), r = n.length ? n : Dd, i = r.length ? [...t, ...r] : t;
	for (let t of i) if (!e.shape?.[t]?._zod?.traits?.has("$ZodType")) throw Error(`Invalid element at key "${String(t)}": expected a Zod schema`);
	let a = lc(e.shape);
	return {
		...e,
		allKeys: i,
		symbolKeys: r,
		keySet: new Set(t),
		numKeys: t.length,
		optionalKeys: new Set(a)
	};
}
function kd(e, t, n, r, i, a, o) {
	let s = [], c = i.keySet, l = i.catchall._zod, u = l.def.type, d = l.optin, f = l.optout, p = 0;
	for (let i in t) {
		if (o && n.issues.length !== p) {
			if (xc(n, p)) break;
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
		a instanceof Promise ? e.push(a.then((e) => Ed(e, n, i, t, d, f))) : Ed(a, n, i, t, d, f);
	}
	return s.length && n.issues.push({
		code: "unrecognized_keys",
		keys: s,
		input: t,
		inst: a,
		continue: !0
	}), e.length ? Promise.all(e).then(() => n) : n;
}
var Ad = /*@__PURE__*/ U("$ZodObject", (e, t) => {
	Ou.init(e, t);
	let n = Object.getOwnPropertyDescriptor(t, "shape"), r = n?.get ? n.get.raw : t.shape ?? {};
	if (r) {
		let e = () => {
			let n = { ...r };
			return Object.defineProperty(t, "shape", { value: n }), e.raw = n, n;
		};
		e.raw = r, Object.defineProperty(t, "shape", { get: e });
	}
	let i = Rs(() => Od(t));
	Vc(e, "propValues", (e) => {
		let t = e.def.shape, n = {};
		for (let e in t) {
			let r = t[e]._zod;
			if (r.values) {
				Object.prototype.hasOwnProperty.call(n, e) || Ws(n, e, /* @__PURE__ */ new Set());
				for (let t of r.values) n[e].add(t);
				r.optin !== void 0 && n[e].add(void 0);
			}
		}
		return n;
	});
	let a = tc, o = t.catchall, s, c = Zc.memoizer;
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
				if (xc(t, f)) break;
				f = t.issues.length;
			}
			if (e === "__proto__") continue;
			let i = u[e], a = i._zod.optin, o = i._zod.optout, s = i._zod.run({
				value: r[e],
				issues: []
			}, n);
			s instanceof Promise ? l.push(s.then((n) => Ed(n, t, e, r, a, o))) : Ed(s, t, e, r, a, o);
		}
		return o ? kd(l, r, t, n, i.value, e, d === !0) : l.length ? Promise.all(l).then(() => t) : t;
	};
}), jd = /*@__PURE__*/ U("$ZodObjectJIT", (e, t) => {
	Ad.init(e, t);
	let n = e._zod.parse, r = Rs(() => Od(t)), i = Zc.memoizer, a = (t) => {
		let n = r.value, a = n.symbolKeys, o = new Eu(["payload", "ctx"], {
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
			let n = l[e], r = typeof e == "symbol" ? `syms[${a.indexOf(e)}]` : Qs(e), i = `${r} in input`, u = t[e], d = u?._zod?.optin, f = d !== void 0, p = u?._zod?.optout === "optional";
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
	}, o, s = tc, c = !Zc.jitless, l = c && nc.value, u = t.catchall, d;
	e._zod.parse = (i, f) => {
		d ??= r.value;
		let p = i.value;
		return s(p) ? c && l && f?.async === !1 && f.jitless !== !0 ? (o ||= a(t.shape), i = o(i, f), u ? kd([], p, i, f, d, e, f?.abortEarly === !0) : i) : n(i, f) : (i.issues.push({
			expected: "object",
			code: "invalid_type",
			input: p,
			inst: e
		}), i);
	};
});
function Md(e, t, n, r) {
	for (let n of e) if (n.issues.length === 0) return t.value = n.value, t;
	let i = e.filter((e) => !xc(e));
	return i.length === 1 ? (t.value = i[0].value, i[0]) : (t.issues.push({
		code: "invalid_union",
		input: t.value,
		inst: n,
		errors: e.map((e) => e.issues.map((e) => Ec(e, r, Qc())))
	}), t);
}
var Nd = /*@__PURE__*/ U("$ZodUnion", (e, t) => {
	Ou.init(e, t), Vc(e, "optin", (e) => e.def.options.some((e) => e._zod.optin === "defaulted") ? "defaulted" : e.def.options.some((e) => e._zod.optin !== void 0) ? "optional" : void 0), Vc(e, "optout", (e) => e.def.options.some((e) => e._zod.optout === "optional") ? "optional" : void 0), Vc(e, "values", (e) => {
		if (e.def.options.every((e) => e._zod.values)) return new Set(e.def.options.flatMap((e) => Array.from(e._zod.values)));
	}), Vc(e, "pattern", (e) => {
		if (e.def.options.every((e) => e._zod.pattern)) {
			let t = e.def.options.map((e) => e._zod.pattern);
			return RegExp(`^(${t.map((e) => Bs(e.source)).join("|")})$`);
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
		return a ? Promise.all(o).then((t) => Md(t, r, e, i)) : Md(o, r, e, i);
	};
});
function Pd(e) {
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
var Fd = /*@__PURE__*/ U("$ZodDiscriminatedUnion", (e, t) => {
	t.inclusive = !1, Nd.init(e, t);
	let n = e._zod.parse;
	Vc(e, "propValues", (e) => {
		let t = {}, n = 0;
		for (let r of e.def.options) {
			let i = r._zod.propValues;
			if (!i || Object.keys(i).length === 0) throw Error(`Invalid discriminated union option at index "${e.def.options.indexOf(r)}"`);
			i[e.def.discriminator]?.has(void 0) && n++;
			for (let [e, n] of Object.entries(i)) {
				Object.prototype.hasOwnProperty.call(t, e) || Ws(t, e, /* @__PURE__ */ new Set());
				for (let r of n) t[e].add(r);
			}
		}
		return !e.def.unionFallback && n > 1 && t[e.def.discriminator]?.delete(void 0), t;
	}), t.options.forEach((e, n) => {
		let r = Gs(e._zod.def);
		if (r && !Object.prototype.hasOwnProperty.call(r, t.discriminator)) throw Error(`Invalid discriminated union option at index "${n}"`);
	});
	let r = Rs(() => Pd(t));
	e._zod.parse = (i, a) => {
		let o = i.value;
		if (!tc(o)) return i.issues.push({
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
}), Id = /*@__PURE__*/ U("$ZodIntersection", (e, t) => {
	Ou.init(e, t), e._zod.parse = (e, n) => {
		let r = e.value, i = t.left._zod.run({
			value: r,
			issues: []
		}, n), a = t.right._zod.run({
			value: r,
			issues: []
		}, n);
		return i instanceof Promise || a instanceof Promise ? Promise.all([i, a]).then(([t, n]) => Rd(e, t, n)) : Rd(e, i, a);
	};
});
function Ld(e, t) {
	if (e === t || e instanceof Date && t instanceof Date && +e == +t) return {
		valid: !0,
		data: e
	};
	if (rc(e) && rc(t)) {
		let n = Object.keys(t), r = Object.keys(e).filter((e) => n.indexOf(e) !== -1), i = {
			...e,
			...t
		};
		Object.prototype.hasOwnProperty.call(i, "__proto__") && delete i.__proto__;
		for (let n of r) {
			if (n === "__proto__") continue;
			let r = Ld(e[n], t[n]);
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
			let i = e[r], a = t[r], o = Ld(i, a);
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
function Rd(e, t, n) {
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
	let c = Ld(t.value, n.value);
	if (!c.valid) {
		if (xc(e)) return e;
		throw Error(`Unmergable intersection. Error path: ${JSON.stringify(c.mergeErrorPath)}`);
	}
	return e.value = c.data, e;
}
var zd = /*@__PURE__*/ U("$ZodTuple", (e, t) => {
	Ou.init(e, t);
	let n = t.items, r = Zc.memoizer;
	r?.attach(e), e._zod.parse = (i, a) => {
		let o = i.value;
		if (!Array.isArray(o)) return i.issues.push({
			input: o,
			inst: e,
			expected: "tuple",
			code: "invalid_type"
		}), i;
		i.value = r ? r.alloc(e, i, [], a) : [];
		let s = [], c = Bd(n, "optin"), l = Bd(n, "optout");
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
			})) : (u[e] = t, d && !f && t.issues.length && (f = xc(t)));
		}
		if (t.rest && !f) {
			let e = n.length - 1, r = o.slice(n.length), c = i.issues.length;
			for (let n of r) {
				if (d && i.issues.length !== c) {
					if (xc(i, c)) break;
					c = i.issues.length;
				}
				e++;
				let r = t.rest._zod.run({
					value: n,
					issues: []
				}, a);
				r instanceof Promise ? s.push(r.then((t) => Vd(t, i, e))) : Vd(r, i, e);
			}
		}
		return s.length ? Promise.all(s).then(() => Hd(u, i, n, o, l)) : Hd(u, i, n, o, l);
	};
});
function Bd(e, t) {
	for (let n = e.length - 1; n >= 0; n--) if (!(t === "optin" ? e[n]._zod.optin !== void 0 : e[n]._zod.optout === "optional")) return n + 1;
	return 0;
}
function Vd(e, t, n) {
	e.issues.length && t.issues.push(...Cc(n, e.issues)), t.value[n] = e.value;
}
function Hd(e, t, n, r, i) {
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
			t.issues.push(...Cc(a, o.issues));
		}
		t.value[a] = o.value;
	}
	for (let e = t.value.length - 1; e >= r.length && n[e]._zod.optout === "optional" && t.value[e] === void 0; e--) t.value.length = e;
	return t;
}
var Ud = /*@__PURE__*/ U("$ZodRecord", (e, t) => {
	Ou.init(e, t);
	let n = Zc.memoizer;
	n?.attach(e), e._zod.parse = (r, i) => {
		let a = r.value;
		if (!rc(a)) return r.issues.push({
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
						issues: s.issues.map((e) => Ec(e, i, Qc())),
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
					e.issues.length && r.issues.push(...Cc(n, e.issues)), r.value[l] = e.value;
				})) : (u.issues.length && r.issues.push(...Cc(n, u.issues)), r.value[l] = u.value);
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
				if (typeof n == "string" && ru.test(n) && l.issues.length) {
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
						issues: l.issues.map((e) => Ec(e, i, Qc())),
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
					e.issues.length && r.issues.push(...Cc(n, e.issues)), r.value[u] = e.value;
				})) : (d.issues.length && r.issues.push(...Cc(n, d.issues)), r.value[u] = d.value);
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
}), Wd = /*@__PURE__*/ U("$ZodEnum", (e, t) => {
	Ou.init(e, t);
	let n = Ps(t.entries), r = new Set(n);
	e._zod.values = r, Vc(e, "pattern", (e) => {
		let t = Ps(e.def.entries).filter((e) => ac.has(typeof e));
		return RegExp(t.length ? `^(${t.map((e) => oc(e.toString())).join("|")})$` : "^[^\\s\\S]$");
	}), e._zod.parse = (t, i) => {
		let a = t.value;
		return r.has(a) || t.issues.push({
			code: "invalid_value",
			values: n,
			input: a,
			inst: e
		}), t;
	};
}), Gd = /*@__PURE__*/ U("$ZodLiteral", (e, t) => {
	Ou.init(e, t);
	let n = new Set(t.values);
	e._zod.values = n, Vc(e, "pattern", (e) => {
		let t = e.def.values;
		return RegExp(t.length ? `^(${t.map((e) => typeof e == "string" ? oc(e) : e ? oc(e.toString()) : String(e)).join("|")})$` : "^[^\\s\\S]$");
	}), e._zod.parse = (r, i) => {
		let a = r.value;
		return n.has(a) || r.issues.push({
			code: "invalid_value",
			values: t.values,
			input: a,
			inst: e
		}), r;
	};
}), Kd = /*@__PURE__*/ U("$ZodTransform", (e, t) => {
	Ou.init(e, t), e._zod.optin = "optional", Zc.memoizer?.guard(e), e._zod.parse = (n, r) => {
		if (r.direction === "backward") throw new Xc(e.constructor.name);
		let i = t.transform(n.value, n);
		if (r.async) return (i instanceof Promise ? i : Promise.resolve(i)).then((e) => (n.value = e, n));
		if (i instanceof Promise) throw new Yc();
		return n.value = i, n;
	};
});
function qd(e, t) {
	return e.value = t.issues.length ? void 0 : t.value, e;
}
var Jd = /*@__PURE__*/ U("$ZodOptional", (e, t) => {
	Ou.init(e, t), Vc(e, "optin", (e) => e.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional"), e._zod.optout = "optional", Vc(e, "values", (e) => {
		let t = e.def.innerType._zod.values;
		return t ? /* @__PURE__ */ new Set([...t, void 0]) : void 0;
	}), Vc(e, "pattern", (e) => {
		let t = e.def.innerType._zod.pattern;
		return t ? RegExp(`^(${Bs(t.source)})?$`) : void 0;
	}), e._zod.parse = (e, n) => {
		if (e.value === void 0) {
			if (t.innerType._zod.optin !== "defaulted") return e;
			let r = t.innerType._zod.run({
				value: e.value,
				issues: []
			}, n);
			return r instanceof Promise ? r.then((t) => qd(e, t)) : qd(e, r);
		}
		return t.innerType._zod.run(e, n);
	};
}), Yd = /*@__PURE__*/ U("$ZodExactOptional", (e, t) => {
	Jd.init(e, t), Vc(e, "values", (e) => e.def.innerType._zod.values), Vc(e, "pattern", (e) => e.def.innerType._zod.pattern), e._zod.parse = (e, n) => t.innerType._zod.run(e, n);
}), Xd = /*@__PURE__*/ U("$ZodNullable", (e, t) => {
	Ou.init(e, t), Vc(e, "optin", (e) => e.def.innerType._zod.optin), Vc(e, "optout", (e) => e.def.innerType._zod.optout), Vc(e, "pattern", (e) => {
		let t = e.def.innerType._zod.pattern;
		return t ? RegExp(`^(${Bs(t.source)}|null)$`) : void 0;
	}), Vc(e, "values", (e) => e.def.innerType._zod.values ? /* @__PURE__ */ new Set([...e.def.innerType._zod.values, null]) : void 0), e._zod.parse = (e, n) => e.value === null ? e : t.innerType._zod.run(e, n);
}), Zd = /*@__PURE__*/ U("$ZodDefault", (e, t) => {
	Ou.init(e, t), e._zod.optin = "defaulted", Vc(e, "values", (e) => e.def.innerType._zod.values), e._zod.parse = (e, n) => {
		if (n.direction === "backward") return t.innerType._zod.run(e, n);
		if (e.value === void 0) return e.value = t.defaultValue, e;
		let r = t.innerType._zod.run(e, n);
		return r instanceof Promise ? r.then((e) => Qd(e, t)) : Qd(r, t);
	};
});
function Qd(e, t) {
	return e.value === void 0 && (e.value = t.defaultValue), e;
}
var $d = /*@__PURE__*/ U("$ZodPrefault", (e, t) => {
	Ou.init(e, t), e._zod.optin = "defaulted", Vc(e, "values", (e) => e.def.innerType._zod.values), e._zod.parse = (e, n) => (n.direction === "backward" || e.value === void 0 && (e.value = t.defaultValue), t.innerType._zod.run(e, n));
}), ef = /*@__PURE__*/ U("$ZodNonOptional", (e, t) => {
	Ou.init(e, t), Vc(e, "values", (e) => {
		let t = e.def.innerType._zod.values;
		return t ? new Set([...t].filter((e) => e !== void 0)) : void 0;
	}), e._zod.parse = (n, r) => {
		let i = t.innerType._zod.run(n, r);
		return i instanceof Promise ? i.then((t) => tf(t, e)) : tf(i, e);
	};
});
function tf(e, t) {
	return !e.issues.length && e.value === void 0 && e.issues.push({
		code: "invalid_type",
		expected: "nonoptional",
		input: e.value,
		inst: t
	}), e;
}
function nf(e, t, n, r) {
	return t.issues.length ? (e.value = n.catchValue({
		...t,
		value: e.value,
		error: { issues: t.issues.map((e) => Ec(e, r, Qc())) },
		input: e.value
	}), e) : (e.value = t.value, t.memo && (e.memo = !0), e);
}
var rf = /*@__PURE__*/ U("$ZodCatch", (e, t) => {
	Ou.init(e, t), Vc(e, "optin", (e) => e.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional"), Vc(e, "optout", (e) => e.def.innerType._zod.optout), Vc(e, "values", (e) => e.def.innerType._zod.values), e._zod.parse = (e, n) => {
		if (n.direction === "backward") return t.innerType._zod.run(e, n);
		let r = t.innerType._zod.run({
			value: e.value,
			issues: []
		}, n);
		return r instanceof Promise ? r.then((r) => nf(e, r, t, n)) : nf(e, r, t, n);
	};
}), af = /*@__PURE__*/ U("$ZodPipe", (e, t) => {
	Ou.init(e, t), Vc(e, "values", (e) => e.def.in._zod.values), Vc(e, "optin", (e) => e.def.in._zod.optin), Vc(e, "optout", (e) => e.def.out._zod.optout), Vc(e, "propValues", (e) => e.def.in._zod.propValues), e._zod.parse = (e, n) => {
		if (n.direction === "backward") {
			let r = t.out._zod.run(e, n);
			return r instanceof Promise ? r.then((e) => of(e, t.in, n)) : of(r, t.in, n);
		}
		let r = t.in._zod.run(e, n);
		return r instanceof Promise ? r.then((e) => of(e, t.out, n)) : of(r, t.out, n);
	};
});
function of(e, t, n) {
	return e.issues.some((e) => e.code !== "unrecognized_keys") ? (e.aborted = !0, e) : t._zod.run({
		value: e.value,
		issues: e.issues
	}, n);
}
var sf = /*@__PURE__*/ U("$ZodReadonly", (e, t) => {
	Ou.init(e, t), Vc(e, "propValues", (e) => e.def.innerType._zod.propValues), Vc(e, "values", (e) => e.def.innerType._zod.values), Vc(e, "optin", (e) => e.def.innerType?._zod?.optin), Vc(e, "optout", (e) => e.def.innerType?._zod?.optout), e._zod.parse = (e, n) => {
		if (n.direction === "backward") return t.innerType._zod.run(e, n);
		let r = t.innerType._zod.run(e, n);
		return r instanceof Promise ? r.then(cf) : cf(r);
	};
});
function cf(e) {
	return e.memo || (e.value = Object.freeze(e.value)), e;
}
var lf = /*@__PURE__*/ U("$ZodLazy", (e, t) => {
	Ou.init(e, t), Us(e._zod, "innerType", () => {
		let e = t;
		return e._cachedInner ||= t.getter(), e._cachedInner;
	}), Vc(e, "pattern", (e) => e.innerType?._zod?.pattern), Vc(e, "propValues", (e) => e.innerType?._zod?.propValues), Vc(e, "optin", (e) => e.innerType?._zod?.optin ?? void 0), Vc(e, "optout", (e) => e.innerType?._zod?.optout ?? void 0), e._zod.parse = (t, n) => e._zod.innerType._zod.run(t, n);
}), uf = /*@__PURE__*/ U("$ZodCustom", (e, t) => {
	cu.init(e, t), Ou.init(e, t), e._zod.parse = (e, t) => e, e._zod.check = (n) => {
		let r = n.value, i = t.fn(r);
		if (i instanceof Promise) return i.then((t) => df(t, n, r, e));
		df(i, n, r, e);
	};
});
function df(e, t, n, r) {
	if (!e) {
		let e = {
			code: "custom",
			input: n,
			inst: r,
			path: [...r._zod.def.path ?? []],
			continue: !r._zod.def.abort
		};
		r._zod.def.params && (e.params = r._zod.def.params), t.issues.push(jc(e));
	}
}
//#endregion
//#region ../../node_modules/.pnpm/zod@4.6.5/node_modules/zod/v4/core/memoizer.js
var ff = class extends Error {
	constructor() {
		super("Cannot parse a reference cycle that closes through a transform"), this.name = "ZodCyclicError";
	}
}, pf = "~memo", mf = [];
function hf(e) {
	return typeof e == "object" && !!e;
}
function gf(e) {
	return e.map((e) => e.path ? {
		...e,
		path: e.path.slice()
	} : { ...e });
}
var _f = /*@__PURE__*/ new WeakMap(), vf = 0, yf = 1, bf = 2;
function xf(e, t, n) {
	let r = _f.get(e);
	if (r !== void 0) return r ? bf : vf;
	if (t.has(e)) return bf;
	t.add(e);
	let i = vf, a = (e) => {
		if (i !== bf && e?._zod) {
			let r = xf(e, t, n);
			r > i && (i = r);
		}
	}, o = (e, r) => {
		let i = vf;
		for (let a of Reflect.ownKeys(e)) {
			let o = Object.getOwnPropertyDescriptor(e, a);
			if (r && !o.enumerable) continue;
			let s = o.get ? yf : o.value?._zod ? xf(o.value, t, n) : vf;
			s > i && (i = s);
		}
		return i;
	}, s = (e) => {
		e > i && (i = e);
	}, c = e._zod.def;
	switch (c.type) {
		case "object": {
			let e = Gs(c);
			s(e ? o(e, !0) : yf), a(c.catchall);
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
			s(r ? xf(r, t, !1) : yf);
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
	return t.delete(e), Sf(e, i);
}
function Sf(e, t) {
	return t !== yf && _f.set(e, t === bf), t;
}
function Cf(e, t) {
	let n = e.buckets.get(t);
	return n || (n = /* @__PURE__ */ new WeakMap(), e.buckets.set(t, n)), n;
}
var wf, Tf = [], Ef = {
	alloc(e, t, n) {
		let r = wf;
		if (!r) return n;
		wf = void 0;
		let i = {
			value: n,
			issues: null
		};
		return r.set(t.value, i), Tf.push(i), n;
	},
	guard(e) {
		var t;
		(t = e._zod).deferred ?? (t.deferred = []), e._zod.deferred.push(() => {
			let t = e._zod.parse, n = (e, n) => {
				if (n.direction !== "backward" && Of(n, e.value)) throw new ff();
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
					let i = xf(e, /* @__PURE__ */ new Set(), !1);
					if (i === vf) return e._zod.parse = t, e._zod.run === o && (e._zod.run = t), t(s, c);
					i === bf || r ? n = !0 : r = !0;
				}
				let l = s.value;
				if (!hf(l)) return t(s, c);
				let u = c[pf];
				u || (u = {
					buckets: /* @__PURE__ */ new WeakMap(),
					backEdges: void 0
				}, c[pf] = u);
				let d;
				i === c ? d = a : (d = Cf(u, e), i = c, a = d);
				let f = d.get(l);
				if (f) return s.value = f.value, f.issues ? f.issues.length && s.issues.push(...gf(f.issues)) : (s.memo = !0, u.backEdges ?? (u.backEdges = /* @__PURE__ */ new WeakSet()), u.backEdges.add(f.value)), s;
				wf = d;
				let p = Tf.length, m = t(s, c);
				wf = void 0;
				let h = Tf.length > p ? Tf.pop() : void 0;
				return m instanceof Promise ? m.then((e) => (h && (h.issues = e.issues.length ? gf(e.issues) : mf), e)) : (h && (h.issues = m.issues.length ? gf(m.issues) : mf), m);
			};
			e._zod.parse = o, e._zod.run === t && (e._zod.run = o);
		});
	}
};
function Df() {
	return Ef;
}
function Of(e, t) {
	let n = e[pf]?.backEdges;
	return n !== void 0 && hf(t) && n.has(t);
}
//#endregion
//#region ../../node_modules/.pnpm/zod@4.6.5/node_modules/zod/v4/locales/en.js
var kf = () => {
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
			case "invalid_type": return `Invalid input: expected ${i(e.expected)}, received ${i(Ac(e.input), e.input)}`;
			case "invalid_value": return e.values.length === 1 ? `Invalid input: expected ${cc(e.values[0])}` : `Invalid option: expected one of ${Fs(e.values, "|")}`;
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
			case "unrecognized_keys": return `Unrecognized key${e.keys.length > 1 ? "s" : ""}: ${Fs(e.keys, ", ")}`;
			case "invalid_key": return `Invalid key in ${e.origin}`;
			case "invalid_union": return e.options && Array.isArray(e.options) && e.options.length > 0 ? `Invalid discriminator value. Expected ${e.options.map((e) => `'${e}'`).join(" | ")}` : e.inclusive === !1 ? "Invalid input: more than one option matched" : "Invalid input";
			case "invalid_element": return `Invalid value in ${e.origin}`;
			default: return "Invalid input";
		}
	};
};
function Af() {
	return { localeError: kf() };
}
//#endregion
//#region ../../node_modules/.pnpm/zod@4.6.5/node_modules/zod/v4/core/registries.js
var jf, Mf = class {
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
function Nf() {
	return new Mf();
}
(jf = globalThis).__zod_globalRegistry ?? (jf.__zod_globalRegistry = Nf());
var Pf = globalThis.__zod_globalRegistry;
//#endregion
//#region ../../node_modules/.pnpm/zod@4.6.5/node_modules/zod/v4/core/api.js
function Ff(e) {
	return e.checks &&= [...e.checks], e;
}
// @__NO_SIDE_EFFECTS__
function If(e, t) {
	return new e(Ff({
		type: "string",
		...H(t)
	}));
}
// @__NO_SIDE_EFFECTS__
function Lf(e, t) {
	return new e({
		type: "string",
		format: "email",
		check: "string_format",
		abort: !1,
		...H(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Rf(e, t) {
	return new e({
		type: "string",
		format: "guid",
		check: "string_format",
		abort: !1,
		...H(t)
	});
}
// @__NO_SIDE_EFFECTS__
function zf(e, t) {
	return new e({
		type: "string",
		format: "uuid",
		check: "string_format",
		abort: !1,
		...H(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Bf(e, t) {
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
function Vf(e, t) {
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
function Hf(e, t) {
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
function Uf(e, t) {
	return new e({
		type: "string",
		format: "url",
		check: "string_format",
		abort: !1,
		...H(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Wf(e, t) {
	return new e({
		type: "string",
		format: "emoji",
		check: "string_format",
		abort: !1,
		...H(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Gf(e, t) {
	return new e({
		type: "string",
		format: "nanoid",
		check: "string_format",
		abort: !1,
		...H(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Kf(e, t) {
	return new e({
		type: "string",
		format: "cuid",
		check: "string_format",
		abort: !1,
		...H(t)
	});
}
// @__NO_SIDE_EFFECTS__
function qf(e, t) {
	return new e({
		type: "string",
		format: "cuid2",
		check: "string_format",
		abort: !1,
		...H(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Jf(e, t) {
	return new e({
		type: "string",
		format: "ulid",
		check: "string_format",
		abort: !1,
		...H(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Yf(e, t) {
	return new e({
		type: "string",
		format: "xid",
		check: "string_format",
		abort: !1,
		...H(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Xf(e, t) {
	return new e({
		type: "string",
		format: "ksuid",
		check: "string_format",
		abort: !1,
		...H(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Zf(e, t) {
	return new e({
		type: "string",
		format: "ipv4",
		check: "string_format",
		abort: !1,
		...H(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Qf(e, t) {
	return new e({
		type: "string",
		format: "ipv6",
		check: "string_format",
		abort: !1,
		...H(t)
	});
}
// @__NO_SIDE_EFFECTS__
function $f(e, t) {
	return new e({
		type: "string",
		format: "cidrv4",
		check: "string_format",
		abort: !1,
		...H(t)
	});
}
// @__NO_SIDE_EFFECTS__
function ep(e, t) {
	return new e({
		type: "string",
		format: "cidrv6",
		check: "string_format",
		abort: !1,
		...H(t)
	});
}
// @__NO_SIDE_EFFECTS__
function tp(e, t) {
	return new e({
		type: "string",
		format: "base64",
		check: "string_format",
		abort: !1,
		...H(t)
	});
}
// @__NO_SIDE_EFFECTS__
function np(e, t) {
	return new e({
		type: "string",
		format: "base64url",
		check: "string_format",
		abort: !1,
		...H(t)
	});
}
// @__NO_SIDE_EFFECTS__
function rp(e, t) {
	return new e({
		type: "string",
		format: "e164",
		check: "string_format",
		abort: !1,
		...H(t)
	});
}
// @__NO_SIDE_EFFECTS__
function ip(e, t) {
	return new e({
		type: "string",
		format: "jwt",
		check: "string_format",
		abort: !1,
		...H(t)
	});
}
// @__NO_SIDE_EFFECTS__
function ap(e, t) {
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
function op(e, t) {
	return new e({
		type: "string",
		format: "date",
		check: "string_format",
		...H(t)
	});
}
// @__NO_SIDE_EFFECTS__
function sp(e, t) {
	return new e({
		type: "string",
		format: "time",
		check: "string_format",
		precision: null,
		...H(t)
	});
}
// @__NO_SIDE_EFFECTS__
function cp(e, t) {
	return new e({
		type: "string",
		format: "duration",
		check: "string_format",
		...H(t)
	});
}
// @__NO_SIDE_EFFECTS__
function lp(e, t) {
	return new e(Ff({
		type: "number",
		checks: [],
		...H(t)
	}));
}
// @__NO_SIDE_EFFECTS__
function up(e, t) {
	return new e({
		type: "number",
		check: "number_format",
		abort: !1,
		format: "safeint",
		...H(t)
	});
}
// @__NO_SIDE_EFFECTS__
function dp(e, t) {
	return new e({
		type: "boolean",
		...H(t)
	});
}
// @__NO_SIDE_EFFECTS__
function fp(e, t) {
	return new e({
		type: "null",
		...H(t)
	});
}
// @__NO_SIDE_EFFECTS__
function pp(e) {
	return new e({ type: "unknown" });
}
// @__NO_SIDE_EFFECTS__
function mp(e, t) {
	return new e({
		type: "never",
		...H(t)
	});
}
// @__NO_SIDE_EFFECTS__
function hp(e, t) {
	return new du({
		check: "less_than",
		...H(t),
		value: e,
		inclusive: !1
	});
}
// @__NO_SIDE_EFFECTS__
function gp(e, t) {
	return new du({
		check: "less_than",
		...H(t),
		value: e,
		inclusive: !0
	});
}
// @__NO_SIDE_EFFECTS__
function _p(e, t) {
	return new fu({
		check: "greater_than",
		...H(t),
		value: e,
		inclusive: !1
	});
}
// @__NO_SIDE_EFFECTS__
function vp(e, t) {
	return new fu({
		check: "greater_than",
		...H(t),
		value: e,
		inclusive: !0
	});
}
// @__NO_SIDE_EFFECTS__
function yp(e, t) {
	return new pu({
		check: "multiple_of",
		...H(t),
		value: e
	});
}
// @__NO_SIDE_EFFECTS__
function bp(e, t) {
	return new hu({
		check: "max_length",
		...H(t),
		maximum: e
	});
}
// @__NO_SIDE_EFFECTS__
function xp(e, t) {
	return new gu({
		check: "min_length",
		...H(t),
		minimum: e
	});
}
// @__NO_SIDE_EFFECTS__
function Sp(e, t) {
	return new _u({
		check: "length_equals",
		...H(t),
		length: e
	});
}
// @__NO_SIDE_EFFECTS__
function Cp(e, t) {
	return new yu({
		check: "string_format",
		format: "regex",
		...H(t),
		pattern: e
	});
}
// @__NO_SIDE_EFFECTS__
function wp(e) {
	return new bu({
		check: "string_format",
		format: "lowercase",
		...H(e)
	});
}
// @__NO_SIDE_EFFECTS__
function Tp(e) {
	return new xu({
		check: "string_format",
		format: "uppercase",
		...H(e)
	});
}
// @__NO_SIDE_EFFECTS__
function Ep(e, t) {
	return new Su({
		check: "string_format",
		format: "includes",
		...H(t),
		includes: e
	});
}
// @__NO_SIDE_EFFECTS__
function Dp(e, t) {
	return new Cu({
		check: "string_format",
		format: "starts_with",
		...H(t),
		prefix: e
	});
}
// @__NO_SIDE_EFFECTS__
function Op(e, t) {
	return new wu({
		check: "string_format",
		format: "ends_with",
		...H(t),
		suffix: e
	});
}
// @__NO_SIDE_EFFECTS__
function kp(e) {
	return new Tu({
		check: "overwrite",
		tx: e
	});
}
// @__NO_SIDE_EFFECTS__
function Ap(e) {
	return /* @__PURE__ */ kp((t) => t.normalize(e));
}
// @__NO_SIDE_EFFECTS__
function jp() {
	return /* @__PURE__ */ kp((e) => e.trim());
}
// @__NO_SIDE_EFFECTS__
function Mp() {
	return /* @__PURE__ */ kp((e) => e.toLowerCase());
}
// @__NO_SIDE_EFFECTS__
function Np() {
	return /* @__PURE__ */ kp((e) => e.toUpperCase());
}
// @__NO_SIDE_EFFECTS__
function Pp() {
	return /* @__PURE__ */ kp((e) => $s(e));
}
// @__NO_SIDE_EFFECTS__
function Fp(e, t, n) {
	return new e({
		type: "array",
		element: t,
		...H(n)
	});
}
// @__NO_SIDE_EFFECTS__
function Ip(e, t, n) {
	return new e({
		type: "custom",
		check: "custom",
		fn: t,
		...H(n)
	});
}
// @__NO_SIDE_EFFECTS__
function Lp(e, t) {
	let n = /* @__PURE__ */ Rp((t) => (t.addIssue = (e) => {
		if (typeof e == "string") t.issues.push(jc(e, t.value, n._zod.def));
		else {
			let r = e;
			r.fatal && (r.continue = !1), r.code ??= "custom", "input" in r || (r.input = t.value), r.inst ??= n, r.continue ??= !n._zod.def.abort, t.issues.push(jc(r));
		}
	}, e(t.value, t)), t);
	return n;
}
// @__NO_SIDE_EFFECTS__
function Rp(e, t) {
	let n = new cu({
		check: "custom",
		...H(t)
	});
	return n._zod.check = e, n;
}
//#endregion
//#region ../../node_modules/.pnpm/zod@4.6.5/node_modules/zod/v4/core/to-json-schema.js
function zp(e, ...t) {
	for (let n of t) for (let t of Reflect.ownKeys(n)) Object.prototype.propertyIsEnumerable.call(n, t) && Ws(e, t, n[t]);
	return e;
}
function Bp(e) {
	let t = e?.target ?? "draft-2020-12";
	return t === "draft-4" && (t = "draft-04"), t === "draft-7" && (t = "draft-07"), {
		processors: e.processors ?? {},
		metadataRegistry: e?.metadata ?? Pf,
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
function Vp(e, t, n, r, i) {
	let a = typeof t.unrepresentable == "function" ? t.unrepresentable({
		zodSchema: e,
		path: r.path,
		message: i
	}) : t.unrepresentable;
	if (a === "any") return !1;
	if (a === void 0 || a === "throw") throw Error(i);
	return Object.assign(n, a), !0;
}
function Hp(e, t, n = {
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
		a && (o.ref ||= a, Hp(a, t, r), t.seen.get(a).isParent = !0);
	}
	let c = t.metadataRegistry.get(e);
	return c && zp(o.schema, c), t.io === "input" && Qp(e) && (delete o.schema.examples, delete o.schema.default), t.io === "input" && "_prefault" in o.schema && ((r = o.schema).default ?? (r.default = o.schema._prefault)), delete o.schema._prefault, t.seen.get(e).schema;
}
function Up(e) {
	return e.replace(/~/g, "~0").replace(/\//g, "~1");
}
function Wp(e, t) {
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
				ref: `${i("__shared")}#/${r}/${Up(a)}`
			};
		}
		let i = `#/${r}/`;
		if (t[1] === n && !t[1].schema.id) return { ref: "#" };
		let a = t[1].schema.id ?? `__schema${e.counter++}`;
		return {
			defId: a,
			ref: i + Up(a)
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
function Gp(e) {
	let t = e.anyOf;
	if (!Array.isArray(t) || t.length === 0 || e.type !== void 0) return;
	let n = [];
	for (let e of t) {
		if (!e || typeof e != "object") return;
		Gp(e);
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
var Kp = /* @__PURE__ */ new Set([
	"type",
	"properties",
	"required",
	"additionalProperties"
]), qp = ["oneOf", "anyOf"];
function Jp(e) {
	let t = e.additionalProperties;
	return t === void 0 || t === !1 || typeof t != "object" || !t ? null : Object.keys(t).length ? t : null;
}
function Yp(e) {
	let t = [];
	for (let n of e) {
		if (typeof n != "object" || n.type !== "object") return null;
		for (let e in n) if (!Kp.has(e)) return null;
		t.push(n);
	}
	let n = {}, r = /* @__PURE__ */ new Set();
	for (let e of t) {
		for (let r in e.properties) {
			if (Object.prototype.hasOwnProperty.call(n, r)) continue;
			let e = [];
			for (let n of t) {
				let t = n.properties?.[r] ?? Jp(n);
				t != null && (e.some((e) => JSON.stringify(e) === JSON.stringify(t)) || e.push(t));
			}
			Ws(n, r, e.length === 1 ? e[0] : Yp(e) ?? { allOf: e });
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
			let t = Jp(n);
			t && !e.some((e) => JSON.stringify(e) === JSON.stringify(t)) && e.push(t);
		}
		e.length === 1 ? i.additionalProperties = e[0] : e.length > 1 && (i.additionalProperties = { allOf: e });
	}
	return i;
}
function Xp(e) {
	let t = e.allOf;
	if (!Array.isArray(t) || t.length < 2) return;
	for (let t of Kp) if (t in e) return;
	let n = t.filter((e) => qp.some((t) => Array.isArray(e[t]))), r = null;
	if (!n.length) r = Yp(t);
	else {
		let e = n[0], i = qp.find((t) => Array.isArray(e[t]));
		if (Object.keys(e).length !== 1) return;
		let a = t.filter((t) => t !== e), o = e[i].map((e) => Yp([...a, e]));
		if (o.some((e) => !e)) return;
		r = { [i]: o };
	}
	r && (delete e.allOf, zp(e, r));
}
function Zp(e, t) {
	let n = e.seen.get(t);
	if (!n) throw Error("Unprocessed schema. This is a bug in Zod.");
	let r = (t) => {
		let n = e.seen.get(t);
		if (n.ref === null) return;
		let i = n.def ?? n.schema, a = { ...i }, o = n.ref;
		if (n.ref = null, o) {
			r(o);
			let n = e.seen.get(o), s = n.schema;
			if (s.$ref && (e.target === "draft-07" || e.target === "draft-04" || e.target === "openapi-3.0") ? (i.allOf = i.allOf ?? [], i.allOf.push(s)) : zp(i, s), zp(i, a), t._zod.parent === o) for (let e in i) e !== "$ref" && e !== "allOf" && (e in a || delete i[e]);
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
		if (e.target !== "openapi-3.0") for (let t of e.seen.entries()) Gp(t[1].def ?? t[1].schema);
		for (let t of e.deferred) t();
		if (e.intersections.length) {
			let t = /* @__PURE__ */ new Map();
			for (let n of e.seen.values()) for (let e of [n.schema, n.def]) {
				let n = e?.allOf;
				if (!Array.isArray(n)) continue;
				let r = t.get(n);
				r ? r.push(e) : t.set(n, [e]);
			}
			for (let n of e.intersections) for (let e of t.get(n) ?? []) Xp(e);
		}
	}
	let i = {};
	if (e.target === "draft-2020-12" ? i.$schema = "https://json-schema.org/draft/2020-12/schema" : e.target === "draft-07" ? i.$schema = "http://json-schema.org/draft-07/schema#" : e.target === "draft-04" ? i.$schema = "http://json-schema.org/draft-04/schema#" : e.target, e.external?.uri) {
		let n = e.external.registry.get(t)?.id;
		if (!n) throw Error("Schema is missing an `id` property");
		i.$id = e.external.uri(n);
	}
	zp(i, n.defId ? n.schema : n.def ?? n.schema);
	let a = e.metadataRegistry.get(t)?.id;
	a !== void 0 && i.id === a && delete i.id;
	let o = e.external?.defs ?? {};
	if (!e.external || e.sharedEmitDoneFor !== e.external) for (let t of e.seen.entries()) {
		let e = t[1];
		e.def && e.defId && (e.def.id === e.defId && delete e.def.id, Ws(o, e.defId, e.def));
	}
	e.external && (e.sharedEmitDoneFor = e.external), e.external || Object.keys(o).length > 0 && (e.target === "draft-2020-12" ? i.$defs = o : i.definitions = o);
	try {
		let n = JSON.parse(JSON.stringify(i));
		return Object.defineProperty(n, "~standard", {
			value: {
				...t["~standard"],
				jsonSchema: {
					input: em(t, "input", e.processors),
					output: em(t, "output", e.processors)
				}
			},
			enumerable: !1,
			writable: !1
		}), n;
	} catch {
		throw Error("Error converting schema to JSON.");
	}
}
function Qp(e, t) {
	let n = t ?? { seen: /* @__PURE__ */ new Set() };
	if (n.seen.has(e)) return !1;
	n.seen.add(e);
	let r = e._zod.def;
	if (r.type === "transform") return !0;
	if (r.type === "array") return Qp(r.element, n);
	if (r.type === "set") return Qp(r.valueType, n);
	if (r.type === "lazy") return Qp(r.getter(), n);
	if (r.type === "promise" || r.type === "optional" || r.type === "nonoptional" || r.type === "nullable" || r.type === "readonly" || r.type === "default" || r.type === "prefault" || r.type === "catch") return Qp(r.innerType, n);
	if (r.type === "intersection") return Qp(r.left, n) || Qp(r.right, n);
	if (r.type === "record" || r.type === "map") return Qp(r.keyType, n) || Qp(r.valueType, n);
	if (r.type === "pipe") return e._zod.traits.has("$ZodCodec") ? !0 : Qp(r.in, n) || Qp(r.out, n);
	if (r.type === "object") {
		for (let e in r.shape) if (Qp(r.shape[e], n)) return !0;
		return !1;
	}
	if (r.type === "union") {
		for (let e of r.options) if (Qp(e, n)) return !0;
		return !1;
	}
	if (r.type === "tuple") {
		for (let e of r.items) if (Qp(e, n)) return !0;
		return !!(r.rest && Qp(r.rest, n));
	}
	return !1;
}
var $p = (e, t = {}) => (n) => {
	let r = Bp({
		...n,
		processors: t
	});
	return Hp(e, r), Wp(r, e), Zp(r, e);
}, em = (e, t, n = {}) => (r) => {
	let { libraryOptions: i, target: a } = r ?? {}, o = Bp({
		...i ?? {},
		target: a,
		io: t,
		processors: n
	});
	return Hp(e, o), Wp(o, e), Zp(o, e);
}, tm = (e, t, n) => {
	(e[t] === void 0 || n > e[t]) && (e[t] = n);
}, nm = (e, t, n) => {
	(e[t] === void 0 || n < e[t]) && (e[t] = n);
}, rm = (e, t) => {
	tm(e, "minimum", t), nm(e, "maximum", t);
}, im = (e, t) => {
	e.multipleOf ??= [], e.multipleOf.includes(t) || e.multipleOf.push(t);
}, am = (e, t) => {
	e.patterns ??= /* @__PURE__ */ new Set(), e.patterns.add(t);
}, om = (e, t) => {
	e.mime = e.mime ? e.mime.filter((e) => t.includes(e)) : [...t];
}, sm = (e, t) => {
	e.format = t, t.includes("int") && (e.isInt = !0);
}, cm = (e, t) => tm(e, "minimum", t.minimum), lm = (e, t) => nm(e, "maximum", t.maximum), um = (e) => (t, n) => {
	sm(t, n.format);
	let [r, i] = e[n.format];
	tm(t, "minimum", r), nm(t, "maximum", i);
}, dm = {
	greater_than: (e, t) => tm(e, t.inclusive ? "minimum" : "exclusiveMinimum", t.value),
	less_than: (e, t) => nm(e, t.inclusive ? "maximum" : "exclusiveMaximum", t.value),
	multiple_of: (e, t) => im(e, t.value),
	number_format: um(uc),
	bigint_format: um(dc),
	min_length: cm,
	max_length: lm,
	length_equals: (e, t) => rm(e, t.length),
	min_size: cm,
	max_size: lm,
	size_equals: (e, t) => rm(e, t.size),
	string_format: (e, t) => {
		sm(e, t.format), t.pattern && am(e, t.pattern), (t.format === "base64" || t.format === "base64url") && (e.contentEncoding = t.format), (t.local || t.precision === -1) && (e.laxFormat = !0);
	},
	mime_type: (e, t) => om(e, t.mime)
};
function fm(e) {
	let t = {}, n = e._zod.def, r = e._zod.traits.has("$ZodCheck") ? [e, ...n.checks ?? []] : n.checks ?? [];
	for (let e of r) dm[e._zod.def.check]?.(t, e._zod.def);
	let i = e._zod.bag;
	i.minimum !== void 0 && tm(t, "minimum", i.minimum), i.exclusiveMinimum !== void 0 && tm(t, "exclusiveMinimum", i.exclusiveMinimum), i.maximum !== void 0 && nm(t, "maximum", i.maximum), i.exclusiveMaximum !== void 0 && nm(t, "exclusiveMaximum", i.exclusiveMaximum), i.multipleOf !== void 0 && im(t, i.multipleOf), i.format !== void 0 && (t.format ??= i.format, i.format.includes("int") && (t.isInt = !0)), i.mime && om(t, i.mime);
	for (let e of i.patterns ?? []) am(t, e);
	return t;
}
var pm = {
	guid: "uuid",
	url: "uri",
	datetime: "date-time",
	json_string: "json-string",
	regex: ""
}, mm = /* @__PURE__ */ new Map([[ud, Gl], [fd, Kl]]), hm = (e) => mm.get(e) ?? e, gm = (e, t, n, r) => {
	let i = n;
	i.type = "string";
	let { minimum: a, maximum: o, format: s, patterns: c, contentEncoding: l, laxFormat: u } = fm(e);
	if (typeof a == "number" && (i.minLength = a), typeof o == "number" && (i.maxLength = o), s && (i.format = pm[s] ?? s, i.format === "" && delete i.format, (s === "time" || u) && delete i.format), l && (i.contentEncoding = l), c && c.size > 0) {
		let e = [...c].map(hm);
		e.length === 1 ? i.pattern = e[0].source : e.length > 1 && (i.allOf = [...e.map((e) => ({
			...t.target === "draft-07" || t.target === "draft-04" || t.target === "openapi-3.0" ? { type: "string" } : {},
			pattern: e.source
		}))]);
	}
}, _m = (e, t, n, r) => {
	let i = n, { minimum: a, maximum: o, multipleOf: s, exclusiveMaximum: c, exclusiveMinimum: l, isInt: u } = fm(e);
	i.type = u ? "integer" : "number";
	let d = typeof l == "number" && l >= (a ?? -Infinity), f = typeof c == "number" && c <= (o ?? Infinity), p = t.target === "draft-04" || t.target === "openapi-3.0";
	if (d ? p ? (i.minimum = l, i.exclusiveMinimum = !0) : i.exclusiveMinimum = l : typeof a == "number" && (i.minimum = a), f ? p ? (i.maximum = c, i.exclusiveMaximum = !0) : i.exclusiveMaximum = c : typeof o == "number" && (i.maximum = o), s) {
		let n = /* @__PURE__ */ new Set();
		for (let a of s) Number.isFinite(a) && a !== 0 ? n.add(Math.abs(a)) : Vp(e, t, i, r, `A multipleOf divisor of ${a} cannot be represented in JSON Schema`);
		let [a, ...o] = n;
		a !== void 0 && (i.multipleOf = a), o.length && (i.allOf = [...i.allOf ?? [], ...o.map((e) => ({ multipleOf: e }))]);
	}
}, vm = (e, t, n, r) => {
	n.type = "boolean";
}, ym = (e, t, n, r) => {
	t.target === "openapi-3.0" ? (n.type = "string", n.nullable = !0, n.enum = [null]) : n.type = "null";
}, bm = (e, t, n, r) => {
	n.not = {};
}, xm = (e, t, n, r) => {
	let i = e._zod.def, a = Ps(i.entries);
	a.length === 0 ? n.not = {} : (a.every((e) => typeof e == "number") && (n.type = "number"), a.every((e) => typeof e == "string") && (n.type = "string"), n.enum = a);
}, Sm = (e, t, n, r) => {
	let i = e._zod.def;
	if (i.values.length === 0) {
		n.not = {};
		return;
	}
	let a = [];
	for (let o of i.values) if (o === void 0) {
		if (Vp(e, t, n, r, "Literal `undefined` cannot be represented in JSON Schema")) return;
	} else if (typeof o == "bigint") {
		if (Vp(e, t, n, r, "BigInt literals cannot be represented in JSON Schema")) return;
		a.push(Number(o));
	} else a.push(o);
	if (a.length !== 0) {
		if (a.length === 1) {
			let e = a[0];
			n.type = e === null ? "null" : typeof e, t.target === "draft-04" || t.target === "openapi-3.0" ? n.enum = [e] : n.const = e;
		} else a.every((e) => typeof e == "number") && (n.type = "number"), a.every((e) => typeof e == "string") && (n.type = "string"), a.every((e) => typeof e == "boolean") && (n.type = "boolean"), a.every((e) => e === null) && (n.type = "null"), n.enum = a;
	}
}, Cm = (e, t, n, r) => {
	Vp(e, t, n, r, "Custom types cannot be represented in JSON Schema");
}, wm = (e, t, n, r) => {
	Vp(e, t, n, r, "Transforms cannot be represented in JSON Schema");
}, Tm = (e, t, n, r) => {
	let i = n, a = e._zod.def, { minimum: o, maximum: s } = fm(e);
	typeof o == "number" && (i.minItems = o), typeof s == "number" && (i.maxItems = s), i.type = "array", i.items = Hp(a.element, t, {
		...r,
		path: [...r.path, "items"]
	});
};
function Em(e) {
	let t = e._zod.def;
	return t.type === "pipe" && t.in._zod.traits.has("$ZodTransform") ? Em(t.out) : t.type === "catch" ? Em(t.innerType) : e._zod.optin;
}
var Dm = (e, t, n, r) => {
	let i = n, a = e._zod.def, o = a.shape;
	if (Object.getOwnPropertySymbols(o).length && Vp(e, t, i, r, "Symbol keys cannot be represented in JSON Schema")) return;
	i.type = "object", i.properties = {};
	for (let e in o) Ws(i.properties, e, Hp(o[e], t, {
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
		(t.io === "input" ? Em(n) === void 0 : n._zod.optout === void 0) && s.push(e);
	}
	s.length > 0 && (i.required = s), a.catchall?._zod.def.type === "never" ? i.additionalProperties = !1 : a.catchall ? a.catchall && (i.additionalProperties = Hp(a.catchall, t, {
		...r,
		path: [...r.path, "additionalProperties"]
	})) : t.io === "output" && (i.additionalProperties = !1);
}, Om = (e, t, n, r) => {
	let i = e._zod.def, a = i.inclusive === !1, o = i.options.map((e, n) => Hp(e, t, {
		...r,
		path: [
			...r.path,
			a ? "oneOf" : "anyOf",
			n
		]
	}));
	a ? n.oneOf = o : n.anyOf = o;
}, km = (e, t, n, r) => {
	let i = e._zod.def, a = Hp(i.left, t, {
		...r,
		path: [
			...r.path,
			"allOf",
			0
		]
	}), o = Hp(i.right, t, {
		...r,
		path: [
			...r.path,
			"allOf",
			1
		]
	}), s = (e) => "allOf" in e && Object.keys(e).length === 1, c = [...s(a) ? a.allOf : [a], ...s(o) ? o.allOf : [o]];
	n.allOf = c, t.intersections.push(c);
}, Am = (e, t, n, r) => {
	let i = n, a = e._zod.def;
	i.type = "array";
	let o = t.target === "draft-2020-12" ? "prefixItems" : "items", s = t.target === "draft-2020-12" || t.target === "openapi-3.0" ? "items" : "additionalItems", c = a.items.map((e, n) => Hp(e, t, {
		...r,
		path: [
			...r.path,
			o,
			n
		]
	})), l = a.rest ? Hp(a.rest, t, {
		...r,
		path: [
			...r.path,
			s,
			...t.target === "openapi-3.0" ? [a.items.length] : []
		]
	}) : null, u = a.items.length;
	for (; u > 0;) {
		let e = a.items[u - 1];
		if (!(t.io === "input" ? Em(e) !== void 0 : e._zod.optout === "optional")) break;
		u--;
	}
	let d = a.items.length, f = !a.rest;
	t.target === "draft-2020-12" ? (i.prefixItems = c, f ? i.items = !1 : l && (i.items = l), u > 0 && (i.minItems = u), f && (i.maxItems = d)) : t.target === "openapi-3.0" ? (i.items = { anyOf: c }, l && i.items.anyOf.push(l), u > 0 && (i.minItems = u), f && (i.maxItems = d)) : (i.items = c, f ? i.additionalItems = !1 : l && (i.additionalItems = l), u > 0 && (i.minItems = u), f && (i.maxItems = d));
	let { minimum: p, maximum: m } = fm(e);
	typeof p == "number" && (i.minItems = p), typeof m == "number" && (i.maxItems = m);
};
function jm(e, t, n) {
	if (t.$ref) {
		if (n.has(t)) return t;
		n.add(t);
		let r = e.get(t)?.def;
		if (!r) return t;
		let i = jm(e, r, n);
		return i === r ? t : i;
	}
	for (let r of ["anyOf", "oneOf"]) {
		let i = t[r];
		if (!Array.isArray(i)) continue;
		let a = i.map((t) => jm(e, t, n));
		a.some((e, t) => e !== i[t]) && (t = {
			...t,
			[r]: a
		});
	}
	let r = Array.isArray(t.type) ? t.type : [t.type], i = !r.includes("string") && r.some((e) => e === "number" || e === "integer"), a = t.enum ?? (t.const === void 0 ? void 0 : [t.const]);
	if (!i && !a?.some((e) => typeof e == "number")) return t;
	let { minimum: o, maximum: s, exclusiveMinimum: c, exclusiveMaximum: l, multipleOf: u, format: d, id: f, ...p } = t;
	return p.enum ? p.enum = p.enum.map((e) => typeof e == "number" ? String(e) : e) : typeof p.const == "number" && (p.const = String(p.const)), i && (p.type = "string", a || (p.pattern = (r.includes("number") ? ru : nu).source)), p;
}
var Mm = /* @__PURE__ */ new WeakMap();
function Nm(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e.seen.values()) n.def && !t.has(n.schema) && t.set(n.schema, n);
	let n = /* @__PURE__ */ new Map();
	for (let r of Mm.get(e) ?? []) {
		let i = e.seen.get(r), a = (i?.def ?? i?.schema)?.propertyNames;
		if (!a || a === !0 || n.has(a)) continue;
		let o = jm(t, a, /* @__PURE__ */ new Set());
		o !== a && n.set(a, o);
	}
	if (n.size) for (let t of e.seen.values()) for (let e of [t.schema, t.def]) {
		let t = e && n.get(e.propertyNames);
		t && (e.propertyNames = t);
	}
}
var Pm = (e, t, n, r) => {
	let i = n, a = e._zod.def;
	i.type = "object";
	let o = a.keyType, s = fm(o).patterns;
	if (a.mode === "loose" && s && s.size > 0) {
		let e = Hp(a.valueType, t, {
			...r,
			path: [
				...r.path,
				"patternProperties",
				"*"
			]
		});
		i.patternProperties = {};
		for (let t of s) Ws(i.patternProperties, hm(t).source, e);
	} else {
		if (t.target === "draft-07" || t.target === "draft-2020-12") {
			i.propertyNames = Hp(a.keyType, t, {
				...r,
				path: [...r.path, "propertyNames"]
			});
			let n = Mm.get(t);
			n || (n = [], Mm.set(t, n), t.deferred.push(() => Nm(t))), n.push(e);
		}
		i.additionalProperties = Hp(a.valueType, t, {
			...r,
			path: [...r.path, "additionalProperties"]
		});
	}
	let c = o._zod.values, l = t.io === "input" && Em(a.valueType) !== void 0;
	if (c && !a.partial && !l) {
		let e = [...c].filter((e) => typeof e == "string" || typeof e == "number");
		e.length > 0 && (i.required = e.map(String));
	}
}, Fm = (e, t, n, r) => {
	let i = e._zod.def, a = Hp(i.innerType, t, r), o = t.seen.get(e);
	t.target === "openapi-3.0" ? (o.ref = i.innerType, n.nullable = !0) : n.anyOf = [a, { type: "null" }];
}, Im = (e, t, n, r) => {
	let i = e._zod.def;
	Hp(i.innerType, t, r);
	let a = t.seen.get(e);
	a.ref = i.innerType;
}, Lm = Symbol();
function Rm(e, t, n, r, i) {
	let a = !1, o = JSON.stringify(e, (e, t) => typeof t == "bigint" ? (a = !0, null) : t);
	return a ? (Vp(t, n, r, i, "BigInt defaults cannot be represented in JSON Schema"), Lm) : JSON.parse(o);
}
var zm = (e, t, n, r) => {
	let i = e._zod.def;
	Hp(i.innerType, t, r);
	let a = t.seen.get(e);
	a.ref = i.innerType;
	let o = Rm(i.defaultValue, e, t, n, r);
	o !== Lm && (n.default = o);
}, Bm = (e, t, n, r) => {
	let i = e._zod.def;
	Hp(i.innerType, t, r);
	let a = t.seen.get(e);
	if (a.ref = i.innerType, t.io !== "input") return;
	let o = Rm(i.defaultValue, e, t, n, r);
	o !== Lm && (n._prefault = o);
}, Vm = (e, t, n, r) => {
	let i = e._zod.def;
	Hp(i.innerType, t, r);
	let a = t.seen.get(e);
	a.ref = i.innerType;
	let o;
	try {
		o = i.catchValue(void 0);
	} catch {
		Vp(e, t, n, r, "Dynamic catch values are not supported in JSON Schema");
		return;
	}
	n.default = o;
}, Hm = (e, t, n, r) => {
	let i = e._zod.def, a = i.in._zod.traits.has("$ZodTransform"), o = t.io === "input" ? a ? i.out : i.in : i.out;
	Hp(o, t, r);
	let s = t.seen.get(e);
	s.ref = o;
}, Um = (e, t, n, r) => {
	let i = e._zod.def;
	Hp(i.innerType, t, r);
	let a = t.seen.get(e);
	a.ref = i.innerType, n.readOnly = !0;
}, Wm = (e, t, n, r) => {
	let i = e._zod.def;
	Hp(i.innerType, t, r);
	let a = t.seen.get(e);
	a.ref = i.innerType;
}, Gm = (e, t, n, r) => {
	let i = e._zod.innerType;
	Hp(i, t, r);
	let a = t.seen.get(e);
	a.ref = i;
}, Km = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]);
function qm(e, t, n) {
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
var Jm = /*@__PURE__*/ U("ZodError", (e, t) => {
	al.init(e, t), e.name = "ZodError";
	let n = Object.getPrototypeOf(e);
	Km.has(n) || (Km.add(n), qm(n, "format", (e) => (t) => cl(e, t)), qm(n, "flatten", (e) => (t) => sl(e, t)), qm(n, "addIssue", (e) => (t) => {
		e.issues.push(t), e.message = JSON.stringify(e.issues, Is, 2);
	}), qm(n, "addIssues", (e) => (t) => {
		e.issues.push(...t), e.message = JSON.stringify(e.issues, Is, 2);
	}), Object.defineProperty(n, "isEmpty", {
		configurable: !0,
		enumerable: !1,
		get() {
			return this.issues.length === 0;
		}
	}));
}, void 0, { Parent: Error }), Ym = /* @__PURE__ */ ul(Jm), Xm = /* @__PURE__ */ dl(Jm), Zm = /* @__PURE__ */ fl(Jm), Qm = /* @__PURE__ */ ml(Jm), $m = /* @__PURE__ */ bl(Jm), eh = /* @__PURE__ */ xl(Jm), th = /* @__PURE__ */ Sl(Jm), nh = /* @__PURE__ */ Cl(Jm), rh = /* @__PURE__ */ wl(Jm), ih = /* @__PURE__ */ Tl(Jm), ah = /* @__PURE__ */ El(Jm), oh = /* @__PURE__ */ Dl(Jm);
//#endregion
//#region ../../node_modules/.pnpm/zod@4.6.5/node_modules/zod/v4/classic/schemas.js
function sh() {
	Zc.localeError || Qc(Af());
}
function ch() {
	Zc.memoizer || Qc({ memoizer: Df() });
}
var lh = /*@__PURE__*/ U("ZodType", (e, t) => (sh(), Ou.init(e, t), e.def = t, e.type = t.type, e), {
	check(...e) {
		let t = this.def;
		return this.clone(Zs(t, { checks: [...t.checks ?? [], ...e.map((e) => typeof e == "function" ? { _zod: {
			check: e,
			def: { check: "custom" },
			onattach: []
		} } : e)] }), { parent: !0 });
	},
	with(...e) {
		return this.check(...e);
	},
	clone(e, t) {
		return sc(this, e, t);
	},
	brand() {
		return this;
	},
	register(e, t) {
		return e.add(this, t), this;
	},
	refine(e, t) {
		return this.check(Ag(e, t));
	},
	superRefine(e, t) {
		return this.check(jg(e, t));
	},
	overwrite(e) {
		return this.check(/* @__PURE__ */ kp(e));
	},
	optional() {
		return ug(this);
	},
	exactOptional() {
		return fg(this);
	},
	nullable() {
		return mg(this);
	},
	nullish() {
		return ug(mg(this));
	},
	nonoptional(e) {
		return bg(this, e);
	},
	array() {
		return q(this);
	},
	or(e) {
		return Xh([this, e]);
	},
	and(e) {
		return eg(this, e);
	},
	transform(e) {
		return wg(this, cg(e));
	},
	default(e) {
		return gg(this, e);
	},
	prefault(e) {
		return vg(this, e);
	},
	catch(e) {
		return Sg(this, e);
	},
	pipe(e) {
		return wg(this, e);
	},
	readonly() {
		return Eg(this);
	},
	describe(e) {
		let t = this.clone();
		return Pf.add(t, { description: e }), t;
	},
	meta(...e) {
		if (e.length === 0) return Pf.get(this);
		let t = this.clone();
		return Pf.add(t, e[0]), t;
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
		return Pc(this, "~standard", {
			...ju(this),
			jsonSchema: {
				input: em(this, "input"),
				output: em(this, "output")
			}
		});
	},
	set "~standard"(e) {
		Nc(this, "~standard", e);
	},
	parse: function e(t, n) {
		return Ym(this, t, n, { callee: e });
	},
	parseAsync: async function e(t, n) {
		return await Xm(this, t, n, { callee: e });
	},
	safeParse(e, t) {
		return Zm(this, e, t);
	},
	async safeParseAsync(e, t) {
		return Qm(this, e, t);
	},
	get spa() {
		return this?.safeParseAsync;
	},
	set spa(e) {
		Nc(this, "spa", e);
	},
	validate(e, t) {
		return _l(this, e, t);
	},
	validateAsync(e, t) {
		return yl(this, e, t);
	},
	encode: function e(t, n) {
		return $m(this, t, n, { callee: e });
	},
	decode: function e(t, n) {
		return eh(this, t, n, { callee: e });
	},
	encodeAsync: async function e(t, n) {
		return await th(this, t, n, { callee: e });
	},
	decodeAsync: async function e(t, n) {
		return await nh(this, t, n, { callee: e });
	},
	safeEncode(e, t) {
		return rh(this, e, t);
	},
	safeDecode(e, t) {
		return ih(this, e, t);
	},
	async safeEncodeAsync(e, t) {
		return ah(this, e, t);
	},
	async safeDecodeAsync(e, t) {
		return oh(this, e, t);
	},
	toJSONSchema(e) {
		return $p(this, {})(e);
	},
	get description() {
		return Pf.get(this)?.description;
	},
	get _def() {
		return this._zod.def;
	}
}), uh = /*@__PURE__*/ U("_ZodString", (e, t) => {
	Mu.init(e, t), lh.init(e, t), e._zod.processJSONSchema = (t, n, r) => gm(e, t, n, r);
}, /*@__PURE__*/ Fc({
	format: (e) => fm(e).format ?? null,
	minLength: (e) => fm(e).minimum ?? null,
	maxLength: (e) => fm(e).maximum ?? null
}, {
	regex(...e) {
		return this.check(/* @__PURE__ */ Cp(...e));
	},
	includes(...e) {
		return this.check(/* @__PURE__ */ Ep(...e));
	},
	startsWith(...e) {
		return this.check(/* @__PURE__ */ Dp(...e));
	},
	endsWith(...e) {
		return this.check(/* @__PURE__ */ Op(...e));
	},
	min(...e) {
		return this.check(/* @__PURE__ */ xp(...e));
	},
	max(...e) {
		return this.check(/* @__PURE__ */ bp(...e));
	},
	length(...e) {
		return this.check(/* @__PURE__ */ Sp(...e));
	},
	nonempty(...e) {
		return this.check(/* @__PURE__ */ xp(1, ...e));
	},
	lowercase(e) {
		return this.check(/* @__PURE__ */ wp(e));
	},
	uppercase(e) {
		return this.check(/* @__PURE__ */ Tp(e));
	},
	trim() {
		return this.check(/* @__PURE__ */ jp());
	},
	normalize(...e) {
		return this.check(/* @__PURE__ */ Ap(...e));
	},
	toLowerCase() {
		return this.check(/* @__PURE__ */ Mp());
	},
	toUpperCase() {
		return this.check(/* @__PURE__ */ Np());
	},
	slugify() {
		return this.check(/* @__PURE__ */ Pp());
	}
})), dh = /*@__PURE__*/ U("ZodString", (e, t) => {
	Mu.init(e, t), uh.init(e, t);
}, {
	email(e) {
		return this.check(/* @__PURE__ */ Lf(_h, e));
	},
	url(e) {
		return this.check(/* @__PURE__ */ Uf(bh, e));
	},
	jwt(e) {
		return this.check(/* @__PURE__ */ ip(Fh, e));
	},
	emoji(e) {
		return this.check(/* @__PURE__ */ Wf(xh, e));
	},
	guid(e) {
		return this.check(/* @__PURE__ */ Rf(vh, e));
	},
	uuid(e) {
		return this.check(/* @__PURE__ */ zf(yh, e));
	},
	uuidv4(e) {
		return this.check(/* @__PURE__ */ Bf(yh, e));
	},
	uuidv6(e) {
		return this.check(/* @__PURE__ */ Vf(yh, e));
	},
	uuidv7(e) {
		return this.check(/* @__PURE__ */ Hf(yh, e));
	},
	nanoid(e) {
		return this.check(/* @__PURE__ */ Gf(Sh, e));
	},
	cuid(e) {
		return this.check(/* @__PURE__ */ Kf(Ch, e));
	},
	cuid2(e) {
		return this.check(/* @__PURE__ */ qf(wh, e));
	},
	ulid(e) {
		return this.check(/* @__PURE__ */ Jf(Th, e));
	},
	base64(e) {
		return this.check(/* @__PURE__ */ tp(Mh, e));
	},
	base64url(e) {
		return this.check(/* @__PURE__ */ np(Nh, e));
	},
	xid(e) {
		return this.check(/* @__PURE__ */ Yf(Eh, e));
	},
	ksuid(e) {
		return this.check(/* @__PURE__ */ Xf(Dh, e));
	},
	ipv4(e) {
		return this.check(/* @__PURE__ */ Zf(Oh, e));
	},
	ipv6(e) {
		return this.check(/* @__PURE__ */ Qf(kh, e));
	},
	cidrv4(e) {
		return this.check(/* @__PURE__ */ $f(Ah, e));
	},
	cidrv6(e) {
		return this.check(/* @__PURE__ */ ep(jh, e));
	},
	e164(e) {
		return this.check(/* @__PURE__ */ rp(Ph, e));
	},
	datetime(e) {
		return this.check(/* @__PURE__ */ ap(ph, e));
	},
	date(e) {
		return this.check(/* @__PURE__ */ op(mh, e));
	},
	time(e) {
		return this.check(/* @__PURE__ */ sp(hh, e));
	},
	duration(e) {
		return this.check(/* @__PURE__ */ cp(gh, e));
	}
});
function W(e) {
	return /* @__PURE__ */ If(dh, e);
}
var fh = /*@__PURE__*/ U("ZodStringFormat", (e, t) => {
	Nu.init(e, t), uh.init(e, t);
}), ph = /*@__PURE__*/ U("ZodISODateTime", (e, t) => {
	Qu.init(e, t), fh.init(e, t);
}), mh = /*@__PURE__*/ U("ZodISODate", (e, t) => {
	$u.init(e, t), fh.init(e, t);
}), hh = /*@__PURE__*/ U("ZodISOTime", (e, t) => {
	ed.init(e, t), fh.init(e, t);
}), gh = /*@__PURE__*/ U("ZodISODuration", (e, t) => {
	td.init(e, t), fh.init(e, t);
}), _h = /*@__PURE__*/ U("ZodEmail", (e, t) => {
	Iu.init(e, t), fh.init(e, t);
}), vh = /*@__PURE__*/ U("ZodGUID", (e, t) => {
	Pu.init(e, t), fh.init(e, t);
}), yh = /*@__PURE__*/ U("ZodUUID", (e, t) => {
	Fu.init(e, t), fh.init(e, t);
}), bh = /*@__PURE__*/ U("ZodURL", (e, t) => {
	Wu.init(e, t), fh.init(e, t);
}), xh = /*@__PURE__*/ U("ZodEmoji", (e, t) => {
	Gu.init(e, t), fh.init(e, t);
}), Sh = /*@__PURE__*/ U("ZodNanoID", (e, t) => {
	Ku.init(e, t), fh.init(e, t);
}), Ch = /*@__PURE__*/ U("ZodCUID", (e, t) => {
	qu.init(e, t), fh.init(e, t);
}), wh = /*@__PURE__*/ U("ZodCUID2", (e, t) => {
	Ju.init(e, t), fh.init(e, t);
}), Th = /*@__PURE__*/ U("ZodULID", (e, t) => {
	Yu.init(e, t), fh.init(e, t);
}), Eh = /*@__PURE__*/ U("ZodXID", (e, t) => {
	Xu.init(e, t), fh.init(e, t);
}), Dh = /*@__PURE__*/ U("ZodKSUID", (e, t) => {
	Zu.init(e, t), fh.init(e, t);
}), Oh = /*@__PURE__*/ U("ZodIPv4", (e, t) => {
	nd.init(e, t), fh.init(e, t);
}), kh = /*@__PURE__*/ U("ZodIPv6", (e, t) => {
	ad.init(e, t), fh.init(e, t);
}), Ah = /*@__PURE__*/ U("ZodCIDRv4", (e, t) => {
	od.init(e, t), fh.init(e, t);
}), jh = /*@__PURE__*/ U("ZodCIDRv6", (e, t) => {
	cd.init(e, t), fh.init(e, t);
}), Mh = /*@__PURE__*/ U("ZodBase64", (e, t) => {
	dd.init(e, t), fh.init(e, t);
}), Nh = /*@__PURE__*/ U("ZodBase64URL", (e, t) => {
	md.init(e, t), fh.init(e, t);
}), Ph = /*@__PURE__*/ U("ZodE164", (e, t) => {
	hd.init(e, t), fh.init(e, t);
}), Fh = /*@__PURE__*/ U("ZodJWT", (e, t) => {
	_d.init(e, t), fh.init(e, t);
}), Ih = /*@__PURE__*/ U("ZodNumber", (e, t) => {
	vd.init(e, t), lh.init(e, t), e._zod.processJSONSchema = (t, n, r) => _m(e, t, n, r), e.isFinite = !0;
}, /*@__PURE__*/ Fc({
	minValue: (e) => {
		let { minimum: t, exclusiveMinimum: n } = fm(e);
		return Math.max(t ?? -Infinity, n ?? -Infinity);
	},
	maxValue: (e) => {
		let { maximum: t, exclusiveMaximum: n } = fm(e);
		return Math.min(t ?? Infinity, n ?? Infinity);
	},
	isInt: (e) => {
		let { isInt: t, multipleOf: n } = fm(e);
		return !!t || !!n?.some(Number.isSafeInteger);
	},
	format: (e) => fm(e).format ?? null
}, {
	gt(e, t) {
		return this.check(/* @__PURE__ */ _p(e, t));
	},
	gte(e, t) {
		return this.check(/* @__PURE__ */ vp(e, t));
	},
	min(e, t) {
		return this.check(/* @__PURE__ */ vp(e, t));
	},
	lt(e, t) {
		return this.check(/* @__PURE__ */ hp(e, t));
	},
	lte(e, t) {
		return this.check(/* @__PURE__ */ gp(e, t));
	},
	max(e, t) {
		return this.check(/* @__PURE__ */ gp(e, t));
	},
	int(e) {
		return this.check(Rh(e));
	},
	safe(e) {
		return this.check(Rh(e));
	},
	positive(e) {
		return this.check(/* @__PURE__ */ _p(0, e));
	},
	nonnegative(e) {
		return this.check(/* @__PURE__ */ vp(0, e));
	},
	negative(e) {
		return this.check(/* @__PURE__ */ hp(0, e));
	},
	nonpositive(e) {
		return this.check(/* @__PURE__ */ gp(0, e));
	},
	multipleOf(e, t) {
		return this.check(/* @__PURE__ */ yp(e, t));
	},
	step(e, t) {
		return this.check(/* @__PURE__ */ yp(e, t));
	},
	finite() {
		return this;
	}
}));
function G(e) {
	return /* @__PURE__ */ lp(Ih, e);
}
var Lh = /*@__PURE__*/ U("ZodNumberFormat", (e, t) => {
	yd.init(e, t), Ih.init(e, t);
});
function Rh(e) {
	return /* @__PURE__ */ up(Lh, e);
}
var zh = /*@__PURE__*/ U("ZodBoolean", (e, t) => {
	bd.init(e, t), lh.init(e, t), e._zod.processJSONSchema = (t, n, r) => vm(e, t, n, r);
});
function K(e) {
	return /* @__PURE__ */ dp(zh, e);
}
var Bh = /*@__PURE__*/ U("ZodNull", (e, t) => {
	xd.init(e, t), lh.init(e, t), e._zod.processJSONSchema = (t, n, r) => ym(e, t, n, r);
});
function Vh(e) {
	return /* @__PURE__ */ fp(Bh, e);
}
var Hh = /*@__PURE__*/ U("ZodUnknown", (e, t) => {
	Sd.init(e, t), lh.init(e, t), e._zod.processJSONSchema = (e, t, n) => void 0;
});
function Uh() {
	return /* @__PURE__ */ pp(Hh);
}
var Wh = /*@__PURE__*/ U("ZodNever", (e, t) => {
	Cd.init(e, t), lh.init(e, t), e._zod.processJSONSchema = (t, n, r) => bm(e, t, n, r);
});
function Gh(e) {
	return /* @__PURE__ */ mp(Wh, e);
}
var Kh = /*@__PURE__*/ U("ZodArray", (e, t) => {
	ch(), Td.init(e, t), lh.init(e, t), e._zod.processJSONSchema = (t, n, r) => Tm(e, t, n, r), e.element = t.element;
}, {
	min(e, t) {
		return this.check(/* @__PURE__ */ xp(e, t));
	},
	nonempty(e) {
		return this.check(/* @__PURE__ */ xp(1, e));
	},
	max(e, t) {
		return this.check(/* @__PURE__ */ bp(e, t));
	},
	length(e, t) {
		return this.check(/* @__PURE__ */ Sp(e, t));
	},
	unwrap() {
		return this.element;
	}
});
function q(e, t) {
	return /* @__PURE__ */ Fp(Kh, e, t);
}
var qh = /*@__PURE__*/ U("ZodObject", (e, t) => {
	ch(), jd.init(e, t), lh.init(e, t), e._zod.processJSONSchema = (t, n, r) => Dm(e, t, n, r), Hc(e, "shape", (e) => e._zod.def.shape, !1);
}, {
	keyof() {
		return Y(Object.keys(this._zod.def.shape));
	},
	catchall(e) {
		return this.clone(Zs(this._zod.def, { catchall: e }));
	},
	passthrough() {
		return this.clone(Zs(this._zod.def, { catchall: Uh() }));
	},
	loose() {
		return this.clone(Zs(this._zod.def, { catchall: Uh() }));
	},
	strict() {
		return this.clone(Zs(this._zod.def, { catchall: Gh() }));
	},
	strip() {
		return this.clone(Zs(this._zod.def, { catchall: void 0 }));
	},
	extend(e) {
		return hc(this, e);
	},
	safeExtend(e) {
		return _c(this, e);
	},
	merge(e) {
		return vc(this, e);
	},
	pick(e) {
		return fc(this, e);
	},
	omit(e) {
		return mc(this, e);
	},
	partial(...e) {
		return yc(lg, this, e[0]);
	},
	exactPartial(...e) {
		return yc(dg, this, e[0], "exactPartial");
	},
	required(...e) {
		return bc(yg, this, e[0]);
	}
});
function Jh(e, t) {
	return new qh({
		type: "object",
		shape: e ?? {},
		...H(t)
	});
}
function J(e, t) {
	return new qh({
		type: "object",
		shape: e,
		catchall: Gh(),
		...H(t)
	});
}
var Yh = /*@__PURE__*/ U("ZodUnion", (e, t) => {
	Nd.init(e, t), lh.init(e, t), e._zod.processJSONSchema = (t, n, r) => Om(e, t, n, r), e.options = t.options;
});
function Xh(e, t) {
	return new Yh({
		type: "union",
		options: e,
		...H(t)
	});
}
var Zh = /*@__PURE__*/ U("ZodDiscriminatedUnion", (e, t) => {
	Yh.init(e, t), Fd.init(e, t);
});
function Qh(e, t, n) {
	return new Zh({
		type: "union",
		options: t,
		discriminator: e,
		...H(n)
	});
}
var $h = /*@__PURE__*/ U("ZodIntersection", (e, t) => {
	Id.init(e, t), lh.init(e, t), e._zod.processJSONSchema = (t, n, r) => km(e, t, n, r);
});
function eg(e, t) {
	return new $h({
		type: "intersection",
		left: e,
		right: t
	});
}
var tg = /*@__PURE__*/ U("ZodTuple", (e, t) => {
	ch(), zd.init(e, t), lh.init(e, t), e._zod.processJSONSchema = (t, n, r) => Am(e, t, n, r);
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
			items: e.items.map((e) => new lg({
				type: "optional",
				innerType: e
			}))
		});
	}
});
function ng(e, t, n) {
	let r = t instanceof Ou;
	return new tg({
		type: "tuple",
		items: e,
		rest: r ? t : null,
		...H(r ? n : t)
	});
}
var rg = /*@__PURE__*/ U("ZodRecord", (e, t) => {
	ch(), Ud.init(e, t), lh.init(e, t), e._zod.processJSONSchema = (t, n, r) => Pm(e, t, n, r), e.keyType = t.keyType, e.valueType = t.valueType;
});
function ig(e, t, n) {
	return !t || !t._zod ? new rg({
		type: "record",
		keyType: W(),
		valueType: e,
		...H(t)
	}) : new rg({
		type: "record",
		keyType: e,
		valueType: t,
		...H(n)
	});
}
var ag = /*@__PURE__*/ U("ZodEnum", (e, t) => {
	Wd.init(e, t), lh.init(e, t), e._zod.processJSONSchema = (t, n, r) => xm(e, t, n, r), e.enum = t.entries, e.options = [...e._zod.values];
	let n = new Set(Object.keys(t.entries));
	e.extract = (e, r) => {
		let i = {};
		for (let r of e) if (n.has(r)) i[r] = t.entries[r];
		else throw Error(`Key ${r} not found in enum`);
		return new ag({
			...t,
			checks: [],
			...H(r),
			entries: i
		});
	}, e.exclude = (e, r) => {
		let i = { ...t.entries };
		for (let t of e) if (n.has(t)) delete i[t];
		else throw Error(`Key ${t} not found in enum`);
		return new ag({
			...t,
			checks: [],
			...H(r),
			entries: i
		});
	};
});
function Y(e, t) {
	return new ag({
		type: "enum",
		entries: Array.isArray(e) ? Object.fromEntries(e.map((e) => [e, e])) : e,
		...H(t)
	});
}
var og = /*@__PURE__*/ U("ZodLiteral", (e, t) => {
	Gd.init(e, t), lh.init(e, t), e._zod.processJSONSchema = (t, n, r) => Sm(e, t, n, r), e.values = new Set(t.values), Object.defineProperty(e, "value", { get() {
		if (t.values.length > 1) throw Error("This schema contains multiple valid literal values. Use `.values` instead.");
		return t.values[0];
	} });
});
function X(e, t) {
	return new og({
		type: "literal",
		values: Array.isArray(e) ? e : [e],
		...H(t)
	});
}
var sg = /*@__PURE__*/ U("ZodTransform", (e, t) => {
	ch(), Kd.init(e, t), lh.init(e, t), e._zod.processJSONSchema = (t, n, r) => wm(e, t, n, r), e._zod.parse = (n, r) => {
		if (r.direction === "backward") throw new Xc(e.constructor.name);
		n.addIssue = (r) => {
			if (typeof r == "string") n.issues.push(jc(r, n.value, t));
			else {
				let t = r;
				t.fatal && (t.continue = !1), t.code ??= "custom", "input" in t || (t.input = n.value), t.inst ??= e, n.issues.push(jc(t));
			}
		};
		let i = t.transform(n.value, n);
		return i instanceof Promise ? i.then((e) => (n.value = e, n)) : (n.value = i, n);
	};
});
function cg(e) {
	return new sg({
		type: "transform",
		transform: e
	});
}
var lg = /*@__PURE__*/ U("ZodOptional", (e, t) => {
	Jd.init(e, t), lh.init(e, t), e._zod.processJSONSchema = (t, n, r) => Wm(e, t, n, r), e.unwrap = () => e._zod.def.innerType;
});
function ug(e) {
	return new lg({
		type: "optional",
		innerType: e
	});
}
var dg = /*@__PURE__*/ U("ZodExactOptional", (e, t) => {
	Yd.init(e, t), lh.init(e, t), e._zod.processJSONSchema = (t, n, r) => Wm(e, t, n, r), e.unwrap = () => e._zod.def.innerType;
});
function fg(e) {
	return new dg({
		type: "optional",
		innerType: e
	});
}
var pg = /*@__PURE__*/ U("ZodNullable", (e, t) => {
	Xd.init(e, t), lh.init(e, t), e._zod.processJSONSchema = (t, n, r) => Fm(e, t, n, r), e.unwrap = () => e._zod.def.innerType;
});
function mg(e) {
	return new pg({
		type: "nullable",
		innerType: e
	});
}
var hg = /*@__PURE__*/ U("ZodDefault", (e, t) => {
	Zd.init(e, t), lh.init(e, t), e._zod.processJSONSchema = (t, n, r) => zm(e, t, n, r), e.unwrap = () => e._zod.def.innerType, e.removeDefault = e.unwrap;
});
function gg(e, t) {
	return new hg({
		type: "default",
		innerType: e,
		get defaultValue() {
			return typeof t == "function" ? t() : ic(t);
		}
	});
}
var _g = /*@__PURE__*/ U("ZodPrefault", (e, t) => {
	$d.init(e, t), lh.init(e, t), e._zod.processJSONSchema = (t, n, r) => Bm(e, t, n, r), e.unwrap = () => e._zod.def.innerType;
});
function vg(e, t) {
	return new _g({
		type: "prefault",
		innerType: e,
		get defaultValue() {
			return typeof t == "function" ? t() : ic(t);
		}
	});
}
var yg = /*@__PURE__*/ U("ZodNonOptional", (e, t) => {
	ef.init(e, t), lh.init(e, t), e._zod.processJSONSchema = (t, n, r) => Im(e, t, n, r), e.unwrap = () => e._zod.def.innerType;
});
function bg(e, t) {
	return new yg({
		type: "nonoptional",
		innerType: e,
		...H(t)
	});
}
var xg = /*@__PURE__*/ U("ZodCatch", (e, t) => {
	rf.init(e, t), lh.init(e, t), e._zod.processJSONSchema = (t, n, r) => Vm(e, t, n, r), e.unwrap = () => e._zod.def.innerType, e.removeCatch = e.unwrap;
});
function Sg(e, t) {
	return new xg({
		type: "catch",
		innerType: e,
		catchValue: typeof t == "function" ? t : Wc(t)
	});
}
var Cg = /*@__PURE__*/ U("ZodPipe", (e, t) => {
	af.init(e, t), lh.init(e, t), e._zod.processJSONSchema = (t, n, r) => Hm(e, t, n, r), e.in = t.in, e.out = t.out;
});
function wg(e, t) {
	return new Cg({
		type: "pipe",
		in: e,
		out: t
	});
}
var Tg = /*@__PURE__*/ U("ZodReadonly", (e, t) => {
	sf.init(e, t), lh.init(e, t), e._zod.processJSONSchema = (t, n, r) => Um(e, t, n, r), e.unwrap = () => e._zod.def.innerType;
});
function Eg(e) {
	return new Tg({
		type: "readonly",
		innerType: e
	});
}
var Dg = /*@__PURE__*/ U("ZodLazy", (e, t) => {
	lf.init(e, t), lh.init(e, t), e._zod.processJSONSchema = (t, n, r) => Gm(e, t, n, r), e.unwrap = () => e._zod.def.getter();
});
function Og(e) {
	return new Dg({
		type: "lazy",
		getter: e
	});
}
var kg = /*@__PURE__*/ U("ZodCustom", (e, t) => {
	uf.init(e, t), lh.init(e, t), e._zod.processJSONSchema = (t, n, r) => Cm(e, t, n, r);
});
function Ag(e, t = {}) {
	return /* @__PURE__ */ Ip(kg, e, t);
}
function jg(e, t) {
	return /* @__PURE__ */ Lp(e, t);
}
function Mg(e) {
	let t = Og(() => Xh([
		W(e),
		G(),
		K(),
		Vh(),
		q(t),
		ig(W(), t)
	]));
	return t;
}
//#endregion
//#region ../schema/src/common.ts
var Z = W().regex(/^[A-Za-z][A-Za-z0-9_-]{0,63}$/, "must start with a letter and use only letters, digits, _ or -"), Ng = Z;
W().regex(/^[a-z0-9][a-z0-9_./-]{0,127}$/, "asset keys use lower-case letters, digits, _ . / -");
var Pg = (e) => [...e].some((e) => e.charCodeAt(0) <= 31 || e.charCodeAt(0) === 127), Fg = W().min(1).max(255).refine((e) => e === e.trim() && !Pg(e) && !e.startsWith("asset:"), "a file name has no control characters, no spaces at the ends and does not start with \"asset:\""), Ig = /^asset:([A-Za-z0-9_-]{1,64})$/, Lg = Xh([W().regex(Ig), Fg]), Rg = Xh([X(""), Lg]), zg = W().regex(/^[A-Za-z][A-Za-z0-9_.-]{0,63}$/, "flag names start with a letter; letters, digits, _ . - allowed"), Bg = Xh([
	K(),
	G(),
	W()
]), Vg = W().regex(/^[a-z]{2,3}(-[A-Za-z0-9]{2,8})*$/, "use a language tag such as en or zh-Hans"), Hg = Y([
	"far-left",
	"left",
	"center",
	"right",
	"far-right"
]), Ug = J({
	x: G().min(0).max(1),
	y: G().min(0).max(1),
	scale: G().positive().max(10).optional()
}), Wg = W().regex(/^#[0-9a-fA-F]{6}$/, "use a color written as #rrggbb, such as #000000"), Gg = G().int().min(0).max(6e5), Kg = G().min(0).max(1), qg = Og(() => Xh([
	J({
		flag: zg,
		is: Bg
	}),
	J({
		flag: zg,
		isNot: Bg
	}),
	J({
		flag: zg,
		gt: G()
	}),
	J({
		flag: zg,
		gte: G()
	}),
	J({
		flag: zg,
		lt: G()
	}),
	J({
		flag: zg,
		lte: G()
	}),
	J({ completed: Z }),
	J({ and: q(qg).min(1) }),
	J({ or: q(qg).min(1) }),
	J({ not: qg })
])), Jg = Xh([J({
	flag: zg,
	to: Bg
}), J({
	flag: zg,
	add: G()
})]);
function Yg(e, t = /* @__PURE__ */ new Set()) {
	return "flag" in e ? t.add(e.flag) : "and" in e ? e.and.forEach((e) => Yg(e, t)) : "or" in e ? e.or.forEach((e) => Yg(e, t)) : "not" in e && Yg(e.not, t), t;
}
function Xg(e) {
	return "completed" in e ? !0 : "and" in e ? e.and.some(Xg) : "or" in e ? e.or.some(Xg) : "not" in e && Xg(e.not);
}
var Zg = Y([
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
]), Qg = G().min(.1).max(5), $g = G().min(.1).max(5), e_ = {
	durationMs: Gg.optional(),
	intensity: Kg.optional(),
	speed: Qg.optional(),
	size: $g.optional()
}, t_ = (e, t) => ({
	label: e,
	min: 0,
	max: 1,
	step: .05,
	default: t
}), n_ = (e = "Speed") => ({
	label: e,
	min: .25,
	max: 4,
	step: .05,
	default: 1
}), r_ = (e) => ({
	label: e,
	min: .25,
	max: 4,
	step: .05,
	default: 1
}), i_ = {
	shake: {
		label: "Shake",
		defaultDurationMs: 700,
		params: {
			intensity: t_("Strength", .7),
			speed: n_("Shakes per second")
		}
	},
	"flash-white": {
		label: "White flash",
		defaultDurationMs: 400,
		params: { intensity: t_("Brightness", .9) }
	},
	"flash-red": {
		label: "Red flash",
		defaultDurationMs: 500,
		params: { intensity: t_("Brightness", .8) }
	},
	zoom: {
		label: "Zoom pulse",
		defaultDurationMs: 1200,
		params: { intensity: t_("How far", .6) }
	},
	blur: {
		label: "Blur",
		defaultDurationMs: 1500,
		params: { intensity: t_("Amount", .6) }
	},
	glitch: {
		label: "Glitch",
		defaultDurationMs: 700,
		params: {
			intensity: t_("Strength", .7),
			speed: n_("Glitch rate")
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
			intensity: t_("Visibility", .7),
			speed: n_("Fall speed"),
			size: r_("Drop length")
		}
	},
	snow: {
		label: "Snow",
		defaultDurationMs: 5e3,
		params: {
			intensity: t_("Visibility", .8),
			speed: n_("Fall speed"),
			size: r_("Flake size")
		}
	},
	embers: {
		label: "Embers",
		defaultDurationMs: 5e3,
		params: {
			intensity: t_("Visibility", .8),
			speed: n_("Rise speed"),
			size: r_("Ember size")
		}
	},
	"dream-glow": {
		label: "Dream glow",
		defaultDurationMs: 4e3,
		params: {
			intensity: t_("Glow", .7),
			speed: n_("Pulse rate"),
			size: r_("Spread")
		}
	},
	"old-film": {
		label: "Old film",
		defaultDurationMs: 6e3,
		params: {
			intensity: t_("Grain", .7),
			speed: n_("Flicker rate")
		}
	},
	vignette: {
		label: "Vignette",
		defaultDurationMs: 3e3,
		params: {
			intensity: t_("Darkness", .85),
			size: r_("Reach")
		}
	}
};
function a_(e) {
	let t = i_[e.name];
	return {
		name: e.name,
		durationMs: e.durationMs ?? t.defaultDurationMs,
		intensity: e.intensity ?? t.params.intensity?.default ?? .7,
		speed: e.speed ?? t.params.speed?.default ?? 1,
		size: e.size ?? t.params.size?.default ?? 1
	};
}
var o_ = Y([
	"both",
	"stage",
	"dialog",
	"none"
]), s_ = (e) => e === "both" || e === "stage", c_ = (e) => e === "both" || e === "dialog", l_ = Y([
	"left",
	"right",
	"follow"
]), u_ = Y([
	"off",
	"subtle",
	"strong"
]), d_ = Y([
	"cut",
	"fade",
	"slide"
]), f_ = J({
	show: o_.optional(),
	faceSide: l_.optional(),
	tone: u_.optional(),
	dim: u_.optional(),
	shrink: K().optional(),
	animation: d_.optional()
});
function p_(e) {
	return {
		dim: e?.dim ?? e?.tone ?? "subtle",
		shrink: e?.shrink ?? !1
	};
}
var m_ = {
	show: "both",
	faceSide: "left",
	tone: "subtle",
	animation: "fade"
};
function h_(e) {
	return {
		show: e?.show ?? m_.show,
		faceSide: e?.faceSide ?? m_.faceSide,
		tone: e?.tone ?? m_.tone,
		animation: e?.animation ?? m_.animation
	};
}
var g_ = {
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
}, __ = .5, v_ = .9;
function y_(e, t = 0) {
	if (e === "off") return {
		brightness: 1,
		saturate: 1,
		scale: 1
	};
	let n = g_[e];
	return {
		...n,
		brightness: 1 - Math.min(v_, 1 - n.brightness + t)
	};
}
var b_ = Y([
	"face",
	"temporary",
	"stage",
	"leave"
]), x_ = Y(["back", "front"]), S_ = Y(["replace", "share"]), C_ = J({
	picture: b_.optional(),
	slot: Hg.optional(),
	pos: Ug.optional(),
	ifTaken: S_.optional(),
	flip: K().optional(),
	layer: x_.optional(),
	faceSide: l_.optional(),
	show: o_.optional(),
	toneDown: K().optional(),
	animation: d_.optional()
}), w_ = [
	"left",
	"center",
	"right"
], T_ = Y([
	"dawn",
	"day",
	"dusk",
	"night",
	"storm",
	"dream"
]), E_ = Y([
	"fade",
	"cut",
	"blur"
]), D_ = G().min(.25).max(2), O_ = Qh("op", [
	J({
		op: X("bg"),
		asset: Lg,
		fadeMs: Gg.optional(),
		style: E_.optional()
	}),
	J({
		op: X("music"),
		asset: Lg.nullable(),
		fadeMs: Gg.optional(),
		volume: Kg.optional()
	}),
	J({
		op: X("sfx"),
		asset: Lg,
		volume: Kg.optional()
	}),
	J({
		op: X("enter"),
		who: Z,
		slot: Hg.optional(),
		pos: Ug.optional(),
		expr: W().max(64).optional(),
		share: K().optional(),
		flip: K().optional(),
		layer: x_.optional(),
		animation: d_.optional(),
		fadeMs: Gg.optional()
	}),
	J({
		op: X("exit"),
		who: Z,
		animation: d_.optional(),
		fadeMs: Gg.optional()
	}),
	J({
		op: X("expr"),
		who: Z,
		expr: W().max(64)
	}),
	J({
		op: X("show"),
		id: Z,
		asset: Lg,
		slot: Hg.optional(),
		pos: Ug.optional(),
		layer: Y(["back", "front"]).optional(),
		fadeMs: Gg.optional()
	}),
	J({
		op: X("hide"),
		id: Z,
		fadeMs: Gg.optional()
	}),
	J({
		op: X("effect"),
		name: Zg,
		...e_
	}),
	J({
		op: X("tone"),
		mood: T_,
		fadeMs: Gg.optional()
	}),
	J({
		op: X("dim"),
		amount: Kg
	}),
	J({
		op: X("backdrop"),
		brightness: D_.optional(),
		blur: Kg.optional()
	}),
	J({
		op: X("light"),
		who: Z,
		brightness: D_
	}),
	J({
		op: X("clear"),
		what: Y([
			"portraits",
			"objects",
			"all"
		]),
		animation: d_.optional(),
		when: Y(["with", "before"]).optional()
	})
]), k_ = Gg, A_ = Xh([Hg, Ug]), j_ = Y([
	"top-left",
	"top",
	"top-right",
	"left",
	"center",
	"right",
	"bottom-left",
	"bottom",
	"bottom-right"
]), M_ = Y(["cover", "contain"]), N_ = Y([
	"fade",
	"left",
	"right",
	"top",
	"bottom"
]), P_ = Y([
	"linear",
	"in",
	"out",
	"inOut"
]), F_ = (e, t) => q(J({
	t: Gg,
	value: G().min(e).max(t),
	ease: P_.optional()
})).max(200), I_ = J({
	x: F_(-5, 5).optional(),
	y: F_(-5, 5).optional(),
	scale: F_(0, 8).optional(),
	scaleY: F_(0, 8).optional(),
	rotation: F_(-3600, 3600).optional(),
	opacity: F_(0, 1).optional()
}), L_ = {
	locked: X(!0).optional(),
	hidden: X(!0).optional()
}, R_ = Qh("type", [
	J({
		type: X("image"),
		...L_,
		startTime: k_,
		endTime: k_.optional(),
		label: W().max(120).optional(),
		src: Rg,
		position: A_.optional(),
		focus: j_.optional(),
		pivot: j_.optional(),
		fit: M_.optional(),
		rotation: G().min(-360).max(360).optional(),
		flipX: X(!0).optional(),
		flipY: X(!0).optional(),
		scale: G().min(.1).max(4).optional(),
		offset: J({
			x: G().min(-1).max(1),
			y: G().min(-1).max(1)
		}).optional(),
		fadeInMs: Gg.optional(),
		fadeOutMs: Gg.optional(),
		enter: N_.optional(),
		exit: N_.optional(),
		animation: I_.optional(),
		animated: X(!0).optional()
	}),
	J({
		type: X("video"),
		...L_,
		startTime: k_,
		endTime: k_.optional(),
		label: W().max(120).optional(),
		src: Rg,
		position: A_.optional(),
		focus: j_.optional(),
		pivot: j_.optional(),
		fit: M_.optional(),
		rotation: G().min(-360).max(360).optional(),
		flipX: X(!0).optional(),
		flipY: X(!0).optional(),
		scale: G().min(.1).max(4).optional(),
		offset: J({
			x: G().min(-1).max(1),
			y: G().min(-1).max(1)
		}).optional(),
		loop: K().optional(),
		fadeInMs: Gg.optional(),
		fadeOutMs: Gg.optional(),
		enter: N_.optional(),
		exit: N_.optional(),
		animation: I_.optional(),
		animated: X(!0).optional()
	}),
	J({
		type: X("text"),
		...L_,
		startTime: k_,
		endTime: k_.optional(),
		label: W().max(120).optional(),
		textKey: Ng,
		position: A_.optional(),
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
		color: Wg.optional(),
		fadeInMs: Gg.optional(),
		fadeOutMs: Gg.optional(),
		enter: N_.optional(),
		exit: N_.optional(),
		animation: I_.optional(),
		animated: X(!0).optional()
	}),
	J({
		type: X("color"),
		...L_,
		startTime: k_,
		endTime: k_.optional(),
		label: W().max(120).optional(),
		color: Wg.optional(),
		strength: Kg.optional(),
		fadeInMs: Gg.optional(),
		fadeOutMs: Gg.optional(),
		animation: I_.optional(),
		animated: X(!0).optional()
	}),
	J({
		type: X("animation"),
		...L_,
		startTime: k_,
		endTime: k_.optional(),
		label: W().max(120).optional(),
		src: Rg,
		clip: Z.optional(),
		state: Z.optional(),
		range: Z.optional(),
		loop: K().optional(),
		speed: G().min(.1).max(4).optional(),
		position: A_.optional(),
		scale: G().min(.1).max(4).optional(),
		offset: J({
			x: G().min(-1).max(1),
			y: G().min(-1).max(1)
		}).optional(),
		fadeInMs: Gg.optional(),
		fadeOutMs: Gg.optional()
	}),
	J({
		type: X("sound"),
		startTime: k_,
		endTime: k_.optional(),
		fadeOutMs: Gg.optional(),
		label: W().max(120).optional(),
		src: Rg,
		volume: Kg.optional()
	}),
	J({
		type: X("voice"),
		startTime: k_,
		endTime: k_.optional(),
		fadeOutMs: Gg.optional(),
		label: W().max(120).optional(),
		src: Rg,
		volume: Kg.optional(),
		duckMusic: K().optional()
	}),
	J({
		type: X("music_stop"),
		startTime: k_,
		label: W().max(120).optional(),
		fadeMs: Gg.optional()
	}),
	J({
		type: X("music"),
		startTime: k_,
		endTime: k_.optional(),
		fadeOutMs: Gg.optional(),
		label: W().max(120).optional(),
		src: Rg,
		fadeMs: Gg.optional(),
		volume: Kg.optional()
	}),
	J({
		type: X("effect"),
		startTime: k_,
		label: W().max(120).optional(),
		name: Zg,
		...e_
	}),
	J({
		type: X("end_scene"),
		startTime: k_
	})
]), z_ = J({
	imageFadeInMs: Gg.optional(),
	imageFadeOutMs: Gg.optional(),
	imageEnter: N_.optional(),
	imageExit: N_.optional()
}), B_ = J({
	label: W().max(120).optional(),
	defaults: z_.optional(),
	items: q(R_)
}), V_ = J({
	autoplay: K().optional(),
	pauseGame: K().optional(),
	durationMs: G().int().min(0).max(6e5).optional()
});
function H_(e, t, n) {
	let r = n?.autoplay ?? t?.autoplay ?? !1, i = n?.durationMs ?? t?.durationMs;
	return {
		autoplay: r,
		pauseGame: !r || (n?.pauseGame ?? t?.pauseGame ?? !1),
		allowManualAdvance: !r || (e?.autoplayAllowManualAdvance ?? !0),
		delayMs: e?.autoplayDelayMs ?? 600,
		...i === void 0 ? {} : { durationMs: i }
	};
}
var U_ = J({
	delayMs: G().int().min(0).max(6e5).optional(),
	allowManualAdvance: K().optional(),
	pauseGame: K().optional()
});
function W_(e = {}) {
	return {
		autoplay: !0,
		delayMs: e.delayMs ?? 600,
		allowManualAdvance: e.allowManualAdvance ?? !0,
		pauseGame: e.pauseGame ?? !1
	};
}
var G_ = Y(["top", "bottom"]), K_ = [
	"bubble",
	"face-box",
	"box"
], q_ = ["standard", "long"], J_ = Y([
	"portrait-short",
	"portrait-long",
	"together",
	"text-short",
	"text-long"
]), Y_ = [
	"left",
	"center",
	"right"
], X_ = Y(["filled", "outlined"]), Z_ = J({
	mode: Y([...K_, "auto"]).optional(),
	position: G_.optional(),
	enter: J_.optional()
}), Q_ = J({
	mode: Y(q_).optional(),
	position: G_.optional(),
	align: Y(Y_).optional(),
	horizontalAlign: Y(Y_).optional()
}), $_ = J({
	line: Z_.optional(),
	narration: Q_.optional()
}), ev = {
	mode: "face-box",
	position: "bottom",
	enter: "portrait-short"
}, tv = {
	mode: "standard",
	position: "top",
	align: "left",
	horizontalAlign: "left"
}, nv = (e) => e ? "box" : "face-box", rv = (e, t) => {
	let n = e?.mode ?? t?.line?.mode;
	return n === void 0 || n === "auto";
};
function iv(e, t, n) {
	return {
		mode: rv(e, t) ? nv(n?.stagePortrait) : e?.mode ?? t?.line?.mode,
		position: e?.position ?? t?.line?.position ?? ev.position,
		enter: e?.enter ?? t?.line?.enter ?? ev.enter
	};
}
function av(e, t) {
	return {
		mode: e?.mode ?? t?.narration?.mode ?? tv.mode,
		position: e?.position ?? t?.narration?.position ?? tv.position,
		align: e?.align ?? t?.narration?.align ?? tv.align,
		horizontalAlign: e?.horizontalAlign ?? t?.narration?.horizontalAlign ?? e?.align ?? t?.narration?.align ?? tv.horizontalAlign
	};
}
//#endregion
//#region ../schema/src/steps.ts
var ov = {
	id: Z,
	when: qg.optional(),
	stage: q(O_).optional(),
	note: W().max(500).optional(),
	hidden: K().optional(),
	inRoute: Z.optional()
}, sv = J({
	...ov,
	type: X("narration"),
	presentation: Q_.optional(),
	playback: V_.optional(),
	text: Ng,
	voice: Lg.optional(),
	duckMusic: K().optional()
}), cv = Y([
	"crossfade",
	"cut",
	"in-out"
]), lv = J({
	...ov,
	type: X("line"),
	presentation: Z_.optional(),
	playback: V_.optional(),
	speaker: Z,
	expr: W().max(64).optional(),
	exprChange: cv.optional(),
	portrait: C_.optional(),
	text: Ng,
	voice: Lg.optional(),
	duckMusic: K().optional()
}), uv = J({
	...ov,
	type: X("sequence"),
	ref: Z,
	blocking: K().default(!0),
	skippable: K().default(!0),
	trigger: Y(["auto", "onClick"]).default("auto"),
	skipPromptKey: Ng.optional(),
	hold: K().default(!1),
	keepDialog: K().default(!1),
	layer: Y(["behind", "front"]).default("behind"),
	fadeInMs: G().int().min(0).max(1e4).optional()
}), dv = J({
	...ov,
	type: X("play-scene"),
	asset: Rg,
	blocking: K().default(!0),
	skippable: K().default(!0),
	keepDialog: K().default(!1),
	until: Z.optional()
}), fv = J({
	...ov,
	type: X("hold-end"),
	start: Z,
	ending: Y(["fade", "cut"]).default("fade"),
	fadeMs: G().int().min(0).max(1e4).default(500)
}), pv = J({
	...ov,
	type: X("delay"),
	ms: Gg,
	skippable: K().default(!1)
}), mv = Y([
	"picture",
	"music",
	"dialog"
]), hv = Y([
	"out",
	"in",
	"through"
]), gv = G().int().min(0).max(1e4), _v = J({
	...ov,
	type: X("transition"),
	mode: hv.default("through"),
	color: Wg.default("#000000"),
	affects: q(mv).min(1).refine((e) => new Set(e).size === e.length, "list each part once").default(["picture", "music"]),
	outMs: gv.default(1e3),
	holdMs: gv.default(500),
	inMs: gv.default(1e3),
	skippable: K().default(!1)
}), vv = J({
	...ov,
	type: X("event"),
	name: Z,
	params: ig(W(), Mg()).optional(),
	outcomes: q(Z).min(1),
	default: Z,
	resultFlag: zg.optional()
}), yv = J({
	...ov,
	type: X("set"),
	set: q(Jg).min(1)
}), bv = J({
	id: Z,
	text: Ng,
	when: qg.optional(),
	set: q(Jg).optional()
}), xv = J({
	...ov,
	type: X("choice"),
	prompt: Ng.optional(),
	options: q(bv).min(2)
}), Sv = J({
	...ov,
	type: X("end"),
	exit: Z
}), Cv = J({
	...ov,
	type: X("leave"),
	from: Y(["scene", "fork"]).default("scene")
}), wv = J({
	...ov,
	type: X("goto"),
	scene: Z.optional(),
	mark: Z.optional()
}), Tv = J({
	...ov,
	type: X("mark"),
	label: W().max(80).default("")
}), Ev = J({
	id: Z,
	label: W().max(80).optional(),
	when: qg.optional()
}), Dv = J({
	...ov,
	type: X("fork"),
	routes: q(Ev).min(1)
}), Ov = Qh("type", [
	J({
		...ov,
		type: X("autoplay-start"),
		settings: U_.optional()
	}),
	J({
		...ov,
		type: X("autoplay-end"),
		start: Z
	}),
	sv,
	lv,
	uv,
	dv,
	pv,
	_v,
	fv,
	vv,
	yv,
	xv,
	Sv,
	Dv,
	Cv,
	wv,
	Tv
]);
//#endregion
//#region ../schema/src/routes.ts
function kv(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) if (n.type === "fork") for (let e of n.routes) t.has(e.id) || t.set(e.id, {
		fork: n,
		route: e
	});
	return t;
}
function Av(e, t) {
	let n = [], r = /* @__PURE__ */ new Set(), i = e.inRoute;
	for (; i && !r.has(i);) {
		r.add(i);
		let e = t.get(i);
		if (!e) break;
		n.unshift(e), i = e.fork.inRoute;
	}
	return n;
}
function jv(e, t) {
	let n = [];
	for (let { fork: r, route: i } of Av(e, t)) r.when && n.push(r.when), i.when && n.push(i.when);
	if (e.when && n.push(e.when), n.length !== 0) return n.length === 1 ? n[0] : { and: n };
}
function Mv(e) {
	if (!e.some((e) => e.type === "fork" || e.inRoute)) return [...e];
	let t = kv(e);
	return e.map((e) => {
		let n = jv(e, t);
		if (!n && !e.inRoute && e.type !== "fork") return e;
		let r = { ...e };
		return delete r.inRoute, delete r.when, e.type === "fork" && (delete r.routes, r.type = "set", r.set = []), n && (r.when = n), r;
	});
}
function Nv(e, t) {
	let n = e[t];
	if (n?.type !== "fork") return t;
	let r = kv(e), i = t;
	return e.forEach((e, t) => {
		t > i && Av(e, r).some((e) => e.fork === n) && (i = t);
	}), i;
}
function Pv(e, t) {
	let n = e[t];
	if (n?.type !== "leave") return;
	if (n.from === "scene") return "scene";
	let r = Av(n, kv(e)).at(-1)?.fork;
	if (!r) return;
	let i = e[Nv(e, e.indexOf(r)) + 1];
	return i ? i.id : "scene";
}
//#endregion
//#region ../schema/src/transition.ts
var Fv = {
	mode: "through",
	color: "#000000",
	affects: ["picture", "music"],
	outMs: 1e3,
	holdMs: 500,
	inMs: 1e3,
	skippable: !1
};
function Iv(e) {
	let t = e.mode ?? Fv.mode;
	return {
		mode: t,
		color: e.color ?? Fv.color,
		affects: [...e.affects ?? Fv.affects],
		outMs: t === "in" ? 0 : e.outMs ?? Fv.outMs,
		holdMs: t === "through" ? e.holdMs ?? Fv.holdMs : 0,
		inMs: t === "out" ? 0 : e.inMs ?? Fv.inMs,
		skippable: e.skippable ?? Fv.skippable
	};
}
//#endregion
//#region ../schema/src/character.ts
var Lv = J({
	x: G().min(-100).max(200),
	y: G().min(-100).max(200),
	zoom: G().min(.05).max(8)
}), Rv = J({
	x: G().min(0).max(1),
	y: G().min(0).max(1),
	size: G().min(.02).max(1)
}), zv = {
	x: .49,
	y: .22,
	size: .37
}, Bv = Y([
	"right",
	"left",
	"front"
]), Vv = J({
	scale: G().min(.3).max(2).optional(),
	lift: G().min(-.5).max(.5).optional(),
	sameAs: W().min(1).max(64).optional(),
	flip: K().optional(),
	head: Rv.optional(),
	looks: Bv.optional()
}), Hv = J({
	id: Z,
	speakerBadge: X_.optional(),
	names: ig(Vg, W().min(1).max(80)).refine((e) => Object.keys(e).length > 0, "at least one name"),
	fullNames: ig(Vg, W().min(1).max(160)).optional(),
	faceCrops: ig(W().max(64), Lv).optional(),
	color: W().regex(/^#[0-9a-fA-F]{6}$/).optional(),
	label: W().max(80).optional(),
	note: W().max(2e3).optional(),
	expressions: ig(W().max(64), Lg).default({}),
	faces: ig(W().max(64), Lg).optional(),
	expressionOrder: q(W().max(64)).max(200).optional(),
	defaultExpression: W().max(64).optional(),
	home: Hg.optional(),
	faceSide: l_.optional(),
	dimExtra: G().min(0).max(__).optional(),
	looks: Bv.optional(),
	fits: ig(W().max(64), Vv).optional()
});
function Uv(e, t, n) {
	let r = (e) => e.split("-")[0].toLowerCase(), i = (t) => e[t] ?? Object.entries(e).find(([e]) => r(e) === r(t))?.[1];
	return i(t) ?? i(n) ?? Object.values(e)[0];
}
function Wv(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let t of e) n.set(t.id, t);
	for (let e of t) n.set(e.id, e);
	return [...n.values()];
}
function Gv(e) {
	let t = /* @__PURE__ */ new Set([...Object.keys(e.expressions), ...Object.keys(e.faces ?? {})]), n = (e.expressionOrder ?? []).filter((e) => t.has(e));
	return [.../* @__PURE__ */ new Set([...n, ...t])];
}
function Kv(e) {
	let t = Gv(e);
	return e.defaultExpression && t.includes(e.defaultExpression) ? e.defaultExpression : t[0];
}
function qv(e, t) {
	return t !== void 0 && Gv(e).includes(t) ? t : Kv(e);
}
function Jv(e, t) {
	if (!e) return;
	let n = qv(e, t);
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
function Yv(e, t) {
	if (!e) return;
	let n = t === void 0 ? void 0 : e.expressions[t];
	if (n && t !== void 0) return {
		asset: n,
		expression: t
	};
	let r = Kv(e), i = r === void 0 ? void 0 : e.expressions[r];
	if (i && r !== void 0) return {
		asset: i,
		expression: r
	};
	for (let t of Gv(e)) {
		let n = e.expressions[t];
		if (n) return {
			asset: n,
			expression: t
		};
	}
}
function Xv(e, t) {
	return Yv(e, t)?.asset;
}
function Zv(e, t) {
	let n = Yv(e, t);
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
function Qv(e, t) {
	return Zv(e, t)?.looks ?? e?.looks;
}
function $v(e, t) {
	return e === void 0 || e === "front" ? !1 : t < .4 ? e === "left" : t > .6 && e === "right";
}
function ey(e, t) {
	let n = Yv(e, t);
	if (!n || !e) return;
	let r = Kv(e);
	return e.fits?.[n.expression]?.head ?? (r === void 0 ? void 0 : e.fits?.[r]?.head) ?? zv;
}
function ty(e, t) {
	return Jv(e, t)?.asset;
}
var ny = Y([
	"slow",
	"normal",
	"fast",
	"instant"
]), ry = {
	slow: 12,
	normal: 24,
	fast: 48,
	instant: 0
}, iy = (e) => ry[e ?? "normal"], ay = 1500, oy = Y([
	"title",
	"corner",
	"quiet"
]), sy = J({
	people: K().optional(),
	world: K().optional(),
	music: K().optional()
}), cy = Y(["serif", "default"]), ly = {
	stage: "rgb(18 21 26 / 0.85)",
	night: "rgb(0 0 0 / 0.7)",
	deep: "rgb(0 0 0 / 0.9)",
	dusk: "rgb(30 27 75 / 0.8)",
	paper: "rgb(255 255 255 / 0.85)",
	clear: "rgb(0 0 0 / 0)"
}, uy = {
	warm: "#eec68b",
	soft: "rgb(255 255 255 / 0.15)",
	bright: "rgb(255 255 255 / 0.55)",
	dark: "rgb(0 0 0 / 0.45)",
	none: "rgb(0 0 0 / 0)"
}, dy = {
	story: "#fff3e2",
	white: "#ffffff",
	cream: "#fdf6e3",
	ink: "#111111"
}, fy = {
	ink: "rgb(0 0 0 / 0.85)",
	dusk: "rgb(30 27 75 / 0.9)",
	paper: "rgb(255 255 255 / 0.9)",
	clear: "rgb(0 0 0 / 0)"
}, py = {
	speaker: "",
	bright: "rgb(255 255 255 / 0.55)",
	dark: "rgb(0 0 0 / 0.45)",
	none: "rgb(0 0 0 / 0)"
}, my = (e) => Xh([Y(Object.keys(e)), Wg]), hy = Y([
	"square",
	"rounded",
	"round"
]), gy = J({
	box: K().optional(),
	background: my(ly).optional(),
	border: my(uy).optional(),
	text: my(dy).optional(),
	corners: hy.optional()
}), _y = J({
	box: K().optional(),
	background: my(fy).optional(),
	border: my(py).optional(),
	corners: hy.optional()
}), vy = J({
	presentation: $_.optional(),
	advancedSteps: K().optional(),
	textSpeed: ny.optional(),
	autoplayDelayMs: G().int().min(0).max(6e5).optional(),
	autoplayAllowManualAdvance: K().optional(),
	textStyle: cy.optional(),
	sceneFadeOutMs: G().int().min(0).max(1e4).optional(),
	sceneFadeInMs: G().int().min(0).max(1e4).optional(),
	sceneGapMs: G().int().min(0).max(1e4).optional(),
	sceneTitleMs: G().int().min(0).max(1e4).optional(),
	sceneTitleGapMs: G().int().min(0).max(1e4).optional(),
	sceneStart: oy.optional(),
	sceneReset: sy.optional(),
	portraits: f_.optional(),
	styles: J({
		narration: gy.optional(),
		line: gy.optional(),
		nameTag: _y.optional()
	}).optional()
}), yy = {
	narration: {
		box: !1,
		background: ly.stage,
		border: uy.warm,
		text: dy.white,
		corners: "rounded"
	},
	line: {
		box: !0,
		background: ly.stage,
		border: uy.warm,
		text: dy.story,
		corners: "rounded"
	}
}, by = (e, t, n) => e === void 0 ? n : t[e] ?? e;
function xy(e, t) {
	let n = yy[e], r = t?.styles?.[e];
	return {
		box: r?.box ?? n.box,
		background: by(r?.background, ly, n.background),
		border: by(r?.border, uy, n.border),
		text: by(r?.text, dy, n.text),
		corners: r?.corners ?? n.corners
	};
}
var Sy = {
	box: !0,
	background: fy.ink,
	border: "",
	corners: "rounded"
};
function Cy(e) {
	let t = e?.styles?.nameTag;
	return {
		box: t?.box ?? Sy.box,
		background: by(t?.background, fy, Sy.background),
		border: by(t?.border, py, Sy.border),
		corners: t?.corners ?? Sy.corners
	};
}
//#endregion
//#region ../schema/src/story.ts
var wy = J({
	name: Fg,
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
}), Ty = J({
	type: Y([
		"boolean",
		"number",
		"string"
	]),
	default: Bg,
	description: W().max(300).optional()
}), Ey = J({
	exits: q(Z).default([]),
	reads: q(zg).default([]),
	sets: q(zg).default([]),
	hostEvents: q(Z).default([]),
	characters: q(Z).default([]),
	assets: q(Lg).default([])
}), Dy = Y(["overlay", "full"]), Oy = J({
	description: W().max(200).optional(),
	presentation: Dy.optional()
}), ky = J({
	id: Z,
	meta: J({
		title: W().min(1).max(120),
		subtitle: W().max(200).optional(),
		location: W().max(120).optional(),
		time: W().max(60).optional(),
		displayTitle: Ng.optional(),
		displaySubtitle: Ng.optional(),
		start: oy.optional(),
		reset: sy.optional(),
		backgroundAsset: Lg.optional()
	}),
	trigger: Oy.optional(),
	when: qg.optional(),
	after: Xh([J({ scene: Z }), J({ end: X(!0) })]).optional(),
	playback: V_.optional(),
	steps: q(Ov)
}), Ay = (e) => e.trigger?.presentation ?? "overlay", jy = J({
	schemaVersion: X(1),
	id: Z,
	meta: J({
		title: W().min(1).max(160),
		episode: G().int().min(0).optional(),
		summary: W().max(1e3).optional(),
		titleKey: Ng.optional(),
		summaryKey: Ng.optional(),
		authors: q(W().max(80)).optional()
	}),
	languages: J({
		source: Vg,
		available: q(Vg).default([])
	}),
	settings: vy.optional(),
	requestedFiles: q(wy).max(100).optional(),
	contract: Ey.prefault({}),
	flags: ig(zg, Ty).default({}),
	scenes: q(ky).min(1),
	sequences: ig(Z, B_).default({}),
	characters: q(Hv).default([]).refine((e) => new Set(e.map((e) => e.id)).size === e.length, "duplicate character id")
}), My = Xh([W(), J({
	text: W(),
	sourceHash: W().regex(/^[0-9a-f]{8}$/).optional()
})]), Ny = J({
	schemaVersion: X(1),
	lang: Vg,
	entries: ig(Ng, My)
});
function Py(e) {
	if (e !== void 0) return typeof e == "string" ? e : e.text;
}
var Fy = J({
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
	durationMs: Gg.optional(),
	bytes: G().int().nonnegative().optional(),
	credit: W().max(500).optional()
}), Iy = J({
	schemaVersion: X(1),
	assets: ig(Lg, Fy),
	imageSizes: ig(W().max(40), G().int().positive()).optional()
}), Ly = {
	image: ".png,.jpg,.jpeg,.webp,image/png,image/jpeg,image/webp",
	audio: ".mp3,.ogg,audio/mpeg,audio/ogg",
	video: ".mp4,.webm,video/mp4,video/webm",
	animation: ".json,application/json",
	scene: ".json,application/json"
};
[
	Ly.image,
	Ly.audio,
	Ly.video
].join(",");
var Ry = {
	thumbnail: 320,
	dialogPortrait: 560,
	avatar: 320,
	stagePortrait: 1300,
	sequencePicture: 1300,
	background: 1920
}, zy = (e) => e.normalize("NFC").toLowerCase(), By = (e) => zy(e).replace(/[\s_-]+/g, ""), Vy = (e) => Ig.exec(e)?.[1] ?? null, Hy = ng([
	G().int().min(0).max(65536),
	G().int().min(0).max(65536),
	G().int().min(1).max(65536),
	G().int().min(1).max(65536)
]), Uy = J({
	width: G().positive().max(1e5),
	height: G().positive().max(1e5).optional()
});
J({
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
	slices: q(Hy).min(1).max(256).optional(),
	sliceNames: q(W().trim().max(80)).max(256).optional(),
	sliceSizes: q(Uy.nullable()).max(256).optional()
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
	}), e.slices && e.animated !== !1 && t.addIssue({
		code: "custom",
		message: "A sliced sheet never plays by itself."
	});
}), J({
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
var Wy = W().regex(/^#[0-9a-fA-F]{6}$/);
J({
	color: Wy,
	intensity: G().min(0).max(4)
}), J({
	enabled: K().optional(),
	color: Wy,
	intensity: G().min(0).max(4),
	angle: G().min(-3600).max(3600),
	elevation: G().min(0).max(90)
});
var Gy = [
	"ambient",
	"point",
	"spot",
	"directional"
], Ky = "vortex-animation", qy = Y([
	"linear",
	"in",
	"out",
	"inOut",
	"hold",
	"back",
	"bounce",
	"elastic"
]);
qy.options;
var Jy = ng([
	G().min(0).max(1),
	G().min(-2).max(3),
	G().min(0).max(1),
	G().min(-2).max(3)
]), Yy = [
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
], Xy = J({
	name: Z,
	start: G().min(0).max(36e5),
	end: G().min(0).max(36e5)
}).refine((e) => e.end > e.start, { message: "A range ends after it starts" }), Zy = J({
	t: G().min(0).max(36e5),
	value: G().min(-1e5).max(1e5),
	ease: qy.optional(),
	curve: Jy.optional()
}), Qy = q(Zy).max(500), $y = q(Zy.extend({ value: G().int().min(0).max(16777215) })).max(500), eb = J({
	t: G().min(0).max(36e5),
	state: Z,
	restart: X(!0).optional()
}), tb = J({
	t: G().min(0).max(36e5),
	frame: G().int().min(0).max(4095),
	play: X(!0).optional()
}), nb = J({
	x: Qy.optional(),
	y: Qy.optional(),
	rotation: Qy.optional(),
	scale: Qy.optional(),
	scaleY: Qy.optional(),
	opacity: Qy.optional(),
	skew: Qy.optional(),
	order: Qy.optional(),
	intensity: Qy.optional(),
	radius: Qy.optional(),
	cone: Qy.optional(),
	color: $y.optional(),
	facing: Qy.optional(),
	blend: Qy.optional(),
	trail: Qy.optional(),
	blur: Qy.optional(),
	motionBlur: Qy.optional(),
	tint: $y.optional(),
	flash: Qy.optional(),
	focus: Qy.optional(),
	bloom: Qy.optional(),
	shake: Qy.optional(),
	progress: Qy.optional(),
	visible: Qy.optional(),
	rate: Qy.optional(),
	state: q(eb).max(500).optional(),
	frame: q(tb).max(500).optional()
}), rb = Y([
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
]), ib = W().regex(/^#[0-9a-fA-F]{6}$/), ab = {
	blend: rb.exclude(["normal"]).optional(),
	blur: G().min(0).max(200).optional(),
	motionBlur: G().min(0).max(4).optional(),
	tint: ib.optional(),
	flash: G().min(0).max(1).optional(),
	flashColor: ib.optional(),
	mask: X(!0).optional()
}, ob = Qh("type", [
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
		blend: rb.exclude(["normal"]).optional()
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
function sb(e) {
	if ((e.type === "sway" || e.type === "wave") && e.amountParam !== void 0) return {
		id: e.amountParam,
		field: "amountParam"
	};
	if ((e.type === "spin" || e.type === "scroll" || e.type === "spring") && e.param !== void 0) return {
		id: e.param,
		field: "param"
	};
}
var cb = ng([G().min(-1).max(2), G().min(-1).max(2)]), lb = {
	id: Z,
	parent: Z.optional(),
	x: G().min(-1e5).max(1e5).optional(),
	y: G().min(-1e5).max(1e5).optional(),
	rotation: G().min(-3600).max(3600).optional(),
	scale: G().min(-1e3).max(1e3).optional(),
	scaleY: G().min(-1e3).max(1e3).optional(),
	pivot: cb.optional(),
	size: ng([G().min(1).max(1e5), G().min(1).max(1e5)]).optional(),
	opacity: G().min(0).max(1).optional(),
	label: W().trim().min(1).max(512).optional(),
	drawRank: G().int().min(0).max(1999).optional(),
	autoName: K().optional(),
	locked: K().optional(),
	hidden: K().optional(),
	behaviors: q(ob).max(8).optional(),
	emissive: G().min(0).max(1).optional()
}, ub = [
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
], db = Y(ub), fb = J({
	bones: q(Z).min(1).max(32),
	points: q(q(ng([
		G().int().min(0),
		G().min(-1e5).max(1e5),
		G().min(-1e5).max(1e5),
		G().min(0).max(1)
	])).min(1).max(4)).max(2e3)
}), pb = J({
	points: q(ng([G().min(-.5).max(1.5), G().min(-.5).max(1.5)])).min(3).max(2e3),
	triangles: q(ng([
		G().int().min(0),
		G().int().min(0),
		G().int().min(0)
	])).min(1).max(4e3),
	bind: fb.optional()
}).refine((e) => e.triangles.every((t) => t.every((t) => t < e.points.length)), { message: "A triangle names a point the mesh does not have." }).refine((e) => !e.bind || e.bind.points.length === e.points.length && e.bind.points.every((t) => t.every(([t]) => t < e.bind.bones.length)), { message: "A bound mesh needs an influence list for every point, naming its own bones." }), mb = J({
	x: G().min(-1e5).max(1e5).optional(),
	y: G().min(-1e5).max(1e5).optional(),
	rotation: G().min(-36e3).max(36e3).optional(),
	scaleX: G().min(0).max(100).optional(),
	scaleY: G().min(0).max(100).optional(),
	opacity: G().min(0).max(1).optional()
}), hb = J({
	src: Lg,
	cell: G().int().min(0).max(4095).optional(),
	duration: G().min(1).max(6e4),
	x: G().min(-1e5).max(1e5).optional(),
	y: G().min(-1e5).max(1e5).optional(),
	scaleX: G().min(.01).max(100).optional(),
	scaleY: G().min(.01).max(100).optional(),
	motion: mb.optional(),
	tween: qy.optional(),
	curve: Jy.optional(),
	crossfade: K().optional(),
	crossfadeDuration: G().min(1).max(6e4).optional(),
	tint: ib.optional(),
	flash: G().min(0).max(1).optional(),
	flashColor: ib.optional()
}), gb = J({
	src: Lg,
	fps: G().min(.1).max(120).optional(),
	playback: Y([
		"loop",
		"once",
		"ping-pong"
	]).optional(),
	offset: G().int().min(0).max(4096).optional(),
	animated: K().optional()
}), _b = (e, t) => ng([G().min(e).max(t), G().min(e).max(t)]), vb = {
	src: Lg.optional(),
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
	lifeOpacity: _b(0, 1).optional(),
	lifeScale: _b(0, 100).optional(),
	lifeTurn: _b(-3600, 3600).optional(),
	shape: Y([
		"point",
		"line",
		"box"
	]).optional(),
	area: ng([G().min(0).max(1e5), G().min(0).max(1e5)]).optional(),
	seed: G().int().min(0).max(2 ** 31 - 1).optional(),
	follow: X(!0).optional()
};
function yb(e) {
	let t = e.lifetime * (1 + (e.lifetimeSpread ?? 0));
	if (e.burst !== void 0) {
		let n = e.every === void 0 ? 1 : Math.ceil(t / e.every);
		return e.burst * n;
	}
	return Math.ceil((e.rate ?? 0) * t / 1e3);
}
var bb = J({
	x: G().min(-10).max(11),
	y: G().min(-10).max(11),
	in: ng([G().min(-20).max(20), G().min(-20).max(20)]).optional(),
	out: ng([G().min(-20).max(20), G().min(-20).max(20)]).optional(),
	smooth: X(!0).optional()
}), xb = Qh("kind", [
	J({
		kind: X("rect"),
		radius: G().min(0).max(1e5).optional()
	}),
	J({ kind: X("ellipse") }),
	J({
		kind: X("bezier"),
		points: q(bb).min(2).max(64),
		closed: X(!0).optional()
	})
]), Sb = Qh("type", [
	J({
		...lb,
		type: X("group"),
		...ab,
		origin: ng([G().min(-1e5).max(1e5), G().min(-1e5).max(1e5)]).optional()
	}),
	J({
		...lb,
		type: X("anchor"),
		role: db.optional()
	}),
	J({
		...lb,
		type: X("bone"),
		length: G().min(1).max(1e5),
		color: W().regex(/^#[0-9a-fA-F]{6}$/).optional(),
		role: db.optional()
	}),
	J({
		...lb,
		type: X("instance"),
		...ab,
		src: Lg,
		clip: Z.optional(),
		phase: G().min(-36e5).max(36e5).optional(),
		wear: q(Z).max(16).optional(),
		facing: Y(["right", "left"]).optional(),
		start: G().min(0).max(36e5).optional(),
		beforeStart: Y(["first", "hidden"]).optional(),
		repeat: Xh([G().int().min(1).max(1e4), X("forever")]).optional(),
		speed: G().min(0).max(100).optional()
	}),
	J({
		...lb,
		type: X("image"),
		...ab,
		src: Lg,
		slot: Z.optional(),
		mesh: pb.optional()
	}),
	J({
		...lb,
		type: X("shape"),
		...ab,
		form: xb,
		fill: ib.optional()
	}),
	J({
		...lb,
		type: X("light"),
		kind: Y(Gy),
		color: Wy.optional(),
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
		...lb,
		type: X("emitter"),
		...ab,
		...vb
	}),
	J({
		...lb,
		type: X("path"),
		points: q(ng([G().min(-1e5).max(1e5), G().min(-1e5).max(1e5)])).min(2).max(64),
		closed: X(!0).optional(),
		straight: X(!0).optional()
	}),
	J({
		...lb,
		type: X("sprite"),
		...ab,
		frameCanvas: ng([G().int().min(1).max(1e5), G().int().min(1).max(1e5)]).optional(),
		frameOrigin: ng([G().min(-1e7).max(1e7), G().min(-1e7).max(1e7)]).optional(),
		frameDuration: G().min(1).max(6e4).optional(),
		frameOffset: G().int().min(0).max(4095).optional(),
		randomStart: K().optional(),
		framePlayback: Y([
			"loop",
			"once",
			"ping-pong"
		]).optional(),
		spriteOverrides: ig(Z, J({
			playback: Y([
				"loop",
				"once",
				"ping-pong"
			]).optional(),
			offset: G().int().min(0).max(4095).optional(),
			randomStart: K().optional(),
			fps: G().min(.1).max(120).optional()
		})).optional(),
		spriteLengths: ig(Z, G().min(1).max(36e5)).optional(),
		spriteStarts: ig(Z, G().min(0).max(36e5)).optional(),
		frames: q(hb).min(1).max(256).optional(),
		sheet: gb.optional(),
		playback: Y([
			"loop",
			"once",
			"ping-pong"
		]).default("loop"),
		mesh: pb.optional()
	}),
	J({
		...lb,
		type: X("camera"),
		follow: J({
			target: Z,
			offset: ng([G().min(-1e5).max(1e5), G().min(-1e5).max(1e5)]).optional(),
			lag: G().min(0).max(1e4).optional()
		}).optional(),
		bounds: Z.optional()
	})
]), Cb = J({
	id: Z,
	default: G(),
	min: G().optional(),
	max: G().optional()
}), wb = Y([
	"loop",
	"ping-pong",
	"once",
	"hold"
]), Tb = J({
	t: G().min(0).max(36e5),
	offsets: q(ng([G().min(-10).max(10), G().min(-10).max(10)])).max(2e3),
	ease: qy.optional(),
	curve: Jy.optional()
}), Eb = J({
	id: Z,
	loop: wb,
	length: G().min(1).max(36e5),
	nestedOnLoop: Y(["restart", "play-on"]).optional(),
	tracks: ig(Z, nb),
	markers: q(J({
		t: G().min(0).max(36e5),
		name: Z
	})).max(200).optional(),
	ranges: q(Xy).max(100).optional(),
	deform: ig(Z, q(Tb).max(500)).optional(),
	frames: ig(Z, q(hb).max(256)).optional(),
	travel: Qy.optional(),
	params: ig(Z, Qy).optional(),
	generated: q(J({
		by: W().min(1).max(40),
		layer: Z.optional(),
		settings: ig(W().max(40), Xh([G().min(-1e6).max(1e6), W().max(80)]))
	})).max(32).optional()
}), Db = J({
	id: Z,
	clip: Z,
	blend: G().min(0).max(1e4).optional(),
	next: Z.optional(),
	speed: G().min(0).max(1e5).optional(),
	layers: q(J({
		clip: Z,
		nodes: q(Z).min(1).max(256)
	})).max(8).optional()
}), Ob = J({
	id: Z,
	mirror: K().optional(),
	pictures: ig(Z, Lg).optional(),
	rest: ig(Z, J({
		x: G().min(-1e5).max(1e5).optional(),
		y: G().min(-1e5).max(1e5).optional(),
		rotation: G().min(-3600).max(3600).optional()
	})).optional()
}), kb = [
	"standard",
	"sprite",
	"effect",
	"frames"
], Ab = Qh("type", [J({
	id: Z,
	type: X("ik"),
	bones: ng([Z, Z]),
	target: Z,
	bend: Xh([X(1), X(-1)]),
	mix: G().min(0).max(1).optional(),
	foot: Z.optional()
}), J({
	id: Z,
	type: X("path"),
	node: Z,
	path: Z,
	progress: G().min(-1e3).max(1e3).optional(),
	turn: X(!0).optional()
})]), jb = (e) => e.startsWith("part:") ? e.slice(5) : null, Mb = J({
	format: X(Ky),
	version: X(1),
	size: J({
		w: G().min(1).max(1e5),
		h: G().min(1).max(1e5)
	}),
	profile: Y(kb).optional(),
	frameSources: q(Lg).max(1e4).optional(),
	ground: G().min(-1e5).max(1e5).optional(),
	groundOffset: G().min(-1e3).max(1e3).optional(),
	faces: Y(["right", "left"]).optional(),
	fps: G().min(1).max(240).optional(),
	physics: J({
		gravity: G().min(1).max(1e5).optional(),
		jump: G().min(0).max(1e5).optional()
	}).optional(),
	params: q(Cb).max(64).optional(),
	nodes: q(Sb).max(2e3),
	clips: q(Eb).max(64).optional(),
	states: q(Db).max(64).optional(),
	skins: q(Ob).max(64).optional(),
	constraints: q(Ab).max(64).optional(),
	get parts() {
		return ig(Z, Mb).optional();
	}
}).superRefine((e, t) => {
	let n = (e, n) => t.addIssue({
		code: "custom",
		message: e,
		path: n
	});
	Object.keys(e.parts ?? {}).length > 32 && n("At most 32 animations inside one.", ["parts"]), Nb(e) > 5 && n("Animations can be nested 5 deep at most.", ["parts"]), e.nodes.forEach((t, r) => {
		let i = t.type === "instance" || t.type === "emitter" && t.particles === "animation" ? jb(t.src ?? "") : null;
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
		]), t.type === "emitter" && yb(t) > 256 && n(`Emitter "${t.id}" would keep more than 256 particles alive.`, ["nodes", i]), t.type === "emitter" && t.parent !== void 0 && r.get(t.parent)?.type === "emitter" && n("An emitter holds no layers.", [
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
			let i = sb(e), s = e.type === "scroll" && e.param === "camera" && a;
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
function Nb(e) {
	let t = 0;
	for (let n of Object.values(e.parts ?? {})) t = Math.max(t, Nb(n));
	return 1 + t;
}
var Pb = {
	blue: "#6eaaff",
	green: "#4ade80",
	red: "#f87171",
	yellow: "#facc15",
	violet: "#a78bfa"
};
function Fb(e) {
	return /-l(-|$)/.test(e) ? Pb.green : /-r(-|$)/.test(e) ? Pb.red : Pb.yellow;
}
//#endregion
//#region ../schema/src/frameAnimationDoc.ts
var Ib = ng([G().min(-1e5).max(1e5), G().min(-1e5).max(1e5)]), Lb = ng([G().min(1).max(1e5), G().min(1).max(1e5)]);
Xh([J({
	format: X("vortex-frame-animation"),
	version: X(1),
	canvas: Lb,
	origin: Ib,
	frames: q(hb).max(256),
	frameSources: q(hb.shape.src).max(1e4).optional(),
	playback: Y([
		"loop",
		"once",
		"ping-pong"
	]),
	randomStart: K().optional(),
	fps: G().min(1).max(240).optional(),
	pivot: ng([G().min(0).max(1), G().min(0).max(1)]).optional(),
	imageSize: Lb.optional()
}), Mb]), J({
	format: X("vortex-animation-layers"),
	version: X(1),
	nodes: q(Sb).min(1).max(2e3),
	clips: q(J({
		id: Z,
		length: G().min(1).max(36e5),
		loop: wb,
		tracks: ig(Z, nb),
		frames: ig(Z, q(hb).min(1).max(256)).optional()
	})).max(64),
	parts: ig(Z, Mb).optional()
}), J({
	format: X("vortex-animation-keys"),
	version: X(1),
	keys: q(J({
		node: Z,
		track: Y(Yy),
		dt: G().min(0).max(36e5),
		value: G(),
		ease: qy.optional(),
		curve: Jy.optional()
	})).max(2e3),
	bends: q(J({
		node: Z,
		dt: G().min(0).max(36e5),
		offsets: q(ng([G().min(-10).max(10), G().min(-10).max(10)])).max(2e3),
		ease: qy.optional(),
		curve: Jy.optional()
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
var Rb = {
	format: Ky,
	version: 1
};
function zb(e) {
	let t = (e) => ub.includes(e);
	return e.map((e) => {
		let n = (e.type === "bone" || e.type === "anchor") && t(e.id) ? { role: e.id } : {};
		return e.type === "bone" ? {
			...e,
			color: Fb(e.id),
			...n
		} : e.type === "anchor" ? {
			...e,
			...n
		} : e;
	});
}
function Bb(e) {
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
var Vb = {
	blank: {
		...Rb,
		size: {
			w: 640,
			h: 360
		},
		nodes: []
	},
	character: {
		...Rb,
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
		...Rb,
		size: {
			w: 640,
			h: 360
		},
		fps: 24,
		nodes: zb([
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
		...Rb,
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
		...Rb,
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
({ ...Vb }), Bb(Vb.skeleton);
//#endregion
//#region ../schema/src/workspace.ts
var Hb = J({
	schemaVersion: X(1),
	flags: ig(zg, Ty)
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
	imageEnter: N_.optional(),
	imageExit: N_.optional(),
	dialogBox: J({
		anchor: Y(["bottom", "top"]).default("bottom"),
		opacity: G().min(0).max(1).default(.85),
		nameplate: K().default(!0)
	})
});
//#endregion
//#region ../schema/src/collection.ts
var Ub = J({
	id: Z,
	story: Z,
	kind: Y(["main", "side"]),
	title: W().max(120).optional(),
	unlock: qg.optional(),
	position: J({
		x: G(),
		y: G()
	}).optional()
});
J({
	schemaVersion: X(1),
	id: Z,
	meta: J({ title: W().min(1).max(160) }),
	nodes: q(Ub),
	edges: q(J({
		from: Z,
		to: Z
	})).default([])
}), J({
	schemaVersion: X(1),
	story: jy,
	strings: ig(Vg, Ny),
	assets: Iy,
	characters: q(Hv).default([]),
	registry: Hb.optional()
}), J({
	story: jy,
	strings: ig(Vg, Ny)
});
//#endregion
//#region ../schema/src/validate.ts
function Wb(e) {
	return e.resultFlag ?? `${e.id}_result`;
}
function* Gb(e) {
	for (let t = 0; t < e.scenes.length; t++) {
		let n = e.scenes[t];
		for (let e = 0; e < n.steps.length; e++) yield {
			step: n.steps[e],
			path: `scenes[${t}].steps[${e}]`,
			sceneIndex: t
		};
	}
}
function Kb(e) {
	switch (e.type) {
		case "narration":
		case "line": return [e.text];
		case "choice": return [...e.prompt ? [e.prompt] : [], ...e.options.map((e) => e.text)];
		case "sequence": return e.skipPromptKey ? [e.skipPromptKey] : [];
		default: return [];
	}
}
function qb(e) {
	let t = [], n = [];
	e.type === "line" && t.push(e.speaker), (e.type === "line" || e.type === "narration") && e.voice && n.push(e.voice), e.type === "play-scene" && e.asset && n.push(e.asset);
	for (let r of e.stage ?? []) (r.op === "enter" || r.op === "exit" || r.op === "expr") && t.push(r.who), (r.op === "bg" || r.op === "sfx" || r.op === "show") && n.push(r.asset), r.op === "music" && r.asset && n.push(r.asset);
	return {
		who: t,
		assets: n
	};
}
function Jb(e) {
	let t = [];
	if (e.when && t.push(e.when), e.type === "fork") for (let n of e.routes) n.when && t.push(n.when);
	if (e.type === "choice") for (let n of e.options) n.when && t.push(n.when);
	return t;
}
function Yb(e) {
	let t = [];
	if (e.type === "set") for (let n of e.set) t.push(n.flag);
	if (e.type === "choice") for (let n of e.options) for (let e of n.set ?? []) t.push(e.flag);
	return e.type === "event" && t.push(Wb(e)), t;
}
var Xb = (e) => [...new Set(e)].sort();
function Zb(e) {
	let t = /* @__PURE__ */ new Set();
	for (let n of e.scenes) n.when && Yg(n.when, t);
	let n = [];
	for (let { step: r } of Gb(e)) {
		for (let e of Jb(r)) Yg(e, t);
		r.type === "event" && n.push(r);
	}
	return n.filter((e) => e.outcomes.length > 1 && t.has(Wb(e))).map((e) => e.id);
}
function Qb(e) {
	let t = new Set(Object.keys(e.flags)), n = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Set();
	for (let { step: t } of Gb(e)) t.type === "event" && (o.add(t.name), t.resultFlag || n.add(Wb(t)));
	let l = (e) => !t.has(e) && !n.has(e);
	for (let t of e.scenes) if (t.when) for (let e of Yg(t.when)) l(e) && r.add(e);
	for (let { step: t } of Gb(e)) {
		for (let e of Jb(t)) for (let t of Yg(e)) l(t) && r.add(t);
		for (let e of Yb(t)) l(e) && i.add(e);
		t.type === "end" && t.exit !== "done" && a.add(t.exit);
		let e = qb(t);
		e.who.forEach((e) => s.add(e)), e.assets.forEach((e) => c.add(e));
	}
	for (let t of Object.values(e.sequences)) for (let e of t.items) "src" in e && e.src && c.add(e.src);
	for (let t of e.scenes) t.meta.backgroundAsset && c.add(t.meta.backgroundAsset);
	return {
		exits: Xb(a),
		reads: Xb(r),
		sets: Xb(i),
		hostEvents: Xb(o),
		characters: Xb(s),
		assets: Xb(c)
	};
}
var $b = /* @__PURE__ */ new Set([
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
function ex(e, t = {}) {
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
	for (let { step: t, path: n } of Gb(e)) s.has(t.id) && i("duplicate-id", `Step id "${t.id}" is used more than once.`, n), s.add(t.id), t.type === "mark" && c.add(t.id);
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
	for (let { step: t } of Gb(e)) t.type === "event" && !t.resultFlag && u.add(Wb(t));
	let d = new Set(Object.keys(t.registry?.flags ?? {})), f = /* @__PURE__ */ new Set([...e.contract.reads, ...e.contract.sets]), p = (e) => l.has(e) || u.has(e) || d.has(e) || f.has(e);
	for (let e of l) d.has(e) && i("flag-shadows-shared", `Local flag "${e}" has the same name as a shared flag in the workspace.`, `flags.${e}`);
	let m = t.characters || e.characters.length > 0 ? new Map(Wv(t.characters ?? [], e.characters).map((e) => [e.id, e])) : void 0, h = /* @__PURE__ */ new Set(), g = /* @__PURE__ */ new Set(), _ = (t, n, r) => {
		p(t) ? d.has(t) && !l.has(t) && !u.has(t) && ((n === "read" ? e.contract.reads : e.contract.sets).includes(t) || a(n === "read" ? "contract-reads-missing" : "contract-sets-missing", `Shared flag "${t}" is ${n === "read" ? "read" : "set"} but not listed in the contract.`, r)) : i("unknown-flag", `Flag "${t}" is not declared in the story, the workspace registry or the contract.`, r);
	};
	for (let t of [e.meta.titleKey, e.meta.summaryKey]) t && g.add(t);
	for (let t of e.scenes) for (let e of [t.meta.displayTitle, t.meta.displaySubtitle]) e && g.add(e);
	let v = /* @__PURE__ */ new Set(["done", ...e.contract.exits]), y = /* @__PURE__ */ new Map(), b = /* @__PURE__ */ new Set();
	for (let { step: t, path: n } of Gb(e)) t.type === "sequence" && t.hold && y.set(t.id, n), t.type === "hold-end" && (y.has(t.start) ? b.add(t.start) : a("hold-end-without-start", `This end step has no held sequence before it (step "${t.start}").`, `${n}.start`));
	for (let [e, t] of y) b.has(e) || a("hold-never-ends", "This held sequence is never ended, so it stays to the end.", t);
	let x = /* @__PURE__ */ new Map();
	for (let { step: t } of Gb(e)) x.set(t.id, t.hidden === !0);
	for (let { step: t, path: n } of Gb(e)) t.type === "hold-end" && y.has(t.start) && x.get(t.start) !== (t.hidden === !0) && a("hold-half-hidden", "A held sequence and its end step must both be hidden or both shown.", n);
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
	let S = [...Gb(e)].filter(({ step: e }) => e.hidden === !0 && (e.stage ?? []).some((e) => $b.has(e.op)));
	S.length > 0 && a("hidden-sets-stage", S.length === 1 ? "A hidden step sets up the stage, so the steps after it see a different stage." : `${S.length} hidden steps set up the stage, so the steps after them see a different stage.`, S[0].path);
	let C = null, w = "";
	for (let { step: t, path: n } of Gb(e)) {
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
			for (let n of Yg(e.when)) _(n, "read", `scenes[${t}].when`);
			Xg(e.when) && a("completed-in-story", "\"completed\" conditions only work in collections, not inside a story.", `scenes[${t}].when`);
		}
	});
	let E = /* @__PURE__ */ new Map();
	for (let { step: t, path: n } of Gb(e)) t.type === "event" && E.set(Wb(t), {
		outcomes: t.outcomes,
		path: n
	});
	let D = /* @__PURE__ */ new Set(), O = (e, t) => {
		if ("flag" in e) {
			let n = E.get(e.flag);
			if (!n) return;
			D.add(e.flag);
			let r = "is" in e ? e.is : "isNot" in e ? e.isNot : void 0;
			typeof r == "string" && !n.outcomes.includes(r) && a("unknown-outcome", `"${e.flag}" is never "${r}": the event reports ${n.outcomes.map((e) => `"${e}"`).join(", ")}.`, t);
		} else "and" in e ? e.and.forEach((e) => O(e, t)) : "or" in e ? e.or.forEach((e) => O(e, t)) : "not" in e && O(e.not, t);
	};
	e.scenes.forEach((e, t) => {
		e.when && O(e.when, `scenes[${t}].when`);
	});
	for (let { step: t, path: n } of Gb(e)) for (let e of Jb(t)) O(e, `${n}.when`);
	for (let [e, { outcomes: t, path: n }] of E) t.length > 1 && !D.has(e) && a("event-result-unused", "Nothing in the story reads the result of this event, so every outcome plays the same.", n);
	for (let { step: n, path: r } of Gb(e)) {
		n.type === "goto" && (n.scene !== void 0 && n.mark !== void 0 ? i("goto-target", "A Go to step has a scene or a loop point, not both.", r) : n.scene === void 0 && n.mark === void 0 ? a("goto-target", "This Go to step has nowhere to go.", r) : n.scene !== void 0 && !o.has(n.scene) ? a("unknown-scene", `The scene "${n.scene}" this step goes to does not exist.`, r) : n.scene !== void 0 && T.has(n.scene) ? i("into-triggered", `The scene "${n.scene}" is started by the game, so a Go to step cannot go to it.`, r) : n.mark !== void 0 && !c.has(n.mark) && a("unknown-mark", "The loop point this step goes back to does not exist.", r)), n.type === "leave" && n.from === "fork" && !n.inRoute && a("leave-fork-outside", "Leave fork does nothing outside a fork route.", r);
		for (let e of Jb(n)) {
			for (let t of Yg(e)) _(t, "read", `${r}.when`);
			Xg(e) && a("completed-in-story", "\"completed\" conditions only work in collections, not inside a story.", `${r}.when`);
		}
		for (let e of Yb(n)) _(e, "set", r);
		if (n.type === "sequence" && (h.add(n.ref), n.ref in e.sequences || i("unknown-sequence", `Sequence "${n.ref}" is not defined.`, `${r}.ref`)), n.type === "play-scene" && !n.asset && a("no-scene", "This step has no scene to play.", `${r}.asset`), n.type === "event" && (n.outcomes.includes(n.default) || i("bad-default-outcome", `Default outcome "${n.default}" is not one of the outcomes.`, `${r}.default`), new Set(n.outcomes).size !== n.outcomes.length && i("duplicate-outcome", "Outcomes must be unique.", `${r}.outcomes`)), n.type === "choice") {
			let e = /* @__PURE__ */ new Set();
			n.options.forEach((t, n) => {
				e.has(t.id) && i("duplicate-id", `Option id "${t.id}" is used more than once.`, `${r}.options[${n}]`), e.add(t.id);
			});
		}
		n.type === "end" && !v.has(n.exit) && i("unknown-exit", `Exit "${n.exit}" is not "done" or listed in the contract.`, `${r}.exit`);
		for (let e of Kb(n)) g.add(e), t.strings && !(e in t.strings.entries) && i("missing-string", `String "${e}" is missing from the ${t.strings.lang} table.`, r);
		let s = qb(n);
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
				t && !Xv(t, n) && a("no-stage-picture", `Character "${e}" has no stage picture${n ? ` for "${n}"` : ""}, so a placeholder is drawn.`, r);
			}
			for (let [t, n] of e) {
				let e = m.get(t), i = e ? Gv(e) : [];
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
	let ee = Qb(e), te = (e, t) => t.filter((t) => !e.includes(t));
	for (let [t, n] of [["hostEvents", "contract-host-events-missing"], ["characters", "contract-characters-missing"]]) {
		let r = te(e.contract[t], ee[t]);
		r.length && a(n, `Contract.${t} is missing: ${r.join(", ")}.`, `contract.${t}`);
	}
	return n;
}
var tx = (e) => e.some((e) => e.level === "error");
//#endregion
//#region ../schema/src/sceneReset.ts
function nx(e, t) {
	let n = e.meta.reset, r = t?.sceneReset;
	return {
		people: n?.people ?? r?.people ?? !1,
		world: n?.world ?? r?.world ?? !1,
		music: n?.music ?? r?.music ?? !1
	};
}
function rx(e) {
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
var ix = "vortex-scene", ax = Y([
	"visual",
	"audio",
	"camera",
	"event"
]), ox = J({
	id: Z,
	name: W().max(80),
	kind: ax,
	muted: X(!0).optional(),
	locked: X(!0).optional(),
	hidden: X(!0).optional()
}), sx = Y([
	"once",
	"loop",
	"hold",
	"fit"
]), cx = Y([
	"linear",
	"smooth",
	"slow",
	"fast"
]), lx = {
	fadeInMs: Gg.optional(),
	fadeOutMs: Gg.optional(),
	fadeCurve: cx.optional()
}, ux = [
	"down",
	"up",
	"left",
	"right"
];
Y(ux);
var dx = Y([...ux, "zoom"]), fx = {
	slideIn: dx.optional(),
	slideOut: dx.optional(),
	slideDistance: G().min(.01).max(1).optional(),
	inFade: X(!1).optional(),
	outFade: X(!1).optional()
}, px = Gg, mx = {
	id: Z,
	track: Z,
	start: px,
	length: G().int().min(0).max(6e5),
	label: W().max(120).optional(),
	disabled: X(!0).optional()
}, hx = px.optional(), gx = G().min(.1).max(4).optional(), _x = (e, t) => q(J({
	t: px,
	value: G().min(e).max(t),
	ease: qy.optional()
})).max(200), vx = J({
	x: _x(-5, 5).optional(),
	y: _x(-5, 5).optional(),
	scale: _x(0, 8).optional(),
	rotation: _x(-3600, 3600).optional(),
	opacity: _x(0, 1).optional(),
	animated: K().optional(),
	rest: J({
		x: G().min(-5).max(5).optional(),
		y: G().min(-5).max(5).optional(),
		scale: G().min(0).max(8).optional(),
		rotation: G().min(-3600).max(3600).optional(),
		opacity: G().min(0).max(1).optional()
	}).optional()
}), yx = J({
	size: G().min(.3).max(6).optional(),
	color: Wg.optional(),
	bold: K().optional(),
	caps: X(!0).optional(),
	tracking: G().min(0).max(1).optional(),
	lineHeight: G().min(.8).max(3).optional(),
	before: G().min(0).max(10).optional(),
	after: G().min(0).max(10).optional()
}), bx = J({
	heading: yx.optional(),
	sub: yx.optional(),
	text: yx.optional(),
	role: yx.optional(),
	columns: G().min(0).max(10).optional(),
	gap: G().min(0).max(20).optional(),
	fade: G().min(0).max(50).optional(),
	leadMs: G().int().min(0).max(6e4).optional(),
	trailMs: G().int().min(0).max(6e4).optional()
}), xx = J({
	style: Y(["typewriter", "fade"]),
	unit: Y([
		"letter",
		"word",
		"line"
	]).optional(),
	ms: G().int().min(100).max(6e4).optional()
}), Sx = Jh({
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
}), Cx = J({
	fill: Wg.optional(),
	opacity: G().min(0).max(1).optional(),
	radius: G().min(0).max(4).optional(),
	padding: G().min(0).max(4).optional(),
	border: Wg.optional(),
	borderWidth: G().min(.02).max(.5).optional(),
	borderStyle: Y([
		"solid",
		"dashed",
		"dotted"
	]).optional(),
	tail: Sx.optional(),
	avatar: J({
		image: Rg,
		crop: Lv.optional(),
		side: Y(["left", "right"]).optional(),
		size: G().min(1).max(16).optional()
	}).optional(),
	nameColor: Wg.optional(),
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
	image: Rg.optional(),
	slice: G().int().min(1).max(512).optional()
}), wx = Qh("type", [
	J({
		...mx,
		type: X("animation"),
		...lx,
		...fx,
		src: Rg,
		clip: Z.optional(),
		state: Z.optional(),
		range: Z.optional(),
		params: ig(Z, G()).optional(),
		trimIn: hx,
		loop: sx.optional(),
		speed: gx,
		transform: vx.optional()
	}),
	J({
		...mx,
		type: X("image"),
		...lx,
		...fx,
		src: Rg,
		cell: G().int().min(0).max(4095).optional(),
		transform: vx.optional()
	}),
	J({
		...mx,
		type: X("video"),
		...lx,
		...fx,
		src: Rg,
		volume: Kg.optional(),
		muted: X(!0).optional(),
		trimIn: hx,
		loop: sx.optional(),
		speed: gx,
		transform: vx.optional()
	}),
	J({
		...mx,
		type: X("sound"),
		src: Rg,
		trimIn: hx,
		volume: Kg.optional(),
		pan: G().min(-1).max(1).optional(),
		...lx
	}),
	J({
		...mx,
		type: X("music"),
		src: Rg,
		trimIn: hx,
		volume: Kg.optional(),
		duck: X(!1).optional(),
		duckLevel: Kg.optional(),
		...lx
	}),
	J({
		...mx,
		type: X("text"),
		...lx,
		...fx,
		key: Z,
		follow: Z.optional(),
		credits: bx.optional(),
		reveal: xx.optional(),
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
		color: Wg.optional(),
		shadow: Xh([X(!1), J({
			color: Wg.optional(),
			opacity: G().min(0).max(1).optional(),
			blur: G().min(0).max(2).optional(),
			x: G().min(-1).max(1).optional(),
			y: G().min(-1).max(1).optional()
		})]).optional(),
		outline: J({
			color: Wg.optional(),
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
		panel: Cx.optional(),
		nameKey: Z.optional(),
		transform: vx.optional()
	}),
	J({
		...mx,
		type: X("camera"),
		x: _x(-5, 5).optional(),
		y: _x(-5, 5).optional(),
		zoom: _x(.1, 10).optional()
	}),
	J({
		...mx,
		type: X("event"),
		name: Z,
		payload: ig(W(), Mg()).optional()
	})
]), Tx = {
	animation: "visual",
	image: "visual",
	video: "visual",
	text: "visual",
	sound: "audio",
	music: "audio",
	camera: "camera",
	event: "event"
}, Ex = J({
	name: Z,
	start: px,
	end: px
}).refine((e) => e.end > e.start, { message: "A section ends after it starts" }), Dx = J({
	axis: Y(["x", "y"]),
	at: G().min(-16384).max(16384)
}), Ox = J({
	format: X(ix),
	version: X(1),
	size: J({
		w: G().int().min(16).max(8192),
		h: G().int().min(16).max(8192)
	}),
	fps: G().int().min(1).max(120).default(30),
	tracks: q(ox).max(64),
	items: q(wx).max(2e3),
	sections: q(Ex).max(100).optional(),
	languages: q(W().min(2).max(16)).min(1).max(32).optional(),
	texts: ig(Z, ig(W(), W().max(8e3))).optional(),
	guides: q(Dx).max(200).optional(),
	markers: q(J({
		t: px,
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
		a ? a.kind !== Tx[e.type] && t.addIssue({
			code: "custom",
			message: `A ${e.type} item belongs on a ${Tx[e.type]} track`,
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
function kx(e) {
	let t = 0;
	for (let n of e.items) t = Math.max(t, n.start + n.length);
	return t;
}
function Ax(e, t) {
	let n = null;
	for (let r of e.items) r.type !== "event" || r.disabled || r.name !== t || (n === null || r.start < n) && (n = r.start);
	return n;
}
//#endregion
//#region ../schema/src/sceneEdit.ts
var jx = (e) => e.languages ?? ["en"], Mx = (e) => e === "zh" ? "zh-Hans" : e, Nx = (e, t) => Mx(e) === Mx(t), Px = (e) => `vns.lang.${e}`;
function Fx(e) {
	let t = e.toLowerCase();
	return t === "zh" || /^zh-(cn|sg|hans)/.test(t) ? "zh-Hans" : t.startsWith("zh") ? "zh-Hant" : t.split("-")[0] ?? t;
}
function Ix(e, t, n) {
	let r = [.../* @__PURE__ */ new Set([e.source, ...e.available])], i = (e) => r.find((t) => Nx(t, e));
	if (t) {
		let e = i(t);
		if (e) return e;
	}
	for (let e of n) {
		let t = i(Fx(e));
		if (t) return t;
	}
	return e.source;
}
function Lx(e) {
	let t = Mx(e);
	if (t === "zh-Hans") return "zh";
	if (t.split("-")[0] === "en") return "en";
}
function Rx(e) {
	return /^zh(-(hans|cn|sg))?$/i.test(e) ? "中文" : new Intl.DisplayNames([e], { type: "language" }).of(e) ?? e;
}
function zx(e) {
	return /\p{Script=Latin}/u.test(Rx(e)) ? e.split("-")[0].toUpperCase() : Rx(e);
}
function Bx(e) {
	let t = zx(e);
	return /\p{Script=Latin}/u.test(t) ? t : Array.from(t)[0] ?? t;
}
//#endregion
//#region ../../apps/studio/app/composables/usePlayerI18n.ts
var Vx = Symbol("playerLang"), Hx = Symbol("playerWords");
function Ux(e) {
	let t = Rn(Hx, null);
	if (t) {
		let n = e ?? Rn(Vx, null);
		return {
			t: (e, r = {}) => t.t(e, r, n?.value),
			ready: t.ready,
			locale: /* @__PURE__ */ N(n?.value ?? "en")
		};
	}
	let n = useI18n(), r = e ?? Rn(Vx, null), { $i18n: i } = useNuxtApp(), a = V(() => r ? Lx(r.value) : void 0), o = /* @__PURE__ */ N(0);
	Hn(a, async (e) => {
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
var Wx = { class: "text-muted" }, Gx = { class: "text-highlighted" }, Kx = /* @__PURE__ */ lr({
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
		Ns(n, () => {
			t.value = !1;
		});
		let { t: r } = Ux();
		return (i, a) => {
			let o = Es;
			return F(), L(o, {
				open: t.value,
				"onUpdate:open": a[0] ||= (e) => t.value = e,
				title: P(r)("player.flags"),
				description: P(r)("player.flagsHint")
			}, {
				body: Fn(() => [R("dl", {
					ref_key: "bodyRoot",
					ref: n,
					class: "grid grid-cols-[auto_1fr] gap-x-6 gap-y-1 font-mono text-sm"
				}, [(F(!0), I(oa, null, zr(e.flags, (e, t) => (F(), I(oa, { key: t }, [R("dt", Wx, M(t), 1), R("dd", Gx, M(String(e)), 1)], 64))), 128))], 512)]),
				_: 1
			}, 8, [
				"open",
				"title",
				"description"
			]);
		};
	}
}), qx = {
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
}, Jx = ["viewBox", "innerHTML"], Yx = /* @__PURE__ */ lr({
	__name: "UIcon",
	props: { name: { type: String } },
	setup(e) {
		let t = e, n = V(() => qx[t.name.replace(/^i-lucide-/, "")] ?? "");
		return (e, t) => (F(), I("svg", {
			class: "vn-ui-icon",
			viewBox: `0 0 ${P(24)} ${P(24)}`,
			width: "1em",
			height: "1em",
			"aria-hidden": "true",
			innerHTML: n.value
		}, null, 8, Jx));
	}
}), Xx = [
	"data-variant",
	"data-color",
	"data-size",
	"data-icon-only"
], Zx = /* @__PURE__ */ lr({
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
			let i = Yx;
			return F(), I("button", {
				type: "button",
				class: "vn-ui-button",
				"data-variant": e.variant,
				"data-color": e.color,
				"data-size": e.size,
				"data-icon-only": e.icon && !e.label && !P(t).default ? "" : void 0
			}, [e.icon ? (F(), L(i, {
				key: 0,
				name: e.icon
			}, null, 8, ["name"])) : B("", !0), Br(n.$slots, "default", {}, () => [Ca(M(e.label), 1)])], 8, Xx);
		};
	}
});
//#endregion
//#region ../engine/src/conditions.ts
function Qx(e, t) {
	if ("flag" in e) {
		let n = t.getFlag(e.flag);
		return "is" in e ? n !== void 0 && n === e.is : "isNot" in e ? n === void 0 || n !== e.isNot : typeof n == "number" ? "gt" in e ? n > e.gt : "gte" in e ? n >= e.gte : "lt" in e ? n < e.lt : n <= e.lte : !1;
	}
	return "completed" in e ? t.isCompleted?.(e.completed) ?? !1 : "and" in e ? e.and.every((e) => Qx(e, t)) : "or" in e ? e.or.some((e) => Qx(e, t)) : !Qx(e.not, t);
}
function $x(e, t) {
	return "to" in t ? t.to : (typeof e == "number" ? e : 0) + t.add;
}
function eS(e, t) {
	let n = {};
	for (let [e, r] of Object.entries(t?.flags ?? {})) n[e] = r.default;
	for (let [t, r] of Object.entries(e.flags)) n[t] = r.default;
	return n;
}
//#endregion
//#region ../engine/src/scenes.ts
function tS(e, t, n, r, i, a = 0, o = !1) {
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
function nS(e) {
	let t = e.settings?.sceneFadeOutMs ?? 500, n = e.settings?.sceneFadeInMs ?? 500, r = e.settings?.sceneGapMs ?? 1500, i = e.settings?.sceneTitleMs ?? 3500, a = e.settings?.sceneTitleGapMs ?? 1e3, o = e.scenes.filter((e) => !e.trigger), s = [...o, ...e.scenes.filter((e) => e.trigger)], c = new Set(e.scenes.filter((e) => e.trigger).map((e) => e.id)), l = [], u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Map();
	s.forEach((o, s) => {
		let f = [], p = c.has(o.id), m = p ? 0 : t, h = p ? 0 : n, g = p ? 0 : r, _ = p ? 0 : i, v = p ? "quiet" : o.meta.start ?? e.settings?.sceneStart ?? "title";
		o.steps.forEach((e, t) => {
			e.type === "leave" && u.set(e.id, Pv(o.steps, t)), e.type === "goto" && e.scene !== void 0 && e.mark === void 0 && u.set(e.id, { scene: e.scene }), e.type === "goto" && e.mark !== void 0 && e.scene === void 0 && u.set(e.id, { mark: e.mark });
		});
		let y = s > 0 ? g : 0, b = p && Ay(o) === "overlay" ? void 0 : o.meta.backgroundAsset, x = b ? [{
			op: "bg",
			asset: b
		}] : [], S = p || s === 0 ? [] : rx(nx(o, e.settings)), C = (s > 0 ? m > 0 || h > 0 || y > 0 : h > 0) || x.length > 0 || S.length > 0, w = kv(o.steps);
		Mv(o.steps).forEach((e, t) => {
			let n = t === 0, r = Av(o.steps[t], w).map(({ fork: e, route: t }) => {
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
					step: tS(`scene-in:${o.id}`, "through", 0, h, c.length > 0 ? c : void 0, y)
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
					step: tS(`scene-out:${o.id}`, "out", m, 0, void 0, 0, a)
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
		let D = o.when;
		D && (f = f.map((e) => ({
			...e,
			step: {
				...e.step,
				when: e.step.when ? { and: [D, e.step.when] } : D
			},
			...e.chain ? { own: e.own ? { and: [D, e.own] } : D } : {}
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
function rS() {
	return {
		background: null,
		music: null,
		tone: null,
		portraits: {},
		objects: {},
		veil: null
	};
}
function iS(e, ...t) {
	let n = { ...e };
	for (let e of t) delete n[e];
	return n;
}
function aS(e, t) {
	return Object.fromEntries(Object.entries(e).filter(([e]) => e !== t));
}
var oS = (e) => typeof e == "function" ? { defaultExpression: e } : e ?? {};
function sS(e, t, n) {
	return Object.entries(e.portraits).filter(([e, r]) => e !== n && r.slot === t && !r.pos).map(([e]) => e);
}
function cS(e, t, n = {}) {
	let r = oS(n).defaultExpression ?? (() => void 0);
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
			let r = iS(n, "brightness");
			return {
				...e,
				portraits: {
					...e.portraits,
					[t.who]: t.brightness === 1 ? r : {
						...r,
						brightness: t.brightness
					}
				}
			};
		}
		case "enter": {
			let n = t.expr ?? r(t.who), i = t.share === !1 && t.slot && !t.pos ? sS(e, t.slot, t.who).reduce(aS, e.portraits) : e.portraits;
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
			portraits: aS(e.portraits, t.who)
		};
		case "expr": {
			let n = e.portraits[t.who];
			if (!n) return e;
			let r = iS(n, "exprChange");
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
					layer: t.layer ?? "front"
				}
			}
		};
		case "hide": return {
			...e,
			objects: aS(e.objects, t.id)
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
function lS(e, t, n) {
	return t.reduce((e, t) => cS(e, t, n), e);
}
function uS(e) {
	let t = Object.entries(e.portraits).filter(([, e]) => e.temporary).map(([e]) => e);
	return t.length === 0 ? e : {
		...e,
		portraits: t.reduce(aS, e.portraits)
	};
}
function dS(e, t, n) {
	let r = t.speaker, i = t.portrait, a = e.portraits[r], o = i?.layer ?? a?.layer, s = a ? iS(a, "exprChange") : {}, c = a && t.expr && t.expr !== (a.expr ?? n.defaultExpression?.(r)) && t.exprChange ? { exprChange: t.exprChange } : {}, l = (t) => ({
		...e,
		portraits: {
			...e.portraits,
			[r]: {
				...t,
				...o ? { layer: o } : {}
			}
		}
	}), u = i?.show === void 0 ? n.stageByDefault !== !1 : s_(i.show), d = !(t.stage ?? []).some((e) => e.op === "enter" && e.who === r && (e.slot !== void 0 || e.pos !== void 0)) && (i?.faceSide === "left" || i?.faceSide === "right") ? i.faceSide : void 0, f = i?.picture ?? (a || u && (t.expr || n.defaultExpression?.(r) || n.hasPicture?.(r)) ? "temporary" : "face");
	if (f === "face") return e;
	if (f === "leave") return a ? l({
		...s,
		...t.expr ? { expr: t.expr } : {},
		...c,
		temporary: !0
	}) : e;
	let p = t.expr ?? a?.expr ?? n.defaultExpression?.(r), m = i?.flip ?? a?.flip;
	if (a && !a.temporary && f === "temporary") {
		let e = i?.slot ?? (i?.pos ? void 0 : d), n = i?.pos !== void 0 || e !== void 0, r = iS(s, "slot", "pos");
		return l({
			...n ? r : s,
			...i?.pos ? { pos: i.pos } : e ? { slot: e } : {},
			...t.expr ? { expr: t.expr } : {},
			...c
		});
	}
	let h = i?.pos, g = h ? void 0 : i?.slot ?? d ?? a?.slot ?? n.home?.(r) ?? n.speakerSide?.(r, i) ?? "left", _ = e.portraits;
	if (g) {
		let n = new Set((t.stage ?? []).flatMap((e) => e.op === "enter" ? [e.who] : [])), a = sS(e, g, r).filter((e) => !n.has(e));
		f === "stage" && (_ = ((i?.ifTaken ?? "replace") === "replace" ? a : a.slice(0, a.length - 1)).reduce(aS, _));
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
				...f === "temporary" ? { temporary: !0 } : {}
			}
		}
	};
}
function fS(e, t, n) {
	let r = oS(n), i = t.stage ?? [], a = lS(t.type === "transition" && Iv(t).mode === "out" ? e : uS(e), i.filter((e) => e.op !== "light"), r);
	if (t.type === "autoplay-start" && (a = {
		...a,
		autoplay: [...(a.autoplay ?? []).filter((e) => e.start !== t.id), {
			start: t.id,
			settings: W_(t.settings)
		}]
	}), t.type === "autoplay-end") {
		let e = a.autoplay?.findIndex((e) => e.start === t.start) ?? -1;
		if (e >= 0) {
			let t = a.autoplay.slice(0, e);
			a = { ...a }, t.length ? a.autoplay = t : delete a.autoplay;
		}
	}
	if (t.type === "line" && (a = dS(a, t, r)), a = lS(a, i.filter((e) => e.op === "light"), r), t.type !== "transition") return a;
	let o = Iv(t);
	return {
		...a,
		veil: o.mode === "out" ? {
			color: o.color,
			affects: o.affects
		} : null
	};
}
function pS() {
	let e = /* @__PURE__ */ new Set(), t = null, n = {}, r = [], i = /* @__PURE__ */ new Map(), a = {}, o = "en", s = {}, c = {}, l = [], u = {}, d = rS(), f = "idle", p = -1, m = /* @__PURE__ */ new Map(), h, g, _ = null, v = /* @__PURE__ */ new Set(), y = /* @__PURE__ */ new Set(), b = (e) => v.has(e.name) || y.has(e.id), x = !1, S = /* @__PURE__ */ new Map(), C = 0, w = null, T = (t, ...n) => {
		for (let r of [...e]) r[t]?.apply(r, n);
	}, E = () => {
		if (!t) throw Error("No story loaded. Call load() first.");
		return t;
	}, D = (e) => {
		let t = Py(a[o]?.entries[e]);
		if (t !== void 0) return t;
		let n = E().story.languages.source;
		return Py(a[n]?.entries[e]) ?? `⟦${e}⟧`;
	}, O = (e) => E().characters.find((t) => t.id === e), ee = (e) => {
		let t = O(e)?.names;
		return t ? Uv(t, o, E().story.languages.source) ?? e : e;
	}, te = {
		defaultExpression: (e) => O(e)?.defaultExpression,
		hasPicture: (e) => Object.keys(O(e)?.expressions ?? {}).length > 0,
		home: (e) => O(e)?.home,
		speakerSide: (e, t) => {
			let n = h_(E().story.settings?.portraits);
			if (!c_(t?.show ?? n.show)) return;
			let r = t?.faceSide ?? O(e)?.faceSide ?? n.faceSide;
			return r === "follow" ? void 0 : r;
		},
		get stageByDefault() {
			return s_(h_(E().story.settings?.portraits).show);
		}
	}, ne = (e) => s[e], re = (e, t) => {
		let n = s[e];
		s = {
			...s,
			[e]: t
		}, n !== t && T("flagChanged", e, t, n);
	}, k = {
		getFlag: ne,
		isCompleted: (e) => n.isCompleted?.(e) ?? !1
	}, ie = (e) => x || e.when === void 0 || Qx(e.when, k), ae = (e) => {
		let t = e.chain;
		if (x || !t || S.size === 0) return ie(e.step);
		let n = !1;
		for (let e of t) {
			let t = S.get(e.fork);
			if (t !== void 0) {
				if (t !== e.route) return !1;
				n = !0;
			}
		}
		if (!n) return ie(e.step);
		let r = t.flatMap((e) => !S.has(e.fork) && e.when ? [e.when] : []);
		return e.own && r.push(e.own), r.every((e) => Qx(e, k));
	}, A = (e, t) => {
		_ = {
			view: e,
			stage: d
		}, T("view", e, d, t);
	}, oe = (e) => e.filter((e) => e.op === "effect" || e.op === "sfx"), se = (e, t = !1) => {
		let n = E().story, r = n.scenes.find((t) => t.steps.some((t) => t.id === e.id)), i = d.autoplay?.at(-1)?.settings, a = e.type === "line" || e.type === "narration" ? e.playback?.durationMs : void 0, o = (e.type === "line" || e.type === "narration") && (r?.playback || e.playback || n.settings?.autoplayDelayMs !== void 0 || n.settings?.autoplayAllowManualAdvance !== void 0) ? H_(n.settings, r?.playback, e.playback) : void 0, s = i ? {
			...i,
			...a === void 0 ? {} : { durationMs: a }
		} : o, c = s ? { playback: s } : {};
		switch (e.type) {
			case "narration": return {
				kind: "narration",
				presentation: av(e.presentation, n.settings?.presentation),
				...c,
				stepId: e.id,
				text: D(e.text),
				...e.voice ? { voice: e.voice } : {},
				...e.voice && e.duckMusic === !1 ? { duckMusic: !1 } : {}
			};
			case "line": {
				let t = O(e.speaker)?.color, r = O(e.speaker)?.speakerBadge;
				return {
					kind: "line",
					presentation: iv(e.presentation, n.settings?.presentation, { stagePortrait: !!e.speaker && !!d.portraits[e.speaker] && Object.keys(O(e.speaker)?.expressions ?? {}).length > 0 }),
					...r ? { speakerBadge: r } : {},
					...c,
					stepId: e.id,
					speaker: e.speaker,
					speakerName: ee(e.speaker),
					...t ? { speakerColor: t } : {},
					...e.expr ? { expr: e.expr } : {},
					...e.portrait ? { portrait: e.portrait } : {},
					text: D(e.text),
					...e.voice ? { voice: e.voice } : {},
					...e.voice && e.duckMusic === !1 ? { duckMusic: !1 } : {}
				};
			}
			case "choice": {
				let t = e.options.filter((e) => ie(e)).map((e) => ({
					id: e.id,
					text: D(e.text)
				}));
				return {
					kind: "choice",
					stepId: e.id,
					...e.prompt ? { prompt: D(e.prompt) } : {},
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
				...e.skipPromptKey ? { skipPrompt: D(e.skipPromptKey) } : {}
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
				...Iv(e),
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
	}, ce = (e) => {
		let t = E().story.scenes.find((t) => t.id === e).meta;
		return {
			sceneId: e,
			title: t.displayTitle ? D(t.displayTitle) : t.title,
			...t.displaySubtitle ? { subtitle: D(t.displaySubtitle) } : t.subtitle ? { subtitle: t.subtitle } : {},
			...t.location ? { location: t.location } : {},
			...t.time ? { time: t.time } : {}
		};
	}, le = (e) => {
		let t = E().story.scenes.find((t) => t.id === e);
		return (t.trigger ? "quiet" : t.meta.start ?? E().story.settings?.sceneStart ?? "title") === "corner" ? {
			...ce(e),
			corner: !0
		} : ce(e);
	}, ue = (e) => {
		let t = w;
		t && (w = null, {phase: f, cursor: p, stage: d, exitName: g, current: _, chosenRoutes: S} = t.outer, T("playEnd", {
			sceneId: t.sceneId,
			exit: e
		}));
	}, de = (e) => {
		w ? ue(e) : (f = "ended", g = e, A({
			kind: "ended",
			exit: e
		}, []), T("exit", e));
	}, fe = (e, t = !1) => {
		let n = e, a = 0;
		for (;;) {
			let o = r[n], s = w ? n >= w.from && n < w.to : n < C;
			if (!o || !s) return de("done");
			let { step: c } = o;
			if (d.autoplay) {
				let e = d.autoplay.filter((e) => {
					let t = r.findIndex((t) => t.step.id === e.start), i = r.findIndex((t) => t.step.type === "autoplay-end" && t.step.start === e.start);
					return t >= 0 && i >= 0 && n >= t && n <= i && r[t]?.sceneId === o.sceneId;
				});
				e.length !== d.autoplay.length && (d = { ...d }, e.length ? d.autoplay = e : delete d.autoplay);
			}
			if (!(t && n === e) && (c.hidden || !ae(o)) || c.type === "choice" && !c.options.some((e) => ie(e))) {
				n++;
				continue;
			}
			if (p = n, !w) {
				if (h !== void 0 && o.sceneId !== h) for (let [e, t] of [...m]) t !== o.sceneId && (m.delete(e), A({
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
			d = fS(d, c, te), o.sceneStart && !o.quiet ? T("scene", o.corner ? {
				...ce(o.sceneId),
				corner: !0
			} : ce(o.sceneId)) : o.title !== void 0 && T("scene", {
				...ce(o.sceneId),
				durationMs: o.title
			});
			for (let e of oe(g)) T("transient", e);
			switch (c.type) {
				case "narration":
				case "line":
					f = "showing", A(se(c), g);
					return;
				case "set":
					for (let e of c.set) re(e.flag, $x(ne(e.flag), e));
					n++;
					continue;
				case "choice":
					f = "choice", A(se(c), g);
					return;
				case "sequence": {
					let e = se(c);
					if (c.hold && !w && m.set(c.id, o.sceneId), c.blocking) {
						f = "sequence", A(e, g);
						return;
					}
					A(e, g), n++;
					continue;
				}
				case "play-scene": {
					if (!c.asset) {
						n++;
						continue;
					}
					let e = se(c);
					if (c.blocking) {
						f = "scene", A(e, g);
						return;
					}
					A(e, g), n++;
					continue;
				}
				case "delay":
					f = "delay", A(se(c), g);
					return;
				case "transition":
					f = "transition", A(se(c, _), g);
					return;
				case "hold-end":
					A(se(c), g), n++;
					continue;
				case "event":
					if (b(c)) {
						f = "waiting", A(se(c), g), u[c.id] = (u[c.id] ?? 0) + 1, T("hostEvent", {
							stepId: c.id,
							visit: u[c.id],
							name: c.name,
							params: c.params ?? {},
							outcomes: c.outcomes
						});
						return;
					}
					re(Wb(c), c.default), n++;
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
						de("done");
						return;
					}
					if (++a > 1e3) {
						de("loop");
						return;
					}
					n = i.get(o.jump) ?? n + 1;
					continue;
				case "end":
					de(c.exit);
					return;
			}
		}
	}, pe = (e) => r[e]?.step;
	return {
		apiVersion: 1,
		get lang() {
			return o;
		},
		load(e, x = {}) {
			let S = ex(e.story, {
				...e.strings[e.story.languages.source] ? { strings: e.strings[e.story.languages.source] } : {},
				...e.registry ? { registry: e.registry } : {},
				characters: e.characters,
				assets: e.assets
			});
			if (tx(S)) {
				let t = S.filter((e) => e.level === "error").slice(0, 5);
				throw Error(`Story "${e.story.id}" is invalid:\n` + t.map((e) => `- ${e.path}: ${e.message}`).join("\n"));
			}
			t = e, n = x, r = nS(e.story), w = null;
			let T = new Set(e.story.scenes.filter((e) => e.trigger).map((e) => e.id)), E = r.findIndex((e) => T.has(e.sceneId));
			C = E < 0 ? r.length : E, i = new Map(r.map((e, t) => [e.step.id, t])), a = e.strings, o = x.lang && a[x.lang] ? x.lang : e.story.languages.source, v = new Set(x.hostEvents ?? []), y = new Set(x.hostEventSteps ?? []);
			let D = [];
			for (let t of e.story.contract.reads.length ? e.story.contract.reads : []) x.hostFlags?.[t] === void 0 && e.registry?.flags[t] === void 0 && D.push(`Shared flag "${t}" was not provided by the host.`);
			for (let { step: e } of r) e.type === "event" && !b(e) && D.push(`Host event "${e.name}" is not handled; step "${e.id}" will use its default outcome "${e.default}".`);
			return c = {
				...eS(e.story, e.registry),
				...x.hostFlags ?? {}
			}, s = { ...c }, l = [], m.clear(), h = void 0, u = {}, d = rS(), f = "idle", p = -1, g = void 0, _ = null, { warnings: [...new Set(D)] };
		},
		start(e = {}) {
			E(), w = null, s = {
				...c,
				...e.flags ?? {}
			}, l = [], m.clear(), h = void 0, u = {}, d = rS(), g = void 0, _ = null, x = !1, S = /* @__PURE__ */ new Map();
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
						presentation: Ay(u),
						from: c,
						to: e,
						outer: {
							phase: "idle",
							cursor: -1,
							stage: rS(),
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
					if (!t.hidden && ae(r[e])) {
						if (w || l.push(t.id), d = fS(d, t, te), t.type === "set") for (let e of t.set) re(e.flag, $x(ne(e.flag), e));
						else t.type === "event" && !b(t) ? re(Wb(t), t.default) : t.type === "sequence" && t.hold ? (f.set(t.id, t), m.set(t.id, r[e].sceneId)) : t.type === "hold-end" && (f.delete(t.start), m.delete(t.start));
					}
				}
				for (let [e] of [...f]) m.get(e) !== r[t].sceneId && (f.delete(e), m.delete(e));
				for (let e of f.values()) {
					let t = se(e);
					t?.kind === "sequence" && A({
						...t,
						blocking: !1,
						played: !0
					}, []);
				}
			}
			x = !!e.ignoreConditions, fe(t, n !== void 0);
		},
		play(e) {
			let t = E().story.scenes.find((t) => t.id === e);
			if (!t?.trigger) return { status: "unknown" };
			if (w || f !== "idle" && f !== "ended" && f !== "waiting") return { status: "busy" };
			if (!x && t.when && !Qx(t.when, k)) return { status: "skipped" };
			let n = r.findIndex((t) => t.sceneId === e);
			if (n < 0) return { status: "skipped" };
			let i = n;
			for (; r[i]?.sceneId === e;) i++;
			let a = Ay(t);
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
			}, d = rS(), S = /* @__PURE__ */ new Map(), g = void 0, f = "idle", p = -1, _ = null, T("playStart", {
				sceneId: e,
				presentation: a
			}), fe(n), {
				status: "started",
				presentation: a
			};
		},
		cancelPlay() {
			w && ue("cancelled");
		},
		getPlaying: () => w ? {
			sceneId: w.sceneId,
			presentation: w.presentation
		} : null,
		advance() {
			f === "showing" && fe(p + 1);
		},
		choose(e) {
			if (f !== "choice") throw Error("There is no choice to answer right now.");
			let t = pe(p);
			if (t?.type !== "choice") throw Error("Internal error: not at a choice step.");
			let n = t.options.find((t) => t.id === e && ie(t));
			if (!n) throw Error(`"${e}" is not an available option at "${t.id}".`);
			for (let e of n.set ?? []) re(e.flag, $x(ne(e.flag), e));
			fe(p + 1);
		},
		resume(e) {
			if (f !== "waiting") throw Error("The engine is not waiting for the host.");
			let t = pe(p);
			if (t?.type !== "event") throw Error("Internal error: not at an event step.");
			if (e === "error" && !t.outcomes.includes("error") && (e = t.default), !t.outcomes.includes(e)) throw Error(`"${e}" is not an outcome of event "${t.name}" (expected: ${t.outcomes.join(", ")}).`);
			re(Wb(t), e), fe(p + 1);
		},
		sequenceDone() {
			f === "sequence" && fe(p + 1);
		},
		sceneDone() {
			f === "scene" && fe(p + 1);
		},
		delayDone() {
			f === "delay" && fe(p + 1);
		},
		transitionDone() {
			f === "transition" && fe(p + 1);
		},
		setLanguage(e) {
			if (!t) return;
			o = a[e] ? e : t.story.languages.source;
			let n = pe(p);
			if (!n || f === "idle" || f === "ended") return;
			let r = se(n);
			r && A(r, []);
		},
		getView: () => _,
		getFlags: () => ({ ...s }),
		getFlag: ne,
		setFlag(e, t) {
			re(e, t);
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
			o = a[e.lang] ? e.lang : t.story.languages.source, w = null, s = { ...e.flags }, l = [...e.history], u = { ...e.visits ?? {} }, d = rS();
			let n = !1;
			if (l.forEach((e, t) => {
				let a = i.get(e), o = a === void 0 ? void 0 : r[a].step;
				t === l.length - 1 && (n = d.veil !== null), o && (d = fS(d, o, te));
			}), g = e.ended, e.ended !== void 0) {
				f = "ended", p = -1, A({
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
			switch (T("scene", le(r[c].sceneId)), m.type) {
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
			let h = se(m, n);
			h && A(h, []), m.type === "event" && b(m) && T("hostEvent", {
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
var mS = /\[(\/?)([a-z][a-z0-9-]*)(?::([^\]]*))?\]/gi;
function hS(e) {
	let t = [], n = [], r = 0, i = (e) => {
		e && t.push({
			kind: "text",
			text: e,
			tags: [...n]
		});
	};
	for (let a of e.matchAll(mS)) {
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
function gS(e) {
	return e.replace(mS, "");
}
//#endregion
//#region ../engine/src/animation.ts
var _S = {
	linear: (e) => e,
	in: (e) => e * e * e,
	out: (e) => 1 - (1 - e) ** 3,
	inOut: (e) => e < .5 ? 4 * e * e * e : 1 - (-2 * e + 2) ** 3 / 2
};
function vS(e, t) {
	if (!e || e.length === 0) return;
	let n = e.every((t, n) => n === 0 || t.t >= e[n - 1].t) ? e : [...e].sort((e, t) => e.t - t.t), r = n[0], i = n[n.length - 1];
	if (t <= r.t) return r.value;
	if (t >= i.t) return i.value;
	let a = 1;
	for (; n[a].t < t;) a++;
	let o = n[a - 1], s = n[a], c = s.t - o.t;
	if (c <= 0) return s.value;
	let l = _S[o.ease ?? "linear"]((t - o.t) / c);
	return o.value + (s.value - o.value) * l;
}
var yS = {
	x: 0,
	y: 0,
	scale: 1,
	scaleY: 1,
	rotation: 0,
	opacity: 1
};
function bS(e, t) {
	let n = { ...yS };
	if (!e) return n;
	for (let r of Object.keys(yS)) {
		let i = vS(e[r], t);
		i !== void 0 && (n[r] = i);
	}
	return n;
}
//#endregion
//#region ../engine/src/sequence.ts
function xS(e) {
	let t = 0;
	for (let n of e.items) {
		let e = "endTime" in n && n.endTime !== void 0 ? n.endTime : n.startTime;
		t = Math.max(t, e);
	}
	return t;
}
function SS(e, t) {
	return e.items.filter((e) => (e.type === "image" || e.type === "text" || e.type === "video" || e.type === "color") && !e.hidden && t >= e.startTime && (e.endTime === void 0 || t < e.endTime));
}
function CS(e, t, n) {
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
var wS = (e) => jS(e) ?? xS(e);
function TS(e, t, n) {
	return {
		inMs: t.fadeInMs ?? e.defaults?.imageFadeInMs ?? n?.imageFadeInMs ?? 300,
		outMs: t.fadeOutMs ?? e.defaults?.imageFadeOutMs ?? n?.imageFadeOutMs ?? 300
	};
}
function ES(e, t, n, r) {
	let { inMs: i, outMs: a } = TS(e, t, r), o = 1;
	return i > 0 && (o = Math.min(o, (n - t.startTime) / i)), a > 0 && (o = Math.min(o, ((t.endTime ?? wS(e)) - n) / a)), Math.max(0, Math.min(1, o));
}
function DS(e, t, n) {
	return {
		enter: ("enter" in t ? t.enter : void 0) ?? e.defaults?.imageEnter ?? n?.imageEnter ?? "fade",
		exit: ("exit" in t ? t.exit : void 0) ?? e.defaults?.imageExit ?? n?.imageExit ?? "fade"
	};
}
var OS = {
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
function kS(e, t, n, r) {
	let { inMs: i, outMs: a } = TS(e, t, r), { enter: o, exit: s } = DS(e, t, r), c = 0, l = 0;
	if (o !== "fade" && i > 0) {
		let e = 1 - Math.min(1, Math.max(0, (n - t.startTime) / i)), r = OS[o], a = e ** 3;
		c += r.x * a, l += r.y * a;
	}
	if (s !== "fade" && a > 0) {
		let r = 1 - Math.min(1, Math.max(0, ((t.endTime ?? wS(e)) - n) / a)), i = OS[s], o = r ** 3;
		c += i.x * o, l += i.y * o;
	}
	return {
		x: c,
		y: l
	};
}
function AS(e, t) {
	return !("exit" in t && t.exit !== void 0) && (t.endTime === void 0 || t.endTime >= wS(e));
}
function jS(e) {
	let t = e.items.filter((e) => e.type === "end_scene").map((e) => e.startTime);
	return t.length ? Math.min(...t) : void 0;
}
function MS(e, t, n, r) {
	let i = NS(t) ? {
		x: 0,
		y: 0
	} : kS(e, t, n, r), a = bS(t.animation, n - t.startTime), o = t.animation?.scale !== void 0;
	return {
		opacity: Math.max(0, Math.min(1, (t.animation?.opacity?.length ? 1 : ES(e, t, n, r)) * a.opacity)),
		x: i.x + a.x,
		y: i.y + a.y,
		scale: a.scale,
		scaleY: t.animation?.scaleY === void 0 && o ? a.scale : a.scaleY,
		rotation: a.rotation
	};
}
var NS = (e) => e.animated === !0 || e.animation !== void 0 && Object.values(e.animation).some((e) => e?.length);
function PS(e, t, n) {
	let r = Math.max(0, t - e.startTime) / 1e3;
	return e.loop && n !== void 0 && n > 0 ? r % n : r;
}
function FS(e, t, n) {
	let r = Math.abs(e - t);
	return n !== void 0 && n > 0 && (r = Math.min(r, n - r % n)), r * 1e3 > 150;
}
function IS(e, t) {
	let n = [...t].sort((e, t) => e.index - t.index), r = [];
	for (let t of e) {
		for (; n.length > 0 && n[0].index < t.index;) r.push(n.shift());
		r.push(t);
	}
	return [...r, ...n];
}
//#endregion
//#region ../engine/src/autoplay.ts
function LS(e, t, n) {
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
var RS = (e) => Math.min(1, Math.max(0, e)), zS = {
	linear: (e) => e,
	smooth: (e) => e * e * (3 - 2 * e),
	slow: (e) => e * e,
	fast: (e) => 1 - (1 - e) * (1 - e)
};
function BS(e, t) {
	if (e.type === "camera" || e.type === "event") return 1;
	let n = t - e.start, r = e.fadeInMs ?? 0, i = e.fadeOutMs ?? 0, a = zS[e.fadeCurve ?? "linear"];
	return (r > 0 && !("inFade" in e && e.inFade === !1) ? a(RS(n / r)) : 1) * (i > 0 && !("outFade" in e && e.outFade === !1) ? a(RS((e.length - n) / i)) : 1);
}
function VS(e, t, n) {
	if (t.type !== "music" || t.duck === !1) return 1;
	let r = new Set(e.tracks.filter((e) => e.kind === "audio" && e.muted).map((e) => e.id)), i = 0;
	for (let t of e.items) {
		if (t.type !== "sound" || t.disabled || r.has(t.track)) continue;
		let e = t.start + t.length, a = n < t.start ? t.start - n : n > e ? n - e : 0;
		if (i = Math.max(i, RS(1 - a / 300)), i === 1) break;
	}
	return 1 - (1 - (t.duckLevel ?? .3)) * i;
}
function HS(e, t, n) {
	return t.type !== "sound" && t.type !== "music" ? 0 : RS(t.volume ?? 1) * BS(t, n) * VS(e, t, n);
}
var US = (e) => e.type === "sound" ? Math.min(1, Math.max(-1, e.pan ?? 0)) : 0, WS = (e, t) => e.length === 0 ? t === e.start : t >= e.start && t < e.start + e.length;
function GS(e, t) {
	let n = [];
	for (let r of e.tracks) if (!(r.kind !== "audio" || r.muted)) for (let i of e.items) i.track === r.id && !i.disabled && WS(i, t) && n.push(i);
	return n;
}
function KS(e, t, n) {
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
var qS = (e, t) => new Intl.DateTimeFormat(t, {
	dateStyle: "short",
	timeStyle: "short",
	hourCycle: "h23"
}).format(e), JS = { class: "min-w-0 text-sm" }, YS = { class: "font-medium text-highlighted" }, XS = {
	key: 0,
	class: "truncate text-muted"
}, ZS = {
	key: 1,
	class: "text-muted"
}, QS = { class: "flex shrink-0 gap-2" }, $S = /* @__PURE__ */ lr({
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
		Ns(i, () => {
			n.value = !1;
		});
		let { t: a, locale: o } = Ux(), s = (e) => qS(e, o.value);
		return (t, o) => {
			let c = Zx, l = Es;
			return F(), L(l, {
				open: n.value,
				"onUpdate:open": o[0] ||= (e) => n.value = e,
				title: P(a)("player.saveLoad")
			}, {
				body: Fn(() => [R("ul", {
					ref_key: "bodyRoot",
					ref: i,
					class: "grid gap-3"
				}, [(F(!0), I(oa, null, zr(e.slots, (e, t) => (F(), I("li", {
					key: t,
					class: "grid gap-2 rounded-md border border-default p-3 sm:flex sm:items-center sm:justify-between sm:gap-3"
				}, [R("div", JS, [R("p", YS, M(P(a)("player.slot", { n: t + 1 })), 1), e ? (F(), I("p", XS, M(s(e.savedAt)) + " · " + M(P(gS)(e.label)), 1)) : (F(), I("p", ZS, M(P(a)("player.slotEmpty")), 1))]), R("div", QS, [z(c, {
					size: "sm",
					onClick: (e) => r("save", t + 1)
				}, {
					default: Fn(() => [Ca(M(P(a)("player.save")), 1)]),
					_: 1
				}, 8, ["onClick"]), z(c, {
					size: "sm",
					color: "neutral",
					variant: "subtle",
					disabled: !e,
					onClick: (e) => r("load", t + 1)
				}, {
					default: Fn(() => [Ca(M(P(a)("player.load")), 1)]),
					_: 1
				}, 8, ["disabled", "onClick"])])]))), 128))], 512)]),
				_: 1
			}, 8, ["open", "title"]);
		};
	}
});
//#endregion
//#region ../../apps/studio/app/utils/sizedUrl.ts
function eC(e, t) {
	return e?.startsWith("/api/") ? `${e}${e.includes("?") ? "&" : "?"}w=${t}` : e;
}
//#endregion
//#region ../../apps/studio/app/components/player/Log.vue?vue&type=script&setup=true&lang.ts
var tC = ["src", "alt"], nC = { class: "min-w-0" }, rC = { class: "text-default" }, iC = {
	key: 0,
	class: "text-sm text-muted"
}, aC = /* @__PURE__ */ lr({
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
		Ns(n, () => {
			t.value = !1;
		});
		let { t: r } = Ux();
		return (i, a) => {
			let o = Es;
			return F(), L(o, {
				open: t.value,
				"onUpdate:open": a[0] ||= (e) => t.value = e,
				title: P(r)("player.log")
			}, {
				body: Fn(() => [R("ol", {
					ref_key: "bodyRoot",
					ref: n,
					class: "grid max-h-[60vh] gap-3 overflow-auto pr-1"
				}, [(F(!0), I(oa, null, zr(e.entries, (e) => (F(), I("li", {
					key: e.stepId,
					class: "flex items-start gap-3 text-sm"
				}, [e.face ? (F(), I("img", {
					key: 0,
					src: ("sizedUrl" in i ? i.sizedUrl : P(eC))(e.face.url, P(Ry).thumbnail),
					alt: e.face.label,
					class: "size-8 shrink-0 rounded-full object-cover"
				}, null, 8, tC)) : B("", !0), R("p", nC, [e.speaker ? (F(), I("span", {
					key: 0,
					class: "mr-2 font-semibold",
					style: le({ color: e.color })
				}, M(e.speaker), 5)) : B("", !0), R("span", rC, M(P(gS)(e.text)), 1)])]))), 128)), e.entries.length ? B("", !0) : (F(), I("li", iC, M(P(r)("player.logEmpty")), 1))], 512)]),
				_: 1
			}, 8, ["open", "title"]);
		};
	}
}), oC = /* @__PURE__ */ lr({
	__name: "UFormField",
	setup(e) {
		return (e, t) => B("", !0);
	}
}), sC = /* @__PURE__ */ lr({
	__name: "USelect",
	setup(e) {
		return (e, t) => B("", !0);
	}
}), cC = {
	key: 1,
	class: "text-sm text-highlighted"
}, lC = { class: "flex w-full justify-end" }, uC = /* @__PURE__ */ lr({
	__name: "CopyDialog",
	props: {
		open: { type: Boolean },
		slug: { type: String },
		projects: { type: Array }
	},
	emits: ["update:open"],
	setup(e, { emit: t }) {
		let n = e, r = t, { t: i } = Ux(), a = useToast(), o = /* @__PURE__ */ N("");
		Hn(() => n.open, (e) => {
			e && (o.value = n.projects[0]?.id ?? "");
		});
		let s = V(() => n.projects.map((e) => ({
			label: e.name,
			value: e.id
		}))), c = /* @__PURE__ */ N(!1);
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
			let a = sC, u = oC, d = Zx, f = Es;
			return F(), L(f, {
				open: e.open,
				title: P(i)("player.copy.title"),
				description: P(i)("player.copy.help"),
				"onUpdate:open": n[1] ||= (e) => r("update:open", e)
			}, {
				body: Fn(() => [e.projects.length > 1 ? (F(), L(u, {
					key: 0,
					label: P(i)("player.copy.target")
				}, {
					default: Fn(() => [z(a, {
						modelValue: P(o),
						"onUpdate:modelValue": n[0] ||= (e) => /* @__PURE__ */ Yt(o) ? o.value = e : null,
						items: P(s),
						class: "w-full"
					}, null, 8, ["modelValue", "items"])]),
					_: 1
				}, 8, ["label"])) : (F(), I("p", cC, M(e.projects[0]?.name), 1))]),
				footer: Fn(() => [R("div", lC, [z(d, {
					icon: "i-lucide-copy-plus",
					loading: P(c),
					label: P(i)("player.copy.confirm"),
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
function dC(e, t) {
	let n = e.story.meta.titleKey;
	return n && (Py(e.strings[t]?.entries[n]) || Py(e.strings[e.story.languages.source]?.entries[n])) || e.story.meta.title;
}
var fC = /* @__PURE__ */ new WeakMap();
function pC(e, t) {
	let n = fC.get(e.story);
	return n || (n = new Map(nS(e.story).map((e, t) => [e.step.id, t])), fC.set(e.story, n)), n.get(t);
}
function mC(e, t, n, { showBeforeTitle: r = !1 } = {}) {
	let i = e.story.scenes.filter((e) => !e.trigger), a = i.findIndex((e) => e.steps.some((e) => e.id === n) || n === `scene-title:${e.id}` || n === `scene-title-tail:${e.id}` || n === `scene-out:${e.id}` || n === `scene-hold-end:${e.id}` || n === `scene-after:${e.id}`), o = i[a];
	if (!o || (o.meta.start ?? e.story.settings?.sceneStart) === "quiet") return null;
	if (!r && n) {
		let t = pC(e, n), r = pC(e, `scene-title:${o.id}`);
		if (t !== void 0 && r !== void 0 && t < r) return null;
	}
	let s = (n) => n ? Py(e.strings[t]?.entries[n]) || Py(e.strings[e.story.languages.source]?.entries[n]) : void 0, c = o.meta.title?.trim(), l = c && !/^scene\s*\d+$/i.test(c) ? c : "";
	return {
		title: s(o.meta.displayTitle) || l,
		subtitle: s(o.meta.displaySubtitle),
		number: a + 1,
		corner: !0
	};
}
//#endregion
//#region ../../apps/studio/app/utils/titleScreen.ts
function hC(e) {
	return e && e > 0 ? String(e).padStart(2, "0") : void 0;
}
function gC(e, t) {
	let n = e.story.meta.summaryKey;
	return n && (Py(e.strings[t]?.entries[n]) || Py(e.strings[e.story.languages.source]?.entries[n])) || e.story.meta.summary;
}
function _C(e) {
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
var vC = ["src"], yC = {
	key: 0,
	class: "vn-title-episode"
}, bC = { class: "vn-title-heading" }, xC = {
	key: 1,
	class: "vn-title-summary"
}, SC = { class: "vn-title-actions" }, CC = ["aria-label"], wC = {
	key: 3,
	class: "vn-title-warnings"
}, TC = /* @__PURE__ */ lr({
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
		let n = e, r = t, { t: i, ready: a } = Ux(), o = V(() => hC(n.bundle.story.meta.episode)), s = V(() => dC(n.bundle, n.lang)), c = V(() => gC(n.bundle, n.lang)), l = V(() => eC(_C(n.bundle), Ry.background)), u = /* @__PURE__ */ N(!1);
		Hn(l, () => u.value = !1);
		let d = V(() => n.bundle.story.languages.available), f = Rx, p = zx;
		return (t, n) => {
			let m = Zx;
			return F(), I("div", {
				class: "vn-title-screen",
				onClick: n[3] ||= vs(() => {}, ["stop"])
			}, [
				P(l) && !P(u) ? (F(), I("img", {
					key: 0,
					src: P(l),
					class: "vn-title-art",
					alt: "",
					onError: n[0] ||= (e) => u.value = !0
				}, null, 40, vC)) : B("", !0),
				n[4] ||= R("div", {
					class: "vn-title-treatment",
					"aria-hidden": "true"
				}, null, -1),
				R("div", {
					class: "vn-title-content",
					style: le(P(a) ? void 0 : { visibility: "hidden" })
				}, [
					P(o) ? (F(), I("p", yC, M(P(i)("player.episode", { n: P(o) })), 1)) : B("", !0),
					R("h1", bC, M(P(s)), 1),
					P(c) ? (F(), I("p", xC, M(P(c)), 1)) : B("", !0),
					R("div", SC, [z(m, {
						type: "button",
						color: "neutral",
						variant: "soft",
						class: "vn-question-answer",
						onClick: n[1] ||= (e) => r("start")
					}, {
						default: Fn(() => [Ca(M(P(i)("player.start")), 1)]),
						_: 1
					}), e.canContinue ? (F(), L(m, {
						key: 0,
						type: "button",
						color: "neutral",
						variant: "soft",
						class: "vn-question-answer vn-answer-secondary",
						onClick: n[2] ||= (e) => r("continue")
					}, {
						default: Fn(() => [Ca(M(P(i)("player.continue")), 1)]),
						_: 1
					})) : B("", !0)]),
					P(d).length > 1 ? (F(), I("div", {
						key: 2,
						class: "vn-title-languages",
						role: "group",
						"aria-label": P(i)("player.storyLanguage")
					}, [(F(!0), I(oa, null, zr(P(d), (t) => (F(), L(m, {
						key: t,
						size: "sm",
						color: "neutral",
						variant: "outline",
						class: j({ "is-active bg-white/10": t === e.lang }),
						"aria-pressed": t === e.lang,
						"aria-label": P(f)(t),
						title: P(f)(t),
						onClick: (e) => r("language", t)
					}, {
						default: Fn(() => [Ca(M(P(p)(t)), 1)]),
						_: 2
					}, 1032, [
						"class",
						"aria-pressed",
						"aria-label",
						"title",
						"onClick"
					]))), 128))], 8, CC)) : B("", !0),
					e.warnings.length ? (F(), I("ul", wC, [(F(!0), I(oa, null, zr(e.warnings, (e) => (F(), I("li", { key: e }, M(e), 1))), 128))])) : B("", !0)
				], 4)
			]);
		};
	}
});
//#endregion
//#region ../../apps/studio/app/utils/keepPlayerStageFocus.ts
function EC(e) {
	if (e.button !== 0) return;
	e.preventDefault();
	let t = e.currentTarget;
	t instanceof HTMLElement && t.closest(".vn-player")?.focus({ preventScroll: !0 });
}
//#endregion
//#region ../../apps/studio/app/components/player/Toolbar.vue?vue&type=script&setup=true&lang.ts
var DC = {
	key: 6,
	ref: "languageRoot",
	class: "relative"
}, OC = ["aria-label"], kC = ["aria-selected"], AC = ["onClick"], jC = /* @__PURE__ */ lr({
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
		let n = e, r = t, { t: i } = Ux(), a = V(() => n.languages ?? []), o = /* @__PURE__ */ N(!1), s = dr("languageRoot");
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
			let s = Zx, u = Yx;
			return F(), I("div", {
				class: "vn-toolbar absolute right-[1.4cqw] bottom-[1.4cqw] z-40 flex max-w-[calc(100%-24px)] flex-wrap justify-end gap-1",
				onClick: n[11] ||= vs(() => {}, ["stop"])
			}, [
				e.minimal ? B("", !0) : (F(), L(s, {
					key: 0,
					icon: "i-lucide-scroll-text",
					color: "neutral",
					variant: "subtle",
					size: "sm",
					"aria-label": P(i)("player.log"),
					onMousedown: "keepPlayerStageFocus" in t ? t.keepPlayerStageFocus : P(EC),
					onClick: n[0] ||= (e) => r("log")
				}, null, 8, ["aria-label", "onMousedown"])),
				e.minimal ? B("", !0) : (F(), L(s, {
					key: 1,
					icon: "i-lucide-save",
					color: "neutral",
					variant: "subtle",
					size: "sm",
					"aria-label": P(i)("player.saveLoad"),
					onMousedown: "keepPlayerStageFocus" in t ? t.keepPlayerStageFocus : P(EC),
					onClick: n[1] ||= (e) => r("saves")
				}, null, 8, ["aria-label", "onMousedown"])),
				e.testing && !e.minimal ? (F(), L(s, {
					key: 2,
					icon: "i-lucide-git-branch",
					color: e.showEveryStep ? "primary" : "neutral",
					variant: e.showEveryStep ? "solid" : "subtle",
					size: "sm",
					"aria-label": P(i)("player.showEveryStep"),
					"aria-pressed": !!e.showEveryStep,
					title: e.showEveryStep ? P(i)("player.followingNo") : P(i)("player.followingYes"),
					onMousedown: "keepPlayerStageFocus" in t ? t.keepPlayerStageFocus : P(EC),
					onClick: n[2] ||= (e) => r("conditions")
				}, null, 8, [
					"color",
					"variant",
					"aria-label",
					"aria-pressed",
					"title",
					"onMousedown"
				])) : B("", !0),
				e.minimal ? B("", !0) : (F(), L(s, {
					key: 3,
					icon: "i-lucide-flag",
					color: "neutral",
					variant: "subtle",
					size: "sm",
					"aria-label": P(i)("player.flags"),
					onMousedown: "keepPlayerStageFocus" in t ? t.keepPlayerStageFocus : P(EC),
					onClick: n[3] ||= (e) => r("flags")
				}, null, 8, ["aria-label", "onMousedown"])),
				e.minimal ? B("", !0) : (F(), L(s, {
					key: 4,
					icon: e.autoplay ? "i-lucide-pause" : "i-lucide-play",
					color: e.autoplay ? "primary" : "neutral",
					variant: e.autoplay ? "soft" : "subtle",
					size: "sm",
					"aria-label": e.autoplay ? P(i)("player.autoplayStop") : P(i)("player.autoplay"),
					"aria-pressed": !!e.autoplay,
					title: e.autoplay ? P(i)("player.autoplayStop") : P(i)("player.autoplay"),
					onMousedown: "keepPlayerStageFocus" in t ? t.keepPlayerStageFocus : P(EC),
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
				e.autoplay ? (F(), L(s, {
					key: 5,
					color: "primary",
					variant: "soft",
					size: "sm",
					label: P(i)(`player.speed.${e.speed ?? "normal"}`),
					"aria-label": P(i)("player.speedLabel", { speed: P(i)(`player.speed.${e.speed ?? "normal"}`) }),
					title: P(i)("player.speedLabel", { speed: P(i)(`player.speed.${e.speed ?? "normal"}`) }),
					onMousedown: "keepPlayerStageFocus" in t ? t.keepPlayerStageFocus : P(EC),
					onClick: n[5] ||= (e) => r("speed")
				}, null, 8, [
					"label",
					"aria-label",
					"title",
					"onMousedown"
				])) : B("", !0),
				P(a).length > 1 ? (F(), I("div", DC, [z(s, {
					color: "neutral",
					variant: "subtle",
					size: "sm",
					square: "",
					class: "size-8 justify-center overflow-hidden p-0 text-xs font-semibold",
					label: ("storyLanguageShort" in t ? t.storyLanguageShort : P(Bx))(e.lang ?? P(a)[0]),
					"aria-label": P(i)("player.storyLanguage"),
					"aria-expanded": P(a).length > 2 ? P(o) : void 0,
					title: P(i)("player.storyLanguage"),
					onMousedown: "keepPlayerStageFocus" in t ? t.keepPlayerStageFocus : P(EC),
					onClick: c
				}, null, 8, [
					"label",
					"aria-label",
					"aria-expanded",
					"title",
					"onMousedown"
				]), P(o) ? (F(), I("ul", {
					key: 0,
					role: "listbox",
					"aria-label": P(i)("player.storyLanguage"),
					class: "absolute right-0 bottom-full mb-1 grid min-w-full gap-px overflow-hidden rounded-md border border-default bg-elevated p-1 shadow-lg"
				}, [(F(!0), I(oa, null, zr(P(a), (r) => (F(), I("li", {
					key: r,
					role: "option",
					"aria-selected": r === e.lang
				}, [R("button", {
					type: "button",
					class: j(["flex w-full cursor-pointer items-center justify-between gap-3 rounded px-2 py-1 text-left text-sm whitespace-nowrap hover:bg-white/10", r === e.lang ? "bg-white/10 text-white" : "text-white/70"]),
					onMousedown: n[6] ||= (...e) => ("keepPlayerStageFocus" in t ? t.keepPlayerStageFocus : P(EC)) && ("keepPlayerStageFocus" in t ? t.keepPlayerStageFocus : P(EC))(...e),
					onClick: (e) => l(r)
				}, [Ca(M(("storyLanguageName" in t ? t.storyLanguageName : P(Rx))(r)) + " ", 1), r === e.lang ? (F(), L(u, {
					key: 0,
					name: "i-lucide-check",
					class: "size-3.5"
				})) : B("", !0)], 42, AC)], 8, kC))), 128))], 8, OC)) : B("", !0)], 512)) : B("", !0),
				z(s, {
					icon: e.muted ? "i-lucide-volume-x" : "i-lucide-volume-2",
					color: "neutral",
					variant: "subtle",
					size: "sm",
					"aria-label": e.muted ? P(i)("player.unmute") : P(i)("player.mute"),
					onMousedown: "keepPlayerStageFocus" in t ? t.keepPlayerStageFocus : P(EC),
					onClick: n[7] ||= (e) => r("mute")
				}, null, 8, [
					"icon",
					"aria-label",
					"onMousedown"
				]),
				e.minimal ? B("", !0) : (F(), L(s, {
					key: 7,
					icon: e.fullscreen ? "i-lucide-minimize" : "i-lucide-maximize",
					color: "neutral",
					variant: "subtle",
					size: "sm",
					"aria-label": e.fullscreen ? P(i)("player.exitFullscreen") : P(i)("player.fullscreen"),
					onMousedown: "keepPlayerStageFocus" in t ? t.keepPlayerStageFocus : P(EC),
					onClick: n[8] ||= (e) => r("fullscreen")
				}, null, 8, [
					"icon",
					"aria-label",
					"onMousedown"
				])),
				e.canCopy && !e.minimal ? (F(), L(s, {
					key: 8,
					icon: "i-lucide-copy-plus",
					color: "neutral",
					variant: "subtle",
					size: "sm",
					"aria-label": P(i)("player.copyToProject"),
					onMousedown: "keepPlayerStageFocus" in t ? t.keepPlayerStageFocus : P(EC),
					onClick: n[9] ||= (e) => r("copy")
				}, null, 8, ["aria-label", "onMousedown"])) : B("", !0),
				e.minimal ? B("", !0) : (F(), L(s, {
					key: 9,
					icon: "i-lucide-house",
					color: "neutral",
					variant: "subtle",
					size: "sm",
					"aria-label": P(i)("player.toTitle"),
					onMousedown: "keepPlayerStageFocus" in t ? t.keepPlayerStageFocus : P(EC),
					onClick: n[10] ||= (e) => r("title")
				}, null, 8, ["aria-label", "onMousedown"]))
			]);
		};
	}
}), MC = { class: "vn-end-content" }, NC = { class: "vn-end-heading" }, PC = { class: "vn-title-actions" }, FC = { class: "vn-end-flags" }, IC = { class: "vn-end-exit" }, LC = /* @__PURE__ */ lr({
	__name: "EndScreen",
	props: {
		exit: { type: String },
		flags: { type: Object }
	},
	emits: ["restart", "title"],
	setup(e, { emit: t }) {
		let n = e, r = t, { t: i } = Ux(), a = V(() => Object.entries(n.flags));
		return (t, n) => {
			let o = Zx;
			return F(), I("div", {
				class: "vn-end-screen",
				onClick: n[2] ||= vs(() => {}, ["stop"])
			}, [R("div", MC, [
				R("h2", NC, M(P(i)("player.theEnd")), 1),
				n[3] ||= R("span", {
					class: "vn-end-rule",
					"aria-hidden": "true"
				}, null, -1),
				R("div", PC, [z(o, {
					size: "lg",
					class: "vn-question-answer",
					onClick: n[0] ||= (e) => r("restart")
				}, {
					default: Fn(() => [Ca(M(P(i)("player.playAgain")), 1)]),
					_: 1
				}), z(o, {
					size: "lg",
					color: "neutral",
					variant: "subtle",
					class: "vn-question-answer vn-answer-secondary",
					onClick: n[1] ||= (e) => r("title")
				}, {
					default: Fn(() => [Ca(M(P(i)("player.toTitle")), 1)]),
					_: 1
				})]),
				R("details", FC, [
					R("summary", null, M(P(i)("player.endDetails")), 1),
					R("h3", null, M(P(i)("player.endingName")), 1),
					R("p", IC, [R("span", null, M(P(i)("player.exit")), 1), R("span", null, M(e.exit), 1)]),
					P(a).length ? (F(), I(oa, { key: 0 }, [
						R("h3", null, M(P(i)("player.flags")), 1),
						R("p", null, M(P(i)("player.flagsHelp")), 1),
						R("dl", null, [(F(!0), I(oa, null, zr(P(a), ([e, t]) => (F(), I(oa, { key: e }, [R("dt", null, M(e), 1), R("dd", null, M(String(t)), 1)], 64))), 128))])
					], 64)) : B("", !0)
				])
			])]);
		};
	}
}), RC = /* @__PURE__ */ lr({
	__name: "UCard",
	setup(e) {
		return (e, t) => B("", !0);
	}
}), zC = /* @__PURE__ */ lr({
	__name: "UProgress",
	setup(e) {
		return (e, t) => B("", !0);
	}
}), BC = { class: "grid gap-3" }, VC = { class: "text-sm text-muted" }, HC = { class: "grid gap-2" }, UC = {
	class: "min-h-6 text-sm text-highlighted",
	"aria-live": "polite"
}, WC = { class: "flex flex-wrap gap-2" }, GC = 2e3, KC = /* @__PURE__ */ lr({
	__name: "MockBattle",
	props: {
		params: { type: Object },
		outcomes: { type: Array }
	},
	emits: ["outcome"],
	setup(e, { emit: t }) {
		let n = e, r = t, { t: i } = Ux(), a = V(() => Number(n.params.difficulty ?? 1)), o = V(() => Number(n.params.waves ?? 1)), s = V(() => String(n.params.enemy ?? "enemy")), c = /* @__PURE__ */ N(1), l = /* @__PURE__ */ N(100), u = /* @__PURE__ */ N(40), d = /* @__PURE__ */ N(""), f = !1;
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
			}, GC);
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
			let r = zC, f = Zx;
			return F(), I("div", BC, [
				R("p", VC, M(P(i)("player.battle.title", {
					enemy: P(s),
					wave: P(c),
					waves: P(o)
				})), 1),
				R("div", HC, [z(r, {
					"model-value": P(l),
					max: 100,
					color: "success",
					size: "md",
					"aria-label": P(i)("player.battle.you")
				}, null, 8, ["model-value", "aria-label"]), z(r, {
					"model-value": P(u),
					max: 40 + 10 * P(a),
					color: "error",
					size: "md",
					"aria-label": P(s)
				}, null, 8, [
					"model-value",
					"max",
					"aria-label"
				])]),
				R("p", UC, M(P(d)), 1),
				R("div", WC, [z(f, { onClick: h }, {
					default: Fn(() => [Ca(M(P(i)("player.battle.attack")), 1)]),
					_: 1
				}), e.outcomes.includes("flee") ? (F(), L(f, {
					key: 0,
					color: "neutral",
					variant: "subtle",
					onClick: n[0] ||= (e) => p("flee")
				}, {
					default: Fn(() => [Ca(M(P(i)("player.battle.flee")), 1)]),
					_: 1
				})) : B("", !0)])
			]);
		};
	}
}), qC = Array.isArray, JC = (e) => {
	if (!e && e !== 0 && e !== 0n) return "";
	if (typeof e == "string") return e;
	if (typeof e == "number") return e === e ? "" + e : "";
	if (typeof e == "bigint") return "" + e;
	let t = "";
	if (qC(e)) {
		let n = e.length;
		for (let r = 0; r < n; r++) {
			let n = e[r];
			if (!n && n !== 0 && n !== 0n) continue;
			let i = typeof n == "string" ? n : JC(n);
			i && (t && (t += " "), t += i);
		}
		return t;
	}
	if (typeof e == "object") for (let n in e) e[n] && (t && (t += " "), t += n);
	return t;
}, YC = /\s+/g, XC = Array.isArray, ZC = (e) => typeof e != "string" || !e ? e : e.replace(YC, " ").trim(), QC = (e) => {
	let t = e.length;
	if (t === 0) return !1;
	let n = e.charCodeAt(0), r = e.charCodeAt(t - 1);
	if (n === 32 || r === 32 || n >= 9 && n <= 13 || n === 160 || r >= 9 && r <= 13 || r === 160) return !0;
	for (let n = 0; n < t; n++) {
		let r = e.charCodeAt(n);
		if (r >= 9 && r <= 13 || r === 160 || r === 32 && n + 1 < t && e.charCodeAt(n + 1) === 32) return !0;
	}
	return !1;
}, $C = (...e) => {
	let t = JC(e);
	if (t) return QC(t) ? ZC(t) : t;
}, ew = (e) => e === !1 ? "false" : e === !0 ? "true" : e === 0 ? "0" : e, tw = (e) => {
	if (!e || typeof e != "object") return !0;
	for (let t in e) return !1;
	return !0;
}, nw = (e, t) => {
	if (e === t) return !0;
	if (!e || !t) return !1;
	let n = e, r = t, i = Object.keys(n), a = Object.keys(r);
	if (i.length !== a.length) return !1;
	for (let e = 0; e < i.length; e++) {
		let t = i[e];
		if (!a.includes(t) || n[t] !== r[t]) return !1;
	}
	return !0;
}, rw = (e, t) => {
	let n = e;
	for (let e in t) if (Object.hasOwn(t, e)) {
		let r = t[e];
		n[e] = e in n ? $C(n[e], r) : r;
	}
	return e;
}, iw = (e, t) => {
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		XC(r) ? iw(r, t) : r && t.push(r);
	}
}, aw = (...e) => {
	let t = [];
	iw(e, t);
	let n = [];
	for (let e = 0; e < t.length; e++) t[e] && n.push(t[e]);
	return n;
}, ow = (e, t) => {
	let n = e, r = t, i = {};
	for (let e in n) {
		let t = n[e];
		if (e in r) {
			let n = r[e];
			i[e] = XC(t) || XC(n) ? aw(n, t) : typeof t == "object" && typeof n == "object" && t && n ? ow(t, n) : n + " " + t;
		} else i[e] = t;
	}
	for (let e in r) e in n || (i[e] = r[e]);
	return i;
}, sw = {
	twMerge: !0,
	twMergeConfig: {}
}, cw = 256, lw = 128, uw = /* @__PURE__ */ Symbol("tv-cache-miss"), dw = (e) => e?.class != null && e.class !== "" || e?.className != null && e.className !== "", fw = (e) => {
	if (e === void 0) return "";
	if (e === null) return "null";
	if (typeof e == "string") return e;
	if (typeof e == "boolean") return e ? "true" : "false";
	if (typeof e == "number") return e === 0 ? "0" : String(e);
	if (typeof e == "bigint") return String(e);
	let t = ew(e), n = typeof t;
	if (n === "string" || n === "number" || n === "boolean" || n === "bigint") return String(t);
	if (n === "object") try {
		return JSON.stringify(t);
	} catch {
		return null;
	}
	return null;
}, pw = (e, t) => {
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
}, mw = (e, t, n, r) => {
	let i = "", a = /* @__PURE__ */ Object.create(null);
	for (let r = 0; r < e.length; r++) {
		let o = e[r];
		a[o] = 1;
		let s = t[o];
		n && n[o] !== void 0 && (s = n[o]);
		let c = fw(s);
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
		let s = fw(a);
		if (s === null) return null;
		i += r + ":" + s + ";";
	}
	return i;
}, hw = (e, t) => {
	let n = "";
	for (let t = 0; t < e.length; t++) {
		let { conditionKeys: r, source: i } = e[t];
		for (let e = 0; e < r.length; e++) {
			let t = r[e];
			n += t + "=", n = pw(n, i[t]), n += ",";
		}
		n += "c=", n = pw(n, i.class), n += "|cn=", n = pw(n, i.className), n += ";";
	}
	for (let e = 0; e < t.length; e++) {
		let { conditionKeys: r, source: i } = t[e];
		for (let e = 0; e < r.length; e++) {
			let t = r[e];
			n += t + "=", n = pw(n, i[t]), n += ",";
		}
		Array.isArray(i.slots) && (n += "slots=" + i.slots.join(",") + ","), n += "c=", n = pw(n, i.class), n += "|cn=", n = pw(n, i.className), n += ";";
	}
	return n;
}, gw = (e = cw) => {
	let t = /* @__PURE__ */ new Map(), n = null;
	return {
		get(e) {
			if (t.has(e)) return t.get(e);
			if (n?.has(e)) {
				let r = n.get(e);
				return t.set(e, r), r;
			}
			return uw;
		},
		set(r, i) {
			t.size >= e && (n = t, t = /* @__PURE__ */ new Map()), t.set(r, i);
		}
	};
}, _w = (e = cw) => {
	let t = gw(e);
	return {
		get(e) {
			return t.get(e);
		},
		set(e, n) {
			t.set(e, n);
		}
	};
}, vw = (e = lw) => {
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
			return uw;
		},
		set(i, a, o) {
			r >= e && (n = t, t = /* @__PURE__ */ new Map(), r = 0);
			let s = t.get(i);
			s || (s = /* @__PURE__ */ new Map(), t.set(i, s)), s.has(a) || r++, s.set(a, o);
		}
	};
}, yw = (e, t) => {
	let n = null;
	return (r, i) => {
		if (!dw(i)) return r;
		let a = i.class, o = i.className;
		if (a != null && a !== "" && typeof a != "string" || o != null && o !== "" && typeof o != "string") return e(t, r, a, o);
		n ??= vw();
		let s = r ?? "", c = (typeof a == "string" ? a : "") + "\0" + (typeof o == "string" ? o : ""), l = n.get(s, c);
		if (l !== uw) return l;
		let u = e(t, r, a, o);
		return n.set(s, c, u), u;
	};
};
function bw() {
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
var xw = bw(), Sw = (e) => {
	!tw(e.twMergeConfig) && !nw(e.twMergeConfig, xw.cachedTwMergeConfig) && (xw.didTwMergeConfigChange = !0, xw.cachedTwMergeConfig = e.twMergeConfig);
}, Cw = (e, t) => {
	let n = [];
	for (let r = 0; r < t.length; r++) {
		let i = t[r], a = e[i];
		n.push({
			key: i,
			values: a,
			isEmpty: tw(a)
		});
	}
	return n;
}, ww = (e) => {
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
}, Tw = (e) => {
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
}, Ew = (e) => {
	let t = {};
	for (let n = 0; n < e.length; n++) {
		let r = e[n], i = r.source.slots;
		if (Array.isArray(i)) for (let e = 0; e < i.length; e++) {
			let n = i[e];
			t[n] || (t[n] = []), t[n].push(r);
		}
	}
	return t;
}, Dw = (e, t) => {
	let { extend: n = null, slots: r = {}, variants: i = {}, compoundVariants: a = [], compoundSlots: o = [], defaultVariants: s = {} } = e, c = {
		...sw,
		...t
	}, l = e.slots !== void 0, u = n?.base ? $C(n.base, e?.base) : e?.base, d = n?.variants && !tw(n.variants) ? ow(i, n.variants) : i, f = n?.defaultVariants && !tw(n.defaultVariants) ? {
		...n.defaultVariants,
		...s
	} : s;
	Sw(c);
	let p = !n?.slots || tw(n.slots), m = l ? p && n?.base ? $C(e?.base, n.base) : typeof e?.base == "string" || e?.base == null ? e.base : $C(e.base) : void 0, h = l ? {
		base: m,
		...r
	} : {}, g = p ? h : rw({ ...n?.slots }, tw(h) ? { base: e?.base } : h), _ = !n?.compoundVariants || tw(n.compoundVariants) ? a : aw(n?.compoundVariants, a), v = !n?.compoundSlots || tw(n.compoundSlots) ? o : aw(n?.compoundSlots, o), y = Object.keys(d);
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
}, Ow = (e) => (e.compiledVariants === null && (e.compiledVariants = Cw(e.variants, e.variantKeys), e.compiledCompoundVariants = ww(e.compoundVariants), e.compiledCompoundSlots = Tw(e.compoundSlots), e.compiledCompoundSlotsBySlot = Ew(e.compiledCompoundSlots), e.slotKeys = e.slots && typeof e.slots == "object" ? Object.keys(e.slots) : []), e), kw = [], Aw = [], jw = [], Mw = [], Nw = [], Pw = (e, t, n) => {
	let r = {};
	for (let t in e) r[t] = e[t];
	if (t) for (let e in t) t[e] !== void 0 && (r[e] = t[e]);
	if (n) for (let e in n) n[e] !== void 0 && (r[e] = n[e]);
	return r;
}, Fw = (e) => e == null || e === !1, Iw = (e, t) => {
	if (!Array.isArray(e)) return e === t || Fw(e) && Fw(t);
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		if (r === t || Fw(r) && Fw(t)) return !0;
	}
	return !1;
}, Lw = (e, t, n, r) => {
	if (e.isEmpty) return null;
	let i = r?.[e.key] ?? n?.[e.key];
	if (i === null) return null;
	let a = ew(i);
	if (typeof a == "object") return null;
	let o = t?.[e.key], s = a ?? ew(o);
	return e.values[s || "false"];
}, Rw = (e, t) => {
	let { conditionKeys: n, source: r } = e;
	for (let e = 0; e < n.length; e++) {
		let i = n[e];
		if (!Iw(r[i], t[i])) return !1;
	}
	return !0;
}, zw = (e, t, n) => {
	typeof n == "string" ? t === "base" && e.push(n) : n && typeof n == "object" && n[t] && e.push(n[t]);
}, Bw = (e, t, n) => {
	let r = Aw;
	r.length = 0;
	for (let i = 0; i < e.length; i++) {
		let a = Lw(e[i], t, n);
		a && r.push(a);
	}
	return r;
}, Vw = (e, t, n, r, i) => {
	let a = Aw;
	a.length = 0;
	for (let o = 0; o < t.length; o++) {
		let s = Lw(t[o], n, r, i), c = e === "base" && typeof s == "string" ? s : s && s[e];
		c && a.push(c);
	}
	return a;
}, Hw = (e, t) => {
	let n = jw;
	n.length = 0;
	for (let r = 0; r < e.length; r++) {
		let i = e[r];
		Rw(i, t) && (i.source.class && n.push(i.source.class), i.source.className && n.push(i.source.className));
	}
	return n;
}, Uw = (e, t, n) => {
	let r = Mw;
	r.length = 0;
	for (let i = 0; i < t.length; i++) {
		let a = t[i];
		Rw(a, n) && (zw(r, e, a.source.class), zw(r, e, a.source.className));
	}
	return r;
}, Ww = (e, t) => {
	let n = Nw;
	n.length = 0;
	for (let r = 0; r < e.length; r++) {
		let i = e[r];
		Rw(i, t) && (i.source.class && n.push(i.source.class), i.source.className && n.push(i.source.className));
	}
	return n;
}, Gw = (e, t) => {
	let { base: n, config: r } = e, i = uw, a = yw(t, r);
	return ((e) => (i === uw && (i = t(r, n)), a(i, e)));
}, Kw = (e, t) => {
	let { base: n, config: r, defaultVariants: i, deferredError: a, variantKeys: o } = e, s = e.compiledCompoundVariants, c = e.compiledVariants, l = kw, u = null, d = yw(t, r), f = 1, p = (e) => {
		let a = s.length > 0 ? Hw(s, Pw(i, e)) : void 0;
		return t(r, n, Bw(c, i, e), a);
	};
	return ((t) => {
		if (a) throw a;
		(c === null || s === null) && (Ow(e), c = e.compiledVariants, s = e.compiledCompoundVariants, l = e.compiledCompoundSlots ?? kw);
		let n;
		if (f > 0) f--, n = p(t);
		else {
			u ??= _w();
			let e = mw(o, i, t);
			if (e !== null) {
				let r = s.length > 0 || l.length > 0 ? hw(s, l) : "", i = e + "#" + r, a = u.get(i);
				a === uw ? (n = p(t), u.set(i, n)) : n = a;
			} else n = p(t);
		}
		return d(n, t);
	});
}, qw = (e, t) => {
	let { config: n, defaultVariants: r, deferredError: i, slots: a, variantKeys: o } = e, s = null, c = null, l = null, u = null, d = !1, f = null, p = null, m = 1, h = () => {
		if (l !== null) return;
		(e.compiledVariants === null || e.compiledCompoundVariants === null || e.compiledCompoundSlots === null || e.compiledCompoundSlotsBySlot === null || e.slotKeys === null) && Ow(e);
		let i = e.compiledVariants;
		s = e.compiledCompoundVariants, c = e.compiledCompoundSlots;
		let o = e.compiledCompoundSlotsBySlot;
		l = e.slotKeys, d = s.length > 0 || c.length > 0, f = yw(t, n);
		let p = Array(l.length);
		for (let e = 0; e < l.length; e++) {
			let c = l[e], u = o[c] ?? kw;
			p[e] = (e, o) => {
				let l = d ? Pw(r, e, o) : void 0, f = l ? Uw(c, s, l) : void 0, p = l ? Ww(u, l) : void 0;
				return t(n, a[c], Vw(c, i, r, e, o), f, p);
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
		let t = mw(o, r, e);
		if (t === null) return g(e);
		let n = d ? hw(s, c) : "", a = t + "#" + n;
		p ??= gw();
		let l = p.get(a);
		if (l !== uw) return l;
		let u = g(e);
		return p.set(a, u), u;
	});
}, Jw = (e, t) => {
	if (e.mode === "plain") return Gw(e, t);
	let n;
	return ((r) => (n ??= e.mode === "slots" ? qw(e, t) : Kw(e, t), n(r)));
}, Yw = (e, t) => {
	e.variantKeys = t.variantKeys, e.extend = t.extend, e.base = t.base, e.slots = t.slots, e.variants = t.variants, e.defaultVariants = t.defaultVariants, e.compoundSlots = t.compoundSlots, e.compoundVariants = t.compoundVariants;
}, Xw = (e) => {
	let t = (t, n) => {
		let r = Dw(t, n), i = Jw(r, e);
		return Yw(i, r), i;
	};
	return {
		tv: t,
		createTV: (e) => (n, r) => t(n, r ? ow(e, r) : e)
	};
}, Zw = (e, t) => {
	let n = e.length, r = t.length, i = Array(n + r);
	for (let t = 0; t < n; t++) i[t] = e[t];
	for (let e = 0; e < r; e++) i[n + e] = t[e];
	return i;
}, Qw = (e, t) => ({
	classGroupId: e,
	validator: t
}), $w = (e = /* @__PURE__ */ new Map(), t = null, n) => ({
	nextPart: e,
	validators: t,
	classGroupId: n
}), eT = "-", tT = [], nT = "arbitrary..", rT = (e) => {
	let t = oT(e), { conflictingClassGroups: n, conflictingClassGroupModifiers: r } = e;
	return {
		getClassGroupId: (e) => {
			if (e[0] === "[" && e[e.length - 1] === "]") return aT(e);
			let n = e.split(eT);
			return iT(n, +(n[0] === "" && n.length > 1), t);
		},
		getConflictingClassGroupIds: (e, t) => {
			if (t) {
				let t = r[e], i = n[e];
				return t ? i ? Zw(i, t) : t : i || tT;
			}
			return n[e] || tT;
		}
	};
}, iT = (e, t, n) => {
	if (e.length - t === 0) return n.classGroupId;
	let r = e[t], i = n.nextPart.get(r);
	if (i) {
		let n = iT(e, t + 1, i);
		if (n) return n;
	}
	let a = n.validators;
	if (a === null) return;
	let o = t === 0 ? e.join(eT) : e.slice(t).join(eT), s = a.length;
	for (let e = 0; e < s; e++) {
		let t = a[e];
		if (t.validator(o)) return t.classGroupId;
	}
}, aT = (e) => {
	let t = e.slice(1, -1), n = t.indexOf(":");
	if (n === -1) return;
	let r = t.slice(0, n);
	return r ? nT + r : void 0;
}, oT = (e) => {
	let { theme: t, classGroups: n } = e;
	return sT(n, t);
}, sT = (e, t) => {
	let n = $w();
	for (let r in e) {
		let i = e[r];
		cT(i, n, r, t);
	}
	return n;
}, cT = (e, t, n, r) => {
	let i = e.length;
	for (let a = 0; a < i; a++) {
		let i = e[a];
		lT(i, t, n, r);
	}
}, lT = (e, t, n, r) => {
	typeof e == "string" ? uT(e, t, n) : typeof e == "function" ? dT(e, t, n, r) : fT(e, t, n, r);
}, uT = (e, t, n) => {
	let r = e === "" ? t : pT(t, e);
	r.classGroupId = n;
}, dT = (e, t, n, r) => {
	mT(e) ? cT(e(r), t, n, r) : (t.validators === null && (t.validators = []), t.validators.push(Qw(n, e)));
}, fT = (e, t, n, r) => {
	let i = Object.entries(e), a = i.length;
	for (let e = 0; e < a; e++) {
		let [a, o] = i[e];
		cT(o, pT(t, a), n, r);
	}
}, pT = (e, t) => {
	let n = e, r = t.split(eT), i = r.length;
	for (let e = 0; e < i; e++) {
		let t = r[e], i = n.nextPart.get(t);
		i || (i = $w(), n.nextPart.set(t, i)), n = i;
	}
	return n;
}, mT = (e) => "isThemeGetter" in e && e.isThemeGetter === !0, hT = "!", gT = 58, _T = 47, vT = 91, yT = 93, bT = 40, xT = 41, ST = 33, CT = (e, t, n, r) => ({
	modifiers: e,
	hasImportantModifier: t,
	baseClassName: n,
	maybePostfixModifierPosition: r,
	isExternal: void 0
}), wT = (e) => {
	let t = [], n = 0, r = 0, i = 0, a, o = e.length;
	for (let s = 0; s < o; s++) {
		let o = e.charCodeAt(s);
		if (n === 0 && r === 0) {
			if (o === gT) {
				t.push(e.slice(i, s)), i = s + 1;
				continue;
			}
			if (o === _T) {
				a = s;
				continue;
			}
		}
		o === vT ? n++ : o === yT ? n-- : o === bT ? r++ : o === xT && r--;
	}
	let s = t.length === 0 ? e : e.slice(i), c = s, l = !1, u = s.length - 1;
	s.charCodeAt(u) === ST ? (c = s.slice(0, -1), l = !0) : s.charCodeAt(0) === ST && (c = s.slice(1), l = !0);
	let d = a && a > i ? a - i : void 0;
	return CT(t, l, c, d);
}, TT = (e) => {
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
}, ET = {
	isExternal: !0,
	classId: -1,
	conflictIds: []
}, DT = 4096, OT = 16384, kT = (e) => {
	let t = TT(e), n = AT(e), { getClassGroupId: r, getConflictingClassGroupIds: i } = rT(e), a = /* @__PURE__ */ Object.create(null), o = /* @__PURE__ */ Object.create(null), s = 0, c = /* @__PURE__ */ new Int32Array(256), l = 0, u = /* @__PURE__ */ new Uint8Array(64), d = !1, f = (e) => {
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
		let { isExternal: a, modifiers: o, hasImportantModifier: s, baseClassName: c, maybePostfixModifierPosition: l } = wT(e);
		if (a) return ET;
		let u = !!l, d;
		if (u) {
			let e = c.substring(0, l);
			d = r(e);
			let t = d && n[d] ? r(c) : void 0;
			t && t !== d && (d = t, u = !1);
		} else d = r(c);
		if (!d) {
			if (!u || (d = r(c), !d)) return ET;
			u = !1;
		}
		let f = o.length === 0 ? "" : o.length === 1 ? o[0] : t(o).join(":"), p = s ? f + hT : f, m = i(d, u), g = [];
		for (let e = 0; e < m.length; e++) g.push(h(p + m[e]));
		return {
			isExternal: !1,
			classId: h(p + d),
			conflictIds: g
		};
	}, _ = (e) => {
		let t = a[e];
		return t === void 0 && (t = o[e], t === void 0 && (t = g(e)), a[e] = t, ++s > DT && (s = 0, o = a, a = /* @__PURE__ */ Object.create(null))), t;
	};
	return {
		parseClassName: wT,
		sortModifiers: t,
		postfixLookupClassGroupIds: n,
		getClassGroupId: r,
		getConflictingClassGroupIds: i,
		getClassDescriptor: _,
		mergeClassList: (e) => {
			let t = f(e), n = t.length;
			if (n === 1) return t[0];
			m > OT && (p.clear(), m = 0, a = /* @__PURE__ */ Object.create(null), o = /* @__PURE__ */ Object.create(null), s = 0), l = l + 1 | 0, l === 0 && (l = 1);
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
}, AT = (e) => {
	let t = /* @__PURE__ */ Object.create(null), n = e.postfixLookupClassGroups;
	if (n) for (let e = 0; e < n.length; e++) t[n[e]] = !0;
	return t;
}, jT = 500, MT = (e) => {
	let t, n, r = /* @__PURE__ */ Object.create(null), i = /* @__PURE__ */ Object.create(null), a = 0, o = (r) => (t = kT(e()), n = t.mergeClassList, c.mergeString = s, s(r)), s = (e) => {
		let t = r[e];
		return t === void 0 && (t = i[e], t === void 0 && (t = n(e)), r[e] = t, ++a > jT && (a = 0, i = r, r = /* @__PURE__ */ Object.create(null))), t;
	}, c = (...e) => c.mergeString(JC(e));
	return c.mergeString = o, c;
}, NT = [], PT = (e) => {
	let t = (t) => t[e] || NT;
	return t.isThemeGetter = !0, t;
}, FT = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, IT = /^\((?:(\w[\w-]*):)?(.+)\)$/i, LT = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/, RT = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, zT = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, BT = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/, VT = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, HT = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, UT = Number, WT = Number.isNaN, GT = Number.isInteger, KT = (e) => LT.test(e), qT = (e) => !!e && !WT(UT(e)), JT = (e) => !!e && GT(UT(e)), YT = (e) => e.endsWith("%") && qT(e.slice(0, -1)), XT = (e) => RT.test(e), ZT = () => !0, QT = (e) => zT.test(e) && !BT.test(e), $T = () => !1, eE = (e) => VT.test(e), tE = (e) => HT.test(e), nE = (e) => !Q(e) && !$(e), rE = (e) => e.startsWith("@container") && (e[10] === "/" && e[11] !== void 0 || e[11] === "s" && e[16] !== void 0 && e.startsWith("-size/", 10) || e[11] === "n" && e[18] !== void 0 && e.startsWith("-normal/", 10)), iE = (e) => yE(e, CE, $T), Q = (e) => FT.test(e), aE = (e) => yE(e, wE, QT), oE = (e) => yE(e, TE, qT), sE = (e) => yE(e, DE, ZT), cE = (e) => yE(e, EE, $T), lE = (e) => yE(e, xE, $T), uE = (e) => yE(e, SE, tE), dE = (e) => yE(e, OE, eE), $ = (e) => IT.test(e), fE = (e) => bE(e, wE), pE = (e) => bE(e, EE), mE = (e) => bE(e, xE), hE = (e) => bE(e, CE), gE = (e) => bE(e, SE), _E = (e) => bE(e, OE, !0), vE = (e) => bE(e, DE, !0), yE = (e, t, n) => {
	let r = FT.exec(e);
	return r ? r[1] ? t(r[1]) : n(r[2]) : !1;
}, bE = (e, t, n = !1) => {
	let r = IT.exec(e);
	return r ? r[1] ? t(r[1]) : n : !1;
}, xE = (e) => e === "position" || e === "percentage", SE = (e) => e === "image" || e === "url", CE = (e) => e === "length" || e === "size" || e === "bg-size", wE = (e) => e === "length", TE = (e) => e === "number", EE = (e) => e === "family-name", DE = (e) => e === "number" || e === "weight", OE = (e) => e === "shadow", kE = () => {
	let e = PT("color"), t = PT("font"), n = PT("text"), r = PT("font-weight"), i = PT("tracking"), a = PT("leading"), o = PT("breakpoint"), s = PT("container"), c = PT("spacing"), l = PT("radius"), u = PT("shadow"), d = PT("inset-shadow"), f = PT("text-shadow"), p = PT("drop-shadow"), m = PT("blur"), h = PT("perspective"), g = PT("aspect"), _ = PT("ease"), v = PT("animate"), y = () => [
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
		KT,
		"full",
		"auto",
		...w()
	], E = () => [
		JT,
		"none",
		"subgrid",
		$,
		Q
	], D = () => [
		"auto",
		{ span: [
			"full",
			JT,
			$,
			Q
		] },
		JT,
		$,
		Q
	], O = () => [
		JT,
		"auto",
		$,
		Q
	], ee = () => [
		"auto",
		"min",
		"max",
		"fr",
		$,
		Q
	], te = () => [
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
	], ne = () => [
		"start",
		"end",
		"center",
		"stretch",
		"center-safe",
		"end-safe"
	], re = () => ["auto", ...w()], k = () => [
		KT,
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
	], ie = () => [
		KT,
		"screen",
		"full",
		"dvw",
		"lvw",
		"svw",
		"min",
		"max",
		"fit",
		...w()
	], ae = () => [
		KT,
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
	], A = () => [
		e,
		$,
		Q
	], oe = () => [
		...b(),
		mE,
		lE,
		{ position: [$, Q] }
	], se = () => ["no-repeat", { repeat: [
		"",
		"x",
		"y",
		"space",
		"round"
	] }], ce = () => [
		"auto",
		"cover",
		"contain",
		hE,
		iE,
		{ size: [$, Q] }
	], le = () => [
		YT,
		fE,
		aE
	], ue = () => [
		"",
		"none",
		"full",
		l,
		$,
		Q
	], de = () => [
		"",
		qT,
		fE,
		aE
	], fe = () => [
		"solid",
		"dashed",
		"dotted",
		"double"
	], pe = () => [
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
	], j = () => [
		qT,
		YT,
		mE,
		lE
	], me = () => [
		"",
		"none",
		m,
		$,
		Q
	], he = () => [
		"none",
		qT,
		$,
		Q
	], ge = () => [
		"none",
		qT,
		$,
		Q
	], _e = () => [
		qT,
		$,
		Q
	], ve = () => [
		KT,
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
			blur: [XT],
			breakpoint: [XT],
			color: [ZT],
			container: [XT],
			"drop-shadow": [XT],
			ease: [
				"in",
				"out",
				"in-out"
			],
			font: [nE],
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
			"inset-shadow": [XT],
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
			radius: [XT],
			shadow: [XT],
			spacing: ["px", qT],
			text: [XT],
			"text-shadow": [XT],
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
				KT,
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
			"container-named": [rE],
			columns: [{ columns: [
				qT,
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
				JT,
				"auto",
				$,
				Q
			] }],
			basis: [{ basis: [
				KT,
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
				qT,
				KT,
				"auto",
				"initial",
				"none",
				Q
			] }],
			grow: [{ grow: [
				"",
				qT,
				$,
				Q
			] }],
			shrink: [{ shrink: [
				"",
				qT,
				$,
				Q
			] }],
			order: [{ order: [
				JT,
				"first",
				"last",
				"none",
				$,
				Q
			] }],
			"grid-cols": [{ "grid-cols": E() }],
			"col-start-end": [{ col: D() }],
			"col-start": [{ "col-start": O() }],
			"col-end": [{ "col-end": O() }],
			"grid-rows": [{ "grid-rows": E() }],
			"row-start-end": [{ row: D() }],
			"row-start": [{ "row-start": O() }],
			"row-end": [{ "row-end": O() }],
			"grid-flow": [{ "grid-flow": [
				"row",
				"col",
				"dense",
				"row-dense",
				"col-dense"
			] }],
			"auto-cols": [{ "auto-cols": ee() }],
			"auto-rows": [{ "auto-rows": ee() }],
			gap: [{ gap: w() }],
			"gap-x": [{ "gap-x": w() }],
			"gap-y": [{ "gap-y": w() }],
			"justify-content": [{ justify: [...te(), "normal"] }],
			"justify-items": [{ "justify-items": [...ne(), "normal"] }],
			"justify-self": [{ "justify-self": ["auto", ...ne()] }],
			"align-content": [{ content: ["normal", ...te()] }],
			"align-items": [{ items: [...ne(), { baseline: ["", "last"] }] }],
			"align-self": [{ self: [
				"auto",
				...ne(),
				{ baseline: ["", "last"] }
			] }],
			"place-content": [{ "place-content": te() }],
			"place-items": [{ "place-items": [...ne(), "baseline"] }],
			"place-self": [{ "place-self": ["auto", ...ne()] }],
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
			"inline-size": [{ inline: ["auto", ...ie()] }],
			"min-inline-size": [{ "min-inline": ["auto", ...ie()] }],
			"max-inline-size": [{ "max-inline": ["none", ...ie()] }],
			"block-size": [{ block: ["auto", ...ae()] }],
			"min-block-size": [{ "min-block": ["auto", ...ae()] }],
			"max-block-size": [{ "max-block": ["none", ...ae()] }],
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
				fE,
				aE
			] }],
			"font-smoothing": ["antialiased", "subpixel-antialiased"],
			"font-style": ["italic", "not-italic"],
			"font-weight": [{ font: [
				r,
				vE,
				sE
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
				YT,
				Q
			] }],
			"font-family": [{ font: [
				pE,
				cE,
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
				qT,
				"none",
				$,
				oE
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
			"placeholder-color": [{ placeholder: A() }],
			"text-color": [{ text: A() }],
			"text-decoration": [
				"underline",
				"overline",
				"line-through",
				"no-underline"
			],
			"text-decoration-style": [{ decoration: [...fe(), "wavy"] }],
			"text-decoration-thickness": [{ decoration: [
				qT,
				"from-font",
				"auto",
				$,
				aE
			] }],
			"text-decoration-color": [{ decoration: A() }],
			"underline-offset": [{ "underline-offset": [
				qT,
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
				JT,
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
			"bg-position": [{ bg: oe() }],
			"bg-repeat": [{ bg: se() }],
			"bg-size": [{ bg: ce() }],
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
						JT,
						$,
						Q
					],
					radial: [
						"",
						$,
						Q
					],
					conic: [
						JT,
						$,
						Q
					]
				},
				gE,
				uE
			] }],
			"bg-color": [{ bg: A() }],
			"gradient-from-pos": [{ from: le() }],
			"gradient-via-pos": [{ via: le() }],
			"gradient-to-pos": [{ to: le() }],
			"gradient-from": [{ from: A() }],
			"gradient-via": [{ via: A() }],
			"gradient-to": [{ to: A() }],
			rounded: [{ rounded: ue() }],
			"rounded-s": [{ "rounded-s": ue() }],
			"rounded-e": [{ "rounded-e": ue() }],
			"rounded-t": [{ "rounded-t": ue() }],
			"rounded-r": [{ "rounded-r": ue() }],
			"rounded-b": [{ "rounded-b": ue() }],
			"rounded-l": [{ "rounded-l": ue() }],
			"rounded-ss": [{ "rounded-ss": ue() }],
			"rounded-se": [{ "rounded-se": ue() }],
			"rounded-ee": [{ "rounded-ee": ue() }],
			"rounded-es": [{ "rounded-es": ue() }],
			"rounded-tl": [{ "rounded-tl": ue() }],
			"rounded-tr": [{ "rounded-tr": ue() }],
			"rounded-br": [{ "rounded-br": ue() }],
			"rounded-bl": [{ "rounded-bl": ue() }],
			"border-w": [{ border: de() }],
			"border-w-x": [{ "border-x": de() }],
			"border-w-y": [{ "border-y": de() }],
			"border-w-s": [{ "border-s": de() }],
			"border-w-e": [{ "border-e": de() }],
			"border-w-bs": [{ "border-bs": de() }],
			"border-w-be": [{ "border-be": de() }],
			"border-w-t": [{ "border-t": de() }],
			"border-w-r": [{ "border-r": de() }],
			"border-w-b": [{ "border-b": de() }],
			"border-w-l": [{ "border-l": de() }],
			"divide-x": [{ "divide-x": de() }],
			"divide-x-reverse": ["divide-x-reverse"],
			"divide-y": [{ "divide-y": de() }],
			"divide-y-reverse": ["divide-y-reverse"],
			"border-style": [{ border: [
				...fe(),
				"hidden",
				"none"
			] }],
			"divide-style": [{ divide: [
				...fe(),
				"hidden",
				"none"
			] }],
			"border-color": [{ border: A() }],
			"border-color-x": [{ "border-x": A() }],
			"border-color-y": [{ "border-y": A() }],
			"border-color-s": [{ "border-s": A() }],
			"border-color-e": [{ "border-e": A() }],
			"border-color-bs": [{ "border-bs": A() }],
			"border-color-be": [{ "border-be": A() }],
			"border-color-t": [{ "border-t": A() }],
			"border-color-r": [{ "border-r": A() }],
			"border-color-b": [{ "border-b": A() }],
			"border-color-l": [{ "border-l": A() }],
			"divide-color": [{ divide: A() }],
			"outline-style": [{ outline: [
				...fe(),
				"none",
				"hidden"
			] }],
			"outline-offset": [{ "outline-offset": [
				qT,
				$,
				Q
			] }],
			"outline-w": [{ outline: [
				"",
				qT,
				fE,
				aE
			] }],
			"outline-color": [{ outline: A() }],
			shadow: [{ shadow: [
				"",
				"none",
				u,
				_E,
				dE
			] }],
			"shadow-color": [{ shadow: A() }],
			"inset-shadow": [{ "inset-shadow": [
				"none",
				d,
				_E,
				dE
			] }],
			"inset-shadow-color": [{ "inset-shadow": A() }],
			"ring-w": [{ ring: de() }],
			"ring-w-inset": ["ring-inset"],
			"ring-color": [{ ring: A() }],
			"ring-offset-w": [{ "ring-offset": [qT, aE] }],
			"ring-offset-color": [{ "ring-offset": A() }],
			"inset-ring-w": [{ "inset-ring": de() }],
			"inset-ring-color": [{ "inset-ring": A() }],
			"text-shadow": [{ "text-shadow": [
				"none",
				f,
				_E,
				dE
			] }],
			"text-shadow-color": [{ "text-shadow": A() }],
			opacity: [{ opacity: [
				qT,
				$,
				Q
			] }],
			"mix-blend": [{ "mix-blend": [
				...pe(),
				"plus-darker",
				"plus-lighter"
			] }],
			"bg-blend": [{ "bg-blend": pe() }],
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
			"mask-image-linear-pos": [{ "mask-linear": [qT] }],
			"mask-image-linear-from-pos": [{ "mask-linear-from": j() }],
			"mask-image-linear-to-pos": [{ "mask-linear-to": j() }],
			"mask-image-linear-from-color": [{ "mask-linear-from": A() }],
			"mask-image-linear-to-color": [{ "mask-linear-to": A() }],
			"mask-image-t-from-pos": [{ "mask-t-from": j() }],
			"mask-image-t-to-pos": [{ "mask-t-to": j() }],
			"mask-image-t-from-color": [{ "mask-t-from": A() }],
			"mask-image-t-to-color": [{ "mask-t-to": A() }],
			"mask-image-r-from-pos": [{ "mask-r-from": j() }],
			"mask-image-r-to-pos": [{ "mask-r-to": j() }],
			"mask-image-r-from-color": [{ "mask-r-from": A() }],
			"mask-image-r-to-color": [{ "mask-r-to": A() }],
			"mask-image-b-from-pos": [{ "mask-b-from": j() }],
			"mask-image-b-to-pos": [{ "mask-b-to": j() }],
			"mask-image-b-from-color": [{ "mask-b-from": A() }],
			"mask-image-b-to-color": [{ "mask-b-to": A() }],
			"mask-image-l-from-pos": [{ "mask-l-from": j() }],
			"mask-image-l-to-pos": [{ "mask-l-to": j() }],
			"mask-image-l-from-color": [{ "mask-l-from": A() }],
			"mask-image-l-to-color": [{ "mask-l-to": A() }],
			"mask-image-x-from-pos": [{ "mask-x-from": j() }],
			"mask-image-x-to-pos": [{ "mask-x-to": j() }],
			"mask-image-x-from-color": [{ "mask-x-from": A() }],
			"mask-image-x-to-color": [{ "mask-x-to": A() }],
			"mask-image-y-from-pos": [{ "mask-y-from": j() }],
			"mask-image-y-to-pos": [{ "mask-y-to": j() }],
			"mask-image-y-from-color": [{ "mask-y-from": A() }],
			"mask-image-y-to-color": [{ "mask-y-to": A() }],
			"mask-image-radial": [{ "mask-radial": [$, Q] }],
			"mask-image-radial-from-pos": [{ "mask-radial-from": j() }],
			"mask-image-radial-to-pos": [{ "mask-radial-to": j() }],
			"mask-image-radial-from-color": [{ "mask-radial-from": A() }],
			"mask-image-radial-to-color": [{ "mask-radial-to": A() }],
			"mask-image-radial-shape": [{ "mask-radial": ["circle", "ellipse"] }],
			"mask-image-radial-size": [{ "mask-radial": [{
				closest: ["side", "corner"],
				farthest: ["side", "corner"]
			}] }],
			"mask-image-radial-pos": [{ "mask-radial-at": b() }],
			"mask-image-conic-pos": [{ "mask-conic": [qT] }],
			"mask-image-conic-from-pos": [{ "mask-conic-from": j() }],
			"mask-image-conic-to-pos": [{ "mask-conic-to": j() }],
			"mask-image-conic-from-color": [{ "mask-conic-from": A() }],
			"mask-image-conic-to-color": [{ "mask-conic-to": A() }],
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
			"mask-position": [{ mask: oe() }],
			"mask-repeat": [{ mask: se() }],
			"mask-size": [{ mask: ce() }],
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
			blur: [{ blur: me() }],
			brightness: [{ brightness: [
				qT,
				$,
				Q
			] }],
			contrast: [{ contrast: [
				qT,
				$,
				Q
			] }],
			"drop-shadow": [{ "drop-shadow": [
				"",
				"none",
				p,
				_E,
				dE
			] }],
			"drop-shadow-color": [{ "drop-shadow": A() }],
			grayscale: [{ grayscale: [
				"",
				qT,
				$,
				Q
			] }],
			"hue-rotate": [{ "hue-rotate": [
				qT,
				$,
				Q
			] }],
			invert: [{ invert: [
				"",
				qT,
				$,
				Q
			] }],
			saturate: [{ saturate: [
				qT,
				$,
				Q
			] }],
			sepia: [{ sepia: [
				"",
				qT,
				$,
				Q
			] }],
			"backdrop-filter": [{ "backdrop-filter": [
				"",
				"none",
				$,
				Q
			] }],
			"backdrop-blur": [{ "backdrop-blur": me() }],
			"backdrop-brightness": [{ "backdrop-brightness": [
				qT,
				$,
				Q
			] }],
			"backdrop-contrast": [{ "backdrop-contrast": [
				qT,
				$,
				Q
			] }],
			"backdrop-grayscale": [{ "backdrop-grayscale": [
				"",
				qT,
				$,
				Q
			] }],
			"backdrop-hue-rotate": [{ "backdrop-hue-rotate": [
				qT,
				$,
				Q
			] }],
			"backdrop-invert": [{ "backdrop-invert": [
				"",
				qT,
				$,
				Q
			] }],
			"backdrop-opacity": [{ "backdrop-opacity": [
				qT,
				$,
				Q
			] }],
			"backdrop-saturate": [{ "backdrop-saturate": [
				qT,
				$,
				Q
			] }],
			"backdrop-sepia": [{ "backdrop-sepia": [
				"",
				qT,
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
				qT,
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
				qT,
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
			rotate: [{ rotate: he() }],
			"rotate-x": [{ "rotate-x": he() }],
			"rotate-y": [{ "rotate-y": he() }],
			"rotate-z": [{ "rotate-z": he() }],
			scale: [{ scale: ge() }],
			"scale-x": [{ "scale-x": ge() }],
			"scale-y": [{ "scale-y": ge() }],
			"scale-z": [{ "scale-z": ge() }],
			"scale-3d": ["scale-3d"],
			skew: [{ skew: _e() }],
			"skew-x": [{ "skew-x": _e() }],
			"skew-y": [{ "skew-y": _e() }],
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
			translate: [{ translate: ve() }],
			"translate-x": [{ "translate-x": ve() }],
			"translate-y": [{ "translate-y": ve() }],
			"translate-z": [{ "translate-z": ve() }],
			"translate-none": ["translate-none"],
			zoom: [{ zoom: [
				JT,
				$,
				Q
			] }],
			accent: [{ accent: A() }],
			appearance: [{ appearance: ["none", "auto"] }],
			"caret-color": [{ caret: A() }],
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
			"scrollbar-thumb-color": [{ "scrollbar-thumb": A() }],
			"scrollbar-track-color": [{ "scrollbar-track": A() }],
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
			fill: [{ fill: ["none", ...A()] }],
			"stroke-w": [{ stroke: [
				qT,
				fE,
				aE,
				oE
			] }],
			stroke: [{ stroke: ["none", ...A()] }],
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
}, AE = (e, { extend: t = {}, override: n = {} }) => (ME(e.theme, n.theme), ME(e.classGroups, n.classGroups), ME(e.conflictingClassGroups, n.conflictingClassGroups), ME(e.conflictingClassGroupModifiers, n.conflictingClassGroupModifiers), jE(e, "postfixLookupClassGroups", n.postfixLookupClassGroups), jE(e, "orderSensitiveModifiers", n.orderSensitiveModifiers), NE(e.theme, t.theme), NE(e.classGroups, t.classGroups), NE(e.conflictingClassGroups, t.conflictingClassGroups), NE(e.conflictingClassGroupModifiers, t.conflictingClassGroupModifiers), PE(e, t, "postfixLookupClassGroups"), PE(e, t, "orderSensitiveModifiers"), e), jE = (e, t, n) => {
	n !== void 0 && (e[t] = n);
}, ME = (e, t) => {
	if (t) for (let n in t) jE(e, n, t[n]);
}, NE = (e, t) => {
	if (t) for (let n in t) PE(e, t, n);
}, PE = (e, t, n) => {
	let r = t[n];
	r !== void 0 && (e[n] = e[n] ? e[n].concat(r) : r);
}, FE = (e) => MT(e ? typeof e == "function" ? () => e(kE()) : () => AE(kE(), e) : kE), IE = (e) => {
	if (tw(e)) return;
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
	if (Object.keys(n).length > 0 && (r.extend = n), t.override != null && !tw(t.override) && (r.override = t.override), r.extend || r.override) return r;
}, LE = (e) => {
	let t = FE(IE(e));
	return (e) => t.mergeString(e);
}, RE, zE = () => (RE ||= FE(), RE), BE = () => ((!xw.cachedTwMerge || xw.didTwMergeConfigChange) && (xw.didTwMergeConfigChange = !1, xw.cachedTwMerge = LE(xw.cachedTwMergeConfig)), xw.cachedTwMerge), VE = (e) => {
	let t = e?.twMergeConfig;
	t && !tw(t) && (nw(t, xw.cachedTwMergeConfig) || (xw.cachedTwMergeConfig = t, xw.didTwMergeConfigChange = !0));
}, HE = (e) => JC(e);
(() => {
	let e = /* @__PURE__ */ Error();
	return !("line" in e) && !("lineNumber" in e);
})();
var UE = xw.reset.bind(xw);
xw.reset = () => {
	RE = void 0, UE();
};
var WE = (e, t) => {
	let n = HE(e);
	return !n || !(t?.twMerge ?? !0) ? n || void 0 : n.indexOf(" ") === -1 ? n : (VE(t), (t?.twMergeConfig && !tw(t.twMergeConfig) ? BE() : zE().mergeString)(n) || void 0);
}, GE = Xw((e, ...t) => WE(t, e)), KE = GE.tv;
GE.createTV;
//#endregion
//#region ../../apps/studio/app/components/ui/StatusPill.vue
var qE = /* @__PURE__ */ lr({
	__name: "StatusPill",
	props: { tone: { type: null } },
	setup(e) {
		let t = KE({
			base: "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset",
			variants: { tone: {
				done: "bg-success/10 text-success ring-success/30",
				next: "bg-primary/10 text-primary ring-primary/30",
				later: "bg-elevated text-muted ring-default"
			} },
			defaultVariants: { tone: "later" }
		}), n = e;
		return (e, r) => (F(), I("span", { class: j(P(t)({ tone: n.tone })) }, [Br(e.$slots, "default")], 2));
	}
}), JE = { class: "flex items-center justify-between gap-3" }, YE = { class: "font-semibold text-highlighted" }, XE = { class: "grid gap-4" }, ZE = { class: "text-sm text-muted" }, QE = { class: "flex flex-wrap gap-2" }, $E = {
	key: 2,
	class: "grid gap-1.5 rounded-md border border-default bg-elevated/40 p-2"
}, eD = { class: "text-xs font-medium text-highlighted" }, tD = { class: "flex flex-wrap gap-2" }, nD = { class: "text-xs text-muted" }, rD = { class: "cursor-pointer" }, iD = { class: "mt-1 overflow-auto rounded bg-elevated p-2" }, aD = /* @__PURE__ */ lr({
	__name: "HostEvent",
	props: {
		event: { type: Object },
		testing: { type: Boolean }
	},
	emits: ["resume"],
	setup(e, { emit: t }) {
		let n = t, { t: r } = Ux();
		return (t, i) => {
			let a = qE, o = KC, s = Zx, c = RC;
			return F(), I("div", {
				class: "absolute inset-0 z-40 grid place-items-center bg-black/70 p-[3cqw]",
				onClick: i[1] ||= vs(() => {}, ["stop"])
			}, [z(c, { class: "w-[min(34rem,90%)]" }, {
				header: Fn(() => [R("div", JE, [R("h2", YE, M(P(r)("player.hostEvent", { name: e.event.name })), 1), z(a, { tone: "next" }, {
					default: Fn(() => [Ca(M(P(r)("player.mockHost")), 1)]),
					_: 1
				})])]),
				default: Fn(() => [R("div", XE, [
					e.event.name === "battle" ? (F(), L(o, {
						key: 0,
						params: e.event.params,
						outcomes: e.event.outcomes,
						onOutcome: i[0] ||= (e) => n("resume", e)
					}, null, 8, ["params", "outcomes"])) : (F(), I(oa, { key: 1 }, [R("p", ZE, M(P(r)("player.hostEventHint")), 1), R("div", QE, [(F(!0), I(oa, null, zr(e.event.outcomes, (e) => (F(), L(s, {
						key: e,
						onClick: (t) => n("resume", e)
					}, {
						default: Fn(() => [Ca(M(e), 1)]),
						_: 2
					}, 1032, ["onClick"]))), 128))])], 64)),
					e.testing ? (F(), I("div", $E, [R("p", eD, M(P(r)("player.pickResult")), 1), R("div", tD, [(F(!0), I(oa, null, zr(e.event.outcomes, (e) => (F(), L(s, {
						key: `pick-${e}`,
						color: "neutral",
						variant: "outline",
						size: "sm",
						onClick: (t) => n("resume", e)
					}, {
						default: Fn(() => [Ca(M(e), 1)]),
						_: 2
					}, 1032, ["onClick"]))), 128))])])) : B("", !0),
					R("details", nD, [R("summary", rD, M(P(r)("player.params")), 1), R("pre", iD, M(JSON.stringify(e.event.params, null, 2)), 1)])
				])]),
				_: 1
			})]);
		};
	}
}), oD = .3;
function sD(e) {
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
			for (let r of GS(t.value, n.value)) e.set(c(r), r);
			o?.state === "suspended" && o.resume();
		}
		let i = new Set(t.value.items.map(c));
		for (let t of [...s.values()]) i.has(t.key) ? e.has(t.key) || t.el.pause() : u(t);
		for (let [, r] of e) {
			let e = l(r);
			if (!e) continue;
			let i = Number.isFinite(e.el.duration) ? e.el.duration * 1e3 : void 0, { time: o, done: s } = KS(r, n.value, i);
			if (s) {
				e.el.pause();
				continue;
			}
			let c = o / 1e3, u = ("speed" in r ? r.speed : void 0) ?? 1;
			e.el.playbackRate = Math.min(16, Math.max(.0625, (a?.value ?? 1) * u)), e.el.paused ? (e.el.currentTime = c, e.el.play().catch(() => void 0)) : Math.abs(e.el.currentTime - c) > oD && (e.el.currentTime = c), e.gain.gain.value = HS(t.value, r, n.value), e.pan.pan.value = US(r);
		}
	}
	Hn([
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
function cD(e, t) {
	let n = lD(e, t);
	if (n || !t || Vy(t)) return n;
	let r = e.filter((e) => By(e.slug) === By(t));
	if (r.length > 0) return r.length === 1 ? r[0] : void 0;
	let i = By(t.split("/").pop() ?? ""), a = e.filter((e) => By(e.slug.split("/").pop() ?? "") === i);
	return a.length === 1 ? a[0] : void 0;
}
function lD(e, t) {
	if (!t) return;
	let n = Vy(t);
	return n ? e.find((e) => e.id === n) : e.find((e) => e.slug === t);
}
//#endregion
//#region ../../apps/studio/app/utils/assetContext.ts
var uD = Symbol("assets");
//#endregion
//#region ../../apps/studio/app/utils/sceneHost.ts
function dD(e) {
	return {
		assets: V(() => Object.entries(e()).map(([e, t]) => ({
			id: e,
			slug: e,
			updatedAt: 0,
			url: t.url,
			...t.sheet ? { spriteSheet: t.sheet } : {}
		}))),
		fileUrl: (t) => e()[t.id]?.url ?? "",
		canUpload: /* @__PURE__ */ N(!1)
	};
}
var fD = Symbol("scene-host"), pD = /* @__PURE__ */ lr({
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
		let n = e, r = t, { t: i } = useI18n(), a = dD(() => Object.fromEntries(Object.entries(n.bundle.assets.assets).flatMap(([e, t]) => t.url ? [[e, { url: t.url }]] : [])));
		Ln(uD, a), Ln(fD, { bundle: () => n.bundle });
		let o = V(() => {
			let e = kx(n.doc), t = n.until ? Ax(n.doc, n.until) : null;
			return t === null ? e : Math.min(e, t);
		}), s = /* @__PURE__ */ N(0), c = /* @__PURE__ */ N(!0), l = V(() => n.lang && jx(n.doc).includes(n.lang) ? n.lang : void 0), u = 0, d = 0, f = !1;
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
		sD({
			doc: V(() => n.doc),
			at: s,
			playing: h,
			urlOf: (e) => {
				let t = cD(a.assets.value, e);
				return t ? a.fileUrl(t) : null;
			}
		});
		let g = V(() => n.doc.size.w / n.doc.size.h);
		return (t, n) => {
			let r = Fr("SceneFrame"), a = Zx;
			return F(), I("div", {
				class: j(["[container-type:size] absolute inset-0", [e.behind ? "z-0" : "z-10", e.overlay ? "pointer-events-none" : "bg-black"]]),
				onClick: n[1] ||= vs(() => {}, ["stop"])
			}, [R("div", {
				class: "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 overflow-hidden",
				style: le({
					aspectRatio: String(P(g)),
					width: `min(100cqw, ${P(g)} * 100cqh)`
				})
			}, [z(r, {
				doc: e.doc,
				at: P(s),
				playing: P(c) && !e.hostPaused,
				language: P(l)
			}, null, 8, [
				"doc",
				"at",
				"playing",
				"language"
			])], 4), e.skippable && !e.overlay ? (F(), L(a, {
				key: 0,
				class: "absolute bottom-[max(16px,2.5%)] left-1/2 -translate-x-1/2",
				color: "neutral",
				variant: "subtle",
				size: "sm",
				onClick: n[0] ||= vs((e) => p(!0), ["stop"])
			}, {
				default: Fn(() => [Ca(M(P(i)("player.skip")), 1)]),
				_: 1
			})) : B("", !0)], 2);
		};
	}
}), mD = /* @__PURE__ */ lr({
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
		overlay: { type: Boolean }
	},
	emits: ["done"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = /* @__PURE__ */ Xt(null);
		return Tr(async () => {
			let e = n.bundle.assets.assets[n.asset]?.url;
			if (!e) return r("done", !1);
			try {
				let t = await $fetch(e, { responseType: "text" }), n = Ox.safeParse(JSON.parse(t));
				if (!n.success) return r("done", !1);
				i.value = n.data;
			} catch {
				r("done", !1);
			}
		}), (t, n) => {
			let a = pD;
			return P(i) ? (F(), L(a, {
				key: 0,
				doc: P(i),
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
}), hD = Symbol("rich-placeholders");
function gD(e) {
	let t = 0;
	for (let n of e.trim().toLowerCase()) t = t * 31 + n.codePointAt(0) >>> 0;
	return t % 360;
}
function _D(e) {
	let t = gD(e);
	return {
		fill: `linear-gradient(135deg, hsl(${t} 45% 26% / 0.85), hsl(${t} 40% 14% / 0.9))`,
		border: `hsl(${t} 70% 68% / 0.9)`,
		text: `hsl(${t} 80% 92%)`
	};
}
//#endregion
//#region ../../apps/studio/app/components/player/Placeholder.vue?vue&type=script&setup=true&lang.ts
var vD = ["aria-label"], yD = { class: "line-clamp-3 text-[2.2cqw] leading-tight font-medium break-words" }, bD = ["aria-label"], xD = /* @__PURE__ */ lr({
	__name: "Placeholder",
	props: {
		label: { type: String },
		kind: { type: String }
	},
	setup(e) {
		let t = e, n = Rn(hD, !1), r = V(() => _D(t.label));
		return (t, i) => {
			let a = Yx;
			return P(n) ? (F(), I("div", {
				key: 0,
				class: "grid size-full place-content-center place-items-center gap-[0.6cqw] overflow-hidden rounded-md border-2 border-dashed p-[1.5cqw] text-center",
				style: le({
					background: P(r).fill,
					borderColor: P(r).border,
					color: P(r).text
				}),
				role: "img",
				"aria-label": e.label
			}, [z(a, {
				name: e.kind === "video" ? "i-lucide-film" : "i-lucide-image",
				class: "size-[3.2cqw] opacity-80"
			}, null, 8, ["name"]), R("span", yD, M(e.label), 1)], 12, vD)) : (F(), I("div", {
				key: 1,
				class: "grid size-full place-items-center rounded-md border border-dashed border-white/40 bg-white/10 p-2 text-center text-[1.6cqw] text-white/70",
				role: "img",
				"aria-label": e.label
			}, M(e.label), 9, bD));
		};
	}
}), SD = {
	"top-left": "0% 0%",
	top: "50% 0%",
	"top-right": "100% 0%",
	left: "0% 50%",
	center: "50% 50%",
	right: "100% 50%",
	"bottom-left": "0% 100%",
	bottom: "50% 100%",
	"bottom-right": "100% 100%"
}, CD = ["src", "alt"], wD = /* @__PURE__ */ lr({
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
		width: {
			default: Ry.background,
			type: null
		}
	},
	setup(e) {
		let t = e;
		return (n, r) => {
			let i = xD;
			return e.url ? (F(), I("img", {
				key: 0,
				src: ("sizedUrl" in n ? n.sizedUrl : P(eC))(t.url, t.width),
				alt: e.label,
				draggable: "false",
				class: j(["size-full select-none", e.fit === "cover" ? "object-cover" : "object-contain"]),
				style: le(e.focus ? { objectPosition: P(SD)[e.focus] } : void 0)
			}, null, 14, CD)) : (F(), L(i, {
				key: 1,
				label: e.label,
				kind: "image"
			}, null, 8, ["label"]));
		};
	}
}), TD = [
	"src",
	"aria-label",
	"loop"
], ED = /* @__PURE__ */ lr({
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
			let r = Number.isFinite(e.duration) && e.duration > 0 ? e.duration : void 0, i = t.item.loop === !0, a = PS(t.item, t.at, r);
			!i && r !== void 0 && a >= r ? (e.paused || e.pause(), Math.abs(e.currentTime - r) > .05 && (e.currentTime = r)) : t.playing ? (!e.seeking && FS(e.currentTime, a, i ? r : void 0) && (e.currentTime = a), e.paused && e.play().catch(() => void 0)) : (e.paused || e.pause(), !e.seeking && Math.abs(e.currentTime - a) > .02 && (e.currentTime = a));
		}
		return Hn(() => [t.at, t.playing], r, { flush: "post" }), (t, i) => {
			let a = xD;
			return e.url ? (F(), I("video", {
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
				class: j(["size-full select-none", e.fit === "cover" ? "object-cover" : "object-contain"]),
				style: le(e.focus ? { objectPosition: P(SD)[e.focus] } : void 0),
				onLoadedmetadata: r,
				onLoadeddata: r
			}, null, 46, TD)) : (F(), L(a, {
				key: 1,
				label: e.label,
				kind: "video"
			}, null, 8, ["label"]));
		};
	}
});
//#endregion
//#region ../../apps/studio/app/utils/sequenceAudio.ts
function DD(e) {
	if (e.endTime !== void 0) return {
		afterMs: Math.max(0, e.endTime - e.startTime),
		fadeMs: e.fadeOutMs ?? 0
	};
}
function OD(e, t) {
	switch (t.type) {
		case "sound":
			t.src && e.playSfx(t.src, t.volume ?? 1, DD(t));
			break;
		case "voice":
			t.src && e.playVoice(t.src, {
				volume: t.volume ?? 1,
				duck: t.duckMusic !== !1,
				layer: !0,
				end: DD(t)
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
var kD = {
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
}, AD = {
	"far-left": .1,
	left: .28,
	center: .5,
	right: .72,
	"far-right": .9
}, jD = (e, t) => e === void 0 || Math.abs(e - t) < 1e-6;
function MD(e) {
	if (!e.flipX && !e.flipY) return "";
	let [t, n] = (e.pivot ? SD[e.pivot] : "50% 50%").split(" ").map((e) => parseFloat(e) / 100);
	return `${`translate(${e.flipX ? (1 - 2 * t) * 100 : 0}%, ${e.flipY ? (1 - 2 * n) * 100 : 0}%)`} scale(${e.flipX ? -1 : 1}, ${e.flipY ? -1 : 1})`;
}
function ND(e, t) {
	let n = PD(e, t), r = MD(e);
	return r ? {
		...n,
		transform: [n.transform, r].filter(Boolean).join(" ")
	} : n;
}
function PD(e, t) {
	let n = t.x || t.y ? `translate(${t.x * 100}cqw, ${t.y * 56.25}cqw)` : "", r = (t.rotation ?? 0) + (NS(e) ? 0 : e.rotation ?? 0), i = Math.abs(r) > 1e-6 ? `rotate(${r}deg)` : "", a = t.scale ?? 1, o = t.scaleY ?? a, s = jD(a, 1) && jD(o, 1) ? "" : jD(a, o) ? `scale(${a})` : `scale(${a}, ${o})`, c = e.position, l = NS(e), u = l ? void 0 : e.offset, d = l ? void 0 : e.scale;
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
			...e.pivot ? { transformOrigin: SD[e.pivot] } : {}
		};
		return t.length ? {
			...r,
			transform: t.join(" ")
		} : r;
	}
	let f = typeof c == "string" ? AD[c] : c.x, p = typeof c == "string" ? .5 : c.y, m = typeof c == "string" ? 1 : c.scale ?? 1;
	return {
		...e.pivot ? { transformOrigin: SD[e.pivot] } : {},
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
var FD = {
	serif: "var(--font-serif)",
	sans: "var(--font-sans)"
};
function ID(e, t, n) {
	let r = e.position, i = r === void 0 ? .5 : typeof r == "string" ? AD[r] : r.x, a = r === void 0 || typeof r == "string" ? .5 : r.y, o = r === void 0 ? .8 : .4 * (typeof r == "string" ? 1 : r.scale ?? 1), s = t.x || t.y ? `translate(${t.x * 100}cqw, ${t.y * 56.25}cqw)` : "", c = t.rotation && Math.abs(t.rotation) > 1e-6 ? `rotate(${t.rotation}deg)` : "", l = t.scale ?? 1, u = t.scaleY ?? l, d = jD(l, 1) && jD(u, 1) ? "" : jD(l, u) ? `scale(${l})` : `scale(${l}, ${u})`;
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
		fontFamily: e.font ? FD[e.font] : n === "default" ? "var(--font-story-sans)" : FD.serif
	};
}
var LD = {
	b: "font-bold",
	i: "italic",
	loud: "vn-text-loud",
	whisper: "vn-text-whisper"
};
function RD(e) {
	return hS(e).flatMap((e) => e.kind === "text" ? [{
		text: e.text,
		classes: e.tags.map((e) => LD[e]).filter((e) => !!e)
	}] : []);
}
//#endregion
//#region ../../apps/studio/app/utils/preload.ts
function zD(e, t) {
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
function BD(e, t, n = 6) {
	let r = zD(e, t);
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
		let i = e.characters.find((e) => e.id === t), a = r === "face" ? ty(i, n) : Xv(i, n), o = a ? e.assets.assets[a]?.url : void 0;
		o && c.push({
			url: o,
			width: r === "face" ? Ry.dialogPortrait : Ry.stagePortrait
		});
	}
	return c;
}
function VD(e, t) {
	let n = /* @__PURE__ */ new Set();
	for (let r of e.items) {
		let e = r.type === "video" && r.src ? t.assets.assets[r.src]?.url : void 0;
		e && n.add(e);
	}
	return [...n];
}
function HD(e, t, n = 4) {
	let r = zD(e, t);
	if (!r) return [];
	let { scene: i, from: a } = r, o = /* @__PURE__ */ new Set();
	for (let t of i.steps.slice(a, a + 1 + n)) {
		let n = t.type === "sequence" ? e.story.sequences[t.ref] : void 0;
		if (n) for (let t of VD(n, e)) o.add(t);
	}
	return [...o];
}
function UD(e, t) {
	let n = /* @__PURE__ */ new Set();
	for (let r of e.items) {
		let e = r.type === "image" && r.src ? t.assets.assets[r.src]?.url : void 0, i = e ? eC(e, Ry.background) : void 0;
		i && n.add(i);
	}
	return [...n];
}
function WD(e, t, n = 6) {
	let r = zD(e, t);
	if (!r) return [];
	let { scene: i, from: a } = r, o = /* @__PURE__ */ new Set();
	for (let t of i.steps.slice(a, a + 1 + n)) {
		let n = t.type === "sequence" ? e.story.sequences[t.ref] : void 0;
		if (n) for (let t of UD(n, e)) o.add(t);
	}
	return [...o];
}
var GD = /* @__PURE__ */ new Set();
function KD(e, t = 2500) {
	if (typeof Image > "u") return Promise.resolve();
	let n = [];
	for (let t of new Set(e)) {
		let e = new Image();
		e.src = t, GD.add(e), n.push(e.decode ? e.decode().catch(() => void 0) : Promise.resolve());
	}
	return Promise.race([Promise.all(n).then(() => void 0), new Promise((e) => setTimeout(e, t))]);
}
function qD(e, t, n = 6) {
	let r = zD(e, t);
	if (!r) return [];
	let i = /* @__PURE__ */ new Set();
	r.scene.meta.backgroundAsset && i.add(r.scene.meta.backgroundAsset);
	for (let e of r.scene.steps.slice(r.from, r.from + 1 + n)) for (let t of e.stage ?? []) t.op === "bg" && t.asset && i.add(t.asset);
	let a = [];
	for (let t of i) {
		let n = e.assets.assets[t]?.url, r = n ? eC(n, Ry.background) : void 0;
		r && a.push(r);
	}
	return a;
}
//#endregion
//#region ../../apps/studio/app/components/player/Sequence.vue?vue&type=script&setup=true&lang.ts
var JD = { class: "grid gap-[1.4cqw] rounded-[1cqw] bg-default p-[2.4cqw] text-center text-default" }, YD = { class: "text-[2.2cqw]" }, XD = { class: "flex justify-center gap-[1cqw]" }, ZD = /* @__PURE__ */ lr({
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
		let n = (e) => e.type === "image" || e.type === "video" || e.type === "color", r = e, i = t, { t: a } = Ux(), o = /* @__PURE__ */ N(r.trigger === "onClick" && !r.overlay), s = /* @__PURE__ */ N(!1), c = V(() => wS(r.sequence)), l = /* @__PURE__ */ N(r.frozen ? c.value : 0), u = 0, d = 0, f = 0, p = !1, m = /* @__PURE__ */ N(!1);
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
			for (let e of CS(r.sequence, f < 0 ? 0 : f, t)) e.type === "effect" ? i("effect", {
				op: "effect",
				name: e.name,
				durationMs: e.durationMs,
				intensity: e.intensity,
				speed: e.speed,
				size: e.size
			}) : OD(r.audio, e);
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
			await Cn();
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
		let w = (e) => r.hold && AS(r.sequence, e), T = V(() => r.sequence.items.filter((e) => e.type === "animation" && !e.hidden)), E = V(() => {
			let e = l.value, t = SS(r.sequence, e).filter(n);
			if (!r.hold) return t;
			let i = r.sequence.items.filter((r) => n(r) && !r.hidden && e >= r.startTime && w(r) && !t.includes(r));
			return [...t, ...i];
		}), D = V(() => IS(E.value.map((e) => {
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
		}))), O = V(() => !o.value && !m.value && !r.hostPaused && !r.frozen && l.value < c.value), ee = [];
		Tr(() => {
			for (let e of VD(r.sequence, r.bundle)) {
				let t = document.createElement("video");
				t.preload = "auto", t.muted = !0, t.src = e, ee.push(t);
			}
		}), Or(() => {
			for (let e of ee) e.removeAttribute("src"), e.load();
			ee.length = 0;
		});
		function te(e) {
			let t = w(e) ? {
				...e,
				endTime: 2 ** 53 - 1
			} : e, n = MS(r.sequence, t, l.value);
			return {
				background: e.color ?? "#000000",
				opacity: String(n.opacity * (e.strength ?? .6))
			};
		}
		function ne(e) {
			let t = w(e) ? {
				...e,
				endTime: 2 ** 53 - 1
			} : e, n = MS(r.sequence, t, l.value);
			return {
				opacity: String(n.opacity),
				...ND(t, n)
			};
		}
		let re = V(() => SS(r.sequence, l.value).filter((e) => e.type === "text"));
		function k(e) {
			let t = r.bundle.story.languages.source;
			return Py(r.bundle.strings[r.lang ?? t]?.entries[e]) ?? Py(r.bundle.strings[t]?.entries[e]) ?? "";
		}
		function ie(e) {
			let t = MS(r.sequence, e, l.value);
			return {
				opacity: String(t.opacity),
				...ID(e, t, r.bundle.story.settings?.textStyle)
			};
		}
		let ae = (e) => e ? r.bundle.assets.assets[e]?.url : void 0, A = /* @__PURE__ */ N(!r.fadeInMs);
		Tr(() => {
			A.value || requestAnimationFrame(() => requestAnimationFrame(() => A.value = !0));
		});
		let oe = V(() => {
			if (r.leavingMs !== null) return {
				opacity: 0,
				transition: `opacity ${r.leavingMs}ms linear`
			};
			if (r.fadeInMs) return {
				opacity: +!!A.value,
				transition: `opacity ${r.fadeInMs}ms ease`
			};
		});
		return (t, n) => {
			let r = Fr("EditorSequenceAnimation"), i = ED, u = wD, d = Zx;
			return F(), I("div", {
				ref_key: "box",
				ref: b,
				class: j(["absolute inset-0", [e.behind ? "z-10" : "z-30", e.overlay ? "pointer-events-none" : ""]]),
				style: le(P(oe)),
				onClick: n[4] ||= vs((e) => P(o) ? _() : void 0, ["stop"])
			}, [
				(F(!0), I(oa, null, zr(P(D), (t) => (F(), I(oa, { key: t.key }, [t.kind === "animation" ? (F(), L(r, {
					key: 0,
					item: t.item,
					at: P(l),
					end: t.item.endTime ?? P(c),
					bundle: e.bundle
				}, null, 8, [
					"item",
					"at",
					"end",
					"bundle"
				])) : (F(!0), I(oa, { key: 1 }, zr([t.img], (t) => (F(), I(oa, { key: e.sequence.items.indexOf(t) }, [t.type === "color" ? (F(), I("div", {
					key: 0,
					class: "absolute inset-0",
					style: le(te(t))
				}, null, 4)) : (F(), I("div", {
					key: 1,
					class: "absolute",
					style: le(ne(t))
				}, [t.type === "video" ? (F(), L(i, {
					key: 0,
					item: t,
					url: ae(t.src),
					at: P(l),
					playing: P(O),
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
				])) : (F(), L(u, {
					key: 1,
					url: ae(t.src),
					label: t.label ?? t.src ?? "image",
					focus: t.focus,
					fit: t.fit ?? "cover"
				}, null, 8, [
					"url",
					"label",
					"focus",
					"fit"
				]))], 4))], 64))), 128))], 64))), 128)),
				(F(!0), I(oa, null, zr(P(re), (e, t) => (F(), I("div", {
					key: `t${e.startTime}-${t}`,
					class: "absolute",
					style: le(ie(e))
				}, [(F(!0), I(oa, null, zr(P(RD)(k(e.textKey)), (e, t) => (F(), I("span", {
					key: t,
					class: j(e.classes)
				}, M(e.text), 3))), 128))], 4))), 128)),
				P(o) ? (F(), I("button", {
					key: 0,
					type: "button",
					class: "absolute inset-0 grid cursor-pointer place-items-center text-[2.6cqw] text-white",
					onClick: n[0] ||= vs((e) => _(), ["stop"])
				}, M(P(a)("player.clickToPlay")), 1)) : B("", !0),
				!e.overlay && e.skippable && !P(o) && !P(s) ? (F(), L(d, {
					key: 1,
					class: j(["absolute left-1/2 -translate-x-1/2", e.behind ? "top-[2cqw]" : "bottom-[max(16px,2.5%)]"]),
					color: "neutral",
					variant: "subtle",
					size: "sm",
					onClick: vs(S, ["stop"])
				}, {
					default: Fn(() => [Ca(M(P(a)("player.skip")), 1)]),
					_: 1
				}, 8, ["class"])) : B("", !0),
				P(s) ? (F(), I("div", {
					key: 2,
					class: "absolute inset-0 grid place-items-center bg-black/60",
					onClick: n[3] ||= vs(() => {}, ["stop"])
				}, [R("div", JD, [R("p", YD, M(e.skipPrompt), 1), R("div", XD, [z(d, {
					color: "primary",
					onClick: n[1] ||= (e) => C(!0)
				}, {
					default: Fn(() => [Ca(M(P(a)("player.yes")), 1)]),
					_: 1
				}), z(d, {
					color: "neutral",
					variant: "subtle",
					onClick: n[2] ||= (e) => C(!1)
				}, {
					default: Fn(() => [Ca(M(P(a)("player.no")), 1)]),
					_: 1
				})])])])) : B("", !0)
			], 6);
		};
	}
}), QD = ["data-static"], $D = { class: "vn-question-content" }, eO = ["aria-label"], tO = /* @__PURE__ */ lr({
	__name: "Choices",
	props: {
		view: { type: Object },
		static: { type: Boolean }
	},
	emits: ["choose", "prompt"],
	setup(e, { emit: t }) {
		let n = t;
		return (t, r) => {
			let i = Zx;
			return F(), I("div", {
				class: "vn-question",
				"data-static": !!e.static,
				onClick: r[1] ||= vs(() => {}, ["stop"]),
				onDblclick: r[2] ||= (e) => n("prompt")
			}, [R("div", $D, [e.view.prompt ? (F(), I("p", {
				key: 0,
				class: "vn-question-prompt",
				onClick: r[0] ||= (e) => n("prompt")
			}, M(e.view.prompt), 1)) : B("", !0), R("div", {
				class: "vn-question-answers",
				role: "group",
				"aria-label": e.view.prompt
			}, [(F(!0), I(oa, null, zr(e.view.options, (e, r) => (F(), L(i, {
				key: e.id,
				type: "button",
				color: "neutral",
				variant: "soft",
				class: "vn-question-answer",
				"data-option": e.id,
				style: le({ "--i": r + 1 }),
				"aria-keyshortcuts": r < 9 ? String(r + 1) : void 0,
				onMousedown: "keepPlayerStageFocus" in t ? t.keepPlayerStageFocus : P(EC),
				onClick: (t) => n("choose", e.id)
			}, {
				default: Fn(() => [Ca(M(e.text), 1)]),
				_: 2
			}, 1032, [
				"data-option",
				"style",
				"aria-keyshortcuts",
				"onMousedown",
				"onClick"
			]))), 128))], 8, eO)])], 40, QD);
		};
	}
}), nO = ["src", "alt"], rO = /* @__PURE__ */ lr({
	__name: "PortraitImage",
	props: {
		url: { type: String },
		label: { type: String },
		crop: { type: null },
		flip: { type: Boolean }
	},
	setup(e) {
		let t = e, n = /* @__PURE__ */ N(1);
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
		return (t, n) => (F(), I("span", {
			class: "[container-type:size] relative block size-full overflow-hidden",
			style: le(e.flip ? { transform: "scaleX(-1)" } : void 0)
		}, [R("img", {
			src: e.url,
			alt: e.label ?? "",
			draggable: "false",
			class: "absolute h-auto max-h-none max-w-none select-none",
			style: le(P(a)),
			onLoad: r
		}, null, 44, nO)], 4));
	}
}), iO = [
	"data-position",
	"data-mode",
	"data-horizontal-align"
], aO = /* @__PURE__ */ lr({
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
		return (n, r) => (F(), I("div", {
			class: "vn-narration-treatment",
			"data-position": e.position,
			"data-mode": e.mode,
			"data-horizontal-align": e.horizontalAlign,
			"aria-hidden": "true"
		}, [(F(!0), I(oa, null, zr(P(t), (e, t) => (F(), I("div", {
			key: t,
			class: "vn-narration-blur-band",
			style: le({
				backdropFilter: `blur(calc(var(--vn-treatment-blur) * ${e.blur}))`,
				WebkitBackdropFilter: `blur(calc(var(--vn-treatment-blur) * ${e.blur}))`,
				maskImage: e.mask,
				WebkitMaskImage: e.mask
			})
		}, null, 4))), 128)), r[0] ||= R("div", { class: "vn-narration-shade" }, null, -1)], 8, iO));
	}
}), oO = 620 / 941, sO = {
	"far-left": .1,
	left: .23,
	center: .5,
	right: .77,
	"far-right": .9
};
//#endregion
//#region ../../apps/studio/app/utils/speakerBadge.ts
function cO(e) {
	let t = (e.slice(1).match(/.{2}/g)?.map((e) => parseInt(e, 16) / 255) ?? [
		.6,
		.5,
		.4
	]).map((e) => e <= .04045 ? e / 12.92 : ((e + .055) / 1.055) ** 2.4);
	return .2126 * t[0] + .7152 * t[1] + .0722 * t[2] > .179 ? "#080a0d" : "#fff3e2";
}
function lO(e) {
	return e < 40 ? "waiting" : e < 200 ? "entering" : "ready";
}
function uO(e, t) {
	return t.bubble && !!e?.bubble && !!t.speaker && e.speaker !== t.speaker;
}
function dO(e) {
	return e < 300 ? "waiting" : e < 600 ? "entering" : "ready";
}
function fO(e, t, n = !1) {
	return t.bubble && !n && !(e?.bubble && t.speaker && e.speaker === t.speaker);
}
var pO = 300, mO = 1e3;
function hO(e) {
	switch (e) {
		case "portrait-short": return {
			boxWait: pO,
			portraitDelay: 0
		};
		case "portrait-long": return {
			boxWait: mO,
			portraitDelay: 0
		};
		case "text-short": return {
			boxWait: 0,
			portraitDelay: pO
		};
		case "text-long": return {
			boxWait: 0,
			portraitDelay: mO
		};
		default: return {
			boxWait: 0,
			portraitDelay: 0
		};
	}
}
function gO(e, t) {
	return t !== null && !(e && e.kind === t.kind && e.position === t.position);
}
function _O(e, t) {
	return e < t ? "waiting" : e < t + 260 ? "entering" : "ready";
}
var vO = (e) => e + 100, yO = (e, t, n) => Math.max(t, Math.min(Math.max(t, n), e));
function bO(e, t, n) {
	let r = Math.min(16, e.width * .03), i = Math.min(40, e.height * .18), a = n.x + n.radius + 40, o = n.x - n.radius - 40 - t.width, s = e.width - a - r, c = n.x - n.radius - 40 - r, l = Math.max(s, c) >= t.width, u = yO(l ? s >= c ? a : o : n.x - t.width / 2, r, e.width - r - t.width), d = n.y - n.radius - 40 - t.height, f = yO(l ? n.y - t.height * .4 : d >= r ? d : n.y + n.radius + 40, r, e.height - i - r - t.height), p = n.x < u || n.x > u + t.width || n.y < f || n.y > f + t.height, m;
	if (n.tail && p && n.x >= 0 && n.x <= e.width && n.y >= 0 && n.y <= e.height - i) {
		let r = n.x - u, i = n.y - f, a = Math.min(Math.max(4, e.width * (7.5 / 1672)), t.width / 8, t.height / 8), o = yO(r, a * 2, t.width - a * 2), s = yO(i, a * 2, t.height - a * 2), c = r < 0 || r > t.width, l = r < 0 ? .5 : r > t.width ? t.width - .5 : o, d = c ? s : i < 0 ? .5 : t.height - .5, p = Math.hypot(r - l, i - d), h = Math.min(Math.max(0, p - n.radius), Math.max(7, e.width * (12 / 1672)));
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
function xO(e, t, n, r) {
	let i = /* @__PURE__ */ Xt(null), a = 0;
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
			...bO({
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
	return Hn(t, (e) => {
		cancelAnimationFrame(a), i.value = null, e && Cn(() => {
			t.value && s();
		});
	}, { immediate: !0 }), Or(() => cancelAnimationFrame(a)), i;
}
//#endregion
//#region ../../apps/studio/app/utils/typewriter.ts
function SO(e, t) {
	let n = [], r = t > 0 ? 1e3 / t : 0, i = 0;
	for (let t of hS(e)) if (t.kind === "pause") r > 0 && (i += t.ms);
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
function CO(e, t) {
	let n = 0, r = e.length;
	for (; n < r;) {
		let i = n + r >> 1;
		(e[i]?.at ?? 0) <= t ? n = i + 1 : r = i;
	}
	return n;
}
function wO(e, t) {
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
var TO = [
	"part",
	"data-gradient-border",
	"data-mode",
	"data-bubble-entrance",
	"data-box-entrance",
	"data-position",
	"data-align",
	"data-horizontal-align",
	"aria-label"
], EO = ["viewBox"], DO = ["d"], OO = [
	"part",
	"data-inline",
	"data-corners",
	"data-badge"
], kO = ["part"], AO = ["part", "data-fade"], jO = {
	class: "whitespace-pre-wrap",
	"aria-live": "polite"
}, MO = {
	key: 0,
	class: "invisible"
}, NO = {
	key: 2,
	class: "vn-continue-arrow",
	"aria-hidden": "true"
}, PO = /* @__PURE__ */ lr({
	inheritAttrs: !1,
	__name: "Dialog",
	props: {
		view: { type: Object },
		cps: {
			default: 24,
			type: Number
		},
		bubbleX: {
			default: sO.left,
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
		let r = e, i = n, { t: a } = Ux(), o = qr();
		function s(e) {
			return o["data-dialog-playback"] === "automatic" ? `${e} ${e.replace("dialog", "dialog-automatic")}` : e;
		}
		let c = V(() => r.view.kind === "line" ? iv(r.view.presentation, r.settings?.presentation) : av(r.view.presentation, r.settings?.presentation)), l = V(() => r.view.kind === "line" && c.value.mode === "bubble"), u = V(() => r.view.kind === "line" ? iv(r.view.presentation, r.settings?.presentation).enter : "portrait-short"), d = dr("panel"), f = xO(d, l, V(() => r.view.kind === "line" ? r.view.speaker : void 0), V(() => r.bubbleX)), p = V(() => l.value ? {
			left: `${f.value?.x ?? 0}px`,
			top: `${f.value?.y ?? 0}px`,
			visibility: f.value ? "visible" : "hidden"
		} : {}), m = V(() => r.view.kind === "narration" ? av(r.view.presentation, r.settings?.presentation) : null), h = V(() => r.view.kind === "line" && c.value.mode === "face-box" ? r.face : void 0);
		Hn(() => r.view.stepId, () => {
			d.value && d.value.querySelector(".vn-dialog-content")?.scrollTo(0, 0);
		});
		let g = V(() => Cy(r.settings)), _ = V(() => xy(r.view.kind, r.settings)), v = V(() => [void 0, "warm"].includes(r.settings?.styles?.[r.view.kind]?.border)), y = V(() => {
			let e = m.value;
			return e && (e.mode === "long" || e.align === "center") ? e.align : "left";
		}), b = V(() => ({
			color: _.value.text,
			"--vn-panel-background": _.value.background,
			"--vn-panel-border": _.value.border,
			"--vn-text-align": y.value,
			"--vn-story-font": r.settings?.textStyle === "default" ? "var(--font-story-sans)" : "var(--font-serif)",
			..._.value.box ? {
				backgroundColor: _.value.background,
				borderColor: v.value ? "transparent" : _.value.border
			} : {}
		})), x = V(() => {
			if (r.view.kind !== "line") return {};
			let e = r.view.speakerBadge === "filled" && g.value.box, t = r.view.speakerColor ?? (e ? "#9c8768" : "#EEC68B");
			return {
				color: e ? cO(t) : t,
				backgroundColor: g.value.box ? e ? t : g.value.background : "transparent",
				borderColor: e ? t : g.value.border || t
			};
		}), S = {
			shake: "vn-text-shake",
			wave: "vn-text-wave",
			whisper: "vn-text-whisper",
			loud: "vn-text-loud",
			b: "font-bold",
			i: "italic"
		}, C = window.matchMedia("(prefers-reduced-motion: reduce)").matches, w = V(() => SO(r.view.text, C ? 0 : r.cps)), T = /* @__PURE__ */ N(r.cps <= 0 ? w.value.chars.length : 0), E = V(() => l.value ? null : r.view.kind === "line" ? {
			kind: "line",
			position: c.value.position
		} : _.value.box ? {
			kind: "narration",
			position: c.value.position
		} : null), D = V(() => !!E.value && r.cps > 0 && !C), O = /* @__PURE__ */ N((l.value || E.value) && r.cps > 0 && !C ? "waiting" : "ready"), ee = V(() => l.value && r.cps > 0 && !C), te = V(() => O.value === "waiting" || O.value === "entering"), ne = V(() => !te.value && T.value >= w.value.chars.length), re = null, k = !1, ie = !1, ae = /* @__PURE__ */ N(!1), A = null, oe = !1, se = null, ce = 0;
		function ue() {
			return !!d.value?.parentElement?.querySelector("[data-stage-portrait][data-present='true'][class*='-enter-active']");
		}
		function de(e) {
			if (!e) return !1;
			let t = d.value?.parentElement?.querySelector(`[data-stage-portrait="${CSS.escape(e)}"][data-present='true']`);
			return !!t && !/-enter-active/.test(t.className);
		}
		function fe() {
			let e = r.view.kind === "line" ? r.view.speaker : void 0;
			return !!e && !!d.value?.parentElement?.querySelector(`[data-stage-portrait="${CSS.escape(e)}"][data-hopping='true']`);
		}
		let pe = 0, me = null, he = !1;
		function ge(e) {
			if (ee.value && !k && fe() && (k = !0, ie = !1, ae.value = !1, O.value = "waiting", T.value = 0, me = null), ee.value && k && fe()) {
				me = null, pe = requestAnimationFrame(ge);
				return;
			}
			if (!l.value && r.cps > 0 && !C && fe()) {
				he = !0, me = null, T.value = 0, pe = requestAnimationFrame(ge);
				return;
			}
			if ((k || ie) && (!f.value || f.value.portraitPending) || oe && ce++ < 1) {
				pe = requestAnimationFrame(ge);
				return;
			}
			me ??= e;
			let t = e - me;
			oe && se === null && (se = ue() ? hO(u.value).boxWait : 0);
			let n = k ? 600 : ie ? 200 : he ? 300 : oe ? vO(se ?? 0) : 0;
			O.value = k ? dO(t) : ie ? lO(t) : oe ? _O(t, se ?? 0) : "ready", T.value = t < n ? 0 : CO(w.value.chars, t - n), ne.value || (pe = requestAnimationFrame(ge));
		}
		function _e() {
			cancelAnimationFrame(pe);
			let e = {
				bubble: l.value,
				speaker: r.view.kind === "line" ? r.view.speaker : void 0
			}, t = de(e.speaker);
			k = ee.value && fO(re, e, t), ie = ee.value && !k && uO(re, e), ae.value = ie, re = e, oe = D.value && gO(A, E.value), A = E.value, se = null, ce = 0, he = !1, C || r.cps <= 0 ? (O.value = "ready", T.value = w.value.chars.length) : (T.value = 0, O.value = k || ie || oe ? "waiting" : "ready", me = null, pe = requestAnimationFrame(ge));
		}
		Hn(() => [
			r.view.stepId,
			r.view.text,
			l.value,
			r.cps
		], _e), Tr(_e), Hn(() => ne.value && r.view.stepId, (e) => {
			e && i("finished");
		}, { immediate: !0 }), Or(() => cancelAnimationFrame(pe));
		let ve = V(() => {
			let e = 0;
			return wO(w.value.chars, w.value.chars.length).map((t) => {
				let n = t.tags.map((e) => S[e]).filter((e) => !!e), r = t.tags.some((e) => e === "wave" || e === "shake"), i = Array.from(t.text), a = e;
				e += i.length;
				let o = Math.max(0, Math.min(i.length, T.value - a));
				return {
					classes: n,
					seen: i.slice(0, o).join(""),
					hidden: i.slice(o).join(""),
					chars: r ? i.map((e, t) => ({
						ch: e,
						n: a + t,
						hidden: a + t >= T.value
					})) : null
				};
			});
		});
		function ye() {
			r.allowAdvance && (ne.value ? i("advance") : (cancelAnimationFrame(pe), O.value = "skipped", T.value = w.value.chars.length));
		}
		return t({ activate: ye }), (t, n) => {
			let r = aO, i = rO, o = xD;
			return F(), I(oa, null, [P(m) && !P(_).box ? (F(), L(r, {
				key: 0,
				position: P(m).position,
				mode: P(m).mode,
				"horizontal-align": P(m).horizontalAlign,
				style: le(t.$attrs.style)
			}, null, 8, [
				"position",
				"mode",
				"horizontal-align",
				"style"
			])) : B("", !0), R("div", Da({
				ref_key: "panel",
				ref: d
			}, t.$attrs, {
				class: ["vn-dialog vn-story-panel select-none", [
					`vn-story-panel--${e.view.kind}`,
					{
						"vn-story-panel--framed": P(_).box,
						"vn-story-panel--face": !!P(h)
					},
					`vn-story-panel--${P(_).corners}`
				]],
				part: s("dialog"),
				"data-gradient-border": P(_).box && P(v),
				"data-mode": P(c).mode,
				"data-bubble-entrance": P(ee) ? P(O) : void 0,
				"data-box-entrance": P(D) ? P(O) : void 0,
				"data-position": P(c).position,
				"data-align": P(y),
				"data-horizontal-align": P(m)?.horizontalAlign,
				style: [
					P(b),
					P(p),
					{
						"--vn-bubble-enter-duration": `${P(ae) ? P(160) : P(300)}ms`,
						"--vn-box-enter-duration": `${P(260)}ms`
					}
				],
				role: "region",
				"aria-label": P(a)("player.dialog"),
				onClick: vs(ye, ["stop"])
			}), [
				P(l) && P(f)?.tail && P(_).box ? (F(), I("svg", {
					key: 0,
					class: "vn-bubble-tail",
					viewBox: `0 0 ${P(f).width} ${P(f).height}`,
					"aria-hidden": "true",
					width: "100%",
					height: "100%"
				}, [R("path", { d: P(f).tail }, null, 8, DO)], 8, EO)) : B("", !0),
				e.view.kind === "line" ? (F(), I("div", {
					key: 1,
					class: j(["vn-speaker-badge", { "vn-speaker-badge--plain": !P(g).box }]),
					part: s("dialog-name"),
					"data-inline": P(l),
					"data-corners": P(g).corners,
					"data-badge": e.view.speakerBadge ?? "outlined",
					style: le(P(l) ? { color: e.view.kind === "line" ? e.view.speakerColor : void 0 } : P(x))
				}, [Br(t.$slots, "speaker", {}, () => [Ca(M(e.view.speakerName), 1)])], 14, OO)) : B("", !0),
				R("div", { class: j(["vn-dialog-content", { "vn-dialog-content--right": P(h)?.side === "right" }]) }, [P(h) ? (F(), I("div", {
					key: 0,
					class: "vn-dialog-face",
					part: s("dialog-face")
				}, [P(h).url ? (F(), L(i, {
					key: 0,
					url: ("sizedUrl" in t ? t.sizedUrl : P(eC))(P(h).url, P(Ry).dialogPortrait) ?? P(h).url,
					label: P(h).label,
					crop: P(h).crop
				}, null, 8, [
					"url",
					"label",
					"crop"
				])) : (F(), L(o, {
					key: 1,
					label: P(h).label,
					kind: "image"
				}, null, 8, ["label"]))], 8, kO)) : B("", !0), (F(), I("div", {
					key: e.view.stepId,
					class: "vn-story-text",
					part: s("dialog-text"),
					"data-fade": e.cps > 0
				}, [Br(t.$slots, "text", {}, () => [R("p", jO, [(F(!0), I(oa, null, zr(P(ve), (e, t) => (F(), I(oa, { key: t }, [e.chars ? (F(!0), I(oa, { key: 0 }, zr(e.chars, (t) => (F(), I("span", {
					key: t.n,
					class: j([
						e.classes,
						"whitespace-pre",
						t.hidden ? "invisible" : ""
					]),
					style: le({ "--vn-char": String(t.n) })
				}, M(t.ch), 7))), 128)) : (F(), I("span", {
					key: 1,
					class: j(e.classes)
				}, [Ca(M(e.seen), 1), e.hidden ? (F(), I("span", MO, M(e.hidden), 1)) : B("", !0)], 2))], 64))), 128))])])], 8, AO))], 2),
				P(ne) && !e.hideContinue && !e.view.playback?.autoplay ? (F(), I("span", NO, "▼")) : B("", !0)
			], 16, TO)], 64);
		};
	}
});
//#endregion
//#region ../../apps/studio/app/constants/sceneCard.ts
function FO(e, t = 500, n = 500) {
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
var IO = {
	key: 0,
	class: "vn-scene-corner-label"
}, LO = {
	key: 1,
	class: "vn-scene-corner-title"
}, RO = {
	key: 2,
	class: "vn-scene-corner-subtitle"
}, zO = ["data-shown", "data-instant"], BO = { class: "vn-scene-opening-copy" }, VO = {
	key: 0,
	class: "vn-scene-opening-label"
}, HO = { class: "vn-scene-opening-title" }, UO = {
	key: 1,
	class: "vn-scene-opening-subtitle"
}, WO = /* @__PURE__ */ lr({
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
		let { t: n } = Ux(), r = t, i = e, a = V(() => {
			let e = i.veil;
			if (e?.affects.includes("picture")) return {
				opacity: 1 - e.opacity,
				transition: e.ms > 0 ? `opacity ${e.ms}ms linear` : "none"
			};
		}), o = window.matchMedia("(prefers-reduced-motion: reduce)").matches, s = V(() => !!i.static || o), c = /* @__PURE__ */ N(s.value), l = /* @__PURE__ */ N(i.card?.durationMs), u = V(() => FO(l.value, i.fadeInMs, i.fadeOutMs)), d, f = 0;
		function p() {
			clearTimeout(d), cancelAnimationFrame(f);
		}
		Hn(() => i.card, (e) => {
			p(), e && (l.value = e.durationMs, e.corner || s.value ? c.value = !0 : (c.value = !1, e.durationMs !== 0 && (f = requestAnimationFrame(() => {
				f = requestAnimationFrame(() => c.value = !0);
			}), e.durationMs !== void 0 && i.autoplay !== !1 && (d = setTimeout(() => c.value = !1, u.value.exitAt)))));
		}, { immediate: !0 }), Hn(() => i.autoplay, (e) => {
			clearTimeout(d), !(!i.card || i.card.corner || s.value) && (c.value = !0, e !== !1 && i.card.durationMs !== void 0 && (d = setTimeout(() => c.value = !1, u.value.exitAt)));
		}), Or(p);
		let m = V(() => ({
			"--vn-scene-enter": `${s.value ? 0 : u.value.enter}ms`,
			"--vn-scene-shade-delay": `${s.value ? 0 : u.value.shadeDelay}ms`,
			"--vn-scene-text-delay": `${s.value ? 0 : u.value.textDelay}ms`,
			"--vn-scene-text-enter": `${s.value ? 0 : u.value.enter}ms`,
			"--vn-scene-exit": `${s.value ? 0 : u.value.exit}ms`
		}));
		return (t, i) => (F(), I(oa, null, [R("div", {
			class: "pointer-events-none absolute inset-0 z-[36]",
			style: le(P(a))
		}, [z(uo, {
			name: P(s) ? "" : "vn-scene-corner",
			duration: P(s) ? 0 : {
				enter: P(700),
				leave: 300
			},
			appear: !P(s)
		}, {
			default: Fn(() => [e.card?.corner ? (F(), I("div", {
				key: `corner-${e.card.number}-${e.card.title}`,
				"data-testid": "scene-corner",
				class: "vn-scene-corner"
			}, [
				e.card.number ? (F(), I("p", IO, M(P(n)("player.sceneNumber", { n: String(e.card.number).padStart(2, "0") })), 1)) : B("", !0),
				e.card.title ? (F(), I("p", LO, M(e.card.title), 1)) : B("", !0),
				e.card.subtitle ? (F(), I("p", RO, M(e.card.subtitle), 1)) : B("", !0)
			])) : B("", !0)]),
			_: 1
		}, 8, [
			"name",
			"duration",
			"appear"
		])], 4), z(uo, {
			name: P(s) ? "" : "vn-scene-opening",
			duration: P(s) ? 0 : {
				enter: P(u).enter + P(u).shadeDelay,
				leave: P(c) ? P(u).exit : 0
			},
			appear: !P(s),
			onAfterLeave: i[0] ||= (e) => r("afterLeave")
		}, {
			default: Fn(() => [e.card && !e.card.corner ? (F(), I("div", {
				key: `opening-${e.card.number}-${e.card.title}`,
				class: "vn-scene-opening",
				"data-shown": P(c),
				"data-instant": P(s),
				style: le(P(m))
			}, [
				i[1] ||= R("div", { class: "vn-scene-opening-blur" }, null, -1),
				i[2] ||= R("div", { class: "vn-scene-opening-shade" }, null, -1),
				R("div", BO, [
					e.card.number ? (F(), I("p", VO, M(P(n)("player.sceneNumber", { n: String(e.card.number).padStart(2, "0") })), 1)) : B("", !0),
					R("h2", HO, M(e.card.title), 1),
					e.card.subtitle || e.card.location || e.card.time ? (F(), I("p", UO, M(e.card.subtitle || [e.card.location, e.card.time].filter(Boolean).join(" · ")), 1)) : B("", !0)
				])
			], 12, zO)) : B("", !0)]),
			_: 1
		}, 8, [
			"name",
			"duration",
			"appear"
		])], 64));
	}
}), GO = ["title"], KO = /* @__PURE__ */ lr({
	__name: "UTooltip",
	props: { text: { type: String } },
	setup(e) {
		return (t, n) => (F(), I("span", { title: e.text }, [Br(t.$slots, "default")], 8, GO));
	}
}), qO = /* @__PURE__ */ new Map();
function JO(e, t) {
	return qO.has(e) || qO.set(e, /* @__PURE__ */ N(t())), qO.get(e);
}
function YO() {
	return { query: {} };
}
//#endregion
//#region ../../apps/studio/app/composables/useStageLayout.ts
function XO() {
	let e = YO();
	return JO("stage-layout", () => e.query.stageLayout === "classic" ? "classic" : "corners");
}
//#endregion
//#region ../../apps/studio/app/components/player/StageInformation.vue?vue&type=script&setup=true&lang.ts
var ZO = ["title"], QO = ["aria-label", "aria-expanded"], $O = [
	"aria-label",
	"aria-valuenow",
	"aria-valuetext"
], ek = ["data-complete"], tk = {
	key: 0,
	class: "vn-stage-progress-details"
}, nk = ["data-ready", "aria-hidden"], rk = { class: "vn-stage-continue-full" }, ik = { class: "vn-stage-continue-compact" }, ak = /* @__PURE__ */ lr({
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
		let t = e, n = XO(), r = V(() => t.lang);
		Ln(Vx, r);
		let { t: i } = Ux(r), a = V(() => {
			let e = dC(t.bundle, t.lang), n = hC(t.bundle.story.meta.episode);
			return n ? `${i("player.episode", { n })} – ${e}` : e;
		}), o = V(() => mC(t.bundle, t.lang, t.stepId, { showBeforeTitle: !!t.preview })), s = V(() => i(t.progress.approximate ? "player.progressEstimate" : "player.progressExact", {
			current: t.progress.current,
			total: t.progress.total
		})), c = /* @__PURE__ */ N(!1);
		Tr(() => {
			c.value = window.matchMedia("(pointer: coarse)").matches;
		});
		let l = /* @__PURE__ */ N(!1);
		return Hn(() => t.stepId, () => {
			l.value = !1;
		}), (t, r) => {
			let u = KO, d = WO;
			return F(), I(oa, null, [
				e.continueOnly ? B("", !0) : (F(), I("div", {
					key: 0,
					class: "vn-stage-heading",
					title: P(a)
				}, M(P(a)), 9, ZO)),
				e.continueOnly ? B("", !0) : (F(), L(u, {
					key: 1,
					text: P(s),
					content: {
						side: P(n) === "corners" ? "top" : "bottom",
						align: "end"
					},
					ui: { text: "font-sans" }
				}, {
					default: Fn(() => [R("button", {
						class: "vn-stage-progress",
						type: "button",
						"aria-label": P(s),
						"aria-expanded": P(l),
						onMousedown: r[0] ||= (...e) => ("keepPlayerStageFocus" in t ? t.keepPlayerStageFocus : P(EC)) && ("keepPlayerStageFocus" in t ? t.keepPlayerStageFocus : P(EC))(...e),
						onClick: r[1] ||= vs((e) => l.value = !P(l), ["stop"]),
						onKeydown: r[2] ||= vs(() => {}, ["stop"]),
						onBlur: r[3] ||= (e) => l.value = !1
					}, [R("span", {
						role: "progressbar",
						"aria-label": P(i)("player.progress"),
						"aria-valuemin": 0,
						"aria-valuemax": 100,
						"aria-valuenow": Math.round(e.progress.ratio * 100),
						"aria-valuetext": P(s),
						class: "vn-stage-progress-track"
					}, [R("span", {
						"data-complete": e.progress.ratio >= 1,
						style: le({ width: `${e.progress.ratio * 100}%` })
					}, null, 12, ek)], 8, $O), P(l) ? (F(), I("span", tk, M(P(s)), 1)) : B("", !0)], 40, QO)]),
					_: 1
				}, 8, ["text", "content"])),
				e.continueOnly ? B("", !0) : (F(), L(d, {
					key: 2,
					card: e.openingCard ? null : P(o),
					static: e.preview,
					veil: e.veil ?? null
				}, null, 8, [
					"card",
					"static",
					"veil"
				])),
				R("div", {
					class: "vn-stage-continue",
					"data-ready": !!e.ready && !e.preview,
					"aria-hidden": !e.ready || e.preview,
					role: "status"
				}, [R("span", rk, M(P(i)(P(c) ? "player.advanceTouch" : "player.advanceDesktop")), 1), R("span", ik, M(P(i)("player.continue")), 1)], 8, nk)
			], 64);
		};
	}
}), ok = /* @__PURE__ */ lr({
	__name: "Veil",
	props: { veil: { type: [Object, null] } },
	setup(e) {
		return (t, n) => e.veil && e.veil.affects.includes("picture") ? (F(), I("div", {
			key: 0,
			class: "pointer-events-none absolute inset-0 z-[15]",
			"aria-hidden": "true",
			style: le({
				backgroundColor: e.veil.color,
				opacity: e.veil.opacity,
				transition: e.veil.ms > 0 ? `opacity ${e.veil.ms}ms linear` : "none"
			})
		}, null, 4)) : B("", !0);
	}
}), sk = {
	shake: 160,
	glitch: 350
};
function ck(e) {
	let t = e.filter((e) => kD[e.name].target === "world");
	if (!t.length) return;
	let n = {}, r = [];
	for (let e of t) {
		let t = kD[e.name].motion, i = sk[e.name];
		if (i !== void 0) {
			let n = i / e.speed, a = Math.max(1, Math.round(e.durationMs / n));
			r.push(`${t} ${n.toFixed(1)}ms linear ${a}`);
		} else r.push(`${t} ${e.durationMs}ms ease-in-out 1`);
		n[`--vn-i-${e.name}`] = String(e.intensity), n[`--vn-size-${e.name}`] = String(e.size);
	}
	return n.animation = r.join(", "), n;
}
function lk(e) {
	return {
		"--vn-ms": `${e.durationMs}ms`,
		"--vn-i": String(e.intensity),
		"--vn-speed": String(e.speed),
		"--vn-size": String(e.size)
	};
}
//#endregion
//#region ../../apps/studio/app/components/player/Effects.vue?vue&type=script&setup=true&lang.ts
var uk = {
	class: "pointer-events-none absolute inset-0 z-10",
	"aria-hidden": "true"
}, dk = /* @__PURE__ */ lr({
	__name: "Effects",
	props: { effects: { type: Array } },
	setup(e) {
		let t = (e) => e.filter((e) => kD[e.name].target === "overlay");
		return (n, r) => (F(), I("div", uk, [(F(!0), I(oa, null, zr(t(e.effects), (e) => (F(), I("div", {
			key: e.id,
			class: j(["vn-fx", P(kD)[e.name].motion]),
			style: le(("overlayVars" in n ? n.overlayVars : P(lk))(e))
		}, null, 6))), 128))]));
	}
}), fk = ["src", "alt"], pk = /* @__PURE__ */ lr({
	__name: "PortraitArt",
	props: {
		url: { type: String },
		label: { type: String },
		flip: { type: Boolean },
		head: { type: [Object, null] },
		change: { type: null }
	},
	setup(e) {
		let t = e, n = /* @__PURE__ */ Xt({
			url: t.url,
			label: t.label,
			flip: t.flip,
			head: t.head,
			change: t.change
		}), r = V(() => n.value.change === "cut" ? "vn-expr-cut" : n.value.change === "in-out" ? "vn-expr-inout" : "vn-expr"), i = /* @__PURE__ */ N(!1), a = /* @__PURE__ */ N(!1), o = dr("root");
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
		return Hn(() => [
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
			l.src = eC(e, Ry.stagePortrait) ?? e;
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
		}), (e, t) => (F(), L(us, {
			ref_key: "root",
			ref: o,
			name: P(r),
			tag: "div",
			class: "grid h-full grid-rows-[100%]",
			duration: P(n).change === "in-out" ? 250 : void 0,
			style: le(P(s))
		}, {
			default: Fn(() => [P(n).head ? (F(), I("span", {
				key: "bubble-head",
				"data-bubble-head": "",
				"aria-hidden": "true",
				class: "pointer-events-none invisible absolute aspect-square -translate-x-1/2 -translate-y-1/2",
				style: le(P(n).head)
			}, null, 4)) : B("", !0), (F(), I("img", {
				key: P(n).url,
				src: ("sizedUrl" in e ? e.sizedUrl : P(eC))(P(n).url, P(Ry).stagePortrait),
				alt: P(n).label,
				draggable: "false",
				class: "col-start-1 row-start-1 h-full w-auto max-w-none justify-self-center select-none",
				style: le(P(n).flip ? { transform: "scaleX(-1)" } : void 0)
			}, null, 12, fk))]),
			_: 1
		}, 8, [
			"name",
			"duration",
			"style"
		]));
	}
}), mk = (e, t) => !e || !t || e.kind !== t.kind ? !1 : "id" in e && "id" in t ? e.id === t.id : !0, hk = ["onClick"], gk = [
	"data-stage-portrait",
	"data-present",
	"data-hopping",
	"onPointerdown",
	"onPointermove",
	"onPointerup",
	"onClick"
], _k = [
	"data-head-dragging",
	"onPointerdown",
	"onPointermove",
	"onClick"
], vk = [
	"title",
	"onPointerdown",
	"onPointermove"
], yk = ["title"], bk = [
	"title",
	"onPointerdown",
	"onPointermove",
	"onPointerup",
	"onDblclick"
], xk = ["onClick"], Sk = .14, Ck = 3, wk = .3, Tk = 400, Ek = /* @__PURE__ */ lr({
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
		"head",
		"headPick"
	],
	setup(e, { emit: t }) {
		let n = e, { t: r } = Ux(), i = t, a = KE({
			base: "",
			variants: {
				selectable: { true: "cursor-pointer hover:outline-2 hover:outline-primary/60" },
				selected: { true: "outline-3 outline-primary hover:outline-primary" }
			}
		}), o = (e) => !!n.selectable && (!n.portraitsOnly || e.kind === "portrait"), s = (e) => o(e) ? a({
			selectable: !0,
			selected: mk(n.selected ?? null, e)
		}) : "";
		function c(e, t) {
			o(e) && (t.stopPropagation(), i("pick", e));
		}
		let l = KE({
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
		}), u = (e) => e ? n.bundle.assets.assets[e]?.url : void 0, d = (e) => n.bundle.characters.find((t) => t.id === e), f = V(() => h_(n.bundle.story.settings?.portraits)), p = V(() => ({
			on: !!n.speaker && !!n.stage.portraits[n.speaker] && Object.keys(n.stage.portraits).length > 1,
			emphasis: p_(n.bundle.story.settings?.portraits)
		}));
		function m(e) {
			let { on: t, emphasis: r } = p.value;
			if (!t) return null;
			let i = r.dim, a = n.toneDown === !1 ? "off" : n.toneDown === !0 && i === "off" ? "subtle" : i;
			return a !== "off" || r.shrink ? {
				brightness: y_(a, d(e)?.dimExtra).brightness,
				scale: r.shrink ? .96 : 1
			} : null;
		}
		let h = (e, t) => (e.brightness ?? 1) * t, g = V(() => {
			let e = n.stage.backdrop;
			return {
				filter: [e?.brightness === void 0 ? "" : `brightness(${e.brightness})`, e?.blur ? `blur(${e.blur * Ck}cqw)` : ""].filter(Boolean).join(" ") || "none",
				transform: e?.blur ? `scale(${1 + e.blur * Ck * .025})` : "none"
			};
		}), _ = /* @__PURE__ */ Lt({}), v = /* @__PURE__ */ Lt({}), y = {}, b = /* @__PURE__ */ Lt({}), x = {};
		function S(e) {
			for (let t of x[e] ?? []) clearTimeout(t);
			x[e] = [], Reflect.deleteProperty(_, e), v[e] = void 0;
		}
		function C(e, t) {
			S(e);
			let n = O.value?.querySelector(`[data-stage-portrait="${CSS.escape(e)}"]`);
			b[e] = n?.style.filter || "none", _[e] = t, v[e] = "out";
			let r = (t, n) => (x[e] ??= []).push(setTimeout(n, t));
			r(Tk, () => {
				Reflect.deleteProperty(_, e), v[e] = "jump";
			}), r(650, () => v[e] = "in"), r(1050, () => S(e));
		}
		Or(() => Object.keys(x).forEach(S));
		function w(e) {
			let t = e;
			t.style.filter = getComputedStyle(t).filter;
		}
		let T = V(() => {
			let e = Object.entries(n.stage.portraits), t = /* @__PURE__ */ new Map();
			for (let [n, r] of e) {
				if (r.pos) continue;
				let e = r.slot ?? "center";
				t.set(e, [...t.get(e) ?? [], n]);
			}
			return e.map(([e, r], i) => {
				let a = d(e), o = r.expr ?? a?.defaultExpression, s = Xv(a, o), c = Zv(a, o), l = r.pos ? [e] : t.get(r.slot ?? "center") ?? [e], f = (l.indexOf(e) - (l.length - 1) / 2) * Sk, p = D.value?.who === e ? D.value : null, g = (r.pos ? r.pos.x : sO[r.slot ?? "center"]) + f, y = p?.mode === "move" ? p.x : _[e] ?? g, x = n.speaker === e, S = x ? null : m(e), C = (p?.mode === "resize" ? p.scale : r.pos?.scale ?? 1) * (c?.scale ?? 1) * (S?.scale ?? 1), w = p?.mode === "move" && p.y !== void 0 ? p.y : r.pos?.y, T = w === void 0 ? 0 : (1 - w) * 100, E = u(s), O = E ? ey(a, o) : void 0, ee = [
					c?.flip === !0,
					$v(Qv(a, o), y),
					r.flip === !0
				].filter(Boolean).length % 2 == 1;
				return {
					who: e,
					x: y,
					homeX: g,
					hop: v[e],
					headRaw: O ?? null,
					head: O ? {
						left: `${(ee ? 1 - O.x : O.x) * 100}%`,
						top: `${O.y * 100}%`,
						height: `${O.size * 100}%`
					} : null,
					fitScale: c?.scale ?? 1,
					current: r,
					label: `${e}${o ? ` (${o})` : ""}`,
					url: E,
					flip: ee,
					style: {
						left: `${y * 100}%`,
						...v[e] ? { opacity: +(v[e] === "in") } : {},
						bottom: `${T + (c?.lift ?? 0) * 100}%`,
						height: `${oO * 100 * C}%`,
						zIndex: r.layer === "back" ? 1 + i : r.layer === "front" ? 50 + i : x ? 30 : 10 + i,
						"--vn-slide": g < .5 ? "-40%" : "40%",
						...v[e] === "out" ? { filter: b[e] ?? "none" } : h(r, S?.brightness ?? 1) === 1 ? {} : { filter: `brightness(${h(r, S?.brightness ?? 1)})` },
						...E ? {} : { aspectRatio: "3 / 5" }
					}
				};
			});
		}), E = V(() => n.animation ?? f.value.animation), D = /* @__PURE__ */ N(null);
		Hn(() => T.value.map((e) => [e.who, e.homeX]), (e) => {
			let t = /* @__PURE__ */ new Set();
			for (let [r, i] of e) {
				t.add(r);
				let e = y[r];
				y[r] = i, e !== void 0 && E.value !== "cut" && !n.selectable && D.value?.who !== r && Math.abs(i - e) >= wk && C(r, e);
			}
			for (let e of Object.keys(y)) t.has(e) || Reflect.deleteProperty(y, e);
		}, { flush: "pre" });
		let O = dr("root"), ee = !1, te = (e, t, n) => Math.min(n, Math.max(t, e)), ne = (e, t = 3) => Math.round(e * 10 ** t) / 10 ** t, re = (e) => mk(n.selected ?? null, {
			kind: "portrait",
			id: e
		}), k = (e) => !!n.movable && !!n.selectable && re(e);
		function ie(e) {
			let t = O.value?.getBoundingClientRect();
			return !t || t.width === 0 ? null : {
				x: (e.clientX - t.left) / t.width,
				y: (e.clientY - t.top) / t.height,
				w: t.width,
				h: t.height
			};
		}
		function ae(e) {
			return w_.reduce((t, n) => Math.abs(sO[n] - e) < Math.abs(sO[t] - e) ? n : t);
		}
		function A(e, t) {
			if (!k(e.who) || t.button !== 0) return;
			let n = ie(t);
			n && (t.currentTarget.setPointerCapture(t.pointerId), D.value = {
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
		function oe(e, t) {
			k(e.who) && t.button === 0 && (t.stopPropagation(), t.currentTarget.setPointerCapture(t.pointerId), D.value = {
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
		function se(e, t) {
			let n = D.value;
			if (!n || n.who !== e.who) return;
			let r = ie(t);
			if (r && !(!n.moved && Math.hypot(t.clientX - n.startX, t.clientY - n.startY) < 4)) {
				if (n.moved = !0, n.mode === "resize") {
					let t = e.current.pos ? e.current.pos.y : 1, i = te(t - r.y, .12, 1.4);
					n.scale = te(ne(i / oO / e.fitScale, 2), .3, 3);
				} else n.free = t.shiftKey, n.x = te(r.x - n.grab, 0, 1), n.y = n.free ? te(ne(r.y - n.grabY), .5, 1) : void 0;
			}
		}
		function ce(e) {
			let t = D.value;
			if (D.value = null, t && t.who === e.who && t.moved) {
				if (ee = !0, t.mode === "resize") {
					let n = e.current.pos ?? {
						x: ne(sO[e.current.slot ?? "center"]),
						y: 1
					};
					i("place", e.who, { pos: {
						x: n.x,
						y: n.y,
						scale: t.scale
					} });
				} else t.free ? i("place", e.who, { pos: {
					x: ne(t.x),
					y: t.y ?? 1,
					...e.current.pos?.scale === void 0 ? {} : { scale: e.current.pos.scale }
				} }) : i("place", e.who, { slot: ae(t.x) });
			}
		}
		let ue = [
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
		], de = /* @__PURE__ */ N(null);
		function fe(e, t, r) {
			if (!n.headEditable) {
				r.stopPropagation();
				return;
			}
			if (r.button !== 0) return;
			let i = r.currentTarget.closest("[data-head-guide]"), a = i?.closest("[data-stage-portrait]");
			if (!i || !a) return;
			r.stopPropagation(), r.preventDefault(), r.currentTarget.setPointerCapture(r.pointerId);
			let o = a.getBoundingClientRect(), s = i.getBoundingClientRect(), c = s.left + s.width / 2, l = s.top + s.height / 2;
			de.value = {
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
		function pe(e, t) {
			let n = de.value;
			if (!n || n.who !== e.who || !e.head) return;
			let r = n.host.getBoundingClientRect();
			if (!r.width || !r.height) return;
			let a = e.headRaw;
			if (!a) return;
			if (n.mode === "move") {
				let o = (t.clientX - r.left) / r.width - n.grabX, s = (t.clientY - r.top) / r.height - n.grabY;
				i("head", e.who, {
					x: ne(te(n.flip ? 1 - o : o, 0, 1), 3),
					y: ne(te(s, 0, 1), 3),
					size: a.size
				});
				return;
			}
			let o = Math.hypot(t.clientX - n.centerX, t.clientY - n.centerY);
			n.startReach <= 0 || i("head", e.who, {
				x: a.x,
				y: a.y,
				size: ne(te(n.startSize * (o / n.startReach), .02, .6), 3)
			});
		}
		function me(e) {
			let t = e.current.pos;
			t?.scale !== void 0 && i("place", e.who, { pos: {
				x: t.x,
				y: t.y
			} });
		}
		function he(e, t) {
			ee ? (ee = !1, t.stopPropagation()) : c({
				kind: "portrait",
				id: e
			}, t);
		}
		let ge = V(() => D.value?.mode === "move" && D.value.moved && !D.value.free ? w_.map((e) => ({
			pos: e,
			x: sO[e],
			near: ae(D.value.x) === e
		})) : []), _e = (e) => Object.entries(n.stage.objects).filter(([, t]) => t.layer === e).map(([e, t]) => {
			let n = t.pos ? t.pos.x : AD[t.slot ?? "center"], r = t.pos ? t.pos.y : .55;
			return {
				id: e,
				url: u(t.asset),
				label: t.asset,
				style: {
					left: `${n * 100}%`,
					top: `${r * 100}%`,
					width: `${36 * (t.pos?.scale ?? 1)}%`,
					aspectRatio: "4 / 3"
				}
			};
		}), ve = V(() => _e("back")), ye = V(() => _e("front"));
		return (t, n) => {
			let a = wD, d = pk, f = Yx;
			return F(), I("div", {
				ref_key: "root",
				ref: O,
				class: j(["absolute inset-0 overflow-hidden", e.seeThrough ? "" : "bg-black"]),
				style: le({
					"--vn-fade": `${e.fadeMs}ms`,
					"--vn-portrait-enter-delay": `${e.enterDelayMs ?? 0}ms`
				})
			}, [R("div", {
				class: "absolute inset-0 will-change-transform",
				style: le(e.worldStyle)
			}, [
				R("div", {
					class: "vn-backdrop pointer-events-none absolute inset-0",
					style: le(P(g))
				}, [z(uo, { name: e.bgStyle === "cut" || e.bgStyle === "blur" ? `vn-bg-${e.bgStyle}` : "vn-fade" }, {
					default: Fn(() => [e.stage.background && !e.seeThrough ? (F(), I("div", {
						key: e.stage.background,
						"data-stage-background": "",
						class: j(["pointer-events-auto absolute inset-0", o({ kind: "background" }) ? "cursor-pointer" : ""]),
						onClick: n[0] ||= (e) => c({ kind: "background" }, e)
					}, [z(a, {
						url: u(e.stage.background),
						label: e.stage.background,
						fit: "cover"
					}, null, 8, ["url", "label"])], 2)) : B("", !0)]),
					_: 1
				}, 8, ["name"])], 4),
				z(us, {
					name: "vn-fade",
					tag: "div",
					class: "pointer-events-none absolute inset-0"
				}, {
					default: Fn(() => [(F(!0), I(oa, null, zr(P(ve), (e) => (F(), I("div", {
						key: e.id,
						class: j(["pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2", s({
							kind: "object",
							id: e.id
						})]),
						style: le(e.style),
						onClick: (t) => c({
							kind: "object",
							id: e.id
						}, t)
					}, [z(a, {
						url: e.url,
						label: e.label
					}, null, 8, ["url", "label"])], 14, hk))), 128))]),
					_: 1
				}),
				e.seeThrough ? B("", !0) : (F(), I("div", {
					key: 0,
					class: "pointer-events-none absolute inset-0 bg-black",
					style: le({
						opacity: e.stage.dim ?? 0,
						transition: "opacity var(--vn-fade) linear"
					})
				}, null, 4)),
				e.noTint ? B("", !0) : (F(), I("div", {
					key: 1,
					class: j([P(l)({ mood: e.stage.tone ?? "day" }), "pointer-events-none"])
				}, null, 2)),
				z(us, {
					name: `vn-portrait-${P(E)}`,
					duration: {
						enter: P(E) === "cut" ? e.enterDelayMs ?? 0 : e.fadeMs + (e.enterDelayMs ?? 0),
						leave: P(E) === "cut" ? 0 : e.fadeMs
					},
					"data-enter-delayed": !!e.enterDelayMs,
					tag: "div",
					class: "pointer-events-none absolute inset-0",
					onBeforeLeave: w
				}, {
					default: Fn(() => [(F(!0), I(oa, null, zr(P(T), (t) => (F(), I("div", {
						key: t.who,
						"data-stage-portrait": t.who,
						"data-present": !!e.stage.portraits[t.who],
						"data-hopping": t.hop && t.hop !== "in" ? "true" : void 0,
						class: j(["pointer-events-auto absolute -translate-x-1/2", [
							s({
								kind: "portrait",
								id: t.who
							}),
							P(D)?.who === t.who || t.hop === "jump" || e.selectable ? "" : t.hop ? "transition-opacity ease-in-out" : "transition-[left,bottom,height,filter] duration-1000 ease-in-out",
							k(t.who) ? "cursor-grab touch-none active:cursor-grabbing" : ""
						]]),
						style: le(t.hop ? {
							...t.style,
							transitionDuration: `${Tk}ms`
						} : t.style),
						onPointerdown: (e) => A(t, e),
						onPointermove: (e) => se(t, e),
						onPointerup: (e) => ce(t),
						onPointercancel: n[7] ||= (e) => D.value = null,
						onClick: (e) => he(t.who, e)
					}, [
						t.url ? (F(), L(d, {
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
						])) : (F(), L(a, {
							key: 1,
							url: t.url,
							label: t.label,
							width: P(Ry).stagePortrait
						}, null, 8, [
							"url",
							"label",
							"width"
						])),
						t.head && e.headGuide ? (F(), I("span", {
							key: 2,
							class: j(["absolute z-20 aspect-square -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-dashed border-amber-300 shadow-[0_0_0_1px_rgb(0_0_0/0.45)] transition-opacity", [e.headGuide === "focus" ? "bg-amber-300/25 opacity-100" : "bg-amber-300/10 opacity-75", e.headEditable ? "group pointer-events-auto cursor-move touch-none" : "pointer-events-auto cursor-pointer"]]),
							style: le(t.head),
							"data-head-dragging": P(de)?.who === t.who || void 0,
							"data-head-guide": "",
							onPointerdown: (e) => fe(t, "move", e),
							onPointermove: (e) => pe(t, e),
							onPointerup: n[3] ||= (e) => de.value = null,
							onPointercancel: n[4] ||= (e) => de.value = null,
							onClick: vs((n) => !e.headEditable && i("headPick", t.who), ["stop"])
						}, [e.headEditable ? (F(), I(oa, { key: 0 }, zr(ue, (e) => R("span", {
							key: e.name,
							"data-head-handle": "",
							class: j(["absolute size-[1.6cqw] min-h-2.5 min-w-2.5 -translate-x-1/2 -translate-y-1/2 touch-none rounded-sm border border-amber-300 bg-white shadow", e.cursor]),
							style: le(e.style),
							title: P(r)("editor.portrait.headResize"),
							onPointerdown: (e) => fe(t, "size", e),
							onPointermove: (e) => pe(t, e),
							onPointerup: n[1] ||= (e) => de.value = null,
							onPointercancel: n[2] ||= (e) => de.value = null
						}, null, 46, vk)), 64)) : B("", !0)], 46, _k)) : B("", !0),
						e.selectable && e.speaker === t.who ? (F(), I("span", {
							key: 3,
							class: j(["absolute top-[2%] z-10 grid size-[2.4cqw] min-h-4 min-w-4 place-items-center rounded-full bg-primary text-white shadow ring-2 ring-white", t.x > .5 ? "right-[4%]" : "left-[4%]"]),
							title: P(r)("editor.speakerMarker", { name: t.label })
						}, [z(f, {
							name: "i-lucide-message-circle",
							class: "size-[65%]"
						})], 10, yk)) : B("", !0),
						k(t.who) ? (F(), I("span", {
							key: 4,
							"data-resize": "",
							class: "absolute top-0 left-1/2 size-[2.2cqw] min-h-3 min-w-3 -translate-x-1/2 -translate-y-1/2 cursor-ns-resize touch-none rounded-full border-2 border-white bg-primary shadow",
							title: P(r)("editor.portrait.resizeHandle"),
							onPointerdown: (e) => oe(t, e),
							onPointermove: (e) => se(t, e),
							onPointerup: (e) => ce(t),
							onPointercancel: n[5] ||= (e) => D.value = null,
							onDblclick: vs((e) => me(t), ["stop"]),
							onClick: n[6] ||= vs(() => {}, ["stop"])
						}, null, 40, bk)) : B("", !0)
					], 46, gk))), 128))]),
					_: 1
				}, 8, [
					"name",
					"duration",
					"data-enter-delayed"
				]),
				(F(!0), I(oa, null, zr(P(ge), (e) => (F(), I("div", {
					key: e.pos,
					class: j(["pointer-events-none absolute inset-y-0 z-40 w-[10%] -translate-x-1/2 border-x border-dashed transition-colors", e.near ? "border-primary bg-primary/20" : "border-white/30"]),
					style: le({ left: `${e.x * 100}%` })
				}, null, 6))), 128)),
				z(us, {
					name: "vn-fade",
					tag: "div",
					class: "pointer-events-none absolute inset-0"
				}, {
					default: Fn(() => [(F(!0), I(oa, null, zr(P(ye), (e) => (F(), I("div", {
						key: e.id,
						class: j(["pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2", s({
							kind: "object",
							id: e.id
						})]),
						style: le(e.style),
						onClick: (t) => c({
							kind: "object",
							id: e.id
						}, t)
					}, [z(a, {
						url: e.url,
						label: e.label
					}, null, 8, ["url", "label"])], 14, xk))), 128))]),
					_: 1
				})
			], 4)], 6);
		};
	}
}), Dk = {
	class: "pointer-events-none absolute inset-0",
	style: {
		"background-color": "#26262c",
		"background-image": "repeating-conic-gradient(#33333b 0% 25%, #26262c 0% 50%)",
		"background-size": "4cqw 4cqw"
	}
}, Ok = {
	key: 0,
	class: "absolute top-[3cqw] left-1/2 -translate-x-1/2 rounded-full bg-black/50 px-[2cqw] py-[0.6cqw] text-[1.8cqw] whitespace-nowrap text-white/80"
}, kk = /* @__PURE__ */ lr({
	__name: "Checkerboard",
	props: { label: { type: String } },
	setup(e) {
		return (t, n) => (F(), I("div", Dk, [e.label ? (F(), I("p", Ok, M(e.label), 1)) : B("", !0)]));
	}
});
//#endregion
//#region ../../apps/studio/app/utils/portrait.ts
function Ak(e, t, n) {
	let r = e.characters.find((e) => e.id === t.speaker), i = t.portrait?.faceSide ?? r?.faceSide ?? h_(e.story.settings?.portraits).faceSide;
	if (i !== "follow") return i;
	let a = t.speaker ? n?.portraits[t.speaker] : void 0;
	return (a?.pos ? a.pos.x : a?.slot ? sO[a.slot] : .5) > .6 ? "right" : "left";
}
function jk(e, t, n) {
	if (t.kind !== "line" || !t.speaker) return;
	let r = t.portrait?.show ?? h_(e.story.settings?.portraits).show;
	if (r === "stage" || r === "none") return;
	let i = e.characters.find((e) => e.id === t.speaker), a = Jv(i, t.expr ?? n?.portraits[t.speaker]?.expr), o = a?.asset;
	if (o) return {
		url: e.assets.assets[o]?.url,
		label: o,
		side: Ak(e, t, n),
		...a && i?.faceCrops?.[a.expression] ? { crop: i.faceCrops[a.expression] } : {}
	};
}
function Mk(e) {
	return e?.kind === "line" ? {
		speaker: e.speaker,
		toneDown: e.portrait?.toneDown
	} : {
		speaker: void 0,
		toneDown: void 0
	};
}
function Nk(e, t) {
	let n = h_(e.story.settings?.portraits).animation;
	if (!t) return n;
	let r = e.story.scenes.flatMap((e) => e.steps).find((e) => e.id === t);
	if (!r) return n;
	if (r.type === "line" && r.portrait?.animation) return r.portrait.animation;
	for (let e of [...r.stage ?? []].reverse()) if ((e.op === "enter" || e.op === "exit" || e.op === "clear") && e.animation) return e.animation;
	return n;
}
function Pk(e, t, n) {
	let r = e.characters.find((e) => e.id === t.speaker), i = t.speaker ? n?.portraits[t.speaker] : void 0;
	return i?.pos?.x ?? t.portrait?.pos?.x ?? sO[i?.slot ?? t.portrait?.slot ?? r?.home ?? "left"];
}
//#endregion
//#region ../../apps/studio/app/utils/storyProgress.ts
function Fk(e) {
	let t = nS(e).filter((t) => !e.scenes.find((e) => e.id === t.sceneId)?.trigger), n = new Map(t.map((e, t) => [e.step.id, t])), r = new Set(t.filter(({ step: e }) => !e.hidden && (e.type === "line" || e.type === "narration")).map(({ step: e }) => e.id));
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
			if ("flag" in t) return o.has(t.flag) ? void 0 : Qx(t, { getFlag: (t) => e.flags[t] });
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
			if (e.type === "event" && o.add(Wb(e)), e.type === "set") for (let t of e.set) o.add(t.flag);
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
//#endregion
//#region ../story-edit/src/handover/games.ts
var Ik = [{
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
}], Lk = (e) => Ik.find((t) => t.id === e);
//#endregion
//#region ../story-edit/src/handover/describe.ts
function Rk(e, t) {
	if (!e.actionKey) return e.actions[0];
	let n = t.params?.[e.actionKey] ?? e.actionWhenUnset;
	return e.actions.find((e) => e.id === n);
}
//#endregion
//#region ../story-edit/src/handover/span.ts
function zk(e) {
	let t = Lk(e.name), n = t ? Rk(t, e) : void 0;
	return n?.overlay ? n.overlay === "leave" ? "leave" : (e.params?.presentation ?? n.fixed?.presentation) === "overlay" ? "enter" : null : null;
}
function Bk(e) {
	let t = /* @__PURE__ */ new Map(), n = "story";
	for (let r of e) {
		if (r.trigger !== void 0) {
			if (r.trigger?.presentation !== "full") for (let e of r.steps) e.hidden || t.set(e.id, "over");
			continue;
		}
		let e = n === "story" ? "story" : "unsure";
		for (let n of r.steps) {
			if (n.hidden || (e !== "story" && t.set(n.id, e), n.type !== "event")) continue;
			let r = zk(n);
			r && (e = n.inRoute ? "unsure" : r === "enter" ? "over" : "story");
		}
		n = e;
	}
	return t;
}
function Vk(e, t) {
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
var Hk = .35, Uk = 200, Wk = 600, Gk = class {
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
		this.rampDuck(e ? Hk : 1);
	}
	rampDuck(e) {
		this.duckTimer && clearInterval(this.duckTimer);
		let t = this.duck, n = e < t ? Uk : Wk, r = Date.now(), i = () => {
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
	fadeMusicTo(e, t) {
		this.coverTimer && clearInterval(this.coverTimer), this.coverTimer = void 0;
		let n = Math.min(1, Math.max(0, e)), r = this.cover, i = () => {
			this.music && (this.music.el.volume = this.musicVolume(this.music));
		};
		if (t <= 0 || r === n) {
			this.cover = n, i();
			return;
		}
		let a = Date.now();
		this.coverTimer = setInterval(() => {
			let e = Math.min(1, (Date.now() - a) / t);
			this.cover = r + (n - r) * e, i(), e >= 1 && (clearInterval(this.coverTimer), this.coverTimer = void 0);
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
}, Kk = 2600, qk = 400, Jk = "vns.muted";
function Yk(e, t, n = {}) {
	let r = n.engine !== void 0, i = n.engine ?? pS(), a = n.persist ?? !0, o = Vk(e.story.id, a ? Xk() : null), s = n.audio ?? new Gk((t) => e.assets.assets[t]?.url), c = /* @__PURE__ */ N(!1), l = /* @__PURE__ */ N(r ? "playing" : "title"), u = /* @__PURE__ */ Xt(null), d = /* @__PURE__ */ Xt(rS()), f = /* @__PURE__ */ N(qk), p = /* @__PURE__ */ N("fade"), m = /* @__PURE__ */ N(null), h = /* @__PURE__ */ N(null), g = /* @__PURE__ */ N(null), _ = /* @__PURE__ */ N([]), v = /* @__PURE__ */ N([]), y = /* @__PURE__ */ N([]), b = /* @__PURE__ */ N([]), x = /* @__PURE__ */ N(null), S = /* @__PURE__ */ Xt({}), C = a ? Xk() : null, w = /* @__PURE__ */ N(t ?? (a ? Ix(e.story.languages, (() => {
		try {
			return C?.getItem(Px(e.story.id)) ?? null;
		} catch {
			return null;
		}
	})(), navigator.languages ?? []) : e.story.languages.source)), T = n.mute ? null : Xk(), E = /* @__PURE__ */ N(n.mute?.current() ?? !1), D = n.mute?.subscribe((e) => E.value = e);
	try {
		n.mute || (E.value = T?.getItem(Jk) === "1");
	} catch {}
	!n.audio && !n.mute && s.setMuted(E.value);
	let O = /* @__PURE__ */ N([]), ee = /* @__PURE__ */ N(!1), te = /* @__PURE__ */ N(null), ne = /* @__PURE__ */ N(o.slots()), re = 1, k = [], ie = !1, ae, A = !0;
	function oe() {
		clearTimeout(ae);
		let e = m.value;
		e && !e.corner && (A || e.durationMs === void 0) && (ae = setTimeout(() => m.value = null, e.durationMs ?? Kk));
	}
	let se = null;
	r || (O.value = i.load(e, {
		lang: w.value,
		hostEvents: e.story.contract.hostEvents,
		...n.stopAtBranchingEvents ? { hostEventSteps: Zb(e.story) } : {}
	}).warnings), w.value = i.lang, S.value = i.getFlags(), ee.value = o.auto() !== void 0;
	function ce(e, t) {
		let n = re++, r = a_(e);
		_.value = [..._.value, {
			id: n,
			...r,
			...t ? { owner: t } : {}
		}], setTimeout(() => {
			_.value = _.value.filter((e) => e.id !== n);
		}, r.durationMs + 100);
	}
	function le(t) {
		if (t.kind !== "line" && t.kind !== "narration") return;
		let n = t.kind === "line" ? jk(e, t, d.value) : void 0, r = {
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
	let ue = null, de = !1;
	function fe(e, t) {
		let n = t.find((e) => e.op === "music"), i = e.music?.asset ?? null, a = s.currentMusic !== i && (!r || de);
		de = !1, (n || i !== ue || a) && (ue = i, s.setMusic(e.music?.asset ?? null, {
			volume: e.music?.volume ?? 1,
			fadeMs: n && "fadeMs" in n ? n.fadeMs : void 0
		}));
	}
	let pe = (e) => {
		let t = e.flatMap((e) => "fadeMs" in e && e.fadeMs !== void 0 ? [e.fadeMs] : []);
		return t.length ? Math.max(...t) : qk;
	}, j = (e) => e.filter((e) => e.op === "bg").at(-1)?.style ?? "fade";
	function me(e) {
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
		}), s.fadeMusicTo(+!t?.affects.includes("music"), 0);
	}
	function he() {
		if (se) for (let e of se.timers) clearTimeout(e);
		se = null, g.value = null;
	}
	function ge(e, t, n) {
		he(), u.value = e;
		let r = e.affects.includes("picture"), i = e.affects.includes("music"), a = e.mode === "through" && r, o = !1, c = () => {
			o || (o = !0, f.value = a ? 0 : pe(n), p.value = j(n), d.value = t, fe(t, n));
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
		}), m(b, () => _e()), se = {
			stepId: e.stepId,
			timers: l,
			land: () => {
				c(), me(t);
			}
		};
	}
	function _e() {
		let e = se;
		if (e) {
			se = null;
			for (let t of e.timers) clearTimeout(t);
			g.value = null, e.land(), i.transitionDone();
		}
	}
	let ve = {
		view(t, n, r) {
			if (t.kind === "transition") se?.stepId === t.stepId ? u.value = t : ge(t, n, r);
			else {
				if (me(n), m.value?.durationMs !== void 0 && (t.kind !== "delay" || !t.stepId.startsWith("scene-title:")) && (clearTimeout(ae), m.value = null), u.value = t, d.value = n, (t.kind === "line" || t.kind === "narration" || t.kind === "choice" || t.kind === "delay") && k[k.length - 1]?.stepId !== t.stepId) {
					let n = e.story.scenes.find((e) => e.steps.some((e) => e.id === t.stepId))?.id;
					n && k.push({
						sceneId: n,
						stepId: t.stepId
					});
				}
				if (f.value = pe(r), p.value = j(r), fe(n, r), (t.kind === "line" || t.kind === "narration") && (t.voice ? s.playVoice(t.voice, { duck: t.duckMusic !== !1 }) : s.stopVoice({ keepLayered: !0 })), t.kind === "sequence" && !t.blocking && (v.value = [...v.value, {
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
				}]), t.kind === "hold-end" && Se(t.start, t.ending === "cut" ? 0 : t.fadeMs, t.force), le(t), t.kind === "narration" || t.kind === "line" || t.kind === "choice") {
					let e = t.kind === "choice" ? t.prompt ?? "" : t.text;
					o.writeAuto(i.snapshot(), e.slice(0, 80)), ee.value = !0;
				}
			}
		},
		transient(e) {
			e.op === "effect" ? ce(e) : s.playSfx(e.asset, e.volume ?? 1);
		},
		scene(t) {
			m.value = {
				...t,
				number: e.story.scenes.filter((e) => !e.trigger).findIndex((e) => e.id === t.sceneId) + 1
			}, oe();
		},
		hostEvent(e) {
			r || (x.value = e);
		},
		flagChanged() {
			S.value = i.getFlags();
		}
	}, ye = i.subscribe(ve), be = r ? i.getView() : null;
	be && ve.view?.(be.view, be.stage, []);
	function xe(e, t) {
		let n = () => {
			v.value = v.value.filter((t) => !e.includes(t.id));
		};
		t <= 0 ? n() : (v.value = v.value.map((n) => e.includes(n.id) ? {
			...n,
			leavingMs: t
		} : n), setTimeout(n, t + 50));
	}
	function Se(e, t, n = !1) {
		let r = v.value.filter((t) => t.hold && t.stepId === e);
		if (xe(r.filter((e) => n || e.played).map((e) => e.id), t), n) return;
		let i = r.filter((e) => !e.played).map((e) => e.id);
		i.length && (v.value = v.value.map((e) => i.includes(e.id) ? {
			...e,
			endAfterMs: t
		} : e));
	}
	function M(e) {
		let t = v.value.find((t) => t.id === e);
		t && !t.played && (v.value = v.value.map((t) => t.id === e ? {
			...t,
			played: !0
		} : t), t.endAfterMs !== null && xe([e], t.endAfterMs));
	}
	let Ce = null, we;
	function Te(e) {
		let t = v.value.find((t) => t.id === e);
		t && t.ready === !1 && (v.value = v.value.map((t) => t.id === e ? {
			...t,
			ready: !0
		} : t)), Ce === e && (Ce = null, clearTimeout(we), i.sequenceDone());
	}
	function Ee() {
		Ce = null, clearTimeout(we), he(), _.value = [], v.value = [], y.value = [], x.value = null, m.value = null;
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
		warnings: O,
		hasAutosave: ee,
		heldDelay: te,
		slots: ne,
		triggerEffect: ce,
		restoreMusic() {
			de = !0;
		},
		setPaused(e) {
			c.value !== e && (c.value = e, e && s.stopVoice());
		},
		setSceneTitleAutoplay(e) {
			A = e, oe();
		},
		begin(e, t = {}) {
			Ee(), b.value = [], k = [], te.value = null, ie = !!t.ignoreConditions, l.value = "playing", i.start({
				...e ? {
					from: e,
					...t.withOpening ? { withOpening: !0 } : {}
				} : {},
				...t.ignoreConditions ? { ignoreConditions: !0 } : {}
			});
		},
		continueGame() {
			let e = o.auto();
			return e ? (Ee(), l.value = "playing", w.value = e.snapshot.lang, i.restore(e.snapshot), S.value = i.getFlags(), !0) : !1;
		},
		advance: () => i.advance(),
		speaking: () => s.speaking,
		delayDone() {
			te.value = null, i.delayDone();
		},
		transitionDone: _e,
		back() {
			let e = u.value && "stepId" in u.value ? u.value.stepId : null, t = k[k.length - 1]?.stepId === e ? k.pop() : void 0, n = k.pop();
			if (!n) return t && k.push(t), !1;
			let r = b.value.findIndex((e) => e.stepId === n.stepId);
			return r >= 0 && (b.value = b.value.slice(0, r)), Ee(), s.stopVoice(), te.value = null, i.start({
				from: n,
				...ie ? { ignoreConditions: !0 } : {}
			}), u.value?.kind === "delay" && (te.value = u.value.stepId), !0;
		},
		choose: (e) => i.choose(e),
		sequenceSkipped(e) {
			_.value = _.value.filter((t) => t.owner !== e), s.stopSounds();
		},
		sequenceDone() {
			let e = u.value;
			if (e?.kind === "sequence" && e.hold && e.blocking) {
				let t = re++;
				Ce = t, clearTimeout(we), we = setTimeout(() => Te(t), 2e3), v.value = [...v.value, {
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
		overlayReady: Te,
		sceneDone() {
			i.sceneDone();
		},
		finishSceneOverlay(e) {
			y.value = y.value.filter((t) => t.id !== e);
		},
		resume(e) {
			x.value = null, i.resume(e);
		},
		holdPlayed: M,
		finishOverlay(e) {
			v.value = v.value.filter((t) => t.id !== e);
		},
		setLanguage(t) {
			i.setLanguage(t), w.value = i.lang;
			try {
				C?.setItem(Px(e.story.id), w.value);
			} catch {}
		},
		toggleMute() {
			if (n.mute) n.mute.set(!E.value);
			else {
				E.value = !E.value, s.setMuted(E.value);
				try {
					T?.setItem(Jk, E.value ? "1" : "0");
				} catch {}
			}
		},
		save(e) {
			let t = u.value, n = t && (t.kind === "line" || t.kind === "narration") ? t.text.slice(0, 80) : "", r = o.write(`slot${e}`, {
				snapshot: i.snapshot(),
				savedAt: Date.now(),
				label: n
			});
			return ne.value = o.slots(), r;
		},
		load(e) {
			let t = o.read(`slot${e}`);
			return t ? (Ee(), l.value = "playing", w.value = t.snapshot.lang, i.restore(t.snapshot), S.value = i.getFlags(), !0) : !1;
		},
		toTitle() {
			s.stopAll(), Ee(), h.value = null, d.value = rS(), u.value = null, l.value = "title", ee.value = o.auto() !== void 0;
		},
		watchVisibility() {
			if (n.audio) return () => void 0;
			let e = () => document.hidden ? s.suspend() : s.resume(), t = () => s.suspend();
			return document.addEventListener("visibilitychange", e), window.addEventListener("pagehide", t), window.addEventListener("pageshow", e), e(), () => {
				document.removeEventListener("visibilitychange", e), window.removeEventListener("pagehide", t), window.removeEventListener("pageshow", e);
			};
		},
		dispose() {
			ye(), D?.(), n.audio || s.stopAll(), he(), clearTimeout(ae);
		}
	};
}
function Xk() {
	try {
		return window.localStorage;
	} catch {
		return null;
	}
}
//#endregion
//#region ../../apps/studio/app/utils/autoplay.ts
var Zk = [
	"slow",
	"normal",
	"fast"
], Qk = {
	slow: 1.6,
	normal: 1,
	fast: .55
};
function $k(e) {
	return Zk[(Zk.indexOf(e) + 1) % Zk.length];
}
function eA(e, t = "normal") {
	let n = Math.min(7e3, Math.max(1400, 900 + e * 45));
	return Math.round(Math.max(700, n * Qk[t]));
}
//#endregion
//#region ../../apps/studio/app/components/player/Player.vue?vue&type=script&setup=true&lang.ts
var tA = ["lang"], nA = ["data-stage-layout", "data-text-style"], rA = {
	key: 4,
	class: "pointer-events-none absolute top-[1.2cqw] left-1/2 z-50 -translate-x-1/2 rounded-full bg-red-600/90 px-[1.4cqw] py-[0.4cqw] text-[1.4cqw] leading-none font-semibold tracking-wide text-white uppercase",
	role: "status"
}, iA = { class: "sr-only" }, aA = "vns.autoplaySpeed", oA = 320, sA = 220, cA = 200, lA = 1e3, uA = /*#__PURE__*/ ((e, t) => {
	let n = e.__vccOpts || e;
	for (let [e, r] of t) n[e] = r;
	return n;
})(/* @__PURE__ */ lr({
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
		let n = e, r = t, i = n.engine !== void 0, a = Yk(n.bundle, n.lang, {
			persist: !n.embedded && !i,
			stopAtBranchingEvents: !!n.embedded,
			...n.engine ? { engine: n.engine } : {},
			...n.audio ? { audio: n.audio } : {},
			...n.mute ? { mute: n.mute } : {}
		});
		Hn(() => n.paused, (e) => a.setPaused(!!e), { immediate: !0 }), Hn(() => [n.active, n.mode], ([e, t], [n]) => {
			i && e && !n && t === "full" && a.restoreMusic();
		}), Hn(() => n.language, (e) => {
			i && e && e !== a.lang.value && a.setLanguage(e);
		}, { immediate: !0 }), Hn(() => n.sceneTitleAutoplay, (e) => a.setSceneTitleAutoplay(e !== !1), {
			immediate: !0,
			flush: "sync"
		});
		let o = /* @__PURE__ */ N(!1);
		Hn(a.sceneCard, (e) => {
			e && !e.corner && (o.value = !0);
		}, { flush: "sync" });
		function s() {
			(!a.sceneCard.value || a.sceneCard.value.corner) && (o.value = !1);
		}
		let c = V(() => Bk(n.bundle.story.scenes)), l = JO("preview-show-every-step", () => !1), u = V(() => !!n.embedded && l.value);
		Ln(Vx, a.lang);
		let { t: d } = Ux(a.lang), f = /* @__PURE__ */ N(!1), p = XO(), m = dr("root"), h = dr("stageEl"), g = KE({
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
		}), _ = /* @__PURE__ */ N(!1);
		function v() {
			_.value = !!m.value && document.fullscreenElement === m.value;
		}
		function y() {
			document.fullscreenElement ? document.exitFullscreen() : m.value?.requestFullscreen?.().then(() => h.value?.focus({ preventScroll: !0 }));
		}
		let b = V(() => g({
			embedded: (!!n.embedded || i) && !_.value,
			overlay: i && n.mode === "overlay"
		})), x = () => void 0, S = /* @__PURE__ */ N(!!n.from);
		Tr(() => {
			if (x = a.watchVisibility(), n.from) {
				let e = n.from;
				KD(te(e.stepId)).then(() => {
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
			return !!i && r > 0 && nx(i, t.settings).people;
		}
		let D = /* @__PURE__ */ N(!1), O;
		Hn(() => a.stage.value, (e, t) => {
			let r = w.value;
			if (!r || !t || O) return;
			let i = n.bundle.story.scenes.flatMap((e) => e.steps).find((e) => e.id === r)?.stage?.some((e) => e.op === "clear" && e.what !== "objects" && e.when === "before") || E(r), o = Object.keys(t.portraits).length > Object.keys(e.portraits).length;
			i && o && Nk(n.bundle, r) !== "cut" && (D.value = !0, O = setTimeout(() => {
				D.value = !1, O = void 0;
			}, a.fadeMs.value));
		}), Or(() => clearTimeout(O));
		let ee = /* @__PURE__ */ new Set();
		function te(e) {
			let t = [...qD(n.bundle, e), ...WD(n.bundle, e)];
			for (let { url: r, width: i } of BD(n.bundle, e)) {
				let e = eC(r, i);
				e && t.push(e);
			}
			for (let e of t) ee.add(e);
			return t;
		}
		let ne = /* @__PURE__ */ N(null), re = [];
		Or(() => re.forEach(clearTimeout));
		function k(e, t = !1) {
			if (ne.value) return;
			let r = n.bundle.story.settings, i = r?.sceneFadeOutMs ?? 500, a = r?.sceneFadeInMs ?? 500, o = r?.sceneGapMs ?? 1500, s = (e, t) => void re.push(setTimeout(t, e));
			ne.value = {
				opacity: 0,
				ms: 0
			}, s(30, () => ne.value = {
				opacity: 1,
				ms: i
			}), s(30 + i + o, () => {
				e(), t ? (ne.value = {
					opacity: 0,
					ms: a
				}, s(a + 50, () => ne.value = null)) : s(120, () => ne.value = null);
			});
		}
		let ie = [];
		Or(() => {
			for (let e of ie) e.removeAttribute("src"), e.load();
			ie.length = 0;
		}), Hn(w, (e) => {
			if (e) {
				for (let { url: t, width: r } of BD(n.bundle, e)) {
					let e = eC(t, r);
					e && !ee.has(e) && (ee.add(e), KD([e]));
				}
				for (let t of WD(n.bundle, e)) ee.has(t) || (ee.add(t), KD([t]));
				for (let t of HD(n.bundle, e)) {
					if (ee.has(t)) continue;
					ee.add(t);
					let e = document.createElement("video");
					e.preload = "auto", e.muted = !0, e.src = t, ie.push(e);
				}
			}
		}, { immediate: !0 });
		let ae = dr("dialog"), A = /* @__PURE__ */ N(!1);
		function oe() {
			try {
				let e = localStorage.getItem(aA);
				return Zk.find((t) => t === e) ?? "normal";
			} catch {
				return "normal";
			}
		}
		let se = /* @__PURE__ */ N(oe());
		function ce() {
			se.value = $k(se.value);
			try {
				localStorage.setItem(aA, se.value);
			} catch {}
		}
		let ue = /* @__PURE__ */ N(null);
		function de() {
			A.value = !A.value;
		}
		let fe = /* @__PURE__ */ N(!1), pe = /* @__PURE__ */ N(!1), me = /* @__PURE__ */ N(!1), he = V(() => ck(a.effects.value)), ge = V(() => {
			let e = a.view.value;
			return e && (e.kind === "line" || e.kind === "narration") ? e : null;
		}), _e = /* @__PURE__ */ N(ge.value);
		Hn(() => [ge.value, a.view.value], ([e, t]) => {
			(e || t && t.kind !== "sequence") && (_e.value = e);
		});
		let ve = V(() => {
			if (ge.value?.kind !== "line") return 0;
			let e = iv(ge.value.presentation, n.bundle.story.settings?.presentation);
			return e.mode === "bubble" ? 0 : hO(e.enter).portraitDelay;
		}), ye = V(() => Fk(n.bundle.story)), be = V(() => {
			a.view.value, a.flags.value;
			let e = a.engine.snapshot();
			return ye.value({
				stepId: e.cursor?.stepId,
				history: e.history,
				flags: e.flags,
				ended: a.view.value?.kind === "ended",
				ignoreConditions: u.value
			});
		}), xe = /* @__PURE__ */ N(!1), Se;
		Tr(() => {
			Se = setInterval(() => {
				xe.value = a.speaking();
			}, 50);
		}), Or(() => clearInterval(Se)), Hn(ge, () => {
			xe.value = a.speaking();
		});
		let Ce = V(() => !!ge.value && ue.value === ge.value.stepId && !xe.value && Ae.value && !D.value && !Oe.value && !a.hostEvent.value), we = V(() => {
			let e = a.view.value, t = !!e?.playback?.autoplay && !e.playback.pauseGame && (e.kind !== "sequence" || e.trigger !== "onClick");
			return i && n.mode === "overlay" && t ? "active" : "paused";
		});
		Hn(we, (e) => r("gameplay", e), { immediate: !0 });
		let Te = V(() => {
			let e = a.view.value;
			return e?.kind === "choice" ? e : null;
		}), Ee = V(() => {
			let e = a.view.value;
			return e?.kind === "sequence" && e.blocking ? e : null;
		}), De = V(() => {
			let e = a.view.value;
			return e?.kind === "scene" && e.blocking ? e : null;
		}), Oe = V(() => fe.value || pe.value || me.value || f.value);
		Hn(ge, () => {
			ue.value = null;
		}, { flush: "sync" });
		let ke = V(() => ge.value?.playback?.autoplay ?? !1), Ae = V(() => !ke.value || ge.value?.playback?.allowManualAdvance !== !1);
		Hn(() => [
			ge.value,
			A.value,
			se.value
		], (e, t, r) => {
			let i = ge.value;
			if (!i || !A.value && !i.playback?.autoplay) return;
			let o = LS(eA(SO(i.text, 0).chars.length, ke.value ? "normal" : se.value), i.playback?.delayMs ?? 600, ke.value ? i.playback?.durationMs : void 0), s = performance.now(), c = () => {
				s = performance.now();
			};
			document.addEventListener("visibilitychange", c);
			let l = setInterval(() => {
				let e = performance.now(), t = e - s;
				s = e, !(document.hidden || n.paused || Oe.value || D.value || a.screen.value !== "playing") && o.tick(t, ue.value === i.stepId, a.speaking()) && (clearInterval(l), a.advance());
			}, 50);
			r(() => {
				clearInterval(l), document.removeEventListener("visibilitychange", c);
			});
		});
		let je = V(() => {
			let e = a.view.value;
			return e?.kind === "delay" ? e : null;
		}), Me = 0;
		Hn(() => je.value?.stepId, (e) => {
			Me = e ? performance.now() : 0;
		}, {
			immediate: !0,
			flush: "sync"
		});
		function Ne() {
			if (n.embedded) return !1;
			let e = je.value;
			return e?.stepId.startsWith("scene-title:") ? performance.now() - Me < Math.min(ay, e.ms) : !1;
		}
		Hn(() => [
			je.value?.stepId,
			je.value?.stepId.startsWith("scene-title:") ? n.sceneTitleAutoplay : void 0,
			je.value?.stepId.startsWith("scene-title-tail:") ? o.value : !1
		], ([e], t, r) => {
			let i = je.value;
			if (!e || !i || e.startsWith("scene-title:") && n.sceneTitleAutoplay === !1 || e.startsWith("scene-title-tail:") && o.value) return;
			if (!i.playback?.autoplay) {
				let e = setTimeout(() => a.delayDone(), i.ms);
				r(() => clearTimeout(e));
				return;
			}
			let s = LS(0, 0, i.ms), c = performance.now(), l = () => {
				c = performance.now();
			};
			document.addEventListener("visibilitychange", l);
			let u = setInterval(() => {
				let e = performance.now(), t = e - c;
				c = e, !(document.hidden || Oe.value || D.value) && s.tick(t, !0, !1) && (clearInterval(u), a.delayDone());
			}, 50);
			r(() => {
				clearInterval(u), document.removeEventListener("visibilitychange", l);
			});
		}, { immediate: !0 });
		let Pe = V(() => {
			let e = a.view.value;
			return e?.kind === "transition" ? e : null;
		}), Fe = V(() => {
			let e = a.view.value;
			return e?.kind === "ended" && a.overlays.value.length === 0 ? e : null;
		}), Ie = /* @__PURE__ */ Xt(null);
		Hn(() => a.view.value, (e) => {
			e?.kind === "line" || e?.kind === "narration" ? Ie.value = e : e && e.kind !== "sequence" && e.kind !== "scene" && e.kind !== "hold-end" && e.kind !== "transition" && (Ie.value = null);
		});
		let Le = V(() => Ee.value?.keepDialog || De.value?.keepDialog || Pe.value && a.dialogFade.value ? Ie.value : null), Re = V(() => {
			let e = Pe.value ? a.dialogFade.value : null;
			return e ? {
				opacity: e.opacity,
				transition: e.ms > 0 ? `opacity ${e.ms}ms linear` : "none"
			} : void 0;
		}), ze = V(() => {
			let e = a.veil.value;
			return e?.affects.includes("picture") ? {
				opacity: 1 - e.opacity,
				transition: e.ms > 0 ? `opacity ${e.ms}ms linear` : "none"
			} : void 0;
		});
		function Be() {
			if (!window.matchMedia("(pointer: coarse)").matches) {
				let e = window.getSelection();
				if (e && !e.isCollapsed && e.toString().trim()) return;
			}
			Pe.value && (Pe.value.skippable || n.embedded) ? a.transitionDone() : je.value && (je.value.skippable || n.embedded) ? Ne() || a.delayDone() : ge.value && ae.value?.activate();
		}
		function Ve(e) {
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
		let He = /* @__PURE__ */ N(!1), Ue = typeof navigator < "u" && /Mac|iPhone|iPad/.test(navigator.platform);
		function We(e) {
			return e.code !== "KeyD" || !e.ctrlKey || e.metaKey ? !1 : Ue ? !e.altKey : e.altKey;
		}
		function Ge(e) {
			!n.embedded && !He.value && e.preventDefault();
		}
		function Ke(e) {
			if (!n.active) return;
			let t = e.target instanceof HTMLElement ? e.target : null;
			if (!t?.closest("input, textarea, select, button, [contenteditable=\"true\"]")) {
				if (n.embedded) {
					let e = m.value?.closest("[role=\"dialog\"]") ?? m.value;
					if (!(t && e?.contains(t))) return;
				}
				if (!n.embedded && We(e)) e.preventDefault(), He.value = !He.value;
				else if (!(a.screen.value !== "playing" || fe.value || pe.value || me.value)) {
					if (e.key === " " || e.key === "Enter" || e.key === "ArrowRight" || e.key === "ArrowDown") Pe.value && (Pe.value.skippable || n.embedded) ? (e.preventDefault(), a.transitionDone()) : je.value && (je.value.skippable || n.embedded) ? (e.preventDefault(), Ne() || a.delayDone()) : ge.value ? (i && we.value !== "active" && e.stopPropagation(), e.preventDefault(), i && we.value === "active" || ae.value?.activate()) : n.embedded && !e.altKey && (e.key === "ArrowRight" || e.key === "ArrowDown") && Ve(1) && e.preventDefault();
					else if (e.key === "ArrowLeft") {
						if (!n.embedded && !He.value) return;
						e.altKey && n.embedded ? Ve(-1) && e.preventDefault() : a.back() && e.preventDefault();
					} else if (!i && (e.key === "a" || e.key === "A") && !e.altKey && !e.ctrlKey && !e.metaKey) e.preventDefault(), de();
					else if (!i && (e.key === "f" || e.key === "F") && !e.altKey && !e.ctrlKey && !e.metaKey) e.preventDefault(), y();
					else if (Te.value && /^[1-9]$/.test(e.key)) {
						let t = Te.value.options[Number(e.key) - 1];
						t && Xe(t.id);
					}
				}
			}
		}
		let qe = {
			"--vn-choice-hold": `${oA}ms`,
			"--vn-choice-fade": `${sA}ms`,
			"--vn-choice-others": `${cA}ms`
		}, Je = /* @__PURE__ */ N(!1), Ye;
		function Xe(e) {
			if (Je.value) return;
			let t = m.value?.querySelector(`.vn-question [data-option="${CSS.escape(e)}"]`);
			!t || window.matchMedia("(prefers-reduced-motion: reduce)").matches ? a.choose(e) : (t.setAttribute("data-chosen", "true"), Je.value = !0, Ye = setTimeout(() => {
				Je.value = !1, a.choose(e);
			}, lA));
		}
		Or(() => clearTimeout(Ye)), Tr(() => {
			window.addEventListener("keydown", Ke, i), window.addEventListener("contextmenu", Ge);
		}), Or(() => {
			window.removeEventListener("keydown", Ke, i), window.removeEventListener("contextmenu", Ge);
		});
		function Ze() {
			i ? r("restart") : a.begin(void 0, { ignoreConditions: u.value });
		}
		function Qe() {
			l.value = !l.value;
			let e = w.value, t = e ? n.bundle.story.scenes.find((t) => t.steps.some((t) => t.id === e)) : null;
			a.begin(t && e ? {
				sceneId: t.id,
				stepId: e
			} : n.from, { ignoreConditions: u.value });
		}
		function $e(e) {
			a.load(e) && (pe.value = !1);
		}
		return (t, n) => {
			let c = kk, u = Ek, g = dk, v = ok, x = WO, C = ak, E = PO, O = tO, ee = ZD, te = mD, re = aD, ie = LC, oe = jC, ye = TC, xe = uC, Se = aC, we = $S, Oe = Kx;
			return F(), I("div", {
				ref_key: "root",
				ref: m,
				"data-owns-keys": "",
				class: j(P(b).outer()),
				lang: P(Mx)(P(a).lang.value)
			}, [
				R("div", {
					ref_key: "stageEl",
					ref: h,
					class: j(P(b).stage()),
					"data-stage-layout": P(p),
					"data-text-style": e.bundle.story.settings?.textStyle ?? "serif",
					tabindex: "-1",
					onClick: Be
				}, [
					P(T) && !i ? (F(), L(c, {
						key: 0,
						label: e.embedded ? void 0 : P(d)("player.gameHere")
					}, null, 8, ["label"])) : B("", !0),
					z(u, Da({
						stage: P(a).stage.value,
						"see-through": P(T),
						"no-tint": i && P(T),
						bundle: e.bundle,
						"fade-ms": P(a).fadeMs.value,
						"bg-style": P(a).bgStyle.value,
						"world-style": P(he),
						animation: ("portraitAnimationOf" in t ? t.portraitAnimationOf : P(Nk))(e.bundle, P(w)),
						"enter-delay-ms": P(ve)
					}, ("stageLook" in t ? t.stageLook : P(Mk))(P(_e))), null, 16, [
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
					z(g, { effects: P(a).effects.value }, null, 8, ["effects"]),
					z(v, { veil: P(a).veil.value }, null, 8, ["veil"]),
					z(x, {
						card: P(a).sceneCard.value?.corner ? null : P(a).sceneCard.value,
						"fade-in-ms": e.bundle.story.settings?.sceneFadeInMs ?? P(500),
						"fade-out-ms": e.bundle.story.settings?.sceneFadeOutMs ?? P(500),
						autoplay: e.sceneTitleAutoplay,
						onAfterLeave: s
					}, null, 8, [
						"card",
						"fade-in-ms",
						"fade-out-ms",
						"autoplay"
					]),
					P(a).screen.value === "playing" ? (F(), I(oa, { key: 1 }, [
						z(C, {
							"continue-only": i && P(T),
							bundle: e.bundle,
							lang: P(a).lang.value,
							"step-id": P(w),
							progress: P(be),
							ready: P(Ce),
							"opening-card": P(o),
							veil: P(a).veil.value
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
						P(ge) && !P(D) ? (F(), L(E, {
							key: 0,
							ref_key: "dialog",
							ref: ae,
							view: P(ge),
							face: ("dialogFace" in t ? t.dialogFace : P(jk))(e.bundle, P(ge), P(a).stage.value),
							"bubble-x": ("bubbleOriginX" in t ? t.bubbleOriginX : P(Pk))(e.bundle, P(ge), P(a).stage.value),
							cps: P(iy)(e.bundle.story.settings?.textSpeed),
							settings: e.bundle.story.settings,
							"allow-advance": P(Ae),
							"hide-continue": "",
							"data-dialog-playback": P(ke) ? "automatic" : "interactive",
							onAdvance: P(a).advance,
							onFinished: n[0] ||= (e) => ue.value = P(ge)?.stepId ?? null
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
						z(uo, { name: "vn-question" }, {
							default: Fn(() => [P(Te) && !P(D) ? (F(), L(O, {
								key: 0,
								view: P(Te),
								"data-leaving": P(Je) || void 0,
								style: qe,
								onChoose: Xe
							}, null, 8, ["view", "data-leaving"])) : B("", !0)]),
							_: 1
						}),
						P(Le) ? (F(), L(E, {
							key: `kept-${P(Le).stepId}`,
							class: "pointer-events-none",
							view: P(Le),
							face: ("dialogFace" in t ? t.dialogFace : P(jk))(e.bundle, P(Le), P(a).stage.value),
							"bubble-x": ("bubbleOriginX" in t ? t.bubbleOriginX : P(Pk))(e.bundle, P(Le), P(a).stage.value),
							cps: 0,
							settings: e.bundle.story.settings,
							style: le(P(Re)),
							"hide-continue": ""
						}, null, 8, [
							"view",
							"face",
							"bubble-x",
							"settings",
							"style"
						])) : B("", !0),
						P(Ee) && !P(D) ? (F(), L(ee, {
							key: P(Ee).stepId,
							hold: P(Ee).hold,
							"fade-in-ms": P(Ee).fadeInMs,
							behind: !!P(Le),
							sequence: P(Ee).sequence,
							bundle: e.bundle,
							audio: P(a).audio,
							"host-paused": P(a).paused.value,
							skippable: P(Ee).skippable,
							trigger: P(Ee).trigger,
							"skip-prompt": P(Ee).skipPrompt,
							lang: P(a).lang.value,
							onEffect: n[1] ||= (e) => P(a).triggerEffect(e, P(Ee)?.stepId),
							onSkipped: n[2] ||= (e) => P(Ee) && P(a).sequenceSkipped(P(Ee).stepId),
							onDone: P(a).sequenceDone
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
						P(De) ? (F(), L(te, {
							key: P(De).stepId,
							asset: P(De).asset,
							bundle: e.bundle,
							"host-paused": P(a).paused.value,
							skippable: P(De).skippable,
							until: P(De).until,
							lang: P(a).lang.value,
							behind: !!P(Le),
							onDone: P(a).sceneDone
						}, null, 8, [
							"asset",
							"bundle",
							"host-paused",
							"skippable",
							"until",
							"lang",
							"behind",
							"onDone"
						])) : B("", !0),
						(F(!0), I(oa, null, zr(P(a).sceneOverlays.value, (t) => (F(), L(te, {
							key: t.id,
							asset: t.view.asset,
							bundle: e.bundle,
							"host-paused": P(a).paused.value,
							skippable: !1,
							until: t.view.until,
							lang: P(a).lang.value,
							behind: "",
							overlay: "",
							onDone: (e) => P(a).finishSceneOverlay(t.id)
						}, null, 8, [
							"asset",
							"bundle",
							"host-paused",
							"until",
							"lang",
							"onDone"
						]))), 128)),
						(F(!0), I(oa, null, zr(P(a).overlays.value, (t) => (F(), L(ee, {
							key: t.id,
							sequence: t.sequence,
							bundle: e.bundle,
							audio: P(a).audio,
							"host-paused": P(a).paused.value,
							overlay: "",
							hold: t.hold,
							frozen: t.frozen,
							behind: t.layer === "behind",
							lang: P(a).lang.value,
							"leaving-ms": t.leavingMs,
							style: le(t.ready === !1 ? { opacity: 0 } : t.layer === "front" ? P(ze) : void 0),
							onEffect: P(a).triggerEffect,
							onPlayed: (e) => P(a).holdPlayed(t.id),
							onReady: (e) => P(a).overlayReady(t.id),
							onDone: (e) => P(a).finishOverlay(t.id)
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
						P(a).hostEvent.value ? (F(), L(re, {
							key: 4,
							event: P(a).hostEvent.value,
							testing: !!e.embedded,
							onResume: P(a).resume
						}, null, 8, [
							"event",
							"testing",
							"onResume"
						])) : B("", !0),
						P(Fe) ? (F(), L(ie, {
							key: 5,
							exit: P(Fe).exit,
							flags: P(a).flags.value,
							onRestart: Ze,
							onTitle: n[3] ||= (e) => i ? r("exit") : P(a).toTitle()
						}, null, 8, ["exit", "flags"])) : B("", !0),
						e.controls ? (F(), L(oe, {
							key: 6,
							minimal: i,
							"can-copy": (e.copyProjects?.length ?? 0) > 0 && !!e.slug,
							muted: P(a).muted.value,
							languages: e.bundle.story.languages.available,
							lang: P(a).lang.value,
							fullscreen: P(_),
							autoplay: P(A),
							testing: !!e.embedded,
							"show-every-step": P(l),
							speed: P(se),
							onConditions: Qe,
							onLanguage: P(a).setLanguage,
							onAutoplay: de,
							onSpeed: ce,
							onFullscreen: y,
							onLog: n[4] ||= (e) => fe.value = !0,
							onSaves: n[5] ||= (e) => pe.value = !0,
							onFlags: n[6] ||= (e) => me.value = !0,
							onMute: P(a).toggleMute,
							onTitle: P(a).toTitle,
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
					], 64)) : P(S) ? B("", !0) : (F(), L(ye, {
						key: 2,
						bundle: e.bundle,
						lang: P(a).lang.value,
						"can-continue": P(a).hasAutosave.value,
						warnings: P(a).warnings.value,
						onStart: n[8] ||= (e) => k(() => P(a).begin()),
						onContinue: n[9] ||= (e) => k(() => P(a).continueGame(), !0),
						onLanguage: P(a).setLanguage
					}, null, 8, [
						"bundle",
						"lang",
						"can-continue",
						"warnings",
						"onLanguage"
					])),
					P(ne) ? (F(), I("div", {
						key: 3,
						class: "absolute inset-0 z-[60] bg-black",
						"aria-hidden": "true",
						style: le({
							opacity: P(ne).opacity,
							transition: P(ne).ms > 0 ? `opacity ${P(ne).ms}ms linear` : "none"
						})
					}, null, 4)) : B("", !0),
					P(He) ? (F(), I("div", rA, " Debug mode ")) : B("", !0)
				], 10, nA),
				e.slug && e.copyProjects?.length ? (F(), L(xe, {
					key: 0,
					open: P(f),
					"onUpdate:open": n[10] ||= (e) => /* @__PURE__ */ Yt(f) ? f.value = e : null,
					slug: e.slug,
					projects: e.copyProjects
				}, null, 8, [
					"open",
					"slug",
					"projects"
				])) : B("", !0),
				z(Se, {
					open: P(fe),
					"onUpdate:open": n[11] ||= (e) => /* @__PURE__ */ Yt(fe) ? fe.value = e : null,
					entries: P(a).log.value
				}, null, 8, ["open", "entries"]),
				z(we, {
					open: P(pe),
					"onUpdate:open": n[12] ||= (e) => /* @__PURE__ */ Yt(pe) ? pe.value = e : null,
					slots: P(a).slots.value,
					onSave: P(a).save,
					onLoad: $e
				}, null, 8, [
					"open",
					"slots",
					"onSave"
				]),
				z(Oe, {
					open: P(me),
					"onUpdate:open": n[13] ||= (e) => /* @__PURE__ */ Yt(me) ? me.value = e : null,
					flags: P(a).flags.value
				}, null, 8, ["open", "flags"]),
				R("span", iA, M(P(d)("player.hint")), 1)
			], 10, tA);
		};
	}
}), [["styles", ["@media (pointer:coarse){.vn-player[data-v-07efc472]{-webkit-user-select:none;user-select:none}}"]], ["__scopeId", "data-v-07efc472"]]), dA = {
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
function fA(e, t) {
	let n = e;
	for (let e of t) {
		if (n === void 0 || typeof n == "string") return;
		n = n[e];
	}
	return typeof n == "string" ? n : void 0;
}
function pA(e = /* @__PURE__ */ N({})) {
	return {
		ready: V(() => !0),
		t(t, n = {}, r) {
			let i = r ? Lx(r) ?? "en" : "en", a = t.replace(/^player\./, "").split(".");
			return (e.value[t] ?? fA(dA[i], a) ?? fA(dA.en, a) ?? t).replace(/\{(\w+)\}/g, (e, t) => String(n[t] ?? `{${t}}`));
		}
	};
}
//#endregion
//#region src/contract.ts
var mA = 1, hA = "/*! tailwindcss v4.3.3 | MIT License | https://tailwindcss.com */\n@layer properties{@supports (((-webkit-hyphens:none)) and (not (margin-trim:inline))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-translate-x:0;--tw-translate-y:0;--tw-translate-z:0;--tw-rotate-x:initial;--tw-rotate-y:initial;--tw-rotate-z:initial;--tw-skew-x:initial;--tw-skew-y:initial;--tw-border-style:solid;--tw-leading:initial;--tw-font-weight:initial;--tw-tracking:initial;--tw-shadow:0 0 #0000;--tw-shadow-color:initial;--tw-shadow-alpha:100%;--tw-inset-shadow:0 0 #0000;--tw-inset-shadow-color:initial;--tw-inset-shadow-alpha:100%;--tw-ring-color:initial;--tw-ring-shadow:0 0 #0000;--tw-inset-ring-color:initial;--tw-inset-ring-shadow:0 0 #0000;--tw-ring-inset:initial;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-offset-shadow:0 0 #0000;--tw-outline-style:solid;--tw-blur:initial;--tw-brightness:initial;--tw-contrast:initial;--tw-grayscale:initial;--tw-hue-rotate:initial;--tw-invert:initial;--tw-opacity:initial;--tw-saturate:initial;--tw-sepia:initial;--tw-drop-shadow:initial;--tw-drop-shadow-color:initial;--tw-drop-shadow-alpha:100%;--tw-drop-shadow-size:initial;--tw-duration:initial;--tw-ease:initial}}}@layer theme{:root,:host{--font-sans:system-ui, -apple-system, \"Segoe UI\", \"PingFang SC\", \"Microsoft YaHei\", \"Noto Sans SC\", sans-serif;--font-serif:Georgia, \"Times New Roman\", \"Songti SC\", \"Noto Serif SC\", \"Source Han Serif SC\", serif;--font-mono:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, \"Liberation Mono\", \"Courier New\", monospace;--color-red-600:oklch(57.7% .245 27.325);--color-amber-300:oklch(87.9% .169 91.605);--color-blue-200:oklch(88.2% .059 254.128);--color-blue-500:oklch(62.3% .214 259.815);--color-blue-700:oklch(48.8% .243 264.376);--color-neutral-200:oklch(92.2% 0 none);--color-black:#000;--color-white:#fff;--spacing:.25rem;--text-xs:.75rem;--text-xs--line-height:calc(1 / .75);--text-sm:.875rem;--text-sm--line-height:calc(1.25 / .875);--font-weight-medium:500;--font-weight-semibold:600;--font-weight-bold:700;--tracking-wide:.025em;--leading-tight:1.25;--radius-sm:.25rem;--radius-md:.375rem;--ease-out:cubic-bezier(0, 0, .2, 1);--ease-in-out:cubic-bezier(.4, 0, .2, 1);--aspect-video:16 / 9;--default-transition-duration:.15s;--default-transition-timing-function:cubic-bezier(.4, 0, .2, 1);--default-font-family:var(--font-sans);--default-mono-font-family:var(--font-mono);--color-tone-dawn:#ffaa7833;--color-tone-day:#fff0;--color-tone-dusk:#ff6e3c3d;--color-tone-night:#0a145080;--color-tone-storm:#0f192d8c;--color-tone-dream:#a078ff42;--color-fx-rain:#c8dcff8c;--color-fx-snow:#ffffffd9;--color-fx-ember:#ff963ce6;--color-fx-flash-white:#fff;--color-fx-flash-red:#dc1e1e;--color-fx-black:#000;--color-fx-glow:#ffe6ff80;--font-story-sans:Arial, sans-serif;--color-brand-400:#d9bc88;--color-brand-700:#8e6c3c}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;tab-size:4;line-height:1.5;font-family:var(--default-font-family,-apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", \"Noto Sans\", Arial, sans-serif, \"Apple Color Emoji\", \"Segoe UI Emoji\", \"Segoe UI Symbol\", \"Noto Color Emoji\");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, \"Liberation Mono\", \"Courier New\", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring:where(:not(iframe)){outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab, red, red)){::placeholder{color:color-mix(in oklab, currentcolor 50%, transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){appearance:button}::file-selector-button{appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}}@layer components{@keyframes vn-shake{0%,to{translate:0;rotate:0deg}15%{translate:calc(var(--vn-i-shake,.7) * -4%) calc(var(--vn-i-shake,.7) * 1.6%);rotate:calc(var(--vn-i-shake,.7) * -.5deg)}35%{translate:calc(var(--vn-i-shake,.7) * 3.6%) calc(var(--vn-i-shake,.7) * -2%);rotate:calc(var(--vn-i-shake,.7) * .4deg)}55%{translate:calc(var(--vn-i-shake,.7) * -2.8%) calc(var(--vn-i-shake,.7) * 2.4%);rotate:calc(var(--vn-i-shake,.7) * -.3deg)}75%{translate:calc(var(--vn-i-shake,.7) * 2%) calc(var(--vn-i-shake,.7) * -1.2%);rotate:calc(var(--vn-i-shake,.7) * .2deg)}}@keyframes vn-zoom{0%,to{scale:1}50%{scale:calc(1 + var(--vn-i-zoom,.6) * .2)}}@keyframes vn-blur{0%,to{filter:blur()}40%,60%{filter:blur(calc(var(--vn-i-blur,.6) * 16px))}}@keyframes vn-glitch{0%,to{filter:none;translate:0}15%{translate:calc(var(--vn-i-glitch,.7) * 3%) 0;filter:hue-rotate(90deg)saturate(2)}30%{translate:calc(var(--vn-i-glitch,.7) * -3.4%) 0;filter:hue-rotate(-60deg)contrast(1.4)}45%{translate:0 calc(var(--vn-i-glitch,.7) * 1.4%);filter:invert(.2)saturate(3)}60%{translate:calc(var(--vn-i-glitch,.7) * 2.4%) 0;filter:hue-rotate(180deg)}80%{translate:calc(var(--vn-i-glitch,.7) * -1.2%) 0;filter:none}}.vn-fx{pointer-events:none;position:absolute;inset:0;overflow:hidden}.vn-fx:before{content:\"\";position:absolute;inset:-10%}@keyframes vn-flash{0%{opacity:0}12%{opacity:var(--vn-i,.9)}to{opacity:0}}@keyframes vn-fade-black{0%{opacity:0}40%,60%{opacity:1}to{opacity:0}}@keyframes vn-ambient{0%{opacity:0}10%,85%{opacity:var(--vn-i,.8)}to{opacity:0}}.vn-fx-flash-white{background:var(--color-fx-flash-white);animation:vn-flash var(--vn-ms,.4s) ease-out forwards}.vn-fx-flash-red{background:var(--color-fx-flash-red);animation:vn-flash var(--vn-ms,.5s) ease-out forwards}.vn-fx-fade-black{background:var(--color-fx-black);animation:vn-fade-black var(--vn-ms,2s) ease-in-out forwards}@keyframes vn-rain-fall{to{background-position:calc(-42px * var(--vn-size,1)) calc(180px * var(--vn-size,1)), calc(-71px * var(--vn-size,1)) calc(260px * var(--vn-size,1))}}.vn-fx-rain{animation:vn-ambient var(--vn-ms,5s) linear forwards}.vn-fx-rain:before{background-image:linear-gradient(105deg, transparent 47%, var(--color-fx-rain) 50%, transparent 53%), linear-gradient(105deg, transparent 48%, var(--color-fx-rain) 50%, transparent 52%);background-size:calc(42px * var(--vn-size,1)) calc(90px * var(--vn-size,1)), calc(71px * var(--vn-size,1)) calc(130px * var(--vn-size,1));animation:vn-rain-fall calc(.45s / var(--vn-speed,1)) linear infinite}@keyframes vn-snow-fall{to{background-position:calc(90px * var(--vn-size,1)) calc(440px * var(--vn-size,1)), calc(-160px * var(--vn-size,1)) calc(570px * var(--vn-size,1))}}.vn-fx-snow{animation:vn-ambient var(--vn-ms,5s) linear forwards}.vn-fx-snow:before{background-image:radial-gradient(circle, var(--color-fx-snow) 0 calc(2px * var(--vn-size,1)), transparent calc(3px * var(--vn-size,1))), radial-gradient(circle, var(--color-fx-snow) 0 calc(3px * var(--vn-size,1)), transparent calc(4px * var(--vn-size,1)));background-size:calc(90px * var(--vn-size,1)) calc(110px * var(--vn-size,1)), calc(160px * var(--vn-size,1)) calc(190px * var(--vn-size,1));animation:vn-snow-fall calc(6s / var(--vn-speed,1)) linear infinite}@keyframes vn-ember-rise{to{background-position:calc(120px * var(--vn-size,1)) calc(-420px * var(--vn-size,1)), calc(-230px * var(--vn-size,1)) calc(-690px * var(--vn-size,1))}}.vn-fx-embers{animation:vn-ambient var(--vn-ms,5s) linear forwards}.vn-fx-embers:before{background-image:radial-gradient(circle, var(--color-fx-ember) 0 calc(2px * var(--vn-size,1)), transparent calc(4px * var(--vn-size,1))), radial-gradient(circle, var(--color-fx-ember) 0 calc(3px * var(--vn-size,1)), transparent calc(5px * var(--vn-size,1)));background-size:calc(120px * var(--vn-size,1)) calc(140px * var(--vn-size,1)), calc(230px * var(--vn-size,1)) calc(230px * var(--vn-size,1));animation:vn-ember-rise calc(5s / var(--vn-speed,1)) linear infinite}@keyframes vn-glow-pulse{50%{opacity:.7;transform:scale(1.12)}}.vn-fx-dream-glow{animation:vn-ambient var(--vn-ms,4s) ease-in-out forwards;mix-blend-mode:screen}.vn-fx-dream-glow:before{background:radial-gradient(circle at 50% 40%, var(--color-fx-glow), transparent calc(65% * var(--vn-size,1)));animation:vn-glow-pulse calc(2.4s / var(--vn-speed,1)) ease-in-out infinite}@keyframes vn-film-flicker{0%,to{opacity:.55}30%{opacity:.85}60%{opacity:.4}}.vn-fx-old-film{animation:vn-ambient var(--vn-ms,6s) linear forwards;-webkit-backdrop-filter:sepia(.8)contrast(1.1)brightness(.95);backdrop-filter:sepia(.8)contrast(1.1)brightness(.95)}.vn-fx-old-film:before{animation:vn-film-flicker calc(.18s / var(--vn-speed,1)) steps(2) infinite;background:repeating-linear-gradient(0deg,#0000001a 0 1px,#0000 1px 4px)}.vn-fx-vignette{animation:vn-ambient var(--vn-ms,3s) linear forwards;background:radial-gradient(ellipse at center, transparent max(0%, calc(70% - var(--vn-size,1) * 25%)), #000000d9 100%)}@keyframes vn-text-shake{25%{translate:1px -1px}50%{translate:-1px 1px}75%{translate:1px 1px}}@keyframes vn-text-wave{50%{translate:0 -.25em}}.vn-text-shake{animation:.12s linear infinite vn-text-shake;display:inline-block}.vn-text-wave{animation:1s ease-in-out infinite vn-text-wave;animation-delay:calc(var(--vn-char,0) * 70ms);display:inline-block}.vn-text-whisper{opacity:.75;font-size:max(18px,.82em);font-style:italic}.vn-text-loud{font-size:1.25em;font-weight:700}.vn-ui-button{color:var(--ui-text);background:var(--ui-bg-accented);border-radius:.375rem;justify-content:center;align-items:center;gap:.375rem;padding:.375rem .625rem;font-size:.875rem;font-weight:500;line-height:1.25;display:inline-flex}@supports (color:color-mix(in lab, red, red)){.vn-ui-button{background:color-mix(in srgb, var(--ui-bg-accented) 60%, transparent)}}.vn-ui-button{box-shadow:inset 0 0 0 1px var(--ui-border-accented);cursor:pointer}.vn-ui-button:hover{background:var(--ui-bg-accented)}.vn-ui-button:focus-visible{outline:2px solid var(--ui-primary);outline-offset:2px}.vn-ui-button[data-icon-only]{padding:.375rem}.vn-ui-button[data-size=lg]{padding:.625rem 1.25rem;font-size:1rem}.vn-ui-button[data-color=primary][data-variant=solid],.vn-ui-button:not([data-color]):not([data-variant]),.vn-ui-button[data-color=primary]:not([data-variant=soft]):not([data-variant=subtle]){color:var(--ui-text-inverted);background:var(--ui-primary);box-shadow:none}.vn-ui-button[data-color=primary][data-variant=soft]{color:var(--ui-primary);background:var(--ui-primary)}@supports (color:color-mix(in lab, red, red)){.vn-ui-button[data-color=primary][data-variant=soft]{background:color-mix(in srgb, var(--ui-primary) 15%, transparent)}}.vn-ui-button[data-color=primary][data-variant=soft]{box-shadow:none}}@layer utilities{.\\@container,.\\[container-type\\:inline-size\\]{container-type:inline-size}.\\[container-type\\:size\\]{container-type:size}.pointer-events-auto{pointer-events:auto}.pointer-events-none{pointer-events:none}.collapse{visibility:collapse}.invisible{visibility:hidden}.visible{visibility:visible}.sr-only{clip-path:inset(50%);white-space:nowrap;border-width:0;width:1px;height:1px;margin:-1px;padding:0;position:absolute;overflow:hidden}.absolute{position:absolute}.fixed{position:fixed}.relative{position:relative}.static{position:static}.inset-0{inset:0}.inset-y-0{inset-block:0}.top-0{top:0}.top-1\\/2{top:50%}.top-\\[1\\.2cqw\\]{top:1.2cqw}.top-\\[2\\%\\]{top:2%}.top-\\[2cqw\\]{top:2cqw}.top-\\[3cqw\\]{top:3cqw}.right-0{right:0}.right-\\[1\\.4cqw\\]{right:1.4cqw}.right-\\[4\\%\\]{right:4%}.bottom-\\[1\\.4cqw\\]{bottom:1.4cqw}.bottom-\\[max\\(16px\\,2\\.5\\%\\)\\]{bottom:max(16px,2.5%)}.bottom-full{bottom:100%}.left-0{left:0}.left-1\\/2{left:50%}.left-\\[4\\%\\]{left:4%}.z-0{z-index:0}.z-10{z-index:10}.z-20{z-index:20}.z-30{z-index:30}.z-40{z-index:40}.z-50{z-index:50}.z-\\[15\\]{z-index:15}.z-\\[36\\]{z-index:36}.z-\\[60\\]{z-index:60}.col-start-1{grid-column-start:1}.row-start-1{grid-row-start:1}.container{width:100%}@media (width>=40rem){.container{max-width:40rem}}@media (width>=48rem){.container{max-width:48rem}}@media (width>=64rem){.container{max-width:64rem}}@media (width>=80rem){.container{max-width:80rem}}@media (width>=96rem){.container{max-width:96rem}}.mt-1{margin-top:var(--spacing)}.mr-2{margin-right:calc(var(--spacing) * 2)}.mb-1{margin-bottom:var(--spacing)}.line-clamp-3{-webkit-line-clamp:3;-webkit-box-orient:vertical;display:-webkit-box;overflow:hidden}.block{display:block}.flex{display:flex}.grid{display:grid}.hidden{display:none}.inline{display:inline}.inline-flex{display:inline-flex}.table{display:table}.aspect-square{aspect-ratio:1}.aspect-video{aspect-ratio:var(--aspect-video)}.size-3\\.5{width:calc(var(--spacing) * 3.5);height:calc(var(--spacing) * 3.5)}.size-8{width:calc(var(--spacing) * 8);height:calc(var(--spacing) * 8)}.size-\\[1\\.6cqw\\]{width:1.6cqw;height:1.6cqw}.size-\\[2\\.2cqw\\]{width:2.2cqw;height:2.2cqw}.size-\\[2\\.4cqw\\]{width:2.4cqw;height:2.4cqw}.size-\\[3\\.2cqw\\]{width:3.2cqw;height:3.2cqw}.size-\\[65\\%\\]{width:65%;height:65%}.size-full{width:100%;height:100%}.h-0\\.5{height:calc(var(--spacing) * .5)}.h-auto{height:auto}.h-dvh{height:100dvh}.h-full{height:100%}.max-h-\\[60vh\\]{max-height:60vh}.max-h-none{max-height:none}.min-h-2\\.5{min-height:calc(var(--spacing) * 2.5)}.min-h-3{min-height:calc(var(--spacing) * 3)}.min-h-4{min-height:calc(var(--spacing) * 4)}.min-h-6{min-height:calc(var(--spacing) * 6)}.min-h-screen{min-height:100vh}.w-1\\/3{width:33.3333%}.w-40{width:calc(var(--spacing) * 40)}.w-\\[10\\%\\]{width:10%}.w-\\[min\\(34rem\\,90\\%\\)\\]{width:min(34rem,90%)}.w-\\[min\\(100vw\\,calc\\(100dvh\\*16\\/9\\)\\)\\]{width:min(100vw,177.778dvh)}.w-auto{width:auto}.w-full{width:100%}.max-w-\\[calc\\(100\\%-24px\\)\\]{max-width:calc(100% - 24px)}.max-w-none{max-width:none}.min-w-0{min-width:0}.min-w-2\\.5{min-width:calc(var(--spacing) * 2.5)}.min-w-3{min-width:calc(var(--spacing) * 3)}.min-w-4{min-width:calc(var(--spacing) * 4)}.min-w-full{min-width:100%}.shrink{flex-shrink:1}.shrink-0{flex-shrink:0}.grow{flex-grow:1}.origin-top-left{transform-origin:0 0}.-translate-x-1\\/2{--tw-translate-x:calc(calc(1 / 2 * 100%) * -1);translate:var(--tw-translate-x) var(--tw-translate-y)}.-translate-y-1\\/2{--tw-translate-y:calc(calc(1 / 2 * 100%) * -1);translate:var(--tw-translate-x) var(--tw-translate-y)}.transform{transform:var(--tw-rotate-x,) var(--tw-rotate-y,) var(--tw-rotate-z,) var(--tw-skew-x,) var(--tw-skew-y,)}.cursor-grab{cursor:grab}.cursor-move{cursor:move}.cursor-nesw-resize{cursor:nesw-resize}.cursor-ns-resize{cursor:ns-resize}.cursor-nwse-resize{cursor:nwse-resize}.cursor-pointer{cursor:pointer}.touch-none{touch-action:none}.resize{resize:both}.grid-cols-\\[auto_1fr\\]{grid-template-columns:auto 1fr}.grid-rows-\\[100\\%\\]{grid-template-rows:100%}.flex-wrap{flex-wrap:wrap}.place-content-center{place-content:center}.place-items-center{place-items:center}.items-center{align-items:center}.items-start{align-items:flex-start}.justify-between{justify-content:space-between}.justify-center{justify-content:center}.justify-end{justify-content:flex-end}.gap-1{gap:var(--spacing)}.gap-1\\.5{gap:calc(var(--spacing) * 1.5)}.gap-2{gap:calc(var(--spacing) * 2)}.gap-3{gap:calc(var(--spacing) * 3)}.gap-4{gap:calc(var(--spacing) * 4)}.gap-\\[0\\.6cqw\\]{gap:.6cqw}.gap-\\[1\\.4cqw\\]{gap:1.4cqw}.gap-\\[1cqw\\]{gap:1cqw}.gap-px{gap:1px}.gap-x-6{column-gap:calc(var(--spacing) * 6)}.gap-y-1{row-gap:var(--spacing)}.self-end{align-self:flex-end}.justify-self-center{justify-self:center}.truncate{text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.overflow-auto{overflow:auto}.overflow-hidden{overflow:hidden}.rounded{border-radius:.25rem}.rounded-\\[1cqw\\]{border-radius:1cqw}.rounded-full{border-radius:2147483647px}.rounded-md{border-radius:var(--radius-md)}.rounded-sm{border-radius:var(--radius-sm)}.border{border-style:var(--tw-border-style);border-width:1px}.border-2{border-style:var(--tw-border-style);border-width:2px}.border-x{border-inline-style:var(--tw-border-style);border-inline-width:1px}.border-dashed{--tw-border-style:dashed;border-style:dashed}.border-\\[color-mix\\(in_oklab\\,var\\(--ui-border-accented\\)_40\\%\\,white\\)\\]{border-color:var(--ui-border-accented)}@supports (color:color-mix(in lab, red, red)){.border-\\[color-mix\\(in_oklab\\,var\\(--ui-border-accented\\)_40\\%\\,white\\)\\]{border-color:color-mix(in oklab,var(--ui-border-accented) 40%,white)}}.border-\\[color-mix\\(in_oklab\\,var\\(--ui-error\\)_55\\%\\,white\\)\\]{border-color:var(--ui-error)}@supports (color:color-mix(in lab, red, red)){.border-\\[color-mix\\(in_oklab\\,var\\(--ui-error\\)_55\\%\\,white\\)\\]{border-color:color-mix(in oklab,var(--ui-error) 55%,white)}}.border-\\[color-mix\\(in_oklab\\,var\\(--ui-info\\)_55\\%\\,white\\)\\]{border-color:var(--ui-info)}@supports (color:color-mix(in lab, red, red)){.border-\\[color-mix\\(in_oklab\\,var\\(--ui-info\\)_55\\%\\,white\\)\\]{border-color:color-mix(in oklab,var(--ui-info) 55%,white)}}.border-\\[color-mix\\(in_oklab\\,var\\(--ui-success\\)_55\\%\\,white\\)\\]{border-color:var(--ui-success)}@supports (color:color-mix(in lab, red, red)){.border-\\[color-mix\\(in_oklab\\,var\\(--ui-success\\)_55\\%\\,white\\)\\]{border-color:color-mix(in oklab,var(--ui-success) 55%,white)}}.border-\\[color-mix\\(in_oklab\\,var\\(--ui-warning\\)_55\\%\\,white\\)\\]{border-color:var(--ui-warning)}@supports (color:color-mix(in lab, red, red)){.border-\\[color-mix\\(in_oklab\\,var\\(--ui-warning\\)_55\\%\\,white\\)\\]{border-color:color-mix(in oklab,var(--ui-warning) 55%,white)}}.border-accented{border-color:var(--ui-border-accented);border-color:var(--ui-bg-accented)}.border-amber-300{border-color:var(--color-amber-300)}.border-default{border-color:var(--ui-border)}.border-error\\/40{border-color:var(--ui-error)}@supports (color:color-mix(in lab, red, red)){.border-error\\/40{border-color:color-mix(in oklab, var(--ui-error) 40%, transparent)}}.border-error\\/60{border-color:var(--ui-error)}@supports (color:color-mix(in lab, red, red)){.border-error\\/60{border-color:color-mix(in oklab, var(--ui-error) 60%, transparent)}}.border-info\\/40{border-color:var(--ui-info)}@supports (color:color-mix(in lab, red, red)){.border-info\\/40{border-color:color-mix(in oklab, var(--ui-info) 40%, transparent)}}.border-info\\/60{border-color:var(--ui-info)}@supports (color:color-mix(in lab, red, red)){.border-info\\/60{border-color:color-mix(in oklab, var(--ui-info) 60%, transparent)}}.border-primary{border-color:var(--ui-primary)}.border-success\\/40{border-color:var(--ui-success)}@supports (color:color-mix(in lab, red, red)){.border-success\\/40{border-color:color-mix(in oklab, var(--ui-success) 40%, transparent)}}.border-success\\/60{border-color:var(--ui-success)}@supports (color:color-mix(in lab, red, red)){.border-success\\/60{border-color:color-mix(in oklab, var(--ui-success) 60%, transparent)}}.border-warning\\/40{border-color:var(--ui-warning)}@supports (color:color-mix(in lab, red, red)){.border-warning\\/40{border-color:color-mix(in oklab, var(--ui-warning) 40%, transparent)}}.border-warning\\/60{border-color:var(--ui-warning)}@supports (color:color-mix(in lab, red, red)){.border-warning\\/60{border-color:color-mix(in oklab, var(--ui-warning) 60%, transparent)}}.border-white{border-color:var(--color-white)}.border-white\\/30{border-color:#ffffff4d}@supports (color:color-mix(in lab, red, red)){.border-white\\/30{border-color:color-mix(in oklab, var(--color-white) 30%, transparent)}}.border-white\\/40{border-color:#fff6}@supports (color:color-mix(in lab, red, red)){.border-white\\/40{border-color:color-mix(in oklab, var(--color-white) 40%, transparent)}}.bg-accented{background-color:var(--ui-bg-accented)}.bg-amber-300\\/10{background-color:#ffd2361a}@supports (color:color-mix(in lab, red, red)){.bg-amber-300\\/10{background-color:color-mix(in oklab, var(--color-amber-300) 10%, transparent)}}.bg-amber-300\\/25{background-color:#ffd23640}@supports (color:color-mix(in lab, red, red)){.bg-amber-300\\/25{background-color:color-mix(in oklab, var(--color-amber-300) 25%, transparent)}}.bg-black{background-color:var(--color-black)}.bg-black\\/50{background-color:#00000080}@supports (color:color-mix(in lab, red, red)){.bg-black\\/50{background-color:color-mix(in oklab, var(--color-black) 50%, transparent)}}.bg-black\\/60{background-color:#0009}@supports (color:color-mix(in lab, red, red)){.bg-black\\/60{background-color:color-mix(in oklab, var(--color-black) 60%, transparent)}}.bg-black\\/70{background-color:#000000b3}@supports (color:color-mix(in lab, red, red)){.bg-black\\/70{background-color:color-mix(in oklab, var(--color-black) 70%, transparent)}}.bg-blue-500\\/10{background-color:#3080ff1a}@supports (color:color-mix(in lab, red, red)){.bg-blue-500\\/10{background-color:color-mix(in oklab, var(--color-blue-500) 10%, transparent)}}.bg-blue-500\\/20{background-color:#3080ff33}@supports (color:color-mix(in lab, red, red)){.bg-blue-500\\/20{background-color:color-mix(in oklab, var(--color-blue-500) 20%, transparent)}}.bg-default{background-color:var(--ui-bg)}.bg-elevated,.bg-elevated\\/40{background-color:var(--ui-bg-elevated)}@supports (color:color-mix(in lab, red, red)){.bg-elevated\\/40{background-color:color-mix(in oklab, var(--ui-bg-elevated) 40%, transparent)}}.bg-error,.bg-error\\/20{background-color:var(--ui-error)}@supports (color:color-mix(in lab, red, red)){.bg-error\\/20{background-color:color-mix(in oklab, var(--ui-error) 20%, transparent)}}.bg-error\\/45{background-color:var(--ui-error)}@supports (color:color-mix(in lab, red, red)){.bg-error\\/45{background-color:color-mix(in oklab, var(--ui-error) 45%, transparent)}}.bg-info\\/20{background-color:var(--ui-info)}@supports (color:color-mix(in lab, red, red)){.bg-info\\/20{background-color:color-mix(in oklab, var(--ui-info) 20%, transparent)}}.bg-info\\/45{background-color:var(--ui-info)}@supports (color:color-mix(in lab, red, red)){.bg-info\\/45{background-color:color-mix(in oklab, var(--ui-info) 45%, transparent)}}.bg-neutral-200{background-color:var(--color-neutral-200)}.bg-primary,.bg-primary\\/10{background-color:var(--ui-primary)}@supports (color:color-mix(in lab, red, red)){.bg-primary\\/10{background-color:color-mix(in oklab, var(--ui-primary) 10%, transparent)}}.bg-primary\\/20{background-color:var(--ui-primary)}@supports (color:color-mix(in lab, red, red)){.bg-primary\\/20{background-color:color-mix(in oklab, var(--ui-primary) 20%, transparent)}}.bg-red-600\\/90{background-color:#e40014e6}@supports (color:color-mix(in lab, red, red)){.bg-red-600\\/90{background-color:color-mix(in oklab, var(--color-red-600) 90%, transparent)}}.bg-success\\/10{background-color:var(--ui-success)}@supports (color:color-mix(in lab, red, red)){.bg-success\\/10{background-color:color-mix(in oklab, var(--ui-success) 10%, transparent)}}.bg-success\\/20{background-color:var(--ui-success)}@supports (color:color-mix(in lab, red, red)){.bg-success\\/20{background-color:color-mix(in oklab, var(--ui-success) 20%, transparent)}}.bg-success\\/45{background-color:var(--ui-success)}@supports (color:color-mix(in lab, red, red)){.bg-success\\/45{background-color:color-mix(in oklab, var(--ui-success) 45%, transparent)}}.bg-tone-dawn{background-color:var(--color-tone-dawn)}.bg-tone-day{background-color:var(--color-tone-day)}.bg-tone-dream{background-color:var(--color-tone-dream)}.bg-tone-dusk{background-color:var(--color-tone-dusk)}.bg-tone-night{background-color:var(--color-tone-night)}.bg-tone-storm{background-color:var(--color-tone-storm)}.bg-transparent{background-color:#0000}.bg-warning\\/20{background-color:var(--ui-warning)}@supports (color:color-mix(in lab, red, red)){.bg-warning\\/20{background-color:color-mix(in oklab, var(--ui-warning) 20%, transparent)}}.bg-warning\\/45{background-color:var(--ui-warning)}@supports (color:color-mix(in lab, red, red)){.bg-warning\\/45{background-color:color-mix(in oklab, var(--ui-warning) 45%, transparent)}}.bg-white{background-color:var(--color-white)}.bg-white\\/10{background-color:#ffffff1a}@supports (color:color-mix(in lab, red, red)){.bg-white\\/10{background-color:color-mix(in oklab, var(--color-white) 10%, transparent)}}.bg-\\[repeating-linear-gradient\\(-45deg\\,var\\(--ui-bg-accented\\)_0_12px\\,var\\(--ui-border-accented\\)_12px_24px\\)\\]{background-image:repeating-linear-gradient(-45deg,var(--ui-bg-accented) 0 12px,var(--ui-border-accented) 12px 24px)}.bg-\\[repeating-linear-gradient\\(-45deg\\,var\\(--ui-bg-elevated\\)_0_12px\\,var\\(--ui-bg-accented\\)_12px_24px\\)\\]{background-image:repeating-linear-gradient(-45deg,var(--ui-bg-elevated) 0 12px,var(--ui-bg-accented) 12px 24px)}.object-contain{object-fit:contain}.object-cover{object-fit:cover}.p-0{padding:0}.p-1{padding:var(--spacing)}.p-2{padding:calc(var(--spacing) * 2)}.p-3{padding:calc(var(--spacing) * 3)}.p-6{padding:calc(var(--spacing) * 6)}.p-\\[1\\.5cqw\\]{padding:1.5cqw}.p-\\[2\\.4cqw\\]{padding:2.4cqw}.p-\\[3cqw\\]{padding:3cqw}.px-2{padding-inline:calc(var(--spacing) * 2)}.px-2\\.5{padding-inline:calc(var(--spacing) * 2.5)}.px-\\[1\\.4cqw\\]{padding-inline:1.4cqw}.px-\\[2cqw\\]{padding-inline:2cqw}.py-0\\.5{padding-block:calc(var(--spacing) * .5)}.py-1{padding-block:var(--spacing)}.py-\\[0\\.4cqw\\]{padding-block:.4cqw}.py-\\[0\\.6cqw\\]{padding-block:.6cqw}.pr-1{padding-right:var(--spacing)}.text-center{text-align:center}.text-left{text-align:left}.font-mono{font-family:var(--font-mono)}.font-sans{font-family:var(--font-sans)}.text-sm{font-size:var(--text-sm);line-height:var(--tw-leading,var(--text-sm--line-height))}.text-xs{font-size:var(--text-xs);line-height:var(--tw-leading,var(--text-xs--line-height))}.text-\\[1\\.4cqw\\]{font-size:1.4cqw}.text-\\[1\\.6cqw\\]{font-size:1.6cqw}.text-\\[1\\.8cqw\\]{font-size:1.8cqw}.text-\\[2\\.2cqw\\]{font-size:2.2cqw}.text-\\[2\\.6cqw\\]{font-size:2.6cqw}.leading-none{--tw-leading:1;line-height:1}.leading-tight{--tw-leading:var(--leading-tight);line-height:var(--leading-tight)}.font-bold{--tw-font-weight:var(--font-weight-bold);font-weight:var(--font-weight-bold)}.font-medium{--tw-font-weight:var(--font-weight-medium);font-weight:var(--font-weight-medium)}.font-semibold{--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}.tracking-wide{--tw-tracking:var(--tracking-wide);letter-spacing:var(--tracking-wide)}.break-words{overflow-wrap:break-word}.whitespace-nowrap{white-space:nowrap}.whitespace-pre{white-space:pre}.whitespace-pre-wrap{white-space:pre-wrap}.text-blue-700{color:var(--color-blue-700)}.text-default{color:var(--ui-text)}.text-highlighted{color:var(--ui-text-highlighted)}.text-muted{color:var(--ui-text-muted)}.text-primary{color:var(--ui-primary)}.text-success{color:var(--ui-success)}.text-white{color:var(--color-white)}.text-white\\/70{color:#ffffffb3}@supports (color:color-mix(in lab, red, red)){.text-white\\/70{color:color-mix(in oklab, var(--color-white) 70%, transparent)}}.text-white\\/80{color:#fffc}@supports (color:color-mix(in lab, red, red)){.text-white\\/80{color:color-mix(in oklab, var(--color-white) 80%, transparent)}}.lowercase{text-transform:lowercase}.uppercase{text-transform:uppercase}.italic{font-style:italic}.opacity-75{opacity:.75}.opacity-80{opacity:.8}.opacity-100{opacity:1}.shadow{--tw-shadow:0 1px 3px 0 var(--tw-shadow-color,#0000001a), 0 1px 2px -1px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-\\[0_0_0_1px_rgb\\(0_0_0\\/0\\.45\\)\\]{--tw-shadow:0 0 0 1px var(--tw-shadow-color,#00000073);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-lg{--tw-shadow:0 10px 15px -3px var(--tw-shadow-color,#0000001a), 0 4px 6px -4px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.ring,.ring-1{--tw-ring-shadow:var(--tw-ring-inset,) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.ring-2{--tw-ring-shadow:var(--tw-ring-inset,) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.ring-blue-500\\/60{--tw-ring-color:#3080ff99}@supports (color:color-mix(in lab, red, red)){.ring-blue-500\\/60{--tw-ring-color:color-mix(in oklab, var(--color-blue-500) 60%, transparent)}}.ring-primary\\/30{--tw-ring-color:var(--ui-primary)}@supports (color:color-mix(in lab, red, red)){.ring-primary\\/30{--tw-ring-color:color-mix(in oklab, var(--ui-primary) 30%, transparent)}}.ring-success\\/30{--tw-ring-color:var(--ui-success)}@supports (color:color-mix(in lab, red, red)){.ring-success\\/30{--tw-ring-color:color-mix(in oklab, var(--ui-success) 30%, transparent)}}.ring-white{--tw-ring-color:var(--color-white)}.outline{outline-style:var(--tw-outline-style);outline-width:1px}.outline-3{outline-style:var(--tw-outline-style);outline-width:3px}.outline-primary{outline-color:var(--ui-primary)}.blur{--tw-blur:blur(8px);filter:var(--tw-blur,) var(--tw-brightness,) var(--tw-contrast,) var(--tw-grayscale,) var(--tw-hue-rotate,) var(--tw-invert,) var(--tw-saturate,) var(--tw-sepia,) var(--tw-drop-shadow,)}.invert{--tw-invert:invert(100%);filter:var(--tw-blur,) var(--tw-brightness,) var(--tw-contrast,) var(--tw-grayscale,) var(--tw-hue-rotate,) var(--tw-invert,) var(--tw-saturate,) var(--tw-sepia,) var(--tw-drop-shadow,)}.filter{filter:var(--tw-blur,) var(--tw-brightness,) var(--tw-contrast,) var(--tw-grayscale,) var(--tw-hue-rotate,) var(--tw-invert,) var(--tw-saturate,) var(--tw-sepia,) var(--tw-drop-shadow,)}.transition{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to,opacity,box-shadow,transform,translate,scale,rotate,filter,-webkit-backdrop-filter,backdrop-filter,display,content-visibility,overlay,pointer-events;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[left\\,bottom\\,height\\,filter\\]{transition-property:left,bottom,height,filter;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-colors{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-opacity{transition-property:opacity;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.duration-1000{--tw-duration:1s;transition-duration:1s}.ease-in-out{--tw-ease:var(--ease-in-out);transition-timing-function:var(--ease-in-out)}.ease-out{--tw-ease:var(--ease-out);transition-timing-function:var(--ease-out)}.will-change-transform{will-change:transform}.outline-none{--tw-outline-style:none;outline-style:none}.select-none{-webkit-user-select:none;user-select:none}.\\[pause\\:800\\]{pause:800}.\\[pause\\:N\\]{pause:N}.\\[pause\\:ms\\]{pause:ms}.ring-inset{--tw-ring-inset:inset}@media (hover:hover){.hover\\:bg-primary\\/40:hover{background-color:var(--ui-primary)}@supports (color:color-mix(in lab, red, red)){.hover\\:bg-primary\\/40:hover{background-color:color-mix(in oklab, var(--ui-primary) 40%, transparent)}}.hover\\:bg-white\\/10:hover{background-color:#ffffff1a}@supports (color:color-mix(in lab, red, red)){.hover\\:bg-white\\/10:hover{background-color:color-mix(in oklab, var(--color-white) 10%, transparent)}}.hover\\:outline-2:hover{outline-style:var(--tw-outline-style);outline-width:2px}.hover\\:outline-primary:hover,.hover\\:outline-primary\\/60:hover{outline-color:var(--ui-primary)}@supports (color:color-mix(in lab, red, red)){.hover\\:outline-primary\\/60:hover{outline-color:color-mix(in oklab, var(--ui-primary) 60%, transparent)}}}.focus-visible\\:bg-primary\\/60:focus-visible{background-color:var(--ui-primary)}@supports (color:color-mix(in lab, red, red)){.focus-visible\\:bg-primary\\/60:focus-visible{background-color:color-mix(in oklab, var(--ui-primary) 60%, transparent)}}.focus-visible\\:outline-none:focus-visible{--tw-outline-style:none;outline-style:none}.active\\:cursor-grabbing:active{cursor:grabbing}@media (width>=40rem){.sm\\:flex{display:flex}.sm\\:items-center{align-items:center}.sm\\:justify-between{justify-content:space-between}.sm\\:gap-3{gap:calc(var(--spacing) * 3)}}@media (prefers-color-scheme:dark){.dark\\:text-blue-200{color:var(--color-blue-200)}}}.vn-bg-cut-enter-active,.vn-bg-cut-leave-active{transition:none}.vn-bg-cut-leave-active{opacity:0}.vn-bg-blur-enter-active,.vn-bg-blur-leave-active{transition:opacity var(--vn-fade,.4s) ease, filter var(--vn-fade,.4s) ease, transform var(--vn-fade,.4s) ease}.vn-bg-blur-enter-from,.vn-bg-blur-leave-to{opacity:0;filter:blur(1.4cqw);transform:scale(1.06)}.vn-portrait-cut-enter-active,.vn-portrait-cut-leave-active{transition:none}.vn-portrait-fade-leave-active{transition:opacity var(--vn-fade,.4s) ease-in-out}.vn-portrait-fade-enter-active{transition:opacity var(--vn-fade,.4s) ease-in-out var(--vn-portrait-enter-delay,0s)}.vn-portrait-fade-enter-from,.vn-portrait-fade-leave-to{opacity:0}.vn-portrait-slide-leave-active{transition:opacity var(--vn-fade,.4s) ease-in-out, transform var(--vn-fade,.4s) ease-in-out}.vn-portrait-slide-enter-active{transition:opacity var(--vn-fade,.4s) ease-in-out var(--vn-portrait-enter-delay,0s), transform var(--vn-fade,.4s) ease-in-out var(--vn-portrait-enter-delay,0s)}[data-enter-delayed=true]>.vn-portrait-cut-enter-from{opacity:0}[data-enter-delayed=true]>.vn-portrait-cut-enter-active{transition:opacity 0s linear var(--vn-portrait-enter-delay,0s)}.vn-portrait-slide-enter-from,.vn-portrait-slide-leave-to{opacity:0;transform:translateX(var(--vn-slide,0%))}.vn-expr-enter-active,.vn-expr-leave-active{transition:opacity .25s}.vn-expr-enter-from,.vn-expr-leave-to{opacity:0}.vn-expr-inout-enter-active{transition:opacity .25s}.vn-expr-inout-enter-from{opacity:0}@media (prefers-reduced-motion:reduce){.vn-expr-inout-enter-active{transition:none}}.vn-fade-enter-active,.vn-fade-leave-active{transition:opacity var(--vn-fade,.4s) ease}.vn-fade-enter-from,.vn-fade-leave-to{opacity:0}.vn-backdrop{transition:filter var(--vn-fade,.4s) ease, transform var(--vn-fade,.4s) ease}@media (prefers-reduced-motion:reduce){.vn-backdrop{transition:none}}.vn-story-panel{--vn-story-font:var(--font-serif);z-index:20;font-family:var(--vn-story-font);overflow-wrap:anywhere;text-align:var(--vn-text-align,left);scrollbar-width:thin;max-height:74%;position:absolute;overflow:clip auto}.vn-story-panel--line{text-wrap:pretty;width:63.4%;min-height:5.98cqw;padding:2.27cqw 1.675cqw 1.675cqw;font-size:clamp(20px,1.5354cqw,32px);line-height:1.4;left:50%;overflow:visible;transform:translate(-50%)}.vn-story-panel--line[data-position=top]{top:8.18%}.vn-story-panel--line[data-position=bottom]{bottom:max(9.5%,3.6cqw)}.vn-story-panel--framed{--vn-border-width:max(2px, .119617cqw);border:var(--vn-border-width) solid;box-shadow:0 1.435cqw .718cqw -1.136cqw #000000a8,0 .897cqw 1.495cqw #0003,0 1.495cqw .598cqw #0003,inset 0 .239cqw .239cqw #00000040}.vn-story-panel--framed[data-gradient-border=true]{background-clip:padding-box;overflow:visible}.vn-story-panel--framed[data-gradient-border=true]:before{content:\"\";inset:calc(-1 * var(--vn-border-width));border-radius:inherit;padding:var(--vn-border-width);pointer-events:none;-webkit-mask-composite:xor;-webkit-mask-source-type:auto,auto;-webkit-mask-composite:xor;-webkit-mask-source-type:auto,auto;background:linear-gradient(#eec68bcc 0%,#f2d09ecc 19.714%,#fff1dccc 32.695%,#f2cf9ccc 44.233%,#9c8768cc 100%);position:absolute;-webkit-mask-image:linear-gradient(#fff 0 0),linear-gradient(#fff 0 0);mask-image:linear-gradient(#fff 0 0),linear-gradient(#fff 0 0);-webkit-mask-position:0 0,0 0;mask-position:0 0,0 0;-webkit-mask-size:auto,auto;mask-size:auto,auto;-webkit-mask-repeat:repeat,repeat;mask-repeat:repeat,repeat;-webkit-mask-clip:content-box,border-box;mask-clip:content-box,border-box;-webkit-mask-origin:content-box,border-box;mask-origin:content-box,border-box;-webkit-mask-composite:xor;mask-composite:exclude;-webkit-mask-source-type:auto,auto;mask-mode:match-source,match-source}.vn-story-panel--rounded{border-radius:max(4px,.359cqw)}.vn-story-panel--square{border-radius:0}.vn-story-panel--round{border-radius:1.2cqw}.vn-dialog-content{align-items:flex-start;gap:1.435cqw;display:flex}.vn-dialog-content--right{flex-direction:row-reverse}.vn-story-text{min-width:0;font:inherit;line-height:inherit;text-align:inherit;flex:1}.vn-story-text p{margin:0}.vn-dialog-face{aspect-ratio:1;background:#12151ad9;border:1px solid #9c876866;border-radius:.239cqw;flex:0 0 clamp(32px,6.58cqw,110px);width:clamp(32px,6.58cqw,110px);overflow:hidden}.vn-speaker-badge{overflow-wrap:anywhere;border:max(2px,.16cqw) solid;border-radius:.239cqw;max-width:calc(100% - 3.35cqw);padding:.24cqw .598cqw;font-size:clamp(16px,1.316cqw,26px);font-weight:600;line-height:1.2;position:absolute;top:-1.316cqw;left:1.675cqw}.vn-speaker-badge--plain{background:0 0!important;border-color:#0000!important}.vn-speaker-badge[data-corners=square]{border-radius:0}.vn-speaker-badge[data-corners=round]{border-radius:1.2cqw}.vn-story-panel--line .vn-story-text{scrollbar-width:thin;max-height:32cqw;overflow-y:auto}.vn-continue-arrow{opacity:.7;font-size:max(16px,.9em);position:absolute;bottom:.3cqw;right:.6cqw}.vn-story-panel--narration{text-shadow:0 .299cqw .239cqw #00000040;text-wrap:pretty;width:59.81%;font-size:clamp(20px,1.7746cqw,36px);line-height:1.6;left:20.095%}.vn-story-panel--narration[data-mode=standard][data-position=top]{top:10.52%}.vn-story-panel--narration[data-mode=standard][data-position=bottom]{bottom:max(15.3%,40px)}.vn-story-panel--narration[data-mode=long]{transform:translateY(-50%)}.vn-story-panel--narration[data-mode=long][data-position=top]{top:43.9%}.vn-story-panel--narration[data-mode=long][data-position=bottom]{top:56.1%}.vn-story-panel--narration[data-mode=long][data-horizontal-align=left]{left:7.18%}.vn-story-panel--narration[data-mode=long][data-horizontal-align=right]{left:auto;right:7.18%}.vn-story-panel--narration.vn-story-panel--framed{padding:1.675cqw}.vn-narration-treatment{--vn-treatment-direction:to bottom;--vn-treatment-blur:.457536cqw;--vn-treatment-dark:.8;--vn-treatment-mid:.63;--vn-treatment-mid-stop:16.8292%;--vn-treatment-clear-stop:82.6955%;pointer-events:none;z-index:19;width:100%;height:31.46%;position:absolute;top:0;left:0}.vn-narration-treatment[data-position=bottom]{--vn-treatment-direction:to top;top:auto;bottom:0}.vn-narration-treatment[data-mode=standard][data-position=bottom]{--vn-treatment-mid-stop:19.1647%;--vn-treatment-clear-stop:90%}.vn-narration-treatment[data-mode=long]{height:76.09%}.vn-narration-treatment[data-mode=long][data-horizontal-align=left],.vn-narration-treatment[data-mode=long][data-horizontal-align=right]{--vn-treatment-dark:.6;--vn-treatment-mid:.5;width:76.5%;height:100%;top:0;bottom:0}.vn-narration-treatment[data-mode=long][data-horizontal-align=left]{--vn-treatment-direction:to right}.vn-narration-treatment[data-mode=long][data-horizontal-align=right]{--vn-treatment-direction:to left;left:auto;right:0}.vn-narration-blur-band,.vn-narration-shade{position:absolute;inset:0}.vn-narration-blur-band,.vn-narration-shade,.vn-story-panel--narration .vn-story-text[data-fade=true]{opacity:1;transition:opacity .9s ease-in-out}.vn-narration-shade{transition-delay:.2s}@starting-style{.vn-narration-blur-band,.vn-narration-shade,.vn-story-panel--narration .vn-story-text[data-fade=true]{opacity:0}}@media (prefers-reduced-motion:reduce){.vn-narration-blur-band,.vn-narration-shade,.vn-story-panel--narration .vn-story-text[data-fade=true]{transition:none}}.vn-narration-shade{background:linear-gradient(var(--vn-treatment-direction), rgb(0 0 0/var(--vn-treatment-dark)) 0%, rgb(0 0 0/var(--vn-treatment-mid)) var(--vn-treatment-mid-stop), #0000 var(--vn-treatment-clear-stop))}@container (width<=640px){.vn-story-panel--narration[data-mode=long][data-position=top]{max-height:60%;top:calc(44% - 17.6px)}.vn-story-panel--narration[data-mode=long][data-position=bottom]{max-height:60%;top:calc(56% - 22.4px)}.vn-story-panel--line{width:88%;padding:3cqw 2cqw 2cqw}.vn-story-panel--narration{width:82%;left:9%}.vn-story-panel--narration[data-mode=long][data-horizontal-align=left]{left:7.18%}.vn-story-panel--narration[data-mode=long][data-horizontal-align=right]{right:7.18%}}.vn-background-selection{pointer-events:none;z-index:50;outline-offset:-3px;position:absolute;inset:0}.vn-editor-stage:has([data-stage-background]:hover)>.vn-background-selection:not([data-selected=true]){outline:2px solid var(--ui-primary)}@supports (color:color-mix(in lab, red, red)){.vn-editor-stage:has([data-stage-background]:hover)>.vn-background-selection:not([data-selected=true]){outline:2px solid color-mix(in srgb, var(--ui-primary) 60%, transparent)}}.vn-editor-stage>.vn-background-selection[data-selected=true]{outline:3px solid var(--ui-primary)}.vn-story-panel--line[data-mode=bubble]{flex-direction:column;gap:max(6px,.4785cqw);width:max-content;min-width:min(max(180px,16.746cqw),100% - 32px);max-width:min(max(240px,24.82cqw),100% - 32px);min-height:0;max-height:calc(100% - min(40px,18cqh) - 32px);padding:max(10px,1.316cqw) max(12px,1.495cqw);font-size:clamp(18px,1.1962cqw,24px);line-height:1.3;display:flex;bottom:auto;transform:translate(0)}.vn-story-panel--line[data-mode=bubble] .vn-speaker-badge{color:#9c8768;background:0 0;border:0;border-radius:0;flex:none;max-width:100%;padding:0;font-size:clamp(16px,1.0766cqw,22px);position:static}.vn-story-panel--line[data-mode=bubble] .vn-dialog-content{scrollbar-width:thin;min-height:0;overflow-y:auto}.vn-story-panel--line[data-mode=bubble] .vn-story-text{max-height:none;overflow:visible}.vn-bubble-tail{inset:calc(-1 * var(--vn-border-width));width:calc(100% + 2 * var(--vn-border-width));height:calc(100% + 2 * var(--vn-border-width));pointer-events:none;fill:var(--vn-panel-border);fill-opacity:.6;stroke:none;stroke-linejoin:round;position:absolute;overflow:visible}.vn-story-panel--line[data-mode=bubble][data-bubble-entrance=waiting]{opacity:0;pointer-events:none;transition:none;translate:0 6px}.vn-story-panel--line[data-mode=bubble][data-bubble-entrance=entering]{opacity:1;transition:opacity var(--vn-bubble-enter-duration) ease-out, translate var(--vn-bubble-enter-duration) ease-out;translate:0}@media (prefers-reduced-motion:reduce){.vn-story-panel--line[data-mode=bubble][data-bubble-entrance]{opacity:1;transition:none;translate:none}}.vn-story-panel[data-box-entrance][data-position=top]{--vn-box-from:calc(max(10px, 1.2cqw) * -1)}.vn-story-panel[data-box-entrance][data-position=bottom]{--vn-box-from:max(10px, 1.2cqw)}.vn-story-panel[data-box-entrance=waiting]{opacity:0;translate:0 var(--vn-box-from,0);pointer-events:none;transition:none}.vn-story-panel[data-box-entrance=entering]{opacity:1;transition:opacity calc(var(--vn-box-enter-duration) * .7) ease-out, translate var(--vn-box-enter-duration) ease-out;translate:0}@media (prefers-reduced-motion:reduce){.vn-story-panel[data-box-entrance]{opacity:1;transition:none;translate:none}}.vn-story-panel--line[data-mode=bubble].vn-story-panel--framed{--vn-border-width:max(2px, .0598cqw)}.vn-story-panel--line[data-mode=bubble][data-gradient-border=true]:before{background:linear-gradient(#ffe8c599,#eec68b99)}.vn-story-panel--line[data-mode=bubble] .vn-story-text{opacity:.9}.vn-story-panel--line[data-mode=bubble] .vn-speaker-badge{color:#eec68bcc}.vn-story-panel--line[data-mode=bubble].vn-story-panel--rounded{border-radius:max(4px,.359cqw)}.vn-story-panel--line[data-mode=bubble][data-bubble-entrance=ready],.vn-story-panel--line[data-mode=bubble][data-bubble-entrance=skipped]{opacity:1;transition:none;translate:none}.vn-stage-heading{pointer-events:none;z-index:35;white-space:nowrap;text-overflow:ellipsis;max-width:calc(100% - 140px);font:.7177cqw/1.25 var(--font-story-sans);letter-spacing:.2em;text-transform:uppercase;color:#ffffff80;text-shadow:0 1px 4px #000;position:absolute;top:max(12px,1.675cqw);left:max(12px,1.914cqw);overflow:hidden}.vn-stage-progress{z-index:40;box-sizing:border-box;cursor:help;background:#181e28;border:0;border-radius:999px;place-items:center;width:5.20335cqw;height:1.01675cqw;padding:0;display:grid;position:absolute;top:1.3744cqw;right:1.555cqw;box-shadow:inset 0 0 0 .0598cqw #00000080}.vn-stage-progress:focus-visible{outline-offset:3px;outline:2px solid #eec68b}.vn-stage-progress-track{background:#3e4650;border-radius:999px;width:4.36603cqw;height:.35885cqw;display:block;overflow:hidden;box-shadow:inset 0 1px 1px #0000004d}.vn-stage-progress-track>span{border-radius:inherit;background:linear-gradient(90deg,#bbb,#999);height:100%;transition:width .35s ease-out;display:block;box-shadow:inset 0 0 0 .0598cqw #d1d1d1}.vn-stage-progress-track>span[data-complete=true]{background:linear-gradient(90deg,#eec68b,#ffe9cb);box-shadow:inset 0 0 0 .0598cqw #fff1de}.vn-stage-progress-details{background:var(--ui-bg);width:max-content;max-width:min(300px,80cqw);box-shadow:0 0 0 1px var(--ui-border);color:var(--ui-text-highlighted);font:var(--text-xs)/var(--text-xs--line-height) var(--font-sans);border-radius:4px;padding:6px 10px;position:absolute;top:calc(100% + 8px);right:0}.vn-scene-corner{pointer-events:none;z-index:30;text-align:left;color:#fff;opacity:.7;border-left:.2392cqw solid #9c8768;row-gap:.42cqw;max-width:min(30%,360px);padding:.7177cqw 0 .7177cqw 1.1354cqw;display:grid;position:absolute;bottom:max(16px,1.555cqw);left:max(12px,1.435cqw)}.vn-scene-corner-label{font:600 .5981cqw/1.2 var(--font-story-sans);letter-spacing:.34em;text-transform:uppercase;color:#eec68b;opacity:.8}.vn-scene-corner-title{overflow-wrap:anywhere;min-width:0;max-width:min(100%,13.5167cqw);font:1.546cqw/1.143 var(--vn-scene-title-font,var(--font-serif));opacity:.8}.vn-scene-corner-subtitle{font:.7775cqw/1.231 var(--font-story-sans);color:#fffc;opacity:.8}.vn-stage-continue{pointer-events:none;z-index:35;text-align:center;-webkit-backdrop-filter:blur(12px);color:#fff3e2c4;max-width:40%;font:600 11px/1.3 var(--font-story-sans);letter-spacing:.16em;text-transform:uppercase;opacity:0;transform-origin:50%;--vn-continue-cycle:1.1s;--vn-continue-delay:.9s;background:#080a0e33;border-radius:6px;padding:7px 12px;transition:opacity .3s ease-out;position:absolute;bottom:max(22px,4%);left:50%;transform:translate(-50%)}.vn-stage-continue:after{content:\"\";border-inline:7px solid #0000;border-top:7px solid #f4efe5;margin-left:-7px;position:absolute;top:calc(100% + 2px);left:50%}.vn-stage-continue[data-ready=true]{opacity:1;animation:vn-continue-pulse var(--vn-continue-cycle) ease-in-out var(--vn-continue-delay) infinite;transition-duration:.9s;transition-timing-function:ease-in-out}.vn-stage-continue[data-ready=true]:after{animation:vn-continue-bob var(--vn-continue-cycle) ease-in-out var(--vn-continue-delay) infinite}@keyframes vn-continue-pulse{0%,to{opacity:1;transform:scale(1)translate(-50%)}50%{opacity:.9;color:#fff;transform:scale(1)translate(-50%)}}@keyframes vn-continue-bob{0%,to{transform:translateY(0)}50%{transform:translateY(3px)}}.vn-stage-continue-compact{display:none}@container (width<=1000px){.vn-scene-corner-subtitle{display:none}}@container (width<=640px){:is(:is(.vn-player,.vn-editor-stage)[data-stage-layout=classic]:has(.vn-stage-heading) .vn-story-panel--narration[data-mode=standard][data-position=top],:is(.vn-player,.vn-editor-stage)[data-stage-layout=classic]:has(.vn-stage-heading) .vn-story-panel--line:not([data-mode=bubble])[data-position=top]){top:max(10.52%,28px)}.vn-stage-heading{letter-spacing:.06em;max-width:calc(100% - 120px);top:12px}.vn-scene-corner{max-width:30%;padding-left:8px}.vn-scene-corner-label{display:none}.vn-scene-corner-title{white-space:nowrap;text-overflow:ellipsis;overflow:hidden}.vn-stage-continue-full{display:none}.vn-stage-continue-compact{display:inline}.vn-stage-continue{max-width:30%}}:is(.vn-player,.vn-editor-stage)[data-stage-layout=corners] .vn-scene-corner{top:max(12px,1.675cqw);bottom:auto}:is(.vn-player,.vn-editor-stage)[data-stage-layout=corners] .vn-toolbar{top:1.4cqw;bottom:auto}:is(.vn-player,.vn-editor-stage)[data-stage-layout=corners] .vn-stage-heading{max-width:28%;top:auto;bottom:max(16px,1.255cqw);left:max(12px,1.435cqw)}:is(.vn-player,.vn-editor-stage)[data-stage-layout=corners] .vn-stage-progress{top:auto;bottom:max(16px,1.155cqw);right:max(12px,1.335cqw)}:is(.vn-player,.vn-editor-stage)[data-stage-layout=corners] .vn-stage-progress-details{top:auto;bottom:calc(100% + 8px)}@container (width<=640px){:is(.vn-player,.vn-editor-stage)[data-stage-layout=corners] .vn-stage-heading{bottom:12px}:is(.vn-player,.vn-editor-stage)[data-stage-layout=corners] .vn-story-panel--narration[data-mode=standard][data-position=top]{top:max(10.52%,44px)}:is(.vn-player,.vn-editor-stage)[data-stage-layout=corners] .vn-story-panel--line:not([data-mode=bubble])[data-position=top]{top:max(8.18%,44px)}}@media (prefers-reduced-motion:reduce){.vn-stage-progress-track>span,.vn-stage-continue,.vn-stage-continue[data-ready=true],.vn-stage-continue[data-ready=true]:after{transition:none;animation:none}}.vn-scene-opening{pointer-events:none;z-index:25;place-items:center;display:grid;position:absolute;inset:0}.vn-scene-opening-blur,.vn-scene-opening-shade{position:absolute;inset:0}.vn-scene-opening-blur{-webkit-backdrop-filter:blur(.35885cqw);transition:backdrop-filter var(--vn-scene-enter) ease-in-out}.vn-scene-opening-shade{opacity:1;transition:opacity var(--vn-scene-enter) ease-in-out var(--vn-scene-shade-delay);background:#0000004d}.vn-scene-opening-copy{text-align:center;color:#fff;opacity:1;filter:blur();width:100%;max-width:38cqw;max-height:80%;transition:opacity var(--vn-scene-text-enter) ease-in-out var(--vn-scene-text-delay), transform var(--vn-scene-text-enter) ease-in-out var(--vn-scene-text-delay), filter var(--vn-scene-text-enter) ease-in-out var(--vn-scene-text-delay);justify-items:center;margin-top:-5cqh;display:grid;position:relative;overflow-y:auto;transform:translateY(0)}.vn-scene-opening-label{font:600 max(10px, .7177cqw)/1.25 var(--font-story-sans);letter-spacing:.34em;text-transform:uppercase;color:#eec68b;opacity:.8;margin-bottom:2.25cqw;font-weight:600}.vn-scene-opening-title{overflow-wrap:anywhere;width:100%;font:max(28px, 5.0239cqw)/.95238 var(--vn-scene-title-font,var(--font-serif));padding-bottom:.14em}.vn-scene-opening-subtitle{font:max(14px, .95694cqw)/1.1875 var(--font-story-sans);color:#fff9;margin-top:1.9139cqw}.vn-scene-opening:is([data-shown=false],.vn-scene-opening-leave-to) .vn-scene-opening-blur{-webkit-backdrop-filter:blur()}.vn-scene-opening:is([data-shown=false],.vn-scene-opening-leave-to) .vn-scene-opening-shade{opacity:0}.vn-scene-opening:is([data-shown=false],.vn-scene-opening-leave-to) .vn-scene-opening-copy{opacity:0;filter:blur(1.5px);transform:translateY(3px)}.vn-scene-opening[data-shown=false]>*,.vn-scene-opening.vn-scene-opening-leave-active>*{transition-duration:var(--vn-scene-exit);transition-delay:0s}.vn-scene-opening[data-instant=true]>*{transition:none}.vn-scene-corner-enter-active{transition:opacity .7s ease-in-out}.vn-scene-corner-leave-active{transition:opacity .3s ease-out}.vn-scene-corner-enter-from,.vn-scene-corner-leave-to{opacity:0}.vn-question{z-index:35;-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px);background:#0006;place-items:center;padding:4cqw;animation:.5s ease-in-out both vn-question-shade-in;display:grid;position:absolute;inset:0;overflow-y:auto}@keyframes vn-question-shade-in{0%{background-color:#0000}to{background-color:#0009}}.vn-question[data-static=true]{animation:none}.vn-question-prompt,.vn-question-answer{animation:vn-question-rise var(--vn-choice-in,.4s) ease-out calc(var(--vn-choice-in-delay,.2s) + var(--vn-choice-in-step,.1s) * var(--i,0)) both}@keyframes vn-question-rise{0%{opacity:0;transform:translateY(1.2cqw)}}.vn-question[data-static=true] .vn-question-prompt,.vn-question[data-static=true] .vn-question-answer{animation:none}.vn-question-leave-active,.vn-question[data-leaving=true]{pointer-events:none;animation:vn-question-shade-out var(--vn-choice-fade,.25s) ease-in-out var(--vn-choice-hold,.15s) both}.vn-question-leave-active .vn-question-prompt,.vn-question-leave-active .vn-question-answer:not([data-chosen=true]),.vn-question[data-leaving=true] .vn-question-prompt,.vn-question[data-leaving=true] .vn-question-answer:not([data-chosen=true]){animation:vn-question-content-out var(--vn-choice-others,.2s) ease-in-out both}.vn-question-leave-active .vn-question-answer[data-chosen=true],.vn-question[data-leaving=true] .vn-question-answer[data-chosen=true]{animation:vn-answer-grow calc(var(--vn-choice-hold,.15s) + var(--vn-choice-fade,.25s)) ease-out both, vn-question-content-out var(--vn-choice-fade,.25s) ease-in var(--vn-choice-hold,.15s) both}@keyframes vn-question-shade-out{0%{-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px);background-color:#0009}to{-webkit-backdrop-filter:blur();backdrop-filter:blur();background-color:#0000}}@keyframes vn-question-content-out{to{opacity:0}}@keyframes vn-answer-grow{to{transform:scale(1.08)}}@media (prefers-reduced-motion:reduce){.vn-question,.vn-question *,.vn-question-leave-active,.vn-question-leave-active *{animation:none}}.vn-question-content{justify-items:center;row-gap:4cqw;width:100%;margin:auto;display:grid;transform:translateY(-2cqh)}.vn-question-prompt{color:#fff3e2;text-align:center;max-width:85%;font:max(18px, 2.8708cqw)/1.2 var(--font-serif);text-shadow:0 2px 8px #000000b3;overflow-wrap:anywhere}.vn-question-answers{gap:max(10px,1.4354cqw);width:min(80cqw,max(240px,21.5311cqw));display:grid}.vn-question-answer{color:#fff3e2cc;min-height:max(40px,4.3062cqw);font:max(18px, 1.4746cqw)/1.2 var(--font-serif);white-space:normal;overflow-wrap:anywhere;text-align:center;background:linear-gradient(#49576acc,#2f3a4acc);border:max(1px,.1196cqw) solid #7e91a980;border-radius:max(5px,.7177cqw);justify-content:center;padding:max(8px,.8373cqw) max(12px,1.1962cqw);transition:background .18s,border-color .18s,color .18s,box-shadow .18s;box-shadow:0 4px 12px #0003,inset 0 1px #ffffff0f}@media (hover:hover){.vn-question-answer:hover{color:#fff3e2;background:linear-gradient(#6b7787e6,#404d60e6);border-color:#eee3d0b3}}.vn-question-answer:focus-visible{outline-offset:3px;outline:2px solid #eec68b}.vn-question-answer:active{color:#eec68b;background:linear-gradient(#8c8b86f2,#444f60f2);border-color:#c7ae87}.vn-question-answer.vn-answer-secondary{color:#fff3e2a6;background:linear-gradient(#1a202ad9,#0d1118d9);border-color:#7e91a980;box-shadow:0 4px 12px #0003,inset 0 1px #ffffff0f}@media (hover:hover){.vn-question-answer.vn-answer-secondary:hover{color:#fff3e2e6;background:linear-gradient(#28313fe6,#151b25e6);border-color:#eee3d0b3}}.vn-question-answer.vn-answer-secondary:active{color:#eec68b;background:linear-gradient(#343a42f2,#151b25f2);border-color:#c7ae87}@media (prefers-reduced-motion:reduce){.vn-scene-opening>*,.vn-scene-corner-enter-active,.vn-scene-corner-leave-active,.vn-question-answer{transition:none}}:is(.vn-player,.vn-editor-stage)[data-text-style=default]{--vn-scene-title-font:var(--font-story-sans)}.vn-title-screen{z-index:50;color:#fff;text-align:center;background:radial-gradient(at 50% 30%,#1b2938,#080a0d 75%);place-items:safe center;padding:max(20px,3cqw);display:grid;position:absolute;inset:0;overflow-y:auto}.vn-title-art,.vn-title-treatment{pointer-events:none;width:100%;height:100%;position:absolute;inset:0}.vn-title-art{object-fit:cover;filter:blur(6px);opacity:.6}.vn-title-treatment{background:linear-gradient(#080a0d4d,#080a0dcc)}.vn-title-content{justify-items:center;gap:max(18px,1.9139cqw);width:100%;max-width:70cqw;margin:auto;padding-block:1cqw;display:grid;position:relative}.vn-title-episode{font:600 max(12px, 1cqw)/1.3 var(--font-story-sans);letter-spacing:.3em;text-transform:uppercase;color:#eec68bcc}.vn-title-heading{max-width:100%;font:max(32px, 5.0239cqw)/1.08 var(--vn-scene-title-font,var(--font-serif));color:#ffffffe6;overflow-wrap:anywhere;font-weight:400}.vn-title-summary{max-width:54cqw;font:max(16px, 1.0766cqw)/1.6 var(--font-story-sans);color:#fff9}.vn-title-actions{flex-wrap:wrap;justify-content:center;gap:max(10px,.7177cqw);margin-top:.6cqw;display:flex}.vn-title-actions .vn-question-answer{min-width:max(100px,7.177cqw);min-height:max(36px,2.3923cqw);font:max(16px, 1.0766cqw)/1.2 var(--vn-scene-title-font,var(--font-serif));border-width:1px;border-radius:max(5px,.3589cqw);padding:max(8px,.4785cqw) max(20px,1.4354cqw)}.vn-title-languages{font-family:var(--font-story-sans);border:1px solid #7e91a940;border-radius:max(5px,.3589cqw);flex-wrap:wrap;justify-content:center;gap:0;display:flex;overflow:hidden}.vn-title-languages button{box-shadow:none;border-radius:0}.vn-title-languages .is-active{color:#fff;background-color:#7e91a966}.vn-title-warnings{text-align:left;max-width:54cqw;font:12px/1.5 var(--font-sans);color:var(--ui-text-muted)}@container (width<=640px){.vn-title-screen{place-items:start center}.vn-title-content,.vn-title-summary,.vn-title-warnings{max-width:100%}}.vn-end-screen{z-index:30;color:#fff;text-align:center;background:radial-gradient(at 50% 40%,#1b2938d1,#080a0df0 75%);place-items:safe center;padding:max(20px,3cqw);animation:.7s ease-out both vn-end-fade;display:grid;position:absolute;inset:0;overflow-y:auto}.vn-end-content{justify-items:center;gap:max(16px,1.6cqw);width:100%;max-width:60cqw;margin:auto;display:grid}.vn-end-heading{font:max(40px, 6cqw)/1.05 var(--vn-scene-title-font,var(--font-serif));letter-spacing:.02em;color:#ffffffeb;font-weight:400;animation:.8s ease-out .2s both vn-end-rise}.vn-end-rule{background:linear-gradient(90deg,#0000,#eec68b,#0000);width:max(48px,5cqw);height:1px;animation:.8s ease-out .35s both vn-end-rise;display:block}.vn-end-flags{width:min(30rem,100%);font:12px/1.5 var(--font-sans);text-align:left;color:#ffffff8c;background:#ffffff08;border:1px solid #7e91a938;border-radius:6px;margin-top:.6cqw;padding:8px 12px;animation:.8s ease-out .75s both vn-end-rise}.vn-end-flags summary{cursor:pointer;opacity:.8;letter-spacing:.12em;text-transform:uppercase}.vn-end-flags summary:hover{opacity:1}.vn-end-flags[open] summary{margin-bottom:8px}.vn-end-flags h3{color:#ffffffb3;margin:10px 0 2px;font-weight:600}.vn-end-flags h3+p{color:#fff6;margin-bottom:6px;font-size:11px}.vn-end-exit{font-family:var(--font-mono);color:#fffc;gap:16px;display:flex}.vn-end-exit span:first-child{color:#ffffff80}.vn-end-flags dl{max-height:10rem;font-family:var(--font-mono);grid-template-columns:auto 1fr;gap:2px 16px;display:grid;overflow:auto}.vn-end-flags dd{color:#ffffffd9}@keyframes vn-end-fade{0%{opacity:0}}@keyframes vn-end-rise{0%{opacity:0;transform:translateY(1cqw)}}@media (prefers-reduced-motion:reduce){.vn-end-screen,.vn-end-heading,.vn-end-rule,.vn-end-screen .vn-title-actions,.vn-end-flags{animation:none}}:host{--ui-primary:var(--color-brand-400);--ui-bg:#0e1219;--ui-bg-muted:#121821;--ui-bg-elevated:#151b25;--ui-bg-accented:#1e2633;--ui-border:#232b39;--ui-border-accented:#3b4659;--ui-text-dimmed:#6b7585;--ui-text-muted:#98a2b3;--ui-text-toned:#bcc3cf;--ui-text:#e6e1d6;--ui-text-highlighted:#f4efe5;--ui-text-inverted:#0e1219;--ui-error:#e07a7e;--ui-success:#76c99f;--ui-warning:#e2b86b;--ui-info:#7aa7e0;--lightningcss-light: ;--lightningcss-dark:initial;color-scheme:dark;display:block}.vn-ui-icon{flex:none;width:1.25rem;height:1.25rem}:host{pointer-events:auto}:host([data-gameplay=active]){pointer-events:none}:host([data-gameplay=active]) :is(.vn-story-panel,.vn-toolbar){pointer-events:auto}@property --tw-translate-x{syntax:\"*\";inherits:false;initial-value:0}@property --tw-translate-y{syntax:\"*\";inherits:false;initial-value:0}@property --tw-translate-z{syntax:\"*\";inherits:false;initial-value:0}@property --tw-rotate-x{syntax:\"*\";inherits:false}@property --tw-rotate-y{syntax:\"*\";inherits:false}@property --tw-rotate-z{syntax:\"*\";inherits:false}@property --tw-skew-x{syntax:\"*\";inherits:false}@property --tw-skew-y{syntax:\"*\";inherits:false}@property --tw-border-style{syntax:\"*\";inherits:false;initial-value:solid}@property --tw-leading{syntax:\"*\";inherits:false}@property --tw-font-weight{syntax:\"*\";inherits:false}@property --tw-tracking{syntax:\"*\";inherits:false}@property --tw-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-shadow-color{syntax:\"*\";inherits:false}@property --tw-shadow-alpha{syntax:\"<percentage>\";inherits:false;initial-value:100%}@property --tw-inset-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-inset-shadow-color{syntax:\"*\";inherits:false}@property --tw-inset-shadow-alpha{syntax:\"<percentage>\";inherits:false;initial-value:100%}@property --tw-ring-color{syntax:\"*\";inherits:false}@property --tw-ring-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-inset-ring-color{syntax:\"*\";inherits:false}@property --tw-inset-ring-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-ring-inset{syntax:\"*\";inherits:false}@property --tw-ring-offset-width{syntax:\"<length>\";inherits:false;initial-value:0}@property --tw-ring-offset-color{syntax:\"*\";inherits:false;initial-value:#fff}@property --tw-ring-offset-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-outline-style{syntax:\"*\";inherits:false;initial-value:solid}@property --tw-blur{syntax:\"*\";inherits:false}@property --tw-brightness{syntax:\"*\";inherits:false}@property --tw-contrast{syntax:\"*\";inherits:false}@property --tw-grayscale{syntax:\"*\";inherits:false}@property --tw-hue-rotate{syntax:\"*\";inherits:false}@property --tw-invert{syntax:\"*\";inherits:false}@property --tw-opacity{syntax:\"*\";inherits:false}@property --tw-saturate{syntax:\"*\";inherits:false}@property --tw-sepia{syntax:\"*\";inherits:false}@property --tw-drop-shadow{syntax:\"*\";inherits:false}@property --tw-drop-shadow-color{syntax:\"*\";inherits:false}@property --tw-drop-shadow-alpha{syntax:\"<percentage>\";inherits:false;initial-value:100%}@property --tw-drop-shadow-size{syntax:\"*\";inherits:false}@property --tw-duration{syntax:\"*\";inherits:false}@property --tw-ease{syntax:\"*\";inherits:false}", gA = /* @__PURE__ */ rs({
	...uA,
	inheritAttrs: !1,
	styles: [...uA.styles ?? [], hA]
}, { configureApp(e) {
	e.provide(Hx, pA());
} });
function _A() {
	if (typeof document > "u" || document.getElementById("vns-player-properties")) return;
	let e = hA.match(/@property\s+--[\w-]+\s*\{[^}]*\}/g);
	if (!e?.length) return;
	let t = document.createElement("style");
	t.id = "vns-player-properties", t.textContent = e.join("\n"), document.head.append(t);
}
function vA(e = "vns-player") {
	_A(), customElements.get(e) || customElements.define(e, gA);
}
//#endregion
export { mA as PLAYER_CONTRACT, gA as PlayerElement, vA as defineVnsPlayer };
