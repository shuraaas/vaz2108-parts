!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "68c343e5-b5d0-42ca-9e7b-2c5ad3dc4021", e._sentryDebugIdIdentifier = "sentry-dbid-68c343e5-b5d0-42ca-9e7b-2c5ad3dc4021");
  } catch (e2) {
  }
})();
import { cd as defineStore, b8 as useNuxtApp, ce as routes, d9 as alertsTexts } from "./entry-BT7JN4QJ.js";
import { f as fetchCompositeCatalog } from "./index-B49CWErJ.js";
const useSearchResultPageStore = defineStore("searchResultPage", {
  state: () => ({
    products: [],
    searchData: {},
    laximoItems: [],
    productByCurrentArticle: [],
    currentLaximoItem: [],
    analogs: []
  }),
  actions: {
    async fetchProductByCurrentArticleAndBrand(item) {
      const response = await fetchCompositeCatalog({
        slug: item.slug || "/",
        ...item.article ? { q: String(item.article) } : {},
        with: {
          products: {
            params: {
              brand: item.brand_group_members ? item.brand_group_members.split(",")[0] : item.brand,
              sale: item.sale,
              fast_pickup: item.fast_pickup,
              brand_ids: item.brands ? item.brands : item.brand_ids,
              ranges: item.ranges,
              stores_id: item.stores_id,
              order_by: item.order_by,
              order_type: item.order_type,
              show_analogs_by_brand: 1
            }
          }
        }
      });
      const products = response?.products;
      if (!products) return;
      this.SET_SEARCH_VALUE({ key: "searchData", value: products.searchData });
      this.SET_SEARCH_VALUE({ key: "other", value: products.other });
      if (products.analog) {
        this.SET_CURRENT_LAXIMO_ITEM([item]);
        this.SET_PRODUCTS_BY_CURRENT_ARTICLE(products.analog);
      }
    },
    applyCompositeProducts(productsResponse, options = {}) {
      if (!productsResponse) {
        if (!options.append) {
          this.SET_SEARCH_DATA({});
          this.SET_PRODUCTS([]);
          this.SET_LAXIMO_ITEMS([]);
          this.SET_ANALOGS([]);
        }
        return;
      }
      const { data: products = [], ...rest } = productsResponse;
      if (options.append) {
        this.SET_SEARCH_DATA({ ...this.searchData, ...rest });
        this.SET_PRODUCTS([...this.products, ...products]);
        if (rest.not_found?.length) {
          this.SET_LAXIMO_ITEMS([
            ...this.laximoItems,
            ...rest.not_found
          ]);
        }
        if (rest.analog) {
          this.SET_ANALOGS([
            ...this.analogs,
            ...rest.analog
          ]);
        }
        return;
      }
      this.SET_SEARCH_DATA(rest);
      this.SET_PRODUCTS(products);
      this.SET_LAXIMO_ITEMS(rest.not_found || []);
      this.SET_ANALOGS(rest.analog || []);
    },
    async fetchAnalogs(params) {
      const { $api } = useNuxtApp();
      const data = await $api.get(routes.searchAnalog(), {
        params,
        errorSuppression: { text: alertsTexts?.ALERT }
      });
      if (data) {
        this.SET_ANALOGS(data);
        return data;
      }
      return [];
    },
    // mutations
    SET_PRODUCTS_BY_CURRENT_ARTICLE(products) {
      this.productByCurrentArticle = products;
    },
    CLEAR_STORY_ARTICLE_SEARCH() {
      this.productByCurrentArticle = [];
      this.currentLaximoItem = [];
    },
    SET_LAXIMO_ITEMS(items) {
      this.laximoItems = items;
    },
    SET_CURRENT_LAXIMO_ITEM(item) {
      this.currentLaximoItem = item;
    },
    SET_ANALOGS(analogs) {
      this.analogs = analogs;
    },
    SET_PRODUCTS(products) {
      this.products = products;
    },
    SET_SEARCH_DATA(data) {
      this.searchData = data || {};
    },
    SET_SEARCH_VALUE({ key, value }) {
      this.searchData = { ...this.searchData, [key]: value };
    }
  }
});
export {
  useSearchResultPageStore as u
};
