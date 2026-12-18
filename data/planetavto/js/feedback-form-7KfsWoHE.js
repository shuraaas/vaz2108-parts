!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "08f43db7-d3f8-417f-92eb-c981bd6420f6", e._sentryDebugIdIdentifier = "sentry-dbid-08f43db7-d3f8-417f-92eb-c981bd6420f6");
  } catch (e2) {
  }
})();
import { cd as defineStore, b8 as useNuxtApp, ce as routes, d9 as alertsTexts } from "./entry-BT7JN4QJ.js";
const useFeedbackFormStore = defineStore("feedbackForm", {
  state: () => ({
    form: {},
    selectionPartsFromData: {}
  }),
  actions: {
    SET_FORM(form) {
      this.form = form;
    },
    SET_SELECTION_PARTS_FORM_DATA(payload) {
      this.selectionPartsFromData = payload || {};
    },
    SET_FORM_VALUE({ type, value }) {
      this.form[type] = value;
    },
    async sendFeedbackRating({}, payload) {
      const { $api } = useNuxtApp();
      await $api.post(routes.feedback(), payload, {
        errorSuppression: { text: alertsTexts.ALERT }
      });
    }
  }
});
export {
  useFeedbackFormStore as u
};
