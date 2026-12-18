!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "71b68be7-9a49-41a5-867f-46bb3e81a45c", e._sentryDebugIdIdentifier = "sentry-dbid-71b68be7-9a49-41a5-867f-46bb3e81a45c");
  } catch (e2) {
  }
})();
import { a_ as _export_sfc, bp as ref, bI as watch, b1 as openBlock, b2 as createElementBlock, b3 as createBaseVNode, bM as withDirectives, cy as vModelText, b0 as unref } from "./entry-BT7JN4QJ.js";
const _hoisted_1 = { class: "get-info-component_item" };
const _hoisted_2 = { class: "get-info-component_item" };
const _sfc_main = {
  __name: "GetInfoAboutUserComponent",
  props: {
    initialName: { type: String, required: true },
    initialEmail: { type: String, required: true }
  },
  emits: ["getInfo"],
  setup(__props, { emit: __emit }) {
    const emit = __emit;
    const props = __props;
    const getInfoComponent = ref(null);
    const form = ref({
      name: props.initialName,
      email: props.initialEmail
    });
    watch(form, () => {
      emit("getInfo", form.value);
    }, { deep: true });
    const focus = () => {
      getInfoComponent.value.style = " box-shadow: 0 0 0 1px $color-default-border-accent-primary ;border-color: $color-default-border-accent-primary";
    };
    const blur = () => {
      getInfoComponent.value.style = "";
    };
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        ref_key: "getInfoComponent",
        ref: getInfoComponent,
        class: "get-info-component d-flex flex-column"
      }, [
        createBaseVNode("div", _hoisted_1, [
          withDirectives(createBaseVNode("input", {
            "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => unref(form).email = $event),
            type: "text",
            placeholder: "Эл. почта:",
            class: "body-badge-primary-md get-info-component_item__email",
            onFocus: focus,
            onBlur: blur
          }, null, 544), [
            [vModelText, unref(form).email]
          ])
        ]),
        createBaseVNode("div", _hoisted_2, [
          withDirectives(createBaseVNode("input", {
            "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => unref(form).name = $event),
            type: "text",
            placeholder: "Имя · Фамилия",
            class: "body-badge-primary-md get-info-component_item__name",
            onFocus: focus,
            onBlur: blur
          }, null, 544), [
            [vModelText, unref(form).name]
          ])
        ])
      ], 512);
    };
  }
};
const GetInfoAboutUserComponent = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-9a2c946c"]]);
export {
  GetInfoAboutUserComponent as default
};
