!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "a56941ae-d908-4279-9113-7b56872574eb", e._sentryDebugIdIdentifier = "sentry-dbid-a56941ae-d908-4279-9113-7b56872574eb");
  } catch (e2) {
  }
})();
import { b1 as openBlock, b2 as createElementBlock, bb as toDisplayString, bl as Fragment, b3 as createBaseVNode, bB as normalizeClass } from "./entry-BT7JN4QJ.js";
const _hoisted_1 = {
  key: 0,
  class: "discount-calculated__content"
};
const _hoisted_2 = { class: "discount-calculated__content" };
const _sfc_main = {
  __name: "DiscountTagsDiscountLabel",
  props: {
    oldPrice: {
      type: Number,
      default: 0
    },
    price: {
      type: Number,
      default: 0
    },
    isMobile: {
      type: Boolean,
      default: false
    },
    isAbsolute: {
      type: Boolean,
      default: false
    },
    insideActions: {
      type: Boolean,
      default: false
    }
  },
  setup(__props) {
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        class: normalizeClass(["discount-calculated", [
          { "discount-calculated--mobile": __props.isMobile },
          { "discount-calculated--absolute": __props.isAbsolute }
        ]])
      }, [
        __props.insideActions ? (openBlock(), createElementBlock("div", _hoisted_1, " −" + toDisplayString(((1 - __props.price / __props.oldPrice) * 100).toFixed()) + "% ", 1)) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
          _cache[0] || (_cache[0] = createBaseVNode("div", { class: "discount-calculated__minus" }, null, -1)),
          createBaseVNode("div", _hoisted_2, toDisplayString(((1 - __props.price / __props.oldPrice) * 100).toFixed()) + "% ", 1)
        ], 64))
      ], 2);
    };
  }
};
export {
  _sfc_main as default
};
