!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "c6e3c111-8efb-4aaa-b02c-40c0a9c79253", e._sentryDebugIdIdentifier = "sentry-dbid-c6e3c111-8efb-4aaa-b02c-40c0a9c79253");
  } catch (e2) {
  }
})();
import { a_ as _export_sfc, b1 as openBlock, b2 as createElementBlock, bw as renderSlot, b3 as createBaseVNode, bb as toDisplayString, bL as normalizeStyle, bB as normalizeClass, b0 as unref, bd as computed } from "./entry-BT7JN4QJ.js";
const _hoisted_1 = { class: "sticker-content" };
const _hoisted_2 = ["textContent"];
const _sfc_main = {
  __name: "CustomComponentsSticker",
  props: {
    color: { type: String, default: "" },
    label: { type: String, default: "" },
    defaultSticker: { type: Boolean, default: true },
    customClass: { type: String, default: "" },
    borderRadius: { type: String, default: "20" }
  },
  setup(__props) {
    const props = __props;
    const stickerClasses = computed(() => {
      return [
        props.color,
        { defaultSticker: props.defaultSticker },
        props.customClass,
        "d-flex justify-content-center"
      ];
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        class: normalizeClass(unref(stickerClasses)),
        style: normalizeStyle({ borderRadius: `${__props.borderRadius}px` })
      }, [
        renderSlot(_ctx.$slots, "default", {}, () => [
          createBaseVNode("div", _hoisted_1, [
            createBaseVNode("span", {
              textContent: toDisplayString(__props.label)
            }, null, 8, _hoisted_2)
          ])
        ], true)
      ], 6);
    };
  }
};
const Sticker = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-b5f81142"]]);
export {
  Sticker as default
};
