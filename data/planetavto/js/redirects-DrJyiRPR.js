!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "0cc4da75-32ed-4dee-a1f3-a2b7eb30502f", e._sentryDebugIdIdentifier = "sentry-dbid-0cc4da75-32ed-4dee-a1f3-a2b7eb30502f");
  } catch (e2) {
  }
})();
import { dY as defineNuxtRouteMiddleware, bj as navigateTo } from "./entry-BT7JN4QJ.js";
const redirects = defineNuxtRouteMiddleware((to, from) => {
  const redirects2 = {
    "/public-offer": "/legal/oferta",
    "/help/requisites": "/legal/requisites"
  };
  if (redirects2[to.path]) {
    return navigateTo(redirects2[to.path], { replace: true });
  }
});
export {
  redirects as default
};
