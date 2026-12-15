function Tn(e) {
  return [...e.matchAll(/\[([^\]]+)]/g)].map(([t, n]) => n);
}
function R(e, t) {
  const n = Tn(t);
  let s = 0;
  return n.length ? e.replace(/\[]/g, () => {
    const i = n[s++];
    return i !== void 0 ? `[${i}]` : "[]";
  }) : e;
}
function _n(e, t) {
  return e.trigger === "viewEnter" && t.triggerType === "once" && B(e) === B(t);
}
function B(e) {
  const { key: t, listContainer: n, listItemSelector: s, selector: i } = e;
  return `${t}\0${n || ""}\0${s || ""}\0${i || ""}`;
}
const Qe = "$";
class ce {
  animations;
  options;
  ready;
  isCSS;
  longestAnimation;
  constructor(t, n) {
    this.animations = t, this.options = n, this.ready = n?.measured || Promise.resolve(), this.isCSS = t[0] instanceof CSSAnimation, this.longestAnimation = this._getAnimationWithLongestEndTime();
  }
  _getAnimationWithLongestEndTime() {
    return this.animations.reduce((t, n) => {
      const s = t.effect?.getComputedTiming().endTime ?? 0, i = n.effect?.getComputedTiming().endTime ?? 0;
      return s > i ? t : n;
    }, this.animations[0]);
  }
  getProgress() {
    return this.longestAnimation?.effect?.getComputedTiming().progress || 0;
  }
  async play(t) {
    await this.ready;
    for (const n of this.animations)
      n.play();
    await Promise.all(this.animations.map((n) => n.ready)), t && t();
  }
  pause() {
    for (const t of this.animations)
      t.pause();
  }
  async reverse(t) {
    await this.ready;
    for (const n of this.animations)
      n.reverse();
    await Promise.all(this.animations.map((n) => n.ready)), t && t();
  }
  progress(t) {
    for (const n of this.animations) {
      const { delay: s, duration: i, iterations: r } = n.effect.getTiming(), o = (Number.isFinite(i) ? i : 0) * (Number.isFinite(r) ? r : 1);
      n.currentTime = ((s || 0) + o) * t;
    }
  }
  cancel() {
    for (const t of this.animations)
      t.cancel();
  }
  setPlaybackRate(t) {
    for (const n of this.animations)
      n.playbackRate = t;
  }
  async onFinish(t) {
    try {
      await Promise.all(this.animations.map((s) => s.finished));
      const n = this.animations[0];
      if (n && !this.isCSS) {
        const s = n.effect?.target;
        if (s) {
          const i = this.options?.effectId || n.id, r = new CustomEvent("animationend", { detail: { effectId: i } });
          s.dispatchEvent(r);
        }
      }
      t();
    } catch (n) {
      console.warn("animation was interrupted - aborting onFinish callback - ", n);
    }
  }
  async onAbort(t) {
    try {
      await Promise.all(this.animations.map((n) => n.finished));
    } catch (n) {
      if (n.name === "AbortError") {
        const s = this.animations[0];
        if (s && !this.isCSS) {
          const i = s.effect?.target;
          if (i) {
            const r = new Event("animationcancel");
            i.dispatchEvent(r);
          }
        }
        t();
      }
    }
  }
  get finished() {
    return Promise.all(this.animations.map((t) => t.finished));
  }
  get playState() {
    return this.animations.some((t) => t.playState === "running") ? "running" : this.animations[0]?.playState;
  }
  hasAnimationName(t) {
    return this.animations.some((n) => n.animationName === t);
  }
  hasAnimationId(t) {
    return this.animations.some((n) => n.id === t);
  }
  getTimingOptions() {
    return this.animations.map((t) => {
      const n = t.effect?.getTiming(), s = n?.delay ?? 0, i = Number(n?.duration) || 0, r = n?.iterations ?? 1;
      return {
        delay: s,
        duration: i,
        iterations: r
      };
    });
  }
}
const Pt = (e) => e, Mn = (e) => 1 - Math.cos(e * Math.PI / 2), On = (e) => Math.sin(e * Math.PI / 2), Cn = (e) => -(Math.cos(Math.PI * e) - 1) / 2, Pn = (e) => e ** 2, An = (e) => 1 - (1 - e) ** 2, kn = (e) => e < 0.5 ? 2 * e ** 2 : 1 - (-2 * e + 2) ** 2 / 2, qn = (e) => e ** 3, Rn = (e) => 1 - (1 - e) ** 3, Ln = (e) => e < 0.5 ? 4 * e ** 3 : 1 - (-2 * e + 2) ** 3 / 2, Fn = (e) => e ** 4, xn = (e) => 1 - (1 - e) ** 4, Nn = (e) => e < 0.5 ? 8 * e ** 4 : 1 - (-2 * e + 2) ** 4 / 2, jn = (e) => e ** 5, Dn = (e) => 1 - (1 - e) ** 5, zn = (e) => e < 0.5 ? 16 * e ** 5 : 1 - (-2 * e + 2) ** 5 / 2, Hn = (e) => e === 0 ? 0 : 2 ** (10 * e - 10), Gn = (e) => e === 1 ? 1 : 1 - 2 ** (-10 * e), Wn = (e) => e === 0 ? 0 : e === 1 ? 1 : e < 0.5 ? 2 ** (20 * e - 10) / 2 : (2 - 2 ** (-20 * e + 10)) / 2, Vn = (e) => 1 - Math.sqrt(1 - e ** 2), Bn = (e) => Math.sqrt(1 - (e - 1) ** 2), Yn = (e) => e < 0.5 ? (1 - Math.sqrt(1 - 4 * e ** 2)) / 2 : (Math.sqrt(-(2 * e - 3) * (2 * e - 1)) + 1) / 2, Un = (e) => 2.70158 * e ** 3 - 1.70158 * e ** 2, Kn = (e) => 1 + 2.70158 * (e - 1) ** 3 + 1.70158 * (e - 1) ** 2, Xn = (e, t = 1.70158 * 1.525) => e < 0.5 ? (2 * e) ** 2 * ((t + 1) * 2 * e - t) / 2 : ((2 * e - 2) ** 2 * ((t + 1) * (e * 2 - 2) + t) + 2) / 2, ct = {
  linear: Pt,
  sineIn: Mn,
  sineOut: On,
  sineInOut: Cn,
  quadIn: Pn,
  quadOut: An,
  quadInOut: kn,
  cubicIn: qn,
  cubicOut: Rn,
  cubicInOut: Ln,
  quartIn: Fn,
  quartOut: xn,
  quartInOut: Nn,
  quintIn: jn,
  quintOut: Dn,
  quintInOut: zn,
  expoIn: Hn,
  expoOut: Gn,
  expoInOut: Wn,
  circIn: Vn,
  circOut: Bn,
  circInOut: Yn,
  backIn: Un,
  backOut: Kn,
  backInOut: Xn
}, Q = (e, t, n, s, i) => {
  const r = 3 * t, o = 3 * (s - 2 * t), a = 1 - 3 * s + 3 * t, u = 3 * n, f = 3 * (i - 2 * n), c = 1 - 3 * i + 3 * n;
  let l;
  if (a === 0)
    l = o === 0 ? `(${e} / ${r})` : `((sqrt(max(0, ${r * r} + ${4 * o} * ${e})) - ${r}) / ${2 * o})`;
  else {
    const d = o / (3 * a), h = 2 * Math.pow(o, 3) - 9 * r * o * a, p = 54 * Math.pow(a, 3), m = (3 * a * r - o * o) / (9 * a * a), g = `((${h} - ${27 * a * a} * ${e}) / ${p})`;
    if (m < 0) {
      const v = 2 * Math.sqrt(-m);
      let y = 0;
      for (const w of [0, 1, 2])
        [0, 0.25, 0.5, 0.75, 1].every((b) => {
          const I = Math.min(
            Math.max(2 * (h - 27 * a * a * b) / (p * m * v), -1),
            1
          ), T = v * Math.cos((Math.acos(I) - w * 2 * Math.PI) / 3) - d;
          return T >= -1e-6 && T <= 1.000001;
        }) && (y = w);
      const S = `(acos(clamp(-1, ${2 / (m * v)} * ${g}, 1)) - ${360 * y}deg) / 3`;
      l = `(${v} * cos(${S}) - ${d})`;
    } else {
      const v = `sqrt(pow(${g}, 2) + ${Math.pow(m, 3)})`;
      l = `(pow(${v} - ${g}, 1 / 3) - pow(${v} + ${g}, 1 / 3) - ${d})`;
    }
  }
  return `(${c} * pow(${l}, 3) + ${f} * pow(${l}, 2) + ${u} * ${l})`;
}, ut = {
  linear: (e) => e,
  ease: (e) => Q(e, 0.25, 0.1, 0.25, 1),
  easeIn: (e) => Q(e, 0.42, 0, 1, 1),
  easeOut: (e) => Q(e, 0, 0, 0.58, 1),
  easeInOut: (e) => Q(e, 0.42, 0, 0.58, 1),
  sineIn: (e) => `(1 - cos(${e} * 90deg))`,
  sineOut: (e) => `(sin(${e} * 90deg))`,
  sineInOut: (e) => `((1 - cos(${e} * 180deg)) / 2)`,
  quadIn: (e) => `(${e} * ${e})`,
  quadOut: (e) => `(1 - (1 - ${e}) * (1 - ${e}))`,
  quadInOut: (e) => `(round(${e}) * (1 - (-2 * ${e} + 2) * (-2 * ${e} + 2) / 2) + (1 - round(${e})) * 2 * ${e} * ${e})`,
  cubicIn: (e) => `pow(${e}, 3)`,
  cubicOut: (e) => `(1 - pow(1 - ${e}, 3))`,
  cubicInOut: (e) => `(round(${e}) * (1 - pow(-2 * ${e} + 2, 3) / 2) + (1 - round(${e})) * 4 * pow(${e}, 3))`,
  quartIn: (e) => `pow(${e}, 4)`,
  quartOut: (e) => `(1 - pow(1 - ${e}, 4))`,
  quartInOut: (e) => `(round(${e}) * (1 - pow(-2 * ${e} + 2, 4) / 2) + (1 - round(${e})) * 8 * pow(${e}, 4))`,
  quintIn: (e) => `pow(${e}, 5)`,
  quintOut: (e) => `(1 - pow(1 - ${e}, 5))`,
  quintInOut: (e) => `(round(${e}) * (1 - pow(-2 * ${e} + 2, 5) / 2) + (1 - round(${e})) * 16 * pow(${e}, 5))`,
  expoIn: (e) => `(pow(2, 10 * ${e} - 10) - pow(2, -10) * (1 - ${e}))`,
  expoOut: (e) => `(1 - pow(2, -10 * ${e}) + pow(2, -10) * ${e})`,
  expoInOut: (e) => `((round(${e}) * (2 - pow(2, -20 * ${e} + 10)) + (1 - round(${e})) * pow(2, 20 * ${e} - 10)) / 2)`,
  circIn: (e) => `(1 - sqrt(1 - ${e} * ${e}))`,
  circOut: (e) => `sqrt(1 - (${e} - 1) * (${e} - 1))`,
  circInOut: (e) => `((round(${e}) * (sqrt(max(0, (3 - 2 * ${e}) * (2 * ${e} - 1))) + 1) + (1 - round(${e})) * (1 - sqrt(max(0, 1 - 4 * ${e} * ${e})))) / 2)`,
  backIn: (e) => `(2.70158 * pow(${e}, 3) - 1.70158 * ${e} * ${e})`,
  backOut: (e) => `(1 + 2.70158 * pow(${e} - 1, 3) + 1.70158 * (${e} - 1) * (${e} - 1))`,
  backInOut: (e) => `((round(${e}) * (2 + (2 * ${e} - 2) * (2 * ${e} - 2) * (2.5949095 + 3.5949095 * (2 * ${e} - 2))) + (1 - round(${e})) * 4 * ${e} * ${e} * (3.5949095 * 2 * ${e} - 2.5949095)) / 2)`
}, ft = {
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
function Qn(e) {
  return e === "percentage" ? "%" : e || "px";
}
const Zn = /^(webkit|moz|ms|o)(?=[A-Z])/, Jn = Object.assign(/* @__PURE__ */ Object.create(null), {
  float: "cssFloat",
  "animation-timing-function": "easing",
  "animation-composition": "composite"
});
function $e(e) {
  return e.startsWith("--") ? e : (Zn.test(e) ? `-${e}` : e).replace(/[A-Z]/g, (n) => `-${n.toLowerCase()}`);
}
function es(e) {
  return e.startsWith("--") || !e.includes("-") ? e : e.replace(/^-/, "").replace(/-([a-z])/g, (t, n) => n.toUpperCase());
}
function At(e) {
  return Jn[e] || es(e);
}
function ts(e) {
  for (const t in e)
    if (Object.hasOwn(e, t) && At(t) !== t)
      return !0;
  return !1;
}
function kt(e) {
  if (!Array.isArray(e))
    return e;
  let t;
  return e.forEach((n, s) => {
    if (!n || typeof n != "object" || !ts(n))
      return;
    t ??= e.slice();
    const i = {};
    for (const r in n)
      Object.hasOwn(n, r) && (i[At(r)] = n[r]);
    t[s] = i;
  }), t || e;
}
function Ee(e) {
  return e ? ft[e] || e : ft.linear;
}
function ns(e, t, n, s) {
  const i = 3 * e, r = 3 * (n - e) - i, o = 1 - i - r, a = 3 * t, u = 3 * (s - t) - a, f = 1 - a - u, c = (p) => ((o * p + r) * p + i) * p, l = (p) => ((f * p + u) * p + a) * p, d = (p) => (3 * o * p + 2 * r) * p + i;
  function h(p) {
    let m = p;
    for (let y = 0; y < 8; y++) {
      const S = c(m) - p;
      if (Math.abs(S) < 1e-7) return m;
      const w = d(m);
      if (Math.abs(w) < 1e-6) break;
      m -= S / w;
    }
    let g = 0, v = 1;
    for (m = (g + v) / 2; v - g > 1e-7; ) {
      const y = c(m);
      if (Math.abs(y - p) < 1e-7) return m;
      p > y ? g = m : v = m, m = (g + v) / 2;
    }
    return m;
  }
  return (p) => p <= 0 ? 0 : p >= 1 ? 1 : l(h(p));
}
function qt(e) {
  const t = e.match(
    /^cubic-bezier\(\s*(-?[\d.]+)\s*,\s*(-?[\d.]+)\s*,\s*(-?[\d.]+)\s*,\s*(-?[\d.]+)\s*\)$/
  );
  if (!t) return;
  const n = parseFloat(t[1]), s = parseFloat(t[2]), i = parseFloat(t[3]), r = parseFloat(t[4]);
  if (![n, s, i, r].some(isNaN))
    return [n, s, i, r];
}
function ss(e) {
  const t = qt(e);
  if (!(!t || t.some(isNaN)))
    return ns(...t);
}
function is(e) {
  const t = qt(e);
  if (!(!t || t.some(isNaN)))
    return (n) => Q(n, ...t);
}
function Rt(e) {
  const t = e.match(/^linear\((.+)\)$/);
  if (!t) return;
  const n = t[1].split(",").map((r) => r.trim()).filter(Boolean);
  if (n.length === 0) return;
  const s = [];
  for (const r of n) {
    const o = r.split(/\s+/), a = parseFloat(o[0]);
    if (isNaN(a)) return;
    const u = [];
    for (let f = 1; f < o.length; f++)
      if (o[f].endsWith("%")) {
        const c = parseFloat(o[f]) / 100;
        if (isNaN(c)) return;
        u.push(c);
      }
    u.length === 0 ? s.push({ output: a, pos: null }) : u.length === 1 ? s.push({ output: a, pos: u[0] }) : (s.push({ output: a, pos: u[0] }), s.push({ output: a, pos: u[1] }));
  }
  if (s.length === 0) return;
  s[0].pos === null && (s[0].pos = 0), s[s.length - 1].pos === null && (s[s.length - 1].pos = 1);
  let i = 0;
  for (; i < s.length; )
    if (s[i].pos === null) {
      const r = i - 1;
      let o = i;
      for (; o < s.length && s[o].pos === null; ) o++;
      const a = s[r].pos, u = s[o].pos, f = o - r;
      for (let c = r + 1; c < o; c++)
        s[c].pos = a + (u - a) * (c - r) / f;
      i = o + 1;
    } else
      i++;
  for (let r = 1; r < s.length; r++)
    s[r].pos < s[r - 1].pos && (s[r].pos = s[r - 1].pos);
  return s;
}
function rs(e) {
  const t = Rt(e);
  if (t)
    return (n) => {
      if (n <= t[0].pos) return t[0].output;
      const s = t[t.length - 1];
      if (n >= s.pos) return s.output;
      let i = 0, r = t.length - 1;
      for (; i < r - 1; ) {
        const u = i + r >>> 1;
        t[u].pos <= n ? i = u : r = u;
      }
      const o = t[i], a = t[r];
      return a.pos === o.pos ? a.output : o.output + (a.output - o.output) * (n - o.pos) / (a.pos - o.pos);
    };
}
function os(e) {
  const t = Rt(e);
  if (t)
    return (n) => {
      const s = [`${t[0].output}`];
      for (let i = 1; i < t.length; i++) {
        const r = t[i].pos - t[i - 1].pos, o = t[i].output - t[i - 1].output;
        if (r === 0 && t[i - 1].pos === 0)
          s.push(`${o}`);
        else {
          const a = r === 0 ? `round(${n} / ${2 * t[i - 1].pos})` : `(${n} - ${t[i - 1].pos}) / ${r}`;
          s.push(`clamp(0, ${a}, 1) * ${o}`);
        }
      }
      return `(${s.join(" + ")})`;
    };
}
function Ze(e) {
  if (!e) return;
  const t = ct[e];
  return t || (ss(e) ?? rs(e) ?? ct.linear);
}
function as(e) {
  if (!e) return;
  const t = ut[e];
  return t || (is(e) ?? os(e) ?? ut.linear);
}
class cs extends ce {
  animationGroups;
  delay;
  offset;
  offsetEasing;
  sequenceId;
  timingOptions;
  constructor(t, n = {}) {
    const s = t.flatMap((i) => [...i.animations]);
    super(s), this.animationGroups = t, this.delay = n.delay ?? 0, this.offset = n.offset ?? 0, this.sequenceId = n.sequenceId, this.offsetEasing = typeof n.offsetEasing == "function" ? n.offsetEasing : Ze(n.offsetEasing) ?? Pt, this.timingOptions = this.animationGroups.map((i) => i.getTimingOptions().map(({ delay: r, duration: o, iterations: a }) => ({
      delay: r,
      duration: Number.isFinite(o) ? o : 0,
      iterations: Number.isFinite(a) ? a : 1
    }))), this.applyOffsets(), this.ready = Promise.all(t.map((i) => i.ready)).then(() => {
    });
  }
  /**
   * Calculates stagger delay offsets for each animation group using the formula:
   *   easing(i / last) * last * offset
   * where i is the group index and last is the index of the final group.
   */
  calculateOffsets() {
    const t = this.animationGroups.length;
    if (t <= 1) return [0];
    const n = t - 1;
    return Array.from(
      { length: t },
      (s, i) => this.offsetEasing(i / n) * n * this.offset | 0
    );
  }
  applyOffsets() {
    if (this.animationGroups.length === 0 || this.animations.length === 0) return;
    const t = this.calculateOffsets(), n = this.getSequenceActiveDuration(t), s = this.animationGroups.length - 1;
    this.animationGroups.forEach((i, r) => {
      i.animations.forEach((o, a) => {
        const u = o.effect;
        if (!u) return;
        const { delay: f, duration: c, iterations: l } = this.timingOptions[r][a], d = f + t[r], h = n - (d + c * l);
        if (i.isCSS && this.sequenceId) {
          const { target: p } = u;
          p instanceof HTMLElement && (p.style.setProperty(`--motion-${this.sequenceId}-index`, `${r}`), p.style.setProperty(`--motion-${this.sequenceId}-last`, `${s}`)), u.updateTiming({ endDelay: h });
        } else
          u.updateTiming({ delay: d + this.delay, endDelay: h });
      });
    });
  }
  getSequenceActiveDuration(t) {
    const n = [];
    for (let s = 0; s < this.timingOptions.length; s++) {
      const i = this.timingOptions[s].reduce((r, o) => {
        if (!o) return r;
        const { delay: a, duration: u, iterations: f } = o;
        return Math.max(r, a + u * f);
      }, 0);
      n.push(t[s] + i);
    }
    return Math.max(...n);
  }
  /**
   * Inserts new AnimationGroups at specified indices, then recalculates
   * stagger offsets for all groups. Each entry specifies the target index
   * in the animationGroups array where the group should be inserted.
   */
  addGroups(t) {
    if (t.length === 0) return;
    const n = [...t].sort((s, i) => i.index - s.index);
    for (const { index: s, group: i } of n) {
      const r = Math.min(s, this.animationGroups.length);
      this.animationGroups.splice(r, 0, i), this.timingOptions.splice(r, 0, i.getTimingOptions());
      const o = [...i.animations], a = this.animationGroups.slice(0, r).reduce((u, f) => u + f.animations.length, 0);
      this.animations.splice(a, 0, ...o);
    }
    this.applyOffsets(), this.ready = Promise.all(this.animationGroups.map((s) => s.ready)).then(() => {
    });
  }
  /**
   * Removes AnimationGroups that match the predicate, then recalculates
   * stagger offsets for remaining groups. Cancelled animations in removed
   * groups are returned.
   */
  removeGroups(t) {
    const n = [], s = [], i = [];
    for (let r = 0; r < this.animationGroups.length; r++)
      t(this.animationGroups[r]) ? n.push(this.animationGroups[r]) : (s.push(this.animationGroups[r]), i.push(this.timingOptions[r]));
    if (n.length === 0) return n;
    for (const r of n)
      r.cancel();
    return this.animationGroups = s, this.timingOptions = i, this.animations = s.flatMap((r) => [...r.animations]), this.applyOffsets(), this.ready = Promise.all(this.animationGroups.map((r) => r.ready)).then(() => {
    }), n;
  }
  async onFinish(t) {
    try {
      await Promise.all(this.animationGroups.map((n) => n.finished)), t();
    } catch (n) {
      console.warn("animation was interrupted - aborting onFinish callback - ", n);
    }
  }
}
class us {
  _animation;
  customEffect;
  progress;
  _tickCbId;
  constructor(t, n, s, i) {
    const r = new KeyframeEffect(n, [], {
      ...s,
      composite: "add"
    }), { timeline: o } = i;
    this._animation = new Animation(r, o), this._animation.persist(), this._tickCbId = null, this.progress = null, this.customEffect = (a) => t(r.target, a), this.addEventListener("finish", () => {
      this.timeline === document.timeline && (this._update(), this._stopTicking());
    });
  }
  _update() {
    const t = this.effect?.getComputedTiming().progress ?? null;
    t !== this.progress && (this.customEffect?.(t), this.progress = t);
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
    } catch (t) {
      this._tickCbId = null, console.error(
        `failed to run customEffect! effectId: ${this.id}, error: ${t instanceof Error ? t.message : t}`
      );
    }
  }
  // Animation timing properties
  get currentTime() {
    return this._animation.currentTime;
  }
  set currentTime(t) {
    this._animation.currentTime = t, this._update();
  }
  get startTime() {
    return this._animation.startTime;
  }
  set startTime(t) {
    this._animation.startTime = t;
  }
  get rangeStart() {
    return this._animation.rangeStart;
  }
  set rangeStart(t) {
    this._animation.rangeStart = t;
  }
  get rangeEnd() {
    return this._animation.rangeEnd;
  }
  set rangeEnd(t) {
    this._animation.rangeEnd = t;
  }
  get playbackRate() {
    return this._animation.playbackRate;
  }
  set playbackRate(t) {
    this._animation.playbackRate = t;
  }
  // Animation basic properties
  get id() {
    return this._animation.id;
  }
  set id(t) {
    this._animation.id = t;
  }
  get effect() {
    return this._animation.effect;
  }
  set effect(t) {
    this._animation.effect = t;
  }
  get timeline() {
    return this._animation.timeline;
  }
  set timeline(t) {
    this._animation.timeline = t;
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
  set oncancel(t) {
    this._animation.oncancel = t;
  }
  get onfinish() {
    return this._animation.onfinish;
  }
  set onfinish(t) {
    this._animation.onfinish = t;
  }
  get onremove() {
    return this._animation.onremove;
  }
  set onremove(t) {
    this._animation.onremove = t;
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
  updatePlaybackRate(t) {
    this._animation.updatePlaybackRate(t);
  }
  // Animation events API
  addEventListener(t, n, s) {
    this._animation.addEventListener(t, n, s);
  }
  removeEventListener(t, n, s) {
    this._animation.removeEventListener(t, n, s);
  }
  dispatchEvent(t) {
    return this._animation.dispatchEvent(t);
  }
}
function fs(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var we = { exports: {} }, lt = we.exports, dt;
function ls() {
  return dt || (dt = 1, (function(e) {
    (function(t) {
      var n = function() {
      }, s = t.requestAnimationFrame || t.webkitRequestAnimationFrame || t.mozRequestAnimationFrame || t.msRequestAnimationFrame || function(c) {
        return setTimeout(c, 16);
      };
      function i() {
        var c = this;
        c.reads = [], c.writes = [], c.raf = s.bind(t);
      }
      i.prototype = {
        constructor: i,
        /**
         * We run this inside a try catch
         * so that if any jobs error, we
         * are able to recover and continue
         * to flush the batch until it's empty.
         *
         * @param {Array} tasks
         */
        runTasks: function(c) {
          for (var l; l = c.shift(); ) l();
        },
        /**
         * Adds a job to the read batch and
         * schedules a new frame if need be.
         *
         * @param  {Function} fn
         * @param  {Object} ctx the context to be bound to `fn` (optional).
         * @public
         */
        measure: function(c, l) {
          var d = l ? c.bind(l) : c;
          return this.reads.push(d), r(this), d;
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
        mutate: function(c, l) {
          var d = l ? c.bind(l) : c;
          return this.writes.push(d), r(this), d;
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
          var l = Object.create(this);
          return u(l, c), l.fastdom = this, l.initialize && l.initialize(), l;
        },
        // override this with a function
        // to prevent Errors in console
        // when tasks throw
        catch: null
      };
      function r(c) {
        c.scheduled || (c.scheduled = !0, c.raf(o.bind(null, c)));
      }
      function o(c) {
        var l = c.writes, d = c.reads, h;
        try {
          n("flushing reads", d.length), c.runTasks(d), n("flushing writes", l.length), c.runTasks(l);
        } catch (p) {
          h = p;
        }
        if (c.scheduled = !1, (d.length || l.length) && r(c), h)
          if (n("task errored", h.message), c.catch) c.catch(h);
          else throw h;
      }
      function a(c, l) {
        var d = c.indexOf(l);
        return !!~d && !!c.splice(d, 1);
      }
      function u(c, l) {
        for (var d in l)
          l.hasOwnProperty(d) && (c[d] = l[d]);
      }
      var f = t.fastdom = t.fastdom || new i();
      e.exports = f;
    })(typeof window < "u" ? window : typeof lt < "u" ? lt : globalThis);
  })(we)), we.exports;
}
var ds = ls();
const A = /* @__PURE__ */ fs(ds), De = {};
function hs(e) {
  Object.assign(De, e);
}
function Je(e, t = !0) {
  return e in De ? De[e] : (t && console.warn(
    `${e} not found in registry. Please make sure to import and register the preset.`
  ), null);
}
function Y(e, t) {
  return e ? (t || document).getElementById(e) : null;
}
function Lt(e, t) {
  return e?.matches(`[data-motion-part~="${t}"]`) ? e : e?.querySelector(`[data-motion-part~="${t}"]`);
}
function Ft(e, t) {
  const n = typeof e == "string" ? Y(e) : e;
  return t?.length ? t.map((s) => Lt(n, s)).filter(Boolean) : n ? [n] : [];
}
function ms(e) {
  const t = e.alternate ? "alternate" : "";
  return e.reversed ? `${t ? `${t}-` : ""}reverse` : t || "normal";
}
function Fe(e) {
  return `${e.value}${Qn(e.unit)}`;
}
function ht(e, t, n) {
  return `${e.name || "cover"} ${n && e.offset.unit !== "percentage" ? `calc(100% + ${Fe(e.offset)}${t ? ` + ${t}` : ""})` : t ? `calc(${Fe(e.offset)} + ${t})` : Fe(e.offset)}`;
}
function xt(e) {
  return {
    start: ht(e.startOffset, e.startOffsetAdd),
    end: ht(e.endOffset, e.endOffsetAdd, !0)
  };
}
function Nt(e) {
  return (t) => A.measure(() => t(e));
}
function jt(e) {
  return (t) => A.mutate(() => t(e));
}
function se(e) {
  if (e.namedEffect) {
    const t = e.namedEffect.type;
    return typeof t == "string" ? Je(t) : null;
  } else if (e.keyframeEffect) {
    const t = (s) => {
      const { name: i, keyframes: r } = s.keyframeEffect;
      return [{ ...s, name: i, keyframes: r }];
    };
    return { web: t, style: t, getNames: (s) => {
      const { effectId: i } = s, { name: r } = s.keyframeEffect, o = r || i;
      return o ? [o] : [];
    } };
  } else if (e.customEffect)
    return (t) => [{ ...t, keyframes: [] }];
  return null;
}
function Dt(e, t, n, s) {
  return e.map((i, r) => {
    const o = {
      fill: i.fill,
      easing: Ee(i.easing),
      iterations: i.iterations === 0 ? 1 / 0 : i.iterations || 1,
      composite: i.composite,
      direction: ms(i)
    };
    return et(t) ? (o.duration = i.duration, o.delay = i.delay || 0) : t?.trigger === "view-progress" && (s || window.ViewTimeline) ? o.duration = "auto" : (o.duration = 99.99, o.delay = 0.01), {
      // pass the preset's object as is - its keyframes and ranges may be getters
      // that must only be read after its measure() callbacks ran
      effect: i,
      options: o,
      id: n && `${n}-${r + 1}`,
      part: i.part
    };
  });
}
function et(e) {
  return !e || e.trigger !== "pointer-move" && e.trigger !== "view-progress";
}
function mt(e, t, n, s, i) {
  if (e) {
    if (et(s) && (t.duration = t.duration || 1, i?.reducedMotion))
      if (t.iterations === 1 || t.iterations == null)
        t = { ...t, duration: 1 };
      else
        return [];
    let r;
    return n instanceof HTMLElement && (r = { measure: Nt(n), mutate: jt(n) }), e.web ? e.web(t, r, i) : e(t, r, i);
  }
  return [];
}
function zt(e, t, n, s, i) {
  const r = typeof e == "string" ? Y(e, i) : e;
  if (n?.trigger === "pointer-move" && !t.keyframeEffect) {
    let d = t;
    t.customEffect && (d = {
      ...t,
      namedEffect: { id: "", type: "CustomMouse" }
    });
    const h = se(
      d
    ), p = mt(
      h,
      t,
      r,
      n,
      s
    );
    return typeof p != "function" ? null : p(r);
  }
  const o = se(t), a = mt(
    o,
    t,
    r,
    n,
    s
  );
  if (!a || a.length === 0)
    return null;
  const u = Dt(a, n, t.effectId);
  let f;
  const c = n?.trigger === "view-progress";
  c && window.ViewTimeline && (f = new ViewTimeline({
    subject: n.element || Y(n.componentId)
  }));
  const l = u.map(({ effect: d, options: h, id: p, part: m }) => {
    const g = m ? Lt(r, m) : r, v = new KeyframeEffect(g || null, [], h);
    A.mutate(() => {
      "timing" in d && v.updateTiming(d.timing), v.setKeyframes(kt(d.keyframes));
    });
    const y = c && f ? { timeline: f } : {}, S = typeof d.customEffect == "function" ? new us(
      d.customEffect,
      g || null,
      h,
      y
    ) : new Animation(v, y.timeline);
    if (c)
      if (f)
        A.mutate(() => {
          if (g) {
            const { start: w, end: $ } = xt(d);
            S.rangeStart = w, S.rangeEnd = $;
          }
          S.play();
        });
      else {
        const { startOffset: w, endOffset: $ } = t;
        A.mutate(() => {
          const b = d.startOffset || w, I = d.endOffset || $;
          Object.assign(S, {
            start: {
              name: b.name,
              offset: b.offset?.value,
              add: d.startOffsetAdd
            },
            end: {
              name: I.name,
              offset: I.offset?.value,
              add: d.endOffsetAdd
            }
          });
        });
      }
    return p && (S.id = p), S;
  });
  return l.length > 1 && l.forEach((d) => d.persist?.()), new ce(l, {
    ...t,
    trigger: { ...n || {} },
    // make sure the group is ready after all animation targets are measured and mutated
    measured: new Promise((d) => A.mutate(d))
  });
}
function ps(e, t, n) {
  const { duration: s, delay: i, iterations: r = 1, fill: o, easing: a = "linear", direction: u } = e.options, f = e.effect.name, c = s === "auto", { sequenceId: l, delay: d, offset: h, offsetEasing: p = "linear" } = n || {};
  let m = `${i ?? 0}ms`;
  if (l && typeof p == "string") {
    const g = as(p);
    if (g) {
      const v = (i ?? 0) + (d ?? 0);
      if (h) {
        const y = g(
          `(var(--motion-${l}-index, 0) / var(--motion-${l}-last, 1))`
        );
        m = `calc(${`(${v} + ${y} * ${h} * var(--motion-${l}-last, 1))`} * 1ms)`;
      } else
        m = `${v}ms`;
    }
  }
  return `${f} ${c ? "auto" : `${s}ms`}${c ? " " : ` ${m} `}${a}${o && o !== "none" ? ` ${o}` : ""} ${!r || r === 1 / 0 ? "infinite" : r}${u === "normal" ? "" : ` ${u}`} ${t ? "" : "paused"}`;
}
function gs(e, t, n) {
  return e?.style ? (et(n) && (t.duration = t.duration || 1), e.style(t)) : [];
}
function vs(e, t, n, s) {
  const i = se(t), r = gs(i, t), o = Dt(r, n, t.effectId, !0), a = n?.trigger === "view-progress";
  return o.map((u, f) => {
    const { start: c, end: l } = a ? xt(u.effect) : {};
    return {
      part: u.part,
      animation: ps(u, a, s),
      composition: u.options.composite,
      custom: u.effect.custom,
      name: u.effect.name,
      keyframes: kt(u.effect.keyframes),
      id: u.id && `${u.id}-${f + 1}`,
      animationTimeline: a ? `--${n?.id}` : "",
      animationRange: c || l ? `${c} ${l}` : ""
    };
  });
}
function ys(e, t, n) {
  const s = se(t), i = e instanceof HTMLElement ? e : Y(e);
  if (s && s.prepare && i) {
    const r = { measure: Nt(i), mutate: jt(i) };
    s.prepare(t, r);
  }
  n && A.mutate(n);
}
function Ht(e, t) {
  const n = se(t);
  if (!n)
    return null;
  if (!n.style)
    return t.effectId && e ? Es(e, t.effectId, n.parts) : null;
  const s = n.getNames(t), r = Ft(e, n.parts)?.flatMap((u) => u.getAnimations()), o = r?.map((u) => u.animationName) || [], a = [];
  return s.forEach((u) => {
    o.includes(u) && a.push(
      r?.find((f) => f.animationName === u)
    );
  }), a?.length ? new ce(a) : null;
}
function Es(e, t, n) {
  const i = Ft(e, n)?.flatMap((r) => r.getAnimations()).filter((r) => {
    const o = r.id || r.animationName;
    return o ? o.startsWith(t) : !0;
  });
  return i?.length ? new ce(i) : null;
}
function Gt(e, t, n, s = {}) {
  const { disabled: i, allowActiveEvent: r, ...o } = s, a = zt(e, t, n, o);
  if (!a)
    return null;
  let u = {};
  if (n.trigger === "view-progress" && !window.ViewTimeline) {
    const f = n.element || Y(n.componentId), { ready: c } = a;
    return a.animations.map((l) => ({
      /* we use getters for start and end in order to access the animation's start and end
         only when initializing the scrub scene rather than immediately */
      get start() {
        return l.start;
      },
      get end() {
        return l.end;
      },
      viewSource: f,
      ready: c,
      getProgress() {
        return a.getProgress();
      },
      effect(d, h) {
        const { activeDuration: p } = l.effect.getComputedTiming(), { delay: m } = l.effect.getTiming();
        l.currentTime = ((m || 0) + (p || 0)) * h;
      },
      disabled: i,
      destroy() {
        l.cancel();
      }
    }));
  } else if (n.trigger === "pointer-move") {
    const f = t, { centeredToTarget: c, transitionDuration: l, transitionEasing: d } = f, h = n.axis;
    if (f.keyframeEffect) {
      const p = a;
      return p.animations?.length === 0 ? null : {
        target: (typeof e == "string" ? Y(e) : e) ?? void 0,
        centeredToTarget: c,
        ready: p.ready,
        _currentProgress: 0,
        getProgress() {
          return this._currentProgress;
        },
        effect(g, v) {
          const y = h === "x" ? v.x : v.y;
          this._currentProgress = y, p.progress(y);
        },
        disabled: i ?? !1,
        destroy() {
          p.cancel();
        }
      };
    }
    u = {
      centeredToTarget: c,
      allowActiveEvent: r
    }, t.customEffect && l && (u.transitionDuration = l, u.transitionEasing = Ze(d)), u.target = a.target;
  }
  return {
    ...u,
    getProgress() {
      return a.getProgress();
    },
    effect(f, c, l, d) {
      a.progress(
        l ? {
          // @ts-expect-error spread error on p
          ...c,
          v: l,
          active: d
        } : c
      );
    },
    disabled: i,
    destroy() {
      a.cancel();
    }
  };
}
function ue(e, t, n, s = !1) {
  const i = Ht(e, t);
  return i ? (i.ready = new Promise((r) => {
    ys(e, t, r);
  }), i) : zt(e, t, n, { reducedMotion: s });
}
function ws(e) {
  return e === null ? [null] : typeof e == "string" ? Array.from(document.querySelectorAll(e)) : Array.isArray(e) ? e : [e];
}
function Wt(e, t) {
  const n = [];
  for (const { target: s, options: i } of e) {
    const r = ws(s);
    for (const o of r) {
      const a = ue(
        o,
        i,
        void 0,
        t?.reducedMotion
      );
      a instanceof ce && n.push(a);
    }
  }
  return n;
}
function Ss(e, t, n) {
  const s = Wt(t, n);
  return new cs(s, e);
}
function bs(e, t = 2) {
  return parseFloat(e.toFixed(t));
}
function $s(e) {
  return /\[]/g.test(e);
}
function Is(e) {
  return e.replace(/[A-Z]/g, (t) => `-${t.toLowerCase()}`);
}
function Se(e, t) {
  return t.includes("&") ? t.replace(/&/g, e) : `${e}${t}`;
}
function ie() {
  return "wi-12343210".replace(
    /\d/g,
    (e) => String.fromCharCode(
      (+e ^ crypto.getRandomValues(new Uint8Array(1))[0] & 15 >> +e / 4) + 97
    )
    // 97 for "a"
  );
}
function Vt(e) {
  return !!(e.transition || e.transitionProperties);
}
function Bt(e) {
  const { transition: t, transitionProperties: n } = e;
  return (t?.styleProperties || n || []).map((i) => ({
    ...i,
    name: $e(i.name)
  }));
}
function Yt(e) {
  let { transition: t, transitionProperties: n } = e, s = [];
  if (t?.styleProperties) {
    const { duration: i, easing: r, delay: o } = t;
    (i || o) && (t.styleProperties.some(
      (u) => u.name.startsWith("--")
    ) ? s = [
      `all ${i || 0}ms ${Ee(r || "ease")}${o ? ` ${o}ms` : ""}`,
      "visibility 0s"
    ] : s = t.styleProperties.map(
      (u) => `${$e(u.name)} ${i || 0}ms ${Ee(
        r || "ease"
      )}${o ? ` ${o}ms` : ""}`
    ));
  } else
    s = n?.filter((i) => i.duration || i.delay).map(
      (i) => `${$e(i.name)} ${i.duration || 0}ms ${Ee(i.easing) || "ease"}${i.delay ? ` ${i.delay}ms` : ""}`
    ) || [];
  return s;
}
function Ts({
  key: e,
  effectId: t,
  transition: n,
  transitionProperties: s,
  childSelector: i = "> :first-child",
  selectorCondition: r
}) {
  const o = Yt({
    transition: n,
    transitionProperties: s
  }), a = Bt({ transition: n, transitionProperties: s }).map(
    (p) => `${p.name}: ${p.value};`
  ), u = e.replace(/"/g, "'"), f = `:is(:state(${t}), :--${t}) ${i}`, c = `[data-interact-effect~="${t}"] ${i}`, l = r ? Se(f, r) : f, d = r ? Se(c, r) : c, h = [
    `${l},
    ${d} {
      ${a.join(`
      `)}
    }`
  ];
  if (o.length) {
    const p = `[data-interact-key="${u}"] ${i}`, m = r ? Se(p, r) : p;
    h.push(`${m} {
      transition: ${o.join(", ")};
    }`);
  }
  return h;
}
function fe(e, t, n) {
  const s = (e || []).filter((i) => t[i]?.type === n && t[i].predicate).map((i) => t[i].predicate).join(") and (");
  return s && `(${s})`;
}
function H(e, t) {
  const n = fe(e, t, "media");
  return n && window.matchMedia(n);
}
function U(e, t) {
  return (e || []).filter((n) => t[n]?.type === "selector" && t[n].predicate).map((n) => `:is(${t[n].predicate})`).join("");
}
const Ce = "__rm-reduce", Ut = "__rm-no-preference", _s = {
  [Ce]: { type: "media", predicate: "prefers-reduced-motion: reduce" },
  [Ut]: {
    type: "media",
    predicate: "prefers-reduced-motion: no-preference"
  }
}, Ms = /* @__PURE__ */ new Set([
  "namedEffect",
  "keyframeEffect",
  "customEffect",
  "transition",
  "transitionProperties",
  "duration",
  "delay",
  "easing",
  "iterations",
  "alternate",
  "fill",
  "reversed",
  "composite",
  "rangeStart",
  "rangeEnd",
  "centeredToTarget",
  "transitionDuration",
  "transitionEasing"
]);
function Kt(e = {}) {
  return { ...e, ..._s };
}
function Pe(...e) {
  return e.find(Boolean) ?? "collapse";
}
function ze(e) {
  return Vt(e) ? "state" : "duration" in e ? "time" : "scrub";
}
function pt(e) {
  const t = ze(e);
  if (t === "state") {
    const { transition: s, transitionProperties: i } = e;
    return {
      ...e,
      ...s && { transition: { ...s, duration: 0 } },
      ...i && {
        transitionProperties: i.map((r) => ({
          ...r,
          duration: 0
        }))
      }
    };
  }
  const { iterations: n = 1 } = e;
  return t === "scrub" || !n || n === 1 / 0 ? null : { ...e, duration: 0 };
}
function Os(e, t, n) {
  const s = ([r]) => Ms.has(r), { keyframeEffect: i } = n;
  return {
    ...Object.fromEntries(Object.entries(e).filter((r) => !s(r))),
    ...Object.fromEntries(Object.entries(n).filter(s)),
    // named after the replacement, or its keyframes would take the original's name
    ...i && {
      keyframeEffect: { ...i, name: i.name || t }
    }
  };
}
function Cs(e, t, n) {
  switch (t) {
    case "ignore":
      return e;
    case "cancel":
      return null;
    case "collapse":
      return pt(e);
    default: {
      const s = n[t];
      return s && ze(s) === ze(e) ? Os(e, t, s) : pt(e);
    }
  }
}
function gt(e, t) {
  return {
    ...e,
    conditions: [...e.conditions || [], t]
  };
}
function Ps(e) {
  return !!e.conditions?.includes(Ce);
}
function Xt(e, t, { effects: n, force: s, collapsesStagger: i }) {
  const r = Cs(e, t, n);
  if (s)
    return r ? [r] : [];
  if (r === e && !i)
    return [e];
  const o = gt(e, Ut);
  return r ? [o, gt(r, Ce)] : [o];
}
const Qt = /* @__PURE__ */ new Map([
  ["viewEnter", "once"],
  ["animationEnd", "once"],
  ["hover", "alternate"],
  ["click", "alternate"],
  ["activate", "alternate"],
  ["interest", "alternate"],
  ["scrollState", "alternate"]
]);
function As({ namedEffect: e, keyframeEffect: t, customEffect: n }, s) {
  return e ? !s && !!e.type : !!t || !(n && s);
}
function vt(e, t) {
  const { namedEffect: n, customEffect: s, keyframeEffect: i, transition: r, transitionProperties: o, ...a } = e;
  return n ? t || !n.type ? a : { namedEffect: n, ...a } : i ? { keyframeEffect: i, ...a } : s ? a : r ? { transition: r, ...a } : o ? { transitionProperties: o, ...a } : a;
}
function Zt(e, t, n, s, i = {}) {
  const { effects: r = {}, conditions: o = {} } = n, { key: a, trigger: u, conditions: f = [] } = t, c = u === "pointerMove";
  e.effectId || (e.effectId = s || ie());
  const { effectId: l } = e, d = { ...r[l] || {}, ...e };
  let { key: h, conditions: p, triggerType: m } = d;
  if (!h) {
    if (!a)
      return null;
    h = a;
  }
  if ($s(h))
    return null;
  const g = f.filter((b) => {
    const I = o[b]?.type;
    return I === "media" || I === "container";
  });
  p = [
    ...new Set(
      [...p || [], ...g].filter(
        (b) => o[b]
      )
    )
  ], m || (m = Qt.get(u));
  const { namedEffect: v, keyframeEffect: y } = d;
  if (!v && y && !y.name) {
    const b = l && !(r[l] && "keyframeEffect" in e);
    y.name = b ? l : ie();
  }
  if (!As(d, c))
    return null;
  const S = { ...d, key: h, conditions: p, effectId: l, triggerType: m }, w = { ...S, initial: _n(t, S) }, $ = Xt(
    w,
    Pe(
      d.reducedMotionPolicy,
      i.policy,
      t.reducedMotionPolicy,
      i.defaultPolicy
    ),
    { effects: r, force: i.force, collapsesStagger: i.collapsesStagger }
  ).map((b) => vt(b, c));
  return $.length ? { ...vt(w, c), variants: $ } : null;
}
function ks(e, t, n, s, i, r = {}) {
  const { sequences: o = {}, conditions: a = {} } = n, { trigger: u, conditions: f = [] } = t;
  e.sequenceId || (e.sequenceId = s || ie());
  const { sequenceId: c } = e, l = { ...o[c] || {}, ...e }, d = Pe(
    l.reducedMotionPolicy,
    t.reducedMotionPolicy,
    r.defaultPolicy
  );
  let {
    effects: h,
    conditions: p,
    triggerType: m,
    delay: g = 0,
    offset: v = 0,
    offsetEasing: y = "linear"
  } = l;
  if (typeof y == "function" || !h)
    return null;
  m || (m = Qt.get(u));
  const S = f.filter((b) => {
    const I = a[b]?.type;
    return I === "media" || I === "container";
  });
  p = [
    ...new Set(
      [...p || [], ...S].filter(
        (b) => a[b]
      )
    )
  ];
  const $ = h.map((b, I) => {
    const T = Zt(
      { ...b, triggerType: m, conditions: [...b.conditions || [], ...p] },
      t,
      n,
      `${c}-eff-${I}`,
      { ...r, policy: d, collapsesStagger: d !== "ignore" }
    );
    return T && Object.assign(T, { slotKey: i?.(I) });
  }).filter((b) => b !== null);
  return $.length ? {
    sequenceId: c,
    triggerType: m,
    conditions: p,
    delay: g,
    offset: v,
    offsetEasing: y,
    reducedMotionPolicy: d,
    effects: $
  } : null;
}
function qs(e) {
  return e === "cssFloat" ? "float" : e === "easing" ? "animation-timing-function" : e === "cssOffset" ? "offset" : e === "composite" ? "animation-composition" : $e(e);
}
function Rs(e) {
  if (!e.length)
    return [];
  const t = e.map((i) => ({ ...i }));
  t[0].offset === void 0 && (t[0].offset = 0), t.length === 1 ? e[0].offset === void 0 && (t[0].offset = 1) : t[t.length - 1].offset === void 0 && (t[t.length - 1].offset = 1);
  let n = 0, s = t[0].offset;
  for (let i = 1; i < t.length; i++)
    if (t[i].offset !== void 0) {
      const r = t[i].offset;
      if (r < s)
        return console.error("Offsets must be monotonically non-decreasing"), [];
      if (r > 1)
        return console.error("Offsets must be in the range [0,1]"), [];
      const o = i - n;
      for (let a = n + 1; a < i; a++) {
        const u = (a - n) / o;
        t[a].offset = s + (r - s) * u;
      }
      n = i, s = r;
    }
  return t;
}
function Ls(e, t) {
  const n = Object.entries(e).filter(([s, i]) => s !== "offset" && i !== void 0 && i !== null).map(([s, i]) => `${qs(s)}: ${i};`).join(`
    `);
  return `${t}% {
    ${n}
  }`;
}
function Fs(e, t) {
  const n = Rs(t);
  if (!n.length)
    return "";
  let s = n.map((i) => {
    const r = i.offset, o = bs(r * 100);
    return Ls(i, o);
  }).join(`
  `);
  return `@keyframes ${e} {
  ${s}
}`;
}
function xs(e) {
  const { key: t, childSelector: n, declarations: s, media: i, states: r, selectorCondition: o, selectorSuffix: a } = e;
  if (!s.length)
    return "";
  let u = `[data-interact-key="${t}"]`;
  if (r && r.length) {
    const l = r.map((d) => `:state(${d}), :--${d}, [data-interact-effect~="${d}"]`).join(", ");
    u = `${u}:is(${l})`;
  }
  n && (u = `${u} ${n}`), a && (u = `${u}${a}`), o && (u = Se(u, o));
  const f = s.map(({ name: l, value: d, important: h }) => `${l}: ${d}${h ? " !important" : ""};`).join(`
  `), c = `${u} {
  ${f}
}`;
  return i ? `@media ${i} {
${c}
}` : c;
}
const He = [
  "animation",
  "animation-composition",
  "animation-timeline",
  "animation-range"
], Ae = [
  ...He,
  "transition",
  "view-timeline"
], ke = ["animation", "transition", "timeline"];
function F(e) {
  return e === "transition" ? "transition" : e === "view-timeline" ? "timeline" : "animation";
}
const Z = {
  transition: "_",
  animation: "none",
  "animation-composition": "replace",
  "animation-timeline": "auto",
  "animation-range": "normal",
  "animation-trigger": "none",
  "view-timeline": "none"
};
function Jt(e) {
  return e.replace(new RegExp("(?<!(^|-))([aeiou]|tion)", "g"), "");
}
function z(e, t, n = !1, s) {
  const i = s === void 0 ? "" : `-c${s}`;
  return `--${Jt(e)}${i}${n ? "-slot" : ""}-${t}`;
}
function re(e, t) {
  return `--${Jt(e)}-c${t}`;
}
function Ns(e, t) {
  return Array.from(
    { length: t + 1 },
    (n, s) => `var(${re(e, s)})`
  ).join(", ");
}
function js(e, t, n, s, i = 0, r) {
  const o = {
    animation: e,
    transition: t,
    timeline: i
  }, a = {
    animation: n,
    transition: s,
    timeline: 0
  }, u = (f, c) => `@property ${c} { syntax: "*"; inherits: false; initial-value: ${Z[f]}; }`;
  return Ae.flatMap((f) => [
    ...Array.from(
      { length: o[F(f)] },
      (c, l) => u(f, z(f, l, !1, r))
    ),
    ...Array.from(
      { length: a[F(f)] },
      (c, l) => u(f, z(f, l, !0, r))
    ),
    // registers the lists of the configs before it too, for elements they don't target
    ...Array.from(
      { length: r !== void 0 && o[F(f)] ? r + 1 : 0 },
      (c, l) => u(f, re(f, l))
    )
  ]);
}
function Ds(e, t, n, s) {
  const i = Ae.filter(
    (a) => e[F(a)].slotsInSequence > 0
  );
  if (i.length === 0)
    return null;
  const r = i.map((a) => {
    const { listIndex: u, slotCursor: f, slotsInSequence: c } = e[F(a)];
    return {
      name: z(a, u, !1, s),
      value: Array.from(
        { length: c },
        (l, d) => `var(${z(a, f + d, !0, s)})`
      ).join(", ")
    };
  }), o = { key: e.key, childSelector: e.childSelector, declarations: r };
  return t && (o.media = fe(t, n || {}, "media"), o.selectorCondition = U(t, n || {})), o;
}
function zs(e, t, n, s = 0, i) {
  if (e.length === 0)
    return "";
  const r = {
    animation: t,
    transition: n,
    timeline: s
  }, o = Ae.filter((f) => r[F(f)] > 0);
  if (o.length === 0)
    return "";
  const a = o.flatMap((f) => {
    const c = Array.from(
      { length: r[F(f)] },
      // TODO: maybe add `-intrct` to names? --anm-0 or --trns-0 could collide with user-defined names
      (l, d) => `var(${z(f, d, !1, i)})`
    ).join(", ");
    return i === void 0 ? [{ name: f, value: c }] : [
      { name: re(f, i), value: c },
      { name: f, value: Ns(f, i) }
    ];
  });
  return `${e.map(
    ({ key: f, childSelector: c }) => `[data-interact-key="${f}"]${c ? ` ${c}` : ""}`
  ).join(", ")} {
${a.map(({ name: f, value: c }) => `  ${f}: ${c};`).join(`
`)}
}`;
}
function Hs(e, t) {
  if (e.length === 0)
    return "";
  if (t === void 0)
    return `:root {
  timeline-scope: ${e.join(", ")};
}`;
  const n = Array.from(
    { length: t + 1 },
    (s, i) => `var(${re("timeline-scope", i)}, --_)`
  ).join(", ");
  return `:root {
  ${re("timeline-scope", t)}: ${e.join(", ")};
  timeline-scope: ${n};
}`;
}
const he = {
  rangeStart: { name: "cover", offset: { value: 0, unit: "percentage" } },
  rangeEnd: { name: "cover", offset: { value: 100, unit: "percentage" } }
};
function Gs(e, t) {
  const n = e?.name ?? he.rangeStart.name, s = t?.name ?? e?.name ?? he.rangeEnd.name, i = {
    name: n,
    offset: e?.offset || he.rangeStart.offset
  }, r = {
    name: s,
    offset: t?.offset || he.rangeEnd.offset
  };
  return { startOffset: i, endOffset: r };
}
const Ws = "interact:scene";
function Vs(e, t) {
  if (e.length === 1)
    return e[0];
  const n = t * (e.length - 1), s = Math.min(Math.floor(n), e.length - 2);
  return e[s] + (e[s + 1] - e[s]) * (n - s);
}
const me = (e, t) => Object.fromEntries(
  Object.entries(e).map(([n, s]) => [n, Vs(s, t)])
), Bs = (e) => Object.values(e).some((t) => !Array.isArray(t));
function Ys(e, t, n = "y") {
  const s = (i) => typeof i == "number" ? me(t, i) : Bs(t) ? {
    ...me(t.x ?? {}, i.x),
    ...me(t.y ?? {}, i.y)
  } : me(t, i[n]);
  return (i, r) => {
    if (!i || r === null)
      return;
    const o = { sceneId: e, values: s(r) };
    i.dispatchEvent(new CustomEvent(Ws, { bubbles: !0, composed: !0, detail: o }));
  };
}
function x(e, t) {
  if ("customEffect" in e && typeof e.customEffect == "object" && (e = {
    ...e,
    customEffect: Ys(
      e.sceneId,
      e.customEffect,
      t
    )
  }), "keyframeEffect" in e && !e.keyframeEffect.name && "effectId" in e && (e.keyframeEffect.name = e.effectId), "duration" in e)
    return {
      id: "",
      ...e
    };
  const { rangeStart: n, rangeEnd: s, ...i } = e, { startOffset: r, endOffset: o } = Gs(n, s);
  return {
    id: "",
    startOffset: r,
    endOffset: o,
    ...i
  };
}
function k(e, t, n) {
  let s = e.get(t);
  s || (s = /* @__PURE__ */ new Set(), e.set(t, s)), s.add(n);
}
function le(e, t) {
  e.get(t)?.forEach((s) => {
    const { source: i, target: r, cleanup: o } = s;
    o();
    const a = i === t ? r : i;
    e.get(a)?.delete(s);
  }), e.delete(t);
}
const yt = [
  { name: "visibility", value: "hidden" },
  { name: "clip-path", value: "none", important: !0 },
  { name: "transform", value: "none", important: !0 },
  { name: "translate", value: "none", important: !0 },
  { name: "scale", value: "none", important: !0 },
  { name: "rotate", value: "none", important: !0 }
], Ge = { animation: !1, transition: !1, timeline: !1 };
function en(e, t) {
  const n = () => ({
    listIndex: 0,
    slotCursor: 0,
    slotsInInteraction: 0,
    slotsInSequence: 0,
    touched: !1
  });
  return {
    key: e,
    childSelector: t,
    partSelectors: /* @__PURE__ */ new Set(),
    assigned: /* @__PURE__ */ new Set(),
    animation: n(),
    transition: n(),
    timeline: n(),
    keyframeEntries: /* @__PURE__ */ new Map()
  };
}
function tn(e, t, n) {
  return Object.fromEntries(
    Ae.map((s) => {
      const i = F(s), { listIndex: r, slotCursor: o, slotsInSequence: a } = e[i];
      return [
        s,
        t[i] ? z(s, o + a, !0, n) : z(s, r, !1, n)
      ];
    })
  );
}
function We(e, t, n) {
  ke.forEach((s) => {
    t[s] && (e[s].touched = !0, n[s] && (e[s].slotsInSequence += 1));
  });
}
function Us(e) {
  const { namedEffect: t, keyframeEffect: n, transition: s, transitionProperties: i } = e;
  return t || n ? "animation" : s || i ? "transition" : null;
}
function nn(e) {
  return (e.variants || [e]).map(Us).find(Boolean) || null;
}
function Ks(e) {
  const t = /* @__PURE__ */ new Map();
  return e.effects.forEach((n) => {
    const s = nn(n);
    if (!s)
      return;
    const i = B(n), r = t.get(i) || { animation: 0, transition: 0, timeline: 0 };
    r[s] += 1, t.set(i, r);
  }), new Map(
    [...t].map(([n, { animation: s, transition: i }]) => [
      n,
      { animation: s > 1, transition: i > 1, timeline: !1 }
    ])
  );
}
function Xs(e) {
  ke.forEach((t) => {
    const n = e[t];
    n.slotsInInteraction = Math.max(n.slotsInInteraction, n.slotsInSequence), n.slotsInSequence = 0;
  });
}
function Qs(e) {
  ke.forEach((t) => {
    const n = e[t];
    n.listIndex += n.touched ? 1 : 0, n.slotCursor += n.slotsInInteraction, n.slotsInInteraction = 0, n.touched = !1;
  });
}
const Zs = {
  animation: "animation",
  "animation-composition": "composition",
  "animation-timeline": "animationTimeline",
  "animation-range": "animationRange"
};
function Js(e, t, n, s) {
  const { key: i, conditions: r } = t, o = fe(r, e.configConditions, "media"), a = U(r, e.configConditions), u = D(t, {
    asCombinator: !0,
    useFirstChild: e.useFirstChild,
    addItemFilter: !0
  }), f = B(t), c = e.targetsMap.get(f) || en(i, u), l = tn(c, Ge, e.configIndex)["view-timeline"];
  return We(c, { animation: !1, transition: !1, timeline: !0 }, Ge), e.targetsMap.set(f, c), s.add(f), {
    key: i,
    media: o,
    selectorCondition: a,
    childSelector: u,
    declarations: [
      {
        name: l,
        value: `--${n}`
      }
    ]
  };
}
function sn(e, t, n, s, i) {
  const r = [];
  for (const o of Object.keys(i)) {
    const a = `${Qe}${o}`;
    a in t && r.push(
      ...i[o](t[a], {
        key: n,
        scope: e,
        config: t
      }).map((u) => ({ ...u, key: n, media: s }))
    );
  }
  return r;
}
function ei(e, t, n, s, i, r) {
  const { assigned: o, childSelector: a, partSelectors: u } = n, f = { animation: !1, transition: !1, timeline: !1 }, {
    key: c,
    effectId: l,
    conditions: d,
    namedEffect: h,
    keyframeEffect: p,
    transition: m,
    transitionProperties: g,
    initial: v
  } = t, y = fe(d, e.configConditions, "media"), S = U(d, e.configConditions), w = [
    {
      key: c,
      media: y,
      selectorCondition: S,
      childSelector: a,
      declarations: []
    }
  ];
  let $ = [];
  const { declarations: b } = w[0];
  e.plugins && w.push(...sn("effect", t, c, y, e.plugins));
  const I = v && t.duration === 0;
  if ((h || p) && !I) {
    const T = x(t), O = vs(null, T, s, r).filter(
      (_) => _.name
    ), C = O.length ? {} : { "": [] };
    O.forEach((_) => {
      const M = _.part || "";
      (C[M] ||= []).push(_);
    }), $ = O.map((_) => ({
      name: _.name,
      keyframes: _.keyframes
    })), b.push(
      ...O.flatMap(
        ({ custom: _ }) => Object.entries(_ || {}).filter(([M, P]) => P !== void 0).map(([M, P]) => ({ name: M, value: P }))
      )
    ), Object.entries(C).forEach(([_, M]) => {
      const P = He.map((L) => ({
        _listPropertyName: L,
        name: i[L],
        value: M.map((Re) => {
          const Le = Zs[L];
          return Re[Le] || Z[L];
        }).join(", ")
      })).filter(
        ({ _listPropertyName: L, name: Re, value: Le }) => Le !== Z[L] || o.has(Re)
      );
      P.forEach(({ name: L }) => o.add(L)), f.animation = f.animation || P.length > 0;
      const de = _ ? `[data-motion-part~="${_}"]` : a;
      _ && P.length && u.add(de), v ? (w.push({
        key: c,
        media: y,
        selectorCondition: S,
        childSelector: de,
        declarations: yt,
        selectorSuffix: ":not([data-interact-enter])"
      }), w.push({
        key: c,
        media: y,
        selectorCondition: S,
        childSelector: de,
        declarations: P,
        selectorSuffix: ':not([data-interact-enter="done"])'
      })) : _ ? w.push({
        key: c,
        media: y,
        selectorCondition: S,
        childSelector: de,
        declarations: P
      }) : b.push(...P);
    });
  } else if (m || g) {
    const T = Bt(t), O = Yt(t);
    (O.length || o.has(i.transition)) && (b.push({
      name: i.transition,
      value: O.join(", ") || Z.transition
    }), o.add(i.transition), f.transition = !0), w.push({
      key: c,
      media: y,
      selectorCondition: S,
      childSelector: a,
      states: [l],
      declarations: T
    });
  } else
    I && w.push({
      key: c,
      media: y,
      selectorCondition: S,
      childSelector: a,
      declarations: yt,
      selectorSuffix: ":not([data-interact-enter])"
    }), b.push(
      ...He.filter(
        (T) => o.has(i[T])
      ).map((T) => ({
        name: i[T],
        value: Z[T]
      }))
    );
  return { rules: w.filter((T) => T.declarations.length), keyframes: $, wrote: f };
}
function ti(e, t, n, s) {
  const i = t.namedEffect && Je(t.namedEffect.type, !1);
  if (!i?.getNames)
    return;
  const r = (a) => i.getNames({ ...t, suffix: a });
  if (r("-1").join() === r().join())
    return;
  const o = e.keyframeEntries.get(n) || [];
  e.keyframeEntries.set(n, [...o, { slotKey: s, getNames: r }]);
}
function ni(e, t, n) {
  const s = e.forceReducedMotion || Ps(t);
  return n && s && n.reducedMotionPolicy !== "ignore" ? { ...n, offset: 0 } : n;
}
function rn(e, t, n, s, i, r) {
  const o = B(t), a = e.targetsMap.get(o) || en(
    t.key,
    D(t, {
      asCombinator: !0,
      useFirstChild: e.useFirstChild,
      addItemFilter: !0
    })
  );
  s.add(o);
  const u = r?.get(o) || Ge, f = tn(a, u, e.configIndex), c = t.variants || [t], l = nn(t);
  if (e.collectSlots)
    return c.forEach(
      (m) => ti(a, m, f.animation, t.slotKey)
    ), We(
      a,
      { animation: l === "animation", transition: l === "transition", timeline: !1 },
      u
    ), e.targetsMap.set(o, a), [];
  const d = a.assigned, h = c.map((m) => (m.namedEffect && (m.suffix = e.keyframeSlots.get(t.slotKey)), a.assigned = new Set(d), {
    ...ei(
      e,
      m,
      a,
      n,
      f,
      ni(e, m, i)
    ),
    assigned: a.assigned
  }));
  a.assigned = new Set(h.flatMap((m) => [...m.assigned])), h.forEach(
    ({ keyframes: m }) => m.forEach(({ name: g, keyframes: v }) => e.keyframesMap.set(g, v))
  );
  const p = Object.fromEntries(
    ke.map((m) => [m, h.some((g) => g.wrote[m])])
  );
  return We(a, p, u), e.targetsMap.set(o, a), h.flatMap(({ rules: m }) => m);
}
function si(e, t, n, s) {
  const i = [], r = /* @__PURE__ */ new Set(), o = Ks(t);
  i.push(
    ...t.effects.flatMap(
      (u) => rn(e, u, n, r, t, o)
    )
  );
  const { conditions: a } = t;
  return r.forEach((u) => {
    s.add(u);
    const f = e.targetsMap.get(u), c = Ds(f, a, e.configConditions, e.configIndex);
    c && (c.declarations.forEach(({ name: l }) => f.assigned.add(l)), i.push(c)), Xs(f);
  }), i;
}
function ii(e, t, n) {
  const { key: s, conditions: i, effects: r = [], sequences: o = [] } = t, a = e.plugins ? sn(
    "interaction",
    t,
    s,
    fe(i, e.configConditions, "media"),
    e.plugins
  ) : [], { trigger: u } = t, f = {
    trigger: Is(u),
    id: te("trigger", [n], e.configIndex)
  }, c = /* @__PURE__ */ new Set();
  u === "viewProgress" && a.push(Js(e, t, f.id, c));
  const l = r.map((h, p) => {
    const m = Zt(
      h,
      t,
      e.config,
      te("eff", [n, p], e.configIndex),
      { force: e.forceReducedMotion, defaultPolicy: e.reducedMotionPolicy }
    );
    return m && Object.assign(m, { slotKey: Ie(n, p) });
  }).filter((h) => h !== null);
  a.push(
    ...l.flatMap((h) => rn(e, h, f, c))
  );
  const d = o.map(
    (h, p) => ks(
      h,
      t,
      e.config,
      te("seq", [n, p], e.configIndex),
      (m) => Ie(n, m, p),
      { force: e.forceReducedMotion, defaultPolicy: e.reducedMotionPolicy }
    )
  ).filter((h) => h !== null);
  return a.push(
    ...d.flatMap(
      (h) => si(e, h, f, c)
    )
  ), u === "viewProgress" && c.size > 1 && e.scopedTimelines.push(`--${f.id}`), c.forEach((h) => Qs(e.targetsMap.get(h))), a;
}
function ri(e = {}) {
  return typeof e == "boolean" ? { useFirstChild: e } : e;
}
function on(e, t) {
  const {
    useFirstChild: n = !0,
    plugins: s,
    configIndex: i,
    collectSlots: r = !1,
    forceReducedMotion: o = E.forceReducedMotion,
    reducedMotionPolicy: a = E.reducedMotionPolicy
  } = t, u = {
    config: e,
    configConditions: Kt(e.conditions),
    targetsMap: /* @__PURE__ */ new Map(),
    keyframesMap: /* @__PURE__ */ new Map(),
    keyframeSlots: r ? /* @__PURE__ */ new Map() : an(e, { configIndex: i, forceReducedMotion: o, reducedMotionPolicy: a }),
    scopedTimelines: [],
    collectSlots: r,
    useFirstChild: n,
    forceReducedMotion: o,
    reducedMotionPolicy: a,
    plugins: s,
    configIndex: i
  }, f = e.interactions.flatMap(
    (c, l) => ii(u, c, l)
  );
  return { ctx: u, cssRules: f };
}
function te(e, t, n) {
  return [e, ...n === void 0 ? [] : [`c${n}`], ...t].join("-");
}
function Ie(e, t, n) {
  return [e, n, t].filter((s) => s !== void 0).join(":");
}
function an(e, t = {}) {
  const { ctx: n } = on(e, { ...t, collectSlots: !0 }), s = /* @__PURE__ */ new Map(), i = (r) => r ? `-${r}` : void 0;
  return n.targetsMap.forEach(({ keyframeEntries: r }) => {
    const o = /* @__PURE__ */ new Set();
    r.forEach((a) => {
      const u = (l) => a.flatMap(({ getNames: d }) => d(i(l)));
      let f = 0, c = u(f);
      for (; c.some((l) => o.has(l)); )
        c = u(++f);
      c.forEach((l) => o.add(l)), f && a.forEach(({ slotKey: l }) => s.set(l, i(f)));
    });
  }), s;
}
function oi(e, t) {
  const { ctx: n, cssRules: s } = on(e, ri(t)), i = [...n.targetsMap.values()], r = Math.max(0, ...i.map(({ animation: h }) => h.listIndex)), o = Math.max(0, ...i.map(({ transition: h }) => h.listIndex)), a = Math.max(0, ...i.map(({ timeline: h }) => h.listIndex)), u = zs(
    i.flatMap((h) => [
      h,
      ...[...h.partSelectors].map((p) => ({ key: h.key, childSelector: p }))
    ]),
    r,
    o,
    a,
    n.configIndex
  ), f = Math.max(0, ...i.map(({ animation: h }) => h.slotCursor)), c = Math.max(
    0,
    ...i.map(({ transition: h }) => h.slotCursor)
  ), l = js(
    r,
    o,
    f,
    c,
    a,
    n.configIndex
  ), d = Hs(n.scopedTimelines, n.configIndex);
  return { keyframes: n.keyframesMap, atProperty: l, cssRules: s, listsRule: u, timelineScopeRule: d };
}
function xr(e, t) {
  const { cssRules: n, keyframes: s, atProperty: i, listsRule: r, timelineScopeRule: o } = oi(
    e,
    t
  );
  return [
    ...i,
    ...[...s.entries()].map(([u, f]) => Fs(u, f)),
    ...n.map(xs),
    r,
    o
  ].filter((u) => u).join(`
`);
}
const ai = {
  root: null,
  rootMargin: "0px 0px -10% 0px",
  threshold: [0]
}, ci = {
  root: null,
  rootMargin: "0px",
  threshold: [0]
}, ui = 0.2;
function fi(e) {
  const t = e.trim().split(/\s+/), n = t[0], s = t.length > 1 ? t[1] : t[0], i = (r) => r.startsWith("-") ? r.slice(1) : parseFloat(r) ? `-${r}` : r;
  return `${i(n)} 0px ${i(s)}`;
}
const ne = {}, q = /* @__PURE__ */ new WeakMap(), Ve = /* @__PURE__ */ new WeakSet(), oe = /* @__PURE__ */ new WeakMap(), W = /* @__PURE__ */ new WeakMap();
let tt = {}, J = null;
function Te(e, t, n) {
  (oe.get(e) || t).unobserve(e), Ve.delete(e), n && oe.delete(e);
}
function li(e) {
  tt = e;
}
function cn(e, t, n) {
  q.get(e)?.forEach(({ source: i, handler: r }) => {
    i === e && r(t, n);
  });
}
function Et() {
  return J || (J = new IntersectionObserver((e) => {
    e.forEach((t) => {
      const n = t.target;
      t.isIntersecting || cn(n, !1, !0);
    });
  }, ci), J);
}
function nt(e, t = !1) {
  return JSON.stringify({ ...e, isSafeMode: t });
}
function st(e, t = !1) {
  const n = nt(e, t);
  if (ne[n])
    return ne[n];
  const s = e.threshold ?? ui, i = t ? ai : {
    root: null,
    rootMargin: e.inset ? fi(e.inset) : "0px",
    threshold: s
  }, r = new IntersectionObserver((o) => {
    o.forEach((a) => {
      const u = a.target, f = !Ve.has(u);
      if (f && (Ve.add(u), e.useSafeViewEnter && !a.isIntersecting)) {
        A.measure(() => {
          const c = a.boundingClientRect.height, l = a.rootBounds?.height;
          if (!l)
            return;
          const d = Array.isArray(e.threshold) ? Math.min(...e.threshold) : e.threshold;
          d && c * d > l && A.mutate(() => {
            r.unobserve(u);
            const p = st(e, !0);
            oe.set(u, p), p.observe(u);
          });
        });
        return;
      }
      (a.isIntersecting || !f) && cn(u, a.isIntersecting);
    });
  }, i);
  return ne[n] = r, r;
}
function di(e, t, n, s = {}, { selectorCondition: i, animation: r } = {}) {
  const o = { ...tt, ...s }, a = n.triggerType || "once", u = r || ue(t, x(n));
  if (!u)
    return;
  const f = st(o);
  a !== "once" && u.persist?.();
  let c = !0, l = !1, d;
  const h = (m, g) => {
    if (!(i && !t.matches(i)))
      if (a === "once") {
        if (m && !l) {
          l = !0;
          const v = q.get(e);
          (!v || v.size === 0 || v.size === 1 && v.has(d)) && Te(e, f), u.onFinish(() => {
            q.get(e)?.delete(d), q.get(t)?.delete(d);
          }), u.play(() => {
            const y = () => {
              t.dataset.interactEnter = "start";
            }, S = () => {
              A.mutate(() => {
                t.dataset.interactEnter = "done";
              });
            };
            u.isCSS ? (A.mutate(() => {
              requestAnimationFrame(y);
            }), u.onFinish(S), u.onAbort(S)) : (A.mutate(y), u.onFinish(S));
          });
        }
      } else a === "alternate" ? c && m ? (c = !1, u.play()) : c || u.reverse() : a === "repeat" ? m ? (u.progress(0), u.play()) : g && (u.pause(), u.progress(0)) : a === "state" && (m ? u.play() : g && u.pause());
  };
  d = { source: e, target: t, handler: h, cleanup: () => {
    Te(e, f, !0), (a === "repeat" || a === "state") && Et().unobserve(e), u.cancel();
  } }, k(q, e, d), k(q, t, d), oe.set(e, f), f.observe(e), (a === "repeat" || a === "state") && Et().observe(e), a === "once" && W.get(e)?.get(nt(o)) && h(!0);
}
function hi(e, t = {}) {
  const n = { ...tt, ...t }, s = nt(n);
  let i = W.get(e);
  if (i || (i = /* @__PURE__ */ new Map(), W.set(e, i)), i.has(s))
    return;
  i.set(s, !1);
  const r = st(n);
  let o;
  const a = (f) => {
    if (!f) return;
    i.set(s, !0);
    const c = q.get(e);
    c?.delete(o), (!c || c.size === 0) && Te(e, r);
  }, u = () => Te(e, r, !0);
  return o = { source: e, target: e, handler: a, cleanup: u }, k(q, e, o), oe.set(e, r), r.observe(e), () => {
    i.delete(s), !i.size && W.get(e) === i && W.delete(e);
    const f = q.get(e);
    f?.delete(o) && f.size === 0 && u();
  };
}
function mi(e) {
  le(q, e), W.delete(e);
}
function pi() {
  J = null, Object.keys(ne).forEach((e) => delete ne[e]);
}
const gi = {
  add: di,
  remove: mi,
  latch: hi,
  setOptions: li,
  reset: pi
};
function un(e, t) {
  return Object.assign(Object.create(t), e);
}
function vi(e, t, n, s) {
  let i = e * (1 - n) + t * n;
  if (s) {
    const r = i - e;
    Math.abs(r) < s && (i = e + s * Math.sign(r));
    const o = t - i;
    if (Math.abs(o) < s)
      return t;
  }
  return i;
}
function yi(e) {
  let t = !1;
  return function() {
    t || (t = !0, window.requestAnimationFrame(() => {
      t = !1, e();
    }));
  };
}
function wt(e, t) {
  let n = 0;
  return function() {
    n && window.clearTimeout(n), n = window.setTimeout(() => {
      n = 0, e();
    }, t);
  };
}
function Ei(e, t) {
  const n = e.match(/^calc\s*\(\s*(-?\d+((px)|([lsd]?vh)|([lsd]?vw)))\s*\+\s*(-?\d+((px)|([lsd]?vh)|([lsd]?vw)))\s*\)\s*$/);
  return _e(n[1], t) + _e(n[6], t);
}
function _e(e, t) {
  return e ? /^-?\d+px$/.test(e) ? parseInt(e) : /^-?\d+[lsd]?vh$/.test(e) ? parseInt(e) * t.viewportHeight / 100 : /^-?\d+[lsd]?vw$/.test(e) ? parseInt(e) * t.viewportWidth / 100 : /^calc\s*\(\s*-?\d+((px)|([lsd]?vh)|([lsd]?vw))\s*\+\s*-?\d+((px)|([lsd]?vh)|([lsd]?vw))\s*\)\s*$/.test(e) ? Ei(e, t) : parseInt(e) || 0 : 0;
}
function G(e, t, n) {
  const { name: s, offset: i = 0 } = e, { start: r, end: o } = n, a = o - r, u = i / 100;
  let f, c;
  return s === "entry" ? (f = r - t, c = Math.min(t, a)) : s === "entry-crossing" ? (f = r - t, c = a) : s === "contain" ? (f = Math.min(o - t, r), c = Math.abs(t - a)) : s === "exit" ? (f = Math.max(r, o - t), c = Math.min(t, a)) : s === "exit-crossing" ? (f = r, c = a) : s === "cover" && (f = r - t, c = a + t), f + u * c | 0;
}
function xe(e, t, n, s, i) {
  let r = 0;
  const o = { start: t, end: n };
  return e.forEach((a, u) => {
    r += a.offset;
    const f = a.sticky;
    if (f) {
      if ("end" in f && e[u - 1]?.element) {
        const d = ((i ? a.element.offsetWidth : a.element.offsetHeight) || 0) + f.end - s, h = r + d - a.offset, p = h < o.start, m = !p && h <= n;
        let g = 0;
        (p || m) && (g = a.offset, o.end += g), p && (o.start += g);
      }
      if ("start" in f) {
        const c = r - f.start, l = c < o.start, d = !l && c <= o.end;
        let h = 0;
        const p = e[u - 1]?.element;
        if (p) {
          if (l || d) {
            const m = (i ? p.offsetWidth : p.offsetHeight) || 0, g = a.offset, v = (i ? a.element.offsetWidth : a.element.offsetHeight) || 0;
            h = m - (g + v), r += h, o.end += h;
          }
          l && (o.start += h);
        }
      }
    }
  }), o;
}
function wi(e, t, n, s, i, r) {
  const { start: o, end: a, duration: u } = e;
  let f = o, c = a, l = e.startRange, d = e.endRange, h;
  if (typeof u == "string") {
    l = { name: u, offset: 0 }, d = { name: u, offset: 100 }, f = G(l, n, t), c = G(d, n, t), h = c - f;
    const p = xe(r, f, c, n, s);
    f = p.start, c = p.end;
  } else {
    if (l || o?.name) {
      l = l || o;
      const p = _e(l.add, i), m = G({ ...l, offset: 0 }, n, t), g = G({ ...l, offset: 100 }, n, t), v = xe(r, m, g, n, s);
      f = v.start + l.offset / 100 * (v.end - v.start) + p;
    }
    if (d || a?.name) {
      d = d || a;
      const p = _e(d.add, i), m = G({ ...d, offset: 0 }, n, t), g = G({ ...d, offset: 100 }, n, t), v = xe(r, m, g, n, s);
      c = v.start + d.offset / 100 * (v.end - v.start) + p;
    } else typeof u == "number" && (c = f + u);
  }
  return !h && !u && (h = c - f), { ...e, start: f, end: c, startRange: l, endRange: d, duration: h || u };
}
function Si(e) {
  return e.position === "sticky";
}
function bi(e, t, n) {
  return e.position === "fixed" && (!t || t === window.document.body || t === n);
}
function $i(e, t) {
  return parseInt(t ? e.left : e.top);
}
function Ii(e, t) {
  return parseInt(t ? e.right : e.bottom);
}
function Ti(e, t, n) {
  n && (e.style.position = "static");
  const s = (t ? e.offsetLeft : e.offsetTop) || 0;
  return n && (e.style.position = null), s;
}
function _i(e, t) {
  let n;
  const s = $i(e, t), i = Ii(e, t), r = !isNaN(s), o = !isNaN(i);
  return (r || o) && (n = {}, r && (n.start = s), o && (n.end = i)), n;
}
function pe(e, t, n, s, i) {
  const r = e[0].viewSource, o = [];
  let a = (s ? r.offsetWidth : r.offsetHeight) || 0, u = 0, f = r;
  for (; f; ) {
    const l = window.getComputedStyle(f), d = Si(l), h = d ? _i(l, s) : void 0, p = Ti(f, s, d);
    if ((!h || !("end" in h)) && (u += p), o.push({ element: f, offset: p, sticky: h }), f = f.offsetParent, bi(l, f, t))
      break;
    if (f === t) {
      o.push({ element: f, offset: 0 });
      break;
    }
  }
  return o.reverse(), e.map((l) => ({
    ...wi(
      l,
      { start: u, end: u + a },
      n,
      s,
      i,
      o
    )
  }));
}
const St = 100, Mi = {
  horizontal: !1,
  observeViewportEntry: !0,
  viewportRootMargin: "7% 7%",
  observeViewportResize: !1,
  observeSourcesResize: !1,
  observeContentResize: !1
};
function Oi(e, t, n, s) {
  let i = 0;
  return e >= t && e <= n ? i = s ? (e - t) / s : 1 : e > n && (i = 1), i;
}
function bt(e, t) {
  return e === window ? t ? window.document.documentElement.clientWidth : window.document.documentElement.clientHeight : t ? e.clientWidth : e.clientHeight;
}
function Ci() {
  return {
    viewportWidth: window.document.documentElement.clientWidth,
    viewportHeight: window.document.documentElement.clientHeight
  };
}
function Pi(e) {
  const t = un(e, Mi), n = t.root, s = t.horizontal, i = /* @__PURE__ */ new WeakMap();
  let r = bt(n, s), o, a, u, f, c;
  const l = [], d = Ci();
  if (t.scenes = Object.values(
    // TODO(ameerf): find a polyfill and use groupBy instead of following reduce
    e.scenes.reduce(
      (m, g, v) => {
        const y = g.groupId ? `group-${g.groupId}` : String(v);
        return m[y] ? m[y].push(g) : m[y] = [g], m;
      },
      {}
    )
  ).flatMap((m) => (m.every((g) => g.viewSource && (typeof g.duration == "string" || g.start?.name)) ? (m = pe(m, n, r, s, d), (t.observeSourcesResize || t.observeContentResize) && l.push(m)) : m.forEach((g) => {
    g.end == null && (g.end = g.start + g.duration), g.duration == null && (g.duration = g.end - g.start);
  }), m)), t.scenes.forEach((m, g) => {
    m.index = g;
  }), l.length) {
    const m = /* @__PURE__ */ new Map();
    window.ResizeObserver && (u = new window.ResizeObserver(function(g) {
      g.forEach((v) => {
        const y = m.get(v.target), S = pe(y, n, r, s, d);
        S.forEach((w, $) => {
          t.scenes[w.index] = S[$];
        }), l.splice(l.indexOf(y), 1, S);
      });
    }), l.forEach((g) => {
      u.observe(g[0].viewSource, { box: "border-box" }), m.set(g[0].viewSource, g);
    }), t.observeContentResize && t.contentRoot && new window.ResizeObserver(wt(() => {
      const v = l.map((y) => {
        const S = pe(y, n, r, s, d);
        return S.forEach((w, $) => {
          t.scenes[w.index] = S[$];
        }), S;
      });
      l.length = 0, l.push(...v), l.forEach((y) => {
        m.set(y[0].viewSource, y);
      });
    }, St)).observe(t.contentRoot, { box: "border-box" })), t.observeViewportResize && (f = wt(function() {
      r = bt(n, s);
      const g = l.map((v) => {
        const y = pe(v, n, r, s, d);
        return y.forEach((S, w) => {
          t.scenes[S.index] = y[w];
        }), y;
      });
      l.length = 0, l.push(...g), l.forEach((v) => {
        m.set(v[0].viewSource, v);
      });
    }, St), n === window ? window.addEventListener("resize", f) : window.ResizeObserver && (c = new window.ResizeObserver(f), c.observe(n, { box: "border-box" })));
  }
  t.observeViewportEntry && window.IntersectionObserver && (a = new window.IntersectionObserver(function(m) {
    m.forEach((g) => {
      (i.get(g.target) || []).forEach((v) => {
        v.disabled = !g.isIntersecting;
      });
    });
  }, {
    root: n === window ? window.document : n,
    rootMargin: t.viewportRootMargin,
    threshold: 0
  }), t.scenes.forEach((m) => {
    if (m.viewSource) {
      let g = i.get(m.viewSource);
      g || (g = [], i.set(m.viewSource, g), a.observe(m.viewSource)), g.push(m);
    }
  }));
  function h({ p: m, vp: g }) {
    m = +m.toFixed(1);
    const v = +g.toFixed(4);
    if (m !== o) {
      for (let y of t.scenes)
        if (!y.disabled) {
          const { start: S, end: w, duration: $ } = y, b = Oi(m, S, w, $);
          y.effect(y, b, v);
        }
      o = m;
    }
  }
  function p() {
    t.scenes.forEach((m) => m.destroy?.()), a && (a.disconnect(), a = null), u && (u.disconnect(), u = null), f && (c ? (c.disconnect(), c = null) : window.removeEventListener("resize", f));
  }
  return {
    tick: h,
    destroy: p
  };
}
const Ai = {
  transitionActive: !1,
  transitionFriction: 0.9,
  transitionEpsilon: 1,
  velocityActive: !1,
  velocityMax: 1
};
class ki {
  constructor(t = {}) {
    this.config = un(t, Ai), this.progress = {
      p: 0,
      prevP: 0,
      vp: 0
    }, this.currentProgress = {
      p: 0,
      prevP: 0,
      vp: 0
    }, this._lerpFrameId = 0, this.effect = null;
    const n = !this.config.root || this.config.root === window.document.body;
    this.config.root = n ? window : this.config.root, this.config.contentRoot = this.config.contentRoot || (n ? window.document.body : this.config.root.firstElementChild), this.config.resetProgress = this.config.resetProgress || this.resetProgress.bind(this), this._measure = this.config.measure || (() => {
      const s = this.config.root;
      this.progress.p = this.config.horizontal ? s.scrollX || s.scrollLeft || 0 : s.scrollY || s.scrollTop || 0;
    }), this._trigger = yi(() => {
      this._measure?.(), this.tick(!0);
    });
  }
  /**
   * Setup event and effect, and reset progress and frame.
   */
  start() {
    this.setupEffect(), this.setupEvent(), this.resetProgress(), this.tick();
  }
  /**
   * Removes event listener.
   */
  pause() {
    this.removeEvent();
  }
  /**
   * Reset progress in the DOM and inner state to given x and y.
   *
   * @param {Object} [scrollPosition]
   * @param {number} [scrollPosition.x]
   * @param {number} [scrollPosition.y]
   */
  resetProgress(t = {}) {
    const n = this.config.root, s = t.x || t.x === 0 ? t.x : n.scrollX || n.scrollLeft || 0, i = t.y || t.y === 0 ? t.y : n.scrollY || n.scrollTop || 0, r = this.config.horizontal ? s : i;
    this.progress.p = r, this.progress.prevP = r, this.progress.vp = 0, this.config.transitionActive && (this.currentProgress.p = r, this.currentProgress.prevP = r, this.currentProgress.vp = 0), t && this.config.root.scrollTo(s, i);
  }
  /**
   * Handle animation frame work.
   *
   * @param {boolean} [clearLerpFrame] whether to cancel an existing lerp frame
   */
  tick(t) {
    const n = this.config.transitionActive;
    n && this.lerp();
    const s = n ? this.currentProgress : this.progress;
    if (this.config.velocityActive) {
      const i = s.p - s.prevP, r = i < 0 ? -1 : 1;
      s.vp = Math.min(this.config.velocityMax, Math.abs(i)) / this.config.velocityMax * r;
    }
    this.effect.tick(s), n && s.p !== this.progress.p && (t && this._lerpFrameId && window.cancelAnimationFrame(this._lerpFrameId), this._lerpFrameId = window.requestAnimationFrame(() => this.tick())), s.prevP = s.p;
  }
  /**
   * Calculate current progress.
   */
  lerp() {
    this.currentProgress.p = vi(this.currentProgress.p, this.progress.p, +(1 - this.config.transitionFriction).toFixed(3), this.config.transitionEpsilon);
  }
  /**
   * Stop the event and effect, and remove all DOM side-effects.
   */
  destroy() {
    this.pause(), this.removeEffect();
  }
  /**
   * Register to scroll for triggering update.
   */
  setupEvent() {
    this.removeEvent(), this.config.root.addEventListener("scroll", this._trigger);
  }
  /**
   * Remove scroll handler.
   */
  removeEvent() {
    this.config.root.removeEventListener("scroll", this._trigger);
  }
  /**
   * Reset registered effect.
   */
  setupEffect() {
    this.removeEffect(), this.effect = Pi(this.config);
  }
  /**
   * Remove registered effect.
   */
  removeEffect() {
    this.effect && this.effect.destroy(), this.effect = null;
  }
}
const Be = /* @__PURE__ */ new WeakMap();
let fn = () => ({});
function qi(e) {
  fn = e;
}
function Ri(e, t, n, s, { selectorCondition: i }) {
  if (i && !t.matches(i)) return;
  const r = {
    trigger: "view-progress",
    element: e
  }, o = x(n);
  let a;
  if ("ViewTimeline" in window) {
    const f = ue(
      t,
      o,
      r
    );
    f && !f.isCSS && (f.play(), a = () => {
      f.ready.then(() => {
        f.cancel();
      });
    });
  } else {
    const f = Gt(t, o, r);
    if (f) {
      const c = Array.isArray(f) ? f : [f], l = new ki({
        viewSource: e,
        scenes: c,
        observeViewportEntry: !1,
        observeViewportResize: !1,
        observeSourcesResize: !0,
        root: document.body,
        ...fn()
      });
      a = () => {
        l.destroy();
      }, Promise.all(c.map((d) => d.ready || Promise.resolve())).then(
        () => {
          l.start();
        }
      );
    }
  }
  if (!a) return;
  const u = { source: e, target: t, cleanup: a };
  k(Be, e, u), k(Be, t, u);
}
function Li(e) {
  le(Be, e);
}
const Fi = {
  add: Ri,
  remove: Li,
  registerOptionsGetter: qi
};
function $t(e, t, n) {
  return Math.min(Math.max(e, n), t);
}
function It(e) {
  let t = !1;
  return function() {
    if (!t)
      return t = !0, window.requestAnimationFrame(() => {
        t = !1, e();
      });
  };
}
function xi(e) {
  let t = e, n = 0, s = 0;
  if (t.offsetParent)
    do
      n += t.offsetLeft, s += t.offsetTop, t = t.offsetParent;
    while (t);
  return {
    left: n,
    top: s,
    width: e.offsetWidth,
    height: e.offsetHeight
  };
}
function Ni() {
  const e = window.devicePixelRatio;
  let t = !1;
  if (e === 1)
    return !1;
  document.body.addEventListener("pointerdown", (s) => {
    t = s.offsetX !== 10;
  }, { once: !0 });
  const n = new PointerEvent("pointerdown", {
    clientX: 10
  });
  return document.body.dispatchEvent(n), t;
}
function ji() {
  return new Promise((e) => {
    const t = window.scrollY;
    let n = !1, s;
    function i() {
      document.body.addEventListener("pointerdown", (a) => {
        s === void 0 ? s = a.offsetY : n = a.offsetY === s;
      }, { once: !0 });
      const o = new PointerEvent("pointerdown", {
        clientY: 500
      });
      document.body.dispatchEvent(o);
    }
    function r() {
      window.scrollY !== t && (window.removeEventListener("scroll", r), i(), e(n));
    }
    i(), window.addEventListener("scroll", r), window.scrollY > 0 && window.scrollBy(0, -1);
  });
}
function Di(e) {
  ji().then((t) => {
    e.fixRequired = t, t && (window.addEventListener("scroll", e.scrollHandler), e.scrollHandler());
  });
}
let ge = 0;
const be = /* @__PURE__ */ new Set();
function zi() {
  const e = (n) => {
    for (let s of n.changedTouches)
      be.add(s.identifier);
  }, t = (n) => {
    for (let s of n.changedTouches)
      be.delete(s.identifier);
  };
  return document.addEventListener("touchstart", e, { passive: !0 }), document.addEventListener("touchend", t, { passive: !0 }), function() {
    be.clear(), document.removeEventListener("touchstart", e), document.removeEventListener("touchend", t);
  };
}
function Hi(e, t) {
  if ("onscrollend" in window)
    return e.addEventListener("scrollend", t), function() {
      e.removeEventListener("scrollend", t);
    };
  let n = 0, s;
  ge || (s = zi()), ge += 1;
  function i(r) {
    clearTimeout(n), n = setTimeout(() => {
      be.size ? setTimeout(i, 100) : (t(r), n = 0);
    }, 100);
  }
  return e.addEventListener("scroll", i), function() {
    e.removeEventListener("scroll", i), ge -= 1, ge || s();
  };
}
function Gi(e, t, n) {
  return {
    x(s) {
      const i = e.left - n.x + e.width / 2, r = i >= t.width / 2, o = (r ? i : t.width - i) * 2, a = r ? 0 : i - o / 2;
      return (s - a) / o;
    },
    y(s) {
      const i = e.top - n.y + e.height / 2, r = i >= t.height / 2, o = (r ? i : t.height - i) * 2, a = r ? 0 : i - o / 2;
      return (s - a) / o;
    }
  };
}
function Wi(e, t) {
  this.x = window.scrollX, this.y = window.scrollY, requestAnimationFrame(() => e && e(t));
}
function Vi(e) {
  e.rect.width = window.document.documentElement.clientWidth, e.rect.height = window.document.documentElement.clientHeight;
}
function Bi(e) {
  const t = new ResizeObserver((n) => {
    n.forEach((s) => {
      e.rect.width = s.borderBoxSize[0].inlineSize, e.rect.height = s.borderBoxSize[0].blockSize;
    });
  });
  return t.observe(e.root, { box: "border-box" }), t;
}
function Yi(e) {
  let t = !1, n = { x: e.rect.width / 2, y: e.rect.height / 2, vx: 0, vy: 0 }, s, i, r, o, a;
  const u = { x: 0, y: 0 };
  e.scenes.forEach((c) => {
    c.target && c.centeredToTarget && (c.transform = Gi(xi(c.target), e.rect, u), t = !0), e.root ? i = Bi(e) : (r = Vi.bind(null, e), window.addEventListener("resize", r));
  }), s = function(c) {
    for (let l of e.scenes)
      if (!l.disabled) {
        const d = l.transform?.x(c.x) || c.x / e.rect.width, h = l.transform?.y(c.y) || c.y / e.rect.height, p = +$t(0, 1, d).toPrecision(4), m = +$t(0, 1, h).toPrecision(4), g = { x: c.vx, y: c.vy };
        e.allowActiveEvent && (c.active = d <= 1 && h <= 1 && d >= 0 && h >= 0), l.effect(l, { x: p, y: m }, g, c.active);
      }
    Object.assign(n, c);
  }, t && (o = Wi.bind(u, s, n), a = Hi(document, o));
  function f() {
    e.scenes.forEach((c) => c.destroy?.()), a?.(), i ? (i.disconnect(), i = null) : (window.removeEventListener("resize", r), r = null), s = null, n = null;
  }
  return {
    tick: s,
    destroy: f
  };
}
const Ui = 1e3 / 60 * 3;
let ve;
function Ki() {
  V.x = window.scrollX, V.y = window.scrollY;
}
const V = { x: 0, y: 0, scrollHandler: Ki, fixRequired: void 0 };
class Xi {
  constructor(t = {}) {
    this.config = { ...t }, this.effect = null, this._nextTick = null, this._nextTransitionTick = null, this._startTime = 0;
    let n;
    this.config.transitionDuration ? n = this.config.noThrottle ? () => this.transition() : It(() => this.transition()) : n = this.config.noThrottle ? () => (this.tick(), null) : It(() => {
      this.tick();
    }), this.config.rect = this.config.root ? {
      width: this.config.root.offsetWidth,
      height: this.config.root.offsetHeight
    } : {
      width: window.document.documentElement.clientWidth,
      height: window.document.documentElement.clientHeight
    }, this.progress = {
      x: this.config.rect.width / 2,
      y: this.config.rect.height / 2,
      vx: 0,
      vy: 0
    }, this.previousProgress = { ...this.progress }, this.currentProgress = null;
    const s = (i) => {
      const r = this.config.root ? i.offsetX : i.x, o = this.config.root ? i.offsetY : i.y;
      this.progress.vx = r - this.progress.x, this.progress.vy = o - this.progress.y, this.progress.x = r, this.progress.y = o, this._nextTick = n();
    };
    if (this._pointerLeave = () => {
      this.progress.active = !1, this.progress.vx = 0, this.progress.vy = 0, this._nextTick = n();
    }, this._pointerEnter = () => {
      this.progress.active = !0, this._nextTick = n();
    }, this.config.root) {
      ve = typeof ve == "boolean" ? ve : Ni();
      const i = ve ? window.devicePixelRatio : 1;
      typeof V.fixRequired > "u" && Di(V), this._measure = (r) => {
        if (r.target !== this.config.root) {
          const o = new PointerEvent("pointermove", {
            bubbles: !0,
            cancelable: !0,
            clientX: r.x * i + V.x,
            clientY: r.y * i + V.y
          });
          r.stopPropagation(), this.config.root.dispatchEvent(o);
        } else
          s(r);
      };
    } else
      this._measure = s;
  }
  /**
   * Setup event and effect, and reset progress and frame.
   */
  start() {
    this.setupEffect(), this.setupEvent();
  }
  /**
   * Removes event listener.
   */
  pause() {
    this.removeEvent();
  }
  /**
   * Handle animation frame work.
   */
  tick() {
    this.effect.tick(this.progress);
  }
  /**
   * Starts a transition from the previous progress to the current progress.
   *
   * @returns {number} the requestAnimationFrame id for the transition tick.
   */
  transition() {
    const t = this.config.transitionDuration, n = this.config.transitionEasing || ((o) => o), s = performance.now();
    let i = !1;
    const r = (o) => {
      const a = (o - this._startTime) / t, u = n(Math.min(1, a));
      i && (this.progress.vx = 0, this.progress.vy = 0, i = !1), this.currentProgress = Object.entries(this.progress).reduce((f, [c, l]) => (c === "active" ? f[c] = l : f[c] = this.previousProgress[c] + (l - this.previousProgress[c]) * u, f), this.currentProgress || {}), a < 1 && (this._nextTransitionTick = requestAnimationFrame(r), i = o - this._startTime > Ui), this.effect.tick(this.currentProgress);
    };
    return this._startTime ? (this._nextTransitionTick && cancelAnimationFrame(this._nextTransitionTick), Object.assign(this.previousProgress, this.currentProgress), this._startTime = s, r(s)) : this._startTime = s, this._nextTransitionTick;
  }
  /**
   * Stop the event and effect, and remove all DOM side effects.
   */
  destroy() {
    this.pause(), this.removeEffect(), this._nextTick && cancelAnimationFrame(this._nextTick), this._nextTransitionTick && cancelAnimationFrame(this._nextTransitionTick);
  }
  /**
   * Register to pointermove for triggering update.
   */
  setupEvent() {
    this.removeEvent();
    const t = this.config.root || window;
    t.addEventListener("pointermove", this._measure, { passive: !0 }), this.config.eventSource && this.config.eventSource.addEventListener("pointermove", this._measure, { passive: !0 }), this.config.allowActiveEvent && (t.addEventListener("pointerleave", this._pointerLeave, { passive: !0 }), t.addEventListener("pointerenter", this._pointerEnter, { passive: !0 }), this.config.eventSource && (this.config.eventSource.addEventListener("pointerleave", this._pointerLeave, { passive: !0 }), this.config.eventSource.addEventListener("pointerenter", this._pointerEnter, { passive: !0 })));
  }
  /**
   * Remove pointermove handler.
   */
  removeEvent() {
    const t = this.config.root || window;
    t.removeEventListener("pointermove", this._measure), this.config.eventSource && this.config.eventSource.removeEventListener("pointermove", this._measure), this.config.allowActiveEvent && (t.removeEventListener("pointerleave", this._pointerLeave), t.removeEventListener("pointerenter", this._pointerEnter), this.config.eventSource && (this.config.eventSource.removeEventListener("pointerleave", this._pointerLeave), this.config.eventSource.removeEventListener("pointerenter", this._pointerEnter)));
  }
  /**
   * Reset registered effect.
   */
  setupEffect() {
    this.removeEffect(), this.effect = Yi(this.config);
  }
  /**
   * Remove registered effect.
   */
  removeEffect() {
    this.effect && this.effect.destroy(), this.effect = null;
  }
}
const Ye = /* @__PURE__ */ new WeakMap();
let ln = () => ({});
function Qi(e) {
  ln = e;
}
function Zi(e) {
  return !("keyframeEffect" in e || "customEffect" in e) || !e.transitionDuration ? {} : {
    transitionDuration: e.transitionDuration,
    transitionEasing: Ze(e.transitionEasing)
  };
}
function Ji(e, t, n, s = {}, { selectorCondition: i }) {
  if (i && !t.matches(i)) return;
  const r = {
    trigger: "pointer-move",
    element: e,
    axis: s.axis ?? "y"
  }, o = Gt(
    t,
    x(n, r.axis),
    r
  );
  if (o) {
    const a = Array.isArray(o) ? o : [o], u = new Xi({
      root: s.hitArea === "self" ? e : void 0,
      scenes: a,
      ...ln(),
      ...Zi(n)
    }), c = { source: e, target: t, cleanup: () => {
      u.destroy();
    } };
    k(Ye, e, c), k(Ye, t, c), Promise.all(
      a.map((l) => l.ready || Promise.resolve())
    ).then(() => {
      u.start();
    });
  }
}
function er(e) {
  le(Ye, e);
}
const tr = {
  add: Ji,
  remove: er,
  registerOptionsGetter: Qi
}, Ue = /* @__PURE__ */ new WeakMap(), N = /* @__PURE__ */ new WeakMap();
function dn(e, t) {
  return Array.from(e.querySelectorAll(t));
}
function nr(e) {
  return e.animationName || `#${e.detail?.effectId}`;
}
function sr(e) {
  const t = [];
  for (let n = e; n; n = n.parentElement)
    N.get(n)?.forEach(({ sourceSelector: s, events: i }) => {
      (s ? !dn(n, s).includes(e) : n !== e) || i.forEach((r, o) => {
        r.forEach((a) => {
          (o === e || a.bubbles && e.contains(o)) && t.push(a);
        });
      });
    });
  return t;
}
function ir(e) {
  N.get(e)?.forEach(({ cleanup: t }) => t()), N.delete(e);
}
function rr(e, t, n, s, { selectorCondition: i, animation: r, sourceAnimationOptions: o }) {
  const a = r || ue(t, x(n));
  if (!a)
    return;
  const { effectId: u } = s, f = (h) => {
    if (i && !t.matches(i)) return !1;
    const p = h.animationName, m = h.detail?.effectId, g = o ? Ht(e, o) : null;
    if (g) {
      if (g.playState === "running" || p && !g.hasAnimationName(p))
        return !1;
      if (m && m !== u && !g.hasAnimationId(m))
        return !1;
    }
    return !0;
  }, c = (h) => {
    f(h) && a.play();
  }, d = { source: e, target: t, cleanup: () => {
    a.cancel(), e.removeEventListener("animationend", c);
  } };
  k(Ue, e, d), k(Ue, t, d), e.addEventListener("animationend", c), sr(e).some(f) && a.play();
}
function or(e, t, n) {
  let s = N.get(e);
  if (s?.some((a) => a.sourceSelector === n))
    return;
  s || (s = [], N.set(e, s));
  const i = /* @__PURE__ */ new Map(), r = (a) => {
    const u = a.target;
    if (n && !dn(e, n).some(
      (l) => l === u || a.bubbles && l.contains(u)
    ))
      return;
    let f = i.get(u);
    f || (f = /* @__PURE__ */ new Map(), i.set(u, f)), f.set(nr(a), a);
  }, o = {
    sourceSelector: n,
    events: i,
    cleanup: () => e.removeEventListener("animationend", r, !0)
  };
  return e.addEventListener("animationend", r, !0), s.push(o), () => {
    const a = N.get(e), u = a ? a.indexOf(o) : -1;
    u !== -1 && (o.cleanup(), a.splice(u, 1), a.length || N.delete(e));
  };
}
function ar(e) {
  le(Ue, e), ir(e);
}
const cr = {
  add: rr,
  remove: ar,
  latch: or,
  latchesSubtree: !0
};
function ur(e, t, n, s, i) {
  const r = i || ue(e, x(t));
  if (!r)
    return null;
  let o = !0;
  const a = t.triggerType || "alternate";
  return {
    handler: (f) => {
      if (n && !e.matches(n)) return;
      const c = !s, l = s?.enter?.includes(f.type), d = s?.leave?.includes(f.type);
      if (l || c) {
        if (a === "alternate" || a === "state")
          o ? (o = !1, r.play()) : a === "alternate" ? r.reverse() : a === "state" && (r.playState === "running" ? r.pause() : r.playState !== "finished" && r.play());
        else {
          if (r.progress(0), delete e.dataset.interactEnter, r.isCSS) {
            const h = () => {
              A.mutate(() => {
                e.dataset.interactEnter = "done";
              });
            };
            r.onFinish(h), r.onAbort(h);
          }
          r.play();
        }
        return;
      }
      d && (a === "alternate" ? r.reverse() : a === "repeat" ? (r.cancel(), A.mutate(() => {
        delete e.dataset.interactEnter;
      })) : a === "state" && r.playState === "running" && r.pause());
    },
    cleanup: () => r.cancel()
  };
}
function fr(e, t, {
  effectId: n,
  listContainer: s,
  listItemSelector: i,
  stateAction: r
}, o, a) {
  const u = !!s, f = r ?? "toggle", c = f === "toggle";
  return (l) => {
    if (o && !e.matches(o)) return;
    const d = u ? e.closest(
      `${s} > ${i || ""}:has(:scope)`
    ) : void 0, h = !a, p = a?.enter?.includes(l.type), m = a?.leave?.includes(l.type);
    h ? t.toggleEffect(n, f, d) : (p && t.toggleEffect(n, c ? "add" : f, d), m && c && t.toggleEffect(n, "remove", d));
  };
}
const Ke = /* @__PURE__ */ new WeakMap();
function Tt(e, t) {
  return (n) => {
    const s = n;
    e.contains(s.relatedTarget) || t(s);
  };
}
function lr(e) {
  return (t) => {
    const n = t;
    (n.pointerType || n.detail > 0) && e(n);
  };
}
function dr(e) {
  return (t) => {
    const n = t;
    n.code === "Space" ? (n.preventDefault(), e(n)) : n.code === "Enter" && e(n);
  };
}
const hr = {
  focusin: (e, t) => Tt(e, t),
  focusout: (e, t) => Tt(e, t),
  click: (e, t) => lr(t),
  keydown: (e, t) => dr(t)
};
function mr(e, t, n) {
  const s = hr[e];
  return s ? s(t, n) : (i) => n(i);
}
function pr(e) {
  return typeof e == "object" && !Array.isArray(e) && ("enter" in e || "leave" in e);
}
function gr(e) {
  if (typeof e == "string")
    return { toggle: [e] };
  if (Array.isArray(e))
    return { toggle: [...e] };
  if (pr(e)) {
    const t = e.enter ? [...e.enter] : [], n = e.leave ? [...e.leave] : [];
    return { enter: t, leave: n };
  }
  return {};
}
function vr(e) {
  return !!(e.enter?.length || e.leave?.length);
}
function yr(e) {
  return vr(e) ? { enter: e.enter ?? [], leave: e.leave ?? [] } : void 0;
}
function Er(e, t, n, s, { targetController: i, selectorCondition: r, animation: o }) {
  const a = gr(s.eventConfig), u = n.transition || n.transitionProperties, f = yr(a);
  let c, l, d = !1;
  if (u)
    c = fr(
      t,
      i,
      n,
      r,
      f
    );
  else {
    const y = ur(
      t,
      n,
      r,
      f,
      o
    );
    c = y?.handler ?? null, l = y?.cleanup, d = n.triggerType === "once";
  }
  if (!c)
    return;
  const h = c, p = new AbortController();
  function m(y, S, w) {
    const $ = mr(S, e, h);
    y.addEventListener(S, $, { ...w, signal: p.signal });
  }
  const v = { source: e, target: t, cleanup: () => {
    p.abort(), l?.();
  } };
  if (k(Ke, e, v), k(Ke, t, v), f) {
    const y = a.enter, S = a.leave;
    y.forEach((b) => {
      b === "focusin" && (e.tabIndex = 0), m(e, b, { passive: !0, once: d });
    });
    const w = !n.stateAction || n.stateAction === "toggle";
    (u ? w : n.triggerType !== "once") && S.forEach((b) => {
      if (b === "focusout") {
        m(e, b, { once: d });
        return;
      }
      m(e, b, { passive: !0 });
    });
  } else
    (a.toggle ?? []).forEach((S) => {
      m(e, S, { once: d, passive: S !== "keydown" });
    });
}
function wr(e) {
  le(Ke, e);
}
const ee = {
  add: Er,
  remove: wr
}, Xe = {
  click: ["click"],
  activate: ["click", "keydown"],
  hover: { enter: ["mouseenter"], leave: ["mouseleave"] },
  interest: {
    enter: ["mouseenter", "focusin"],
    leave: ["mouseleave", "focusout"]
  }
}, _t = {
  click: Xe.activate,
  hover: Xe.interest
};
function ye(e) {
  const t = Xe[e];
  return (n, s, i, r, o) => {
    const a = o?.allowA11yTriggers && e in _t ? _t[e] : t;
    ee.add(n, s, i, { eventConfig: a }, o ?? {});
  };
}
const j = {
  viewEnter: gi,
  hover: {
    add: ye("hover"),
    remove: ee.remove
  },
  click: {
    add: ye("click"),
    remove: ee.remove
  },
  animationEnd: cr,
  viewProgress: Fi,
  pointerMove: tr,
  activate: {
    add: ye("activate"),
    remove: ee.remove
  },
  interest: {
    add: ye("interest"),
    remove: ee.remove
  },
  // Placeholder until Phase 4 implements src/handlers/scrollState.ts
  scrollState: {
    add: () => {
    },
    remove: () => {
    }
  }
};
function Sr(e) {
  return e.replace(/\[[^\]]+]/g, "[]");
}
class E {
  static defineInteractElement;
  dataCache;
  addedInteractions;
  mediaQueryListeners;
  listInteractionsCache;
  controllers;
  static forceReducedMotion = !1;
  static reducedMotionPolicy = "collapse";
  static allowA11yTriggers = !0;
  static instances = [];
  static controllerCache = /* @__PURE__ */ new Map();
  static sequenceCache = /* @__PURE__ */ new Map();
  static elementSequenceMap = /* @__PURE__ */ new WeakMap();
  static plugins = /* @__PURE__ */ new Map();
  static pluginDefers = /* @__PURE__ */ new Map();
  static pluginSchemas = /* @__PURE__ */ new Map();
  /** Released defer names: `name` (every key) or `name::key` (a single key). */
  static _released = /* @__PURE__ */ new Set();
  constructor() {
    this.dataCache = { effects: {}, sequences: {}, conditions: {}, interactions: {} }, this.addedInteractions = {}, this.mediaQueryListeners = /* @__PURE__ */ new Map(), this.listInteractionsCache = {}, this.controllers = /* @__PURE__ */ new Set();
  }
  init(t, n) {
    if (typeof window > "u" || !window.customElements)
      return;
    const s = n?.useCustomElement ?? !!E.defineInteractElement;
    this.dataCache = Ir(t, s, {
      configIndex: n?.configIndex,
      forceReducedMotion: n?.forceReducedMotion ?? E.forceReducedMotion,
      reducedMotionPolicy: n?.reducedMotionPolicy ?? E.reducedMotionPolicy
    });
    const i = E.defineInteractElement?.();
    s && i === !1 ? document.querySelectorAll("interact-element").forEach((r) => {
      r.connect();
    }) : E.controllerCache.forEach(
      (r, o) => r.connect(o)
    );
  }
  destroy({ clearCache: t = !1 } = {}) {
    for (const n of this.controllers)
      n.disconnect({ removeFromCache: t });
    for (const [, n] of this.mediaQueryListeners.entries())
      n.mql.removeEventListener("change", n.handler);
    this.mediaQueryListeners.clear(), this.addedInteractions = {}, this.listInteractionsCache = {}, this.controllers.clear(), this.dataCache = { effects: {}, sequences: {}, conditions: {}, interactions: {} }, E.instances.splice(E.instances.indexOf(this), 1);
  }
  setController(t, n) {
    this.controllers.add(n), E.setController(t, n);
  }
  deleteController(t, n = !1) {
    const s = E.controllerCache.get(t);
    this.clearInteractionStateForKey(t), this.clearMediaQueryListenersForKey(t), s && n && (this.controllers.delete(s), E.deleteController(t));
  }
  has(t) {
    return !!this.get(t);
  }
  get(t) {
    const n = Sr(t);
    return this.dataCache.interactions[n];
  }
  clearMediaQueryListenersForKey(t) {
    for (const [n, s] of this.mediaQueryListeners.entries())
      s.key === t && (s.mql.removeEventListener("change", s.handler), this.mediaQueryListeners.delete(n));
  }
  clearInteractionStateForKey(t) {
    (this.get(t)?.interactionIds || []).forEach((i) => {
      const r = R(i, t);
      delete this.addedInteractions[r];
    });
    const s = `${t}::seq::`;
    for (const i of E.sequenceCache.keys())
      i.startsWith(s) && (E.sequenceCache.delete(i), delete this.addedInteractions[i]);
  }
  setupMediaQueryListener(t, n, s, i) {
    this.mediaQueryListeners.has(t) || (n.addEventListener("change", i), this.mediaQueryListeners.set(t, {
      mql: n,
      handler: i,
      key: s
    }));
  }
  static create(t, n) {
    const s = new E();
    return E.instances.push(s), s.init(t, n), s;
  }
  static destroy() {
    E.controllerCache.forEach((t) => {
      t.disconnect();
    }), E.instances.length = 0, E.controllerCache.clear(), E.sequenceCache.clear(), E.elementSequenceMap = /* @__PURE__ */ new WeakMap(), E._released.clear();
  }
  static setup(t) {
    t.scrollOptionsGetter && j.viewProgress.registerOptionsGetter?.(
      t.scrollOptionsGetter
    ), t.pointerOptionsGetter && j.pointerMove.registerOptionsGetter?.(
      t.pointerOptionsGetter
    ), t.viewEnter && j.viewEnter.setOptions(
      t.viewEnter
    ), t.allowA11yTriggers !== void 0 && (E.allowA11yTriggers = t.allowA11yTriggers), t.forceReducedMotion !== void 0 && (E.forceReducedMotion = t.forceReducedMotion), t.reducedMotionPolicy !== void 0 && (E.reducedMotionPolicy = t.reducedMotionPolicy);
  }
  static getInstance(t) {
    return E.instances.find((n) => n.has(t));
  }
  static getController(t) {
    return t ? E.controllerCache.get(t) : void 0;
  }
  static setController(t, n) {
    E.controllerCache.set(t, n);
  }
  static deleteController(t) {
    E.controllerCache.delete(t);
  }
  static registerEffects = hs;
  static getRegisteredEffect = Je;
  /**
   * Registers a plugin under a name. When the config carries a plugin field (e.g. `$splitText`) with a matching key
   * (on an interaction or effect), Interact invokes the plugin with the field's value and a
   * context. Interact is agnostic to what the plugin does — see the `InteractPlugin` type.
   *
   * With `options.defer`, the plugin — and every interaction carrying its field, on itself or on
   * one of its effects or sequences — is deferred until each named event is released via `Interact.ready()`.
   *
   * The schema of the plugin's value — `options.schema`, else the plugin's own `schema` — is kept
   * for static validation (see `getPluginSchema()`); Interact itself never reads it.
   */
  static use(t, n, s) {
    E.plugins.set(t, n);
    const i = s?.schema ?? n.schema;
    i ? E.pluginSchemas.set(t, i) : E.pluginSchemas.delete(t);
    const r = s?.defer;
    r && r.length ? E.pluginDefers.set(t, Array.isArray(r) ? r : [r]) : E.pluginDefers.delete(t);
  }
  /**
   * Releases a defer name — for every key, or only for `key` — and applies everything that was
   * deferred on it (see the `defer` option of `Interact.use()`).
   */
  static ready(t, n) {
    E._released.add(n ? `${t}::${n}` : t), n ? E.controllerCache.get(n)?.resume() : E.controllerCache.forEach((s) => s.resume());
  }
  static _isPluginReleased(t, n) {
    const s = E.pluginDefers.get(t);
    return s ? s.every(
      (i) => E._released.has(i) || E._released.has(`${i}::${n}`)
    ) : !0;
  }
  static getPlugin(t) {
    return E.plugins.get(t);
  }
  /**
   * The JSON Schema of the `$<name>` value of the plugin registered under `name`, if it has one —
   * read by `@wix/interact-validate` to validate plugin values.
   */
  static getPluginSchema(t) {
    return E.pluginSchemas.get(t);
  }
  static getPluginsNames() {
    return new Set(E.plugins.keys());
  }
  static getSequence(t, n, s) {
    const i = E.sequenceCache.get(t);
    if (i) return i;
    const r = Ss(n, s);
    return E.sequenceCache.set(t, r), E._registerSequenceElements(s, r), r;
  }
  static addToSequence(t, n, s) {
    const i = E.sequenceCache.get(t);
    if (!i) return !1;
    const o = Wt(n).map((a, u) => ({
      index: s[u] ?? i.animationGroups.length,
      group: a
    }));
    return i.addGroups(o), E._registerSequenceElements(n, i), !0;
  }
  static _registerSequenceElements(t, n) {
    for (const { target: s } of t) {
      const i = Array.isArray(s) ? s : s instanceof HTMLElement ? [s] : [];
      for (const r of i) {
        let o = E.elementSequenceMap.get(r);
        o || (o = /* @__PURE__ */ new Set(), E.elementSequenceMap.set(r, o)), o.add(n);
      }
    }
  }
  static removeFromSequences(t) {
    for (const n of t) {
      const s = E.elementSequenceMap.get(n);
      if (s) {
        for (const i of s)
          i.removeGroups(
            (r) => r.animations.some((o) => o.effect?.target === n)
          );
        E.elementSequenceMap.delete(n);
      }
    }
  }
}
let br = 0;
function D(e, {
  asCombinator: t = !1,
  addItemFilter: n = !1,
  useFirstChild: s = !1
} = {}) {
  if (e.listContainer) {
    const i = `${n && e.listItemSelector ? ` > ${e.listItemSelector}` : ""}`;
    return e.selector ? `${e.listContainer}${i} ${e.selector}` : `${e.listContainer}${i || " > *"}`;
  } else if (e.selector)
    return e.selector;
  return s ? t ? "> :first-child" : ":scope > :first-child" : "";
}
function Mt(e) {
  return "sequenceId" in e && !("effects" in e);
}
function Ne(e, t) {
  return e[t] || (e[t] = {
    triggers: [],
    effects: {},
    sequences: {},
    interactionIds: /* @__PURE__ */ new Set(),
    selectors: /* @__PURE__ */ new Set()
  }), e[t];
}
function $r(e, t, n) {
  const { effects: s = [] } = e;
  return s.some((i, r) => n.has(t(r))) ? {
    ...e,
    effects: s.map((i, r) => {
      const o = n.get(t(r));
      return o ? { ...i, suffix: o } : i;
    })
  } : e;
}
function Ir(e, t, n) {
  const { configIndex: s } = n, { effects: i = {}, sequences: r = {}, conditions: o = {} } = e, a = {}, u = e.interactions ? an(e, n) : /* @__PURE__ */ new Map();
  return e.interactions?.forEach((f, c) => {
    const l = f.key, d = ++br, { effects: h, sequences: p, ...m } = f;
    if (!l) {
      console.error(`Interaction ${d} is missing a key for source element.`);
      return;
    }
    Ne(a, l);
    const g = h ? Array.from(h) : [];
    g.reverse();
    const v = p?.map((w, $) => {
      if (Mt(w)) {
        const I = r[w.sequenceId];
        return I ? { ...I, ...w } : (console.warn(`Interact: Sequence "${w.sequenceId}" not found in config`), w);
      }
      const b = w;
      return b.sequenceId || (b.sequenceId = te("seq", [c, $], s)), b;
    }), y = {
      ...m,
      effects: g.length > 0 ? g : void 0,
      sequences: v?.map(
        (w, $) => $r(
          w,
          (b) => Ie(c, b, $),
          u
        )
      )
    };
    a[l].triggers.push(y), a[l].selectors.add(
      D(y, { useFirstChild: t })
    );
    const S = y.listContainer;
    g.forEach((w, $) => {
      const b = w.effectId ? i[w.effectId] : void 0;
      let I = w.key || b?.key;
      const T = g.length - 1 - $;
      w.effectId || (w.effectId = te(
        "eff",
        [c, T],
        s
      ));
      const O = u.get(Ie(c, T));
      if (O && (w.suffix = O), I = I || l, w.key = I, S && w.listContainer && (I !== l || w.listContainer !== S))
        return;
      const C = B({ ...b, ...w, key: I }), _ = `${l}::${C}::${d}`;
      if (w.interactionId = _, a[l].interactionIds.add(_), I === l)
        return;
      const M = Ne(a, I);
      M.effects[_] || (M.effects[_] = [], M.interactionIds.add(_)), M.effects[_].push({ ...m, effect: w, owner: y }), M.selectors.add(D(w, { useFirstChild: t }));
    }), v?.forEach((w) => {
      if (!w || Mt(w)) return;
      const $ = w, b = $.sequenceId;
      $.effects.forEach((T, O) => {
        T.effectId || (T.effectId = `eff-${b}-${O}`);
        let C = T.key;
        if (!C && T.effectId) {
          const M = i[T.effectId];
          M && (C = M.key);
        }
        C = C || l;
        const _ = D(T, { useFirstChild: t });
        if (_ && a[l].selectors.add(_), C !== l) {
          const M = Ne(a, C), P = `${C}::seq::${b}::${d}`;
          M.sequences[P] || (M.sequences[P] = [], M.interactionIds.add(P)), M.sequences[P].push({
            ...m,
            sequence: $,
            owner: y
          }), M.selectors.add(_);
        }
      });
    });
  }), {
    effects: i,
    sequences: r,
    conditions: Kt(o),
    reducedMotionPolicy: n.reducedMotionPolicy,
    forceReducedMotion: n.forceReducedMotion,
    interactions: a
  };
}
const Me = /* @__PURE__ */ new WeakMap();
function it(e) {
  return e !== null && (typeof e == "object" || typeof e == "function") && typeof e.then == "function";
}
function rt(e, t) {
  for (const n of E.getPluginsNames())
    if (`${Qe}${n}` in t && !E._isPluginReleased(n, e))
      return !0;
  return !1;
}
function K(e, t, n, s, i, r = !0) {
  if (rt(s, n))
    return !1;
  const o = [];
  for (const a of E.getPluginsNames()) {
    const u = `${Qe}${a}`;
    if (!(u in n))
      continue;
    const f = n[u], c = f !== null && typeof f == "object", l = c ? e._appliedPlugins.get(f) : void 0;
    if (l === !0)
      continue;
    if (l) {
      o.push(l);
      continue;
    }
    if (!r)
      continue;
    c && e._appliedPlugins.set(f, !0);
    const h = E.getPlugin(a)(f, { root: t, key: s, scope: i, config: n });
    if (it(h)) {
      const p = e._connectId, m = Promise.resolve(h).then(
        (g) => {
          if (e._connectId !== p) {
            try {
              typeof g == "function" && g();
            } catch (v) {
              console.error(v);
            }
            return;
          }
          typeof g == "function" && e._pluginCleanups.push(g), c && e._appliedPlugins.set(f, !0);
        },
        (g) => {
          console.error(g), c && e._connectId === p && e._appliedPlugins.set(f, !0);
        }
      );
      c && (e._appliedPlugins.set(f, m), o.push(m));
    } else typeof h == "function" && e._pluginCleanups.push(h);
  }
  return ot(...o);
}
function X(e, t, n, s, i, r) {
  if (it(e)) {
    const c = s._connectId, l = t._connectId, d = Me.get(t);
    e.then(() => {
      s.connected && s._connectId === c && t._connectId === l && Me.get(t) === d && t.resume();
    });
  }
  const o = j[n.trigger], a = o?.latch;
  if (!a)
    return;
  let u, f;
  i ? u = wn(n, s, r) : o.latchesSubtree && (n.selector || n.listContainer) ? (u = s.element, f = D(n)) : u = ae(
    n,
    s.element,
    s.useFirstChild,
    !1
  ), u && (Array.isArray(u) ? u : [u]).forEach((c) => {
    const l = a(c, n.params, f);
    l && s._latches.push({ element: c, release: l });
  });
}
function Tr(e) {
  e._latches = e._latches.filter(({ element: t, release: n }) => e.element.contains(t) ? !0 : (n(), !1));
}
function ot(...e) {
  const t = e.filter(it);
  return t.length ? Promise.all(t).then(() => {
  }) : e.every(Boolean);
}
function ae(e, t, n, s = !0) {
  if (e.listContainer) {
    const i = t.querySelector(e.listContainer);
    return i ? e.selector ? Array.from(i.querySelectorAll(e.selector)) : Array.from(i.children) : (s && console.warn(`Interact: No container found for list container "${e.listContainer}"`), []);
  }
  if (e.selector) {
    const i = t.querySelectorAll(e.selector);
    return i.length > 0 ? Array.from(i) : (s && console.warn(`Interact: No elements found for selector "${e.selector}"`), null);
  }
  return n ? t.firstElementChild : t;
}
function Oe(e, t) {
  return t.map((n) => e.selector ? n.querySelector(e.selector) : n).filter(Boolean);
}
function qe(e, t, n, s = {}) {
  const { effects: i, conditions: r, reducedMotionPolicy: o, forceReducedMotion: a } = t.dataCache, u = Xt(
    e,
    Pe(e.reducedMotionPolicy, s.policy, o),
    { effects: i, force: a, collapsesStagger: s.collapsesStagger }
  );
  let f;
  return u.forEach((c, l) => {
    const d = H(c.conditions || [], r);
    d && t.setupMediaQueryListener(
      l ? `${n.id}::rm${l}` : n.id,
      d,
      n.key,
      n.onUpdate
    ), !f && (!d || d.matches) && (f = c);
  }), f;
}
function hn(e, t, n, s, i, r, o, a) {
  return [
    o ? Oe(e, o) : ae(e, n, s),
    a ? Oe(t, a) : ae(t, i, r)
  ];
}
function mn(e, t, n, s, i, r, o, a) {
  const u = Array.isArray(s), f = Array.isArray(i);
  u ? s.forEach((c, l) => {
    const d = f ? i[l] : i;
    d && Ot(
      e,
      c,
      t.trigger,
      d,
      n,
      t.params,
      r,
      o,
      a
    );
  }) : (f ? i : [i]).forEach((l) => {
    Ot(
      e,
      s,
      t.trigger,
      l,
      n,
      t.params,
      r,
      o,
      a
    );
  });
}
function _r(e, t, n, s, i) {
  const r = {}, o = [];
  return (s.effects || []).forEach((a, u) => {
    const f = a.effectId, c = {
      ...n.dataCache.effects[f] || {},
      ...a,
      effectId: f
    }, l = c.key, d = R(a.interactionId, e);
    if (r[d] || n.addedInteractions[d] && !i)
      return;
    const h = qe(
      c,
      n,
      {
        id: `${d}::${u}`,
        key: e,
        onUpdate: () => {
          t.update();
        }
      },
      { policy: s.reducedMotionPolicy }
    );
    if (h) {
      r[d] = !0;
      const p = l && R(l, e);
      let m;
      p ? (m = E.getController(p), m && h.listContainer && m.watchChildList(h.listContainer)) : m = t, o.push({ interactionId: d, effectOptions: h, target: p, targetController: m });
    }
  }), o;
}
function Mr(e, t, n, s, i) {
  const r = [];
  return s.sequences?.forEach((o) => {
    let a;
    if (Pr(o)) {
      const d = n.dataCache.sequences[o.sequenceId];
      if (!d) {
        console.warn(`Interact: Sequence "${o.sequenceId}" not found in cache`);
        return;
      }
      a = { ...d, ...o };
    } else
      a = o;
    const u = a.sequenceId || ie(), f = R(`${e}::seq::${u}`, e);
    if (n.addedInteractions[f] && !i) return;
    const c = gn(
      a,
      s,
      f,
      e,
      n,
      {
        updateKey: e,
        onUpdate: () => t.update()
      }
    );
    if (!c) return;
    const l = i && s.listContainer && n.addedInteractions[f] ? { controllerKey: e, listContainer: s.listContainer, elements: i } : void 0;
    r.push({ sequenceConfig: a, cacheKey: f, listElements: l, effects: c });
  }), r;
}
function Or(e, t, n, s, i) {
  const r = _r(e, t, n, s, i), o = Mr(e, t, n, s, i);
  if (r.some(
    ({ effectOptions: l, target: d }) => rt(d || s.key, l)
  ) || o.some((l) => vn(l.effects, e)))
    return { readiness: !1, effects: [], sequences: [] };
  const u = r.filter(
    (l) => !!l.targetController
  ), f = u.map(
    ({ effectOptions: l, target: d, targetController: h }) => K(
      h,
      h.element,
      l,
      d || s.key,
      "effect"
    )
  ), c = [];
  return o.forEach((l) => {
    const d = yn(l.effects, e, t);
    d && (c.push({ ...l, effects: d }), f.push(...d.map((h) => h.readiness)));
  }), {
    readiness: ot(...f),
    effects: u,
    sequences: c
  };
}
function at(e, t, n, s, i, r = t) {
  const o = Or(
    e,
    t,
    n,
    s,
    i
  );
  if (o.readiness !== !0) {
    X(o.readiness, r, s, t, !0, i);
    return;
  }
  const a = [];
  o.effects.forEach(({ interactionId: u, effectOptions: f, target: c, targetController: l }) => {
    const [d, h] = hn(
      s,
      f,
      t.element,
      t.useFirstChild,
      l.element,
      l.useFirstChild,
      // An item pass only extends an attached effect. Until then it attaches to every item at once —
      // marking it added for the new items alone would make the full pass skip the others (e.g. the
      // one about to resume once an async plugin settled).
      n.addedInteractions[u] ? i : void 0
    );
    if (!d || !h)
      return;
    n.addedInteractions[u] = !0;
    const p = c || s.key, m = U(
      f.conditions || [],
      n.dataCache.conditions
    );
    a.push([
      p,
      s,
      f,
      d,
      h,
      m,
      l.useFirstChild,
      e
    ]);
  }), a.reverse().forEach((u) => {
    mn(...u);
  }), kr(t, n, s, o.sequences, i);
}
function pn(e, t, n) {
  return Pe(
    e.reducedMotionPolicy,
    t.reducedMotionPolicy,
    n.dataCache.reducedMotionPolicy
  );
}
function Cr(e, t, n) {
  const { forceReducedMotion: s, conditions: i } = n.dataCache, r = H([Ce], i);
  return (s || !!(r && r.matches)) && pn(e, t, n) !== "ignore" ? { ...e, offset: 0 } : e;
}
function Pr(e) {
  return "sequenceId" in e && !("effects" in e);
}
function gn(e, t, n, s, i, r) {
  const o = H(e.conditions || [], i.dataCache.conditions);
  if (o && i.setupMediaQueryListener(n, o, r.updateKey, r.onUpdate), o && !o.matches) return null;
  const a = e.effects || [], u = (l) => {
    const d = l.effectId;
    return { ...d ? i.dataCache.effects[d] || {} : {}, ...l };
  }, f = pn(e, t, i), c = [];
  for (const l of a) {
    const d = l.effectId, h = qe(
      u(l),
      i,
      {
        id: `${n}::${d || "eff"}`,
        key: r.updateKey,
        onUpdate: r.onUpdate
      },
      { policy: f, collapsesStagger: f !== "ignore" }
    );
    if (!h) continue;
    const p = h.key && R(h.key, s);
    c.push({ effectOptions: h, target: p });
  }
  return c;
}
function vn(e, t) {
  return e.some(
    ({ effectOptions: n, target: s }) => rt(s || t, n)
  );
}
function yn(e, t, n) {
  const s = [];
  for (const { effectOptions: i, target: r } of e) {
    let o;
    if (r) {
      if (o = E.getController(r), !o) return null;
    } else
      o = n;
    const a = r || t, u = K(
      o,
      o.element,
      i,
      a,
      "effect"
    );
    s.push({ effectOptions: i, targetController: o, resolvedTargetKey: a, readiness: u });
  }
  return s;
}
function En(e, t) {
  const n = [];
  let s = !1;
  for (const { effectOptions: i, targetController: r, resolvedTargetKey: o } of e) {
    let a;
    if (t && o === t.controllerKey && i.listContainer === t.listContainer ? (a = Oe(i, t.elements), a.length > 0 && (s = !0)) : a = ae(
      i,
      r.element,
      r.useFirstChild
    ), !a || Array.isArray(a) && a.length === 0) return null;
    const u = x(i);
    n.push({ target: a, options: u });
  }
  return t && !s ? null : n.length > 0 ? n : null;
}
function wn(e, t, n) {
  const s = n ? Oe(e, n) : ae(e, t.element, t.useFirstChild);
  return Array.isArray(s) && s.length === 0 ? null : s;
}
function Ar(e, t, n, s, i) {
  (Array.isArray(n) ? n : [n]).forEach((o) => {
    j[e.trigger]?.add(
      o,
      o,
      { triggerType: t.triggerType },
      e.params || {},
      {
        selectorCondition: i,
        animation: s,
        allowA11yTriggers: E.allowA11yTriggers
      }
    );
  });
}
function Sn(e, t, n) {
  const r = (e.useFirstChild ? e.element.firstElementChild : e.element)?.querySelector(t);
  if (!r) return n.map((a, u) => u);
  const o = Array.from(r.children);
  return n.map((a) => {
    const u = o.indexOf(a);
    return u >= 0 ? u : o.length;
  });
}
function kr(e, t, n, s, i) {
  s.forEach(({ sequenceConfig: r, cacheKey: o, listElements: a, effects: u }) => {
    const f = En(u, a);
    if (!f) return;
    const c = t.addedInteractions[o] ? i : void 0;
    if (c) {
      const p = Sn(e, n.listContainer, c);
      E.addToSequence(o, f, p);
    }
    const l = E.getSequence(
      o,
      Cr(r, n, t),
      f
    ), d = U(
      n.conditions || [],
      t.dataCache.conditions
    ), h = wn(n, e, c);
    h && (t.addedInteractions[o] = !0, Ar(
      n,
      r,
      h,
      l,
      d
    ));
  });
}
function bn(e, t, n, s, i, r, o = !0) {
  const a = K(
    s,
    s.element,
    t,
    n,
    "interaction"
  );
  return a !== !0 ? (X(a, i, t, s, !1), !1) : o && !r.addedInteractions[e] ? (at(n, s, r, t, void 0, i), !1) : !0;
}
function qr(e, t, n, s, i) {
  const r = n.get(e)?.sequences || {};
  Object.keys(r).forEach((a) => {
    r[a].some(({ sequence: f, owner: c, ...l }) => {
      const d = H(
        l.conditions || [],
        n.dataCache.conditions
      );
      if (d && !d.matches)
        return !1;
      const h = l.key && R(l.key, e), p = E.getController(h);
      if (!p)
        return !0;
      const m = f.sequenceId || ie(), g = R(`${h}::seq::${m}`, h);
      if (n.addedInteractions[g] && !i || !bn(
        g,
        c,
        h,
        p,
        t,
        n
      ))
        return !0;
      const v = gn(
        f,
        l,
        g,
        h,
        n,
        { updateKey: e, onUpdate: () => t.update() }
      );
      if (!v) return !0;
      const y = vn(v, h) ? null : yn(v, h, p), S = y ? ot(...y.map(($) => $.readiness)) : !1;
      if (S !== !0)
        return X(S, t, l, p, !0), !0;
      const w = En(y, {
        controllerKey: e,
        listContainer: s,
        elements: i
      });
      if (w) {
        const $ = Sn(t, s, i);
        E.addToSequence(g, w, $);
      }
      return !0;
    });
  });
}
function $n(e, t, n, s, i) {
  const r = n.get(e), o = r?.effects || {}, a = Object.keys(o), u = [];
  a.forEach((c) => {
    const l = R(c, e);
    if (n.addedInteractions[l] && !i)
      return;
    o[c].some(({ effect: h, owner: p, ...m }, g) => {
      const v = H(
        m.conditions || [],
        n.dataCache.conditions
      );
      if (v && !v.matches)
        return !1;
      const y = h.effectId, S = {
        ...n.dataCache.effects[y] || {},
        ...h,
        effectId: y
      };
      if (s && S.listContainer !== s)
        return !1;
      const w = qe(
        S,
        n,
        {
          id: `${l}::${g}`,
          key: e,
          onUpdate: () => {
            t.update();
          }
        },
        { policy: m.reducedMotionPolicy }
      );
      if (w) {
        const $ = m.key && R(m.key, e), b = E.getController($);
        if (!b)
          return !0;
        const I = R(c, $) === l;
        if (!bn(
          l,
          p,
          $,
          b,
          t,
          n,
          I
        ))
          return !0;
        const T = K(
          t,
          t.element,
          w,
          e,
          "effect"
        );
        if (T !== !0)
          return X(T, t, m, b, !0), !0;
        w.listContainer && t.watchChildList(w.listContainer);
        const [O, C] = hn(
          m,
          w,
          b.element,
          b.useFirstChild,
          t.element,
          t.useFirstChild,
          void 0,
          i
        );
        if (!O || !C)
          return !0;
        I || (n.addedInteractions[l] = !0);
        const _ = U(
          w.conditions || [],
          n.dataCache.conditions
        );
        return u.push([
          e,
          m,
          w,
          O,
          C,
          _,
          t.useFirstChild,
          $ || void 0
        ]), !0;
      }
      return !1;
    });
  }), u.reverse().forEach((c) => {
    mn(...c);
  }), qr(e, t, n, s, i);
  const f = Object.keys(r?.sequences || {}).length > 0;
  return a.length > 0 || f;
}
function Ot(e, t, n, s, i, r, o, a, u) {
  let f;
  if (Vt(i)) {
    const l = {
      key: e,
      effectId: i.effectId,
      transition: i.transition,
      transitionProperties: i.transitionProperties,
      childSelector: D(i, {
        asCombinator: !0,
        addItemFilter: !0,
        useFirstChild: a
      }),
      selectorCondition: o
    };
    if (f = E.getController(e), !f)
      return;
    f.renderStyle(Ts(l));
  }
  let c;
  if (n === "animationEnd") {
    const l = r.effectId, d = u ? E.getInstance(u) : void 0, h = d?.dataCache.effects[l], p = h && qe(h, d, {
      id: `${u}::animationEnd::${l}`,
      key: u,
      onUpdate: () => {
        E.getController(u)?.update();
      }
    });
    p && (c = x(p));
  }
  j[n]?.add(t, s, i, r, {
    targetController: f,
    selectorCondition: o,
    allowA11yTriggers: E.allowA11yTriggers,
    sourceAnimationOptions: c
  });
}
function Ct(e) {
  const t = e.key, n = E.getInstance(t);
  if (!n)
    return E.setController(t, e), !1;
  const { triggers: s = [] } = n?.get(t) || {}, i = s.length > 0;
  n.setController(t, e), Me.set(e, (Me.get(e) || 0) + 1), Tr(e), s.forEach((o, a) => {
    const u = H(o.conditions, n.dataCache.conditions);
    if (u) {
      const f = `${t}::trigger::${a}`;
      n.setupMediaQueryListener(f, u, t, () => {
        e.update();
      });
    }
    if (!u || u.matches) {
      const f = K(
        e,
        e.element,
        o,
        t,
        "interaction"
      );
      if (f !== !0) {
        X(f, e, o, e, !1);
        return;
      }
      o.listContainer && e.watchChildList(o.listContainer), at(t, e, n, o);
    }
  });
  let r = !1;
  return n && (r = $n(t, e, n)), i || r;
}
function Rr(e, t, n) {
  const s = e.key, i = E.getInstance(s);
  if (i) {
    const { triggers: r = [] } = i?.get(s) || {};
    r.forEach((o, a) => {
      if (o.listContainer !== t)
        return;
      const u = H(o.conditions, i.dataCache.conditions);
      if (u) {
        const f = `${s}::listTrigger::${t}::${a}`;
        i.setupMediaQueryListener(f, u, s, () => {
          e.update();
        });
      }
      if (!u || u.matches) {
        const f = K(
          e,
          e.element,
          o,
          s,
          "interaction",
          !1
        );
        if (f !== !0) {
          X(f, e, o, e, !1);
          return;
        }
        at(s, e, i, o, n);
      }
    }), $n(s, e, i, t, n);
  }
}
function Lr(e, t = !1) {
  const n = e.key, s = E.getInstance(n);
  if (!s)
    return;
  const i = [...s.get(n)?.selectors.values() || []].filter(Boolean).join(",");
  let r;
  i ? (r = [...e.element.querySelectorAll(i)], e.useFirstChild || r.push(e.element)) : r = [e.element], In(r), s.deleteController(n, t);
}
function In(e) {
  const t = Object.values(j);
  for (const n of e)
    for (const s of t)
      s.remove(n);
  E.removeFromSequences(e);
}
const je = "interactEffect";
class Fr {
  element;
  key;
  connected;
  sheet;
  useFirstChild;
  _observers;
  _pluginCleanups;
  _appliedPlugins;
  _connectId;
  _latches;
  constructor(t, n, s) {
    this.element = t, this.key = n, this.connected = !1, this.sheet = null, this._observers = /* @__PURE__ */ new WeakMap(), this._pluginCleanups = [], this._appliedPlugins = /* @__PURE__ */ new WeakMap(), this._connectId = 0, this._latches = [], this.useFirstChild = s?.useFirstChild ?? !1;
  }
  connect(t) {
    if (this.connected)
      return;
    const n = this.element.dataset.interactKey;
    if (t = t || this.key || n, !t) {
      console.warn("Interact: No key provided");
      return;
    }
    n !== t && (n && console.warn(
      `Interact: Key mismatch between element ${n} and parameter ${t}, updating element key`
    ), this.element.dataset.interactKey = t), this.key = t, this.connected = Ct(this);
  }
  disconnect({ removeFromCache: t = !1 } = {}) {
    this._connectId++, (this.key || this.element.dataset.interactKey) && Lr(this, t);
    for (const { release: s } of this._latches)
      s();
    if (this._latches.length = 0, this._pluginCleanups.length) {
      for (const s of this._pluginCleanups)
        try {
          s();
        } catch (i) {
          console.error(i);
        }
      this._pluginCleanups.length = 0;
    }
    if (this._appliedPlugins = /* @__PURE__ */ new WeakMap(), this.sheet) {
      const s = this.element?.getRootNode(), i = s.host ? s : document;
      i.adoptedStyleSheets.indexOf(this.sheet) !== -1 && (i.adoptedStyleSheets = i.adoptedStyleSheets.filter(
        (o) => o !== this.sheet
      ));
    }
    this._observers = /* @__PURE__ */ new WeakMap(), this.sheet = null, this.connected = !1;
  }
  update() {
    this.disconnect(), this.connect();
  }
  resume() {
    this.connected && Ct(this);
  }
  renderStyle(t) {
    const n = this.element?.getRootNode(), s = n.host ? n : document;
    if (!this.sheet)
      this.sheet = new CSSStyleSheet(), this.sheet.replaceSync(t.join(`
`)), s.adoptedStyleSheets = [...s.adoptedStyleSheets || [], this.sheet];
    else {
      let i = this.sheet.cssRules.length;
      for (const r of t)
        try {
          this.sheet.insertRule(r, i), i++;
        } catch (o) {
          console.error(o);
        }
    }
  }
  toggleEffect(t, n, s, i) {
    if (s === null)
      return;
    if (!i && this.element.toggleEffect) {
      this.element.toggleEffect(t, n, s);
      return;
    }
    const r = new Set(
      this.element.dataset[je]?.split(" ") || []
    );
    n === "toggle" ? r.has(t) ? r.delete(t) : r.add(t) : n === "add" ? r.add(t) : n === "remove" ? r.delete(t) : n === "clear" && r.clear(), (s || this.element).dataset[je] = Array.from(r).join(" ");
  }
  getActiveEffects() {
    const n = (this.element.dataset[je] || "").trim();
    return n ? n.split(/\s+/) : [];
  }
  watchChildList(t) {
    const n = this.element.querySelector(t);
    if (n) {
      let s = this._observers.get(n);
      s || (s = new MutationObserver(this._childListChangeHandler.bind(this, t)), this._observers.set(n, s), s.observe(n, { childList: !0 }));
    }
  }
  _childListChangeHandler(t, n) {
    const s = this.key || this.element.dataset.interactKey, i = [], r = [];
    n.forEach((o) => {
      o.removedNodes.forEach((a) => {
        a instanceof HTMLElement && i.push(a);
      }), o.addedNodes.forEach((a) => {
        a instanceof HTMLElement && r.push(a);
      });
    }), In(i), s && Rr(this, t, r);
  }
}
function Nr(e, t) {
  new Fr(e, t).connect();
}
function jr(e) {
  const t = E.getController(e);
  t && t.disconnect({ removeFromCache: !0 });
}
export {
  Fr as I,
  Ws as S,
  E as a,
  Nr as b,
  xr as g,
  jr as r
};
//# sourceMappingURL=index-NMnT0Bb6.mjs.map
