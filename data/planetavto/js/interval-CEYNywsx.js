!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "39fea3e3-d97c-4afe-a2c8-027e5e8f7c10", e._sentryDebugIdIdentifier = "sentry-dbid-39fea3e3-d97c-4afe-a2c8-027e5e8f7c10");
  } catch (e2) {
  }
})();
import "./entry-BT7JN4QJ.js";
const setInterval = globalThis.setInterval;
export {
  setInterval as s
};
