const h = {
  preserveDrawingBuffer: !1,
  antialias: !1,
  depth: !1,
  stencil: !1
}, y = (e, r, a = {}) => Object.fromEntries(
  Object.entries(a).map(([n, t]) => typeof t != "string" ? [n, t] : [
    n,
    n === "noise" ? e.noise[t] : r[t.toUpperCase()] ?? t
  ])
), b = async (e) => {
  if (e instanceof HTMLVideoElement) {
    e.readyState < HTMLMediaElement.HAVE_CURRENT_DATA && await new Promise((r) => e.addEventListener("loadeddata", r, { once: !0 }));
    return;
  }
  await e.decode();
}, O = (e, { effects: r, bindings: a = {} }) => ({
  type: "webgl",
  attributes: h,
  async setup(n, { params: t, root: w }) {
    const d = n.canvas, o = t.source ? w.querySelector(t.source) : null;
    o && await b(o);
    const l = new Map(
      r.map(({ name: s, id: c = s, params: i }) => {
        const f = e.effects[s] ?? e.utilities?.[s];
        return [c, f(y(e, f, i))];
      })
    ), p = new e.Kampos({
      target: d,
      effects: [...l.values()],
      noSource: !o
    });
    o && p.setSource({ media: o, width: d.width, height: d.height });
    const T = Object.entries(a).map(([s, c]) => {
      const [i, f, u] = c.split("."), g = l.get(i);
      return [
        s,
        (E) => g[f] = u ? { [u]: E } : E
      ];
    });
    return {
      render(s) {
        T.forEach(([c, i]) => c in s && i(s[c])), p.draw();
      },
      destroy() {
        p.destroy();
      }
    };
  }
}), M = (e, r) => Object.fromEntries(
  Object.entries(r).map(([a, n]) => [
    a,
    O(e, n)
  ])
);
export {
  M as createKamposEffects
};
//# sourceMappingURL=kampos.js.map
