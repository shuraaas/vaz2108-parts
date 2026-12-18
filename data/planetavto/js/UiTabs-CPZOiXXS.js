!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "ea7e74a1-9c36-4b5c-9230-d36839e97281", e._sentryDebugIdIdentifier = "sentry-dbid-ea7e74a1-9c36-4b5c-9230-d36839e97281");
  } catch (e2) {
  }
})();
import { b5 as defineComponent, b1 as openBlock, b2 as createElementBlock, bB as normalizeClass, bl as Fragment, bm as renderList, be as createBlock, ba as IconBase, bb as toDisplayString, b4 as createCommentVNode, a_ as _export_sfc } from "./entry-BT7JN4QJ.js";
const _hoisted_1 = ["onClick"];
const _hoisted_2 = {
  key: 1,
  class: "title-h3-subhead"
};
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "UiTabs",
  props: {
    view: { default: "grid" },
    views: {},
    size: { default: "m" },
    variant: { default: "primary" }
  },
  emits: ["update:view"],
  setup(__props, { emit: __emit }) {
    const emit = __emit;
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        class: normalizeClass(["tabs", `tabs--${__props.variant}`])
      }, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(__props.views, (item) => {
          return openBlock(), createElementBlock("button", {
            key: item.value,
            class: normalizeClass(["tabs__btn", [{ "tabs__btn--active": __props.view === item.value }, `tabs__btn--${__props.size}`]]),
            onClick: ($event) => emit("update:view", item.value)
          }, [
            item.icon ? (openBlock(), createBlock(IconBase, {
              key: 0,
              name: item.icon,
              width: 24,
              height: 24
            }, null, 8, ["name"])) : item.label ? (openBlock(), createElementBlock("span", _hoisted_2, toDisplayString(item.label), 1)) : createCommentVNode("", true)
          ], 10, _hoisted_1);
        }), 128))
      ], 2);
    };
  }
});
const UiTabs = /* @__PURE__ */ Object.assign(_export_sfc(_sfc_main, [["__scopeId", "data-v-e2e8840c"]]), { __name: "UiTabs" });
export {
  UiTabs as U
};
