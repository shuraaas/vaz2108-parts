!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "c1afd7fe-547f-49e3-9fe0-262f806aa2cd", e._sentryDebugIdIdentifier = "sentry-dbid-c1afd7fe-547f-49e3-9fe0-262f806aa2cd");
  } catch (e2) {
  }
})();
import { a_ as _export_sfc, d5 as useErrorsAlertsStore, b1 as openBlock, b2 as createElementBlock, b3 as createBaseVNode, b9 as createVNode, bn as withCtx, bl as Fragment, bm as renderList, b0 as unref, be as createBlock, dZ as TransitionGroup, bB as normalizeClass, bd as computed, bp as ref } from "./entry-BT7JN4QJ.js";
import BaseToast from "./BaseToast-DxJjqsXK.js";
import "./BaseToastButton-DgbGQWg9.js";
const _hoisted_1 = { class: "alerts-notifications" };
const _sfc_main = {
  __name: "CustomComponentsAlertsNotifications",
  setup(__props) {
    const errorAlertsStore = useErrorsAlertsStore();
    const isValid = ref(true);
    const alerts = computed(() => errorAlertsStore.alerts);
    const removeAlert = (id) => errorAlertsStore.REMOVE_ALERT(id);
    const alertsModal = computed(() => {
      return alerts.value[0]?.btn === "Обновить страницу";
    });
    const closeToast = (id) => {
      removeAlert(id);
    };
    const modalAnimation = () => {
      if (alertsModal.value) {
        isValid.value = false;
        setTimeout(() => {
          isValid.value = true;
        }, 500);
      }
    };
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        class: normalizeClass({ "toast-modal": unref(alertsModal) }),
        onClick: modalAnimation
      }, [
        createBaseVNode("section", _hoisted_1, [
          createVNode(TransitionGroup, { name: "bounce" }, {
            default: withCtx(() => [
              (openBlock(true), createElementBlock(Fragment, null, renderList(unref(alerts), (alert) => {
                return openBlock(), createBlock(BaseToast, {
                  key: alert.id,
                  text: alert.text,
                  alertId: alert.id,
                  imgType: alert.imgType,
                  type: alert.type,
                  btn: alert.btn,
                  notBtn: alert.notBtn,
                  controller: alert.controller,
                  isValid: unref(isValid),
                  class: "mt10px",
                  onClose: closeToast
                }, null, 8, ["text", "alertId", "imgType", "type", "btn", "notBtn", "controller", "isValid"]);
              }), 128))
            ]),
            _: 1
          })
        ])
      ], 2);
    };
  }
};
const AlertsNotifications = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-623391b3"]]);
export {
  AlertsNotifications as default
};
