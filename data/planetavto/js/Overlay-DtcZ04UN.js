!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "58e4c810-773d-4675-8a47-9f1668beba1d", e._sentryDebugIdIdentifier = "sentry-dbid-58e4c810-773d-4675-8a47-9f1668beba1d");
  } catch (e2) {
  }
})();
import { _ as _imports_0 } from "./_virtual_public-BDPnv6vO.js";
import { a_ as _export_sfc, b1 as openBlock, b2 as createElementBlock, b3 as createBaseVNode, b4 as createCommentVNode, bL as normalizeStyle } from "./entry-BT7JN4QJ.js";
const _hoisted_1 = { class: "overlay-container d-flex justify-content-center" };
const _hoisted_2 = {
  key: 0,
  class: "body-badge-primary-md text-center"
};
const _sfc_main = {
  __name: "CustomComponentsOverlay",
  props: {
    margin: { type: String, default: "0" },
    text: { type: Boolean, default: true }
  },
  setup(__props) {
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createBaseVNode("div", {
          class: "overlay-container_item",
          style: normalizeStyle(`margin-top: ${__props.margin}`)
        }, [
          _cache[0] || (_cache[0] = createBaseVNode("div", { class: "overlay-container_item_wrap justify-content-center d-flex" }, [
            createBaseVNode("img", {
              class: "overlay-container_item_wrap__img",
              src: _imports_0,
              alt: "Секундочку"
            })
          ], -1)),
          __props.text ? (openBlock(), createElementBlock("p", _hoisted_2, " Секундочку ")) : createCommentVNode("", true)
        ], 4)
      ]);
    };
  }
};
const Overlay = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-40ce9ee7"]]);
export {
  Overlay as default
};
