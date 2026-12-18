!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "a73cd389-1952-4a02-94f3-800c66d7236e", e._sentryDebugIdIdentifier = "sentry-dbid-a73cd389-1952-4a02-94f3-800c66d7236e");
  } catch (e2) {
  }
})();
import { a_ as _export_sfc, b1 as openBlock, b2 as createElementBlock, bl as Fragment, bm as renderList, bB as normalizeClass, b3 as createBaseVNode, bc as createStaticVNode, bo as createTextVNode, bb as toDisplayString, b4 as createCommentVNode } from "./entry-BT7JN4QJ.js";
const _hoisted_1 = {
  key: 0,
  width: "20",
  height: "20",
  viewBox: "0 0 20 20",
  fill: "none",
  xmlns: "http://www.w3.org/2000/svg"
};
const _hoisted_2 = {
  key: 1,
  class: "mr5px",
  xmlns: "http://www.w3.org/2000/svg",
  "xmlns:xlink": "http://www.w3.org/1999/xlink",
  width: "20",
  height: "20",
  viewBox: "0 0 24 24"
};
const _hoisted_3 = {
  key: 2,
  width: "20",
  height: "20",
  viewBox: "0 0 20 20",
  fill: "none",
  xmlns: "http://www.w3.org/2000/svg"
};
const _sfc_main = {
  __name: "CustomComponentsErrorAlert",
  props: {
    errors: {
      type: Array,
      default: () => []
    },
    currentErrorIndex: {
      type: Number || String,
      default: () => 0
    },
    isWarning: {
      type: Boolean,
      default: false
    },
    isYellowWarn: {
      type: Boolean,
      default: false
    }
  },
  setup(__props) {
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", null, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(__props.errors, (error) => {
          return openBlock(), createElementBlock(Fragment, {
            key: error.id
          }, [
            error.id === __props.currentErrorIndex ? (openBlock(), createElementBlock("div", {
              key: 0,
              ref_for: true,
              ref: "errorAlert",
              class: normalizeClass(["error-alert title-h3-cardname-secondary mt5px", [
                { "error-alert--warning": __props.isWarning },
                { "error-alert--is-yellow": __props.isYellowWarn }
              ]])
            }, [
              __props.isYellowWarn ? (openBlock(), createElementBlock("svg", _hoisted_1, [..._cache[0] || (_cache[0] = [
                createBaseVNode("path", {
                  "fill-rule": "evenodd",
                  "clip-rule": "evenodd",
                  d: "M13.8745 8.73996C11.9741 4.58253 10.986 3.0036 7.88118 3.06864C6.77611 3.09174 7.04122 2.25392 6.1979 2.57228C5.35627 2.88978 6.07839 3.35533 5.21655 4.07419C2.79853 6.09214 3.02157 7.96033 4.14347 12.4113C4.61647 14.2855 3.00389 14.3779 3.64185 16.1956C4.10728 17.5204 7.54031 18.0749 11.1627 16.7091C14.7851 15.3432 17.0718 12.6295 16.6064 11.3056C15.9668 9.48706 14.6749 10.4909 13.8745 8.73996ZM10.7688 15.5888C7.53358 16.8101 4.87485 16.0912 4.76207 15.7728C4.56934 15.2217 5.80654 13.386 9.50553 11.9911C13.2045 10.5953 15.2682 11.1131 15.4837 11.7275C15.6116 12.0904 14.0041 14.3685 10.7688 15.5888ZM9.72941 12.6278C8.03772 13.2662 6.8628 13.9962 6.10196 14.6535C6.63724 15.1481 7.64047 15.2688 8.64033 14.8914C9.91289 14.4113 10.6948 13.309 10.385 12.4301C10.3817 12.419 10.3758 12.4096 10.3716 12.3993C10.1645 12.4686 9.94992 12.5448 9.72941 12.6278Z",
                  fill: "#ECB416"
                }, null, -1)
              ])])) : !__props.isWarning ? (openBlock(), createElementBlock("svg", _hoisted_2, [..._cache[1] || (_cache[1] = [
                createStaticVNode('<defs data-v-c68d1787><path id="alert-a" d="M21.907 19.921L12.63 3.37a.723.723 0 0 0-1.26 0L2.094 19.921A.725.725 0 0 0 2.723 21h18.556a.726.726 0 0 0 .624-.358.733.733 0 0 0 .004-.721zm-8.76-1.038h-2.293v-2.118h2.293v2.118zm0-3.707h-2.293V8.824h2.293v6.352z" data-v-c68d1787></path></defs><g fill="none" fill-rule="evenodd" data-v-c68d1787><path d="M0 0h24v24H0z" data-v-c68d1787></path><mask id="alert-b" fill="#fff" data-v-c68d1787><use xlink:href="#alert-a" data-v-c68d1787></use></mask><g fill="#ff4241" mask="url(#alert-b)" data-v-c68d1787><path d="M0 0h24v24H0z" data-v-c68d1787></path></g></g>', 2)
              ])])) : (openBlock(), createElementBlock("svg", _hoisted_3, [..._cache[2] || (_cache[2] = [
                createBaseVNode("path", {
                  "fill-rule": "evenodd",
                  "clip-rule": "evenodd",
                  d: "M9.88871 1.6675C5.28695 1.7288 1.60645 5.50972 1.66775 10.1122C1.72904 14.7118 5.51017 18.3931 10.1119 18.3327C14.7128 18.2705 18.3942 14.4895 18.3329 9.88803C18.2716 5.28742 14.4914 1.60621 9.88871 1.6675ZM10.8127 4.44397C11.6608 4.44397 11.9106 4.93614 11.9106 5.49783C11.9106 6.20041 11.3479 6.84993 10.3891 6.84993C9.58681 6.84993 9.20439 6.44558 9.22635 5.77868C9.22727 5.21698 9.69751 4.44397 10.8127 4.44397ZM8.64084 15.2077C8.06264 15.2077 7.63815 14.8564 8.04343 13.3113L8.70854 10.5714C8.82381 10.1323 8.84302 9.95664 8.70854 9.95664C8.53471 9.95664 7.7827 10.2604 7.33899 10.5586L7.04989 10.0847C8.45878 8.90826 10.0772 8.21849 10.7716 8.21849C11.3507 8.21849 11.4467 8.90369 11.1576 9.95664L10.3974 12.8374C10.2629 13.346 10.3205 13.5217 10.4541 13.5217C10.6279 13.5217 11.197 13.3104 11.7569 12.8712L12.0844 13.3104C10.7148 14.6798 9.21995 15.2077 8.64084 15.2077Z",
                  fill: "#32377D",
                  "fill-opacity": "0.6"
                }, null, -1)
              ])])),
              createTextVNode(" " + toDisplayString(error.text), 1)
            ], 2)) : createCommentVNode("", true)
          ], 64);
        }), 128))
      ]);
    };
  }
};
const ErrorAlert = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-c68d1787"]]);
export {
  ErrorAlert as default
};
