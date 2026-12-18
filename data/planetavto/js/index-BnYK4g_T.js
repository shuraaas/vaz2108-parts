!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "29ab90b6-bd00-4bda-b65c-1668f0d22136", e._sentryDebugIdIdentifier = "sentry-dbid-29ab90b6-bd00-4bda-b65c-1668f0d22136");
  } catch (e2) {
  }
})();
import { cl as onClickOutside } from "./entry-BT7JN4QJ.js";
const stopClickOutsideMap = /* @__PURE__ */ new WeakMap();
const vOnClickOutside = {
  mounted(el, binding) {
    const capture = !binding.modifiers.bubble;
    let stop;
    if (typeof binding.value === "function") stop = onClickOutside(el, binding.value, { capture });
    else {
      const [handler, options] = binding.value;
      stop = onClickOutside(el, handler, Object.assign({ capture }, options));
    }
    stopClickOutsideMap.set(el, stop);
  },
  unmounted(el) {
    const stop = stopClickOutsideMap.get(el);
    if (stop && typeof stop === "function") stop();
    else stop === null || stop === void 0 || stop.stop();
    stopClickOutsideMap.delete(el);
  }
};
export {
  vOnClickOutside as v
};
