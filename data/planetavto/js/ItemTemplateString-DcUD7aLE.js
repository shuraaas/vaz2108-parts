!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "3cee8a06-9e9b-45e6-9f21-7dc59b7337da", e._sentryDebugIdIdentifier = "sentry-dbid-3cee8a06-9e9b-45e6-9f21-7dc59b7337da");
  } catch (e2) {
  }
})();
import { b1 as openBlock, b2 as createElementBlock, b3 as createBaseVNode, bb as toDisplayString } from "./entry-BT7JN4QJ.js";
const _hoisted_1 = { class: "list-item" };
const _sfc_main = {
  __name: "TemplatesItemTemplateString",
  props: {
    item: { type: String, required: true }
  },
  setup(__props) {
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("p", _hoisted_1, [
        createBaseVNode("span", null, toDisplayString(__props.item), 1)
      ]);
    };
  }
};
export {
  _sfc_main as default
};
