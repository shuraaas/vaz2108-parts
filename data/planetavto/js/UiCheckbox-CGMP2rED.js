!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "16483836-2b90-4f77-8f6d-2d29874ff130", e._sentryDebugIdIdentifier = "sentry-dbid-16483836-2b90-4f77-8f6d-2d29874ff130");
  } catch (e2) {
  }
})();
import { bx as useModel, b1 as openBlock, b2 as createElementBlock, bM as withDirectives, da as vModelCheckbox, b3 as createBaseVNode, bW as withModifiers, bb as toDisplayString, bl as Fragment, bo as createTextVNode, b4 as createCommentVNode, bB as normalizeClass, cV as mergeModels } from "./entry-BT7JN4QJ.js";
const _hoisted_1 = ["id", "disabled"];
const _hoisted_2 = ["for"];
const _hoisted_3 = ["href"];
const _sfc_main = {
  __name: "UiCheckbox",
  props: /* @__PURE__ */ mergeModels({
    size: {
      type: String,
      default: "md"
    },
    checkboxStyle: {
      type: String,
      default: "default"
    },
    checkbox: {
      type: Object,
      default: () => ({ id: "", label: "", error: false, intermediate: false })
    },
    disabled: {
      type: Boolean,
      default: false
    },
    href: {
      type: String,
      default: ""
    }
  }, {
    "modelValue": { type: Boolean, default: false },
    "modelModifiers": {}
  }),
  emits: /* @__PURE__ */ mergeModels(["select"], ["update:modelValue"]),
  setup(__props, { emit: __emit }) {
    const model = useModel(__props, "modelValue");
    const emit = __emit;
    const props = __props;
    const handleChange = () => {
      emit("select", props.checkbox.id);
    };
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        class: normalizeClass(["checkbox title-h3-cardname-primary", [
          `checkbox--${__props.checkboxStyle}`,
          `checkbox--${__props.size}`,
          `${__props.checkbox.error ? "checkbox--error" : ""}`,
          `${__props.checkbox.intermediate ? "checkbox--intermediate" : ""}`
        ]])
      }, [
        withDirectives(createBaseVNode("input", {
          "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => model.value = $event),
          id: `checkbox_${__props.checkbox.id}`,
          type: "checkbox",
          class: "checkbox__input",
          name: "checkbox",
          disabled: __props.disabled,
          onChange: handleChange
        }, null, 40, _hoisted_1), [
          [vModelCheckbox, model.value]
        ]),
        createBaseVNode("label", {
          class: "checkbox__label",
          for: `checkbox_${__props.checkbox.id}`
        }, [
          __props.href && !__props.disabled ? (openBlock(), createElementBlock("a", {
            key: 0,
            class: "checkbox__link",
            href: __props.href,
            onClick: _cache[1] || (_cache[1] = withModifiers(($event) => model.value = !model.value, ["prevent", "stop"]))
          }, toDisplayString(__props.checkbox.label), 9, _hoisted_3)) : __props.checkbox.label ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [
            createTextVNode(toDisplayString(__props.checkbox.label), 1)
          ], 64)) : createCommentVNode("", true)
        ], 8, _hoisted_2)
      ], 2);
    };
  }
};
export {
  _sfc_main as _
};
