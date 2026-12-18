!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "f986143f-95ff-42f3-8dd1-078863818d76", e._sentryDebugIdIdentifier = "sentry-dbid-f986143f-95ff-42f3-8dd1-078863818d76");
  } catch (e2) {
  }
})();
import { u as useYandexRetailMedia } from "./useYandexRetailMedia-BXPXXpWh.js";
import { b5 as defineComponent, bf as useRoute, bi as onMounted, b0 as unref, b1 as openBlock, b2 as createElementBlock, b4 as createCommentVNode, bp as ref, bd as computed, cj as nextTick } from "./entry-BT7JN4QJ.js";
const _hoisted_1 = {
  key: 0,
  id: "adfox_2211496388"
};
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "ViewYRMBanner",
  setup(__props) {
    const YRM_banner = ref(true);
    const isYRMBannerShow = computed(() => route.name !== "sales" && route.name !== "lk");
    const { fetchYRMBanner } = useYandexRetailMedia();
    const route = useRoute();
    onMounted(async () => {
      await nextTick();
      fetchYRMBanner({
        pageId: 18935282,
        containerId: "adfox_2211496388",
        impId: 1,
        callback: () => YRM_banner.value = false
      });
    });
    return (_ctx, _cache) => {
      return unref(isYRMBannerShow) && unref(YRM_banner) ? (openBlock(), createElementBlock("div", _hoisted_1)) : createCommentVNode("", true);
    };
  }
});
export {
  _sfc_main as default
};
