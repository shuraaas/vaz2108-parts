!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "1b42b961-697f-4feb-93f5-1a8f22cde70d", e._sentryDebugIdIdentifier = "sentry-dbid-1b42b961-697f-4feb-93f5-1a8f22cde70d");
  } catch (e2) {
  }
})();
import { b8 as useNuxtApp, dk as loadScript, aY as useRuntimeConfig } from "./entry-BT7JN4QJ.js";
const YRM_URL = "/api/v1/yandex/retail";
const fetchYandexRetailMedia = async (params = {}, customOptions = {}) => {
  const { $api } = useNuxtApp();
  return $api.get(`${YRM_URL}`, { ...params, ...customOptions });
};
const YRM_SRC = "https://yandex.ru/retail/system/retailMedia.js";
const getAdSessionId = () => {
  const STORAGE_KEY = "ad_session_id";
  try {
    let sessionId = sessionStorage?.getItem(STORAGE_KEY);
    if (!sessionId) {
      sessionId = Math.floor(Math.random() * 1e18).toString();
      sessionStorage?.setItem(STORAGE_KEY, sessionId);
    }
    return sessionId;
  } catch (e) {
    console.error(e);
    return Date.now().toString();
  }
};
const getAdSessionHitNumber = () => {
  const HIT_KEY = "ad_session_hit_number";
  const currentHit = parseInt(sessionStorage?.getItem(HIT_KEY) || "0", 10);
  sessionStorage?.setItem(HIT_KEY, (currentHit + 1).toString());
  return currentHit.toString();
};
const useYandexRetailMedia = () => {
  const config = useRuntimeConfig();
  const ensureScript = () => {
    const w = window;
    w.yaRetailMediaCb ||= [];
    return loadScript(YRM_SRC, { id: "yrm-script", defer: false }).then(() => void 0);
  };
  const fetchYRMProducts = (params) => {
    ensureScript().catch((error) => console.error("[yrm] script load failed:", error));
    return fetchYandexRetailMedia({
      params: {
        "ad-session-id": getAdSessionId(),
        "ad-session-hit-number": getAdSessionHitNumber(),
        ...params
      }
    });
  };
  const fetchYRMBanner = ({
    pageId,
    containerId,
    impId,
    params = {},
    callback
  }) => {
    const options = {
      pageId,
      containerId,
      impId,
      params,
      callbacks: {
        altCallback: () => {
          console.warn("Реклама YRM не подобрана");
          callback?.();
        }
      }
    };
    if (config.public.isDev) {
      options["target-ref"] = "https://dev.planetavto.ru";
    }
    const w = window;
    w.yaRetailMediaCb ||= [];
    w.yaRetailMediaCb.push(() => {
      if (w.Ya?.RetailMedia) {
        w.Ya.RetailMedia.create(options);
      }
    });
    ensureScript().catch((error) => console.error("[yrm] script load failed:", error));
  };
  return {
    fetchYRMBanner,
    fetchYRMProducts
  };
};
export {
  useYandexRetailMedia as u
};
