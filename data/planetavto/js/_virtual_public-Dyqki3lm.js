!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "5b9cf48c-cffe-40dd-bc71-704f200297b9", e._sentryDebugIdIdentifier = "sentry-dbid-5b9cf48c-cffe-40dd-bc71-704f200297b9");
  } catch (e2) {
  }
})();
import { aZ as publicAssetsURL } from "./entry-BT7JN4QJ.js";
const _imports_0 = publicAssetsURL("/logo/plait-logo-new.svg");
export {
  _imports_0 as _
};
