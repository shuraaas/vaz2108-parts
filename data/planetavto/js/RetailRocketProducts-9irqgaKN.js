!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "2d93a69d-9938-4508-926c-ee2d96d556c7", e._sentryDebugIdIdentifier = "sentry-dbid-2d93a69d-9938-4508-926c-ee2d96d556c7");
  } catch (e2) {
  }
})();
import { S as SnapSlider } from "./SnapSlider-Cg-88H1C.js";
import { _ as _imports_0 } from "./_virtual_public-DGZl7XQh.js";
import { b as ProductItemPrice } from "./ProductItemSales-D2F5jY4H.js";
import { u as useGoogleAnalytics } from "./useGoogleAnalytics-BRZ8UdBL.js";
import { b5 as defineComponent, cz as useCartStore, bP as useAuth, cK as useUserStore, b8 as useNuxtApp, bi as onMounted, b1 as openBlock, b2 as createElementBlock, b3 as createBaseVNode, b0 as unref, b9 as createVNode, bb as toDisplayString, bp as ref, bd as computed, aY as useRuntimeConfig, a_ as _export_sfc, bZ as useTemplateRef, dw as useElementVisibility, bI as watch, b4 as createCommentVNode, bn as withCtx, bl as Fragment, bm as renderList, be as createBlock } from "./entry-BT7JN4QJ.js";
import { u as useRetailRocketRecommendations } from "./useRetailRocketRecommendations-Df66aQXc.js";
import "./index-BnLpXmhS.js";
import "./WidgetYandexSplitBadge-BHPL06pQ.js";
import "./constants-BIv1JlXz.js";
const _hoisted_1$1 = { class: "view-retail-rocket-product-item" };
const _hoisted_2 = { class: "view-retail-rocket-product-item__image" };
const _hoisted_3 = ["href"];
const _hoisted_4 = ["src", "alt"];
const _hoisted_5 = {
  key: 1,
  class: "",
  src: _imports_0,
  alt: "Нет изображения"
};
const _hoisted_6 = ["href"];
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "RetailRocketProductItem",
  props: {
    product: {}
  },
  emits: ["onProductClick"],
  setup(__props, { emit: __emit }) {
    const { viewItemGoogleEvent } = useGoogleAnalytics();
    const emit = __emit;
    const props = __props;
    const cartStore = useCartStore();
    const { isAdmin } = useAuth();
    const userStore = useUserStore();
    const images = ref([]);
    const isEmployee = computed(() => userStore.isEmployee && !isAdmin.value);
    const { $getDomainRoute } = useNuxtApp();
    const productUrl = computed(() => {
      const path = `/${String(props.product.fullpath || "").replace(/^\/+/, "")}`;
      return $getDomainRoute(path, false, true).route;
    });
    onMounted(() => {
      images.value = props.product?.images?.map((el) => useRuntimeConfig().public.imgUrl + "/" + el.slider_256) || [];
    });
    const onProductClick = (product) => {
      emit("onProductClick", product);
      cartStore.ADD_TO_VIEW_STORY(product);
      viewItemGoogleEvent(product);
    };
    const employeePrice = computed(() => isEmployee.value ? props.product.employee_price : null);
    const isEmployeePrice = computed(() => employeePrice.value !== null && employeePrice.value > 0);
    const getPrice = computed(() => employeePrice.value ?? props.product.price);
    const getOldPrice = computed(() => isEmployeePrice.value ? props.product.price : props.product.old_price);
    const getDiscount = computed(() => {
      const empPrice = employeePrice.value;
      if (empPrice && props.product.price) {
        return Number(((props.product.price - empPrice) / props.product.price * 100).toFixed(0));
      }
      return Number(props.product.discount);
    });
    const getBonuses = computed(() => isEmployeePrice.value ? 0 : Number(props.product.bonus_points));
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$1, [
        createBaseVNode("div", _hoisted_2, [
          createBaseVNode("a", {
            class: "view-retail-rocket-product-item__image-link",
            target: "_blank",
            href: unref(productUrl),
            onClick: _cache[0] || (_cache[0] = ($event) => onProductClick(__props.product))
          }, [
            unref(images)?.length ? (openBlock(), createElementBlock("img", {
              key: 0,
              loading: "lazy",
              class: "",
              src: unref(images)[0],
              alt: __props.product.name
            }, null, 8, _hoisted_4)) : (openBlock(), createElementBlock("img", _hoisted_5))
          ], 8, _hoisted_3)
        ]),
        createVNode(ProductItemPrice, {
          multiplicity: __props.product.multiplicity,
          oldPrice: unref(getOldPrice),
          price: unref(getPrice),
          bonuses: unref(getBonuses),
          discount: unref(getDiscount),
          isEmployee: unref(isEmployee),
          isRetailRocket: "",
          class: "view-retail-rocket-product-item__price"
        }, null, 8, ["multiplicity", "oldPrice", "price", "bonuses", "discount", "isEmployee"]),
        createBaseVNode("a", {
          target: "_blank",
          href: unref(productUrl),
          class: "view-retail-rocket-product-item__name body-list-header",
          onClick: _cache[1] || (_cache[1] = ($event) => onProductClick(__props.product))
        }, toDisplayString(__props.product.name), 9, _hoisted_6)
      ]);
    };
  }
});
const RetailRocketProductItem = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["__scopeId", "data-v-516ecf4a"]]);
const _hoisted_1 = {
  key: 0,
  class: "page-view-retail-rocket-products__title title-h2-primary"
};
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "RetailRocketProducts",
  props: {
    sliderBlockId: { default: "" },
    sliderTitle: { default: "" },
    products: { default: () => [] }
  },
  emits: ["onAddProductToCart"],
  setup(__props, { emit: __emit }) {
    const { trackRecommendationsBlockViewed, trackRecommendationsTap } = useRetailRocketRecommendations();
    const props = __props;
    const emit = __emit;
    const onAddToCart = (product) => {
      emit("onAddProductToCart", product);
    };
    const blockRef = useTemplateRef("blockRef");
    const isBlockVisible = useElementVisibility(blockRef, { threshold: 0.3 });
    const viewedBlockIds = /* @__PURE__ */ new Set();
    watch(
      [isBlockVisible, () => props.sliderBlockId],
      ([visible, blockId]) => {
        if (!visible || !blockId || viewedBlockIds.has(blockId)) return;
        viewedBlockIds.add(blockId);
        trackRecommendationsBlockViewed(blockId);
      },
      { immediate: true }
    );
    return (_ctx, _cache) => {
      return __props.products.length ? (openBlock(), createElementBlock("div", {
        key: 0,
        ref_key: "blockRef",
        ref: blockRef,
        class: "page-view-retail-rocket-products"
      }, [
        __props.sliderTitle ? (openBlock(), createElementBlock("h2", _hoisted_1, toDisplayString(__props.sliderTitle), 1)) : createCommentVNode("", true),
        createVNode(SnapSlider, {
          id: `retail-rocket-${__props.sliderBlockId}`,
          title: __props.sliderTitle
        }, {
          default: withCtx(() => [
            (openBlock(true), createElementBlock(Fragment, null, renderList(__props.products, (product) => {
              return openBlock(), createBlock(RetailRocketProductItem, {
                key: `retail-rocket-recs-${__props.sliderBlockId}-${product.id}`,
                product,
                showMethod: "grid",
                withAddBtn: false,
                onOnProductClick: ($event) => unref(trackRecommendationsTap)(props.sliderBlockId, product),
                onOnAddProductToCart: ($event) => onAddToCart(product)
              }, null, 8, ["product", "onOnProductClick", "onOnAddProductToCart"]);
            }), 128))
          ]),
          _: 1
        }, 8, ["id", "title"])
      ], 512)) : createCommentVNode("", true);
    };
  }
});
const RetailRocketProducts = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-47872384"]]);
export {
  RetailRocketProducts as default
};
