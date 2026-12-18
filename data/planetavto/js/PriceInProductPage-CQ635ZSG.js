!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "b3e5dd13-386b-43bf-af44-49fe7e622221", e._sentryDebugIdIdentifier = "sentry-dbid-b3e5dd13-386b-43bf-af44-49fe7e622221");
  } catch (e2) {
  }
})();
import { O as OldPrice } from "./OldPrice-BN6fOF7q.js";
import _sfc_main$1 from "./DiscountLabel-p-M-Wois.js";
import { c as currency } from "./text-CsB_KjQS.js";
import { b1 as openBlock, b2 as createElementBlock, b3 as createBaseVNode, b0 as unref, be as createBlock, bn as withCtx, bo as createTextVNode, bb as toDisplayString, b4 as createCommentVNode, bl as Fragment, bB as normalizeClass, bd as computed } from "./entry-BT7JN4QJ.js";
const _hoisted_1 = { class: "left-column__price Price" };
const _hoisted_2 = { class: "good-item-list-price" };
const _hoisted_3 = { class: "multiplicity-sticker title-h3-cardname-secondary pointer" };
const _hoisted_4 = { class: "multiplicity-description body-buttons-secondary-reg" };
const _sfc_main = {
  __name: "PriceInProductPage",
  props: {
    product: { type: Object, default: () => ({}) },
    showPriceForItem: { type: Boolean, default: false },
    showMultiplicity: { type: Boolean, default: true },
    isMobile: { type: Boolean, default: false }
  },
  setup(__props) {
    const props = __props;
    const displayOldPrice = computed(() => {
      return props.product.old_price > 0 && props.product.old_price > props.product.price && Math.floor((1 - props.product.price / props.product.old_price) * 100) >= 3;
    });
    const price = computed(() => {
      return props.showPriceForItem ? props.product.price : props.product.price * props.product.multiplicity;
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createBaseVNode("div", _hoisted_2, [
          unref(displayOldPrice) ? (openBlock(), createBlock(OldPrice, {
            key: 0,
            class: "mr15px"
          }, {
            default: withCtx(() => [
              createTextVNode(toDisplayString(unref(currency)(__props.product.old_price)), 1)
            ]),
            _: 1
          })) : createCommentVNode("", true),
          __props.product.old_price > __props.product.price && !__props.isMobile && unref(displayOldPrice) ? (openBlock(), createBlock(unref(_sfc_main$1), {
            key: 1,
            oldPrice: __props.product.old_price,
            price: __props.product.price,
            isAbsolute: true
          }, null, 8, ["oldPrice", "price"])) : createCommentVNode("", true)
        ]),
        createBaseVNode("div", {
          class: normalizeClass(["price-text", { "multiplicity-margin": __props.product.multiplicity > 1 }])
        }, [
          createTextVNode(toDisplayString(unref(currency)(unref(price))) + " ", 1),
          __props.product.multiplicity > 1 && __props.showMultiplicity ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
            createBaseVNode("div", _hoisted_3, toDisplayString(__props.showPriceForItem ? "Штука" : "Упаковка"), 1),
            createBaseVNode("div", _hoisted_4, " Продается упаковкой по " + toDisplayString(__props.product.multiplicity) + " шт ", 1)
          ], 64)) : createCommentVNode("", true)
        ], 2)
      ]);
    };
  }
};
export {
  _sfc_main as default
};
