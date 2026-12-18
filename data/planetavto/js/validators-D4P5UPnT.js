!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "91456d0d-245d-4936-a2c9-5699255256f1", e._sentryDebugIdIdentifier = "sentry-dbid-91456d0d-245d-4936-a2c9-5699255256f1");
  } catch (e2) {
  }
})();
const checkEmail = (email) => {
  const reEmail = /^(?!.*\.\.)[a-zA-Z0-9._%+-]{1,64}@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  return reEmail.test(email);
};
const checkPhone = (phone) => {
  const rePhone = /^(\s*)?(\+)?([- _():=+]?\d[- _():=+]?){11,15}(\s*)?$/;
  return rePhone.test(phone);
};
export {
  checkEmail as a,
  checkPhone as c
};
