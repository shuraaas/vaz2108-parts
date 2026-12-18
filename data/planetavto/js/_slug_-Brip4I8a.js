!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "89e1b9e6-fc05-4b14-a979-94e891c3742a", e._sentryDebugIdIdentifier = "sentry-dbid-89e1b9e6-fc05-4b14-a979-94e891c3742a");
  } catch (e2) {
  }
})();
import { _ as __nuxt_component_0 } from "./JournalColumns-jHCvpfFD.js";
import { a_ as _export_sfc, b1 as openBlock, b2 as createElementBlock, bl as Fragment, bm as renderList, be as createBlock, bn as withCtx, bo as createTextVNode, bb as toDisplayString, bB as normalizeClass, b8 as useNuxtApp, bf as useRoute, b6 as withAsyncContext, cR as createError, bk as useHead, b0 as unref, b3 as createBaseVNode, b4 as createCommentVNode, b7 as useAsyncData, dT as magazineArticleBySlug, bd as computed } from "./entry-BT7JN4QJ.js";
import { u as useMagStore } from "./mag-ZT6uodoR.js";
import { _ as __nuxt_component_2 } from "./nuxt-link-CYdWmpzJ.js";
import "./journalThemes-CvlCDR9P.js";
const _hoisted_1$1 = { class: "j-item__tags" };
const _sfc_main$1 = {
  __name: "CommonJournalTags",
  props: {
    tags: {
      type: Array,
      default: () => []
    }
  },
  setup(__props) {
    return (_ctx, _cache) => {
      const _component_nuxt_link = __nuxt_component_2;
      return openBlock(), createElementBlock("div", _hoisted_1$1, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(__props.tags, (tag, index) => {
          return openBlock(), createBlock(_component_nuxt_link, {
            key: index,
            class: normalizeClass(["j-item__tag body-badge-primary-sm", [`j-item__tag--${tag.type}`]]),
            to: tag.url,
            title: tag.name,
            "aria-label": "Статьи на тему " + tag.name
          }, {
            default: withCtx(() => [
              createTextVNode(toDisplayString(tag.name), 1)
            ]),
            _: 2
          }, 1032, ["class", "to", "title", "aria-label"]);
        }), 128))
      ]);
    };
  }
};
const JournalTags = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["__scopeId", "data-v-7fb92bdd"]]);
const _hoisted_1 = {
  key: 0,
  class: "journal-article container"
};
const _hoisted_2 = { class: "journal-article-head" };
const _hoisted_3 = { class: "title-h1-primary" };
const _hoisted_4 = { class: "journal-article__date body-badge-primary-sm" };
const _hoisted_5 = ["innerHTML"];
const _sfc_main = {
  __name: "[slug]",
  async setup(__props) {
    let __temp, __restore;
    const { $api } = useNuxtApp();
    const route = useRoute();
    const magStore = useMagStore();
    const slug = computed(() => route.params.slug);
    const { data: article, error: articleError } = ([__temp, __restore] = withAsyncContext(async () => useAsyncData(`article-${slug.value}`, async () => {
      const response = await $api.get(magazineArticleBySlug(slug.value));
      magStore.SET_ACTIVE_ARTICLE(response);
      return response;
    })), __temp = await __temp, __restore(), __temp);
    if (articleError.value) {
      throw createError({
        status: 404
      });
    }
    useHead({
      title: (article?.value?.seo_title || article?.value?.title || "") + " Статьи для автомобилистов в блоге Планета авто",
      meta: [
        { name: "description", content: article?.value?.seo_description }
      ]
    });
    return (_ctx, _cache) => {
      const _component_AppJournalColumns = __nuxt_component_0;
      return openBlock(), createBlock(_component_AppJournalColumns, null, {
        default: withCtx(() => [
          unref(article) ? (openBlock(), createElementBlock("div", _hoisted_1, [
            createBaseVNode("div", _hoisted_2, [
              createBaseVNode("h1", _hoisted_3, [
                unref(article).h_title ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                  createTextVNode(toDisplayString(unref(article).h_title), 1)
                ], 64)) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                  createTextVNode(toDisplayString(unref(article).title), 1)
                ], 64))
              ]),
              false ? (openBlock(), createBlock(JournalTags, {
                key: 0,
                tags: unref(article).tags
              }, null, 8, ["tags"])) : createCommentVNode("", true),
              createBaseVNode("p", _hoisted_4, toDisplayString(unref(article).date), 1)
            ]),
            createBaseVNode("div", {
              class: "content-journal",
              innerHTML: unref(article).description
            }, null, 8, _hoisted_5)
          ])) : createCommentVNode("", true)
        ]),
        _: 1
      });
    };
  }
};
const _slug_ = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-966bf966"]]);
export {
  _slug_ as default
};
