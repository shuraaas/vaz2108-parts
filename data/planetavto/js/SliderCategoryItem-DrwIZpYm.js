!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "c332aaa7-de06-4786-adf5-afce716118b1", e._sentryDebugIdIdentifier = "sentry-dbid-c332aaa7-de06-4786-adf5-afce716118b1");
  } catch (e2) {
  }
})();
import { _ as _sfc_main$1 } from "./LinkWithDomain-DDmhNreD.js";
import { bf as useRoute, b1 as openBlock, be as createBlock, bn as withCtx, bo as createTextVNode, bb as toDisplayString, b0 as unref, bd as computed } from "./entry-BT7JN4QJ.js";
import "./nuxt-link-CYdWmpzJ.js";
const _sfc_main = {
  __name: "SlidersSliderCategoryItem",
  props: {
    item: { type: Object }
  },
  setup(__props) {
    const route = useRoute();
    const props = __props;
    const routeQuery = computed(() => {
      return route.query.q ? `/?q=${route.query.q}` : "";
    });
    const routePath = computed(() => {
      return "/catalog" + (props.item.fullpath[0] === "/" ? props.item.fullpath : `/${props.item.fullpath}`);
    });
    return (_ctx, _cache) => {
      return openBlock(), createBlock(_sfc_main$1, {
        url: `${unref(routePath)}${unref(routeQuery)}/`,
        class: "slider-category-item"
      }, {
        default: withCtx(() => [
          createTextVNode(toDisplayString(__props.item.name), 1)
        ]),
        _: 1
      }, 8, ["url"]);
    };
  }
};
export {
  _sfc_main as default
};
