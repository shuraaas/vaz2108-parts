!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "67997940-f7b0-4478-8380-b9def2e6965f", e._sentryDebugIdIdentifier = "sentry-dbid-67997940-f7b0-4478-8380-b9def2e6965f");
  } catch (e2) {
  }
})();
import { a_ as _export_sfc, bx as useModel, b1 as openBlock, b2 as createElementBlock, bM as withDirectives, b0 as unref, bW as withModifiers, bL as normalizeStyle, bB as normalizeClass, b3 as createBaseVNode, bb as toDisplayString, b9 as createVNode, ba as IconBase, bn as withCtx, bl as Fragment, bm as renderList, dq as vModelRadio, b4 as createCommentVNode, bO as Transition, cV as mergeModels, bp as ref, bd as computed } from "./entry-BT7JN4QJ.js";
import { v as vOnClickOutside } from "./index-BnYK4g_T.js";
const _hoisted_1 = { class: "custom-select__selected-value" };
const _hoisted_2 = ["onClick"];
const _hoisted_3 = ["id", "value"];
const _hoisted_4 = ["for"];
const _sfc_main = {
  __name: "UiSimpleSelect",
  props: /* @__PURE__ */ mergeModels({
    options: {
      type: Array,
      required: true
    },
    width: {
      type: String,
      default: "200px"
    },
    placeholder: {
      type: String,
      default: "Выберите"
    },
    size: {
      type: String,
      default: "m",
      validator: (value) => ["s", "m", "l"].includes(value)
    },
    isDisabled: {
      type: Boolean,
      default: false
    }
  }, {
    "modelValue": {
      default: null
    },
    "modelModifiers": {}
  }),
  emits: /* @__PURE__ */ mergeModels(["select"], ["update:modelValue"]),
  setup(__props, { emit: __emit }) {
    const emit = __emit;
    const props = __props;
    const isDropdownVisible = ref(false);
    const dropdown = ref(null);
    const selectedOption = useModel(__props, "modelValue");
    const toggleOptionSelect = (option) => {
      selectedOption.value = option;
      emit("select", option);
      isDropdownVisible.value = false;
    };
    const mappedSelectedOption = computed(() => {
      return selectedOption.value?.name || selectedOption.value || props.placeholder;
    });
    const onClickOut = () => {
      isDropdownVisible.value = false;
    };
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        ref_key: "dropdown",
        ref: dropdown,
        class: "custom-select",
        style: normalizeStyle({ width: __props.width })
      }, [
        withDirectives((openBlock(), createElementBlock("button", {
          class: normalizeClass(["custom-select__button title-h3-cardname-secondary", [`custom-select__button_${__props.size}`, { "is-disabled": __props.isDisabled }]]),
          style: normalizeStyle({ width: __props.width }),
          role: "combobox",
          "aria-labelledby": "select button",
          "aria-haspopup": "listbox",
          "aria-expanded": "false",
          "aria-controls": "select-dropdown",
          onClick: _cache[0] || (_cache[0] = withModifiers(($event) => isDropdownVisible.value = !isDropdownVisible.value, ["stop"]))
        }, [
          createBaseVNode("span", _hoisted_1, toDisplayString(mappedSelectedOption.value), 1),
          createVNode(IconBase, {
            class: "custom-select__arrow",
            name: "arrows/sort",
            width: 20,
            height: 20
          })
        ], 6)), [
          [unref(vOnClickOutside), onClickOut]
        ]),
        createVNode(Transition, { name: "fade" }, {
          default: withCtx(() => [
            isDropdownVisible.value ? (openBlock(), createElementBlock("ul", {
              key: 0,
              id: "select-dropdown",
              class: "custom-select__dropdown",
              style: normalizeStyle({ maxWidth: __props.width }),
              role: "listbox"
            }, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(__props.options, (option) => {
                return openBlock(), createElementBlock("li", {
                  key: option.id,
                  class: normalizeClass(["custom-select__option", { "is-selected": option.name === selectedOption.value?.name }]),
                  role: "option",
                  onClick: ($event) => toggleOptionSelect(option)
                }, [
                  withDirectives(createBaseVNode("input", {
                    "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => selectedOption.value = $event),
                    id: option.id,
                    class: "custom-select__input",
                    type: "radio",
                    name: "options",
                    value: option
                  }, null, 8, _hoisted_3), [
                    [vModelRadio, selectedOption.value]
                  ]),
                  createBaseVNode("label", {
                    class: "custom-select__label title-h3-cardname-secondary",
                    for: option.id
                  }, toDisplayString(option.name || option), 9, _hoisted_4)
                ], 10, _hoisted_2);
              }), 128))
            ], 4)) : createCommentVNode("", true)
          ]),
          _: 1
        })
      ], 4);
    };
  }
};
const UiSimpleSelect = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-7fa5e590"]]);
export {
  UiSimpleSelect as U
};
