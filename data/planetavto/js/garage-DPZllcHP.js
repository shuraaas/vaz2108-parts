const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./PageViewGarage-DgiHWn01.js","./entry-BT7JN4QJ.js","./entry.DbKq0CpN.css","./components-BSfyN-kK.js","./UiSelect-Cb3nBQ8i.js","./UiInput-D-RqOvKX.js","./UiInput.NypeY7Lr.css","./UiTooltip-BicBl_qV.js","./floating-ui.dom-DoS0p4kZ.js","./UiTooltip.QKAocezE.css","./MainSelectCarModification-4-cGCA4s.js","./index-BnYK4g_T.js","./MainSelectCarModification.C0NmHZbA.css","./PageViewGarage.BjNlnFIe.css","./SignInServiceForm-BB_0-tGR.js","./nuxt-link-CYdWmpzJ.js","./phone-BcW9SW-P.js","./ErrorAlert-CsopN2Hv.js","./ErrorAlert.OGHwsPDp.css","./UiTabs-CPZOiXXS.js","./UiTabs.Dif0Jhu-.css","./UiTextArea-BEs1LENg.js","./UiTextArea.DDCIJTgc.css","./PhoneInput-dsFrHLCu.js","./index-BF2idxkc.js","./PhoneInput.DOTMSPaM.css","./feedback-form-7KfsWoHE.js","./SignInServiceForm.BNzk8jwR.css"])))=>i.map(i=>d[i]);
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "e9363300-e699-49dd-abf9-a216d797de35", e._sentryDebugIdIdentifier = "sentry-dbid-e9363300-e699-49dd-abf9-a216d797de35");
  } catch (e2) {
  }
})();
import { b5 as defineComponent, cX as useDevice, by as provide, bk as useHead, b1 as openBlock, b2 as createElementBlock, b9 as createVNode, bn as withCtx, b0 as unref, ci as __nuxt_component_0, bC as isRef, be as createBlock, b4 as createCommentVNode, bF as __nuxt_component_0$1, bt as defineAsyncComponent, bu as __vitePreload, bp as ref, a_ as _export_sfc } from "./entry-BT7JN4QJ.js";
import _sfc_main$2 from "./MainSelectCarModification-4-cGCA4s.js";
const PROVIDE_KEY_GARAGE__SERVICE_SIDEBAR = "$garage.isOpenCarServiceSidebar";
const _hoisted_1 = { class: "garage" };
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "garage",
  setup(__props) {
    const PageViewGarage = defineAsyncComponent(() => __vitePreload(() => import("./PageViewGarage-DgiHWn01.js"), true ? __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13]) : void 0, import.meta.url));
    const LazySignInServiceForm = defineAsyncComponent(() => __vitePreload(() => import("./SignInServiceForm-BB_0-tGR.js"), true ? __vite__mapDeps([14,15,1,2,16,17,18,19,20,21,22,23,24,25,10,11,12,26,27]) : void 0, import.meta.url));
    const { isMobile } = useDevice();
    const isOpenCarServiceSidebar = ref(false);
    provide(PROVIDE_KEY_GARAGE__SERVICE_SIDEBAR, isOpenCarServiceSidebar);
    useHead({
      title: "Личный кабинет | Гараж"
    });
    return (_ctx, _cache) => {
      const _component_UiModal = __nuxt_component_0;
      const _component_ClientOnly = __nuxt_component_0$1;
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createVNode(_component_ClientOnly, null, {
          default: withCtx(() => [
            createVNode(_sfc_main$2, {
              ref: "MainSelectCarModificationRef",
              variant: "white",
              typeFromPage: "GarageSelectCarModification"
            }, null, 512),
            createVNode(unref(PageViewGarage)),
            createVNode(_component_UiModal, {
              modelValue: unref(isOpenCarServiceSidebar),
              "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => isRef(isOpenCarServiceSidebar) ? isOpenCarServiceSidebar.value = $event : null),
              showCloseButton: !unref(isMobile),
              type: unref(isMobile) ? "bottom" : "default"
            }, {
              default: withCtx(() => [
                unref(isOpenCarServiceSidebar) ? (openBlock(), createBlock(unref(LazySignInServiceForm), {
                  key: 0,
                  onFormSent: _cache[0] || (_cache[0] = ($event) => isOpenCarServiceSidebar.value = false)
                })) : createCommentVNode("", true)
              ]),
              _: 1
            }, 8, ["modelValue", "showCloseButton", "type"])
          ]),
          _: 1
        })
      ]);
    };
  }
});
const Page = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["__scopeId", "data-v-ccfb7aa6"]]);
const _sfc_main = {
  __name: "garage",
  setup(__props) {
    return (_ctx, _cache) => {
      return openBlock(), createBlock(Page);
    };
  }
};
const garage = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: _sfc_main
}, Symbol.toStringTag, { value: "Module" }));
export {
  PROVIDE_KEY_GARAGE__SERVICE_SIDEBAR as P,
  garage as g
};
