!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "0b80023e-25ed-4793-a972-1ba5b03800c4", e._sentryDebugIdIdentifier = "sentry-dbid-0b80023e-25ed-4793-a972-1ba5b03800c4");
  } catch (e2) {
  }
})();
function errorCatcher(err, req, res, next) {
  console.error(err);
  console.error(req);
  res.status(500).send("Something went wrong!");
}
export {
  errorCatcher as default
};
