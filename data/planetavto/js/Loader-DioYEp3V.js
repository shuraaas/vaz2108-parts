!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "c30f5175-ddf9-4f00-877e-1445deaa9c79", e._sentryDebugIdIdentifier = "sentry-dbid-c30f5175-ddf9-4f00-877e-1445deaa9c79");
  } catch (e2) {
  }
})();
import { a_ as _export_sfc, b1 as openBlock, b2 as createElementBlock, b9 as createVNode, bL as normalizeStyle, ba as IconBase } from "./entry-BT7JN4QJ.js";
const _hoisted_1 = { class: "loader" };
const _sfc_main = {
  __name: "CommonInfoLoader",
  props: {
    color: {
      type: String,
      default: "#32377D"
    }
  },
  setup(__props) {
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createVNode(IconBase, {
          class: "loader__spinner",
          width: 80,
          height: 80,
          name: "spinner",
          style: normalizeStyle({ color: __props.color })
        }, null, 8, ["style"])
      ]);
    };
  }
};
const Loader = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-c32b0e23"]]);
export {
  Loader as default
};
