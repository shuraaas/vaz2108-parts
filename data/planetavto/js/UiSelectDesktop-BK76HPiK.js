!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "e0f94065-0f17-4f45-8ed2-8db239f43dd5", e._sentryDebugIdIdentifier = "sentry-dbid-e0f94065-0f17-4f45-8ed2-8db239f43dd5");
  } catch (e2) {
  }
})();
import { a_ as _export_sfc, bx as useModel, bZ as useTemplateRef, cl as onClickOutside, bI as watch, bV as onBeforeUnmount, b1 as openBlock, b2 as createElementBlock, b3 as createBaseVNode, b0 as unref, bb as toDisplayString, bM as withDirectives, cy as vModelText, bB as normalizeClass, bW as withModifiers, b9 as createVNode, ba as IconBase, bw as renderSlot, be as createBlock, bn as withCtx, b4 as createCommentVNode, bO as Transition, dB as Teleport, cV as mergeModels, bd as computed, cj as nextTick } from "./entry-BT7JN4QJ.js";
import { u as useSelectShell, U as UiSelectDropdownBody } from "./useSelectShell-C7Zagwrv.js";
import { c as computePosition, o as offset, f as flip, s as shift, b as autoUpdate } from "./floating-ui.dom-DoS0p4kZ.js";
import "./UiLoader-DCAXISIo.js";
import "./UiCheckbox-CGMP2rED.js";
const _hoisted_1 = ["data-error-message"];
const _hoisted_2 = ["title"];
const _hoisted_3 = ["disabled", "placeholder"];
const CONTENT_OFFSET = 4;
const CONTENT_SHIFT_PADDING = 8;
const OVERLAY_SELECTOR = ".ui-modal, .vfm, .modal";
const _sfc_main = {
  __name: "UiSelectDesktop",
  props: /* @__PURE__ */ mergeModels({
    size: {
      type: String,
      default: "s"
    },
    options: {
      type: Array,
      default: () => []
    },
    withCheckbox: {
      type: Boolean,
      default: false
    },
    type: {
      type: String,
      default: "basic",
      validator: (value) => ["basic", "multiple", "group"].includes(value)
    },
    valueKey: {
      type: String,
      default: "id"
    },
    placeholder: {
      type: String,
      default: "Выберите пункт"
    },
    disabled: {
      type: Boolean,
      default: false
    },
    labelKey: {
      type: String,
      default: "label"
    },
    closeOnChecked: {
      type: Boolean,
      default: false
    },
    clearable: {
      type: Boolean,
      default: false
    },
    variant: {
      type: String,
      default: "outline",
      validator: (value) => ["outline", "flat", "elevated"].includes(value)
    },
    searchable: {
      type: Boolean,
      default: false
    },
    searchPlaceholder: {
      type: String,
      default: "Поиск"
    },
    error: {
      type: Boolean,
      default: false
    },
    errorMessage: {
      type: String,
      default: ""
    },
    loading: {
      type: Boolean,
      default: false
    },
    remote: {
      type: Boolean,
      default: false
    }
  }, {
    "modelValue": {
      type: [Object, Array],
      default: null
    },
    "modelModifiers": {},
    "searchValue": {
      type: String,
      default: ""
    },
    "searchValueModifiers": {}
  }),
  emits: ["update:modelValue", "update:searchValue"],
  setup(__props) {
    const getStickyHeaderHeight = () => {
      const value = Number.parseFloat(
        getComputedStyle(document.documentElement).getPropertyValue("--header-height")
      );
      return Number.isFinite(value) ? value : 0;
    };
    const getViewportPadding = (headerHeight) => ({
      top: headerHeight + CONTENT_SHIFT_PADDING,
      right: CONTENT_SHIFT_PADDING,
      bottom: CONTENT_SHIFT_PADDING,
      left: CONTENT_SHIFT_PADDING
    });
    const isTriggerOutsideVisibleArea = (triggerEl, headerHeight) => {
      const rect = triggerEl.getBoundingClientRect();
      return rect.bottom <= headerHeight || rect.top >= window.innerHeight;
    };
    const props = __props;
    const modelValue = useModel(__props, "modelValue");
    const searchValue = useModel(__props, "searchValue");
    const triggerRef = useTemplateRef("triggerRef");
    const contentRef = useTemplateRef("contentRef");
    let cleanupAutoUpdate;
    const {
      isOpen,
      hasSelected,
      isSearchEnabled,
      selectedString,
      fontClass,
      classes,
      toggleOpen,
      onTriggerClick,
      openContent,
      closeContent,
      onCheck,
      clear
    } = useSelectShell(props, modelValue, searchValue);
    const stopContentAutoUpdate = () => {
      cleanupAutoUpdate?.();
      cleanupAutoUpdate = void 0;
    };
    const closeDesktopContent = () => {
      closeContent();
      stopContentAutoUpdate();
    };
    const hideDropdown = computed(() => {
      return !props.loading && !props.options.length && !(props.remote && searchValue.value);
    });
    const updateContentPosition = async () => {
      if (!isOpen.value) {
        return;
      }
      const triggerEl = triggerRef.value;
      const contentEl = contentRef.value;
      if (!triggerEl || !contentEl) {
        return;
      }
      const headerHeight = triggerEl.closest(OVERLAY_SELECTOR) ? 0 : getStickyHeaderHeight();
      if (headerHeight > 0 && isTriggerOutsideVisibleArea(triggerEl, headerHeight)) {
        closeDesktopContent();
        return;
      }
      const viewportPadding = getViewportPadding(headerHeight);
      const { x, y } = await computePosition(triggerEl, contentEl, {
        placement: "bottom-start",
        strategy: "fixed",
        middleware: [
          offset(CONTENT_OFFSET),
          flip({
            fallbackPlacements: ["top-start", "bottom-end", "top-end"],
            padding: viewportPadding
          }),
          shift({ padding: viewportPadding })
        ]
      });
      if (!isOpen.value) {
        return;
      }
      Object.assign(contentEl.style, {
        left: `${x}px`,
        top: `${y}px`,
        width: `${triggerEl.getBoundingClientRect().width}px`
      });
    };
    const startContentAutoUpdate = () => {
      cleanupAutoUpdate?.();
      const triggerEl = triggerRef.value;
      const contentEl = contentRef.value;
      if (!triggerEl || !contentEl) {
        return;
      }
      cleanupAutoUpdate = autoUpdate(triggerEl, contentEl, updateContentPosition);
    };
    const onDesktopCheck = (value) => {
      onCheck(value);
      if (props.closeOnChecked) {
        stopContentAutoUpdate();
      }
    };
    onClickOutside(contentRef, closeDesktopContent, {
      ignore: [triggerRef]
    });
    watch(isOpen, async (open) => {
      if (!open) {
        stopContentAutoUpdate();
        return;
      }
      await nextTick();
      await updateContentPosition();
      if (!isOpen.value) {
        return;
      }
      startContentAutoUpdate();
    });
    watch(
      [() => props.loading, () => props.options],
      async () => {
        if (!isOpen.value) {
          return;
        }
        await nextTick();
        await updateContentPosition();
      }
    );
    onBeforeUnmount(() => {
      stopContentAutoUpdate();
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        class: normalizeClass(unref(classes)),
        "data-error-message": __props.errorMessage
      }, [
        createBaseVNode("div", {
          ref_key: "triggerRef",
          ref: triggerRef,
          class: "select-input",
          onClick: _cache[4] || (_cache[4] = (...args) => unref(onTriggerClick) && unref(onTriggerClick)(...args))
        }, [
          !unref(isSearchEnabled) ? (openBlock(), createElementBlock("div", {
            key: 0,
            class: "select-input__desc",
            title: unref(selectedString)
          }, toDisplayString(unref(selectedString)), 9, _hoisted_2)) : withDirectives((openBlock(), createElementBlock("input", {
            key: 1,
            "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => searchValue.value = $event),
            disabled: __props.disabled,
            class: normalizeClass(["select-input__search", unref(fontClass)]),
            type: "text",
            placeholder: __props.searchPlaceholder,
            onInput: _cache[1] || (_cache[1] = (...args) => unref(openContent) && unref(openContent)(...args))
          }, null, 42, _hoisted_3)), [
            [vModelText, searchValue.value]
          ]),
          __props.clearable && unref(hasSelected) && !__props.disabled ? (openBlock(), createElementBlock("button", {
            key: 2,
            type: "button",
            class: "select-input__icon",
            "aria-label": "Сбросить",
            onClick: _cache[2] || (_cache[2] = withModifiers((...args) => unref(clear) && unref(clear)(...args), ["stop"]))
          }, [
            createVNode(IconBase, {
              name: "control/close",
              width: 24,
              height: 24,
              iconColor: __props.disabled ? "#0208113D" : "#020811"
            }, null, 8, ["iconColor"])
          ])) : (openBlock(), createElementBlock("span", {
            key: 3,
            class: "select-input__icon",
            onClick: _cache[3] || (_cache[3] = withModifiers((...args) => unref(toggleOpen) && unref(toggleOpen)(...args), ["stop"]))
          }, [
            renderSlot(_ctx.$slots, "icon_after", {}, () => [
              createVNode(IconBase, {
                name: "arrows/sort",
                width: 24,
                height: 24,
                iconColor: __props.disabled ? "#0208113D" : "#020811"
              }, null, 8, ["iconColor"])
            ], true)
          ]))
        ], 512),
        (openBlock(), createBlock(Teleport, { to: "body" }, [
          createVNode(Transition, { name: "ui-select-content" }, {
            default: withCtx(() => [
              !__props.disabled && unref(isOpen) ? (openBlock(), createElementBlock("div", {
                key: 0,
                ref_key: "contentRef",
                ref: contentRef,
                class: normalizeClass(["select-content", { "select-content--empty": unref(hideDropdown) }])
              }, [
                createVNode(UiSelectDropdownBody, {
                  loading: __props.loading,
                  remote: __props.remote,
                  searchValue: searchValue.value,
                  modelValue: modelValue.value,
                  valueKey: __props.valueKey,
                  options: __props.options,
                  withCheckbox: __props.withCheckbox,
                  type: __props.type,
                  labelKey: __props.labelKey,
                  "onUpdate:modelValue": onDesktopCheck
                }, null, 8, ["loading", "remote", "searchValue", "modelValue", "valueKey", "options", "withCheckbox", "type", "labelKey"])
              ], 2)) : createCommentVNode("", true)
            ]),
            _: 1
          })
        ]))
      ], 10, _hoisted_1);
    };
  }
};
const UiSelectDesktop = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-b3a24617"]]);
export {
  UiSelectDesktop as default
};
