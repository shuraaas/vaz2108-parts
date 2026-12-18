!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "aecf028a-b8a5-4708-b80c-99ee9c8acac3", e._sentryDebugIdIdentifier = "sentry-dbid-aecf028a-b8a5-4708-b80c-99ee9c8acac3");
  } catch (e2) {
  }
})();
import { _ as __nuxt_component_2 } from "./nuxt-link-CYdWmpzJ.js";
import { bh as useInitStore, b8 as useNuxtApp, b0 as unref, b1 as openBlock, be as createBlock, bn as withCtx, bw as renderSlot, b2 as createElementBlock, bd as computed, aY as useRuntimeConfig } from "./entry-BT7JN4QJ.js";
const _hoisted_1 = ["href", "aria-label", "target"];
const _sfc_main = {
  __name: "CommonLinkWithDomain",
  props: {
    url: { type: String, required: true },
    ariaLabel: { type: String, default: "" },
    targetBlank: { type: Boolean },
    isFacet: { type: Boolean },
    isProduct: { type: Boolean },
    disableStyles: { type: Boolean, default: false }
  },
  setup(__props) {
    const initStore = useInitStore();
    const runtimeConfig = useRuntimeConfig();
    const { $getDomainRoute } = useNuxtApp();
    const props = __props;
    const domainRoute = $getDomainRoute(props.url, props.isFacet, props.isProduct);
    const isDev = computed(() => runtimeConfig.public.isDev);
    const siteUrl = computed(() => runtimeConfig.public.siteUrl);
    const host = computed(() => initStore.host);
    const isNuxtLink = computed(() => {
      if (props.isProduct && !isDev.value) {
        return !(host.value.split(".").length > 2 && !host.value.includes("dev") || !host.value.includes("dev") && host.value.split(".").length !== 2);
      }
      return !!domainRoute.internal;
    });
    const linkHref = computed(() => {
      if (props.isProduct && !isDev.value && !isNuxtLink.value) {
        return siteUrl.value + (props.url.startsWith("/") ? props.url : "/" + props.url);
      }
      return !domainRoute.internal ? domainRoute.route : props.url;
    });
    const linkTo = computed(() => {
      if (props.isProduct && !isDev.value && isNuxtLink.value) {
        return props.url;
      }
      return domainRoute.internal ? props.url : void 0;
    });
    return (_ctx, _cache) => {
      const _component_NuxtLink = __nuxt_component_2;
      return unref(isNuxtLink) ? (openBlock(), createBlock(_component_NuxtLink, {
        key: 0,
        to: unref(linkTo),
        "aria-label": __props.ariaLabel
      }, {
        default: withCtx(() => [
          renderSlot(_ctx.$slots, "default")
        ]),
        _: 3
      }, 8, ["to", "aria-label"])) : (openBlock(), createElementBlock("a", {
        key: 1,
        href: unref(linkHref),
        "aria-label": __props.ariaLabel,
        target: __props.targetBlank ? "_blank" : void 0
      }, [
        renderSlot(_ctx.$slots, "default")
      ], 8, _hoisted_1));
    };
  }
};
export {
  _sfc_main as _
};
