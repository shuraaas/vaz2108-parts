!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "752a609d-f378-4a97-9039-0e7ebfb29bdb", e._sentryDebugIdIdentifier = "sentry-dbid-752a609d-f378-4a97-9039-0e7ebfb29bdb");
  } catch (e2) {
  }
})();
import { a_ as _export_sfc, b1 as openBlock, b2 as createElementBlock, b9 as createVNode, ba as IconBase, b3 as createBaseVNode, bb as toDisplayString, bB as normalizeClass } from "./entry-BT7JN4QJ.js";
const _hoisted_1 = { class: "body-badge-primary-lg" };
const _sfc_main = {
  __name: "CommonUINewBonusSticker",
  props: {
    text: {
      type: String,
      default: ""
    },
    isDisabled: {
      type: Boolean,
      default: false
    }
  },
  setup(__props) {
    const props = __props;
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        class: normalizeClass(["bonus-sticker", { "is-disabled": __props.isDisabled }])
      }, [
        createVNode(IconBase, {
          class: "bonus-sticker__icon",
          width: 14,
          height: 14,
          name: "planet"
        }),
        createBaseVNode("span", _hoisted_1, toDisplayString(props.text), 1)
      ], 2);
    };
  }
};
const NewBonusSticker = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-3656e2ab"]]);
export {
  NewBonusSticker as N
};
