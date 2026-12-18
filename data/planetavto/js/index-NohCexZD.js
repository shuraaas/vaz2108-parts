!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "bdbeb52e-6ad6-4e9c-9b44-f653abd77eab", e._sentryDebugIdIdentifier = "sentry-dbid-bdbeb52e-6ad6-4e9c-9b44-f653abd77eab");
  } catch (e2) {
  }
})();
import { b8 as useNuxtApp } from "./entry-BT7JN4QJ.js";
const ALL_DEPARTMENTS_URL = "/api/v1/departments";
const PRODUCT_STORES_URL = "/api/v1/products/";
const fetchCarServices = async () => {
  const { $api } = useNuxtApp();
  return $api.get(`${ALL_DEPARTMENTS_URL}?type=service`);
};
const fetchProductStores = async (productId) => {
  const { $api } = useNuxtApp();
  return $api.get(`${PRODUCT_STORES_URL}${productId}/stores`);
};
export {
  fetchCarServices as a,
  fetchProductStores as f
};
