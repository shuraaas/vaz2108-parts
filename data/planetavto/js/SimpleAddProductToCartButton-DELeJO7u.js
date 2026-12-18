!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "b0669b7b-0aee-4e5c-af7a-834fad60879c", e._sentryDebugIdIdentifier = "sentry-dbid-b0669b7b-0aee-4e5c-af7a-834fad60879c");
  } catch (e2) {
  }
})();
import { b1 as openBlock, b2 as createElementBlock, b9 as createVNode, bn as withCtx, bo as createTextVNode, bb as toDisplayString, be as createBlock, ba as IconBase, bE as UiButton } from "./entry-BT7JN4QJ.js";
const _hoisted_1 = { class: "simple-product-buy-button" };
const _sfc_main = {
  __name: "ButtonsSimpleAddProductToCartButton",
  props: {
    countProductsInCart: {
      type: Number,
      default: 0
    },
    isDisabled: {
      type: Boolean,
      default: false
    },
    size: {
      type: String,
      default: "m"
    }
  },
  setup(__props) {
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createVNode(UiButton, {
          isFullSize: "",
          size: __props.size,
          buttonStyle: __props.countProductsInCart === 0 ? "main" : "outline",
          disabled: __props.isDisabled,
          type: "subdued"
        }, {
          icon_before: withCtx(() => [
            __props.countProductsInCart === 0 ? (openBlock(), createBlock(IconBase, {
              key: 0,
              name: "shop/cart"
            })) : (openBlock(), createBlock(IconBase, {
              key: 1,
              name: "shop/cart-left-check"
            }))
          ]),
          default: withCtx(() => [
            createTextVNode(" " + toDisplayString(__props.countProductsInCart === 0 ? "В корзину" : "В корзине"), 1)
          ]),
          _: 1
        }, 8, ["size", "buttonStyle", "disabled"])
      ]);
    };
  }
};
export {
  _sfc_main as default
};
