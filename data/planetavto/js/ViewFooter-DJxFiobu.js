const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./ViewYRMBanner-95nyIMdm.js","./useYandexRetailMedia-BXPXXpWh.js","./entry-BT7JN4QJ.js","./entry.DbKq0CpN.css"])))=>i.map(i=>d[i]);
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "c8e02c93-6e31-4994-8099-c9ef7f1b5638", e._sentryDebugIdIdentifier = "sentry-dbid-c8e02c93-6e31-4994-8099-c9ef7f1b5638");
  } catch (e2) {
  }
})();
import { b5 as defineComponent, b8 as useNuxtApp, br as useLocationStore, bG as useStoreListStore, cs as useComponentsStore, bJ as useDepartmentsStore, ct as useState, bi as onMounted, b1 as openBlock, b2 as createElementBlock, bl as Fragment, b9 as createVNode, b0 as unref, b3 as createBaseVNode, bB as normalizeClass, bm as renderList, bb as toDisplayString, bn as withCtx, bo as createTextVNode, bW as withModifiers, ba as IconBase, bt as defineAsyncComponent, bu as __vitePreload, bd as computed, cu as ymGoal, bp as ref, a_ as _export_sfc } from "./entry-BT7JN4QJ.js";
import { _ as __nuxt_component_2 } from "./nuxt-link-CYdWmpzJ.js";
import __nuxt_component_0 from "./components-BSfyN-kK.js";
import { _ as _sfc_main$1 } from "./LinkWithDomain-DDmhNreD.js";
import { A as APP_STORE_UNIVERSAL_LINK } from "./landing-DqS7JAM7.js";
import { V as ViewQRCode } from "./ViewQRCode-Gh69rn-8.js";
const PHONE_NUMBER = "8-800-5000-150";
const SOCIAL_LINKS = [
  { name: "vk", icon: "logo/vk", url: "https://vk.com/planetaautorus" },
  { name: "tg", icon: "nav/telegram", url: "https://telegram.me/tg_planetavto" }
];
const FOOTER_LINKS = [
  {
    title: "Помощь",
    links: [
      { url: "/help/shipping-and-payment/", label: "Как сделать заказ" },
      { url: "/help/category/oplata/", label: "Оплата" },
      { url: "/help/shipping-and-payment/", label: "Cамовывоз и доставка" },
      { url: "/help/purchase-returns/", label: "Возврат" }
    ]
  },
  {
    title: "Подробности",
    links: [
      { url: "/about-company/", label: "О компании" },
      { url: "/mag/", label: "Журнал" },
      { url: "/brands/", label: "Бренды" }
    ]
  },
  {
    title: "Больше с планета АВТО",
    links: [
      { url: "/services/kasko/", label: "КАСКО" },
      { url: "/services/osago/", label: "ОСАГО" },
      { url: "/help/loyalty-program/", label: "Карта клиента" },
      { url: "/sales/", label: "Акции и скидки" },
      { url: "/help/", label: "Помощь" }
    ]
  }
];
const APP_LINKS = [
  { id: "app-store", img: "/logo/application-stores/app-store.svg", href: "https://apps.apple.com/kg/app/%D0%BF%D0%BB%D0%B0%D0%BD%D0%B5%D1%82%D0%B0-%D0%B0%D0%B2%D1%82%D0%BE-%D0%B7%D0%B0%D0%BF%D1%87%D0%B0%D1%81%D1%82%D0%B8-%D1%88%D0%B8%D0%BD%D1%8B/id6778712210?l=ru" },
  { id: "google-play", img: "/logo/application-stores/google-play.svg", href: "https://play.google.com/store/apps/details?id=ru.planet.avto" },
  { id: "rustore", img: "/logo/application-stores/rustore.svg", href: "https://www.rustore.ru/catalog/app/ru.planet.avto" }
];
const _hoisted_1 = { class: "footer__container" };
const _hoisted_2 = { class: "footer__wrapper" };
const _hoisted_3 = { class: "footer__columns" };
const _hoisted_4 = { class: "footer__column-title body-badge-primary-lg" };
const _hoisted_5 = { class: "footer__links" };
const _hoisted_6 = { class: "footer__columns" };
const _hoisted_7 = { class: "footer__application-wrapper" };
const _hoisted_8 = { class: "footer__application" };
const _hoisted_9 = { class: "footer__qr" };
const _hoisted_10 = { class: "footer__qr-text" };
const _hoisted_11 = { class: "title-h3-cardname-primary-sm" };
const _hoisted_12 = { class: "footer__application-links" };
const _hoisted_13 = ["onClick"];
const _hoisted_14 = ["src", "alt"];
const _hoisted_15 = { class: "footer__contacts" };
const _hoisted_16 = { class: "footer__info" };
const _hoisted_17 = { class: "footer__links" };
const _hoisted_18 = ["href"];
const _hoisted_19 = { class: "footer__social-links" };
const _hoisted_20 = ["href"];
const _hoisted_21 = { class: "title-h3-cardname-primary-sm text-neutral-secondary" };
const _hoisted_22 = { class: "title-h3-cardname-primary-sm text-neutral-secondary" };
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "ViewFooter",
  props: {
    isCatalog: { type: Boolean }
  },
  setup(__props) {
    const ViewYRMBanner = defineAsyncComponent(() => __vitePreload(() => import("./ViewYRMBanner-95nyIMdm.js"), true ? __vite__mapDeps([0,1,2,3]) : void 0, import.meta.url));
    const { $dayjs } = useNuxtApp();
    const locationStore = useLocationStore();
    const storeListStore = useStoreListStore();
    const componentsStore = useComponentsStore();
    const departmentsStore = useDepartmentsStore();
    const props = __props;
    const location = computed(() => locationStore.userLocation);
    const allPvz = computed(() => departmentsStore.allPvz);
    const showFeedBackForm = () => componentsStore.setVisibleComponent({
      componentName: "feedBackAside",
      status: true,
      selectedForm: null,
      actions: [1, 3, 4]
    });
    const address = computed(() => {
      if (locationStore.isCdek) {
        return Object.values(allPvz.value)?.[0]?.[0]?.location?.address || "";
      }
      return storeListStore.addressByUserLocation;
    });
    const liveLocationLine = computed(() => {
      const city = location.value?.value;
      if (!city) return "";
      return address.value ? `г. ${city}, ${address.value}` : `г. ${city}`;
    });
    const ssrLocationLine = useState("footer-location-line", () => liveLocationLine.value);
    const isLocationHydrated = ref(false);
    onMounted(() => {
      isLocationHydrated.value = true;
    });
    const displayLocationLine = computed(() => isLocationHydrated.value ? liveLocationLine.value : ssrLocationLine.value);
    const openAppDownload = (place, href) => {
      ymGoal("mobile-app-download:" + place);
      if (href) {
        window.open(href, "_blank", "noopener,noreferrer");
      } else {
        window.open(APP_STORE_UNIVERSAL_LINK, "_blank", "noopener,noreferrer");
      }
    };
    return (_ctx, _cache) => {
      const _component_NuxtLink = __nuxt_component_2;
      const _component_NuxtIcon = __nuxt_component_0;
      return openBlock(), createElementBlock(Fragment, null, [
        createVNode(unref(ViewYRMBanner)),
        createBaseVNode("footer", {
          class: normalizeClass(["footer", { "footer--is-catalog": props.isCatalog }])
        }, [
          createBaseVNode("div", _hoisted_1, [
            createBaseVNode("div", _hoisted_2, [
              createBaseVNode("div", _hoisted_3, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(unref(FOOTER_LINKS), (column) => {
                  return openBlock(), createElementBlock("div", {
                    key: column.title
                  }, [
                    createBaseVNode("p", _hoisted_4, toDisplayString(column.title), 1),
                    createBaseVNode("ul", _hoisted_5, [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(column.links, (link) => {
                        return openBlock(), createElementBlock("li", {
                          key: link.url
                        }, [
                          createVNode(_sfc_main$1, {
                            url: link.url,
                            class: "footer__link title-h3-cardname-primary-sm"
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(link.label), 1)
                            ]),
                            _: 2
                          }, 1032, ["url"])
                        ]);
                      }), 128))
                    ])
                  ]);
                }), 128))
              ]),
              createBaseVNode("div", _hoisted_6, [
                createBaseVNode("div", _hoisted_7, [
                  createBaseVNode("div", _hoisted_8, [
                    createBaseVNode("div", _hoisted_9, [
                      createVNode(ViewQRCode, {
                        link: unref(APP_STORE_UNIVERSAL_LINK),
                        alt: "QR-код для скачивания приложения",
                        margin: 0
                      }, null, 8, ["link"])
                    ]),
                    createBaseVNode("div", _hoisted_10, [
                      _cache[2] || (_cache[2] = createBaseVNode("p", { class: "body-badge-primary-lg" }, "Мобильное приложение", -1)),
                      createBaseVNode("p", _hoisted_11, [
                        _cache[1] || (_cache[1] = createTextVNode("Сканируйте код и скачивайте ", -1)),
                        createVNode(_component_NuxtLink, {
                          to: "/app",
                          class: "title-h3-cardname-primary-sm"
                        }, {
                          default: withCtx(() => [..._cache[0] || (_cache[0] = [
                            createTextVNode("наше приложение", -1)
                          ])]),
                          _: 1
                        })
                      ])
                    ])
                  ]),
                  createBaseVNode("div", _hoisted_12, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(unref(APP_LINKS), (item) => {
                      return openBlock(), createElementBlock("button", {
                        key: item.id,
                        class: "footer__application-link",
                        onClick: ($event) => openAppDownload("view-footer-application-" + item.id, item.href)
                      }, [
                        createBaseVNode("img", {
                          class: normalizeClass(`footer__application-img footer__application-img_${item.id}`),
                          src: item.img,
                          alt: item.img
                        }, null, 10, _hoisted_14)
                      ], 8, _hoisted_13);
                    }), 128))
                  ])
                ]),
                createBaseVNode("div", _hoisted_15, [
                  createBaseVNode("div", _hoisted_16, [
                    _cache[5] || (_cache[5] = createBaseVNode("p", { class: "footer__column-title body-badge-primary-lg" }, " Контакты ", -1)),
                    createBaseVNode("ul", _hoisted_17, [
                      createBaseVNode("li", null, [
                        createBaseVNode("a", {
                          href: `tel:${unref(PHONE_NUMBER)}`,
                          class: "footer__link title-h3-cardname-primary-sm"
                        }, [
                          createVNode(_component_NuxtIcon, {
                            size: "20",
                            name: "tabler:phone"
                          }),
                          createTextVNode(" " + toDisplayString(unref(PHONE_NUMBER)), 1)
                        ], 8, _hoisted_18)
                      ]),
                      createBaseVNode("li", _hoisted_19, [
                        createBaseVNode("span", {
                          class: "footer__link title-h3-cardname-primary-sm",
                          onClick: withModifiers(showFeedBackForm, ["prevent"])
                        }, [
                          createVNode(_component_NuxtIcon, {
                            size: "20",
                            name: "tabler:pencil"
                          }),
                          _cache[3] || (_cache[3] = createTextVNode(" Написать обращение ", -1))
                        ]),
                        _cache[4] || (_cache[4] = createBaseVNode("span", { class: "footer__social-links-divider" }, null, -1)),
                        (openBlock(true), createElementBlock(Fragment, null, renderList(unref(SOCIAL_LINKS), (item) => {
                          return openBlock(), createElementBlock("a", {
                            key: item.name,
                            href: item.url,
                            target: "_blank",
                            class: "footer__link"
                          }, [
                            createVNode(IconBase, {
                              width: 20,
                              height: 20,
                              name: item.icon
                            }, null, 8, ["name"])
                          ], 8, _hoisted_20);
                        }), 128))
                      ])
                    ])
                  ]),
                  createBaseVNode("p", _hoisted_21, toDisplayString(unref(displayLocationLine)), 1)
                ])
              ])
            ]),
            createBaseVNode("p", _hoisted_22, " © Планета-АВТО " + toDisplayString(unref($dayjs)().format("YYYY")) + " · Все права защищены ", 1)
          ])
        ], 2)
      ], 64);
    };
  }
});
const ViewFooter = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-520980a0"]]);
export {
  ViewFooter as V
};
