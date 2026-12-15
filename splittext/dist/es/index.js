const K = "data-splittext-wrapper", U = "data-splittext-sr";
function v(n, e, t) {
  const i = t.aria ?? "auto", s = document.createElement("div");
  if (s.setAttribute(K, ""), i !== "none" && s.setAttribute("aria-hidden", "true"), s.append(...n.childNodes), i === "none")
    return n.appendChild(s), s;
  if (t.preserveText !== !1) {
    const o = document.createElement("span");
    o.className = "sr-only", o.setAttribute(U, ""), o.textContent = e, n.appendChild(o);
  } else
    n.setAttribute("aria-label", e);
  return n.appendChild(s), s;
}
function S(n) {
  if (typeof n == "function")
    return n;
  if (n != null && typeof n.segment == "function")
    return n.constructor;
  if (typeof Intl < "u" && typeof Intl.Segmenter == "function")
    return Intl.Segmenter;
  throw new Error(
    "[@wix/splittext] Intl.Segmenter is not available in this environment. Provide a polyfill via the `segmenter` option or install one that patches the global (e.g. `@formatjs/intl-segmenter`)."
  );
}
function b() {
  try {
    return Intl.DateTimeFormat().resolvedOptions().locale || "en";
  } catch {
    return "en";
  }
}
function O(n, e = {}) {
  const t = S(e.segmenter), i = new t(b(), { granularity: "grapheme" });
  return Array.from(i.segment(n), (s) => s.segment);
}
function P(n, e = {}) {
  const t = S(e.segmenter), i = new t(b(), { granularity: "word" });
  return Array.from(i.segment(n), (s) => ({
    segment: s.segment,
    isWordLike: !!s.isWordLike
  }));
}
function x(n) {
  return /^\s+$/.test(n);
}
function k(n) {
  const e = [];
  let t = "";
  for (const { segment: i } of n)
    if (i) {
      if (x(i)) {
        t ? (e.push(t + i), t = "") : e.length > 0 ? e[e.length - 1] += i : t += i;
        continue;
      }
      t += i;
    }
  return t && e.push(t), e;
}
function z(n, e = {}) {
  const t = S(e.segmenter), i = new t(b(), { granularity: "sentence" });
  return Array.from(i.segment(n), (s) => s.segment).filter((s) => s.trim());
}
function T(n, e, t) {
  const i = document.createTreeWalker(n, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, {
    acceptNode(r) {
      if (r.nodeType === Node.ELEMENT_NODE) {
        const o = r, l = o.tagName.toLowerCase();
        if (l === "script" || l === "style") return NodeFilter.FILTER_REJECT;
        if (t) {
          if (typeof t == "string") {
            if (o.matches(t)) return NodeFilter.FILTER_REJECT;
          } else if (t(r))
            return NodeFilter.FILTER_REJECT;
        }
        return NodeFilter.FILTER_SKIP;
      }
      return NodeFilter.FILTER_ACCEPT;
    }
  });
  let s = i.nextNode();
  for (; s; )
    s.nodeType === Node.TEXT_NODE && e(s), s = i.nextNode();
}
function L(n, e, t) {
  function i(s, r) {
    for (const o of Array.from(s.children)) {
      if (t) {
        if (typeof t == "string") {
          if (o.matches(t)) continue;
        } else if (t(o))
          continue;
      }
      r > e ? s.replaceChild(document.createTextNode(o.textContent ?? ""), o) : i(o, r + 1);
    }
  }
  i(n, 1);
}
function g(n) {
  return (n.textContent ?? "").trim();
}
function E(n, e) {
  if (!e) return g(n);
  const t = [];
  return T(
    n,
    (i) => {
      t.push(i.textContent ?? "");
    },
    e
  ), t.join("").trim();
}
function Q(n) {
  const e = n.textContent ?? "", t = e.trim().replace(/\s+/g, " ");
  if (!t) return [];
  n.textContent = t;
  const i = document.createRange();
  i.setStart(n, 0);
  const s = [];
  let r;
  for (let o = 0; o < t.length; o++) {
    i.setEnd(n, o + 1);
    const c = i.getClientRects().length - 1;
    s[c] ? r = s[c] : (r = { chars: [], node: n }, s.push(r)), r.chars.push(t.charAt(o));
  }
  return n.textContent = e, s;
}
function N(n, e = {}) {
  const t = [];
  return T(
    n,
    (i) => {
      const s = Q(i);
      for (const r of s) {
        const o = r.chars.join("").trim();
        o && t.push(o);
      }
    },
    e.ignore
  ), t;
}
const V = {
  chars: "split-c",
  words: "split-w",
  lines: "split-l",
  sentences: "split-s"
}, Z = {
  chars: "char",
  words: "word",
  lines: "line",
  sentences: "sentence"
};
function H(n, e) {
  return `--${Z[n]}-${e}`;
}
const ee = /* @__PURE__ */ new Set(["chars", "words", "lines", "sentences"]);
function te(n) {
  return Object.keys(n).some((e) => ee.has(e));
}
function y(n, e) {
  if (n != null)
    return typeof n == "object" && !Array.isArray(n) && te(n) ? n[e] : n;
}
function f(n, e, t, i) {
  const s = document.createElement("span");
  s.classList.add(V[e]);
  const r = y(i.wrapperClass, e);
  if (r) {
    const u = r.split(" ").filter(Boolean);
    u.length && s.classList.add(...u);
  }
  const o = y(
    i.wrapperStyle,
    e
  );
  o && Object.assign(s.style, o);
  const l = y(i.wrapperAttrs, e);
  if (l)
    for (const [u, d] of Object.entries(l))
      s.setAttribute(u, d);
  i.partIndexing !== !1 && s.style.setProperty(H(e, "index"), String(t));
  const c = typeof n == "string", h = i.contentAttribute ?? "both", a = e === "chars" || e === "words";
  return c ? (a && h !== "none" && s.setAttribute("data-content", n), (!a || h !== "attribute-only") && (s.textContent = n)) : s.appendChild(n), s;
}
function A(n, e, t) {
  if (t.partIndexing !== !1)
    for (const [i, s] of Object.entries(e))
      n.style.setProperty(H(i, "count"), String(s.length));
}
const R = `
.split-c, .split-w, .split-s {
  display: inline-block;
  white-space: pre;
}
.split-l {
  display: block;
}
[aria-hidden="true"][data-splittext-wrapper] {
  display: contents;
}
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: clip;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
`.trim();
function ne(n = document) {
  const e = "__splittext_styles__";
  if (!n[e]) {
    n[e] = !0;
    try {
      const t = new CSSStyleSheet();
      t.replaceSync(R), n.adoptedStyleSheets.push(t);
    } catch {
      const t = n.createElement("style");
      t.textContent = R, (n.head ?? n.documentElement)?.appendChild(t);
    }
  }
}
const j = [
  "lines",
  "sentences",
  "words",
  "chars"
];
function $() {
  return { lines: 0, sentences: 0, words: 0, chars: 0 };
}
function I(n) {
  const e = [...new Set(n)];
  return j.filter((t) => e.includes(t));
}
function q(n, e, t = 0) {
  return O(n, e).map((s, r) => f(s, "chars", r + t, e));
}
function G(n, e, t = 0) {
  const i = e.wordGlue ?? "adjacent", s = P(n, e), r = [], o = [];
  if (i === "adjacent")
    return k(s).forEach((h, a) => {
      const u = f(h, "words", a + t, e);
      r.push(u), o.push(u);
    }), { spans: r, nodes: o };
  let l = t;
  for (const c of s)
    if (c.segment)
      if (c.isWordLike || !x(c.segment)) {
        const h = f(c.segment, "words", l++, e);
        r.push(h), o.push(h);
      } else
        o.push(document.createTextNode(c.segment));
  return { spans: r, nodes: o };
}
function Y(n, e, t = 0) {
  return z(n, e).map(
    (s, r) => f(s, "sentences", r + t, e)
  );
}
function w(n, e) {
  for (const t of j) {
    const i = e[t];
    i?.length && (n[t] = (n[t] ?? []).concat(i));
  }
}
function M(n, e, t, i) {
  if (e.length === 1 && e[0] === "chars")
    return se(n, t, i);
  const s = n.textContent ?? "", r = C(s, e, t, i);
  return n.textContent = "", n.append(...r.nodes), r.spansByType;
}
function B(n, e, t, i) {
  const s = {};
  if (e === "chars") {
    const r = q(n, t, i.chars);
    return i.chars += r.length, s.chars = r, { nodes: r, spansByType: s };
  }
  if (e === "words") {
    const { spans: r, nodes: o } = G(n, t, i.words);
    return i.words += r.length, s.words = r, { nodes: o, spansByType: s };
  }
  if (e === "sentences") {
    const r = Y(n, t, i.sentences);
    return i.sentences += r.length, s.sentences = r, { nodes: r, spansByType: s };
  }
  return { nodes: [], spansByType: s };
}
function se(n, e, t) {
  const i = n.textContent ?? "", s = q(i, e, t.chars);
  return t.chars += s.length, n.textContent = "", n.append(...s), { chars: s };
}
function C(n, e, t, i) {
  const s = e.filter((h) => h !== "lines");
  if (s.length === 0)
    return { nodes: [], spansByType: {} };
  if (s.length === 1)
    return B(n, s[0], t, i);
  const r = s[0], o = s.slice(1), l = {}, c = [];
  if (r === "sentences") {
    const h = Y(n, t, i.sentences);
    i.sentences += h.length, l.sentences = h;
    for (const a of h)
      w(l, M(a, o, t, i));
    return c.push(...h), { nodes: c, spansByType: l };
  }
  if (r === "words") {
    const { spans: h, nodes: a } = G(n, t, i.words);
    i.words += h.length, l.words = h;
    for (const u of a) {
      if (u.nodeType === Node.TEXT_NODE) {
        c.push(u);
        continue;
      }
      const d = u;
      w(l, M(d, o, t, i)), c.push(d);
    }
    return { nodes: c, spansByType: l };
  }
  return B(n, r, t, i);
}
function ie(n, e, t) {
  const i = e.filter((l) => l !== "lines"), s = $(), r = {}, o = [];
  for (const l of n) {
    const c = f(l, "lines", s.lines, t);
    s.lines += 1, r.lines = (r.lines ?? []).concat(c);
    const h = C(l, i, t, s);
    c.textContent = "", c.append(...h.nodes), w(r, h.spansByType), o.push(c);
  }
  return { nodes: o, spansByType: r };
}
function W(n, e, t = 0) {
  return O(n, e).map((s, r) => f(s, "chars", r + t, e));
}
function D(n, e, t = 0) {
  const i = e.wordGlue ?? "adjacent", s = P(n, e), r = [], o = [];
  if (i === "adjacent")
    return k(s).forEach((h, a) => {
      const u = f(h, "words", a + t, e);
      r.push(u), o.push(u);
    }), { spans: r, nodes: o };
  let l = t;
  for (const c of s)
    if (c.segment)
      if (c.isWordLike || !x(c.segment)) {
        const h = f(c.segment, "words", l++, e);
        r.push(h), o.push(h);
      } else
        o.push(document.createTextNode(c.segment));
  return { spans: r, nodes: o };
}
function F(n, e, t = 0) {
  return z(n, e).map(
    (s, r) => f(s, "sentences", r + t, e)
  );
}
function re(n) {
  if (typeof n == "string") {
    const e = document.querySelector(n);
    if (!e) throw new Error(`[@wix/splittext] No element found for selector: "${n}"`);
    return e;
  }
  return n;
}
function oe(n) {
  const e = n.borderBoxSize;
  return e?.length ? e[0].inlineSize : n.contentRect.width;
}
function ce(n, e) {
  return n.length === e.length && n.every((t, i) => t === e[i]);
}
function le(n) {
  const e = n.nested;
  if (e === "preserve" || typeof e == "number")
    throw new Error(
      '[@wix/splittext] Multi-type splits require nested: "flatten" (preserve mode is not supported for nested composition in v1)'
    );
}
class he {
  element;
  originalHTML;
  _originalText;
  _splitText;
  _options;
  _cache = {};
  _preserveMap = {};
  _isSplit = !1;
  _domBuilt = !1;
  _builtTypes = [];
  _resizeObserver = null;
  _lastWidth = -1;
  constructor(e, t = {}) {
    this.element = e, this.originalHTML = e.innerHTML, ne(e.ownerDocument), this._init(t);
  }
  _init(e) {
    if (this._options = e, this._originalText = g(this.element), this._splitText = E(this.element, e.ignore), e.type) {
      const t = Array.isArray(e.type) ? e.type : [e.type];
      this._buildDom(t);
    }
    e.autoSplit && this._attachObservers();
  }
  get chars() {
    return this._buildDom(this._resolveLazyTypes("chars")), this._cache.chars ?? [];
  }
  get words() {
    return this._cache.words ? this._cache.words : (this._buildDom(this._resolveLazyTypes("words")), this._cache.words ?? []);
  }
  get lines() {
    return this._cache.lines ? this._cache.lines : (this._buildDom(this._resolveLazyTypes("lines")), this._cache.lines ?? []);
  }
  get sentences() {
    return this._cache.sentences ? this._cache.sentences : (this._buildDom(this._resolveLazyTypes("sentences")), this._cache.sentences ?? []);
  }
  get isSplit() {
    return this._isSplit;
  }
  revert() {
    this._detachObservers(), this._resetState();
  }
  _resetState() {
    this.element.innerHTML = this.originalHTML, this._cache = {}, this._preserveMap = {}, this._isSplit = !1, this._domBuilt = !1, this._builtTypes = [];
  }
  split(e) {
    return this.revert(), this._init({ ...this._options, ...e }), this;
  }
  _resolveLazyTypes(e) {
    return I([.../* @__PURE__ */ new Set([...this._builtTypes, e])]);
  }
  _buildDom(e) {
    const t = I(e);
    t.length !== 0 && (this._domBuilt && ce(this._builtTypes, t) || (this._isSplit && (this.element.innerHTML = this.originalHTML, this._cache = {}, this._preserveMap = {}, this._isSplit = !1), t.length === 1 ? this._buildDomSingle(t[0]) : (le(this._options), this._buildDomNested(t)), this._domBuilt = !0, this._builtTypes = t));
  }
  _buildDomSingle(e) {
    if (e === "lines") {
      this._buildDomSingleLines();
      return;
    }
    if (this._options.nested !== "flatten") {
      this._buildDomPreserve(e);
      return;
    }
    let t;
    if (e === "chars")
      this._cache.chars = W(this._splitText, this._options), t = this._cache.chars;
    else if (e === "words") {
      const { spans: i, nodes: s } = D(this._splitText, this._options);
      this._cache.words = i, t = s;
    } else
      this._cache.sentences = F(this._splitText, this._options), t = this._cache.sentences;
    this._mountFlattenNodes(t);
  }
  _buildDomSingleLines() {
    this._cache.lines = N(this.element, this._options).map(
      (e, t) => f(e, "lines", t, this._options)
    ), this._mountFlattenNodes(this._cache.lines);
  }
  _buildDomNested(e) {
    let t;
    if (e.includes("lines")) {
      this._isSplit && (this.element.innerHTML = this.originalHTML);
      const i = N(this.element, this._options);
      t = ie(i, e, this._options);
    } else {
      const i = $();
      t = C(this._splitText, e, this._options, i);
    }
    this._cache = { ...t.spansByType }, this._mountFlattenNodes(t.nodes);
  }
  _mountFlattenNodes(e) {
    if (!e.length) return;
    const t = this._applyBidi(e, this._splitText);
    this.element.innerHTML = "";
    const i = v(this.element, this._originalText, this._options);
    i.append(...t), A(i, this._cache, this._options), this._isSplit = !0, this._options.onSplit?.(this);
  }
  _buildDomPreserve(e) {
    const t = this._options.nested, i = this.element.ownerDocument.createElement("div");
    i.innerHTML = this.originalHTML, typeof t == "number" && L(i, t, this._options.ignore);
    const s = [], r = [];
    let o = 0, l = 0;
    T(
      i,
      (d) => {
        const _ = d.textContent ?? "";
        if (!g(d)) {
          l++;
          return;
        }
        let p, m;
        if (e === "chars")
          p = W(_, this._options, o), m = p;
        else if (e === "words") {
          const { spans: J, nodes: X } = D(_, this._options, o);
          p = J, m = X;
        } else
          p = F(_, this._options, o), m = p;
        p.length > 0 && (s.push({ nodeIndex: l, nodes: m, spans: p }), r.push(...p), o += p.length), l++;
      },
      this._options.ignore
    ), this._preserveMap[e] = s, e === "chars" ? this._cache.chars = r : e === "words" ? this._cache.words = r : this._cache.sentences = r, this.element.innerHTML = this.originalHTML, typeof t == "number" && L(this.element, t, this._options.ignore);
    const c = v(this.element, this._originalText, this._options), h = [];
    let a = 0, u = 0;
    T(
      c,
      (d) => {
        if (!g(d)) {
          u++;
          return;
        }
        a < s.length && s[a].nodeIndex === u && (h.push({ textNode: d, seg: s[a] }), a++), u++;
      },
      this._options.ignore
    );
    for (const { textNode: d, seg: _ } of h) {
      const p = d.parentNode;
      for (const m of _.nodes)
        p.insertBefore(m, d);
      p.removeChild(d);
    }
    if (this._options.bidiResolver) {
      const d = s.flatMap((p) => p.nodes), _ = this._applyBidi(d, this._splitText);
      c.innerHTML = "";
      for (const p of _)
        c.appendChild(p);
    }
    A(c, this._cache, this._options), this._isSplit = !0, this._options.onSplit?.(this);
  }
  _applyBidi(e, t) {
    const i = this._options.bidiResolver;
    if (!i) return e;
    const s = i(t), r = [];
    let o = 0;
    for (const l of s) {
      const c = document.createElement("span");
      c.setAttribute("dir", l.direction), c.classList.add(l.direction === "rtl" ? "split-rtl" : "split-ltr");
      let h = 0;
      for (; o < e.length && h < l.text.length; ) {
        const a = e[o];
        c.appendChild(a), h += (a.textContent ?? "").length, o++;
      }
      r.push(c);
    }
    if (o < e.length && r.length > 0) {
      const l = r[r.length - 1];
      for (; o < e.length; )
        l.appendChild(e[o++]);
    }
    return r;
  }
  _attachObservers() {
    typeof ResizeObserver < "u" && (this._resizeObserver = new ResizeObserver((e) => {
      const t = e.find((i) => i.target === this.element) ?? e[0];
      t && this._onResize(t);
    }), this._resizeObserver.observe(this.element)), typeof document < "u" && document.fonts && document.fonts.ready.then(() => this._resplit());
  }
  _detachObservers() {
    this._resizeObserver?.disconnect(), this._resizeObserver = null;
  }
  _onResize(e) {
    const t = oe(e);
    Math.abs(t - this._lastWidth) < 1 || this._resplit(t);
  }
  _resplit(e) {
    if (this._builtTypes.length === 0) {
      this._lastWidth = e ?? this.element.getBoundingClientRect().width;
      return;
    }
    const t = [...this._builtTypes];
    this._resetState(), this._originalText = g(this.element), this._splitText = E(this.element, this._options.ignore), this._buildDom(t), this._lastWidth = e ?? this.element.getBoundingClientRect().width;
  }
}
function ae(n, e = {}) {
  const t = re(n);
  return new he(t, e);
}
export {
  ae as splitText
};
//# sourceMappingURL=index.js.map
