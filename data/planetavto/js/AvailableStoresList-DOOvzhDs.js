!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "24d1f82e-88f1-4204-9eb0-9fe4564fbaa8", e._sentryDebugIdIdentifier = "sentry-dbid-24d1f82e-88f1-4204-9eb0-9fe4564fbaa8");
  } catch (e2) {
  }
})();
import { b8 as useNuxtApp, bJ as useDepartmentsStore, br as useLocationStore, bd as computed, bp as ref, cz as useCartStore, bG as useStoreListStore, bI as watch, bi as onMounted, b1 as openBlock, b2 as createElementBlock, b3 as createBaseVNode, b9 as createVNode, bn as withCtx, b0 as unref, be as createBlock, b4 as createCommentVNode, bF as __nuxt_component_0, bo as createTextVNode, bE as UiButton, bB as normalizeClass, bM as withDirectives, cy as vModelText, bC as isRef, bl as Fragment, bm as renderList, bN as vShow, cX as useDevice, cu as ymGoal, bH as beautyDate, cj as nextTick, cG as debounce } from "./entry-BT7JN4QJ.js";
import _sfc_main$1 from "./AvailableStoresItem-CSvM7Z3X.js";
import { _ as _sfc_main$2 } from "./VerticalScrollBlock-cHTiQD3d.js";
import { u as useClientWidth } from "./clientWidth-BOiVn1iI.js";
import { S as StoreTransformer } from "./ymap-transformer-CMcV0iAu.js";
import { U as UiSimpleSelect } from "./UiSimpleSelect-DUiIsm4x.js";
import { Y as YMap } from "./YMap-DK7vfmNR.js";
import { r as responseToTariff, u as useCart } from "./useCart-Daxlz7Oc.js";
import { u as useMap } from "./useMap-D8tzQcnT.js";
function useDelivery(product) {
  const { $dayjs } = useNuxtApp();
  const departmentsStore = useDepartmentsStore();
  const locationStore = useLocationStore();
  const recomputeDelivery = ref(0);
  const count = ref(0);
  const userLocation = computed(() => locationStore.userLocation);
  const deliveryExampleTariffs = computed(() => locationStore.deliveryExampleTariffs);
  const calculateDeliveryCost = (payload) => departmentsStore.calculateDeliveryCost(payload);
  const pickupStatus = computed(() => {
    let status = "";
    if (product?.availableStoresId && product?.availableStoresId?.length) {
      status = " от 30 мин";
    } else if (product?.only_central_store_count || product?.external_store_count) {
      status = getDateString(
        $dayjs(product?.min_pickup_date?.date).startOf("day")
      );
    }
    return status;
  });
  const availableToDelivery = computed(() => {
    if (product) {
      const { only_central_store_count, external_store_count, delivery_time_dt } = product;
      return !!delivery_time_dt;
    }
    return false;
  });
  const deliveryStatusExpanded = (date) => {
    return deliveryStatus(date, true);
  };
  const deliveryStatus = (time, withTime = false) => {
    const kladr = userLocation.value?.data?.city_kladr_id || userLocation.value?.data?.settlement_kladr_id;
    const region_kladr = userLocation.value?.data?.region_kladr_id;
    if (kladr !== "6600000100000" && deliveryExampleTariffs.value[kladr]) {
      if (region_kladr === "6600000000000" && userLocation.value?.data?.city !== "Екатеринбург") {
        return "нет";
      }
      return getCdekDeliveryDate(kladr);
    } else if (kladr === "6600000100000" && product && product?.id) {
      return getDateString(time, withTime);
    }
    if (!deliveryExampleTariffs.value[kladr]) {
      return getDateString(product.delivery_time_dt);
    }
    return "";
  };
  const getDateString = (date, withTime) => {
    if (!date) {
      return "";
    }
    const now = $dayjs();
    const res = $dayjs(date);
    const stringWithTime = " с " + res.format("H") + ":00";
    if (res.isSame(now, "day")) {
      return !withTime ? "сегодня" : "сегодня" + stringWithTime;
    } else if (res.isSame(now.add(1, "days"), "day")) {
      return !withTime ? "завтра" : "завтра" + stringWithTime;
    } else if (res.isSame(now.add(1, "days"), "day")) {
      return !withTime ? "послезавтра" : "послезавтра" + stringWithTime;
    }
    const dayString = res.format("D MMM").replace(/\./g, "");
    return !withTime ? dayString : dayString + stringWithTime;
  };
  const getCdekDeliveryDate = (kladr) => {
    if (!deliveryExampleTariffs.value[kladr]) {
      return "";
    }
    const { period_min, period_max } = deliveryExampleTariffs.value[kladr];
    let text = `${period_min}`;
    if (period_min !== period_max) {
      text += ` - ${period_max}`;
    }
    return `${text} дн${period_max > 4 ? "ей" : "я"}`;
  };
  const getCostOfCourierDeliveryByProduct = async (location, product2) => {
    try {
      const payload = {
        location,
        order: {
          items: [{ ...product2, product_id: product2.id, quantity: 1 }]
        }
      };
      const response = await calculateDeliveryCost({ payload, mode: 3 });
      const tariff = responseToTariff(response);
      return { tariff };
    } catch (error) {
      console.error(error);
      return null;
    }
  };
  return {
    recomputeDelivery,
    count,
    pickupStatus,
    availableToDelivery,
    deliveryStatus,
    deliveryStatusExpanded,
    getDateString,
    getCdekDeliveryDate,
    getCostOfCourierDeliveryByProduct
  };
}
const _hoisted_1 = { class: "available-stores" };
const _hoisted_2 = {
  key: 0,
  class: "available-stores__map-plug"
};
const _hoisted_3 = { class: "stores-filters" };
const _hoisted_4 = { class: "stores-filters-search" };
const _hoisted_5 = { class: "store-filters-sort" };
const _hoisted_6 = {
  key: 1,
  class: "out-of-stock"
};
const PVZ_PAGE_LIMIT = 10;
const _sfc_main = {
  __name: "StoreItemsAvailableStoresList",
  props: {
    product: { type: Object, default: () => ({}) },
    scroll: { type: Boolean },
    showMobilePvzMap: { type: Boolean }
  },
  emits: ["updateAllPvzPriceAndDate", "closeMap"],
  setup(__props, { emit: __emit }) {
    const { $dayjs } = useNuxtApp();
    const locationStore = useLocationStore();
    const cartStore = useCartStore();
    const storeListStore = useStoreListStore();
    const emit = __emit;
    const props = __props;
    const { isMobileScreen } = useClientWidth();
    const { availableToDelivery } = useDelivery(props.product);
    const { getCostOfDeliveryByProduct } = useCart();
    const { currentCity, setViewPoint } = useMap();
    const fullLoadedCities = ref({});
    const coords = ref([56.824173, 60.65255]);
    const currentViewPoint = ref(null);
    const isMapVisible = ref(false);
    const currentStoreId = ref(null);
    const allPvzPriceAndDate = ref({});
    const costOfDelivery = ref({ cdek: "", yandex: "" });
    const dateOfDelivery = ref({ cdek: "", yandex: "" });
    const searchValue = ref("");
    const filteredPvzInSelectedCity = ref([]);
    const sortOptions = [
      {
        by: "price",
        type: "price_asc",
        name: "Доставка дешевле"
      },
      {
        by: "price",
        type: "price_desc",
        name: "Доставка дороже"
      },
      {
        by: "date",
        type: "date_asc",
        name: "Доставка раньше"
      },
      {
        by: "date",
        type: "date_desc",
        name: "Доставка позже"
      }
    ];
    const sort = ref({
      by: "price",
      type: "price_asc",
      name: "Доставка дешевле"
    });
    const mapFilters = ref({
      freeDelivery: {
        description: "Бесплатная доставка",
        value: false
      },
      fastPickup: {
        description: "От 30 минут",
        value: false
      }
    });
    const search = ref(null);
    const getstoresOfProduct = computed(() => storeListStore.storesOfProduct);
    const giftsFree = computed(() => cartStore.giftsFree);
    const currentOrder = computed(() => cartStore.selectedOrderData);
    const cartItems = computed(() => cartStore.cart);
    const departmentsStore = useDepartmentsStore();
    const allPvz = computed(() => departmentsStore.allPvz);
    const userLocation = computed(() => locationStore.userLocation);
    const deliveryExampleTariffs = computed(() => locationStore.deliveryExampleTariffs);
    const isCdek = computed(() => locationStore.isCdek);
    const isOurPickupAvailable = computed(() => locationStore.isOurPickupAvailable);
    const deliveryByCitySettings = computed(() => locationStore.deliveryByCitySettings);
    const getCityByCode = (payload) => locationStore.getCityByCode(payload);
    const selectedCity = ref(userLocation.value);
    const filteredMapFilters = computed(() => {
      const filtersInOurCities = ["fastPickup"];
      const filtersInNotOurCities = ["freeDelivery"];
      if (isCdek.value) {
        return Object.fromEntries(
          Object.entries(mapFilters.value).filter(([key]) => filtersInNotOurCities.includes(key))
        );
      } else {
        return Object.fromEntries(
          Object.entries(mapFilters.value).filter(([key]) => filtersInOurCities.includes(key))
        );
      }
    });
    const getStoresForMap = computed(() => {
      if (!isCdek.value) {
        return Object.values(getSortedStores.value).flat();
      } else {
        return getPvzInSelectedCity.value;
      }
    });
    const priceForBalloon = computed(() => {
      if (!isCdek.value) {
        return {
          main: "",
          boxberry: getSum.value >= deliveryByCitySettings.value.boxberry.min_order_price ? "" : deliveryByCitySettings.value.boxberry.sum + " ₽"
        };
      } else {
        const minPriceYandex = allPvzPriceAndDate.value?.yandex?.minPriceForFreeDelivery;
        const priceYandex = costOfDelivery.value.yandex;
        return {
          cdek: costOfDelivery.value.cdek,
          yandex: getSum.value >= minPriceYandex ? "" : priceYandex
        };
      }
    });
    const availableProducts = computed(() => {
      const isCdekPickup = currentOrder.value.selectedPvz?.pvz.owner_code === "cdek";
      if (currentOrder.value.methodOfReceipt && [41, 42].includes(currentOrder.value.methodOfReceipt) && isCdekPickup) {
        return cartItems.value.filter((el) => el.available && !el.danger);
      } else {
        return cartItems.value.filter((el) => el.available);
      }
    });
    const priceForFreeDelivery = computed(() => {
      const valForBoxberry = deliveryByCitySettings.value.boxberry.min_order_price - getSum.value;
      const valForYandex = allPvzPriceAndDate.value?.yandex?.minPriceForFreeDelivery ? allPvzPriceAndDate.value.yandex.minPriceForFreeDelivery - getSum.value : 0;
      return {
        main: {
          value: 0,
          // 0 - для наших пвз будет написано бесплатная доставка
          show: true
        },
        boxberry: {
          value: valForBoxberry > 0 ? valForBoxberry : 0,
          show: true
        },
        yandex: {
          value: valForYandex > 0 ? valForYandex : 0,
          show: true
        },
        cdek: {
          value: 0,
          show: false
        }
      };
    });
    const ourStores = computed(() => {
      const cityId = userLocation.value?.id || +userLocation.value?.data?.geoname_id;
      const now = getstoresOfProduct.value?.filter((store) => store.pivot) || [];
      const preorder = getstoresOfProduct.value?.filter((store) => !store.pivot) || [];
      const availableInCity = now.filter(
        (store) => store.department && store.department.city_id === cityId
      ).sort(sort.value.valueByQuantity);
      const preorderInCity = preorder.filter(
        (store) => store.department && store.department.city_id === cityId
      );
      const availableInOthers = now.filter(
        (store) => store.department && store.department.city_id !== cityId
      );
      const preorderInOthers = preorder.filter(
        (store) => store.department && store.department.city_id !== cityId
      );
      const selected = userLocation.value?.value;
      const res = {
        [selected]: [...availableInCity, ...preorderInCity],
        ...sortByCity([...availableInOthers, ...preorderInOthers])
      };
      if (!res[selected]?.length) {
        delete res[selected];
      }
      const transformDate = (store, withTime) => {
        if (Object.prototype.hasOwnProperty.call(store.delivery_time_dt, "date")) {
          return store.delivery_time_dt.date ? beautyDate(store.delivery_time_dt.date, withTime, $dayjs) : "";
        } else if (Object.prototype.hasOwnProperty.call(store, "delivery_time_dt")) {
          return store.delivery_time_dt ? beautyDate(store.delivery_time_dt, withTime, $dayjs) : "";
        }
      };
      Object.keys(res).forEach((cityName) => {
        res[cityName] = res[cityName].map((el) => ({
          ...el,
          delivery_time_dt: { date: transformDate(el, true), fullDate: el.delivery_time_dt.date }
        }));
        if (mapFilters.value.fastPickup.value) {
          res[cityName] = res[cityName].filter((el) => el.delivery_time_dt?.date === "от 30 минут");
        }
      });
      return res;
    });
    const getSortedStores = computed(() => {
      if (filteredPvzInSelectedCity.value.length) {
        const res = doSort(Object.fromEntries(filteredPvzInSelectedCity.value));
        Object.keys(res).forEach((cityName) => {
          if (mapFilters.value.fastPickup.value) {
            res[cityName] = res[cityName].filter((el) => el.delivery_time_dt?.date === "от 30 минут");
          }
        });
        return res;
      } else {
        return doSort(ourStores.value);
      }
    });
    const freeDeliveryOwners = computed(() => {
      return ["cdek", "yandex"].filter((owner) => {
        const min = Number(locationStore.deliveryDefaultTariffsByDeliveryCompany?.[owner]?.tariff?.min_price_for_free_delivery);
        return min !== 0 && min <= getSum.value;
      });
    });
    const getPvzInSelectedCity = computed(() => {
      const transformDate = (store, withTime) => {
        if (!allPvzPriceAndDate.value[store.owner_code]) {
          return "";
        }
        {
          return allPvzPriceAndDate.value[store.owner_code].date ? beautyDate(allPvzPriceAndDate.value[store.owner_code].date, true, $dayjs) : "";
        }
      };
      let list = filteredPvzInSelectedCity.value.length ? filteredPvzInSelectedCity.value : allPvz.value[selectedCityKladr.value] || [];
      if (mapFilters.value.freeDelivery.value && freeDeliveryOwners.value.length) {
        list = list.filter((el) => freeDeliveryOwners.value.includes(el.owner_code));
      }
      return doSort(list).map((el) => ({
        ...el,
        delivery_time_dt: { date: transformDate(el) }
      }));
    });
    const deliveryExampleTariff = computed(() => {
      return deliveryExampleTariffs.value[selectedCityKladr.value];
    });
    const selectedCityKladr = computed(() => {
      return selectedCity.value?.city_kladr_id || selectedCity.value?.data?.city_kladr_id || selectedCity.value?.data?.settlement_kladr_id;
    });
    const isLimitedPvzList = computed(() => {
      const key = selectedCityKladr.value;
      if (fullLoadedCities.value[key]) {
        return false;
      }
      return (allPvz.value[key]?.length ?? 0) === PVZ_PAGE_LIMIT;
    });
    const getSum = computed(() => {
      const products = [];
      const gifts = [];
      availableProducts.value.forEach((item) => {
        if (item.isGift) {
          gifts.push(item);
        } else {
          products.push(item);
        }
      });
      let sum = products.reduce((acc, item) => acc + item.price * item.quantity, 0);
      products.forEach((product) => {
        gifts.forEach((gift) => {
          if (gift.parentId === product.id && gift.quantity > giftsFree.value[product.id][gift.id]) {
            sum += (gift.quantity - giftsFree.value[product.id][gift.id]) * gift.price;
          }
        });
      });
      return sum;
    });
    watch(userLocation, async (val) => {
      if (val) {
        await selectCity(val);
      }
    });
    watch(currentViewPoint, (value) => {
      if (value) {
        document.body.classList.add("online-chat-up");
      } else {
        document.body.classList.remove("online-chat-up");
      }
    });
    watch(
      () => props.showMobilePvzMap,
      (val) => {
        if (val) {
          isMapVisible.value = true;
        }
      }
    );
    watch(
      () => locationStore.city_id,
      () => {
        if (props.product?.id) {
          storeListStore.fetchStoresOfProduct(props.product.id);
        }
      }
    );
    onMounted(() => {
      nextTick(() => {
        selectCity(userLocation.value);
      });
      search.value = debounce((value) => {
        const forCdek = async (v) => {
          await fetchFullList();
          const lowerValue = v.toLowerCase();
          filteredPvzInSelectedCity.value = [];
          for (let i = 0; i < allPvz.value[selectedCityKladr.value].length; i++) {
            const store = allPvz.value[selectedCityKladr.value][i];
            if (!store.owner_code) {
              store.owner_code = store.department?.owner_code || "";
            }
            const address = StoreTransformer.address(store);
            if (address.toLowerCase().includes(lowerValue)) {
              filteredPvzInSelectedCity.value.push(store);
            }
            if (filteredPvzInSelectedCity.value.length === 10) {
              break;
            }
          }
        };
        const forOur = (v) => {
          const stores = Object.entries(ourStores.value);
          const lowerValue = v.toLowerCase();
          filteredPvzInSelectedCity.value = [];
          for (let i = 0; i < stores.length; i++) {
            const key = stores[i][0];
            const vals = stores[i][1];
            const filterd = [];
            for (let j = 0; j < vals.length; j++) {
              const val = vals[j];
              if (!val.owner_code) {
                val.owner_code = val.department?.owner_code || "";
              }
              const address = StoreTransformer.address(val);
              if (address.toLowerCase().includes(lowerValue)) {
                filterd.push(val);
              }
            }
            filteredPvzInSelectedCity.value.push([key, filterd]);
          }
        };
        if (!value) {
          filteredPvzInSelectedCity.value = [];
        } else {
          if (isCdek.value) {
            forCdek(value);
          } else {
            forOur(value);
          }
        }
      }, 600);
    });
    const fetchFullList = async () => {
      if (!isLimitedPvzList.value) {
        return;
      }
      const key = selectedCityKladr.value;
      const city_kladr_id = userLocation.value.city_kladr_id;
      const fias_id = userLocation.value.data?.fias_id;
      const location = userLocation.value.value;
      await departmentsStore.getPvzByCity({
        kladr_id: city_kladr_id,
        fias_id,
        type: "PVZ",
        location
      });
      fullLoadedCities.value[key] = true;
    };
    const selectCity = async (city) => {
      if (!city) {
        return;
      }
      if (!city?.data && !city?.data?.city && !city?.data?.settlement) {
        return;
      }
      isMapVisible.value = false;
      let res = city;
      currentViewPoint.value = null;
      if (!res?.data && res?.city_kladr_id) {
        const search2 = await getCityByCode(res.city_kladr_id);
        res = search2.data.suggestions[0];
      }
      res = { ...res, value: res.data.city || city.value };
      const { geo_lat, geo_lon } = res.data;
      coords.value = [geo_lat, geo_lon];
      selectedCity.value = res;
      if (locationStore.isOurPickupAvailable) {
        return;
      }
      let pvzCdek = getPvzInSelectedCity.value.find((el) => el.owner_code === "cdek");
      let pvzYandex = getPvzInSelectedCity.value.find((el) => el.owner_code === "yandex");
      if ((!pvzCdek || !pvzYandex) && !fullLoadedCities.value[selectedCityKladr.value]) {
        await departmentsStore.getPvzByCity({
          kladr_id: res?.city_kladr_id,
          fias_id: res?.data?.fias_id,
          type: "PVZ",
          location: res?.value,
          limit: PVZ_PAGE_LIMIT
        });
        pvzCdek = getPvzInSelectedCity.value.find((el) => el.owner_code === "cdek");
        pvzYandex = getPvzInSelectedCity.value.find((el) => el.owner_code === "yandex");
      }
      const locationCdek = pvzCdek?.location;
      const locationYandex = pvzYandex?.location;
      if (locationCdek || locationYandex) {
        const tariff = await getCostOfDelivery({ productId: props.product.id, locationCdek, locationYandex });
        if (!tariff) {
          return;
        }
        const tariffCdek = tariff.cdek;
        const tariffYandex = tariff.yandex;
        const cost = { cdek: tariffCdek?.delivery_sum || "", yandex: tariffYandex?.delivery_sum || "" };
        costOfDelivery.value.cdek = cost.cdek ? `${cost.cdek} ₽` : "";
        costOfDelivery.value.yandex = cost.yandex ? `${cost.yandex} ₽` : "";
        const currentDeliveryInterval = { cdek: "", yandex: "" };
        currentDeliveryInterval.cdek = tariffCdek ? $dayjs().add(tariffCdek.period_max, "days") : "";
        currentDeliveryInterval.yandex = tariffYandex ? $dayjs().add(tariffYandex.period_max, "days") : "";
        dateOfDelivery.value.cdek = currentDeliveryInterval.cdek;
        dateOfDelivery.value.yandex = currentDeliveryInterval.yandex;
        const date = {
          cdek: tariffCdek && currentDeliveryInterval.cdek || "",
          yandex: tariffYandex && currentDeliveryInterval.yandex || ""
        };
        allPvzPriceAndDate.value = {
          cdek: { date: date.cdek, cost: cost.cdek, minPriceForFreeDelivery: tariffCdek?.min_price_for_free_delivery },
          yandex: {
            date: date.yandex,
            cost: cost.yandex,
            minPriceForFreeDelivery: tariffYandex?.min_price_for_free_delivery
          }
        };
        emit("updateAllPvzPriceAndDate", allPvzPriceAndDate.value);
      }
    };
    const getCostOfDelivery = async ({ locationCdek, locationYandex, productId }) => {
      const location = locationCdek || locationYandex;
      const result = await getCostOfDeliveryByProduct(location, productId);
      if (!result) {
        return;
      }
      const { tariff, error } = result;
      cartStore.SET_DELIVERY_ERRORS(error);
      return tariff;
    };
    const onChangeSort = async (event) => {
      sort.value = event;
      if (isCdek.value) {
        await fetchFullList();
      }
    };
    const onShowOnMapClick = async () => {
      if (isCdek.value) {
        await fetchFullList();
      }
      isMapVisible.value = true;
    };
    const doSort = (stores) => {
      const getDate = (o) => {
        if (isCdek.value) {
          return allPvzPriceAndDate.value?.[o.owner_code]?.date.valueOf();
        }
        if (typeof o.delivery_time_dt.date === "string") {
          return new Date(o.delivery_time_dt.fullDate).valueOf();
        } else {
          return new Date(o.delivery_time_dt.date).valueOf();
        }
      };
      const getAddress = (o) => isCdek.value ? o.location.address : o.department.address.toLowerCase();
      const getCost = (o) => {
        if (o.department && o.department.owner_code === "boxberry") {
          return deliveryByCitySettings.value.boxberry.sum;
        } else if (o.department) {
          return 0;
        } else {
          return allPvzPriceAndDate.value?.[o.owner_code]?.cost || 0;
        }
      };
      const getValues = (a, b) => {
        return {
          dateA: getDate(a),
          dateB: getDate(b),
          priceA: getCost(a),
          priceB: getCost(b),
          addressA: getAddress(a),
          addressB: getAddress(b)
        };
      };
      const selectedSort = {
        price_asc: (a, b) => {
          const { dateA, dateB, priceA, priceB, addressA, addressB } = getValues(a, b);
          if (priceB !== priceA) {
            return priceA - priceB;
          } else if (dateA !== dateB) {
            return dateA - dateB;
          } else {
            return addressA.localeCompare(addressB);
          }
        },
        price_desc: (a, b) => {
          const { dateA, dateB, priceA, priceB, addressA, addressB } = getValues(a, b);
          if (priceB !== priceA) {
            return priceB - priceA;
          } else if (dateA !== dateB) {
            return dateA - dateB;
          } else {
            return addressA.localeCompare(addressB);
          }
        },
        date_asc: (a, b) => {
          const { dateA, dateB, priceA, priceB, addressA, addressB } = getValues(a, b);
          if (dateB !== dateA) {
            return dateA - dateB;
          } else if (priceA !== priceB) {
            return priceA - priceB;
          } else {
            return addressA.localeCompare(addressB);
          }
        },
        date_desc: (a, b) => {
          const { dateA, dateB, priceA, priceB, addressA, addressB } = getValues(a, b);
          if (dateB !== dateA) {
            return dateB - dateA;
          } else if (priceA !== priceB) {
            return priceB - priceA;
          } else {
            return addressA.localeCompare(addressB);
          }
        }
      };
      const comparator = selectedSort[sort.value.type];
      if (Array.isArray(stores)) {
        return [...stores].sort(comparator);
      }
      return Object.fromEntries(
        Object.entries(stores).map(([key, values]) => [key, [...values].sort(comparator)])
      );
    };
    const sortByCity = (stores) => {
      return stores.reduce((acc, store) => {
        if (!acc[store.department?.city.name_ru]) {
          acc[store.department?.city.name_ru] = [];
        }
        acc[store.department?.city.name_ru].push(store);
        return acc;
      }, {});
    };
    const setCoordsAndSelect = ({ coords: coords2, item }) => {
      currentStoreId.value = item.id || item.code;
      if (!isMobileScreen.value && !isMapVisible.value) {
        isMapVisible.value = true;
      }
      coords2.value = coords2;
      currentViewPoint.value = item;
    };
    const handleStoresScroll = () => {
      if (useDevice().isMobile) {
        ymGoal("Scrollable list");
      }
    };
    return (_ctx, _cache) => {
      const _component_client_only = __nuxt_component_0;
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createBaseVNode("div", {
          class: normalizeClass(["available-stores__map-wrapper", [{ "available-stores__map-wrapper--visible": __props.showMobilePvzMap }]])
        }, [
          createVNode(_component_client_only, null, {
            default: withCtx(() => [
              unref(isMapVisible) ? (openBlock(), createBlock(YMap, {
                key: 0,
                class: "available-stores__map",
                stores: unref(getStoresForMap),
                city: unref(currentCity),
                currentStoreId: unref(currentStoreId),
                priceForFreeDelivery: unref(priceForFreeDelivery),
                priceForBalloon: unref(priceForBalloon),
                filters: unref(filteredMapFilters),
                onChangeFilter: _cache[0] || (_cache[0] = ($event) => unref(mapFilters)[$event].value = !unref(mapFilters)[$event].value),
                onSetViewPoint: unref(setViewPoint),
                onCloseMap: _cache[1] || (_cache[1] = ($event) => emit("closeMap"))
              }, null, 8, ["stores", "city", "currentStoreId", "priceForFreeDelivery", "priceForBalloon", "filters", "onSetViewPoint"])) : createCommentVNode("", true)
            ]),
            _: 1
          }),
          !unref(isMapVisible) ? (openBlock(), createElementBlock("div", _hoisted_2, [
            createVNode(UiButton, { onOnClick: onShowOnMapClick }, {
              icon_before: withCtx(() => [..._cache[5] || (_cache[5] = [
                createBaseVNode("svg", {
                  xmlns: "http://www.w3.org/2000/svg",
                  width: "16",
                  height: "16",
                  fill: "none",
                  viewBox: "0 0 16 16"
                }, [
                  createBaseVNode("path", {
                    fill: "#fff",
                    d: "m8 15.82-4.24-4.24a6 6 0 1 1 8.48 0L8 15.82Zm3.3-5.19a4.67 4.67 0 1 0-6.6 0l3.3 3.3 3.3-3.3ZM8 8.67A1.33 1.33 0 1 1 8 6a1.33 1.33 0 0 1 0 2.67Z"
                  })
                ], -1)
              ])]),
              default: withCtx(() => [
                _cache[6] || (_cache[6] = createTextVNode(" Показать все пункты на карте ", -1))
              ]),
              _: 1
            })
          ])) : createCommentVNode("", true)
        ], 2),
        createBaseVNode("div", null, [
          createBaseVNode("div", _hoisted_3, [
            createBaseVNode("div", _hoisted_4, [
              withDirectives(createBaseVNode("input", {
                "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => isRef(searchValue) ? searchValue.value = $event : null),
                type: "text",
                class: "stores-filters-search__input title-h3-cardname-secondary",
                placeholder: "Найти ближайший адрес",
                onInput: _cache[3] || (_cache[3] = ($event) => unref(search)($event.target.value))
              }, null, 544), [
                [vModelText, unref(searchValue)]
              ])
            ]),
            createBaseVNode("div", _hoisted_5, [
              createVNode(UiSimpleSelect, {
                modelValue: unref(sort),
                "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => isRef(sort) ? sort.value = $event : null),
                options: sortOptions,
                placeholder: "Сортировать",
                onSelect: onChangeSort
              }, null, 8, ["modelValue"])
            ])
          ]),
          createBaseVNode("div", {
            ref: "list",
            class: "available-stores__list-wrapper",
            onScrollCaptureOnce: handleStoresScroll
          }, [
            unref(isOurPickupAvailable) && !unref(isCdek) ? (openBlock(), createBlock(unref(_sfc_main$2), {
              key: 0,
              height: unref(isMobileScreen) ? "290px" : "590px"
            }, {
              default: withCtx(() => [
                (openBlock(true), createElementBlock(Fragment, null, renderList(unref(getSortedStores), (value, name) => {
                  return withDirectives((openBlock(), createElementBlock("div", {
                    key: name,
                    class: "available-stores__city"
                  }, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(value, (storeItem, index) => {
                      return openBlock(), createBlock(unref(_sfc_main$1), {
                        key: storeItem.id ?? index,
                        storeItem,
                        product: __props.product,
                        deliveryExampleTariff: unref(deliveryExampleTariff),
                        pickupCosts: unref(priceForBalloon),
                        isCurrentStore: unref(currentStoreId) === storeItem.id || unref(currentStoreId) === storeItem.code,
                        onSetCoordsAndSelect: setCoordsAndSelect
                      }, null, 8, ["storeItem", "product", "deliveryExampleTariff", "pickupCosts", "isCurrentStore"]);
                    }), 128))
                  ], 512)), [
                    [vShow, value.length]
                  ]);
                }), 128))
              ]),
              _: 1
            }, 8, ["height"])) : unref(getPvzInSelectedCity).length && unref(isCdek) ? (openBlock(), createBlock(unref(_sfc_main$2), {
              key: 1,
              height: unref(isMobileScreen) ? "348px" : "590px"
            }, {
              default: withCtx(() => [
                (openBlock(true), createElementBlock(Fragment, null, renderList(unref(getPvzInSelectedCity), (pvz) => {
                  return openBlock(), createBlock(unref(_sfc_main$1), {
                    key: pvz.code,
                    pvzItem: pvz,
                    product: __props.product,
                    allPvzPriceAndDate: unref(allPvzPriceAndDate),
                    isCurrentStore: unref(currentStoreId) === pvz.code,
                    pickupCosts: unref(priceForBalloon),
                    onSetCoordsAndSelect: setCoordsAndSelect
                  }, null, 8, ["pvzItem", "product", "allPvzPriceAndDate", "isCurrentStore", "pickupCosts"]);
                }), 128)),
                unref(getPvzInSelectedCity) && unref(getPvzInSelectedCity).length && unref(isLimitedPvzList) ? (openBlock(), createBlock(UiButton, {
                  key: 0,
                  style: { "margin": "10px auto" },
                  size: "s",
                  type: "subdued",
                  buttonStyle: "ghost",
                  onOnClick: fetchFullList
                }, {
                  default: withCtx(() => [..._cache[7] || (_cache[7] = [
                    createTextVNode(" Показать все ", -1)
                  ])]),
                  _: 1
                })) : createCommentVNode("", true),
                !unref(availableToDelivery) && !unref(getPvzInSelectedCity).length ? (openBlock(), createElementBlock("div", _hoisted_6, " Товара нет на складе ")) : createCommentVNode("", true)
              ]),
              _: 1
            }, 8, ["height"])) : createCommentVNode("", true)
          ], 544)
        ])
      ]);
    };
  }
};
const AvailableStoresList = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: _sfc_main
}, Symbol.toStringTag, { value: "Module" }));
export {
  AvailableStoresList as A,
  _sfc_main as _,
  useDelivery as u
};
