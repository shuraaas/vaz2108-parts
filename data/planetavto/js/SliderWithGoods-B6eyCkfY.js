!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "237f48a7-905a-46ad-b5bc-7af79fb5fcdc", e._sentryDebugIdIdentifier = "sentry-dbid-237f48a7-905a-46ad-b5bc-7af79fb5fcdc");
  } catch (e2) {
  }
})();
import { S as SnapSlider } from "./SnapSlider-Cg-88H1C.js";
import { a_ as _export_sfc, b1 as openBlock, b2 as createElementBlock, bb as toDisplayString, b4 as createCommentVNode, b9 as createVNode, bn as withCtx, bw as renderSlot } from "./entry-BT7JN4QJ.js";
import "./index-BnLpXmhS.js";
const _hoisted_1 = { class: "slider-with-goods" };
const _hoisted_2 = {
  key: 0,
  class: "slider-with-goods__title title-h2-primary"
};
const _sfc_main = {
  __name: "SlidersSliderWithGoods",
  props: {
    title: { type: String, default: () => null },
    draggable: { type: Boolean, default: false },
    sliderButton: { type: Boolean, default: true },
    buttonSize: { type: String, default: "md" }
  },
  setup(__props) {
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        __props.title ? (openBlock(), createElementBlock("h3", _hoisted_2, toDisplayString(__props.title), 1)) : createCommentVNode("", true),
        createVNode(SnapSlider, {
          buttonSize: __props.buttonSize,
          sliderButton: __props.sliderButton,
          draggable: __props.draggable
        }, {
          default: withCtx(() => [
            renderSlot(_ctx.$slots, "default", {}, void 0, true)
          ]),
          _: 3
        }, 8, ["buttonSize", "sliderButton", "draggable"])
      ]);
    };
  }
};
const SliderWithGoods = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-33ba3ce8"]]);
export {
  SliderWithGoods as default
};
