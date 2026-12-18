!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "74674584-1ec1-4451-8181-ce7e1d30149b", e._sentryDebugIdIdentifier = "sentry-dbid-74674584-1ec1-4451-8181-ce7e1d30149b");
  } catch (e2) {
  }
})();
import _sfc_main$1 from "./BaseToastButton-DgbGQWg9.js";
import { a_ as _export_sfc, bi as onMounted, b1 as openBlock, b2 as createElementBlock, b3 as createBaseVNode, b0 as unref, bB as normalizeClass, b4 as createCommentVNode, bb as toDisplayString, be as createBlock, bd as computed, bP as useAuth, bp as ref } from "./entry-BT7JN4QJ.js";
const _hoisted_1 = { class: "toast-container" };
const _hoisted_2 = { class: "toast__info d-flex align-items-center" };
const _hoisted_3 = ["src"];
const _hoisted_4 = { class: "body-buttons-secondary-md text" };
const _sfc_main = {
  __name: "CustomComponentsBaseToast",
  props: {
    text: { type: String, required: true },
    imgType: { type: String, default: "" },
    btn: { type: String, default: null },
    notBtn: { type: Boolean, default: false },
    alertId: { type: Number, required: true },
    controller: { type: Object, default: () => ({}) },
    type: { type: String, default: "" },
    isValid: { type: Boolean, default: true }
  },
  emits: ["close"],
  setup(__props, { emit: __emit }) {
    const emit = __emit;
    const props = __props;
    const height = ref(0);
    const toast = ref(null);
    const redErrorAlert = computed(() => {
      return props.type === "error";
    });
    const button = computed(() => {
      return {
        show: !props.notBtn && (props.btn || redErrorAlert.value),
        text: props.btn || "Перезагрузить"
      };
    });
    const getImg = computed(() => {
      switch (props.imgType) {
        case "done":
          return "/images/icons/done_icon_white.png";
        case "percent":
          return "/icons/percent_white.svg";
        case "spinner":
          return "/icons/spinner_white.svg";
        case "error_black":
          return "/icons/error_black.svg";
        case "error_white":
          return "/icons/error_white.svg";
        case "alert":
        default:
          return "/icons/alerts-icon__warning_white.svg";
      }
    });
    onMounted(() => {
      if (toast.value) height.value = toast.value.offsetHeight;
    });
    const onClick = (btnClick) => {
      if (redErrorAlert.value || props.btn === "Обновить страницу") {
        {
          useAuth().logout();
          window.location.reload();
        }
        return;
      }
      props.controller.resolve({ clicked: btnClick });
      emit("close", props.alertId);
    };
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createBaseVNode("div", {
          ref_key: "toast",
          ref: toast,
          class: normalizeClass(["toast d-flex flex-nowrap align-items-center", [{ withBtn: __props.btn }, __props.type, { "is-invalid": !__props.isValid }]]),
          onClick: _cache[1] || (_cache[1] = ($event) => onClick(false))
        }, [
          createBaseVNode("div", _hoisted_2, [
            unref(getImg) ? (openBlock(), createElementBlock("img", {
              key: 0,
              src: unref(getImg),
              alt: "icon",
              class: normalizeClass(__props.imgType)
            }, null, 10, _hoisted_3)) : createCommentVNode("", true),
            createBaseVNode("span", _hoisted_4, toDisplayString(__props.text), 1)
          ]),
          unref(button).show ? (openBlock(), createBlock(unref(_sfc_main$1), {
            key: 0,
            text: unref(button).text,
            height: unref(height),
            onClick: _cache[0] || (_cache[0] = ($event) => onClick(true))
          }, null, 8, ["text", "height"])) : createCommentVNode("", true)
        ], 2)
      ]);
    };
  }
};
const BaseToast = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-29361db8"]]);
export {
  BaseToast as default
};
