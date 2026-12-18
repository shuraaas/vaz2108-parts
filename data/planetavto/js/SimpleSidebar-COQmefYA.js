!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "509a1f41-a150-45f8-88b5-fd67e4e26d74", e._sentryDebugIdIdentifier = "sentry-dbid-509a1f41-a150-45f8-88b5-fd67e4e26d74");
  } catch (e2) {
  }
})();
import { b8 as useNuxtApp, cg as useMango, bi as onMounted, bV as onBeforeUnmount, b1 as openBlock, b2 as createElementBlock, b3 as createBaseVNode, b9 as createVNode, ba as IconBase, b4 as createCommentVNode, bw as renderSlot, bW as withModifiers, bB as normalizeClass, bT as shallowRef } from "./entry-BT7JN4QJ.js";
const _hoisted_1 = {
  ref: "body",
  class: "sidebar-with-slots-body"
};
const _hoisted_2 = { class: "sidebar-with-slots-slots" };
const _hoisted_3 = { class: "sidebar-with-slots-header" };
const _hoisted_4 = { class: "sidebar-with-slots-content" };
const _hoisted_5 = { class: "sidebar-with-slots-actions" };
const _sfc_main = {
  __name: "CommonSidebarSimpleSidebar",
  props: {
    isDown: {
      type: Boolean,
      default: false
    }
  },
  emits: ["closeAside"],
  setup(__props, { emit: __emit }) {
    const { $disableBodyScroll, $enableBodyScroll } = useNuxtApp();
    const emit = __emit;
    const sidebarRef = shallowRef(null);
    const { hide: hideMango, show: showMango } = useMango();
    onMounted(() => {
      $disableBodyScroll();
      window.history.pushState("#sidebar", null, document.location.href);
      window.addEventListener("popstate", closeAside, false);
      if (sidebarRef.value) {
        sidebarRef.value.classList.add("is-mounted");
        setTimeout(() => {
          hideMango();
        }, 100);
      }
    });
    onBeforeUnmount(() => {
      $enableBodyScroll();
      setTimeout(() => {
        showMango();
      }, 100);
      window.removeEventListener("popstate", closeAside);
    });
    const closeAside = () => {
      if (sidebarRef.value) {
        sidebarRef.value.classList.add("is-unmounted");
        setTimeout(() => {
          emit("closeAside");
        }, 200);
      }
    };
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        ref_key: "sidebarRef",
        ref: sidebarRef,
        class: normalizeClass(["sidebar-with-slots", { "is-down": __props.isDown }]),
        onClick: withModifiers(closeAside, ["self"])
      }, [
        createBaseVNode("div", _hoisted_1, [
          createBaseVNode("div", _hoisted_2, [
            __props.isDown ? (openBlock(), createElementBlock("button", {
              key: 0,
              class: "sidebar-with-slots-close-button",
              onClick: closeAside
            }, [
              createVNode(IconBase, { name: "close" })
            ])) : createCommentVNode("", true),
            createBaseVNode("div", _hoisted_3, [
              renderSlot(_ctx.$slots, "header", { closeAside })
            ]),
            createBaseVNode("div", _hoisted_4, [
              renderSlot(_ctx.$slots, "default", { closeAside })
            ]),
            createBaseVNode("div", _hoisted_5, [
              renderSlot(_ctx.$slots, "actions", { closeAside })
            ])
          ])
        ], 512)
      ], 2);
    };
  }
};
export {
  _sfc_main as default
};
