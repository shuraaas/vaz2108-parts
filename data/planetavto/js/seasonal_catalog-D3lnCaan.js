!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "b7fa0a53-03f0-4463-b8e0-22d7f3c3809d", e._sentryDebugIdIdentifier = "sentry-dbid-b7fa0a53-03f0-4463-b8e0-22d7f3c3809d");
  } catch (e2) {
  }
})();
import { cd as defineStore, b8 as useNuxtApp, bg as useCategoriesStore, bh as useInitStore } from "./entry-BT7JN4QJ.js";
const getLinksFromStore = (ids, categories, comparedKey = "id") => {
  const categoryMap = new Map(categories.map((category) => [category[comparedKey], category]));
  return ids.map((id) => categoryMap.get(id)).filter(Boolean);
};
const useSeasonalCatalogStore = defineStore("seasonalCatalog", {
  state: () => ({
    currentSeason: "winter",
    content: [],
    metaData: {},
    title: "",
    seasonCategories: [],
    _initialized: false
  }),
  actions: {
    async fetchSeasonCategories() {
      if (this._initialized) return;
      const { $api } = useNuxtApp();
      const categoriesStore = useCategoriesStore();
      const initStore = useInitStore();
      await categoriesStore.fetchCategories();
      const selectedSeason = initStore.currentSeason;
      const isSubdomain = initStore.host.includes("dev.pl") || initStore.host.includes("test2.pl") ? false : initStore.host.split(".").length > 2;
      const flatCategories = categoriesStore.flatCategories || [];
      try {
        const res = await $api.get("api/v1/season-groups", {
          params: {
            season: selectedSeason
          }
        });
        if (res && typeof res === "object" && !("error" in res)) {
          this.seasonCategories = res;
          switch (selectedSeason) {
            case "summer":
              this.setSummerData({ flatCategories });
              break;
            case "winter":
              this.setWinterData({ isSubdomain, flatCategories });
              break;
            case "spring":
              this.setSpringData({ isSubdomain, flatCategories });
              break;
            case "autumn":
              this.setAutumnData({ isSubdomain, flatCategories });
          }
        }
        this._initialized = true;
      } catch (error) {
        console.error("Failed to fetch season categories:", error);
      }
    },
    // mutations
    setSummerData({ flatCategories }) {
      this.metaData = {
        title: "Автомобильные товары для летнего обслуживания",
        meta: [
          {
            name: "description",
            content: "Каталог товаров автомобильных товаров для летнего обслуживания в интернет-магазине Планета Авто"
          }
        ]
      };
      this.content = [
        {
          slug: "goods_for_to",
          title: "Товары и запчасти для ТО",
          links: getLinksFromStore([10, 367, 401, 272, 648, 465], flatCategories)
        },
        {
          slug: "summer_catalog",
          title: "Каталог летнего сезона",
          links: getLinksFromStore([144, 77, 179, 257, 171, 726, 31, 581, 288, 174, 6, 158, 419, 610, 601, 145, 140], flatCategories)
        }
      ];
      this.title = "Летнее обслуживание автомобиля";
    },
    setWinterData({ isSubdomain, flatCategories }) {
      this.metaData = {
        title: "Автомобильные товары для зимнего обслуживания",
        meta: [
          {
            name: "description",
            content: "Каталог товаров автомобильных товаров для зимнего обслуживания в интернет-магазине Планета Авто"
          }
        ]
      };
      this.content = [
        {
          slug: "goods_for_to",
          title: "Товары для зимнего ТО",
          links: getLinksFromStore([10, 367, 401, 272, 648, 598, 465, 45], flatCategories).map((link) => {
            if (link.id === 45) {
              return {
                ...link,
                name: "Зимние шины",
                fullpath: isSubdomain ? "/catalog/lyegkovyye-shiny/?param=properties-36-0_zima" : "/catalog/lyegkovyye-shiny/syezon_zima/"
              };
            }
            return link;
          })
        },
        {
          slug: "winter_catalog",
          title: "Каталог зимнего сезона",
          links: getLinksFromStore([77, 199, 131, 230, 6, 724, 592, 610, 934, 328, 608, 423, 729, 306, 194, 191, 46, 26, 10, 929], flatCategories).map((link) => {
            if (link.id === 191) {
              return {
                ...link,
                name: "Зимние щётки стеклоочистителя",
                fullpath: "/catalog/shchytki-ctyekloochistityelya/syezon_zima/"
              };
            }
            if (link.id === 131) {
              return {
                ...link,
                name: "Накидки на сиденья меховые",
                fullpath: "/catalog/prochiye-aksyessuary-salona/matyerial_iskusstvyennyy-myekh/146-tip_nakidka-na-sidyenye/"
              };
            }
            return link;
          })
        }
      ];
      this.title = "Зимнее обслуживание автомобиля";
    },
    setSpringData({ isSubdomain, flatCategories }) {
      this.metaData = {
        title: "Автомобильные товары для весеннего обслуживания",
        meta: [
          {
            name: "description",
            content: "Каталог товаров автомобильных товаров для весеннего обслуживания в интернет-магазине Планета Авто"
          }
        ]
      };
      this.content = [
        {
          slug: "goods_for_to",
          title: "Товары для весеннего ТО",
          links: getLinksFromStore([10, 367, 401, 272, 648, 598, 465], flatCategories)
        },
        {
          slug: "change_into_summer",
          title: "Переобуться в лето",
          links: getLinksFromStore([21, 81, 8, 19], flatCategories).map((link) => {
            if (link.id === 21) {
              return {
                ...link,
                name: "Летние шины",
                fullpath: isSubdomain ? "/catalog/lyegkovyye-shiny/?param=properties-36-0_lyeto" : "/catalog/lyegkovyye-shiny/syezon_lyeto/"
              };
            }
            return link;
          })
        },
        {
          slug: "spring_catalog",
          title: "Каталог весеннего сезона",
          links: getLinksFromStore([6, 288, 122, 434, 398, 146, 144, 163, 257, 328, 148, 652, 637, 191, 643], flatCategories).map((link) => {
            if (link.id === 163) {
              return {
                ...link,
                name: "Коврики влаговпитывающие",
                fullpath: "/catalog/kovriki-salona/matyerial_vlagovpityvayushchiye/"
              };
            }
            if (link.id === 191) {
              return {
                ...link,
                name: "Майки и накидки на сидения",
                fullpath: "/catalog/prochiye-aksyessuary-salona/?param=properties-146-0_zashchita-spinki-sidyenya&param=properties-146-1_nakidka-na-sidyenye"
              };
            }
            return link;
          })
        }
      ];
      this.title = "Весеннее обслуживание автомобиля";
    },
    setAutumnData({ isSubdomain, flatCategories }) {
      this.metaData = {
        title: "Автомобильные товары для осеннего обслуживания",
        meta: [
          {
            name: "description",
            content: "Каталог товаров автомобильных товаров для осеннего обслуживания в интернет-магазине Планета Авто"
          }
        ]
      };
      this.content = [
        {
          slug: "goods_for_to",
          title: "Товары и запчасти для ТО",
          links: getLinksFromStore([10, 367, 401, 272, 648, 465, 21], flatCategories).map((link) => {
            if (link.id === 21) {
              return {
                ...link,
                name: "Зимние шины",
                fullpath: isSubdomain ? "/catalog/lyegkovyye-shiny/?param=properties-36-0_zima" : "/catalog/lyegkovyye-shiny/syezon_zima/"
              };
            }
            return link;
          })
        },
        {
          slug: "autumn_catalog",
          title: "Каталог осеннего сезона",
          links: getLinksFromStore([131, 19, 8, 6, 608, 31, 581, 288, 419, 191, 140, 610, 24, 14, 33, 77], flatCategories).map((link) => {
            if (link.id === 31) {
              return {
                ...link,
                fullpath: "catalog/zhidkost-styekloomyvatyelya/zimniy_da/"
              };
            }
            return link;
          })
        }
      ];
      this.title = "Осеннее обслуживание автомобиля";
    }
  }
});
export {
  useSeasonalCatalogStore as u
};
