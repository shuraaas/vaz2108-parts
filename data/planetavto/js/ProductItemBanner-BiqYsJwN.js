!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "e71683e8-b77c-4b06-a5b9-fbf386c21f35", e._sentryDebugIdIdentifier = "sentry-dbid-e71683e8-b77c-4b06-a5b9-fbf386c21f35");
  } catch (e2) {
  }
})();
import { _ as __nuxt_component_0 } from "./NuxtImg-DZ3OL-as.js";
import { _ as __nuxt_component_2 } from "./nuxt-link-CYdWmpzJ.js";
import { T as Tooltip } from "./Tooltip-BDJjs5Ga.js";
import { a_ as _export_sfc, b1 as openBlock, b2 as createElementBlock, b9 as createVNode, bn as withCtx, b0 as unref, bl as Fragment, bm as renderList, bb as toDisplayString, b4 as createCommentVNode, bB as normalizeClass, bd as computed } from "./entry-BT7JN4QJ.js";
import "./index-BnYK4g_T.js";
const _hoisted_1 = {
  key: 0,
  class: "banner__tooltip"
};
const _sfc_main = {
  __name: "CommonCatalogProductItemBanner",
  props: {
    product: {
      type: Object,
      required: true
    },
    showMethod: {
      type: String,
      default: "grid"
    }
  },
  setup(__props) {
    const props = __props;
    const imgUrl = computed(() => {
      return props.showMethod === "grid" ? props.product.imgUrl : props.product.imgUrl_xxl;
    });
    const placeholder = computed(() => {
      return props.showMethod === "grid" ? "/no-images/slider-new.webp" : "/no-images/long.webp";
    });
    const bannerLink = computed(() => {
      if (props.product.url && props.product.utm_labels) {
        return `${props.product.url}/?${props.product.utm_labels}`;
      }
      return `${props.product.url}/`;
    });
    return (_ctx, _cache) => {
      const _component_NuxtImg = __nuxt_component_0;
      const _component_nuxt_link = __nuxt_component_2;
      return openBlock(), createElementBlock("div", {
        class: normalizeClass({
          "banner": true,
          "banner_list": __props.showMethod === "list"
        })
      }, [
        createVNode(_component_nuxt_link, {
          class: "banner__link",
          to: unref(bannerLink)
        }, {
          default: withCtx(() => [
            createVNode(_component_NuxtImg, {
              src: unref(imgUrl),
              alt: "banner",
              placeholder: unref(placeholder)
            }, null, 8, ["src", "placeholder"])
          ]),
          _: 1
        }, 8, ["to"]),
        __props.product.legal_data ? (openBlock(), createElementBlock("div", _hoisted_1, [
          createVNode(Tooltip, {
            tooltipPosition: "bottom",
            title: "Реклама"
          }, {
            default: withCtx(() => [
              (openBlock(true), createElementBlock(Fragment, null, renderList(__props.product.legal_data, (text, index) => {
                return openBlock(), createElementBlock("span", { key: index }, toDisplayString(text), 1);
              }), 128))
            ]),
            _: 1
          })
        ])) : createCommentVNode("", true)
      ], 2);
    };
  }
};
const ProductItemBanner = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-56967efd"]]);
export {
  ProductItemBanner as default
};
