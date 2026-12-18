!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "6c1d528f-e49a-4915-9274-88a3726077b8", e._sentryDebugIdIdentifier = "sentry-dbid-6c1d528f-e49a-4915-9274-88a3726077b8");
  } catch (e2) {
  }
})();
import { b8 as useNuxtApp, br as useLocationStore, bJ as useDepartmentsStore, bf as useRoute, aY as useRuntimeConfig, dV as resolveUrl, a_ as _export_sfc, b1 as openBlock, b2 as createElementBlock, bl as Fragment, bm as renderList, be as createBlock, bn as withCtx, bo as createTextVNode, bb as toDisplayString, bW as withModifiers, bR as resolveDynamicComponent, b0 as unref, bd as computed } from "./entry-BT7JN4QJ.js";
function useChangeCity() {
  const { $isEkb } = useNuxtApp();
  const locationStore = useLocationStore();
  const departmentsStore = useDepartmentsStore();
  const route = useRoute();
  const siteUrl = useRuntimeConfig().public.siteUrl;
  const setLocationAndSaveToStorage = async (value) => await locationStore.setLocationAndSaveToStorage(value);
  const changeCity = async (city) => {
    const cityCopy = JSON.parse(JSON.stringify(city));
    if (cityCopy.fias || cityCopy.city_kladr_id) {
      const fias = cityCopy.fias || cityCopy.city_kladr_id;
      const res = await locationStore.getCityByCode(fias);
      cityCopy.data = res.suggestions ? res.suggestions[0].data : [];
    }
    if (city) {
      await setLocationAndSaveToStorage({
        ...cityCopy,
        id: cityCopy.id,
        city_kladr_id: cityCopy.fias || cityCopy.city_kladr_id,
        value: cityCopy.name_ru || cityCopy.value,
        desc: cityCopy.description || cityCopy.desc,
        available: cityCopy.has_pvz || cityCopy.available,
        domain_name: cityCopy.domain_name,
        name_prepositional: cityCopy.name_prepositional,
        hasServices: cityCopy.hasServices,
        stockId: cityCopy.data.stockId || "Global"
      });
      if (!document.location.href.includes("localhost")) {
        document.location.href = resolveUrl(route.fullPath, {
          siteUrl,
          cityDomain: cityCopy.domain_name || siteUrl,
          currentHost: document.location.origin,
          routeName: route.name
        });
      }
    }
    if (!$isEkb(cityCopy.city_kladr_id)) {
      await locationStore.getExampleDeliveryTariff(cityCopy);
    }
    if (locationStore.isCdek) {
      await departmentsStore.getPvzByCity({
        kladr_id: locationStore.userLocation?.city_kladr_id,
        fias_id: locationStore.userLocation?.data?.fias_id,
        type: "PVZ",
        location: locationStore.userLocation?.value
      });
    }
  };
  return {
    changeCity
  };
}
const _hoisted_1 = { class: "popular-cities" };
const _hoisted_2 = ["onClick"];
const _sfc_main = {
  __name: "CommonPopularCities",
  emits: ["onChangeCity"],
  setup(__props, { emit: __emit }) {
    const locationStore = useLocationStore();
    const popularCities = computed(() => locationStore.cities);
    const emit = __emit;
    const onChangeCity = async (city) => {
      emit("onChangeCity", city);
    };
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("ul", _hoisted_1, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(unref(popularCities), (city) => {
          return openBlock(), createElementBlock("li", {
            key: city.id,
            class: "popular-cities__item title-h3-cardname-primary-sm",
            onClick: ($event) => onChangeCity(city)
          }, [
            (openBlock(), createBlock(resolveDynamicComponent(city.domain_name ? "a" : "span"), {
              href: city.domain_name ? "https://" + city.domain_name : void 0,
              onClick: _cache[0] || (_cache[0] = withModifiers(() => {
              }, ["prevent"]))
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(city.value), 1)
              ]),
              _: 2
            }, 1032, ["href"]))
          ], 8, _hoisted_2);
        }), 128))
      ]);
    };
  }
};
const PopularCities = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-74d4424c"]]);
export {
  PopularCities as P,
  useChangeCity as u
};
