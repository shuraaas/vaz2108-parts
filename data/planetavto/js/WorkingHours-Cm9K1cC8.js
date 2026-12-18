!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "0c9c0088-49d4-47e3-8edb-b9bd684f677f", e._sentryDebugIdIdentifier = "sentry-dbid-0c9c0088-49d4-47e3-8edb-b9bd684f677f");
  } catch (e2) {
  }
})();
import { a_ as _export_sfc, bM as withDirectives, bN as vShow, b1 as openBlock, b2 as createElementBlock, b3 as createBaseVNode, bb as toDisplayString, bl as Fragment, bm as renderList, bo as createTextVNode, bW as withModifiers } from "./entry-BT7JN4QJ.js";
const _hoisted_1 = {
  key: 0,
  class: "daily"
};
const _hoisted_2 = { class: "d-times" };
const _hoisted_3 = {
  key: 1,
  class: "full"
};
const _hoisted_4 = { class: "days" };
const _hoisted_5 = { class: "d-times" };
const _hoisted_6 = { class: "d-times" };
const _hoisted_7 = { class: "d-times" };
const _sfc_main = {
  __name: "ModalsWorkingHours",
  props: {
    show: {},
    weekDays: {},
    weekEnds: {
      sunday: { start: "", end: "" },
      saturday: { start: "", end: "" }
    },
    daily: {},
    weekDayNames: {}
  },
  setup(__props) {
    return (_ctx, _cache) => {
      return withDirectives((openBlock(), createElementBlock("div", {
        class: "times-modal",
        onClick: _cache[0] || (_cache[0] = withModifiers(() => {
        }, ["stop"]))
      }, [
        __props.daily ? (openBlock(), createElementBlock("div", _hoisted_1, [
          _cache[1] || (_cache[1] = createBaseVNode("div", { class: "days" }, " Ежедневно ", -1)),
          createBaseVNode("div", _hoisted_2, " с " + toDisplayString(__props.weekDays.start) + " до " + toDisplayString(__props.weekDays.end), 1)
        ])) : (openBlock(), createElementBlock("div", _hoisted_3, [
          createBaseVNode("div", _hoisted_4, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(__props.weekDayNames, (name, idx) => {
              return openBlock(), createElementBlock("span", { key: idx }, [
                createTextVNode(toDisplayString(name) + " ", 1),
                _cache[2] || (_cache[2] = createBaseVNode("span", { class: "dote" }, "· ", -1))
              ]);
            }), 128))
          ]),
          createBaseVNode("div", _hoisted_5, " с " + toDisplayString(__props.weekDays.start) + " до " + toDisplayString(__props.weekDays.end), 1),
          _cache[3] || (_cache[3] = createBaseVNode("div", { class: "days" }, " Суббота ", -1)),
          createBaseVNode("div", _hoisted_6, [
            __props.weekEnds.saturday.start ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
              createTextVNode(" с " + toDisplayString(__props.weekEnds.saturday.start) + " до " + toDisplayString(__props.weekEnds.saturday.end), 1)
            ], 64)) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
              createTextVNode(" Выходной ")
            ], 64))
          ]),
          _cache[4] || (_cache[4] = createBaseVNode("div", { class: "days" }, " Воскресенье ", -1)),
          createBaseVNode("div", _hoisted_7, [
            __props.weekEnds.sunday.start ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
              createTextVNode(" с " + toDisplayString(__props.weekEnds.sunday.start) + " до " + toDisplayString(__props.weekEnds.sunday.end), 1)
            ], 64)) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
              createTextVNode(" Выходной ")
            ], 64))
          ])
        ]))
      ], 512)), [
        [vShow, __props.show]
      ]);
    };
  }
};
const WorkingHours = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-f0c5d749"]]);
export {
  WorkingHours as default
};
