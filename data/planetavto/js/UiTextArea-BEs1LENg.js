!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "6fb09435-067f-4779-be5d-020ba1da0146", e._sentryDebugIdIdentifier = "sentry-dbid-6fb09435-067f-4779-be5d-020ba1da0146");
  } catch (e2) {
  }
})();
import { a_ as _export_sfc, bx as useModel, b1 as openBlock, b2 as createElementBlock, bM as withDirectives, cy as vModelText, b3 as createBaseVNode, bB as normalizeClass, bb as toDisplayString, b0 as unref, b4 as createCommentVNode, cV as mergeModels, bd as computed } from "./entry-BT7JN4QJ.js";
const _hoisted_1 = ["name", "placeholder", "maxlength", "disabled"];
const _hoisted_2 = {
  key: 0,
  class: "form-textarea__counter body-badge-primary-sm"
};
const _sfc_main = {
  __name: "UiTextArea",
  props: /* @__PURE__ */ mergeModels({
    label: {
      type: String,
      default: "label"
    },
    size: {
      type: String,
      default: "m",
      validator: (value) => ["m", "lg"].includes(value)
    },
    placeholder: {
      type: String,
      default: ""
    },
    maxLength: {
      type: Number,
      default: 1e3
    },
    isDisabled: {
      type: Boolean,
      default: false
    },
    withCounter: {
      type: Boolean,
      default: false
    },
    withResize: {
      type: Boolean,
      default: false
    },
    variant: {
      type: String,
      default: "outline",
      validator: (value) => ["outline", "flat"].includes(value)
    }
  }, {
    "modelValue": {
      type: String,
      default: ""
    },
    "modelModifiers": {}
  }),
  emits: ["update:modelValue"],
  setup(__props) {
    const model = useModel(__props, "modelValue");
    const props = __props;
    const currentLength = computed(() => model.value.length);
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        class: normalizeClass(["form-textarea", [`form-textarea--variant-${__props.variant}`]])
      }, [
        withDirectives(createBaseVNode("textarea", {
          "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => model.value = $event),
          ref: "textareaRef",
          name: __props.label,
          class: normalizeClass([
            "form-textarea__input",
            `form-textarea__input_${__props.size}`,
            `form-textarea__input--variant-${__props.variant}`,
            { "is-resizable": __props.withResize }
          ]),
          placeholder: __props.placeholder,
          maxlength: __props.maxLength,
          disabled: __props.isDisabled
        }, null, 10, _hoisted_1), [
          [vModelText, model.value]
        ]),
        __props.withCounter ? (openBlock(), createElementBlock("span", _hoisted_2, toDisplayString(unref(currentLength)) + " / " + toDisplayString(props.maxLength), 1)) : createCommentVNode("", true)
      ], 2);
    };
  }
};
const __nuxt_component_0 = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-40ecd08e"]]);
export {
  __nuxt_component_0 as _
};
