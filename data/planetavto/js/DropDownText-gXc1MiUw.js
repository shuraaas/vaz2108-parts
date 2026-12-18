!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "ea1f8f39-afc1-4175-898c-c71636f1df1c", e._sentryDebugIdIdentifier = "sentry-dbid-ea1f8f39-afc1-4175-898c-c71636f1df1c");
  } catch (e2) {
  }
})();
import { a_ as _export_sfc, bI as watch, bi as onMounted, b1 as openBlock, b2 as createElementBlock, b3 as createBaseVNode, bb as toDisplayString, b4 as createCommentVNode, bB as normalizeClass, b0 as unref, bM as withDirectives, bN as vShow, bw as renderSlot, bp as ref } from "./entry-BT7JN4QJ.js";
const _hoisted_1 = {
  key: 0,
  class: "h2 mr10px"
};
const _hoisted_2 = {
  key: 1,
  class: "installments-title"
};
const _hoisted_3 = ["innerHTML"];
const _hoisted_4 = { key: 1 };
const _sfc_main = {
  __name: "CustomComponentsDropDownText",
  props: {
    title: { type: String, default: "" },
    text: { type: String, default: "" },
    forceShow: { type: Boolean, default: false },
    scroll: { type: Boolean, default: false },
    isInstallments: { type: Boolean, default: false },
    openDefault: { type: Boolean, default: false }
  },
  emits: ["switchShow"],
  setup(__props, { emit: __emit }) {
    const emit = __emit;
    const props = __props;
    const show = ref(false);
    const drop = ref(null);
    watch(show, (value) => {
      value && props.scroll && drop.value.scrollIntoView({ block: "start", behavior: "smooth" });
    });
    onMounted(() => {
      if (props.forceShow) {
        show.value = true;
      }
    });
    const switchShow = () => {
      show.value = !show.value;
      emit("switchShow", show.value);
    };
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        ref_key: "drop",
        ref: drop,
        class: normalizeClass(["drop", { "installmets-drop": __props.isInstallments }])
      }, [
        createBaseVNode("div", {
          class: "title-block d-flex align-items-center pointer",
          onClick: switchShow
        }, [
          !__props.isInstallments ? (openBlock(), createElementBlock("span", _hoisted_1, toDisplayString(__props.title), 1)) : createCommentVNode("", true),
          __props.isInstallments ? (openBlock(), createElementBlock("span", _hoisted_2, toDisplayString(__props.title), 1)) : createCommentVNode("", true),
          (openBlock(), createElementBlock("svg", {
            class: normalizeClass(["arrow", { "arrow-up": unref(show) }]),
            width: "24",
            height: "24",
            viewBox: "0 0 24 24"
          }, [..._cache[0] || (_cache[0] = [
            createBaseVNode("path", { d: "M8.706 11.414l2.59 2.59c.39.39 1.02.39 1.41 0l2.59-2.59c.63-.63.18-1.71-.71-1.71h-5.18c-.89 0-1.33 1.08-.7 1.71z" }, null, -1)
          ])], 2))
        ]),
        __props.text ? withDirectives((openBlock(), createElementBlock("div", {
          key: 0,
          class: "text",
          innerHTML: __props.text
        }, null, 8, _hoisted_3)), [
          [vShow, unref(show)]
        ]) : createCommentVNode("", true),
        !__props.text ? withDirectives((openBlock(), createElementBlock("div", _hoisted_4, [
          renderSlot(_ctx.$slots, "default", {}, void 0, true)
        ], 512)), [
          [vShow, unref(show)]
        ]) : createCommentVNode("", true)
      ], 2);
    };
  }
};
const DropDownText = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-03fd89b8"]]);
export {
  DropDownText as default
};
