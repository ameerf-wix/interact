const F = {
  "2d": "contextlost",
  webgl: "webglcontextlost",
  webgl2: "webglcontextlost"
}, M = { inactive: 0, ready: 1, running: 2 }, S = {
  created: 1,
  ready: 2,
  running: 3
}, A = ({ current: i }) => i === "created" || i === "ready" || i === "running", k = (i, e) => M[e.should] - M[i.should] || (S[e.current] ?? 0) - (S[i.current] ?? 0) || i.order - e.order, T = ({ type: i, attributes: e }) => `${i}:${JSON.stringify(e ?? {})}`, f = (i) => "isContextLost" in i && i.isContextLost(), q = (i) => {
  "getExtension" in i && !i.isContextLost() && i.getExtension("WEBGL_lose_context")?.loseContext();
};
class $ {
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
          e.filter((t) => t.should !== "inactive" && t.failures < this.maxFailures).sort(k).slice(0, this.limit)
        );
        for (e.filter((t) => A(t) && !s.has(t)).forEach((t) => this.release(t, "inactive")), s.forEach((t) => !A(t) && this.acquire(t)); this.pool.length && this.heldContexts > this.limit; )
          this.discard(this.pool.shift());
      } while (this.reconcileAgain);
    } finally {
      this.reconciling = !1;
    }
  }
  take(e) {
    const s = T(e);
    this.pool = this.pool.filter((a) => !f(a.context));
    const t = this.pool.findIndex((a) => a.key === s);
    if (t >= 0)
      return this.pool.splice(t, 1)[0];
    this.pool.length && this.heldContexts >= this.limit && this.discard(this.pool.shift());
    const n = document.createElement("canvas");
    n.addEventListener(F[e.type], () => {
      const a = this.owners.get(n);
      a?.held?.canvas === n && this.handleBrowserLost(a);
    });
    const o = n.getContext(e.type, e.attributes);
    if (!o)
      throw new Error("Canvas context is unavailable");
    return { canvas: n, context: o, key: s };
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
      const n = await e.scene.setup(t.context);
      if (s !== e.generation) {
        n?.();
        return;
      }
      e.cleanup = n || void 0, e.current = "ready";
    } catch {
      s === e.generation && (e.failures++, this.release(e, "lost"), this.reconcile());
    }
  }
  release(e, s) {
    const { cleanup: t, held: n } = e;
    e.generation++, e.current = s, e.cleanup = void 0, e.held = void 0, t?.(), n && (this.owners.delete(n.canvas), n.canvas.remove(), f(n.context) || this.pool.push(n));
  }
  handleBrowserLost(e) {
    const s = [...this.records.values()].flatMap(({ held: t }) => t ? [t] : []);
    this.limit = Math.max(
      1,
      [...s, ...this.pool].filter(({ context: t }) => !f(t)).length
    ), this.release(e, "lost"), this.reconcile();
  }
}
const B = new $(), R = "interact:scene", K = "50%", N = /* @__PURE__ */ new Map(), W = (i) => {
  Object.entries(i).forEach(([e, s]) => N.set(e, s));
}, U = () => {
  let i;
  return { promise: new Promise((s) => i = s), resolve: i };
}, V = (i = B) => {
  const e = /* @__PURE__ */ new Map(), s = (n) => {
    let o = e.get(n);
    return o || (o = U(), e.set(n, o)), o;
  }, t = ({
    sceneId: n,
    effect: o,
    params: a = {},
    container: v,
    prepareMargin: P = K
  }, g) => {
    const u = N.get(o), c = v ? g.querySelector(v) : g;
    if (!u || !c) {
      console.error(`Canvas scene "${n}" has no registered effect "${o}" or container`);
      return;
    }
    const p = s(n), x = {};
    let l = null, h = 0, m = !1, w = !1;
    const _ = () => {
      h = 0, l?.render(x);
    }, y = () => {
      l && !h && (h = requestAnimationFrame(_));
    }, C = (r) => {
      const d = r.detail;
      d.sceneId === n && (Object.assign(x, d.values), y());
    }, E = (r, d) => {
      const L = new IntersectionObserver((b) => {
        r(b[b.length - 1].isIntersecting), i.setShouldState(n, w ? "running" : m ? "ready" : "inactive");
      }, d);
      return L.observe(c), L;
    };
    i.register(n, {
      type: u.type,
      attributes: u.attributes,
      mountCanvas(r) {
        r.width = Math.max(1, Math.round(c.clientWidth * devicePixelRatio)), r.height = Math.max(1, Math.round(c.clientHeight * devicePixelRatio)), r.style.width = "100%", r.style.height = "100%", c.appendChild(r);
      },
      async setup(r) {
        return l = await u.setup(r, { params: a, root: g }), p.resolve(), y(), () => {
          cancelAnimationFrame(h), h = 0, l?.destroy?.(), l = null;
        };
      }
    }), document.addEventListener(R, C);
    const O = [
      E((r) => m = r, { rootMargin: P }),
      E((r) => w = r)
    ];
    return () => {
      O.forEach((r) => r.disconnect()), document.removeEventListener(R, C), i.unregister(n), e.get(n) === p && e.delete(n);
    };
  };
  return (n, { root: o }) => {
    const a = n;
    return a.effect ? t(a, o) : s(a.sceneId).promise;
  };
}, j = V();
export {
  $ as ContextManager,
  R as SCENE_EVENT,
  j as canvasPlugin,
  B as contextManager,
  V as createCanvasPlugin,
  W as registerCanvasEffects
};
//# sourceMappingURL=index.js.map
