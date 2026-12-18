!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "b45285bb-81c9-4a38-9013-5f3a98ea902e", e._sentryDebugIdIdentifier = "sentry-dbid-b45285bb-81c9-4a38-9013-5f3a98ea902e");
  } catch (e2) {
  }
})();
import { M as MERCHANT_ID } from "./constants-BIv1JlXz.js";
import { b1 as openBlock, b2 as createElementBlock, b0 as unref } from "./entry-BT7JN4QJ.js";
const _hoisted_1$1 = ["merchant-id", "amount", "size"];
const _sfc_main$1 = {
  __name: "WidgetYandexPayBadge",
  props: {
    price: {
      type: Number,
      default: 0
    },
    size: {
      type: String,
      default: "s"
    }
  },
  setup(__props) {
    const props = __props;
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("yandex-pay-badge", {
        "merchant-id": unref(MERCHANT_ID),
        type: "ultimate",
        amount: props.price,
        size: props.size,
        variant: "default",
        theme: "light",
        align: "left",
        source: "main"
      }, null, 8, _hoisted_1$1);
    };
  }
};
const _hoisted_1 = ["amount", "size", "merchant-id"];
const _sfc_main = {
  __name: "WidgetYandexSplitBadge",
  props: {
    price: {
      type: Number,
      default: 0
    },
    size: {
      type: String,
      default: "s"
    }
  },
  setup(__props) {
    const props = __props;
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("yandex-pay-badge", {
        type: "bnpl",
        amount: props.price,
        size: props.size,
        variant: "detailed",
        color: "primary",
        "merchant-id": unref(MERCHANT_ID)
      }, null, 8, _hoisted_1);
    };
  }
};
export {
  _sfc_main$1 as _,
  _sfc_main as a
};
