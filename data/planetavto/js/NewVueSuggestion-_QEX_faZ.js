!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "38fef215-8d53-43f4-ba2e-d30125dd7b11", e._sentryDebugIdIdentifier = "sentry-dbid-38fef215-8d53-43f4-ba2e-d30125dd7b11");
  } catch (e2) {
  }
})();
import { a_ as _export_sfc, bi as onMounted, bI as watch, b1 as openBlock, b2 as createElementBlock, b3 as createBaseVNode, cH as withKeys, bW as withModifiers, bB as normalizeClass, be as createBlock, ba as IconBase, b4 as createCommentVNode, bn as withCtx, bb as toDisplayString, bO as Transition, bl as Fragment, bm as renderList, bR as resolveDynamicComponent, bp as ref } from "./entry-BT7JN4QJ.js";
const _hoisted_1 = {
  ref: "vueSuggestion",
  class: "vue-suggestion"
};
const _hoisted_2 = { class: "vue-suggestion__input-group" };
const _hoisted_3 = ["value", "disabled", "tabindex", "placeholder", "onKeydown"];
const _hoisted_4 = { class: "vue-suggestion__error-text body-badge-primary-sm" };
const _hoisted_5 = {
  key: 0,
  class: "vue-suggestion__list"
};
const _hoisted_6 = ["onClick", "onMouseover"];
const _sfc_main = {
  __name: "CommonNewVueSuggestion",
  props: {
    itemTemplate: { type: Object, required: true },
    minLen: { type: Number, default: 2 },
    value: { type: [Object, String, Number], default: null },
    setLabel: { type: Function, default: (item) => item },
    items: { type: Array, default: () => [] },
    disabled: { type: Boolean, default: false },
    placeholder: { type: String, default: "" },
    showArrow: { type: Boolean, default: false },
    tabindex: { type: String, default: "-1" },
    size: {
      type: String,
      default: "medium",
      validator: (value) => ["large", "medium", "small"].includes(value)
    },
    // есть в дизайне, но пока не используется нигда
    state: {
      type: String,
      default: "default",
      validator: (value) => ["default", "invalid", "error"].includes(value)
    },
    errorText: {
      type: String,
      default: ""
    }
  },
  emits: ["onInputChange", "focus", "blur", "onItemSelected", "input", "keyUp", "keyDown", "onEnter", "onEnterWithoutItems", "onclick"],
  setup(__props, { expose: __expose, emit: __emit }) {
    const emit = __emit;
    const props = __props;
    const inputRef = ref(null);
    const searchText = ref("");
    const showList = ref(false);
    const cursor = ref(0);
    const selectedValue = ref(null);
    onMounted(() => {
      if (props.value) {
        searchText.value = props.setLabel(props.value);
      }
    });
    watch(() => props.value, (value) => {
      if (!value) {
        return;
      }
      searchText.value = props.setLabel(value);
    }, { deep: true });
    watch(() => props.items.length, () => {
      showList.value = isAbleToShowList();
    });
    const inputChange = (event) => {
      searchText.value = event.target.value;
      showList.value = isAbleToShowList();
      cursor.value = -1;
      emit("onInputChange", searchText.value);
    };
    const isAbleToShowList = () => {
      return (searchText.value || "").length >= props.minLen && props.items.length > 0;
    };
    const onFocus = () => {
      emit("focus", searchText.value);
      inputRef.value?.focus();
      showList.value = !!props.items.length;
    };
    const onBlur = () => {
      emit("blur", searchText.value);
      setTimeout(() => {
        showList.value = false;
      }, 200);
    };
    const selectItem = (item) => {
      if (item) {
        searchText.value = props.setLabel(item);
        emit("onItemSelected", item);
        showList.value = false;
      }
      emit("input", item);
      showList.value = false;
      selectedValue.value = item;
    };
    const onKeyUp = () => {
      emit("keyUp", searchText.value);
      if (cursor.value > 0) {
        cursor.value -= 1;
      }
    };
    const onKeyDown = (e) => {
      emit("keyDown", searchText.value);
      emit("keydown", e);
      if (cursor.value < props.items.length - 1) {
        cursor.value += 1;
      }
    };
    const onKeyEnter = () => {
      if (showList.value && props.items[cursor.value]) {
        selectItem(props.items[cursor.value]);
        showList.value = false;
      }
      emit("onEnter", props.items[cursor.value]);
      if (cursor.value < 0) {
        emit("onEnterWithoutItems", searchText.value);
        showList.value = false;
      }
    };
    __expose({
      inputRef,
      onFocus
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createBaseVNode("div", _hoisted_2, [
          createBaseVNode("input", {
            ref_key: "inputRef",
            ref: inputRef,
            autocomplete: "nope",
            value: searchText.value,
            disabled: __props.disabled,
            class: normalizeClass(["title-h3-cardname-secondary vue-suggestion__input", `vue-suggestion__input--${__props.size} vue-suggestion__input--${__props.state}`]),
            type: "text",
            tabindex: __props.tabindex,
            autofocus: false,
            placeholder: __props.placeholder,
            onContextmenu: withModifiers(() => false, ["prevent"]),
            onClick: _cache[0] || (_cache[0] = withModifiers(($event) => _ctx.$emit("onclick"), ["prevent"])),
            onBlur,
            onFocus,
            onInput: inputChange,
            onKeydown: [
              withKeys(withModifiers(onKeyEnter, ["prevent"]), ["enter"]),
              withKeys(withModifiers(onKeyUp, ["prevent"]), ["up"]),
              withKeys(withModifiers(onKeyDown, ["prevent"]), ["down"])
            ]
          }, null, 42, _hoisted_3),
          __props.showArrow ? (openBlock(), createBlock(IconBase, {
            key: 0,
            class: normalizeClass(["vue-suggestion__arrow", [{ "is-disabled": __props.disabled }, __props.size]]),
            name: "arrows/sort",
            width: 20,
            height: 20
          }, null, 8, ["class"])) : createCommentVNode("", true),
          __props.errorText.length ? (openBlock(), createBlock(Transition, {
            key: 1,
            name: "fade"
          }, {
            default: withCtx(() => [
              createBaseVNode("p", _hoisted_4, toDisplayString(__props.errorText), 1)
            ]),
            _: 1
          })) : createCommentVNode("", true)
        ]),
        showList.value ? (openBlock(), createElementBlock("ul", _hoisted_5, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(__props.items, (item, i) => {
            return openBlock(), createElementBlock("li", {
              key: i,
              class: normalizeClass([{ "is-active": item === selectedValue.value, "is-hover": i === cursor.value }, "vue-suggestion__list-item title-h3-cardname-secondary"]),
              onClick: ($event) => selectItem(item),
              onMouseover: ($event) => cursor.value = i
            }, [
              (openBlock(), createBlock(resolveDynamicComponent(__props.itemTemplate), { item }, null, 8, ["item"]))
            ], 42, _hoisted_6);
          }), 128))
        ])) : createCommentVNode("", true)
      ], 512);
    };
  }
};
const NewVueSuggestion = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-1b460594"]]);
export {
  NewVueSuggestion as N
};
