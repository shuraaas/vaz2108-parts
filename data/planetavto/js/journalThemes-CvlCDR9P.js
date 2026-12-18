!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "12ed2bcb-6189-4e38-b7e6-8c0b5b9e9d6a", e._sentryDebugIdIdentifier = "sentry-dbid-12ed2bcb-6189-4e38-b7e6-8c0b5b9e9d6a");
  } catch (e2) {
  }
})();
const journalThemesKey = /* @__PURE__ */ Symbol("journal-themes");
export {
  journalThemesKey as j
};
