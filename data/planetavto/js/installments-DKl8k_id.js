!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "a6e0a88f-a496-4ce0-85be-fc58436f33dc", e._sentryDebugIdIdentifier = "sentry-dbid-a6e0a88f-a496-4ce0-85be-fc58436f33dc");
  } catch (e2) {
  }
})();
import { cd as defineStore } from "./entry-BT7JN4QJ.js";
const useInstallmentsStore = defineStore("installments", {
  state: () => ({
    isOpenAside: false,
    volume: null
  }),
  actions: {
    TOGGLE_IS_OPEN_ASIDE(value) {
      this.isOpenAside = value;
    },
    SET_INSTALLMENTS_VOLUME(value) {
      this.volume = value;
    }
  }
});
export {
  useInstallmentsStore as u
};
