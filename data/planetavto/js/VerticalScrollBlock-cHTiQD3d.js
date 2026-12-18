!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "3ba736b0-7e31-4bbb-b21e-b382ab4e27f3", e._sentryDebugIdIdentifier = "sentry-dbid-3ba736b0-7e31-4bbb-b21e-b382ab4e27f3");
  } catch (e2) {
  }
})();
import { b1 as openBlock, b2 as createElementBlock, bw as renderSlot, bL as normalizeStyle } from "./entry-BT7JN4QJ.js";
const _sfc_main = {
  __name: "GlobalV2VerticalScrollBlock",
  props: {
    height: { type: String, required: true },
    scrollTopWhenMounted: { type: Object, default: () => ({ isMobile: true, top: 0 }) }
  },
  setup(__props) {
    const props = __props;
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        ref: "scrollBlock",
        class: "vertical-scroll-block",
        style: normalizeStyle({ maxHeight: props.height })
      }, [
        renderSlot(_ctx.$slots, "default")
      ], 4);
    };
  }
};
export {
  _sfc_main as _
};
