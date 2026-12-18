!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "f02b6a39-d6da-44d4-a6e1-b8e81bf59ce7", e._sentryDebugIdIdentifier = "sentry-dbid-f02b6a39-d6da-44d4-a6e1-b8e81bf59ce7");
  } catch (e2) {
  }
})();
import { aZ as publicAssetsURL } from "./entry-BT7JN4QJ.js";
const _imports_0 = publicAssetsURL("/icons/breadcrumbs-arrow-right.svg");
export {
  _imports_0 as _
};
