!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "b72e4054-a068-4260-847a-a0fed67d8f17", e._sentryDebugIdIdentifier = "sentry-dbid-b72e4054-a068-4260-847a-a0fed67d8f17");
  } catch (e2) {
  }
})();
import { aZ as publicAssetsURL, a_ as _export_sfc, a$ as useLoadingIndicator, b0 as unref, b1 as openBlock, b2 as createElementBlock, b3 as createBaseVNode, b4 as createCommentVNode } from "./entry-BT7JN4QJ.js";
const _imports_0 = publicAssetsURL("/images/icons/spinner.svg");
const _hoisted_1 = {
  key: 0,
  class: "page-loader"
};
const _sfc_main = {
  __name: "PageLoader",
  setup(__props) {
    const { isLoading } = useLoadingIndicator({
      duration: 120,
      throttle: 0,
      hideDelay: 100,
      resetDelay: 10
    });
    return (_ctx, _cache) => {
      return unref(isLoading) ? (openBlock(), createElementBlock("div", _hoisted_1, [..._cache[0] || (_cache[0] = [
        createBaseVNode("div", null, [
          createBaseVNode("img", {
            class: "page-loader__spinner",
            src: _imports_0,
            alt: "Секундочку"
          }),
          createBaseVNode("p", { class: "page-loader__text body-buttons-secondary-reg" }, " Секундочку ")
        ], -1)
      ])])) : createCommentVNode("", true);
    };
  }
};
const PageLoader = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-74981e3d"]]);
export {
  PageLoader as default
};
