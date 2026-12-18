!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "69ee2c17-6c1b-4d7a-8ff4-6f0ea96d0d6e", e._sentryDebugIdIdentifier = "sentry-dbid-69ee2c17-6c1b-4d7a-8ff4-6f0ea96d0d6e");
  } catch (e2) {
  }
})();
import CompanyNameInSearch from "./CompanyNameInSearch-Bk-u0lAz.js";
import { _ as _sfc_main$1 } from "./HorizontalScrollBlock-DEfmo-C6.js";
import { C as CatalogLinksMobile } from "./CatalogLinksMobile-BtZroFvy.js";
import { a_ as _export_sfc, b8 as useNuxtApp, bq as useRouter, cs as useComponentsStore, bi as onMounted, bV as onBeforeUnmount, b1 as openBlock, b2 as createElementBlock, b9 as createVNode, b0 as unref, b4 as createCommentVNode, bn as withCtx, bl as Fragment, bm as renderList, be as createBlock, b3 as createBaseVNode, bp as ref, ce as routes } from "./entry-BT7JN4QJ.js";
import { B as BannerOrderSelectionParts } from "./BannerOrderSelectionParts-J9piAXU2.js";
import "./LinkWithDomain-DDmhNreD.js";
import "./nuxt-link-CYdWmpzJ.js";
import "./Sticker-Auwm8DQE.js";
const _hoisted_1 = { class: "mobile-navigation" };
const _hoisted_2 = {
  key: 0,
  class: "mobile-navigation__brands-title h2"
};
const _hoisted_3 = {
  key: 0,
  class: "mobile-navigation__brands"
};
const _hoisted_4 = ["onClick"];
const _hoisted_5 = ["src", "alt"];
const _hoisted_6 = { class: "mobile-navigation__banner" };
const _sfc_main = {
  __name: "MobileNavigationPage",
  setup(__props) {
    const { $api, $disableBodyScroll, $enableBodyScroll } = useNuxtApp();
    const router = useRouter();
    const componentsStore = useComponentsStore();
    const brands = ref([]);
    const currentCategory = ref(null);
    const setVisible = (payload) => componentsStore.SET_VISIBLE(payload);
    onMounted(() => {
      $disableBodyScroll();
      document.documentElement.style.overflow = "hidden";
    });
    onBeforeUnmount(() => {
      $enableBodyScroll();
      document.documentElement.style.overflow = "unset";
    });
    const getBrandsByCategory = async (id) => {
      brands.value = await $api.get(routes.brandsByCategory(id));
    };
    const changeCurrentCategory = (category) => {
      currentCategory.value = category;
      getBrandsByCategory(category.id);
    };
    const selectBrand = (brand) => {
      setVisible({ componentName: "mobileNavPage", status: false });
      router.push(`/catalog/${currentCategory.value.fullpath}/${brand.slug}/`);
    };
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createVNode(unref(CatalogLinksMobile), {
          onChangeCategory: changeCurrentCategory,
          onCloseMenu: _cache[0] || (_cache[0] = ($event) => setVisible({ componentName: "mobileNavPage", status: false }))
        }),
        unref(brands).length > 0 ? (openBlock(), createElementBlock("h2", _hoisted_2, " Популярные бренды ")) : createCommentVNode("", true),
        createVNode(_sfc_main$1, null, {
          default: withCtx(() => [
            unref(brands).length > 0 ? (openBlock(), createElementBlock("div", _hoisted_3, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(unref(brands), (brand) => {
                return openBlock(), createElementBlock("div", {
                  key: brand.id,
                  class: "mobile-navigation__brand-item",
                  onClick: ($event) => selectBrand(brand)
                }, [
                  brand.picture ? (openBlock(), createElementBlock("img", {
                    key: 0,
                    src: brand.picture,
                    alt: brand.name
                  }, null, 8, _hoisted_5)) : (openBlock(), createBlock(CompanyNameInSearch, {
                    key: 1,
                    name: brand.name
                  }, null, 8, ["name"]))
                ], 8, _hoisted_4);
              }), 128))
            ])) : createCommentVNode("", true)
          ]),
          _: 1
        }),
        createBaseVNode("div", _hoisted_6, [
          createVNode(BannerOrderSelectionParts)
        ])
      ]);
    };
  }
};
const MobileNavigationPage = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-7b2a98b2"]]);
export {
  MobileNavigationPage as default
};
