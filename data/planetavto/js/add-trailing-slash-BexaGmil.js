!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "3894d14b-5185-4403-9374-ad5d537cb2bc", e._sentryDebugIdIdentifier = "sentry-dbid-3894d14b-5185-4403-9374-ad5d537cb2bc");
  } catch (e2) {
  }
})();
import { dY as defineNuxtRouteMiddleware, bj as navigateTo } from "./entry-BT7JN4QJ.js";
const addTrailingSlash = defineNuxtRouteMiddleware((to) => {
  if (!to?.path) return;
  const { path, query, hash } = to;
  const nextQuery = { ...query };
  if (nextQuery.page && nextQuery.page.endsWith("/")) {
    nextQuery.page = nextQuery.page.replace(/\/+$/, "");
  }
  if (path.endsWith("/") && nextQuery.page === query.page) return;
  const nextPath = path.endsWith("/") ? path : path + "/";
  return navigateTo(
    { path: nextPath, query: nextQuery, hash },
    {}
  );
});
export {
  addTrailingSlash as default
};
