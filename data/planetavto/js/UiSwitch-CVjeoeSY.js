!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "56b561e3-7914-4fd1-b00b-55e879479b5d", e._sentryDebugIdIdentifier = "sentry-dbid-56b561e3-7914-4fd1-b00b-55e879479b5d");
  } catch (e2) {
  }
})();
import { a_ as _export_sfc, bx as useModel, b1 as openBlock, b2 as createElementBlock, bM as withDirectives, da as vModelCheckbox, b3 as createBaseVNode, b9 as createVNode, b0 as unref, bB as normalizeClass, ba as IconBase, bW as withModifiers, bb as toDisplayString, b4 as createCommentVNode, cV as mergeModels, bd as computed } from "./entry-BT7JN4QJ.js";
const _hoisted_1 = ["disabled"];
const _hoisted_2 = { class: "switch__circle" };
const _hoisted_3 = ["href"];
const _hoisted_4 = {
  key: 1,
  class: "switch__description title-h3-cardname-secondary"
};
const _sfc_main = {
  __name: "UiSwitch",
  props: /* @__PURE__ */ mergeModels({
    size: {
      type: String,
      default: "lg",
      validator: (value) => ["lg", "md"].includes(value)
    },
    label: {
      type: String,
      default: ""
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
  emits: ["update:modelValue"],
  setup(__props) {
    const model = useModel(__props, "modelValue");
    const props = __props;
    const iconSize = computed(() => {
      if (props.size === "lg") {
        return { width: 11, height: 8 };
      }
      if (props.size === "md") {
        return { width: 8, height: 8 };
      }
      return { width: 11, height: 8 };
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("label", {
        class: normalizeClass(["switch", [`switch_${__props.size}`, { "is-disabled": __props.disabled }]])
      }, [
        withDirectives(createBaseVNode("input", {
          "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => model.value = $event),
          class: "switch__input",
          type: "checkbox",
          disabled: __props.disabled
        }, null, 8, _hoisted_1), [
          [vModelCheckbox, model.value]
        ]),
        createBaseVNode("span", {
          class: normalizeClass(["switch__controller", [{ "is-checked": model.value, "is-disabled": __props.disabled }]])
        }, [
          createBaseVNode("span", _hoisted_2, [
            createVNode(IconBase, {
              class: normalizeClass(["switch__checkmark", { "is-checked": model.value, "is-disabled": __props.disabled && model.value }]),
              name: "control/switch-check",
              width: unref(iconSize).width,
              height: unref(iconSize).height
            }, null, 8, ["class", "width", "height"])
          ])
        ], 2),
        __props.label && __props.href && !__props.disabled ? (openBlock(), createElementBlock("a", {
          key: 0,
          class: "switch__description switch__link title-h3-cardname-secondary",
          href: __props.href,
          onClick: _cache[1] || (_cache[1] = withModifiers(($event) => model.value = !model.value, ["prevent", "stop"]))
        }, toDisplayString(__props.label), 9, _hoisted_3)) : __props.label ? (openBlock(), createElementBlock("span", _hoisted_4, toDisplayString(__props.label), 1)) : createCommentVNode("", true)
      ], 2);
    };
  }
};
const UiSwitch = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-be9adc6a"]]);
export {
  UiSwitch as U
};
