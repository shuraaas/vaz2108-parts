const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./UiPagination-DQOpUCTH.js","./components-BSfyN-kK.js","./entry-BT7JN4QJ.js","./entry.DbKq0CpN.css","./clientWidth-BOiVn1iI.js","./UiPagination.z_3KpW6H.css","./PageViewCatalogSearchRetailRocketProductItems-Bbrmeu7e.js","./ProductItem-YQrM_8OP.js","./_virtual_public-DGZl7XQh.js","./index-BnLpXmhS.js","./useAction-1qVfefkp.js","./useAction.BGK1Cu5X.css","./ProductItemSales-D2F5jY4H.js","./WidgetYandexSplitBadge-BHPL06pQ.js","./constants-BIv1JlXz.js","./ProductItemSales.CC-42-Qy.css","./index-BnYK4g_T.js","./useGoogleAnalytics-BRZ8UdBL.js","./ProductItem.BgAThycW.css","./ProductItemBanner-BiqYsJwN.js","./NuxtImg-DZ3OL-as.js","./nuxt-link-CYdWmpzJ.js","./Tooltip-BDJjs5Ga.js","./Tooltip.CvRHRvAy.css","./ProductItemBanner.DtjAqmwu.css","./search-TPEEzEBg.js","./useRetailRocketRecommendations-Df66aQXc.js","./composable-ClxeNG9z.js","./PageViewCatalogSearchRetailRocketProductItems.BU1PogAx.css","./PageViewCatalogSearchRetailRocketEmptyProducts-YD1IovkM.js","./PageViewCatalogSearchRetailRocketEmptyProducts.BxjlPtTs.css"])))=>i.map(i=>d[i]);
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "834c4af1-2d13-498d-a3a5-ef77cc9f5775", e._sentryDebugIdIdentifier = "sentry-dbid-834c4af1-2d13-498d-a3a5-ef77cc9f5775");
  } catch (e2) {
  }
})();
import SubcategorySliderInCatalog from "./SubcategorySliderInCatalog-CZ-xD51S.js";
import { aZ as publicAssetsURL, a_ as _export_sfc, b8 as useNuxtApp, bf as useRoute, bp as ref, bS as useGarageStore, cK as useUserStore, bI as watch, cc as onUnmounted, b1 as openBlock, b2 as createElementBlock, b0 as unref, bl as Fragment, b9 as createVNode, bn as withCtx, b4 as createCommentVNode, bo as createTextVNode, bE as UiButton, be as createBlock, b3 as createBaseVNode, bF as __nuxt_component_0, bb as toDisplayString, ba as IconBase, bm as renderList, bR as resolveDynamicComponent, bK as useEventBus, bd as computed, bt as defineAsyncComponent, bu as __vitePreload, cJ as useRetailRocketEvents, bq as useRouter, bh as useInitStore, b6 as withAsyncContext, b7 as useAsyncData, dr as showError, cu as ymGoal, bi as onMounted, bk as useHead, bB as normalizeClass, d6 as getCarName, dy as useWindowSize, dS as checkForArray } from "./entry-BT7JN4QJ.js";
import { u as useClientWidth } from "./clientWidth-BOiVn1iI.js";
import { u as useSearchResultPageStore } from "./search-result-page-C0SHzod9.js";
import SliderViewStory from "./SliderViewStory-Ci8ZGD5I.js";
import LaximoSearchResultCard from "./LaximoSearchResultCard-CdS6Wfyv.js";
import Overlay from "./Overlay-DtcZ04UN.js";
import ProgressBar from "./ProgressBar-D_JI_tQE.js";
import { P as ProductItems } from "./ProductItems-CDB_Mw9X.js";
import { P as ProductItem } from "./ProductItem-YQrM_8OP.js";
import ProductItemBanner from "./ProductItemBanner-BiqYsJwN.js";
import SliderWithGoods from "./SliderWithGoods-B6eyCkfY.js";
import SidebarUtils from "./SidebarUtils-C0Pk-wGf.js";
import { P as PageViewCategories, _ as _sfc_main$3, V as ViewStickySidebar, b as _sfc_main$4, c as createSelectedFiltersFromCatalogUrl, j as buildFilterQueryObject, k as buildFrontQueryParams, i as isRangeFilter, s as selectedValueIdsToSlugs } from "./createSelectedFiltersFromCatalogUrl-CqQT8-Fe.js";
import { g as getCategoriesTree } from "./getCategoriesTree-Bg8QECq8.js";
import { u as useAnyQuery } from "./useAnyQuery-_QlrbvJq.js";
import _sfc_main$6 from "./MainSelectCarModification-4-cGCA4s.js";
import { a as getNumEnding } from "./text-CsB_KjQS.js";
import { s as scrollToElement } from "./scrollToElement-C_kx0Z3Y.js";
import { _ as _sfc_main$5 } from "./Breadcrumbs-BIiUOxPg.js";
import { p as pipe } from "./pipe-CuuNkNOo.js";
import { t as transformParsedQueryValue, a as getParsedQueryValues, g as getPropertiesFromParsedQueryWithArrays } from "./transformParsedQueryValue-CICjMCEC.js";
import { f as fetchCompositeCatalog, F as FILTER_IDS } from "./index-B49CWErJ.js";
import "./SliderCategoryItem-DrwIZpYm.js";
import "./LinkWithDomain-DDmhNreD.js";
import "./nuxt-link-CYdWmpzJ.js";
import "./SnapSlider-Cg-88H1C.js";
import "./index-BnLpXmhS.js";
import "./UiSlider-qQYqs2Vl.js";
import "./_virtual_public-DGZl7XQh.js";
import "./useAction-1qVfefkp.js";
import "./ProductItemSales-D2F5jY4H.js";
import "./WidgetYandexSplitBadge-BHPL06pQ.js";
import "./constants-BIv1JlXz.js";
import "./index-BnYK4g_T.js";
import "./useGoogleAnalytics-BRZ8UdBL.js";
import "./_virtual_public-BDPnv6vO.js";
import "./NuxtImg-DZ3OL-as.js";
import "./Tooltip-BDJjs5Ga.js";
import "./BannerOrderSelectionParts-J9piAXU2.js";
import "./SignInServiceForm-BB_0-tGR.js";
import "./phone-BcW9SW-P.js";
import "./ErrorAlert-CsopN2Hv.js";
import "./UiTabs-CPZOiXXS.js";
import "./UiTextArea-BEs1LENg.js";
import "./PhoneInput-dsFrHLCu.js";
import "./index-BF2idxkc.js";
import "./feedback-form-7KfsWoHE.js";
import "./UiCheckbox-CGMP2rED.js";
import "./UiRadio-DDPflw39.js";
import "./UiInput-D-RqOvKX.js";
import "./UiSwitch-CVjeoeSY.js";
import "./UiSelect-Cb3nBQ8i.js";
import "./getAvailableStores-DiifdrrV.js";
const _imports_0 = publicAssetsURL("/icons/qr-code-icon.svg");
const _hoisted_1$1 = { class: "catalog-search-content" };
const _hoisted_2$1 = { key: 0 };
const _hoisted_3$1 = { key: 1 };
const _hoisted_4$1 = { class: "catalog-search-content__container" };
const _hoisted_5$1 = {
  key: 0,
  class: "catalog-search-content__aside"
};
const _hoisted_6$1 = { class: "catalog-search-content__page-content" };
const _hoisted_7 = {
  key: 1,
  class: "catalog-search-content__not-found"
};
const _hoisted_8 = {
  key: 0,
  class: "catalog-search-content__article-result"
};
const _hoisted_9 = {
  key: 0,
  class: "catalog-search-content__article-result-title"
};
const _hoisted_10 = { class: "body-badge-primary-lg" };
const _hoisted_11 = {
  key: 1,
  class: "catalog-search-content__laximo-search"
};
const _hoisted_12 = { class: "catalog-search-content__laximo-search-content" };
const _hoisted_13 = { class: "catalog-search-content__laximo-search-text body-badge-primary-lg" };
const _hoisted_14 = {
  key: 1,
  class: "catalog-search-content__laximo-items-list"
};
const _hoisted_15 = {
  key: 2,
  class: "catalog-search-content__filters-wrapper"
};
const _hoisted_16 = {
  key: 0,
  class: "catalog-search-content__analogs"
};
const _hoisted_17 = { class: "catalog-search-content__analogs-title body-badge-primary-lg" };
const _hoisted_18 = { class: "catalog-search-content__show-more" };
const _hoisted_19 = {
  key: 0,
  class: "catalog-search-content__loader"
};
const _sfc_main$2 = {
  __name: "PageViewCatalogSearchContent",
  props: {
    params: { type: Object, default: () => ({}) },
    order: {
      type: Object,
      default: () => ({
        type: "desc",
        by: "popularity",
        name: "По популярности"
      })
    },
    page: {
      type: Number,
      default: 1
    },
    categories: {
      type: Array,
      default: () => []
    },
    categorySlug: {
      type: String,
      default: ""
    },
    viewFiltersPayload: {
      type: Object,
      default: null
    },
    viewFiltersKey: {
      type: [String, Number],
      default: 0
    },
    availableFilters: {
      type: Object,
      default: () => ({})
    },
    locationContext: {
      type: Object,
      default: () => ({})
    },
    acceptanceValue: {
      type: String,
      default: ""
    },
    showDesktopViewFilters: {
      type: Boolean,
      default: false
    },
    showMobileViewFilters: {
      type: Boolean,
      default: false
    },
    pageDataLoaded: {
      type: Boolean,
      default: false
    },
    getUrlByPage: {
      type: Function,
      default: () => {
      }
    },
    orderTypes: {
      type: Array,
      default: () => []
    }
  },
  emits: ["showMoreProducts", "goToPage", "resetSelectedCar", "changeFilters", "clearAcceptance", "changeOrder", "selectCategoryNavigation"],
  setup(__props, { emit: __emit }) {
    const Pagination = defineAsyncComponent(() => __vitePreload(() => import("./UiPagination-DQOpUCTH.js"), true ? __vite__mapDeps([0,1,2,3,4,5]) : void 0, import.meta.url));
    const PageViewCatalogSearchRetailRocketProductItems = defineAsyncComponent(() => __vitePreload(() => import("./PageViewCatalogSearchRetailRocketProductItems-Bbrmeu7e.js"), true ? __vite__mapDeps([6,7,2,3,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28]) : void 0, import.meta.url));
    const PageViewCatalogSearchRetailRocketEmptyProducts = defineAsyncComponent(() => __vitePreload(() => import("./PageViewCatalogSearchRetailRocketEmptyProducts-YD1IovkM.js"), true ? __vite__mapDeps([29,2,3,25,26,27,30]) : void 0, import.meta.url));
    const { $device } = useNuxtApp();
    const route = useRoute();
    const bus = useEventBus("showFilterButton");
    const { windowWidth } = useClientWidth();
    const { anyRecsAddToCartClickEvent } = useAnyQuery();
    const emit = __emit;
    const props = __props;
    const isMobileCategoriesShown = ref(false);
    const overlay = ref(false);
    const queryParams = ref(route.query);
    const showSelectionPartsPage = ref(false);
    const nextPageType = ref("showMore");
    const searchDataCopy = ref(null);
    const garageStore = useGarageStore();
    const userStore = useUserStore();
    const searchResultStore = useSearchResultPageStore();
    const productByCurrentArticle = computed(() => searchResultStore.productByCurrentArticle);
    const currentLaximoItem = computed(() => searchResultStore.currentLaximoItem);
    const catalogView = computed(() => userStore.catalogView);
    const setCatalogView = (view) => userStore.SET_CATALOG_VIEW(view);
    const products = computed(() => searchResultStore.products ?? []);
    const searchData = computed(() => searchResultStore.searchData ?? {});
    const analogs = computed(() => searchResultStore.analogs ?? []);
    const laximoItems = computed(() => searchResultStore.laximoItems ?? []);
    const selectedCar = computed(() => garageStore.selectedCar);
    const fetchProductByCurrentArticleAndBrand = (payload) => searchResultStore.fetchProductByCurrentArticleAndBrand(payload);
    const clearStoryArticleSearch = (payload) => searchResultStore.CLEAR_STORY_ARTICLE_SEARCH(payload);
    const setSearchDataValue = (payload) => searchResultStore.SET_SEARCH_VALUE(payload);
    const isMobile = computed(() => {
      return windowWidth.value <= 575 && $device.isMobile;
    });
    const showAnalogsByBrand = computed(() => {
      return queryParams.value.show_analogs_by_brand;
    });
    const otherProducts = computed(() => {
      return searchData.value.other ? searchData.value.other : [];
    });
    const productsByType = computed(() => {
      if (showAnalogsByBrand.value) {
        return productByCurrentArticle.value ?? [];
      }
      return (searchData.value.article_show ? analogs.value : products.value) ?? [];
    });
    const isNothingFound = computed(
      () => props.pageDataLoaded && !products.value.length && !laximoItems.value.length && !otherProducts.value.length && !searchData.value.article_show && !productsByType.value.length
    );
    const categoriesTree = computed(() => getCategoriesTree(props.categories));
    const categoriesRoot = computed(() => ({ children: categoriesTree.value }));
    const notFoundAnalogsText = computed(() => {
      if (showAnalogsByBrand.value) {
        return "Запрошенный артикул";
      } else if (laximoItems.value && laximoItems.value.length) {
        return "Найдены аналоги по запрошенному артикулу";
      } else {
        return "Нет в наличии по запрошенному артикулу";
      }
    });
    const onAddProductToCart = (product) => {
      anyRecsAddToCartClickEvent({
        sku: "instant_search",
        productId: String(product.id),
        price: String(product.price),
        productName: String(product.name)
      });
    };
    watch(showSelectionPartsPage, () => {
      bus.emit("showFilterButton");
    });
    onUnmounted(() => {
      clearStoryArticleSearch();
    });
    const handleClickLaximoItem = async (item) => {
      const { article, brand, title } = item;
      overlay.value = true;
      searchDataCopy.value = searchData.value.searchData;
      const categoryPath = String(props.categorySlug || "").replace(/^\/+|\/+$/g, "");
      await fetchProductByCurrentArticleAndBrand({
        ...item,
        ...queryParams.value,
        slug: categoryPath ? `/${categoryPath}` : "/"
      });
      overlay.value = false;
      queryParams.value = {
        ...queryParams.value,
        show_analogs_by_brand: `${article}_${brand}_${title}`
      };
    };
    const goToBackRoute = () => {
      delete queryParams.value.show_analogs_by_brand;
      queryParams.value = { ...queryParams.value };
      overlay.value = true;
      setSearchDataValue({
        key: "searchData",
        value: searchDataCopy.value
      });
      overlay.value = false;
    };
    const showMoreProducts = () => {
      emit("showMoreProducts");
      nextPageType.value = "showMore";
      queryParams.value = { ...queryParams.value, page: props.page };
    };
    const goToPage = (page) => {
      emit("goToPage", page);
    };
    const unselectCar = () => {
      emit("resetSelectedCar");
    };
    return (_ctx, _cache) => {
      const _component_ClientOnly = __nuxt_component_0;
      return openBlock(), createElementBlock("div", _hoisted_1$1, [
        unref(isMobile) ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
          createVNode(UiButton, {
            class: "catalog-search-content__show-categories-button",
            type: "elevated",
            buttonStyle: "main",
            size: "m",
            isFullSize: "",
            onOnClick: _cache[0] || (_cache[0] = ($event) => isMobileCategoriesShown.value = !unref(isMobileCategoriesShown))
          }, {
            default: withCtx(() => [
              unref(isMobileCategoriesShown) ? (openBlock(), createElementBlock("span", _hoisted_2$1, "Скрыть ")) : createCommentVNode("", true),
              !unref(isMobileCategoriesShown) ? (openBlock(), createElementBlock("span", _hoisted_3$1, "Показать ")) : createCommentVNode("", true),
              _cache[8] || (_cache[8] = createTextVNode("категории ", -1))
            ]),
            _: 1
          }),
          unref(isMobileCategoriesShown) && unref(categoriesTree).length ? (openBlock(), createBlock(PageViewCategories, {
            key: 0,
            category: unref(categoriesRoot),
            selectOnClick: "",
            onSelect: _cache[1] || (_cache[1] = ($event) => _ctx.$emit("selectCategoryNavigation", $event))
          }, null, 8, ["category"])) : createCommentVNode("", true)
        ], 64)) : createCommentVNode("", true),
        createBaseVNode("div", _hoisted_4$1, [
          !unref(isMobile) ? (openBlock(), createElementBlock("aside", _hoisted_5$1, [
            unref(categoriesTree).length ? (openBlock(), createBlock(PageViewCategories, {
              key: 0,
              category: unref(categoriesRoot),
              selectOnClick: "",
              onSelect: _cache[2] || (_cache[2] = ($event) => _ctx.$emit("selectCategoryNavigation", $event))
            }, null, 8, ["category"])) : createCommentVNode("", true),
            createVNode(ViewStickySidebar, { enabled: __props.showDesktopViewFilters }, {
              default: withCtx(() => [
                createVNode(_component_ClientOnly, null, {
                  default: withCtx(() => [
                    __props.showDesktopViewFilters ? (openBlock(), createBlock(_sfc_main$3, {
                      key: __props.viewFiltersKey,
                      initialPayload: __props.viewFiltersPayload || void 0,
                      availableFilters: __props.availableFilters,
                      locationContext: __props.locationContext,
                      acceptanceValue: __props.acceptanceValue,
                      onChange: _cache[3] || (_cache[3] = ($event) => _ctx.$emit("changeFilters", $event)),
                      onClearAcceptance: _cache[4] || (_cache[4] = ($event) => _ctx.$emit("clearAcceptance"))
                    }, null, 8, ["initialPayload", "availableFilters", "locationContext", "acceptanceValue"])) : createCommentVNode("", true)
                  ]),
                  _: 1
                }),
                createVNode(SidebarUtils, { class: "catalog-search-content__utils" })
              ]),
              _: 1
            }, 8, ["enabled"])
          ])) : createCommentVNode("", true),
          createBaseVNode("div", _hoisted_6$1, [
            !__props.pageDataLoaded || unref(overlay) ? (openBlock(), createBlock(Overlay, {
              key: 0,
              margin: unref(isMobile) ? "100%" : "30%"
            }, null, 8, ["margin"])) : createCommentVNode("", true),
            unref(isNothingFound) ? (openBlock(), createElementBlock("div", _hoisted_7, [
              _cache[11] || (_cache[11] = createBaseVNode("p", { class: "catalog-search-content__not-found-title title-h3-cardname-primary" }, " Попробуйте ввести значение иначе ", -1)),
              unref(selectedCar) ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                _cache[10] || (_cache[10] = createBaseVNode("p", { class: "catalog-search-content__not-found-title title-h3-cardname-secondary" }, " или ", -1)),
                createVNode(UiButton, {
                  type: "accent",
                  buttonStyle: "outline",
                  size: "s",
                  onOnClick: unselectCar
                }, {
                  default: withCtx(() => [..._cache[9] || (_cache[9] = [
                    createTextVNode(" Сбросить авто ", -1)
                  ])]),
                  _: 1
                })
              ], 64)) : createCommentVNode("", true),
              createVNode(unref(PageViewCatalogSearchRetailRocketEmptyProducts), {
                class: "catalog-search-content__not-found-rr-items",
                products: unref(productsByType),
                showMethod: unref(catalogView),
                onOnAddProductToCart: onAddProductToCart
              }, null, 8, ["products", "showMethod"])
            ])) : (openBlock(), createElementBlock(Fragment, { key: 2 }, [
              unref(searchData).article_show && !unref(showAnalogsByBrand) ? (openBlock(), createElementBlock("div", _hoisted_8, [
                unref(products).length > 0 ? (openBlock(), createElementBlock("div", _hoisted_9, [
                  _cache[12] || (_cache[12] = createBaseVNode("img", {
                    src: _imports_0,
                    alt: "Запрошенный артикул"
                  }, null, -1)),
                  createBaseVNode("p", _hoisted_10, " Запрошенный артикул " + toDisplayString(unref(route).query.q), 1)
                ])) : createCommentVNode("", true),
                createVNode(ProductItems, {
                  products: unref(products),
                  showMethod: unref(products).length === 1 && !unref(isMobile) ? "list" : "grid"
                }, null, 8, ["products", "showMethod"])
              ])) : createCommentVNode("", true),
              unref(searchData).article_show && unref(laximoItems).length > 0 ? (openBlock(), createElementBlock("div", _hoisted_11, [
                unref(showAnalogsByBrand) ? (openBlock(), createBlock(UiButton, {
                  key: 0,
                  type: "accent",
                  buttonStyle: "outline",
                  size: "s",
                  onOnClick: goToBackRoute
                }, {
                  default: withCtx(() => [..._cache[13] || (_cache[13] = [
                    createTextVNode(" Назад ", -1)
                  ])]),
                  _: 1
                })) : createCommentVNode("", true),
                createBaseVNode("div", _hoisted_12, [
                  createVNode(IconBase, { name: "shop/article" }),
                  createBaseVNode("p", _hoisted_13, toDisplayString(unref(notFoundAnalogsText)), 1)
                ]),
                unref(laximoItems) && unref(laximoItems).length > 0 ? (openBlock(), createElementBlock("div", _hoisted_14, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(unref(showAnalogsByBrand) ? unref(currentLaximoItem) : unref(laximoItems), (item) => {
                    return openBlock(), createBlock(LaximoSearchResultCard, {
                      key: `${item.brand}_${item.article}`,
                      item,
                      showBtn: !unref(showAnalogsByBrand) && (unref(laximoItems).length > 1 || unref(products).length > 0),
                      onClick: handleClickLaximoItem
                    }, null, 8, ["item", "showBtn"]);
                  }), 128))
                ])) : createCommentVNode("", true)
              ])) : createCommentVNode("", true),
              unref(productsByType) && unref(productsByType).length > 0 || unref(products).length > 0 ? (openBlock(), createElementBlock("div", _hoisted_15, [
                unref(searchData).article_show ? (openBlock(), createElementBlock("div", _hoisted_16, [
                  createVNode(IconBase, { name: "shop/analogs" }),
                  createBaseVNode("div", _hoisted_17, " Аналоги " + toDisplayString(unref(showAnalogsByBrand) ? "по запрошенному артикулу " : "и варианты замены"), 1)
                ])) : createCommentVNode("", true),
                createVNode(_component_ClientOnly, null, {
                  default: withCtx(() => [
                    createVNode(_sfc_main$4, {
                      class: "catalog-search-content__filters",
                      sort: __props.order,
                      catalogView: unref(catalogView),
                      showMobileViewFilters: __props.showMobileViewFilters,
                      viewFiltersPayload: __props.viewFiltersPayload,
                      viewFiltersReloadKey: __props.viewFiltersKey,
                      availableFilters: __props.availableFilters,
                      locationContext: __props.locationContext,
                      acceptanceValue: __props.acceptanceValue,
                      "onUpdate:sort": _cache[5] || (_cache[5] = ($event) => _ctx.$emit("changeOrder", $event)),
                      "onUpdate:view": setCatalogView,
                      onChangeFilters: _cache[6] || (_cache[6] = ($event) => _ctx.$emit("changeFilters", $event)),
                      onClearAcceptance: _cache[7] || (_cache[7] = ($event) => _ctx.$emit("clearAcceptance"))
                    }, null, 8, ["sort", "catalogView", "showMobileViewFilters", "viewFiltersPayload", "viewFiltersReloadKey", "availableFilters", "locationContext", "acceptanceValue"])
                  ]),
                  _: 1
                })
              ])) : createCommentVNode("", true),
              createVNode(unref(PageViewCatalogSearchRetailRocketProductItems), {
                products: unref(productsByType),
                showMethod: unref(catalogView),
                onOnAddProductToCart: onAddProductToCart
              }, null, 8, ["products", "showMethod"]),
              !unref(searchData).article_show && unref(searchData).last_page > 1 ? (openBlock(), createElementBlock(Fragment, { key: 3 }, [
                createVNode(ProgressBar, {
                  total: unref(searchData).total,
                  viewed: unref(searchData).to
                }, null, 8, ["total", "viewed"]),
                createBaseVNode("div", _hoisted_18, [
                  createVNode(UiButton, {
                    size: "m",
                    type: "elevated",
                    buttonStyle: "main",
                    onOnClick: showMoreProducts
                  }, {
                    icon_before: withCtx(() => [
                      unref(overlay) ? (openBlock(), createElementBlock("div", _hoisted_19)) : createCommentVNode("", true)
                    ]),
                    default: withCtx(() => [
                      createTextVNode(" " + toDisplayString(unref(overlay) ? "Загрузка" : "Показать ещё"), 1)
                    ]),
                    _: 1
                  })
                ]),
                createVNode(unref(Pagination), {
                  page: +__props.page,
                  lastPage: unref(searchData).last_page || 0,
                  onGoToPage: goToPage
                }, null, 8, ["page", "lastPage"])
              ], 64)) : createCommentVNode("", true),
              unref(otherProducts) && unref(otherProducts).length ? (openBlock(), createBlock(SliderWithGoods, {
                key: 4,
                class: "catalog-search-content__other-products",
                title: "Возможно вы искали"
              }, {
                default: withCtx(() => [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(unref(otherProducts), (product, i) => {
                    return openBlock(), createBlock(resolveDynamicComponent(product.type === "banner" ? ProductItemBanner : ProductItem), {
                      key: product.id || `action-${i}-${product.actionId}`,
                      product,
                      noDatesInButton: true,
                      showMethod: "grid",
                      class: "catalog-search-content__product"
                    }, null, 8, ["product"]);
                  }), 128))
                ]),
                _: 1
              })) : createCommentVNode("", true)
            ], 64))
          ])
        ]),
        createVNode(_component_ClientOnly, null, {
          default: withCtx(() => [
            createVNode(SliderViewStory, { class: "catalog-search-content__other-products" })
          ]),
          _: 1
        })
      ]);
    };
  }
};
const PageViewCatalogSearchContent = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["__scopeId", "data-v-94565ea7"]]);
const SORT_OPTIONS = [
  {
    by: "popularity",
    type: "desc",
    name: "По популярности"
  },
  {
    by: "discount",
    type: "desc",
    name: "По размеру скидки"
  },
  {
    by: "price",
    type: "asc",
    name: "Сначала дешевле"
  },
  {
    by: "price",
    type: "desc",
    name: "Сначала дороже"
  }
];
const SYSTEM_FILTER_IDS = /* @__PURE__ */ new Set([
  FILTER_IDS.price,
  FILTER_IDS.brands,
  FILTER_IDS.promotions,
  FILTER_IDS.fastPickup,
  FILTER_IDS.equipments,
  FILTER_IDS.departments
]);
const EMPTY_VIEW_FILTERS = {
  filters: [],
  selectedFilters: {},
  seoMeta: {},
  facetCombinations: [],
  availableFilters: {}
};
function normalizeCategorySlug(value) {
  return String(value || "").replace(/^\/+|\/+$/g, "");
}
function toCompositeSlug(categorySlug) {
  const path = normalizeCategorySlug(categorySlug);
  return path ? `/${path}` : "/";
}
function readString(value) {
  if (Array.isArray(value)) return readString(value[0]);
  if (value == null || value === false) return "";
  return String(value);
}
function readFlag(value) {
  const raw = readString(value);
  return raw === "1" || raw === "true";
}
function parseRangePair(value) {
  const [minRaw, maxRaw] = value.split("_");
  const min = Number(minRaw);
  const max = Number(maxRaw);
  if (!Number.isFinite(min) || !Number.isFinite(max)) return void 0;
  return { min, max };
}
function asStringList(value) {
  if (Array.isArray(value)) {
    const list = value.map(String).filter(Boolean);
    return list.length ? list : void 0;
  }
  if (typeof value === "string" && value) return [value];
  return void 0;
}
function asNumberList(value) {
  if (!Array.isArray(value)) return void 0;
  const list = value.map(Number).filter(Number.isFinite);
  return list.length ? list : void 0;
}
function parseRouteFilterQuery(query = {}) {
  let parsed = {};
  if (query.param) {
    parsed = pipe(
      getParsedQueryValues,
      transformParsedQueryValue
    )(query.param) || {};
    if (parsed.properties) {
      parsed = getPropertiesFromParsedQueryWithArrays(parsed);
    }
  }
  const ranges = { properties: {} };
  const price = parseRangePair(readString(query.range_price));
  if (price) ranges.price = price;
  Object.entries(query).forEach(([key, raw]) => {
    if (!key.startsWith("range_property_")) return;
    const range = parseRangePair(readString(raw));
    if (!range) return;
    ranges.properties[key.slice("range_property_".length)] = range;
  });
  const stores = readString(query.stores_id).split(",").map((part) => part.trim()).filter(Boolean).map(Number).filter(Number.isFinite);
  return {
    properties: parsed.properties || {},
    ranges,
    brands: asStringList(parsed.brands),
    promotions: asNumberList(parsed.promotions),
    equipments: asNumberList(parsed.equipments),
    stores_id: stores.length ? stores : void 0,
    sale: readFlag(query.sale) || void 0,
    fast_pickup: readFlag(query.fast_pickup) || void 0
  };
}
function propertySelections(filters, selectedFilters) {
  return filters.flatMap((filter) => {
    if (isRangeFilter(filter) || SYSTEM_FILTER_IDS.has(filter.id)) return [];
    const valueSlugs = selectedValueIdsToSlugs(filter, selectedFilters);
    if (!valueSlugs.length && selectedFilters[filter.id] === true) {
      const slug = filter.values[0]?.slug;
      if (!slug) return [];
      return [{
        filterId: filter.id,
        filterSlug: filter.slug || String(filter.id),
        valueSlugs: [slug]
      }];
    }
    if (!valueSlugs.length) return [];
    return [{
      filterId: filter.id,
      filterSlug: filter.slug || String(filter.id),
      valueSlugs
    }];
  });
}
function queryFromSelectedFilters(filters, selectedFilters) {
  return buildFilterQueryObject(
    propertySelections(filters, selectedFilters),
    filters,
    selectedFilters,
    { includeBrands: true }
  );
}
function resolveCar(input) {
  const car = input.car;
  const routeQuery = input.carFromRoute ? input.routeQuery : void 0;
  const modificationId = car?.modification?.id || readString(routeQuery?.modification_id);
  const vin = car?.vin || readString(routeQuery?.vin);
  const regNumber = car?.reg_number || readString(routeQuery?.reg_number);
  return {
    modification_id: modificationId || void 0,
    vin: vin || void 0,
    reg_number: regNumber || void 0
  };
}
function withSelection(payload, filterQuery) {
  const source = payload ?? EMPTY_VIEW_FILTERS;
  return {
    ...source,
    selectedFilters: createSelectedFiltersFromCatalogUrl(source.filters, {
      parsedQuery: filterQuery,
      storeIds: filterQuery.stores_id,
      sale: Boolean(filterQuery.sale),
      fastPickup: Boolean(filterQuery.fast_pickup),
      priceRange: filterQuery.ranges.price
    })
  };
}
function buildSearchRouteQuery({
  q,
  categorySlug,
  page = 1,
  order,
  filterQuery,
  car,
  extra = {}
}) {
  const query = {};
  if (q) query.q = q;
  if (categorySlug) query.category = categorySlug;
  if (filterQuery) {
    buildFrontQueryParams(filterQuery).forEach((part) => {
      const separator = part.indexOf("=");
      const key = part.slice(0, separator);
      const value = part.slice(separator + 1);
      const current = query[key];
      if (current === void 0) query[key] = value;
      else if (Array.isArray(current)) current.push(value);
      else query[key] = [current, value];
    });
  }
  if (page > 1) query.page = String(page);
  if (order?.by && !(order.by === "popularity" && order.type === "desc")) {
    query.order_by = order.by;
    query.order_type = order.type;
  }
  if (car?.vin) query.vin = car.vin;
  if (car?.reg_number) query.reg_number = car.reg_number;
  if (car?.modification_id) query.modification_id = String(car.modification_id);
  const analogs = extra.show_analogs_by_brand;
  if (analogs) query.show_analogs_by_brand = readString(analogs);
  return query;
}
async function requestCatalogSearch(input) {
  const categorySlug = normalizeCategorySlug(input.categorySlug);
  const filterQuery = input.filterQuery ?? parseRouteFilterQuery(input.routeQuery);
  const car = resolveCar(input);
  const page = input.page && input.page > 1 ? input.page : void 0;
  const orderBy = input.order?.by || "popularity";
  const orderType = input.order?.type === "asc" ? "asc" : "desc";
  const withFilters = input.withFilters !== false;
  const withCategories = input.withCategories !== false;
  const withProducts = input.withProducts !== false;
  const productParams = {
    ...filterQuery,
    order_by: orderBy,
    order_type: orderType,
    ...page ? { page } : {},
    ...car.modification_id ? { modification_id: car.modification_id } : {},
    ...car.vin ? { vin: car.vin } : {},
    ...car.reg_number ? { reg_number: car.reg_number } : {}
  };
  const q = input.q?.trim().slice(0, 500);
  const response = await fetchCompositeCatalog({
    slug: toCompositeSlug(categorySlug),
    ...q ? { q } : {},
    with: {
      // В корне (`slug: "/"`) бэкенд категорию не отдаёт — список запроса в recommended_categories.
      ...withCategories && categorySlug ? { categories: {} } : {},
      ...withFilters ? { filters: car.modification_id ? { modification_id: car.modification_id } : {} } : {},
      ...withProducts ? { products: { params: productParams } } : {}
    }
  });
  return {
    products: response && "products" in response ? response.products ?? null : null,
    categories: response && "categories" in response ? response.categories ?? null : null,
    recommendedCategories: response?.recommended_categories ?? [],
    viewFilters: withSelection(
      response && "filters" in response ? response.filters : void 0,
      filterQuery
    ),
    filterQuery,
    categorySlug
  };
}
const _hoisted_1 = { class: "catalog-search" };
const _hoisted_2 = { class: "container" };
const _hoisted_3 = {
  key: 0,
  class: "h2"
};
const _hoisted_4 = {
  key: 1,
  class: "h2"
};
const _hoisted_5 = {
  key: 2,
  class: "h2"
};
const _hoisted_6 = { class: "catalog-search__scm" };
const _sfc_main$1 = {
  __name: "index",
  async setup(__props) {
    let __temp, __restore;
    const { $device } = useNuxtApp();
    const { width } = useWindowSize();
    const { sendSearchEvent } = useAnyQuery();
    const { trackSearch } = useRetailRocketEvents();
    const router = useRouter();
    const route = useRoute();
    const searchResultStore = useSearchResultPageStore();
    const garageStore = useGarageStore();
    const breadcrumbs = [
      { name: "Главная", url: "/" },
      { name: "Результаты поиска", url: "" }
    ];
    const siteUrl = useInitStore().host;
    const hrefCanonical = siteUrl + route.path;
    const searchQuery = computed(() => {
      const value = route.query.q;
      return Array.isArray(value) ? String(value[0] || "") : String(value || "");
    });
    const textQueryDecoded = computed(() => decodeURI(encodeURI(searchQuery.value || "")));
    function readQueryString(value) {
      if (Array.isArray(value)) return String(value[0] || "");
      return value == null ? "" : String(value);
    }
    function orderFromQuery(query) {
      return SORT_OPTIONS.find(
        (item) => item.type === readQueryString(query.order_type) && item.by === readQueryString(query.order_by)
      ) || SORT_OPTIONS[0];
    }
    const order = ref(orderFromQuery(route.query));
    const page = ref(Number(route.query.page) || 1);
    const categorySlug = ref(normalizeCategorySlug(route.query.category));
    const filterQuery = ref(null);
    const viewFiltersPayload = ref(null);
    const viewFiltersKey = ref(0);
    const availableFilters = ref({});
    const compositeCategories = ref(null);
    const recommendedCategories = ref([]);
    const productsCount = ref(0);
    const foundByVin = ref(false);
    const isPageReady = ref(false);
    const loading = ref(false);
    const catalogSearchContentRef = ref(null);
    let requestSeq = 0;
    const { data: catalogSearchData, error, status } = ([__temp, __restore] = withAsyncContext(async () => useAsyncData(
      () => `catalog-search-${searchQuery.value}`,
      async () => {
        const result = await requestCatalogSearch({
          q: searchQuery.value,
          categorySlug: normalizeCategorySlug(route.query.category),
          page: Number(route.query.page) || 1,
          order: orderFromQuery(route.query),
          routeQuery: route.query,
          car: garageStore.selectedCar,
          carFromRoute: true,
          withFilters: false,
          withCategories: false
        });
        const analogs = route.query.show_analogs_by_brand;
        if (analogs) {
          const raw = readQueryString(analogs);
          const [article, brand, title] = raw.split("_");
          await searchResultStore.fetchProductByCurrentArticleAndBrand({
            article,
            brand: brand ? encodeURI(brand) : "",
            title,
            slug: toCompositeSlug(result.categorySlug)
          });
        }
        return result;
      },
      "$EX7WZtuZhm"
      /* nuxt-injected */
    )), __temp = await __temp, __restore(), __temp);
    if (error.value) {
      console.error(error.value);
      throw showError({
        status: 500,
        message: "Не удалось загрузить результаты поиска"
      });
    }
    const searchData = computed(() => searchResultStore.searchData || {});
    const products = computed(() => searchResultStore.products || []);
    const laximoItems = computed(() => searchResultStore.laximoItems || []);
    const selectedCar = computed(() => garageStore.selectedCar);
    const pageDataLoaded = computed(() => status.value !== "pending" && !loading.value);
    const acceptanceValue = computed(
      () => selectedCar.value ? getCarName(selectedCar.value).trim() : ""
    );
    const viewFiltersLocationContext = computed(() => ({
      categorySlug: categorySlug.value,
      // На поиске нет ЧПУ каталога. Иначе значения фильтров станут ссылками на /catalog.
      categoryHasChildren: true,
      isSubdomain: true,
      isAllowedSubdomain: false
    }));
    const showDesktopViewFilters = computed(
      () => !$device.isMobile && Boolean(viewFiltersPayload.value?.filters?.length)
    );
    const showMobileViewFilters = computed(
      () => $device.isMobile && Boolean(viewFiltersPayload.value?.filters?.length)
    );
    function flattenCompositeCategories(node) {
      if (!node?.children?.length) return [];
      const list = [];
      const visit = (nodes, parent) => {
        nodes.forEach((child) => {
          list.push({
            ...child,
            parent: parent || null,
            parent_id: parent?.id ?? child.parent_id
          });
          if (child.children?.length) visit(child.children, child);
        });
      };
      visit(node.children, node);
      return list;
    }
    const categories = computed(() => {
      const fromSearch = searchData.value?.searchData?.categories;
      if (Array.isArray(fromSearch) && fromSearch.length) {
        return checkForArray([...fromSearch]).sort((a, b) => (b.count || 0) - (a.count || 0));
      }
      if (recommendedCategories.value.length) {
        return recommendedCategories.value;
      }
      return flattenCompositeCategories(compositeCategories.value);
    });
    const endingFind = computed(() => {
      const itemsCount = productsCount.value || laximoItems.value?.length || 0;
      const lastTwo = itemsCount % 100;
      const lastOne = itemsCount % 10;
      const isMasculineSingular = lastOne === 1 && (lastTwo < 11 || lastTwo > 19);
      return isMasculineSingular ? "" : "о";
    });
    const anyQueryData = computed(() => {
      const productsIds = [];
      for (let i = 0; i < products.value.length; i++) {
        const id = products.value[i].id;
        if (id != null) productsIds.push(String(id));
      }
      return {
        isFromRedirect: false,
        isZeroQuery: false,
        anyQueryWorked: false,
        searchTerm: textQueryDecoded.value,
        originalSearchTerm: textQueryDecoded.value,
        pageProducts: productsIds,
        pageNumber: page.value
      };
    });
    function carParams() {
      const car = selectedCar.value;
      return {
        vin: car?.vin || void 0,
        reg_number: car?.reg_number || void 0,
        modification_id: car?.modification?.id || void 0
      };
    }
    function applyRouteResult(result) {
      if (!result) return;
      requestSeq += 1;
      loading.value = false;
      filterQuery.value = result.filterQuery;
      categorySlug.value = result.categorySlug;
      order.value = orderFromQuery(route.query);
      page.value = Number(route.query.page) || 1;
      if (result.viewFilters?.filters?.length) {
        viewFiltersPayload.value = result.viewFilters;
        availableFilters.value = result.viewFilters.availableFilters || {};
        viewFiltersKey.value += 1;
      }
      if (result.recommendedCategories?.length) {
        recommendedCategories.value = result.recommendedCategories;
      }
      if (result.categories) {
        compositeCategories.value = result.categories;
      }
      if (result.products) {
        searchResultStore.applyCompositeProducts(result.products);
        productsCount.value = result.products?.total || 0;
      }
      foundByVin.value = Boolean(selectedCar.value?.vin || route.query.vin);
      isPageReady.value = true;
    }
    async function loadFiltersSchema() {
      try {
        const result = await requestCatalogSearch({
          q: searchQuery.value,
          categorySlug: categorySlug.value,
          filterQuery: filterQuery.value,
          routeQuery: filterQuery.value ? void 0 : route.query,
          car: selectedCar.value,
          carFromRoute: !selectedCar.value,
          withFilters: true,
          withCategories: false,
          withProducts: false
        });
        if (!result.viewFilters?.filters?.length) return;
        viewFiltersPayload.value = result.viewFilters;
        availableFilters.value = result.viewFilters.availableFilters || {};
        viewFiltersKey.value += 1;
      } catch (filtersError) {
        console.error(filtersError);
      }
    }
    watch(catalogSearchData, (result) => applyRouteResult(result), { immediate: true });
    async function syncUrl() {
      const scrollY = window.scrollY;
      await router.replace({
        query: buildSearchRouteQuery({
          q: searchQuery.value,
          categorySlug: categorySlug.value,
          page: page.value,
          order: order.value,
          filterQuery: filterQuery.value,
          car: carParams(),
          extra: route.query
        })
      });
      window.scrollTo({ top: scrollY, behavior: "auto" });
    }
    async function loadSearch({ append = false, refreshSchema = false, categorySlug: nextCategory } = {}) {
      const seq = ++requestSeq;
      loading.value = true;
      const slug = nextCategory === void 0 ? categorySlug.value : nextCategory;
      let result;
      try {
        result = await requestCatalogSearch({
          q: searchQuery.value,
          categorySlug: slug,
          page: page.value,
          order: order.value,
          filterQuery: filterQuery.value,
          routeQuery: filterQuery.value ? void 0 : route.query,
          car: selectedCar.value,
          carFromRoute: false
        });
      } catch (loadError) {
        console.error(loadError);
        if (seq === requestSeq && !append) page.value = 1;
        if (seq === requestSeq) loading.value = false;
        isPageReady.value = true;
        return;
      }
      if (seq !== requestSeq) return;
      searchResultStore.applyCompositeProducts(result.products, { append });
      productsCount.value = result.products?.total || productsCount.value;
      compositeCategories.value = result.categories;
      availableFilters.value = result.viewFilters?.availableFilters || {};
      filterQuery.value = result.filterQuery;
      if (nextCategory !== void 0) categorySlug.value = slug;
      foundByVin.value = Boolean(selectedCar.value?.vin);
      if (refreshSchema) {
        if (!append || result.recommendedCategories?.length) {
          recommendedCategories.value = result.recommendedCategories || [];
        }
        viewFiltersPayload.value = result.viewFilters;
        viewFiltersKey.value += 1;
      }
      if (seq === requestSeq) loading.value = false;
      isPageReady.value = true;
      try {
        await syncUrl();
      } catch (navigationError) {
        console.error(navigationError);
      }
    }
    const onViewFiltersChange = async (payload) => {
      filterQuery.value = queryFromSelectedFilters(
        viewFiltersPayload.value?.filters || [],
        payload.selectedFilters
      );
      if (viewFiltersPayload.value) {
        viewFiltersPayload.value = {
          ...viewFiltersPayload.value,
          selectedFilters: payload.selectedFilters
        };
      }
      page.value = 1;
      await loadSearch();
    };
    const selectCategoryNavigation = async (category) => {
      const slug = normalizeCategorySlug(category?.fullpath || category?.slug);
      if (!slug || slug === categorySlug.value) return;
      page.value = 1;
      await loadSearch({ refreshSchema: true, categorySlug: slug });
    };
    const changeOrder = async (nextOrder) => {
      order.value = nextOrder;
      page.value = 1;
      await loadSearch();
    };
    const showMoreProducts = async () => {
      page.value += 1;
      await loadSearch({ append: true });
    };
    const goToPage = async (pageNum) => {
      page.value = parseInt(pageNum, 10) || 1;
      await loadSearch();
      scrollToElement(catalogSearchContentRef.value, -200);
    };
    const resetCar = () => {
      garageStore.selectedCar = null;
    };
    const getUrlByPage = (pageNum) => router.resolve({
      path: "/catalog-search",
      query: buildSearchRouteQuery({
        q: searchQuery.value,
        categorySlug: categorySlug.value,
        page: Number(pageNum) || 1,
        order: order.value,
        filterQuery: filterQuery.value,
        car: carParams(),
        extra: route.query
      })
    }).href;
    watch(selectedCar, (next, prev) => {
      if (next === prev) return;
      page.value = 1;
      foundByVin.value = Boolean(next?.vin);
      loadSearch({ refreshSchema: true });
      ymGoal("Search with selected car");
    });
    watch(searchQuery, async (value, previous) => {
      if (!previous || value === previous) return;
      await sendSearchEvent(anyQueryData.value);
      trackSearch(textQueryDecoded.value);
    });
    onMounted(async () => {
      isPageReady.value = true;
      const car = selectedCar.value;
      if (car?.vin || car?.reg_number || car?.modification?.id) {
        await loadSearch({ refreshSchema: true });
      } else {
        await loadFiltersSchema();
      }
      await sendSearchEvent(anyQueryData.value);
      trackSearch(textQueryDecoded.value);
    });
    useHead({
      title: "Поиск автозапчастей в интернет-магазине Планета Авто",
      meta: [
        {
          name: "description",
          content: "Поиск автомобильных запчастей в интернет-магазине Планета Авто. В наличии огромный ассортимент товаров для автомобилей, гарантируем высокое качество продукции, действует доставка по городу"
        },
        { name: "robots", content: "noindex, nofollow" }
      ],
      link: [
        {
          rel: "canonical",
          href: hrefCanonical
        }
      ]
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createBaseVNode("div", _hoisted_2, [
          createVNode(_sfc_main$5, { items: breadcrumbs }),
          createBaseVNode("div", {
            class: normalizeClass(["catalog-search__data", { "is-hidden": !unref(isPageReady) }])
          }, [
            unref(searchData).total ? (openBlock(), createElementBlock("h2", _hoisted_3, [
              createTextVNode(" Найден" + toDisplayString(unref(endingFind)) + " " + toDisplayString(unref(searchData).total) + " ", 1),
              createBaseVNode("span", null, " товар" + toDisplayString(unref(getNumEnding)(unref(searchData).total)), 1),
              createTextVNode(" " + toDisplayString(unref(foundByVin) ? `для ${unref(getCarName)(unref(selectedCar))}` : ""), 1)
            ])) : unref(laximoItems).length ? (openBlock(), createElementBlock("h2", _hoisted_4, [
              createTextVNode(" Найден" + toDisplayString(unref(endingFind)) + " " + toDisplayString(unref(laximoItems).length) + " ", 1),
              createBaseVNode("span", null, " аналог" + toDisplayString(unref(getNumEnding)(unref(laximoItems).length)), 1),
              createTextVNode(" " + toDisplayString(unref(foundByVin) ? `для ${unref(getCarName)(unref(selectedCar))}` : ""), 1)
            ])) : (openBlock(), createElementBlock("h2", _hoisted_5, " По запросу «" + toDisplayString(unref(textQueryDecoded)) + "» ничего не нашлось " + toDisplayString(unref(foundByVin) ? `для ${unref(getCarName)(unref(selectedCar))}` : "") + " :-( ", 1)),
            (!unref(searchData).article_show || true) && unref(width) < 768 ? (openBlock(), createBlock(unref(SubcategorySliderInCatalog), {
              key: 3,
              class: "catalog-search__list-mobile-categories",
              categories: unref(categories)
            }, null, 8, ["categories"])) : createCommentVNode("", true)
          ], 2),
          createBaseVNode("div", _hoisted_6, [
            createVNode(unref(_sfc_main$6), {
              mainStyleType: "catalog",
              typeFromPage: "CatalogSelectCarModification",
              variant: "white"
            })
          ]),
          createBaseVNode("main", {
            ref_key: "catalogSearchContentRef",
            ref: catalogSearchContentRef,
            class: "catalog-search__catalog"
          }, [
            createVNode(PageViewCatalogSearchContent, {
              order: unref(order),
              page: unref(page),
              categories: unref(categories),
              categorySlug: unref(categorySlug),
              pageDataLoaded: unref(pageDataLoaded),
              orderTypes: unref(SORT_OPTIONS),
              getUrlByPage,
              viewFiltersPayload: unref(viewFiltersPayload),
              viewFiltersKey: unref(viewFiltersKey),
              availableFilters: unref(availableFilters),
              locationContext: unref(viewFiltersLocationContext),
              acceptanceValue: unref(acceptanceValue),
              showDesktopViewFilters: unref(showDesktopViewFilters),
              showMobileViewFilters: unref(showMobileViewFilters),
              onResetSelectedCar: resetCar,
              onClearAcceptance: resetCar,
              onChangeFilters: onViewFiltersChange,
              onChangeOrder: changeOrder,
              onShowMoreProducts: showMoreProducts,
              onGoToPage: goToPage,
              onSelectCategoryNavigation: selectCategoryNavigation
            }, null, 8, ["order", "page", "categories", "categorySlug", "pageDataLoaded", "orderTypes", "viewFiltersPayload", "viewFiltersKey", "availableFilters", "locationContext", "acceptanceValue", "showDesktopViewFilters", "showMobileViewFilters"])
          ], 512)
        ])
      ]);
    };
  }
};
const Page = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["__scopeId", "data-v-72ac6bc8"]]);
const _sfc_main = {
  __name: "catalog-search",
  setup(__props) {
    return (_ctx, _cache) => {
      return openBlock(), createBlock(Page);
    };
  }
};
export {
  _sfc_main as default
};
