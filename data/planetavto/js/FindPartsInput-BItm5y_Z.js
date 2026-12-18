!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "b47b43cb-6e49-4dcf-b369-9082cd287e3b", e._sentryDebugIdIdentifier = "sentry-dbid-b47b43cb-6e49-4dcf-b369-9082cd287e3b");
  } catch (e2) {
  }
})();
import { a_ as _export_sfc, b8 as useNuxtApp, b1 as openBlock, be as createBlock, bW as withModifiers, b0 as unref, bp as ref, cG as debounce } from "./entry-BT7JN4QJ.js";
import _sfc_main$1 from "./ItemTemplateString-DcUD7aLE.js";
import { N as NewVueSuggestion } from "./NewVueSuggestion-_QEX_faZ.js";
const _sfc_main = {
  __name: "AutoPartsFindPartsInput",
  props: {
    placeholder: { type: String, default: "" },
    text: { type: String, default: "" }
  },
  emits: ["input", "add", "clearErrors"],
  setup(__props, { expose: __expose, emit: __emit }) {
    const { $api } = useNuxtApp();
    const emit = __emit;
    const props = __props;
    const part = ref(null);
    const parts = ref([]);
    const onChangeDebounced = debounce((value) => {
      search(value);
    }, 600);
    const search = async (text) => {
      if (text && text.length > 1) {
        parts.value = await $api.get(`/api/v1/search/category/?q=${text}`);
      } else {
        parts.value = [];
      }
      emit("input", text);
    };
    const setLabel = (value) => {
      return value;
    };
    const selected = (value) => {
      if (value) {
        emit("input", value);
      }
    };
    const onKeyDown = () => {
      emit("add");
    };
    __expose({
      part
    });
    return (_ctx, _cache) => {
      return openBlock(), createBlock(NewVueSuggestion, {
        ref_key: "part",
        ref: part,
        tabindex: "-1",
        items: unref(parts),
        setLabel,
        itemTemplate: _sfc_main$1,
        class: "address-search__street-input",
        placeholder: props.placeholder,
        inputClasses: "input-default-style",
        value: props.text,
        size: "large",
        onOnInputChange: unref(onChangeDebounced),
        onClick: _cache[0] || (_cache[0] = withModifiers(($event) => _ctx.$emit("clearErrors"), ["prevent"])),
        onOnClick: _cache[1] || (_cache[1] = ($event) => _ctx.$emit("clearErrors", 3)),
        onOnItemSelected: _cache[2] || (_cache[2] = (item) => selected(item)),
        onOnEnter: onKeyDown
      }, null, 8, ["items", "placeholder", "value", "onOnInputChange"]);
    };
  }
};
const FindPartsInput = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-52987ea3"]]);
export {
  FindPartsInput as default
};
