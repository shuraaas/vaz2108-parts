!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "dcb5569e-c046-40a0-bd9e-841cce16d143", e._sentryDebugIdIdentifier = "sentry-dbid-dcb5569e-c046-40a0-bd9e-841cce16d143");
  } catch (e2) {
  }
})();
import { a_ as _export_sfc, b1 as openBlock, b2 as createElementBlock, b9 as createVNode, bM as withDirectives, bN as vShow, b0 as unref, b3 as createBaseVNode, dv as __nuxt_component_0, be as createBlock, b4 as createCommentVNode, bd as computed, cs as useComponentsStore, bp as ref, by as provide } from "./entry-BT7JN4QJ.js";
import { H as HeaderDefault, N as NavBar } from "./ViewHeader-CoEIA8y7.js";
import MobileNavigationPage from "./MobileNavigationPage-6L4TAL0R.js";
import { C as CookiesConfirm } from "./CookiesConfirm-CChDw3_X.js";
import CommonAsides from "./CommonAsides-DdEJtb1D.js";
import { V as ViewFooter } from "./ViewFooter-DJxFiobu.js";
import { u as useClientWidth } from "./clientWidth-BOiVn1iI.js";
import "./nuxt-link-CYdWmpzJ.js";
import "./LoginButtonOptions-CEBSGqaT.js";
import "./LoginButtonOptionItem-CCQw-nTa.js";
import "./Sticker-Auwm8DQE.js";
import "./text-CsB_KjQS.js";
import "./LinkWithDomain-DDmhNreD.js";
import "./AccountShimmer-eXEyhLez.js";
import "./index-BnYK4g_T.js";
import "./search-TPEEzEBg.js";
import "./search-result-page-C0SHzod9.js";
import "./index-B49CWErJ.js";
import "./HorizontalScrollBlock-DEfmo-C6.js";
import "./_virtual_public-DGZl7XQh.js";
import "./useAnyQuery-_QlrbvJq.js";
import "./SelectCity-B1RJQuso.js";
import "./UiInput-D-RqOvKX.js";
import "./PopularCities-DBDHyP_N.js";
import "./interval-CEYNywsx.js";
import "./ViewAppSmartBanner-Ck5Dtgn8.js";
import "./landing-DqS7JAM7.js";
import "./CompanyNameInSearch-Bk-u0lAz.js";
import "./CatalogLinksMobile-BtZroFvy.js";
import "./BannerOrderSelectionParts-J9piAXU2.js";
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
const _hoisted_1 = { class: "home-page" };
const _hoisted_2 = { class: "content" };
const _hoisted_3 = { class: "mobile-pages-wrap d-flex flex-column justify-content-between" };
const _sfc_main = {
  __name: "store-and-services-layout",
  setup(__props) {
    const { isTabletScreen } = useClientWidth();
    const footerRef = ref(null);
    provide("footerRef", footerRef);
    const mobileNavPage = computed(() => useComponentsStore().components.mobileNavPage);
    return (_ctx, _cache) => {
      const _component_NuxtPage = __nuxt_component_0;
      return openBlock(), createElementBlock("div", null, [
        createVNode(HeaderDefault),
        withDirectives(createBaseVNode("div", _hoisted_1, [
          createBaseVNode("div", _hoisted_2, [
            createVNode(_component_NuxtPage)
          ]),
          createBaseVNode("div", {
            ref_key: "footerRef",
            ref: footerRef,
            class: "footer"
          }, [
            createVNode(ViewFooter)
          ], 512)
        ], 512), [
          [vShow, !unref(mobileNavPage).visible]
        ]),
        createBaseVNode("div", _hoisted_3, [
          unref(mobileNavPage).visible ? (openBlock(), createBlock(unref(MobileNavigationPage), { key: 0 })) : createCommentVNode("", true),
          unref(isTabletScreen) ? (openBlock(), createBlock(NavBar, {
            key: 1,
            class: "d-md-none"
          })) : createCommentVNode("", true)
        ]),
        createVNode(CommonAsides),
        createVNode(unref(CookiesConfirm))
      ]);
    };
  }
};
const storeAndServicesLayout = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-9cbbb0b2"]]);
export {
  storeAndServicesLayout as default
};
