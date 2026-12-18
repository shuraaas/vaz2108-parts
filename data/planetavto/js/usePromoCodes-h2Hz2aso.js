!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "dfdc77b6-36ff-4673-8092-5de39f402783", e._sentryDebugIdIdentifier = "sentry-dbid-dfdc77b6-36ff-4673-8092-5de39f402783");
  } catch (e2) {
  }
})();
import { bd as computed } from "./entry-BT7JN4QJ.js";
function usePromoCodes(product) {
  const promoCodes = computed(() => {
    const actions = product.actions || [];
    return actions.filter((action) => action.type === "promocode");
  });
  const displayPromoCode = computed(() => !!promoCodes.value.length);
  const promoCodeTile = computed(() => {
    const [code] = promoCodes.value;
    return `Можно дешевле ${code?.amount || ""}%`;
  });
  const sumPrice = computed(() => {
    const quantity = product.quantity || 1;
    return (product.price || 0) * quantity;
  });
  return { promoCodes, displayPromoCode, promoCodeTile, sumPrice };
}
export {
  usePromoCodes as u
};
