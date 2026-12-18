!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "e9a6f8d3-0229-4390-9fb2-e77bce62a538", e._sentryDebugIdIdentifier = "sentry-dbid-e9a6f8d3-0229-4390-9fb2-e77bce62a538");
  } catch (e2) {
  }
})();
import { b5 as defineComponent, b1 as openBlock, b2 as createElementBlock, bL as normalizeStyle, a_ as _export_sfc } from "./entry-BT7JN4QJ.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "AccountShimmer",
  props: {
    width: { default: void 0 },
    height: { default: void 0 },
    minHeight: { default: void 0 },
    borderRadius: { default: "16px" }
  },
  setup(__props) {
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        class: "account-skeleton",
        style: normalizeStyle({
          width: __props.width,
          height: __props.height,
          minHeight: __props.minHeight,
          borderRadius: __props.borderRadius
        })
      }, null, 4);
    };
  }
});
const AccountShimmer = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-e9319acc"]]);
export {
  AccountShimmer as A
};
