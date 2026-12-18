!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "eab1b18d-9a81-4fb2-8a98-c7f94ce629de", e._sentryDebugIdIdentifier = "sentry-dbid-eab1b18d-9a81-4fb2-8a98-c7f94ce629de");
  } catch (e2) {
  }
})();
const MERCHANT_ID = "00b4ae7a-f75b-4264-b9d1-06db7c27f4aa";
export {
  MERCHANT_ID as M
};
