!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "d872e803-d5e9-40a8-9a06-65a91e3aae0f", e._sentryDebugIdIdentifier = "sentry-dbid-d872e803-d5e9-40a8-9a06-65a91e3aae0f");
  } catch (e2) {
  }
})();
import { a_ as _export_sfc, b1 as openBlock, b2 as createElementBlock, bW as withModifiers } from "./entry-BT7JN4QJ.js";
const _sfc_main = {};
function _sfc_render(_ctx, _cache) {
  return openBlock(), createElementBlock("form", {
    onSubmit: withModifiers(() => {
    }, ["prevent"])
  }, " RETURN ", 32);
}
const ProductReturnForm = /* @__PURE__ */ Object.assign(_export_sfc(_sfc_main, [["render", _sfc_render]]), { __name: "FormsProductReturnForm" });
export {
  ProductReturnForm as default
};
