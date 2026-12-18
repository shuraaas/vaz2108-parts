!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "4b5af382-80ac-4f0b-8702-9d507bb88469", e._sentryDebugIdIdentifier = "sentry-dbid-4b5af382-80ac-4f0b-8702-9d507bb88469");
  } catch (e2) {
  }
})();
import { a_ as _export_sfc, cz as useCartStore, cK as useUserStore, bi as onMounted, b1 as openBlock, b2 as createElementBlock, b3 as createBaseVNode, bo as createTextVNode, bl as Fragment, bm as renderList, bb as toDisplayString, b0 as unref, cH as withKeys, bW as withModifiers, bB as normalizeClass, bd as computed, bp as ref, cj as nextTick } from "./entry-BT7JN4QJ.js";
import { I as IMask } from "./index-BF2idxkc.js";
const _hoisted_1 = ["focus"];
const _hoisted_2 = { class: "phone-input__input" };
const _hoisted_3 = { class: "phone-input__mask" };
const _hoisted_4 = { style: { "color": "#787878" } };
const _hoisted_5 = ["disabled", "value"];
const _sfc_main = {
  __name: "CommonInputsPhoneInput",
  props: {
    disabled: {
      type: Boolean,
      default: false
    },
    inputVal: {
      type: String,
      default: ""
    }
  },
  emits: ["changeContent", "enterEmitter", "onFocus", "onBlur"],
  setup(__props, { emit: __emit }) {
    const emit = __emit;
    const props = __props;
    const cartStore = useCartStore();
    const userStore = useUserStore();
    const mask = ref({});
    const isFocused = ref(false);
    const inp = ref(null);
    const inputValue = computed({
      get: () => cartStore.selectedOrderData.phone,
      set: (v) => cartStore.SET_PHONE(v)
    });
    const emptyMask = computed(() => {
      const resMask = "7 (000) 000-00-00";
      return resMask.substring(maskedValue.value.length);
    });
    const maskedValue = computed(() => {
      switch (inputValue.value.length) {
        case 0:
          return "";
        case 1:
          return inputValue.value + " (";
        case 2:
        case 3:
          return inputValue.value.substring(0, 1) + " (" + inputValue.value.substring(1);
        case 4:
          return inputValue.value.substring(0, 1) + " (" + inputValue.value.substring(1) + ") ";
        case 5:
        case 6:
          return inputValue.value.substring(0, 1) + " (" + inputValue.value.substring(1, 4) + ") " + inputValue.value.substring(4);
        case 7:
          return inputValue.value.substring(0, 1) + " (" + inputValue.value.substring(1, 4) + ") " + inputValue.value.substring(4) + "-";
        case 8:
          return inputValue.value.substring(0, 1) + " (" + inputValue.value.substring(1, 4) + ") " + inputValue.value.substring(4, 7) + "-" + inputValue.value.substring(7, 9);
        case 9:
          return inputValue.value.substring(0, 1) + " (" + inputValue.value.substring(1, 4) + ") " + inputValue.value.substring(4, 7) + "-" + inputValue.value.substring(7, 9) + "-";
        case 10:
          return inputValue.value.substring(0, 1) + " (" + inputValue.value.substring(1, 4) + ") " + inputValue.value.substring(4, 7) + "-" + inputValue.value.substring(7, 9) + "-" + inputValue.value.substring(9, 10);
        case 11:
          return inputValue.value.substring(0, 1) + " (" + inputValue.value.substring(1, 4) + ") " + inputValue.value.substring(4, 7) + "-" + inputValue.value.substring(7, 9) + "-" + inputValue.value.substring(9, 11);
        default:
          return inputValue.value.substring(0, 1) + " (" + inputValue.value.substring(1, 4) + ") " + inputValue.value.substring(4, 7) + "-" + inputValue.value.substring(7, 9) + "-" + inputValue.value.substring(9, 11);
      }
    });
    const maskedValueArr = computed(() => {
      return maskedValue.value.split("");
    });
    onMounted(async () => {
      mask.value = IMask(inp.value, {
        mask: "{7} (000) 000-00-00",
        lazy: true,
        // make placeholder always visible
        placeholderChar: "#"
        // defaults to '_'
      });
      await nextTick();
      if (props.inputVal.length) {
        inputValue.value = props.inputVal;
        mask.value.value = props.inputVal;
      } else if (userStore.user?.phone) {
        inputValue.value = userStore.user.phone;
        mask.value.value = userStore.user.phone;
        emit("changeContent", inputValue.value);
      } else if (cartStore.selectedOrderData.phone) {
        inputValue.value = cartStore.selectedOrderData.phone;
        mask.value.value = cartStore.selectedOrderData.phone;
        emit("changeContent", inputValue.value);
      } else {
        inputValue.value = "7";
        mask.value.value = "7 (";
      }
      inp.value?.focus();
    });
    const onInput = async (val) => {
      inputValue.value = val.replaceAll(/[^\d]/g, "");
      if (inputValue.value.length > 11) {
        inputValue.value = inputValue.value.substring(0, 11);
      }
      const splitted = inputValue.value.split("");
      if (+splitted[0] === 8) {
        splitted.splice(0, 1, 7);
      } else if (splitted.length && +splitted[0] !== 7) {
        splitted.unshift(7);
      }
      inputValue.value = splitted.join("");
      emit("changeContent", inputValue.value);
      mask.value.value = inputValue.value;
    };
    const onPaste = (e) => {
      onInput(
        String(e.clipboardData.getData("text")).replaceAll(/[^\d]/g, "")
      );
    };
    const onEnter = () => {
      if (inputValue.value.length === 11) {
        emit("enterEmitter");
      }
    };
    const onFocus = (focused) => {
      emit("onFocus");
      isFocused.value = focused;
    };
    const onBlur = () => {
      emit("onBlur");
    };
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        class: normalizeClass(["phone-input", { "phone-input--disabled": __props.disabled }]),
        focus: unref(isFocused)
      }, [
        createBaseVNode("div", _hoisted_2, [
          createBaseVNode("span", _hoisted_3, [
            _cache[2] || (_cache[2] = createTextVNode("Телефон: +", -1)),
            (openBlock(true), createElementBlock(Fragment, null, renderList(unref(maskedValueArr), (item, i) => {
              return openBlock(), createElementBlock("span", {
                key: i,
                class: "animation-fade-in"
              }, toDisplayString(item), 1);
            }), 128)),
            createBaseVNode("span", _hoisted_4, toDisplayString(unref(emptyMask)), 1)
          ]),
          createBaseVNode("input", {
            ref_key: "inp",
            ref: inp,
            disabled: __props.disabled,
            value: unref(mask).value,
            class: "phone-input__hidden-input",
            inputmode: "tel",
            onInput: _cache[0] || (_cache[0] = withModifiers(($event) => onInput($event.target.value), ["prevent"])),
            onPaste,
            onKeyup: withKeys(onEnter, ["enter"]),
            onFocus: _cache[1] || (_cache[1] = ($event) => onFocus(true)),
            onBlur
          }, null, 40, _hoisted_5)
        ])
      ], 10, _hoisted_1);
    };
  }
};
const PhoneInput = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-ce4dc0a3"]]);
export {
  PhoneInput as P
};
