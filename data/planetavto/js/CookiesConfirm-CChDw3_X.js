!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "1bd33162-4466-4759-b2bd-ed351292b3b3", e._sentryDebugIdIdentifier = "sentry-dbid-1bd33162-4466-4759-b2bd-ed351292b3b3");
  } catch (e2) {
  }
})();
import { _ as _sfc_main$1 } from "./LinkWithDomain-DDmhNreD.js";
import { a_ as _export_sfc, bi as onMounted, b1 as openBlock, b2 as createElementBlock, b3 as createBaseVNode, bo as createTextVNode, b9 as createVNode, bn as withCtx, bE as UiButton, bB as normalizeClass, b0 as unref, bp as ref } from "./entry-BT7JN4QJ.js";
const _hoisted_1 = { class: "cookies-confirmation__text title-h3-cardname-secondary" };
const _sfc_main = {
  __name: "CookiesConfirm",
  setup(__props) {
    const confirmCookies = ref(true);
    onMounted(() => {
      try {
        if (!localStorage.getItem("confirmCookies")) {
          confirmCookies.value = false;
        }
      } catch (error) {
        console.error(error);
      }
    });
    const setConfirmCookies = () => {
      confirmCookies.value = true;
      try {
        localStorage.setItem("confirmCookies", true);
      } catch (error) {
        console.error(error);
      }
    };
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        class: normalizeClass(["cookies-confirmation", { "is-visible": !unref(confirmCookies) }])
      }, [
        createBaseVNode("p", _hoisted_1, [
          _cache[1] || (_cache[1] = createTextVNode(" Мы используем cookies и применяем ", -1)),
          createVNode(_sfc_main$1, {
            class: "cookies-confirmation__link title-h3-cardname-secondary",
            url: "/legal/oferta/"
          }, {
            default: withCtx(() => [..._cache[0] || (_cache[0] = [
              createTextVNode(" рекомендательные технологии для улучшения качества обслуживания ", -1)
            ])]),
            _: 1
          })
        ]),
        createVNode(UiButton, {
          class: "cookies-confirmation__btn",
          type: "accent",
          buttonStyle: "main",
          size: "s",
          onOnClick: setConfirmCookies
        }, {
          default: withCtx(() => [..._cache[2] || (_cache[2] = [
            createTextVNode(" Принять ", -1)
          ])]),
          _: 1
        })
      ], 2);
    };
  }
};
const CookiesConfirm = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-f1818637"]]);
export {
  CookiesConfirm as C
};
