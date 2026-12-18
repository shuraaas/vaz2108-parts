!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "117947fc-9b88-43be-bb36-76f976dc27a2", e._sentryDebugIdIdentifier = "sentry-dbid-117947fc-9b88-43be-bb36-76f976dc27a2");
  } catch (e2) {
  }
})();
import { a_ as _export_sfc, cl as onClickOutside, cY as useDebounceFn, b1 as openBlock, b2 as createElementBlock, b9 as createVNode, bC as isRef, b0 as unref, b3 as createBaseVNode, bl as Fragment, bm as renderList, bb as toDisplayString, bB as normalizeClass, bp as ref, b8 as useNuxtApp, bJ as useDepartmentsStore, br as useLocationStore, bi as onMounted, bW as withModifiers, b4 as createCommentVNode, d8 as requestIdleCallbackSafariAdapter } from "./entry-BT7JN4QJ.js";
import { _ as __nuxt_component_0 } from "./UiInput-D-RqOvKX.js";
import { u as useChangeCity, P as PopularCities } from "./PopularCities-DBDHyP_N.js";
const _hoisted_1$1 = ["onClick"];
const _sfc_main$1 = {
  __name: "CommonFormInputWithOptions",
  props: {
    options: {
      type: Array,
      default: () => []
    },
    debounce: {
      type: Boolean,
      default: false
    },
    debounceTime: {
      type: Number,
      default: 500
    },
    waitTime: {
      type: Number,
      default: 5e3
    }
  },
  emits: ["input", "selectCity"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const value = ref("");
    const focused = ref(false);
    const thisInput = ref(null);
    onClickOutside(thisInput, () => focused.value = false);
    const onInput = props.debounce ? useDebounceFn(
      (value2) => {
        emit("input", value2);
      },
      props.debounceTime,
      { waitTime: props.waitTime }
    ) : (value2) => emit("input", value2);
    const onSelect = (city) => {
      value.value = "";
      emit("selectCity", city);
    };
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        ref_key: "thisInput",
        ref: thisInput,
        class: "input-with-options"
      }, [
        createVNode(__nuxt_component_0, {
          onInput: unref(onInput),
          modelValue: unref(value),
          "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => isRef(value) ? value.value = $event : null),
          onFocus: _cache[1] || (_cache[1] = ($event) => focused.value = true),
          placeholder: "Введите название города"
        }, null, 8, ["onInput", "modelValue"]),
        createBaseVNode("div", {
          class: normalizeClass(["input-with-options-data", { "input-with-options-data--active": unref(focused) && props.options.length }])
        }, [
          createBaseVNode("ul", null, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(props.options, (item, index) => {
              return openBlock(), createElementBlock("li", {
                key: item.id,
                onClick: ($event) => onSelect(item)
              }, toDisplayString(item.name_ru), 9, _hoisted_1$1);
            }), 128))
          ])
        ], 2)
      ], 512);
    };
  }
};
const InputWithOptions = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["__scopeId", "data-v-8741a7a1"]]);
const _hoisted_1 = { class: "select-city" };
const _hoisted_2 = {
  key: 0,
  class: "select-city__list"
};
const _hoisted_3 = { class: "select-city-list__letter body-buttons-primary-sm" };
const _hoisted_4 = { class: "select-city__cities" };
const _hoisted_5 = ["onClick"];
const _sfc_main = {
  __name: "CommonModalsLocationSelectCity",
  emits: ["closeModal"],
  setup(__props, { emit: __emit }) {
    const { $api } = useNuxtApp();
    const departmentsStore = useDepartmentsStore();
    const locationStore = useLocationStore();
    const { changeCity } = useChangeCity();
    const emit = __emit;
    const cities = ref(null);
    const options = ref([]);
    onMounted(async () => {
      cities.value = await $api.get("api/v1/geo/cities-by-letters");
    });
    const searchCity = async (event) => {
      options.value = await departmentsStore.searchCityOurBase(event.target.value);
    };
    const onChangeCity = async (city) => {
      await changeCity(city);
      locationStore.locationConfirmed = true;
      if ("ym" in window) {
        window.ym(29743435, "reachGoal", "select_city_in_header");
      }
      requestIdleCallbackSafariAdapter(() => {
        options.value = [];
        emit("closeModal");
      }, 200);
    };
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createVNode(InputWithOptions, {
          class: "select-city__input",
          options: unref(options),
          debounce: true,
          debounceTime: 1e3,
          waitTime: 5e3,
          onInput: searchCity,
          onSelectCity: onChangeCity
        }, null, 8, ["options"]),
        createVNode(PopularCities, {
          class: "select-city__popular-cities",
          onOnChangeCity: onChangeCity
        }),
        unref(cities) ? (openBlock(), createElementBlock("ul", _hoisted_2, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(Object.keys(unref(cities)), (letter) => {
            return openBlock(), createElementBlock("li", {
              key: letter,
              class: "select-city__list-item"
            }, [
              createBaseVNode("span", _hoisted_3, toDisplayString(letter), 1),
              createBaseVNode("ul", _hoisted_4, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(unref(cities)[letter], (city) => {
                  return openBlock(), createElementBlock("li", {
                    key: city.id,
                    class: "select-city__city body-main-primary",
                    onClick: withModifiers(($event) => onChangeCity(city), ["stop", "prevent"])
                  }, toDisplayString(city.name_ru), 9, _hoisted_5);
                }), 128))
              ])
            ]);
          }), 128))
        ])) : createCommentVNode("", true)
      ]);
    };
  }
};
const SelectCity = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-5825a866"]]);
export {
  SelectCity as S
};
