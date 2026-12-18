!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "849284a7-ec60-4530-8392-6a645bcffb1c", e._sentryDebugIdIdentifier = "sentry-dbid-849284a7-ec60-4530-8392-6a645bcffb1c");
  } catch (e2) {
  }
})();
import { _ as __nuxt_component_2 } from "./nuxt-link-CYdWmpzJ.js";
import "./PicTag-B2kaX4MN.js";
import { a_ as _export_sfc, b1 as openBlock, b2 as createElementBlock, b3 as createBaseVNode, b0 as unref, b4 as createCommentVNode, b9 as createVNode, bn as withCtx, bo as createTextVNode, bb as toDisplayString, ck as toUrlWithEndSlash, bd as computed } from "./entry-BT7JN4QJ.js";
const _hoisted_1 = { class: "j-item" };
const _hoisted_2 = { class: "j-item__image" };
const _hoisted_3 = ["src", "alt"];
const _hoisted_4 = ["alt"];
const _hoisted_5 = { class: "j-item__content" };
const _hoisted_6 = { class: "j-item-info" };
const _hoisted_7 = ["aria-label"];
const _sfc_main = {
  __name: "CommonJournalGridsJournalArticle",
  props: {
    item: {
      type: Object,
      default: () => {
      }
    }
  },
  setup(__props) {
    const props = __props;
    const image = computed(() => {
      const img = props.item.imageUrlsAndNames?.find((el) => el.name === "330x156");
      if (img) {
        return img.url;
      } else {
        return "";
      }
    });
    return (_ctx, _cache) => {
      const _component_nuxt_link = __nuxt_component_2;
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createBaseVNode("div", _hoisted_2, [
          unref(image) ? (openBlock(), createElementBlock("img", {
            key: 0,
            src: unref(image),
            width: "330",
            height: "189",
            alt: __props.item.title
          }, null, 8, _hoisted_3)) : (openBlock(), createElementBlock("img", {
            key: 1,
            src: `/mag/no-photo.webp`,
            width: "330",
            height: "189",
            alt: __props.item.title
          }, null, 8, _hoisted_4)),
          createCommentVNode("", true)
        ]),
        createBaseVNode("div", _hoisted_5, [
          createVNode(_component_nuxt_link, {
            to: unref(toUrlWithEndSlash)(__props.item.url),
            class: "j-item__title",
            title: __props.item.title
          }, {
            default: withCtx(() => [
              createTextVNode(toDisplayString(__props.item.title), 1)
            ]),
            _: 1
          }, 8, ["to", "title"]),
          createBaseVNode("div", _hoisted_6, [
            createCommentVNode("", true),
            createBaseVNode("div", {
              class: "j-item__date",
              "aria-label": "Дата публикации статьи " + __props.item.date
            }, toDisplayString(__props.item.date), 9, _hoisted_7)
          ])
        ]),
        createVNode(_component_nuxt_link, {
          to: unref(toUrlWithEndSlash)(__props.item.url),
          class: "j-item__navigator"
        }, null, 8, ["to"])
      ]);
    };
  }
};
const ProductGridsJournalArticle = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-548450fb"]]);
export {
  ProductGridsJournalArticle as P
};
