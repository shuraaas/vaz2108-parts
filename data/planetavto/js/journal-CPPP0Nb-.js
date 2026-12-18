!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "67fbb3ad-304e-408b-9ef3-bb4fa8af1546", e._sentryDebugIdIdentifier = "sentry-dbid-67fbb3ad-304e-408b-9ef3-bb4fa8af1546");
  } catch (e2) {
  }
})();
import { a_ as _export_sfc, bf as useRoute, b1 as openBlock, b2 as createElementBlock, bm as renderList, b9 as createVNode, bn as withCtx, b3 as createBaseVNode, bB as normalizeClass, bb as toDisplayString, ba as IconBase, bL as normalizeStyle, b4 as createCommentVNode, bW as withModifiers, b0 as unref, ck as toUrlWithEndSlash, bl as Fragment, be as createBlock, bo as createTextVNode, bq as useRouter, b8 as useNuxtApp, bC as isRef, ci as __nuxt_component_0, bp as ref, bj as navigateTo, cs as useComponentsStore, bi as onMounted, bI as watch, bM as withDirectives, bN as vShow, dv as __nuxt_component_0$1, e1 as magazineCategories, bd as computed, by as provide, bK as useEventBus } from "./entry-BT7JN4QJ.js";
import { H as HeaderDefault, N as NavBar } from "./ViewHeader-CoEIA8y7.js";
import MobileNavigationPage from "./MobileNavigationPage-6L4TAL0R.js";
import { C as CookiesConfirm } from "./CookiesConfirm-CChDw3_X.js";
import { _ as _sfc_main$3 } from "./LinkWithDomain-DDmhNreD.js";
import { u as useClientWidth } from "./clientWidth-BOiVn1iI.js";
import { _ as _sfc_main$4 } from "./Breadcrumbs-BIiUOxPg.js";
import { u as useMagStore } from "./mag-ZT6uodoR.js";
import CommonAsides from "./CommonAsides-DdEJtb1D.js";
import { V as ViewFooter } from "./ViewFooter-DJxFiobu.js";
import { j as journalThemesKey } from "./journalThemes-CvlCDR9P.js";
import "./nuxt-link-CYdWmpzJ.js";
import "./LoginButtonOptions-CEBSGqaT.js";
import "./LoginButtonOptionItem-CCQw-nTa.js";
import "./Sticker-Auwm8DQE.js";
import "./text-CsB_KjQS.js";
import "./AccountShimmer-eXEyhLez.js";
import "./index-BnYK4g_T.js";
import "./search-TPEEzEBg.js";
import "./search-result-page-C0SHzod9.js";
import "./index-B49CWErJ.js";
import "./HorizontalScrollBlock-DEfmo-C6.js";
import "./_virtual_public-DGZl7XQh.js";
import "./useAnyQuery-_QlrbvJq.js";
import "./SelectCity-B1RJQuso.js";
import "./UiInput-D-RqOvKX.js";
import "./PopularCities-DBDHyP_N.js";
import "./interval-CEYNywsx.js";
import "./ViewAppSmartBanner-Ck5Dtgn8.js";
import "./landing-DqS7JAM7.js";
import "./CompanyNameInSearch-Bk-u0lAz.js";
import "./CatalogLinksMobile-BtZroFvy.js";
import "./BannerOrderSelectionParts-J9piAXU2.js";
import "./AlertsNotifications-B6oFZZ7l.js";
import "./BaseToast-DxJjqsXK.js";
import "./BaseToastButton-DgbGQWg9.js";
import "./ReviewForm-Ciyc__rF.js";
import "./ActionsCheckbox-CIyX0RPe.js";
import "./MainSelectCarModification-4-cGCA4s.js";
import "./NewBonusSticker-D6gauCbC.js";
import "./validators-D4P5UPnT.js";
import "./FeedBackAside-DfBogmAN.js";
import "./UiRadio-DDPflw39.js";
import "./lazy-hydrated-component-BC0M_ZN7.js";
import "./components-BSfyN-kK.js";
import "./ViewQRCode-Gh69rn-8.js";
import "./_commonjsHelpers-BO80gtpa.js";
import "./UiLoader-DCAXISIo.js";
const _hoisted_1$2 = {
  key: 0,
  class: "mag-nav__open"
};
const _hoisted_2$2 = {
  key: 0,
  class: "mag-nav__children"
};
const _hoisted_3$2 = {
  key: 1,
  class: "mag-nav__divider"
};
const _sfc_main$2 = {
  __name: "CommonNavigationCategoriesMenuList",
  props: {
    categories: {
      type: Array,
      default: () => []
    },
    activeCategory: {
      type: Object,
      default: () => ({})
    }
  },
  emits: ["select"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const route = useRoute();
    const isPathActive = (url) => {
      const normalize = (path) => path.endsWith("/") ? path : `${path}/`;
      return normalize(route.path) === normalize(url);
    };
    const isBranchOpen = (parent) => props.activeCategory && (props.activeCategory.parentId === parent.id || props.activeCategory.id === parent.id);
    return (_ctx, _cache) => {
      return openBlock(true), createElementBlock(Fragment, null, renderList(__props.categories, (parent, parentIndex) => {
        return openBlock(), createElementBlock("div", {
          key: parent.id,
          class: "mag-nav__group"
        }, [
          createVNode(_sfc_main$3, {
            url: unref(toUrlWithEndSlash)(parent.url),
            onClick: withModifiers(($event) => emit("select", parent), ["prevent"])
          }, {
            default: withCtx(() => [
              createBaseVNode("div", {
                class: normalizeClass(["mag-nav__item title-h3-cardname-secondary", [isPathActive(parent.url) && "nuxt-link-exact-active", { "mag-nav__item--open": isBranchOpen(parent) }]])
              }, [
                createBaseVNode("span", null, toDisplayString(parent.name), 1),
                isBranchOpen(parent) ? (openBlock(), createElementBlock("span", _hoisted_1$2, [
                  createVNode(IconBase, {
                    style: normalizeStyle({ opacity: isBranchOpen(parent) ? 1 : 0 }),
                    width: 20,
                    height: 20,
                    name: "arrows/angle-up"
                  }, null, 8, ["style"])
                ])) : createCommentVNode("", true)
              ], 2)
            ]),
            _: 2
          }, 1032, ["url", "onClick"]),
          isBranchOpen(parent) ? (openBlock(), createElementBlock("div", _hoisted_2$2, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(parent.children, (child) => {
              return openBlock(), createBlock(_sfc_main$3, {
                key: child.id,
                url: unref(toUrlWithEndSlash)(child.url),
                class: normalizeClass([[{ "nuxt-link-exact-active": __props.activeCategory && __props.activeCategory.url === child.url }], "mag-nav__item mag-nav__item--child title-h3-cardname-secondary"]),
                onClick: withModifiers(($event) => emit("select", child, parent), ["prevent"])
              }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(child.name), 1)
                ]),
                _: 2
              }, 1032, ["url", "class", "onClick"]);
            }), 128))
          ])) : createCommentVNode("", true),
          parentIndex !== __props.categories.length - 1 ? (openBlock(), createElementBlock("hr", _hoisted_3$2)) : createCommentVNode("", true)
        ]);
      }), 128);
    };
  }
};
const CategoriesMenuList = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["__scopeId", "data-v-190119d5"]]);
const _hoisted_1$1 = { class: "mag-nav-wrapper" };
const _hoisted_2$1 = { key: 0 };
const _hoisted_3$1 = { class: "mag-nav" };
const _hoisted_4$1 = { class: "mag-nav mag-nav--sheet" };
const _sfc_main$1 = {
  __name: "CommonNavigationCategoriesMenu",
  props: {
    categories: {
      type: Array,
      default: () => []
    },
    activeCategory: {
      type: Object,
      default: () => {
      }
    }
  },
  emits: ["setActiveCategory"],
  setup(__props, { emit: __emit }) {
    const router = useRouter();
    const { $getDomainRoute } = useNuxtApp();
    const emit = __emit;
    const mobileOpen = ref(false);
    const parentClickHandler = (category, parent) => {
      if (category.isNotRoute) {
        emit("setActiveCategory", { category, parent });
      } else {
        if (!category.children?.length || category.hidden) {
          mobileOpen.value = false;
        }
        emit("setActiveCategory", { category, parent });
        const path = toUrlWithEndSlash(category.url || "/");
        const domainRoute = $getDomainRoute(path, false, false);
        if (domainRoute.internal) {
          router.push(path);
          return;
        }
        navigateTo(domainRoute.route, { external: true });
      }
    };
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$1, [
        createBaseVNode("div", {
          class: "mag-nav__mobile-controller body-main-primary",
          onClick: _cache[0] || (_cache[0] = ($event) => mobileOpen.value = true)
        }, [
          __props.activeCategory ? (openBlock(), createElementBlock("span", _hoisted_2$1, toDisplayString(__props.activeCategory.name), 1)) : createCommentVNode("", true),
          createBaseVNode("span", {
            class: normalizeClass(["mag-nav__mobile-controller-icon", [{ "mag-nav__mobile-controller-icon--open": unref(mobileOpen) }]])
          }, [
            createVNode(IconBase, {
              width: 20,
              height: 20,
              name: "arrows/angle-down"
            })
          ], 2)
        ]),
        createBaseVNode("nav", _hoisted_3$1, [
          createVNode(CategoriesMenuList, {
            categories: __props.categories,
            activeCategory: __props.activeCategory,
            onSelect: parentClickHandler
          }, null, 8, ["categories", "activeCategory"])
        ]),
        createVNode(__nuxt_component_0, {
          modelValue: unref(mobileOpen),
          "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => isRef(mobileOpen) ? mobileOpen.value = $event : null),
          type: "bottom",
          title: __props.activeCategory?.name || "Разделы"
        }, {
          default: withCtx(() => [
            createBaseVNode("nav", _hoisted_4$1, [
              createVNode(CategoriesMenuList, {
                categories: __props.categories,
                activeCategory: __props.activeCategory,
                onSelect: parentClickHandler
              }, null, 8, ["categories", "activeCategory"])
            ])
          ]),
          _: 1
        }, 8, ["modelValue", "title"])
      ]);
    };
  }
};
const CategoriesMenu = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["__scopeId", "data-v-ca916292"]]);
const _hoisted_1 = { class: "default-layout" };
const _hoisted_2 = { class: "home-page" };
const _hoisted_3 = { class: "content mt30px" };
const _hoisted_4 = { class: "journal container" };
const _hoisted_5 = {
  key: 1,
  class: "sticky-block"
};
const _hoisted_6 = { style: { "overflow": "auto", "max-width": "100%" } };
const _hoisted_7 = {
  key: 0,
  class: "sticky-block"
};
const _hoisted_8 = { class: "mobile-pages-wrap d-flex flex-column justify-content-between" };
const _sfc_main = {
  __name: "journal",
  setup(__props) {
    const { $api } = useNuxtApp();
    const magStore = useMagStore();
    const componentsStore = useComponentsStore();
    const { isTabletScreen } = useClientWidth();
    const bus = useEventBus("showMobile");
    const footerRef = ref(null);
    provide("footerRef", footerRef);
    const route = useRoute();
    const showSelectionPartsPage = ref(false);
    const showHomePage = ref(true);
    const categories = ref([
      {
        name: "Журнал",
        url: "/mag/",
        slug: "mag",
        prefix_slug: "mag",
        topLevel: true,
        isCategories: true,
        id: 666,
        children: []
      },
      {
        name: "Помощь",
        url: "/help/",
        slug: "help",
        prefix_slug: "help",
        topLevel: true,
        // isNotRoute: true,
        id: 777,
        children: [
          // {
          //   name: 'Безопасность платежей',
          //   url: '/help/confidentiality/',
          //   slug: 'confidentiality',
          //   id: 778,
          //   children: []
          // },
          // {
          //   name: 'Оплата',
          //   url: '/help/payment/',
          //   slug: 'payment',
          //   id: 779,
          //   children: []
          // },
          {
            name: "Условия и способы возврата",
            url: "/help/purchase-returns/",
            slug: "purchase-returns",
            id: 780,
            children: []
          },
          // {
          //   name: 'Реквизиты',
          //   url: '/help/requisites/',
          //   slug: 'requisites',
          //   id: 781,
          //   children: []
          // },
          {
            name: "Условия доставки",
            url: "/help/shipping-and-payment/",
            slug: "shipping-and-payment",
            id: 782,
            children: []
          },
          {
            name: "Карта клиента",
            url: "/help/loyalty-program/",
            slug: "loyalty-program",
            id: 783,
            children: []
          },
          {
            name: "Часто задаваемые вопросы",
            url: "/help/faq/",
            slug: "faq",
            id: 784,
            children: []
          }
        ]
      },
      {
        name: "Программа лояльности",
        url: "/loyalty-program/",
        slug: "loyalty-program",
        prefix_slug: "loyalty-program",
        topLevel: true,
        id: 1200,
        children: []
      },
      {
        name: "Новости",
        url: "/news/",
        slug: "news",
        prefix_slug: "news",
        topLevel: true,
        isCategories: true,
        id: 888,
        children: []
      },
      {
        name: "Правовая информация",
        url: "/legal/",
        slug: "legal",
        prefix_slug: "legal",
        topLevel: true,
        isCategories: true,
        id: 999,
        children: [
          {
            name: "Публичная оферта",
            url: "/legal/oferta/",
            slug: "oferta",
            id: 1e3,
            children: []
          },
          {
            name: "Политика обработки персональных данных",
            url: "/legal/privacy-policy/",
            slug: "privacy-policy",
            id: 1001,
            children: []
          },
          // {
          //   name: 'Пользовательское соглашение',
          //   url: '/legal/terms-of-use/',
          //   slug: 'terms-of-use',
          //   id: 1002,
          //   children: []
          // },
          // {
          //   name: 'Правила применения рекомендательных технологий',
          //   url: '/legal/recommend-tech/',
          //   slug: 'recommend-tech',
          //   id: 1003,
          //   children: []
          // },
          {
            name: "Реквизиты",
            url: "/legal/requisites/",
            slug: "requisites",
            id: 781,
            children: []
          },
          {
            name: "Мобильное приложение: Политика конфиденциальности",
            url: "/legal/mobile-app-privacy-policy/",
            slug: "mobile-app-privacy-policy",
            id: 1111,
            children: []
          },
          {
            name: "Мобильное приложение: Условия использования",
            url: "/legal/mobile-app-terms-of-use/",
            slug: "mobile-app-privacy-policy",
            id: 1112,
            children: []
          },
          {
            name: "Согласие на обработку персональных данных",
            url: "/legal/consent-to-personal-data-processing/",
            slug: "consent-to-personal-data-processing",
            id: 1113,
            children: []
          },
          {
            name: "Удаление аккаунта и персональных данных",
            url: "/legal/account-deletion/",
            slug: "account-deletion",
            id: 1114,
            children: []
          }
        ]
      }
    ]);
    const breadcrumbs = ref([{ name: "Главная", url: "/" }]);
    const journalThemes = ref([]);
    provide(journalThemesKey, journalThemes);
    onMounted(async () => {
      const res = await $api.get(magazineCategories);
      const journalTopCat = categories.value.find((c) => c.url === "mag");
      if (journalTopCat) {
        journalTopCat.children = res;
      }
      const magCategories = res.find((el) => el.prefix_slug === "mag")?.children ?? [];
      const helpCategories = res.find((el) => el.prefix_slug === "help")?.children ?? [];
      const newsCategories = res.find((el) => el.prefix_slug === "news")?.children ?? [];
      const magCats = categories.value.find((c) => c.slug === "mag");
      const helpCats = categories.value.find((c) => c.slug === "help");
      const newsCats = categories.value.find((c) => c.slug === "news");
      if (magCats) {
        magCats.children = magCategories;
      }
      if (helpCats) {
        helpCats.children = helpCategories.concat(helpCats.children);
      }
      if (newsCats) {
        newsCats.children = newsCategories;
      }
      updateCategory();
      bus.on(() => {
        showSelectionPartsPage.value = !showSelectionPartsPage.value;
        showHomePage.value = false;
      });
    });
    const mobileNavPage = computed(() => componentsStore.components.mobileNavPage);
    const isCategoryPage = computed(() => route.name !== "mag-index");
    const activeCategory = computed({
      get() {
        return magStore.activeCategory;
      },
      set(category) {
        magStore.SET_ACTIVE_CATEGORY(JSON.parse(JSON.stringify(category)));
      }
    });
    watch(() => route.path, () => {
      updateCategory();
    });
    const setActiveCategory = async ({ category, parent }) => {
      activeCategory.value = { ...category, parentId: parent?.id };
      if (!categories.value[0].children.length) {
        categories.value[0].children = await $api.get(magazineCategories);
      }
      journalThemes.value = activeCategory.value?.topLevel ? [] : activeCategory.value?.children || [];
    };
    const updateCategory = () => {
      const splittedRoutePath = route.path.split("/").filter(Boolean).filter((c) => c !== "category");
      let parent, child;
      categories.value.forEach((category) => {
        if (category.slug === splittedRoutePath[0]) {
          parent = category;
          if (splittedRoutePath[1]) {
            category.children.forEach((innerCategory) => {
              if (innerCategory.slug === splittedRoutePath[1]) {
                child = innerCategory;
              }
            });
          }
        }
      });
      if (!child) {
        setActiveCategory({ category: parent, parent: null });
      } else {
        setActiveCategory({ category: child, parent });
      }
      buildBreadcrumbs();
    };
    const buildBreadcrumbs = () => {
      const topCategories = {
        mag: { name: "Журнал", url: "/mag/" },
        help: { name: "Помощь", url: "/help/" },
        legal: { name: "Правовая информация", url: "/legal/" },
        "loyalty-program": { name: "Программа лояльности", url: "/loyalty-program/" }
        // news: { name: 'Новости', url: '/news/' }
      };
      breadcrumbs.value = [{ name: "Главная", url: "/" }];
      const splitRoute = (route2, by) => route2.split(by);
      const routePaths = splitRoute(route.path, "/").filter(Boolean);
      const routeRoot = routePaths[0];
      const isArticlePage = route.name.includes("article-slug");
      const activeArticle = magStore.activeArticle;
      const activeCategoryStore = magStore.activeCategory;
      const currentTopCategory = topCategories[routeRoot];
      if (currentTopCategory && currentTopCategory.name !== activeCategory.value?.name) {
        breadcrumbs.value.push(currentTopCategory);
      }
      if (isArticlePage && activeArticle && activeArticle.category) {
        breadcrumbs.value.push({
          name: activeArticle.category.name,
          url: activeArticle.category.url
        });
        breadcrumbs.value.push({
          name: activeArticle.title,
          url: activeArticle.url
        });
      } else if (activeCategoryStore?.name || activeCategory.value?.name) {
        breadcrumbs.value.push({
          name: activeCategoryStore?.name || activeCategory.value?.name,
          url: activeCategoryStore?.url || activeCategory.value?.url
        });
      }
      breadcrumbs.value[breadcrumbs.value.length - 1].url = "";
    };
    return (_ctx, _cache) => {
      const _component_NuxtPage = __nuxt_component_0$1;
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createVNode(HeaderDefault),
        withDirectives(createBaseVNode("div", _hoisted_2, [
          createBaseVNode("div", _hoisted_3, [
            createBaseVNode("div", _hoisted_4, [
              !unref(isTabletScreen) ? (openBlock(), createBlock(_sfc_main$4, {
                key: 0,
                class: "journal-breadcrumbs",
                items: unref(breadcrumbs)
              }, null, 8, ["items"])) : (openBlock(), createElementBlock("div", _hoisted_5, [
                createBaseVNode("div", _hoisted_6, [
                  createVNode(_sfc_main$4, {
                    class: "journal-breadcrumbs",
                    items: unref(breadcrumbs)
                  }, null, 8, ["items"])
                ]),
                createVNode(CategoriesMenu, {
                  activeCategory: unref(activeCategory),
                  categories: unref(categories),
                  class: normalizeClass(["sticky"]),
                  onSetActiveCategory: setActiveCategory
                }, null, 8, ["activeCategory", "categories"])
              ])),
              createBaseVNode("div", {
                class: normalizeClass(["journal-row", [{ "journal-row--category": unref(isCategoryPage) }]])
              }, [
                !unref(isTabletScreen) ? (openBlock(), createElementBlock("div", _hoisted_7, [
                  createVNode(CategoriesMenu, {
                    activeCategory: unref(activeCategory),
                    categories: unref(categories),
                    class: normalizeClass([{ "container": unref(isTabletScreen) }, "sticky"]),
                    onSetActiveCategory: setActiveCategory
                  }, null, 8, ["activeCategory", "categories", "class"])
                ])) : createCommentVNode("", true),
                createVNode(_component_NuxtPage)
              ], 2)
            ])
          ]),
          createBaseVNode("div", {
            ref_key: "footerRef",
            ref: footerRef,
            class: "footer"
          }, [
            createVNode(ViewFooter)
          ], 512)
        ], 512), [
          [vShow, !unref(showSelectionPartsPage)]
        ]),
        createBaseVNode("div", _hoisted_8, [
          unref(mobileNavPage).visible ? (openBlock(), createBlock(unref(MobileNavigationPage), {
            key: 0,
            class: "d-lg-none"
          })) : createCommentVNode("", true),
          unref(isTabletScreen) ? (openBlock(), createBlock(NavBar, { key: 1 })) : createCommentVNode("", true)
        ]),
        createVNode(CommonAsides),
        createVNode(unref(CookiesConfirm))
      ]);
    };
  }
};
const journal = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-4a52f9b5"]]);
export {
  journal as default
};
