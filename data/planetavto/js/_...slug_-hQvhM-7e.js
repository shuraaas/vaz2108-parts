const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./MainSelectCarModification-4-cGCA4s.js","./entry-BT7JN4QJ.js","./entry.DbKq0CpN.css","./index-BnYK4g_T.js","./MainSelectCarModification.C0NmHZbA.css","./Loader-DioYEp3V.js","./Loader.CWE4L_1x.css","./RetailRocketProducts-9irqgaKN.js","./SnapSlider-Cg-88H1C.js","./index-BnLpXmhS.js","./SnapSlider.BEh-c4eH.css","./_virtual_public-DGZl7XQh.js","./ProductItemSales-D2F5jY4H.js","./WidgetYandexSplitBadge-BHPL06pQ.js","./constants-BIv1JlXz.js","./ProductItemSales.CC-42-Qy.css","./useGoogleAnalytics-BRZ8UdBL.js","./useRetailRocketRecommendations-Df66aQXc.js","./RetailRocketProducts.B1IuYDyl.css","./YRMProductItem-CouteGir.js","./useAction-1qVfefkp.js","./useAction.BGK1Cu5X.css","./ProductItem-YQrM_8OP.js","./ProductItem.BgAThycW.css","./YRMProductItem.Dd7bDlfX.css","./UiPagination-DQOpUCTH.js","./components-BSfyN-kK.js","./clientWidth-BOiVn1iI.js","./UiPagination.z_3KpW6H.css","./AsideComponent-B0VxsTBq.js","./_virtual_public-Ca3iWl4_.js","./_virtual_public-BajaPB4Q.js","./_virtual_public-CggNmTrd.js","./AsideComponent.DvmMG6Ad.css","./HalvaInformationBlock--emwy3NI.js","./_virtual_public-Dyqki3lm.js","./DropDownText-gXc1MiUw.js","./DropDownText.bnJYOyTa.css","./text-CsB_KjQS.js","./installments-DKl8k_id.js","./HalvaInformationBlock.CAb1oi5K.css"])))=>i.map(i=>d[i]);
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "d0b29347-9643-48f8-898b-69b26697883d", e._sentryDebugIdIdentifier = "sentry-dbid-d0b29347-9643-48f8-898b-69b26697883d");
  } catch (e2) {
  }
})();
import { ds as parseCatalogUrl, b1 as openBlock, b2 as createElementBlock, b3 as createBaseVNode, b4 as createCommentVNode, bf as useRoute, bk as useHead, bd as computed, cU as toValue, b5 as defineComponent, be as createBlock, bn as withCtx, b0 as unref, bF as __nuxt_component_0, bt as defineAsyncComponent, bu as __vitePreload, a_ as _export_sfc, bB as normalizeClass, bb as toDisplayString, bl as Fragment, bm as renderList, bo as createTextVNode, bp as ref, b9 as createVNode, bM as withDirectives, bN as vShow, bE as UiButton, bj as navigateTo, bI as watch, bi as onMounted, bV as onBeforeUnmount, bR as resolveDynamicComponent, bw as renderSlot, br as useLocationStore, bJ as useDepartmentsStore, bG as useStoreListStore, aY as useRuntimeConfig, cd as defineStore, b8 as useNuxtApp, ce as routes, cJ as useRetailRocketEvents, bh as useInitStore, bg as useCategoriesStore, cK as useUserStore, bS as useGarageStore, bZ as useTemplateRef, ct as useState, b6 as withAsyncContext, b7 as useAsyncData, cR as createError, dt as captureException, cj as nextTick, cu as ymGoal, bK as useEventBus, d6 as getCarName, cs as useComponentsStore, dr as showError, cf as PageRouteSymbol } from "./entry-BT7JN4QJ.js";
import { q as qs } from "./index-_UwGmpiK.js";
import { _ as _sfc_main$l } from "./Breadcrumbs-BIiUOxPg.js";
import { p as pipe } from "./pipe-CuuNkNOo.js";
import { g as getPropertiesFromParsedQueryWithArrays, t as transformParsedQueryValue, a as getParsedQueryValues } from "./transformParsedQueryValue-CICjMCEC.js";
import { g as getParentNode } from "./tree_car_nodes-BBuDcmT9.js";
import { g as getAvailableStores } from "./getAvailableStores-DiifdrrV.js";
import PromoBanner from "./PromoBanner-DyWjVJci.js";
import SubcategorySliderInCatalog from "./SubcategorySliderInCatalog-CZ-xD51S.js";
import { B as BannerOrderSelectionParts } from "./BannerOrderSelectionParts-J9piAXU2.js";
import SliderViewStory from "./SliderViewStory-Ci8ZGD5I.js";
import Overlay from "./Overlay-DtcZ04UN.js";
import { g as getBreadcrumbsJsonld } from "./seo-Bm2MzFHV.js";
import { P as PageViewCategories, _ as _sfc_main$k, V as ViewStickySidebar, g as getSelectedValueIds, a as isSelectedRange, S as SORT_OPTIONS, d as isCatalogPropertyPathResolved, c as createSelectedFiltersFromCatalogUrl, e as isFacetCombinationAllowed, f as getSelectedFacetIds, b as _sfc_main$m, h as buildCatalogFilterLocation } from "./createSelectedFiltersFromCatalogUrl-CqQT8-Fe.js";
import { F as FILTER_IDS, f as fetchCompositeCatalog } from "./index-B49CWErJ.js";
import { u as useAnyQuery } from "./useAnyQuery-_QlrbvJq.js";
import { u as useYandexRetailMedia } from "./useYandexRetailMedia-BXPXXpWh.js";
import { _ as __nuxt_component_2 } from "./nuxt-link-CYdWmpzJ.js";
import { _ as _sfc_main$j } from "./LinkWithDomain-DDmhNreD.js";
import { _ as _imports_0 } from "./_virtual_public-B6h6_r6J.js";
import { _ as __nuxt_component_0$1 } from "./UiSlider-qQYqs2Vl.js";
import { P as ProductItem } from "./ProductItem-YQrM_8OP.js";
import ProductItemBanner from "./ProductItemBanner-BiqYsJwN.js";
import { u as useRetailRocketRecommendations } from "./useRetailRocketRecommendations-Df66aQXc.js";
import { u as useVarioqub } from "./composable-ClxeNG9z.js";
import { Y as YMap } from "./YMap-DK7vfmNR.js";
import { u as useMap, a as usePinia } from "./useMap-D8tzQcnT.js";
import SidebarUtils from "./SidebarUtils-C0Pk-wGf.js";
import __nuxt_component_0$3 from "./components-BSfyN-kK.js";
import { _ as __nuxt_component_0$2 } from "./UiBackButton-CGfIcAFQ.js";
import { a as getNumEnding } from "./text-CsB_KjQS.js";
import { u as useGoogleAnalytics } from "./useGoogleAnalytics-BRZ8UdBL.js";
import { u as useInstallmentsStore } from "./installments-DKl8k_id.js";
import { s as scrollToElement } from "./scrollToElement-C_kx0Z3Y.js";
import "./_commonjsHelpers-BO80gtpa.js";
import "./NuxtImg-DZ3OL-as.js";
import "./SnapSlider-Cg-88H1C.js";
import "./index-BnLpXmhS.js";
import "./Tooltip-BDJjs5Ga.js";
import "./index-BnYK4g_T.js";
import "./SliderCategoryItem-DrwIZpYm.js";
import "./_virtual_public-DGZl7XQh.js";
import "./useAction-1qVfefkp.js";
import "./ProductItemSales-D2F5jY4H.js";
import "./WidgetYandexSplitBadge-BHPL06pQ.js";
import "./constants-BIv1JlXz.js";
import "./_virtual_public-BDPnv6vO.js";
import "./UiTabs-CPZOiXXS.js";
import "./UiCheckbox-CGMP2rED.js";
import "./UiRadio-DDPflw39.js";
import "./UiInput-D-RqOvKX.js";
import "./UiSwitch-CVjeoeSY.js";
import "./UiSelect-Cb3nBQ8i.js";
import "./ymap-transformer-CMcV0iAu.js";
import "./clientWidth-BOiVn1iI.js";
import "./SignInServiceForm-BB_0-tGR.js";
import "./phone-BcW9SW-P.js";
import "./ErrorAlert-CsopN2Hv.js";
import "./UiTextArea-BEs1LENg.js";
import "./PhoneInput-dsFrHLCu.js";
import "./index-BF2idxkc.js";
import "./MainSelectCarModification-4-cGCA4s.js";
import "./feedback-form-7KfsWoHE.js";
const DEFAULT_DOMAIN = "planetavto.ru";
const ENV_HOST_PREFIXES = ["test2.", "dev."];
const domains = {
  "planetavto.ru": {
    allowedAllFacets: true
  },
  "berezovskiy.planetavto.ru": {
    allowedAllFacets: false,
    allowedFacets: []
  },
  "tagil.planetavto.ru": {
    allowedAllFacets: false,
    allowedFacets: []
  },
  "ufa.planetavto.ru": {
    allowedAllFacets: true,
    allowedFacets: []
  },
  "chelyabinsk.planetavto.ru": {
    allowedAllFacets: true,
    allowedFacets: []
  },
  "tumen.planetavto.ru": {
    allowedAllFacets: false,
    allowedFacets: []
  },
  "kazan.planetavto.ru": {
    allowedAllFacets: false,
    allowedFacets: []
  },
  "kurgan.planetavto.ru": {
    allowedAllFacets: false,
    allowedFacets: []
  },
  "omsk.planetavto.ru": {
    allowedAllFacets: false,
    allowedFacets: []
  },
  "perm.planetavto.ru": {
    allowedAllFacets: true,
    allowedFacets: []
  },
  "surgut.planetavto.ru": {
    allowedAllFacets: false,
    allowedFacets: []
  },
  "artemovskiy.planetavto.ru": {
    allowedAllFacets: false,
    allowedFacets: []
  },
  "concept.planetavto.ru": {
    allowedAllFacets: false,
    allowedFacets: []
  }
};
const normalizeDomain = (domain) => {
  let host = String(domain || "").replace(/^https?:\/\//, "").replace(/\/$/, "").replace(/^www\./, "").split(":")[0];
  const prefix = ENV_HOST_PREFIXES.find((item) => host.startsWith(item));
  if (prefix) {
    host = host.slice(prefix.length);
  }
  if (!host || host === "localhost" || host.endsWith(".localhost")) {
    return DEFAULT_DOMAIN;
  }
  return host;
};
const checkFacetPage = (domain, isFacet, isCategory, queryParams) => {
  const host = normalizeDomain(domain);
  const domainData = domains[host] || null;
  if (domainData && queryParams) {
    return { name: "robots", content: "noindex, nofollow" };
  }
  if (isFacet === false && isCategory === false && !queryParams) {
    return {};
  }
  if (!domainData && (isFacet || isCategory)) {
    return {};
  }
  if (domainData && !domainData.allowedAllFacets && isCategory) {
    return {};
  }
  if (domainData && domainData.allowedAllFacets && (isFacet || isCategory)) {
    return {};
  }
  return { name: "robots", content: "noindex, nofollow" };
};
const getObjectKeys = (obj = {}) => {
  if (typeof obj !== "object" || !obj) {
    return [];
  }
  return Object.keys(obj);
};
function getInitialFilters() {
  return {
    ranges: {
      price: {
        value: {}
      }
    },
    properties: [],
    brands: [],
    promotions: [],
    equipments: [],
    sale: false,
    promotion_id: null,
    departments: [],
    fast_pickup: false,
    vin: "",
    reg_number: "",
    modification_id: ""
  };
}
function getPathParamsFromRoute(route) {
  const res = route.path.slice(1, route.path.length - 1).split("/").slice(2);
  return res;
}
class TypeSizesRulesController {
  TYPE_SIZES_FILTER_IDS = [16, 17, 18];
  TYPE_SIZES_FILTER_SLUGS = ["diamyetr-", "profil-", "shirina-mm"];
  TYPE_SIZES_FILTERS_IDS_BY_SLUG = {
    "diamyetr-": 18,
    "profil-": 16,
    "shirina-mm": 17
  };
  DIAMETER_ID = 18;
  DIAMETER_SLUG = "diamyetr-";
  _queryObject = {};
  _selectedFilters = {};
  _queryPath = "";
  _queryString = "";
  constructor(queryObject, queryPath, queryString, selected) {
    this._queryObject = queryObject;
    this._selectedFilters = selected;
    this._queryPath = queryPath;
    this._queryString = queryString;
  }
  get typeSizesLength() {
    return this._selectedFilters.properties.filter(
      (property) => this.TYPE_SIZES_FILTER_IDS.includes(property.id)
    ).reduce((acc, cur) => acc += cur.values.length, 0);
  }
  get isNotThreeTypeSizes() {
    return this.typeSizesLength !== 3;
  }
  get isOnlyDiameter() {
    return this.typeSizesLength === 1 && this._selectedFilters.properties.some(
      (property) => property.id === this.DIAMETER_ID
    );
  }
  check() {
    if (!this.typeSizesLength) {
      return null;
    }
    if (this.isOnlyDiameter || !this.isOnlyDiameter && !this.isNotThreeTypeSizes) {
      return this.pathRender();
    } else {
      return this.queryRender();
    }
  }
  pathRender() {
    return {
      queryPath: this._queryPath,
      queryString: this._queryString,
      queryObject: this._queryObject,
      type: "pathRender"
    };
  }
  queryRender() {
    const queryPathSplitted = this._queryPath.split("/");
    const queryPathSplittedObjectsTypes = [];
    const queryPathSplittedObjectsRest = [];
    queryPathSplitted.forEach((el) => {
      if (typeof el === "string") {
        const splittedParam = el.split("_");
        if (this.TYPE_SIZES_FILTER_SLUGS.includes(splittedParam[0])) {
          queryPathSplittedObjectsTypes.push(splittedParam);
        } else if (splittedParam.length === 2) {
          queryPathSplittedObjectsRest.push(splittedParam);
        } else {
          queryPathSplittedObjectsRest.push([el, ""]);
        }
      }
    });
    const newQueryPath = queryPathSplittedObjectsRest.map((el) => el[1] ? el.join("_") : el[0]).join("/");
    queryPathSplittedObjectsTypes.forEach((el) => {
      this._queryObject.properties[this.TYPE_SIZES_FILTERS_IDS_BY_SLUG[el[0]]] = [
        ...this._queryObject.properties[this.TYPE_SIZES_FILTERS_IDS_BY_SLUG[el[0]]],
        el[1]
      ];
    });
    this._queryString = qs.stringify(this._queryObject);
    return {
      queryPath: newQueryPath,
      queryString: this._queryString,
      queryObject: this._queryObject,
      type: "queryRender"
    };
  }
}
function mutateQueryStringForSEO(queryObject, queryPath, queryString, selected) {
  const result = {};
  const TypeSizesRules = new TypeSizesRulesController(
    queryObject,
    queryPath,
    queryString,
    selected
  );
  const {
    queryPath: newQueryPath,
    queryString: newQueryString,
    queryObject: newQueryObject
  } = TypeSizesRules.check() || {};
  if (newQueryPath !== void 0 && newQueryPath !== null) {
    result.updatedQueryPath = newQueryPath;
  }
  if (newQueryString !== void 0 && newQueryString !== null) {
    result.updatedQueryString = newQueryString;
  }
  if (newQueryObject !== void 0 && newQueryObject !== null) {
    result.updatedQueryObject = newQueryObject;
  }
  return result;
}
function transformPathParamsToObj(res) {
  res = res.reduce(
    (acc, cur) => {
      if (cur.split("_").length > 1) {
        acc.properties[cur.split("_")[0]] = acc.properties[cur.split("_")[0]] ? [cur.split("_")[1], ...acc.properties[cur.split("_")[0]]] : [cur.split("_")[1]];
      } else {
        acc.brands.push(cur);
      }
      return acc;
    },
    { brands: [], properties: {} }
  );
  res.brands = res.brands.filter((o) => !!o);
  return res;
}
const getSortedProperties = (propertiesFromSelected, allFilters) => {
  const sortedProperties = [];
  getObjectKeys(propertiesFromSelected).forEach((el) => {
    sortedProperties.push(el);
  });
  if (sortedProperties.length !== 0 && sortedProperties.length !== 1) {
    sortedProperties.sort((a, b) => {
      const aLink = allFilters.properties.find((el) => el.slug === a);
      const bLink = allFilters.properties.find((el) => el.slug === b);
      if (!aLink || !bLink) {
        return 1;
      }
      if (bLink.sort === aLink.sort) {
        if (a > b) {
          return 1;
        }
        if (b > a) {
          return -1;
        }
        return 0;
      }
      if (bLink.sort > aLink.sort) {
        return -1;
      }
      if (bLink.sort < aLink.sort) {
        return 1;
      }
      return 0;
    });
  }
  return sortedProperties.reduce((acc, key) => {
    const sortedValues = propertiesFromSelected[key].sort();
    acc[key.toString()] = sortedValues;
    return acc;
  }, {});
};
const getCopy = (v) => JSON.parse(JSON.stringify(v));
const generatePath = (arr) => {
  return "/" + arr.filter((el) => !!el).join("/") + "/";
};
function generatePropertyFakeLink(propertyElement, propertyElementValue, theRouteSlug, isSubdomain, isAllowedSubdomain, selectedBrands, _pathParamsString, selectedPropertiesInURL, filters, facet_combinations) {
  const selectedProperties = getCopy(selectedPropertiesInURL);
  if (selectedProperties[propertyElement.slug]) {
    selectedProperties[propertyElement.slug].push(propertyElementValue.slug);
  } else {
    selectedProperties[propertyElement.slug] = [propertyElementValue.slug];
  }
  let isAllowedCombination = false;
  const facetCombinations = facet_combinations || [];
  const propertiesList = filters?.properties || [];
  if (!facetCombinations.length) {
    isAllowedCombination = true;
  } else {
    const selectedFacetProps = [];
    propertiesList.forEach((property) => {
      if (property.use_facet_header) {
        const checkedValues = property.values.filter((v) => selectedProperties[property.slug]?.includes(v.slug));
        if (checkedValues.length) {
          selectedFacetProps.push(property.id);
        }
      }
    });
    if (selectedFacetProps.length === 1) {
      isAllowedCombination = true;
    } else if (selectedFacetProps.length > 1) {
      const selectedSorted = selectedFacetProps.slice().sort((a, b) => a - b).join(",");
      for (const combo of facetCombinations) {
        const comboUnique = combo.filter(
          (id, idx, arr) => arr.indexOf(id) === idx
        );
        const comboSorted = comboUnique.slice().sort((a, b) => a - b).join(",");
        if (selectedSorted === comboSorted) {
          isAllowedCombination = true;
          break;
        }
      }
    }
  }
  if (!isAllowedCombination) {
    return "";
  }
  const sortedProperties = getSortedProperties(selectedProperties, filters);
  const pathParamsArr = [];
  getObjectKeys(sortedProperties).forEach((propertiesKey) => {
    if (selectedProperties[propertiesKey]?.length) {
      selectedProperties[propertiesKey].forEach((propertiesVal) => {
        pathParamsArr.push(`${propertiesKey}_${propertiesVal}`);
      });
    }
  });
  if (isSubdomain && !isAllowedSubdomain || propertyElement.slug === "shirina-mm" || propertyElement.slug === "profil-") {
    return "";
  }
  if (propertyElement.values.filter((el) => el?.checked).length) {
    return "";
  }
  if (selectedBrands.length > 1) {
    return "";
  }
  if (propertyElement.use_facet_header && propertyElement.brand_linking && selectedBrands.length === 1) {
    const brandsAsPaths2 = selectedBrands.map((e) => e.slug).join("/");
    return generatePath(["catalog", theRouteSlug, brandsAsPaths2, ...pathParamsArr]);
  }
  if (propertyElement.id === 17 || propertyElement.id === 16) {
    return generatePath(["catalog", theRouteSlug, "?param=properties-" + propertyElement.id + "-0_" + propertyElementValue.value]);
  }
  if (!propertyElement.use_facet_header) {
    return "";
  }
  if (!propertyElement.brand_linking && selectedBrands.length > 0) {
    return "";
  }
  if (!propertyElementValue.is_active) {
    return "";
  }
  if (propertyElementValue.checked) {
    return "";
  }
  const brandsAsPaths = selectedBrands.map((e) => e.slug).join("/");
  return generatePath(["catalog", theRouteSlug, brandsAsPaths, ...pathParamsArr]);
}
function generateBrandFakeLink(brand, categorySlug, documentPathName, selectedBrands, isSubdomain, isAllowedSubdomain) {
  if (selectedBrands.length) {
    return "";
  }
  if (isSubdomain && !isAllowedSubdomain) {
    return "";
  }
  return "/" + ["catalog", categorySlug, brand.slug].concat(
    documentPathName.replace(/\?.*/, "").split(categorySlug)[1].split("/").filter(Boolean)
  ).join("/") + "/";
}
function updateFakeLinks(filters, category, isSubdomain, isAllowedSubdomain, queryPath, url, facet_combinations = {}) {
  const selectedBrands = filters.brands.filter((el) => el.checked);
  const { properties } = parseCatalogUrl(
    url
  );
  filters.properties = filters.properties.map((property) => {
    const values = property.values.map(
      (value) => ({
        ...value,
        fakeLink: generatePropertyFakeLink(property, value, category.slug, isSubdomain, isAllowedSubdomain, selectedBrands, queryPath, properties, filters, facet_combinations)
      })
    );
    return { ...property, values };
  });
  filters.brands = filters.brands.map((brand) => ({
    ...brand,
    fakeLink: category.children.length ? "" : generateBrandFakeLink(brand, category.slug, url, selectedBrands, isSubdomain, isAllowedSubdomain)
  }));
  return filters;
}
const _hoisted_1$c = {
  itemscope: "",
  itemtype: "https://schema.org/Product"
};
const _hoisted_2$a = ["content"];
const _hoisted_3$8 = ["content"];
const _hoisted_4$6 = ["href"];
const _hoisted_5$3 = {
  key: 0,
  itemprop: "offers",
  itemscope: "",
  itemtype: "https://schema.org/AggregateOffer"
};
const _hoisted_6$2 = ["content"];
const _hoisted_7$1 = ["content"];
const _hoisted_8$1 = ["content"];
const _hoisted_9$1 = ["href"];
const _sfc_main$i = {
  __name: "CommonCatalogMetaCatalog",
  props: {
    categoryMarkupData: {
      type: Object,
      required: true
    }
  },
  setup(__props) {
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$c, [
        createBaseVNode("meta", {
          itemprop: "name",
          content: __props.categoryMarkupData.title
        }, null, 8, _hoisted_2$a),
        createBaseVNode("meta", {
          itemprop: "category",
          content: __props.categoryMarkupData.name
        }, null, 8, _hoisted_3$8),
        createBaseVNode("link", {
          itemprop: "url",
          href: __props.categoryMarkupData.url
        }, null, 8, _hoisted_4$6),
        __props.categoryMarkupData.products && __props.categoryMarkupData.products.length ? (openBlock(), createElementBlock("div", _hoisted_5$3, [
          _cache[0] || (_cache[0] = createBaseVNode("meta", {
            itemprop: "priceCurrency",
            content: "RUB"
          }, null, -1)),
          createBaseVNode("meta", {
            itemprop: "lowPrice",
            content: __props.categoryMarkupData.lowPrice
          }, null, 8, _hoisted_6$2),
          createBaseVNode("meta", {
            itemprop: "highPrice",
            content: __props.categoryMarkupData.highPrice
          }, null, 8, _hoisted_7$1),
          createBaseVNode("meta", {
            itemprop: "offerCount",
            content: __props.categoryMarkupData.offerCount
          }, null, 8, _hoisted_8$1),
          _cache[1] || (_cache[1] = createBaseVNode("link", {
            itemprop: "availability",
            href: "https://schema.org/InStock"
          }, null, -1)),
          createBaseVNode("link", {
            itemprop: "url",
            href: __props.categoryMarkupData.url
          }, null, 8, _hoisted_9$1)
        ])) : createCommentVNode("", true),
        createCommentVNode("", true)
      ]);
    };
  }
};
function usePageSeoHead(deps) {
  const route = useRoute();
  const headTitle = computed(() => {
    const page = Number(toValue(deps.page)) || 0;
    const title = toValue(deps.title) ?? "";
    return page > 1 ? `${title} — страница ${page}` : title;
  });
  const headDescription = computed(() => {
    const page = Number(toValue(deps.page)) || 0;
    const seoDescription = toValue(deps.seoDescription) ?? "";
    return page > 1 ? `${seoDescription} — страница ${page}` : seoDescription;
  });
  const robotsMeta = computed(
    () => checkFacetPage(
      toValue(deps.siteUrl),
      toValue(deps.isFacet),
      toValue(deps.isCategory),
      !!toValue(deps.withQueryParams)
    )
  );
  const canonicalHref = computed(
    () => String(toValue(deps.hrefCanonical) ?? "").replace(/\?.*$/, "")
  );
  const breadcrumbsJsonld = computed(
    () => getBreadcrumbsJsonld(
      (toValue(deps.breadcrumbs) ?? []).map((el) => ({
        name: el.name,
        fullpath: el.url || route.fullPath
      })),
      toValue(deps.siteUrl)
    )
  );
  useHead({
    title: headTitle,
    meta: [
      {
        name: "description",
        content: headDescription
      },
      robotsMeta
    ],
    link: [
      {
        rel: "canonical",
        href: canonicalHref
      }
    ],
    script: [
      {
        type: "application/ld+json",
        innerHTML: breadcrumbsJsonld
      }
    ]
  });
}
const _sfc_main$h = /* @__PURE__ */ defineComponent({
  __name: "PageViewCatalogCarSelect",
  props: {
    type: {},
    category: {}
  },
  setup(__props) {
    const MainSelectCarModification = defineAsyncComponent(() => __vitePreload(() => import("./MainSelectCarModification-4-cGCA4s.js"), true ? __vite__mapDeps([0,1,2,3,4]) : void 0, import.meta.url));
    return (_ctx, _cache) => {
      const _component_ClientOnly = __nuxt_component_0;
      return openBlock(), createBlock(_component_ClientOnly, null, {
        default: withCtx(() => [
          __props.type === "main" ? (openBlock(), createBlock(unref(MainSelectCarModification), {
            key: 0,
            typeFromPage: "MarkModelSelectCarModification",
            mainStyleType: "mark-model",
            variant: "white",
            hideSubmitBtn: true,
            catalogCategory: __props.category || void 0
          }, null, 8, ["catalogCategory"])) : createCommentVNode("", true),
          __props.type === "vin" ? (openBlock(), createBlock(unref(MainSelectCarModification), {
            key: 1,
            typeFromPage: "CatalogSelectCarModification",
            mainStyleType: "catalog",
            variant: "white",
            hideSubmitBtn: true,
            catalogCategory: __props.category || void 0
          }, null, 8, ["catalogCategory"])) : createCommentVNode("", true)
        ]),
        _: 1
      });
    };
  }
});
const _hoisted_1$b = { class: "category-item" };
const _hoisted_2$9 = ["src", "alt"];
const _hoisted_3$7 = { class: "category-item__subcategory-name" };
const _hoisted_4$5 = ["src", "alt"];
const _hoisted_5$2 = { class: "category-item__subcategory-name" };
const _hoisted_6$1 = ["onClick"];
const _sfc_main$g = {
  __name: "CommonCatalogCategoryItem",
  props: {
    subcategory: { type: Object, required: true },
    isCategoryShown: { type: Boolean }
  },
  emits: ["onCategoryClick"],
  setup(__props) {
    const showedSubcategoryIds = ref([]);
    const onSubcategoryShown = (id) => {
      if (showedSubcategoryIds.value?.includes(id)) {
        showedSubcategoryIds.value = showedSubcategoryIds.value.filter((el) => el !== id);
      } else {
        showedSubcategoryIds.value.push(id);
      }
    };
    return (_ctx, _cache) => {
      const _component_nuxt_link = __nuxt_component_2;
      return openBlock(), createElementBlock("div", _hoisted_1$b, [
        __props.subcategory.children.length ? (openBlock(), createElementBlock("div", {
          key: 0,
          class: "category-item__main-category",
          onClick: _cache[0] || (_cache[0] = ($event) => _ctx.$emit("onCategoryClick", __props.subcategory.id))
        }, [
          createBaseVNode("div", {
            class: normalizeClass(["category-item__image-wrap", { "no-image": __props.subcategory.images && !__props.subcategory.images[0] }])
          }, [
            createBaseVNode("img", {
              class: "category-item__image",
              src: __props.subcategory.images && __props.subcategory.images[0] ? __props.subcategory.images[0].url : "/images/no_image_icons/6_8.png",
              alt: __props.subcategory.name
            }, null, 8, _hoisted_2$9)
          ], 2),
          createBaseVNode("p", _hoisted_3$7, toDisplayString(__props.subcategory.name), 1)
        ])) : (openBlock(), createBlock(_component_nuxt_link, {
          key: 1,
          class: "category-item__main-category",
          to: __props.subcategory.fullpath && `/catalog/${__props.subcategory.fullpath}/`
        }, {
          default: withCtx(() => [
            createBaseVNode("div", {
              class: normalizeClass(["category-item__image-wrap", { "no-image": __props.subcategory.images && !__props.subcategory.images[0] }])
            }, [
              createBaseVNode("img", {
                class: "category-item__image",
                src: __props.subcategory.images && __props.subcategory.images[0] ? __props.subcategory.images[0].url : "/images/no_image_icons/6_8.png",
                alt: __props.subcategory.name
              }, null, 8, _hoisted_4$5)
            ], 2),
            createBaseVNode("p", _hoisted_5$2, toDisplayString(__props.subcategory.name), 1)
          ]),
          _: 1
        }, 8, ["to"])),
        __props.isCategoryShown ? (openBlock(true), createElementBlock(Fragment, { key: 2 }, renderList(__props.subcategory.children, (child) => {
          return openBlock(), createElementBlock("div", {
            key: child.id
          }, [
            child.children.length ? (openBlock(), createElementBlock("p", {
              key: 0,
              class: normalizeClass(["category-item__subcategory-name", { "is-opened": unref(showedSubcategoryIds).includes(child.id) }]),
              onClick: ($event) => onSubcategoryShown(child.id)
            }, [
              createTextVNode(toDisplayString(child.description || child.name) + " ", 1),
              _cache[1] || (_cache[1] = createBaseVNode("svg", {
                xmlns: "http://www.w3.org/2000/svg",
                width: "24",
                height: "24",
                fill: "none"
              }, [
                createBaseVNode("path", {
                  fill: "#3A409F",
                  d: "m8.7 11.41 2.6 2.6a1 1 0 0 0 1.4 0l2.6-2.6a1 1 0 0 0-.71-1.7H9.4a1 1 0 0 0-.7 1.7Z"
                })
              ], -1))
            ], 10, _hoisted_6$1)) : (openBlock(), createBlock(_sfc_main$j, {
              key: 1,
              url: child.fullpath && `/catalog/${child.fullpath}/`,
              class: "category-item__subcategory-name"
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(child.name), 1)
              ]),
              _: 2
            }, 1032, ["url"])),
            unref(showedSubcategoryIds).includes(child.id) ? (openBlock(true), createElementBlock(Fragment, { key: 2 }, renderList(child.children, (subcategoryChild) => {
              return openBlock(), createBlock(_sfc_main$j, {
                key: subcategoryChild.id,
                url: subcategoryChild.fullpath && `/catalog/${subcategoryChild.fullpath}/`,
                class: "category-item__subcategory-inner-link"
              }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(subcategoryChild.name), 1)
                ]),
                _: 2
              }, 1032, ["url"]);
            }), 128)) : createCommentVNode("", true)
          ]);
        }), 128)) : createCommentVNode("", true)
      ]);
    };
  }
};
const CategoryItem = /* @__PURE__ */ _export_sfc(_sfc_main$g, [["__scopeId", "data-v-48091740"]]);
const _hoisted_1$a = { class: "category-grid" };
const _sfc_main$f = {
  __name: "CommonCatalogCategoryGrid",
  props: {
    category: { type: Object, required: true }
  },
  setup(__props) {
    const showedCategoryId = ref(null);
    const onCategoryClick = (id) => {
      if (showedCategoryId.value === id) {
        showedCategoryId.value = null;
      } else {
        showedCategoryId.value = id;
      }
    };
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$a, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(__props.category.children, (subcategory) => {
          return openBlock(), createBlock(unref(CategoryItem), {
            key: subcategory.id,
            subcategory,
            isCategoryShown: unref(showedCategoryId) === subcategory.id,
            onOnCategoryClick: onCategoryClick
          }, null, 8, ["subcategory", "isCategoryShown"]);
        }), 128))
      ]);
    };
  }
};
const _sfc_main$e = /* @__PURE__ */ defineComponent({
  __name: "PageViewCatalogCategoryGridBanner",
  props: {
    isFacet: { type: [Boolean, null] }
  },
  setup(__props) {
    return (_ctx, _cache) => {
      return openBlock(), createBlock(_sfc_main$j, {
        isFacet: Boolean(__props.isFacet),
        url: "/catalog-to/",
        class: "catalog-to-banner"
      }, {
        default: withCtx(() => [..._cache[0] || (_cache[0] = [
          createBaseVNode("h3", { class: "catalog-to-banner__title" }, " Каталог техобслуживания ", -1),
          createBaseVNode("p", { class: "catalog-to-banner__text" }, [
            createTextVNode(" Всё необходимое для планового обслуживания автомобиля"),
            createBaseVNode("br"),
            createTextVNode("в одном месте, посмотрите ")
          ], -1)
        ])]),
        _: 1
      }, 8, ["isFacet"]);
    };
  }
});
const PageViewCatalogCategoryGridBanner = /* @__PURE__ */ _export_sfc(_sfc_main$e, [["__scopeId", "data-v-177e9f0b"]]);
const _sfc_main$d = /* @__PURE__ */ defineComponent({
  __name: "PageViewCatalogCategoryGrid",
  props: {
    category: {},
    isFacet: { type: [Boolean, null] }
  },
  setup(__props) {
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock(Fragment, null, [
        createVNode(PageViewCatalogCategoryGridBanner, { isFacet: __props.isFacet }, null, 8, ["isFacet"]),
        createVNode(_sfc_main$f, { category: __props.category }, null, 8, ["category"])
      ], 64);
    };
  }
});
const _hoisted_1$9 = { class: "product-category-description" };
const _hoisted_2$8 = ["innerHTML"];
const _hoisted_3$6 = ["innerHTML"];
const _sfc_main$c = /* @__PURE__ */ defineComponent({
  __name: "PageViewCatalogDescription",
  props: {
    description: {}
  },
  setup(__props) {
    const props = __props;
    const showFullDescription = ref(false);
    const shortDescription = computed(() => {
      return props.description.substr(0, props.description.indexOf("<h2>") - 1) || "";
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$9, [
        !unref(showFullDescription) ? (openBlock(), createElementBlock("div", {
          key: 0,
          class: "container mt80px",
          innerHTML: unref(shortDescription)
        }, null, 8, _hoisted_2$8)) : createCommentVNode("", true),
        withDirectives(createBaseVNode("div", {
          class: "container mt80px",
          innerHTML: __props.description
        }, null, 8, _hoisted_3$6), [
          [vShow, unref(showFullDescription)]
        ]),
        !unref(showFullDescription) ? (openBlock(), createElementBlock("div", {
          key: 1,
          class: "d-flex category-description-toggle",
          onClick: _cache[0] || (_cache[0] = ($event) => showFullDescription.value = true)
        }, [..._cache[2] || (_cache[2] = [
          createBaseVNode("span", null, "Развернуть описание", -1),
          createBaseVNode("img", {
            src: _imports_0,
            alt: "",
            class: "show-more-list-links"
          }, null, -1)
        ])])) : (openBlock(), createElementBlock("div", {
          key: 2,
          class: "d-flex category-description-toggle",
          onClick: _cache[1] || (_cache[1] = ($event) => showFullDescription.value = false)
        }, [..._cache[3] || (_cache[3] = [
          createBaseVNode("span", null, "Скрыть описание", -1),
          createBaseVNode("img", {
            src: _imports_0,
            alt: "",
            class: "hide-list-links"
          }, null, -1)
        ])]))
      ]);
    };
  }
});
const _hoisted_1$8 = {
  key: 0,
  style: { "position": "relative", "z-index": "1", "padding": "20px 0", "display": "flex", "justify-content": "center" }
};
const _hoisted_2$7 = {
  key: 1,
  class: "w-100 no-goods text-center mt10px"
};
const _hoisted_3$5 = {
  key: 2,
  class: "w-100 no-goods text-center mt10px"
};
const _hoisted_4$4 = {
  key: 3,
  class: "catalog__no-products-by-car"
};
const _hoisted_5$1 = { class: "catalog__no-products-by-car-text" };
const _sfc_main$b = /* @__PURE__ */ defineComponent({
  __name: "PageViewCatalogEmpty",
  props: {
    reason: {}
  },
  emits: ["reset", "expert"],
  setup(__props, { emit: __emit }) {
    const Loader = defineAsyncComponent(() => __vitePreload(() => import("./Loader-DioYEp3V.js"), true ? __vite__mapDeps([5,1,2,6]) : void 0, import.meta.url));
    const emit = __emit;
    return (_ctx, _cache) => {
      return __props.reason === "loading" ? (openBlock(), createElementBlock("div", _hoisted_1$8, [
        createVNode(unref(Loader))
      ])) : __props.reason === "no-category" ? (openBlock(), createElementBlock("div", _hoisted_2$7, [..._cache[3] || (_cache[3] = [
        createBaseVNode("p", { class: "h3 mb10px" }, " В данной категории нет товаров ", -1)
      ])])) : __props.reason === "no-params" ? (openBlock(), createElementBlock("div", _hoisted_3$5, [
        _cache[5] || (_cache[5] = createBaseVNode("p", { class: "h3 mb10px" }, " Нет товаров с такими параметрами ", -1)),
        _cache[6] || (_cache[6] = createBaseVNode("p", { class: "title-h3-cardname-secondary" }, " Попробуйте изменить настройку фильтров ", -1)),
        _cache[7] || (_cache[7] = createBaseVNode("p", { class: "title-h3-cardname-secondary mt10px" }, " или ", -1)),
        createVNode(UiButton, {
          class: "catalog__no-products-by-car-reset-button",
          type: "subdued",
          buttonStyle: "main",
          size: "xs",
          onOnClick: _cache[0] || (_cache[0] = ($event) => emit("reset"))
        }, {
          default: withCtx(() => [..._cache[4] || (_cache[4] = [
            createTextVNode(" Сбросить все фильтры ", -1)
          ])]),
          _: 1
        })
      ])) : __props.reason === "no-car" ? (openBlock(), createElementBlock("div", _hoisted_4$4, [
        _cache[10] || (_cache[10] = createBaseVNode("p", { class: "catalog__no-products-by-car-title" }, " Нет товаров под выбранный автомобиль ", -1)),
        createBaseVNode("p", _hoisted_5$1, [
          createBaseVNode("button", {
            class: "catalog__no-products-by-car-expert-button",
            type: "button",
            onClick: _cache[1] || (_cache[1] = ($event) => emit("expert"))
          }, " Создать заявку эксперту "),
          _cache[8] || (_cache[8] = createBaseVNode("span", null, "Планеты Авто", -1))
        ]),
        _cache[11] || (_cache[11] = createBaseVNode("p", { class: "catalog__no-products-by-car-text" }, " или ", -1)),
        createVNode(UiButton, {
          class: "catalog__no-products-by-car-reset-button",
          type: "subdued",
          buttonStyle: "main",
          size: "xs",
          onOnClick: _cache[2] || (_cache[2] = ($event) => emit("reset"))
        }, {
          default: withCtx(() => [..._cache[9] || (_cache[9] = [
            createTextVNode(" Сбросить выбранный автомобиль ", -1)
          ])]),
          _: 1
        })
      ])) : createCommentVNode("", true);
    };
  }
});
const PageViewCatalogEmpty = /* @__PURE__ */ _export_sfc(_sfc_main$b, [["__scopeId", "data-v-d586d907"]]);
const _hoisted_1$7 = ["href"];
const _hoisted_2$6 = { class: "facet-chip__label" };
const _sfc_main$a = /* @__PURE__ */ defineComponent({
  __name: "FacetChip",
  props: {
    label: {},
    url: {}
  },
  emits: ["click"],
  setup(__props, { emit: __emit }) {
    const emit = __emit;
    const onClick = (e) => {
      e.preventDefault();
      e.stopPropagation();
      emit("click", e);
    };
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("a", {
        href: __props.url,
        class: "facet-chip title-h3-cardname-primary",
        onClick
      }, [
        createBaseVNode("span", _hoisted_2$6, toDisplayString(__props.label), 1)
      ], 8, _hoisted_1$7);
    };
  }
});
const FacetChip = /* @__PURE__ */ Object.assign(_export_sfc(_sfc_main$a, [["__scopeId", "data-v-d6c362c0"]]), { __name: "AppFacetChip" });
function getCatalogPopularFacetUrl(item, options) {
  if (!options.isSubdomain || options.isAllowedSubdomain) {
    return `/catalog/${item.url}`;
  }
  const query = item.properties.map(
    (property, index) => `param=${property.type === "prop" ? "properties" : "brands"}${property.type === "prop" ? `-${property.name}` : ""}-${index}_${property.val}`
  ).join("&");
  return `/catalog/${options.categorySlug}/?${query}`;
}
const _sfc_main$9 = /* @__PURE__ */ defineComponent({
  __name: "PageViewCatalogPopularFacets",
  props: {
    facets: {},
    categorySlug: {},
    isSubdomain: { type: Boolean },
    isAllowedSubdomain: { type: Boolean }
  },
  setup(__props) {
    const props = __props;
    const facetKey = computed(() => (props.facets ?? []).map((item) => item.url).join("|"));
    const facetUrl = (item) => getCatalogPopularFacetUrl(item, {
      isSubdomain: props.isSubdomain,
      isAllowedSubdomain: props.isAllowedSubdomain,
      categorySlug: props.categorySlug
    });
    const openFacet = (item) => {
      const url = facetUrl(item);
      if (props.isSubdomain && !props.isAllowedSubdomain) {
        document.location.href = document.location.origin + url;
        return;
      }
      navigateTo(url);
    };
    return (_ctx, _cache) => {
      return __props.facets?.length ? (openBlock(), createBlock(__nuxt_component_0$1, {
        key: unref(facetKey),
        options: {
          slides: {
            perView: "auto",
            spacing: 12
          }
        },
        class: "popular-facet-slider"
      }, {
        default: withCtx(({ slideClass }) => [
          (openBlock(true), createElementBlock(Fragment, null, renderList(__props.facets, (item) => {
            return openBlock(), createElementBlock("div", {
              key: item.url,
              class: normalizeClass(slideClass)
            }, [
              createVNode(FacetChip, {
                label: item.name,
                url: facetUrl(item),
                onClick: ($event) => openFacet(item)
              }, null, 8, ["label", "url", "onClick"])
            ], 2);
          }), 128))
        ]),
        _: 1
      })) : createCommentVNode("", true);
    };
  }
});
const _sfc_main$8 = /* @__PURE__ */ defineComponent({
  __name: "PageViewCatalogRetailRocketProducts",
  props: {
    categoryId: {
      type: String,
      default: ""
    }
  },
  emits: ["ready"],
  setup(__props, { emit: __emit }) {
    const RetailRocketProducts = defineAsyncComponent(() => __vitePreload(() => import("./RetailRocketProducts-9irqgaKN.js"), true ? __vite__mapDeps([7,8,1,2,9,10,11,12,13,14,15,16,17,18]) : void 0, import.meta.url));
    const { getPersonalRecommendationsByCategory, getPopularInCategory } = useRetailRocketRecommendations();
    const { flags } = useVarioqub();
    const props = __props;
    const emit = __emit;
    const products = ref([]);
    const sliderTitle = ref("");
    const sliderBlockId = ref("");
    watch(products, (list) => {
      if (list.length) emit("ready");
    });
    onMounted(async () => {
      if (flags.value.rrCategoryPageRecom !== "false") {
        try {
          const personalRecommendationsRes = await getPersonalRecommendationsByCategory(props.categoryId);
          if (personalRecommendationsRes?.products.length) {
            products.value = personalRecommendationsRes.products;
            sliderTitle.value = "Персональные рекомендации в категории";
            sliderBlockId.value = "Web/category/personalCompositeForCategory";
          } else {
            const popularProductsRes = await getPopularInCategory(props.categoryId);
            products.value = popularProductsRes?.products ?? [];
            sliderTitle.value = "Популярные товары в категории";
            sliderBlockId.value = "Web/category/popular";
          }
        } catch (e) {
          console.error("RetailRocket Web/category ERROR", e);
        }
      }
    });
    return (_ctx, _cache) => {
      return unref(products) && unref(products).length ? (openBlock(), createBlock(unref(RetailRocketProducts), {
        key: 0,
        products: unref(products),
        sliderTitle: unref(sliderTitle),
        sliderBlockId: unref(sliderBlockId)
      }, null, 8, ["products", "sliderTitle", "sliderBlockId"])) : createCommentVNode("", true);
    };
  }
});
const _hoisted_1$6 = {
  key: 0,
  class: "product-items__retail-rocket"
};
const _sfc_main$7 = /* @__PURE__ */ defineComponent({
  __name: "PageViewCatalogRetailRocketProductItems",
  props: {
    showMethod: {
      type: String,
      default: "grid"
    },
    fixed: {
      type: Boolean,
      default: false
    },
    isProductPage: {
      type: Boolean,
      default: false
    },
    products: {
      type: Array,
      default: () => []
    },
    isYRM: {
      type: Boolean,
      default: false
    },
    categoryId: {
      type: String,
      required: true
    }
  },
  emits: ["onAddProductToCart", "onProductClick", "onWishlistClick", "onComparissonClick"],
  setup(__props) {
    const YRMProductItem = defineAsyncComponent(() => __vitePreload(() => import("./YRMProductItem-CouteGir.js"), true ? __vite__mapDeps([19,11,1,2,9,20,21,12,13,14,15,22,3,16,23,24]) : void 0, import.meta.url));
    const props = __props;
    const gridRef = ref(null);
    const columnsCount = ref(3);
    const columnsReady = ref(false);
    const retailRocketVisible = ref(false);
    let resizeObserver = null;
    const updateColumnsCount = () => {
      if (!gridRef.value) return;
      const cols = getComputedStyle(gridRef.value).gridTemplateColumns.split(" ").filter(Boolean);
      columnsCount.value = cols.length || 1;
    };
    onMounted(() => {
      updateColumnsCount();
      if (!gridRef.value) return;
      columnsReady.value = true;
      resizeObserver = new ResizeObserver(() => updateColumnsCount());
      resizeObserver.observe(gridRef.value);
    });
    onBeforeUnmount(() => {
      resizeObserver?.disconnect();
    });
    const insertAfterIndex = computed(() => columnsCount.value * 3);
    const firstPart = computed(() => props.products.slice(0, insertAfterIndex.value));
    const secondPart = computed(() => props.products.slice(insertAfterIndex.value));
    const showRetailRocket = computed(
      () => columnsReady.value && !!props.categoryId && props.products.length > insertAfterIndex.value
    );
    watch(showRetailRocket, (show) => {
      if (!show) retailRocketVisible.value = false;
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        ref_key: "gridRef",
        ref: gridRef,
        class: normalizeClass(["product-items", {
          "is-product-page": __props.isProductPage,
          "is-fixed": __props.fixed,
          "is-list": __props.showMethod === "list"
        }])
      }, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(unref(firstPart), (product, i) => {
          return openBlock(), createBlock(resolveDynamicComponent(product.type === "banner" ? ProductItemBanner : __props.isYRM ? unref(YRMProductItem) : ProductItem), {
            key: product.id || `action-${i}-${product.actionId}`,
            product,
            showMethod: __props.showMethod,
            onOnAddProductToCart: ($event) => _ctx.$emit("onAddProductToCart", product),
            onOnProductClick: ($event) => _ctx.$emit("onProductClick", product),
            onOnWishlistClick: ($event) => _ctx.$emit("onWishlistClick", product),
            onOnComparissonClick: ($event) => _ctx.$emit("onComparissonClick", product)
          }, null, 40, ["product", "showMethod", "onOnAddProductToCart", "onOnProductClick", "onOnWishlistClick", "onOnComparissonClick"]);
        }), 128)),
        unref(showRetailRocket) ? withDirectives((openBlock(), createElementBlock("div", _hoisted_1$6, [
          createVNode(_sfc_main$8, {
            categoryId: __props.categoryId,
            onReady: _cache[0] || (_cache[0] = ($event) => retailRocketVisible.value = true)
          }, null, 8, ["categoryId"])
        ], 512)), [
          [vShow, unref(retailRocketVisible)]
        ]) : createCommentVNode("", true),
        (openBlock(true), createElementBlock(Fragment, null, renderList(unref(secondPart), (product, i) => {
          return openBlock(), createBlock(resolveDynamicComponent(product.type === "banner" ? ProductItemBanner : __props.isYRM ? unref(YRMProductItem) : ProductItem), {
            key: product.id || `action-${unref(insertAfterIndex) + i}-${product.actionId}`,
            product,
            showMethod: __props.showMethod,
            onOnAddProductToCart: ($event) => _ctx.$emit("onAddProductToCart", product),
            onOnProductClick: ($event) => _ctx.$emit("onProductClick", product),
            onOnWishlistClick: ($event) => _ctx.$emit("onWishlistClick", product),
            onOnComparissonClick: ($event) => _ctx.$emit("onComparissonClick", product)
          }, null, 40, ["product", "showMethod", "onOnAddProductToCart", "onOnProductClick", "onOnWishlistClick", "onOnComparissonClick"]);
        }), 128))
      ], 2);
    };
  }
});
const PageViewCatalogRetailRocketProductItems = /* @__PURE__ */ _export_sfc(_sfc_main$7, [["__scopeId", "data-v-e49aaf85"]]);
const _hoisted_1$5 = { class: "mt20px" };
const _hoisted_2$5 = {
  key: 0,
  class: "goods-grid"
};
const _hoisted_3$4 = {
  key: 1,
  style: { "width": "100%", "margin-top": "40px", "display": "flex", "flex-direction": "column" }
};
const _hoisted_4$3 = {
  key: 0,
  class: "c-loader"
};
const _sfc_main$6 = /* @__PURE__ */ defineComponent({
  __name: "PageViewCatalogProducts",
  props: {
    products: {},
    showMethod: {},
    categoryId: {},
    betweenBanners: {},
    loading: { type: Boolean },
    nextPage: {},
    page: {},
    lastPage: {},
    showPagination: { type: Boolean }
  },
  emits: ["showMore", "goToPage"],
  setup(__props, { emit: __emit }) {
    const Pagination = defineAsyncComponent(() => __vitePreload(() => import("./UiPagination-DQOpUCTH.js"), true ? __vite__mapDeps([25,26,1,2,27,28]) : void 0, import.meta.url));
    const emit = __emit;
    const betweenBannerConfig = {
      mainImgName: "main_catalog_full_body_action_xxl_1410_x_140",
      placeholder: "/no-images/long.webp",
      pictures: []
    };
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock(Fragment, null, [
        createBaseVNode("div", _hoisted_1$5, [
          createVNode(PageViewCatalogRetailRocketProductItems, {
            products: __props.products || [],
            showMethod: __props.showMethod,
            categoryId: String(__props.categoryId)
          }, null, 8, ["products", "showMethod", "categoryId"])
        ]),
        __props.showMethod === "grid" && __props.categoryId ? (openBlock(), createElementBlock("div", _hoisted_2$5, [
          __props.betweenBanners?.length ? (openBlock(), createBlock(PromoBanner, {
            key: 0,
            class: "catalog-slider--between",
            buttonSize: "sm",
            bannerData: __props.betweenBanners,
            config: betweenBannerConfig,
            isFullWidth: ""
          }, null, 8, ["bannerData"])) : createCommentVNode("", true)
        ])) : createCommentVNode("", true),
        renderSlot(_ctx.$slots, "default"),
        __props.nextPage ? (openBlock(), createElementBlock("div", _hoisted_3$4, [
          createVNode(UiButton, {
            size: "m",
            type: "elevated",
            buttonStyle: "main",
            onOnClick: _cache[0] || (_cache[0] = ($event) => emit("showMore"))
          }, {
            icon_before: withCtx(() => [
              __props.loading ? (openBlock(), createElementBlock("div", _hoisted_4$3)) : createCommentVNode("", true)
            ]),
            default: withCtx(() => [
              createTextVNode(toDisplayString(__props.loading ? "Загрузка" : "Показать ещё"), 1)
            ]),
            _: 1
          })
        ])) : createCommentVNode("", true),
        __props.showPagination ? (openBlock(), createBlock(unref(Pagination), {
          key: 2,
          page: __props.page || 1,
          lastPage: __props.lastPage || 1,
          onGoToPage: _cache[1] || (_cache[1] = ($event) => emit("goToPage", $event))
        }, null, 8, ["page", "lastPage"])) : createCommentVNode("", true)
      ], 64);
    };
  }
});
const POPULAR_TIRE_SIZES = [
  {
    radius: "R13",
    items: [
      {
        title: "175/70 R13",
        to: "/catalog/lyegkovyye-shiny/shirina-mm_175/diamyetr-_13/profil-_70/"
      }
    ]
  },
  {
    radius: "R14",
    items: [
      {
        title: "175/65 R14",
        to: "/catalog/lyegkovyye-shiny/shirina-mm_175/diamyetr-_14/profil-_65/"
      },
      {
        title: "185/60 R14",
        to: "/catalog/lyegkovyye-shiny/shirina-mm_185/diamyetr-_14/profil-_60/"
      },
      {
        title: "185/65 R14",
        to: "/catalog/lyegkovyye-shiny/shirina-mm_185/diamyetr-_14/profil-_65/"
      },
      {
        title: "185/70 R14",
        to: "/catalog/lyegkovyye-shiny/shirina-mm_185/diamyetr-_14/profil-_70/"
      },
      {
        title: "175/70 R14",
        to: "/catalog/lyegkovyye-shiny/shirina-mm_175/diamyetr-_14/profil-_70/"
      }
    ]
  },
  {
    radius: "R15",
    items: [
      {
        title: "185/65 R15",
        to: "/catalog/lyegkovyye-shiny/shirina-mm_185/diamyetr-_15/profil-_65/"
      },
      {
        title: "195/65 R15",
        to: "/catalog/lyegkovyye-shiny/shirina-mm_195/diamyetr-_15/profil-_65/"
      },
      {
        title: "195/60 R15",
        to: "/catalog/lyegkovyye-shiny/shirina-mm_195/diamyetr-_15/profil-_60/"
      },
      {
        title: "185/60 R15",
        to: "/catalog/lyegkovyye-shiny/shirina-mm_185/diamyetr-_15/profil-_60/"
      },
      {
        title: "195/55 R15",
        to: "/catalog/lyegkovyye-shiny/shirina-mm_195/diamyetr-_15/profil-_55/"
      },
      {
        title: "205/70 R15",
        to: "/catalog/lyegkovyye-shiny/shirina-mm_205/diamyetr-_15/profil-_70/"
      }
    ]
  },
  {
    radius: "R16",
    items: [
      {
        title: "205/55 R16",
        to: "/catalog/lyegkovyye-shiny/shirina-mm_205/diamyetr-_16/profil-_55/"
      },
      {
        title: "215/65 R16",
        to: "/catalog/lyegkovyye-shiny/shirina-mm_215/diamyetr-_16/profil-_65/"
      },
      {
        title: "205/60 R16",
        to: "/catalog/lyegkovyye-shiny/shirina-mm_205/diamyetr-_16/profil-_60/"
      },
      {
        title: "185/75 R16",
        to: "/catalog/lyegkovyye-shiny/shirina-mm_185/diamyetr-_16/profil-_75/"
      },
      {
        title: "215/60 R16",
        to: "/catalog/lyegkovyye-shiny/shirina-mm_215/diamyetr-_16/profil-_60/"
      }
    ]
  },
  {
    radius: "R17",
    items: [
      {
        title: "225/65 R17",
        to: "/catalog/lyegkovyye-shiny/shirina-mm_225/diamyetr-_17/profil-_65/"
      },
      {
        title: "225/60 R17",
        to: "/catalog/lyegkovyye-shiny/shirina-mm_225/diamyetr-_17/profil-_60/"
      },
      {
        title: "215/55 R17",
        to: "/catalog/lyegkovyye-shiny/shirina-mm_215/diamyetr-_17/profil-_55/"
      }
    ]
  }
];
const _hoisted_1$4 = { class: "popular-type-size" };
const _hoisted_2$4 = { class: "body-badge-primary-lg" };
const _hoisted_3$3 = { class: "popular-type-size-el-links" };
const _sfc_main$5 = /* @__PURE__ */ defineComponent({
  __name: "CatalogPopularTyresTypeSize",
  setup(__props) {
    return (_ctx, _cache) => {
      const _component_nuxt_link = __nuxt_component_2;
      return openBlock(), createElementBlock("div", null, [
        _cache[0] || (_cache[0] = createBaseVNode("h2", { class: "body-badge-primary-lg" }, " Популярные типоразмеры шин ", -1)),
        createBaseVNode("div", _hoisted_1$4, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(unref(POPULAR_TIRE_SIZES), (size) => {
            return openBlock(), createElementBlock("div", {
              key: size.radius,
              class: "popular-type-size-el"
            }, [
              createBaseVNode("h3", _hoisted_2$4, toDisplayString(size.radius), 1),
              createBaseVNode("div", _hoisted_3$3, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(size.items, (item) => {
                  return openBlock(), createBlock(_component_nuxt_link, {
                    key: item.title,
                    to: item.to
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(item.title), 1)
                    ]),
                    _: 2
                  }, 1032, ["to"]);
                }), 128))
              ])
            ]);
          }), 128))
        ])
      ]);
    };
  }
});
const CatalogPopularTyresTypeSize = /* @__PURE__ */ _export_sfc(_sfc_main$5, [["__scopeId", "data-v-3258ca11"]]);
const _hoisted_1$3 = { class: "mt40px" };
const _hoisted_2$3 = {
  key: 1,
  itemscope: "",
  itemtype: "https://schema.org/FAQPage"
};
const _hoisted_3$2 = {
  itemscope: "",
  itemprop: "mainEntity",
  itemtype: "https://schema.org/Question"
};
const _hoisted_4$2 = {
  itemprop: "name",
  class: "body-badge-primary-lg mt40px"
};
const _hoisted_5 = { key: 0 };
const _hoisted_6 = {
  itemscope: "",
  itemprop: "acceptedAnswer",
  itemtype: "https://schema.org/Answer"
};
const _hoisted_7 = {
  itemprop: "text",
  class: "mt10px body-badge-primary-sm"
};
const _hoisted_8 = { key: 0 };
const _hoisted_9 = {
  key: 0,
  itemprop: "text",
  class: "mt10px body-badge-primary-sm"
};
const _hoisted_10 = {
  key: 1,
  itemprop: "text",
  class: "mt10px body-badge-primary-sm"
};
const _hoisted_11 = {
  itemscope: "",
  itemprop: "mainEntity",
  itemtype: "https://schema.org/Question"
};
const _hoisted_12 = {
  key: 0,
  itemprop: "name",
  class: "body-badge-primary-lg mt40px"
};
const _hoisted_13 = { key: 0 };
const _hoisted_14 = {
  itemscope: "",
  itemprop: "acceptedAnswer",
  itemtype: "https://schema.org/Answer"
};
const _hoisted_15 = {
  itemprop: "text",
  class: "mt10px body-badge-primary-sm"
};
const _hoisted_16 = ["href"];
const _hoisted_17 = {
  itemscope: "",
  itemprop: "mainEntity",
  itemtype: "https://schema.org/Question"
};
const _hoisted_18 = {
  itemscope: "",
  itemprop: "acceptedAnswer",
  itemtype: "https://schema.org/Answer",
  class: "mt10px body-badge-primary-sm"
};
const _hoisted_19 = { itemprop: "text" };
const _hoisted_20 = { class: "body-badge-primary-sm" };
const _hoisted_21 = { key: 0 };
const _hoisted_22 = { key: 1 };
const _hoisted_23 = {
  itemscope: "",
  itemprop: "mainEntity",
  itemtype: "https://schema.org/Question"
};
const _hoisted_24 = {
  itemprop: "name",
  class: "body-badge-primary-lg mt40px"
};
const _hoisted_25 = { key: 0 };
const _hoisted_26 = { key: 1 };
const _hoisted_27 = {
  itemscope: "",
  itemprop: "acceptedAnswer",
  itemtype: "https://schema.org/Answer",
  class: "mt10px body-badge-primary-sm"
};
const _hoisted_28 = { itemprop: "text" };
const _hoisted_29 = { class: "body-badge-primary-sm" };
const _hoisted_30 = { key: 0 };
const _hoisted_31 = ["href"];
const _hoisted_32 = ["href"];
const _sfc_main$4 = /* @__PURE__ */ defineComponent({
  __name: "PageViewCatalogSeo",
  props: {
    categoryNameAccusative: {},
    isFacet: { type: [Boolean, null] },
    facetName: {},
    geoSeo: {},
    productsInFacet: {},
    availableFilters: {},
    total: {},
    siteUrl: {},
    isCategory: { type: [Boolean, null] },
    isSubdomain: { type: Boolean },
    isAllowedSubdomain: { type: Boolean },
    category: {},
    categoryName: {},
    brands: {},
    topProductsInFacet: {},
    showTypeSizesShinyBlock: { type: Boolean },
    showCategoriesGrid: { type: Boolean },
    selectionBanners: {}
  },
  setup(__props) {
    const props = __props;
    const locationStore = useLocationStore();
    const departmentsStore = useDepartmentsStore();
    const storeListStore = useStoreListStore();
    const {
      isMapOpen,
      showMap,
      currentCity,
      currentStoreId,
      priceForFreeDelivery,
      priceForBalloon,
      setViewPoint
    } = useMap();
    const userLocation = computed(() => locationStore.userLocation);
    const isCdek = computed(() => locationStore.isCdek);
    const stores = computed(() => storeListStore.normalizeStoreList);
    const mainUrl = useRuntimeConfig().public.siteUrl;
    const cityGenitive = computed(() => {
      const location = userLocation.value;
      if (!location) {
        return "в Екатеринбурге";
      }
      if (typeof location.name_prepositional === "string" && location.name_prepositional) {
        return location.name_prepositional;
      }
      if (typeof location.value === "string" && location.value) {
        return "в " + location.value;
      }
      return "в Екатеринбурге";
    });
    const storesByLocation = computed(() => {
      const cityName = userLocation.value?.value;
      if (typeof cityName !== "string" || !cityName) {
        return [];
      }
      return Object.values(storeListStore.storeList).reduce((acc, curr) => {
        const places = curr.filter(
          (store) => store?.type !== "service" && store?.city?.name_ru === cityName
        );
        if (places.length) {
          acc.push(places);
        }
        return acc;
      }, []);
    });
    const pvzList = computed(() => {
      const kladrId = userLocation.value?.city_kladr_id;
      if (kladrId === void 0 || kladrId === null || kladrId === "") {
        return [];
      }
      return departmentsStore.allPvz[String(kladrId)] || [];
    });
    const topBrandsSeo = computed(() => {
      return [...props.brands || []].sort((left, right) => right.popularity - left.popularity).slice(0, 5);
    });
    const isCategoryChildren = computed(() => !!props.category?.children?.length);
    const isTopBrandsShow = computed(() => {
      return !(props.isSubdomain && isCategoryChildren.value) && props.isCategory && !!topBrandsSeo.value.length && props.category?.children?.length === 0;
    });
    const pathFormatting = (path) => {
      if (path[0] !== "/") {
        path = "/" + path;
      }
      return path.slice(-1) === "/" ? path : `/pvz/planetavto${path}/`;
    };
    return (_ctx, _cache) => {
      const _component_ClientOnly = __nuxt_component_0;
      const _component_nuxt_link = __nuxt_component_2;
      return openBlock(), createElementBlock("div", null, [
        createBaseVNode("div", _hoisted_1$3, [
          __props.selectionBanners?.length ? (openBlock(), createBlock(PromoBanner, {
            key: 0,
            class: "catalog-slider--bottom",
            buttonSize: "sm",
            bannerData: __props.selectionBanners,
            isFullWidth: ""
          }, null, 8, ["bannerData"])) : createCommentVNode("", true)
        ]),
        __props.showTypeSizesShinyBlock ? (openBlock(), createBlock(CatalogPopularTyresTypeSize, { key: 0 })) : createCommentVNode("", true),
        !__props.showCategoriesGrid ? (openBlock(), createElementBlock("article", _hoisted_2$3, [
          createBaseVNode("div", _hoisted_3$2, [
            createBaseVNode("p", _hoisted_4$2, [
              createTextVNode(" Какая цена на " + toDisplayString(__props.categoryNameAccusative) + " ", 1),
              __props.isFacet ? (openBlock(), createElementBlock("span", _hoisted_5, toDisplayString(__props.facetName), 1)) : createCommentVNode("", true),
              createTextVNode(" " + toDisplayString(unref(cityGenitive)) + " и " + toDisplayString(__props.geoSeo?.region ? __props.geoSeo.region : "") + "? ", 1)
            ]),
            createBaseVNode("div", _hoisted_6, [
              createBaseVNode("p", _hoisted_7, [
                createTextVNode(" Цена на " + toDisplayString(__props.categoryNameAccusative) + " ", 1),
                __props.isFacet ? (openBlock(), createElementBlock("span", _hoisted_8, toDisplayString(__props.facetName), 1)) : createCommentVNode("", true),
                createTextVNode(" в интернет-магазине Планета Авто варьируется от " + toDisplayString(__props.productsInFacet?.min_price) + " до " + toDisplayString(__props.productsInFacet?.max_price) + " руб. ", 1)
              ]),
              __props.availableFilters && __props.availableFilters.brands && __props.availableFilters.brands.length === 1 ? (openBlock(), createElementBlock("p", _hoisted_9, " В категории представлено " + toDisplayString(__props.total) + " товаров. ", 1)) : createCommentVNode("", true),
              __props.availableFilters && __props.availableFilters.brands && __props.availableFilters.brands.length > 1 ? (openBlock(), createElementBlock("p", _hoisted_10, " В категории представлено " + toDisplayString(__props.total) + " товаров от " + toDisplayString(__props.availableFilters.brands.length) + " производителей. ", 1)) : createCommentVNode("", true)
            ])
          ]),
          createBaseVNode("div", _hoisted_11, [
            __props.categoryNameAccusative && __props.categoryNameAccusative.length ? (openBlock(), createElementBlock("p", _hoisted_12, [
              createTextVNode(" Где купить " + toDisplayString(__props.categoryNameAccusative.toLowerCase()) + " ", 1),
              __props.isFacet ? (openBlock(), createElementBlock("span", _hoisted_13, toDisplayString(__props.facetName), 1)) : createCommentVNode("", true),
              createTextVNode(" " + toDisplayString(unref(cityGenitive)) + " и " + toDisplayString(__props.geoSeo?.region ? __props.geoSeo.region : "") + "? ", 1)
            ])) : createCommentVNode("", true),
            createBaseVNode("div", _hoisted_14, [
              createBaseVNode("p", _hoisted_15, [
                _cache[1] || (_cache[1] = createTextVNode(" Чтобы посмотреть полный список адресов магазинов, пунктов выдачи заказов и сервисных центров Планета Авто в Вашем городе перейдите на страницу ", -1)),
                createBaseVNode("a", {
                  href: `${__props.siteUrl}/store-and-services`,
                  rel: "noopener noreferrer",
                  target: "_blank"
                }, " Магазины и автосервисы ", 8, _hoisted_16),
                _cache[2] || (_cache[2] = createTextVNode(" или воспользуйтесь картой ", -1))
              ])
            ])
          ]),
          !unref(isMapOpen) ? (openBlock(), createElementBlock("div", {
            key: 0,
            class: "available-stores-map-plug",
            onClick: _cache[0] || (_cache[0] = //@ts-ignore
            (...args) => unref(showMap) && unref(showMap)(...args))
          }, [..._cache[3] || (_cache[3] = [
            createBaseVNode("button", {
              class: "available-stores-show-on-map-button",
              type: "button"
            }, [
              createBaseVNode("svg", {
                xmlns: "http://www.w3.org/2000/svg",
                width: "24",
                height: "24",
                fill: "none"
              }, [
                createBaseVNode("path", {
                  fill: "#32377D",
                  "fill-rule": "evenodd",
                  d: "M5.26 13.98C4.1 12.3 2 8.88 2 6.06 2 3.82 3.8 2 6 2s4 1.82 4 4.06c0 2.81-2.1 6.24-3.26 7.92a.9.9 0 0 1-1.48 0ZM6 3.92c-1.2 0-2.16.98-2.16 2.2 0 1.2.97 2.18 2.16 2.18 1.2 0 2.16-.98 2.16-2.19S7.19 3.91 6 3.91ZM4 19.39v-4.04a2.5 2.5 0 0 0 4.1-.15c.62-.9 1.3-1.97 1.9-3.11v6.45l6 2.13V7.61L11.99 6.2l.02-.57c0-.37-.04-.73-.1-1.08l3.76 1.34c.23.08.47.07.69-.01l2.93-1.16A2 2 0 0 1 22 6.61v12c0 .87-.55 1.65-1.36 1.93l-4 1.35c-.41.15-.87.15-1.3 0l-5-1.78a.96.96 0 0 0-.69.01l-2.93 1.16A2 2 0 0 1 4 19.39Z",
                  "clip-rule": "evenodd"
                })
              ]),
              createTextVNode(" Показать на карте ")
            ], -1)
          ])])) : createCommentVNode("", true),
          createVNode(_component_ClientOnly, null, {
            default: withCtx(() => [
              unref(isMapOpen) ? (openBlock(), createBlock(YMap, {
                key: 0,
                style: { "height": "450px" },
                stores: !unref(isCdek) ? unref(stores) : unref(pvzList),
                city: unref(currentCity),
                currentStoreId: unref(currentStoreId),
                priceForFreeDelivery: unref(priceForFreeDelivery),
                priceForBalloon: unref(priceForBalloon),
                filters: {},
                onSetViewPoint: unref(setViewPoint)
              }, null, 8, ["stores", "city", "currentStoreId", "priceForFreeDelivery", "priceForBalloon", "onSetViewPoint"])) : createCommentVNode("", true)
            ]),
            _: 1
          }),
          createBaseVNode("div", _hoisted_17, [
            _cache[15] || (_cache[15] = createBaseVNode("p", {
              itemprop: "name",
              class: "body-badge-primary-lg mt40px"
            }, " Условия доставки и оплаты ", -1)),
            createBaseVNode("div", _hoisted_18, [
              createBaseVNode("div", _hoisted_19, [
                _cache[13] || (_cache[13] = createBaseVNode("p", { class: "body-badge-primary-sm" }, " Самовывоз ", -1)),
                createBaseVNode("p", null, [
                  _cache[4] || (_cache[4] = createTextVNode(" Бесплатно из магазинов Планеты АВТО или партнерских пунктов выдачи ", -1)),
                  unref(isCdek) ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                    createTextVNode(" . ")
                  ], 64)) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                    createTextVNode(" : ")
                  ], 64))
                ]),
                !unref(isCdek) ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(unref(storesByLocation), (store, index) => {
                    return openBlock(), createElementBlock("p", { key: index }, [
                      store[0]?.fullpath ? (openBlock(), createBlock(_component_nuxt_link, {
                        key: 0,
                        to: pathFormatting(store[0]?.fullpath || "")
                      }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(store[0]?.address), 1)
                        ]),
                        _: 2
                      }, 1032, ["to"])) : createCommentVNode("", true)
                    ]);
                  }), 128)),
                  _cache[5] || (_cache[5] = createBaseVNode("p", null, [
                    createBaseVNode("span", null, "Можно забрать через 30 мин"),
                    createBaseVNode("br"),
                    createBaseVNode("span", null, "Резерв 5 дней")
                  ], -1))
                ], 64)) : createCommentVNode("", true),
                _cache[14] || (_cache[14] = createBaseVNode("br", null, null, -1)),
                unref(locationStore).userLocation && unref(locationStore).userLocation.value === "Екатеринбург" || unref(pvzList).length ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                  createBaseVNode("p", _hoisted_20, [
                    _cache[6] || (_cache[6] = createTextVNode(" Доставка ", -1)),
                    createBaseVNode("span", null, toDisplayString(unref(locationStore).userLocation?.name_prepositional), 1)
                  ]),
                  unref(locationStore).userLocation && unref(locationStore).userLocation.value === "Екатеринбург" ? (openBlock(), createElementBlock("p", _hoisted_21, [
                    createTextVNode(" Курьером - " + toDisplayString(unref(locationStore).deliveryByCitySettings.sum) + " ₽ или бесплатно", 1),
                    _cache[7] || (_cache[7] = createBaseVNode("br", null, null, -1)),
                    _cache[8] || (_cache[8] = createTextVNode(" На следующий день или позднее", -1)),
                    _cache[9] || (_cache[9] = createBaseVNode("br", null, null, -1)),
                    createTextVNode(" При заказе от " + toDisplayString(unref(locationStore).deliveryByCitySettings.minOrderPrice) + " ₽ - бесплатно", 1),
                    _cache[10] || (_cache[10] = createBaseVNode("br", null, null, -1)),
                    _cache[11] || (_cache[11] = createTextVNode(" Оплатить товар можно онлайн на сайте или при получении. Также, можно оформить кредит в любом нашем магазине. Покупайте товары на сумму от 5 000 руб. до 250 000 руб. сейчас, а платите потом. ", -1))
                  ])) : createCommentVNode("", true),
                  unref(pvzList).length ? (openBlock(), createElementBlock("p", _hoisted_22, [..._cache[12] || (_cache[12] = [
                    createTextVNode(" Курьерской службой СДЭК.", -1),
                    createBaseVNode("br", null, null, -1),
                    createTextVNode(" На следующий день или позднее.", -1),
                    createBaseVNode("br", null, null, -1),
                    createTextVNode(" Точная стоимость и сроки рассчитываются в корзине при оформлении заказа.", -1),
                    createBaseVNode("br", null, null, -1),
                    createTextVNode(" Доставка СДЭКом возможна только при оплате заказа на сайте.", -1),
                    createBaseVNode("br", null, null, -1),
                    createTextVNode(" Можно оформить почти в любой город России. ", -1)
                  ])])) : createCommentVNode("", true)
                ], 64)) : createCommentVNode("", true)
              ])
            ])
          ]),
          createBaseVNode("div", _hoisted_23, [
            createBaseVNode("p", _hoisted_24, [
              _cache[16] || (_cache[16] = createTextVNode(" Самые популярные ", -1)),
              __props.isCategory && unref(isTopBrandsShow) ? (openBlock(), createElementBlock("span", _hoisted_25, "бренды и")) : createCommentVNode("", true),
              createTextVNode(' товары в категории "' + toDisplayString(__props.categoryName), 1),
              __props.isFacet ? (openBlock(), createElementBlock("span", _hoisted_26, " " + toDisplayString(__props.facetName), 1)) : createCommentVNode("", true),
              _cache[17] || (_cache[17] = createTextVNode('" ', -1))
            ]),
            createBaseVNode("div", _hoisted_27, [
              createBaseVNode("div", _hoisted_28, [
                unref(isTopBrandsShow) ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                  createBaseVNode("p", _hoisted_29, " Топ-" + toDisplayString(unref(topBrandsSeo).length) + " производителей ", 1),
                  createBaseVNode("ul", null, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(unref(topBrandsSeo), (item, idx) => {
                      return openBlock(), createElementBlock("li", {
                        key: `${item.id}-brand-${idx}`
                      }, [
                        _cache[18] || (_cache[18] = createTextVNode(" — ", -1)),
                        __props.isSubdomain && !__props.isAllowedSubdomain ? (openBlock(), createElementBlock("span", _hoisted_30, toDisplayString(item.name), 1)) : (openBlock(), createElementBlock("a", {
                          key: 1,
                          href: `${__props.siteUrl}/catalog/${__props.category.fullpath}/${item.slug}/`,
                          rel: "noopener noreferrer",
                          target: "_blank"
                        }, toDisplayString(item.name), 9, _hoisted_31))
                      ]);
                    }), 128))
                  ])
                ], 64)) : createCommentVNode("", true),
                _cache[20] || (_cache[20] = createBaseVNode("p", { class: "body-badge-primary-sm mt10px" }, " Топ-5 товаров ", -1)),
                createBaseVNode("ul", null, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList((__props.topProductsInFacet || []).filter((item) => item.id), (item, idx) => {
                    return openBlock(), createElementBlock("li", {
                      key: `${item.id}-product-${idx}`
                    }, [
                      _cache[19] || (_cache[19] = createTextVNode(" — ", -1)),
                      createBaseVNode("a", {
                        href: `${unref(mainUrl)}/${item.fullpath}`,
                        rel: "noopener noreferrer",
                        target: "_blank"
                      }, toDisplayString(item.name), 9, _hoisted_32)
                    ]);
                  }), 128))
                ])
              ])
            ])
          ])
        ])) : createCommentVNode("", true)
      ]);
    };
  }
});
const _hoisted_1$2 = { class: "col-lg-4 col-xl-3 d-xs-none d-lg-block pl0" };
const _hoisted_2$2 = {
  key: 1,
  id: "adfox_3210304440",
  class: "filter-utils-banner"
};
const _sfc_main$3 = /* @__PURE__ */ defineComponent({
  __name: "PageViewCatalogSidebar",
  props: {
    category: {},
    isAutoPartsCategory: { type: Boolean },
    showDesktopViewFilters: { type: Boolean },
    viewFiltersPayload: {},
    viewFiltersLoader: { type: Function },
    viewFiltersReloadKey: {},
    viewFiltersSelectionSyncKey: {},
    availableFilters: {},
    locationContext: {},
    acceptanceValue: {},
    showRetailMediaBanner: { type: Boolean },
    filterBanners: {}
  },
  emits: ["changeFilters", "clearAcceptance"],
  setup(__props, { emit: __emit }) {
    const emit = __emit;
    const bannerConfig = {
      mainImgName: "main_catalog_filter_action_xs_330_x_130"
    };
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("aside", _hoisted_1$2, [
        createVNode(PageViewCategories, {
          category: __props.category,
          isAutoPartsCategory: __props.isAutoPartsCategory
        }, null, 8, ["category", "isAutoPartsCategory"]),
        createVNode(ViewStickySidebar, { enabled: __props.showDesktopViewFilters }, {
          default: withCtx(() => [
            __props.showDesktopViewFilters ? (openBlock(), createBlock(_sfc_main$k, {
              key: 0,
              initialPayload: __props.viewFiltersPayload || void 0,
              loader: __props.viewFiltersLoader,
              reloadKey: __props.viewFiltersReloadKey,
              selectionSyncKey: __props.viewFiltersSelectionSyncKey,
              availableFilters: __props.availableFilters || {},
              locationContext: __props.locationContext,
              acceptanceValue: __props.acceptanceValue,
              onChange: _cache[0] || (_cache[0] = ($event) => emit("changeFilters", $event)),
              onClearAcceptance: _cache[1] || (_cache[1] = ($event) => emit("clearAcceptance"))
            }, null, 8, ["initialPayload", "loader", "reloadKey", "selectionSyncKey", "availableFilters", "locationContext", "acceptanceValue"])) : createCommentVNode("", true),
            createVNode(SidebarUtils),
            __props.showRetailMediaBanner ? (openBlock(), createElementBlock("div", _hoisted_2$2)) : (openBlock(), createElementBlock(Fragment, { key: 2 }, [
              __props.filterBanners?.length ? (openBlock(), createBlock(PromoBanner, {
                key: 0,
                class: "filter-utils-banner",
                buttonSize: "sm",
                bannerData: __props.filterBanners,
                config: bannerConfig
              }, null, 8, ["bannerData"])) : createCommentVNode("", true)
            ], 64))
          ]),
          _: 1
        }, 8, ["enabled"])
      ]);
    };
  }
});
function syncLegacyFiltersFromViewSelection(legacy, selectedFilters) {
  const syncValues = (values, filterId) => {
    const selectedIds = getSelectedValueIds(selectedFilters, filterId);
    values?.forEach((value) => {
      value.checked = selectedIds.includes(value.id);
    });
  };
  syncValues(legacy.brands, FILTER_IDS.brands);
  syncValues(legacy.promotions, FILTER_IDS.promotions);
  syncValues(legacy.equipments, FILTER_IDS.equipments);
  legacy.fast_pickup = selectedFilters[FILTER_IDS.fastPickup] === true;
  const selectedStoreIds = getSelectedValueIds(
    selectedFilters,
    FILTER_IDS.departments
  );
  legacy.departments?.forEach((city) => {
    city.values?.forEach((store) => {
      store.checked = selectedStoreIds.includes(store.store_id);
    });
  });
  const price = selectedFilters[FILTER_IDS.price];
  if (legacy.ranges?.price) {
    legacy.ranges.price.value = isSelectedRange(price) ? { min: price.from, max: price.to } : {
      min: legacy.ranges.price.min,
      max: legacy.ranges.price.max
    };
  }
  (legacy.properties ?? []).forEach((property) => {
    const selected = selectedFilters[property.id];
    if (property.filter_type === "range" && property.value && typeof property.value === "object") {
      property.value.value = isSelectedRange(selected) ? { min: selected.from, max: selected.to } : { min: property.value.min, max: property.value.max };
    } else if (property.filter_type === "toggle") {
      property.value = selected === true;
    } else {
      syncValues(property.values, property.id);
    }
  });
  const promotions = getSelectedValueIds(
    selectedFilters,
    FILTER_IDS.promotions
  );
  legacy.sale = Boolean(
    legacy.promotions?.length && promotions.length === legacy.promotions.length
  );
  return legacy;
}
const PAGE_OWNED_KEYS = [
  "order_by",
  "order_type",
  "vin",
  "reg_number",
  "modification_id",
  "q",
  "categorys"
];
const PAGE_PARAMS_KEYS = [
  "page",
  "order_by",
  "order_type",
  "vin",
  "modification_id"
];
function usePageCatalogViewFilters({
  queryPath,
  queryObject,
  queryString,
  products,
  page,
  withQueryParams,
  frontQueryParams,
  refreshProducts
}) {
  function setQuery(nextQuery) {
    queryObject.value = nextQuery;
    queryString.value = qs.stringify(nextQuery);
  }
  function syncLocation(location) {
    const current = queryObject.value ?? {};
    const pageOwned = Object.fromEntries(
      PAGE_OWNED_KEYS.filter((key) => current[key] !== void 0).map((key) => [key, current[key]])
    );
    queryPath.value = location.pathSegments.join("/");
    setQuery({
      ...location.queryObject,
      ...pageOwned
    });
    withQueryParams.value = location.withQueryParams;
    frontQueryParams.value = [...location.frontQueryParams];
  }
  function applyPageParams(params) {
    const nextQuery = Object.fromEntries(
      Object.entries(queryObject.value ?? {}).filter(([key]) => !PAGE_PARAMS_KEYS.includes(key))
    );
    PAGE_PARAMS_KEYS.forEach((key) => {
      if (params[key] !== void 0) nextQuery[key] = params[key];
    });
    setQuery(nextQuery);
  }
  async function applyViewFilters(payload) {
    page.value = 1;
    syncLocation(payload.location);
    products.value = [];
    await refreshProducts();
  }
  return { applyViewFilters, applyPageParams, syncLocation };
}
const _hoisted_1$1 = { class: "page-view-catalog-title" };
const _hoisted_2$1 = { class: "page-view-catalog-title__btn" };
const _hoisted_3$1 = {
  key: 0,
  class: "title-h2-primary"
};
const _hoisted_4$1 = {
  key: 1,
  class: "page-view-catalog-title__count title-h3-cardname-secondary"
};
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  __name: "PageViewCatalogTitle",
  props: {
    header: {},
    total: {}
  },
  setup(__props) {
    const props = __props;
    return (_ctx, _cache) => {
      const _component_NuxtIcon = __nuxt_component_0$3;
      const _component_UiBackButton = __nuxt_component_0$2;
      return openBlock(), createElementBlock("div", _hoisted_1$1, [
        createBaseVNode("div", _hoisted_2$1, [
          createVNode(_component_UiBackButton, {
            withText: false,
            withDefaultBackLogic: true
          }, {
            default: withCtx(() => [
              createVNode(_component_NuxtIcon, {
                name: "tabler:arrow-left",
                size: "24"
              })
            ]),
            _: 1
          })
        ]),
        props.header ? (openBlock(), createElementBlock("h1", _hoisted_3$1, toDisplayString(__props.header), 1)) : createCommentVNode("", true),
        props.total && props.total > 0 ? (openBlock(), createElementBlock("span", _hoisted_4$1, " Найдено " + toDisplayString(props.total) + " товар" + toDisplayString(unref(getNumEnding)(props.total)), 1)) : createCommentVNode("", true)
      ]);
    };
  }
});
const PageViewCatalogTitle = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["__scopeId", "data-v-85646678"]]);
const TYRES_CATEGORY_ID = 21;
const WHEELS_CATEGORY_ID = 5;
const ACCUM_CATEGORY_ID = 35;
const WIPER_BLADES_CATEGORY_ID = 133;
const useFiltersStore = defineStore("filters", {
  state: () => ({
    tyresFilters: {},
    wheelsFilters: {},
    accumFilters: {},
    wiperBladesFilters: {},
    selectedBrandsQuantity: 0,
    selectedPropertyQuantity: 0,
    propertyRangeCount: 0,
    priceRangeFilter: null,
    propertyRangeFilters: [],
    selectedPropertiesInFilters: [],
    selectedBrandsFilters: [],
    selectedPromotionsFilters: [],
    selectedCategoriesFilters: [],
    selectedEquipments: [],
    stringFilters: "",
    priceRangeCount: null,
    selectedToggleFilters: []
  }),
  getters: {
    selectedFiltersQuantity: (state) => {
      const priceRangeCount = state.priceRangeFilter ? 1 : 0;
      return state.selectedBrandsFilters.length + priceRangeCount + state.selectedPropertiesInFilters.length + state.selectedEquipments.length + state.propertyRangeCount + state.selectedPromotionsFilters.length;
    },
    allFilters: (state) => state
  },
  actions: {
    async fetchAccumFilters() {
      const { $api } = useNuxtApp();
      const res = await $api.get(routes.filters(), {
        params: { category_id: ACCUM_CATEGORY_ID },
        errorSuppression: {}
      });
      if (res) {
        this.accumFilters = res;
      }
    },
    async fetchWheelsFilters() {
      const { $api } = useNuxtApp();
      const res = await $api.get(routes.filters(), {
        params: { category_id: WHEELS_CATEGORY_ID },
        errorSuppression: {}
      });
      if (res) {
        this.wheelsFilters = res;
      }
    },
    async fetchTyresFilters() {
      const { $api } = useNuxtApp();
      const res = await $api.get(routes.filters(), {
        params: { category_id: TYRES_CATEGORY_ID },
        errorSuppression: {}
      });
      if (res) {
        this.tyresFilters = res;
      }
    },
    async fetchWiperBladesFilters() {
      const { $api } = useNuxtApp();
      const res = await $api.get(routes.filters(), {
        params: { category_id: WIPER_BLADES_CATEGORY_ID },
        errorSuppression: {}
      });
      if (res) {
        this.wiperBladesFilters = res;
      }
    },
    SET_ALL_FILTERS(filters) {
      for (const [key, value] of Object.entries(filters)) {
        this.$state[key] = value;
      }
    },
    SET_BRANDS_QUANTITY(brandsQuantity) {
      this.selectedBrandsQuantity = brandsQuantity;
    },
    RESET_SELECTED_EQUIPMENTS_FILTER() {
      this.selectedEquipments = [];
    },
    RESET_ALL_FILTERS() {
      this.selectedBrandsQuantity = this.selectedPropertyQuantity = this.priceRangeCount = this.propertyRangeCount = 0;
      this.selectedPropertiesInFilters = [];
      this.selectedBrandsFilters = [];
      this.selectedPromotionsFilters = [];
      this.selectedToggleFilters = [];
      this.selectedEquipments = [];
      this.priceRangeFilter = null;
      this.propertyRangeFilters = [];
    },
    RESET_PROMOTIONS_FILTER() {
      this.selectedPromotionsFilters = [];
    },
    SET_PROPERTY_QUANTITY(quant) {
      this.selectedPropertyQuantity = quant;
    },
    SET_PROPERTY_RANGE_QUANTITY(quant) {
      this.propertyRangeCount = quant;
    },
    SET_PRICE_RANGE_FILTER(filter) {
      this.priceRangeFilter = filter;
    },
    SET_PROPERTY_RANGE_FILTER(filter) {
      const exist = this.propertyRangeFilters.find((f) => f.id === filter.id);
      if (exist) {
        exist.rangeValue = filter.rangeValue;
      } else {
        this.propertyRangeFilters.push(filter);
        this.propertyRangeCount = this.propertyRangeFilters.length;
      }
    },
    DELETE_PROPERTY_RANGE_FILTER(id) {
      this.propertyRangeFilters = this.propertyRangeFilters.filter((filter) => filter.id !== id);
      this.propertyRangeCount = this.propertyRangeFilters.length;
    },
    SET_SELECTED_PROPERTY(prop) {
      if (prop.type && prop.type === "radio" && typeof prop.currentValueId === "number") {
        this.selectedPropertiesInFilters = this.selectedPropertiesInFilters.filter(
          (p) => p.propertyValue.id !== prop.currentValueId
        );
      }
      if (prop.checked) {
        const selectedPropertiesInFiltersIds = this.selectedPropertiesInFilters.map(
          (p) => p.propertyValue.id
        );
        const propHasNotChecked = !selectedPropertiesInFiltersIds.includes(
          prop.propertyValue.id
        );
        if (prop.checked && propHasNotChecked) {
          this.selectedPropertiesInFilters.push(prop);
        }
      } else {
        this.selectedPropertiesInFilters = this.selectedPropertiesInFilters.filter(
          (p) => p.propertyValue.id !== prop.propertyValue.id
        );
      }
    },
    SET_SELECTED_BRAND_FILTER(brand) {
      if (brand.checked) {
        if (!this.selectedBrandsFilters.some((item) => item.id === brand.id)) {
          this.selectedBrandsFilters.push(brand);
        }
      } else {
        this.selectedBrandsFilters = this.selectedBrandsFilters.filter(
          (b) => b.id !== brand.id
        );
      }
    },
    SET_SELECTED_PROMOTIONS_FILTER(promotion) {
      if (promotion.checked) {
        if (!this.selectedPromotionsFilters?.some((item) => item.id === promotion.id)) {
          this.selectedPromotionsFilters.push(promotion);
        }
      } else {
        this.selectedPromotionsFilters = this.selectedPromotionsFilters.filter(
          (b) => b.id !== promotion.id
        );
      }
    },
    SET_SELECTED_CATEGORY_FILTER(category) {
      if (category.checked) {
        this.selectedCategoriesFilters = [];
        this.selectedCategoriesFilters.push(category);
      } else {
        this.selectedCategoriesFilters = [];
      }
    },
    CLEAR_PRICE_RANGE_FILTER() {
      this.priceRangeFilter = null;
    },
    SET_SELECTED_EQUIPMENTS(equipment) {
      if (equipment.checked) {
        if (!this.selectedEquipments.some((item) => item.id === equipment.id)) {
          this.selectedEquipments.push(equipment);
        }
      } else {
        this.selectedEquipments = this.selectedEquipments.filter(
          (e) => e.id !== equipment.id
        );
      }
    },
    GENERATE_STRING_FILTERS({ selectedFilters, allFilters }) {
      if (!selectedFilters) {
        return;
      }
      let params = "";
      let queryParams = "";
      const brands = selectedFilters.filter_brands;
      if (brands && (brands.length && Number(brands[0]))) {
        queryParams += `&brands_ids[]=${brands.join("&brands_ids[]=")}`;
      }
      if (brands && brands.length && !Number(brands[0])) {
        params += `/${brands.join("/")}`;
      }
      const properties = selectedFilters.properties;
      if (properties) {
        let sortedProperties = [];
        Object.keys(properties).forEach((el) => {
          sortedProperties.push(el);
        });
        sortedProperties.sort(
          (a, b) => {
            const aLink = allFilters.properties.find((el) => el.slug === a);
            const bLink = allFilters.properties.find((el) => el.slug === b);
            if (bLink.sort === aLink.sort) {
              if (a > b) {
                return -1;
              }
              if (b > a) {
                return 1;
              }
              return 0;
            }
            if (bLink.sort > aLink.sort) {
              return 1;
            }
            if (bLink.sort < aLink.sort) {
              return -1;
            }
            return 0;
          }
        );
        sortedProperties = sortedProperties.reduce((acc, key) => {
          acc[key] = properties[key].sort();
          return acc;
        }, {});
        Object.keys(sortedProperties).forEach((propertiesKey) => {
          if (properties[propertiesKey].length) {
            params += `/${propertiesKey}_${properties[propertiesKey].join(`/${propertiesKey}_`)}`;
          }
        });
      }
      const departments = selectedFilters.departments;
      if (departments.length) {
        queryParams += `&stores_id[]=${departments.join("&stores_id[]=")}`;
      }
      const priceMin = selectedFilters.ranges?.price?.min;
      const priceMax = selectedFilters.ranges?.price?.max;
      if (priceMin && priceMax) {
        queryParams += `&ranges[price][min]=${priceMin}&ranges[price][max]=${priceMax}`;
      }
      const fastPickup = selectedFilters.fast_pickup;
      if (fastPickup) {
        queryParams += "&fast_pickup=1";
      }
      const sale = selectedFilters.sale;
      if (sale) {
        queryParams += `&sale=${sale}`;
      }
      if (queryParams) {
        params += `/?${queryParams.slice(1)}`;
      }
      if (params) {
        params = params.slice(1);
      }
      this.stringFilters = params;
    }
  }
});
const _hoisted_1 = {
  id: "app",
  class: "catalog"
};
const _hoisted_2 = { class: "container" };
const _hoisted_3 = {
  key: 1,
  class: "d-lg-none mt10px mb20px"
};
const _hoisted_4 = { class: "d-flex flex-wrap" };
const _sfc_main$1 = {
  __name: "[...slug]",
  async setup(__props) {
    let __temp, __restore;
    const AsideComponent = defineAsyncComponent(() => __vitePreload(() => import("./AsideComponent-B0VxsTBq.js"), true ? __vite__mapDeps([29,1,2,30,31,32,33]) : void 0, import.meta.url));
    const HalvaInformationBlock = defineAsyncComponent(() => __vitePreload(() => import("./HalvaInformationBlock--emwy3NI.js"), true ? __vite__mapDeps([34,35,1,2,36,37,38,39,40]) : void 0, import.meta.url));
    const { $api, $device } = useNuxtApp();
    const { viewItemListGoogleEvent } = useGoogleAnalytics();
    const { fetchYRMBanner } = useYandexRetailMedia();
    const { trackCategoryView } = useRetailRocketEvents();
    const { categoryViewEvent } = useAnyQuery();
    const { flags } = useVarioqub();
    const bus = useEventBus("closeNavMenu");
    const isDev = computed(() => {
      return useRuntimeConfig().public.isDevServer;
    });
    const route = useRoute();
    const pinia = usePinia();
    const siteUrl = useInitStore(pinia).host;
    const isSubdomain = siteUrl.includes("dev.pl") || siteUrl.includes("test2.pl") || isDev.value ? false : siteUrl.split(".").length > 2;
    const isAllowedSubdomain = siteUrl.includes("chelyabinsk.pl") || siteUrl.includes("ufa.pl") || siteUrl.includes("perm.pl");
    const categoriesStore = useCategoriesStore(pinia);
    const locationStore = useLocationStore(pinia);
    const installmentsStore = useInstallmentsStore(pinia);
    const filtersStore = useFiltersStore(pinia);
    const departmentsStore = useDepartmentsStore(pinia);
    const storeListStore = useStoreListStore(pinia);
    const userStore = useUserStore(pinia);
    const garageStore = useGarageStore();
    const pageContentCatalogRef = useTemplateRef("pageContentCatalogRef");
    const pathWithoutParameters = computed(() => parseCatalogUrl(route?.path));
    const userLocation = computed(() => locationStore.userLocation);
    const userLocationId = computed(() => locationStore.city_id);
    const routePath = computed(() => route.fullPath);
    const category = useState("catalog-category", () => null);
    const showTypeSizesShinyBlock = useState("catalog-showTypeSizesShinyBlock", () => false);
    const order = useState("catalog-order", () => null);
    const facet_combinations = useState("catalog-facet_combinations", () => {
    });
    const isCategoryChildren = computed(() => !!category.value?.children?.length);
    const categoryId = computed(() => category.value?.id || null);
    const isAutoPartsCategoryResult = computed(() => category.value?.id === 254);
    const hrefCanonical = useState("catalog-hrefCanonical", () => "");
    const selected = useState("catalog-selected", () => null);
    const filters = useState("catalog-filters", () => null);
    const lastEditedFilter = useState("catalog-lastEditedFilter", () => null);
    const viewFiltersPayload = useState("catalog-viewFiltersPayload", () => null);
    const viewFiltersSelectionSyncKey = ref(0);
    const queryObject = useState("catalog-parsedQuery", () => null);
    const catalogRoutePath = useState("catalog-catalogRoutePath", () => null);
    const SCMUsableType = useState("catalog-SCMUsableType", () => null);
    const data = useState("catalog-data", () => null);
    const products = useState("catalog-products", () => null);
    const isCategory = useState("catalog-isCategory", () => null);
    const total = useState("catalog-total", () => null);
    const nextPage = useState("catalog-nextPage", () => null);
    const per_page = useState("catalog-per_page", () => null);
    const lastPage = useState("catalog-lastPage", () => null);
    const page = useState("catalog-page", () => null);
    const header = useState("catalog-header", () => null);
    const isFacet = useState("catalog-isFacet", () => null);
    const facetName = useState("catalog-facetName", () => null);
    const title = useState("catalog-title", () => null);
    const seoDescription = useState("catalog-seoDescription", () => null);
    const categoryNameGenitive = useState("catalog-categoryNameGenitive", () => null);
    const categoryNameAccusative = useState("catalog-categoryNameAccusative", () => null);
    const categoryName = useState("catalog-categoryName", () => null);
    const popularFacets = useState("catalog-popularFacets", () => null);
    const productsInFacet = useState("catalog-productsInFacet", () => null);
    const topProductsInFacet = useState("catalog-topProductsInFacetData", () => []);
    const geoSeo = useState("catalog-geoSeo", () => null);
    const banners = useState("catalog-banners", () => null);
    const { data: categoryData, status, error: categoryError } = ([__temp, __restore] = withAsyncContext(async () => useAsyncData(`category-${routePath.value}`, async () => {
      const { slug, brands, properties, ranges, sort } = parseCatalogUrl(route.fullPath);
      let orderResult = null;
      const selectedFilters = getInitialFilters();
      let hrefCanonicalString = "";
      let parsedQueryResult = {};
      let newParams = "";
      let facet_combinations_res = [];
      let newFilters = getInitialFilters();
      let viewFiltersPayloadResult = null;
      if (slug) {
        newParams += `${slug}`;
      }
      const query = route?.query;
      let lastEditedFilterResult = {};
      orderResult = sort?.by ? SORT_OPTIONS.find(
        (item) => item?.by === sort?.by && item.type === sort.type
      ) : SORT_OPTIONS[0];
      Object.entries(ranges).forEach(([key, value]) => {
        selectedFilters.ranges[key] = value;
      });
      selectedFilters.brands = brands;
      selectedFilters.promotions = [];
      selectedFilters.properties = properties || {};
      selectedFilters.sale = query.sale || false;
      selectedFilters.promotion_id = query.promotion_id || null;
      selectedFilters.departments = query.stores_id?.split(",").map((id) => +id) || [];
      selectedFilters.fast_pickup = !!query.fast_pickup;
      const paramsResult = {
        ranges,
        equipments: selectedFilters.equipments,
        order_by: orderResult?.by || "popularity",
        order_type: orderResult?.type || "desc"
      };
      if (query?.page && query?.page < 2) {
        throw createError({
          status: 404,
          statusText: "Page Not Found"
        });
      } else if (query?.page && query?.page >= 2) {
        paramsResult.page = query?.page;
      }
      if (selectedFilters.sale) {
        paramsResult.sale = selectedFilters.sale;
      }
      if (selectedFilters.departments.length) {
        paramsResult.stores_id = query.stores_id;
      }
      if (selectedFilters.fast_pickup) {
        paramsResult.fast_pickup = query.fast_pickup;
      }
      let pathParams;
      parsedQueryResult = qs.parse(route?.query, { parseArrays: false })?.param || {};
      parsedQueryResult = pipe(getParsedQueryValues, transformParsedQueryValue, getPropertiesFromParsedQueryWithArrays)(parsedQueryResult) || [];
      if (query.modification_id) {
        paramsResult.modification_id = query.modification_id;
      }
      const rawPath = Array.isArray(route.params.slug) ? route.params.slug.join("/") : route.params.slug;
      const compositeSlug = `/${String(rawPath || slug || "").replace(/^\/+|\/+$/g, "")}`;
      const compositeRes = await fetchCompositeCatalog({
        slug: compositeSlug,
        with: {
          categories: {},
          filters: {
            ...query.modification_id ? { modification_id: query.modification_id } : {}
          },
          products: {
            params: {
              ...Array.isArray(parsedQueryResult) ? {} : parsedQueryResult,
              ...paramsResult
            }
          },
          meta: {
            geo: true,
            popular_facets: true,
            seo: true,
            facet_combinations: true
          }
        }
      });
      const categoryRes = compositeRes?.categories;
      if (!categoryRes) {
        throw createError({
          status: 404,
          statusText: "Page Not Found"
        });
      }
      if (route.query.page && categoryRes.children.length) {
        throw createError({
          status: 404,
          statusText: "Page Not Found"
        });
      }
      const isNeedFetchProducts = !(categoryRes.id === 254 && categoryRes?.children?.length > 0);
      if (isNeedFetchProducts && categoryRes.id) {
        const viewFilters = compositeRes.filters;
        facet_combinations_res = viewFilters.facetCombinations ?? [];
        if (parsedQueryResult.vin) {
          newFilters.vin = parsedQueryResult.vin;
        }
        if (parsedQueryResult.reg_number) {
          newFilters.reg_number = parsedQueryResult.reg_number;
        }
        if (parsedQueryResult.modification_id) {
          newFilters.modification_id = parsedQueryResult.modification_id;
        }
        newFilters.sale = Boolean(parsedQueryResult?.sale) || Boolean(query.sale);
        newFilters.fast_pickup = Boolean(parsedQueryResult?.fast_pickup);
        pathParams = pipe(getPathParamsFromRoute, transformPathParamsToObj)(route);
        if (pathParams.brands.length > 1 || Object.entries(pathParams.properties).some((el) => el[1].length > 1)) {
          throw createError({
            status: 404,
            statusText: "pathParams.brands Page Not Found"
          });
        }
        const brandFilter = viewFilters.filters.find((item) => item.id === FILTER_IDS.brands);
        const brandSlugs = (brandFilter?.values ?? []).map((value) => value.slug);
        if (pathParams.brands?.length) {
          pathParams.brands.forEach((brand) => {
            if (!brandSlugs.includes(brand)) {
              throw createError({
                status: 404,
                statusText: "pathParams.brands 2 Page Not Found"
              });
            }
          });
        }
        if (!isCatalogPropertyPathResolved(pathParams.properties, viewFilters.filters)) {
          throw createError({
            status: 404,
            statusText: "pathParams.properties Page Not Found"
          });
        }
        const viewSelectedFilters = createSelectedFiltersFromCatalogUrl(viewFilters.filters, {
          brandSlugs: pathParams.brands,
          propertyPath: pathParams.properties,
          parsedQuery: parsedQueryResult,
          priceRange: ranges.price,
          storeIds: selectedFilters.departments,
          sale: newFilters.sale,
          fastPickup: newFilters.fast_pickup
        });
        const isAllowedCombinationFacet = isFacetCombinationAllowed(
          getSelectedFacetIds(viewSelectedFilters, viewFilters.seoMeta),
          facet_combinations_res
        );
        if (!isAllowedCombinationFacet) {
          throw createError({
            status: 404,
            statusText: "чпу Page Not Found"
          });
        }
        newFilters = updateFakeLinks(newFilters, categoryRes, isSubdomain, isAllowedSubdomain, null, route?.fullPath, facet_combinations_res);
        viewFiltersPayloadResult = {
          ...viewFilters,
          selectedFilters: viewSelectedFilters
        };
        const brandsFromSelected = selectedFilters.brands;
        if (brandsFromSelected && brandsFromSelected.length && brandsFromSelected[0]) {
          newParams += `/${brandsFromSelected.join("/")}`;
        }
        const propertiesFromSelected = selectedFilters.properties;
        if (propertiesFromSelected) {
          const seoBySlug = Object.values(viewFilters.seoMeta);
          const sortedKeys = getObjectKeys(propertiesFromSelected).sort((left, right) => {
            const leftSort = seoBySlug.find((item) => item.slug === left)?.sort ?? 0;
            const rightSort = seoBySlug.find((item) => item.slug === right)?.sort ?? 0;
            return leftSort - rightSort || String(left).localeCompare(String(right));
          });
          sortedKeys.forEach((propertiesKey) => {
            if (propertiesFromSelected[propertiesKey].length) {
              newParams += `/${propertiesKey}_${propertiesFromSelected[propertiesKey].join(`/${propertiesKey}_`)}`;
            }
          });
        }
      }
      const dataRes = compositeRes.products;
      if (!dataRes) {
        throw createError({
          status: 404,
          statusText: "Page Not Found"
        });
      }
      if (viewFiltersPayloadResult?.availableFilters) {
        dataRes.available_filters = viewFiltersPayloadResult.availableFilters;
      }
      if (dataRes.isFacet && route.query.page) {
        throw createError({
          status: 404,
          statusText: "Page Not Found"
        });
      }
      if (checkFacetPage(siteUrl, dataRes.isFacet, dataRes.isCategory).content && isSubdomain && !isAllowedSubdomain && !getObjectKeys(parsedQueryResult).length) {
        throw createError({
          status: 404,
          statusText: "Page Not Found"
        });
      }
      if (pathParams && pathParams.brands && pathParams.brands.length === 1 && selectedFilters.brands?.length + Object.keys(selectedFilters.properties).length === 1) {
        const brandValue = viewFiltersPayloadResult?.filters?.find((item) => item.id === FILTER_IDS.brands)?.values?.find((value) => value.slug === pathParams.brands[0]);
        lastEditedFilterResult = { propertyKey: "brands", value: brandValue };
        if (brandValue && dataRes.available_filters?.brands) {
          dataRes.available_filters.brands = dataRes.available_filters.brands.filter((el) => el.id !== brandValue.id).concat(viewFiltersPayloadResult.filters.find((item) => item.id === FILTER_IDS.brands)?.values?.map((filter) => ({ id: filter.id, name: filter.name })) ?? []);
        }
      }
      let topProductsInFacetDataRes;
      if (isNeedFetchProducts) {
        topProductsInFacetDataRes = await $api.get(
          `/api/v1/product${pathWithoutParameters.value.requestPath}?limit=5`
        ) || {};
      }
      hrefCanonicalString = "/catalog/" + newParams;
      if (!hrefCanonicalString.endsWith("/")) {
        hrefCanonicalString += "/";
      }
      let currentRoutePath = route?.fullPath;
      if (!currentRoutePath.endsWith("/")) {
        currentRoutePath += "/";
      }
      hrefCanonicalString = siteUrl + "/" + hrefCanonicalString.split("/").filter((el) => !!el).join("/");
      currentRoutePath = siteUrl + "/" + currentRoutePath.split("/").filter((el) => !!el).join("/");
      if (!hrefCanonicalString.endsWith("/")) {
        hrefCanonicalString += "/";
      }
      if (!currentRoutePath.endsWith("/")) {
        currentRoutePath += "/";
      }
      if (hrefCanonicalString !== currentRoutePath) {
        const paramsFromRoute = route?.fullPath.split("?")[1];
        if (paramsFromRoute?.length > 0) {
          hrefCanonicalString += "?" + paramsFromRoute;
          if (hrefCanonicalString.endsWith("/")) {
            hrefCanonicalString = hrefCanonicalString.slice(0, hrefCanonicalString.length - 1);
          }
          if (currentRoutePath.endsWith("/")) {
            currentRoutePath = currentRoutePath.slice(0, currentRoutePath.length - 1);
          }
        }
      }
      if (brands && brands.length && categoryRes.children && categoryRes.children.length) {
        throw createError({
          status: 404,
          statusText: "Page Not Found"
        });
      }
      const typeSizesSlugs = ["diamyetr-", "profil-", "shirina-mm"];
      const isTypeSizesFacet = selectedFilters.brands.concat(getObjectKeys(selectedFilters.properties)).length === typeSizesSlugs.length && selectedFilters.brands.concat(getObjectKeys(selectedFilters.properties)).filter((el) => typeSizesSlugs.includes(el)).length === typeSizesSlugs.length && (!parsedQueryResult || !getObjectKeys(parsedQueryResult).length);
      const isOnlyDiameter = selectedFilters.brands.concat(getObjectKeys(selectedFilters.properties)).every((el) => ["diamyetr-"].includes(el)) && (!parsedQueryResult || !getObjectKeys(parsedQueryResult).length);
      const canShow = categoryRes.slug === "lyegkovyye-shiny" && (!selectedFilters.brands.concat(getObjectKeys(selectedFilters.properties)).length && (!parsedQueryResult || !getObjectKeys(parsedQueryResult).length) || isTypeSizesFacet || isOnlyDiameter);
      const selectedPropertiesKeys = getObjectKeys(selectedFilters.properties);
      const is404TypeSizeFacet = (selectedPropertiesKeys.includes("profil-") || selectedPropertiesKeys.includes("shirina-mm")) && !selectedPropertiesKeys.includes("diamyetr-");
      if (is404TypeSizeFacet) {
        throw createError({ status: 404 });
      }
      let SCMUsableTypeResult = categoryRes.picker_type || "";
      if (!SCMUsableTypeResult.length) {
        newFilters.vin = "";
        newFilters.modification_id = "";
        newFilters.reg_number = "";
      }
      if (categoryRes.id === 254) {
        SCMUsableTypeResult = "vin";
      }
      const geoSeoRes = compositeRes.meta?.geo || {};
      const bannersRes = await $api.get("api/v1/action/get-banners", {
        params: { page_type: "catalog", categoryId: categoryRes.id, cityId: locationStore.userLocation?.id }
      }) || {};
      category.value = categoryRes;
      showTypeSizesShinyBlock.value = !isSubdomain && canShow || false;
      order.value = orderResult;
      facet_combinations.value = facet_combinations_res;
      hrefCanonical.value = hrefCanonicalString || "";
      selected.value = selectedFilters;
      filters.value = newFilters;
      viewFiltersPayload.value = viewFiltersPayloadResult;
      lastEditedFilter.value = lastEditedFilterResult || {};
      catalogRoutePath.value = currentRoutePath || {};
      queryObject.value = parsedQueryResult || {};
      SCMUsableType.value = SCMUsableTypeResult || "";
      data.value = dataRes;
      products.value = dataRes.data || [];
      isCategory.value = !!dataRes.isCategory;
      total.value = dataRes.total;
      nextPage.value = dataRes.next_page_url;
      per_page.value = dataRes.per_page;
      lastPage.value = dataRes.last_page;
      page.value = dataRes.current_page || 1;
      const seoSource = (dataRes.seo && !Array.isArray(dataRes.seo) ? dataRes.seo : null) || (compositeRes.meta?.seo && !Array.isArray(compositeRes.meta.seo) ? compositeRes.meta.seo : null) || {};
      header.value = dataRes.header || "";
      isFacet.value = !!dataRes.isFacet;
      facetName.value = seoSource.facetName;
      title.value = seoSource.title;
      seoDescription.value = seoSource.description;
      categoryNameGenitive.value = seoSource.categoryNameGenitive?.toLowerCase();
      categoryNameAccusative.value = seoSource.categoryNameAccusative?.toLowerCase();
      categoryName.value = seoSource.categoryName;
      popularFacets.value = isNeedFetchProducts ? dataRes.popular_facets || compositeRes.meta?.popular_facets || [] : [];
      productsInFacet.value = topProductsInFacetDataRes || {};
      topProductsInFacet.value = topProductsInFacetDataRes?.data || [];
      geoSeo.value = geoSeoRes || {};
      banners.value = bannersRes || {};
      return true;
    }, {
      watch: [routePath, userLocationId]
    })), __temp = await __temp, __restore(), __temp);
    [__temp, __restore] = withAsyncContext(() => categoriesStore.fetchCategories()), await __temp, __restore();
    if (categoryError.value) {
      if (categoryError.value.status === 404) {
        throw createError({ status: 404 });
      } else {
        captureException(categoryError.value);
        console.error(`Ошибка фетча категории ${route.fullPath}: `, categoryError.value);
      }
    }
    if (decodeURI(catalogRoutePath.value) !== decodeURI(hrefCanonical.value)) {
      if (isAutoPartsCategoryResult.value) {
        throw createError({
          status: 404,
          statusText: "Page Not Found"
        });
      } else {
        navigateTo(hrefCanonical.value, { external: true });
      }
    }
    if (data.value.redirect) {
      navigateTo(data.value.redirect, { redirectCode: data.value.status, external: true });
    }
    const withQueryParams = ref(route?.query?.param);
    const modificationId = ref(route.query?.modification_id || "");
    const hiddenParts = ref(true);
    const showDesktopFilters = ref(true);
    const overlay = ref(false);
    const catalogView = computed(() => userStore.catalogView);
    const setCatalogView = (view) => userStore.SET_CATALOG_VIEW(view);
    const nextPageType = ref("showMore");
    const showFAQ = ref(true);
    const queryPath = ref("");
    const queryString = ref("");
    const viewFiltersFrontQueryParams = ref([]);
    const YRM_banner_filter = ref(true);
    const upperLevelCategory = (parent_id) => {
      return getParentNode(categoriesStore.categories, parent_id);
    };
    const breadcrumbs = computed(() => {
      const chain = [];
      const visited = /* @__PURE__ */ new Set();
      let cat = category.value;
      while (cat && !visited.has(cat.id)) {
        visited.add(cat.id);
        chain.unshift(cat);
        cat = cat.parent_id ? upperLevelCategory(cat.parent_id) : null;
      }
      return [
        { name: "Главная", url: "/" },
        { name: "Каталог", url: "/catalog/" },
        ...chain.map((c, i) => {
          if (i === chain.length - 1) {
            return { name: c.name };
          }
          const fullpath = c.fullpath || chain.slice(0, i + 1).map((x) => x.slug).join("/");
          return { name: c.name, url: `/catalog/${fullpath}/`, isFacet: isFacet.value };
        })
      ];
    });
    const isOpenAside = installmentsStore.isOpenAside;
    const isCdek = locationStore.isCdek;
    const selectedFiltersQuantity = filtersStore.selectedFiltersQuantity;
    const selectedCar = computed(() => garageStore.selectedCar);
    const selectedCarAcceptance = computed(
      () => selectedCar.value ? getCarName(selectedCar.value).trim() : ""
    );
    const availableFilters = computed(() => {
      return Array.isArray(data.value.available_filters) ? {} : data.value.available_filters;
    });
    const isCarSelectShown = computed(() => {
      return showCarSelection.value.default || vinSearchActive.value;
    });
    const vinSearchActive = computed(() => {
      return category.value.picker_type === "vin";
    });
    const showCategoriesGrid = computed(() => {
      return isAutoPartsCategoryResult.value && hiddenParts.value && category.value.children?.length > 0;
    });
    const isMobile = $device.isMobile;
    const showDesktopViewFilters = computed(
      () => !isMobile && !showCategoriesGrid.value && Boolean(categoryId.value) && Boolean(viewFiltersPayload.value)
    );
    const showMobileViewFilters = computed(
      () => isMobile && !showCategoriesGrid.value && Boolean(viewFiltersPayload.value)
    );
    const localFiltersEnabled = computed(() => {
      const { fast_pickup, sale, departments } = selected.value;
      return [fast_pickup, sale].some((i) => i) || !!departments.length;
    });
    const noProducts = computed(() => {
      return !products.value?.length && !selectedCar.value;
    });
    const noProductsByCurrentCar = computed(() => {
      return !!(!overlay.value && !products.value?.length && !selectedFiltersQuantity && !localFiltersEnabled.value && selectedCar.value);
    });
    const showCarSelection = computed(() => {
      const types = { 45: "tyresFilters" };
      const typeParts = types[category.value.id];
      return {
        withParams: typeParts || null,
        default: [23, 21, 5, 35, 133, 27].includes(category.value.id)
      };
    });
    const categoryMarkupData = computed(() => {
      return {
        title: header.value,
        name: category.value?.name,
        url: hrefCanonical.value,
        lowPrice: productsInFacet.value?.min_price,
        highPrice: productsInFacet.value?.max_price,
        offerCount: productsInFacet.value?.total,
        products: products.value
      };
    });
    const isPaginationShow = computed(() => {
      return !isCategoryChildren.value && !isFacet.value;
    });
    const toggleIsOpenAside = (payload) => {
      installmentsStore.TOGGLE_IS_OPEN_ASIDE(payload);
    };
    const resetSelectedCar = () => {
      garageStore.selectedCar = null;
    };
    const clearFilters = () => {
      filtersStore.RESET_ALL_FILTERS();
    };
    const getProducts = async (params) => {
      if (params?.page && category.value.children?.length) {
        createError({
          status: 404,
          statusText: "Page Not Found"
        });
      }
      if (showCategoriesGrid.value) {
        return;
      }
      overlay.value = true;
      try {
        const query = queryObject.value || {};
        if (query.fast_pickup) {
          filters.value.fast_pickup = query.fast_pickup;
        }
        let queryPathNew = queryPath.value || "";
        let queryString2 = queryObject.value || {};
        if (params && params?.page > 1) {
          queryString2.page = params.page;
        }
        if (SCMUsableType.value && selectedCar.value?.modification?.id) {
          queryString2.modification_id = selectedCar.value.modification.id;
        }
        if (SCMUsableType.value && selectedCar.value?.reg_number) {
          queryString2.reg_number = selectedCar.value.reg_number;
        }
        const queryObjectForFront = {
          param: JSON.parse(JSON.stringify(queryString2))
        };
        if (isSubdomain && queryPath.value && !isAllowedSubdomain) {
          queryObjectForFront.param.brands = queryPath.value.split("/");
        }
        queryObjectForFront.page = queryObjectForFront.param.page;
        delete queryObjectForFront.param.page;
        let queryStringForFront = [];
        getObjectKeys(queryObjectForFront.param.properties).forEach(
          (propertyId) => {
            Object.entries(
              queryObjectForFront.param.properties[propertyId]
            ).forEach(([index, value]) => {
              queryStringForFront.push(
                `param=properties-${propertyId}-${index}_${value}`
              );
            });
          }
        );
        if (queryObjectForFront.param.brands) {
          Object.entries(queryObjectForFront.param.brands).forEach(
            ([index, value]) => {
              queryStringForFront.push(`param=brands-${index}_${value}`);
            }
          );
        }
        if (queryObjectForFront.page) {
          queryStringForFront.push("page=" + queryObjectForFront.page);
        }
        if (viewFiltersFrontQueryParams.value.length) {
          queryStringForFront = [...viewFiltersFrontQueryParams.value];
          if (queryObjectForFront.page) {
            queryStringForFront.push("page=" + queryObjectForFront.page);
          }
        }
        queryStringForFront = queryStringForFront.join("&");
        const productParams = queryString2;
        queryString2 = qs.stringify(queryString2);
        const topProductsInFacetRes = await $api.get(
          `${"/api/v1/product/" + category.value.slug + (queryPathNew ? `/${queryPathNew}/` : "")}?limit=5`
        ).catch((err) => {
          console.error(err);
          return [];
        });
        const productsPath = `${category.value.slug}${queryPathNew ? `/${queryPathNew}` : ""}`;
        const productsComposite = await fetchCompositeCatalog({
          slug: `/${String(productsPath).replace(/^\/+|\/+$/g, "")}`,
          with: {
            filters: {
              ...modificationId.value ? { modification_id: modificationId.value } : {}
            },
            products: { params: productParams }
          }
        });
        const response = productsComposite?.products;
        const nextAvailable = productsComposite?.filters?.availableFilters;
        if (!response) {
          throw new Error(
            "Response is empty. Fetched url: /api/v1/product/" + category.value.slug + (queryPathNew ? `/${queryPathNew}/` : "") + `${queryString2 ? "?" + queryString2 : ""}`
          );
        }
        if (response.isFacet && route.query?.page) {
          showError({
            status: 404,
            statusText: "Page Not Found"
          });
        }
        if (lastEditedFilter?.value && lastEditedFilter.value?.propertyKey === "properties" && nextAvailable?.properties) {
          const lastAvailableById = data.value.available_filters.properties.find(
            (el) => el?.id === lastEditedFilter.value?.value?.property_id
          );
          const lastIsEmptySelected = !selected.value.properties.find(
            (selected2) => selected2.id === lastEditedFilter.value?.value?.property_id
          );
          if (lastIsEmptySelected) {
            data.value.available_filters = nextAvailable;
          } else {
            data.value.available_filters.properties = nextAvailable.properties.filter(
              (filter) => filter.id !== lastEditedFilter.value?.value?.property_id
            ).concat(lastAvailableById);
            data.value.available_filters.brands = nextAvailable.brands;
          }
        } else if (lastEditedFilter?.value && lastEditedFilter.value?.propertyKey === "brands" && nextAvailable?.brands) {
          const lastAvailableById = data.value.available_filters.brands;
          const lastIsEmptySelected = !selected.value.brands.length;
          if (lastIsEmptySelected) {
            data.value.available_filters = nextAvailable;
          } else {
            data.value.available_filters.brands = nextAvailable.brands.filter((el) => el.id !== lastEditedFilter.value?.value?.id).concat(lastAvailableById).concat([{ id: lastEditedFilter.value?.value?.id, name: lastEditedFilter.value?.value?.name }]);
            data.value.available_filters.properties = nextAvailable.properties;
          }
        } else {
          data.value.available_filters = nextAvailable;
        }
        popularFacets.value = response.popular_facets || [];
        topProductsInFacet.value = topProductsInFacetRes?.data;
        productsInFacet.value = topProductsInFacetRes;
        title.value = response.seo?.title ?? "";
        seoDescription.value = response.seo?.description ?? "";
        facetName.value = response.seo?.facetName ?? "";
        categoryNameGenitive.value = response.seo?.categoryNameGenitive?.toLowerCase() ?? "";
        categoryNameAccusative.value = response.seo?.categoryNameAccusative?.toLowerCase() ?? "";
        categoryName.value = response.seo?.categoryName ?? "";
        header.value = response.header;
        checkFAQAvailability();
        isCategory.value = response.isCategory;
        isFacet.value = response.isFacet;
        nextPage.value = response.next_page_url;
        lastPage.value = response.last_page;
        total.value = response.total;
        per_page.value = response.per_page;
        if (queryObject.value.brands && queryObject.value.brands.length) {
          queryPathNew = [...queryPathNew.split("/")].reduce((acc, s) => {
            if (filters.value.brands.map((el) => el.slug).includes(s)) {
              if (!queryObject.value.brands.includes(s)) {
                acc.push(s);
              }
            } else {
              acc.push(s);
            }
            return acc;
          }, []).join("/");
        }
        page.value = response.current_page;
        const frontURL = isSubdomain && !isAllowedSubdomain ? `/catalog/${category.value.slug}/${queryStringForFront ? "?" + queryStringForFront : ""}` : `/catalog/${category.value.slug}/${queryPathNew ? `${queryPathNew}/` : ""}${queryStringForFront ? "?" + queryStringForFront : ""}`;
        const url = new URL(frontURL, window.location.origin);
        if (!isPaginationShow.value) url.searchParams.delete("page");
        window.history.pushState(null, null, url.pathname + url.search);
        hrefCanonical.value = document.location.href.replace(/\?.*/g, "");
        if (response && response.data) {
          products.value = [...products.value, ...response.data];
        }
        if (response && response.searchData) {
          if (filters.value.brands.length === 0) {
            filters.value.brands = response.searchData.brands.map((el) => ({
              ...el,
              fakeLink: isSubdomain && !isAllowedSubdomain ? "" : "/catalog/" + category.value.slug + "/" + el.slug + "/",
              checked: queryObject.value?.brand_ids?.map((el2) => +el2).includes(el.id) || false
            }));
            if (queryObject.value.order_type && queryObject.value.order_by) {
              order.value = SORT_OPTIONS.find(
                (el) => el.type === queryObject.value.order_type && el.by === queryObject.value.order_by
              );
            }
          }
        }
        filters.value = updateFakeLinks(filters.value, category.value, isSubdomain, isAllowedSubdomain, queryPath.value, document.location.pathname, facet_combinations.value);
        commitFilters();
        getAvailableStoresFn();
      } catch (error) {
        if (error.status === 404) {
          throw createError({
            status: 404,
            statusText: "Page Not Found",
            fatal: true
          });
        } else {
          console.error(error);
        }
        page.value = 1;
        resetAllFilters();
      }
      detectTypeSizeShinyShow();
      overlay.value = false;
    };
    const viewFiltersLocationContext = computed(() => ({
      categorySlug: category.value?.slug || "",
      categoryHasChildren: Boolean(category.value?.children?.length),
      isSubdomain,
      isAllowedSubdomain
    }));
    const viewFiltersReloadKey = computed(
      () => `${categoryId.value || ""}:${modificationId.value || ""}`
    );
    const viewFiltersLoader = computed(() => {
      if (!category.value?.slug) return void 0;
      const slug = category.value.slug;
      const modification = Number(modificationId.value) || void 0;
      return async () => {
        const response = await fetchCompositeCatalog({
          slug: `/${slug}`,
          with: {
            filters: {
              ...modification ? { modification_id: modification } : {}
            },
            meta: { seo: true, facet_combinations: true }
          }
        });
        const payload = response?.filters ?? {
          filters: [],
          selectedFilters: {},
          seoMeta: {},
          facetCombinations: [],
          availableFilters: {}
        };
        if (payload.availableFilters && data.value) {
          data.value.available_filters = payload.availableFilters;
        }
        return payload;
      };
    });
    const { applyViewFilters, applyPageParams, syncLocation } = usePageCatalogViewFilters({
      queryPath,
      queryObject,
      queryString,
      products,
      page,
      withQueryParams,
      frontQueryParams: viewFiltersFrontQueryParams,
      refreshProducts: () => getProducts()
    });
    const syncLocationFromViewFiltersPayload = (selectedFilters) => {
      const payload = viewFiltersPayload.value;
      if (!payload) return;
      syncLocation(buildCatalogFilterLocation(
        payload.filters,
        selectedFilters ?? payload.selectedFilters,
        payload.seoMeta,
        {
          ...viewFiltersLocationContext.value,
          facetCombinations: payload.facetCombinations
        }
      ));
    };
    watch(viewFiltersPayload, () => syncLocationFromViewFiltersPayload(), { immediate: true });
    const onViewFiltersChange = async (payload) => {
      filters.value = syncLegacyFiltersFromViewSelection(
        filters.value,
        payload.selectedFilters
      );
      getSelectedFiltersString();
      if (payload.lastEditedFilter) {
        const { filterId, valueId } = payload.lastEditedFilter;
        if (filterId === FILTER_IDS.brands || filterId !== FILTER_IDS.price && filterId !== FILTER_IDS.promotions && filterId !== FILTER_IDS.fastPickup && filterId !== FILTER_IDS.equipments && filterId !== FILTER_IDS.departments) {
          lastEditedFilter.value = {
            propertyKey: filterId === FILTER_IDS.brands ? "brands" : "properties",
            value: {
              id: valueId,
              property_id: filterId,
              name: void 0
            }
          };
        } else {
          lastEditedFilter.value = null;
        }
      }
      await applyViewFilters(payload);
    };
    const updateFilters = async () => {
      if (showCategoriesGrid.value) {
        return;
      }
      const filtersComposite = await fetchCompositeCatalog({
        slug: `/${category.value.slug}`,
        with: {
          filters: {
            ...modificationId.value ? { modification_id: modificationId.value } : {}
          },
          meta: { seo: true, facet_combinations: true }
        }
      });
      const filtersResponse = filtersComposite?.filters;
      if (!filtersResponse) {
        return;
      }
      facet_combinations.value = filtersResponse.facetCombinations;
      if (filtersResponse.availableFilters && data.value) {
        data.value.available_filters = filtersResponse.availableFilters;
      }
    };
    const getSelectedFiltersString = () => {
      const doFilter = (entry) => {
        const typeofEntry = typeof entry;
        const getNode = (res2, obj2) => {
          if (obj2.values && (obj2.filter_type === "checkbox" || obj2.filter_type === "radio" || !obj2?.filter_type)) {
            const inners = obj2.values.reduce(getNode, []);
            if (inners.length) {
              res2.push({ ...obj2, values: inners });
            }
          } else if (obj2.checked) {
            res2.push(obj2);
          } else if (obj2.filter_type === "range") {
            if (obj2.value?.max !== obj2.value?.value?.max || obj2.value?.min !== obj2.value?.value?.min) {
              res2.push(obj2);
            }
          } else if (obj2.filter_type === "toggle") {
            if (obj2.value) {
              obj2.values.sort((a) => a.value === "Да" ? -1 : 1);
              res2.push(obj2);
            }
          }
          return res2;
        };
        let res;
        if (typeofEntry === "object" && Array.isArray(entry)) {
          res = entry.reduce(getNode, []);
        } else if (typeofEntry === "object") {
          res = entry;
        } else {
          res = entry;
        }
        return res;
      };
      getObjectKeys(filters.value).forEach((key) => {
        selected.value[key] = doFilter(filters.value[key]);
      });
      const path = [];
      const obj = {
        ranges: {
          price: {
            value: {}
          },
          properties: {}
        },
        properties: {}
      };
      if (selected.value?.departments?.length) {
        obj.stores_id = [];
        selected.value.departments.map(
          (city) => city.values.forEach((store) => obj.stores_id.push(store.store_id))
        );
      }
      if (selected.value?.equipments?.length) {
        obj.equipments = selected.value.equipments.map((el) => el.id);
      }
      if (selected.value?.promotions?.length) {
        obj.promotions = selected.value.promotions.map((el) => el.id);
      }
      if (selected.value.brands?.length) {
        const brandsFromSelected = JSON.parse(
          JSON.stringify(selected.value.brands)
        );
        if (brandsFromSelected.length === 1 && !(isSubdomain && !isAllowedSubdomain) && category.value?.children?.length === 0) {
          path.push(brandsFromSelected[0].slug);
        } else {
          obj.brands = selected.value.brands.map((el) => el.slug);
        }
      }
      if (selected.value?.fast_pickup) {
        obj.fast_pickup = true;
      }
      if (selected.value?.sale) {
        obj.sale = selected.value?.sale;
      }
      if (+selected.value?.ranges?.price?.max !== +selected.value?.ranges?.price?.value?.max || +selected.value?.ranges?.price?.min !== +selected.value?.ranges?.price?.value?.min) {
        obj.ranges.price = {
          min: +selected.value?.ranges?.price?.value?.min,
          max: +selected.value?.ranges?.price?.value?.max
        };
      }
      if (selected.value.properties && selected.value.properties.length) {
        const propertiesFromSelected = JSON.parse(
          JSON.stringify(selected.value.properties)
        );
        propertiesFromSelected.sort((a, b) => {
          if (b.sort > a.sort) {
            return -1;
          }
          if (b.sort < a.sort) {
            return 1;
          }
          return 0;
        });
        let isAllowedCombination = false;
        if (!facet_combinations.value.length) {
          isAllowedCombination = true;
        } else {
          const selectedFacetProps = [];
          propertiesFromSelected.forEach((property) => {
            if (property.use_facet_header) {
              const checkedValues = property.values.filter((v) => v.checked);
              if (checkedValues.length) {
                checkedValues.forEach(() => {
                  selectedFacetProps.push(property.id);
                });
              }
            }
          });
          if (selectedFacetProps.length === 1) {
            isAllowedCombination = true;
          } else if (selectedFacetProps.length > 1) {
            const selectedSorted = selectedFacetProps.slice().sort((a, b) => a - b).join(",");
            for (const combo of facet_combinations.value) {
              const comboUnique = combo.filter((id, idx, arr) => arr.indexOf(id) === idx);
              const comboSorted = comboUnique.slice().sort((a, b) => a - b).join(",");
              if (selectedSorted === comboSorted) {
                isAllowedCombination = true;
                break;
              }
            }
          }
        }
        propertiesFromSelected.forEach((property) => {
          if (property.filter_type === "range") {
            if (+property.value?.max !== +property.value?.value?.max || +property.value?.min !== +property.value?.value?.min) {
              obj.ranges.properties[property.id] = {
                min: +property.value?.value?.min,
                max: +property.value?.value?.max
              };
            }
          } else if (property.filter_type === "toggle") {
            if (property.value) {
              path.push(`${property.slug}_${property.values[0].slug}`);
            }
          } else if (selected.value?.brands?.length > 1) {
            if (!Object.prototype.hasOwnProperty.call(obj.properties, property.id.toString())) {
              obj.properties[property.id.toString()] = [];
            }
            property.values.forEach((el) => {
              obj.properties[property.id.toString()].push(el.slug);
            });
          } else if (selected.value?.brands?.length === 1 && !property.brand_linking) {
            if (!Object.prototype.hasOwnProperty.call(obj.properties, property.id.toString())) {
              obj.properties[property.id.toString()] = [];
            }
            property.values.forEach((el) => {
              obj.properties[property.id.toString()].push(el.slug);
            });
          } else if (selected.value?.brands?.length === 1 && property.brand_linking && property.use_facet_header) {
            if (!Object.prototype.hasOwnProperty.call(obj.properties, property.id.toString())) {
              obj.properties[property.id.toString()] = [];
            }
            const checkedSameProperties = property.values.filter((el) => el.checked).length;
            property.values.forEach((el) => {
              if (checkedSameProperties === 1 && el.checked && (el.is_active === true || el.is_active === 1) && isAllowedCombination) {
                path.push(`${property.slug}_${el.slug}`);
              } else {
                obj.properties[property.id.toString()].push(el.slug);
              }
            });
          } else if (property.use_facet_header && (!isSubdomain || isAllowedSubdomain)) {
            if (!Object.prototype.hasOwnProperty.call(obj.properties, property.id.toString())) {
              obj.properties[property.id.toString()] = [];
            }
            property.values.forEach((el, _i, properties) => {
              if (properties.filter((f) => f.checked).length === 1 && el.checked && (el.is_active === true || el.is_active === 1) && isAllowedCombination) {
                path.push(`${property.slug}_${el.slug}`);
              } else {
                obj.properties[property.id.toString()].push(el.slug);
              }
            });
          } else if (property.use_facet_header && (isSubdomain && !isAllowedSubdomain)) {
            obj.properties[property.id.toString()] = [];
            property.values.forEach((el) => {
              obj.properties[property.id.toString()].push(el.slug);
            });
          } else {
            obj.properties[property.id.toString()] = [];
            property.values.forEach((el, i, properties) => {
              if (el.checked && (!property.use_facet_header || isSubdomain && !isAllowedSubdomain)) {
                obj.properties[property.id.toString()].push(el.slug);
              } else if (el.checked) {
                if (properties.filter((f) => f.checked).length === 1) {
                  path.push(`${property.slug}_${el.slug}`);
                } else {
                  obj.properties[property.id.toString()].push(el.slug);
                }
              }
            });
          }
        });
      }
      if (+page.value !== 1) {
        obj.page = page.value;
      }
      if (!(order.value.by === "popularity" && order.value.type === "desc")) {
        obj.order_by = order.value.by;
        obj.order_type = order.value.type;
      }
      selected.value.vin = isCarSelectShown.value && !vinSearchActive.value ? "" : selectedCar.value?.vin || "";
      selected.value.modification_id = selectedCar.value?.modification_id || "";
      if (SCMUsableType.value && SCMUsableType.value === "vin" && selected.value.vin) {
        obj.vin = selected.value.vin;
      }
      if (SCMUsableType.value && SCMUsableType.value === "main" && selected.value.modification_id) {
        obj.modification_id = selected.value.modification_id;
      }
      if (viewFiltersPayload.value) {
        applyPageParams(obj);
        return;
      }
      queryPath.value = "";
      queryString.value = "";
      queryObject.value = {};
      queryPath.value = path.join("/");
      queryString.value = qs.stringify(obj);
      queryObject.value = obj;
      const { updatedQueryPath, updatedQueryString, updatedQueryObject } = mutateQueryStringForSEO(
        queryObject.value,
        queryPath.value,
        queryString.value,
        selected.value
      );
      if (typeof updatedQueryPath === "string") queryPath.value = updatedQueryPath;
      if (updatedQueryString) queryString.value = updatedQueryString;
      if (updatedQueryObject) queryObject.value = updatedQueryObject;
      const newQueryObject = qs.parse(queryString.value);
      delete newQueryObject.page;
      withQueryParams.value = !!qs.stringify(newQueryObject);
    };
    const commitFilters = () => {
      try {
        filters.value = JSON.parse(JSON.stringify(filters.value));
      } catch {
        filters.value = { ...filters.value };
      }
    };
    const resetAllFilters = () => {
      try {
        const resetFilter = (entry) => {
          const typeofEntry = typeof entry;
          const getNode = (res2, obj) => {
            if (obj.values && (obj.filter_type === "checkbox" || obj.filter_type === "radio" || !obj?.filter_type)) {
              const inners = obj.values.reduce(getNode, []);
              if (inners.length) {
                res2.push({ ...obj, values: inners });
              }
            } else if (obj.checked) {
              obj.checked = false;
              res2.push(obj);
            } else if (obj.filter_type === "range") {
              obj.value = {
                min: obj.value.min,
                max: obj.value.max,
                value: {
                  min: obj.value.min,
                  max: obj.value.max
                }
              };
              res2.push(obj);
            } else if (obj.filter_type === "toggle") {
              obj.value = false;
              res2.push(obj);
            } else {
              res2.push(obj);
            }
            return res2;
          };
          let res;
          if (typeofEntry === "object" && Array.isArray(entry)) {
            res = entry.reduce(getNode, []);
          } else if (typeofEntry === "object" && entry) {
            if (getObjectKeys(entry).includes("price")) {
              res = {
                price: {
                  min: entry.price.min,
                  max: entry.price.max,
                  value: {
                    min: entry.price.min,
                    max: entry.price.max
                  }
                }
              };
            }
          } else if (typeof entry === "boolean") {
            res = false;
          } else {
            res = entry;
          }
          return res;
        };
        getObjectKeys(filters.value).forEach((key) => {
          filters.value[key] = resetFilter(filters.value[key]);
        });
        commitFilters();
        resetSelectedCar();
        lastEditedFilter.value = null;
        if (viewFiltersPayload.value) {
          viewFiltersPayload.value = {
            ...viewFiltersPayload.value,
            selectedFilters: {}
          };
          viewFiltersSelectionSyncKey.value += 1;
        }
        syncLocationFromViewFiltersPayload({});
        getSelectedFiltersString();
        products.value = [];
        getProducts();
      } catch (error) {
        console.error(error);
      }
    };
    const getAvailableStoresFn = () => {
      filters.value.departments = getAvailableStores(
        queryObject.value,
        storeListStore.storeList,
        locationStore.userLocation?.city_kladr_id
      );
    };
    const changeOrder = async (ev) => {
      order.value = ev;
      commitFilters();
      getSelectedFiltersString();
      products.value = [];
      await getProducts();
    };
    const detectTypeSizeShinyShow = () => {
      if (category.value.slug !== "lyegkovyye-shiny") {
        showTypeSizesShinyBlock.value = false;
        return;
      }
      const typeSizesSlugs = ["diamyetr-", "profil-", "shirina-mm"];
      const queryPathKeys = queryPath.value.split("/").map((el) => el.split("_")[0]).filter((el) => !!el);
      const isTypeSizesFacet = queryPathKeys.length === typeSizesSlugs.length && queryPathKeys.filter((el) => typeSizesSlugs.includes(el)).length === typeSizesSlugs.length && !queryString.value;
      const isOnlyDiameter = queryPathKeys.every((el) => ["diamyetr-"].includes(el)) && !queryString.value;
      const canShow = category.value.slug === "lyegkovyye-shiny" && (!queryPathKeys.length && !queryString.value || isTypeSizesFacet || isOnlyDiameter);
      showTypeSizesShinyBlock.value = !isSubdomain && canShow || false;
    };
    const onCreateApplicationClick = () => {
      useComponentsStore().setVisibleComponent({
        componentName: "feedBackAside",
        status: true,
        selectedForm: 5,
        actions: [5]
      });
    };
    const updateCar = async (car) => {
      if (!SCMUsableType.value) {
        return;
      }
      modificationId.value = car?.modification_id || car?.modification?.id || null;
      await updateFilters();
      filters.value.vin = isCarSelectShown.value && !vinSearchActive.value ? "" : car?.vin || "";
      filters.value.modification_id = car?.modification_id || "";
      setTimeout(() => {
        getSelectedFiltersString();
        products.value = [];
        getProducts();
      }, 300);
      ymGoal("filled in the clarifications");
    };
    const showMoreProducts = async () => {
      nextPageType.value = "showMore";
      overlay.value = true;
      getSelectedFiltersString();
      await getProducts({ page: page.value + 1 });
    };
    const goToPage = (page2) => {
      nextPageType.value = "showByPageCount";
      getSelectedFiltersString();
      products.value = [];
      getProducts({ page: Number(page2) }).then(() => {
        scrollToElement(pageContentCatalogRef.value, -200);
      });
      ymGoal("catalog_pagination");
    };
    const checkFAQAvailability = () => {
      const props = Object.values(selected.value.properties).some(
        (i) => !!i.length
      );
      showFAQ.value = page.value === 1 && !selected.value.brands.length && !props;
    };
    const resetVin = (evt, vin = null) => {
      resetSelectedCar();
      if (vin === null) {
        products.value = [];
        getProducts();
      }
    };
    watch(selectedCar, (car) => {
      updateCar(car);
      if (!car || !route.path.includes("avtozapchasti")) {
        return;
      }
      const isNativeCar = car.mark?.catalog_type === "acat_by_auto" && car.automodel?.acat_id && car.automodel?.acat_model_id;
      const target = isNativeCar ? "/catalog-native/" : car.laximo?.laximoData ? "/catalog-original/" : null;
      if (!target) {
        return;
      }
      setTimeout(() => navigateTo(target), 300);
    });
    onMounted(async () => {
      bus.emit("closeNavMenu");
      if (document.documentElement.offsetWidth <= 991) {
        showDesktopFilters.value = false;
      }
      if (selectedCar.value) {
        await updateCar(selectedCar.value);
      }
      viewItemListGoogleEvent(products.value, category.value?.name);
      checkFAQAvailability();
      if (selectedCar.value && selectedCar.value.vin && route.path.includes("avtozapchasti") && selectedCar.value.automodel && selectedCar.value.automodel.catalog_type === "laximo") {
        setTimeout(() => {
          navigateTo("/catalog-original/");
        }, 300);
      } else if (selectedCar.value && route.path.includes("avtozapchasti") && selectedCar.value.automodel && selectedCar.value.automodel.acat_id && selectedCar.value.automodel.acat_model_id && selectedCar.value.automodel.catalog_type === "acat_by_auto") {
        setTimeout(() => {
          navigateTo("/catalog-native/");
        }, 300);
      }
      if (!showCategoriesGrid.value) {
        getAvailableStoresFn();
      }
      if (isCdek.value) {
        await departmentsStore.getPvzByCity({
          kladr_id: userLocation.value?.city_kladr_id,
          fias_id: userLocation.value?.data?.fias_id,
          type: "PVZ",
          location: userLocation.value?.value,
          short: true
        });
      }
      trackCategoryView(categoryId.value);
      await nextTick();
      if (flags.value.yrmCatFilterBanners !== "false") {
        fetchYRMBanner({
          pageId: 18935197,
          containerId: "adfox_3210304440",
          impId: 3,
          callback: () => YRM_banner_filter.value = false
        });
      }
      if (products.value && products.value.length) {
        await categoryViewEvent({
          pageNumber: page.value,
          categoryName: category.value.name,
          breadcrumbs: breadcrumbs.value.slice(1, -1).map((item) => item?.name),
          pageProducts: products.value.map((product) => String(product.id)),
          categoryId: String(category.value?.id),
          isFromRedirect: false
        });
      }
    });
    onBeforeUnmount(() => {
      clearFilters();
    });
    usePageSeoHead({
      page,
      seoDescription,
      title,
      hrefCanonical,
      breadcrumbs,
      siteUrl,
      isFacet,
      isCategory,
      withQueryParams
    });
    return (_ctx, _cache) => {
      const _component_ClientOnly = __nuxt_component_0;
      return openBlock(), createElementBlock(Fragment, null, [
        createVNode(_component_ClientOnly, null, {
          default: withCtx(() => [
            unref(status) === "pending" ? (openBlock(), createBlock(Overlay, {
              key: 0,
              margin: "15%"
            })) : createCommentVNode("", true)
          ]),
          _: 1
        }),
        createBaseVNode("div", _hoisted_1, [
          createBaseVNode("div", _hoisted_2, [
            createVNode(_sfc_main$l, { items: unref(breadcrumbs) }, null, 8, ["items"]),
            unref(products) && unref(products).length ? (openBlock(), createBlock(_sfc_main$i, {
              key: 0,
              categoryMarkupData: unref(categoryMarkupData)
            }, null, 8, ["categoryMarkupData"])) : createCommentVNode("", true),
            unref(category) && unref(category).children ? (openBlock(), createElementBlock("div", _hoisted_3, [
              createVNode(SubcategorySliderInCatalog, {
                class: "list-mobile-categories",
                categories: unref(category).children
              }, null, 8, ["categories"])
            ])) : createCommentVNode("", true),
            createBaseVNode("main", null, [
              unref(banners) && unref(banners).catalog_top && unref(banners).catalog_top.length ? (openBlock(), createBlock(PromoBanner, {
                key: 0,
                class: "catalog-slider--top",
                bannerData: unref(banners).catalog_top,
                isFullWidth: ""
              }, null, 8, ["bannerData"])) : createCommentVNode("", true),
              createVNode(_sfc_main$h, {
                type: unref(SCMUsableType),
                category: unref(category)
              }, null, 8, ["type", "category"]),
              createVNode(PageViewCatalogTitle, {
                header: unref(header),
                total: unref(total)
              }, null, 8, ["header", "total"]),
              createBaseVNode("div", {
                class: normalizeClass(["main-container", [unref(isAutoPartsCategoryResult) ? "mt50px" : "mt20px"]])
              }, [
                createBaseVNode("div", _hoisted_4, [
                  unref(category) && unref(showDesktopFilters) ? (openBlock(), createBlock(_sfc_main$3, {
                    key: 0,
                    category: unref(category),
                    isAutoPartsCategory: unref(isAutoPartsCategoryResult),
                    showDesktopViewFilters: unref(showDesktopViewFilters),
                    viewFiltersPayload: unref(viewFiltersPayload),
                    viewFiltersLoader: unref(viewFiltersLoader),
                    viewFiltersReloadKey: unref(viewFiltersReloadKey),
                    viewFiltersSelectionSyncKey: unref(viewFiltersSelectionSyncKey),
                    availableFilters: unref(availableFilters) || {},
                    locationContext: unref(viewFiltersLocationContext),
                    acceptanceValue: unref(selectedCarAcceptance),
                    showRetailMediaBanner: unref(YRM_banner_filter),
                    filterBanners: unref(banners) && unref(banners).catalog_filters,
                    onChangeFilters: onViewFiltersChange,
                    onClearAcceptance: resetSelectedCar
                  }, null, 8, ["category", "isAutoPartsCategory", "showDesktopViewFilters", "viewFiltersPayload", "viewFiltersLoader", "viewFiltersReloadKey", "viewFiltersSelectionSyncKey", "availableFilters", "locationContext", "acceptanceValue", "showRetailMediaBanner", "filterBanners"])) : createCommentVNode("", true),
                  unref(category) ? (openBlock(), createElementBlock("div", {
                    key: 1,
                    ref_key: "pageContentCatalogRef",
                    ref: pageContentCatalogRef,
                    class: "page-content col-lg-8 col-xl-9 col-md-12 pr0"
                  }, [
                    unref(showCategoriesGrid) ? (openBlock(), createBlock(_sfc_main$d, {
                      key: 0,
                      category: unref(category),
                      isFacet: unref(isFacet)
                    }, null, 8, ["category", "isFacet"])) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                      createVNode(_sfc_main$9, {
                        facets: unref(popularFacets),
                        categorySlug: unref(category).slug,
                        isSubdomain: unref(isSubdomain),
                        isAllowedSubdomain: unref(isAllowedSubdomain)
                      }, null, 8, ["facets", "categorySlug", "isSubdomain", "isAllowedSubdomain"]),
                      unref(categoryId) ? (openBlock(), createBlock(_sfc_main$m, {
                        key: 0,
                        sort: unref(order),
                        catalogView: unref(catalogView),
                        showMobileViewFilters: unref(showMobileViewFilters),
                        viewFiltersPayload: unref(viewFiltersPayload),
                        viewFiltersLoader: unref(viewFiltersLoader),
                        viewFiltersReloadKey: unref(viewFiltersReloadKey),
                        viewFiltersSelectionSyncKey: unref(viewFiltersSelectionSyncKey),
                        availableFilters: unref(availableFilters) || {},
                        locationContext: unref(viewFiltersLocationContext),
                        acceptanceValue: unref(selectedCarAcceptance),
                        "onUpdate:sort": changeOrder,
                        "onUpdate:view": setCatalogView,
                        onChangeFilters: onViewFiltersChange,
                        onClearAcceptance: resetSelectedCar
                      }, null, 8, ["sort", "catalogView", "showMobileViewFilters", "viewFiltersPayload", "viewFiltersLoader", "viewFiltersReloadKey", "viewFiltersSelectionSyncKey", "availableFilters", "locationContext", "acceptanceValue"])) : createCommentVNode("", true),
                      createVNode(_sfc_main$6, {
                        products: unref(products),
                        showMethod: unref(catalogView),
                        categoryId: unref(categoryId),
                        betweenBanners: unref(banners) && unref(banners).catalog_between_products,
                        loading: unref(overlay),
                        nextPage: unref(nextPage),
                        page: +unref(page) || 1,
                        lastPage: unref(lastPage),
                        showPagination: unref(isPaginationShow),
                        onShowMore: showMoreProducts,
                        onGoToPage: goToPage
                      }, {
                        default: withCtx(() => [
                          unref(overlay) && unref(noProducts) ? (openBlock(), createBlock(PageViewCatalogEmpty, {
                            key: 0,
                            reason: "loading"
                          })) : !unref(categoryId) ? (openBlock(), createBlock(PageViewCatalogEmpty, {
                            key: 1,
                            reason: "no-category"
                          })) : unref(noProducts) && unref(categoryId) ? (openBlock(), createBlock(PageViewCatalogEmpty, {
                            key: 2,
                            reason: "no-params",
                            onReset: resetAllFilters
                          })) : createCommentVNode("", true)
                        ]),
                        _: 1
                      }, 8, ["products", "showMethod", "categoryId", "betweenBanners", "loading", "nextPage", "page", "lastPage", "showPagination"])
                    ], 64)),
                    createVNode(_component_ClientOnly, null, {
                      default: withCtx(() => [
                        unref(isMobile) ? (openBlock(), createBlock(BannerOrderSelectionParts, {
                          key: 0,
                          class: "mt40px"
                        })) : createCommentVNode("", true)
                      ]),
                      _: 1
                    }),
                    withDirectives(createVNode(_sfc_main$4, {
                      categoryNameAccusative: unref(categoryNameAccusative),
                      isFacet: unref(isFacet),
                      facetName: unref(facetName),
                      geoSeo: unref(geoSeo),
                      productsInFacet: unref(productsInFacet),
                      availableFilters: unref(availableFilters),
                      total: unref(total),
                      siteUrl: unref(siteUrl),
                      isCategory: unref(isCategory),
                      isSubdomain: unref(isSubdomain),
                      isAllowedSubdomain: unref(isAllowedSubdomain),
                      category: unref(category),
                      categoryName: unref(categoryName),
                      brands: unref(filters) && unref(filters).brands,
                      topProductsInFacet: unref(topProductsInFacet),
                      showTypeSizesShinyBlock: unref(showTypeSizesShinyBlock),
                      showCategoriesGrid: unref(showCategoriesGrid),
                      selectionBanners: unref(banners) && unref(banners).catalog_selection_request
                    }, null, 8, ["categoryNameAccusative", "isFacet", "facetName", "geoSeo", "productsInFacet", "availableFilters", "total", "siteUrl", "isCategory", "isSubdomain", "isAllowedSubdomain", "category", "categoryName", "brands", "topProductsInFacet", "showTypeSizesShinyBlock", "showCategoriesGrid", "selectionBanners"]), [
                      [vShow, unref(products) && unref(products).length]
                    ]),
                    unref(noProductsByCurrentCar) ? (openBlock(), createBlock(PageViewCatalogEmpty, {
                      key: 2,
                      reason: "no-car",
                      onReset: _cache[0] || (_cache[0] = ($event) => resetVin(null, null)),
                      onExpert: onCreateApplicationClick
                    })) : createCommentVNode("", true)
                  ], 512)) : createCommentVNode("", true),
                  unref(category) && unref(category).description ? (openBlock(), createBlock(_sfc_main$c, {
                    key: 2,
                    description: unref(category).description
                  }, null, 8, ["description"])) : createCommentVNode("", true)
                ]),
                createVNode(_component_ClientOnly, null, {
                  default: withCtx(() => [
                    unref(showCategoriesGrid) ? (openBlock(), createBlock(SliderViewStory, {
                      key: 0,
                      class: "mt60px"
                    })) : createCommentVNode("", true)
                  ]),
                  _: 1
                })
              ], 2)
            ]),
            unref(isOpenAside) ? (openBlock(), createBlock(unref(AsideComponent), {
              key: 2,
              mobileSelectMode: unref(isMobile),
              onCloseAside: _cache[1] || (_cache[1] = ($event) => toggleIsOpenAside(false))
            }, {
              default: withCtx(() => [
                createVNode(unref(HalvaInformationBlock))
              ]),
              _: 1
            }, 8, ["mobileSelectMode"])) : createCommentVNode("", true)
          ])
        ])
      ], 64);
    };
  }
};
const _sfc_main = {
  __name: "[...slug]",
  setup(__props) {
    return (_ctx, _cache) => {
      return openBlock(), createBlock(_sfc_main$1, {
        key: (_ctx._.provides[PageRouteSymbol] || _ctx.$route).fullPath
      });
    };
  }
};
export {
  _sfc_main as default
};
