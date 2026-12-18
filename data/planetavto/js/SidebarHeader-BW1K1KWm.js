!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "0f9824ca-08b1-44ea-bb08-0c14767ff4f0", e._sentryDebugIdIdentifier = "sentry-dbid-0f9824ca-08b1-44ea-bb08-0c14767ff4f0");
  } catch (e2) {
  }
})();
import { a_ as _export_sfc, b1 as openBlock, b2 as createElementBlock, b3 as createBaseVNode, bb as toDisplayString, bB as normalizeClass } from "./entry-BT7JN4QJ.js";
const _hoisted_1 = { class: "sidebar-header__body" };
const _hoisted_2 = { class: "sidebar-header__title" };
const _sfc_main = {
  __name: "CommonSidebarHeader",
  props: {
    title: {
      type: String,
      default: ""
    },
    type: {
      type: String,
      default: "default",
      validator: (value) => ["default"].includes(value)
    }
  },
  setup(__props) {
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        class: normalizeClass(["sidebar-header", [{ "sidebar-header--default": __props.type === "default" }]])
      }, [
        createBaseVNode("div", _hoisted_1, [
          createBaseVNode("div", {
            class: "sidebar-header__icon",
            onClick: _cache[0] || (_cache[0] = ($event) => _ctx.$emit("click"))
          }, [..._cache[1] || (_cache[1] = [
            createBaseVNode("svg", {
              xmlns: "http://www.w3.org/2000/svg",
              width: "24",
              height: "24",
              viewBox: "0 0 24 24",
              fill: "none"
            }, [
              createBaseVNode("path", {
                "fill-rule": "evenodd",
                "clip-rule": "evenodd",
                d: "M4 12L10.7071 18.7071C11.0976 19.0976 11.7308 19.0976 12.1213 18.7071C12.5118 18.3166 12.5118 17.6834 12.1213 17.2929L7.82821 13H17.4142V11H7.83021L12.1213 6.70711C12.5118 6.31658 12.5118 5.68342 12.1213 5.29289C11.7308 4.90237 11.0976 4.90237 10.7071 5.29289L4 12ZM19.4142 12C19.4142 12.5523 19.8619 13 20.4142 13C20.9665 13 21.4142 12.5523 21.4142 12C21.4142 11.4477 20.9665 11 20.4142 11C19.8619 11 19.4142 11.4477 19.4142 12Z",
                fill: "#020811"
              })
            ], -1)
          ])]),
          createBaseVNode("div", _hoisted_2, toDisplayString(__props.title), 1)
        ]),
        _cache[2] || (_cache[2] = createBaseVNode("hr", null, null, -1))
      ], 2);
    };
  }
};
const SidebarHeader = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-3c987f59"]]);
export {
  SidebarHeader as S
};
