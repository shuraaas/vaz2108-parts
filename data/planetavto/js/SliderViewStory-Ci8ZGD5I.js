!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "deef3455-7a68-474d-9c38-833dfd34e1bb", e._sentryDebugIdIdentifier = "sentry-dbid-deef3455-7a68-474d-9c38-833dfd34e1bb");
  } catch (e2) {
  }
})();
import { P as ProductItem } from "./ProductItem-YQrM_8OP.js";
import { _ as __nuxt_component_0 } from "./UiSlider-qQYqs2Vl.js";
import { b5 as defineComponent, cz as useCartStore, b0 as unref, b1 as openBlock, b2 as createElementBlock, b3 as createBaseVNode, b9 as createVNode, bn as withCtx, bl as Fragment, bm as renderList, be as createBlock, bB as normalizeClass, b4 as createCommentVNode, bd as computed, a_ as _export_sfc } from "./entry-BT7JN4QJ.js";
import "./_virtual_public-DGZl7XQh.js";
import "./index-BnLpXmhS.js";
import "./useAction-1qVfefkp.js";
import "./ProductItemSales-D2F5jY4H.js";
import "./WidgetYandexSplitBadge-BHPL06pQ.js";
import "./constants-BIv1JlXz.js";
import "./index-BnYK4g_T.js";
import "./useGoogleAnalytics-BRZ8UdBL.js";
const _hoisted_1 = {
  key: 0,
  id: "viewStoryGoods",
  class: "slider-view-story"
};
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "SliderViewStory",
  props: {
    withCompareBtn: { type: Boolean, default: true }
  },
  setup(__props) {
    const props = __props;
    const cartStore = useCartStore();
    const viewStory = computed(() => cartStore.viewStory);
    const storySorted = computed(() => Array.from(viewStory.value).reverse().slice(0, 10));
    const sliderOptions = {
      slides: {
        perView: "auto",
        spacing: 32
      }
    };
    return (_ctx, _cache) => {
      return unref(viewStory).length > 0 ? (openBlock(), createElementBlock("div", _hoisted_1, [
        _cache[0] || (_cache[0] = createBaseVNode("h3", { class: "slider-view-story__title title-h2-primary" }, " История просмотра ", -1)),
        createVNode(__nuxt_component_0, {
          controls: "",
          options: sliderOptions
        }, {
          default: withCtx(({ slideClass }) => [
            (openBlock(true), createElementBlock(Fragment, null, renderList(unref(storySorted), (product) => {
              return openBlock(), createBlock(ProductItem, {
                key: product.id,
                product,
                noDatesInButton: true,
                showMethod: "grid",
                class: normalizeClass([slideClass, "slider-view-story__slide"]),
                withCompareBtn: props.withCompareBtn,
                withAddBtn: false
              }, null, 8, ["product", "class", "withCompareBtn"]);
            }), 128))
          ]),
          _: 1
        })
      ])) : createCommentVNode("", true);
    };
  }
});
const SliderViewStory = /* @__PURE__ */ Object.assign(_export_sfc(_sfc_main, [["__scopeId", "data-v-c41cd623"]]), { __name: "SlidersSliderViewStory" });
export {
  SliderViewStory as default
};
