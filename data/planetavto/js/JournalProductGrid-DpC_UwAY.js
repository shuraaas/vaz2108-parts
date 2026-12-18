!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "d1ca56da-efdc-4a70-b3b0-40b9de40c74a", e._sentryDebugIdIdentifier = "sentry-dbid-d1ca56da-efdc-4a70-b3b0-40b9de40c74a");
  } catch (e2) {
  }
})();
import { _ as __nuxt_component_2 } from "./nuxt-link-CYdWmpzJ.js";
import { a_ as _export_sfc, b1 as openBlock, b2 as createElementBlock, b3 as createBaseVNode, bl as Fragment, bm as renderList, b0 as unref, b4 as createCommentVNode, b9 as createVNode, bn as withCtx, bo as createTextVNode, bb as toDisplayString, ck as toUrlWithEndSlash, bB as normalizeClass, bd as computed } from "./entry-BT7JN4QJ.js";
import "./PicTag-B2kaX4MN.js";
const _hoisted_1 = { class: "journal-products" };
const _hoisted_2 = ["data-length"];
const _hoisted_3 = { class: "j-item__image" };
const _hoisted_4 = ["src", "alt"];
const _hoisted_5 = ["alt"];
const _hoisted_6 = {
  key: 0,
  class: "j-item-info"
};
const _hoisted_7 = ["aria-label"];
const _sfc_main = {
  __name: "CommonJournalGridsJournalProductGrid",
  props: {
    items: {
      type: Array,
      default: () => []
    },
    type: {
      type: String,
      default: "four-els",
      validator: (value) => ["one-els", "two-els", "three-els-sm", "three-els", "four-els"].includes(value)
    },
    isOplata: {
      type: Boolean,
      default: false
    }
  },
  setup(__props) {
    const props = __props;
    const image = computed(() => {
      const byTypes = {
        "one-els": "1050x320",
        "two-els": "510x196",
        "three-els-sm": "114x114",
        "three-els": "330x156",
        "four-els": "240x156"
      };
      const imgs = props.items.map((el) => [el.id, el.imageUrlsAndNames?.find((el2) => el2.name === byTypes[props.type]).url]);
      return Object.fromEntries(imgs);
    });
    return (_ctx, _cache) => {
      const _component_nuxt_link = __nuxt_component_2;
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createBaseVNode("div", {
          class: normalizeClass(["j-items", { "j-items--one-els": __props.type === "one-els", "j-items--two-els": __props.type === "two-els", "j-items--three-els": __props.type === "three-els", "j-items--three-els-sm": __props.type === "three-els-sm", "j-items--four-els": __props.type === "four-els" }]),
          "data-length": __props.items.length
        }, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(__props.items, (item) => {
            return openBlock(), createElementBlock("div", {
              key: item.id,
              class: "j-item"
            }, [
              createBaseVNode("div", _hoisted_3, [
                unref(image)[item.id] ? (openBlock(), createElementBlock("img", {
                  key: 0,
                  src: unref(image)[item.id],
                  width: "330",
                  height: "189",
                  alt: item.title
                }, null, 8, _hoisted_4)) : (openBlock(), createElementBlock("img", {
                  key: 1,
                  src: `/mag/no-photo.webp`,
                  width: "330",
                  height: "189",
                  alt: item.title
                }, null, 8, _hoisted_5)),
                createCommentVNode("", true)
              ]),
              createVNode(_component_nuxt_link, {
                to: unref(toUrlWithEndSlash)(item.url),
                class: "j-item__title",
                title: item.title
              }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(item.title), 1)
                ]),
                _: 2
              }, 1032, ["to", "title"]),
              !__props.isOplata ? (openBlock(), createElementBlock("div", _hoisted_6, [
                createCommentVNode("", true),
                createBaseVNode("div", {
                  class: "j-item__date",
                  "aria-label": "Дата публикации статьи " + item.date
                }, toDisplayString(item.date), 9, _hoisted_7)
              ])) : createCommentVNode("", true),
              createVNode(_component_nuxt_link, {
                to: unref(toUrlWithEndSlash)(item.url),
                class: "j-item__navigator"
              }, null, 8, ["to"])
            ]);
          }), 128))
        ], 10, _hoisted_2)
      ]);
    };
  }
};
const JournalProductGrid = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-d52be939"]]);
export {
  JournalProductGrid as J
};
