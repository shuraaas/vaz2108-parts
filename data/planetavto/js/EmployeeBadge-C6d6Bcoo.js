!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "e8d47606-7632-47d2-8e47-e346b90c8f4b", e._sentryDebugIdIdentifier = "sentry-dbid-e8d47606-7632-47d2-8e47-e346b90c8f4b");
  } catch (e2) {
  }
})();
import { a_ as _export_sfc, b1 as openBlock, b2 as createElementBlock } from "./entry-BT7JN4QJ.js";
const getColor = (type) => {
  switch (type) {
    case "tovar_v_podarok":
    case "usluga_v_podarok":
    case "podarok_na_vybor":
      return "#1d42c2";
    case "sale":
    case "skidka_za_komplekt":
    case "first_purchase_promocode":
      return "#ea7878";
    case "cashback":
    case "bonuses_for_review":
      return "#fe6c19";
    case "extra_bonus":
      return "#A72A71";
    case "promocode":
    case "hidden_promocode":
    case "all_products_hidden_promocode":
      return "#f2b918";
    default:
      return "#f2b918";
  }
};
const getIcon = (type) => {
  switch (type) {
    case "tovar_v_podarok":
    case "usluga_v_podarok":
    case "podarok_na_vybor":
      return "free-tire";
    case "sale":
    case "skidka_za_komplekt":
    case "first_purchase_promocode":
      return "percent";
    case "cashback":
    case "extra_bonus":
    case "bonuses_for_review":
      return "planet";
    case "promocode":
    case "hidden_promocode":
    case "all_products_hidden_promocode":
      return "receipt-check";
    default:
      return "planet";
  }
};
const _sfc_main = {};
const _hoisted_1 = { class: "employee-badge body-badge-primary-md" };
function _sfc_render(_ctx, _cache) {
  return openBlock(), createElementBlock("span", _hoisted_1, " Цена для сотрудника ");
}
const EmployeeBadge = /* @__PURE__ */ Object.assign(_export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-2ff221be"]]), { __name: "CommonProductUIEmployeeBadge" });
export {
  EmployeeBadge as E,
  getColor as a,
  getIcon as g
};
