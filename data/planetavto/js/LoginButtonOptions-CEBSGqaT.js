const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./Sticker-Auwm8DQE.js","./entry-BT7JN4QJ.js","./entry.DbKq0CpN.css","./Sticker.C0YHR1Ex.css","./LoginButtonOptionItem-CCQw-nTa.js","./LoginButtonOptionItem.COqMbwrG.css"])))=>i.map(i=>d[i]);
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "ad788807-53b1-4941-b19c-6b68202285d7", e._sentryDebugIdIdentifier = "sentry-dbid-ad788807-53b1-4941-b19c-6b68202285d7");
  } catch (e2) {
  }
})();
import { _ as _sfc_main$1 } from "./LoginButtonOptionItem-CCQw-nTa.js";
import { ct as useState, dW as useIntervalFn, bi as onMounted, bV as onBeforeUnmount, bd as computed, cK as useUserStore, de as useFeedbackModalsStore, bP as useAuth, bt as defineAsyncComponent, bu as __vitePreload, a_ as _export_sfc, b8 as useNuxtApp, bq as useRouter, bf as useRoute, cM as useComparisonStore, cs as useComponentsStore, bS as useGarageStore, dd as useCookie, aY as useRuntimeConfig, b1 as openBlock, b2 as createElementBlock, b0 as unref, be as createBlock, b4 as createCommentVNode, bl as Fragment, bm as renderList, b3 as createBaseVNode, dy as useWindowSize, bj as navigateTo } from "./entry-BT7JN4QJ.js";
import { a as getNumEnding } from "./text-CsB_KjQS.js";
import "./Sticker-Auwm8DQE.js";
const useSmsTimer = () => {
  const userPhone = useState("sms-phone", () => "");
  const timer = useState("sms-timer", () => 0);
  const startedAt = useState("sms-started-at", () => null);
  const isFirstTimeSend = useState("sms-first", () => false);
  const { pause, resume } = useIntervalFn(() => {
    const now = Date.now();
    const elapsedTime = Math.floor((now - startedAt.value) / 1e3);
    const remainingTime = Math.max(0, 120 - elapsedTime);
    timer.value = remainingTime;
    if (remainingTime === 0) {
      pause();
    }
  }, 1e3, { immediate: false });
  const startTimer = (seconds = 120) => {
    if (timer.value === 0) {
      startedAt.value = Date.now();
      timer.value = seconds;
      isFirstTimeSend.value = true;
      resume();
    }
  };
  const stopTimer = () => {
    pause();
    startedAt.value = null;
    timer.value = 0;
    userPhone.value = "";
    isFirstTimeSend.value = false;
  };
  const setPhone = (newPhone) => {
    userPhone.value = newPhone;
  };
  onMounted(() => {
    if (startedAt.value) {
      resume();
    }
  });
  onBeforeUnmount(() => {
    pause();
  });
  const isWaiting = computed(() => timer.value > 0);
  const formattedTime = computed(() => {
    const mins = Math.floor(timer.value / 60);
    const secs = timer.value % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  });
  return {
    userPhone,
    timer,
    isWaiting,
    formattedTime,
    isFirstTimeSend,
    startTimer,
    stopTimer,
    setPhone
  };
};
const useLkTabs = () => {
  const userStore = useUserStore();
  const feedbackModalsStore = useFeedbackModalsStore();
  const { isAdmin } = useAuth();
  const Sticker = defineAsyncComponent(() => __vitePreload(() => import("./Sticker-Auwm8DQE.js"), true ? __vite__mapDeps([0,1,2,3]) : void 0, import.meta.url));
  const BonusSticker = defineAsyncComponent(() => __vitePreload(() => import("./LoginButtonOptionItem-CCQw-nTa.js").then((n) => n.B), true ? __vite__mapDeps([4,1,2,0,3,5]) : void 0, import.meta.url));
  const ordersList = computed(() => userStore.orders);
  const bonusInfo = computed(() => userStore.bonusInfo);
  const isFetchingBonusInfo = computed(() => userStore.isFetchingBonusInfo);
  const user = computed(() => userStore.user);
  const allAvailableMaxBonuses = computed(() => feedbackModalsStore.allAvailableMaxBonuses);
  const isEmployee = computed(() => userStore.isEmployee && !isAdmin.value);
  const tabs = computed(() => [
    {
      id: 1,
      name: "wishlist",
      label: "Избранные товары",
      icon: "favorite/wishlist",
      visibleTab: true,
      visibleContent: true,
      needAuth: false
    },
    {
      id: 3,
      name: "orders",
      label: "Заказы",
      icon: "shop/receipt-check",
      visibleTab: true,
      visibleContent: true,
      sticker: {
        type: Sticker,
        content: ordersList.value?.total && `Всего: ${ordersList.value.total}`,
        class: "body-badge-primary-md glory"
      },
      needAuth: true
    },
    {
      id: 4,
      name: "garage",
      label: "Гараж автомобилей",
      icon: "car/car",
      visibleTab: true,
      visibleContent: true,
      needAuth: false
    },
    {
      id: 5,
      name: "selections",
      label: "Заявки на подбор запчастей",
      icon: "doc/podbor",
      visibleTab: true,
      visibleContent: !!user.value.id,
      sticker: {
        type: Sticker,
        content: "",
        class: "body-badge-primary-md glory"
      },
      needAuth: true
    },
    {
      id: 6,
      name: "loyalty",
      label: "Бонусная карта",
      icon: "pay/bonus",
      visibleTab: true,
      visibleContent: true,
      sticker: !isEmployee.value && (user.value.id && !isFetchingBonusInfo.value && bonusInfo.value.bonuses !== void 0) ? {
        type: BonusSticker,
        content: `${bonusInfo.value.bonuses} бонус${getNumEnding(
          bonusInfo.value.bonuses
        )}`,
        class: "body-badge-primary-sm lemon",
        bgColor: "#f2b918",
        textColor: "#020811"
      } : {},
      needAuth: false
    },
    {
      id: 8,
      name: "reviews",
      label: "Отзывы",
      icon: "user/comment-stripes",
      visibleTab: true,
      visibleContent: !!user.value.id,
      sticker: allAvailableMaxBonuses.value ? {
        type: BonusSticker,
        content: "+ " + allAvailableMaxBonuses.value + " бонусов",
        reviewsBonuses: allAvailableMaxBonuses.value,
        bgColor: "#96c32d",
        textColor: "#000"
      } : {},
      needAuth: true
    },
    {
      id: 7,
      name: "profile",
      label: "Данные и настройки",
      icon: "user/profile",
      visibleTab: true,
      visibleContent: !!user.value.id,
      needAuth: true
    },
    {
      name: "logout",
      label: "Выйти",
      icon: "user/exit",
      visibleTab: !!user.value.id,
      visibleContent: false,
      needAuth: false
    }
  ]);
  const firstSection = computed(
    () => tabs.value.filter((tab) => ["wishlist", "orders", "garage", "selections"].includes(tab.name))
  );
  const secondSection = computed(
    () => tabs.value.filter((tab) => ["loyalty", "reviews", "profile"].includes(tab.name))
  );
  return { tabs, firstSection, secondSection };
};
const _hoisted_1 = { class: "w-100" };
const _sfc_main = {
  __name: "LkLoginButtonOptions",
  setup(__props) {
    const { $device, $getDomainRoute } = useNuxtApp();
    const router = useRouter();
    const route = useRoute();
    const { logout } = useAuth();
    const { stopTimer } = useSmsTimer();
    const { firstSection, secondSection } = useLkTabs();
    const { width } = useWindowSize();
    const userStore = useUserStore();
    const comparisonStore = useComparisonStore();
    const componentsStore = useComponentsStore();
    const garageStore = useGarageStore();
    const user = computed(() => userStore.user);
    const setVisible = (payload) => componentsStore.SET_VISIBLE(payload);
    const clearGarage = (payload) => garageStore.CLEAR_GARAGE(payload);
    const logoutBtn = {
      id: 8,
      name: "logout",
      label: "Выйти",
      path: "logout",
      icon: "user/exit"
    };
    const loginBtn = {
      id: 9,
      label: "Войти или зарегистрироваться",
      name: "login",
      path: "login",
      icon: "user/login"
    };
    const compareBtn = {
      id: 2,
      name: "compare",
      label: "Сравнение товаров",
      icon: "favorite/compare-outline"
    };
    const goTo = (url) => {
      const link = $getDomainRoute(url, false, false);
      if (link.internal) {
        navigateTo(link.route);
        return;
      }
      navigateTo(link.route, { external: true });
    };
    const onClick = (link) => {
      if (link.needAuth && !user.value.id) {
        login();
        return;
      }
      if ($device.isMobile) {
        setVisible({ componentName: "mobileNavPage", status: false });
      }
      goTo(`/account/${link.name}/`);
    };
    const onCompareBtnClick = () => goTo("/comparison/");
    const login = () => {
      setVisible({ componentName: "registrationAside", status: true });
    };
    const comparisonIdCookie = useCookie("comparisonId", { domain: useRuntimeConfig().public.cookiesDomainUrl });
    const onLogout = () => {
      comparisonStore.comparison = null;
      comparisonIdCookie.value = null;
      if (route.path.includes("/account")) router.push("/");
      logout();
      clearGarage();
      garageStore.selectedCar = null;
      stopTimer();
    };
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        unref(width) <= 1024 ? (openBlock(), createBlock(unref(_sfc_main$1), {
          key: 0,
          item: compareBtn,
          onClick: onCompareBtnClick
        })) : createCommentVNode("", true),
        (openBlock(true), createElementBlock(Fragment, null, renderList(unref(firstSection), (link) => {
          return openBlock(), createBlock(unref(_sfc_main$1), {
            key: link.name,
            item: link,
            onOnClick: onClick
          }, null, 8, ["item"]);
        }), 128)),
        _cache[0] || (_cache[0] = createBaseVNode("hr", { class: "hr mr20px ml20px" }, null, -1)),
        (openBlock(true), createElementBlock(Fragment, null, renderList(unref(secondSection), (link) => {
          return openBlock(), createBlock(unref(_sfc_main$1), {
            key: link.name,
            item: link,
            onOnClick: onClick
          }, null, 8, ["item"]);
        }), 128)),
        _cache[1] || (_cache[1] = createBaseVNode("hr", { class: "hr mr20px ml20px" }, null, -1)),
        unref(user).id ? (openBlock(), createBlock(unref(_sfc_main$1), {
          key: 1,
          item: logoutBtn,
          onClick: onLogout
        })) : (openBlock(), createBlock(unref(_sfc_main$1), {
          key: 2,
          item: loginBtn,
          onClick: login
        }))
      ]);
    };
  }
};
const LoginButtonOptions = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-a67e3198"]]);
export {
  LoginButtonOptions as default
};
