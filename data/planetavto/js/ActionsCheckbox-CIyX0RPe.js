!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "6f76ac29-3b31-46c8-aa76-6c2dfc8832da", e._sentryDebugIdIdentifier = "sentry-dbid-6f76ac29-3b31-46c8-aa76-6c2dfc8832da");
  } catch (e2) {
  }
})();
import { bx as useModel, b1 as openBlock, b2 as createElementBlock, b3 as createBaseVNode, b4 as createCommentVNode, bB as normalizeClass, bb as toDisplayString, bW as withModifiers, cV as mergeModels } from "./entry-BT7JN4QJ.js";
const _hoisted_1 = {
  key: 0,
  class: "actions-checkbox-button--not-empty"
};
const _hoisted_2 = {
  key: 0,
  class: "actions-checkbox-desc"
};
const _sfc_main = {
  __name: "CommonActionsCheckbox",
  props: /* @__PURE__ */ mergeModels({
    description: {
      type: String,
      default: ""
    },
    disabled: {
      type: Boolean,
      default: false
    },
    isNotEmptyAllCheckbox: {
      type: Boolean,
      default: false
    },
    checkboxType: {
      type: String,
      default: ""
    }
  }, {
    "modelValue": {
      type: Boolean,
      default: false
    },
    "modelModifiers": {}
  }),
  emits: /* @__PURE__ */ mergeModels(["changeMultiple"], ["update:modelValue"]),
  setup(__props, { emit: __emit }) {
    const model = useModel(__props, "modelValue");
    const emit = __emit;
    const props = __props;
    const check = () => {
      if (!props.disabled) model.value = !model.value;
    };
    const checkMultiple = () => {
      if (!props.disabled) emit("changeMultiple", !model.value);
    };
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        class: normalizeClass(["actions-checkbox", [{ "actions-checkbox--disabled": __props.disabled }, __props.checkboxType ? `actions-checkbox--${__props.checkboxType}` : ""]]),
        onClick: [
          withModifiers(check, ["exact"]),
          withModifiers(checkMultiple, ["shift"])
        ]
      }, [
        createBaseVNode("div", {
          class: normalizeClass(["actions-checkbox-button", { "actions-checkbox-button--checked": model.value }])
        }, [
          _cache[1] || (_cache[1] = createBaseVNode("div", { class: "actions-checkbox-wrapper" }, [
            createBaseVNode("svg", {
              viewBox: "0 0 14 10",
              xmlns: "http://www.w3.org/2000/svg",
              width: "14",
              height: "10",
              fill: "none"
            }, [
              createBaseVNode("path", {
                fill: "#fff",
                "fill-rule": "evenodd",
                d: "M4.9 9.82.91 5.55a.63.63 0 0 1 0-.85l.8-.86a.55.55 0 0 1 .8 0l2.78 3L11.48.17a.55.55 0 0 1 .8 0l.8.85c.22.24.22.62 0 .85L5.7 9.82a.55.55 0 0 1-.8 0Z",
                "clip-rule": "evenodd"
              })
            ])
          ], -1)),
          __props.isNotEmptyAllCheckbox ? (openBlock(), createElementBlock("div", _hoisted_1, [..._cache[0] || (_cache[0] = [
            createBaseVNode("div", { class: "actions-checkbox-button__minus" }, null, -1)
          ])])) : createCommentVNode("", true)
        ], 2),
        __props.description ? (openBlock(), createElementBlock("div", _hoisted_2, toDisplayString(__props.description), 1)) : createCommentVNode("", true)
      ], 2);
    };
  }
};
export {
  _sfc_main as _
};
