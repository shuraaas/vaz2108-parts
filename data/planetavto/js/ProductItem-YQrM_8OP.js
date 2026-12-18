!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "88c0975d-b2a5-43a9-a17d-cab8aae8f856", e._sentryDebugIdIdentifier = "sentry-dbid-88c0975d-b2a5-43a9-a17d-cab8aae8f856");
  } catch (e2) {
  }
})();
import { a_ as _export_sfc, bp as ref, bI as watch, b1 as openBlock, b2 as createElementBlock, b3 as createBaseVNode, b0 as unref, bM as withDirectives, cy as vModelText, cH as withKeys, bC as isRef, bL as normalizeStyle, bB as normalizeClass, bd as computed, b8 as useNuxtApp, bf as useRoute, cz as useCartStore, bi as onMounted, be as createBlock, cI as createSlots, bn as withCtx, ba as IconBase, b4 as createCommentVNode, bw as renderSlot, bo as createTextVNode, bb as toDisplayString, bE as UiButton, bH as beautyDate, br as useLocationStore, cj as nextTick, bW as withModifiers, bl as Fragment, bm as renderList, bP as useAuth, cJ as useRetailRocketEvents, cK as useUserStore, b9 as createVNode, bF as __nuxt_component_0, cu as ymGoal, aY as useRuntimeConfig } from "./entry-BT7JN4QJ.js";
import { _ as _imports_0 } from "./_virtual_public-DGZl7XQh.js";
import { S as ScrollSnapSlider } from "./index-BnLpXmhS.js";
import { u as useAction, I as ItemAction } from "./useAction-1qVfefkp.js";
import { P as ProductItemMultiplicity, a as ProductItemSales, b as ProductItemPrice, c as ProductItemRating } from "./ProductItemSales-D2F5jY4H.js";
import { v as vOnClickOutside } from "./index-BnYK4g_T.js";
import { u as useGoogleAnalytics } from "./useGoogleAnalytics-BRZ8UdBL.js";
const _hoisted_1$3 = ["size", "type", "button-style"];
const _hoisted_2$3 = ["disabled"];
const _hoisted_3$3 = { class: "button__text" };
const _hoisted_4$3 = ["disabled"];
const _hoisted_5$3 = ["disabled"];
const _sfc_main$4 = {
  __name: "CommonCatalogProductItemUIProductItemQuantityEditor",
  props: {
    size: {
      type: String,
      default: "s",
      validator: (value) => ["s", "m"].includes(value)
    },
    type: {
      type: String,
      default: "accent",
      validator: (value) => ["accent", "subdued"].includes(value)
    },
    disabled: {
      type: Boolean,
      default: false
    },
    isLoading: {
      type: Boolean,
      default: false
    },
    buttonStyle: {
      type: String,
      default: "main",
      validator: (value) => ["main"].includes(value)
    },
    text: {
      type: String,
      default: ""
    },
    height: {
      type: String,
      default: ""
    },
    quantityEditorData: {
      type: Object,
      default: () => ({
        disablePlus: false,
        disableMinus: false,
        quantity: 1
      })
    },
    blackFriday: {
      type: Boolean,
      default: false
    },
    multiplicity: {
      type: Number,
      default: 1
    },
    maxCount: {
      type: Number,
      default: 1
    }
  },
  emits: ["changeQuantity"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const localQuantity = ref(props.quantityEditorData.quantity);
    const isDisabled = computed(() => props.isLoading || props.disabled);
    watch(
      () => props.quantityEditorData.quantity,
      (value) => {
        localQuantity.value = value;
      }
    );
    const applyQuantity = () => {
      if (isDisabled.value) return;
      let value = Number(localQuantity.value);
      if (Number.isNaN(value)) {
        value = props.quantityEditorData.quantity;
      }
      const maxAllowed = Math.floor(props.maxCount / props.multiplicity) * props.multiplicity;
      if (value > 0) {
        value = Math.ceil(value / props.multiplicity) * props.multiplicity;
        value = Math.max(props.multiplicity, value);
      }
      value = Math.min(value, maxAllowed);
      localQuantity.value = value;
      if (value === props.quantityEditorData.quantity) {
        return;
      }
      emit("changeQuantity", {
        type: "input",
        quantity: value
      });
    };
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        class: normalizeClass(["button body-buttons-primary", [
          { "black-friday": __props.blackFriday },
          { "button--loading": props.isLoading }
        ]]),
        size: __props.size,
        type: __props.type,
        "button-style": __props.buttonStyle,
        style: normalizeStyle({ height: __props.height })
      }, [
        createBaseVNode("button", {
          class: "button__quantity",
          disabled: unref(isDisabled) || __props.quantityEditorData.disableMinus,
          onClick: _cache[0] || (_cache[0] = ($event) => _ctx.$emit("changeQuantity", "minus"))
        }, [..._cache[3] || (_cache[3] = [
          createBaseVNode("svg", {
            xmlns: "http://www.w3.org/2000/svg",
            width: "24",
            height: "24",
            viewBox: "0 0 24 24",
            fill: "none"
          }, [
            createBaseVNode("path", {
              "fill-rule": "evenodd",
              "clip-rule": "evenodd",
              d: "M6.62069 10.9653C6.04911 10.9653 6 11.4282 6 11.9998C6 12.5714 6.04911 13.0343 6.62069 13.0343H17.3793C17.9509 13.0343 18 12.5714 18 11.9998C18 11.4282 17.9509 10.9653 17.3793 10.9653H6.62069Z",
              fill: "white"
            })
          ], -1)
        ])], 8, _hoisted_2$3),
        createBaseVNode("p", _hoisted_3$3, [
          withDirectives(createBaseVNode("input", {
            "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => isRef(localQuantity) ? localQuantity.value = $event : null),
            id: "quantity-input",
            class: "button__input",
            type: "number",
            min: "1",
            disabled: unref(isDisabled),
            onKeydown: withKeys(applyQuantity, ["enter"]),
            onBlur: applyQuantity
          }, null, 40, _hoisted_4$3), [
            [vModelText, unref(localQuantity)]
          ])
        ]),
        createBaseVNode("button", {
          class: "button__quantity",
          disabled: unref(isDisabled) || __props.quantityEditorData.disablePlus,
          onClick: _cache[2] || (_cache[2] = ($event) => _ctx.$emit("changeQuantity", "plus"))
        }, [..._cache[4] || (_cache[4] = [
          createBaseVNode("svg", {
            xmlns: "http://www.w3.org/2000/svg",
            width: "24",
            height: "24",
            viewBox: "0 0 24 24",
            fill: "none"
          }, [
            createBaseVNode("path", {
              "fill-rule": "evenodd",
              "clip-rule": "evenodd",
              d: "M17.3793 10.9655H13.0345V6.62069C13.0345 6.04911 12.5716 6 12 6C11.4284 6 10.9655 6.04911 10.9655 6.62069V10.9655H6.62069C6.04911 10.9655 6 11.4284 6 12C6 12.5716 6.04911 13.0345 6.62069 13.0345H10.9655V17.3793C10.9655 17.9509 11.4284 18 12 18C12.5716 18 13.0345 17.9509 13.0345 17.3793V13.0345H17.3793C17.9509 13.0345 18 12.5716 18 12C18 11.4284 17.9509 10.9655 17.3793 10.9655Z",
              fill: "white"
            })
          ], -1)
        ])], 8, _hoisted_5$3)
      ], 14, _hoisted_1$3);
    };
  }
};
const ProductItemQuantityEditor = /* @__PURE__ */ _export_sfc(_sfc_main$4, [["__scopeId", "data-v-11b9651d"]]);
const _sfc_main$3 = {
  __name: "CommonCatalogProductItemUIProductItemButton",
  props: {
    maxCount: {
      type: Number,
      default: 0
    },
    minPickupDate: {
      type: Object,
      default: () => ({})
    },
    deliveryTime: {
      type: String,
      default: ""
    },
    productId: {
      type: Number,
      default: 0
    },
    size: {
      type: String,
      default: "m"
    },
    noDatesInButton: {
      type: Boolean,
      default: false
    },
    blackFriday: {
      type: Boolean,
      default: false
    },
    buttonText: {
      type: String,
      default: ""
    },
    buttonStyle: {
      type: String,
      default: "main"
    },
    isComparisson: {
      type: Boolean,
      default: false
    }
  },
  emits: ["addToCart", "addToCartGoogleEvent"],
  setup(__props, { emit: __emit }) {
    const { $dayjs } = useNuxtApp();
    const route = useRoute();
    const emit = __emit;
    const props = __props;
    const isMobile = ref(false);
    const isMounted = ref(false);
    const buttonData = computed(() => {
      if (props.buttonText) {
        return {
          disabled: false,
          text: props.buttonText,
          quantityEditor: false
        };
      }
      if (!props.maxCount) {
        return {
          disabled: true,
          text: "Нет в наличии",
          quantityEditor: false
        };
      } else {
        if (isMounted.value && productInCart.value) {
          return {
            disabled: false,
            text: productInCart.value.quantity,
            quantityEditor: true
          };
        }
        const minPickupDate = props.minPickupDate?.date ? $dayjs(props.minPickupDate.date) : "";
        const deliveryDate = props.deliveryTime ? $dayjs(props.deliveryTime) : "";
        let date;
        if (minPickupDate) {
          if (deliveryDate) {
            if (deliveryDate && minPickupDate < deliveryDate) {
              date = beautyDateString(props.minPickupDate.date);
            } else {
              date = beautyDateString(props.deliveryTime);
            }
          } else {
            date = beautyDateString(props.minPickupDate.date);
          }
        } else {
          date = beautyDateString(props.deliveryTime);
        }
        return {
          disabled: false,
          text: props.noDatesInButton ? "В корзину" : date,
          quantityEditor: false
        };
      }
    });
    const quantityEditorData = computed(() => {
      return {
        disablePlus: productInCart.value.quantity + productInCart.value.multiplicity > props.maxCount,
        disableMinus: productInCart.value.quantity - productInCart.value.multiplicity < 0,
        quantity: productInCart.value.quantity
      };
    });
    const cartStore = useCartStore();
    const productInCart = computed(() => {
      return cartStore.cart?.find((item) => item.id === props.productId);
    });
    onMounted(() => {
      nextTick(() => {
        isMobile.value = window.innerWidth < 768;
        isMounted.value = true;
      });
    });
    const addToCart = () => {
      if ("scheduler" in globalThis) {
        globalThis.scheduler.postTask(() => emit("addToCart"));
        globalThis.scheduler.postTask(() => triggerMetrics());
        globalThis.scheduler.postTask(() => emit("addToCartGoogleEvent"));
      } else {
        emit("addToCart");
        triggerMetrics();
        emit("addToCartGoogleEvent");
      }
    };
    const triggerMetrics = () => {
      ym(29743435, "reachGoal", "put_in_cart");
      if (route.name === "catalog-search") {
        ym(29743435, "reachGoal", "add_product_to_cart_from_search");
      }
      if (route.name === "catalog-all") {
        ym(29743435, "reachGoal", "add_product_to_cart_from_catalog");
      }
    };
    const beautyDateString = (date) => {
      if (!date) {
        return "В корзину";
      }
      return beautyDate(date, !useLocationStore().isCdek, $dayjs);
    };
    const changeQuantity = (type) => {
      const cartStore2 = useCartStore();
      const newQuantity = type === "plus" ? productInCart.value.quantity + productInCart.value.multiplicity : productInCart.value.quantity - productInCart.value.multiplicity;
      if (newQuantity <= 0) {
        if ("scheduler" in globalThis) {
          globalThis.scheduler.postTask(() => cartStore2.removeFromCart(productInCart.value));
        } else {
          cartStore2.removeFromCart(productInCart.value);
        }
      }
      if (newQuantity > 0 && newQuantity <= props.maxCount) {
        if ("scheduler" in globalThis) {
          globalThis.scheduler.postTask(() => cartStore2.editQuantityProductInCart({
            product: productInCart.value,
            quantity: newQuantity
          }));
        } else {
          cartStore2.editQuantityProductInCart({
            product: productInCart.value,
            quantity: newQuantity
          });
        }
      }
    };
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        class: normalizeClass(["product-item-button", { "is-mounted": unref(isMounted) }])
      }, [
        !unref(isMounted) || unref(isMounted) && !unref(buttonData).quantityEditor ? (openBlock(), createBlock(UiButton, {
          key: 0,
          type: __props.isComparisson ? "subdued" : "accent",
          buttonStyle: __props.buttonStyle,
          blackFriday: __props.blackFriday,
          size: unref(isMobile) || __props.size === "s" ? "s" : "m",
          disabled: unref(buttonData).disabled,
          onOnClick: addToCart
        }, createSlots({ _: 2 }, [
          !unref(buttonData).disabled ? {
            name: "icon_before",
            fn: withCtx(() => [
              !_ctx.$slots.icon ? (openBlock(), createBlock(IconBase, {
                key: 0,
                width: 17,
                height: 16,
                name: "shop/cart"
              })) : createCommentVNode("", true),
              renderSlot(_ctx.$slots, "icon", {}, void 0, true)
            ]),
            key: "0"
          } : void 0,
          unref(isMounted) ? {
            name: "default",
            fn: withCtx(() => [
              createTextVNode(toDisplayString(unref(buttonData).text), 1)
            ]),
            key: "1"
          } : void 0
        ]), 1032, ["type", "buttonStyle", "blackFriday", "size", "disabled"])) : unref(isMounted) && unref(buttonData).quantityEditor ? (openBlock(), createBlock(ProductItemQuantityEditor, {
          key: 1,
          type: "accent",
          buttonStyle: "main",
          blackFriday: __props.blackFriday,
          size: unref(isMobile) || __props.size === "s" ? "s" : "m",
          maxCount: __props.maxCount,
          multiplicity: unref(productInCart).multiplicity,
          quantityEditorData: unref(quantityEditorData),
          onChangeQuantity: changeQuantity
        }, null, 8, ["blackFriday", "size", "maxCount", "multiplicity", "quantityEditorData"])) : createCommentVNode("", true)
      ], 2);
    };
  }
};
const ProductItemButton = /* @__PURE__ */ _export_sfc(_sfc_main$3, [["__scopeId", "data-v-985eeb81"]]);
const _hoisted_1$2 = { class: "property-values-list title-h3-cardname-primary-sm" };
const _hoisted_2$2 = { class: "property-values-list__property-name" };
const _hoisted_3$2 = { class: "property-values-list__right-content" };
const _hoisted_4$2 = {
  key: 0,
  class: "property-values-list__list-wrapper"
};
const _hoisted_5$2 = { class: "property-values-list__list-inner-wrapper" };
const _sfc_main$2 = {
  __name: "CommonCatalogProductItemUIProductItemValuesList",
  props: {
    property: {
      type: Object,
      default: () => ({})
    },
    propertyWithListShown: {
      type: String,
      default: ""
    }
  },
  emits: ["openList", "closeList"],
  setup(__props, { emit: __emit }) {
    const emit = __emit;
    const props = __props;
    const changeListState = () => {
      if (props.propertyWithListShown === props.property.name) {
        closeList();
      } else {
        openList();
      }
    };
    const openList = () => {
      emit("openList", props.property.name);
    };
    const closeList = () => {
      emit("closeList");
    };
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$2, [
        createBaseVNode("div", _hoisted_2$2, toDisplayString(__props.property.name), 1),
        createBaseVNode("div", _hoisted_3$2, [
          createBaseVNode("button", {
            class: "property-values-list__show-list-button title-h3-cardname-primary-sm",
            type: "button",
            onClick: withModifiers(changeListState, ["stop"])
          }, [..._cache[0] || (_cache[0] = [
            createTextVNode(" Несколько значений ", -1),
            createBaseVNode("svg", {
              xmlns: "http://www.w3.org/2000/svg",
              width: "17",
              height: "16",
              fill: "none"
            }, [
              createBaseVNode("path", {
                fill: "#1D42C2",
                "fill-opacity": ".6",
                "fill-rule": "evenodd",
                d: "M3.167 5.334h-.666v-2h-.667v-.667h1.333v2.667Zm0 6H1.834v-.668h2v2.667h-2v-.667h1.333v-.333h-.666v-.667h.666v-.333Zm-1.333-4h1.2l-1.2 1.4v.6h2v-.667h-1.2l1.2-1.4v-.6h-2v.667Zm3.334-2.667V3.333H14.5v1.334H5.168Zm0 8H14.5v-1.333H5.168v1.333Zm9.333-4H5.168V7.333H14.5v1.334Z",
                "clip-rule": "evenodd"
              })
            ], -1)
          ])]),
          __props.propertyWithListShown === __props.property.name ? (openBlock(), createElementBlock("div", _hoisted_4$2, [
            createBaseVNode("div", _hoisted_5$2, [
              withDirectives((openBlock(), createElementBlock("ul", {
                class: normalizeClass(["property-values-list__list", { "two-columns": __props.property.values.length > 13 }])
              }, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(__props.property.values, (value, i) => {
                  return openBlock(), createElementBlock("li", {
                    key: i,
                    class: "property-values-list__value"
                  }, toDisplayString(value), 1);
                }), 128))
              ], 2)), [
                [unref(vOnClickOutside), closeList]
              ])
            ])
          ])) : createCommentVNode("", true)
        ])
      ]);
    };
  }
};
const ProductItemValuesList = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["__scopeId", "data-v-e0b64df2"]]);
const _hoisted_1$1 = { class: "product-items-properties" };
const _hoisted_2$1 = {
  key: 0,
  class: "product-items-properties__item title-h3-cardname-primary-sm"
};
const _hoisted_3$1 = { class: "product-items-properties__value" };
const _hoisted_4$1 = {
  key: 1,
  class: "product-items-properties__item title-h3-cardname-primary-sm"
};
const _hoisted_5$1 = { class: "product-items-properties__value" };
const _hoisted_6$1 = { class: "product-items-properties__name" };
const _hoisted_7$1 = { class: "product-items-properties__value" };
const _hoisted_8$1 = { class: "product-items-properties__name" };
const _hoisted_9$1 = { class: "product-items-properties__value" };
const _sfc_main$1 = {
  __name: "CommonCatalogProductItemUIProductItemProperties",
  props: {
    product: {
      type: Object,
      required: true
    }
  },
  setup(__props) {
    const propertyWithListShown = ref("");
    const openValuesList = (propertyName) => {
      propertyWithListShown.value = propertyName;
    };
    const closeValuesList = () => {
      propertyWithListShown.value = "";
    };
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("ul", _hoisted_1$1, [
        __props.product.article ? (openBlock(), createElementBlock("li", _hoisted_2$1, [
          _cache[0] || (_cache[0] = createBaseVNode("div", { class: "product-items-properties__name" }, " Артикул ", -1)),
          createBaseVNode("div", _hoisted_3$1, toDisplayString(__props.product.article.replace(/[^a-zа-я0-9]/gi, "")), 1)
        ])) : createCommentVNode("", true),
        __props.product.brand ? (openBlock(), createElementBlock("li", _hoisted_4$1, [
          _cache[1] || (_cache[1] = createBaseVNode("div", { class: "product-items-properties__name" }, " Бренд ", -1)),
          createBaseVNode("div", _hoisted_5$1, toDisplayString(__props.product.brand.name), 1)
        ])) : createCommentVNode("", true),
        (openBlock(true), createElementBlock(Fragment, null, renderList(__props.product.properties, (property, index) => {
          return openBlock(), createElementBlock("li", {
            key: index,
            class: "product-items-properties__item title-h3-cardname-primary-sm"
          }, [
            !property.values && property.value ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
              createBaseVNode("div", _hoisted_6$1, toDisplayString(property.name), 1),
              createBaseVNode("div", _hoisted_7$1, toDisplayString(property.value), 1)
            ], 64)) : property.values && property.values.length === 1 ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [
              createBaseVNode("div", _hoisted_8$1, toDisplayString(property.name), 1),
              createBaseVNode("div", _hoisted_9$1, toDisplayString(property.value), 1)
            ], 64)) : (openBlock(), createBlock(ProductItemValuesList, {
              key: 2,
              property,
              propertyWithListShown: unref(propertyWithListShown),
              onOpenList: openValuesList,
              onCloseList: closeValuesList
            }, null, 8, ["property", "propertyWithListShown"]))
          ]);
        }), 128))
      ]);
    };
  }
};
const ProductItemProperties = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["__scopeId", "data-v-a657b26c"]]);
const _hoisted_1 = { class: "product-item__image-wrapper" };
const _hoisted_2 = ["href"];
const _hoisted_3 = { class: "product-item__image-layers" };
const _hoisted_4 = ["onMouseover"];
const _hoisted_5 = ["src", "alt"];
const _hoisted_6 = {
  key: 1,
  class: "scroll-snap-slide",
  src: _imports_0,
  alt: "Нет изображения"
};
const _hoisted_7 = { class: "product-item__actions" };
const _hoisted_8 = { class: "product-item__top-left" };
const _hoisted_9 = ["onClick"];
const _hoisted_10 = ["href"];
const _hoisted_11 = ["href"];
const _hoisted_12 = { class: "product-item__buttons-wrapper" };
const _sfc_main = {
  __name: "CommonCatalogProductItem",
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
    withAddBtn: {
      type: Boolean,
      default: true
    },
    withCompareBtn: {
      type: Boolean,
      default: true
    },
    isComparisson: {
      type: Boolean,
      default: false
    },
    isRetailRocketRec: {
      type: Boolean,
      default: false
    }
  },
  emits: ["onAddProductToCart", "onProductClick", "onComparissonClick", "onWishlistClick"],
  setup(__props, { emit: __emit }) {
    const route = useRoute();
    const { isAdmin } = useAuth();
    const { viewItemGoogleEvent, addToCartGoogleEvent } = useGoogleAnalytics();
    const { trackAddToBasket } = useRetailRocketEvents();
    const emit = __emit;
    const props = __props;
    const cartStore = useCartStore();
    const userStore = useUserStore();
    const slider = ref(null);
    const scrollSnapSliderRef = ref(null);
    const images = ref([]);
    const { inWishlist, inCompareList } = useAction(props.product);
    const isEmployee = computed(() => userStore.isEmployee && !isAdmin.value);
    const isEmployeePrice = computed(() => !!props.product.employee_price && isEmployee.value);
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
    const createPostTask = (task) => {
      if ("scheduler" in globalThis) {
        globalThis.scheduler.postTask(task, { priority: "background" });
      } else {
        task();
      }
    };
    const addProductToCart = (product) => {
      emit("onAddProductToCart", product);
      if (!props.isRetailRocketRec) {
        trackAddToBasket(product);
      }
      createPostTask(() => cartStore.addToCart(product));
    };
    const onAddToCartGoogleEvent = (product) => {
      createPostTask(() => addToCartGoogleEvent(product, route.name));
    };
    const onProductClick = (product) => {
      emit("onProductClick", product);
      cartStore.ADD_TO_VIEW_STORY(product);
      viewItemGoogleEvent(product);
    };
    const clicksCount = ref(0);
    const onCompareClick = () => {
      clicksCount.value++;
      if (clicksCount.value === 1) {
        ymGoal("product_compare_first_click");
      }
    };
    const getPrice = computed(() => isEmployeePrice.value ? props.product.employee_price : props.product.price);
    const getOldPrice = computed(() => isEmployeePrice.value ? props.product.price : props.product.old_price);
    const getDiscount = computed(() => {
      if (isEmployeePrice.value) return Number(((props.product.price - props.product.employee_price) / props.product.price * 100).toFixed(0));
      return Number(props.product.discount);
    });
    const getBonuses = computed(() => {
      if (isEmployeePrice.value) return 0;
      return Number(props.product.bonus_points);
    });
    return (_ctx, _cache) => {
      const _component_ClientOnly = __nuxt_component_0;
      const _component_client_only = __nuxt_component_0;
      return openBlock(), createElementBlock("div", {
        class: normalizeClass(["product-item", { "product-item_list": __props.showMethod === "list" }])
      }, [
        createBaseVNode("div", _hoisted_1, [
          createBaseVNode("div", {
            class: normalizeClass(["product-item__image", { "product-item__image_list": __props.showMethod === "list" }])
          }, [
            createBaseVNode("a", {
              class: "product-item__image-link",
              target: "_blank",
              href: unref(productUrl),
              onClick: _cache[0] || (_cache[0] = ($event) => onProductClick(__props.product))
            }, [
              createBaseVNode("div", _hoisted_3, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(unref(images), (layer, i) => {
                  return openBlock(), createElementBlock("div", {
                    key: i,
                    style: normalizeStyle({ width: 100 / unref(images).length + "%" }),
                    onMouseover: ($event) => unref(slider).slideTo(i)
                  }, null, 44, _hoisted_4);
                }), 128))
              ]),
              createBaseVNode("div", {
                ref_key: "scrollSnapSliderRef",
                ref: scrollSnapSliderRef,
                class: "product-item__slider scroll-snap-slider"
              }, [
                unref(images)?.length ? (openBlock(true), createElementBlock(Fragment, { key: 0 }, renderList(unref(images), (img, i) => {
                  return openBlock(), createElementBlock("img", {
                    key: i,
                    loading: "lazy",
                    class: "scroll-snap-slide",
                    src: img,
                    alt: __props.product.name
                  }, null, 8, _hoisted_5);
                }), 128)) : (openBlock(), createElementBlock("img", _hoisted_6))
              ], 512)
            ], 8, _hoisted_2),
            createBaseVNode("div", _hoisted_7, [
              createVNode(_component_ClientOnly, null, {
                default: withCtx(() => [
                  createVNode(ItemAction, {
                    ignoreCSSActive: "",
                    size: "small",
                    active: unref(inWishlist),
                    action: () => {
                      inWishlist.value = __props.product;
                      if (unref(inWishlist)) _ctx.$emit("onWishlistClick", __props.product);
                    }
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
                    active: __props.isComparisson ? false : unref(inCompareList),
                    action: () => {
                      inCompareList.value = __props.product;
                      if (!unref(inCompareList)) _ctx.$emit("onComparissonClick", __props.product);
                      onCompareClick();
                    }
                  }, {
                    default: withCtx(() => [
                      createVNode(IconBase, {
                        width: 18,
                        height: 18,
                        name: __props.isComparisson ? "control/trash" : "favorite/compare-outline"
                      }, null, 8, ["name"])
                    ]),
                    _: 1
                  }, 8, ["active", "action"])) : createCommentVNode("", true)
                ]),
                _: 1
              })
            ]),
            createBaseVNode("div", _hoisted_8, [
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
                }, null, 10, _hoisted_9);
              }), 128))
            ], 2)
          ], 2)
        ]),
        renderSlot(_ctx.$slots, "default", {}, void 0, true),
        __props.showMethod === "grid" ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
          createVNode(ProductItemPrice, {
            multiplicity: __props.product.multiplicity,
            oldPrice: unref(getOldPrice),
            price: unref(getPrice),
            hasExtraBonuses: unref(hasExtraBonuses),
            bonuses: unref(getBonuses),
            discount: unref(getDiscount),
            isEmployee: unref(isEmployee)
          }, null, 8, ["multiplicity", "oldPrice", "price", "hasExtraBonuses", "bonuses", "discount", "isEmployee"]),
          createBaseVNode("a", {
            target: "_blank",
            href: unref(productUrl),
            class: normalizeClass(["product-item__name body-list-header", { "has-rating": unref(reviewStatistic).count }]),
            onClick: _cache[1] || (_cache[1] = ($event) => onProductClick(__props.product))
          }, toDisplayString(__props.product.name), 11, _hoisted_10),
          unref(reviewStatistic).count ? (openBlock(), createBlock(ProductItemRating, {
            key: 0,
            class: "product-item__rating",
            count: unref(reviewStatistic).count,
            score: unref(reviewStatistic).score
          }, null, 8, ["count", "score"])) : createCommentVNode("", true),
          __props.withAddBtn ? (openBlock(), createBlock(ProductItemButton, {
            key: 1,
            blackFriday: unref(blackFridayData).showBuyButtonStyles,
            maxCount: __props.product.max_count,
            minPickupDate: __props.product.min_pickup_date,
            deliveryTime: __props.product.delivery_time_dt,
            productId: __props.product.id,
            noDatesInButton: __props.noDatesInButton,
            isComparisson: __props.isComparisson,
            onAddToCart: _cache[2] || (_cache[2] = ($event) => addProductToCart(__props.product)),
            onAddToCartGoogleEvent: _cache[3] || (_cache[3] = ($event) => onAddToCartGoogleEvent(__props.product))
          }, null, 8, ["blackFriday", "maxCount", "minPickupDate", "deliveryTime", "productId", "noDatesInButton", "isComparisson"])) : createCommentVNode("", true)
        ], 64)) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
          createBaseVNode("div", null, [
            createBaseVNode("a", {
              class: "product-item__product-name title-h3-cardname-primary",
              target: "_blank",
              href: unref(productUrl),
              onClick: _cache[4] || (_cache[4] = ($event) => onProductClick(__props.product))
            }, toDisplayString(__props.product.name), 9, _hoisted_11),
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
              multiplicity: __props.product.multiplicity,
              oldPrice: unref(getOldPrice),
              price: unref(getPrice),
              hasExtraBonuses: unref(hasExtraBonuses),
              bonuses: unref(getBonuses),
              discount: unref(getDiscount),
              isEmployee: unref(isEmployee)
            }, null, 8, ["multiplicity", "oldPrice", "price", "hasExtraBonuses", "bonuses", "discount", "isEmployee"]),
            createBaseVNode("div", _hoisted_12, [
              __props.withAddBtn ? (openBlock(), createBlock(ProductItemButton, {
                key: 0,
                size: "s",
                maxCount: __props.product.max_count,
                minPickupDate: __props.product.min_pickup_date,
                deliveryTime: __props.product.delivery_time_dt,
                productId: __props.product.id,
                noDatesInButton: __props.noDatesInButton,
                onAddToCart: _cache[5] || (_cache[5] = ($event) => addProductToCart(__props.product)),
                onAddToCartGoogleEvent: _cache[6] || (_cache[6] = ($event) => onAddToCartGoogleEvent(__props.product))
              }, null, 8, ["maxCount", "minPickupDate", "deliveryTime", "productId", "noDatesInButton"])) : createCommentVNode("", true),
              createVNode(ItemAction, {
                class: "product-image__wish-list-button",
                withoutPadding: "",
                size: "medium",
                ignoreCSSActive: true,
                active: unref(inWishlist),
                action: () => {
                  inWishlist.value = __props.product;
                  if (unref(inWishlist)) _ctx.$emit("onWishlistClick", __props.product);
                }
              }, {
                default: withCtx(() => [
                  createVNode(_component_client_only, null, {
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
                  })
                ]),
                _: 1
              }, 8, ["active", "action"]),
              __props.withCompareBtn ? (openBlock(), createBlock(ItemAction, {
                key: 1,
                class: "product-image__comparison-button",
                withoutPadding: "",
                size: "medium",
                active: unref(inCompareList),
                action: () => {
                  inCompareList.value = __props.product;
                  if (!unref(inCompareList)) _ctx.$emit("onComparissonClick", __props.product);
                  onCompareClick();
                }
              }, {
                default: withCtx(() => [
                  createVNode(_component_client_only, null, {
                    default: withCtx(() => [
                      createVNode(IconBase, {
                        width: 22,
                        height: 22,
                        name: "favorite/compare-outline"
                      })
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }, 8, ["active", "action"])) : createCommentVNode("", true)
            ])
          ])
        ], 64))
      ], 2);
    };
  }
};
const ProductItem = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-29224381"]]);
const ProductItem$1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: ProductItem
}, Symbol.toStringTag, { value: "Module" }));
export {
  ProductItem as P,
  ProductItemQuantityEditor as a,
  ProductItemButton as b,
  ProductItemProperties as c,
  ProductItem$1 as d
};
