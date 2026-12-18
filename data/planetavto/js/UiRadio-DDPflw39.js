!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "f8712abd-a23e-42fc-9558-f990f7538fdf", e._sentryDebugIdIdentifier = "sentry-dbid-f8712abd-a23e-42fc-9558-f990f7538fdf");
  } catch (e2) {
  }
})();
import { b5 as defineComponent, b1 as openBlock, b2 as createElementBlock, bB as normalizeClass, b3 as createBaseVNode, b0 as unref, bW as withModifiers, bw as renderSlot, bo as createTextVNode, bb as toDisplayString, bd as computed, a_ as _export_sfc } from "./entry-BT7JN4QJ.js";
const _hoisted_1 = ["id", "checked", "value", "name", "disabled"];
const _hoisted_2 = ["for"];
const _hoisted_3 = { class: "radio-label__text" };
const _hoisted_4 = ["href"];
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "UiRadio",
  props: {
    id: {
      type: Number,
      default: 0
    },
    label: {
      type: String,
      default: "Radio Button"
    },
    size: {
      type: String,
      default: "lg",
      validator: (value) => ["lg", "md", "sm"].includes(value)
    },
    isDisabled: {
      type: Boolean,
      default: false
    },
    disabled: {
      type: Boolean,
      default: false
    },
    href: {
      type: String,
      default: ""
    },
    name: {
      type: String,
      default: "radio-group"
    },
    modelValue: {
      type: Number,
      default: 0
    }
  },
  emits: ["update:modelValue"],
  setup(__props, { emit: __emit }) {
    const emit = __emit;
    const props = __props;
    const isControlDisabled = computed(() => props.disabled || props.isDisabled);
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        class: normalizeClass(["radio", [`radio--${__props.size}`]])
      }, [
        createBaseVNode("input", {
          id: `radio-${__props.id}`,
          checked: __props.modelValue === __props.id,
          value: __props.id,
          class: "radio__input",
          type: "radio",
          name: __props.name,
          disabled: unref(isControlDisabled),
          onInput: _cache[0] || (_cache[0] = ($event) => emit("update:modelValue", __props.id))
        }, null, 40, _hoisted_1),
        createBaseVNode("label", {
          class: "radio-label",
          for: `radio-${__props.id}`
        }, [
          _cache[2] || (_cache[2] = createBaseVNode("span", { class: "radio-label__icon" }, null, -1)),
          createBaseVNode("span", _hoisted_3, [
            __props.href && !unref(isControlDisabled) ? (openBlock(), createElementBlock("a", {
              key: 0,
              class: "radio-label__link",
              href: __props.href,
              onClick: _cache[1] || (_cache[1] = withModifiers(($event) => emit("update:modelValue", __props.id), ["prevent", "stop"]))
            }, [
              renderSlot(_ctx.$slots, "default", {}, () => [
                createTextVNode(toDisplayString(__props.label), 1)
              ], true)
            ], 8, _hoisted_4)) : renderSlot(_ctx.$slots, "default", {}, () => [
              createTextVNode(toDisplayString(__props.label), 1)
            ], true, 1)
          ])
        ], 8, _hoisted_2)
      ], 2);
    };
  }
});
const UiRadio = /* @__PURE__ */ Object.assign(_export_sfc(_sfc_main, [["__scopeId", "data-v-5fd5d0b5"]]), { __name: "UiRadio" });
export {
  UiRadio as U
};
