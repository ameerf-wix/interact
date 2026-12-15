import { z as t } from "zod";
const p = t.enum(["chars", "words", "lines", "sentences"]), m = t.object({
  chars: t.string().optional(),
  words: t.string().optional(),
  lines: t.string().optional(),
  sentences: t.string().optional()
}).strict(), a = t.record(t.string(), t.union([t.string(), t.number()])), g = t.object({
  chars: a.optional(),
  words: a.optional(),
  lines: a.optional(),
  sentences: a.optional()
}).strict(), c = t.record(t.string(), t.string()), y = t.object({
  chars: c.optional(),
  words: c.optional(),
  lines: c.optional(),
  sentences: c.optional()
}).strict(), S = t.custom(
  (e) => e == null ? !1 : typeof e == "function" ? !0 : typeof Intl < "u" && e instanceof Intl.Segmenter,
  { message: "segmenter must be an Intl.Segmenter instance or constructor" }
), b = t.custom(
  (e) => typeof e == "function",
  { message: "bidiResolver must be a function" }
), h = t.custom(
  (e) => typeof e == "function",
  { message: "onSplit must be a function" }
), I = t.custom((e) => typeof e == "function", {
  message: "ignore predicate must be a function"
}), j = t.array(p).min(1), P = t.custom().superRefine((e, n) => {
  if (typeof e == "string") {
    const s = p.safeParse(e);
    s.success || r(n, s.error.issues);
    return;
  }
  if (Array.isArray(e)) {
    const s = j.safeParse(e);
    s.success || r(n, s.error.issues);
    return;
  }
  n.addIssue({
    code: "custom",
    message: "type must be a split type or a non-empty array of split types"
  });
}), T = R(t.string(), m), w = l(g, a), O = l(y, c), A = t.custom().superRefine((e, n) => {
  if (typeof e == "string") {
    const s = t.string().min(1).safeParse(e);
    s.success || r(n, s.error.issues);
    return;
  }
  if (typeof e == "function") {
    const s = I.safeParse(e);
    s.success || r(n, s.error.issues);
    return;
  }
  n.addIssue({
    code: "custom",
    message: "ignore must be a non-empty CSS selector string or a predicate function"
  });
}), C = t.union([t.enum(["flatten", "preserve"]), t.number().int().nonnegative()]);
function r(e, n) {
  for (const s of n)
    e.addIssue({
      code: "custom",
      message: s.message,
      path: s.path
    });
}
function R(e, n) {
  return t.custom().superRefine((s, o) => {
    if (typeof s == "string") {
      const i = e.safeParse(s);
      i.success || r(o, i.error.issues);
      return;
    }
    if (s !== null && typeof s == "object" && !Array.isArray(s)) {
      const i = n.safeParse(s);
      i.success || r(o, i.error.issues);
      return;
    }
    o.addIssue({
      code: "custom",
      message: "Expected string or object"
    });
  });
}
function l(e, n) {
  return t.custom().superRefine((s, o) => {
    if (s === null || typeof s != "object" || Array.isArray(s)) {
      o.addIssue({
        code: "custom",
        message: "Expected object"
      });
      return;
    }
    if (e.safeParse(s).success)
      return;
    const u = n.safeParse(s);
    u.success || r(o, u.error.issues);
  });
}
function x(e) {
  return Array.isArray(e) && e.length >= 2;
}
const f = t.object({
  type: P.optional(),
  wrapperClass: T.optional(),
  wrapperStyle: w.optional(),
  wrapperAttrs: O.optional(),
  contentAttribute: t.enum(["none", "both", "attribute-only"]).optional(),
  aria: t.enum(["auto", "none"]).optional(),
  preserveText: t.boolean().optional(),
  segmenter: S.optional(),
  bidiResolver: b.optional(),
  autoSplit: t.boolean().optional(),
  onSplit: h.optional(),
  partIndexing: t.boolean().optional(),
  wordGlue: t.enum(["adjacent", "none"]).optional(),
  nested: C.optional(),
  ignore: A.optional()
}).strict().superRefine((e, n) => {
  if (!x(e.type))
    return;
  (e.nested ?? "preserve") !== "flatten" && n.addIssue({
    code: "custom",
    message: 'Multi-type splits require nested: "flatten" (preserve mode and numeric nested are not supported for nested composition)',
    path: ["nested"]
  });
}), k = f.safeExtend({
  container: t.string().min(1),
  hideUntilReady: t.boolean().optional()
});
function d(e) {
  return e.map((n) => ({
    path: n.path.filter(
      (s) => typeof s == "string" || typeof s == "number"
    ),
    message: n.message
  }));
}
function W(e) {
  const n = f.safeParse(e);
  return n.success ? { ok: !0, data: n.data } : { ok: !1, errors: d(n.error.issues) };
}
function $(e) {
  const n = k.safeParse(e);
  return n.success ? { ok: !0, data: n.data } : { ok: !1, errors: d(n.error.issues) };
}
function V(e) {
  const n = W(e);
  if (!n.ok) {
    const s = n.errors.map((o) => `${o.path.join(".") || "(root)"}: ${o.message}`).join("; ");
    throw new Error(`[@wix/interact-validate] Invalid SplitTextOptions — ${s}`);
  }
}
function M(e) {
  const n = $(e);
  if (!n.ok) {
    const s = n.errors.map((o) => `${o.path.join(".") || "(root)"}: ${o.message}`).join("; ");
    throw new Error(`[@wix/interact-validate] Invalid SplitTextPluginConfig — ${s}`);
  }
}
export {
  a as CssStyleRecord,
  f as SplitTextOptionsSchema,
  k as SplitTextPluginConfigSchema,
  p as SplitTypeSchema,
  y as WrapperAttrsConfigSchema,
  m as WrapperClassConfigSchema,
  g as WrapperStyleConfigSchema,
  V as assertValidSplitTextOptions,
  M as assertValidSplitTextPluginConfig,
  W as validateSplitTextOptions,
  $ as validateSplitTextPluginConfig
};
//# sourceMappingURL=splittext.js.map
