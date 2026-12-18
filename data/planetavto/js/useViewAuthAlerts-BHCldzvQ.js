!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "c04f47a0-b571-40d5-82a6-d97c7b2ce086", e._sentryDebugIdIdentifier = "sentry-dbid-c04f47a0-b571-40d5-82a6-d97c7b2ce086");
  } catch (e2) {
  }
})();
import { d5 as useErrorsAlertsStore } from "./entry-BT7JN4QJ.js";
const useViewAuthAlerts = () => {
  const errorAlertsStore = useErrorsAlertsStore();
  const addAlert = (payload) => errorAlertsStore.addAlert({ text: payload.text, type: payload.type ?? 0 });
  return {
    addAlert
  };
};
export {
  useViewAuthAlerts as u
};
