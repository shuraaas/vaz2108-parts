const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./AppInfiniteScrollSentinel-BAZQkhkZ.js","./entry-BT7JN4QJ.js","./entry.DbKq0CpN.css","./AppInfiniteScrollSentinel.BZhGpxjh.css","./UiPagination-DQOpUCTH.js","./components-BSfyN-kK.js","./clientWidth-BOiVn1iI.js","./UiPagination.z_3KpW6H.css"])))=>i.map(i=>d[i]);
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "6c4130b9-50de-4aa8-b449-48c21e4fd4b7", e._sentryDebugIdIdentifier = "sentry-dbid-6c4130b9-50de-4aa8-b449-48c21e4fd4b7");
  } catch (e2) {
  }
})();
import { a_ as _export_sfc, bx as useModel, b1 as openBlock, b2 as createElementBlock, bl as Fragment, bm as renderList, be as createBlock, b0 as unref, b4 as createCommentVNode, bn as withCtx, b9 as createVNode, bE as UiButton, bo as createTextVNode, cV as mergeModels, bt as defineAsyncComponent, bu as __vitePreload, b8 as useNuxtApp } from "./entry-BT7JN4QJ.js";
import { _ as _sfc_main$1 } from "./ReviewItem-qKyriKaz.js";
import { _ as _sfc_main$2 } from "./LinkWithDomain-DDmhNreD.js";
const _hoisted_1 = { class: "review-list" };
const _sfc_main = {
  __name: "CommonReviewsReviewList",
  props: /* @__PURE__ */ mergeModels({
    enableInfinite: {
      type: Boolean,
      default: false
    },
    reviews: {
      type: Array,
      default: () => []
    },
    pagination: {
      type: Object,
      default: () => {
      }
    },
    reviewPageLink: {
      type: String,
      default: ""
    },
    productPageLink: {
      type: String,
      default: ""
    },
    product: {
      type: Object,
      default: () => {
      }
    },
    countProductsInCart: {
      type: Number,
      default: 0
    },
    showPriceForItem: {
      type: Boolean
    },
    availableToBuy: {
      type: Boolean,
      default: false
    },
    isMobile: {
      type: Boolean
    },
    image: {
      type: String,
      default: ""
    },
    isLoadingMore: {
      type: Boolean,
      default: false
    },
    loadedUpToPage: {
      type: Number,
      default: 1
    }
  }, {
    "withInfiniteScroll": { type: Boolean, default: false },
    "withInfiniteScrollModifiers": {}
  }),
  emits: /* @__PURE__ */ mergeModels(["changePage", "addToCart", "showMore"], ["update:withInfiniteScroll"]),
  setup(__props, { emit: __emit }) {
    const AppInfiniteScrollSentinel = defineAsyncComponent(() => __vitePreload(() => import("./AppInfiniteScrollSentinel-BAZQkhkZ.js"), true ? __vite__mapDeps([0,1,2,3]) : void 0, import.meta.url));
    const Pagination = defineAsyncComponent(() => __vitePreload(() => import("./UiPagination-DQOpUCTH.js"), true ? __vite__mapDeps([4,5,1,2,6,7]) : void 0, import.meta.url));
    const emit = __emit;
    const withInfiniteScroll = useModel(__props, "withInfiniteScroll");
    const onChangePage = (event) => {
      emit("changePage", event);
    };
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(__props.reviews, (review) => {
          return openBlock(), createBlock(unref(_sfc_main$1), {
            key: review.id,
            class: "review-list__item",
            countProductsInCart: __props.countProductsInCart,
            showPriceForItem: __props.showPriceForItem,
            availableToBuy: __props.availableToBuy,
            isMobile: __props.isMobile,
            product: __props.product,
            review,
            image: __props.image,
            onAddToCart: _cache[0] || (_cache[0] = ($event) => _ctx.$emit("addToCart", $event))
          }, null, 8, ["countProductsInCart", "showPriceForItem", "availableToBuy", "isMobile", "product", "review", "image"]);
        }), 128)),
        __props.enableInfinite ? (openBlock(), createBlock(unref(AppInfiniteScrollSentinel), {
          key: 0,
          withInfiniteScroll: withInfiniteScroll.value,
          isLoadingMore: __props.isLoadingMore,
          loadedUpToPage: __props.loadedUpToPage,
          lastPage: __props.pagination.last_page,
          onShowMore: _cache[1] || (_cache[1] = ($event) => _ctx.$emit("showMore"))
        }, null, 8, ["withInfiniteScroll", "isLoadingMore", "loadedUpToPage", "lastPage"])) : createCommentVNode("", true),
        __props.pagination.last_page > 1 ? (openBlock(), createBlock(unref(Pagination), {
          key: 1,
          withInfiniteScroll: withInfiniteScroll.value,
          "onUpdate:withInfiniteScroll": _cache[2] || (_cache[2] = ($event) => withInfiniteScroll.value = $event),
          showInfiniteButton: __props.enableInfinite,
          lastPage: __props.pagination.last_page,
          page: __props.pagination.current_page,
          withLinks: false,
          onGoToPage: onChangePage
        }, null, 8, ["withInfiniteScroll", "showInfiniteButton", "lastPage", "page"])) : createCommentVNode("", true),
        __props.reviewPageLink ? (openBlock(), createBlock(_sfc_main$2, {
          key: 2,
          url: __props.reviewPageLink,
          class: "review-list-btn body-badge-primary-lg"
        }, {
          default: withCtx(() => [
            createVNode(UiButton, {
              class: "review-list__button",
              size: "m",
              type: "subdued",
              buttonStyle: "main",
              state: "default",
              isFullSize: ""
            }, {
              default: withCtx(() => [..._cache[3] || (_cache[3] = [
                createTextVNode(" Посмотреть все отзывы ", -1)
              ])]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["url"])) : createCommentVNode("", true)
      ]);
    };
  }
};
const ReviewList = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-0d5ee553"]]);
const PRODUCT_SHOW_URL = "/api/v1/product_show/";
const LINKING_PRODUCT_URL = "/api/v1/products/linking_product/";
const SEARCH_ANALOG_URL = "/api/v1/search_analog/find_by_id";
const PRODUCT_DELIVERY_INFO_URL = "/api/v1/delivery/product_delivery_info/";
const fetchProductBySlug = async (slug, params = {}, customOptions = {}) => {
  const { $api } = useNuxtApp();
  return $api.get(`${PRODUCT_SHOW_URL}${encodeURIComponent(slug)}`, { params, ...customOptions });
};
const fetchProductsByCategory = async (productId) => {
  const { $api } = useNuxtApp();
  return $api.get(`${LINKING_PRODUCT_URL}${productId}`);
};
const fetchProductAnalogs = async (productId) => {
  const { $api } = useNuxtApp();
  return $api.get(SEARCH_ANALOG_URL, { params: { id: productId, limit: 10 } });
};
const fetchProductDeliveryInfo = async (productId) => {
  const { $api } = useNuxtApp();
  return $api.get(`${PRODUCT_DELIVERY_INFO_URL}${productId}`);
};
export {
  ReviewList as R,
  fetchProductAnalogs as a,
  fetchProductDeliveryInfo as b,
  fetchProductBySlug as c,
  fetchProductsByCategory as f
};
