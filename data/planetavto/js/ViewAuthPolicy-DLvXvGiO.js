!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "a1fb81cd-1b2b-4db7-b595-a72c1d20cf70", e._sentryDebugIdIdentifier = "sentry-dbid-a1fb81cd-1b2b-4db7-b595-a72c1d20cf70");
  } catch (e2) {
  }
})();
import { _ as _sfc_main$1 } from "./LinkWithDomain-DDmhNreD.js";
import { b5 as defineComponent, b1 as openBlock, b2 as createElementBlock, bo as createTextVNode, b9 as createVNode, bn as withCtx, a_ as _export_sfc } from "./entry-BT7JN4QJ.js";
import "./nuxt-link-CYdWmpzJ.js";
const _hoisted_1 = { class: "title-h3-cardname-primary" };
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "ViewAuthPolicy",
  setup(__props) {
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("p", _hoisted_1, [
        _cache[2] || (_cache[2] = createTextVNode(" Я соглашаюсь с ", -1)),
        createVNode(_sfc_main$1, {
          url: "/legal/oferta",
          class: "view-auth-policy__link"
        }, {
          default: withCtx(() => [..._cache[0] || (_cache[0] = [
            createTextVNode("правилами онлайн продажи, политикой о персональных данных", -1)
          ])]),
          _: 1
        }),
        _cache[3] || (_cache[3] = createTextVNode(" и ", -1)),
        createVNode(_sfc_main$1, {
          url: "/help/loyalty-program",
          class: "view-auth-policy__link"
        }, {
          default: withCtx(() => [..._cache[1] || (_cache[1] = [
            createTextVNode("условиями бонусной программы", -1)
          ])]),
          _: 1
        })
      ]);
    };
  }
});
const ViewAuthPolicy = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-b5acc9bc"]]);
export {
  ViewAuthPolicy as default
};
