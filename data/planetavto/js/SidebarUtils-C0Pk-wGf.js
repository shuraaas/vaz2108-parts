const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./AsideComponent-B0VxsTBq.js","./entry-BT7JN4QJ.js","./entry.DbKq0CpN.css","./_virtual_public-Ca3iWl4_.js","./_virtual_public-BajaPB4Q.js","./_virtual_public-CggNmTrd.js","./AsideComponent.DvmMG6Ad.css"])))=>i.map(i=>d[i]);
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "bfb462f3-bff3-4406-8751-cf1ae3c30ea9", e._sentryDebugIdIdentifier = "sentry-dbid-bfb462f3-bff3-4406-8751-cf1ae3c30ea9");
  } catch (e2) {
  }
})();
import { B as BannerOrderSelectionParts } from "./BannerOrderSelectionParts-J9piAXU2.js";
import { a_ as _export_sfc, cs as useComponentsStore, b1 as openBlock, b2 as createElementBlock, b3 as createBaseVNode, b9 as createVNode, bn as withCtx, bo as createTextVNode, ba as IconBase, bE as UiButton, b0 as unref, be as createBlock, b4 as createCommentVNode, bl as Fragment, bp as ref, bt as defineAsyncComponent, bu as __vitePreload } from "./entry-BT7JN4QJ.js";
import _sfc_main$2 from "./SignInServiceForm-BB_0-tGR.js";
import "./nuxt-link-CYdWmpzJ.js";
import "./phone-BcW9SW-P.js";
import "./ErrorAlert-CsopN2Hv.js";
import "./UiTabs-CPZOiXXS.js";
import "./UiTextArea-BEs1LENg.js";
import "./PhoneInput-dsFrHLCu.js";
import "./index-BF2idxkc.js";
import "./MainSelectCarModification-4-cGCA4s.js";
import "./index-BnYK4g_T.js";
import "./feedback-form-7KfsWoHE.js";
const _hoisted_1$1 = { class: "utils-actions" };
const _sfc_main$1 = {
  __name: "CommonActionsUtilsActions",
  setup(__props) {
    const AsideComponent = defineAsyncComponent(() => __vitePreload(() => import("./AsideComponent-B0VxsTBq.js"), true ? __vite__mapDeps([0,1,2,3,4,5,6]) : void 0, import.meta.url));
    const componentsStore = useComponentsStore();
    const setVisibleComponent = (params) => componentsStore.setVisibleComponent(params);
    const isOpenCarService = ref(false);
    const openFeedBackForm = () => {
      setVisibleComponent({
        componentName: "feedBackAside",
        status: true,
        selectedForm: 5,
        actions: [5]
      });
    };
    const openCarServiceSidebar = () => {
      isOpenCarService.value = true;
    };
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock(Fragment, null, [
        createBaseVNode("div", _hoisted_1$1, [
          createVNode(UiButton, {
            class: "utils-actions__btn",
            type: "subdued",
            buttonStyle: "main",
            isFullSize: "",
            onOnClick: openFeedBackForm
          }, {
            icon_before: withCtx(() => [
              createVNode(IconBase, {
                width: 29,
                height: 28,
                name: "feed-call"
              })
            ]),
            default: withCtx(() => [
              _cache[2] || (_cache[2] = createTextVNode(" Посоветоваться с экспертом ", -1))
            ]),
            _: 1
          }),
          createVNode(UiButton, {
            type: "neutral",
            buttonStyle: "main",
            isFullSize: "",
            onOnClick: openCarServiceSidebar
          }, {
            icon_before: withCtx(() => [
              createVNode(IconBase, {
                width: 29,
                height: 28,
                name: "doc/list-edit"
              })
            ]),
            default: withCtx(() => [
              _cache[3] || (_cache[3] = createTextVNode(" Записаться в автосервис ", -1))
            ]),
            _: 1
          })
        ]),
        unref(isOpenCarService) ? (openBlock(), createBlock(unref(AsideComponent), {
          key: "carServiceSidebar",
          title: "Заявка в автосервис",
          onCloseAside: _cache[1] || (_cache[1] = ($event) => isOpenCarService.value = false)
        }, {
          default: withCtx(() => [
            createVNode(_sfc_main$2, {
              onFormSent: _cache[0] || (_cache[0] = ($event) => isOpenCarService.value = false)
            })
          ]),
          _: 1
        })) : createCommentVNode("", true)
      ], 64);
    };
  }
};
const UtilsActions = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["__scopeId", "data-v-6d8e535f"]]);
const _hoisted_1 = { class: "filter-utils" };
const _sfc_main = {
  __name: "CommonCatalogSidebarUtils",
  props: {
    isBig: {
      type: Boolean,
      default: false
    }
  },
  setup(__props) {
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createVNode(BannerOrderSelectionParts, {
          class: "filter-utils__banner",
          isBig: __props.isBig
        }, null, 8, ["isBig"]),
        createVNode(UtilsActions)
      ]);
    };
  }
};
const SidebarUtils = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-11662579"]]);
export {
  SidebarUtils as default
};
