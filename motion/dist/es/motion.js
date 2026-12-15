class O {
  animations;
  options;
  ready;
  isCSS;
  longestAnimation;
  constructor(e, n) {
    this.animations = e, this.options = n, this.ready = n?.measured || Promise.resolve(), this.isCSS = e[0] instanceof CSSAnimation, this.longestAnimation = this._getAnimationWithLongestEndTime();
  }
  _getAnimationWithLongestEndTime() {
    return this.animations.reduce((e, n) => {
      const o = e.effect?.getComputedTiming().endTime ?? 0, s = n.effect?.getComputedTiming().endTime ?? 0;
      return o > s ? e : n;
    }, this.animations[0]);
  }
  getProgress() {
    return this.longestAnimation?.effect?.getComputedTiming().progress || 0;
  }
  async play(e) {
    await this.ready;
    for (const n of this.animations)
      n.play();
    await Promise.all(this.animations.map((n) => n.ready)), e && e();
  }
  pause() {
    for (const e of this.animations)
      e.pause();
  }
  async reverse(e) {
    await this.ready;
    for (const n of this.animations)
      n.reverse();
    await Promise.all(this.animations.map((n) => n.ready)), e && e();
  }
  progress(e) {
    for (const n of this.animations) {
      const { delay: o, duration: s, iterations: i } = n.effect.getTiming(), r = (Number.isFinite(s) ? s : 0) * (Number.isFinite(i) ? i : 1);
      n.currentTime = ((o || 0) + r) * e;
    }
  }
  cancel() {
    for (const e of this.animations)
      e.cancel();
  }
  setPlaybackRate(e) {
    for (const n of this.animations)
      n.playbackRate = e;
  }
  async onFinish(e) {
    try {
      await Promise.all(this.animations.map((o) => o.finished));
      const n = this.animations[0];
      if (n && !this.isCSS) {
        const o = n.effect?.target;
        if (o) {
          const s = this.options?.effectId || n.id, i = new CustomEvent("animationend", { detail: { effectId: s } });
          o.dispatchEvent(i);
        }
      }
      e();
    } catch (n) {
      console.warn("animation was interrupted - aborting onFinish callback - ", n);
    }
  }
  async onAbort(e) {
    try {
      await Promise.all(this.animations.map((n) => n.finished));
    } catch (n) {
      if (n.name === "AbortError") {
        const o = this.animations[0];
        if (o && !this.isCSS) {
          const s = o.effect?.target;
          if (s) {
            const i = new Event("animationcancel");
            s.dispatchEvent(i);
          }
        }
        e();
      }
    }
  }
  get finished() {
    return Promise.all(this.animations.map((e) => e.finished));
  }
  get playState() {
    return this.animations.some((e) => e.playState === "running") ? "running" : this.animations[0]?.playState;
  }
  hasAnimationName(e) {
    return this.animations.some((n) => n.animationName === e);
  }
  hasAnimationId(e) {
    return this.animations.some((n) => n.id === e);
  }
  getTimingOptions() {
    return this.animations.map((e) => {
      const n = e.effect?.getTiming(), o = n?.delay ?? 0, s = Number(n?.duration) || 0, i = n?.iterations ?? 1;
      return {
        delay: o,
        duration: s,
        iterations: i
      };
    });
  }
}
const j = (t) => t, tt = (t) => 1 - Math.cos(t * Math.PI / 2), et = (t) => Math.sin(t * Math.PI / 2), nt = (t) => -(Math.cos(Math.PI * t) - 1) / 2, it = (t) => t ** 2, st = (t) => 1 - (1 - t) ** 2, ot = (t) => t < 0.5 ? 2 * t ** 2 : 1 - (-2 * t + 2) ** 2 / 2, rt = (t) => t ** 3, at = (t) => 1 - (1 - t) ** 3, ct = (t) => t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2, ut = (t) => t ** 4, ft = (t) => 1 - (1 - t) ** 4, mt = (t) => t < 0.5 ? 8 * t ** 4 : 1 - (-2 * t + 2) ** 4 / 2, lt = (t) => t ** 5, dt = (t) => 1 - (1 - t) ** 5, pt = (t) => t < 0.5 ? 16 * t ** 5 : 1 - (-2 * t + 2) ** 5 / 2, ht = (t) => t === 0 ? 0 : 2 ** (10 * t - 10), gt = (t) => t === 1 ? 1 : 1 - 2 ** (-10 * t), $t = (t) => t === 0 ? 0 : t === 1 ? 1 : t < 0.5 ? 2 ** (20 * t - 10) / 2 : (2 - 2 ** (-20 * t + 10)) / 2, yt = (t) => 1 - Math.sqrt(1 - t ** 2), bt = (t) => Math.sqrt(1 - (t - 1) ** 2), wt = (t) => t < 0.5 ? (1 - Math.sqrt(1 - 4 * t ** 2)) / 2 : (Math.sqrt(-(2 * t - 3) * (2 * t - 1)) + 1) / 2, Et = (t) => 2.70158 * t ** 3 - 1.70158 * t ** 2, vt = (t) => 1 + 2.70158 * (t - 1) ** 3 + 1.70158 * (t - 1) ** 2, It = (t, e = 1.70158 * 1.525) => t < 0.5 ? (2 * t) ** 2 * ((e + 1) * 2 * t - e) / 2 : ((2 * t - 2) ** 2 * ((e + 1) * (t * 2 - 2) + e) + 2) / 2, x = {
  linear: j,
  sineIn: tt,
  sineOut: et,
  sineInOut: nt,
  quadIn: it,
  quadOut: st,
  quadInOut: ot,
  cubicIn: rt,
  cubicOut: at,
  cubicInOut: ct,
  quartIn: ut,
  quartOut: ft,
  quartInOut: mt,
  quintIn: lt,
  quintOut: dt,
  quintInOut: pt,
  expoIn: ht,
  expoOut: gt,
  expoInOut: $t,
  circIn: yt,
  circOut: bt,
  circInOut: wt,
  backIn: Et,
  backOut: vt,
  backInOut: It
}, I = (t, e, n, o, s) => {
  const i = 3 * e, r = 3 * (o - 2 * e), a = 1 - 3 * o + 3 * e, f = 3 * n, d = 3 * (s - 2 * n), c = 1 - 3 * s + 3 * n;
  let u;
  if (a === 0)
    u = r === 0 ? `(${t} / ${i})` : `((sqrt(max(0, ${i * i} + ${4 * r} * ${t})) - ${i}) / ${2 * r})`;
  else {
    const m = r / (3 * a), h = 2 * Math.pow(r, 3) - 9 * i * r * a, l = 54 * Math.pow(a, 3), p = (3 * a * i - r * r) / (9 * a * a), $ = `((${h} - ${27 * a * a} * ${t}) / ${l})`;
    if (p < 0) {
      const g = 2 * Math.sqrt(-p);
      let y = 0;
      for (const w of [0, 1, 2])
        [0, 0.25, 0.5, 0.75, 1].every((A) => {
          const T = Math.min(
            Math.max(2 * (h - 27 * a * a * A) / (l * p * g), -1),
            1
          ), M = g * Math.cos((Math.acos(T) - w * 2 * Math.PI) / 3) - m;
          return M >= -1e-6 && M <= 1.000001;
        }) && (y = w);
      const b = `(acos(clamp(-1, ${2 / (p * g)} * ${$}, 1)) - ${360 * y}deg) / 3`;
      u = `(${g} * cos(${b}) - ${m})`;
    } else {
      const g = `sqrt(pow(${$}, 2) + ${Math.pow(p, 3)})`;
      u = `(pow(${g} - ${$}, 1 / 3) - pow(${g} + ${$}, 1 / 3) - ${m})`;
    }
  }
  return `(${c} * pow(${u}, 3) + ${d} * pow(${u}, 2) + ${f} * ${u})`;
}, z = {
  linear: (t) => t,
  ease: (t) => I(t, 0.25, 0.1, 0.25, 1),
  easeIn: (t) => I(t, 0.42, 0, 1, 1),
  easeOut: (t) => I(t, 0, 0, 0.58, 1),
  easeInOut: (t) => I(t, 0.42, 0, 0.58, 1),
  sineIn: (t) => `(1 - cos(${t} * 90deg))`,
  sineOut: (t) => `(sin(${t} * 90deg))`,
  sineInOut: (t) => `((1 - cos(${t} * 180deg)) / 2)`,
  quadIn: (t) => `(${t} * ${t})`,
  quadOut: (t) => `(1 - (1 - ${t}) * (1 - ${t}))`,
  quadInOut: (t) => `(round(${t}) * (1 - (-2 * ${t} + 2) * (-2 * ${t} + 2) / 2) + (1 - round(${t})) * 2 * ${t} * ${t})`,
  cubicIn: (t) => `pow(${t}, 3)`,
  cubicOut: (t) => `(1 - pow(1 - ${t}, 3))`,
  cubicInOut: (t) => `(round(${t}) * (1 - pow(-2 * ${t} + 2, 3) / 2) + (1 - round(${t})) * 4 * pow(${t}, 3))`,
  quartIn: (t) => `pow(${t}, 4)`,
  quartOut: (t) => `(1 - pow(1 - ${t}, 4))`,
  quartInOut: (t) => `(round(${t}) * (1 - pow(-2 * ${t} + 2, 4) / 2) + (1 - round(${t})) * 8 * pow(${t}, 4))`,
  quintIn: (t) => `pow(${t}, 5)`,
  quintOut: (t) => `(1 - pow(1 - ${t}, 5))`,
  quintInOut: (t) => `(round(${t}) * (1 - pow(-2 * ${t} + 2, 5) / 2) + (1 - round(${t})) * 16 * pow(${t}, 5))`,
  expoIn: (t) => `(pow(2, 10 * ${t} - 10) - pow(2, -10) * (1 - ${t}))`,
  expoOut: (t) => `(1 - pow(2, -10 * ${t}) + pow(2, -10) * ${t})`,
  expoInOut: (t) => `((round(${t}) * (2 - pow(2, -20 * ${t} + 10)) + (1 - round(${t})) * pow(2, 20 * ${t} - 10)) / 2)`,
  circIn: (t) => `(1 - sqrt(1 - ${t} * ${t}))`,
  circOut: (t) => `sqrt(1 - (${t} - 1) * (${t} - 1))`,
  circInOut: (t) => `((round(${t}) * (sqrt(max(0, (3 - 2 * ${t}) * (2 * ${t} - 1))) + 1) + (1 - round(${t})) * (1 - sqrt(max(0, 1 - 4 * ${t} * ${t})))) / 2)`,
  backIn: (t) => `(2.70158 * pow(${t}, 3) - 1.70158 * ${t} * ${t})`,
  backOut: (t) => `(1 + 2.70158 * pow(${t} - 1, 3) + 1.70158 * (${t} - 1) * (${t} - 1))`,
  backInOut: (t) => `((round(${t}) * (2 + (2 * ${t} - 2) * (2 * ${t} - 2) * (2.5949095 + 3.5949095 * (2 * ${t} - 2))) + (1 - round(${t})) * 4 * ${t} * ${t} * (3.5949095 * 2 * ${t} - 2.5949095)) / 2)`
}, N = {
  linear: "linear",
  ease: "ease",
  easeIn: "ease-in",
  easeOut: "ease-out",
  easeInOut: "ease-in-out",
  sineIn: "cubic-bezier(0.47, 0, 0.745, 0.715)",
  sineOut: "cubic-bezier(0.39, 0.575, 0.565, 1)",
  sineInOut: "cubic-bezier(0.445, 0.05, 0.55, 0.95)",
  quadIn: "cubic-bezier(0.55, 0.085, 0.68, 0.53)",
  quadOut: "cubic-bezier(0.25, 0.46, 0.45, 0.94)",
  quadInOut: "cubic-bezier(0.455, 0.03, 0.515, 0.955)",
  cubicIn: "cubic-bezier(0.55, 0.055, 0.675, 0.19)",
  cubicOut: "cubic-bezier(0.215, 0.61, 0.355, 1)",
  cubicInOut: "cubic-bezier(0.645, 0.045, 0.355, 1)",
  quartIn: "cubic-bezier(0.895, 0.03, 0.685, 0.22)",
  quartOut: "cubic-bezier(0.165, 0.84, 0.44, 1)",
  quartInOut: "cubic-bezier(0.77, 0, 0.175, 1)",
  quintIn: "cubic-bezier(0.755, 0.05, 0.855, 0.06)",
  quintOut: "cubic-bezier(0.23, 1, 0.32, 1)",
  quintInOut: "cubic-bezier(0.86, 0, 0.07, 1)",
  expoIn: "cubic-bezier(0.95, 0.05, 0.795, 0.035)",
  expoOut: "cubic-bezier(0.19, 1, 0.22, 1)",
  expoInOut: "cubic-bezier(1, 0, 0, 1)",
  circIn: "cubic-bezier(0.6, 0.04, 0.98, 0.335)",
  circOut: "cubic-bezier(0.075, 0.82, 0.165, 1)",
  circInOut: "cubic-bezier(0.785, 0.135, 0.15, 0.86)",
  backIn: "cubic-bezier(0.6, -0.28, 0.735, 0.045)",
  backOut: "cubic-bezier(0.175, 0.885, 0.32, 1.275)",
  backInOut: "cubic-bezier(0.68, -0.55, 0.265, 1.55)"
};
function _t(t) {
  return t === "percentage" ? "%" : t || "px";
}
const Ot = /^(webkit|moz|ms|o)(?=[A-Z])/, qt = Object.assign(/* @__PURE__ */ Object.create(null), {
  float: "cssFloat",
  "animation-timing-function": "easing",
  "animation-composition": "composite"
});
function Yt(t) {
  return t.startsWith("--") ? t : (Ot.test(t) ? `-${t}` : t).replace(/[A-Z]/g, (n) => `-${n.toLowerCase()}`);
}
function At(t) {
  return t.startsWith("--") || !t.includes("-") ? t : t.replace(/^-/, "").replace(/-([a-z])/g, (e, n) => n.toUpperCase());
}
function L(t) {
  return qt[t] || At(t);
}
function Tt(t) {
  for (const e in t)
    if (Object.hasOwn(t, e) && L(e) !== e)
      return !0;
  return !1;
}
function W(t) {
  if (!Array.isArray(t))
    return t;
  let e;
  return t.forEach((n, o) => {
    if (!n || typeof n != "object" || !Tt(n))
      return;
    e ??= t.slice();
    const s = {};
    for (const i in n)
      Object.hasOwn(n, i) && (s[L(i)] = n[i]);
    e[o] = s;
  }), e || t;
}
function St(t) {
  return t ? N[t] || t : N.linear;
}
function kt(t, e, n, o) {
  const s = 3 * t, i = 3 * (n - t) - s, r = 1 - s - i, a = 3 * e, f = 3 * (o - e) - a, d = 1 - a - f, c = (l) => ((r * l + i) * l + s) * l, u = (l) => ((d * l + f) * l + a) * l, m = (l) => (3 * r * l + 2 * i) * l + s;
  function h(l) {
    let p = l;
    for (let y = 0; y < 8; y++) {
      const b = c(p) - l;
      if (Math.abs(b) < 1e-7) return p;
      const w = m(p);
      if (Math.abs(w) < 1e-6) break;
      p -= b / w;
    }
    let $ = 0, g = 1;
    for (p = ($ + g) / 2; g - $ > 1e-7; ) {
      const y = c(p);
      if (Math.abs(y - l) < 1e-7) return p;
      l > y ? $ = p : g = p, p = ($ + g) / 2;
    }
    return p;
  }
  return (l) => l <= 0 ? 0 : l >= 1 ? 1 : u(h(l));
}
function B(t) {
  const e = t.match(
    /^cubic-bezier\(\s*(-?[\d.]+)\s*,\s*(-?[\d.]+)\s*,\s*(-?[\d.]+)\s*,\s*(-?[\d.]+)\s*\)$/
  );
  if (!e) return;
  const n = parseFloat(e[1]), o = parseFloat(e[2]), s = parseFloat(e[3]), i = parseFloat(e[4]);
  if (![n, o, s, i].some(isNaN))
    return [n, o, s, i];
}
function Pt(t) {
  const e = B(t);
  if (!(!e || e.some(isNaN)))
    return kt(...e);
}
function Ct(t) {
  const e = B(t);
  if (!(!e || e.some(isNaN)))
    return (n) => I(n, ...e);
}
function K(t) {
  const e = t.match(/^linear\((.+)\)$/);
  if (!e) return;
  const n = e[1].split(",").map((i) => i.trim()).filter(Boolean);
  if (n.length === 0) return;
  const o = [];
  for (const i of n) {
    const r = i.split(/\s+/), a = parseFloat(r[0]);
    if (isNaN(a)) return;
    const f = [];
    for (let d = 1; d < r.length; d++)
      if (r[d].endsWith("%")) {
        const c = parseFloat(r[d]) / 100;
        if (isNaN(c)) return;
        f.push(c);
      }
    f.length === 0 ? o.push({ output: a, pos: null }) : f.length === 1 ? o.push({ output: a, pos: f[0] }) : (o.push({ output: a, pos: f[0] }), o.push({ output: a, pos: f[1] }));
  }
  if (o.length === 0) return;
  o[0].pos === null && (o[0].pos = 0), o[o.length - 1].pos === null && (o[o.length - 1].pos = 1);
  let s = 0;
  for (; s < o.length; )
    if (o[s].pos === null) {
      const i = s - 1;
      let r = s;
      for (; r < o.length && o[r].pos === null; ) r++;
      const a = o[i].pos, f = o[r].pos, d = r - i;
      for (let c = i + 1; c < r; c++)
        o[c].pos = a + (f - a) * (c - i) / d;
      s = r + 1;
    } else
      s++;
  for (let i = 1; i < o.length; i++)
    o[i].pos < o[i - 1].pos && (o[i].pos = o[i - 1].pos);
  return o;
}
function Mt(t) {
  const e = K(t);
  if (e)
    return (n) => {
      if (n <= e[0].pos) return e[0].output;
      const o = e[e.length - 1];
      if (n >= o.pos) return o.output;
      let s = 0, i = e.length - 1;
      for (; s < i - 1; ) {
        const f = s + i >>> 1;
        e[f].pos <= n ? s = f : i = f;
      }
      const r = e[s], a = e[i];
      return a.pos === r.pos ? a.output : r.output + (a.output - r.output) * (n - r.pos) / (a.pos - r.pos);
    };
}
function xt(t) {
  const e = K(t);
  if (e)
    return (n) => {
      const o = [`${e[0].output}`];
      for (let s = 1; s < e.length; s++) {
        const i = e[s].pos - e[s - 1].pos, r = e[s].output - e[s - 1].output;
        if (i === 0 && e[s - 1].pos === 0)
          o.push(`${r}`);
        else {
          const a = i === 0 ? `round(${n} / ${2 * e[s - 1].pos})` : `(${n} - ${e[s - 1].pos}) / ${i}`;
          o.push(`clamp(0, ${a}, 1) * ${r}`);
        }
      }
      return `(${o.join(" + ")})`;
    };
}
function V(t) {
  if (!t) return;
  const e = x[t];
  return e || (Pt(t) ?? Mt(t) ?? x.linear);
}
function zt(t) {
  if (!t) return;
  const e = z[t];
  return e || (Ct(t) ?? xt(t) ?? z.linear);
}
class Nt extends O {
  animationGroups;
  delay;
  offset;
  offsetEasing;
  sequenceId;
  timingOptions;
  constructor(e, n = {}) {
    const o = e.flatMap((s) => [...s.animations]);
    super(o), this.animationGroups = e, this.delay = n.delay ?? 0, this.offset = n.offset ?? 0, this.sequenceId = n.sequenceId, this.offsetEasing = typeof n.offsetEasing == "function" ? n.offsetEasing : V(n.offsetEasing) ?? j, this.timingOptions = this.animationGroups.map((s) => s.getTimingOptions().map(({ delay: i, duration: r, iterations: a }) => ({
      delay: i,
      duration: Number.isFinite(r) ? r : 0,
      iterations: Number.isFinite(a) ? a : 1
    }))), this.applyOffsets(), this.ready = Promise.all(e.map((s) => s.ready)).then(() => {
    });
  }
  /**
   * Calculates stagger delay offsets for each animation group using the formula:
   *   easing(i / last) * last * offset
   * where i is the group index and last is the index of the final group.
   */
  calculateOffsets() {
    const e = this.animationGroups.length;
    if (e <= 1) return [0];
    const n = e - 1;
    return Array.from(
      { length: e },
      (o, s) => this.offsetEasing(s / n) * n * this.offset | 0
    );
  }
  applyOffsets() {
    if (this.animationGroups.length === 0 || this.animations.length === 0) return;
    const e = this.calculateOffsets(), n = this.getSequenceActiveDuration(e), o = this.animationGroups.length - 1;
    this.animationGroups.forEach((s, i) => {
      s.animations.forEach((r, a) => {
        const f = r.effect;
        if (!f) return;
        const { delay: d, duration: c, iterations: u } = this.timingOptions[i][a], m = d + e[i], h = n - (m + c * u);
        if (s.isCSS && this.sequenceId) {
          const { target: l } = f;
          l instanceof HTMLElement && (l.style.setProperty(`--motion-${this.sequenceId}-index`, `${i}`), l.style.setProperty(`--motion-${this.sequenceId}-last`, `${o}`)), f.updateTiming({ endDelay: h });
        } else
          f.updateTiming({ delay: m + this.delay, endDelay: h });
      });
    });
  }
  getSequenceActiveDuration(e) {
    const n = [];
    for (let o = 0; o < this.timingOptions.length; o++) {
      const s = this.timingOptions[o].reduce((i, r) => {
        if (!r) return i;
        const { delay: a, duration: f, iterations: d } = r;
        return Math.max(i, a + f * d);
      }, 0);
      n.push(e[o] + s);
    }
    return Math.max(...n);
  }
  /**
   * Inserts new AnimationGroups at specified indices, then recalculates
   * stagger offsets for all groups. Each entry specifies the target index
   * in the animationGroups array where the group should be inserted.
   */
  addGroups(e) {
    if (e.length === 0) return;
    const n = [...e].sort((o, s) => s.index - o.index);
    for (const { index: o, group: s } of n) {
      const i = Math.min(o, this.animationGroups.length);
      this.animationGroups.splice(i, 0, s), this.timingOptions.splice(i, 0, s.getTimingOptions());
      const r = [...s.animations], a = this.animationGroups.slice(0, i).reduce((f, d) => f + d.animations.length, 0);
      this.animations.splice(a, 0, ...r);
    }
    this.applyOffsets(), this.ready = Promise.all(this.animationGroups.map((o) => o.ready)).then(() => {
    });
  }
  /**
   * Removes AnimationGroups that match the predicate, then recalculates
   * stagger offsets for remaining groups. Cancelled animations in removed
   * groups are returned.
   */
  removeGroups(e) {
    const n = [], o = [], s = [];
    for (let i = 0; i < this.animationGroups.length; i++)
      e(this.animationGroups[i]) ? n.push(this.animationGroups[i]) : (o.push(this.animationGroups[i]), s.push(this.timingOptions[i]));
    if (n.length === 0) return n;
    for (const i of n)
      i.cancel();
    return this.animationGroups = o, this.timingOptions = s, this.animations = o.flatMap((i) => [...i.animations]), this.applyOffsets(), this.ready = Promise.all(this.animationGroups.map((i) => i.ready)).then(() => {
    }), n;
  }
  async onFinish(e) {
    try {
      await Promise.all(this.animationGroups.map((n) => n.finished)), e();
    } catch (n) {
      console.warn("animation was interrupted - aborting onFinish callback - ", n);
    }
  }
}
class Ft {
  _animation;
  customEffect;
  progress;
  _tickCbId;
  constructor(e, n, o, s) {
    const i = new KeyframeEffect(n, [], {
      ...o,
      composite: "add"
    }), { timeline: r } = s;
    this._animation = new Animation(i, r), this._animation.persist(), this._tickCbId = null, this.progress = null, this.customEffect = (a) => e(i.target, a), this.addEventListener("finish", () => {
      this.timeline === document.timeline && (this._update(), this._stopTicking());
    });
  }
  _update() {
    const e = this.effect?.getComputedTiming().progress ?? null;
    e !== this.progress && (this.customEffect?.(e), this.progress = e);
  }
  _startTicking() {
    cancelAnimationFrame(this._tickCbId), this._tickCbId = requestAnimationFrame(() => this._tick());
  }
  _stopTicking() {
    cancelAnimationFrame(this._tickCbId), this._tickCbId = null;
  }
  // private tick method for customEffect loop implementation
  _tick() {
    try {
      this._update(), this._tickCbId = requestAnimationFrame(() => {
        this._tick();
      });
    } catch (e) {
      this._tickCbId = null, console.error(
        `failed to run customEffect! effectId: ${this.id}, error: ${e instanceof Error ? e.message : e}`
      );
    }
  }
  // Animation timing properties
  get currentTime() {
    return this._animation.currentTime;
  }
  set currentTime(e) {
    this._animation.currentTime = e, this._update();
  }
  get startTime() {
    return this._animation.startTime;
  }
  set startTime(e) {
    this._animation.startTime = e;
  }
  get rangeStart() {
    return this._animation.rangeStart;
  }
  set rangeStart(e) {
    this._animation.rangeStart = e;
  }
  get rangeEnd() {
    return this._animation.rangeEnd;
  }
  set rangeEnd(e) {
    this._animation.rangeEnd = e;
  }
  get playbackRate() {
    return this._animation.playbackRate;
  }
  set playbackRate(e) {
    this._animation.playbackRate = e;
  }
  // Animation basic properties
  get id() {
    return this._animation.id;
  }
  set id(e) {
    this._animation.id = e;
  }
  get effect() {
    return this._animation.effect;
  }
  set effect(e) {
    this._animation.effect = e;
  }
  get timeline() {
    return this._animation.timeline;
  }
  set timeline(e) {
    this._animation.timeline = e;
  }
  // Animation readonly state properties
  get finished() {
    return this._animation.finished;
  }
  get pending() {
    return this._animation.pending;
  }
  get playState() {
    return this._animation.playState;
  }
  get ready() {
    return this._animation.ready;
  }
  get replaceState() {
    return this._animation.replaceState;
  }
  // Animation event handlers
  get oncancel() {
    return this._animation.oncancel;
  }
  set oncancel(e) {
    this._animation.oncancel = e;
  }
  get onfinish() {
    return this._animation.onfinish;
  }
  set onfinish(e) {
    this._animation.onfinish = e;
  }
  get onremove() {
    return this._animation.onremove;
  }
  set onremove(e) {
    this._animation.onremove = e;
  }
  // CustomAnimation overridden methods
  play() {
    this._animation.play(), this._startTicking();
  }
  pause() {
    this._animation.pause(), this._stopTicking();
  }
  cancel() {
    this._animation.cancel(), this.customEffect(null), this._stopTicking();
  }
  commitStyles() {
    console.warn(
      "CustomEffect animations do not support commitStyles method as they have no style to commit"
    );
  }
  // Animation methods without override
  finish() {
    this._animation.finish();
  }
  persist() {
    this._animation.persist();
  }
  reverse() {
    this._animation.reverse(), this._startTicking();
  }
  updatePlaybackRate(e) {
    this._animation.updatePlaybackRate(e);
  }
  // Animation events API
  addEventListener(e, n, o) {
    this._animation.addEventListener(e, n, o);
  }
  removeEventListener(e, n, o) {
    this._animation.removeEventListener(e, n, o);
  }
  dispatchEvent(e) {
    return this._animation.dispatchEvent(e);
  }
}
function Dt(t) {
  return t && t.__esModule && Object.prototype.hasOwnProperty.call(t, "default") ? t.default : t;
}
var S = { exports: {} }, F = S.exports, D;
function Gt() {
  return D || (D = 1, (function(t) {
    (function(e) {
      var n = function() {
      }, o = e.requestAnimationFrame || e.webkitRequestAnimationFrame || e.mozRequestAnimationFrame || e.msRequestAnimationFrame || function(c) {
        return setTimeout(c, 16);
      };
      function s() {
        var c = this;
        c.reads = [], c.writes = [], c.raf = o.bind(e);
      }
      s.prototype = {
        constructor: s,
        /**
         * We run this inside a try catch
         * so that if any jobs error, we
         * are able to recover and continue
         * to flush the batch until it's empty.
         *
         * @param {Array} tasks
         */
        runTasks: function(c) {
          for (var u; u = c.shift(); ) u();
        },
        /**
         * Adds a job to the read batch and
         * schedules a new frame if need be.
         *
         * @param  {Function} fn
         * @param  {Object} ctx the context to be bound to `fn` (optional).
         * @public
         */
        measure: function(c, u) {
          var m = u ? c.bind(u) : c;
          return this.reads.push(m), i(this), m;
        },
        /**
         * Adds a job to the
         * write batch and schedules
         * a new frame if need be.
         *
         * @param  {Function} fn
         * @param  {Object} ctx the context to be bound to `fn` (optional).
         * @public
         */
        mutate: function(c, u) {
          var m = u ? c.bind(u) : c;
          return this.writes.push(m), i(this), m;
        },
        /**
         * Clears a scheduled 'read' or 'write' task.
         *
         * @param {Object} task
         * @return {Boolean} success
         * @public
         */
        clear: function(c) {
          return a(this.reads, c) || a(this.writes, c);
        },
        /**
         * Extend this FastDom with some
         * custom functionality.
         *
         * Because fastdom must *always* be a
         * singleton, we're actually extending
         * the fastdom instance. This means tasks
         * scheduled by an extension still enter
         * fastdom's global task queue.
         *
         * The 'super' instance can be accessed
         * from `this.fastdom`.
         *
         * @example
         *
         * var myFastdom = fastdom.extend({
         *   initialize: function() {
         *     // runs on creation
         *   },
         *
         *   // override a method
         *   measure: function(fn) {
         *     // do extra stuff ...
         *
         *     // then call the original
         *     return this.fastdom.measure(fn);
         *   },
         *
         *   ...
         * });
         *
         * @param  {Object} props  properties to mixin
         * @return {FastDom}
         */
        extend: function(c) {
          if (typeof c != "object") throw new Error("expected object");
          var u = Object.create(this);
          return f(u, c), u.fastdom = this, u.initialize && u.initialize(), u;
        },
        // override this with a function
        // to prevent Errors in console
        // when tasks throw
        catch: null
      };
      function i(c) {
        c.scheduled || (c.scheduled = !0, c.raf(r.bind(null, c)));
      }
      function r(c) {
        var u = c.writes, m = c.reads, h;
        try {
          n("flushing reads", m.length), c.runTasks(m), n("flushing writes", u.length), c.runTasks(u);
        } catch (l) {
          h = l;
        }
        if (c.scheduled = !1, (m.length || u.length) && i(c), h)
          if (n("task errored", h.message), c.catch) c.catch(h);
          else throw h;
      }
      function a(c, u) {
        var m = c.indexOf(u);
        return !!~m && !!c.splice(m, 1);
      }
      function f(c, u) {
        for (var m in u)
          u.hasOwnProperty(m) && (c[m] = u[m]);
      }
      var d = e.fastdom = e.fastdom || new s();
      t.exports = d;
    })(typeof window < "u" ? window : typeof F < "u" ? F : globalThis);
  })(S)), S.exports;
}
var Rt = Gt();
const E = /* @__PURE__ */ Dt(Rt), P = {};
function Zt(t) {
  Object.assign(P, t);
}
function jt(t, e = !0) {
  return t in P ? P[t] : (e && console.warn(
    `${t} not found in registry. Please make sure to import and register the preset.`
  ), null);
}
function v(t, e) {
  return t ? (e || document).getElementById(t) : null;
}
function H(t, e) {
  return t?.matches(`[data-motion-part~="${e}"]`) ? t : t?.querySelector(`[data-motion-part~="${e}"]`);
}
function X(t, e) {
  const n = typeof t == "string" ? v(t) : t;
  return e?.length ? e.map((o) => H(n, o)).filter(Boolean) : n ? [n] : [];
}
function Lt(t) {
  const e = t.alternate ? "alternate" : "";
  return t.reversed ? `${e ? `${e}-` : ""}reverse` : e || "normal";
}
function k(t) {
  return `${t.value}${_t(t.unit)}`;
}
function G(t, e, n) {
  return `${t.name || "cover"} ${n && t.offset.unit !== "percentage" ? `calc(100% + ${k(t.offset)}${e ? ` + ${e}` : ""})` : e ? `calc(${k(t.offset)} + ${e})` : k(t.offset)}`;
}
function J(t) {
  return {
    start: G(t.startOffset, t.startOffsetAdd),
    end: G(t.endOffset, t.endOffsetAdd, !0)
  };
}
function U(t) {
  return (e) => E.measure(() => e(t));
}
function Y(t) {
  return (e) => E.mutate(() => e(t));
}
function _(t) {
  if (t.namedEffect) {
    const e = t.namedEffect.type;
    return typeof e == "string" ? jt(e) : null;
  } else if (t.keyframeEffect) {
    const e = (o) => {
      const { name: s, keyframes: i } = o.keyframeEffect;
      return [{ ...o, name: s, keyframes: i }];
    };
    return { web: e, style: e, getNames: (o) => {
      const { effectId: s } = o, { name: i } = o.keyframeEffect, r = i || s;
      return r ? [r] : [];
    } };
  } else if (t.customEffect)
    return (e) => [{ ...e, keyframes: [] }];
  return null;
}
function Z(t, e, n, o) {
  return t.map((s, i) => {
    const r = {
      fill: s.fill,
      easing: St(s.easing),
      iterations: s.iterations === 0 ? 1 / 0 : s.iterations || 1,
      composite: s.composite,
      direction: Lt(s)
    };
    return C(e) ? (r.duration = s.duration, r.delay = s.delay || 0) : e?.trigger === "view-progress" && (o || window.ViewTimeline) ? r.duration = "auto" : (r.duration = 99.99, r.delay = 0.01), {
      // pass the preset's object as is - its keyframes and ranges may be getters
      // that must only be read after its measure() callbacks ran
      effect: s,
      options: r,
      id: n && `${n}-${i + 1}`,
      part: s.part
    };
  });
}
function C(t) {
  return !t || t.trigger !== "pointer-move" && t.trigger !== "view-progress";
}
function R(t, e, n, o, s) {
  if (t) {
    if (C(o) && (e.duration = e.duration || 1, s?.reducedMotion))
      if (e.iterations === 1 || e.iterations == null)
        e = { ...e, duration: 1 };
      else
        return [];
    let i;
    return n instanceof HTMLElement && (i = { measure: U(n), mutate: Y(n) }), t.web ? t.web(e, i, s) : t(e, i, s);
  }
  return [];
}
function Q(t, e, n, o, s) {
  const i = typeof t == "string" ? v(t, s) : t;
  if (n?.trigger === "pointer-move" && !e.keyframeEffect) {
    let m = e;
    e.customEffect && (m = {
      ...e,
      namedEffect: { id: "", type: "CustomMouse" }
    });
    const h = _(
      m
    ), l = R(
      h,
      e,
      i,
      n,
      o
    );
    return typeof l != "function" ? null : l(i);
  }
  const r = _(e), a = R(
    r,
    e,
    i,
    n,
    o
  );
  if (!a || a.length === 0)
    return null;
  const f = Z(a, n, e.effectId);
  let d;
  const c = n?.trigger === "view-progress";
  c && window.ViewTimeline && (d = new ViewTimeline({
    subject: n.element || v(n.componentId)
  }));
  const u = f.map(({ effect: m, options: h, id: l, part: p }) => {
    const $ = p ? H(i, p) : i, g = new KeyframeEffect($ || null, [], h);
    E.mutate(() => {
      "timing" in m && g.updateTiming(m.timing), g.setKeyframes(W(m.keyframes));
    });
    const y = c && d ? { timeline: d } : {}, b = typeof m.customEffect == "function" ? new Ft(
      m.customEffect,
      $ || null,
      h,
      y
    ) : new Animation(g, y.timeline);
    if (c)
      if (d)
        E.mutate(() => {
          if ($) {
            const { start: w, end: q } = J(m);
            b.rangeStart = w, b.rangeEnd = q;
          }
          b.play();
        });
      else {
        const { startOffset: w, endOffset: q } = e;
        E.mutate(() => {
          const A = m.startOffset || w, T = m.endOffset || q;
          Object.assign(b, {
            start: {
              name: A.name,
              offset: A.offset?.value,
              add: m.startOffsetAdd
            },
            end: {
              name: T.name,
              offset: T.offset?.value,
              add: m.endOffsetAdd
            }
          });
        });
      }
    return l && (b.id = l), b;
  });
  return u.length > 1 && u.forEach((m) => m.persist?.()), new O(u, {
    ...e,
    trigger: { ...n || {} },
    // make sure the group is ready after all animation targets are measured and mutated
    measured: new Promise((m) => E.mutate(m))
  });
}
function Wt(t, e, n) {
  const { duration: o, delay: s, iterations: i = 1, fill: r, easing: a = "linear", direction: f } = t.options, d = t.effect.name, c = o === "auto", { sequenceId: u, delay: m, offset: h, offsetEasing: l = "linear" } = n || {};
  let p = `${s ?? 0}ms`;
  if (u && typeof l == "string") {
    const $ = zt(l);
    if ($) {
      const g = (s ?? 0) + (m ?? 0);
      if (h) {
        const y = $(
          `(var(--motion-${u}-index, 0) / var(--motion-${u}-last, 1))`
        );
        p = `calc(${`(${g} + ${y} * ${h} * var(--motion-${u}-last, 1))`} * 1ms)`;
      } else
        p = `${g}ms`;
    }
  }
  return `${d} ${c ? "auto" : `${o}ms`}${c ? " " : ` ${p} `}${a}${r && r !== "none" ? ` ${r}` : ""} ${!i || i === 1 / 0 ? "infinite" : i}${f === "normal" ? "" : ` ${f}`} ${e ? "" : "paused"}`;
}
function Bt(t, e, n) {
  return t?.style ? (C(n) && (e.duration = e.duration || 1), t.style(e)) : [];
}
function Qt(t, e, n, o) {
  const s = _(e), i = Bt(s, e), r = Z(i, n, e.effectId, !0), a = n?.trigger === "view-progress";
  return r.map((f, d) => {
    const { start: c, end: u } = a ? J(f.effect) : {};
    return {
      part: f.part,
      animation: Wt(f, a, o),
      composition: f.options.composite,
      custom: f.effect.custom,
      name: f.effect.name,
      keyframes: W(f.effect.keyframes),
      id: f.id && `${f.id}-${d + 1}`,
      animationTimeline: a ? `--${n?.id}` : "",
      animationRange: c || u ? `${c} ${u}` : ""
    };
  });
}
function Kt(t, e, n) {
  const o = _(e), s = t instanceof HTMLElement ? t : v(t);
  if (o && o.prepare && s) {
    const i = { measure: U(s), mutate: Y(s) };
    o.prepare(e, i);
  }
  n && E.mutate(n);
}
function Vt(t, e) {
  const n = _(e);
  if (!n)
    return null;
  if (!n.style)
    return e.effectId && t ? Ht(t, e.effectId, n.parts) : null;
  const o = n.getNames(e), i = X(t, n.parts)?.flatMap((f) => f.getAnimations()), r = i?.map((f) => f.animationName) || [], a = [];
  return o.forEach((f) => {
    r.includes(f) && a.push(
      i?.find((d) => d.animationName === f)
    );
  }), a?.length ? new O(a) : null;
}
function Ht(t, e, n) {
  const s = X(t, n)?.flatMap((i) => i.getAnimations()).filter((i) => {
    const r = i.id || i.animationName;
    return r ? r.startsWith(e) : !0;
  });
  return s?.length ? new O(s) : null;
}
function te(t, e, n, o = {}) {
  const { disabled: s, allowActiveEvent: i, ...r } = o, a = Q(t, e, n, r);
  if (!a)
    return null;
  let f = {};
  if (n.trigger === "view-progress" && !window.ViewTimeline) {
    const d = n.element || v(n.componentId), { ready: c } = a;
    return a.animations.map((u) => ({
      /* we use getters for start and end in order to access the animation's start and end
         only when initializing the scrub scene rather than immediately */
      get start() {
        return u.start;
      },
      get end() {
        return u.end;
      },
      viewSource: d,
      ready: c,
      getProgress() {
        return a.getProgress();
      },
      effect(m, h) {
        const { activeDuration: l } = u.effect.getComputedTiming(), { delay: p } = u.effect.getTiming();
        u.currentTime = ((p || 0) + (l || 0)) * h;
      },
      disabled: s,
      destroy() {
        u.cancel();
      }
    }));
  } else if (n.trigger === "pointer-move") {
    const d = e, { centeredToTarget: c, transitionDuration: u, transitionEasing: m } = d, h = n.axis;
    if (d.keyframeEffect) {
      const l = a;
      return l.animations?.length === 0 ? null : {
        target: (typeof t == "string" ? v(t) : t) ?? void 0,
        centeredToTarget: c,
        ready: l.ready,
        _currentProgress: 0,
        getProgress() {
          return this._currentProgress;
        },
        effect($, g) {
          const y = h === "x" ? g.x : g.y;
          this._currentProgress = y, l.progress(y);
        },
        disabled: s ?? !1,
        destroy() {
          l.cancel();
        }
      };
    }
    f = {
      centeredToTarget: c,
      allowActiveEvent: i
    }, e.customEffect && u && (f.transitionDuration = u, f.transitionEasing = V(m)), f.target = a.target;
  }
  return {
    ...f,
    getProgress() {
      return a.getProgress();
    },
    effect(d, c, u, m) {
      a.progress(
        u ? {
          // @ts-expect-error spread error on p
          ...c,
          v: u,
          active: m
        } : c
      );
    },
    disabled: s,
    destroy() {
      a.cancel();
    }
  };
}
function Xt(t, e, n, o = !1) {
  const s = Vt(t, e);
  return s ? (s.ready = new Promise((i) => {
    Kt(t, e, i);
  }), s) : Q(t, e, n, { reducedMotion: o });
}
function Jt(t) {
  return t === null ? [null] : typeof t == "string" ? Array.from(document.querySelectorAll(t)) : Array.isArray(t) ? t : [t];
}
function Ut(t, e) {
  const n = [];
  for (const { target: o, options: s } of t) {
    const i = Jt(o);
    for (const r of i) {
      const a = Xt(
        r,
        s,
        void 0,
        e?.reducedMotion
      );
      a instanceof O && n.push(a);
    }
  }
  return n;
}
function ee(t, e, n) {
  const o = Ut(e, n);
  return new Nt(o, t);
}
export {
  Et as backIn,
  It as backInOut,
  vt as backOut,
  yt as circIn,
  wt as circInOut,
  bt as circOut,
  Ut as createAnimationGroups,
  N as cssEasings,
  I as cubicBezierCalc,
  kt as cubicBezierEasing,
  rt as cubicIn,
  ct as cubicInOut,
  at as cubicOut,
  ht as expoIn,
  $t as expoInOut,
  gt as expoOut,
  Xt as getAnimation,
  Qt as getCSSAnimation,
  _t as getCssUnits,
  St as getEasing,
  Ht as getElementAnimation,
  Vt as getElementCSSAnimation,
  V as getJsEasing,
  zt as getJsEasingInCSS,
  jt as getRegisteredEffect,
  te as getScrubScene,
  ee as getSequence,
  Q as getWebAnimation,
  x as jsEasings,
  z as jsEasingsInCSS,
  j as linear,
  W as normalizeKeyframes,
  Kt as prepareAnimation,
  it as quadIn,
  ot as quadInOut,
  st as quadOut,
  ut as quartIn,
  mt as quartInOut,
  ft as quartOut,
  lt as quintIn,
  pt as quintInOut,
  dt as quintOut,
  Zt as registerEffects,
  tt as sineIn,
  nt as sineInOut,
  et as sineOut,
  Yt as toCSSPropertyName,
  At as toWAAPIPropertyName
};
//# sourceMappingURL=motion.js.map
