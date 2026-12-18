!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "7d6123e8-6e90-47e2-8de4-7b62990f79af", e._sentryDebugIdIdentifier = "sentry-dbid-7d6123e8-6e90-47e2-8de4-7b62990f79af");
  } catch (e2) {
  }
})();
import { b5 as defineComponent, b1 as openBlock, be as createBlock, bn as withCtx, b2 as createElementBlock, b3 as createBaseVNode, bL as normalizeStyle, b0 as unref, b4 as createCommentVNode, bO as Transition, bd as computed, a_ as _export_sfc } from "./entry-BT7JN4QJ.js";
const _hoisted_1 = {
  key: 0,
  class: "loader"
};
const _hoisted_2 = { class: "loader__content" };
const _hoisted_3 = ["width", "height"];
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "UiLoader",
  props: {
    color: {
      type: String,
      default: "#1d42c2"
    },
    show: {
      type: Boolean,
      default: true
    },
    size: {
      type: String,
      default: "md",
      validator: (value) => ["sm", "md", "lg"].includes(value)
    }
  },
  setup(__props) {
    const props = __props;
    const size = computed(() => {
      switch (props.size) {
        case "sm":
          return 24;
        case "md":
          return 32;
        case "lg":
          return 40;
        default:
          return 32;
      }
    });
    return (_ctx, _cache) => {
      return openBlock(), createBlock(Transition, { name: "loader" }, {
        default: withCtx(() => [
          props.show ? (openBlock(), createElementBlock("div", _hoisted_1, [
            createBaseVNode("div", _hoisted_2, [
              (openBlock(), createElementBlock("svg", {
                class: "loader__icon",
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                width: unref(size),
                height: unref(size),
                style: normalizeStyle({ color: props.color })
              }, [..._cache[0] || (_cache[0] = [
                createBaseVNode("g", {
                  fill: "none",
                  stroke: "currentColor",
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round",
                  "stroke-width": "2"
                }, [
                  createBaseVNode("g", { class: "loader__outer" }, [
                    createBaseVNode("path", { d: "M3 12a9 9 0 0 0 9 9a9 9 0 0 0 9-9a9 9 0 0 0-9-9" })
                  ]),
                  createBaseVNode("g", { class: "loader__inner" }, [
                    createBaseVNode("path", { d: "M17 12a5 5 0 1 0-5 5" })
                  ])
                ], -1)
              ])], 12, _hoisted_3))
            ])
          ])) : createCommentVNode("", true)
        ]),
        _: 1
      });
    };
  }
});
const UiLoader = /* @__PURE__ */ Object.assign(_export_sfc(_sfc_main, [["__scopeId", "data-v-e8ddb6b1"]]), { __name: "UiLoader" });
export {
  UiLoader as default
};
