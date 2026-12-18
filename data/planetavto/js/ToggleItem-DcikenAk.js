!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "33f3f5e9-ef9c-4f44-a38b-fcfe080b1efc", e._sentryDebugIdIdentifier = "sentry-dbid-33f3f5e9-ef9c-4f44-a38b-fcfe080b1efc");
  } catch (e2) {
  }
})();
import { a_ as _export_sfc, bx as useModel, b1 as openBlock, b2 as createElementBlock, b3 as createBaseVNode, bW as withModifiers, bB as normalizeClass, cV as mergeModels } from "./entry-BT7JN4QJ.js";
const _hoisted_1 = ["checked", "disabled"];
const _sfc_main = {
  __name: "RadioAndCheckboxToggleItem",
  props: /* @__PURE__ */ mergeModels({
    disabled: {
      type: Boolean,
      default: false
    }
  }, {
    "modelValue": { type: Boolean, default: false },
    "modelModifiers": {}
  }),
  emits: ["update:modelValue"],
  setup(__props) {
    const model = useModel(__props, "modelValue");
    const props = __props;
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("label", {
        class: normalizeClass(["switch", { "disabled": props.disabled }])
      }, [
        createBaseVNode("input", {
          type: "checkbox",
          checked: model.value,
          disabled: props.disabled,
          onChange: _cache[0] || (_cache[0] = withModifiers(($event) => model.value = !model.value, ["stop"]))
        }, null, 40, _hoisted_1),
        _cache[1] || (_cache[1] = createBaseVNode("span", { class: "slider round" }, [
          createBaseVNode("span", { class: "checked-mark" })
        ], -1))
      ], 2);
    };
  }
};
const ToggleItem = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-1fa7ecc2"]]);
export {
  ToggleItem as default
};
