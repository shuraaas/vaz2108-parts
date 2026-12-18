!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "f9b8e3b5-990e-42a1-8ded-6af79cc19648", e._sentryDebugIdIdentifier = "sentry-dbid-f9b8e3b5-990e-42a1-8ded-6af79cc19648");
  } catch (e2) {
  }
})();
import { b8 as useNuxtApp, cz as useCartStore, bG as useStoreListStore, bJ as useDepartmentsStore, br as useLocationStore, bd as computed, bp as ref, bH as beautyDate } from "./entry-BT7JN4QJ.js";
import { S as StoreTransformer } from "./ymap-transformer-CMcV0iAu.js";
const usePinia = () => useNuxtApp().$pinia;
function useMap() {
  const { $dayjs } = useNuxtApp();
  const pinia = usePinia();
  const cartStore = useCartStore(pinia);
  const storeListStore = useStoreListStore(pinia);
  const departmentsStore = useDepartmentsStore(pinia);
  const locationStore = useLocationStore(pinia);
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
  const selectedCity = ref({});
  const currentStoreId = ref("");
  const currentViewPoint = ref(null);
  const isMapOpen = ref(false);
  const pvzList = ref([]);
  const pvzListForTable = ref([]);
  const userLocation = computed(() => locationStore.userLocation);
  const storeGroups = computed(() => storeListStore.storeList);
  const currentCity = computed(() => {
    const lat = Number(userLocation.value?.data?.geo_lat);
    const lon = Number(userLocation.value?.data?.geo_lon);
    const hasValidCoords = Number.isFinite(lat) && Number.isFinite(lon);
    const universalCoords = hasValidCoords ? [lat, lon] : [56.838607, 60.605514];
    return { coords: universalCoords };
  });
  const currentOrder = computed(() => cartStore.selectedOrderData);
  const cartItems = computed(() => cartStore.cart);
  const giftsFree = computed(() => cartStore.giftsFree);
  const stores = computed(() => storeListStore.normalizeStoreList);
  const deliveryByCitySettings = computed(() => locationStore.deliveryByCitySettings);
  const isCdek = computed(() => locationStore.isCdek);
  const getPvzList = async () => {
    let pvzListRes = [];
    await storeListStore.fetchStoreList();
    if (isCdek.value) {
      await departmentsStore.getPvzByCity(
        {
          kladr_id: userLocation.value?.city_kladr_id || userLocation.value?.fias,
          fias_id: userLocation.value?.data?.fias_id,
          location: userLocation.value?.value
        }
      );
      pvzListRes = departmentsStore.allPvz[userLocation.value?.city_kladr_id || userLocation.value?.fias || userLocation.value?.data?.city_kladr_id] || [];
      await locationStore.getExampleDeliveryTariff(userLocation.value);
      const allPvzPriceAndDate = {
        cdek: {
          cost: locationStore.deliveryDefaultTariffsByDeliveryCompany?.cdek?.tariff?.delivery_sum,
          date: $dayjs().add(locationStore.deliveryDefaultTariffsByDeliveryCompany?.cdek?.tariff?.period_max, "days")
        },
        yandex: {
          cost: locationStore.deliveryDefaultTariffsByDeliveryCompany?.yandex?.tariff?.delivery_sum,
          date: $dayjs().add(locationStore.deliveryDefaultTariffsByDeliveryCompany?.yandex?.tariff?.period_max, "days")
        }
      };
      const transformDate = (store, withTime) => {
        {
          return beautyDate(allPvzPriceAndDate?.[store.owner_code]?.date, true, $dayjs);
        }
      };
      pvzList.value = pvzListRes.map((store) => {
        store.delivery_time_dt = { date: transformDate(store) };
        return store;
      });
    }
    selectedCity.value = userLocation.value;
    pvzListForTable.value = pvzListRes.map((item) => {
      return {
        code: item.code,
        url: `/pvz/${item.owner_code}/${selectedCity.value?.city_kladr_id}${item.owner_code === "yandex" ? `-${selectedCity.value?.value}` : ""}/${item.code}/`,
        address: item.location.address,
        headerLogo: StoreTransformer.headerLogo(item),
        headerTitle: StoreTransformer.headerTitle(item),
        time: StoreTransformer.timeForTable(item)
      };
    });
  };
  const showMap = async () => {
    await getPvzList().then(() => {
      isMapOpen.value = true;
    });
  };
  const setViewPoint = (item) => {
    currentStoreId.value = item.id || item.code;
    currentViewPoint.value = item;
  };
  const availableProducts = computed(() => {
    const isCdekPickup = currentOrder.value.selectedPvz?.pvz.owner_code === "cdek";
    if (currentOrder.value.methodOfReceipt && [41, 42].includes(currentOrder.value.methodOfReceipt) && isCdekPickup) {
      return cartItems.value.filter((el) => el.available && !el.danger);
    } else {
      return cartItems.value.filter((el) => el.available);
    }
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
    let sum = products?.reduce((acc, item) => acc + item.price * item.quantity, 0);
    products.forEach((product) => {
      gifts.forEach((gift) => {
        if (gift.parentId === product.id && gift.quantity > giftsFree.value[product.id][gift.id]) {
          sum += (gift.quantity - giftsFree.value[product.id][gift.id]) * gift.price;
        }
      });
    });
    return sum;
  });
  const priceForBalloon = computed(() => {
    if (!isCdek.value) {
      return {
        main: "",
        boxberry: getSum.value >= deliveryByCitySettings.value.boxberry.min_order_price ? "" : deliveryByCitySettings.value.boxberry.sum + " ₽"
      };
    } else {
      const minPriceYandex = locationStore.deliveryDefaultTariffsByDeliveryCompany?.yandex?.tariff?.min_price_for_free_delivery;
      const priceYandex = locationStore.deliveryDefaultTariffsByDeliveryCompany?.yandex?.tariff?.delivery_sum;
      return {
        cdek: "",
        yandex: getSum.value >= minPriceYandex ? "" : priceYandex
      };
    }
  });
  const priceForFreeDelivery = computed(() => {
    const valForBoxberry = deliveryByCitySettings.value.boxberry.min_order_price - getSum.value;
    const minPriceYandex = locationStore.deliveryDefaultTariffsByDeliveryCompany?.yandex?.tariff?.min_price_for_free_delivery;
    return {
      main: {
        value: 0,
        show: true
      },
      boxberry: {
        value: valForBoxberry > 0 ? valForBoxberry : 0,
        show: true
      },
      yandex: {
        value: minPriceYandex - getSum.value > 0 ? minPriceYandex - getSum.value : 0,
        show: true
      },
      cdek: {
        value: 0,
        show: false
      }
    };
  });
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
      const cityCode = userLocation.value.city_kladr_id.slice(0, 2);
      return stores.value.map((el) => ({
        ...el,
        department: el.store?.department || null,
        delivery_time_dt: { date: "" }
      })).filter((store) => store.city.fias.slice(0, 2) === cityCode);
    } else if (mapFilters.value.freeDelivery.value) {
      return pvzList.value.filter((store) => store.owner_code === "yandex");
    } else {
      return pvzList.value;
    }
  });
  const filteredStoreGroups = computed(() => {
    const filteredGroups = {};
    Object.keys(storeGroups.value).forEach((key) => {
      const filtered = storeGroups.value[key].filter((store) => store.city.fias === userLocation.value.city_kladr_id);
      if (filtered.length) {
        filteredGroups[key] = filtered;
      }
    });
    return filteredGroups;
  });
  return {
    selectedCity,
    filteredStoreGroups,
    currentStoreId,
    currentCity,
    getStoresForMap,
    priceForBalloon,
    priceForFreeDelivery,
    filteredMapFilters,
    mapFilters,
    setViewPoint,
    pvzListForTable,
    showMap,
    isMapOpen,
    stores,
    userLocation,
    isCdek
  };
}
export {
  usePinia as a,
  useMap as u
};
