!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "a35547a7-28d6-40eb-9060-defcf11ab608", e._sentryDebugIdIdentifier = "sentry-dbid-a35547a7-28d6-40eb-9060-defcf11ab608");
  } catch (e2) {
  }
})();
import { a_ as _export_sfc, b1 as openBlock, b2 as createElementBlock, bo as createTextVNode, bw as renderSlot } from "./entry-BT7JN4QJ.js";
const _sfc_main = {};
const _hoisted_1 = { class: "old-price body-price-secondary" };
function _sfc_render(_ctx, _cache) {
  return openBlock(), createElementBlock("div", _hoisted_1, [
    _cache[0] || (_cache[0] = createTextVNode("  ", -1)),
    renderSlot(_ctx.$slots, "default", {}, void 0, true),
    _cache[1] || (_cache[1] = createTextVNode("  ", -1))
  ]);
}
const OldPrice = /* @__PURE__ */ Object.assign(_export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-5e07c798"]]), { __name: "CommonUIOldPrice" });
export {
  OldPrice as O
};
