!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "c96d91f1-75d5-4140-8a35-c93813c4c325", e._sentryDebugIdIdentifier = "sentry-dbid-c96d91f1-75d5-4140-8a35-c93813c4c325");
  } catch (e2) {
  }
})();
import { b5 as defineComponent, b1 as openBlock, b2 as createElementBlock, b9 as createVNode, cI as createSlots, b0 as unref, bn as withCtx, bE as UiButton, bo as createTextVNode, bd as computed, a_ as _export_sfc } from "./entry-BT7JN4QJ.js";
import { l as ViewFiltersPanel } from "./createSelectedFiltersFromCatalogUrl-CqQT8-Fe.js";
import "./LinkWithDomain-DDmhNreD.js";
import "./nuxt-link-CYdWmpzJ.js";
import "./UiTabs-CPZOiXXS.js";
import "./UiCheckbox-CGMP2rED.js";
import "./UiRadio-DDPflw39.js";
import "./UiInput-D-RqOvKX.js";
import "./UiSwitch-CVjeoeSY.js";
import "./UiSelect-Cb3nBQ8i.js";
import "./getAvailableStores-DiifdrrV.js";
import "./index-B49CWErJ.js";
const _hoisted_1 = { class: "view-filters" };
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "ViewFiltersDesktop",
  props: {
    filters: {},
    selectedFilters: {},
    acceptanceValue: { default: void 0 },
    getSelectedValue: {},
    updateSelectedFilter: {},
    getValuePresentation: { type: Function, default: void 0 }
  },
  emits: ["clearAcceptance", "resetAll"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const hasSelectedFilters = computed(
      () => Object.keys(props.selectedFilters).length > 0
    );
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createVNode(ViewFiltersPanel, {
          filters: __props.filters,
          acceptanceValue: __props.acceptanceValue,
          getSelectedValue: __props.getSelectedValue,
          updateSelectedFilter: __props.updateSelectedFilter,
          getValuePresentation: __props.getValuePresentation,
          onClearAcceptance: _cache[1] || (_cache[1] = ($event) => emit("clearAcceptance"))
        }, createSlots({ _: 2 }, [
          unref(hasSelectedFilters) ? {
            name: "footer",
            fn: withCtx(() => [
              createVNode(UiButton, {
                id: "reset-filters-button",
                type: "neutral",
                buttonStyle: "ghost",
                isFullSize: true,
                onOnClick: _cache[0] || (_cache[0] = ($event) => emit("resetAll"))
              }, {
                default: withCtx(() => [..._cache[2] || (_cache[2] = [
                  createTextVNode(" Сбросить фильтры ", -1)
                ])]),
                _: 1
              })
            ]),
            key: "0"
          } : void 0
        ]), 1032, ["filters", "acceptanceValue", "getSelectedValue", "updateSelectedFilter", "getValuePresentation"])
      ]);
    };
  }
});
const ViewFiltersDesktop = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-975a84e7"]]);
export {
  ViewFiltersDesktop as default
};
