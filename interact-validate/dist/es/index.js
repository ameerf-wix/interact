import { z as s } from "zod";
import { Interact as me } from "@wix/interact";
class qe extends Error {
  errors;
  constructor(t) {
    super(`Interact config validation failed with ${t.length} issue(s).`), this.name = "InteractValidationError", this.errors = t;
  }
}
const Q = {
  UNUSED_EFFECT: "UNUSED_DEFINITION",
  UNUSED_SEQUENCE: "UNUSED_DEFINITION",
  UNUSED_CONDITION: "UNUSED_DEFINITION",
  DUPLICATE_KEYFRAME_NAME: "UNIQUE_DEFINITION_IDS",
  INVALID_MEDIA_QUERY: "VALID_MEDIA_QUERIES",
  // Rule-derived semantic checks (see packages/interact/rules/*.md).
  SAME_ELEMENT_RETRIGGER: "SAME_ELEMENT_RETRIGGER",
  HIT_AREA_SHIFT: "HIT_AREA_SHIFT",
  ANIMATION_END_SELF_REFERENCE: "ANIMATION_END_GRAPH",
  ANIMATION_END_CYCLE: "ANIMATION_END_GRAPH",
  LIST_ITEM_SELECTOR_WITHOUT_CONTAINER: "ELEMENT_SELECTION",
  REDUNDANT_SELECTOR_WITH_LIST_ITEM: "ELEMENT_SELECTION",
  EMPTY_STYLE_PROPERTIES: "STATE_EFFECT",
  STATE_REMOVE_WITHOUT_EFFECT_ID: "STATE_EFFECT",
  RECOMMENDED_FILL_BOTH: "RECOMMENDED_FILL",
  RECOMMENDED_FILL_BACKWARDS: "RECOMMENDED_FILL",
  POINTER_AXIS_IGNORED: "POINTER_AXIS",
  INVALID_CSS_PROPERTY_NAME: "CSS_PROPERTY_NAME",
  INVALID_INSET: "VIEW_INSET",
  FUNCTION_OFFSET_EASING: "OFFSET_EASING",
  NAMED_EFFECT_UNKNOWN_PARAM: "NAMED_EFFECT_PARAMS",
  NAMED_EFFECT_INVALID_PARAM: "NAMED_EFFECT_PARAMS",
  PLUGIN_INVALID_VALUE: "PLUGIN_VALUES",
  PLUGIN_UNKNOWN_PROPERTY: "PLUGIN_VALUES",
  PLUGIN_NOT_REGISTERED: "PLUGIN_VALUES",
  PLUGIN_SCHEMA_UNSUPPORTED: "PLUGIN_VALUES",
  REDUCED_MOTION_SELF_REFERENCE: "REDUCED_MOTION",
  REDUCED_MOTION_COLLAPSE_CANCELS: "REDUCED_MOTION",
  REDUCED_MOTION_ANIMATION_END_SOURCE_MISMATCH: "REDUCED_MOTION",
  REDUCED_MOTION_SHADOWED_EFFECT_ID: "REDUCED_MOTION"
};
function X(e, t = {}) {
  const { strict: n = !1, max: o, severityOverrides: i = {} } = t;
  let r = e.filter((a) => {
    const c = Q[a.code];
    return !c || i[c] !== "off";
  }).map((a) => {
    const c = Q[a.code];
    if (c) {
      const u = i[c];
      if (u && u !== "off")
        return { ...a, severity: u };
    }
    return a;
  });
  return n && (r = r.map((a) => ({ ...a, severity: "error" }))), r.sort((a, c) => {
    const u = Math.min(a.path.length, c.path.length);
    let f = 0;
    for (; f < u; ) {
      if (a.path[f] < c.path[f]) return -1;
      if (a.path[f] > c.path[f]) return 1;
      f++;
    }
    return a.path.length < c.path.length ? -1 : a.path.length > c.path.length ? 1 : 0;
  }), o !== void 0 && (r = r.slice(0, o)), {
    valid: r.every((a) => a.severity !== "error"),
    errors: r
  };
}
const pe = s.enum(["ignore", "cancel", "collapse"]), w = s.union([pe, s.string().min(1)]), Ye = s.record(s.string(), s.union([s.string(), s.number()])), We = s.object({
  value: s.number(),
  unit: s.enum(["px", "em", "rem", "vh", "vw", "vmin", "vmax", "percentage"])
}).strict(), z = s.object({
  name: s.enum(["entry", "exit", "contain", "cover", "entry-crossing", "exit-crossing"]).optional(),
  offset: We.optional()
}).strict();
function Ke(e) {
  const t = e.trim();
  if (!t) return !1;
  let n = 0;
  for (const o of t)
    if (o === "(") n++;
    else if (o === ")" && (n--, n < 0))
      return !1;
  return n !== 0 ? !1 : /^[A-Za-z0-9_\-:,()\s.%/<>=]+$/.test(t);
}
const Be = s.object({
  type: s.enum(["media", "container", "selector"]),
  predicate: s.string().min(1)
}).strict().superRefine((e, t) => {
  e.predicate && e.type === "media" && !Ke(e.predicate) && t.addIssue({
    code: "custom",
    message: "Invalid media query",
    path: ["predicate"],
    params: { domainCode: "INVALID_MEDIA_QUERY" }
  });
}), A = "$";
function ge(e) {
  return e.length > A.length && e.startsWith(A);
}
function m(e) {
  const t = new Set(Object.keys(e.shape)), n = s.check((o) => {
    for (const i of Object.keys(o.value))
      t.has(i) || ge(i) || o.issues.push({
        code: "custom",
        input: o.value,
        message: `Unrecognized key: "${i}". Plugin config must use a "${A}"-prefixed field (e.g. "${A}splitText").`,
        params: { domainCode: "SCHEMA_UNRECOGNIZED_KEYS" }
      });
  });
  return e.catchall(s.unknown()).check(n);
}
const Ie = s.enum(["add", "remove", "toggle", "clear"]), G = s.enum(["once", "repeat", "alternate", "state"]), he = s.number().nonnegative().or(s.literal(1 / 0)).optional(), P = s.union([s.number().int().positive(), s.literal(1 / 0)]).superRefine((e, t) => {
  e === 1 / 0 && t.addIssue({
    code: "custom",
    message: "iterations must not be Infinity for scroll/pointer-driven effects",
    params: { domainCode: "ITERATIONS_INFINITY_ON_SCRUB" }
  });
}).optional(), J = {
  duration: s.number().optional(),
  delay: s.number().optional(),
  easing: s.string().optional()
}, Z = { name: s.string().min(1), value: s.string() }, Qe = s.object({ type: s.string().min(1) }).catchall(s.unknown()), Xe = s.object({
  name: s.string().min(1),
  keyframes: s.array(Ye).min(1)
}).strict(), b = s.record(s.string(), s.array(s.number()).min(1)), ze = s.union([
  s.custom((e) => typeof e == "function"),
  b,
  s.object({ x: b.optional(), y: b.optional() }).strict()
]), D = (e) => Object.values(e).filter(Boolean).length === 1, _e = (e) => Object.values(e).filter(Boolean).length <= 1, x = "Effect source must define exactly one of namedEffect, keyframeEffect, or customEffect", Te = "Exactly one of transition or transitionProperties must be used", Ne = s.object({
  transition: s.object({
    ...J,
    styleProperties: s.array(s.object(Z))
  }).optional(),
  transitionProperties: s.array(s.object({ ...Z, ...J })).optional()
}).strict(), T = s.object({
  namedEffect: Qe.optional(),
  keyframeEffect: Xe.optional(),
  customEffect: ze.optional()
}).strict(), Bt = T.refine(D, {
  message: x
}), V = s.check((e) => {
  const { namedEffect: t, keyframeEffect: n, customEffect: o } = e.value;
  D({ namedEffect: t, keyframeEffect: n, customEffect: o }) || e.issues.push({
    code: "custom",
    message: x,
    input: e.value,
    params: { domainCode: "MULTIPLE_EFFECT_SOURCES" }
  });
}), H = s.check((e) => {
  const { namedEffect: t, keyframeEffect: n, customEffect: o } = e.value;
  _e({ namedEffect: t, keyframeEffect: n, customEffect: o }) || e.issues.push({
    code: "custom",
    message: x,
    input: e.value,
    params: { domainCode: "MULTIPLE_EFFECT_SOURCES" }
  });
}), Je = s.check((e) => {
  const { transition: t, transitionProperties: n } = e.value;
  D({ transition: t, transitionProperties: n }) || e.issues.push({
    code: "custom",
    message: Te,
    input: e.value,
    params: { domainCode: "MULTIPLE_TRANSITION_SOURCES" }
  });
}), Ze = s.check((e) => {
  const { transition: t, transitionProperties: n } = e.value;
  _e({ transition: t, transitionProperties: n }) || e.issues.push({
    code: "custom",
    message: Te,
    input: e.value,
    params: { domainCode: "MULTIPLE_TRANSITION_SOURCES" }
  });
}), q = {
  key: s.string().optional(),
  effectId: s.string().optional(),
  selector: s.string().optional(),
  listContainer: s.string().optional(),
  listItemSelector: s.string().optional(),
  conditions: s.array(s.string().min(1)).optional(),
  reducedMotionPolicy: w.optional(),
  sceneId: s.string().min(1).optional()
}, Y = m(
  Ne.extend({
    ...q,
    stateAction: Ie.optional()
  })
).check(Je), Se = m(
  Ne.extend({
    ...q,
    effectId: s.string().min(1),
    stateAction: Ie.optional()
  })
).check(Ze), N = {
  ...q,
  easing: s.string().optional(),
  alternate: s.boolean().optional(),
  reversed: s.boolean().optional(),
  fill: s.enum(["none", "forwards", "backwards", "both"]).optional(),
  composite: s.enum(["replace", "add", "accumulate"]).optional()
}, ye = {
  rangeStart: z.optional(),
  rangeEnd: z.optional()
}, Ae = {
  centeredToTarget: s.boolean().optional(),
  transitionDuration: s.number().int().nonnegative().optional(),
  transitionEasing: s.enum(["linear", "hardBackOut", "easeOut", "elastic", "bounce"]).optional()
}, S = m(
  T.extend({
    ...N,
    iterations: he,
    duration: s.number().nonnegative(),
    delay: s.number().nonnegative().optional(),
    triggerType: G.optional()
  })
).check(V), C = m(
  T.extend({
    ...N,
    iterations: he,
    effectId: s.string().min(1),
    duration: s.number().nonnegative().optional(),
    delay: s.number().nonnegative().optional(),
    triggerType: G.optional()
  })
).check(H), Ce = m(
  T.extend({
    ...N,
    iterations: P,
    ...ye
  })
).check(V), Oe = m(
  T.extend({
    ...N,
    iterations: P,
    effectId: s.string().min(1),
    ...ye
  })
).check(H), Re = m(
  T.extend({
    ...N,
    iterations: P,
    ...Ae
  })
).check(V), Me = m(
  T.extend({
    ...N,
    iterations: P,
    effectId: s.string().min(1),
    ...Ae
  })
).check(H), et = s.union([Ce, Re]), tt = s.union([Oe, Me]), nt = s.union([S, et, Y]), Qt = s.union([C, tt, Se]), Pe = {
  delay: s.number().int().nonnegative().optional(),
  offset: s.number().int().nonnegative().optional(),
  offsetEasing: s.union([s.string(), s.custom((e) => typeof e == "function")]).optional(),
  triggerType: G.optional(),
  sequenceId: s.string().optional(),
  conditions: s.array(s.string().min(1)).optional(),
  reducedMotionPolicy: w.optional()
}, v = s.object({
  ...Pe,
  effects: s.array(s.union([S, C])).min(1)
}).strict(), W = s.object({
  ...Pe,
  sequenceId: s.string().min(1)
}).strict();
function F(e, t) {
  const { onInteraction: n, onEffect: o, onSequence: i } = t;
  Object.entries(e.effects ?? {}).forEach(([r, a]) => {
    o(["effects", r], a, !0, void 0);
  }), Object.entries(e.sequences ?? {}).forEach(([r, a]) => {
    i(["sequences", r], a, !0, void 0), a.effects?.forEach((c, u) => {
      o(["sequences", r, "effects", u], c, !1, void 0, a);
    });
  }), e.interactions.forEach((r, a) => {
    n?.(["interactions", a], r), r.effects?.forEach((c, u) => {
      o(["interactions", a, "effects", u], c, !1, r);
    }), r.sequences?.forEach((c, u) => {
      const f = ["interactions", a, "sequences", u];
      i(f, c, !1, r), c.effects?.forEach((d, E) => {
        o([...f, "effects", E], d, !1, r, c);
      });
    });
  });
}
function ot(e, t) {
  return typeof t.offsetEasing != "function" ? [] : [
    {
      code: "custom",
      params: { domainCode: "FUNCTION_OFFSET_EASING" },
      path: [...e, "offsetEasing"],
      message: "A function `offsetEasing` cannot be expressed in CSS, so `generate()` omits this sequence from the generated CSS (an entrance sequence loses FOUC prevention). Use a named easing, `cubic-bezier(...)`, or `linear(...)`."
    }
  ];
}
const st = /^(auto|[+-]?(?:\d+\.?\d*|\.\d+)(?:%|[a-z]{1,5})?)$/i, it = /^[a-z][a-zA-Z0-9]*$/, rt = /^-?[a-z][a-z0-9]*(-[a-z0-9]+)*$/;
function ee(e) {
  return e.startsWith("--") || it.test(e) || rt.test(e);
}
function te(e, t) {
  return {
    code: "custom",
    params: { domainCode: "INVALID_CSS_PROPERTY_NAME" },
    path: e,
    message: `CSS property '${t}' is neither camelCase (\`backgroundColor\`) nor kebab-case (\`background-color\`); both forms are accepted, this one is not.`
  };
}
function at(e, t) {
  const n = [], o = t.keyframeEffect?.keyframes;
  return Array.isArray(o) && o.forEach((r, a) => {
    !r || typeof r != "object" || Object.keys(r).forEach((c) => {
      ee(c) || n.push(te([...e, "keyframeEffect", "keyframes", a, c], c));
    });
  }), [
    [[...e, "transition", "styleProperties"], t.transition?.styleProperties],
    [[...e, "transitionProperties"], t.transitionProperties]
  ].forEach(([r, a]) => {
    Array.isArray(a) && a.forEach((c, u) => {
      const f = c?.name;
      typeof f != "string" || ee(f) || n.push(te([...r, u, "name"], f));
    });
  }), n;
}
function ct(e, t) {
  const n = t.params?.inset;
  if (typeof n != "string") return [];
  const o = n.trim().split(/\s+/).filter(Boolean);
  return o.length >= 1 && o.length <= 4 && o.every((r) => st.test(r)) ? [] : [
    {
      code: "custom",
      params: { domainCode: "INVALID_INSET" },
      path: [...e, "params", "inset"],
      message: `\`inset\` should be 1–4 whitespace-separated CSS lengths/percentages (like view-timeline-inset); got ${JSON.stringify(n)}.`
    }
  ];
}
const De = ["repeat", "alternate", "state"], ve = ["viewProgress", "pointerMove"], ft = ["hover", "click", "interest", "activate"], ut = /(translate|scale|matrix)/;
function be(e, t) {
  if (t.key !== void 0 && t.key !== e.key) return !1;
  const n = ["selector", "listContainer", "listItemSelector"];
  for (const o of n)
    if ((t[o] || e[o]) && t[o] !== e[o]) return !1;
  return !0;
}
function ne(e, t, n) {
  return !n || n.trigger !== "viewEnter" ? [] : !t.triggerType || !De.includes(t.triggerType) ? [] : (t.effects || [t]).some((i) => be(n, i)) ? [
    {
      code: "custom",
      params: { domainCode: "SAME_ELEMENT_RETRIGGER" },
      path: [...e, "triggerType"],
      message: `viewEnter with triggerType '${t.triggerType}' must use a separate source/target element; same-element observation causes re-trigger loops. Use a different \`key\`/\`selector\` or \`triggerType: 'once'\`.`
    }
  ] : [];
}
function dt(e, t, n) {
  if (!n) return [];
  const o = ft.includes(n.trigger ?? ""), i = n.trigger === "pointerMove";
  if (!o && !i) return [];
  if (i && n.params?.hitArea !== "self") return [];
  if (!be(n, t)) return [];
  const r = t.keyframeEffect?.keyframes;
  return Array.isArray(r) ? r.some(
    (c) => typeof c?.transform == "string" && ut.test(c.transform)
  ) ? [
    {
      code: "custom",
      params: { domainCode: "HIT_AREA_SHIFT" },
      path: [...e],
      message: `${n.trigger} effect changes size/position (transform) on the same element used as the source; the shifting hit area causes jittery re-entry. Target a child via \`selector\` or set a different \`key\`.`
    }
  ] : [] : [];
}
function oe(e, t) {
  return t.listItemSelector !== void 0 && t.listContainer === void 0 ? [
    {
      code: "custom",
      params: { domainCode: "LIST_ITEM_SELECTOR_WITHOUT_CONTAINER" },
      path: [...e, "listItemSelector"],
      message: "`listItemSelector` is ignored without `listContainer`; add a `listContainer` or remove `listItemSelector`."
    }
  ] : [];
}
function se(e, t) {
  return t.listContainer !== void 0 && t.listItemSelector !== void 0 && t.selector !== void 0 ? [
    {
      code: "custom",
      params: { domainCode: "REDUNDANT_SELECTOR_WITH_LIST_ITEM" },
      path: [...e, "selector"],
      message: "`selector` is ignored when both `listContainer` and `listItemSelector` are present (element resolution uses the list path)."
    }
  ] : [];
}
function Et(e, t, n) {
  if (!n || n.trigger !== "pointerMove" || n.params?.axis === void 0) return [];
  const { customEffect: o } = t, i = typeof o == "object" && o !== null && Object.values(o).every(Array.isArray);
  return t.namedEffect !== void 0 || o !== void 0 && !i ? [
    {
      code: "custom",
      params: { domainCode: "POINTER_AXIS_IGNORED" },
      path: [...e],
      message: "pointerMove `params.axis` is ignored for `namedEffect`, function `customEffect` and axis-grouped `customEffect` values (both axes are available); it only applies to `keyframeEffect` and flat `customEffect` values."
    }
  ] : [];
}
function lt(e, t) {
  const n = [];
  return Array.isArray(t.transition?.styleProperties) && t.transition.styleProperties.length === 0 && n.push({
    code: "custom",
    params: { domainCode: "EMPTY_STYLE_PROPERTIES" },
    path: [...e, "transition", "styleProperties"],
    message: "`transition.styleProperties` is empty; this state effect toggles nothing."
  }), Array.isArray(t.transitionProperties) && t.transitionProperties.length === 0 && n.push({
    code: "custom",
    params: { domainCode: "EMPTY_STYLE_PROPERTIES" },
    path: [...e, "transitionProperties"],
    message: "`transitionProperties` is empty; this state effect toggles nothing."
  }), n;
}
function mt(e, t) {
  return t.stateAction === "remove" && t.effectId === void 0 ? [
    {
      code: "custom",
      params: { domainCode: "STATE_REMOVE_WITHOUT_EFFECT_ID" },
      path: [...e, "stateAction"],
      message: "stateAction 'remove' has no `effectId` to pair with a matching 'add'; the removal has nothing to target."
    }
  ] : [];
}
function pt(e) {
  return !!(e.namedEffect || e.keyframeEffect);
}
function gt(e, t, n) {
  if (t.fill === "both") return [];
  const o = !!n?.trigger && ve.includes(n.trigger), i = t.triggerType !== void 0 && De.includes(t.triggerType);
  if (o || i) {
    const a = o ? `${n?.trigger} (scrubbed) effects` : `triggerType '${t.triggerType}' effects`;
    return [
      {
        code: "custom",
        params: { domainCode: "RECOMMENDED_FILL_BOTH" },
        path: [...e, "fill"],
        message: `Include \`fill: 'both'\` for ${a} so the effect stays applied and is not garbage-collected.`,
        severity: "info"
      }
    ];
  }
  return !n || n.trigger !== "viewEnter" ? [] : (t.triggerType ?? "once") !== "once" ? [] : pt(t) ? t.fill === "backwards" || t.fill === "both" ? [] : [
    {
      code: "custom",
      params: { domainCode: "RECOMMENDED_FILL_BACKWARDS" },
      path: [...e, "fill"],
      message: "Include `fill: 'backwards'` (or `'both'` when the final keyframe must persist) so the starting keyframe applies before the animation starts on a target without FOUC hiding rules.",
      severity: "info"
    }
  ] : [];
}
function It(e) {
  const t = e.interactions ?? [], n = /* @__PURE__ */ new Map();
  t.forEach((l, g) => {
    l.effects?.forEach((h) => {
      if (h.effectId) {
        const _ = n.get(h.effectId) ?? [];
        _.push(g), n.set(h.effectId, _);
      }
    });
  });
  const o = [], i = /* @__PURE__ */ new Map();
  t.forEach((l, g) => {
    if (l.trigger !== "animationEnd") return;
    const h = l.params?.effectId;
    if (!h) return;
    const _ = n.get(h) ?? [];
    _.includes(g) && o.push(g), i.set(
      g,
      _.filter((R) => R !== g)
    );
  });
  const r = [], a = 0, c = 1, u = 2, f = /* @__PURE__ */ new Map(), d = [], E = /* @__PURE__ */ new Set(), I = (l) => {
    f.set(l, c), d.push(l);
    for (const g of i.get(l) ?? []) {
      const h = f.get(g) ?? a;
      if (h === c) {
        const _ = d.indexOf(g);
        if (_ !== -1) {
          const R = d.slice(_), B = [...R].sort((Ve, He) => Ve - He).join(",");
          E.has(B) || (E.add(B), r.push(R));
        }
      } else h === a && i.has(g) && I(g);
    }
    d.pop(), f.set(l, u);
  };
  for (const l of i.keys())
    (f.get(l) ?? a) === a && I(l);
  return { selfRefs: o, cycles: r };
}
function ht(e) {
  const { cycles: t, selfRefs: n } = It(e), o = [];
  return t.forEach((i) => {
    i.forEach((r) => {
      o.push({
        code: "custom",
        params: { domainCode: "ANIMATION_END_CYCLE" },
        path: ["interactions", r, "params", "effectId"],
        message: `animationEnd dependency cycle detected (interactions ${i.join(" → ")} → ${i[0]}); these effects wait on each other and can never start.`
      });
    });
  }), n.forEach((i) => {
    o.push({
      code: "custom",
      params: { domainCode: "ANIMATION_END_SELF_REFERENCE" },
      path: ["interactions", i, "params", "effectId"],
      message: `animationEnd interaction waits for effect "${e.interactions[i]?.params?.effectId}" which it also produces; it can never start. Wait on an effect produced by a different interaction.`
    });
  }), o;
}
const p = (e, t, n, o) => ({ code: "custom", path: e, message: n, params: { domainCode: t }, severity: o }), ie = /^-?\d*\.?\d+(px|%|em|rem|vw|vh|vmin|vmax|ch|ex|cm|mm|in|pt|pc)?$/i, _t = /^-?\d*\.?\d+(deg|rad|grad|turn)?$/i, Tt = /^calc\(.+\)$/i, re = ["top", "right", "bottom", "left"], y = (e) => typeof e == "number" && Number.isFinite(e), U = (e, t) => typeof e == "string" && (t.test(e.trim()) || Tt.test(e.trim())), ae = (e) => typeof e == "object" && e !== null && typeof e.unit == "string", Nt = {
  number: {
    isValid: (e, { min: t = -1 / 0, max: n = 1 / 0, int: o }) => y(e) && (!o || Number.isInteger(e)) && e >= t && e <= n,
    expected: ({ min: e, max: t, int: n }) => `${n ? "an integer" : "a number"}${e !== void 0 ? ` >= ${e}` : ""}${t !== void 0 ? ` <= ${t}` : ""}`
  },
  bool: {
    isValid: (e) => typeof e == "boolean",
    expected: () => "a boolean"
  },
  enum: {
    isValid: (e, { values: t = [] }) => t.includes(e),
    expected: ({ values: e = [] }) => `one of ${e.map((t) => JSON.stringify(t)).join(" | ")}`
  },
  length: {
    isValid: (e) => y(e) || U(e, ie) || ae(e) && (y(e.value) || U(e.value, ie)),
    expected: () => "a length (number, '<number><unit>', calc() or { value, unit })"
  },
  lengthObject: {
    isValid: (e) => ae(e) && y(e.value),
    expected: () => "a length object ({ value: number, unit })"
  },
  angle: {
    isValid: (e) => y(e) || U(e, _t) || typeof e == "string" && re.includes(e.trim()),
    expected: () => `an angle (number, '<number>deg', calc() or ${re.map((e) => `'${e}'`).join(" | ")})`
  }
};
function St(e, t) {
  const { type: n, ...o } = t.namedEffect ?? {}, r = (typeof n == "string" ? me.getRegisteredEffect?.(n, !1) : null)?.schema;
  return r ? Object.entries(o).flatMap(([a, c]) => {
    const u = [...e, "namedEffect", a], f = r[a];
    if (!f)
      return [
        p(
          u,
          "NAMED_EFFECT_UNKNOWN_PARAM",
          `'${a}' is not a parameter of ${n} (expected one of ${Object.keys(r).join(", ")}).`,
          "warning"
        )
      ];
    const d = Nt[f.type];
    return c === void 0 || !d || d.isValid(c, f) ? [] : [
      p(
        u,
        "NAMED_EFFECT_INVALID_PARAM",
        `${n} \`${a}\` must be ${d.expected(f)}; got ${JSON.stringify(c)}.`,
        "error"
      )
    ];
  }) : [];
}
const ce = 80, fe = /* @__PURE__ */ new WeakMap();
function yt(e) {
  let t = fe.get(e);
  if (!t) {
    try {
      t = s.fromJSONSchema(e);
    } catch (n) {
      t = n instanceof Error ? n : new Error(String(n));
    }
    fe.set(e, t);
  }
  return t;
}
const At = (e) => e.every(
  ({ code: t, path: n }) => n.length === 0 && (t === "invalid_type" || t === "invalid_value")
);
function Ue(e, t = []) {
  return e.flatMap((n) => {
    const o = [...t, ...n.path];
    if (n.code !== "invalid_union" || !n.errors.length)
      return [{ ...n, path: o }];
    const i = n.errors.map((a) => ({
      mismatch: Number(At(a)),
      issues: Ue(a, o)
    })), r = (a, c) => c.mismatch < a.mismatch || c.mismatch === a.mismatch && c.issues.length < a.issues.length ? c : a;
    return i.reduce(r).issues;
  });
}
function ue(e, t) {
  const n = (i) => [
    i,
    ...["allOf", "anyOf", "oneOf"].flatMap(
      (r) => Array.isArray(i[r]) ? i[r].flatMap(n) : []
    )
  ];
  let o = n(e);
  for (const i of t)
    if (o = o.flatMap((r) => typeof i == "number" ? [r.items] : [r.properties?.[i]]).filter((r) => typeof r == "object" && r !== null).flatMap(n), !o.length) break;
  return o;
}
const Ct = (e) => e.map(({ description: t }) => t).find((t) => typeof t == "string"), Ot = (e) => [
  ...new Set(e.flatMap(({ properties: t }) => Object.keys(t ?? {})))
];
function Rt(e, t) {
  return t.reduce(
    (n, o) => n !== null && typeof n == "object" ? n[o] : void 0,
    e
  );
}
function Mt(e) {
  const t = typeof e == "function" ? "a function" : JSON.stringify(e);
  return t === void 0 ? String(e) : t.length > ce ? `${t.slice(0, ce)}…` : t;
}
const L = (e, t) => t.reduce(
  (n, o) => typeof o == "number" ? `${n}[${o}]` : `${n}.${String(o)}`,
  e
), Pt = (e, t) => t ? { ...e, hint: t } : e;
function Dt(e, t, n, o, i) {
  const r = i.path, a = [...e, ...r];
  if (i.code === "unrecognized_keys") {
    const d = ue(n, r), E = Ot(d);
    return i.keys.map(
      (I) => p(
        [...a, I],
        "PLUGIN_UNKNOWN_PROPERTY",
        `'${I}' is not a property of \`${L(t, r)}\`` + (E.length ? ` (expected one of ${E.join(", ")}).` : "."),
        "warning"
      )
    );
  }
  const c = Rt(o, r), u = c === void 0 && i.code === "invalid_type" ? `\`${L(t, r)}\` is required (expected ${i.expected}).` : `\`${L(t, r)}\`: ${i.message}; got ${Mt(c)}.`, f = r.length ? Ct(ue(n, r)) : void 0;
  return [Pt(p(a, "PLUGIN_INVALID_VALUE", u, "error"), f)];
}
function de(e, t) {
  const n = me;
  return n.getPluginSchema ? Object.entries(t).flatMap(([o, i]) => {
    if (!ge(o)) return [];
    const r = o.slice(A.length), a = [...e, o];
    if (!n.getPlugin?.(r))
      return [
        p(
          a,
          "PLUGIN_NOT_REGISTERED",
          `No plugin is registered as '${r}', so \`${o}\` is not checked. Register it with Interact.use('${r}', plugin) before validating.`,
          "info"
        )
      ];
    const c = n.getPluginSchema(r);
    if (!c) return [];
    const u = yt(c);
    if (u instanceof Error)
      return [
        p(
          a,
          "PLUGIN_SCHEMA_UNSUPPORTED",
          `The schema of plugin '${r}' cannot be used, so \`${o}\` is not checked: ${u.message}.`,
          "warning"
        )
      ];
    const f = u.safeParse(i);
    if (f.success) return [];
    const d = /* @__PURE__ */ new Set();
    return Ue(f.error.issues).flatMap((E) => Dt(a, o, c, i, E)).filter(({ path: E, message: I }) => {
      const l = `${E.join(".")}\0${I}`;
      return !d.has(l) && !!d.add(l);
    });
  }) : [];
}
const M = new Set(pe.options), Ee = /* @__PURE__ */ new WeakMap();
function vt(e) {
  let t = Ee.get(e);
  return t || (t = Y.safeParse(e).success ? "state" : S.safeParse(e).success ? "time" : "scrub", Ee.set(e, t)), t;
}
function bt(e, t) {
  return e.transition || e.transitionProperties ? "state" : t && ve.includes(t) ? "scrub" : "time";
}
function $(e, t, n, o) {
  const i = t.effectId ? e.effects?.[t.effectId] : void 0, r = { ...i, ...t };
  return {
    effect: r,
    explicit: t.reducedMotionPolicy ?? i?.reducedMotionPolicy,
    inherited: n && (o?.reducedMotionPolicy ?? n.reducedMotionPolicy),
    kind: bt(r, n?.trigger)
  };
}
function Le(e, t) {
  return t && !M.has(t) ? e.effects?.[t] : void 0;
}
function ke(e, { effect: t, kind: n }, o) {
  const i = Le(e, o);
  return !!i && o !== t.effectId && vt(i) !== n;
}
function j(e, t, n, o) {
  return !n || M.has(n) || e.effects?.[n] ? [] : [
    p(
      [...t, "reducedMotionPolicy"],
      "REDUCED_MOTION_EFFECT_NOT_FOUND",
      `reducedMotionPolicy effect "${n}" not found${o ? "" : ', so the effects inheriting it fall back to "collapse"'}`,
      o ? "error" : "warning"
    )
  ];
}
function Fe(e, t, n, o) {
  return p(
    e,
    "REDUCED_MOTION_INCOMPATIBLE_EFFECT",
    `reducedMotionPolicy effect "${t}" can't replace a ${n.kind} effect, so it falls back to "collapse"`,
    o
  );
}
function Ut(e, t, n, o, i, r) {
  const a = j(e, t, n.reducedMotionPolicy, !0);
  if (o) return a;
  const c = $(e, n, i, r);
  return c.explicit && ke(e, c, c.explicit) && a.push(Fe(t, c.explicit, c, "error")), a;
}
function Lt(e) {
  const t = new Set(
    e.interactions.flatMap(
      ({ trigger: o, params: i }) => o === "animationEnd" && i?.effectId ? [i.effectId] : []
    )
  ), n = (o, i) => {
    const { effect: r, explicit: a, inherited: c, kind: u } = i, f = a ?? c ?? "collapse", d = [];
    if (r.effectId && t.has(r.effectId)) {
      const I = e.effects?.[r.effectId]?.reducedMotionPolicy ?? "collapse";
      f !== I && d.push(
        p(
          o,
          "REDUCED_MOTION_ANIMATION_END_SOURCE_MISMATCH",
          `Effect "${r.effectId}" triggers animationEnd interactions, which resolve its reducedMotionPolicy from its definition only - set it there instead`,
          "warning"
        )
      );
    }
    if (!a && !c) return d;
    let E = f === "collapse";
    return M.has(f) || (f === r.effectId ? d.push(
      p(
        o,
        "REDUCED_MOTION_SELF_REFERENCE",
        `reducedMotionPolicy replaces effect "${f}" with itself, which is the same as "ignore"`,
        "warning"
      )
    ) : Le(e, f) ? ke(e, i, f) && (E = !0, a || d.push(Fe(o, f, i, "warning"))) : E = !0), E && (u === "scrub" || r.iterations === 0 || r.iterations === 1 / 0) && d.push(
      p(
        o,
        "REDUCED_MOTION_COLLAPSE_CANCELS",
        `A ${u === "scrub" ? "scroll or pointer driven" : "looping"} effect has no end state to collapse to, so reduced motion cancels it`,
        "info"
      )
    ), d;
  };
  return {
    onInteraction: (o, i) => j(e, o, i.reducedMotionPolicy, !1),
    onEffect: (o, i, r, a, c) => {
      if (r) {
        const f = o[1];
        return M.has(f) ? [
          p(
            o,
            "REDUCED_MOTION_SHADOWED_EFFECT_ID",
            `Effect "${f}" can't be used as a reducedMotionPolicy replacement since "${f}" is a policy mode`,
            "warning"
          )
        ] : [];
      }
      const u = $(e, i, a, c);
      return a || u.explicit ? n(o, u) : [];
    },
    onSequence: (o, i, r, a) => {
      const c = j(e, o, i.reducedMotionPolicy, !1), u = !r && !i.effects && i.sequenceId ? e.sequences?.[i.sequenceId] : void 0;
      return u?.effects?.forEach((f) => {
        const d = $(e, f, a, { ...u, ...i });
        d.explicit || c.push(...n(o, d));
      }), c;
    }
  };
}
function kt(e) {
  const t = Lt(e), n = [];
  return F(e, {
    onInteraction: (o, i) => {
      n.push(...oe(o, i)), n.push(...se(o, i)), n.push(...ct(o, i)), n.push(...de(o, i)), n.push(...t.onInteraction(o, i));
    },
    // checks that only look at depth>1 properties in effects/sequences do not need resolving
    onEffect: (o, i, r, a, c) => {
      const { effectId: u } = i, f = !r && u ? { ...(e.effects ?? {})[u] ?? {}, ...i } : i;
      n.push(...ne(o, f, a)), n.push(...dt(o, f, a)), n.push(...oe(o, f)), n.push(...se(o, f)), n.push(...lt(o, i)), n.push(...mt(o, i)), n.push(...gt(o, f, a)), n.push(...Et(o, f, a)), n.push(...at(o, i)), n.push(...St(o, i)), n.push(...de(o, i)), n.push(...t.onEffect(o, i, r, a, c));
    },
    onSequence: (o, i, r, a) => {
      const { sequenceId: c } = i, u = !r && c ? { ...(e.sequences ?? {})[c] ?? {}, ...i } : i;
      n.push(...ne(o, u, a)), n.push(...ot(o, i)), n.push(...t.onSequence(o, i, r, a));
    }
  }), n.push(...ht(e)), n;
}
const Xt = s.enum([
  "hover",
  "click",
  "interest",
  "activate",
  "viewEnter",
  "viewProgress",
  "pointerMove",
  "animationEnd"
]), $e = s.object({
  threshold: s.number().min(0).max(1).optional(),
  inset: s.string().optional(),
  useSafeViewEnter: s.boolean().optional()
}).strict(), je = s.object({
  hitArea: s.enum(["root", "self"]).optional(),
  axis: s.enum(["x", "y"]).optional()
}).strict(), we = s.object({
  effectId: s.string().min(1)
}).strict(), zt = s.union([$e, je, we]), O = {
  key: s.string().min(1),
  selector: s.string().optional(),
  listContainer: s.string().optional(),
  listItemSelector: s.string().optional(),
  conditions: s.array(s.string().min(1)).optional(),
  reducedMotionPolicy: w.optional()
}, K = (e) => (e.effects?.length ?? 0) > 0 || (e.sequences?.length ?? 0) > 0, Ft = m(
  s.object({
    ...O,
    trigger: s.literal("animationEnd"),
    params: we,
    effects: s.array(s.union([S, C])).optional(),
    sequences: s.array(s.union([v, W])).optional()
  })
).superRefine((e, t) => {
  K(e) || t.addIssue({
    code: "custom",
    message: "Interaction must have at least one effect or sequence",
    params: { domainCode: "INTERACTION_EMPTY" }
  });
}), $t = m(
  s.object({
    ...O,
    trigger: s.literal("viewEnter"),
    params: $e.optional(),
    effects: s.array(s.union([S, C])).optional(),
    sequences: s.array(s.union([v, W])).optional()
  })
).superRefine((e, t) => {
  K(e) || t.addIssue({
    code: "custom",
    message: "Interaction must have at least one effect or sequence",
    params: { domainCode: "INTERACTION_EMPTY" }
  });
}), Ge = m(
  s.object({
    ...O,
    trigger: s.literal("viewProgress"),
    effects: s.array(s.union([Ce, Oe])).min(1)
  })
), xe = m(
  s.object({
    ...O,
    trigger: s.literal("pointerMove"),
    params: je.optional(),
    effects: s.array(s.union([Re, Me])).min(1)
  })
);
s.discriminatedUnion("trigger", [
  Ge,
  xe
]);
const jt = m(
  s.object({
    ...O,
    trigger: s.enum(["hover", "click", "activate", "interest"]),
    effects: s.array(s.union([S, C, Y, Se])).optional(),
    sequences: s.array(s.union([v, W])).optional()
  })
).superRefine((e, t) => {
  K(e) || t.addIssue({
    code: "custom",
    message: "Interaction must have at least one effect or sequence",
    params: { domainCode: "INTERACTION_EMPTY" }
  });
}), wt = s.discriminatedUnion("trigger", [
  Ft,
  $t,
  Ge,
  xe,
  jt
]);
function le(e, t, n) {
  const { transition: o, transitionProperties: i, namedEffect: r, keyframeEffect: a, customEffect: c } = n;
  D({ transition: o, transitionProperties: i, namedEffect: r, keyframeEffect: a, customEffect: c }) || e.addIssue({
    code: "custom",
    path: t,
    message: "Effect source must define exactly one of transition, transitionProperties, namedEffect, keyframeEffect, or customEffect",
    params: { domainCode: "MULTIPLE_EFFECT_SOURCES" }
  });
}
function Gt(e, t, n, o) {
  const { effectId: i } = n;
  i ? o[i] && le(e, t, { ...o[i], ...n }) : le(e, t, n);
}
function xt(e, t, n, o) {
  o && (n.has(o.name) && e.push({
    code: "custom",
    path: [...t, "keyframeEffect", "name"],
    message: `Keyframe name "${o.name}" already used`,
    params: { domainCode: "DUPLICATE_KEYFRAME_NAME" }
  }), n.add(o.name));
}
function k(e, t, n, o) {
  o?.forEach((i, r) => {
    n[i] || e.addIssue({
      code: "custom",
      path: [...t, "conditions", r],
      message: `Condition "${i}" not found`,
      params: { domainCode: "CONDITION_NOT_FOUND" }
    });
  });
}
const Vt = s.object({
  effects: s.record(s.string().min(1), nt).optional(),
  sequences: s.record(s.string().min(1), v).optional(),
  conditions: s.record(s.string().min(1), Be).optional(),
  interactions: s.array(wt)
}).strict().superRefine((e, t) => {
  const n = e.effects ?? {}, o = e.sequences ?? {}, i = e.conditions ?? {};
  e.interactions.forEach((r, a) => {
    if (r.trigger === "animationEnd" && r.params?.effectId) {
      const { effectId: c } = r.params;
      n[c] || t.addIssue({
        code: "custom",
        path: ["interactions", a, "params", "effectId"],
        message: `Effect "${c}" not found`,
        params: { domainCode: "ANIMATION_END_EFFECT_NOT_FOUND" }
      });
    }
  }), F(e, {
    onInteraction: (r, a) => {
      k(t, r, i, a.conditions);
    },
    onEffect: (r, a, c, u, f) => {
      k(t, r, i, a.conditions), c || Gt(t, r, a, n), Ut(e, r, a, c, u, f).forEach(
        ({ severity: d, ...E }) => t.addIssue(E)
      );
    },
    onSequence: (r, a, c) => {
      k(t, r, i, a.conditions), !c && a.sequenceId && !o[a.sequenceId] && t.addIssue({
        code: "custom",
        path: [...r, "sequenceId"],
        message: `Sequence "${a.sequenceId}" not found`,
        params: { domainCode: "SEQUENCE_ID_NOT_FOUND" }
      });
    }
  });
}).transform((e) => {
  const t = e.effects ?? {}, n = e.sequences ?? {}, o = e.conditions ?? {}, i = /* @__PURE__ */ new Set(), r = new Set(Object.keys(t)), a = new Set(Object.keys(n)), c = new Set(Object.keys(o)), u = [];
  return F(e, {
    onInteraction: (f, d) => {
      d.conditions?.forEach(Set.prototype.delete, c), r.delete(d.reducedMotionPolicy);
    },
    onEffect: (f, d, E) => {
      d.conditions?.forEach(Set.prototype.delete, c), r.delete(d.reducedMotionPolicy), xt(u, f, i, d.keyframeEffect), !E && d.effectId && (t[d.effectId] || u.push({
        code: "custom",
        path: [...f, "effectId"],
        message: `Effect "${d.effectId}" not found`,
        params: { domainCode: "EFFECT_ID_NOT_FOUND" }
      }), r.delete(d.effectId));
    },
    onSequence: (f, d, E) => {
      d.conditions?.forEach(Set.prototype.delete, c), r.delete(d.reducedMotionPolicy), !E && d.sequenceId && a.delete(d.sequenceId);
    }
  }), r.forEach((f) => {
    u.push({
      code: "custom",
      path: ["effects", f],
      message: `Effect "${f}" is not referenced by any interaction`,
      params: { domainCode: "UNUSED_EFFECT" }
    });
  }), a.forEach((f) => {
    u.push({
      code: "custom",
      path: ["sequences", f],
      message: `Sequence "${f}" is not referenced by any interaction`,
      params: { domainCode: "UNUSED_SEQUENCE" }
    });
  }), c.forEach((f) => {
    u.push({
      code: "custom",
      path: ["conditions", f],
      message: `Condition "${f}" is not referenced by any interaction`,
      params: { domainCode: "UNUSED_CONDITION" }
    });
  }), u.push(...kt(e)), { ...e, warnings: u };
});
function Ht(e) {
  switch (e.code) {
    case "invalid_type":
      return "SCHEMA_INVALID_TYPE";
    case "unrecognized_keys":
      return "SCHEMA_UNRECOGNIZED_KEYS";
    case "invalid_union":
      return "SCHEMA_INVALID_UNION";
    case "invalid_value":
      return "SCHEMA_INVALID_LITERAL";
    case "too_small": {
      const t = e.path[e.path.length - 1];
      return {
        duration: "NEGATIVE_DURATION",
        delay: "NEGATIVE_DELAY",
        iterations: "NEGATIVE_ITERATIONS",
        offset: "NEGATIVE_OFFSET",
        threshold: "THRESHOLD_OUT_OF_RANGE"
      }[t] ?? "SCHEMA_TOO_SMALL";
    }
    case "too_big":
      return e.path[e.path.length - 1] === "threshold" ? "THRESHOLD_OUT_OF_RANGE" : "SCHEMA_INVALID";
    case "custom":
      return e.params?.domainCode ?? "SCHEMA_INVALID";
    default:
      return "SCHEMA_INVALID";
  }
}
function qt(e) {
  const t = Vt.safeParse(e);
  return t.success ? { ok: !0, parsed: t.data, errors: [] } : { ok: !1, errors: t.error.issues.map((o) => ({
    code: Ht(o),
    message: o.message,
    path: [...o.path],
    severity: "error"
  })) };
}
function Yt(e, t) {
  const { ok: n, parsed: o, errors: i } = qt(e);
  if (n && o) {
    const a = (o.warnings ?? []).map((c) => ({
      code: c?.params?.domainCode ?? "SCHEMA_INVALID",
      message: c?.message ?? "",
      path: c?.path ?? [],
      severity: c?.severity ?? "warning",
      ...c?.hint ? { hint: c.hint } : {}
    }));
    return X([...i, ...a], t);
  }
  return X(i, t);
}
function Jt(e) {
  const t = Yt(e);
  if (!t.valid)
    throw new qe(t.errors);
}
export {
  we as AnimationEndParams,
  Be as Condition,
  nt as Effect,
  Qt as EffectRef,
  Bt as EffectSource,
  Vt as InteractConfigSchema,
  qe as InteractValidationError,
  wt as Interaction,
  Ye as Keyframe,
  We as LengthPercentage,
  Qe as NamedEffect,
  je as PointerMoveParams,
  z as RangeOffset,
  v as SequenceConfig,
  W as SequenceConfigRef,
  S as TimeEffect,
  zt as TriggerParams,
  Xt as TriggerType,
  $e as ViewEnterParams,
  Jt as assertValidInteractConfig,
  Yt as validateInteractConfig,
  qt as validateStructural
};
//# sourceMappingURL=index.js.map
