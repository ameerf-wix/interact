import { I as l, a } from "../index-NMnT0Bb6.mjs";
import { b as m, g, r as _ } from "../index-NMnT0Bb6.mjs";
function i() {
  let n = !1, s = !1;
  return class extends HTMLElement {
    _internals;
    controller;
    constructor() {
      super(), this.controller = new l(this, void 0, { useFirstChild: !0 }), this._internals = null;
      const e = this.attachInternals?.();
      if (e?.states && (this._internals = e, !n)) {
        n = !0;
        try {
          this._internals.states.add("test"), this._internals.states.delete("test");
        } catch {
          s = !0;
        }
      }
    }
    connectedCallback() {
      this.connect();
    }
    disconnectedCallback() {
      this.disconnect({ removeFromCache: !0 });
    }
    connect(e) {
      this.controller.connected || this.controller.connect(e);
    }
    disconnect(e) {
      this.controller.disconnect(e);
    }
    toggleEffect(e, t, r) {
      r !== null && (s && (e = `--${e}`), this._internals && !r ? t === "toggle" ? this._internals.states.has(e) ? this._internals.states.delete(e) : this._internals.states.add(e) : t === "add" ? this._internals.states.add(e) : t === "remove" ? this._internals.states.delete(e) : t === "clear" && this._internals.states.clear() : this.controller?.toggleEffect(e, t, r, !0));
    }
    getActiveEffects() {
      if (this._internals) {
        const e = Array.from(this._internals.states);
        return s ? e.map((t) => t.replace(/^--/g, "")) : e;
      }
      return this.controller?.getActiveEffects() || [];
    }
  };
}
function c() {
  if (!customElements.get("interact-element")) {
    const n = i();
    return customElements.define("interact-element", n), !0;
  }
  return !1;
}
a.defineInteractElement = c;
export {
  a as Interact,
  m as add,
  g as generate,
  _ as remove
};
//# sourceMappingURL=web.js.map
