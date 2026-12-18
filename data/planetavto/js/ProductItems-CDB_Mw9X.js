const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./YRMProductItem-CouteGir.js","./_virtual_public-DGZl7XQh.js","./entry-BT7JN4QJ.js","./entry.DbKq0CpN.css","./index-BnLpXmhS.js","./useAction-1qVfefkp.js","./useAction.BGK1Cu5X.css","./ProductItemSales-D2F5jY4H.js","./WidgetYandexSplitBadge-BHPL06pQ.js","./constants-BIv1JlXz.js","./ProductItemSales.CC-42-Qy.css","./ProductItem-YQrM_8OP.js","./index-BnYK4g_T.js","./useGoogleAnalytics-BRZ8UdBL.js","./ProductItem.BgAThycW.css","./YRMProductItem.Dd7bDlfX.css"])))=>i.map(i=>d[i]);
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "d3fc4036-82f5-4fc5-b72c-cec4dcb3008c", e._sentryDebugIdIdentifier = "sentry-dbid-d3fc4036-82f5-4fc5-b72c-cec4dcb3008c");
  } catch (e2) {
  }
})();
import { a_ as _export_sfc, b1 as openBlock, b2 as createElementBlock, bl as Fragment, bm as renderList, be as createBlock, bR as resolveDynamicComponent, b0 as unref, bB as normalizeClass, bt as defineAsyncComponent, bu as __vitePreload } from "./entry-BT7JN4QJ.js";
import { P as ProductItem } from "./ProductItem-YQrM_8OP.js";
import ProductItemBanner from "./ProductItemBanner-BiqYsJwN.js";
const _sfc_main = {
  __name: "CommonCatalogProductItemProductItems",
  props: {
    showMethod: {
      type: String,
      default: "grid"
    },
    fixed: {
      type: Boolean,
      default: false
    },
    isProductPage: {
      type: Boolean,
      default: false
    },
    products: {
      type: Array,
      default: () => []
    },
    isYRM: {
      type: Boolean,
      default: false
    }
  },
  emits: ["onAddProductToCart", "onProductClick", "onWishlistClick", "onComparissonClick"],
  setup(__props) {
    const YRMProductItem = defineAsyncComponent(() => __vitePreload(() => import("./YRMProductItem-CouteGir.js"), true ? __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15]) : void 0, import.meta.url));
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        class: normalizeClass(["product-items", {
          "is-product-page": __props.isProductPage,
          "is-fixed": __props.fixed,
          "is-list": __props.showMethod === "list"
        }])
      }, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(__props.products, (product, i) => {
          return openBlock(), createBlock(resolveDynamicComponent(product.type === "banner" ? ProductItemBanner : __props.isYRM ? unref(YRMProductItem) : ProductItem), {
            key: product.id || `action-${i}-${product.actionId}`,
            product,
            showMethod: __props.showMethod,
            onOnAddProductToCart: ($event) => _ctx.$emit("onAddProductToCart", product),
            onOnProductClick: ($event) => _ctx.$emit("onProductClick", product),
            onOnWishlistClick: ($event) => _ctx.$emit("onWishlistClick", product),
            onOnComparissonClick: ($event) => _ctx.$emit("onComparissonClick", product)
          }, null, 40, ["product", "showMethod", "onOnAddProductToCart", "onOnProductClick", "onOnWishlistClick", "onOnComparissonClick"]);
        }), 128))
      ], 2);
    };
  }
};
const ProductItems = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-69db6ff8"]]);
export {
  ProductItems as P
};
