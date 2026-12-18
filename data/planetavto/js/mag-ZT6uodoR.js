!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "50839824-1776-4669-98e8-94f84390743f", e._sentryDebugIdIdentifier = "sentry-dbid-50839824-1776-4669-98e8-94f84390743f");
  } catch (e2) {
  }
})();
import { cd as defineStore } from "./entry-BT7JN4QJ.js";
const useMagStore = defineStore("mag", {
  state: () => ({
    activeCategory: null,
    activeArticle: null
  }),
  actions: {
    SET_ACTIVE_CATEGORY(category) {
      this.activeCategory = category;
    },
    SET_ACTIVE_ARTICLE(article) {
      this.activeArticle = article;
    }
  }
});
export {
  useMagStore as u
};
