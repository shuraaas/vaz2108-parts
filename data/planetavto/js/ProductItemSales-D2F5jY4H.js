!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "b6c206f2-001b-439d-9b97-53f5418f01e9", e._sentryDebugIdIdentifier = "sentry-dbid-b6c206f2-001b-439d-9b97-53f5418f01e9");
  } catch (e2) {
  }
})();
import { a_ as _export_sfc, b1 as openBlock, b2 as createElementBlock, b0 as unref, bB as normalizeClass, bb as toDisplayString, b4 as createCommentVNode, b3 as createBaseVNode, bo as createTextVNode, b9 as createVNode, ba as IconBase, be as createBlock, bn as withCtx, bd as computed, bF as __nuxt_component_0, bl as Fragment } from "./entry-BT7JN4QJ.js";
import { _ as _sfc_main$4, a as _sfc_main$5 } from "./WidgetYandexSplitBadge-BHPL06pQ.js";
const _hoisted_1$3 = { class: "product-item-price" };
const _hoisted_2$3 = {
  key: 0,
  class: "product-item-price__old"
};
const _hoisted_3$2 = { class: "product-item-price__new" };
const _hoisted_4$1 = { class: "product-item-price__new-price-and-bonuses" };
const _hoisted_5$1 = { class: "product-item-price__act body-price-primary" };
const _hoisted_6 = {
  key: 0,
  class: "product-item-price__act-multiplicity body-price-secondary"
};
const _sfc_main$3 = {
  __name: "CommonCatalogProductItemUIProductItemPrice",
  props: {
    oldPrice: {
      type: Number,
      default: 0
    },
    price: {
      type: Number,
      default: 0
    },
    bonuses: {
      type: Number,
      default: 0
    },
    hasExtraBonuses: {
      type: Boolean,
      default: false
    },
    multiplicity: {
      type: Number,
      default: 0
    },
    discount: {
      type: Number,
      default: null
    },
    withoutOldPrice: {
      type: Boolean,
      default: false
    },
    isEmployee: {
      type: Boolean,
      default: false
    },
    isRetailRocket: {
      type: Boolean,
      default: false
    }
  },
  setup(__props) {
    const props = __props;
    const oldPriceCurrency = computed(() => {
      if (props.oldPrice === 0 || props.oldPrice <= props.price || !props.discount) {
        return "";
      }
      return new Intl.NumberFormat(
        "ru-RU",
        { style: "currency", currency: "RUB", maximumFractionDigits: 0, minimumFractionDigits: 0 }
      ).format(props.oldPrice);
    });
    const priceCurrency = computed(() => {
      return new Intl.NumberFormat(
        "ru-RU",
        { style: "currency", currency: "RUB", maximumFractionDigits: 0, minimumFractionDigits: 0 }
      ).format(props.price);
    });
    return (_ctx, _cache) => {
      const _component_client_only = __nuxt_component_0;
      return openBlock(), createElementBlock("div", _hoisted_1$3, [
        !__props.withoutOldPrice ? (openBlock(), createElementBlock("div", _hoisted_2$3, [
          unref(oldPriceCurrency) ? (openBlock(), createElementBlock("span", {
            key: 0,
            class: normalizeClass(["product-item-price__line-through body-badge-primary-sm-sb", { "is-employee": __props.isEmployee }])
          }, toDisplayString(unref(oldPriceCurrency)), 3)) : createCommentVNode("", true),
          __props.discount ? (openBlock(), createElementBlock("span", {
            key: 1,
            class: normalizeClass(["product-item-price__percent body-badge-primary-sm-sb", { "is-employee": __props.isEmployee }])
          }, "– " + toDisplayString(__props.discount) + "%", 3)) : createCommentVNode("", true)
        ])) : createCommentVNode("", true),
        createBaseVNode("div", _hoisted_3$2, [
          createBaseVNode("div", _hoisted_4$1, [
            createBaseVNode("div", _hoisted_5$1, [
              createTextVNode(toDisplayString(unref(priceCurrency)), 1),
              __props.multiplicity > 1 ? (openBlock(), createElementBlock("span", _hoisted_6, "/ шт")) : createCommentVNode("", true)
            ]),
            __props.bonuses && !__props.isEmployee ? (openBlock(), createElementBlock("div", {
              key: 0,
              class: normalizeClass(["product-item-price__bonuses body-badge-primary-lg", [
                { "has-extra": __props.hasExtraBonuses }
              ]])
            }, [
              createVNode(IconBase, {
                width: 14,
                height: 14,
                name: "planet"
              }),
              createBaseVNode("span", null, toDisplayString(__props.bonuses), 1)
            ], 2)) : createCommentVNode("", true)
          ])
        ]),
        !__props.isRetailRocket ? (openBlock(), createBlock(_component_client_only, { key: 1 }, {
          default: withCtx(() => [
            createVNode(_sfc_main$4, {
              class: "product-item-price__widget",
              price: props.price
            }, null, 8, ["price"]),
            createVNode(_sfc_main$5, {
              class: "product-item-price__widget",
              price: props.price
            }, null, 8, ["price"])
          ]),
          _: 1
        })) : createCommentVNode("", true)
      ]);
    };
  }
};
const ProductItemPrice = /* @__PURE__ */ _export_sfc(_sfc_main$3, [["__scopeId", "data-v-a7225d63"]]);
const _hoisted_1$2 = { class: "product-item-rating" };
const _hoisted_2$2 = { class: "product-item-rating__score body-badge-primary-lg" };
const _hoisted_3$1 = { class: "product-item-rating__count body-badge-primary-md" };
const _sfc_main$2 = {
  __name: "CommonCatalogProductItemUIProductItemRating",
  props: {
    score: {
      type: String,
      default: ""
    },
    count: {
      type: Number,
      default: 0
    }
  },
  setup(__props) {
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$2, [
        createVNode(IconBase, {
          class: "product-item-rating__star",
          width: 16,
          height: 16,
          name: "favorite/star-fill"
        }),
        createBaseVNode("span", _hoisted_2$2, toDisplayString(__props.score), 1),
        createBaseVNode("span", _hoisted_3$1, "(" + toDisplayString(__props.count) + ")", 1)
      ]);
    };
  }
};
const ProductItemRating = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["__scopeId", "data-v-40372b0b"]]);
const _hoisted_1$1 = { class: "product-item-multiplicity" };
const _hoisted_2$1 = { class: "product-item-multiplicity__text body-badge-primary-sm-sb" };
const _sfc_main$1 = {
  __name: "CommonCatalogProductItemUIProductItemMultiplicity",
  props: {
    multiplicity: {
      type: Number,
      default: 0
    }
  },
  setup(__props) {
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$1, [
        createBaseVNode("span", _hoisted_2$1, "Кратно " + toDisplayString(__props.multiplicity) + " шт. ", 1)
      ]);
    };
  }
};
const ProductItemMultiplicity = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["__scopeId", "data-v-8a7d85a1"]]);
const _hoisted_1 = { class: "product-item-sales" };
const _hoisted_2 = {
  key: 0,
  class: "product-item-sales__item product-item-sales__item_black-friday"
};
const _hoisted_3 = { class: "product-item-sales__item-icon" };
const _hoisted_4 = {
  key: 0,
  class: "product-item-sales__item product-item-sales__item_promocode body-badge-primary-sm-sb"
};
const _hoisted_5 = {
  key: 1,
  class: "product-item-sales__item"
};
const _sfc_main = {
  __name: "CommonCatalogProductItemUIProductItemSales",
  props: {
    sales: {
      type: Array,
      default: () => []
    },
    blackFridayData: {
      type: Object,
      default: () => ({})
    }
  },
  setup(__props) {
    const props = __props;
    const promocode = computed(() => {
      return props.sales.find((sale) => sale.promocode);
    });
    const salesWithoutPromocode = computed(() => {
      return props.sales.filter((sale) => !sale.promocode);
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        __props.blackFridayData.showSalesSticker ? (openBlock(), createElementBlock("div", _hoisted_2, [
          createBaseVNode("div", _hoisted_3, [
            createVNode(IconBase, {
              name: "shop/gift-stroke",
              width: 22,
              height: 22
            })
          ]),
          _cache[0] || (_cache[0] = createBaseVNode("div", { class: "product-item-sales__item-text body-badge-primary-lg" }, " Черная пятница ", -1))
        ])) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
          unref(promocode) ? (openBlock(), createElementBlock("div", _hoisted_4, [
            createVNode(IconBase, {
              name: "receipt-check",
              width: 14,
              height: 14
            }),
            _cache[1] || (_cache[1] = createBaseVNode("span", { class: "product-item-sales__item-name body-badge-primary-sm-sb" }, "Промокод", -1))
          ])) : createCommentVNode("", true),
          unref(salesWithoutPromocode).length ? (openBlock(), createElementBlock("div", _hoisted_5, [
            createVNode(IconBase, {
              name: "percent",
              width: 14,
              height: 14
            }),
            _cache[2] || (_cache[2] = createBaseVNode("span", { class: "product-item-sales__item-name body-badge-primary-sm-sb" }, "Акции", -1))
          ])) : createCommentVNode("", true)
        ], 64))
      ]);
    };
  }
};
const ProductItemSales = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-f8c16440"]]);
export {
  ProductItemMultiplicity as P,
  ProductItemSales as a,
  ProductItemPrice as b,
  ProductItemRating as c
};
