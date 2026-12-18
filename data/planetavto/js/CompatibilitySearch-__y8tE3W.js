const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./TabPanelDesktop-CQdiZl_5.js","./entry-BT7JN4QJ.js","./entry.DbKq0CpN.css","./TabPanelDesktop.CFYGhUV-.css","./TabPanelMobile-Bzrwo0EM.js","./components-BSfyN-kK.js","./TabPanelMobile.B-vdgJGI.css"])))=>i.map(i=>d[i]);
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "0b9d88b9-ca5d-4d1c-84af-cb08028b2629", e._sentryDebugIdIdentifier = "sentry-dbid-0b9d88b9-ca5d-4d1c-84af-cb08028b2629");
  } catch (e2) {
  }
})();
import _sfc_main$3 from "./MainSelectCarModification-4-cGCA4s.js";
import { b5 as defineComponent, b1 as openBlock, be as createBlock, cI as createSlots, bm as renderList, bn as withCtx, bw as renderSlot, cZ as normalizeProps, c_ as guardReactiveProps, bR as resolveDynamicComponent, b0 as unref, bd as computed, cX as useDevice, bt as defineAsyncComponent, bu as __vitePreload, bp as ref, b2 as createElementBlock, b9 as createVNode, bC as isRef, bl as Fragment, bM as withDirectives, bN as vShow, b3 as createBaseVNode, bb as toDisplayString, a_ as _export_sfc, b8 as useNuxtApp, bS as useGarageStore, bI as watch, bo as createTextVNode } from "./entry-BT7JN4QJ.js";
import { U as UiTabs } from "./UiTabs-CPZOiXXS.js";
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  __name: "TabPanel",
  props: {
    items: { default: () => [] },
    leftTitle: { default: "" },
    rightTitle: { default: "" }
  },
  setup(__props) {
    const TabPanelDesktop = defineAsyncComponent(() => __vitePreload(() => import("./TabPanelDesktop-CQdiZl_5.js"), true ? __vite__mapDeps([0,1,2,3]) : void 0, import.meta.url));
    const TabPanelMobile = defineAsyncComponent(() => __vitePreload(() => import("./TabPanelMobile-Bzrwo0EM.js"), true ? __vite__mapDeps([4,5,1,2,6]) : void 0, import.meta.url));
    const props = __props;
    const componentByDevice = computed(() => useDevice().isMobile ? TabPanelMobile : TabPanelDesktop);
    return (_ctx, _cache) => {
      return openBlock(), createBlock(resolveDynamicComponent(unref(componentByDevice)), normalizeProps(guardReactiveProps(props)), createSlots({ _: 2 }, [
        renderList(_ctx.$slots, (_, name) => {
          return {
            name,
            fn: withCtx((slotData) => [
              renderSlot(_ctx.$slots, name, normalizeProps(guardReactiveProps(slotData || {})))
            ])
          };
        })
      ]), 1040);
    };
  }
});
const TabPanel = Object.assign(_sfc_main$2, { __name: "AppTabPanel" });
const _hoisted_1$1 = { class: "applicability-list" };
const _hoisted_2$1 = ["id", "aria-labelledby"];
const _hoisted_3$1 = { class: "tab-panel__grid-col-subtitle title-h3-cardname-primary" };
const _hoisted_4 = { class: "tab-panel__attribute-row" };
const _hoisted_5 = { class: "title-h3-cardname-primary-sm tab-panel__attribute-name" };
const _hoisted_6 = { class: "title-h3-cardname-primary-sm tab-panel__attribute-value" };
const _hoisted_7 = {
  key: 1,
  class: "tab-panel__grid-col-empty title-h3-cardname-primary"
};
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "ViewApplicabilityList",
  props: {
    applicabilities: { default: () => [] }
  },
  setup(__props) {
    const props = __props;
    const activeTab = ref(props.applicabilities[0]?.brand.name ?? "");
    const brandTabs = computed(
      () => props.applicabilities.map((group) => ({
        value: group.brand.name,
        label: group.brand.name
      }))
    );
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$1, [
        createVNode(UiTabs, {
          view: unref(activeTab),
          "onUpdate:view": _cache[0] || (_cache[0] = ($event) => isRef(activeTab) ? activeTab.value = $event : null),
          class: "applicability-list__tabs",
          size: "l",
          views: unref(brandTabs)
        }, null, 8, ["view", "views"]),
        (openBlock(true), createElementBlock(Fragment, null, renderList(__props.applicabilities, (group) => {
          return withDirectives((openBlock(), createElementBlock("div", {
            key: group.brand.name,
            id: `panel-${group.brand.name.toLowerCase()}`,
            role: "tabpanel",
            "aria-labelledby": `tab-${group.brand.name.toLowerCase()}`
          }, [
            createVNode(TabPanel, {
              items: group.vehicles,
              leftTitle: "Применимо к моделям",
              rightTitle: "Модификации"
            }, {
              default: withCtx(({ item }) => [
                item ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                  createBaseVNode("p", _hoisted_3$1, toDisplayString(item.name), 1),
                  createBaseVNode("div", _hoisted_4, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(item.attributes, (attribute) => {
                      return openBlock(), createElementBlock("div", {
                        key: attribute.key || attribute.name,
                        class: "tab-panel__attribute"
                      }, [
                        createBaseVNode("p", _hoisted_5, toDisplayString(attribute.name), 1),
                        createBaseVNode("p", _hoisted_6, toDisplayString(attribute.value), 1)
                      ]);
                    }), 128))
                  ])
                ], 64)) : (openBlock(), createElementBlock("p", _hoisted_7, " Ничего не найдено "))
              ]),
              _: 1
            }, 8, ["items"])
          ], 8, _hoisted_2$1)), [
            [vShow, unref(activeTab) === group.brand.name]
          ]);
        }), 128))
      ]);
    };
  }
});
const ViewApplicabilityList = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["__scopeId", "data-v-3fc268c6"]]);
const _hoisted_1 = {
  id: "compatibility-search",
  class: "compatibility-search"
};
const _hoisted_2 = { class: "compatibility-search__select-car-wrapper" };
const _hoisted_3 = {
  key: 1,
  class: "compatibility-search__is-not-applicability-data"
};
const _sfc_main = {
  __name: "SearchFormsCompatibilitySearch",
  props: {
    product: {
      type: Object,
      default: () => {
      }
    },
    isPodborPage: { type: Boolean, default: false }
  },
  emits: ["isApplicable"],
  setup(__props, { emit: __emit }) {
    const { $api } = useNuxtApp();
    const garageStore = useGarageStore();
    const emit = __emit;
    const props = __props;
    const selectedCar = computed(() => garageStore.selectedCar);
    const MainSelectCarModificationRef = ref(null);
    const isApplycableNotifyShown = ref(false);
    const isNotApplycableNotifyShown = ref(false);
    const vinIsNotFound = ref(false);
    const isMultiplyVin = ref(false);
    const isLaximoError = ref(false);
    const getCompatibility = () => {
      const car = selectedCar.value;
      isLaximoError.value = false;
      if (!car?.vin) {
        return;
      }
      if (!car.automodel) {
        getCompatibilityByVin(car.vin, car.reg_number);
      } else if (car.laximo && car.laximo.laximoData) {
        getCompatibilityByIndexedAutoId(car.vin, car.reg_number, car.laximo.laximoData.indexedAutoId);
      } else {
        isLaximoError.value = true;
      }
    };
    const getCompatibilityByVin = (vin, reg_number) => {
      const params = {
        product_id: props.product.id,
        vin,
        reg_number
      };
      $api.get("api/v1/laximo/applicability/product", { params }).then((data) => {
        if (!data) {
          return;
        }
        if (data.vehicles && data.vehicles.length) {
          setTimeout(() => {
            MainSelectCarModificationRef.value.initComponent();
          }, 500);
          isMultiplyVin.value = true;
          return;
        }
        const { applicability } = data;
        if (applicability === 0) {
          isNotApplycableNotifyShown.value = false;
          isApplycableNotifyShown.value = true;
          emit("isApplicable", {
            vin,
            status: true,
            reg_number,
            product: props.product.id
          });
        }
        if (applicability === 1) {
          isApplycableNotifyShown.value = false;
          isNotApplycableNotifyShown.value = true;
        }
      }).catch((err) => {
        console.error(err);
        isNotApplycableNotifyShown.value = false;
        isApplycableNotifyShown.value = false;
      });
    };
    const getCompatibilityByIndexedAutoId = (vin, reg_number, auto_id) => {
      const params = {
        product_id: props.product.id,
        vin,
        reg_number,
        auto_id
      };
      $api.get("api/v1/laximo/applicability/product", { params }).then((data) => {
        if (!data) {
          return;
        }
        const { applicability } = data;
        if (applicability === 0) {
          isNotApplycableNotifyShown.value = false;
          isApplycableNotifyShown.value = true;
          emit("isApplicable", {
            vin,
            status: true,
            reg_number,
            product: props.product.id
          });
        }
        if (applicability === 1) {
          isApplycableNotifyShown.value = false;
          isNotApplycableNotifyShown.value = true;
        }
      }).catch((err) => {
        console.error(err);
        isNotApplycableNotifyShown.value = false;
        isApplycableNotifyShown.value = false;
        isLaximoError.value = true;
      });
    };
    watch(selectedCar, (newValue, oldValue) => {
      if (newValue && (newValue?.vin === null || !newValue?.vin)) {
        isApplycableNotifyShown.value = false;
        isNotApplycableNotifyShown.value = false;
        vinIsNotFound.value = true;
        isMultiplyVin.value = false;
        isLaximoError.value = false;
      } else if (newValue && oldValue && newValue?.vin !== oldValue?.vin || newValue && !oldValue && newValue?.vin) {
        vinIsNotFound.value = false;
        isLaximoError.value = false;
        getCompatibility();
      } else if (newValue && oldValue && newValue?.automodel && !oldValue?.automodel) {
        vinIsNotFound.value = false;
        isMultiplyVin.value = false;
        isNotApplycableNotifyShown.value = false;
        isLaximoError.value = false;
        if (selectedCar.value.laximo?.laximoData?.indexedAutoId) {
          getCompatibilityByIndexedAutoId(selectedCar.value.vin, selectedCar.value.reg_number, selectedCar.value.laximo.laximoData.indexedAutoId);
        }
      } else {
        isApplycableNotifyShown.value = false;
        isNotApplycableNotifyShown.value = false;
        vinIsNotFound.value = false;
        isMultiplyVin.value = false;
        isLaximoError.value = true;
      }
    }, { deep: true, immediate: true });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createBaseVNode("div", _hoisted_2, [
          createVNode(unref(_sfc_main$3), {
            ref_key: "MainSelectCarModificationRef",
            ref: MainSelectCarModificationRef,
            typeFromPage: "CompatibilitySelectCarModification",
            mainStyleType: "mark-model",
            hideSubmitBtn: true,
            options: ["disableRedirects", "hideTitle"],
            applicability: {
              isNotApplicable: unref(isNotApplycableNotifyShown),
              isApplicable: unref(isApplycableNotifyShown),
              vinIsNotFound: unref(vinIsNotFound),
              isMultiplyVin: unref(isMultiplyVin),
              isLaximoError: unref(isLaximoError)
            }
          }, null, 8, ["applicability"])
        ]),
        __props.product.applicability && __props.product.applicability.length ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
          _cache[0] || (_cache[0] = createBaseVNode("h3", { class: "compatibility-search__list-title title-h3-primary-head" }, " Список авто к которым применим товар ", -1)),
          createVNode(ViewApplicabilityList, {
            applicabilities: __props.product.applicability
          }, null, 8, ["applicabilities"])
        ], 64)) : (openBlock(), createElementBlock("div", _hoisted_3, [..._cache[1] || (_cache[1] = [
          createBaseVNode("p", { class: "compatibility-search__is-not-applicability-bold-text title-h3-subhead" }, " Не удалось найти сведений о применимости этого товара ", -1),
          createBaseVNode("p", { class: "compatibility-search__is-not-applicability-text title-h3-cardname-primary-sm" }, [
            createTextVNode(" Наши эксперты помогут с подбором"),
            createBaseVNode("br"),
            createBaseVNode("a", {
              class: "compatibility-search__is-not-applicability-text",
              href: "tel:88005000150"
            }, "8 (800) 5000-150")
          ], -1)
        ])]))
      ]);
    };
  }
};
const CompatibilitySearch = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: _sfc_main
}, Symbol.toStringTag, { value: "Module" }));
export {
  CompatibilitySearch as C,
  TabPanel as T,
  _sfc_main as _
};
