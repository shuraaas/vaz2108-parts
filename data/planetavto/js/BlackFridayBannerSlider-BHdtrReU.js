!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "3c98954d-11b2-456f-a852-46695014da15", e._sentryDebugIdIdentifier = "sentry-dbid-3c98954d-11b2-456f-a852-46695014da15");
  } catch (e2) {
  }
})();
import { _ as __nuxt_component_0 } from "./NuxtImg-DZ3OL-as.js";
import { _ as __nuxt_component_2 } from "./nuxt-link-CYdWmpzJ.js";
import { a_ as _export_sfc, b1 as openBlock, b2 as createElementBlock, b9 as createVNode, bn as withCtx } from "./entry-BT7JN4QJ.js";
const _sfc_main = {};
const _hoisted_1 = { class: "banner-slider" };
function _sfc_render(_ctx, _cache) {
  const _component_NuxtImg = __nuxt_component_0;
  const _component_nuxt_link = __nuxt_component_2;
  return openBlock(), createElementBlock("div", _hoisted_1, [
    createVNode(_component_nuxt_link, { to: "/black-friday/" }, {
      default: withCtx(() => [
        createVNode(_component_NuxtImg, {
          src: "/images/black-friday/black-friday-2026.webp",
          alt: "black-friday-img",
          class: "banner-slider__slide"
        })
      ]),
      _: 1
    })
  ]);
}
const BlackFridayBannerSlider = /* @__PURE__ */ Object.assign(_export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-acd75415"]]), { __name: "CommonBlackFridayBannerSlider" });
export {
  BlackFridayBannerSlider as B
};
