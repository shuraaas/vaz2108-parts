!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "6852716a-943b-4a3b-a444-0070f42a8922", e._sentryDebugIdIdentifier = "sentry-dbid-6852716a-943b-4a3b-a444-0070f42a8922");
  } catch (e2) {
  }
})();
function scrollToElement(element, offset = 0) {
  if (!element) {
    return;
  }
  const targetPosition = element.getBoundingClientRect().top + window.scrollY + offset;
  window.scrollTo({ top: targetPosition, behavior: "smooth" });
}
export {
  scrollToElement as s
};
