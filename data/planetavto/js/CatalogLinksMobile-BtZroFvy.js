!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "8c4eaae8-cf16-433d-95bc-e9a3666b9ddd", e._sentryDebugIdIdentifier = "sentry-dbid-8c4eaae8-cf16-433d-95bc-e9a3666b9ddd");
  } catch (e2) {
  }
})();
import { a_ as _export_sfc, bi as onMounted, bI as watch, b1 as openBlock, b2 as createElementBlock, bb as toDisplayString, b4 as createCommentVNode, b9 as createVNode, bn as withCtx, b3 as createBaseVNode, bl as Fragment, bm as renderList, b0 as unref, be as createBlock, cs as useComponentsStore, bp as ref, bg as useCategoriesStore, bq as useRouter, ba as IconBase, bW as withModifiers, br as useLocationStore, bo as createTextVNode, bd as computed, bh as useInitStore } from "./entry-BT7JN4QJ.js";
import { _ as _sfc_main$3 } from "./HorizontalScrollBlock-DEfmo-C6.js";
import { _ as _sfc_main$2 } from "./LinkWithDomain-DDmhNreD.js";
import Sticker from "./Sticker-Auwm8DQE.js";
const _hoisted_1$1 = { class: "popular-search" };
const _hoisted_2$1 = {
  key: 0,
  class: "popular-search__title"
};
const _hoisted_3$1 = { class: "popular-search-flex" };
const _hoisted_4$1 = { class: "popular-search__image" };
const _hoisted_5$1 = ["src"];
const _hoisted_6$1 = { class: "popular-search__name" };
const _sfc_main$1 = {
  __name: "ViewHeaderPopularSearch",
  props: {
    category: {
      type: Object,
      default: () => {
      }
    }
  },
  emits: ["closeMenu"],
  setup(__props) {
    const props = __props;
    const popular = {
      shiny: [21, 19, 8],
      diski: [],
      "masla-i-tyekhnichyeskiye-zhidkosti": [10, 6, 3, 30, 31, 14],
      akkumulyatory: [35, 26, 33, 15],
      avtoaksyessuary: [218, 205, 206, 223, 230, 216, 186, 177],
      avtozapchasti: [367, 401, 272, 288, 648, 598, 465],
      avtosvyet: [129, 108],
      "avtokhimiya-i-avtokosmyetika": [147, 148, 146],
      avtoelyektronika: [173, 180, 221, 204, 227],
      "bytovaya-khimiya": [],
      "instrumyenty-i-prinadlyezhnosti": [122, 97, 74, 83],
      "shchytki-styekloochistityelyey": []
    };
    const popularNames = {
      shiny: "Часто ищут в шинах",
      diski: "Часто ищут в дисках",
      "masla-i-tyekhnichyeskiye-zhidkosti": "Часто ищут в маслах и жидкостях",
      akkumulyatory: "Часто ищут в аккумуляторах",
      avtoaksyessuary: "Часто ищут в автоаксессуарах",
      avtozapchasti: "Запчасти для техобслуживания",
      avtosvyet: "Часто ищут в категории автосвет",
      "avtokhimiya-i-avtokosmyetika": "Часто ищут в автохимии",
      avtoelyektronika: "Часто ищут в автоэлектронике",
      "bytovaya-khimiya": "",
      "instrumyenty-i-prinadlyezhnosti": "Часто ищут в инструментах",
      "shchytki-styekloochistityelyey": ""
    };
    const diskiMock = [
      {
        id: 9997,
        fullpath: "diski/tip-diska_litoy",
        name: "Литые диски"
      },
      {
        id: 9998,
        fullpath: "diski/tip-diska_kovanyy",
        name: "Кованые диски"
      },
      {
        id: 9999,
        fullpath: "diski/tip-diska_shtampovannyy",
        name: "Штампованные диски"
      }
    ];
    const banners = ref([]);
    const calculateData = (newValue) => {
      if (newValue.slug === "diski") {
        banners.value = diskiMock;
        return;
      }
      const childrenArray = [];
      const stack = [newValue];
      while (stack.length > 0) {
        const node = stack.pop();
        if (node.children && node.children.length > 0) {
          stack.push(...node.children);
        }
        if (newValue.slug && popular[newValue.slug] && popular[newValue.slug].includes && popular[newValue.slug].includes(node.id)) {
          childrenArray.push(node);
        }
      }
      banners.value = childrenArray;
    };
    onMounted(() => {
      calculateData(props.category);
    });
    watch(() => props.category, (newValue, oldValue) => {
      if (newValue.id !== oldValue.id) {
        calculateData(newValue);
      }
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$1, [
        popularNames[__props.category.slug] ? (openBlock(), createElementBlock("div", _hoisted_2$1, toDisplayString(popularNames[__props.category.slug]), 1)) : createCommentVNode("", true),
        createVNode(_sfc_main$3, null, {
          default: withCtx(() => [
            createBaseVNode("div", _hoisted_3$1, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(unref(banners), (item) => {
                return openBlock(), createBlock(_sfc_main$2, {
                  key: item.id,
                  url: `/catalog/${item.fullpath}/`,
                  class: "popular-search__item",
                  onClick: _cache[0] || (_cache[0] = ($event) => _ctx.$emit("closeMenu"))
                }, {
                  default: withCtx(() => [
                    createBaseVNode("div", _hoisted_4$1, [
                      item.fullpath ? (openBlock(), createElementBlock("img", {
                        key: 0,
                        src: `/images/popular-search/${item.id}.webp`,
                        alt: ""
                      }, null, 8, _hoisted_5$1)) : createCommentVNode("", true)
                    ]),
                    createBaseVNode("div", _hoisted_6$1, toDisplayString(item.name), 1)
                  ]),
                  _: 2
                }, 1032, ["url"]);
              }), 128)),
              ["diski"].includes(__props.category.slug) ? (openBlock(), createBlock(_sfc_main$2, {
                key: 0,
                url: "/catalog/diski/",
                class: "popular-search__item popular-search__item--podbor",
                onClick: _cache[1] || (_cache[1] = ($event) => _ctx.$emit("closeMenu"))
              }, {
                default: withCtx(() => [..._cache[3] || (_cache[3] = [
                  createBaseVNode("div", {
                    class: "popular-search__item-icon",
                    style: { "background": "#FAE9B9" }
                  }, [
                    createBaseVNode("svg", {
                      width: "42",
                      height: "42",
                      viewBox: "0 0 42 42",
                      fill: "none",
                      xmlns: "http://www.w3.org/2000/svg"
                    }, [
                      createBaseVNode("path", {
                        "fill-rule": "evenodd",
                        "clip-rule": "evenodd",
                        d: "M27.1251 7C27.224 7 27.3215 7.00538 27.4175 7.01587C24.9833 7.149 22.7699 8.11122 21.0548 9.62498H11.3751L8.75012 17.5L17.5001 17.5C17.5001 23.299 22.2011 28 28.0001 28C29.9126 28 31.7057 27.4887 33.2501 26.5953L35.0001 28.2942V33.25C35.0001 34.2125 34.2126 35 33.2501 35H31.5001C30.5376 35 29.7501 34.2125 29.7501 33.25V31.5H8.75012V33.25C8.75012 34.2125 7.96262 35 7.00012 35H5.25012C4.28762 35 3.50012 34.2125 3.50012 33.25V19.25H3.25C2.42157 19.25 1.75 18.5784 1.75 17.75V17.25C1.75 16.4216 2.42157 15.75 3.25 15.75H5.5C5.82262 15.75 6.12145 15.8519 6.36609 16.0252L8.89012 8.7675C9.25762 7.735 10.2201 7 11.3751 7H27.1251ZM9.625 26.25C8.1725 26.25 7 25.0775 7 23.625C7 22.1725 8.1725 21 9.625 21C11.0775 21 12.25 22.1725 12.25 23.625C12.25 25.0775 11.0775 26.25 9.625 26.25ZM38.9618 25.6079L34.5674 21.2139C35.2287 20.125 35.6117 18.8459 35.6117 17.4787C35.6117 13.5051 32.1676 10.0625 28.1948 10.0625C24.2221 10.0625 21 13.2843 21 17.2579C21 21.2315 24.4441 24.673 28.4157 24.673C29.7372 24.673 30.9753 24.3147 32.0383 23.6945L36.4574 28.1133C36.8897 28.5455 37.591 28.5455 38.0233 28.1133L39.1204 27.0174C39.5503 26.584 39.3941 26.0402 38.9618 25.6079ZM23.2119 17.2567C23.2119 14.5059 25.4414 12.2753 28.1925 12.2753C30.9447 12.2753 33.3963 14.7267 33.3963 17.4787C33.3963 20.2295 31.1668 22.4589 28.4145 22.4589C25.6634 22.4589 23.2119 20.0076 23.2119 17.2567Z",
                        fill: "black"
                      })
                    ])
                  ], -1),
                  createBaseVNode("div", { class: "popular-search__item-text" }, " Диски под авто ", -1)
                ])]),
                _: 1
              })) : createCommentVNode("", true),
              ["diski", "masla-i-tyekhnichyeskiye-zhidkosti", "avtozapchasti"].includes(__props.category.slug) ? (openBlock(), createElementBlock("button", {
                key: 1,
                class: "popular-search__item popular-search__item--podbor",
                onClick: _cache[2] || (_cache[2] = ($event) => unref(useComponentsStore)().setVisibleComponent({ shortKey: "podbor" }))
              }, [..._cache[4] || (_cache[4] = [
                createBaseVNode("span", { class: "popular-search__item-icon" }, [
                  createBaseVNode("svg", {
                    width: "42",
                    height: "42",
                    viewBox: "0 0 42 42",
                    fill: "none",
                    xmlns: "http://www.w3.org/2000/svg"
                  }, [
                    createBaseVNode("path", {
                      "fill-rule": "evenodd",
                      "clip-rule": "evenodd",
                      d: "M33.5726 28C32.9877 29.7436 31.3404 31 29.4 31H23.74C23.5155 30.0819 22.6869 29.3999 21.7 29.3999H20.3C19.1408 29.3999 18.2 30.3407 18.2 31.4999C18.2 32.6591 19.1408 33.5999 20.3 33.5999H21.7C22.02 33.5999 22.3235 33.5282 22.595 33.4H29.4C32.7541 33.4 35.5413 30.9712 36.0986 27.7765C37.0992 27.3497 37.8002 26.3571 37.8002 25.2V23.8C37.8002 22.763 37.2372 21.8582 36.4001 21.3742V18.2C36.4001 12.6 33.6001 5.59999 28.0001 5.59999C28.0001 5.59999 26.6001 2.79999 21.0001 2.79999C14.0001 2.79999 5.6001 8.39999 5.6001 18.2V23.8H5.80012V25.2C5.80012 27.32 6.6681 28.6915 7.60992 29.5156C8.06516 29.9139 8.51916 30.1693 8.86264 30.3268L8.87421 30.3321C8.9754 30.5746 9.11462 30.8872 9.29556 31.2491C9.7195 32.097 10.3799 33.2301 11.3283 34.3682C13.2324 36.6531 16.3428 38.9999 21 39V39.2C24.2788 39.2 26.8828 38.0058 28.8722 36.4H21V36.6C17.2574 36.5999 14.7678 34.7468 13.172 32.8317C12.3704 31.8698 11.8057 30.9029 11.4422 30.1758C11.2611 29.8136 11.1317 29.5146 11.0492 29.3107C11.0079 29.2088 10.9785 29.131 10.9603 29.0812C10.9511 29.0563 10.9448 29.0385 10.9412 29.0282L10.938 29.0189L10.9379 29.0185L10.9379 29.0185L10.9377 29.018L10.7302 28.3956L10.1029 28.2387C10.097 28.237 10.0842 28.2331 10.0654 28.2267C10.0232 28.2124 9.9524 28.1862 9.86261 28.145C9.68109 28.0618 9.43509 27.9235 9.19033 27.7094C8.73214 27.3085 8.20012 26.5799 8.20012 25.2V23.8H9.8001C9.8001 18.8054 13.4366 18.1745 17.5588 17.4594C21.5249 16.7714 25.9407 16.0054 28.0001 11.2C28.0001 11.2 32.2001 15.064 32.2001 23.8H32.2002V28H33.5726Z",
                      fill: "black"
                    })
                  ])
                ], -1),
                createBaseVNode("span", { class: "popular-search__item-text" }, " Помощь в подборе ", -1)
              ])])) : createCommentVNode("", true)
            ])
          ]),
          _: 1
        })
      ]);
    };
  }
};
const PopularSearch = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["__scopeId", "data-v-9f4bdc0f"]]);
const _hoisted_1 = { class: "categories-menu-mobile" };
const _hoisted_2 = { class: "categories-menu-mobile__header" };
const _hoisted_3 = { class: "h2" };
const _hoisted_4 = ["onClick"];
const _hoisted_5 = { class: "categories-menu-mobile-nav__item-icon" };
const _hoisted_6 = { class: "categories-menu-mobile-nav__item-name" };
const _hoisted_7 = { class: "categories-menu-mobile-nav__item-icon" };
const _hoisted_8 = { class: "categories-menu-mobile-nav__item-name" };
const _hoisted_9 = ["onClick"];
const _hoisted_10 = {
  key: 0,
  class: "categories-menu-mobile-subcategories"
};
const _hoisted_11 = ["onClick"];
const _hoisted_12 = {
  key: 1,
  class: "categories-menu-mobile-subcategories"
};
const _hoisted_13 = ["onClick"];
const _hoisted_14 = ["onClick"];
const _sfc_main = {
  __name: "MobileCatalogLinksMobile",
  emits: ["changeCategory", "closeMenu", "selectCategory"],
  setup(__props, { emit: __emit }) {
    const categoriesStore = useCategoriesStore();
    const router = useRouter();
    const emit = __emit;
    const step = ref(1);
    const activeCategory = ref(null);
    const showInnerSubcategories = ref([]);
    const categories = computed(() => categoriesStore.categories);
    onMounted(() => categoriesStore.fetchCategories());
    const host = computed(() => {
      const initStore = useInitStore();
      return initStore.host;
    });
    const innerCategories = computed(() => {
      if (activeCategory.value) {
        return activeCategory.value.children;
      } else {
        return [];
      }
    });
    const doAction = (category) => {
      emit("changeCategory", category);
      if (step.value === 2) {
        emit("closeMenu");
        router.push("/catalog/" + category.fullpath);
        return;
      }
      if (category.children.length > 0) {
        step.value += 1;
        activeCategory.value = category;
        emit("selectCategory", category);
      } else {
        emit("closeMenu");
        router.push("/catalog/" + category.fullpath);
      }
    };
    const addShowInnerSubcategory = (id) => {
      if (!showInnerSubcategories.value.includes(id)) {
        showInnerSubcategories.value.push(id);
      } else {
        showInnerSubcategories.value = showInnerSubcategories.value.filter((el) => el !== id);
      }
    };
    const backBtnAction = () => {
      if (step.value === 1) {
        emit("closeMenu");
      } else {
        step.value = 1;
        activeCategory.value = null;
      }
    };
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", null, [
        createBaseVNode("div", _hoisted_1, [
          createBaseVNode("div", _hoisted_2, [
            createVNode(IconBase, {
              name: "arrow-back",
              onClick: backBtnAction
            }),
            createBaseVNode("h2", _hoisted_3, toDisplayString(unref(activeCategory) ? unref(activeCategory).name : "Выберите категорию"), 1)
          ]),
          unref(activeCategory) ? (openBlock(), createBlock(PopularSearch, {
            key: 0,
            category: unref(activeCategory),
            onCloseMenu: _cache[0] || (_cache[0] = ($event) => _ctx.$emit("closeMenu"))
          }, null, 8, ["category"])) : createCommentVNode("", true),
          unref(step) === 1 ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(unref(categories), (category, index) => {
              return openBlock(), createElementBlock("button", {
                key: index,
                class: "categories-menu-mobile-nav__item",
                onClick: withModifiers(($event) => doAction(category), ["prevent"])
              }, [
                createBaseVNode("span", _hoisted_5, [
                  createVNode(IconBase, {
                    name: "site-nav/" + category.slug
                  }, null, 8, ["name"])
                ]),
                createBaseVNode("span", _hoisted_6, toDisplayString(category.name), 1)
              ], 8, _hoisted_4);
            }), 128)),
            unref(host).split(".").length === 2 && (("useLocationStore" in _ctx ? _ctx.useLocationStore : unref(useLocationStore))().userLocation && ("useLocationStore" in _ctx ? _ctx.useLocationStore : unref(useLocationStore))().userLocation.hasServices) ? (openBlock(), createBlock(_sfc_main$2, {
              key: 0,
              class: "categories-menu-mobile-nav__item categories-menu-mobile-nav__item--border-top",
              url: "`/car-services/`",
              onClick: _cache[1] || (_cache[1] = ($event) => _ctx.$emit("closeMenu"))
            }, {
              default: withCtx(() => [
                createBaseVNode("span", _hoisted_7, [
                  createVNode(IconBase, { name: "site-nav/uslugi" })
                ]),
                createBaseVNode("span", _hoisted_8, [
                  _cache[2] || (_cache[2] = createTextVNode("Услуги ", -1)),
                  createVNode(Sticker, {
                    label: "Новое",
                    class: "new-cat-sticker",
                    color: "azalea"
                  })
                ])
              ]),
              _: 1
            })) : createCommentVNode("", true)
          ], 64)) : createCommentVNode("", true),
          unref(step) === 2 && unref(innerCategories) ? (openBlock(true), createElementBlock(Fragment, { key: 2 }, renderList(unref(innerCategories), (subCategory) => {
            return openBlock(), createElementBlock("div", {
              key: subCategory.id
            }, [
              createBaseVNode("button", {
                class: "categories-menu-mobile-subcategories__item",
                onClick: withModifiers(($event) => doAction(subCategory), ["prevent"])
              }, [
                createBaseVNode("span", null, toDisplayString(subCategory.name), 1),
                createVNode(IconBase, { name: "arrow-right" })
              ], 8, _hoisted_9),
              subCategory.children && subCategory.children.length > 0 ? (openBlock(), createElementBlock("div", _hoisted_10, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(subCategory.children.slice(0, 3), (innerSubCategory) => {
                  return openBlock(), createElementBlock("div", {
                    key: innerSubCategory.id
                  }, [
                    createBaseVNode("button", {
                      class: "categories-menu-mobile-subcategories__item text",
                      onClick: withModifiers(($event) => doAction(innerSubCategory), ["prevent"])
                    }, toDisplayString(innerSubCategory.name), 9, _hoisted_11)
                  ]);
                }), 128))
              ])) : createCommentVNode("", true),
              subCategory.children && subCategory.children.length > 3 && unref(showInnerSubcategories).includes(subCategory.id) ? (openBlock(), createElementBlock("div", _hoisted_12, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(subCategory.children.slice(3), (innerSubCategory) => {
                  return openBlock(), createElementBlock("div", {
                    key: innerSubCategory.id
                  }, [
                    createBaseVNode("button", {
                      class: "categories-menu-mobile-subcategories__item text",
                      onClick: withModifiers(($event) => doAction(innerSubCategory), ["prevent"])
                    }, toDisplayString(innerSubCategory.name), 9, _hoisted_13)
                  ]);
                }), 128))
              ])) : createCommentVNode("", true),
              subCategory.children && subCategory.children.length > 3 ? (openBlock(), createElementBlock("button", {
                key: 2,
                class: "categories-menu-mobile-subcategories__item text",
                onClick: ($event) => addShowInnerSubcategory(subCategory.id)
              }, toDisplayString(unref(showInnerSubcategories).includes(subCategory.id) ? "Скрыть" : `Ещё ${subCategory.children.length - 3} категорий`), 9, _hoisted_14)) : createCommentVNode("", true)
            ]);
          }), 128)) : createCommentVNode("", true)
        ])
      ]);
    };
  }
};
const CatalogLinksMobile = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-f35e2d8a"]]);
const CatalogLinksMobile$1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: CatalogLinksMobile
}, Symbol.toStringTag, { value: "Module" }));
export {
  CatalogLinksMobile as C,
  PopularSearch as P,
  CatalogLinksMobile$1 as a
};
