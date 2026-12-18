!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "fd4bd129-ca62-414e-abc4-a4033624d42c", e._sentryDebugIdIdentifier = "sentry-dbid-fd4bd129-ca62-414e-abc4-a4033624d42c");
  } catch (e2) {
  }
})();
import { u as usePageCatalogPartsShell, a as usePageCatalogPartsTree, b as assignCatalogPartsParentIds, g as getNativeCatalogCar, f as findCatalogPartsPath, P as PageViewCatalogPartsLayout, c as PageViewCatalogPartsCategoriesGrid, d as PageViewCatalogPartsCategoryNode } from "./usePageCatalogPartsTree-CMFnX-gw.js";
import { a as fetchNativeGroups } from "./index-OCew5buI.js";
import { bf as useRoute, bi as onMounted, cj as nextTick, bp as ref, bd as computed, bT as shallowRef, b5 as defineComponent, b1 as openBlock, be as createBlock, b0 as unref, bC as isRef, bn as withCtx, b9 as createVNode, b2 as createElementBlock, bl as Fragment, bm as renderList } from "./entry-BT7JN4QJ.js";
import "./components-BSfyN-kK.js";
import "./Breadcrumbs-BIiUOxPg.js";
import "./LinkWithDomain-DDmhNreD.js";
import "./nuxt-link-CYdWmpzJ.js";
import "./Overlay-DtcZ04UN.js";
import "./_virtual_public-BDPnv6vO.js";
import "./clientWidth-BOiVn1iI.js";
const GROUP_QUERY_KEY = "group";
const usePageCatalogPartsNative = () => {
  const route = useRoute();
  const { router, selectedCar, pageTitle, goToCatalog, watchSelectedCar } = usePageCatalogPartsShell();
  const loadingCategories = ref(false);
  const catalogList = shallowRef([]);
  const selectedGroupId = ref(null);
  const catalogCar = computed(() => getNativeCatalogCar(selectedCar.value?.automodel));
  const tree = usePageCatalogPartsTree({
    getCatalogList: () => catalogList.value,
    childrenKey: "subGroups"
  });
  let categoriesRequestId = 0;
  const setGroupQuery = (id) => {
    if (route.query[GROUP_QUERY_KEY] === void 0 && id === void 0) {
      return;
    }
    return router.replace({ query: { ...route.query, [GROUP_QUERY_KEY]: id === void 0 ? void 0 : String(id) } });
  };
  const resetCatalog = () => {
    categoriesRequestId++;
    catalogList.value = [];
    selectedGroupId.value = null;
  };
  const restoreSelection = () => {
    const id = route.query[GROUP_QUERY_KEY];
    const path = id ? findCatalogPartsPath(catalogList.value, id, "subGroups") : null;
    const group = path?.[path.length - 1];
    if (!path || !group) {
      return;
    }
    tree.revealPath(path);
    selectedGroupId.value = group.id;
  };
  const onSubmit = async (options) => {
    const restore = options?.restore === true;
    let hasLoadedGroups = false;
    resetCatalog();
    if (!restore) {
      await setGroupQuery(void 0);
    }
    loadingCategories.value = true;
    const requestId = categoriesRequestId;
    try {
      const car = catalogCar.value;
      const isLaximoCar = selectedCar.value?.mark?.catalog_type === "laximo" && selectedCar.value?.laximo;
      if (isLaximoCar) {
        await router.push("/catalog-original/");
        return;
      }
      if (!car) {
        await goToCatalog();
        return;
      }
      const groups = await fetchNativeGroups(car);
      if (requestId === categoriesRequestId) {
        catalogList.value = assignCatalogPartsParentIds(groups, "subGroups");
        hasLoadedGroups = true;
      }
    } finally {
      loadingCategories.value = false;
    }
    if (restore && hasLoadedGroups) {
      await nextTick();
      restoreSelection();
    }
  };
  const fetchUnitsByCategory = async ({ category }) => {
    const car = catalogCar.value;
    if (!car) {
      return;
    }
    const { type, mark, model, modification } = car;
    const group = category.id;
    const parentGroup = category.parentId;
    selectedGroupId.value = group;
    await setGroupQuery(group);
    await router.push(
      `/catalog-native/${parentGroup}/${group}?type=${type}&mark=${mark}&model=${model}&modification=${modification}&group=${group}&parentGroup=${parentGroup}`
    );
  };
  watchSelectedCar({ onSelect: () => onSubmit(), onReset: resetCatalog });
  onMounted(() => onSubmit({ restore: true }));
  return {
    ...tree,
    pageTitle,
    loadingCategories,
    activeCategoryId: selectedGroupId,
    goToCatalog,
    onSubmit,
    fetchUnitsByCategory
  };
};
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "native",
  setup(__props) {
    const {
      pageTitle,
      loadingCategories,
      searchValue,
      filteredCatalogList,
      openIds,
      openContentIds,
      activeCategoryId,
      goToCatalog,
      onSubmit,
      onSearchInput,
      onActionIsOpen,
      onActionIsOpenContent,
      fetchUnitsByCategory
    } = usePageCatalogPartsNative();
    return (_ctx, _cache) => {
      return openBlock(), createBlock(PageViewCatalogPartsLayout, {
        searchValue: unref(searchValue),
        "onUpdate:searchValue": _cache[0] || (_cache[0] = ($event) => isRef(searchValue) ? searchValue.value = $event : null),
        pageTitle: unref(pageTitle),
        loadingCategories: unref(loadingCategories),
        hasCategories: unref(filteredCatalogList).length > 0,
        onSearch: unref(onSearchInput),
        onSubmit: unref(onSubmit),
        onRemoveCar: unref(goToCatalog),
        onCarSelected: unref(onSubmit)
      }, {
        categories: withCtx(() => [
          (openBlock(true), createElementBlock(Fragment, null, renderList(unref(filteredCatalogList), (element) => {
            return openBlock(), createBlock(PageViewCatalogPartsCategoryNode, {
              key: element.id,
              element,
              level: 0,
              variant: "native",
              mode: "aside",
              openIds: unref(openIds),
              activeCategoryId: unref(activeCategoryId),
              onFetchUnitsByCategory: unref(fetchUnitsByCategory),
              onOnActionIsOpen: unref(onActionIsOpen)
            }, null, 8, ["element", "openIds", "activeCategoryId", "onFetchUnitsByCategory", "onOnActionIsOpen"]);
          }), 128))
        ]),
        content: withCtx(() => [
          createVNode(PageViewCatalogPartsCategoriesGrid, {
            variant: "native",
            openIds: unref(openContentIds),
            activeCategoryId: unref(activeCategoryId),
            categories: unref(filteredCatalogList),
            onFetchUnitsByCategory: unref(fetchUnitsByCategory),
            onOnActionIsOpenContent: unref(onActionIsOpenContent)
          }, null, 8, ["openIds", "activeCategoryId", "categories", "onFetchUnitsByCategory", "onOnActionIsOpenContent"])
        ]),
        _: 1
      }, 8, ["searchValue", "pageTitle", "loadingCategories", "hasCategories", "onSearch", "onSubmit", "onRemoveCar", "onCarSelected"]);
    };
  }
});
const _sfc_main = {
  __name: "index",
  setup(__props) {
    return (_ctx, _cache) => {
      return openBlock(), createBlock(_sfc_main$1);
    };
  }
};
export {
  _sfc_main as default
};
