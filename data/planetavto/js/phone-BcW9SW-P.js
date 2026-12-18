!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "27954e6a-2bee-4bfa-b9e0-44549ebbf5a3", e._sentryDebugIdIdentifier = "sentry-dbid-27954e6a-2bee-4bfa-b9e0-44549ebbf5a3");
  } catch (e2) {
  }
})();
function normalizePhone(value) {
  if (!value) {
    return "";
  }
  value = value.toString().replace("+", "");
  return `+7 (${value.slice(1, 4)}) ${value.slice(4, 7)}-${value.slice(7, 9)}-${value.slice(9)}`;
}
function simplifyPhone(value) {
  return value.replace(/\D/g, "");
}
function hiddenPhone(value) {
  let phone = value;
  if (!phone?.match(/-/)) {
    phone = normalizePhone(phone);
  }
  return phone.replace(/-/g, "").replace(/\s\d{3}/, "...");
}
export {
  hiddenPhone as h,
  normalizePhone as n,
  simplifyPhone as s
};
