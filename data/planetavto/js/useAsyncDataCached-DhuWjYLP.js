!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "1f2397f3-59cb-41e1-afee-fd2093dd2cef", e._sentryDebugIdIdentifier = "sentry-dbid-1f2397f3-59cb-41e1-afee-fd2093dd2cef");
  } catch (e2) {
  }
})();
import { cF as createUseAsyncData } from "./entry-BT7JN4QJ.js";
const useAsyncDataCached = createUseAsyncData.__nuxt_factory({
  getCachedData(key, nuxtApp) {
    return nuxtApp.payload.data[key] ?? nuxtApp.static.data[key];
  }
});
export {
  useAsyncDataCached as u
};
