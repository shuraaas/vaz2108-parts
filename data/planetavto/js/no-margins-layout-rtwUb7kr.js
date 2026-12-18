!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "ed9427e8-552c-459b-a862-bec3eb9b330e", e._sentryDebugIdIdentifier = "sentry-dbid-ed9427e8-552c-459b-a862-bec3eb9b330e");
  } catch (e2) {
  }
})();
import { a_ as _export_sfc, b8 as useNuxtApp, b1 as openBlock, b2 as createElementBlock, b9 as createVNode, bw as renderSlot, bn as withCtx, b0 as unref, be as createBlock, b4 as createCommentVNode, bF as __nuxt_component_0, bd as computed, cs as useComponentsStore } from "./entry-BT7JN4QJ.js";
import { H as HeaderDefault, N as NavBar } from "./ViewHeader-CoEIA8y7.js";
import { C as CookiesConfirm } from "./CookiesConfirm-CChDw3_X.js";
import CommonAsides from "./CommonAsides-DdEJtb1D.js";
import MobileNavigationPage from "./MobileNavigationPage-6L4TAL0R.js";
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
import "./CompanyNameInSearch-Bk-u0lAz.js";
import "./CatalogLinksMobile-BtZroFvy.js";
import "./BannerOrderSelectionParts-J9piAXU2.js";
const _hoisted_1 = { class: "default-layout" };
const _hoisted_2 = {
  key: 0,
  class: "mobile-pages-wrap d-flex flex-column justify-content-between"
};
const _sfc_main = {
  __name: "no-margins-layout",
  setup(__props) {
    const { $device } = useNuxtApp();
    const { isTabletScreen } = useClientWidth();
    const mobileNavPage = computed(() => {
      return useComponentsStore().components.mobileNavPage;
    });
    return (_ctx, _cache) => {
      const _component_ClientOnly = __nuxt_component_0;
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createVNode(HeaderDefault),
        renderSlot(_ctx.$slots, "default", {}, void 0, true),
        createVNode(_component_ClientOnly, null, {
          default: withCtx(() => [
            unref($device).isMobile ? (openBlock(), createElementBlock("div", _hoisted_2, [
              unref(mobileNavPage).visible ? (openBlock(), createBlock(MobileNavigationPage, {
                key: 0,
                class: "d-lg-none"
              })) : createCommentVNode("", true)
            ])) : createCommentVNode("", true),
            unref(isTabletScreen) ? (openBlock(), createBlock(NavBar, { key: 1 })) : createCommentVNode("", true),
            createVNode(CommonAsides)
          ]),
          _: 1
        }),
        createVNode(unref(CookiesConfirm))
      ]);
    };
  }
};
const noMarginsLayout = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-9d389ea0"]]);
export {
  noMarginsLayout as default
};
