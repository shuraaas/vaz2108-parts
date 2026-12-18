!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "3a86c189-d2fc-42da-8853-0054010bf551", e._sentryDebugIdIdentifier = "sentry-dbid-3a86c189-d2fc-42da-8853-0054010bf551");
  } catch (e2) {
  }
})();
import { aZ as publicAssetsURL, a_ as _export_sfc, bI as watch, bi as onMounted, b1 as openBlock, b2 as createElementBlock, b3 as createBaseVNode, bl as Fragment, bm as renderList, b9 as createVNode, b0 as unref, bW as withModifiers, b4 as createCommentVNode, bo as createTextVNode, cj as nextTick, bp as ref } from "./entry-BT7JN4QJ.js";
import FindPartsInput from "./FindPartsInput-BItm5y_Z.js";
import "./ItemTemplateString-DcUD7aLE.js";
import "./NewVueSuggestion-_QEX_faZ.js";
const _imports_0 = publicAssetsURL("/images/icons/cart/delete-item.svg");
const _hoisted_1 = { class: "d-flex flex-wrap justify-content-end" };
const _hoisted_2 = { class: "input" };
const _hoisted_3 = ["onClick"];
const _sfc_main = {
  __name: "AutoPartsFindPartsComponent",
  props: {
    placeholder: { type: String, default: "Например, бампер передний" },
    initValue: { type: Array, default: () => [] }
  },
  emits: ["updateList"],
  setup(__props, { expose: __expose, emit: __emit }) {
    const emit = __emit;
    const props = __props;
    const partsList = ref([]);
    const errors = ref([]);
    const inputs = ref(null);
    watch(() => partsList, (value) => {
      emit("updateList", value);
    }, { deep: true });
    onMounted(() => {
      if (props.initValue.length) {
        partsList.value = props.initValue.map((value, idx) => ({
          id: idx,
          value: value.value,
          original: value.original
        }));
      } else {
        partsList.value = [{ id: 0, value: "", original: false }];
      }
    });
    const addItemInList = () => {
      const newId = partsList.value[partsList.value.length - 1].id + 1;
      partsList.value.push({ id: newId, value: "", original: false });
      nextTick(() => {
        const lastIndex = partsList.value.length - 1;
        const input = inputs.value?.[lastIndex];
        if (!input) return;
        input.part.onFocus();
      });
    };
    const removeItem = (id) => {
      if (partsList.value.length > 1) {
        errors.value = errors.value.filter((item) => item !== id);
        partsList.value = partsList.value.filter((item) => item.id !== id);
      } else {
        partsList.value[0].value = "";
      }
    };
    const clearError = (id) => {
      errors.value = errors.value.filter((item) => item !== id);
    };
    const inputHandler = (event, id) => {
      partsList.value[id].value = event;
    };
    const resetList = () => {
      partsList.value = [{ id: 0, value: "", original: false }];
    };
    __expose({
      resetList
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", null, [
        createBaseVNode("div", _hoisted_1, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(unref(partsList), (part, i) => {
            return openBlock(), createElementBlock("div", {
              key: part.id,
              class: "part mb5px"
            }, [
              createBaseVNode("div", _hoisted_2, [
                createVNode(unref(FindPartsInput), {
                  modelValue: part.value,
                  "onUpdate:modelValue": ($event) => part.value = $event,
                  ref_for: true,
                  ref_key: "inputs",
                  ref: inputs,
                  placeholder: __props.placeholder,
                  onClearError: clearError,
                  onAdd: addItemInList,
                  onInput: ($event) => inputHandler($event, i)
                }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder", "onInput"]),
                _cache[1] || (_cache[1] = createBaseVNode("datalist", null, [
                  createBaseVNode("option", null, "h")
                ], -1)),
                createBaseVNode("button", {
                  type: "button",
                  class: "delete",
                  onClick: withModifiers(($event) => removeItem(part.id), ["prevent"])
                }, [..._cache[0] || (_cache[0] = [
                  createBaseVNode("img", {
                    src: _imports_0,
                    alt: "удалить товар иконка"
                  }, null, -1)
                ])], 8, _hoisted_3)
              ]),
              createCommentVNode("", true)
            ]);
          }), 128))
        ]),
        createBaseVNode("button", {
          class: "add-item pointer body-badge-primary-md",
          type: "button",
          onClick: withModifiers(addItemInList, ["prevent"])
        }, [..._cache[2] || (_cache[2] = [
          createBaseVNode("span", { class: "add-item-plus" }, null, -1),
          createTextVNode(" Добавить ещё товар ", -1)
        ])])
      ]);
    };
  }
};
const FindPartsComponent = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-affa3068"]]);
export {
  FindPartsComponent as default
};
