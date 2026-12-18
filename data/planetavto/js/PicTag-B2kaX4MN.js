!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "fe1d268b-40b2-418e-ad60-739f832d4d61", e._sentryDebugIdIdentifier = "sentry-dbid-fe1d268b-40b2-418e-ad60-739f832d4d61");
  } catch (e2) {
  }
})();
import { a_ as _export_sfc, b1 as openBlock, b2 as createElementBlock, b3 as createBaseVNode, b4 as createCommentVNode } from "./entry-BT7JN4QJ.js";
const _sfc_main = {};
const _hoisted_1 = { class: "pic-tag" };
const _hoisted_2 = ["data-type"];
const _hoisted_3 = {
  class: "pic-tag-image",
  xmlns: "http://www.w3.org/2000/svg",
  width: "18",
  height: "18",
  viewBox: "0 0 18 18",
  fill: "none"
};
const _hoisted_4 = {
  key: 0,
  "fill-rule": "evenodd",
  "clip-rule": "evenodd",
  d: "M10.68 4.10244C10.68 2.48994 10.125 0.502441 10.125 0.502441C13.0575 2.84994 15 6.45744 15 10.4999C15 13.8149 12.315 16.4999 9 16.4999C5.685 16.4999 3 13.8149 3 10.4999C3 7.96494 3.9075 5.63244 5.4225 3.83244L5.4 4.10244C5.4 5.64744 6.57 6.89994 8.1225 6.89994C9.6675 6.89994 10.68 5.64744 10.68 4.10244ZM6.3675 11.8949C6.3675 13.1999 7.4475 14.2499 8.7825 14.2499C10.77 14.2499 12.3825 12.6374 12.3825 10.6499C12.3825 9.60744 12.2325 8.58744 11.94 7.61994C11.175 8.64744 9.8025 9.28494 8.475 9.55494C7.155 9.82494 6.3675 10.6799 6.3675 11.8949Z",
  fill: "#010D1F"
};
const _hoisted_5 = {
  key: 1,
  d: "M14.25 6.75L15.1875 4.6875L17.25 3.75L15.1875 2.8125L14.25 0.75L13.3125 2.8125L11.25 3.75L13.3125 4.6875L14.25 6.75ZM8.625 7.125L6.75 3L4.875 7.125L0.75 9L4.875 10.875L6.75 15L8.625 10.875L12.75 9L8.625 7.125ZM14.25 11.25L13.3125 13.3125L11.25 14.25L13.3125 15.1875L14.25 17.25L15.1875 15.1875L17.25 14.25L15.1875 13.3125L14.25 11.25Z",
  fill: "#020811"
};
function _sfc_render(_ctx, _cache) {
  return openBlock(), createElementBlock("div", _hoisted_1, [
    createBaseVNode("div", {
      class: "pic-tag-content",
      "data-type": _ctx.$attrs.type
    }, [
      (openBlock(), createElementBlock("svg", _hoisted_3, [
        _ctx.$attrs.type === "popular" ? (openBlock(), createElementBlock("path", _hoisted_4)) : _ctx.$attrs.type === "fresh" ? (openBlock(), createElementBlock("path", _hoisted_5)) : createCommentVNode("", true)
      ]))
    ], 8, _hoisted_2)
  ]);
}
const PicTag = /* @__PURE__ */ Object.assign(_export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-1127d947"]]), { __name: "CommonInfoPicTag" });
export {
  PicTag as P
};
