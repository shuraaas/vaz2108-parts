!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "07b9b4be-2734-44a0-bae5-24e54ec89f44", e._sentryDebugIdIdentifier = "sentry-dbid-07b9b4be-2734-44a0-bae5-24e54ec89f44");
  } catch (e2) {
  }
})();
import { b5 as defineComponent, b1 as openBlock, be as createBlock, bR as resolveDynamicComponent, bW as withModifiers, bB as normalizeClass, b0 as unref, bn as withCtx, bw as renderSlot, bd as computed, a_ as _export_sfc } from "./entry-BT7JN4QJ.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "AccountBlock",
  props: {
    tag: { default: "div" },
    size: { default: 32 },
    fluid: { type: Boolean, default: false }
  },
  setup(__props) {
    const classes = computed(() => [
      "account-block",
      `account-block--size-${__props.size}`,
      {
        "account-block--fluid": __props.fluid
      }
    ]);
    return (_ctx, _cache) => {
      return openBlock(), createBlock(resolveDynamicComponent(__props.tag), {
        class: normalizeClass(unref(classes)),
        onSubmit: _cache[0] || (_cache[0] = withModifiers(() => {
        }, ["prevent"]))
      }, {
        default: withCtx(() => [
          renderSlot(_ctx.$slots, "default", {}, void 0, true)
        ]),
        _: 3
      }, 40, ["class"]);
    };
  }
});
const AccountBlock = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-4c016db2"]]);
export {
  AccountBlock as A
};
