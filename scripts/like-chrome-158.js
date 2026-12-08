// Used by "check-lessons.mjs --like-chrome-158". It is put into every page before the page's own code.
//
// It makes an older Chrome answer like Chrome 158 does: a computed flex-start or flex-end in the alignment
// properties reads flow-start or flow-end. What is written in a style attribute or a style sheet stays as typed.
// Chrome 158 was the first browser where a lesson check failed on correct code because of the browser's own
// wording (December 2026). This file keeps that case testable on any Chrome.
(() => {
  const PROPS = new Set(["align-content", "justify-content", "align-items", "justify-items", "align-self", "justify-self", "place-content", "place-items", "place-self"]);
  const dashed = (p) => p.replace(/[A-Z]/g, (c) => "-" + c.toLowerCase());
  const fix = (name, v) => (PROPS.has(name) && typeof v === "string" ? v.replace(/\bflex-(start|end)\b/g, "flow-$1") : v);
  const real = window.getComputedStyle;
  window.getComputedStyle = function (el, pseudo) {
    const cs = real.call(window, el, pseudo);
    return new Proxy(cs, {
      get(t, k) {
        if (k === "getPropertyValue") return (name) => fix(String(name), t.getPropertyValue(name));
        const v = t[k];
        if (typeof v === "function") return v.bind(t);
        return typeof k === "string" ? fix(dashed(k), v) : v;
      },
    });
  };
})();
