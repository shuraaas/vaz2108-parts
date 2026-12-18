!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "c85ca461-7ebe-4127-a517-5a9ad0ebaf06", e._sentryDebugIdIdentifier = "sentry-dbid-c85ca461-7ebe-4127-a517-5a9ad0ebaf06");
  } catch (e2) {
  }
})();
import __nuxt_component_0 from "./components-BSfyN-kK.js";
import { a_ as _export_sfc, bx as useModel, bf as useRoute, bq as useRouter, b1 as openBlock, b2 as createElementBlock, b3 as createBaseVNode, bB as normalizeClass, b9 as createVNode, b4 as createCommentVNode, bl as Fragment, bm as renderList, be as createBlock, bn as withCtx, bo as createTextVNode, bb as toDisplayString, cC as mergeProps, bW as withModifiers, bR as resolveDynamicComponent, b0 as unref, cV as mergeModels, bd as computed } from "./entry-BT7JN4QJ.js";
import { u as useClientWidth } from "./clientWidth-BOiVn1iI.js";
const _hoisted_1 = {
  key: 0,
  class: "d-flex justify-content-center justify-content-md-between flex-wrap flex-md-nowrap mt20px"
};
const _hoisted_2 = { class: "pagination-container" };
const _sfc_main = {
  __name: "UiPagination",
  props: /* @__PURE__ */ mergeModels({
    page: { type: Number, required: true },
    lastPage: { type: Number, required: true },
    showInfiniteButton: { type: Boolean, default: false },
    withLinks: {
      type: Boolean,
      default: true
    },
    // TODO: Удалить ВСЮ логику проброса любых функций. 
    // При формировании урла нужно ориентироваться на путь и подставлять только page={number}
    // Когда нигде не будет прокидываться getUrlByPage - удалить этот проп
    /**
     * @deprecated
     */
    getUrlByPage: {
      type: Function,
      default: () => {
      }
    }
  }, {
    "withInfiniteScroll": { type: Boolean, default: false },
    "withInfiniteScrollModifiers": {}
  }),
  emits: /* @__PURE__ */ mergeModels(["goToPage"], ["update:withInfiniteScroll"]),
  setup(__props, { emit: __emit }) {
    const emit = __emit;
    const withInfiniteScroll = useModel(__props, "withInfiniteScroll");
    const props = __props;
    const route = useRoute();
    const router = useRouter();
    const getUrlFromBaseUrl = (path, query, page) => {
      const nextQuery = { ...query };
      if (page === 1) {
        delete nextQuery.page;
      } else {
        nextQuery.page = page;
      }
      return router.resolve({
        path,
        query: nextQuery
      }).href;
    };
    const { isMobileScreen } = useClientWidth();
    const buttons = computed(() => {
      const isMobile = isMobileScreen.value;
      const active = props.page;
      const lastPage = props.lastPage;
      const btns = [];
      if (!isMobile && lastPage <= 12 || isMobile && lastPage <= 7) {
        for (let i = 1; i <= lastPage; i++) {
          btns.push({
            value: i,
            label: String(i),
            href: getUrlFromBaseUrl(route.path, route.query, i)
          });
        }
      } else {
        const maxVisible = isMobile ? 5 : 9;
        const sideButtons = isMobile ? 2 : 3;
        let start = Math.max(1, active - sideButtons);
        let end = Math.min(lastPage, active + sideButtons);
        if (end - start + 1 < maxVisible) {
          if (start === 1) {
            end = Math.min(lastPage, start + maxVisible - 1);
          } else {
            start = Math.max(1, end - maxVisible + 1);
          }
        }
        if (start > 1) {
          btns.push({ value: 1, label: "1", href: getUrlFromBaseUrl(route.path, route.query, 1) });
          if (start > 2) {
            btns.push({
              value: start - 1,
              label: "...",
              href: getUrlFromBaseUrl(route.path, route.query, start - 1)
            });
          }
        }
        for (let i = start; i <= end; i++) {
          btns.push({
            value: i,
            label: String(i),
            href: getUrlFromBaseUrl(route.path, route.query, i),
            active: i === active
          });
        }
        if (end < lastPage) {
          if (end < lastPage - 1) {
            btns.push({
              value: end + 1,
              label: "...",
              href: getUrlFromBaseUrl(route.path, route.query, end + 1)
            });
          }
          btns.push({
            value: lastPage,
            label: String(lastPage),
            href: getUrlFromBaseUrl(route.path, route.query, lastPage)
          });
        }
      }
      return btns;
    });
    const setPage = (btn) => {
      if (withInfiniteScroll.value) {
        withInfiniteScroll.value = false;
      }
      emit("goToPage", btn.value);
    };
    const onInfinityClick = () => {
      if (withInfiniteScroll.value) {
        setPage({
          value: props.lastPage,
          label: String(props.lastPage)
        });
        return;
      }
      withInfiniteScroll.value = true;
    };
    return (_ctx, _cache) => {
      const _component_NuxtIcon = __nuxt_component_0;
      return __props.lastPage > 1 ? (openBlock(), createElementBlock("section", _hoisted_1, [
        createBaseVNode("div", _hoisted_2, [
          __props.showInfiniteButton ? (openBlock(), createElementBlock("button", {
            key: 0,
            "aria-label": "Активатор бесконечной подгрузки страниц",
            type: "button",
            class: normalizeClass(["pagination__button pagination__button--infinity", { "pagination__button--active": withInfiniteScroll.value }]),
            onClick: onInfinityClick
          }, [
            createVNode(_component_NuxtIcon, { name: "tabler:infinity" })
          ], 2)) : createCommentVNode("", true),
          (openBlock(true), createElementBlock(Fragment, null, renderList(unref(buttons), (button, i) => {
            return openBlock(), createBlock(resolveDynamicComponent(__props.withLinks ? "a" : "button"), mergeProps({ key: i }, { ref_for: true }, !__props.withLinks ? { type: "button" } : {}, {
              href: __props.withLinks ? button.href : void 0,
              class: ["pagination__button title-h3-cardname-primary", { "pagination__button--active": !withInfiniteScroll.value && button.value === __props.page }],
              onClick: withModifiers(($event) => setPage(button), ["prevent"])
            }), {
              default: withCtx(() => [
                createTextVNode(toDisplayString(button.label), 1)
              ]),
              _: 2
            }, 1040, ["href", "class", "onClick"]);
          }), 128))
        ])
      ])) : createCommentVNode("", true);
    };
  }
};
const __nuxt_component_2 = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-a82b4503"]]);
export {
  __nuxt_component_2 as default
};
