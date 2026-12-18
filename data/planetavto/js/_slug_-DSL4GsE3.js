const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./PageViewReviewsFilters-Dy1w0upr.js","./entry-BT7JN4QJ.js","./entry.DbKq0CpN.css","./ToggleItem-DcikenAk.js","./ToggleItem.QjxyL7zy.css","./UiCheckbox-CGMP2rED.js","./UiCheckbox.CtxUiuMi.css","./text-CsB_KjQS.js","./PageViewReviewsFilters.Bu4LOwZo.css","./PageViewReviewsImagesSection-CAp965Dh.js","./SliderWithGoods-B6eyCkfY.js","./SnapSlider-Cg-88H1C.js","./index-BnLpXmhS.js","./SnapSlider.BEh-c4eH.css","./SliderWithGoods.STZMtDSp.css","./productImageUrl-Be6YlqMh.js","./index-C1niA3su.js","./index-_UwGmpiK.js","./_commonjsHelpers-BO80gtpa.js","./useAsyncDataCached-DhuWjYLP.js","./PageViewReviewsImagesSection.BibeLr7E.css","./PageViewReviewsList-Bk1iJMi6.js","./index-CYhV2tS6.js","./ReviewItem-qKyriKaz.js","./index-BnYK4g_T.js","./LinkWithDomain-DDmhNreD.js","./nuxt-link-CYdWmpzJ.js","./LinkWithDomain.DGwWsEjL.css","./ReviewForm-Ciyc__rF.js","./ActionsCheckbox-CIyX0RPe.js","./ActionsCheckbox.DwJUHuGb.css","./HorizontalScrollBlock-DEfmo-C6.js","./HorizontalScrollBlock.BVH2dhOU.css","./MainSelectCarModification-4-cGCA4s.js","./MainSelectCarModification.C0NmHZbA.css","./NewBonusSticker-D6gauCbC.js","./NewBonusSticker.BJRoCcZo.css","./ReviewForm.BaTSFiHf.css","./ReviewItem.CUKS38ZW.css","./index.DptLs8um.css","./lazy-hydrated-component-BC0M_ZN7.js","./_virtual_public-BajaPB4Q.js","./_virtual_public-B6h6_r6J.js","./LastSalePrice-DB1Tv5v_.js","./LastSalePrice.CT5Jm9Oc.css","./PriceInProductPage-CQ635ZSG.js","./OldPrice-BN6fOF7q.js","./OldPrice.DyTTscoK.css","./DiscountLabel-p-M-Wois.js","./DiscountLabel.DumPPeZF.css","./PriceInProductPage.I5jw_EW4.css","./useAction-1qVfefkp.js","./useAction.BGK1Cu5X.css","./SimpleAddProductToCartButton-DELeJO7u.js","./SliderViewStory-Ci8ZGD5I.js","./ProductItem-YQrM_8OP.js","./_virtual_public-DGZl7XQh.js","./ProductItemSales-D2F5jY4H.js","./WidgetYandexSplitBadge-BHPL06pQ.js","./constants-BIv1JlXz.js","./ProductItemSales.CC-42-Qy.css","./useGoogleAnalytics-BRZ8UdBL.js","./ProductItem.BgAThycW.css","./UiSlider-qQYqs2Vl.js","./UiSlider.C6aS4DxW.css","./SliderViewStory.cknUUymc.css","./UiSimpleSelect-DUiIsm4x.js","./UiSimpleSelect.DCAbixpN.css"])))=>i.map(i=>d[i]);
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "171731f8-24ba-4872-8e52-c170f07e2647", e._sentryDebugIdIdentifier = "sentry-dbid-171731f8-24ba-4872-8e52-c170f07e2647");
  } catch (e2) {
  }
})();
import { a_ as _export_sfc, bq as useRouter, cJ as useRetailRocketEvents, cz as useCartStore, cK as useUserStore, cs as useComponentsStore, b1 as openBlock, b2 as createElementBlock, b3 as createBaseVNode, b0 as unref, bb as toDisplayString, b9 as createVNode, b4 as createCommentVNode, bn as withCtx, ba as IconBase, bF as __nuxt_component_0, be as createBlock, bl as Fragment, bd as computed, bK as useEventBus, aY as useRuntimeConfig, bm as renderList, bf as useRoute, bh as useInitStore, bX as watchEffect, bj as navigateTo, bk as useHead, bp as ref, ct as useState, b6 as withAsyncContext, dr as showError, cX as useDevice, bo as createTextVNode, bC as isRef, cR as createError, bt as defineAsyncComponent, bu as __vitePreload } from "./entry-BT7JN4QJ.js";
import { a as createLazyTimeComponent } from "./lazy-hydrated-component-BC0M_ZN7.js";
import { _ as _imports_1 } from "./_virtual_public-BajaPB4Q.js";
import { _ as _imports_0 } from "./_virtual_public-B6h6_r6J.js";
import { R as ReviewList, c as fetchProductBySlug } from "./index-CYhV2tS6.js";
import LastSalePrice from "./LastSalePrice-DB1Tv5v_.js";
import _sfc_main$3 from "./PriceInProductPage-CQ635ZSG.js";
import { R as ReviewStar } from "./ReviewItem-qKyriKaz.js";
import { d as declOfNum } from "./text-CsB_KjQS.js";
import { u as useAction } from "./useAction-1qVfefkp.js";
import _sfc_main$4 from "./SimpleAddProductToCartButton-DELeJO7u.js";
import { u as useProductImageUrl } from "./productImageUrl-Be6YlqMh.js";
import SliderViewStory from "./SliderViewStory-Ci8ZGD5I.js";
import { _ as _sfc_main$5 } from "./LinkWithDomain-DDmhNreD.js";
import { a as fetchReviewsByProductId } from "./index-C1niA3su.js";
import { u as useAsyncDataCached } from "./useAsyncDataCached-DhuWjYLP.js";
import { U as UiSimpleSelect } from "./UiSimpleSelect-DUiIsm4x.js";
const _hoisted_1$2 = { class: "simple-product" };
const _hoisted_2$2 = { class: "simple-product-image" };
const _hoisted_3$2 = ["src", "alt"];
const _hoisted_4$2 = { class: "simple-product__center" };
const _hoisted_5$2 = { class: "simple-product-title body-badge-primary-lg" };
const _hoisted_6$2 = { class: "simple-product-items" };
const _hoisted_7$2 = { class: "simple-product__rating" };
const _hoisted_8$2 = {
  key: 0,
  class: "simple-product__comments body-badge-primary-md"
};
const _hoisted_9$2 = { class: "" };
const _hoisted_10$2 = { class: "simple-product-buy" };
const _hoisted_11$2 = { class: "simple-product-buy__price" };
const _sfc_main$2 = {
  __name: "PageViewReviewsProduct",
  props: {
    product: {
      type: Object,
      default: () => {
      }
    },
    rating: {
      type: String,
      default: ""
    },
    reviewsTotal: {
      type: Number,
      default: 0
    },
    reviewsWithComments: {
      type: Number,
      default: 0
    }
  },
  setup(__props) {
    const router = useRouter();
    const bus = useEventBus("openGiftAside");
    const props = __props;
    const { inWishlist } = useAction(props.product);
    const { trackAddToBasket } = useRetailRocketEvents();
    const cartStore = useCartStore();
    const userStore = useUserStore();
    const componentsStore = useComponentsStore();
    const cartItems = computed(() => cartStore.cart);
    const addToWishlist = (product) => userStore.addToWishlist(product);
    const deleteFromWishlist = (id) => userStore.deleteFromWishlist(id);
    const addToCart = (product) => cartStore.addToCart(product);
    const setDropListInHeader = (component) => componentsStore.SET_DROP_LIST_IN_HEADER(component);
    const isBiggerThenMaxCount = computed(() => {
      return countProductsInCart.value >= props.product.max_count;
    });
    const countProductsInCart = computed(() => {
      const currentItem = cartItems.value.find(
        (product) => product.id === props.product.id
      );
      return currentItem ? currentItem.quantity : 0;
    });
    const productImg = computed(() => useProductImageUrl(props.product.images[0]).useProductIcon(128));
    const availableToBuy = computed(() => {
      return props.product.price && props.product.min_pickup_date?.date || props.product.delivery_time_dt;
    });
    const onClickWish = async () => {
      if (inWishlist.value) {
        await deleteFromWishlist(props.product.id);
        setDropListInHeader("wishlist");
      } else {
        const res = await addToWishlist(props.product);
        if (res) {
          setDropListInHeader("wishlist");
        }
      }
    };
    const addButtonHandler = () => {
      if (countProductsInCart.value > 0) {
        router.push("/cart");
        return;
      }
      if (isBiggerThenMaxCount.value) {
        return;
      }
      addToCart(props.product);
      if (props.product.actions.find((action) => action.type === "podarok_na_vybor")) {
        bus.emit({
          isAddGiftShown: true,
          product: props.product,
          page: "product"
        });
      }
      trackAddToBasket(props.product);
    };
    return (_ctx, _cache) => {
      const _component_client_only = __nuxt_component_0;
      return openBlock(), createElementBlock("div", _hoisted_1$2, [
        createBaseVNode("div", _hoisted_2$2, [
          createBaseVNode("img", {
            src: unref(productImg),
            alt: __props.product.name,
            width: "60",
            height: "60"
          }, null, 8, _hoisted_3$2)
        ]),
        createBaseVNode("div", _hoisted_4$2, [
          createBaseVNode("div", _hoisted_5$2, toDisplayString(__props.product.name), 1),
          createBaseVNode("div", _hoisted_6$2, [
            createBaseVNode("div", _hoisted_7$2, [
              createVNode(ReviewStar, { rating: __props.rating }, null, 8, ["rating"]),
              __props.reviewsTotal > 0 ? (openBlock(), createElementBlock("span", _hoisted_8$2, toDisplayString(__props.reviewsWithComments) + " " + toDisplayString(unref(declOfNum)(__props.reviewsWithComments, ["отзыв", "отзыва", "отзывов"])) + " и " + toDisplayString(__props.reviewsTotal) + " " + toDisplayString(unref(declOfNum)(__props.reviewsTotal, ["оценка", "оценки", "оценок"])), 1)) : createCommentVNode("", true)
            ]),
            createVNode(_component_client_only, null, {
              default: withCtx(() => [
                createBaseVNode("div", {
                  class: "simple-product-wish body-badge-primary-lg",
                  onClick: onClickWish
                }, [
                  createVNode(IconBase, {
                    class: "in-wishlist",
                    width: 22,
                    height: 22,
                    name: unref(inWishlist) ? "favorite/fav-listing-fill" : "favorite/fav-listing-add-outline"
                  }, null, 8, ["name"]),
                  createBaseVNode("span", _hoisted_9$2, toDisplayString(unref(inWishlist) ? "В избранном" : "В избранное"), 1)
                ])
              ]),
              _: 1
            }),
            _cache[0] || (_cache[0] = createBaseVNode("div", { class: "simple-product-check" }, null, -1))
          ])
        ]),
        createBaseVNode("div", _hoisted_10$2, [
          createBaseVNode("div", _hoisted_11$2, [
            !unref(availableToBuy) ? (openBlock(), createBlock(unref(LastSalePrice), {
              key: 0,
              product: __props.product
            }, null, 8, ["product"])) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
              createVNode(unref(_sfc_main$3), {
                product: __props.product,
                showPriceForItem: true
              }, null, 8, ["product"]),
              createVNode(_sfc_main$4, {
                countProductsInCart: unref(countProductsInCart),
                class: "simple-product-buy__add",
                onClick: addButtonHandler
              }, null, 8, ["countProductsInCart"])
            ], 64))
          ])
        ])
      ]);
    };
  }
};
const PageViewReviewsProduct = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["__scopeId", "data-v-646009b2"]]);
const _hoisted_1$1 = {
  itemscope: "",
  itemtype: "http://schema.org/Product"
};
const _hoisted_2$1 = ["content"];
const _hoisted_3$1 = ["content"];
const _hoisted_4$1 = ["content"];
const _hoisted_5$1 = ["content"];
const _hoisted_6$1 = ["content"];
const _hoisted_7$1 = ["content"];
const _hoisted_8$1 = ["content"];
const _hoisted_9$1 = ["content"];
const _hoisted_10$1 = ["content"];
const _hoisted_11$1 = {
  itemprop: "offers",
  itemscope: "",
  itemtype: "http://schema.org/Offer"
};
const _hoisted_12$1 = ["href"];
const _hoisted_13$1 = ["content"];
const _hoisted_14$1 = ["content"];
const _hoisted_15 = ["href"];
const _hoisted_16 = {
  key: 2,
  itemprop: "aggregateRating",
  itemscope: "",
  itemtype: "https://schema.org/AggregateRating"
};
const _hoisted_17 = ["content"];
const _hoisted_18 = ["content"];
const _hoisted_19 = {
  itemprop: "reviewRating",
  itemscope: "",
  itemtype: "https://schema.org/Rating"
};
const _hoisted_20 = ["content"];
const _hoisted_21 = {
  itemprop: "author",
  itemscope: "",
  itemtype: "https://schema.org/Person"
};
const _hoisted_22 = ["content"];
const _hoisted_23 = ["content"];
const _hoisted_24 = ["content"];
const _hoisted_25 = ["content"];
const _sfc_main$1 = {
  __name: "PageViewReviewsMeta",
  props: {
    product: {
      type: Object,
      required: true
    },
    sortedProductImages: {
      type: Array,
      default: () => []
    },
    reviews: {
      type: Array,
      default: () => {
      }
    }
  },
  setup(__props) {
    const props = __props;
    const imgUrl = useRuntimeConfig().public.imgUrl + "/";
    const metaReviews = computed(() => {
      return props.reviews.map((review) => ({
        ratingValue: review.rating,
        author: review.user_name || "Анонимный отзыв",
        datePublished: review.created_at.split(" ")[0],
        reviewBody: `${review.comment ? review.comment + ". " : ""}${review.pros ? "Плюсы: " + review.pros + ". " : ""}${review.cons ? "Минусы: " + review.cons : ""}`,
        comment: review.comment || ""
      }));
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$1, [
        createBaseVNode("meta", {
          itemprop: "productID",
          content: __props.product.id
        }, null, 8, _hoisted_2$1),
        createBaseVNode("meta", {
          itemprop: "id",
          content: __props.product.id
        }, null, 8, _hoisted_3$1),
        createBaseVNode("meta", {
          itemprop: "name",
          content: __props.product.name
        }, null, 8, _hoisted_4$1),
        __props.sortedProductImages.length > 0 && __props.sortedProductImages[0].full_size ? (openBlock(), createElementBlock("meta", {
          key: 0,
          itemprop: "image",
          content: `${imgUrl}${__props.sortedProductImages[0].full_size}`
        }, null, 8, _hoisted_5$1)) : createCommentVNode("", true),
        createBaseVNode("meta", {
          itemprop: "sku",
          content: __props.product.article
        }, null, 8, _hoisted_6$1),
        __props.product.description ? (openBlock(), createElementBlock("meta", {
          key: 1,
          itemprop: "description",
          content: __props.product.description
        }, null, 8, _hoisted_7$1)) : createCommentVNode("", true),
        createBaseVNode("meta", {
          itemprop: "brand",
          content: __props.product.brand.name
        }, null, 8, _hoisted_8$1),
        createBaseVNode("meta", {
          itemprop: "mpn",
          content: __props.product.article
        }, null, 8, _hoisted_9$1),
        createBaseVNode("meta", {
          itemprop: "gtin",
          content: __props.product.barcode
        }, null, 8, _hoisted_10$1),
        createBaseVNode("div", _hoisted_11$1, [
          createBaseVNode("link", {
            itemprop: "url",
            href: `/${__props.product.fullpath}`
          }, null, 8, _hoisted_12$1),
          createBaseVNode("meta", {
            itemprop: "price",
            content: __props.product.price
          }, null, 8, _hoisted_13$1),
          _cache[0] || (_cache[0] = createBaseVNode("meta", {
            itemprop: "priceCurrency",
            content: "RUB"
          }, null, -1)),
          createBaseVNode("meta", {
            itemprop: "priceValidUntil",
            content: `${(/* @__PURE__ */ new Date()).getFullYear() + 1}-01-01`
          }, null, 8, _hoisted_14$1),
          createBaseVNode("link", {
            itemprop: "availability",
            href: `http://schema.org/${__props.product.isAvailable ? "InStock" : "OutOfStock"}`
          }, null, 8, _hoisted_15)
        ]),
        __props.product.review_statistic?.rating || __props.product.review_statistic?.review_count ? (openBlock(), createElementBlock("div", _hoisted_16, [
          __props.product.review_statistic?.rating ? (openBlock(), createElementBlock("meta", {
            key: 0,
            itemprop: "ratingValue",
            content: Number(__props.product.review_statistic?.rating)
          }, null, 8, _hoisted_17)) : createCommentVNode("", true),
          __props.product.review_statistic?.review_count ? (openBlock(), createElementBlock("meta", {
            key: 1,
            itemprop: "ratingCount",
            content: Number(__props.product.review_statistic?.review_count)
          }, null, 8, _hoisted_18)) : createCommentVNode("", true)
        ])) : createCommentVNode("", true),
        (openBlock(true), createElementBlock(Fragment, null, renderList(unref(metaReviews), (metaReview, index) => {
          return openBlock(), createElementBlock("div", {
            key: index,
            itemprop: "review",
            itemscope: "",
            itemtype: "https://schema.org/Review"
          }, [
            createBaseVNode("span", _hoisted_19, [
              createBaseVNode("span", {
                itemprop: "ratingValue",
                content: metaReview.ratingValue
              }, null, 8, _hoisted_20),
              _cache[1] || (_cache[1] = createBaseVNode("span", {
                itemprop: "bestRating",
                content: 5
              }, null, -1)),
              _cache[2] || (_cache[2] = createBaseVNode("span", {
                itemprop: "worstRating",
                content: 1
              }, null, -1))
            ]),
            createBaseVNode("span", _hoisted_21, [
              createBaseVNode("span", {
                itemprop: "name",
                content: metaReview.author
              }, null, 8, _hoisted_22)
            ]),
            createBaseVNode("meta", {
              itemprop: "datePublished",
              content: metaReview.datePublished
            }, null, 8, _hoisted_23),
            createBaseVNode("meta", {
              itemprop: "name",
              content: metaReview.comment
            }, null, 8, _hoisted_24),
            createBaseVNode("meta", {
              itemprop: "reviewBody",
              content: metaReview.reviewBody
            }, null, 8, _hoisted_25)
          ]);
        }), 128))
      ]);
    };
  }
};
function usePageReviewsSeo(product, reviews) {
  const route = useRoute();
  const initStore = useInitStore();
  const host = initStore.host;
  const hrefCanonical = computed(() => host + route.path);
  const isSubdomain = host.includes("dev.pl") || host.includes("test2.pl") || useRuntimeConfig().public.isDevServer ? false : host.split(".").length > 2;
  watchEffect(() => {
    if (route.name !== "prod_reviews" && product.value?.fullpath) {
      navigateTo(`/${product.value.fullpath}/otzyv/`, {});
    }
  });
  if (isSubdomain) {
    navigateTo(`https://planetavto.ru${route.fullPath}`, { external: true });
  }
  const total = computed(() => reviews.value?.total ?? 0);
  const avg = computed(() => Number(reviews.value?.ratings?.avg_rating ?? 0).toFixed(1));
  const name = computed(() => product.value?.name ?? "");
  useHead({
    title: () => `Отзывы ${name.value}: ${total.value} ${declOfNum(total.value, ["отзыв", "отзыва", "отзывов"])} реальных автовладельцев с рейтингом ${avg.value} о качестве товара`,
    meta: [
      {
        name: "description",
        content: () => `${total.value} ${declOfNum(total.value, ["отзыв", "отзыва", "отзывов"])} покупателей о ${name.value} с рейтингом ${avg.value} в интернет-магазине Планета Авто. Узнайте преимущества и недостатки товара. `
      }
    ],
    link: [
      { rel: "canonical", href: () => hrefCanonical.value }
    ]
  });
  return {
    hrefCanonical,
    isSubdomain
  };
}
const usePageReviewsProduct = async (product) => {
  const productPageLink = computed(() => `/${product.value?.fullpath ?? ""}`);
  const sortedProductImages = computed(() => {
    if (product.value?.images && Array.isArray(product.value.images)) {
      return [...product.value.images].sort((a, b) => a.sort - b.sort);
    } else {
      return [];
    }
  });
  const productImages = computed(() => {
    return product.value?.images?.map(
      (el) => `https://static.planetavto.ru/${el.full_size}`
    ) || [];
  });
  return {
    product,
    productPageLink,
    sortedProductImages,
    productImages
  };
};
const usePageReviewsCart = (product) => {
  const cartStore = useCartStore();
  const bus = useEventBus("openGiftAside");
  const cartItems = computed(() => cartStore.cart);
  const addToCart = (payload) => {
    cartStore.addToCart(payload);
  };
  const addToCartHandler = (product2) => {
    addToCart(product2);
    bus.emit({
      isAddGiftShown: true,
      product: product2,
      page: "product"
    });
  };
  const changeButton = () => {
    addToCart(product.value);
    bus.emit({
      isAddGiftShown: true,
      product: product.value,
      page: "product"
    });
  };
  const countProductsInCart = computed(() => {
    const currentItem = cartItems.value.find(
      (p) => p.id === product.value?.id
    );
    return currentItem ? currentItem.quantity : 0;
  });
  const availableToBuy = computed(() => {
    return product.value?.price && product.value?.min_pickup_date?.date || product.value?.delivery_time_dt;
  });
  return {
    cartItems,
    addToCartHandler,
    countProductsInCart,
    availableToBuy,
    changeButton
  };
};
const DEFAULT_PAGINATION = {
  current_page: 1,
  per_page: 5,
  total: 0,
  last_page: 1
};
const SORT_OPTIONS = [
  {
    by: "rating",
    type: "desc",
    name: "По убыванию рейтинга"
  },
  {
    by: "rating",
    type: "asc",
    name: "По возрастанию рейтинга"
  },
  {
    by: "created_at",
    type: "desc",
    name: "Сначала новые"
  },
  {
    by: "created_at",
    type: "asc",
    name: "Сначала старые"
  }
];
const DEFAULT_SORT = SORT_OPTIONS[3];
const DEFAULT_FILTERS = {
  rating: [],
  car: [],
  hasImages: false
};
const usePageReviewsFilters = () => {
  const sort = ref({ ...DEFAULT_SORT });
  const pagination = useState("reviews-pagination", () => ({ ...DEFAULT_PAGINATION }));
  const filters = ref({ ...DEFAULT_FILTERS });
  const reviewsParams = computed(() => ({
    page: pagination.value.current_page,
    perPage: pagination.value.per_page,
    sortOrder: sort.value.type,
    orderBy: sort.value.by,
    filters: filters.value
  }));
  const onChangePage = (page) => {
    pagination.value.current_page = page;
  };
  const onFiltersChange = (newFilters) => {
    Object.assign(filters.value, newFilters);
    pagination.value.current_page = 1;
  };
  return {
    sort,
    SORT_OPTIONS,
    pagination,
    filters,
    reviewsParams,
    onChangePage,
    onFiltersChange
  };
};
const pickReviewImage = (image) => ({
  full_size_url: image.full_size_url ?? image.url ?? "",
  icon_64_url: image.icon_64_url ?? image.url ?? ""
});
const pickReviewVideo = (video) => {
  if (!video?.video_url) {
    return null;
  }
  return {
    video_url: video.video_url,
    thumbnail_url: video.thumbnail_url ?? ""
  };
};
const pickAddition = (addition) => ({
  comment: addition.comment,
  created_at: addition.created_at,
  images: (addition.images ?? []).map((image) => ({
    url: image.url ?? pickReviewImage(image).full_size_url
  })),
  videos: (addition.videos ?? []).map((video) => ({
    url: video.url ?? ""
  }))
});
const transformReviewItem = (review) => ({
  id: review.id,
  product_id: review.product_id,
  user_id: review.user_id,
  rating: review.rating,
  pros: review.pros ?? null,
  cons: review.cons ?? null,
  car: review.car ?? null,
  comment: review.comment ?? null,
  created_at: review.created_at,
  anonymously: review.anonymously,
  order_item_id: review.order_item_id ?? null,
  user_name: review.user_name,
  images: (review.images ?? []).map(pickReviewImage),
  video: pickReviewVideo(review.video),
  additions: (review.additions ?? []).map(pickAddition)
});
const transformReviewsResponse = (res) => ({
  filters: {
    car: res.filters?.car ?? []
  },
  current_page: res.current_page,
  per_page: res.per_page,
  total: res.total,
  last_page: res.last_page,
  ratings: {
    rating_5: res.ratings?.rating_5 ?? 0,
    rating_4: res.ratings?.rating_4 ?? 0,
    rating_3: res.ratings?.rating_3 ?? 0,
    rating_2: res.ratings?.rating_2 ?? 0,
    rating_1: res.ratings?.rating_1 ?? 0,
    avg_rating: res.ratings?.avg_rating ?? 0,
    with_comments: res.ratings?.with_comments ?? 0,
    total: res.ratings?.total ?? res.total ?? 0
  },
  data: (res.data ?? []).map(transformReviewItem)
});
const _hoisted_1 = {
  key: 0,
  class: "otzyv container"
};
const _hoisted_2 = {
  key: 0,
  class: "breadcrumbs mt10px d-flex justify-content-between align-items-center"
};
const _hoisted_3 = { class: "d-flex align-items-center" };
const _hoisted_4 = { class: "body-buttons-secondary-reg breadcrumbs-link" };
const _hoisted_5 = { class: "body-buttons-secondary-reg" };
const _hoisted_6 = {
  key: 1,
  class: "breadcrumbs mt10px"
};
const _hoisted_7 = { class: "body-buttons-secondary-reg d-flex align-items-center" };
const _hoisted_8 = {
  key: 0,
  class: "body-buttons-secondary-reg d-flex align-items-center"
};
const _hoisted_9 = {
  key: 1,
  class: "body-buttons-secondary-reg d-flex align-items-center"
};
const _hoisted_10 = { class: "body-buttons-secondary-reg d-flex align-items-center" };
const _hoisted_11 = { class: "body-buttons-secondary-reg d-flex align-items-center" };
const _hoisted_12 = { class: "mt10px mb10px title-h3-primary-head" };
const _hoisted_13 = { class: "otzyv-sort" };
const _hoisted_14 = { class: "otzyv-reviews-grid" };
const _sfc_main = {
  __name: "[slug]",
  emits: ["changeButton"],
  async setup(__props, { emit: __emit }) {
    let __temp, __restore;
    const LazyHydrationPageViewReviewsFilters = createLazyTimeComponent("../../views/filters/PageViewReviewsFilters.vue", () => __vitePreload(() => import("./PageViewReviewsFilters-Dy1w0upr.js"), true ? __vite__mapDeps([0,1,2,3,4,5,6,7,8]) : void 0, import.meta.url));
    const PageViewReviewsImagesSection = defineAsyncComponent(() => __vitePreload(() => import("./PageViewReviewsImagesSection-CAp965Dh.js"), true ? __vite__mapDeps([9,10,11,1,2,12,13,14,15,16,17,18,19,20]) : void 0, import.meta.url));
    const PageViewReviewsList = defineAsyncComponent(() => __vitePreload(() => import("./PageViewReviewsList-Bk1iJMi6.js"), true ? __vite__mapDeps([21,22,1,2,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,16,17,18,40,41,42,43,44,45,46,47,48,49,7,50,51,52,53,15,54,55,56,12,57,58,59,60,61,62,63,64,65,19,66,67]) : void 0, import.meta.url));
    const emit = __emit;
    const route = useRoute();
    const { data: product } = ([__temp, __restore] = withAsyncContext(() => useAsyncDataCached(
      `product-show:${route.params.slug}`,
      () => fetchProductBySlug(route.params.slug),
      "$Ydx2TPHgVT"
      /* nuxt-injected */
    )), __temp = await __temp, __restore(), __temp);
    if (!product.value) {
      throw showError({ status: 404, statusText: "Товар не найден" });
    }
    const {
      sort,
      SORT_OPTIONS: SORT_OPTIONS2,
      pagination,
      filters,
      reviewsParams,
      onChangePage,
      onFiltersChange
    } = usePageReviewsFilters();
    const reviewsKey = computed(() => `product-reviews:${product.value.id}:${JSON.stringify(reviewsParams.value)}`);
    const { data: reviews, error: reviewsError } = ([__temp, __restore] = withAsyncContext(async () => useAsyncDataCached(
      reviewsKey,
      async () => {
        const raw = await fetchReviewsByProductId(product.value.id, reviewsParams.value);
        const res = transformReviewsResponse(raw);
        if (!res.data.length) {
          throw createError({
            status: 404,
            message: "Page Not Found",
            fatal: true
          });
        }
        pagination.value = {
          current_page: res.current_page,
          per_page: res.per_page,
          total: res.total,
          last_page: res.last_page
        };
        return res;
      },
      "$36jOVrRgg7"
      /* nuxt-injected */
    )), __temp = await __temp, __restore(), __temp);
    if (reviewsError.value) {
      throw reviewsError.value;
    }
    const {
      productPageLink,
      sortedProductImages,
      productImages
    } = ([__temp, __restore] = withAsyncContext(() => usePageReviewsProduct(product)), __temp = await __temp, __restore(), __temp);
    const rating = computed(() => Number(reviews.value?.ratings?.avg_rating ?? 0).toFixed(1));
    const {
      cartItems,
      addToCartHandler,
      countProductsInCart,
      availableToBuy,
      changeButton
    } = usePageReviewsCart(product);
    usePageReviewsSeo(product, reviews);
    return (_ctx, _cache) => {
      const _component_ClientOnly = __nuxt_component_0;
      return unref(product) && unref(reviews) ? (openBlock(), createElementBlock("div", _hoisted_1, [
        createVNode(_sfc_main$1, {
          product: unref(product),
          reviews: unref(reviews).data,
          sortedProductImages: unref(sortedProductImages)
        }, null, 8, ["product", "reviews", "sortedProductImages"]),
        ("useDevice" in _ctx ? _ctx.useDevice : unref(useDevice))().isMobile ? (openBlock(), createElementBlock("div", _hoisted_2, [
          createBaseVNode("div", _hoisted_3, [
            createBaseVNode("div", _hoisted_4, [
              _cache[2] || (_cache[2] = createBaseVNode("img", {
                src: _imports_1,
                alt: "",
                class: "breadcrumbs-arrow"
              }, null, -1)),
              createTextVNode(" " + toDisplayString(unref(product).category.name), 1)
            ]),
            unref(product).brand && unref(product).brand.slug ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
              _cache[3] || (_cache[3] = createBaseVNode("span", { class: "breadcrumbs-line" }, null, -1)),
              createBaseVNode("span", _hoisted_5, [
                createVNode(_sfc_main$5, {
                  url: `/catalog/${unref(product).category.fullpath}/${unref(product).brand.slug}/`
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(unref(product).brand.name), 1)
                  ]),
                  _: 1
                }, 8, ["url"])
              ])
            ], 64)) : createCommentVNode("", true)
          ])
        ])) : (openBlock(), createElementBlock("div", _hoisted_6, [
          createBaseVNode("p", _hoisted_7, [
            createVNode(_sfc_main$5, { url: "/" }, {
              default: withCtx(() => [..._cache[4] || (_cache[4] = [
                createTextVNode(" Главная ", -1)
              ])]),
              _: 1
            }),
            unref(product).category.parent && unref(product).category.parent.parent ? (openBlock(), createElementBlock("span", _hoisted_8, [
              _cache[5] || (_cache[5] = createBaseVNode("img", {
                src: _imports_0,
                alt: "",
                class: "breadcrumbs-arrow"
              }, null, -1)),
              createVNode(_sfc_main$5, {
                url: "/catalog/" + (unref(product).category.parent && unref(product).category.parent.parent && unref(product).category.parent.parent.fullpath && `${unref(product).category.parent.parent.fullpath}/` || "/catalog/" + unref(product).category.parent.parent && unref(product).category.parent.parent.id)
              }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString("/catalog/" + unref(product).category.parent.parent && unref(product).category.parent.parent.name), 1)
                ]),
                _: 1
              }, 8, ["url"])
            ])) : createCommentVNode("", true),
            unref(product).category.parent ? (openBlock(), createElementBlock("span", _hoisted_9, [
              _cache[6] || (_cache[6] = createBaseVNode("img", {
                src: _imports_0,
                alt: "",
                class: "breadcrumbs-arrow"
              }, null, -1)),
              createVNode(_sfc_main$5, {
                url: "/catalog/" + (unref(product).category.parent && unref(product).category.parent.fullpath && `${unref(product).category.parent.fullpath}/` || "/catalog/" + unref(product).category.parent.id)
              }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(unref(product).category.parent.name), 1)
                ]),
                _: 1
              }, 8, ["url"])
            ])) : createCommentVNode("", true),
            createBaseVNode("span", _hoisted_10, [
              _cache[7] || (_cache[7] = createBaseVNode("img", {
                src: _imports_0,
                alt: "",
                class: "breadcrumbs-arrow"
              }, null, -1)),
              createVNode(_sfc_main$5, {
                url: "/catalog/" + (unref(product).category.fullpath && `${unref(product).category.fullpath}/` || "catalog-upper/" + unref(product).category.id)
              }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(unref(product).category.name), 1)
                ]),
                _: 1
              }, 8, ["url"])
            ]),
            createBaseVNode("span", _hoisted_11, [
              _cache[8] || (_cache[8] = createBaseVNode("img", {
                src: _imports_0,
                alt: "",
                class: "breadcrumbs-arrow"
              }, null, -1)),
              createVNode(_sfc_main$5, {
                url: `/${unref(product).fullpath}`
              }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(unref(product).name), 1)
                ]),
                _: 1
              }, 8, ["url"])
            ]),
            _cache[9] || (_cache[9] = createBaseVNode("span", { class: "body-buttons-secondary-reg d-flex align-items-center" }, [
              createBaseVNode("img", {
                src: _imports_0,
                alt: "",
                class: "breadcrumbs-arrow"
              }),
              createTextVNode(" Отзывы ")
            ], -1))
          ])
        ])),
        createBaseVNode("h1", _hoisted_12, " Отзывы о " + toDisplayString(unref(product).name), 1),
        createVNode(PageViewReviewsProduct, {
          product: unref(product),
          rating: Number(unref(reviews).ratings.avg_rating).toFixed(1),
          reviewsTotal: unref(reviews).ratings.total,
          reviewsWithComments: unref(reviews).ratings.with_comments
        }, null, 8, ["product", "rating", "reviewsTotal", "reviewsWithComments"]),
        createVNode(_component_ClientOnly, null, {
          default: withCtx(() => [
            createVNode(unref(PageViewReviewsImagesSection), {
              product: unref(product),
              countProductsInCart: unref(countProductsInCart),
              availableToBuy: !!unref(availableToBuy),
              productImages: unref(productImages),
              sortedProductImages: unref(sortedProductImages),
              rating: unref(rating),
              onChangeButton: _cache[0] || (_cache[0] = ($event) => emit("changeButton", $event)),
              onAddToCart: unref(addToCartHandler)
            }, null, 8, ["product", "countProductsInCart", "availableToBuy", "productImages", "sortedProductImages", "rating", "onAddToCart"])
          ]),
          _: 1
        }),
        createBaseVNode("div", _hoisted_13, [
          createVNode(UiSimpleSelect, {
            modelValue: unref(sort),
            "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => isRef(sort) ? sort.value = $event : null),
            options: unref(SORT_OPTIONS2),
            placeholder: "Сортировать"
          }, null, 8, ["modelValue", "options"])
        ]),
        createBaseVNode("div", _hoisted_14, [
          createBaseVNode("div", null, [
            createVNode(_component_ClientOnly, null, {
              fallback: withCtx(() => [
                createVNode(unref(ReviewList), {
                  countProductsInCart: unref(countProductsInCart),
                  showPriceForItem: true,
                  availableToBuy: !!unref(availableToBuy),
                  product: unref(product),
                  cartItems: unref(cartItems),
                  reviews: unref(reviews).data,
                  pagination: unref(pagination),
                  productPageLink: unref(productPageLink),
                  onChangePage: unref(onChangePage),
                  onChangeButton: unref(changeButton),
                  onAddToCart: unref(addToCartHandler)
                }, null, 8, ["countProductsInCart", "availableToBuy", "product", "cartItems", "reviews", "pagination", "productPageLink", "onChangePage", "onChangeButton", "onAddToCart"])
              ]),
              default: withCtx(() => [
                createVNode(unref(PageViewReviewsList), {
                  product: unref(product),
                  reviews: unref(reviews),
                  reviewsParams: unref(reviewsParams),
                  pagination: unref(pagination),
                  countProductsInCart: unref(countProductsInCart),
                  availableToBuy: !!unref(availableToBuy),
                  cartItems: unref(cartItems),
                  productPageLink: unref(productPageLink),
                  onChangePage: unref(onChangePage),
                  onChangeButton: unref(changeButton),
                  onAddToCart: unref(addToCartHandler)
                }, null, 8, ["product", "reviews", "reviewsParams", "pagination", "countProductsInCart", "availableToBuy", "cartItems", "productPageLink", "onChangePage", "onChangeButton", "onAddToCart"])
              ]),
              _: 1
            })
          ]),
          createVNode(unref(LazyHydrationPageViewReviewsFilters), {
            filters: unref(filters),
            hydrateAfter: 1e3,
            reviews: unref(reviews),
            "onUpdate:filters": unref(onFiltersChange)
          }, null, 8, ["filters", "reviews", "onUpdate:filters"])
        ]),
        createVNode(_component_ClientOnly, null, {
          default: withCtx(() => [
            createVNode(unref(SliderViewStory), { class: "mt60px" })
          ]),
          _: 1
        })
      ])) : createCommentVNode("", true);
    };
  }
};
const Page = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-e4f8de79"]]);
const _slug_ = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Page
}, Symbol.toStringTag, { value: "Module" }));
export {
  Page as P,
  _slug_ as _,
  transformReviewsResponse as t
};
