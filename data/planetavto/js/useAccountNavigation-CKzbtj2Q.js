!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "6e38c997-aad5-43a6-93bb-6d28c40ca4cb", e._sentryDebugIdIdentifier = "sentry-dbid-6e38c997-aad5-43a6-93bb-6d28c40ca4cb");
  } catch (e2) {
  }
})();
import { bP as useAuth, dx as useUser, bd as computed } from "./entry-BT7JN4QJ.js";
const useAccountNavigation = () => {
  const { logout } = useAuth();
  const { isGuest } = useUser();
  const menu = computed(() => [
    {
      title: "Данные и настройки",
      path: "/account/profile"
    },
    {
      title: "Избранное",
      path: "/account/wishlist"
    },
    {
      title: "Заказы",
      path: "/account/orders"
    },
    {
      title: "История покупок",
      path: "/account/purchased"
    },
    {
      title: "Гараж автомобилей",
      path: "/account/garage"
    },
    {
      title: "Заявки на подбор товаров",
      path: "/account/selections"
    },
    {
      title: "Бонусная карта",
      path: "/account/loyalty"
    },
    {
      title: "Отзывы",
      path: "/account/reviews"
    },
    {
      title: "Помощь",
      path: "/help"
    },
    {
      title: "Выйти",
      path: "",
      hidden: isGuest.value,
      onClick: logout
    }
  ]);
  return {
    isGuest,
    logout,
    menu
  };
};
export {
  useAccountNavigation as u
};
