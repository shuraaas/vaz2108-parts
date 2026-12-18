!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "6f8acb6a-cf09-435b-8d23-79fe3ee3c951", e._sentryDebugIdIdentifier = "sentry-dbid-6f8acb6a-cf09-435b-8d23-79fe3ee3c951");
  } catch (e2) {
  }
})();
import { aZ as publicAssetsURL } from "./entry-BT7JN4QJ.js";
const _imports_1 = publicAssetsURL("/icons/arrow1.svg");
export {
  _imports_1 as _
};
