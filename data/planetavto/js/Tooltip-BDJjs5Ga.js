!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "1abf649f-4d21-4c3c-a1ca-b8f71b8230b5", e._sentryDebugIdIdentifier = "sentry-dbid-1abf649f-4d21-4c3c-a1ca-b8f71b8230b5");
  } catch (e2) {
  }
})();
import { a_ as _export_sfc, bM as withDirectives, b0 as unref, b1 as openBlock, b2 as createElementBlock, b3 as createBaseVNode, bb as toDisplayString, b9 as createVNode, ba as IconBase, bn as withCtx, bB as normalizeClass, bw as renderSlot, b4 as createCommentVNode, bO as Transition, bW as withModifiers, bp as ref } from "./entry-BT7JN4QJ.js";
import { v as vOnClickOutside } from "./index-BnYK4g_T.js";
const _hoisted_1 = { class: "tooltip__container" };
const _hoisted_2 = { class: "tooltip__title" };
const _sfc_main = {
  __name: "CommonUITooltip",
  props: {
    title: {
      type: String,
      default: "",
      required: true
    },
    tooltipPosition: {
      type: String,
      default: "top",
      validator: (value) => ["top", "bottom", "top-right", "top-left"].includes(value)
    }
  },
  setup(__props) {
    const isTooltipShown = ref(false);
    const handleTooltip = () => {
      isTooltipShown.value = true;
      setTimeout(() => {
        isTooltipShown.value = false;
      }, 4e3);
    };
    const closeTooltip = () => {
      isTooltipShown.value = false;
    };
    return (_ctx, _cache) => {
      return withDirectives((openBlock(), createElementBlock("div", {
        class: "tooltip",
        onClick: withModifiers(handleTooltip, ["prevent", "stop"])
      }, [
        createBaseVNode("div", _hoisted_1, [
          createBaseVNode("p", _hoisted_2, toDisplayString(__props.title), 1),
          createVNode(IconBase, {
            width: 10,
            height: 10,
            name: "menu/kebab-vertical"
          }),
          createVNode(Transition, { name: "fade-tooltip" }, {
            default: withCtx(() => [
              unref(isTooltipShown) ? (openBlock(), createElementBlock("p", {
                key: 0,
                class: normalizeClass(["tooltip__prompt body-badge-primary-sm", `tooltip__prompt_${__props.tooltipPosition}`])
              }, [
                renderSlot(_ctx.$slots, "default", {}, void 0, true)
              ], 2)) : createCommentVNode("", true)
            ]),
            _: 3
          })
        ])
      ])), [
        [unref(vOnClickOutside), closeTooltip]
      ]);
    };
  }
};
const Tooltip = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-ede1d365"]]);
export {
  Tooltip as T
};
