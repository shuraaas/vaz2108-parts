!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "5229ba10-21a3-4b9f-ace7-ba0d68b1c5a5", e._sentryDebugIdIdentifier = "sentry-dbid-5229ba10-21a3-4b9f-ace7-ba0d68b1c5a5");
  } catch (e2) {
  }
})();
import { a_ as _export_sfc, bi as onMounted, b1 as openBlock, b2 as createElementBlock, bb as toDisplayString, bp as ref } from "./entry-BT7JN4QJ.js";
const _hoisted_1 = { class: "company-name body-price-secondary" };
const _sfc_main = {
  __name: "SearchFormsCompanyNameInSearch",
  props: {
    name: { type: String, required: true, default: () => "brand" }
  },
  setup(__props) {
    const companyName = ref(null);
    const props = __props;
    onMounted(() => {
      const companyNameEl = companyName.value;
      if (props.name.length > 14 && companyNameEl) {
        companyNameEl.style = "font-size: 12px";
      }
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, toDisplayString(__props.name), 1);
    };
  }
};
const CompanyNameInSearch = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-6c41f611"]]);
export {
  CompanyNameInSearch as default
};
