const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./ViewHeaderCart-BGev95KP.js","./entry-BT7JN4QJ.js","./entry.DbKq0CpN.css","./ViewHeaderDropListInHeader-B3Dcq4W1.js","./index-BnYK4g_T.js","./ViewHeaderDropListInHeader.DEfu94wX.css","./UiLoader-DCAXISIo.js","./UiLoader.DMIGI05Y.css","./text-CsB_KjQS.js","./useGoogleAnalytics-BRZ8UdBL.js","./ViewHeaderCart.D2Hh-0YB.css","./ViewHeaderLk-BTxCaPcD.js","./ViewHeaderLk.DwPZx2kb.css","./ViewHeaderAddToCartAlert-D1hleSSr.js","./ViewHeaderAddToCartAlert.ny1F9Njd.css","./AsideComponent-B0VxsTBq.js","./_virtual_public-Ca3iWl4_.js","./_virtual_public-BajaPB4Q.js","./_virtual_public-CggNmTrd.js","./AsideComponent.DvmMG6Ad.css","./Popover-VcrBjwBc.js","./Popover.DH5yVS6_.css","./ViewHeaderNavigationMenuCategories-DwyujivH.js","./LinkWithDomain-DDmhNreD.js","./nuxt-link-CYdWmpzJ.js","./LinkWithDomain.DGwWsEjL.css","./Sticker-Auwm8DQE.js","./Sticker.C0YHR1Ex.css","./CatalogLinksMobile-BtZroFvy.js","./HorizontalScrollBlock-DEfmo-C6.js","./HorizontalScrollBlock.BVH2dhOU.css","./CatalogLinksMobile.BLuRvrzX.css","./CompanyNameInSearch-Bk-u0lAz.js","./CompanyNameInSearch.DgZwNiQ2.css","./BannerOrderSelectionParts-J9piAXU2.js","./BannerOrderSelectionParts.r0nJWYJs.css","./ViewHeaderNavigationMenuCategories.BtAv0sS0.css","./ViewHeaderSidebarsAndNotifications-fNwoPK7X.js","./ViewHeaderSidebarsAndNotifications.xS-XdPoY.css"])))=>i.map(i=>d[i]);
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "9f59544b-acdc-4a9f-a2b0-23adcc61173c", e._sentryDebugIdIdentifier = "sentry-dbid-9f59544b-acdc-4a9f-a2b0-23adcc61173c");
  } catch (e2) {
  }
})();
import { _ as __nuxt_component_2 } from "./nuxt-link-CYdWmpzJ.js";
import { a_ as _export_sfc, bi as onMounted, bf as useRoute, cz as useCartStore, cs as useComponentsStore, bZ as useTemplateRef, dU as useElementSize, bI as watch, b1 as openBlock, b2 as createElementBlock, b3 as createBaseVNode, bW as withModifiers, b0 as unref, b4 as createCommentVNode, b9 as createVNode, bn as withCtx, ba as IconBase, bB as normalizeClass, bb as toDisplayString, cu as ymGoal, bC as isRef, ci as __nuxt_component_0, bK as useEventBus, bd as computed, bp as ref, be as createBlock, bS as useGarageStore, bh as useInitStore, bl as Fragment, bm as renderList, bo as createTextVNode, bM as withDirectives, bN as vShow, bO as Transition, aY as useRuntimeConfig, b8 as useNuxtApp, bF as __nuxt_component_0$1, bL as normalizeStyle, bw as renderSlot, bj as navigateTo, dx as useUser, cK as useUserStore, cM as useComparisonStore, bV as onBeforeUnmount, d6 as getCarName, dy as useWindowSize, bt as defineAsyncComponent, bu as __vitePreload, bR as resolveDynamicComponent, d$ as useStorage, cY as useDebounceFn, cH as withKeys, bE as UiButton, br as useLocationStore, ct as useState, dV as resolveUrl, cj as nextTick, dZ as TransitionGroup, dW as useIntervalFn, d8 as requestIdleCallbackSafariAdapter } from "./entry-BT7JN4QJ.js";
import LoginButtonOptions from "./LoginButtonOptions-CEBSGqaT.js";
import { _ as _sfc_main$j } from "./LinkWithDomain-DDmhNreD.js";
import { u as useClientWidth } from "./clientWidth-BOiVn1iI.js";
import { A as AccountShimmer } from "./AccountShimmer-eXEyhLez.js";
import { v as vOnClickOutside } from "./index-BnYK4g_T.js";
import { u as useSearchStore } from "./search-TPEEzEBg.js";
import { u as useSearchResultPageStore } from "./search-result-page-C0SHzod9.js";
import { _ as _sfc_main$k } from "./HorizontalScrollBlock-DEfmo-C6.js";
import { _ as _imports_0 } from "./_virtual_public-DGZl7XQh.js";
import { b as beautyPrice } from "./text-CsB_KjQS.js";
import { u as useAnyQuery } from "./useAnyQuery-_QlrbvJq.js";
import { S as SelectCity } from "./SelectCity-B1RJQuso.js";
import { s as setInterval } from "./interval-CEYNywsx.js";
import { V as ViewAppSmartBanner } from "./ViewAppSmartBanner-Ck5Dtgn8.js";
const _hoisted_1$f = {
  key: 0,
  class: "nav-bar__show-products-block"
};
const _hoisted_2$b = {
  key: 0,
  class: "nav-bar__cart-counter body-badge-counter"
};
const _sfc_main$i = {
  __name: "ViewNavBar",
  props: {
    showFilterButton: { type: Boolean, default: false }
  },
  setup(__props) {
    const isMounted = ref(false);
    onMounted(() => {
      isMounted.value = true;
    });
    const bus = useEventBus("showProducts");
    const route = useRoute();
    const cartStore = useCartStore();
    const componentsStore = useComponentsStore();
    const showFilterBus = useEventBus("showFilterButton");
    const closeFilterBus = useEventBus("closeMobileFilters");
    const props = __props;
    const loginAside = ref(false);
    const cart = computed(() => cartStore.cart);
    const categoryPage = computed(() => componentsStore.components.mobileNavPage);
    const setVisible = (payload) => componentsStore.SET_VISIBLE(payload);
    const showMobilePage = (status) => {
      const params = {
        componentName: "mobileNavPage",
        status
      };
      setVisible(params);
    };
    const closeNavBar = () => {
      showMobilePage(false);
    };
    const onNavbarClick = () => {
      if (props.showFilterButton) {
        showFilterBus.emit("showFilterButton", false);
        closeFilterBus.emit("closeMobileFilters");
      }
    };
    const setNavbarHeight = (height) => {
      document.documentElement.style.setProperty("--bottom-navigation-height", `${height}px`);
    };
    const navBarRef = useTemplateRef("navBarRef");
    const { height: navBarHeight } = useElementSize(navBarRef);
    watch(navBarHeight, (height) => {
      setNavbarHeight(height);
    }, { immediate: true });
    return (_ctx, _cache) => {
      const _component_nuxt_link = __nuxt_component_2;
      const _component_UiModal = __nuxt_component_0;
      return openBlock(), createElementBlock("div", {
        ref_key: "navBarRef",
        ref: navBarRef,
        class: "nav-bar"
      }, [
        __props.showFilterButton ? (openBlock(), createElementBlock("div", _hoisted_1$f, [
          createBaseVNode("button", {
            class: "h3 nav-bar__show-products-block-button",
            onClick: _cache[0] || (_cache[0] = withModifiers(($event) => unref(bus).emit("showProducts"), ["prevent"]))
          }, " Показать товары ")
        ])) : createCommentVNode("", true),
        createBaseVNode("nav", {
          class: "nav-bar__menu",
          onClick: onNavbarClick
        }, [
          createVNode(_component_nuxt_link, {
            to: { name: "index" },
            class: normalizeClass(["nav-bar__link", { "is-active": unref(route).name === "index" && !unref(categoryPage).visible }]),
            onClick: closeNavBar
          }, {
            default: withCtx(() => [
              createVNode(IconBase, {
                class: "nav-bar__link-icon",
                name: "navbar/main"
              }),
              _cache[6] || (_cache[6] = createBaseVNode("span", { class: "nav-bar__link-text body-header-bot-panel-primary" }, "Главная", -1))
            ]),
            _: 1
          }, 8, ["class"]),
          createBaseVNode("span", {
            class: normalizeClass(["nav-bar__link", { "is-active": unref(categoryPage).visible }]),
            onClick: _cache[1] || (_cache[1] = withModifiers(($event) => showMobilePage(!unref(categoryPage).visible), ["prevent"]))
          }, [
            createVNode(IconBase, {
              class: "nav-bar__link-icon",
              name: "navbar/catalog"
            }),
            _cache[7] || (_cache[7] = createBaseVNode("span", { class: "nav-bar__link-text body-header-bot-panel-primary" }, "Каталог", -1))
          ], 2),
          createVNode(_component_nuxt_link, {
            to: { name: "cart" },
            class: normalizeClass(["nav-bar__link", { "is-active": unref(route).name === "cart" }]),
            onClick: closeNavBar
          }, {
            default: withCtx(() => [
              createVNode(IconBase, {
                class: "nav-bar__link-icon",
                name: "navbar/basket"
              }),
              _cache[8] || (_cache[8] = createBaseVNode("span", { class: "nav-bar__link-text body-header-bot-panel-primary" }, "Корзина", -1)),
              unref(isMounted) && unref(cart).length ? (openBlock(), createElementBlock("span", _hoisted_2$b, toDisplayString(unref(cart).length), 1)) : createCommentVNode("", true)
            ]),
            _: 1
          }, 8, ["class"]),
          createVNode(_component_nuxt_link, {
            to: { name: "store-and-services" },
            class: normalizeClass(["nav-bar__link", { "is-active": unref(route).name === "store-and-services" }]),
            onClick: _cache[2] || (_cache[2] = ($event) => {
              unref(ymGoal)("click address");
            })
          }, {
            default: withCtx(() => [
              createVNode(IconBase, {
                class: "nav-bar__link-icon",
                name: "navbar/map"
              }),
              _cache[9] || (_cache[9] = createBaseVNode("span", { class: "nav-bar__link-text body-header-bot-panel-primary" }, "Адреса", -1))
            ]),
            _: 1
          }, 8, ["class"]),
          createBaseVNode("button", {
            class: normalizeClass(["nav-bar__link", { "is-active": unref(route).name?.includes("account") }]),
            onClick: _cache[3] || (_cache[3] = withModifiers(($event) => loginAside.value = !unref(loginAside), ["prevent"]))
          }, [
            createVNode(IconBase, {
              class: "nav-bar__link-icon",
              name: "navbar/cabinet"
            }),
            _cache[10] || (_cache[10] = createBaseVNode("span", { class: "nav-bar__link-text body-header-bot-panel-primary" }, "Кабинет", -1))
          ], 2)
        ]),
        createVNode(_component_UiModal, {
          modelValue: unref(loginAside),
          "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => isRef(loginAside) ? loginAside.value = $event : null),
          type: "bottom"
        }, {
          default: withCtx(() => [
            createVNode(LoginButtonOptions, {
              onClick: _cache[4] || (_cache[4] = ($event) => loginAside.value = false)
            })
          ]),
          _: 1
        }, 8, ["modelValue"])
      ], 512);
    };
  }
};
const NavBar = /* @__PURE__ */ _export_sfc(_sfc_main$i, [["__scopeId", "data-v-cbedf042"]]);
const _sfc_main$h = {};
function _sfc_render(_ctx, _cache) {
  const _component_nuxt_link = __nuxt_component_2;
  return openBlock(), createBlock(_component_nuxt_link, {
    to: "/black-friday/",
    "data-test-id": "black-friday-nav-sticker",
    class: "black-friday-nav-sticker body-buttons-secondary-md"
  }, {
    default: withCtx(() => [..._cache[0] || (_cache[0] = [
      createBaseVNode("div", { class: "black-friday-nav-sticker__icon" }, [
        createBaseVNode("svg", {
          xmlns: "http://www.w3.org/2000/svg",
          width: "22",
          height: "22",
          viewBox: "0 0 22 22",
          fill: "none"
        }, [
          createBaseVNode("path", {
            "fill-rule": "evenodd",
            "clip-rule": "evenodd",
            d: "M17.6 6.0307H15.8015C15.8923 5.77645 15.95 5.49759 15.95 5.21053C15.95 3.84904 14.8445 2.75 13.475 2.75C12.6088 2.75 11.858 3.19289 11.4125 3.85724L11 4.40675L10.5875 3.84904C10.142 3.19289 9.39125 2.75 8.525 2.75C7.1555 2.75 6.05 3.84904 6.05 5.21053C6.05 5.49759 6.10775 5.77645 6.1985 6.0307H4.4C3.48425 6.0307 2.75825 6.76066 2.75825 7.67105L2.75 12.5921H3.575V16.693C3.575 17.6034 4.30925 18.3333 5.225 18.3333H16.775C17.6908 18.3333 18.425 17.6034 18.425 16.693V12.5921H19.25V7.67105C19.25 6.76066 18.5158 6.0307 17.6 6.0307ZM13.475 4.39035C13.9287 4.39035 14.3 4.75943 14.3 5.21053C14.3 5.66162 13.9287 6.0307 13.475 6.0307C13.0213 6.0307 12.65 5.66162 12.65 5.21053C12.65 4.75943 13.0213 4.39035 13.475 4.39035ZM9.35 5.21053C9.35 4.75943 8.97875 4.39035 8.525 4.39035C8.07125 4.39035 7.7 4.75943 7.7 5.21053C7.7 5.66162 8.07125 6.0307 8.525 6.0307C8.97875 6.0307 9.35 5.66162 9.35 5.21053ZM5.225 16.693V12.5921H16.775V16.693H5.225ZM4.4 11.1568H17.6V7.67105H13.409L15.125 9.99215L13.7885 10.9518L11 7.17895L8.2115 10.9518L6.875 9.99215L8.591 7.67105H4.4V11.1568Z",
            fill: "white"
          })
        ])
      ], -1),
      createBaseVNode("div", { class: "black-friday-nav-sticker__text" }, " Чёрная пятница ", -1)
    ])]),
    _: 1
  });
}
const BlackFridayNavSticker = /* @__PURE__ */ Object.assign(_export_sfc(_sfc_main$h, [["render", _sfc_render], ["__scopeId", "data-v-169f6d5e"]]), { __name: "CommonBlackFridayNavSticker" });
const catalogLinks = [
  {
    id: 2,
    title: "Всё для ТО",
    url: "/catalog-to/",
    testId: "catalog-to"
  },
  {
    id: 3,
    title: "Шины",
    url: "/catalog/lyegkovyye-shiny/",
    testId: "lyegkovyye-shiny"
  },
  {
    id: 4,
    title: "Диски",
    url: "/catalog/diski/",
    testId: "diski"
  },
  {
    id: 5,
    title: "Аккумуляторы",
    url: "/catalog/akkumulyatornyye-bataryei/",
    testId: "akkumulyatornyye-bataryei"
  },
  {
    id: 6,
    title: "Щётки стеклоочистителей",
    url: "/catalog/shchytki-ctyekloochistityelya/",
    testId: "shchytki-ctyekloochistityelya"
  }
];
const lastCatalogLinks = [
  {
    id: 4,
    icon: "",
    title: "Масла и жидкости",
    url: "/catalog/masla-i-tyekhnichyeskiye-zhidkosti/",
    testId: "masla-i-tyekhnichyeskiye-zhidkosti",
    subLinks: [
      {
        id: 1,
        title: "Моторные масла",
        url: "/catalog/motornyye-masla/",
        testId: "motornyye-masla"
      },
      {
        id: 2,
        title: "Антифриз",
        url: "/catalog/antifriz-i-tosol/",
        testId: "antifriz-i-tosol"
      },
      {
        id: 3,
        title: "Трансмиссионное масло",
        url: "/catalog/maslo-transmissionnoye/",
        testId: "maslo-transmissionnoye"
      },
      {
        id: 4,
        title: "Тормозная жидкость",
        url: "/catalog/tormoznaya-zhidkost/",
        testId: "tormoznaya-zhidkost"
      },
      {
        id: 5,
        title: "Дистиллированная вода",
        url: "/catalog/elyektrolit-i-voda-distillirovannaya/",
        testId: "elyektrolit-i-voda-distillirovannaya"
      }
    ]
  },
  {
    id: 6,
    icon: "",
    title: "Аккумуляторы",
    url: "/catalog/akkumulyatornyye-bataryei/",
    testId: "akkumulyatornyye-bataryei",
    subLinks: [
      {
        id: 1,
        title: "Легковые аккумуляторы",
        url: "/catalog/akb-dlya-lyegkovykh-avto/",
        testId: "akb-dlya-lyegkovykh-avto"
      },
      {
        id: 2,
        title: "Грузовые аккумуляторы",
        url: "/catalog/akb-dlya-gruzovykh-avto/",
        testId: "akb-dlya-gruzovykh-avto"
      },
      {
        id: 3,
        title: "Мотоаккумуляторы",
        url: "/catalog/akb-dlya-mototyekhniki/",
        testId: "akb-dlya-mototyekhniki"
      },
      {
        id: 4,
        title: "Провода прикуривания",
        url: "/catalog/provoda-prikurivaniya/",
        testId: "provoda-prikurivaniya"
      }
    ]
  },
  {
    id: 7,
    icon: "",
    title: "Запчасти",
    url: "/catalog/avtozapchasti/",
    testId: "avtozapchasti"
  }
];
const additionalLinks = [
  {
    id: 9,
    icon: "header/expert",
    title: "Подбор экспертом",
    testId: "podbor-ekspertom",
    type: "btn"
  },
  {
    id: 10,
    icon: "header/sales",
    title: "Акции",
    url: "/sales/",
    testId: "sales"
  },
  {
    id: 11,
    icon: "header/mag",
    title: "Журнал",
    url: "/mag/",
    testId: "mag"
  }
];
const _hoisted_1$e = { class: "header-bottom-bar" };
const _hoisted_2$a = { class: "header-bottom-bar__items" };
const _hoisted_3$6 = ["data-test-id"];
const _hoisted_4$3 = { class: "header-bottom-bar__link title-h3-cardname-primary" };
const _hoisted_5$3 = ["onMouseover"];
const _hoisted_6$3 = { class: "header-bottom-bar__sub-link-link" };
const _hoisted_7$3 = { class: "header-bottom-bar__items" };
const _hoisted_8$3 = ["data-test-id"];
const _hoisted_9$2 = { class: "header-bottom-bar__link title-h3-cardname-primary" };
const _hoisted_10$1 = ["onMouseover"];
const _sfc_main$g = {
  __name: "ViewHeaderBottomBar",
  setup(__props) {
    const showDropList = ref(false);
    const activeCategoryId = ref(null);
    const garageStore = useGarageStore();
    const selectedCar = computed(() => garageStore.selectedCar);
    const blackFridayEnabled = computed(() => Boolean(useRuntimeConfig().public.blackFridayId));
    const setVisibleComponent = (payload) => useComponentsStore().setVisibleComponent(payload);
    const partsFormParams = {
      componentName: "feedBackAside",
      selectedForm: 1,
      status: true,
      actions: [1]
    };
    const getOriginalCatalogLink = computed(() => {
      const isAkatCar = selectedCar.value?.mark?.catalog_type === "acat_by_auto" && selectedCar.value?.automodel?.acat_id && selectedCar.value?.automodel?.acat_model_id;
      if (selectedCar.value?.mark?.catalog_type === "laximo" && selectedCar.value?.vin) {
        return "/catalog-original/";
      } else if (isAkatCar) {
        return "/catalog-native/";
      }
      return "/catalog/avtozapchasti/";
    });
    const initStore = useInitStore();
    const host = initStore.host;
    const isSubdomain = computed(() => host.includes("dev.pl") || host.includes("test2.pl") ? false : host.split(".").length > 2);
    const isAllowedSubdomain = computed(() => host.includes("chelyabinsk.pl") || host.includes("ufa.pl") || host.includes("perm.pl"));
    const isFacetPage = computed(() => isSubdomain.value && !isAllowedSubdomain.value);
    const categories = computed(() => {
      return [
        {
          id: 1,
          icon: "",
          title: "Каталоги",
          url: "/catalog/",
          testId: "main-catalog",
          subLinks: [
            {
              id: 1,
              title: "Оригинальный каталог",
              url: getOriginalCatalogLink.value
            },
            ...catalogLinks
          ]
        },
        {
          id: 2,
          icon: "",
          title: "Шины",
          url: "/catalog/lyegkovyye-shiny/",
          testId: "lyegkovyye-shiny",
          subLinks: [
            {
              id: 1,
              title: "Зимние шины",
              testId: "zimnyie-shiny",
              url: isFacetPage.value ? "/catalog/lyegkovyye-shiny/?param=properties-36-0_zima" : "/catalog/lyegkovyye-shiny/syezon_zima/"
            },
            {
              id: 2,
              title: "Летние шины",
              testId: "letnie-shiny",
              url: isFacetPage.value ? "/catalog/lyegkovyye-shiny/?param=properties-36-0_lyeto" : "/catalog/lyegkovyye-shiny/syezon_lyeto/"
            }
          ]
        },
        {
          id: 3,
          icon: "",
          title: "Диски",
          url: "/catalog/diski/",
          testId: "diski",
          subLinks: [
            {
              id: 1,
              title: "Литые диски",
              testId: "litoy-diski",
              url: isFacetPage.value ? "/catalog/diski/?param=properties-47-0_litoy" : "/catalog/diski/tip-diska_litoy/"
            },
            {
              id: 2,
              title: "Штампованные диски",
              testId: "shtampovannyy-diski",
              url: isFacetPage.value ? "/catalog/diski/?param=properties-47-0_shtampovannyy" : "/catalog/diski/tip-diska_shtampovannyy/"
            },
            {
              id: 3,
              title: "Кованые диски",
              testId: "kovanyy-diski",
              url: isFacetPage.value ? "/catalog/diski/?param=properties-47-0_kovanyy" : "/catalog/diski/tip-diska_kovanyy/"
            }
          ]
        },
        ...lastCatalogLinks
      ];
    });
    const onMouseOver = (id) => {
      activeCategoryId.value = id;
      showDropList.value = true;
    };
    const onMouseLeave = () => {
      activeCategoryId.value = null;
      showDropList.value = false;
    };
    return (_ctx, _cache) => {
      const _component_NuxtLink = __nuxt_component_2;
      return openBlock(), createElementBlock("div", _hoisted_1$e, [
        createBaseVNode("div", _hoisted_2$a, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(unref(categories), (category) => {
            return openBlock(), createElementBlock(Fragment, {
              key: category.id
            }, [
              category.type && category.type === "btn" ? (openBlock(), createElementBlock("button", {
                key: 0,
                class: normalizeClass(["header-bottom-bar__item", { "is-button": category.type && category.type === "btn" }]),
                "data-test-id": `header-bottom-bar-item-${category.testId}`,
                type: "button",
                onClick: _cache[0] || (_cache[0] = ($event) => {
                  setVisibleComponent(partsFormParams);
                })
              }, [
                createBaseVNode("span", _hoisted_4$3, [
                  category.icon ? (openBlock(), createBlock(IconBase, {
                    key: 0,
                    name: category.icon,
                    width: 16,
                    height: 16
                  }, null, 8, ["name"])) : createCommentVNode("", true),
                  createTextVNode(" " + toDisplayString(category.title), 1)
                ])
              ], 10, _hoisted_3$6)) : (openBlock(), createElementBlock("div", {
                key: 1,
                onMouseover: ($event) => onMouseOver(category.id),
                onMouseleave: onMouseLeave
              }, [
                !category.url.includes("http") ? (openBlock(), createBlock(_component_NuxtLink, {
                  key: 0,
                  class: normalizeClass(["header-bottom-bar__item", { "is-button": category.type && category.type === "btn" }]),
                  "data-test-id": `header-bottom-bar-item-${category.testId}`,
                  draggable: "false",
                  to: category.url,
                  disableStyles: true,
                  prefetch: false
                }, {
                  default: withCtx(() => [
                    createBaseVNode("div", {
                      class: normalizeClass(["header-bottom-bar__link title-h3-cardname-primary", [category.class]])
                    }, [
                      category.icon ? (openBlock(), createBlock(IconBase, {
                        key: 0,
                        name: category.icon,
                        width: 16,
                        height: 16
                      }, null, 8, ["name"])) : createCommentVNode("", true),
                      createTextVNode(" " + toDisplayString(category.title), 1)
                    ], 2)
                  ]),
                  _: 2
                }, 1032, ["data-test-id", "class", "to"])) : (openBlock(), createBlock(_component_NuxtLink, {
                  key: 1,
                  class: normalizeClass(["header-bottom-bar__item", { "is-button": category.type && category.type === "btn" }]),
                  "data-test-id": `header-bottom-bar-item-${category.testId}`,
                  draggable: "false",
                  to: category.url,
                  target: "_blank",
                  disableStyles: true,
                  prefetch: false
                }, {
                  default: withCtx(() => [
                    createBaseVNode("div", {
                      class: normalizeClass(["header-bottom-bar__link title-h3-cardname-primary", [category.class]])
                    }, [
                      category.icon ? (openBlock(), createBlock(IconBase, {
                        key: 0,
                        name: category.icon,
                        width: 16,
                        height: 16
                      }, null, 8, ["name"])) : createCommentVNode("", true),
                      createTextVNode(" " + toDisplayString(category.title), 1)
                    ], 2)
                  ]),
                  _: 2
                }, 1032, ["data-test-id", "class", "to"])),
                createVNode(Transition, { name: "fade" }, {
                  default: withCtx(() => [
                    category.subLinks ? withDirectives((openBlock(), createElementBlock("ul", {
                      key: 0,
                      class: "header-bottom-bar__sub-link-list",
                      onMouseleave: onMouseLeave
                    }, [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(category.subLinks, (subLink) => {
                        return openBlock(), createElementBlock("li", {
                          key: subLink.id,
                          class: "header-bottom-bar__sub-link-item"
                        }, [
                          createVNode(_component_NuxtLink, {
                            prefetch: false,
                            to: subLink.url,
                            "data-test-id": `header-bottom-bar-item-${subLink.testId}`
                          }, {
                            default: withCtx(() => [
                              createBaseVNode("span", _hoisted_6$3, toDisplayString(subLink.title), 1)
                            ]),
                            _: 2
                          }, 1032, ["to", "data-test-id"])
                        ]);
                      }), 128))
                    ], 544)), [
                      [vShow, unref(showDropList) && category.subLinks.length && unref(activeCategoryId) === category.id]
                    ]) : createCommentVNode("", true)
                  ]),
                  _: 2
                }, 1024)
              ], 40, _hoisted_5$3))
            ], 64);
          }), 128))
        ]),
        createBaseVNode("div", _hoisted_7$3, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(unref(additionalLinks), (category) => {
            return openBlock(), createElementBlock(Fragment, {
              key: category.id
            }, [
              category.type && category.type === "btn" ? (openBlock(), createElementBlock("button", {
                key: 0,
                class: "header-bottom-bar__item is-button",
                "data-test-id": `header-bottom-bar-item-${category.testId}`,
                type: "button",
                onClick: _cache[1] || (_cache[1] = ($event) => {
                  setVisibleComponent(partsFormParams);
                })
              }, [
                createBaseVNode("span", _hoisted_9$2, [
                  category.icon ? (openBlock(), createBlock(IconBase, {
                    key: 0,
                    name: category.icon,
                    width: 16,
                    height: 16
                  }, null, 8, ["name"])) : createCommentVNode("", true),
                  createTextVNode(" " + toDisplayString(category.title), 1)
                ])
              ], 8, _hoisted_8$3)) : (openBlock(), createElementBlock("div", {
                key: 1,
                onMouseover: ($event) => onMouseOver(category.id),
                onMouseleave: onMouseLeave
              }, [
                !category.url.includes("http") ? (openBlock(), createBlock(_sfc_main$j, {
                  key: 0,
                  class: "header-bottom-bar__item is-button",
                  "data-test-id": `header-bottom-bar-item-${category.testId}`,
                  draggable: "false",
                  url: category.url,
                  disableStyles: true,
                  prefetch: false
                }, {
                  default: withCtx(() => [
                    createBaseVNode("span", {
                      class: normalizeClass(["header-bottom-bar__link title-h3-cardname-primary", [category.class]])
                    }, [
                      category.icon ? (openBlock(), createBlock(IconBase, {
                        key: 0,
                        name: category.icon,
                        width: 16,
                        height: 16
                      }, null, 8, ["name"])) : createCommentVNode("", true),
                      createTextVNode(" " + toDisplayString(category.title), 1)
                    ], 2)
                  ]),
                  _: 2
                }, 1032, ["data-test-id", "url"])) : (openBlock(), createBlock(_component_NuxtLink, {
                  key: 1,
                  class: "header-bottom-bar__item is-button",
                  "data-test-id": `header-bottom-bar-item-${category.testId}`,
                  draggable: "false",
                  to: category.url,
                  target: "_blank",
                  disableStyles: true,
                  prefetch: false,
                  onMouseover: ($event) => onMouseOver(category.id),
                  onMouseleave: onMouseLeave
                }, {
                  default: withCtx(() => [
                    createBaseVNode("div", {
                      class: normalizeClass(["header-bottom-bar__link title-h3-cardname-primary", [category.class]])
                    }, [
                      category.icon ? (openBlock(), createBlock(IconBase, {
                        key: 0,
                        name: "site-nav/" + category.icon,
                        width: 16,
                        height: 16
                      }, null, 8, ["name"])) : createCommentVNode("", true),
                      createTextVNode(" " + toDisplayString(category.title), 1)
                    ], 2)
                  ]),
                  _: 2
                }, 1032, ["data-test-id", "to", "onMouseover"]))
              ], 40, _hoisted_10$1))
            ], 64);
          }), 128)),
          unref(blackFridayEnabled) ? (openBlock(), createBlock(BlackFridayNavSticker, {
            key: 0,
            class: "header-bottom-bar__btn"
          })) : createCommentVNode("", true)
        ])
      ]);
    };
  }
};
const HeaderBottomBar = /* @__PURE__ */ _export_sfc(_sfc_main$g, [["__scopeId", "data-v-5a8d1384"]]);
const _hoisted_1$d = ["data-test-id"];
const _hoisted_2$9 = {
  key: 0,
  class: "header-menu-btn-count body-badge-counter"
};
const _hoisted_3$5 = { class: "header-menu-btn-title body-badge-primary-sm" };
const _sfc_main$f = {
  __name: "ViewHeaderMenuBtn",
  props: {
    active: {
      type: Boolean,
      default: false
    },
    title: {
      type: String,
      default: ""
    },
    url: {
      type: String,
      default: ""
    },
    icon: {
      type: String,
      default: ""
    },
    rightContent: {
      type: Boolean,
      default: false
    },
    rightOffset: {
      type: String,
      default: "0px"
    },
    count: {
      type: Number,
      default: 0
    },
    width: {
      type: Number,
      default: 0
    },
    testId: {
      type: String,
      default: ""
    }
  },
  emits: ["linkClick", "mouseover", "mouseleave"],
  setup(__props, { emit: __emit }) {
    const emit = __emit;
    const props = __props;
    const { $getDomainRoute } = useNuxtApp();
    const onClick = () => {
      if (!props.url) {
        emit("linkClick");
        return;
      }
      const path = props.url.endsWith("/") ? props.url : `${props.url}/`;
      const link = $getDomainRoute(path, false, false);
      if (link.internal) {
        navigateTo(link.route);
        return;
      }
      navigateTo(link.route, { external: true });
    };
    return (_ctx, _cache) => {
      const _component_client_only = __nuxt_component_0$1;
      return openBlock(), createElementBlock("div", {
        class: normalizeClass(["header-menu-btn", { "header-menu-btn--active": props.active }]),
        style: normalizeStyle({ width: `${props.width}px` }),
        "data-test-id": props.testId,
        onMouseover: _cache[0] || (_cache[0] = ($event) => emit("mouseover")),
        onMouseleave: _cache[1] || (_cache[1] = ($event) => emit("mouseleave"))
      }, [
        createVNode(IconBase, {
          width: 24,
          height: 24,
          name: props.icon
        }, null, 8, ["name"]),
        createVNode(_component_client_only, null, {
          default: withCtx(() => [
            props.count > 0 ? (openBlock(), createElementBlock("div", _hoisted_2$9, toDisplayString(props.count), 1)) : createCommentVNode("", true)
          ]),
          _: 1
        }),
        createBaseVNode("div", _hoisted_3$5, toDisplayString(props.title), 1),
        createBaseVNode("div", {
          class: "header-menu-btn-link",
          onClick
        }),
        createVNode(_component_client_only, null, {
          default: withCtx(() => [
            _ctx.$slots.default ? (openBlock(), createElementBlock("div", {
              key: 0,
              class: normalizeClass(["header-menu-btn-content", { "header-menu-btn-content--right": props.rightContent }]),
              style: normalizeStyle({ "--rightOffset": props.rightOffset })
            }, [
              renderSlot(_ctx.$slots, "default", {}, void 0, true)
            ], 6)) : createCommentVNode("", true)
          ]),
          _: 3
        }),
        createVNode(_component_client_only, null, {
          default: withCtx(() => [
            _ctx.$slots.alerts ? renderSlot(_ctx.$slots, "alerts", {}, void 0, true, 0) : createCommentVNode("", true)
          ]),
          _: 3
        })
      ], 46, _hoisted_1$d);
    };
  }
};
const ViewHeaderMenuBtn = /* @__PURE__ */ _export_sfc(_sfc_main$f, [["__scopeId", "data-v-39208b56"]]);
const _hoisted_1$c = { class: "header-menu" };
const _sfc_main$e = {
  __name: "ViewHeaderMenu",
  setup(__props) {
    const ViewHeaderCart = defineAsyncComponent(() => __vitePreload(() => import("./ViewHeaderCart-BGev95KP.js"), true ? __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10]) : void 0, import.meta.url));
    const ViewHeaderLk = defineAsyncComponent(() => __vitePreload(() => import("./ViewHeaderLk-BTxCaPcD.js"), true ? __vite__mapDeps([11,1,2,12]) : void 0, import.meta.url));
    const ViewHeaderAddToCartAlert = defineAsyncComponent(() => __vitePreload(() => import("./ViewHeaderAddToCartAlert-D1hleSSr.js"), true ? __vite__mapDeps([13,1,2,14]) : void 0, import.meta.url));
    const isLoaded = ref(false);
    const onBtnHover = ref(false);
    const onCartHover = ref(false);
    const route = useRoute();
    const { user } = useUser();
    const garageStore = useGarageStore();
    const selectedCar = computed(() => garageStore.selectedCar);
    const bus = useEventBus("addProductToCart");
    const { $device } = useNuxtApp();
    const { width } = useWindowSize();
    const cartStore = useCartStore();
    const userStore = useUserStore();
    const componentsStore = useComponentsStore();
    const comparisonStore = useComparisonStore();
    const cartItems = computed(() => cartStore.cart);
    const wishlistItems = computed(() => userStore.wishlist);
    const comparisonCount = computed(() => comparisonStore.comparisonCount);
    const setVisible = (data) => {
      componentsStore.SET_VISIBLE(data);
    };
    const showAddToCartAlert = ref(false);
    const addToCartAlerts = ref([]);
    const timer = ref(null);
    const addProductHandler = (product) => {
      if (showAddToCartAlert.value) {
        addToCartAlerts.value.push({
          img: product.images?.[0]?.icon_64 ? useRuntimeConfig().public.imgUrl + "/" + product.images?.[0]?.icon_64 : "/images/goods/default.svg",
          name: product.name
        });
      } else {
        requestAnimationFrame(() => {
          showAddToCartAlert.value = true;
          addToCartAlerts.value.push({
            img: product.images?.[0]?.icon_64 ? useRuntimeConfig().public.imgUrl + "/" + product.images?.[0]?.icon_64 : "/images/goods/default.svg",
            name: product.name
          });
        });
      }
      if (timer.value) {
        clearTimeout(timer.value);
        timer.value = null;
      }
      timer.value = setTimeout(() => {
        showAddToCartAlert.value = false;
        addToCartAlerts.value = [];
        clearTimeout(timer.value);
        timer.value = null;
      }, 2e3);
    };
    const routePath = computed(() => route.fullPath);
    const userTitle = computed(() => {
      if (!isLoaded.value) return "Войти";
      return user.value?.name || user.value?.phone || "Войти";
    });
    const userUrl = computed(() => {
      if (!isLoaded.value) return null;
      return user.value.id ? "/account/profile" : null;
    });
    onMounted(() => {
      isLoaded.value = true;
      if (!$device.isMobile) {
        bus.on(addProductHandler);
      }
    });
    onBeforeUnmount(() => {
      bus.off(addProductHandler);
      if (timer.value) {
        clearTimeout(timer.value);
        timer.value = null;
      }
    });
    return (_ctx, _cache) => {
      const _component_ClientOnly = __nuxt_component_0$1;
      return openBlock(), createElementBlock("div", _hoisted_1$c, [
        createVNode(_component_ClientOnly, null, {
          fallback: withCtx(() => [
            createVNode(AccountShimmer, { style: { "width": "64px", "height": "48px", "max-width": "100%" } })
          ]),
          default: withCtx(() => [
            createVNode(ViewHeaderMenuBtn, {
              icon: "header/garage",
              testId: "header-menu-btn-garage",
              title: unref(selectedCar) ? unref(getCarName)(unref(selectedCar)) : "Гараж",
              active: Boolean(unref(selectedCar)) || unref(routePath).includes("account/garage"),
              rightContent: unref(width) <= 1200,
              width: 64,
              url: "/account/garage"
            }, null, 8, ["title", "active", "rightContent"])
          ]),
          _: 1
        }),
        createVNode(ViewHeaderMenuBtn, {
          icon: "header/wishlist",
          testId: "header-menu-btn-wishlist",
          title: "Избранное",
          count: unref(wishlistItems).length,
          active: unref(routePath).includes("account/wishlist"),
          width: 80,
          url: "/account/wishlist"
        }, null, 8, ["count", "active"]),
        createVNode(ViewHeaderMenuBtn, {
          icon: "header/compare",
          testId: "header-menu-btn-wishlist",
          title: "Сравнение",
          count: unref(comparisonCount),
          active: unref(routePath).includes("comparison"),
          width: 80,
          url: "/comparison"
        }, null, 8, ["count", "active"]),
        createVNode(ViewHeaderMenuBtn, {
          icon: "header/cart",
          testId: "header-menu-btn-cart",
          title: "Корзина",
          count: unref(cartItems).length,
          rightContent: true,
          rightOffset: unref(width) <= 1200 ? "0px" : "-80px",
          active: unref(routePath).includes("cart"),
          width: 72,
          url: "/cart",
          onMouseover: _cache[0] || (_cache[0] = ($event) => onCartHover.value = true),
          onMouseleave: _cache[1] || (_cache[1] = ($event) => onCartHover.value = false)
        }, {
          alerts: withCtx(() => [
            createVNode(unref(ViewHeaderAddToCartAlert))
          ]),
          default: withCtx(() => [
            unref(isLoaded) ? (openBlock(), createBlock(unref(ViewHeaderCart), {
              key: 0,
              onBtnHover: unref(onCartHover)
            }, null, 8, ["onBtnHover"])) : createCommentVNode("", true)
          ]),
          _: 1
        }, 8, ["count", "rightOffset", "active"]),
        createVNode(ViewHeaderMenuBtn, {
          icon: "header/user",
          testId: "header-menu-btn-user",
          title: unref(userTitle),
          url: unref(userUrl),
          rightContent: true,
          width: 80,
          rightOffset: "0px",
          active: unref(routePath).includes("account/profile"),
          onMouseover: _cache[2] || (_cache[2] = ($event) => onBtnHover.value = true),
          onMouseleave: _cache[3] || (_cache[3] = ($event) => onBtnHover.value = false),
          onLinkClick: _cache[4] || (_cache[4] = ($event) => setVisible({ componentName: "registrationAside", status: true }))
        }, {
          default: withCtx(() => [
            unref(isLoaded) ? (openBlock(), createBlock(unref(ViewHeaderLk), {
              key: 0,
              onBtnHover: unref(onBtnHover)
            }, null, 8, ["onBtnHover"])) : createCommentVNode("", true)
          ]),
          _: 1
        }, 8, ["title", "url", "active"])
      ]);
    };
  }
};
const ViewHeaderMenu = /* @__PURE__ */ _export_sfc(_sfc_main$e, [["__scopeId", "data-v-4eb7b75e"]]);
const _hoisted_1$b = { class: "chips__title title-h3-cardname-primary-sm" };
const _sfc_main$d = {
  __name: "ViewHeaderSearchChips",
  props: {
    isActive: {
      type: Boolean,
      default: false
    },
    withoutIcon: {
      type: Boolean,
      default: false
    }
  },
  emits: ["onClick"],
  setup(__props, { emit: __emit }) {
    const emit = __emit;
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("button", {
        class: normalizeClass(["chips", { "chips_active": __props.isActive }]),
        onClick: _cache[0] || (_cache[0] = ($event) => emit("onClick"))
      }, [
        createBaseVNode("span", _hoisted_1$b, [
          renderSlot(_ctx.$slots, "default", {}, void 0, true)
        ]),
        withDirectives(createVNode(IconBase, {
          class: "chips__icon",
          width: 20,
          height: 20,
          name: "control/close"
        }, null, 512), [
          [vShow, __props.isActive && !__props.withoutIcon]
        ])
      ], 2);
    };
  }
};
const ViewHeaderSearchChips = /* @__PURE__ */ _export_sfc(_sfc_main$d, [["__scopeId", "data-v-93923c3a"]]);
const _hoisted_1$a = { class: "suggestion-product-card" };
const _hoisted_2$8 = ["src"];
const _hoisted_3$4 = {
  key: 1,
  class: "suggestion-product-card__img",
  src: _imports_0,
  alt: "Нет изображения"
};
const _hoisted_4$2 = { class: "suggestion-product-card__content" };
const _hoisted_5$2 = { class: "suggestion-product-card__name title-h3-cardname-primary" };
const _hoisted_6$2 = { class: "suggestion-product-card__price" };
const _hoisted_7$2 = { class: "suggestion-product-card__price-act title-h1-primary" };
const _hoisted_8$2 = {
  key: 0,
  class: "suggestion-product-card__price-old body-badge-primary-md"
};
const _hoisted_9$1 = {
  key: 1,
  class: "suggestion-product-card__price-percent body-badge-primary-lg"
};
const _sfc_main$c = {
  __name: "CommonCatalogProductItemSuggestion",
  props: {
    product: {
      type: Object,
      default: () => {
      }
    }
  },
  setup(__props) {
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$a, [
        __props.product.image_url ? (openBlock(), createElementBlock("img", {
          key: 0,
          src: __props.product.image_url,
          alt: "",
          class: "suggestion-product-card__img"
        }, null, 8, _hoisted_2$8)) : (openBlock(), createElementBlock("img", _hoisted_3$4)),
        createBaseVNode("div", _hoisted_4$2, [
          createBaseVNode("span", _hoisted_5$2, toDisplayString(__props.product.name), 1),
          createBaseVNode("div", _hoisted_6$2, [
            createBaseVNode("span", _hoisted_7$2, toDisplayString(unref(beautyPrice)(__props.product.price)), 1),
            __props.product.oldPrice ? (openBlock(), createElementBlock("span", _hoisted_8$2, toDisplayString(unref(beautyPrice)(__props.product.oldPrice)), 1)) : createCommentVNode("", true),
            __props.product.discount ? (openBlock(), createElementBlock("span", _hoisted_9$1, toDisplayString(__props.product.discount) + "% ", 1)) : createCommentVNode("", true)
          ])
        ])
      ]);
    };
  }
};
const _hoisted_1$9 = { class: "search-suggestion" };
const _hoisted_2$7 = { class: "search-suggestion__title title-h3-cardname-primary" };
const _sfc_main$b = {
  __name: "ViewHeaderSearchSuggestion",
  props: {
    withCloseIcon: {
      type: Boolean,
      default: false
    },
    linkUrl: {
      type: String,
      default: ""
    },
    withNativeLink: {
      type: Boolean,
      default: false
    }
  },
  emits: ["onRemove", "onClick"],
  setup(__props, { emit: __emit }) {
    const emit = __emit;
    const props = __props;
    const componentName = computed(() => {
      if (!props.linkUrl) {
        return "div";
      }
      return props.withNativeLink ? "a" : "nuxt-link";
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$9, [
        (openBlock(), createBlock(resolveDynamicComponent(unref(componentName)), {
          class: "search-suggestion__content",
          href: __props.linkUrl,
          to: __props.linkUrl,
          onClick: _cache[0] || (_cache[0] = ($event) => emit("onClick"))
        }, {
          default: withCtx(() => [
            renderSlot(_ctx.$slots, "before-icon", {}, void 0, true),
            createBaseVNode("span", _hoisted_2$7, [
              renderSlot(_ctx.$slots, "default", {}, void 0, true)
            ])
          ]),
          _: 3
        }, 8, ["href", "to"])),
        __props.withCloseIcon ? (openBlock(), createElementBlock("button", {
          key: 0,
          class: "search-suggestion__button-remove",
          onClick: _cache[1] || (_cache[1] = withModifiers(($event) => emit("onRemove"), ["stop"]))
        }, [
          createVNode(IconBase, {
            class: "search-suggestion__icon search-suggestion__icon_remove",
            width: 20,
            height: 20,
            name: "control/close"
          })
        ])) : createCommentVNode("", true)
      ]);
    };
  }
};
const HeaderSearchSuggestion = /* @__PURE__ */ _export_sfc(_sfc_main$b, [["__scopeId", "data-v-364d1a84"]]);
const _hoisted_1$8 = { class: "header-search-autocomplete" };
const _hoisted_2$6 = {
  key: 0,
  class: "header-search-autocomplete__taps"
};
const _hoisted_3$3 = { class: "header-search-autocomplete__taps-list" };
const _hoisted_4$1 = {
  key: 1,
  class: "header-search-autocomplete__section"
};
const _hoisted_5$1 = {
  key: 2,
  class: "header-search-autocomplete__section"
};
const _hoisted_6$1 = {
  key: 3,
  class: "header-search-autocomplete__section header-search-autocomplete__section_category"
};
const _hoisted_7$1 = {
  key: 4,
  class: "header-search-autocomplete__section header-search-autocomplete__section_products"
};
const _hoisted_8$1 = ["href", "onClick"];
const _sfc_main$a = {
  __name: "ViewHeaderSearchAutocomplete",
  props: {
    dataAutocomplete: {
      type: Object,
      default: () => ({})
    }
  },
  emits: ["clickAction", "onTapsClick", "suggestionClick"],
  setup(__props, { emit: __emit }) {
    const emit = __emit;
    const props = __props;
    const activeTaps = ref("");
    const selectTaps = async ({ tap, relatedSearch }) => {
      emit("onTapsClick", relatedSearch);
      activeTaps.value = relatedSearch;
      await autocompleteClickEvent({
        anyQueryWorked: !!props.dataAutocomplete?.correction,
        autocompleteItem: relatedSearch,
        autocompleteItemType: "taps",
        originalSearchTerm: tap,
        searchTerm: props.dataAutocomplete?.query || ""
      });
    };
    const searchHistory = computed(() => {
      return historyInStorage.value?.slice(0, 3);
    });
    const historyInStorage = useStorage("searchHistory", []);
    const removeHisoryItem = (item) => {
      historyInStorage.value = historyInStorage.value.filter((i) => i.name !== item.name);
    };
    const siteUrl = computed(() => useRuntimeConfig().public.siteUrl);
    const { autocompleteClickEvent } = useAnyQuery();
    const onCategoryClick = async (category) => {
      emit("clickAction", { name: category.name, path: category.link_url });
      await autocompleteClickEvent({
        anyQueryWorked: !!props.dataAutocomplete?.correction,
        autocompleteItem: category.name,
        autocompleteItemType: "categories",
        originalSearchTerm: props.dataAutocomplete.query,
        searchTerm: props.dataAutocomplete?.correction || ""
      });
    };
    const onProductClick = async (product) => {
      emit("clickAction", { name: product.name, path: product.link_url });
      await autocompleteClickEvent({
        anyQueryWorked: !!props.dataAutocomplete?.correction,
        autocompleteItem: product.name,
        autocompleteItemType: "products",
        productId: product.id,
        originalSearchTerm: props.dataAutocomplete.query,
        searchTerm: props.dataAutocomplete?.correction || ""
      });
    };
    const onSearchHistoryClick = async (item) => {
      emit("clickAction", item, item.name);
      await autocompleteClickEvent({
        anyQueryWorked: !!props.dataAutocomplete?.correction,
        autocompleteItem: item.name,
        autocompleteItemType: "history",
        originalSearchTerm: props.dataAutocomplete.query,
        searchTerm: props.dataAutocomplete?.query || ""
      });
    };
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$8, [
        __props.dataAutocomplete.taps?.length ? (openBlock(), createElementBlock("div", _hoisted_2$6, [
          createVNode(_sfc_main$k, { withBorderBg: "" }, {
            default: withCtx(() => [
              createBaseVNode("div", _hoisted_3$3, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(__props.dataAutocomplete.taps, ({ tap, relatedSearch }, idx) => {
                  return openBlock(), createBlock(ViewHeaderSearchChips, {
                    key: `${tap}${idx}`,
                    isActive: unref(activeTaps) === relatedSearch,
                    withoutIcon: "",
                    onOnClick: ($event) => selectTaps({ tap, relatedSearch })
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(tap), 1)
                    ]),
                    _: 2
                  }, 1032, ["isActive", "onOnClick"]);
                }), 128))
              ])
            ]),
            _: 1
          })
        ])) : createCommentVNode("", true),
        unref(searchHistory).length ? (openBlock(), createElementBlock("section", _hoisted_4$1, [
          _cache[0] || (_cache[0] = createBaseVNode("h3", { class: "header-search-autocomplete__title title-h3-subhead" }, " История ", -1)),
          (openBlock(true), createElementBlock(Fragment, null, renderList(unref(searchHistory), (item, idx) => {
            return openBlock(), createBlock(HeaderSearchSuggestion, {
              key: `${item.name}${idx}`,
              linkUrl: item.path.includes("catalog-search") ? item.path : unref(siteUrl) + item.path,
              withCloseIcon: "",
              withNativeLink: "",
              onClick: ($event) => onSearchHistoryClick(item),
              onOnRemove: ($event) => removeHisoryItem(item)
            }, {
              "before-icon": withCtx(() => [
                createVNode(IconBase, {
                  class: "search-suggestion__icon",
                  width: 20,
                  height: 20,
                  name: "shop/time-stroke"
                })
              ]),
              default: withCtx(() => [
                createTextVNode(" " + toDisplayString(item.name), 1)
              ]),
              _: 2
            }, 1032, ["linkUrl", "onClick", "onOnRemove"]);
          }), 128))
        ])) : createCommentVNode("", true),
        __props.dataAutocomplete.sts?.length ? (openBlock(), createElementBlock("section", _hoisted_5$1, [
          _cache[1] || (_cache[1] = createBaseVNode("h3", { class: "header-search-autocomplete__title title-h3-subhead" }, " Часто ищут ", -1)),
          (openBlock(true), createElementBlock(Fragment, null, renderList(__props.dataAutocomplete.sts, (query, idx) => {
            return openBlock(), createBlock(HeaderSearchSuggestion, {
              key: `${query.st}${idx}`,
              onOnClick: ($event) => emit("suggestionClick", query.st)
            }, {
              "before-icon": withCtx(() => [
                createVNode(IconBase, {
                  class: "search-suggestion__icon",
                  width: 20,
                  height: 20,
                  name: "search/new-def"
                })
              ]),
              default: withCtx(() => [
                createTextVNode(" " + toDisplayString(query.st), 1)
              ]),
              _: 2
            }, 1032, ["onOnClick"]);
          }), 128))
        ])) : createCommentVNode("", true),
        __props.dataAutocomplete?.categories?.length ? (openBlock(), createElementBlock("section", _hoisted_6$1, [
          _cache[2] || (_cache[2] = createBaseVNode("h3", { class: "header-search-autocomplete__title title-h3-subhead" }, " Категории ", -1)),
          (openBlock(true), createElementBlock(Fragment, null, renderList(__props.dataAutocomplete.categories, (category) => {
            return openBlock(), createBlock(HeaderSearchSuggestion, {
              key: category.id,
              linkUrl: category.link_url,
              onClick: ($event) => onCategoryClick(category)
            }, {
              "before-icon": withCtx(() => [
                createVNode(IconBase, {
                  class: "search-suggestion__icon",
                  width: 20,
                  height: 20,
                  name: "search/category"
                })
              ]),
              default: withCtx(() => [
                createTextVNode(" " + toDisplayString(category.name), 1)
              ]),
              _: 2
            }, 1032, ["linkUrl", "onClick"]);
          }), 128))
        ])) : createCommentVNode("", true),
        __props.dataAutocomplete?.products?.length ? (openBlock(), createElementBlock("section", _hoisted_7$1, [
          _cache[3] || (_cache[3] = createBaseVNode("h3", { class: "header-search-autocomplete__title title-h3-subhead" }, " Популярные товары ", -1)),
          (openBlock(true), createElementBlock(Fragment, null, renderList(__props.dataAutocomplete.products, (product) => {
            return openBlock(), createElementBlock("a", {
              key: product.id,
              href: unref(siteUrl) + product.link_url,
              onClick: ($event) => onProductClick(product)
            }, [
              createVNode(_sfc_main$c, { product }, null, 8, ["product"])
            ], 8, _hoisted_8$1);
          }), 128))
        ])) : createCommentVNode("", true)
      ]);
    };
  }
};
const HeaderSearchAutocomplete = /* @__PURE__ */ _export_sfc(_sfc_main$a, [["__scopeId", "data-v-525857d7"]]);
const useViewHeaderSearchInputRipple = () => {
  const rippleContainerRef = ref(null);
  const ripplesRef = ref(null);
  const rippleDuration = 1e3;
  const createRipple = (event) => {
    if (!rippleContainerRef.value || !ripplesRef.value) return;
    const rect = rippleContainerRef.value.getBoundingClientRect();
    const ripple = document.createElement("div");
    const startAt = Date.now();
    const clientX = event.clientX;
    const clientY = event.clientY;
    ripple.classList.add("ripple");
    const leftOffset = clientX - rect.left;
    const topOffset = clientY - rect.top;
    const size = Math.sqrt(
      (Math.abs(topOffset - rect.height / 2) + rect.height / 2) ** 2 + (Math.abs(leftOffset - rect.width / 2) + rect.width / 2) ** 2
    );
    const rippleLeft = leftOffset - size / 2;
    const rippleTop = topOffset - size / 2;
    ripple.style.width = `${size}px`;
    ripple.style.height = `${size}px`;
    ripple.style.left = `${rippleLeft}px`;
    ripple.style.top = `${rippleTop}px`;
    ripple.style.opacity = "0";
    ripplesRef.value.append(ripple);
    ripple.offsetWidth;
    ripple.style.opacity = "";
    const onMouseUp = () => {
      const removeRipple = () => {
        ripple.remove();
      };
      const elapsed = Date.now() - startAt;
      if (elapsed < rippleDuration) {
        const removeDelay = Math.max(rippleDuration - elapsed, rippleDuration / 2.5);
        setTimeout(() => {
          ripple.classList.add("destroying");
        }, Math.max(removeDelay - rippleDuration / 2.5, 0));
        setTimeout(removeRipple, removeDelay);
      } else {
        ripple.classList.add("destroying");
        setTimeout(removeRipple, rippleDuration / 2.5);
      }
    };
    window.addEventListener("mouseup", onMouseUp, {
      once: true,
      passive: true
    });
  };
  return {
    rippleContainerRef,
    ripplesRef,
    rippleDuration,
    createRipple
  };
};
const _hoisted_1$7 = ["value", "disabled"];
const _sfc_main$9 = {
  __name: "ViewHeaderSearchInputMobile",
  props: {
    searchString: {
      type: String,
      default: ""
    },
    disabled: {
      type: Boolean,
      default: false
    },
    inputFocused: {
      type: Boolean,
      default: false
    }
  },
  emits: ["doFocus", "submit", "input", "onBtnClick", "onClear"],
  setup(__props, { emit: __emit }) {
    const emit = __emit;
    const props = __props;
    const onInput = useDebounceFn((event) => {
      emit("input", event.target.value);
    }, 550);
    const onSubmit = (event) => {
      event.target.blur();
      emit("submit", event);
    };
    const { rippleContainerRef, ripplesRef, rippleDuration, createRipple } = useViewHeaderSearchInputRipple();
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        ref_key: "rippleContainerRef",
        ref: rippleContainerRef,
        class: "ripple-container",
        style: normalizeStyle({ "--ripple-duration": `${unref(rippleDuration)}ms` }),
        onMousedown: _cache[2] || (_cache[2] = (...args) => unref(createRipple) && unref(createRipple)(...args))
      }, [
        createVNode(IconBase, {
          class: "header-search-input__icon",
          width: 20,
          height: 20,
          name: "search/new-alt"
        }),
        createBaseVNode("input", {
          ref: "inputRef",
          id: "search-input",
          value: props.searchString,
          disabled: props.disabled,
          type: "text",
          class: "header-search-input title-h3-brandname-lg",
          placeholder: "Поиск товаров",
          "area-label": "Строка поиска",
          name: "search-input",
          tabindex: "1",
          autocomplete: "off",
          autocorrect: "off",
          autocapitalize: "off",
          onInput: _cache[0] || (_cache[0] = (...args) => unref(onInput) && unref(onInput)(...args)),
          onFocus: _cache[1] || (_cache[1] = ($event) => emit("doFocus", $event)),
          onKeydown: withKeys(onSubmit, ["enter"])
        }, null, 40, _hoisted_1$7),
        createBaseVNode("div", {
          ref_key: "ripplesRef",
          ref: ripplesRef,
          class: "ripples"
        }, null, 512)
      ], 36);
    };
  }
};
const HeaderSearchInputMobile = /* @__PURE__ */ _export_sfc(_sfc_main$9, [["__scopeId", "data-v-57a19fa4"]]);
const _hoisted_1$6 = ["value", "disabled", "placeholder"];
const _hoisted_2$5 = ["disabled"];
const _sfc_main$8 = {
  __name: "ViewHeaderSearchInput",
  props: {
    searchString: {
      type: String,
      default: ""
    },
    disabled: {
      type: Boolean,
      default: false
    },
    inputFocused: {
      type: Boolean,
      default: false
    }
  },
  emits: ["doFocus", "submit", "input", "onBtnClick", "onClear"],
  setup(__props, { emit: __emit }) {
    const emit = __emit;
    const props = __props;
    const { isMobileScreen } = useClientWidth();
    const showMobilePlaceholder = computed(() => isMobileScreen.value);
    const inputRef = ref(null);
    const onInput = useDebounceFn((event) => {
      emit("input", event.target.value);
    }, 550);
    const onSubmit = () => {
      inputRef.value?.blur();
      emit("submit");
    };
    const onSearchButtonClick = () => {
      if (props.searchString.length) {
        onSubmit();
        return;
      }
      inputRef.value?.focus();
      emit("doFocus");
    };
    const { rippleContainerRef, ripplesRef, rippleDuration, createRipple } = useViewHeaderSearchInputRipple();
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        ref_key: "rippleContainerRef",
        ref: rippleContainerRef,
        class: "ripple-container",
        style: normalizeStyle({ "--ripple-duration": `${unref(rippleDuration)}ms` }),
        onMousedown: _cache[3] || (_cache[3] = (...args) => unref(createRipple) && unref(createRipple)(...args))
      }, [
        createBaseVNode("div", {
          ref_key: "ripplesRef",
          ref: ripplesRef,
          class: "ripples"
        }, null, 512),
        createBaseVNode("input", {
          ref_key: "inputRef",
          ref: inputRef,
          id: "search-input",
          value: props.searchString,
          disabled: props.disabled,
          type: "text",
          class: "header-search-input title-h3-cardname-primary",
          placeholder: unref(showMobilePlaceholder) ? "Найти товары" : "Найти по названию или артикулу товара",
          "area-label": "Строка поиска",
          name: "search-input",
          tabindex: "1",
          autocomplete: "off",
          autocorrect: "off",
          autocapitalize: "off",
          "data-test-id": "header-search-input",
          onInput: _cache[0] || (_cache[0] = (...args) => unref(onInput) && unref(onInput)(...args)),
          onFocus: _cache[1] || (_cache[1] = ($event) => emit("doFocus", $event)),
          onKeydown: withKeys(onSubmit, ["enter"])
        }, null, 40, _hoisted_1$6),
        createVNode(Transition, { name: "fade" }, {
          default: withCtx(() => [
            __props.searchString.length ? (openBlock(), createElementBlock("button", {
              key: 0,
              class: "header-search-input__clear-button",
              onClick: _cache[2] || (_cache[2] = ($event) => emit("onClear"))
            }, [
              createVNode(IconBase, {
                width: 20,
                height: 20,
                name: "header/search-close"
              })
            ])) : createCommentVNode("", true)
          ]),
          _: 1
        }),
        createBaseVNode("button", {
          class: normalizeClass(["header-search-input__button", { "is-focused": __props.inputFocused, "is-search": __props.searchString, "is-disabled": __props.disabled }]),
          "data-test-id": "header-search-input-button",
          disabled: __props.disabled,
          onClick: onSearchButtonClick
        }, [
          createVNode(IconBase, {
            width: 24,
            height: 24,
            name: "search/new-alt"
          })
        ], 10, _hoisted_2$5)
      ], 36);
    };
  }
};
const HeaderSearchInput = /* @__PURE__ */ _export_sfc(_sfc_main$8, [["__scopeId", "data-v-41b3f4cd"]]);
const _hoisted_1$5 = {
  key: 0,
  class: "header-search__results"
};
const _sfc_main$7 = {
  __name: "ViewHeaderSearch",
  emits: ["inputFocused"],
  setup(__props, { expose: __expose, emit: __emit }) {
    const { $device, $api, $disableBodyScroll, $enableBodyScroll } = useNuxtApp();
    const { isMobileScreen } = useClientWidth();
    const isMobile = computed(() => isMobileScreen.value || $device.isMobile);
    const route = useRoute();
    const emit = __emit;
    const historyInStorage = useStorage("searchHistory", []);
    const searchStore = useSearchStore();
    onMounted(() => {
      if (route?.query?.q) {
        searchStore.SET_SEARCH_STRING(route?.query?.q);
      }
    });
    function useSearch() {
      const dataSearchCategories = {
        products: "Товары",
        brands: "Бренды",
        categories: "Категории",
        more: "Ещё"
      };
      const searchString2 = computed({
        get() {
          return searchStore.searchString;
        },
        set(value) {
          searchStore.SET_SEARCH_STRING(value);
        }
      });
      const showOverlay = ref(false);
      const inputFocused2 = ref(false);
      const loading = ref(false);
      const doFocus2 = async () => {
        inputFocused2.value = true;
        showOverlay.value = true;
        emit("inputFocused", true);
        if ($device.isMobile) {
          useComponentsStore().SET_VISIBLE({
            componentName: "mobileNavPage",
            status: false
          });
          $disableBodyScroll();
        }
      };
      const doBlur2 = () => {
        inputFocused2.value = false;
        showOverlay.value = false;
        emit("inputFocused", false);
        $enableBodyScroll();
      };
      const onInput2 = async (e) => {
        const value = e;
        searchString2.value = value;
        if (value.length > 2 && !loading.value) {
          await fetchSearchAutocomplete(value);
        }
      };
      const clearAutocompleteData = () => {
        dataAutocompleteSearch2.value = {
          taps: [],
          sts: [],
          categories: [],
          products: []
        };
      };
      const clearSearchString2 = () => {
        searchString2.value = "";
        clearAutocompleteData();
        doBlur2();
      };
      const dataAutocompleteSearch2 = ref({
        taps: [],
        sts: [],
        categories: [],
        products: []
      });
      const isEmptyAutocomplete2 = computed(() => {
        const data = dataAutocompleteSearch2.value;
        return data.taps.length === 0 && data.sts.length === 0 && data.categories.length === 0 && data.products.length === 0;
      });
      const fetchSearchAutocomplete = async (value) => {
        loading.value = true;
        const url = `/api/v1/autocomplete?q=${value}&size=3`;
        try {
          const response = await $api.get(url);
          if (!response) {
            console.error("Empty response");
          }
          if (response) {
            dataAutocompleteSearch2.value = {
              ...response,
              taps: response.taps,
              sts: response.sts?.slice(0, 3) ?? [],
              categories: response.categories?.slice(0, 3) ?? [],
              products: response.products ?? []
            };
          }
        } catch (error) {
          console.error(error);
        }
        loading.value = false;
      };
      const tapsClickAction2 = async (value) => {
        searchString2.value = value;
        if (!loading.value) {
          await fetchSearchAutocomplete(value);
        }
      };
      const onSuggestionClick2 = async (value) => {
        searchString2.value = value;
        searchStore.SET_SEARCH_STRING(value);
        onSubmit2();
      };
      const clickAction2 = (item, searchVal = "") => {
        if (searchVal) searchStore.SET_SEARCH_STRING(searchVal);
        historyInStorage.value = [
          item,
          ...historyInStorage.value.filter((i) => i.name !== item.name)
        ].slice(0, 5);
        doBlur2();
      };
      const addToHistory = (path) => {
        const searchValue = searchString2.value?.trim();
        if (!searchValue || !path) {
          return;
        }
        historyInStorage.value = [
          { name: searchValue, path },
          ...historyInStorage.value.filter((item) => item.name !== searchValue)
        ].slice(0, 5);
      };
      const garageStore = useGarageStore();
      const selectedCar = computed(() => garageStore.selectedCar);
      const onSubmit2 = () => {
        setTimeout(async () => {
          if (searchString2.value.length >= 2) {
            searchStore.SET_SEARCH_STRING(searchString2.value);
            addToHistory(`/catalog-search?q=${searchString2.value}`);
            if (route.name === "catalog-search") {
              const query = {
                q: searchString2.value
              };
              if (selectedCar.value?.vin) {
                query.vin = selectedCar.value.vin;
              }
              if (selectedCar.value?.reg_number) {
                query.reg_number = selectedCar.value.reg_number;
              }
              await navigateTo({
                path: "/catalog-search",
                query
              });
            } else {
              const query = { q: searchString2.value };
              garageStore.selectedCar = null;
              await navigateTo({ path: "/catalog-search", query });
            }
            if (window.ym) {
              window.ym(29743435, "reachGoal", "search_button");
            }
            doBlur2();
          }
        }, 550);
      };
      return {
        dataSearchCategories,
        searchString: searchString2,
        showOverlay,
        inputFocused: inputFocused2,
        loading,
        doFocus: doFocus2,
        doBlur: doBlur2,
        clearSearchString: clearSearchString2,
        onInput: onInput2,
        clickAction: clickAction2,
        onSubmit: onSubmit2,
        selectedCar,
        dataAutocompleteSearch: dataAutocompleteSearch2,
        tapsClickAction: tapsClickAction2,
        isEmptyAutocomplete: isEmptyAutocomplete2,
        onSuggestionClick: onSuggestionClick2
      };
    }
    const {
      doFocus,
      doBlur,
      onInput,
      clearSearchString,
      searchString,
      inputFocused,
      clickAction,
      onSubmit,
      dataAutocompleteSearch,
      tapsClickAction,
      isEmptyAutocomplete,
      onSuggestionClick
    } = useSearch();
    __expose({
      inputFocused
    });
    const routesWithSavedSearchString = ["catalog-search", "catalog-all"];
    watch(
      () => route.path,
      () => {
        if (!routesWithSavedSearchString.includes(route.name) || routesWithSavedSearchString.includes(route.name) && !route.query.q) {
          searchString.value = "";
        }
      },
      { immediate: true }
    );
    const searchResultStore = useSearchResultPageStore();
    const isLoading = computed(() => searchResultStore.searchPageLoader);
    return (_ctx, _cache) => {
      return withDirectives((openBlock(), createElementBlock("div", {
        class: normalizeClass(["header-search", { "is-focused": unref(inputFocused), "is-mobile": unref(isMobile) }])
      }, [
        (openBlock(), createBlock(resolveDynamicComponent(unref(isMobile) ? HeaderSearchInputMobile : HeaderSearchInput), {
          searchString: unref(searchString),
          disabled: unref(isLoading),
          inputFocused: unref(inputFocused),
          onInput: unref(onInput),
          onDoFocus: unref(doFocus),
          onSubmit: unref(onSubmit),
          onOnClear: unref(clearSearchString)
        }, null, 40, ["searchString", "disabled", "inputFocused", "onInput", "onDoFocus", "onSubmit", "onOnClear"])),
        unref(inputFocused) ? (openBlock(), createElementBlock("div", _hoisted_1$5, [
          !unref(isEmptyAutocomplete) ? (openBlock(), createBlock(HeaderSearchAutocomplete, {
            key: 0,
            dataAutocomplete: unref(dataAutocompleteSearch),
            onClickAction: unref(clickAction),
            onSuggestionClick: unref(onSuggestionClick),
            onOnTapsClick: unref(tapsClickAction)
          }, null, 8, ["dataAutocomplete", "onClickAction", "onSuggestionClick", "onOnTapsClick"])) : createCommentVNode("", true)
        ])) : createCommentVNode("", true)
      ], 2)), [
        [unref(vOnClickOutside), unref(doBlur)]
      ]);
    };
  }
};
const ViewHeaderSearch = /* @__PURE__ */ _export_sfc(_sfc_main$7, [["__scopeId", "data-v-fd88d73f"]]);
const _hoisted_1$4 = { key: 1 };
const _hoisted_2$4 = {
  key: 0,
  class: "header-logo__btn"
};
const _sfc_main$6 = {
  __name: "ViewHeaderLogo",
  props: {
    inputFocused: {
      type: Boolean,
      default: false
    }
  },
  setup(__props) {
    const { $device } = useNuxtApp();
    const props = __props;
    const isNewYear = computed(() => useInitStore().isNewYear);
    return (_ctx, _cache) => {
      return !unref($device).isMobileOrTablet ? (openBlock(), createElementBlock("a", {
        key: 0,
        class: normalizeClass(["header-logo", { "header-logo--input-focused": props.inputFocused }]),
        href: "/",
        "aria-label": "Планета Авто"
      }, [
        !unref(isNewYear) ? (openBlock(), createBlock(IconBase, {
          key: 0,
          width: 112,
          height: 29,
          name: "logo/logo-new"
        })) : (openBlock(), createBlock(IconBase, {
          key: 1,
          width: 106,
          height: 36,
          name: "logo/logo-new-year"
        }))
      ], 2)) : (openBlock(), createElementBlock("div", _hoisted_1$4, [
        props.inputFocused ? (openBlock(), createElementBlock("button", _hoisted_2$4, [
          createVNode(IconBase, {
            name: "arrows/left-icon",
            width: 24,
            height: 24
          })
        ])) : (openBlock(), createElementBlock("a", {
          key: 1,
          class: normalizeClass(["header-logo", { "header-logo--input-focused": props.inputFocused }]),
          href: "/",
          "aria-label": "Планета Авто"
        }, [
          !unref(isNewYear) ? (openBlock(), createBlock(IconBase, {
            key: 0,
            width: 32,
            height: 32,
            name: "logo/logo-mobile-new"
          })) : (openBlock(), createBlock(IconBase, {
            key: 1,
            width: 34,
            height: 36,
            name: "logo/logo-new-year-mobile"
          }))
        ], 2))
      ]));
    };
  }
};
const ViewHeaderLogo = /* @__PURE__ */ _export_sfc(_sfc_main$6, [["__scopeId", "data-v-a0b1e62e"]]);
const _sfc_main$5 = {
  __name: "ViewHeaderMiddleBar",
  props: {
    showNavigationMenu: {
      type: Boolean,
      default: false
    }
  },
  emits: ["setShowNavigationMenu"],
  setup(__props, { emit: __emit }) {
    const { isTabletScreen } = useClientWidth();
    const props = __props;
    const emit = __emit;
    const inputFocused = ref(false);
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        class: normalizeClass(["header-middle-bar", { "header-middle-bar--input-focused": unref(inputFocused) }])
      }, [
        createVNode(ViewHeaderLogo, {
          class: "header-middle-bar__logo",
          inputFocused: unref(inputFocused)
        }, null, 8, ["inputFocused"]),
        createVNode(UiButton, {
          size: "m",
          type: props.showNavigationMenu ? "highlighted" : "accent",
          buttonStyle: "main",
          class: "header-middle-bar__catalog-button",
          "data-test-id": "header-catalog-button",
          onOnClick: _cache[0] || (_cache[0] = ($event) => emit("setShowNavigationMenu", !props.showNavigationMenu))
        }, {
          icon_before: withCtx(() => [
            createVNode(IconBase, { name: "menu/catalog" })
          ]),
          default: withCtx(() => [
            _cache[2] || (_cache[2] = createTextVNode(" Каталог ", -1))
          ]),
          _: 1
        }, 8, ["type"]),
        createVNode(ViewHeaderSearch, {
          class: "header-middle-bar__search",
          onInputFocused: _cache[1] || (_cache[1] = ($event) => inputFocused.value = $event)
        }),
        !unref(isTabletScreen) ? (openBlock(), createBlock(ViewHeaderMenu, { key: 0 })) : createCommentVNode("", true)
      ], 2);
    };
  }
};
const HeaderMiddleBar = /* @__PURE__ */ _export_sfc(_sfc_main$5, [["__scopeId", "data-v-99c2879f"]]);
const _hoisted_1$3 = { class: "new-header-geolocation" };
const _hoisted_2$3 = {
  key: 1,
  class: "new-header-geolocation__confirm"
};
const _hoisted_3$2 = { class: "mb10px body-badge-primary-sm" };
const _sfc_main$4 = {
  __name: "ViewHeaderGeolocation",
  setup(__props) {
    const AsideComponent = defineAsyncComponent(() => __vitePreload(() => import("./AsideComponent-B0VxsTBq.js"), true ? __vite__mapDeps([15,1,2,16,17,18,19]) : void 0, import.meta.url));
    const Popover = defineAsyncComponent(() => __vitePreload(() => import("./Popover-VcrBjwBc.js"), true ? __vite__mapDeps([20,1,2,4,21]) : void 0, import.meta.url));
    const { $device } = useNuxtApp();
    const siteUrl = useRuntimeConfig().public.siteUrl;
    const route = useRoute();
    const eventBusCitySidebar = useEventBus("citySidebar");
    const openSidebar = () => eventBusCitySidebar.emit({ visible: true });
    const locationSidebarVisible = ref(false);
    const locationStore = useLocationStore();
    const userLocation = computed(() => locationStore.userLocation);
    const locationConfirmed = computed(() => locationStore.locationConfirmed);
    const locationByIp = computed(() => locationStore.locationByIp);
    const setLocationConfirmed = (value) => locationStore.SET_LOCATION_CONFIRMED(value);
    const setLocation = (payload) => locationStore.setLocation(payload);
    const liveLocationCity = computed(() => {
      const location = userLocation.value?.data?.city || userLocation.value?.value;
      return location ? location.replace(/г.*\s/, "") : "Екатеринбург";
    });
    const ssrLocationCity = useState("header-location-city", () => liveLocationCity.value);
    const isLocationHydrated = ref(false);
    const locationCity = computed(() => isLocationHydrated.value ? liveLocationCity.value : ssrLocationCity.value);
    const showConfirmationPopup = computed(() => {
      return locationByIp.value && locationByIp.value.name_prepositional && !locationConfirmed.value;
    });
    const onCitySidebarEvent = (event) => {
      locationSidebarVisible.value = event.visible;
    };
    onMounted(() => {
      isLocationHydrated.value = true;
      eventBusCitySidebar.on(onCitySidebarEvent);
    });
    onBeforeUnmount(() => {
      eventBusCitySidebar.off(onCitySidebarEvent);
    });
    const closeModal = () => {
      locationSidebarVisible.value = false;
    };
    const confirmLocation = () => {
      if (document.location.pathname.includes("update-reserve")) {
        return;
      }
      setLocation({ loc: locationByIp.value, flag: true });
      document.location.href = resolveUrl(route.fullPath, {
        siteUrl,
        cityDomain: locationByIp.value?.domain_name || siteUrl,
        currentHost: document.location.origin,
        routeName: route.name
      });
    };
    const closeAsideHandler = () => {
      setLocationConfirmed(true);
    };
    const onChangeCityClick = async () => {
      await nextTick();
      locationSidebarVisible.value = true;
    };
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$3, [
        createBaseVNode("button", {
          "data-test-id": "geolocation-button",
          class: normalizeClass(["new-header-geolocation__btn", unref($device).isMobile ? "body-buttons-secondary-reg" : "body-badge-primary-sm"]),
          onClick: openSidebar
        }, [
          !unref($device).isMobile ? (openBlock(), createBlock(IconBase, {
            key: 0,
            name: "nav/location",
            width: 16,
            height: 16
          })) : createCommentVNode("", true),
          createBaseVNode("span", null, toDisplayString(unref(locationCity)), 1),
          unref($device).isMobile ? (openBlock(), createBlock(IconBase, {
            key: 1,
            name: "angle-down",
            width: 16,
            height: 16
          })) : createCommentVNode("", true)
        ], 2),
        unref($device).isMobile && unref(showConfirmationPopup) ? (openBlock(), createBlock(unref(AsideComponent), {
          key: 0,
          title: `Вы находитесь ${unref(locationByIp) && unref(locationByIp).name_prepositional}?`,
          mobileSelectMode: true,
          onCloseAside: closeAsideHandler
        }, {
          default: withCtx(() => [
            createVNode(UiButton, {
              class: "new-header-geolocation__btn-aside",
              size: "m",
              type: "accent",
              state: "default",
              onOnClick: confirmLocation
            }, {
              default: withCtx(() => [..._cache[0] || (_cache[0] = [
                createTextVNode(" Да ", -1)
              ])]),
              _: 1
            }),
            createVNode(UiButton, {
              size: "m",
              type: "subdued",
              buttonStyle: "main",
              onOnClick: onChangeCityClick
            }, {
              default: withCtx(() => [..._cache[1] || (_cache[1] = [
                createTextVNode(" Выбрать другой регион ", -1)
              ])]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["title"])) : createCommentVNode("", true),
        !unref($device).isMobile && unref(showConfirmationPopup) ? (openBlock(), createElementBlock("div", _hoisted_2$3, [
          createBaseVNode("button", {
            class: "new-header-geolocation__close-icon",
            onClick: closeAsideHandler
          }, [
            createVNode(IconBase, {
              name: "control/close",
              height: 16,
              width: 16
            })
          ]),
          createBaseVNode("p", _hoisted_3$2, " Вы находитесь " + toDisplayString(unref(locationByIp) && unref(locationByIp).name_prepositional) + "? ", 1),
          createBaseVNode("div", { class: "d-flex" }, [
            createBaseVNode("button", {
              class: "main-button body-badge-primary-sm mr10px",
              onClick: confirmLocation
            }, " Да "),
            createBaseVNode("button", {
              class: "light-button body-badge-primary-sm",
              onClick: openSidebar
            }, " Выбрать другой регион ")
          ])
        ])) : createCommentVNode("", true),
        unref(locationSidebarVisible) ? (openBlock(), createBlock(unref(Popover), {
          key: 2,
          "data-test-id": "geolocation-popover",
          bus: unref(eventBusCitySidebar),
          onCloseModal: closeModal
        }, {
          title: withCtx(() => [..._cache[2] || (_cache[2] = [
            createTextVNode(" Выберите свой город ", -1)
          ])]),
          default: withCtx(() => [
            createVNode(SelectCity, { onCloseModal: closeModal })
          ]),
          _: 1
        }, 8, ["bus"])) : createCommentVNode("", true)
      ]);
    };
  }
};
const ViewHeaderGeolocation = /* @__PURE__ */ _export_sfc(_sfc_main$4, [["__scopeId", "data-v-c6c18087"]]);
const SverdlovskRegionId = 1490542;
const _sfc_main$3 = {
  __name: "ViewHeaderHelp",
  emits: ["openAside"],
  setup(__props, { emit: __emit }) {
    const emit = __emit;
    const phrases = ["Помощь", "Карта клиента", "Пункты выдачи", "Самовывоз и доставка", "Оплата", "Возврат", "Общая информация", "Обратный звонок"];
    const currentIndex = ref(0);
    const openHelpAside = () => emit("openAside");
    onMounted(() => {
      setInterval(() => {
      }, 3e3);
      useIntervalFn(() => {
        currentIndex.value = (currentIndex.value + 1) % phrases.length;
      }, 3e3);
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        role: "button",
        class: "view-header-help",
        type: "button",
        onClick: openHelpAside
      }, [
        createVNode(TransitionGroup, { name: "slide-up" }, {
          default: withCtx(() => [
            (openBlock(), createElementBlock("div", {
              key: phrases[unref(currentIndex)],
              class: "view-header-help__phrase body-buttons-secondary-reg"
            }, toDisplayString(phrases[unref(currentIndex)]), 1))
          ]),
          _: 1
        })
      ]);
    };
  }
};
const ViewHeaderHelp = /* @__PURE__ */ _export_sfc(_sfc_main$3, [["__scopeId", "data-v-4b2ff6e3"]]);
const _hoisted_1$2 = { class: "header-top-bar" };
const _hoisted_2$2 = { class: "header-top-bar__left" };
const _hoisted_3$1 = { class: "header-top-bar__action body-badge-primary-sm" };
const _hoisted_4 = { class: "header-top-bar__action body-badge-primary-sm" };
const _hoisted_5 = {
  key: 0,
  class: "header-top-bar__right"
};
const _hoisted_6 = {
  key: 0,
  class: "header-active-element body-badge-primary-sm"
};
const _hoisted_7 = { class: "header-active-element body-badge-primary-sm" };
const _hoisted_8 = { class: "header-active-element body-badge-primary-sm" };
const _hoisted_9 = { class: "header-active-element body-badge-primary-sm" };
const _hoisted_10 = { class: "header-active-element body-badge-primary-sm" };
const _hoisted_11 = { class: "header-active-element body-badge-primary-sm" };
const _hoisted_12 = {
  key: 1,
  class: "header-top-bar__right"
};
const _sfc_main$2 = {
  __name: "ViewHeaderTopBar",
  emits: ["openAside"],
  setup(__props, { emit: __emit }) {
    const { isTabletScreen } = useClientWidth();
    const locationStore = useLocationStore();
    const componentsStore = useComponentsStore();
    const emit = __emit;
    const openFeedbackModal = () => {
      componentsStore.setVisibleComponent({
        componentName: "feedBackAside",
        status: true,
        selectedForm: null,
        actions: [1, 3, 4]
      });
    };
    const isCarServicesShow = computed(() => locationStore.userLocation?.region_id === SverdlovskRegionId);
    return (_ctx, _cache) => {
      const _component_nuxt_link = __nuxt_component_2;
      return openBlock(), createElementBlock("div", _hoisted_1$2, [
        createBaseVNode("ul", _hoisted_2$2, [
          createBaseVNode("li", null, [
            createVNode(ViewHeaderGeolocation)
          ]),
          createBaseVNode("li", _hoisted_3$1, [
            createVNode(IconBase, {
              class: "header-top-bar__action-icon",
              name: "nav/phone",
              width: 16,
              height: 16
            }),
            _cache[1] || (_cache[1] = createBaseVNode("a", { href: "tel:88005000150" }, " 8 (800) 5000-150 ", -1))
          ]),
          createBaseVNode("li", _hoisted_4, [
            createVNode(IconBase, {
              class: "header-top-bar__action-icon",
              name: "nav/telegram",
              width: 16,
              height: 16
            }),
            _cache[2] || (_cache[2] = createBaseVNode("a", { href: "https://telegram.me//tg_planetavto" }, " Наш телеграм ", -1))
          ])
        ]),
        !unref(isTabletScreen) ? (openBlock(), createElementBlock("ul", _hoisted_5, [
          unref(isCarServicesShow) ? (openBlock(), createElementBlock("li", _hoisted_6, [
            createVNode(_component_nuxt_link, {
              prefetch: false,
              class: "header-active-element__action",
              to: "/car-services/",
              "data-test-id": "header-top-bar-item-car-services"
            }, {
              default: withCtx(() => [..._cache[3] || (_cache[3] = [
                createTextVNode(" Автосервисы ", -1)
              ])]),
              _: 1
            })
          ])) : createCommentVNode("", true),
          createBaseVNode("li", _hoisted_7, [
            createVNode(_component_nuxt_link, {
              prefetch: false,
              class: "header-active-element__action",
              to: "/help/",
              "data-test-id": "header-top-bar-item-help"
            }, {
              default: withCtx(() => [..._cache[4] || (_cache[4] = [
                createTextVNode(" Помощь ", -1)
              ])]),
              _: 1
            })
          ]),
          createBaseVNode("li", _hoisted_8, [
            createVNode(_component_nuxt_link, {
              prefetch: false,
              class: "header-active-element__action",
              to: "/store-and-services/",
              "data-test-id": "header-top-bar-item-store-and-services"
            }, {
              default: withCtx(() => [..._cache[5] || (_cache[5] = [
                createTextVNode(" Пункты выдачи ", -1)
              ])]),
              _: 1
            })
          ]),
          createBaseVNode("li", _hoisted_9, [
            createVNode(_component_nuxt_link, {
              prefetch: false,
              class: "header-active-element__action",
              to: "/help/category/oplata/",
              "data-test-id": "header-top-bar-item-oplata"
            }, {
              default: withCtx(() => [..._cache[6] || (_cache[6] = [
                createTextVNode(" Оплата ", -1)
              ])]),
              _: 1
            })
          ]),
          createBaseVNode("li", _hoisted_10, [
            createVNode(_component_nuxt_link, {
              prefetch: false,
              class: "header-active-element__action",
              to: "/help/shipping-and-payment/",
              "data-test-id": "header-top-bar-item-shipping-and-payment"
            }, {
              default: withCtx(() => [..._cache[7] || (_cache[7] = [
                createTextVNode(" Доставка и самовывоз ", -1)
              ])]),
              _: 1
            })
          ]),
          createBaseVNode("li", _hoisted_11, [
            createVNode(_component_nuxt_link, {
              prefetch: false,
              class: "header-active-element__action",
              to: "/help/purchase-returns/",
              "data-test-id": "header-top-bar-item-purchase-returns"
            }, {
              default: withCtx(() => [..._cache[8] || (_cache[8] = [
                createTextVNode(" Возврат ", -1)
              ])]),
              _: 1
            })
          ]),
          createBaseVNode("li", { class: "header-active-element body-badge-primary-sm" }, [
            createBaseVNode("button", {
              class: "header-active-element__action body-badge-primary-sm",
              "data-test-id": "header-top-bar-item-feedback",
              onClick: openFeedbackModal
            }, " Обратная связь ")
          ])
        ])) : createCommentVNode("", true),
        unref(isTabletScreen) ? (openBlock(), createElementBlock("div", _hoisted_12, [
          createVNode(ViewHeaderHelp, {
            onOpenAside: _cache[0] || (_cache[0] = ($event) => emit("openAside"))
          })
        ])) : createCommentVNode("", true)
      ]);
    };
  }
};
const HeaderTopBar = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["__scopeId", "data-v-729ed074"]]);
const _hoisted_1$1 = { class: "header-mobile-bar" };
const _hoisted_2$1 = { class: "header-mobile-bar__top" };
const _hoisted_3 = { class: "header-mobile-bar__search" };
const _sfc_main$1 = {
  __name: "ViewHeaderMobileBar",
  emits: ["openAside"],
  setup(__props, { emit: __emit }) {
    const emit = __emit;
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$1, [
        createBaseVNode("div", _hoisted_2$1, [
          createVNode(ViewHeaderLogo, { class: "header-mobile-bar__top-logo" }),
          createVNode(ViewHeaderGeolocation, { class: "header-mobile-bar__top-geo" }),
          createVNode(ViewHeaderHelp, {
            class: "header-mobile-bar__top-help body-buttons-secondary-reg",
            onOpenAside: _cache[0] || (_cache[0] = ($event) => emit("openAside"))
          })
        ]),
        createBaseVNode("div", _hoisted_3, [
          createVNode(ViewHeaderSearch)
        ])
      ]);
    };
  }
};
const HeaderMobileBar = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["__scopeId", "data-v-783d3889"]]);
const _hoisted_1 = {
  key: 0,
  class: "container"
};
const _hoisted_2 = {
  key: 1,
  class: "container is-mobile"
};
const MOBILE_HEADER_PULL = 64;
const _sfc_main = {
  __name: "ViewHeader",
  emits: ["selectCity"],
  setup(__props, { emit: __emit }) {
    const ViewHeaderNavigationMenuCategories = defineAsyncComponent(() => __vitePreload(() => import("./ViewHeaderNavigationMenuCategories-DwyujivH.js"), true ? __vite__mapDeps([22,1,2,23,24,25,26,27,28,29,30,31,32,33,34,35,36]) : void 0, import.meta.url));
    const HeaderSidebarsAndNotifications = defineAsyncComponent(() => __vitePreload(() => import("./ViewHeaderSidebarsAndNotifications-fNwoPK7X.js"), true ? __vite__mapDeps([37,1,2,38]) : void 0, import.meta.url));
    const loadedLazy = ref(false);
    const { $device, $disableBodyScroll, $enableBodyScroll } = useNuxtApp();
    const { isMobileScreen } = useClientWidth();
    const searchStore = useSearchStore();
    onMounted(() => {
      requestIdleCallbackSafariAdapter(() => {
        loadedLazy.value = true;
      }, 3e3);
    });
    const emit = __emit;
    const isMobile = computed(() => isMobileScreen.value || $device.isMobile);
    const helpAside = ref(false);
    const openAsideHandler = () => {
      helpAside.value = true;
    };
    const closeAsideHandler = () => {
      helpAside.value = false;
    };
    const showNavigationMenu = ref(false);
    const setShowNavigationMenu = (flag) => {
      showNavigationMenu.value = flag;
      if (flag) {
        $disableBodyScroll();
      } else {
        $enableBodyScroll();
      }
    };
    const clearSearchString = () => {
      searchStore.SET_SEARCH_STRING("");
    };
    const headerRef = useTemplateRef("headerRef");
    const bannerRef = useTemplateRef("bannerRef");
    const notificationsRef = useTemplateRef("notificationsRef");
    const { height: headerHeight } = useElementSize(headerRef);
    const { height: bannerHeight } = useElementSize(bannerRef);
    const { height: notificationsHeight } = useElementSize(notificationsRef);
    watch([headerHeight, bannerHeight, notificationsHeight, isMobile], () => {
      document.documentElement.style.setProperty("--header-height", `${headerHeight.value + bannerHeight.value}px`);
      const stickTop = isMobile.value ? bannerHeight.value - notificationsHeight.value - MOBILE_HEADER_PULL : 0;
      const visibleBottom = Math.max(stickTop + headerHeight.value, bannerHeight.value, 0);
      document.documentElement.style.setProperty("--header-offset", `${visibleBottom}px`);
    });
    return (_ctx, _cache) => {
      const _component_ClientOnly = __nuxt_component_0$1;
      return openBlock(), createElementBlock(Fragment, null, [
        createBaseVNode("div", {
          ref_key: "bannerRef",
          ref: bannerRef,
          class: "site-header__banner"
        }, [
          createVNode(ViewAppSmartBanner)
        ], 512),
        createBaseVNode("header", {
          ref_key: "headerRef",
          ref: headerRef,
          class: normalizeClass({ "is-mobile": unref(isMobile) }),
          style: normalizeStyle({
            "--smart-banner-offset": `${unref(bannerHeight)}px`,
            "--header-notifications-offset": `${unref(notificationsHeight)}px`,
            "--header-mobile-pull": `${MOBILE_HEADER_PULL}px`
          })
        }, [
          createBaseVNode("div", {
            ref_key: "notificationsRef",
            ref: notificationsRef
          }, [
            createVNode(_component_ClientOnly, null, {
              default: withCtx(() => [
                unref(loadedLazy) ? (openBlock(), createBlock(unref(HeaderSidebarsAndNotifications), {
                  key: 0,
                  helpAside: unref(helpAside),
                  onSelectCity: _cache[0] || (_cache[0] = ($event) => emit("selectCity")),
                  onCloseAside: closeAsideHandler
                }, null, 8, ["helpAside"])) : createCommentVNode("", true)
              ]),
              _: 1
            })
          ], 512),
          !unref(isMobile) ? (openBlock(), createElementBlock("div", _hoisted_1, [
            createVNode(HeaderTopBar, { onOpenAside: openAsideHandler }),
            createVNode(HeaderMiddleBar, {
              showNavigationMenu: unref(showNavigationMenu),
              onSetShowNavigationMenu: setShowNavigationMenu
            }, null, 8, ["showNavigationMenu"]),
            createVNode(HeaderBottomBar)
          ])) : (openBlock(), createElementBlock("div", _hoisted_2, [
            createVNode(HeaderMobileBar, { onOpenAside: openAsideHandler })
          ])),
          unref(showNavigationMenu) ? (openBlock(), createBlock(unref(ViewHeaderNavigationMenuCategories), {
            key: 2,
            onCloseMenu: _cache[1] || (_cache[1] = ($event) => {
              setShowNavigationMenu(false);
              clearSearchString();
            })
          })) : createCommentVNode("", true)
        ], 6)
      ], 64);
    };
  }
};
const HeaderDefault = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-942770c2"]]);
export {
  HeaderDefault as H,
  NavBar as N
};
