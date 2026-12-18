!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "df07439a-398b-4763-94b0-39876d9a89a5", e._sentryDebugIdIdentifier = "sentry-dbid-df07439a-398b-4763-94b0-39876d9a89a5");
  } catch (e2) {
  }
})();
const pipe = (...fns) => (x) => fns.reduce((y, f) => f(y), x);
export {
  pipe as p
};
