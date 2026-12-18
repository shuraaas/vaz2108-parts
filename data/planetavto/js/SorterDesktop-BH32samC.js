!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "6c74168e-a2e3-49e6-a810-783ca99f3ed1", e._sentryDebugIdIdentifier = "sentry-dbid-6c74168e-a2e3-49e6-a810-783ca99f3ed1");
  } catch (e2) {
  }
})();
import __nuxt_component_0 from "./components-BSfyN-kK.js";
import { b5 as defineComponent, bx as useModel, bZ as useTemplateRef, cl as onClickOutside, bI as watch, cj as nextTick, bV as onBeforeUnmount, b1 as openBlock, b2 as createElementBlock, b3 as createBaseVNode, b9 as createVNode, bb as toDisplayString, be as createBlock, bn as withCtx, b0 as unref, b4 as createCommentVNode, bO as Transition, dB as Teleport, cV as mergeModels, bp as ref, a_ as _export_sfc } from "./entry-BT7JN4QJ.js";
import { S as SorterOptions } from "./SorterOptions-STtUdsct.js";
import { c as computePosition, b as autoUpdate, o as offset, f as flip, s as shift } from "./floating-ui.dom-DoS0p4kZ.js";
const _hoisted_1 = { class: "sorter title-h3-cardname-primary" };
const _hoisted_2 = { class: "sorter__current-icon" };
const _hoisted_3 = { class: "sorter__current-label" };
const CONTENT_OFFSET = 4;
const CONTENT_SHIFT_PADDING = 8;
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "SorterDesktop",
  props: /* @__PURE__ */ mergeModels({
    options: {}
  }, {
    "sort": { required: true },
    "sortModifiers": {}
  }),
  emits: ["update:sort"],
  setup(__props) {
    const props = __props;
    const sort = useModel(__props, "sort");
    const isOpen = ref(false);
    const triggerRef = useTemplateRef("triggerRef");
    const contentRef = useTemplateRef("contentRef");
    let cleanupAutoUpdate;
    const updateContentPosition = async () => {
      if (!isOpen.value) return;
      const triggerEl = triggerRef.value;
      const contentEl = contentRef.value;
      if (!triggerEl || !contentEl) return;
      const { x, y } = await computePosition(triggerEl, contentEl, {
        placement: "bottom-start",
        strategy: "fixed",
        middleware: [
          offset(CONTENT_OFFSET),
          flip({
            fallbackPlacements: ["top-start", "bottom-end", "top-end"]
          }),
          shift({ padding: CONTENT_SHIFT_PADDING })
        ]
      });
      Object.assign(contentEl.style, {
        left: `${x}px`,
        top: `${y}px`
      });
    };
    const startContentAutoUpdate = () => {
      cleanupAutoUpdate?.();
      const triggerEl = triggerRef.value;
      const contentEl = contentRef.value;
      if (!triggerEl || !contentEl) return;
      cleanupAutoUpdate = autoUpdate(triggerEl, contentEl, updateContentPosition);
    };
    const stopContentAutoUpdate = () => {
      cleanupAutoUpdate?.();
      cleanupAutoUpdate = void 0;
    };
    const closeContent = () => {
      isOpen.value = false;
      stopContentAutoUpdate();
    };
    const toggleOpen = () => {
      isOpen.value = !isOpen.value;
    };
    const onSelect = (option) => {
      sort.value = option;
      closeContent();
    };
    onClickOutside(contentRef, closeContent, {
      ignore: [triggerRef]
    });
    watch(isOpen, async (open) => {
      if (!open) {
        stopContentAutoUpdate();
        return;
      }
      await nextTick();
      await updateContentPosition();
      startContentAutoUpdate();
    });
    onBeforeUnmount(() => {
      stopContentAutoUpdate();
    });
    return (_ctx, _cache) => {
      const _component_NuxtIcon = __nuxt_component_0;
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createBaseVNode("div", {
          ref_key: "triggerRef",
          ref: triggerRef,
          class: "sorter__current",
          onClick: toggleOpen
        }, [
          createBaseVNode("div", _hoisted_2, [
            createVNode(_component_NuxtIcon, {
              name: "tabler:arrows-sort",
              size: "20"
            })
          ]),
          createBaseVNode("div", _hoisted_3, toDisplayString(sort.value.name), 1)
        ], 512),
        (openBlock(), createBlock(Teleport, { to: "body" }, [
          createVNode(Transition, { name: "sorter-content" }, {
            default: withCtx(() => [
              unref(isOpen) ? (openBlock(), createElementBlock("div", {
                key: 0,
                ref_key: "contentRef",
                ref: contentRef,
                class: "sorter-content"
              }, [
                createVNode(SorterOptions, {
                  options: props.options,
                  sort: sort.value,
                  onSelect
                }, null, 8, ["options", "sort"])
              ], 512)) : createCommentVNode("", true)
            ]),
            _: 1
          })
        ]))
      ]);
    };
  }
});
const SorterDesktop = /* @__PURE__ */ Object.assign(_export_sfc(_sfc_main, [["__scopeId", "data-v-07ea4d3a"]]), { __name: "AppSorterDesktop" });
export {
  SorterDesktop as default
};
