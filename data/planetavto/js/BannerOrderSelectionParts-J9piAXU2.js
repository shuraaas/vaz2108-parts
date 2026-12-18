!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "510cd360-5d21-422c-8667-5fcdf180f94f", e._sentryDebugIdIdentifier = "sentry-dbid-510cd360-5d21-422c-8667-5fcdf180f94f");
  } catch (e2) {
  }
})();
import { aZ as publicAssetsURL, a_ as _export_sfc, cs as useComponentsStore, b1 as openBlock, b2 as createElementBlock, b3 as createBaseVNode, b9 as createVNode, bn as withCtx, bo as createTextVNode, bE as UiButton, bB as normalizeClass } from "./entry-BT7JN4QJ.js";
const _imports_0 = publicAssetsURL("/images/banners/parts-banner-img.png");
const _hoisted_1 = { class: "parts-banner__wrapper" };
const _sfc_main = {
  __name: "CommonBannersBannerOrderSelectionParts",
  props: {
    isBig: {
      type: Boolean,
      default: false
    }
  },
  setup(__props) {
    const componentsStore = useComponentsStore();
    const openFeedBackForm = () => {
      const params = {
        componentName: "feedBackAside",
        status: true,
        selectedForm: 1,
        actions: [1]
      };
      componentsStore.setVisibleComponent(params);
    };
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        class: normalizeClass(["parts-banner", { "is-big": __props.isBig }])
      }, [
        createBaseVNode("div", _hoisted_1, [
          _cache[1] || (_cache[1] = createBaseVNode("p", { class: "parts-banner__title title-h3-primary-head" }, "Точно подберем запчасти", -1)),
          createVNode(UiButton, {
            class: "parts-banner__btn",
            type: "accent",
            buttonStyle: "main",
            isFullSize: "",
            onOnClick: openFeedBackForm
          }, {
            default: withCtx(() => [..._cache[0] || (_cache[0] = [
              createTextVNode(" Заказать подбор ", -1)
            ])]),
            _: 1
          })
        ]),
        _cache[2] || (_cache[2] = createBaseVNode("img", {
          class: "parts-banner__img",
          src: _imports_0,
          alt: "parts-banner"
        }, null, -1))
      ], 2);
    };
  }
};
const BannerOrderSelectionParts = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-4d090221"]]);
export {
  BannerOrderSelectionParts as B
};
