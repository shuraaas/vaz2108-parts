!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "70087a5a-479f-467f-921b-cbc13c585283", e._sentryDebugIdIdentifier = "sentry-dbid-70087a5a-479f-467f-921b-cbc13c585283");
  } catch (e2) {
  }
})();
import { b8 as useNuxtApp, bp as ref, d5 as useErrorsAlertsStore } from "./entry-BT7JN4QJ.js";
const currentVin = ref(null);
function useLaximo() {
  const { $api } = useNuxtApp();
  const addAlert = (alert) => useErrorsAlertsStore().addAlert(alert);
  const carsWithVin = ref([]);
  const getCarWithVin = async (vin) => {
    if (!vin || typeof vin !== "string") {
      return [];
    }
    const carData = await $api.get(`/api/v1/laximo/get_car?vin=${vin.replaceAll(/\s/g, "")}`);
    if (window.ym) {
      window.ym(29743435, "reachGoal", "get_car_by_vin_on_catalog_page");
    }
    if (carData.vehicles) {
      carsWithVin.value = carData.vehicles;
    } else {
      carsWithVin.value = [];
    }
    if (carsWithVin.value.length === 0) {
      addAlert({
        text: "VIN не найден",
        type: 0
      });
      currentVin.value = vin;
    }
    return carsWithVin.value;
  };
  const getCarWithGosnumber = async (gosnumber) => {
    if (!gosnumber || typeof gosnumber !== "string") {
      return [];
    }
    const cars = await $api.get(`/api/v1/laximo/get_car?reg_number=${gosnumber.replaceAll(/\s/g, "")}`).then((r) => r.vehicles).catch(() => []);
    if (!cars || !cars.length) {
      addAlert({
        text: "Госномер не найден",
        type: 0
      });
    }
    return cars;
  };
  const onFindCar = async (event, type, [foundCb = () => {
  }, notFoundCb = () => {
  }]) => {
    const fn = type === "gosnumber" ? getCarWithGosnumber : getCarWithVin;
    const res = await fn(event);
    if (res[0]) {
      foundCb(res[0]);
    } else {
      notFoundCb("not found");
    }
  };
  return {
    getCarWithGosnumber,
    getCarWithVin,
    onFindCar,
    currentVin
  };
}
export {
  useLaximo as u
};
