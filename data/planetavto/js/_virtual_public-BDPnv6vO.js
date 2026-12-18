!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "1d51ffda-7c38-4a07-b6b5-38c5fed4fea2", e._sentryDebugIdIdentifier = "sentry-dbid-1d51ffda-7c38-4a07-b6b5-38c5fed4fea2");
  } catch (e2) {
  }
})();
import { aZ as publicAssetsURL } from "./entry-BT7JN4QJ.js";
const _imports_0 = publicAssetsURL("/icons/spinner.svg");
export {
  _imports_0 as _
};
