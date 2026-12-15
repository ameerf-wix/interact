import { useState as m, useEffect as g } from "react";
import { splitText as p } from "./index.js";
function S(r, t = {}) {
  const [u, l] = m(null), i = JSON.stringify(t, (n, e) => typeof e == "function" ? e.name : e), { bidiResolver: s, onSplit: o, segmenter: c } = t, f = typeof t.ignore == "function" ? t.ignore : null;
  return g(() => {
    const n = r.current;
    if (!n) return;
    const e = p(n, t);
    return l(e), () => {
      e.revert(), l(null);
    };
  }, [r, i, s, o, c, f]), u;
}
export {
  S as useSplitText
};
//# sourceMappingURL=react.js.map
