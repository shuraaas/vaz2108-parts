!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "7b030386-97c2-425c-851a-86589f9a925e", e._sentryDebugIdIdentifier = "sentry-dbid-7b030386-97c2-425c-851a-86589f9a925e");
  } catch (e2) {
  }
})();
import { aZ as publicAssetsURL } from "./entry-BT7JN4QJ.js";
const _imports_3 = publicAssetsURL("/icons/modal-arrow.svg");
export {
  _imports_3 as _
};
