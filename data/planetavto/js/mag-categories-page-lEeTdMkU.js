!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "46a055c3-3967-44eb-b922-f9979e040ed5", e._sentryDebugIdIdentifier = "sentry-dbid-46a055c3-3967-44eb-b922-f9979e040ed5");
  } catch (e2) {
  }
})();
import { _ as __nuxt_component_0 } from "./JournalColumns-jHCvpfFD.js";
import { J as JournalProductGrid } from "./JournalProductGrid-DpC_UwAY.js";
import { a_ as _export_sfc, b1 as openBlock, be as createBlock, bn as withCtx, b3 as createBaseVNode, b2 as createElementBlock, b4 as createCommentVNode, bw as renderSlot, bb as toDisplayString, b8 as useNuxtApp, b6 as withAsyncContext, bk as useHead, b9 as createVNode, bo as createTextVNode, b0 as unref, bl as Fragment, bm as renderList, b7 as useAsyncData, cB as magazineMainPage } from "./entry-BT7JN4QJ.js";
import { _ as __nuxt_component_2 } from "./nuxt-link-CYdWmpzJ.js";
import { u as useClientWidth } from "./clientWidth-BOiVn1iI.js";
import "./journalThemes-CvlCDR9P.js";
import "./PicTag-B2kaX4MN.js";
const _sfc_main$2 = {};
const _hoisted_1$1 = ["data-type"];
const _hoisted_2$1 = {
  class: "pic-tag-with-text-image",
  xmlns: "http://www.w3.org/2000/svg",
  width: "18",
  height: "18",
  viewBox: "0 0 18 18",
  fill: "none"
};
const _hoisted_3$1 = {
  key: 0,
  "fill-rule": "evenodd",
  "clip-rule": "evenodd",
  d: "M10.68 4.10244C10.68 2.48994 10.125 0.502441 10.125 0.502441C13.0575 2.84994 15 6.45744 15 10.4999C15 13.8149 12.315 16.4999 9 16.4999C5.685 16.4999 3 13.8149 3 10.4999C3 7.96494 3.9075 5.63244 5.4225 3.83244L5.4 4.10244C5.4 5.64744 6.57 6.89994 8.1225 6.89994C9.6675 6.89994 10.68 5.64744 10.68 4.10244ZM6.3675 11.8949C6.3675 13.1999 7.4475 14.2499 8.7825 14.2499C10.77 14.2499 12.3825 12.6374 12.3825 10.6499C12.3825 9.60744 12.2325 8.58744 11.94 7.61994C11.175 8.64744 9.8025 9.28494 8.475 9.55494C7.155 9.82494 6.3675 10.6799 6.3675 11.8949Z",
  fill: "#010D1F"
};
const _hoisted_4$1 = {
  key: 1,
  d: "M14.25 6.75L15.1875 4.6875L17.25 3.75L15.1875 2.8125L14.25 0.75L13.3125 2.8125L11.25 3.75L13.3125 4.6875L14.25 6.75ZM8.625 7.125L6.75 3L4.875 7.125L0.75 9L4.875 10.875L6.75 15L8.625 10.875L12.75 9L8.625 7.125ZM14.25 11.25L13.3125 13.3125L11.25 14.25L13.3125 15.1875L14.25 17.25L15.1875 15.1875L17.25 14.25L15.1875 13.3125L14.25 11.25Z",
  fill: "#020811"
};
function _sfc_render(_ctx, _cache) {
  const _component_nuxt_link = __nuxt_component_2;
  return openBlock(), createBlock(_component_nuxt_link, {
    to: _ctx.$attrs.to,
    class: "pic-tag-with-text"
  }, {
    default: withCtx(() => [
      createBaseVNode("div", {
        class: "pic-tag-with-text-content",
        "data-type": _ctx.$attrs.type
      }, [
        (openBlock(), createElementBlock("svg", _hoisted_2$1, [
          _ctx.$attrs.type === "popular" ? (openBlock(), createElementBlock("path", _hoisted_3$1)) : _ctx.$attrs.type === "fresh" ? (openBlock(), createElementBlock("path", _hoisted_4$1)) : createCommentVNode("", true)
        ])),
        createBaseVNode("span", null, [
          renderSlot(_ctx.$slots, "default", {}, void 0, true)
        ])
      ], 8, _hoisted_1$1)
    ]),
    _: 3
  }, 8, ["to"]);
}
const PicTagWithText = /* @__PURE__ */ Object.assign(_export_sfc(_sfc_main$2, [["render", _sfc_render], ["__scopeId", "data-v-7841fa5f"]]), { __name: "CommonInfoPicTagWithText" });
const _sfc_main$1 = {
  __name: "CommonJournalGridsJournalProductGridByCategory",
  props: {
    title: {
      type: String,
      default: ""
    }
  },
  setup(__props) {
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", null, [
        createBaseVNode("h2", null, toDisplayString(__props.title), 1),
        renderSlot(_ctx.$slots, "default", {}, void 0, true)
      ]);
    };
  }
};
const JournalProductGridByCategory = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["__scopeId", "data-v-92d545b4"]]);
const _hoisted_1 = { class: "journal-right" };
const _hoisted_2 = { class: "journal-right-header-panel" };
const _hoisted_3 = {
  key: 0,
  class: "journal-right-header-panel-row"
};
const _hoisted_4 = { key: 0 };
const _sfc_main = {
  __name: "mag-categories-page",
  async setup(__props) {
    let __temp, __restore;
    const { $api } = useNuxtApp();
    const { isMobileScreen } = useClientWidth();
    const { data: items, error: itemsError } = ([__temp, __restore] = withAsyncContext(async () => useAsyncData("mag-categories", async () => {
      return await $api.get(magazineMainPage, {
        params: {
          limit: 4
        }
      });
    })), __temp = await __temp, __restore(), __temp);
    if (itemsError.value) {
      console.error("Error fetching mag categories", error);
      throw itemsError.value;
    }
    useHead({
      title: "Статьи про автомобили и все что с ними связано | Статьи для автомобилистов в блоге Планета авто",
      meta: [
        {
          name: "description",
          content: "Полезные статьи для автомобилистов про авторынок, машины, ремонт, и выбор автозапчастей от Планета Авто. Вас ждут интересные авторские публикации от автоэкспертов"
        }
      ]
    });
    return (_ctx, _cache) => {
      const _component_AppJournalColumns = __nuxt_component_0;
      return openBlock(), createBlock(_component_AppJournalColumns, null, {
        default: withCtx(() => [
          createBaseVNode("div", _hoisted_1, [
            createBaseVNode("div", _hoisted_2, [
              _cache[2] || (_cache[2] = createBaseVNode("h1", null, "Журнал Планета Авто", -1)),
              false ? (openBlock(), createElementBlock("div", _hoisted_3, [
                createVNode(PicTagWithText, {
                  class: "journal-right-header-panel-row__item",
                  to: "/mag/tag/popular",
                  type: "popular"
                }, {
                  default: withCtx(() => [..._cache[0] || (_cache[0] = [
                    createTextVNode(" Популярное ", -1)
                  ])]),
                  _: 1
                }),
                createVNode(PicTagWithText, {
                  class: "journal-right-header-panel-row__item",
                  to: "/mag/category/fresh",
                  type: "fresh"
                }, {
                  default: withCtx(() => [..._cache[1] || (_cache[1] = [
                    createTextVNode(" Новое ", -1)
                  ])]),
                  _: 1
                })
              ])) : createCommentVNode("", true)
            ]),
            unref(items) ? (openBlock(), createElementBlock("div", _hoisted_4, [
              unref(isMobileScreen) ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                unref(items)[0] ? (openBlock(), createBlock(JournalProductGridByCategory, {
                  key: 0,
                  title: unref(items)[0].category.name
                }, {
                  default: withCtx(() => [
                    createVNode(unref(JournalProductGrid), {
                      items: unref(items)[0].category.articles.slice(0, 6),
                      type: "three-els"
                    }, null, 8, ["items"])
                  ]),
                  _: 1
                }, 8, ["title"])) : createCommentVNode("", true),
                _cache[3] || (_cache[3] = createBaseVNode("hr", null, null, -1)),
                unref(items)[1] ? (openBlock(), createBlock(JournalProductGridByCategory, {
                  key: 1,
                  title: unref(items)[1].category.name
                }, {
                  default: withCtx(() => [
                    createVNode(unref(JournalProductGrid), {
                      items: unref(items)[1].category.articles,
                      type: "three-els-sm"
                    }, null, 8, ["items"])
                  ]),
                  _: 1
                }, 8, ["title"])) : createCommentVNode("", true),
                _cache[4] || (_cache[4] = createBaseVNode("hr", null, null, -1)),
                (openBlock(true), createElementBlock(Fragment, null, renderList(unref(items).slice(2), (item) => {
                  return openBlock(), createBlock(JournalProductGridByCategory, {
                    key: item.category.id,
                    title: item.category.name
                  }, {
                    default: withCtx(() => [
                      createVNode(unref(JournalProductGrid), {
                        items: item.category.articles,
                        type: "three-els-sm"
                      }, null, 8, ["items"])
                    ]),
                    _: 2
                  }, 1032, ["title"]);
                }), 128))
              ], 64)) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createVNode(JournalProductGridByCategory, {
                  title: unref(items)[0].category.name
                }, {
                  default: withCtx(() => [
                    createVNode(unref(JournalProductGrid), {
                      items: unref(items)[0].category.articles.slice(0, 2),
                      type: "two-els"
                    }, null, 8, ["items"]),
                    _cache[5] || (_cache[5] = createBaseVNode("div", { class: "break" }, null, -1)),
                    createVNode(unref(JournalProductGrid), {
                      items: unref(items)[0].category.articles.slice(2, 6),
                      type: "four-els"
                    }, null, 8, ["items"])
                  ]),
                  _: 1
                }, 8, ["title"]),
                _cache[7] || (_cache[7] = createBaseVNode("hr", null, null, -1)),
                unref(items)[1] ? (openBlock(), createBlock(JournalProductGridByCategory, {
                  key: 0,
                  title: unref(items)[1].category.name
                }, {
                  default: withCtx(() => [
                    createVNode(unref(JournalProductGrid), {
                      items: unref(items)[1].category.articles.slice(0, 3),
                      type: "three-els-sm"
                    }, null, 8, ["items"]),
                    _cache[6] || (_cache[6] = createBaseVNode("div", { class: "break" }, null, -1)),
                    createVNode(unref(JournalProductGrid), {
                      items: unref(items)[1].category.articles.slice(3, 4),
                      type: "one-els"
                    }, null, 8, ["items"])
                  ]),
                  _: 1
                }, 8, ["title"])) : createCommentVNode("", true),
                _cache[8] || (_cache[8] = createBaseVNode("hr", null, null, -1)),
                (openBlock(true), createElementBlock(Fragment, null, renderList(unref(items).slice(2), (item) => {
                  return openBlock(), createBlock(JournalProductGridByCategory, {
                    key: item.category.id,
                    title: item.category.name
                  }, {
                    default: withCtx(() => [
                      createVNode(unref(JournalProductGrid), {
                        items: item.category.articles,
                        type: "three-els-sm"
                      }, null, 8, ["items"])
                    ]),
                    _: 2
                  }, 1032, ["title"]);
                }), 128))
              ], 64))
            ])) : createCommentVNode("", true)
          ])
        ]),
        _: 1
      });
    };
  }
};
const Page = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-97c98f2b"]]);
export {
  Page as default
};
