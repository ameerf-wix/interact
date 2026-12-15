import { splitText as m } from "./index.js";
const y = ["chars", "words", "lines", "sentences"], l = { enum: y }, s = (e) => ({
  type: "object",
  additionalProperties: !1,
  properties: Object.fromEntries(y.map((n) => [n, e]))
}), c = {
  type: "object",
  additionalProperties: { anyOf: [{ type: "string" }, { type: "number" }] }
}, d = {
  type: "object",
  additionalProperties: { type: "string" }
}, i = (e) => ({
  description: `${e} Not JSON-serializable; not checked.`
}), h = {
  container: {
    type: "string",
    minLength: 1,
    description: "Selector, within the element carrying the field, of the element(s) to split."
  },
  hideUntilReady: {
    type: "boolean",
    description: "Hide the container until it is split (pair with `splitTextStyle` in generate())."
  },
  type: {
    anyOf: [l, { type: "array", minItems: 1, items: l }],
    description: "A split type, or an array of them for a nested split. An array of two or more types needs `nested` 'flatten' (or no `nested`)."
  },
  wrapperClass: {
    anyOf: [{ type: "string" }, s({ type: "string" })],
    description: "Class for every wrapper span, or a per-type object of classes."
  },
  wrapperStyle: {
    anyOf: [s(c), c],
    description: "Inline styles (property → string | number) for every wrapper span, or a per-type object of them."
  },
  wrapperAttrs: {
    anyOf: [s(d), d],
    description: "Attributes (name → string) for every wrapper span, or a per-type object of them."
  },
  contentAttribute: { enum: ["none", "both", "attribute-only"] },
  aria: { enum: ["auto", "none"] },
  preserveText: { type: "boolean" },
  autoSplit: { type: "boolean" },
  partIndexing: { type: "boolean" },
  wordGlue: { enum: ["adjacent", "none"] },
  nested: {
    anyOf: [{ enum: ["flatten", "preserve"] }, { type: "integer", minimum: 0 }],
    description: "'preserve' (default), 'flatten', or a depth of inline elements to keep. A multi-type split cannot use 'preserve' or a depth."
  },
  ignore: i("A CSS selector string, or a predicate (node) => boolean, of nodes to skip."),
  segmenter: i("An Intl.Segmenter instance or constructor."),
  bidiResolver: i("A function (text) => runs with explicit direction."),
  onSplit: i("A callback (result) => void run after every split.")
}, b = {
  $schema: "https://json-schema.org/draft/2020-12/schema",
  title: "$splitText",
  description: "Config of the `$splitText` Interact plugin (`@wix/splittext/plugin`).",
  type: "object",
  required: ["container"],
  additionalProperties: !1,
  properties: h
}, p = "data-splittext-ready", g = (e, { root: n }) => {
  const { container: o, hideUntilReady: f, ...u } = e, r = n.querySelectorAll(o);
  if (!r.length)
    return;
  const a = [];
  return r.forEach((t) => {
    a.push(m(t, u));
  }), f && r.forEach((t) => t.setAttribute(p, "")), () => {
    a.forEach((t) => t.revert()), r.forEach((t) => t.removeAttribute(p));
  };
}, S = Object.assign(g, { schema: b }), A = (e) => {
  const { container: n, hideUntilReady: o } = e;
  return o ? [
    {
      declarations: [{ name: "visibility", value: "hidden" }],
      selectorSuffix: ` ${n}:not([${p}])`
    }
  ] : [];
};
export {
  S as splitTextPlugin,
  b as splitTextPluginSchema,
  A as splitTextStyle
};
//# sourceMappingURL=plugin.js.map
