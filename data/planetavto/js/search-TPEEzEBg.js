!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "f001812e-21e8-4c2c-9643-b3b9ac1fd7c2", e._sentryDebugIdIdentifier = "sentry-dbid-f001812e-21e8-4c2c-9643-b3b9ac1fd7c2");
  } catch (e2) {
  }
})();
import { cd as defineStore } from "./entry-BT7JN4QJ.js";
const useSearchStore = defineStore("search", {
  state: () => ({
    searchString: ""
  }),
  actions: {
    SET_SEARCH_STRING(value) {
      this.searchString = value;
    }
  }
});
export {
  useSearchStore as u
};
