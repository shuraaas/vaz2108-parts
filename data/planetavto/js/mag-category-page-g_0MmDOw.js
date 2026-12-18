const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./UiPagination-DQOpUCTH.js","./components-BSfyN-kK.js","./entry-BT7JN4QJ.js","./entry.DbKq0CpN.css","./clientWidth-BOiVn1iI.js","./UiPagination.z_3KpW6H.css"])))=>i.map(i=>d[i]);
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "39d58d06-bfd6-4f03-aa71-d8210ebd9602", e._sentryDebugIdIdentifier = "sentry-dbid-39d58d06-bfd6-4f03-aa71-d8210ebd9602");
  } catch (e2) {
  }
})();
import { a_ as _export_sfc, b8 as useNuxtApp, bf as useRoute, bq as useRouter, bv as magazineArticlesByTag, b6 as withAsyncContext, bk as useHead, b1 as openBlock, be as createBlock, bn as withCtx, b3 as createBaseVNode, b0 as unref, b2 as createElementBlock, bl as Fragment, bo as createTextVNode, bb as toDisplayString, bm as renderList, b9 as createVNode, b7 as useAsyncData, bd as computed, bt as defineAsyncComponent, bu as __vitePreload, bs as magazineArticlesByCategory } from "./entry-BT7JN4QJ.js";
import { _ as __nuxt_component_0 } from "./JournalColumns-jHCvpfFD.js";
import { P as ProductGridsJournalArticle } from "./JournalArticle-CShdW447.js";
import { u as useMagStore } from "./mag-ZT6uodoR.js";
import "./nuxt-link-CYdWmpzJ.js";
import "./journalThemes-CvlCDR9P.js";
import "./PicTag-B2kaX4MN.js";
const _hoisted_1 = { class: "mcp" };
const _hoisted_2 = { key: 1 };
const _sfc_main = {
  __name: "mag-category-page",
  async setup(__props) {
    let __temp, __restore;
    const Pagination = defineAsyncComponent(() => __vitePreload(() => import("./UiPagination-DQOpUCTH.js"), true ? __vite__mapDeps([0,1,2,3,4,5]) : void 0, import.meta.url));
    const { $api } = useNuxtApp();
    const magStore = useMagStore();
    const route = useRoute();
    const router = useRouter();
    const r = route.params.inner_category_slug || route.params.category_slug;
    let urlByRoute = "";
    switch (route.name) {
      case "mag-by-category":
        urlByRoute = magazineArticlesByCategory(r);
        break;
      case "mag-by-tag":
        urlByRoute = magazineArticlesByTag(route.params.category_slug);
        break;
      default:
        urlByRoute = magazineArticlesByCategory(r);
        break;
    }
    const { data: items } = ([__temp, __restore] = withAsyncContext(async () => useAsyncData(`mag-category-${urlByRoute}`, async () => {
      return await $api.get(urlByRoute, {
        page: route.query.page || 1,
        perPage: 5
      });
    })), __temp = await __temp, __restore(), __temp);
    const page = computed(() => items.value.current_page);
    const lastPage = computed(() => items.value.last_page);
    const itemsData = computed(() => items.value.data);
    const seo = computed(() => ({
      h_title: itemsData.value[0]?.category?.h_title || "",
      title: itemsData.value[0]?.category?.seo_title || "",
      description: itemsData.value[0]?.category?.seo_description || ""
    }));
    const activeCategory = computed({
      get() {
        return magStore.activeCategory;
      },
      set(category) {
        magStore.SET_ACTIVE_CATEGORY(category);
      }
    });
    const goToPage = (page2) => {
      updateArticles(page2);
      router.push({ path: route.path, query: { page: page2 } });
    };
    const updateArticles = (page2) => {
      const currentPage = page2 || 1;
      $api.get(urlByRoute, {
        params: {
          page: currentPage,
          perPage: 5
        }
      }).then((res) => {
        items.value = res || [];
        page2.value = res.current_page;
        lastPage.value = res.last_page;
      });
    };
    useHead({
      title: (seo.value.title || activeCategory.value?.name || "") + " | Статьи для автомобилистов в блоге Планета авто",
      meta: [
        {
          name: "description",
          content: seo.value.description
        }
      ]
    });
    return (_ctx, _cache) => {
      const _component_AppJournalColumns = __nuxt_component_0;
      return openBlock(), createBlock(_component_AppJournalColumns, null, {
        default: withCtx(() => [
          createBaseVNode("div", _hoisted_1, [
            createBaseVNode("h1", null, [
              unref(seo) && unref(seo).h_title ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                createTextVNode(toDisplayString(unref(seo).h_title), 1)
              ], 64)) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createTextVNode(toDisplayString(unref(activeCategory) && unref(activeCategory).name), 1)
              ], 64))
            ]),
            unref(itemsData) && unref(itemsData).length ? (openBlock(true), createElementBlock(Fragment, { key: 0 }, renderList(unref(itemsData), (item, i) => {
              return openBlock(), createBlock(ProductGridsJournalArticle, {
                key: i,
                item
              }, null, 8, ["item"]);
            }), 128)) : (openBlock(), createElementBlock("div", _hoisted_2, " ... ")),
            createVNode(unref(Pagination), {
              page: unref(page),
              lastPage: unref(lastPage),
              onGoToPage: goToPage
            }, null, 8, ["page", "lastPage"])
          ])
        ]),
        _: 1
      });
    };
  }
};
const Page = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-84674168"]]);
export {
  Page as default
};
