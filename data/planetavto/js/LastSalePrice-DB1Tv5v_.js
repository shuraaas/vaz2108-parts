!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "3329e445-81d5-40c9-a960-fac2fd20be1c", e._sentryDebugIdIdentifier = "sentry-dbid-3329e445-81d5-40c9-a960-fac2fd20be1c");
  } catch (e2) {
  }
})();
import { a_ as _export_sfc, b1 as openBlock, b2 as createElementBlock, b3 as createBaseVNode, bB as normalizeClass, bb as toDisplayString, b0 as unref, bd as computed } from "./entry-BT7JN4QJ.js";
const _hoisted_1 = { class: "left-column__price Price old-price-wrapper" };
const _hoisted_2 = { class: "title-h3-cardname-secondary sticker" };
const _hoisted_3 = { class: "text" };
const _sfc_main = {
  __name: "LastSalePrice",
  props: {
    product: { type: Object, default: () => ({}) }
  },
  setup(__props) {
    const props = __props;
    const priceText = computed(() => {
      const lastPrice = props.product.sort_price;
      if (lastPrice) {
        return `Последняя цена продажи ${lastPrice} ₽`;
      }
      return "Последняя цена продажи не указана";
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createBaseVNode("div", {
          class: normalizeClass(["price-text", { "multiplicity-margin": __props.product.multiplicity > 1 }])
        }, " Товар раскупили ", 2),
        createBaseVNode("div", _hoisted_2, [
          createBaseVNode("div", _hoisted_3, toDisplayString(unref(priceText)), 1)
        ])
      ]);
    };
  }
};
const LastSalePrice = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-10577749"]]);
export {
  LastSalePrice as default
};
