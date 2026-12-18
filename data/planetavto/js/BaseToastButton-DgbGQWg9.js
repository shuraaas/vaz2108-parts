!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "8e083368-d770-429b-935c-f414b6713817", e._sentryDebugIdIdentifier = "sentry-dbid-8e083368-d770-429b-935c-f414b6713817");
  } catch (e2) {
  }
})();
import { b1 as openBlock, b2 as createElementBlock, bb as toDisplayString, bW as withModifiers } from "./entry-BT7JN4QJ.js";
const _sfc_main = {
  __name: "ButtonsBaseToastButton",
  props: {
    text: { type: String, default: "" },
    height: { type: Number, default: 0 }
  },
  setup(__props) {
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("button", {
        class: "base-toast-button reset-button body-buttons-secondary-reg",
        onClick: _cache[0] || (_cache[0] = withModifiers(($event) => _ctx.$emit("click"), ["stop"]))
      }, toDisplayString(__props.text), 1);
    };
  }
};
export {
  _sfc_main as default
};
