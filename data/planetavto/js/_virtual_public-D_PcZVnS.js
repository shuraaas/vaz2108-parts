!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "e63767f0-1b2e-43ae-a831-86b61c157509", e._sentryDebugIdIdentifier = "sentry-dbid-e63767f0-1b2e-43ae-a831-86b61c157509");
  } catch (e2) {
  }
})();
import { aZ as publicAssetsURL } from "./entry-BT7JN4QJ.js";
const _imports_2 = publicAssetsURL("/images/map/icons/logo/yandex.svg");
export {
  _imports_2 as _
};
