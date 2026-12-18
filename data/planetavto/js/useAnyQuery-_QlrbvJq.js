!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "e660ad38-b63b-401f-bc2d-edd44b653b07", e._sentryDebugIdIdentifier = "sentry-dbid-e660ad38-b63b-401f-bc2d-edd44b653b07");
  } catch (e2) {
  }
})();
import { dd as useCookie, ct as useState, cX as useDevice, bq as useRouter, aY as useRuntimeConfig, br as useLocationStore, bd as computed } from "./entry-BT7JN4QJ.js";
function useViewGuid() {
  const COOKIE_NAME = "view_guid";
  const cookie = useCookie(COOKIE_NAME, {
    sameSite: "strict",
    maxAge: 30 * 60
    // 30 минут в секундах
  });
  const generateGuid = () => {
    const timestamp = Date.now().toString(36);
    const randomPart = Math.random().toString(36).slice(2, 11);
    return `view_${timestamp}_${randomPart}`;
  };
  const initializeViewGuid = () => {
    if (cookie.value) {
      return cookie.value;
    }
    const newGuid = generateGuid();
    cookie.value = newGuid;
    return newGuid;
  };
  const refreshViewGuid = () => {
    const newGuid = generateGuid();
    viewGuid.value = newGuid;
    cookie.value = newGuid;
  };
  const clearViewGuid = () => {
    viewGuid.value = "";
    cookie.value = null;
  };
  const viewGuid = useState("viewGuid", () => initializeViewGuid());
  return {
    viewGuid,
    refreshViewGuid,
    clearViewGuid
  };
}
const readCookie = (name) => {
  const row = document.cookie.split("; ").find((item) => item.startsWith(`${name}=`));
  return row ? decodeURIComponent(row.slice(name.length + 1)) : "";
};
const generateSessionId = () => {
  const timestamp = Date.now().toString(36);
  const random = Math.random().toString(36).slice(2, 11);
  return `sess_${timestamp}_${random}`;
};
const mapOrderItems = (order) => order.items.map((item) => ({
  productId: String(item.product.id),
  productName: item.product.name,
  price: String(item.product.old_price),
  salePrice: String(item.price),
  quantity: item.quantity,
  subtotal: String(item.price * item.quantity),
  sku: item.product.article ?? ""
}));
let isRefererHooksRegistered = false;
const useAnyQuery = () => {
  const { isDesktop } = useDevice();
  const { viewGuid, refreshViewGuid } = useViewGuid();
  const router = useRouter();
  const config = useRuntimeConfig().public;
  const locationStore = useLocationStore();
  const refererCookie = useCookie("referer", {
    maxAge: 30 * 60,
    domain: config.cookiesDomainUrl
  });
  const digiSessionCookie = useCookie("digi_sesssion_cookie", {
    maxAge: 30 * 60,
    domain: config.cookiesDomainUrl
  });
  const sessionId = computed(() => {
    if (!digiSessionCookie.value) {
      digiSessionCookie.value = generateSessionId();
    }
    return digiSessionCookie.value;
  });
  const referer = useState("anyQueryReferer", () => "");
  if (!referer.value) {
    referer.value = document.referrer || refererCookie.value || "";
  }
  if (!isRefererHooksRegistered) {
    isRefererHooksRegistered = true;
    router.beforeEach(() => {
      refererCookie.value = window.location.href;
    });
    router.afterEach(() => {
      referer.value = refererCookie.value || "";
    });
  }
  const channel = computed(() => isDesktop ? "WEB" : "WEB_MOBILE");
  const regionId = computed(
    () => locationStore.userLocation?.region_id ? String(locationStore.userLocation.region_id) : ""
  );
  const postAnyQuery = async (data, options) => {
    const payload = {
      ...data,
      apiKey: config.aniQueryApiKey,
      sessionId: sessionId.value,
      userGUID: readCookie("_userGUID"),
      location: window.location.href,
      viewGUID: viewGuid.value,
      regionId: regionId.value,
      channel: channel.value,
      referer: referer.value
    };
    return await fetch(config.aniQueryUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json; charset=UTF-8",
        ...{}
      },
      body: JSON.stringify(payload),
      ...options
    });
  };
  const dispatchEvent = async (eventName, body) => {
    try {
      await postAnyQuery(body);
    } catch (error) {
      console.error(`[anyQuery] ${eventName} error:`, error);
    }
  };
  const withNewView = (eventName, body) => {
    refreshViewGuid();
    return dispatchEvent(eventName, body);
  };
  const sendHomePageViewEvent = () => withNewView("sendHomePageViewEvent", { eventType: "HOME_PAGE_VIEW" });
  const sendProductPageViewEvent = (obj) => withNewView("sendProductPageViewEvent", {
    eventType: "PRODUCT_VIEW",
    isFromRedirect: referer.value.includes("catalog-search"),
    ...obj
  });
  const sendCartPageViewEvent = ({ cartId, subtotal, total }, cartItems) => withNewView("sendCartPageViewEvent", {
    eventType: "CART_VIEW",
    cartItems,
    cartId: String(cartId),
    subtotal: String(subtotal),
    total: String(total)
  });
  const sendOrderViewEvent = (order, obj) => dispatchEvent("sendOrderViewEvent", {
    eventType: "ORDER_VIEW",
    orderId: String(order.id),
    cartItems: mapOrderItems(order),
    ...obj
  });
  const sendOrderSuccessViewEvent = (order, obj) => dispatchEvent("sendOrderSuccessViewEvent", {
    eventType: "ORDER_SUCCESS",
    orderId: String(order.id),
    cartItems: mapOrderItems(order),
    ...obj
  });
  const sendBrandViewEvent = (obj) => withNewView("sendBrandViewEvent", { eventType: "BRAND_PAGE_VIEW", ...obj });
  const sendSearchEvent = (obj) => dispatchEvent("sendSearchEvent", { eventType: "SEARCH_EVENT", ...obj });
  const sendRecsWidgetEvent = (widgetType, obj) => dispatchEvent(`sendRecs${widgetType}Event`, {
    eventType: "WIDGET_VIEW",
    widgetType,
    strategy: [obj.strategyMessage, obj.placement, obj.strategyName].join("|"),
    pageProducts: obj.products?.map((p) => String(p.id))
  });
  const sendRecsRenderEvent = (obj) => sendRecsWidgetEvent("RECS_RENDER", obj);
  const sendRecsViewEvent = (obj) => sendRecsWidgetEvent("RECS_VIEW", obj);
  const categoryViewEvent = (obj) => withNewView("categoryViewEvent", {
    eventType: "CATEGORY_VIEW",
    isFromRedirect: false,
    ...obj
  });
  const autocompleteClickEvent = (obj) => withNewView("autocompleteClickEvent", {
    eventType: "AUTOCOMPLETE_CLICK",
    isFromRedirect: false,
    ...obj
  });
  const anyRecsWidgetClickEvent = (obj) => withNewView("anyRecsWidgetClickEvent", { eventType: "WIDGET_CLICK", ...obj });
  const anyRecsAddToCartClickEvent = (obj) => withNewView("anyRecsAddToCartClickEvent", { eventType: "CART_ADD_EVENT", ...obj });
  return {
    sendHomePageViewEvent,
    sendCartPageViewEvent,
    sendProductPageViewEvent,
    sendOrderViewEvent,
    sendOrderSuccessViewEvent,
    sendBrandViewEvent,
    sendSearchEvent,
    sendRecsRenderEvent,
    sendRecsViewEvent,
    categoryViewEvent,
    autocompleteClickEvent,
    anyRecsWidgetClickEvent,
    anyRecsAddToCartClickEvent
  };
};
export {
  useAnyQuery as u
};
