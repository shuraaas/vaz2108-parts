!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "b4557551-5b80-40be-8f70-8442c93b9fa4", e._sentryDebugIdIdentifier = "sentry-dbid-b4557551-5b80-40be-8f70-8442c93b9fa4");
  } catch (e2) {
  }
})();
import { aZ as publicAssetsURL } from "./entry-BT7JN4QJ.js";
const _imports_0 = publicAssetsURL("/images/icons/store/when-you-can-get_man.svg");
export {
  _imports_0 as _
};
