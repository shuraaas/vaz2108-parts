!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "2ad2572c-8fe1-440c-8622-8e7ffafdaed7", e._sentryDebugIdIdentifier = "sentry-dbid-2ad2572c-8fe1-440c-8622-8e7ffafdaed7");
  } catch (e2) {
  }
})();
import { b5 as defineComponent, b1 as openBlock, b2 as createElementBlock, bl as Fragment, bm as renderList, bB as normalizeClass, b0 as unref, bb as toDisplayString, a_ as _export_sfc } from "./entry-BT7JN4QJ.js";
function getSortOptionKey(option) {
  return `${option.by}-${option.type}`;
}
function isSameSortOption(left, right) {
  return left.by === right.by && left.type === right.type;
}
const _hoisted_1 = { class: "sorter-options" };
const _hoisted_2 = ["onClick"];
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "SorterOptions",
  props: {
    options: {},
    sort: {}
  },
  emits: ["select"],
  setup(__props, { emit: __emit }) {
    const emit = __emit;
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(__props.options, (option) => {
          return openBlock(), createElementBlock("button", {
            key: unref(getSortOptionKey)(option),
            type: "button",
            class: normalizeClass(["sorter-options__option title-h3-cardname-primary", {
              "sorter-options__option--active": unref(isSameSortOption)(__props.sort, option)
            }]),
            onClick: ($event) => emit("select", option)
          }, toDisplayString(option.name), 11, _hoisted_2);
        }), 128))
      ]);
    };
  }
});
const SorterOptions = /* @__PURE__ */ Object.assign(_export_sfc(_sfc_main, [["__scopeId", "data-v-547e3b92"]]), { __name: "AppSorterOptions" });
export {
  SorterOptions as S
};
