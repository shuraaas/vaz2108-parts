!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "9dbbcaaf-fe2f-4e26-a722-958e6aa8f180", e._sentryDebugIdIdentifier = "sentry-dbid-9dbbcaaf-fe2f-4e26-a722-958e6aa8f180");
  } catch (e2) {
  }
})();
import { b5 as defineComponent, bq as useRouter, b1 as openBlock, b2 as createElementBlock, bw as renderSlot, b9 as createVNode, ba as IconBase, bB as normalizeClass, b4 as createCommentVNode, a_ as _export_sfc } from "./entry-BT7JN4QJ.js";
const _hoisted_1 = {
  key: 0,
  class: "title-h3-cardname-primary"
};
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "UiBackButton",
  props: {
    withText: {
      type: Boolean,
      default: true
    },
    withDefaultBackLogic: {
      type: Boolean,
      default: false
    }
  },
  emits: ["onClick"],
  setup(__props, { emit: __emit }) {
    const emit = __emit;
    const props = __props;
    const router = useRouter();
    const handleClick = () => {
      if (props.withDefaultBackLogic) {
        router.back();
      } else {
        emit("onClick");
      }
    };
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("button", {
        class: "back-btn",
        onClick: handleClick
      }, [
        renderSlot(_ctx.$slots, "default", {}, () => [
          createVNode(IconBase, {
            class: normalizeClass(["back-btn__icon", { "back-btn__icon--with-text": __props.withText }]),
            name: "arrows/left-icon"
          }, null, 8, ["class"])
        ], true),
        __props.withText ? (openBlock(), createElementBlock("span", _hoisted_1, "Назад")) : createCommentVNode("", true)
      ]);
    };
  }
});
const __nuxt_component_0 = /* @__PURE__ */ Object.assign(_export_sfc(_sfc_main, [["__scopeId", "data-v-a5ffeacc"]]), { __name: "UiBackButton" });
export {
  __nuxt_component_0 as _
};
