!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "f6dc3d82-285f-4d27-86cf-48597cacff56", e._sentryDebugIdIdentifier = "sentry-dbid-f6dc3d82-285f-4d27-86cf-48597cacff56");
  } catch (e2) {
  }
})();
import { dY as defineNuxtRouteMiddleware, cs as useComponentsStore } from "./entry-BT7JN4QJ.js";
const feedbackComponents = defineNuxtRouteMiddleware((to, from) => {
  const componentsStore = useComponentsStore();
  componentsStore.UNSET_VISIBLE_ALL_FEEDBACK();
  {
    document.querySelectorAll(".aside-component").forEach((node) => node.remove());
    document.body.style.overflow = "auto";
  }
});
export {
  feedbackComponents as default
};
