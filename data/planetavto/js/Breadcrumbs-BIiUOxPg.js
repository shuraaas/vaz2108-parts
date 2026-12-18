!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "489b5463-ec55-439a-b626-935ab09a3b6a", e._sentryDebugIdIdentifier = "sentry-dbid-489b5463-ec55-439a-b626-935ab09a3b6a");
  } catch (e2) {
  }
})();
import { _ as _sfc_main$1 } from "./LinkWithDomain-DDmhNreD.js";
import { b1 as openBlock, b2 as createElementBlock, bl as Fragment, bm as renderList, bB as normalizeClass, be as createBlock, b4 as createCommentVNode, bn as withCtx, bo as createTextVNode, bb as toDisplayString, ba as IconBase } from "./entry-BT7JN4QJ.js";
const _hoisted_1 = { class: "breadcrumbs" };
const _hoisted_2 = {
  key: 2,
  class: "body-badge-primary-md-rg"
};
const _sfc_main = {
  __name: "CommonUIBreadcrumbs",
  props: {
    items: {
      type: Array,
      required: true
    }
  },
  setup(__props) {
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(__props.items, (item, index) => {
          return openBlock(), createElementBlock("span", {
            key: `breadcrumb-${index}`,
            class: normalizeClass(["breadcrumbs__item", { "is-disabled": !item.url }])
          }, [
            index > 0 ? (openBlock(), createBlock(IconBase, {
              key: 0,
              class: "breadcrumbs__icon",
              width: 14,
              height: 14,
              name: "arrows/angle-right"
            })) : createCommentVNode("", true),
            item.url ? (openBlock(), createBlock(_sfc_main$1, {
              key: 1,
              class: "body-badge-primary-md-rg",
              url: item.url
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(item.name), 1)
              ]),
              _: 2
            }, 1032, ["url"])) : (openBlock(), createElementBlock("span", _hoisted_2, toDisplayString(item.name), 1))
          ], 2);
        }), 128))
      ]);
    };
  }
};
export {
  _sfc_main as _
};
