!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "c1c4ed2f-4bd7-4ca4-8c74-250dfb9e032d", e._sentryDebugIdIdentifier = "sentry-dbid-c1c4ed2f-4bd7-4ca4-8c74-250dfb9e032d");
  } catch (e2) {
  }
})();
import { a_ as _export_sfc, db as useFocus, bx as useModel, bI as watch, b1 as openBlock, b2 as createElementBlock, b3 as createBaseVNode, bw as renderSlot, b4 as createCommentVNode, bM as withDirectives, dc as vModelDynamic, bW as withModifiers, bB as normalizeClass, b0 as unref, cV as mergeModels, bT as shallowRef, bd as computed } from "./entry-BT7JN4QJ.js";
const _hoisted_1 = ["data-error-message", "disabled"];
const _hoisted_2 = { class: "input-content" };
const _hoisted_3 = {
  key: 0,
  class: "input-content__icon input-content__icon--before"
};
const _hoisted_4 = { class: "input-content__input" };
const _hoisted_5 = ["type", "disabled", "placeholder", "max", "min", "step"];
const _hoisted_6 = {
  key: 1,
  class: "input-content__icon input-content__icon--after"
};
const _sfc_main = {
  __name: "UiInput",
  props: /* @__PURE__ */ mergeModels({
    placeholder: { type: String, default: "" },
    type: { type: String, default: "text" },
    validation: { type: Function, default: () => true },
    size: { type: String, default: "md" },
    success: { type: Boolean, default: false },
    disabled: { type: Boolean, default: false },
    error: { type: Boolean, default: false },
    errorMessage: { type: String, default: "" },
    max: { type: Number, default: 0 },
    min: { type: Number, default: 0 },
    step: { type: Number, default: 1 },
    variant: { type: String, default: "outline", validator: (value) => ["outline", "flat"].includes(value) }
  }, {
    "modelValue": {
      type: [String, Number],
      default: ""
    },
    "modelModifiers": {}
  }),
  emits: /* @__PURE__ */ mergeModels(["focus"], ["update:modelValue"]),
  setup(__props, { emit: __emit }) {
    const input = shallowRef();
    const { focused } = useFocus(input);
    const modelValue = useModel(__props, "modelValue");
    const props = __props;
    const classes = computed(() => [
      "input",
      `input--size-${props.size}`,
      `input--variant-${props.variant}`,
      {
        "input--error": props.error,
        "input--success": props.success,
        "input--disabled": props.disabled
      },
      (() => {
        if (props.size === "lg") {
          return "title-h3-cardname-primary";
        } else {
          return "title-h3-cardname-secondary";
        }
      })()
    ]);
    const emit = __emit;
    watch(focused, (value) => {
      emit("focus", value);
    });
    const onInput = (event) => {
      if (props.type === "number" && Number(event.target.value) > Number(props.max)) {
        event.target.value = props.max;
        modelValue.value = props.max;
      }
    };
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        "data-error-message": __props.errorMessage,
        class: normalizeClass(unref(classes)),
        disabled: __props.disabled,
        onClick: _cache[2] || (_cache[2] = ($event) => focused.value = true)
      }, [
        createBaseVNode("div", _hoisted_2, [
          _ctx.$slots.iconBefore ? (openBlock(), createElementBlock("div", _hoisted_3, [
            renderSlot(_ctx.$slots, "iconBefore", {}, void 0, true)
          ])) : createCommentVNode("", true),
          createBaseVNode("div", _hoisted_4, [
            withDirectives(createBaseVNode("input", {
              "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => modelValue.value = $event),
              ref_key: "input",
              ref: input,
              type: __props.type,
              disabled: __props.disabled,
              placeholder: __props.placeholder,
              max: __props.max,
              min: __props.min,
              step: __props.step,
              onInput: withModifiers(onInput, ["prevent"]),
              onFocus: _cache[1] || (_cache[1] = ($event) => emit("focus"))
            }, null, 40, _hoisted_5), [
              [vModelDynamic, modelValue.value]
            ])
          ]),
          _ctx.$slots.iconAfter ? (openBlock(), createElementBlock("div", _hoisted_6, [
            renderSlot(_ctx.$slots, "iconAfter", {}, void 0, true)
          ])) : createCommentVNode("", true)
        ])
      ], 10, _hoisted_1);
    };
  }
};
const __nuxt_component_0 = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-a2b63958"]]);
export {
  __nuxt_component_0 as _
};
