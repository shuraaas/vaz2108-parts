!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "eb32eee1-7511-4c40-9791-2560877f4beb", e._sentryDebugIdIdentifier = "sentry-dbid-eb32eee1-7511-4c40-9791-2560877f4beb");
  } catch (e2) {
  }
})();
import { bf as useRoute, cX as useDevice, cK as useUserStore, bp as ref, bd as computed, b5 as defineComponent, b1 as openBlock, be as createBlock, bn as withCtx, b0 as unref, b2 as createElementBlock, b3 as createBaseVNode, bo as createTextVNode, b9 as createVNode, bE as UiButton, b4 as createCommentVNode, cu as ymGoal, bF as __nuxt_component_0, a_ as _export_sfc } from "./entry-BT7JN4QJ.js";
import { A as APP_STORE_UNIVERSAL_LINK } from "./landing-DqS7JAM7.js";
const APP_SMART_BANNER_HIDE_MS = 30 * 24 * 60 * 60 * 1e3;
const toTimestamp = (value) => {
  if (value == null) {
    return null;
  }
  if (typeof value === "number") {
    return Number.isFinite(value) ? value : null;
  }
  const normalized = value.includes("T") ? value : value.replace(" ", "T");
  const ms = Date.parse(normalized);
  return Number.isFinite(ms) ? ms : null;
};
const getLastDismissTime = (closedAt, lastMobileActivity) => {
  const closedAtMs = toTimestamp(closedAt);
  const activityMs = toTimestamp(lastMobileActivity);
  if (closedAtMs == null) {
    return activityMs;
  }
  if (activityMs == null) {
    return closedAtMs;
  }
  return Math.max(closedAtMs, activityMs);
};
const isAppSmartBannerDismissed = (closedAt, lastMobileActivity = null, now = Date.now()) => {
  const lastTime = getLastDismissTime(closedAt, lastMobileActivity);
  if (lastTime == null) {
    return false;
  }
  return now - lastTime < APP_SMART_BANNER_HIDE_MS;
};
const STORAGE_KEY = "app-smart-banner-closed-at";
const EXCLUDED_PATHS = ["/cart", "/confirm-order"];
const normalizePath = (path) => {
  const trimmed = path.replace(/\/+$/, "");
  return trimmed || "/";
};
const readClosedAt = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return null;
    }
    const closedAt = Number(raw);
    return Number.isFinite(closedAt) ? closedAt : null;
  } catch {
    return null;
  }
};
const useViewAppSmartBanner = () => {
  const route = useRoute();
  const device = useDevice();
  const userStore = useUserStore();
  const closedAt = ref(readClosedAt());
  const lastMobileActivity = computed(() => {
    const value = userStore.user?.last_mobile_app_activity;
    return typeof value === "string" ? value : null;
  });
  const isExcludedRoute = computed(() => {
    const path = normalizePath(route.path);
    return EXCLUDED_PATHS.some((excluded) => path === excluded || path.startsWith(`${excluded}/`));
  });
  const isVisible = computed(() => device.isMobile && !isExcludedRoute.value && !isAppSmartBannerDismissed(closedAt.value, lastMobileActivity.value));
  const close = () => {
    const now = Date.now();
    closedAt.value = now;
    try {
      localStorage.setItem(STORAGE_KEY, String(now));
    } catch {
    }
  };
  return {
    isVisible,
    close
  };
};
const _hoisted_1 = {
  key: 0,
  class: "view-app-smart-banner"
};
const _hoisted_2 = { class: "view-app-smart-banner__main" };
const _hoisted_3 = { class: "view-app-smart-banner__cta" };
const APP_ICON = "/images/app-landing/app-icon.svg";
const BANNER_CLOSE = "/images/app-landing/banner-close.svg";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "ViewAppSmartBanner",
  setup(__props) {
    const { isVisible, close } = useViewAppSmartBanner();
    const openApp = () => {
      ymGoal("mobile-app-download:app-landing-banner-cta");
      window.open(APP_STORE_UNIVERSAL_LINK, "_blank", "noopener,noreferrer");
      requestAnimationFrame(() => {
        close();
      });
    };
    return (_ctx, _cache) => {
      const _component_ClientOnly = __nuxt_component_0;
      return openBlock(), createBlock(_component_ClientOnly, null, {
        default: withCtx(() => [
          unref(isVisible) ? (openBlock(), createElementBlock("div", _hoisted_1, [
            createBaseVNode("div", _hoisted_2, [
              createBaseVNode("button", {
                type: "button",
                class: "view-app-smart-banner__close",
                "aria-label": "Закрыть",
                onClick: _cache[0] || (_cache[0] = //@ts-ignore
                (...args) => unref(close) && unref(close)(...args))
              }, [
                createBaseVNode("img", {
                  src: BANNER_CLOSE,
                  alt: "",
                  width: "16",
                  height: "16"
                })
              ]),
              createBaseVNode("div", { class: "view-app-smart-banner__brand" }, [
                createBaseVNode("img", {
                  src: APP_ICON,
                  alt: "",
                  class: "view-app-smart-banner__icon",
                  width: "40",
                  height: "40"
                }),
                _cache[1] || (_cache[1] = createBaseVNode("div", { class: "view-app-smart-banner__copy" }, [
                  createBaseVNode("p", { class: "view-app-smart-banner__title body-badge-primary-sm-sb" }, " Планета авто "),
                  createBaseVNode("p", { class: "view-app-smart-banner__text body-badge-primary-sm" }, [
                    createTextVNode(" -10% на первый заказ"),
                    createBaseVNode("br"),
                    createTextVNode("в приложении ")
                  ])
                ], -1))
              ])
            ]),
            createBaseVNode("div", _hoisted_3, [
              createVNode(UiButton, {
                size: "s",
                type: "accent",
                onOnClick: openApp
              }, {
                default: withCtx(() => [..._cache[2] || (_cache[2] = [
                  createTextVNode(" Открыть ", -1)
                ])]),
                _: 1
              })
            ])
          ])) : createCommentVNode("", true)
        ]),
        _: 1
      });
    };
  }
});
const ViewAppSmartBanner = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-1b9335c7"]]);
export {
  ViewAppSmartBanner as V
};
