const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./PageViewIndexProductItem-CQgqtLno.js","./entry-BT7JN4QJ.js","./entry.DbKq0CpN.css","./_virtual_public-DGZl7XQh.js","./index-BnLpXmhS.js","./useAction-1qVfefkp.js","./useAction.BGK1Cu5X.css","./ProductItemSales-D2F5jY4H.js","./WidgetYandexSplitBadge-BHPL06pQ.js","./constants-BIv1JlXz.js","./ProductItemSales.CC-42-Qy.css","./useGoogleAnalytics-BRZ8UdBL.js","./PageViewIndexProductItem.CQ1fGvDW.css","./ProductItemBanner-BiqYsJwN.js","./NuxtImg-DZ3OL-as.js","./nuxt-link-CYdWmpzJ.js","./Tooltip-BDJjs5Ga.js","./index-BnYK4g_T.js","./Tooltip.CvRHRvAy.css","./ProductItemBanner.DtjAqmwu.css"])))=>i.map(i=>d[i]);
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "8e49c7a5-cebe-4b7c-bc6c-65682a96f89d", e._sentryDebugIdIdentifier = "sentry-dbid-8e49c7a5-cebe-4b7c-bc6c-65682a96f89d");
  } catch (e2) {
  }
})();
import { b5 as defineComponent, b1 as openBlock, b2 as createElementBlock, b9 as createVNode, bn as withCtx, bl as Fragment, bm as renderList, be as createBlock, bR as resolveDynamicComponent, b0 as unref, bt as defineAsyncComponent, bu as __vitePreload } from "./entry-BT7JN4QJ.js";
import SliderWithGoods from "./SliderWithGoods-B6eyCkfY.js";
import { u as useAnyQuery } from "./useAnyQuery-_QlrbvJq.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "PageViewIndexProductSlider",
  props: {
    typeProductCard: { default: "default" },
    selection: {},
    withCompareBtn: { type: Boolean, default: true },
    anyRecs: { default: () => ({
      isAnyRecs: false,
      strategyMessage: "",
      placement: "",
      strategyName: "",
      products: []
    }) }
  },
  setup(__props) {
    const PageViewIndexProductItem = defineAsyncComponent(() => __vitePreload(() => import("./PageViewIndexProductItem-CQgqtLno.js"), true ? __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12]) : void 0, import.meta.url));
    const ProductItemBanner = defineAsyncComponent(() => __vitePreload(() => import("./ProductItemBanner-BiqYsJwN.js"), true ? __vite__mapDeps([13,14,1,2,15,16,17,18,19]) : void 0, import.meta.url));
    const props = __props;
    const getOnlyTrueItems = (array) => {
      return array.filter((i) => i);
    };
    const { anyRecsWidgetClickEvent, anyRecsAddToCartClickEvent } = useAnyQuery();
    const onAddProductToCart = (product) => {
      if (props.anyRecs.isAnyRecs) {
        anyRecsAddToCartClickEvent({
          sku: ["recsClick", props.anyRecs.strategyMessage, props.anyRecs.placement, props.anyRecs.strategyName].join("|"),
          productId: String(product.id),
          price: product.price,
          productName: product.name
        });
      }
    };
    const onProductClick = (product) => {
      if (props.anyRecs.isAnyRecs) {
        anyRecsWidgetClickEvent({
          widgetType: "RECS_CLICK",
          strategy: [props.anyRecs.strategyMessage, props.anyRecs.placement, props.anyRecs.strategyName].join("|"),
          pageProducts: props.anyRecs.products.map((product2) => String(product2.id)),
          pageNumber: null,
          productId: product.id,
          position: props.anyRecs.products.findIndex((pr) => String(pr.id) === String(product.id)) + 1 || null
        });
      }
    };
    const onWishlistClick = (product) => {
      if (props.anyRecs.isAnyRecs) {
        anyRecsWidgetClickEvent({
          widgetType: "RECS_FAVORITE_CLICK",
          strategy: [props.anyRecs.strategyMessage, props.anyRecs.placement, props.anyRecs.strategyName].join("|"),
          pageProducts: props.anyRecs.products.map((product2) => String(product2.id)),
          pageNumber: null,
          productId: product.id,
          position: props.anyRecs.products.findIndex((pr) => String(pr.id) === String(product.id)) + 1 || null
        });
      }
    };
    const onComparissonClick = (product) => {
      if (props.anyRecs.isAnyRecs) {
        anyRecsWidgetClickEvent({
          widgetType: "RECS_COMPARE_CLICK",
          strategy: [props.anyRecs.strategyMessage, props.anyRecs.placement, props.anyRecs.strategyName].join("|"),
          pageProducts: props.anyRecs.products.map((product2) => String(product2.id)),
          pageNumber: null,
          productId: product.id,
          position: props.anyRecs.products.findIndex((pr) => String(pr.id) === String(product.id)) + 1 || null
        });
      }
    };
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", null, [
        createVNode(SliderWithGoods, {
          id: `${__props.selection.alias}_${__props.selection.id}`,
          title: __props.selection.name,
          "data-test-id": "index-page-personal-products"
        }, {
          default: withCtx(() => [
            (openBlock(true), createElementBlock(Fragment, null, renderList(getOnlyTrueItems(__props.selection.products), (product, i) => {
              return openBlock(), createBlock(resolveDynamicComponent(product.type === "banner" ? unref(ProductItemBanner) : unref(PageViewIndexProductItem)), {
                key: product.id || `action-${i}-${product.actionId}`,
                product,
                withCompareBtn: __props.withCompareBtn,
                class: "scroll-snap-slide",
                onOnAddProductToCart: onAddProductToCart,
                onOnProductClick: onProductClick,
                onOnWishlistClick: onWishlistClick,
                onOnComparissonClick: onComparissonClick
              }, null, 40, ["product", "withCompareBtn"]);
            }), 128))
          ]),
          _: 1
        }, 8, ["id", "title"])
      ]);
    };
  }
});
export {
  _sfc_main as _
};
