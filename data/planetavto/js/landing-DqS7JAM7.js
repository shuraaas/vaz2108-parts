!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "b510853e-677e-40dd-81fb-9f73cbb35e3e", e._sentryDebugIdIdentifier = "sentry-dbid-b510853e-677e-40dd-81fb-9f73cbb35e3e");
  } catch (e2) {
  }
})();
const APP_LANDING_ASSETS = {
  heroDesktop3x: "/images/app-landing/webp/hero-banner/AppHeroSection_D_x3.webp",
  heroMobile3x: "/images/app-landing/webp/hero-banner/AppHeroSection_M_x3.webp",
  arrowRight: "/images/app-landing/arrow-right.svg",
  faqExpand: "/images/app-landing/faq-expand.svg",
  faqCollapse: "/images/app-landing/faq-collapse.svg",
  storeApple: "/images/app-landing/store-apple.svg",
  storeGoogle: "/images/app-landing/store-google.svg",
  storeRustore: "/images/app-landing/store-rustore.svg",
  storeAppleLg: "/images/app-landing/store-apple-lg.svg",
  storeRustoreLg: "/images/app-landing/store-rustore-lg.svg"
};
const APP_STORE_UNIVERSAL_LINK = "https://qr.planetavto.ru/mzRsya3";
const APP_STORE_LINKS = [
  {
    id: "app-store",
    href: "https://apps.apple.com/kg/app/%D0%BF%D0%BB%D0%B0%D0%BD%D0%B5%D1%82%D0%B0-%D0%B0%D0%B2%D1%82%D0%BE-%D0%B7%D0%B0%D0%BF%D1%87%D0%B0%D1%81%D1%82%D0%B8-%D1%88%D0%B8%D0%BD%D1%8B/id6778712210?l=ru",
    prompt: "Загрузите в",
    name: "App Store",
    icon: APP_LANDING_ASSETS.storeApple,
    iconLg: APP_LANDING_ASSETS.storeAppleLg
  },
  {
    id: "google-play",
    href: "https://play.google.com/store/apps/details?id=ru.planet.avto",
    prompt: "Доступно на",
    name: "Google Play",
    icon: APP_LANDING_ASSETS.storeGoogle,
    iconLg: APP_LANDING_ASSETS.storeGoogle
  },
  {
    id: "rustore",
    href: "https://www.rustore.ru/catalog/app/ru.planet.avto",
    prompt: "Скачайте в",
    name: "RuStore",
    icon: APP_LANDING_ASSETS.storeRustore,
    iconLg: APP_LANDING_ASSETS.storeRustoreLg
  }
];
const getAppLandingBenefits = (bonusesForEmail) => [
  {
    title: "-10% НА ПЕРВЫЙ ЗАКАЗ",
    description: "Промокод МОБ10 действует на первую покупку в приложении от 3000 руб.",
    image: "/images/app-landing/webp/benefit-discount.webp"
  },
  {
    title: `${bonusesForEmail} БОНУСОВ`,
    description: "Однократно, после авторизации и добавления e-mail",
    image: "/images/app-landing/webp/benefit-bonus.webp"
  },
  {
    title: "НИЖЕ ЦЕНЫ",
    description: "Постоянно, на весь ассортимент относительно покупки на сайте",
    image: "/images/app-landing/webp/benefit-price.webp"
  }
];
const APP_LANDING_GARAGE_SCREENS = [
  "/images/app-landing/webp/garage-01.webp",
  "/images/app-landing/webp/garage-02.webp",
  "/images/app-landing/webp/garage-03.webp"
];
const APP_LANDING_CATALOG_SCREENS = [
  "/images/app-landing/webp/catalog-01.webp",
  "/images/app-landing/webp/catalog-02.webp"
];
const APP_LANDING_ORDERS_SCREENS = [
  "/images/app-landing/webp/orders-01.webp",
  "/images/app-landing/webp/orders-02.webp",
  "/images/app-landing/webp/orders-03.webp",
  "/images/app-landing/webp/orders-04.webp"
];
const APP_LANDING_STATS = [
  { value: "1 000 000+", label: "Товаров" },
  { value: "1 000+", label: "Брендов" },
  { value: "40+", label: "Магазинов и ПВЗ" },
  { value: "15+", label: "Городов" }
];
const APP_LANDING_LOYALTY = [
  {
    title: "Карта клиента в телефоне",
    description: "Баланс бонусов и штрихкод карты — на одном экране. Пластик носить не нужно",
    image: "/images/app-landing/webp/loyalty-card.webp"
  },
  {
    title: "Отзывы с фото и видео",
    description: "Смотрите, что пишут другие владельцы, и оставляйте свой отзыв прямо из истории заказов",
    image: "/images/app-landing/webp/loyalty-reviews.webp"
  },
  {
    title: "Чат с поддержкой",
    description: "Вопрос по подбору или заказу — в чате внутри приложения, без звонков и почты",
    image: "/images/app-landing/webp/loyalty-chat.webp"
  }
];
const getAppLandingSteps = (bonusesForEmail) => [
  {
    title: "1. Установите приложение",
    description: "Из App Store, Google Play, RuStore прямо сейчас или отсканируйте код выше"
  },
  {
    title: "2. Войдите по номеру телефона",
    description: `Бонусная карта и история заказов подтянутся автоматически. За указание e-mail после авторизации начислим ${bonusesForEmail} бонусов`
  },
  {
    title: "3. Добавьте авто и закажите",
    description: "Укажите машину в Гараже и оформите первый заказ с промокодом МОБ10"
  }
];
const APP_LANDING_FAQ = [
  {
    question: "Приложение Planetavto бесплатное?",
    answer: "Да. Установка и использование бесплатны. Никаких подписок и скрытых платежей — вы платите только за товары и услуги, которые заказываете."
  },
  {
    question: "Как установить, если нет Google Play?",
    answer: "Установите из RuStore по ссылкам выше."
  },
  {
    question: "Цены и наличие в приложении такие же, как на сайте?",
    answer: "Ассортимент и остатки общие. Цены в приложении ниже относительно сайта, плюс действуют промокоды и бонусы."
  },
  {
    question: "Какие условия акции МОБ10?",
    answer: 'Каждый покупатель, оформляющий свой первый заказ в приложении, может воспользоваться промокодом "МОБ10" и получить скидку 10%* на свой заказ. При заказе от 3000 до 10 000 рублей скидка составляет 10% от стоимости заказа. При заказе от 10 001 рубля, размер скидки фиксированный и составляет 1000 рублей.'
  }
];
const APP_LANDING_SUPPORT = [
  {
    title: "Экспресс-самовывоз",
    description: "Заказывайте онлайн и забирайте в 200+ пунктах выдачи по всей России. Готовность — от 30 минут. Без ожидания и комиссий за доставку."
  },
  {
    title: "Чат-поддержка 24/7",
    description: "Живые специалисты на связи ежедневно с 9:00 до 21:00, по единому номеру 8-800-5000-150, в Telegram и чате в приложении. Бесплатно по всей России."
  }
];
export {
  APP_STORE_UNIVERSAL_LINK as A,
  APP_LANDING_ASSETS as a,
  APP_STORE_LINKS as b,
  APP_LANDING_GARAGE_SCREENS as c,
  APP_LANDING_STATS as d,
  APP_LANDING_CATALOG_SCREENS as e,
  APP_LANDING_ORDERS_SCREENS as f,
  APP_LANDING_LOYALTY as g,
  APP_LANDING_FAQ as h,
  APP_LANDING_SUPPORT as i,
  getAppLandingBenefits as j,
  getAppLandingSteps as k
};
