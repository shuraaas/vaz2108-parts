!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "96006d88-f582-41c3-b08e-9462febd95b0", e._sentryDebugIdIdentifier = "sentry-dbid-96006d88-f582-41c3-b08e-9462febd95b0");
  } catch (e2) {
  }
})();
import { _ as _imports_0 } from "./_virtual_public-DGZl7XQh.js";
import { S as ScrollSnapSlider } from "./index-BnLpXmhS.js";
import { u as useAction, I as ItemAction } from "./useAction-1qVfefkp.js";
import { P as ProductItemMultiplicity, a as ProductItemSales, b as ProductItemPrice, c as ProductItemRating } from "./ProductItemSales-D2F5jY4H.js";
import { c as ProductItemProperties } from "./ProductItem-YQrM_8OP.js";
import { u as useGoogleAnalytics } from "./useGoogleAnalytics-BRZ8UdBL.js";
import { a_ as _export_sfc, bf as useRoute, cz as useCartStore, b8 as useNuxtApp, bi as onMounted, b1 as openBlock, b2 as createElementBlock, b3 as createBaseVNode, bB as normalizeClass, b0 as unref, bl as Fragment, bm as renderList, bL as normalizeStyle, b9 as createVNode, bn as withCtx, be as createBlock, ba as IconBase, b4 as createCommentVNode, bb as toDisplayString, bd as computed, bp as ref, aY as useRuntimeConfig } from "./entry-BT7JN4QJ.js";
import "./WidgetYandexSplitBadge-BHPL06pQ.js";
import "./constants-BIv1JlXz.js";
import "./index-BnYK4g_T.js";
const _hoisted_1 = ["data-retail-media-offer-id"];
const _hoisted_2 = {
  "data-retail-media-clickable-area": "",
  class: "product-item__image-wrapper"
};
const _hoisted_3 = ["href"];
const _hoisted_4 = { class: "product-item__image-layers" };
const _hoisted_5 = ["onMouseover"];
const _hoisted_6 = ["src", "alt"];
const _hoisted_7 = {
  key: 1,
  class: "scroll-snap-slide",
  src: _imports_0,
  alt: "Нет изображения"
};
const _hoisted_8 = { class: "product-item__actions" };
const _hoisted_9 = { class: "product-item__top-left" };
const _hoisted_10 = ["onClick"];
const _hoisted_11 = ["href"];
const _hoisted_12 = ["href"];
const _hoisted_13 = { class: "product-item__buttons-wrapper" };
const _sfc_main = {
  __name: "YRMProductItem",
  props: {
    product: {
      type: Object,
      default: () => ({})
    },
    noDatesInButton: {
      type: Boolean,
      default: false
    },
    showMethod: {
      type: String,
      default: "grid",
      required: false
    },
    withCompareBtn: {
      type: Boolean,
      default: true
    }
  },
  setup(__props) {
    const route = useRoute();
    const { viewItemGoogleEvent } = useGoogleAnalytics();
    const props = __props;
    const cartStore = useCartStore();
    const slider = ref(null);
    const scrollSnapSliderRef = ref(null);
    const images = ref([]);
    const { inWishlist, inCompareList } = useAction(props.product);
    const blackFridayData = computed(() => {
      if (!useRuntimeConfig().public.blackFridayId) {
        return {
          showBuyButtonStyles: false,
          showSalesSticker: false,
          action: null
        };
      }
      const blackFridayAction = props.product.actions?.find((action) => Number(action.pivot.action_id) === Number(useRuntimeConfig().public.blackFridayId)) || false;
      const isBlackFriday = Boolean(blackFridayAction);
      return {
        showBuyButtonStyles: isBlackFriday && (route.name === "black-friday" || route.name === "black-friday-categoryId"),
        showSalesSticker: isBlackFriday && route.name !== "black-friday" && route.name !== "black-friday-categoryId",
        action: blackFridayAction
      };
    });
    const hasExtraBonuses = computed(() => {
      if (!props.product.actions) {
        return false;
      }
      return Boolean(props.product.actions.find((action) => action.type === "extra_bonus"));
    });
    const { $getDomainRoute } = useNuxtApp();
    const productUrl = computed(() => {
      const path = `/${String(props.product.fullpath || "").replace(/^\/+/, "")}`;
      return $getDomainRoute(path, false, true).route;
    });
    const reviewStatistic = computed(() => {
      return {
        score: props.product.review_statistic?.rating || "",
        count: props.product.review_statistic?.review_count || 0
      };
    });
    onMounted(() => {
      images.value = props.product?.images?.map((el) => useRuntimeConfig().public.imgUrl + "/" + el.slider_256);
      const sliderMultiElement = scrollSnapSliderRef.value;
      slider.value = new ScrollSnapSlider({ element: sliderMultiElement });
      slider.value.slideTo(0);
    });
    const onProductClick = (product) => {
      cartStore.ADD_TO_VIEW_STORY(product);
      viewItemGoogleEvent(product);
    };
    const getPrice = computed(() => props.product.employee_price ? props.product.employee_price : props.product.price);
    const getOldPrice = computed(() => props.product.employee_price ? props.product.price : props.product.old_price);
    const getDiscount = computed(() => {
      if (props.product.employee_price) return Number(((props.product.price - props.product.employee_price) / props.product.price * 100).toFixed(0));
      return Number(props.product.discount);
    });
    const getBonuses = computed(() => {
      if (props.product.employee_price) return 0;
      return Number(props.product.bonus_points);
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        "data-retail-media-offer-id": __props.product.offer_id,
        class: normalizeClass(["product-item", { "product-item_list": __props.showMethod === "list" }])
      }, [
        createBaseVNode("div", _hoisted_2, [
          createBaseVNode("div", {
            class: normalizeClass(["product-item__image", { "product-item__image_list": __props.showMethod === "list" }])
          }, [
            createBaseVNode("a", {
              class: "product-item__image-link",
              target: "_blank",
              href: unref(productUrl),
              onClick: _cache[0] || (_cache[0] = ($event) => onProductClick(__props.product))
            }, [
              createBaseVNode("div", _hoisted_4, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(unref(images), (layer, i) => {
                  return openBlock(), createElementBlock("div", {
                    key: i,
                    style: normalizeStyle({ width: 100 / unref(images).length + "%" }),
                    onMouseover: ($event) => unref(slider).slideTo(i)
                  }, null, 44, _hoisted_5);
                }), 128))
              ]),
              createBaseVNode("div", {
                ref_key: "scrollSnapSliderRef",
                ref: scrollSnapSliderRef,
                class: "product-item__slider scroll-snap-slider"
              }, [
                unref(images).length ? (openBlock(true), createElementBlock(Fragment, { key: 0 }, renderList(unref(images), (img, i) => {
                  return openBlock(), createElementBlock("img", {
                    key: i,
                    loading: "lazy",
                    class: "scroll-snap-slide",
                    src: img,
                    alt: __props.product.name
                  }, null, 8, _hoisted_6);
                }), 128)) : (openBlock(), createElementBlock("img", _hoisted_7))
              ], 512)
            ], 8, _hoisted_3),
            createBaseVNode("div", _hoisted_8, [
              createVNode(ItemAction, {
                ignoreCSSActive: "",
                size: "small",
                active: unref(inWishlist),
                action: () => inWishlist.value = __props.product
              }, {
                default: withCtx(() => [
                  (openBlock(), createBlock(IconBase, {
                    key: unref(inWishlist) ? "filled" : "outline",
                    width: 18,
                    height: 18,
                    name: unref(inWishlist) ? "favorite/fav-listing-fill" : "favorite/fav-listing-add-outline"
                  }, null, 8, ["name"]))
                ]),
                _: 1
              }, 8, ["active", "action"]),
              __props.withCompareBtn ? (openBlock(), createBlock(ItemAction, {
                key: 0,
                ignoreCSSActive: "",
                size: "small",
                active: unref(inCompareList),
                action: () => inCompareList.value = __props.product
              }, {
                default: withCtx(() => [
                  createVNode(IconBase, {
                    width: 18,
                    height: 18,
                    name: "favorite/compare-outline"
                  })
                ]),
                _: 1
              }, 8, ["active", "action"])) : createCommentVNode("", true)
            ]),
            createBaseVNode("div", _hoisted_9, [
              __props.product.multiplicity !== 1 ? (openBlock(), createBlock(ProductItemMultiplicity, {
                key: 0,
                multiplicity: __props.product.multiplicity
              }, null, 8, ["multiplicity"])) : createCommentVNode("", true)
            ]),
            createVNode(ProductItemSales, {
              blackFridayData: unref(blackFridayData),
              sales: __props.product.actions?.filter((el) => el.type !== "hidden_promocode" && el.type !== "all_products_hidden_promocode")
            }, null, 8, ["blackFridayData", "sales"])
          ], 2),
          createBaseVNode("div", {
            class: normalizeClass(["product-item__pagination", { "product-item__pagination_list": __props.showMethod === "list" }])
          }, [
            createBaseVNode("div", {
              class: normalizeClass(["product-item__image-pag", [{ "is-visible": unref(images).length > 1 }]])
            }, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(unref(images), (layer, i) => {
                return openBlock(), createElementBlock("div", {
                  key: i,
                  class: normalizeClass(["product-item__image-pag-el", { "is-active": i === unref(slider)?.state.slide }]),
                  onClick: ($event) => unref(slider).slideTo(i)
                }, null, 10, _hoisted_10);
              }), 128))
            ], 2)
          ], 2)
        ]),
        __props.showMethod === "grid" ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
          createVNode(ProductItemPrice, {
            "data-retail-media-clickable-area": "",
            multiplicity: __props.product.multiplicity,
            oldPrice: unref(getOldPrice),
            price: unref(getPrice),
            hasExtraBonuses: unref(hasExtraBonuses),
            bonuses: unref(getBonuses),
            discount: unref(getDiscount),
            isEmployee: !!__props.product.employee_price
          }, null, 8, ["multiplicity", "oldPrice", "price", "hasExtraBonuses", "bonuses", "discount", "isEmployee"]),
          createBaseVNode("a", {
            "data-retail-media-clickable-area": "",
            target: "_blank",
            href: unref(productUrl),
            class: "product-item__name body-list-header",
            onClick: _cache[1] || (_cache[1] = ($event) => onProductClick(__props.product))
          }, toDisplayString(__props.product.name), 9, _hoisted_11),
          unref(reviewStatistic).count ? (openBlock(), createBlock(ProductItemRating, {
            key: 0,
            class: "product-item__rating",
            count: unref(reviewStatistic).count,
            score: unref(reviewStatistic).score
          }, null, 8, ["count", "score"])) : createCommentVNode("", true)
        ], 64)) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
          createBaseVNode("div", null, [
            createBaseVNode("a", {
              "data-retail-media-clickable-area": "",
              class: "product-item__product-name title-h3-cardname-primary",
              target: "_blank",
              href: unref(productUrl),
              onClick: _cache[2] || (_cache[2] = ($event) => onProductClick(__props.product))
            }, toDisplayString(__props.product.name), 9, _hoisted_12),
            unref(reviewStatistic).count ? (openBlock(), createBlock(ProductItemRating, {
              key: 0,
              class: "product-item__rating",
              count: unref(reviewStatistic).count,
              score: unref(reviewStatistic).score
            }, null, 8, ["count", "score"])) : createCommentVNode("", true),
            createVNode(ProductItemProperties, {
              product: {
                article: __props.product.article,
                brand: __props.product.brand,
                properties: __props.product.properties
              }
            }, null, 8, ["product"])
          ]),
          createBaseVNode("div", null, [
            createVNode(ProductItemPrice, {
              "data-retail-media-clickable-area": "",
              multiplicity: __props.product.multiplicity,
              oldPrice: unref(getOldPrice),
              price: unref(getPrice),
              hasExtraBonuses: unref(hasExtraBonuses),
              bonuses: unref(getBonuses),
              discount: unref(getDiscount),
              isEmployee: !!__props.product.employee_price
            }, null, 8, ["multiplicity", "oldPrice", "price", "hasExtraBonuses", "bonuses", "discount", "isEmployee"]),
            createBaseVNode("div", _hoisted_13, [
              createVNode(ItemAction, {
                class: "product-image__wish-list-button",
                withoutPadding: "",
                size: "medium",
                ignoreCSSActive: true,
                active: unref(inWishlist),
                action: () => inWishlist.value = __props.product
              }, {
                default: withCtx(() => [
                  !unref(inWishlist) ? (openBlock(), createBlock(IconBase, {
                    key: 0,
                    width: 22,
                    height: 22,
                    name: "favorite/fav-listing-add-outline"
                  })) : (openBlock(), createBlock(IconBase, {
                    key: 1,
                    width: 22,
                    height: 22,
                    name: "favorite/fav-listing-fill"
                  }))
                ]),
                _: 1
              }, 8, ["active", "action"]),
              __props.withCompareBtn ? (openBlock(), createBlock(ItemAction, {
                key: 0,
                class: "product-image__comparison-button",
                withoutPadding: "",
                size: "medium",
                active: unref(inCompareList),
                action: () => inCompareList.value = __props.product
              }, {
                default: withCtx(() => [
                  createVNode(IconBase, {
                    width: 22,
                    height: 22,
                    name: "favorite/compare-outline"
                  })
                ]),
                _: 1
              }, 8, ["active", "action"])) : createCommentVNode("", true)
            ])
          ])
        ], 64))
      ], 10, _hoisted_1);
    };
  }
};
const YrmProductItem = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-1bbec087"]]);
export {
  YrmProductItem as default
};
