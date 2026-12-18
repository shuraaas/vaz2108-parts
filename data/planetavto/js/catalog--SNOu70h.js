!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "3ae2d079-0d84-4ebb-b572-a67b742e17d0", e._sentryDebugIdIdentifier = "sentry-dbid-3ae2d079-0d84-4ebb-b572-a67b742e17d0");
  } catch (e2) {
  }
})();
import { a_ as _export_sfc, b8 as useNuxtApp, cs as useComponentsStore, bi as onMounted, b1 as openBlock, b2 as createElementBlock, b0 as unref, be as createBlock, b4 as createCommentVNode, bM as withDirectives, bN as vShow, b3 as createBaseVNode, bB as normalizeClass, b9 as createVNode, dv as __nuxt_component_0, bp as ref, bd as computed, by as provide, bK as useEventBus } from "./entry-BT7JN4QJ.js";
import MobileNavigationPage from "./MobileNavigationPage-6L4TAL0R.js";
import { N as NavBar, H as HeaderDefault } from "./ViewHeader-CoEIA8y7.js";
import { C as CookiesConfirm } from "./CookiesConfirm-CChDw3_X.js";
import CommonAsides from "./CommonAsides-DdEJtb1D.js";
import { u as useClientWidth } from "./clientWidth-BOiVn1iI.js";
import { V as ViewFooter } from "./ViewFooter-DJxFiobu.js";
import "./CompanyNameInSearch-Bk-u0lAz.js";
import "./HorizontalScrollBlock-DEfmo-C6.js";
import "./CatalogLinksMobile-BtZroFvy.js";
import "./LinkWithDomain-DDmhNreD.js";
import "./nuxt-link-CYdWmpzJ.js";
import "./Sticker-Auwm8DQE.js";
import "./BannerOrderSelectionParts-J9piAXU2.js";
import "./LoginButtonOptions-CEBSGqaT.js";
import "./LoginButtonOptionItem-CCQw-nTa.js";
import "./text-CsB_KjQS.js";
import "./AccountShimmer-eXEyhLez.js";
import "./index-BnYK4g_T.js";
import "./search-TPEEzEBg.js";
import "./search-result-page-C0SHzod9.js";
import "./index-B49CWErJ.js";
import "./_virtual_public-DGZl7XQh.js";
import "./useAnyQuery-_QlrbvJq.js";
import "./SelectCity-B1RJQuso.js";
import "./UiInput-D-RqOvKX.js";
import "./PopularCities-DBDHyP_N.js";
import "./interval-CEYNywsx.js";
import "./ViewAppSmartBanner-Ck5Dtgn8.js";
import "./landing-DqS7JAM7.js";
import "./AlertsNotifications-B6oFZZ7l.js";
import "./BaseToast-DxJjqsXK.js";
import "./BaseToastButton-DgbGQWg9.js";
import "./ReviewForm-Ciyc__rF.js";
import "./ActionsCheckbox-CIyX0RPe.js";
import "./MainSelectCarModification-4-cGCA4s.js";
import "./NewBonusSticker-D6gauCbC.js";
import "./validators-D4P5UPnT.js";
import "./FeedBackAside-DfBogmAN.js";
import "./UiRadio-DDPflw39.js";
import "./lazy-hydrated-component-BC0M_ZN7.js";
import "./components-BSfyN-kK.js";
import "./ViewQRCode-Gh69rn-8.js";
import "./_commonjsHelpers-BO80gtpa.js";
import "./UiLoader-DCAXISIo.js";
const _hoisted_1 = { class: "catalog-layout" };
const _hoisted_2 = { class: "home-page" };
const _hoisted_3 = { class: "mobile-pages-wrap d-flex flex-column justify-content-between" };
const _sfc_main = {
  __name: "catalog",
  setup(__props) {
    const { $enableBodyScroll } = useNuxtApp();
    const componentsStore = useComponentsStore();
    const { isTabletScreen } = useClientWidth();
    const footerRef = ref(null);
    provide("footerRef", footerRef);
    const busOpenFilters = useEventBus("openMobileFilters");
    const busCloseFilters = useEventBus("closeMobileFilters");
    const busShowFilterButton = useEventBus("showFilterButton");
    const showMobileFilters = ref(false);
    const showFilterButton = ref(false);
    const mobileNavPage = computed(() => componentsStore.components.mobileNavPage);
    onMounted(() => {
      busOpenFilters.on((scroll = false) => {
        showMobileFilters.value = true;
        !scroll && document.body.classList.add("no-scroll");
      });
      busCloseFilters.on(() => {
        showMobileFilters.value = false;
        document.body.classList.remove("no-scroll");
      });
      busShowFilterButton.on((status) => {
        if (status !== void 0) {
          showFilterButton.value = status;
        } else {
          showFilterButton.value = !showFilterButton.value;
        }
      });
      $enableBodyScroll();
    });
    return (_ctx, _cache) => {
      const _component_NuxtPage = __nuxt_component_0;
      return openBlock(), createElementBlock("div", _hoisted_1, [
        !unref(showMobileFilters) ? (openBlock(), createBlock(HeaderDefault, { key: 0 })) : createCommentVNode("", true),
        withDirectives(createBaseVNode("div", _hoisted_2, [
          createBaseVNode("div", {
            ref: "content",
            class: normalizeClass(["content", [
              unref(showMobileFilters) ? "content-margin-mobile-filters" : "content-margin-without-filters"
            ]])
          }, [
            createVNode(_component_NuxtPage)
          ], 2),
          createBaseVNode("div", {
            ref_key: "footerRef",
            ref: footerRef,
            class: "footer"
          }, [
            createVNode(ViewFooter, { isCatalog: "" })
          ], 512)
        ], 512), [
          [vShow, !unref(mobileNavPage).visible]
        ]),
        createBaseVNode("div", _hoisted_3, [
          unref(mobileNavPage).visible ? (openBlock(), createBlock(unref(MobileNavigationPage), {
            key: 0,
            class: "d-lg-none"
          })) : createCommentVNode("", true),
          unref(isTabletScreen) ? (openBlock(), createBlock(NavBar, {
            key: 1,
            showFilterButton: !unref(mobileNavPage).visible && unref(showFilterButton)
          }, null, 8, ["showFilterButton"])) : createCommentVNode("", true)
        ]),
        createVNode(unref(CookiesConfirm)),
        createVNode(CommonAsides)
      ]);
    };
  }
};
const catalog = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-7ba91b85"]]);
export {
  catalog as default
};
