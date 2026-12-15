const T = {
  "2d": "contextlost",
  webgl: "webglcontextlost",
  webgl2: "webglcontextlost"
}, S = { inactive: 0, ready: 1, running: 2 }, A = {
  created: 1,
  ready: 2,
  running: 3
}, R = ({ current: n }) => n === "created" || n === "ready" || n === "running", $ = (n, e) => S[e.should] - S[n.should] || (A[e.current] ?? 0) - (A[n.current] ?? 0) || n.order - e.order, j = ({ type: n, attributes: e }) => `${n}:${JSON.stringify(e ?? {})}`, p = (n) => "isContextLost" in n && n.isContextLost(), q = (n) => {
  "getExtension" in n && !n.isContextLost() && n.getExtension("WEBGL_lose_context")?.loseContext();
};
class F {
  maxContexts;
  maxFailures;
  limit;
  records = /* @__PURE__ */ new Map();
  pool = [];
  owners = /* @__PURE__ */ new WeakMap();
  registrations = 0;
  reconciling = !1;
  reconcileAgain = !1;
  constructor({ maxContexts: e = 8, maxFailures: s = 3 } = {}) {
    this.maxContexts = e, this.maxFailures = s, this.limit = e;
  }
  get contextLimit() {
    return this.limit;
  }
  get heldContexts() {
    return [...this.records.values()].filter((e) => e.held).length + this.pool.length;
  }
  register(e, s) {
    this.unregister(e), this.records.set(e, {
      scene: s,
      order: this.registrations++,
      should: "inactive",
      failures: 0,
      generation: 0
    });
  }
  unregister(e) {
    const s = this.records.get(e);
    s && (this.records.delete(e), this.release(s, "inactive"), this.reconcile());
  }
  setShouldState(e, s) {
    const t = this.records.get(e);
    !t || t.should === s || (t.should = s, this.reconcile());
  }
  setCurrentState(e, s) {
    const t = this.records.get(e);
    t && (t.current === "ready" || t.current === "running") && (t.current = s);
  }
  getShouldState(e) {
    return this.records.get(e)?.should;
  }
  getCurrentState(e) {
    return this.records.get(e)?.current;
  }
  reconcile() {
    if (this.reconciling) {
      this.reconcileAgain = !0;
      return;
    }
    this.reconciling = !0;
    try {
      do {
        this.reconcileAgain = !1;
        const e = [...this.records.values()], s = new Set(
          e.filter((t) => t.should !== "inactive" && t.failures < this.maxFailures).sort($).slice(0, this.limit)
        );
        for (e.filter((t) => R(t) && !s.has(t)).forEach((t) => this.release(t, "inactive")), s.forEach((t) => !R(t) && this.acquire(t)); this.pool.length && this.heldContexts > this.limit; )
          this.discard(this.pool.shift());
      } while (this.reconcileAgain);
    } finally {
      this.reconciling = !1;
    }
  }
  take(e) {
    const s = j(e);
    this.pool = this.pool.filter((o) => !p(o.context));
    const t = this.pool.findIndex((o) => o.key === s);
    if (t >= 0)
      return this.pool.splice(t, 1)[0];
    this.pool.length && this.heldContexts >= this.limit && this.discard(this.pool.shift());
    const a = document.createElement("canvas");
    a.addEventListener(T[e.type], () => {
      const o = this.owners.get(a);
      o?.held?.canvas === a && this.handleBrowserLost(o);
    });
    const r = a.getContext(e.type, e.attributes);
    if (!r)
      throw new Error("Canvas context is unavailable");
    return { canvas: a, context: r, key: s };
  }
  discard({ canvas: e, context: s }) {
    e.remove(), q(s);
  }
  async acquire(e) {
    const s = ++e.generation;
    e.current = "created";
    try {
      const t = this.take(e.scene);
      e.held = t, this.owners.set(t.canvas, e), e.scene.mountCanvas(t.canvas);
      const a = await e.scene.setup(t.context);
      if (s !== e.generation) {
        a?.();
        return;
      }
      e.cleanup = a || void 0, e.current = "ready";
    } catch {
      s === e.generation && (e.failures++, this.release(e, "lost"), this.reconcile());
    }
  }
  release(e, s) {
    const { cleanup: t, held: a } = e;
    e.generation++, e.current = s, e.cleanup = void 0, e.held = void 0, t?.(), a && (this.owners.delete(a.canvas), a.canvas.remove(), p(a.context) || this.pool.push(a));
  }
  handleBrowserLost(e) {
    const s = [...this.records.values()].flatMap(({ held: t }) => t ? [t] : []);
    this.limit = Math.max(
      1,
      [...s, ...this.pool].filter(({ context: t }) => !p(t)).length
    ), this.release(e, "lost"), this.reconcile();
  }
}
const D = new F(), I = "^\\s*-?(\\d+\\.?\\d*|\\.\\d+)(px|%)(\\s+-?(\\d+\\.?\\d*|\\.\\d+)(px|%)){0,3}\\s*$", U = {
  sceneId: {
    type: "string",
    minLength: 1,
    description: "Unique per page. Value effects with the same `sceneId` drive this scene. Alone (no `effect`), the field waits for the scene to be ready."
  },
  effect: {
    type: "string",
    minLength: 1,
    description: "A canvas effect registered with `registerCanvasEffects()`. With it, the field declares the scene; without it, it waits for the scene."
  },
  container: {
    type: "string",
    minLength: 1,
    description: "Selector, inside the keyed element, of the canvas' parent. Defaults to the keyed element."
  },
  params: {
    type: "object",
    description: "Passed to the effect's `setup` as `options.params` (kampos reads `source`)."
  },
  prepareMargin: {
    type: "string",
    pattern: I,
    description: "Root margin (1-4 px or % values, e.g. '50%' or '200px 0px') within which the scene is prepared before it is visible. Default '50%'."
  }
}, V = {
  $schema: "https://json-schema.org/draft/2020-12/schema",
  title: "$canvas",
  description: "Declares a canvas scene (`{ sceneId, effect, container?, params?, prepareMargin? }`), or waits for one (`{ sceneId }`).",
  type: "object",
  required: ["sceneId"],
  additionalProperties: !1,
  properties: U
}, P = "interact:scene", W = "50%", N = /* @__PURE__ */ new Map(), K = (n) => {
  Object.entries(n).forEach(([e, s]) => N.set(e, s));
}, B = () => {
  let n;
  return { promise: new Promise((s) => n = s), resolve: n };
}, G = (n = D) => {
  const e = /* @__PURE__ */ new Map(), s = (r) => {
    let o = e.get(r);
    return o || (o = B(), e.set(r, o)), o;
  }, t = ({
    sceneId: r,
    effect: o,
    params: c = {},
    container: v,
    prepareMargin: O = W
  }, f) => {
    const u = N.get(o), l = v ? f.querySelector(v) : f;
    if (!u || !l) {
      console.error(`Canvas scene "${r}" has no registered effect "${o}" or container`);
      return;
    }
    const m = s(r), x = {};
    let h = null, d = 0, w = !1, y = !1;
    const _ = () => {
      d = 0, h?.render(x);
    }, E = () => {
      h && !d && (d = requestAnimationFrame(_));
    }, C = (i) => {
      const g = i.detail;
      g.sceneId === r && (Object.assign(x, g.values), E());
    }, b = (i, g) => {
      const L = new IntersectionObserver((M) => {
        i(M[M.length - 1].isIntersecting), n.setShouldState(r, y ? "running" : w ? "ready" : "inactive");
      }, g);
      return L.observe(l), L;
    };
    n.register(r, {
      type: u.type,
      attributes: u.attributes,
      mountCanvas(i) {
        i.width = Math.max(1, Math.round(l.clientWidth * devicePixelRatio)), i.height = Math.max(1, Math.round(l.clientHeight * devicePixelRatio)), i.style.width = "100%", i.style.height = "100%", l.appendChild(i);
      },
      async setup(i) {
        return h = await u.setup(i, { params: c, root: f }), m.resolve(), E(), () => {
          cancelAnimationFrame(d), d = 0, h?.destroy?.(), h = null;
        };
      }
    }), document.addEventListener(P, C);
    const k = [
      b((i) => w = i, { rootMargin: O }),
      b((i) => y = i)
    ];
    return () => {
      k.forEach((i) => i.disconnect()), document.removeEventListener(P, C), n.unregister(r), e.get(r) === m && e.delete(r);
    };
  };
  return Object.assign((r, { root: o }) => {
    const c = r;
    return c.effect ? t(c, o) : s(c.sceneId).promise;
  }, { schema: V });
}, H = G();
export {
  F as ContextManager,
  P as SCENE_EVENT,
  H as canvasPlugin,
  V as canvasPluginSchema,
  D as contextManager,
  G as createCanvasPlugin,
  K as registerCanvasEffects
};
//# sourceMappingURL=index.js.map
