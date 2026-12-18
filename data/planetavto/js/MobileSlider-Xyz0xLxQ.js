!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "ec386495-dd70-4103-b9da-f479866d2188", e._sentryDebugIdIdentifier = "sentry-dbid-ec386495-dd70-4103-b9da-f479866d2188");
  } catch (e2) {
  }
})();
import { S as SnapSlider } from "./SnapSlider-Cg-88H1C.js";
import { b1 as openBlock, b2 as createElementBlock, b9 as createVNode, bn as withCtx, bw as renderSlot } from "./entry-BT7JN4QJ.js";
import "./index-BnLpXmhS.js";
const _hoisted_1 = { class: "container" };
const _sfc_main = {
  __name: "MobileSlider",
  setup(__props) {
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createVNode(SnapSlider, null, {
          default: withCtx(() => [
            renderSlot(_ctx.$slots, "default")
          ]),
          _: 3
        })
      ]);
    };
  }
};
export {
  _sfc_main as default
};
