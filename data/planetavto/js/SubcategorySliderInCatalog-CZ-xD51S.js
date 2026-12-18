!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "b21fe0fb-f530-4e7c-9553-988e7339e6fa", e._sentryDebugIdIdentifier = "sentry-dbid-b21fe0fb-f530-4e7c-9553-988e7339e6fa");
  } catch (e2) {
  }
})();
import _sfc_main$1 from "./SliderCategoryItem-DrwIZpYm.js";
import { S as SnapSlider } from "./SnapSlider-Cg-88H1C.js";
import { a_ as _export_sfc, b1 as openBlock, be as createBlock, bn as withCtx, b2 as createElementBlock, bl as Fragment, bm as renderList, b0 as unref, b4 as createCommentVNode } from "./entry-BT7JN4QJ.js";
import "./LinkWithDomain-DDmhNreD.js";
import "./nuxt-link-CYdWmpzJ.js";
import "./index-BnLpXmhS.js";
const _sfc_main = {
  __name: "SlidersSubcategorySliderInCatalog",
  props: {
    categories: { type: Array, default: () => [] }
  },
  setup(__props) {
    return (_ctx, _cache) => {
      return __props.categories.length > 0 ? (openBlock(), createBlock(SnapSlider, {
        key: 0,
        id: "slid-category",
        class: "category-slider"
      }, {
        default: withCtx(() => [
          (openBlock(true), createElementBlock(Fragment, null, renderList(__props.categories, (category) => {
            return openBlock(), createBlock(unref(_sfc_main$1), {
              key: category.id,
              class: "slider-category-item scroll-snap-slide body-badge-primary-lg",
              item: category
            }, null, 8, ["item"]);
          }), 128))
        ]),
        _: 1
      })) : createCommentVNode("", true);
    };
  }
};
const SubcategorySliderInCatalog = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-e844e564"]]);
export {
  SubcategorySliderInCatalog as default
};
