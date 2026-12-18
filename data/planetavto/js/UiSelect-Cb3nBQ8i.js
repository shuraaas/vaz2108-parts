const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./UiSelectDesktop-BK76HPiK.js","./entry-BT7JN4QJ.js","./entry.DbKq0CpN.css","./useSelectShell-C7Zagwrv.js","./UiLoader-DCAXISIo.js","./UiLoader.DMIGI05Y.css","./UiCheckbox-CGMP2rED.js","./UiCheckbox.CtxUiuMi.css","./useSelectShell.DeCDau-q.css","./floating-ui.dom-DoS0p4kZ.js","./UiSelectDesktop.3sqffhhK.css","./UiSelectMobile-6VRTSh2e.js","./UiSelectMobile.DLHUg74N.css"])))=>i.map(i=>d[i]);
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "d048a8c4-5da0-4fc8-9977-7adbd8799883", e._sentryDebugIdIdentifier = "sentry-dbid-d048a8c4-5da0-4fc8-9977-7adbd8799883");
  } catch (e2) {
  }
})();
import { bx as useModel, b1 as openBlock, be as createBlock, cI as createSlots, bm as renderList, bn as withCtx, bw as renderSlot, cZ as normalizeProps, c_ as guardReactiveProps, cC as mergeProps, bR as resolveDynamicComponent, b0 as unref, cV as mergeModels, bd as computed, cX as useDevice, bt as defineAsyncComponent, bu as __vitePreload } from "./entry-BT7JN4QJ.js";
const _sfc_main = {
  __name: "UiSelect",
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
    const UiSelectDesktop = defineAsyncComponent(() => __vitePreload(() => import("./UiSelectDesktop-BK76HPiK.js"), true ? __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10]) : void 0, import.meta.url));
    const UiSelectMobile = defineAsyncComponent(() => __vitePreload(() => import("./UiSelectMobile-6VRTSh2e.js"), true ? __vite__mapDeps([11,1,2,3,4,5,6,7,8,12]) : void 0, import.meta.url));
    const props = __props;
    const modelValue = useModel(__props, "modelValue");
    const searchValue = useModel(__props, "searchValue");
    const componentByDevice = computed(() => useDevice().isMobile ? UiSelectMobile : UiSelectDesktop);
    return (_ctx, _cache) => {
      return openBlock(), createBlock(resolveDynamicComponent(unref(componentByDevice)), mergeProps(props, {
        modelValue: modelValue.value,
        "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => modelValue.value = $event),
        searchValue: searchValue.value,
        "onUpdate:searchValue": _cache[1] || (_cache[1] = ($event) => searchValue.value = $event)
      }), createSlots({ _: 2 }, [
        renderList(_ctx.$slots, (_, name) => {
          return {
            name,
            fn: withCtx((slotData) => [
              renderSlot(_ctx.$slots, name, normalizeProps(guardReactiveProps(slotData || {})))
            ])
          };
        })
      ]), 1040, ["modelValue", "searchValue"]);
    };
  }
};
export {
  _sfc_main as _
};
