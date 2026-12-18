!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "4b79da7c-7569-4b96-9c51-e8c31872b19b", e._sentryDebugIdIdentifier = "sentry-dbid-4b79da7c-7569-4b96-9c51-e8c31872b19b");
  } catch (e2) {
  }
})();
import { g as getDayEning } from "./text-CsB_KjQS.js";
const names = {
  yandex: "Яндекс маркет",
  cdek: "СДЭК",
  main: "Планета АВТО",
  boxberry: "Яндекс маркет"
};
const logoImgUrl = {
  yandex: "/images/map/icons/logo/yandex.svg",
  cdek: "/images/map/icons/logo/cdek.svg",
  main: "/images/map/icons/logo/planetavto.svg",
  boxberry: "/images/map/icons/logo/yandex.svg"
};
const balloons = {
  yandex: {
    default: "/images/map/icons/balloon/default_yandex.svg",
    active: "/images/map/icons/balloon/active_yandex.svg",
    selected: "/images/map/icons/balloon/selected_yandex.svg"
  },
  cdek: {
    default: "/images/map/icons/balloon/default_cdek.svg",
    active: "/images/map/icons/balloon/active_cdek.svg",
    selected: "/images/map/icons/balloon/selected_cdek.svg"
  },
  main: {
    default: "/images/map/icons/balloon/default_planet.svg",
    active: "/images/map/icons/balloon/active_planet.svg",
    selected: "/images/map/icons/balloon/selected_planet.svg"
  },
  new_main: {
    default: "/images/map/icons/balloon/new_default_planet.svg",
    active: "/images/map/icons/balloon/new_active_planet.svg",
    selected: "/images/map/icons/balloon/new_selected_planet.svg"
  },
  boxberry: {
    default: "/images/map/icons/balloon/default_yandex.svg",
    active: "/images/map/icons/balloon/active_yandex.svg",
    selected: "/images/map/icons/balloon/selected_yandex.svg"
  }
};
const OUR_PVZ_OWNERS = ["main", "boxberry"];
const isOurPvz = (ownerCode2) => {
  return OUR_PVZ_OWNERS.includes(ownerCode2);
};
const coords = (store) => {
  if (!store.owner_code.length) {
    return [];
  }
  if (!isOurPvz(store.owner_code)) {
    return [store.location.latitude, store.location.longitude];
  } else {
    const coords2 = JSON.parse(store.coordinates || store.department?.coordinates);
    return [coords2.geo_lat, coords2.geo_lon];
  }
};
const id = (store) => {
  if (!isOurPvz(store.owner_code)) {
    return store.code;
  } else {
    return store.id;
  }
};
const address = (store) => {
  if (!isOurPvz(store.owner_code)) {
    return store.location?.address || "";
  } else {
    return store.department?.address || store.address || "";
  }
};
const headerTitle = (store) => {
  return `Пункт выдачи ${names[store.owner_code]}`;
};
const headerLogo = (store) => {
  return logoImgUrl[store.owner_code];
};
const contentDate = (store) => {
  if (store.delivery_time_dt?.date) {
    return store.delivery_time_dt.date;
  } else {
    return "";
  }
};
const timeForTable = (pvz) => {
  const currentDay = (/* @__PURE__ */ new Date()).getDay();
  let dayWorkTime;
  if (currentDay === 0 && pvz.work_time_list[6]) {
    dayWorkTime = pvz.work_time_list[6].time;
  } else {
    if (!pvz.work_time_list[currentDay - 1]) {
      return "";
    }
    dayWorkTime = pvz.work_time_list[currentDay - 1].time;
  }
  const start = dayWorkTime.split("/")[0];
  const end = dayWorkTime.split("/")[1];
  return "с " + start + " до " + end;
};
const contentReserve = (store) => {
  if (store.department?.reserve_period) {
    return `Резерв ${store.department.reserve_period} ${getDayEning(store.department.reserve_period)}`;
  } else if (!isOurPvz(store.owner_code)) {
    return "Резерв 5 дней";
  } else {
    return "Резерв 3 дня";
  }
};
const contentPaymentOptions = (store) => {
  if (!isOurPvz(store.owner_code)) {
    if (store.owner_code === "yandex") {
      return store.payment_methods?.includes("card_on_receipt") ? "онлайн и при получении" : "онлайн на сайте";
    } else {
      return "онлайн " + (store.allowed_cod ? "и при получении" : "");
    }
  } else if (isOurPvz(store.owner_code) && store.department && store.type !== "service") {
    return "онлайн" + (store.department.has_payment_on_receipt ? " и при получении" : "");
  }
};
const contentPaymentOptionsInfo = (store) => {
  if (store.owner_code && store.owner_code === "cdek") {
    if (store.allowed_cod) {
      const res = [];
      if (store.have_cash) {
        res.push("наличными");
      }
      if (store.have_cashless) {
        res.push("картой");
      }
      if (store.have_fast_payment_system) {
        res.push("СБП");
      }
      return res.join(", ");
    } else {
      return "";
    }
  } else if (store.owner_code && store.owner_code === "yandex") {
    const res = [];
    store.payment_methods?.forEach((method) => {
      if (method === "card_on_receipt") {
        res.push("картой при получении");
      }
      if (method === "cash_on_receipt") {
        res.push("наличными");
      }
    });
    return res.join(", ");
  } else if (store.owner_code && isOurPvz(store.owner_code) && store.department) {
    const res = [];
    if (store.department.has_payment_on_receipt) {
      store.department.payment_methods.forEach((method) => {
        if (method === "card") {
          res.push("картой при получении");
        }
        if (method === "cash") {
          res.push("наличными");
        }
        if (method === "sbp") {
          res.push("СБП");
        }
      });
      return res.join(", ");
    } else {
      return "";
    }
  }
};
const balloon = (store) => {
  if (store.new && store.owner_code === "main") {
    return Object.assign({}, balloons.new_main);
  } else {
    return Object.assign({}, balloons[store.owner_code]);
  }
};
const isNew = (store) => {
  if (!isOurPvz(store.owner_code)) {
    return false;
  } else {
    return store.new;
  }
};
const ownerCode = (store) => {
  return store.owner_code;
};
const storeType = (store) => {
  return store.type;
};
const StoreTransformer = {
  coords,
  id,
  address,
  balloon,
  isNew,
  headerTitle,
  headerLogo,
  contentDate,
  contentReserve,
  contentPaymentOptions,
  contentPaymentOptionsInfo,
  ownerCode,
  timeForTable,
  storeType
};
export {
  StoreTransformer as S
};
