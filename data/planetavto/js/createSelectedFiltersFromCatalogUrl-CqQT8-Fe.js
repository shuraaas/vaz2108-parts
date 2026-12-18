const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./ViewFiltersDesktop-DqaC599N.js","./entry-BT7JN4QJ.js","./entry.DbKq0CpN.css","./LinkWithDomain-DDmhNreD.js","./nuxt-link-CYdWmpzJ.js","./LinkWithDomain.DGwWsEjL.css","./UiTabs-CPZOiXXS.js","./UiTabs.Dif0Jhu-.css","./UiCheckbox-CGMP2rED.js","./UiCheckbox.CtxUiuMi.css","./UiRadio-DDPflw39.js","./UiRadio.DtPMuofw.css","./UiInput-D-RqOvKX.js","./UiInput.NypeY7Lr.css","./UiSwitch-CVjeoeSY.js","./UiSwitch.DeS6MvWm.css","./UiSelect-Cb3nBQ8i.js","./getAvailableStores-DiifdrrV.js","./index-B49CWErJ.js","./ViewFiltersDesktop.DnVAv5JP.css","./SorterDesktop-BH32samC.js","./components-BSfyN-kK.js","./SorterOptions-STtUdsct.js","./SorterOptions.BrurbBeI.css","./floating-ui.dom-DoS0p4kZ.js","./SorterDesktop.uYBnayVi.css","./SorterMobile-DL-ao9Iq.js","./SorterMobile.CThds56z.css"])))=>i.map(i=>d[i]);
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "671eeedf-e47e-465e-83a6-b09433609aea", e._sentryDebugIdIdentifier = "sentry-dbid-671eeedf-e47e-465e-83a6-b09433609aea");
  } catch (e2) {
  }
})();
import { cS as useCssVar, ch as useEventListener, cT as useResizeObserver, bI as watch, cU as toValue, bi as onMounted, bT as shallowRef, b5 as defineComponent, bZ as useTemplateRef, b1 as openBlock, b2 as createElementBlock, bl as Fragment, b3 as createBaseVNode, bL as normalizeStyle, b0 as unref, bB as normalizeClass, bw as renderSlot, a_ as _export_sfc, bb as toDisplayString, b9 as createVNode, ba as IconBase, bx as useModel, bC as isRef, bn as withCtx, b4 as createCommentVNode, bm as renderList, be as createBlock, cV as mergeModels, bp as ref, bd as computed, bW as withModifiers, cW as Z_INDEX, br as useLocationStore, bG as useStoreListStore, bo as createTextVNode, bE as UiButton, ci as __nuxt_component_0$1, bY as toRef, cX as useDevice, cY as useDebounceFn, cI as createSlots, cZ as normalizeProps, c_ as guardReactiveProps, bt as defineAsyncComponent, bu as __vitePreload, bD as resolveComponent, aZ as publicAssetsURL, bR as resolveDynamicComponent, cu as ymGoal, bM as withDirectives, bN as vShow } from "./entry-BT7JN4QJ.js";
import { _ as _sfc_main$f } from "./LinkWithDomain-DDmhNreD.js";
import { U as UiTabs } from "./UiTabs-CPZOiXXS.js";
import { _ as _sfc_main$d } from "./UiCheckbox-CGMP2rED.js";
import { U as UiRadio } from "./UiRadio-DDPflw39.js";
import { _ as __nuxt_component_0 } from "./UiInput-D-RqOvKX.js";
import { U as UiSwitch } from "./UiSwitch-CVjeoeSY.js";
import { _ as _sfc_main$e } from "./UiSelect-Cb3nBQ8i.js";
import { g as getAvailableStores } from "./getAvailableStores-DiifdrrV.js";
import { F as FILTER_IDS, T as TIRE_SIZE_FILTERS, a as TIRE_SIZE_FILTER_IDS } from "./index-B49CWErJ.js";
const EPSILON = 0.5;
function useViewStickySidebar(target, spacer, { enabled = true, gapTop = 20, gapBottom = 20 } = {}) {
  const style = shallowRef({});
  const spacerStyle = shallowRef({});
  const headerHeight = useCssVar("--header-height", document.documentElement, {
    observe: true
  });
  let mode = "top";
  let offset = 0;
  let lastScrollY = window.scrollY;
  const getTopLimit = () => (Number.parseFloat(headerHeight.value || "") || 0) + gapTop;
  const render = () => {
    const targetEl = target.value;
    if (!targetEl) return;
    const topLimit = getTopLimit();
    const viewport = window.innerHeight;
    const height = targetEl.offsetHeight;
    spacerStyle.value = offset ? { height: `${offset}px` } : {};
    if (mode === "down") {
      style.value = { top: `${viewport - height - gapBottom}px` };
    } else if (mode === "up") {
      style.value = { top: "auto", bottom: `${viewport - height - topLimit}px` };
    } else {
      style.value = { top: `${topLimit}px` };
    }
  };
  const freezeAtCurrentPosition = () => {
    const targetEl = target.value;
    const spacerEl = spacer.value;
    const container = targetEl?.parentElement;
    if (!targetEl || !spacerEl || !container) return;
    const spacerTop = spacerEl.getBoundingClientRect().top;
    const targetTop = targetEl.getBoundingClientRect().top;
    const maxOffset = container.getBoundingClientRect().bottom - spacerTop - targetEl.offsetHeight;
    offset = Math.max(0, Math.min(maxOffset, targetTop - spacerTop));
  };
  const update = () => {
    const targetEl = target.value;
    const scrollY = window.scrollY;
    const delta = scrollY - lastScrollY;
    lastScrollY = scrollY;
    if (!toValue(enabled) || !targetEl) {
      mode = "top";
      offset = 0;
      style.value = {};
      spacerStyle.value = {};
      return;
    }
    const topLimit = getTopLimit();
    const fitsViewport = targetEl.offsetHeight + topLimit + gapBottom <= window.innerHeight;
    if (fitsViewport) {
      mode = "top";
      offset = 0;
    } else if (delta > 0 && mode !== "down") {
      freezeAtCurrentPosition();
      mode = "down";
    } else if (delta < 0 && mode === "down") {
      freezeAtCurrentPosition();
      mode = "up";
    } else if (mode === "up" && targetEl.getBoundingClientRect().top >= topLimit - EPSILON) {
      mode = "top";
      offset = 0;
    }
    render();
  };
  useEventListener(window, "scroll", update, { passive: true });
  useEventListener(window, "resize", render, { passive: true });
  useResizeObserver(target, render);
  watch([headerHeight, () => toValue(enabled)], update);
  onMounted(update);
  return { style, spacerStyle };
}
const _sfc_main$c = /* @__PURE__ */ defineComponent({
  __name: "ViewStickySidebar",
  props: {
    enabled: { type: Boolean, default: true }
  },
  setup(__props) {
    const props = __props;
    const stickyRef = useTemplateRef("stickyRef");
    const spacerRef = useTemplateRef("spacerRef");
    const { style, spacerStyle } = useViewStickySidebar(stickyRef, spacerRef, {
      enabled: () => props.enabled
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock(Fragment, null, [
        createBaseVNode("div", {
          ref_key: "spacerRef",
          ref: spacerRef,
          style: normalizeStyle(unref(spacerStyle))
        }, null, 4),
        createBaseVNode("div", {
          ref_key: "stickyRef",
          ref: stickyRef,
          class: normalizeClass(["sticky-sidebar", { "sticky-sidebar--enabled": __props.enabled }]),
          style: normalizeStyle(unref(style))
        }, [
          renderSlot(_ctx.$slots, "default", {}, void 0, true)
        ], 6)
      ], 64);
    };
  }
});
const ViewStickySidebar = /* @__PURE__ */ _export_sfc(_sfc_main$c, [["__scopeId", "data-v-c1451f25"]]);
const _hoisted_1$9 = { class: "acceptance-chip__label body-buttons-primary-sm" };
const _hoisted_2$7 = ["title"];
const _hoisted_3$4 = { class: "acceptance-chip__close" };
const _sfc_main$b = /* @__PURE__ */ defineComponent({
  __name: "AcceptanceChip",
  props: {
    label: {
      type: String,
      default: "Применимо для:"
    },
    modelValue: {
      type: String,
      default: ""
    }
  },
  emits: ["update:modelValue"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const handleClose = () => {
      emit("update:modelValue", "");
    };
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        class: "acceptance-chip",
        onClick: handleClose
      }, [
        createBaseVNode("span", _hoisted_1$9, toDisplayString(props.label), 1),
        createBaseVNode("span", {
          class: "acceptance-chip__value title-h3-cardname-primary",
          title: props.modelValue
        }, toDisplayString(props.modelValue), 9, _hoisted_2$7),
        createBaseVNode("button", _hoisted_3$4, [
          createVNode(IconBase, { name: "control/close" })
        ])
      ]);
    };
  }
});
const AcceptanceChip = /* @__PURE__ */ Object.assign(_export_sfc(_sfc_main$b, [["__scopeId", "data-v-b913cebb"]]), { __name: "AppAcceptanceChip" });
const SEARCH_LIST_COLLAPSED_COUNT = 4;
const SEARCH_LIST_MIN_VALUES = 10;
const FILTER_CHANGE_DEBOUNCE_MS = 600;
function compareByName(left, right) {
  if (left.name > right.name) return 1;
  if (left.name < right.name) return -1;
  return 0;
}
function compareByPopularity(left, right) {
  if (left.popularity < right.popularity) return 1;
  if (left.popularity > right.popularity) return -1;
  return 0;
}
function groupOrder(valueId, selected, isDisabled) {
  if (selected.has(valueId)) return 0;
  if (isDisabled(valueId)) return 2;
  return 1;
}
function sortFilterValues(values, {
  selectedIds = [],
  isDisabled = () => false,
  byName = false
} = {}) {
  const selected = new Set(selectedIds);
  return [...values].sort((left, right) => {
    const groupDelta = groupOrder(left.id, selected, isDisabled) - groupOrder(right.id, selected, isDisabled);
    if (groupDelta !== 0) return groupDelta;
    return byName ? compareByName(left, right) : compareByPopularity(left, right);
  });
}
const _hoisted_1$8 = { class: "view-filter-searched-list" };
const _hoisted_2$6 = { class: "view-filter-searched-list__title title-h3-tab-head" };
const _hoisted_3$3 = { class: "view-filter-searched-list__search" };
const _hoisted_4$3 = {
  key: 0,
  class: "view-filter-searched-list__empty title-h3-cardname-secondary"
};
const _hoisted_5$2 = ["href"];
const _sfc_main$a = /* @__PURE__ */ defineComponent({
  __name: "ViewFilterSearchedList",
  props: /* @__PURE__ */ mergeModels({
    title: {},
    values: {},
    searchPlaceholder: { default: void 0 },
    collapsedCount: { default: SEARCH_LIST_COLLAPSED_COUNT },
    disabledValueIds: { default: () => [] },
    getValuePresentation: { type: Function, default: void 0 },
    isValueDisabled: { type: Function, default: void 0 }
  }, {
    "modelValue": { required: true },
    "modelModifiers": {}
  }),
  emits: ["update:modelValue"],
  setup(__props) {
    const props = __props;
    const selectedIds = useModel(__props, "modelValue");
    const searchQuery = ref("");
    const isExpanded = ref(false);
    const inputPlaceholder = computed(
      () => props.searchPlaceholder ?? `Найти`
    );
    const sortedValues = computed(
      () => sortFilterValues(props.values, {
        selectedIds: selectedIds.value,
        isDisabled: (valueId) => props.isValueDisabled?.(valueId) ?? valuePresentation(valueId).disabled,
        byName: isExpanded.value
      })
    );
    const searchQueryNormalized = computed(() => searchQuery.value.trim().toLowerCase());
    const shownValueIds = computed(() => {
      const list = sortedValues.value;
      const query = searchQueryNormalized.value;
      if (query) {
        return new Set(
          list.filter((value) => value.name.toLowerCase().includes(query)).map((value) => value.id)
        );
      }
      if (isExpanded.value || list.length <= props.collapsedCount) {
        return new Set(list.map((value) => value.id));
      }
      return new Set(list.slice(0, props.collapsedCount).map((value) => value.id));
    });
    const interactiveValues = computed(
      () => sortedValues.value.filter((value) => shownValueIds.value.has(value.id))
    );
    const seoOnlyValues = computed(() => {
      if (isExpanded.value || sortedValues.value.length <= props.collapsedCount) {
        return [];
      }
      return sortedValues.value.filter((value) => {
        if (shownValueIds.value.has(value.id)) return false;
        return Boolean(valuePresentation(value.id).href);
      });
    });
    const showExpandButton = computed(
      () => !searchQueryNormalized.value && props.values.length > props.collapsedCount
    );
    const isValuesScrollable = computed(
      () => isExpanded.value || Boolean(searchQueryNormalized.value)
    );
    const isEmptySearchResult = computed(
      () => Boolean(searchQueryNormalized.value) && interactiveValues.value.length === 0
    );
    function valuePresentation(valueId) {
      return props.getValuePresentation?.(valueId) ?? {
        disabled: props.disabledValueIds.includes(valueId),
        unavailable: props.disabledValueIds.includes(valueId)
      };
    }
    function rowDisabled(valueId) {
      return props.isValueDisabled?.(valueId) ?? valuePresentation(valueId).disabled;
    }
    function isValueChecked(valueId) {
      return selectedIds.value.includes(valueId);
    }
    function onCheckboxUpdate(valueId, checked) {
      const ids = [...selectedIds.value];
      if (checked) {
        if (!ids.includes(valueId)) {
          ids.push(valueId);
        }
      } else {
        const index = ids.indexOf(valueId);
        if (index !== -1) {
          ids.splice(index, 1);
        }
      }
      selectedIds.value = ids;
    }
    function toggleExpanded() {
      isExpanded.value = !isExpanded.value;
    }
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$8, [
        createBaseVNode("div", _hoisted_2$6, toDisplayString(props.title), 1),
        createBaseVNode("div", _hoisted_3$3, [
          createVNode(__nuxt_component_0, {
            modelValue: unref(searchQuery),
            "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => isRef(searchQuery) ? searchQuery.value = $event : null),
            variant: "outline",
            size: "lg",
            placeholder: unref(inputPlaceholder)
          }, {
            iconBefore: withCtx(() => [
              createVNode(IconBase, {
                class: "view-filter-searched-list__search-icon",
                name: "search/new-alt",
                width: 20,
                height: 20
              })
            ]),
            _: 1
          }, 8, ["modelValue", "placeholder"])
        ]),
        unref(isEmptySearchResult) ? (openBlock(), createElementBlock("p", _hoisted_4$3, " Ничего не найдено ")) : createCommentVNode("", true),
        createBaseVNode("div", {
          class: normalizeClass(["view-filter-searched-list__values", { "view-filter-searched-list__values--scrollable": unref(isValuesScrollable) }])
        }, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(unref(interactiveValues), (value) => {
            return openBlock(), createBlock(_sfc_main$d, {
              key: value.id,
              class: normalizeClass(["view-filter-searched-list__value", {
                "view-filter-searched-list__value--unavailable": isValueChecked(value.id) && valuePresentation(value.id).unavailable
              }]),
              modelValue: isValueChecked(value.id),
              checkbox: { id: value.id, label: value.name },
              disabled: rowDisabled(value.id),
              href: valuePresentation(value.id).href,
              size: "lg",
              "onUpdate:modelValue": ($event) => onCheckboxUpdate(value.id, $event)
            }, null, 8, ["class", "modelValue", "checkbox", "disabled", "href", "onUpdate:modelValue"]);
          }), 128)),
          (openBlock(true), createElementBlock(Fragment, null, renderList(unref(seoOnlyValues), (value) => {
            return openBlock(), createElementBlock("a", {
              key: `seo-${value.id}`,
              class: "view-filter-searched-list__seo-link",
              href: valuePresentation(value.id).href
            }, toDisplayString(value.name), 9, _hoisted_5$2);
          }), 128))
        ], 2),
        unref(showExpandButton) ? (openBlock(), createElementBlock("button", {
          key: 1,
          type: "button",
          class: normalizeClass(["view-filter-searched-list__show-more title-h3-cardname-primary", { "view-filter-searched-list__show-more--expanded": unref(isExpanded) }]),
          onClick: toggleExpanded
        }, [
          createBaseVNode("span", null, toDisplayString(unref(isExpanded) ? "Скрыть" : "Посмотреть все"), 1),
          !unref(isExpanded) ? (openBlock(), createBlock(IconBase, {
            key: 0,
            name: "arrows/angle-down"
          })) : (openBlock(), createBlock(IconBase, {
            key: 1,
            name: "arrows/angle-up"
          }))
        ], 2)) : createCommentVNode("", true)
      ]);
    };
  }
});
const ViewFilterSearchedList = /* @__PURE__ */ _export_sfc(_sfc_main$a, [["__scopeId", "data-v-3aac213c"]]);
const _hoisted_1$7 = { class: "range-picker" };
const _hoisted_2$5 = { class: "range-picker__card" };
const _hoisted_3$2 = { class: "range-picker__card-head" };
const _hoisted_4$2 = { class: "range-picker__card-label title-h3-cardname-primary" };
const _hoisted_5$1 = { class: "range-picker__card-values" };
const _hoisted_6$1 = { class: "range-picker__card-values-from title-h3-cardname-primary" };
const _hoisted_7 = ["value"];
const _hoisted_8 = { class: "range-picker__card-values-to title-h3-cardname-primary" };
const _hoisted_9 = ["value"];
const _hoisted_10 = ["aria-valuemin", "aria-valuemax", "aria-valuenow"];
const _hoisted_11 = ["aria-valuemin", "aria-valuemax", "aria-valuenow"];
const _sfc_main$9 = /* @__PURE__ */ defineComponent({
  __name: "RangePicker",
  props: {
    from: {},
    to: {},
    min: {},
    max: {},
    step: {},
    label: {}
  },
  emits: ["update:from", "update:to", "change"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const trackRef = ref(null);
    const dragging = ref(null);
    const draftFrom = shallowRef(props.from);
    const draftTo = shallowRef(props.to);
    const fromInput = shallowRef(String(props.from));
    const toInput = shallowRef(String(props.to));
    const editingFrom = shallowRef(false);
    const editingTo = shallowRef(false);
    let fromAtFocus = props.from;
    let toAtFocus = props.to;
    let dragStart = null;
    let pointerCaptureEl = null;
    let pointerCaptureId = -1;
    const snap = (value) => {
      const { min, max, step } = props;
      const snapped = Math.round((value - min) / step) * step + min;
      return Math.min(max, Math.max(min, snapped));
    };
    const valueToPercent = (value) => {
      const { min, max } = props;
      if (max <= min) {
        return 0;
      }
      return (value - min) / (max - min) * 100;
    };
    const fromPercent = computed(() => valueToPercent(draftFrom.value));
    const toPercent = computed(() => valueToPercent(draftTo.value));
    const rangeStyle = computed(() => {
      const left = Math.min(fromPercent.value, toPercent.value);
      const width = Math.abs(toPercent.value - fromPercent.value);
      return {
        left: `${left}%`,
        width: `${width}%`
      };
    });
    const fromHandleStyle = computed(() => ({
      left: `${fromPercent.value}%`,
      zIndex: draftFrom.value === draftTo.value && draftFrom.value === props.max ? Z_INDEX.elevated : Z_INDEX.base
    }));
    const toHandleStyle = computed(() => ({
      left: `${toPercent.value}%`,
      zIndex: draftFrom.value === draftTo.value && draftTo.value === props.min ? Z_INDEX.elevated : Z_INDEX.base
    }));
    const pickHandleWhenCollapsedOnEdge = () => {
      if (draftFrom.value !== draftTo.value) {
        return null;
      }
      if (draftFrom.value === props.max) {
        return "from";
      }
      if (draftFrom.value === props.min) {
        return "to";
      }
      return null;
    };
    const pickHandleForTrackClick = (clickVal) => {
      const edge = pickHandleWhenCollapsedOnEdge();
      if (edge) {
        return edge;
      }
      const distFrom = Math.abs(clickVal - draftFrom.value);
      const distTo = Math.abs(clickVal - draftTo.value);
      return distFrom <= distTo ? "from" : "to";
    };
    const clientXToValue = (clientX) => {
      const el = trackRef.value;
      if (!el) {
        return props.min;
      }
      const rect = el.getBoundingClientRect();
      const ratio = rect.width > 0 ? (clientX - rect.left) / rect.width : 0;
      const clamped = Math.min(1, Math.max(0, ratio));
      return snap(props.min + clamped * (props.max - props.min));
    };
    const setFrom = (next) => {
      const v = snap(next);
      const capped = Math.min(v, draftTo.value);
      if (capped !== draftFrom.value) {
        draftFrom.value = capped;
        emit("update:from", capped);
      }
    };
    const setTo = (next) => {
      const v = snap(next);
      const capped = Math.max(v, draftFrom.value);
      if (capped !== draftTo.value) {
        draftTo.value = capped;
        emit("update:to", capped);
      }
    };
    const commitDraft = () => {
      emit("change", {
        from: draftFrom.value,
        to: draftTo.value
      });
    };
    const onPointerMove = (e) => {
      if (!dragging.value) {
        return;
      }
      const raw = clientXToValue(e.clientX);
      if (dragging.value === "from") {
        setFrom(raw);
      } else {
        setTo(raw);
      }
    };
    const stopDrag = (e) => {
      if (!dragging.value) {
        return;
      }
      if (pointerCaptureEl && pointerCaptureId === e.pointerId) {
        try {
          pointerCaptureEl.releasePointerCapture(e.pointerId);
        } catch {
        }
      }
      const hasChanged = Boolean(
        dragStart && (dragStart.from !== draftFrom.value || dragStart.to !== draftTo.value)
      );
      pointerCaptureEl = null;
      pointerCaptureId = -1;
      dragging.value = null;
      dragStart = null;
      if (hasChanged) {
        commitDraft();
      }
    };
    const startDrag = (which, e) => {
      e.preventDefault();
      dragStart = {
        from: draftFrom.value,
        to: draftTo.value
      };
      dragging.value = which;
      const el = e.currentTarget;
      pointerCaptureEl = el;
      pointerCaptureId = e.pointerId;
      el.setPointerCapture(e.pointerId);
    };
    const onTrackPointerDown = (e) => {
      if (e.button !== 0 || !e.currentTarget?.contains(e.target)) {
        return;
      }
      const target = e.target;
      if (target.closest(".range-picker__handle")) {
        return;
      }
      const clickVal = clientXToValue(e.clientX);
      const which = pickHandleForTrackClick(clickVal);
      startDrag(which, e);
      if (which === "from") {
        setFrom(clickVal);
      } else {
        setTo(clickVal);
      }
    };
    const clampFrom = (val) => {
      const { max, min } = props;
      return Math.min(Math.max(val, min), Math.min(max, draftTo.value));
    };
    const clampTo = (val) => {
      const { max, min } = props;
      return Math.max(Math.min(val, max), Math.max(min, draftFrom.value));
    };
    const updateFrom = (event) => {
      const target = event.target;
      const digits = target.value.replaceAll(/\D/g, "");
      fromInput.value = digits;
      if (digits === "") {
        return;
      }
      let val = Number(digits);
      const { max, min } = props;
      if (val > max) {
        val = max;
        fromInput.value = String(val);
      } else if (val > draftTo.value) {
        val = draftTo.value;
        fromInput.value = String(val);
      }
      if (val < min) {
        return;
      }
      draftFrom.value = val;
      emit("update:from", val);
    };
    const updateTo = (event) => {
      const target = event.target;
      const digits = target.value.replaceAll(/\D/g, "");
      toInput.value = digits;
      if (digits === "") {
        return;
      }
      let val = Number(digits);
      const { max, min } = props;
      if (val > max) {
        val = max;
        toInput.value = String(val);
      }
      if (val < draftFrom.value || val < min) {
        return;
      }
      draftTo.value = val;
      emit("update:to", val);
    };
    const startEditFrom = () => {
      editingFrom.value = true;
      fromAtFocus = draftFrom.value;
    };
    const startEditTo = () => {
      editingTo.value = true;
      toAtFocus = draftTo.value;
    };
    const commitFromInput = () => {
      editingFrom.value = false;
      if (fromInput.value === "") {
        fromInput.value = String(fromAtFocus);
        if (draftFrom.value !== fromAtFocus) {
          draftFrom.value = fromAtFocus;
          emit("update:from", fromAtFocus);
        }
        return;
      }
      const next = clampFrom(Number(fromInput.value));
      fromInput.value = String(next);
      if (next !== draftFrom.value) {
        draftFrom.value = next;
        emit("update:from", next);
      }
      if (draftFrom.value !== fromAtFocus) {
        commitDraft();
      }
    };
    const commitToInput = () => {
      editingTo.value = false;
      if (toInput.value === "") {
        toInput.value = String(toAtFocus);
        if (draftTo.value !== toAtFocus) {
          draftTo.value = toAtFocus;
          emit("update:to", toAtFocus);
        }
        return;
      }
      const next = clampTo(Number(toInput.value));
      toInput.value = String(next);
      if (next !== draftTo.value) {
        draftTo.value = next;
        emit("update:to", next);
      }
      if (draftTo.value !== toAtFocus) {
        commitDraft();
      }
    };
    watch(
      () => props.from,
      (from) => {
        if (!dragging.value) {
          draftFrom.value = from;
        }
        if (!editingFrom.value) {
          fromInput.value = String(from);
        }
      }
    );
    watch(
      () => props.to,
      (to) => {
        if (!dragging.value) {
          draftTo.value = to;
        }
        if (!editingTo.value) {
          toInput.value = String(to);
        }
      }
    );
    watch(draftFrom, (from) => {
      if (!editingFrom.value) {
        fromInput.value = String(from);
      }
    });
    watch(draftTo, (to) => {
      if (!editingTo.value) {
        toInput.value = String(to);
      }
    });
    watch(
      () => props.max,
      (nextMax) => {
        if (props.to !== nextMax) {
          draftTo.value = nextMax;
          emit("update:to", nextMax);
        }
      }
    );
    watch(
      () => props.min,
      (nextMin) => {
        if (props.from !== nextMin) {
          draftFrom.value = nextMin;
          emit("update:from", nextMin);
        }
      }
    );
    if (typeof window !== "undefined") {
      useEventListener(window, "pointermove", (e) => {
        if (!dragging.value) {
          return;
        }
        onPointerMove(e);
      });
      useEventListener(window, "pointerup", stopDrag);
      useEventListener(window, "pointercancel", stopDrag);
    }
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$7, [
        createBaseVNode("div", _hoisted_2$5, [
          createBaseVNode("div", _hoisted_3$2, [
            createBaseVNode("div", _hoisted_4$2, toDisplayString(__props.label), 1),
            createBaseVNode("div", _hoisted_5$1, [
              createBaseVNode("div", _hoisted_6$1, [
                createBaseVNode("input", {
                  class: "range-picker__input title-h3-cardname-primary",
                  type: "text",
                  inputmode: "numeric",
                  maxlength: "7",
                  value: unref(fromInput),
                  onFocus: startEditFrom,
                  onInput: _cache[0] || (_cache[0] = ($event) => updateFrom($event)),
                  onBlur: commitFromInput
                }, null, 40, _hoisted_7)
              ]),
              createBaseVNode("div", _hoisted_8, [
                createBaseVNode("input", {
                  class: "range-picker__input range-picker__input--right title-h3-cardname-primary",
                  type: "text",
                  inputmode: "numeric",
                  maxlength: "7",
                  value: unref(toInput),
                  onFocus: startEditTo,
                  onInput: _cache[1] || (_cache[1] = ($event) => updateTo($event)),
                  onBlur: commitToInput
                }, null, 40, _hoisted_9)
              ])
            ])
          ]),
          createBaseVNode("div", {
            ref_key: "trackRef",
            ref: trackRef,
            class: "range-picker__track",
            onPointerdown: onTrackPointerDown
          }, [
            _cache[4] || (_cache[4] = createBaseVNode("div", { class: "range-picker__rail" }, null, -1)),
            createBaseVNode("div", {
              class: "range-picker__range",
              style: normalizeStyle(unref(rangeStyle))
            }, null, 4),
            createBaseVNode("button", {
              type: "button",
              class: normalizeClass(["range-picker__handle range-picker__handle--from", { "range-picker__handle--active": unref(dragging) === "from" }]),
              style: normalizeStyle(unref(fromHandleStyle)),
              "aria-label": "Минимум диапазона",
              "aria-valuemin": __props.min,
              "aria-valuemax": unref(draftTo),
              "aria-valuenow": unref(draftFrom),
              role: "slider",
              onPointerdown: _cache[2] || (_cache[2] = withModifiers(($event) => startDrag("from", $event), ["stop"]))
            }, null, 46, _hoisted_10),
            createBaseVNode("button", {
              type: "button",
              class: normalizeClass(["range-picker__handle range-picker__handle--to", { "range-picker__handle--active": unref(dragging) === "to" }]),
              style: normalizeStyle(unref(toHandleStyle)),
              "aria-label": "Максимум диапазона",
              "aria-valuemin": unref(draftFrom),
              "aria-valuemax": __props.max,
              "aria-valuenow": unref(draftTo),
              role: "slider",
              onPointerdown: _cache[3] || (_cache[3] = withModifiers(($event) => startDrag("to", $event), ["stop"]))
            }, null, 46, _hoisted_11)
          ], 544)
        ])
      ]);
    };
  }
});
const AppRangePicker = /* @__PURE__ */ Object.assign(_export_sfc(_sfc_main$9, [["__scopeId", "data-v-7b5e31a9"]]), { __name: "AppRangePicker" });
function isRangeFilter(filter) {
  return filter.type === "range";
}
function isSelectedRange(value) {
  return typeof value === "object" && !Array.isArray(value);
}
function isSelectedValueIds(value) {
  return Array.isArray(value);
}
function asValueIds(value) {
  return isSelectedValueIds(value) ? value : [];
}
function asRange(value, fallback) {
  return isSelectedRange(value) ? value : fallback;
}
function asBoolean(value) {
  return typeof value === "boolean" ? value : false;
}
const _hoisted_1$6 = { class: "view-filter-item" };
const _hoisted_2$4 = {
  key: 0,
  class: "view-filter-item__title title-h3-tab-head"
};
const _hoisted_3$1 = {
  key: 2,
  class: "view-filter-item__single-switch"
};
const _hoisted_4$1 = {
  key: 3,
  class: "view-filter-item__values view-filter-item__values--switch"
};
const _hoisted_5 = {
  key: 5,
  class: "view-filter-item__values view-filter-item__values--radio"
};
const _hoisted_6 = {
  key: 6,
  class: "view-filter-item__values view-filter-item__values--checkbox"
};
const _sfc_main$8 = /* @__PURE__ */ defineComponent({
  __name: "ViewFilterItem",
  props: {
    filterItem: {},
    selectedFilterValue: { type: [Array, Object, Boolean] },
    getValuePresentation: { type: Function, default: void 0 },
    hideTitle: { type: Boolean, default: false }
  },
  emits: ["update:selectedFilterValue"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const isSingleSwitch = computed(
      () => props.filterItem.type === "toggle" && props.filterItem.values.length === 0
    );
    const showTitle = computed(
      () => !props.hideTitle && !isSingleSwitch.value
    );
    const isCheckboxList = computed(() => props.filterItem.type === "checkbox");
    const isRadioList = computed(() => props.filterItem.type === "radio");
    const selectedIds = computed(() => asValueIds(props.selectedFilterValue));
    const selectedRadioId = computed(() => selectedIds.value[0] ?? 0);
    const filterValues2 = computed(
      () => isRangeFilter(props.filterItem) ? [] : props.filterItem.values
    );
    const useSearchedList = computed(
      () => isCheckboxList.value && filterValues2.value.length > SEARCH_LIST_MIN_VALUES
    );
    const disabledByValueId = computed(() => {
      const map = /* @__PURE__ */ new Map();
      for (const value of filterValues2.value) {
        map.set(
          value.id,
          Boolean(
            props.getValuePresentation?.(props.filterItem.id, value.id, {
              includeHref: false
            })?.disabled
          )
        );
      }
      return map;
    });
    const presentationCache = /* @__PURE__ */ new Map();
    watch([disabledByValueId, () => props.getValuePresentation], () => {
      presentationCache.clear();
    });
    const sortedValues = computed(
      () => sortFilterValues(filterValues2.value, {
        selectedIds: selectedIds.value,
        isDisabled: (valueId) => Boolean(disabledByValueId.value.get(valueId))
      })
    );
    const selectedRange = computed(() => {
      if (!isRangeFilter(props.filterItem)) {
        return { from: 0, to: 0 };
      }
      return asRange(props.selectedFilterValue, {
        from: props.filterItem.range.min,
        to: props.filterItem.range.max
      });
    });
    function update(value) {
      emit("update:selectedFilterValue", value);
    }
    function presentation(valueId) {
      const cached = presentationCache.get(valueId);
      if (cached) return cached;
      const next = props.getValuePresentation?.(props.filterItem.id, valueId, {
        includeHref: true
      }) ?? {
        disabled: false,
        unavailable: false
      };
      presentationCache.set(valueId, next);
      return next;
    }
    function toggleValueId(valueId, checked) {
      const ids = [...selectedIds.value];
      if (checked) {
        if (!ids.includes(valueId)) {
          ids.push(valueId);
        }
      } else {
        const index = ids.indexOf(valueId);
        if (index !== -1) {
          ids.splice(index, 1);
        }
      }
      update(ids);
    }
    function selectRadioValueId(valueId) {
      update([valueId]);
    }
    function onRangeChange(range) {
      if (!isRangeFilter(props.filterItem)) {
        return;
      }
      update(range);
    }
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$6, [
        unref(showTitle) && !unref(useSearchedList) ? (openBlock(), createElementBlock("div", _hoisted_2$4, toDisplayString(__props.filterItem.name), 1)) : createCommentVNode("", true),
        unref(isRangeFilter)(__props.filterItem) ? (openBlock(), createBlock(AppRangePicker, {
          key: 1,
          from: unref(selectedRange).from,
          to: unref(selectedRange).to,
          min: __props.filterItem.range.min,
          max: __props.filterItem.range.max,
          step: 1,
          label: __props.filterItem.range.label,
          onChange: onRangeChange
        }, null, 8, ["from", "to", "min", "max", "label"])) : unref(isSingleSwitch) ? (openBlock(), createElementBlock("div", _hoisted_3$1, [
          createVNode(UiSwitch, {
            modelValue: unref(asBoolean)(__props.selectedFilterValue),
            label: __props.filterItem.name,
            size: "lg",
            "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => update($event))
          }, null, 8, ["modelValue", "label"])
        ])) : __props.filterItem.type === "toggle" ? (openBlock(), createElementBlock("div", _hoisted_4$1, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(unref(sortedValues), (value) => {
            return openBlock(), createBlock(UiSwitch, {
              key: value.id,
              class: normalizeClass(["view-filter-item__value", {
                "view-filter-item__value--unavailable": unref(selectedIds).includes(value.id) && presentation(value.id).unavailable
              }]),
              modelValue: unref(selectedIds).includes(value.id),
              label: value.name,
              disabled: presentation(value.id).disabled,
              href: presentation(value.id).href,
              size: "lg",
              "onUpdate:modelValue": ($event) => toggleValueId(value.id, $event)
            }, null, 8, ["class", "modelValue", "label", "disabled", "href", "onUpdate:modelValue"]);
          }), 128))
        ])) : unref(useSearchedList) ? (openBlock(), createBlock(ViewFilterSearchedList, {
          key: 4,
          title: __props.filterItem.name,
          values: unref(filterValues2),
          modelValue: unref(selectedIds),
          getValuePresentation: presentation,
          isValueDisabled: (valueId) => Boolean(unref(disabledByValueId).get(valueId)),
          "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => update($event))
        }, null, 8, ["title", "values", "modelValue", "isValueDisabled"])) : unref(isRadioList) ? (openBlock(), createElementBlock("div", _hoisted_5, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(unref(sortedValues), (value) => {
            return openBlock(), createBlock(UiRadio, {
              key: value.id,
              class: normalizeClass(["view-filter-item__value", {
                "view-filter-item__value--unavailable": unref(selectedIds).includes(value.id) && presentation(value.id).unavailable
              }]),
              id: value.id,
              label: value.name,
              name: `filter-${__props.filterItem.id}`,
              modelValue: unref(selectedRadioId),
              disabled: presentation(value.id).disabled,
              href: presentation(value.id).href,
              size: "lg",
              "onUpdate:modelValue": selectRadioValueId
            }, null, 8, ["class", "id", "label", "name", "modelValue", "disabled", "href"]);
          }), 128))
        ])) : unref(isCheckboxList) ? (openBlock(), createElementBlock("div", _hoisted_6, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(unref(sortedValues), (value) => {
            return openBlock(), createBlock(_sfc_main$d, {
              key: value.id,
              class: normalizeClass(["view-filter-item__value", {
                "view-filter-item__value--unavailable": unref(selectedIds).includes(value.id) && presentation(value.id).unavailable
              }]),
              modelValue: unref(selectedIds).includes(value.id),
              checkbox: { id: value.id, label: value.name },
              disabled: presentation(value.id).disabled,
              href: presentation(value.id).href,
              size: "lg",
              "onUpdate:modelValue": ($event) => toggleValueId(value.id, $event)
            }, null, 8, ["class", "modelValue", "checkbox", "disabled", "href", "onUpdate:modelValue"]);
          }), 128))
        ])) : createCommentVNode("", true)
      ]);
    };
  }
});
const ViewFilterItem = /* @__PURE__ */ _export_sfc(_sfc_main$8, [["__scopeId", "data-v-0e4e8f1f"]]);
function useDepartmentStores() {
  const locationStore = useLocationStore();
  const storeListStore = useStoreListStore();
  const isCdek = computed(() => locationStore.isCdek);
  const cities = computed(() => {
    if (isCdek.value) return [];
    return getAvailableStores(
      {},
      storeListStore.storeList,
      locationStore.userLocation?.city_kladr_id
    ) ?? [];
  });
  const isVisible = computed(() => cities.value.length > 0);
  onMounted(() => {
    if (Object.keys(storeListStore.storeList ?? {}).length) return;
    void storeListStore.fetchStoreList(true);
  });
  return {
    cities,
    isVisible
  };
}
const _hoisted_1$5 = {
  key: 0,
  class: "view-filter-departments",
  "data-test-id": "catalog-filter-departments"
};
const _sfc_main$7 = /* @__PURE__ */ defineComponent({
  __name: "ViewFilterDepartments",
  props: {
    "modelValue": { default: () => [] },
    "modelModifiers": {}
  },
  emits: ["update:modelValue"],
  setup(__props) {
    const selectedIds = useModel(__props, "modelValue");
    const { cities, isVisible } = useDepartmentStores();
    const options = computed(
      () => cities.value.flatMap(
        (city) => city.values.map((store) => ({
          id: store.store_id,
          label: store.address,
          group: city.name_ru
        }))
      )
    );
    const selectedOptions = computed({
      get() {
        const ids = new Set(selectedIds.value);
        return options.value.filter((option) => ids.has(option.id));
      },
      set(value) {
        const next = Array.isArray(value) ? value : value ? [value] : [];
        selectedIds.value = next.map((option) => option.id);
      }
    });
    return (_ctx, _cache) => {
      return unref(isVisible) ? (openBlock(), createElementBlock("div", _hoisted_1$5, [
        _cache[1] || (_cache[1] = createBaseVNode("div", { class: "view-filter-departments__title title-h3-tab-head" }, " Наличие в магазинах ", -1)),
        createVNode(_sfc_main$e, {
          modelValue: unref(selectedOptions),
          "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => isRef(selectedOptions) ? selectedOptions.value = $event : null),
          class: "view-filter-departments__select",
          options: unref(options),
          variant: "outline",
          size: "l",
          type: "group",
          withCheckbox: true,
          searchable: "",
          searchPlaceholder: "Искать адрес",
          placeholder: "В любом магазине планеты"
        }, null, 8, ["modelValue", "options"])
      ])) : createCommentVNode("", true);
    };
  }
});
const ViewFilterDepartments = /* @__PURE__ */ _export_sfc(_sfc_main$7, [["__scopeId", "data-v-12d33ef6"]]);
const _hoisted_1$4 = { class: "view-filters-panel" };
const _hoisted_2$3 = {
  key: 0,
  class: "view-filters-panel__acceptance-block"
};
const _sfc_main$6 = /* @__PURE__ */ defineComponent({
  __name: "ViewFiltersPanel",
  props: {
    filters: {},
    acceptanceValue: {},
    getSelectedValue: { type: Function },
    updateSelectedFilter: { type: Function },
    getValuePresentation: { type: Function }
  },
  emits: ["clearAcceptance"],
  setup(__props, { emit: __emit }) {
    const DEPARTMENTS_FILTER = {
      id: FILTER_IDS.departments,
      name: "Наличие в магазинах",
      type: "checkbox",
      values: []
    };
    const LEADING_FILTER_IDS = /* @__PURE__ */ new Set([
      FILTER_IDS.price,
      FILTER_IDS.promotions
    ]);
    const props = __props;
    const emit = __emit;
    const equipmentFilters = computed(
      () => props.filters.filter((filterItem) => filterItem.id === FILTER_IDS.equipments)
    );
    const otherFilters = computed(
      () => props.filters.filter(
        (filterItem) => filterItem.id !== FILTER_IDS.equipments && filterItem.id !== FILTER_IDS.departments
      )
    );
    const leadingFilters = computed(
      () => otherFilters.value.filter((filterItem) => LEADING_FILTER_IDS.has(filterItem.id))
    );
    const trailingFilters = computed(
      () => otherFilters.value.filter((filterItem) => !LEADING_FILTER_IDS.has(filterItem.id))
    );
    const selectedDepartmentIds = computed(
      () => asValueIds(props.getSelectedValue(DEPARTMENTS_FILTER))
    );
    function updateDepartments(ids) {
      props.updateSelectedFilter(DEPARTMENTS_FILTER, ids);
    }
    const showAcceptanceBlock = computed(
      () => Boolean(props.acceptanceValue) || equipmentFilters.value.length > 0
    );
    function updateAcceptance(value) {
      if (!value) emit("clearAcceptance");
    }
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$4, [
        unref(showAcceptanceBlock) ? (openBlock(), createElementBlock("div", _hoisted_2$3, [
          __props.acceptanceValue ? (openBlock(), createBlock(AcceptanceChip, {
            key: 0,
            modelValue: __props.acceptanceValue,
            "onUpdate:modelValue": updateAcceptance
          }, null, 8, ["modelValue"])) : createCommentVNode("", true),
          (openBlock(true), createElementBlock(Fragment, null, renderList(unref(equipmentFilters), (filterItem) => {
            return openBlock(), createBlock(ViewFilterItem, {
              key: filterItem.id,
              filterItem,
              hideTitle: Boolean(__props.acceptanceValue),
              selectedFilterValue: __props.getSelectedValue(filterItem),
              getValuePresentation: __props.getValuePresentation,
              "onUpdate:selectedFilterValue": ($event) => __props.updateSelectedFilter(filterItem, $event)
            }, null, 8, ["filterItem", "hideTitle", "selectedFilterValue", "getValuePresentation", "onUpdate:selectedFilterValue"]);
          }), 128))
        ])) : createCommentVNode("", true),
        (openBlock(true), createElementBlock(Fragment, null, renderList(unref(leadingFilters), (filterItem) => {
          return openBlock(), createBlock(ViewFilterItem, {
            key: filterItem.id,
            filterItem,
            selectedFilterValue: __props.getSelectedValue(filterItem),
            getValuePresentation: __props.getValuePresentation,
            "onUpdate:selectedFilterValue": ($event) => __props.updateSelectedFilter(filterItem, $event)
          }, null, 8, ["filterItem", "selectedFilterValue", "getValuePresentation", "onUpdate:selectedFilterValue"]);
        }), 128)),
        createVNode(ViewFilterDepartments, {
          modelValue: unref(selectedDepartmentIds),
          "onUpdate:modelValue": updateDepartments
        }, null, 8, ["modelValue"]),
        (openBlock(true), createElementBlock(Fragment, null, renderList(unref(trailingFilters), (filterItem) => {
          return openBlock(), createBlock(ViewFilterItem, {
            key: filterItem.id,
            filterItem,
            selectedFilterValue: __props.getSelectedValue(filterItem),
            getValuePresentation: __props.getValuePresentation,
            "onUpdate:selectedFilterValue": ($event) => __props.updateSelectedFilter(filterItem, $event)
          }, null, 8, ["filterItem", "selectedFilterValue", "getValuePresentation", "onUpdate:selectedFilterValue"]);
        }), 128)),
        renderSlot(_ctx.$slots, "footer", {}, void 0, true)
      ]);
    };
  }
});
const ViewFiltersPanel = /* @__PURE__ */ _export_sfc(_sfc_main$6, [["__scopeId", "data-v-cd25d605"]]);
function getDefaultSelectedValue(filter) {
  if (isRangeFilter(filter)) {
    return { from: filter.range.min, to: filter.range.max };
  }
  return filter.type === "toggle" && filter.values.length === 0 ? false : [];
}
function getSelectedValueIds(selectedFilters, filterId) {
  return asValueIds(selectedFilters[filterId]);
}
function isSameSelectedValue(left, right) {
  return JSON.stringify(left) === JSON.stringify(right);
}
function selectedValueIdsToSlugs(filter, selectedFilters) {
  if (isRangeFilter(filter)) return [];
  const selectedIds = new Set(getSelectedValueIds(selectedFilters, filter.id));
  return filter.values.filter(({ id }) => selectedIds.has(id)).map(({ slug }) => slug);
}
function sanitizeSelectedFilters(selectedFilters, filters) {
  const result = filters.reduce((acc, filter) => {
    if (!Object.prototype.hasOwnProperty.call(selectedFilters, filter.id)) {
      return acc;
    }
    const selected = selectedFilters[filter.id];
    if (isRangeFilter(filter) && isSelectedRange(selected) && Number.isFinite(selected.from) && Number.isFinite(selected.to)) {
      const from = Math.max(filter.range.min, Math.min(selected.from, filter.range.max));
      const to = Math.max(from, Math.min(selected.to, filter.range.max));
      const range = { from, to };
      if (!isSameSelectedValue(range, getDefaultSelectedValue(filter))) {
        acc[filter.id] = range;
      }
      return acc;
    }
    if (isRangeFilter(filter)) return acc;
    if (filter.type === "toggle" && filter.values.length === 0) {
      if (selected === true) acc[filter.id] = true;
      return acc;
    }
    if (!isSelectedValueIds(selected)) return acc;
    const availableIds = new Set(filter.values.map(({ id }) => id));
    const selectedIds = [...new Set(selected.filter((id) => availableIds.has(id)))];
    if (!selectedIds.length) return acc;
    acc[filter.id] = filter.type === "radio" ? [selectedIds[selectedIds.length - 1]] : selectedIds;
    return acc;
  }, {});
  const departments = selectedFilters[FILTER_IDS.departments];
  if (isSelectedValueIds(departments)) {
    const ids = [...new Set(departments.filter((id) => Number.isFinite(id)))];
    if (ids.length) result[FILTER_IDS.departments] = ids;
  }
  return result;
}
function useMobileFiltersDraft(filters, applied) {
  const isOpen = shallowRef(false);
  const draft = shallowRef({});
  const lastEditedFilterId = shallowRef();
  function syncDraft() {
    draft.value = sanitizeSelectedFilters(applied.value, filters.value);
  }
  function open() {
    syncDraft();
    lastEditedFilterId.value = void 0;
    isOpen.value = true;
  }
  function close() {
    isOpen.value = false;
    syncDraft();
  }
  function getDraftValue(filter) {
    return draft.value[filter.id] ?? getDefaultSelectedValue(filter);
  }
  function updateDraftFilter(filter, value) {
    lastEditedFilterId.value = filter.id;
    const next = { ...draft.value };
    if (isSameSelectedValue(value, getDefaultSelectedValue(filter))) {
      delete next[filter.id];
    } else {
      next[filter.id] = value;
    }
    draft.value = sanitizeSelectedFilters(next, filters.value);
  }
  function resetDraft() {
    draft.value = {};
    lastEditedFilterId.value = void 0;
  }
  function apply() {
    applied.value = sanitizeSelectedFilters(draft.value, filters.value);
    isOpen.value = false;
    return applied.value;
  }
  return {
    isOpen,
    draft,
    open,
    close,
    apply,
    resetDraft,
    getDraftValue,
    updateDraftFilter,
    lastEditedFilterId
  };
}
const _hoisted_1$3 = { class: "view-filters-mobile" };
const _hoisted_2$2 = { class: "view-filters-mobile__actions" };
const _sfc_main$5 = /* @__PURE__ */ defineComponent({
  __name: "ViewFiltersMobile",
  props: {
    filters: {},
    selectedFilters: {},
    acceptanceValue: {},
    getValuePresentation: { type: Function }
  },
  emits: ["apply", "reset", "open", "close", "clearAcceptance"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const applied = shallowRef(
      sanitizeSelectedFilters(props.selectedFilters, props.filters)
    );
    watch(
      () => props.selectedFilters,
      (selected) => {
        applied.value = sanitizeSelectedFilters(selected, props.filters);
      },
      { deep: true }
    );
    const {
      isOpen,
      open,
      close,
      apply,
      resetDraft,
      getDraftValue,
      updateDraftFilter,
      lastEditedFilterId
    } = useMobileFiltersDraft(toRef(props, "filters"), applied);
    const activeCount = computed(() => Object.keys(props.selectedFilters).length);
    function openModal() {
      open();
      emit("open");
    }
    function onVisibilityChange(value) {
      if (!value) {
        close();
        emit("close");
      }
    }
    function applyDraft() {
      emit("apply", apply(), lastEditedFilterId.value);
    }
    function reset() {
      resetDraft();
      emit("reset");
    }
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$3, [
        renderSlot(_ctx.$slots, "trigger", {
          open: openModal,
          activeCount: unref(activeCount)
        }, () => [
          createVNode(UiButton, {
            isFullSize: true,
            onOnClick: openModal
          }, {
            default: withCtx(() => [
              createTextVNode(" Фильтры" + toDisplayString(unref(activeCount) ? ` (${unref(activeCount)})` : ""), 1)
            ]),
            _: 1
          })
        ], true),
        createVNode(__nuxt_component_0$1, {
          modelValue: unref(isOpen),
          "onUpdate:modelValue": [
            _cache[1] || (_cache[1] = ($event) => isRef(isOpen) ? isOpen.value = $event : null),
            onVisibilityChange
          ],
          type: "bottom",
          title: "Фильтры",
          showCloseButton: true
        }, {
          footer: withCtx(() => [
            createBaseVNode("div", _hoisted_2$2, [
              createVNode(UiButton, {
                type: "neutral",
                buttonStyle: "outline",
                isFullSize: true,
                onOnClick: reset
              }, {
                default: withCtx(() => [..._cache[2] || (_cache[2] = [
                  createTextVNode(" Сбросить выбор ", -1)
                ])]),
                _: 1
              }),
              createVNode(UiButton, {
                isFullSize: true,
                onOnClick: applyDraft
              }, {
                default: withCtx(() => [..._cache[3] || (_cache[3] = [
                  createTextVNode(" Показать товары ", -1)
                ])]),
                _: 1
              })
            ])
          ]),
          default: withCtx(() => [
            createVNode(ViewFiltersPanel, {
              filters: __props.filters,
              acceptanceValue: __props.acceptanceValue,
              getSelectedValue: unref(getDraftValue),
              updateSelectedFilter: unref(updateDraftFilter),
              getValuePresentation: __props.getValuePresentation,
              onClearAcceptance: _cache[0] || (_cache[0] = ($event) => emit("clearAcceptance"))
            }, null, 8, ["filters", "acceptanceValue", "getSelectedValue", "updateSelectedFilter", "getValuePresentation"])
          ]),
          _: 1
        }, 8, ["modelValue"])
      ]);
    };
  }
});
const ViewFiltersMobile = /* @__PURE__ */ _export_sfc(_sfc_main$5, [["__scopeId", "data-v-f3dfabf4"]]);
function readAvailableIds(available, filterId) {
  if (filterId === FILTER_IDS.brands) {
    return available.brands?.map(({ id }) => id);
  }
  return available.properties?.find(({ id }) => id === filterId)?.values.map(({ id }) => id);
}
function useFilterAvailability(availableFilters, selectedFilters, lastEditedFilter) {
  const lastValueIds = shallowRef();
  watch(
    () => toValue(lastEditedFilter)?.filterId,
    (filterId, previousId) => {
      if (filterId === void 0) {
        lastValueIds.value = void 0;
        return;
      }
      if (filterId === previousId) return;
      const ids = readAvailableIds(toValue(availableFilters), filterId);
      lastValueIds.value = ids ? new Set(ids) : void 0;
    }
  );
  watch(
    () => toValue(availableFilters),
    () => {
      const filterId = toValue(lastEditedFilter)?.filterId;
      if (filterId === void 0 || !lastValueIds.value) return;
      if (getSelectedValueIds(selectedFilters.value, filterId).length > 0) return;
      lastValueIds.value = void 0;
    }
  );
  function isValueUnavailable(filterId, valueId) {
    const snapshot = lastValueIds.value;
    if (toValue(lastEditedFilter)?.filterId === filterId && snapshot) {
      return !snapshot.has(valueId);
    }
    const available = toValue(availableFilters);
    if (filterId === FILTER_IDS.brands) {
      if (!available.brands) return false;
      return !available.brands.some(({ id }) => id === valueId);
    }
    const property = available.properties?.find(({ id }) => id === filterId);
    if (!property) return false;
    return !property.values.some(({ id }) => id === valueId);
  }
  function isValueDisabled(filterId, valueId) {
    if (getSelectedValueIds(selectedFilters.value, filterId).includes(valueId)) {
      return false;
    }
    return isValueUnavailable(filterId, valueId);
  }
  return { isValueDisabled, isValueUnavailable };
}
function getTireSizeSeoPolicy(selectedFilters) {
  const profile = asValueIds(selectedFilters[TIRE_SIZE_FILTERS.profile.id]);
  const width = asValueIds(selectedFilters[TIRE_SIZE_FILTERS.width.id]);
  const diameter = asValueIds(selectedFilters[TIRE_SIZE_FILTERS.diameter.id]);
  const selectedCount = profile.length + width.length + diameter.length;
  if (!selectedCount) return { policy: "none", isInvalid: false };
  const isOnlyDiameter = selectedCount === 1 && diameter.length === 1;
  const isCompleteSize = selectedCount === 3 && profile.length === 1 && width.length === 1 && diameter.length === 1;
  return {
    policy: isOnlyDiameter || isCompleteSize ? "path" : "query",
    isInvalid: (profile.length > 0 || width.length > 0) && diameter.length === 0
  };
}
function hasInvalidTireSizePath(path) {
  const hasProfile = path.some(
    ({ filterId }) => filterId === TIRE_SIZE_FILTERS.profile.id
  );
  const hasWidth = path.some(
    ({ filterId }) => filterId === TIRE_SIZE_FILTERS.width.id
  );
  const hasDiameter = path.some(
    ({ filterId }) => filterId === TIRE_SIZE_FILTERS.diameter.id
  );
  return (hasProfile || hasWidth) && !hasDiameter;
}
function applyTireSizeSeoPolicy(partition, selectedFilters) {
  const result = getTireSizeSeoPolicy(selectedFilters);
  const nextPartition = result.policy === "query" ? moveTireSizeToQuery(partition) : partition;
  return {
    ...nextPartition,
    isInvalid: partition.isInvalid || hasInvalidTireSizePath(nextPartition.path)
  };
}
function moveTireSizeToQuery(partition) {
  const tireIds = new Set(TIRE_SIZE_FILTER_IDS);
  const tireSelections = partition.path.filter(
    ({ filterId }) => tireIds.has(filterId)
  );
  return {
    path: partition.path.filter(({ filterId }) => !tireIds.has(filterId)),
    query: [...partition.query, ...tireSelections],
    isInvalid: partition.isInvalid
  };
}
function isFilterValueActive(filterId, valueId, seoMeta) {
  return seoMeta[filterId]?.values[valueId]?.isActive === true;
}
function canCreateFacetLink({
  filterId,
  valueId,
  selectedValueIds,
  isCombinationAllowed,
  seoMeta,
  context
}) {
  const meta = seoMeta[filterId];
  const isRestrictedSubdomain = context.isSubdomain && !context.isAllowedSubdomain;
  const isPartialTireSize = filterId === TIRE_SIZE_FILTERS.profile.id || filterId === TIRE_SIZE_FILTERS.width.id;
  return Boolean(
    meta?.useFacetHeader && isCombinationAllowed && !isRestrictedSubdomain && !isPartialTireSize && selectedValueIds.length === 0 && context.selectedBrandIds.length <= 1 && (!context.selectedBrandIds.length || meta.brandLinking) && isFilterValueActive(filterId, valueId, seoMeta)
  );
}
function getSelectedFacetIds(selectedFilters, seoMeta) {
  return Object.values(seoMeta).filter(({ id, useFacetHeader, values }) => {
    const selected = selectedFilters[id];
    if (!useFacetHeader) return false;
    if (selected === true) {
      return Object.values(values).some(({ isActive }) => isActive);
    }
    return Array.isArray(selected) && selected.some((valueId) => values[valueId]?.isActive);
  }).map(({ id }) => id);
}
function normalizeIds(ids) {
  return [...new Set(ids)].sort((left, right) => left - right).join(",");
}
function isFacetCombinationAllowed(selectedFacetIds, facetCombinations) {
  if (!facetCombinations.length || selectedFacetIds.length <= 1) return true;
  const selected = normalizeIds(selectedFacetIds);
  return facetCombinations.some(
    (combination) => normalizeIds(combination) === selected
  );
}
function sortFilterSelections(selections, seoMeta) {
  return [...selections].sort((left, right) => {
    const sortDiff = (seoMeta[left.filterId]?.sort ?? 0) - (seoMeta[right.filterId]?.sort ?? 0);
    return sortDiff || left.filterSlug.localeCompare(right.filterSlug);
  });
}
function partitionSelectedProperties(filters, selectedFilters, seoMeta, context) {
  const facetIds = getSelectedFacetIds(selectedFilters, seoMeta);
  const combinationAllowed = isFacetCombinationAllowed(
    facetIds,
    context.facetCombinations
  );
  const partition = {
    path: [],
    query: [],
    isInvalid: false
  };
  Object.values(seoMeta).forEach((meta) => {
    const filter = filters.find(({ id }) => id === meta.id);
    if (!filter || isRangeFilter(filter)) return;
    const selected = selectedFilters[filter.id];
    const booleanValueId = selected === true ? Number(Object.keys(meta.values)[0]) : null;
    const selectedIds = selected === true && Number.isFinite(booleanValueId) ? [booleanValueId] : getSelectedValueIds(selectedFilters, filter.id);
    const firstSelectedId = selectedIds[0];
    if (firstSelectedId === void 0) return;
    const valueSlugs = filter.values.filter(({ id }) => selectedIds.includes(id)).map(({ slug }) => slug);
    if (!valueSlugs.length && selected === true) {
      const valueSlug2 = meta.values[firstSelectedId]?.slug;
      if (valueSlug2) valueSlugs.push(valueSlug2);
    }
    if (!valueSlugs.length) return;
    const canUsePath = valueSlugs.length === 1 && meta.useFacetHeader && combinationAllowed && (!context.isSubdomain || context.isAllowedSubdomain) && context.selectedBrandIds.length <= 1 && (!context.selectedBrandIds.length || meta.brandLinking) && isFilterValueActive(filter.id, firstSelectedId, seoMeta);
    partition[canUsePath ? "path" : "query"].push({
      filterId: filter.id,
      filterSlug: meta.slug,
      valueSlugs
    });
  });
  return applyTireSizeSeoPolicy({
    path: sortFilterSelections(partition.path, seoMeta),
    query: sortFilterSelections(partition.query, seoMeta),
    isInvalid: false
  }, selectedFilters);
}
function resolveFilterValuePresentation({
  filters,
  selectedFilters,
  seoMeta,
  context,
  filterId,
  valueId,
  isAvailable,
  includeHref = true
}) {
  const selectedValueIds = getSelectedValueIds(selectedFilters, filterId);
  const isChecked = selectedValueIds.includes(valueId);
  const unavailable = !isAvailable;
  const disabled = unavailable && !isChecked;
  if (disabled || isChecked || !includeHref) {
    return { disabled, unavailable };
  }
  const selectedBrandIds = getSelectedValueIds(
    selectedFilters,
    FILTER_IDS.brands
  );
  const isRestrictedSubdomain = context.isSubdomain && !context.isAllowedSubdomain;
  if (filterId === FILTER_IDS.brands) {
    const canCreateBrandLink = selectedBrandIds.length === 0 && !context.categoryHasChildren && !isRestrictedSubdomain;
    if (!canCreateBrandLink) return { disabled, unavailable };
    const href2 = buildFilterValueHref(
      filters,
      selectedFilters,
      seoMeta,
      context,
      filterId,
      valueId
    );
    return href2 ? { disabled, unavailable, href: href2 } : { disabled, unavailable };
  }
  const nextSelected = {
    ...selectedFilters,
    [filterId]: [...selectedValueIds, valueId]
  };
  const isCombinationAllowed = isFacetCombinationAllowed(
    getSelectedFacetIds(nextSelected, seoMeta),
    context.facetCombinations
  );
  const canCreatePropertyLink = canCreateFacetLink({
    filterId,
    valueId,
    selectedValueIds,
    isCombinationAllowed,
    seoMeta,
    context: { ...context, selectedBrandIds }
  });
  if (!canCreatePropertyLink) return { disabled, unavailable };
  const href = buildFilterValueHref(
    filters,
    selectedFilters,
    seoMeta,
    context,
    filterId,
    valueId
  );
  return href ? { disabled, unavailable, href } : { disabled, unavailable };
}
function buildFilterPathSegments(selections) {
  return selections.flatMap(
    ({ filterSlug, valueSlugs }) => [...valueSlugs].sort().map((valueSlug2) => `${filterSlug}_${valueSlug2}`)
  );
}
function buildFilterQueryObject(querySelections, filters, selectedFilters, options = {}) {
  const query = {
    properties: Object.fromEntries(
      querySelections.map(({ filterId, valueSlugs }) => [
        String(filterId),
        [...valueSlugs]
      ])
    ),
    ranges: { properties: {} }
  };
  filters.forEach((filter) => {
    const selected = selectedFilters[filter.id];
    if (!isRangeFilter(filter) || !isSelectedRange(selected)) return;
    const range = { min: selected.from, max: selected.to };
    if (filter.id === FILTER_IDS.price) query.ranges.price = range;
    else query.ranges.properties[String(filter.id)] = range;
  });
  const brandFilter = filters.find(({ id }) => id === FILTER_IDS.brands);
  if (brandFilter && options.includeBrands !== false) {
    const brands = selectedValueIdsToSlugs(brandFilter, selectedFilters);
    if (brands.length) query.brands = brands;
  }
  const promotions = getSelectedValueIds(
    selectedFilters,
    FILTER_IDS.promotions
  );
  const promotionFilter = filters.find(({ id }) => id === FILTER_IDS.promotions);
  if (promotions.length && promotionFilter && !isRangeFilter(promotionFilter) && promotions.length === promotionFilter.values.length) {
    query.sale = true;
  } else if (promotions.length) {
    query.promotions = [...promotions];
  }
  const equipments = getSelectedValueIds(
    selectedFilters,
    FILTER_IDS.equipments
  );
  if (equipments.length) query.equipments = [...equipments];
  const departments = getSelectedValueIds(
    selectedFilters,
    FILTER_IDS.departments
  );
  if (departments.length) query.stores_id = [...departments];
  if (selectedFilters[FILTER_IDS.fastPickup] === true) {
    query.fast_pickup = true;
  }
  return query;
}
function buildFrontQueryParams(query) {
  const properties = Object.entries(query.properties).flatMap(
    ([filterId, valueSlugs]) => valueSlugs.map(
      (valueSlug2, index) => `param=properties-${filterId}-${index}_${valueSlug2}`
    )
  );
  const brands = (query.brands ?? []).map(
    (brandSlug, index) => `param=brands-${index}_${brandSlug}`
  );
  const promotions = (query.promotions ?? []).map(
    (promotionId, index) => `param=promotions-${index}_${promotionId}`
  );
  const equipments = (query.equipments ?? []).map(
    (equipmentId, index) => `param=equipments-${index}_${equipmentId}`
  );
  const ranges = Object.entries(query.ranges.properties).map(
    ([filterId, range]) => `range_property_${filterId}=${range.min}_${range.max}`
  );
  if (query.ranges.price) {
    ranges.unshift(
      `range_price=${query.ranges.price.min}_${query.ranges.price.max}`
    );
  }
  const flags = [
    query.sale ? "sale=1" : "",
    query.fast_pickup ? "fast_pickup=1" : "",
    query.stores_id?.length ? `stores_id=${query.stores_id.join(",")}` : ""
  ].filter(Boolean);
  return [
    ...properties,
    ...brands,
    ...promotions,
    ...equipments,
    ...ranges,
    ...flags
  ];
}
function buildCatalogFilterLocation(filters, selectedFilters, seoMeta, context) {
  const brandIds = getSelectedValueIds(selectedFilters, FILTER_IDS.brands);
  const brandFilter = filters.find(({ id }) => id === FILTER_IDS.brands);
  const brandSlugs = brandFilter ? selectedValueIdsToSlugs(brandFilter, selectedFilters) : [];
  const isRestrictedSubdomain = context.isSubdomain && !context.isAllowedSubdomain;
  const brandInPath = brandSlugs.length === 1 && !context.categoryHasChildren && !isRestrictedSubdomain;
  const partition = partitionSelectedProperties(
    filters,
    selectedFilters,
    seoMeta,
    { ...context, selectedBrandIds: brandIds }
  );
  const queryObject = buildFilterQueryObject(
    partition.query,
    filters,
    selectedFilters,
    { includeBrands: !brandInPath }
  );
  const frontQueryParams = buildFrontQueryParams(queryObject);
  return {
    pathSegments: [
      ...brandInPath ? brandSlugs : [],
      ...buildFilterPathSegments(partition.path)
    ],
    queryObject,
    frontQueryParams,
    isInvalid: partition.isInvalid,
    withQueryParams: frontQueryParams.length > 0
  };
}
function catalogHref(segments) {
  return `/${["catalog", ...segments.filter(Boolean)].join("/")}/`;
}
function brandSlugById(filters, brandId) {
  const brandFilter = filters.find(({ id }) => id === FILTER_IDS.brands);
  if (!brandFilter || isRangeFilter(brandFilter)) return void 0;
  return brandFilter.values.find(({ id }) => id === brandId)?.slug;
}
function valueSlug(filters, seoMeta, filterId, valueId) {
  const fromMeta = seoMeta[filterId]?.values[valueId]?.slug;
  if (fromMeta) return fromMeta;
  const filter = filters.find(({ id }) => id === filterId);
  if (!filter || isRangeFilter(filter)) return void 0;
  return filter.values.find(({ id }) => id === valueId)?.slug;
}
function selectedFacetPathSegments(filters, selectedFilters, seoMeta, exceptFilterId) {
  return Object.values(seoMeta).filter(
    (meta) => meta.id !== exceptFilterId && meta.useFacetHeader && meta.id !== TIRE_SIZE_FILTERS.width.id && meta.id !== TIRE_SIZE_FILTERS.profile.id
  ).sort((left, right) => left.sort - right.sort || left.id - right.id).flatMap((meta) => {
    const ids = getSelectedValueIds(selectedFilters, meta.id);
    if (!ids.length) return [];
    return ids.flatMap((id) => {
      const slug = valueSlug(filters, seoMeta, meta.id, id);
      return slug ? [`${meta.slug}_${slug}`] : [];
    });
  });
}
function buildFilterValueHref(filters, selectedFilters, seoMeta, context, filterId, valueId) {
  const { categorySlug, categoryHasChildren, isSubdomain, isAllowedSubdomain } = context;
  if (!categorySlug) return void 0;
  if (isSubdomain && !isAllowedSubdomain) return void 0;
  if (filterId === FILTER_IDS.brands) {
    if (categoryHasChildren) return void 0;
    if (getSelectedValueIds(selectedFilters, FILTER_IDS.brands).length) {
      return void 0;
    }
    const slug2 = valueSlug(filters, seoMeta, filterId, valueId);
    if (!slug2) return void 0;
    return catalogHref([
      categorySlug,
      slug2,
      ...selectedFacetPathSegments(
        filters,
        selectedFilters,
        seoMeta,
        filterId
      )
    ]);
  }
  const meta = seoMeta[filterId];
  if (!meta?.useFacetHeader) return void 0;
  if (filterId === TIRE_SIZE_FILTERS.width.id || filterId === TIRE_SIZE_FILTERS.profile.id) {
    return void 0;
  }
  if (!meta.values[valueId]?.isActive) return void 0;
  if (getSelectedValueIds(selectedFilters, filterId).length) return void 0;
  const selectedBrandIds = getSelectedValueIds(
    selectedFilters,
    FILTER_IDS.brands
  );
  if (selectedBrandIds.length > 1) return void 0;
  if (selectedBrandIds.length > 0 && !meta.brandLinking) return void 0;
  const slug = valueSlug(filters, seoMeta, filterId, valueId);
  if (!slug) return void 0;
  const brandSegment = selectedBrandIds.length === 1 ? brandSlugById(filters, selectedBrandIds[0]) : void 0;
  if (selectedBrandIds.length === 1 && !brandSegment) return void 0;
  const otherFacets = selectedFacetPathSegments(
    filters,
    selectedFilters,
    seoMeta,
    filterId
  );
  return catalogHref([
    categorySlug,
    ...brandSegment ? [brandSegment] : [],
    ...otherFacets,
    `${meta.slug}_${slug}`
  ]);
}
function useFilterLocation(filters, selectedFilters, seoMeta, context) {
  const location = computed(
    () => buildCatalogFilterLocation(
      filters.value,
      selectedFilters.value,
      seoMeta.value,
      toValue(context)
    )
  );
  return { location };
}
function useFilterValuePresentation(filters, selectedFilters, seoMeta, context, isValueUnavailable) {
  function getValuePresentation(filterId, valueId, options) {
    return resolveFilterValuePresentation({
      filters: filters.value,
      selectedFilters: selectedFilters.value,
      seoMeta: seoMeta.value,
      context: toValue(context),
      filterId,
      valueId,
      isAvailable: !isValueUnavailable(filterId, valueId),
      includeHref: options?.includeHref !== false
    });
  }
  return { getValuePresentation };
}
function useFilters({
  initialFilters = [],
  initialSelectedFilters = {}
} = {}) {
  const filters = shallowRef(initialFilters);
  const selectedFilters = ref(
    sanitizeSelectedFilters(initialSelectedFilters, initialFilters)
  );
  function getSelectedValue(filterItem) {
    const stored = selectedFilters.value[filterItem.id];
    return stored ?? getDefaultSelectedValue(filterItem);
  }
  function updateSelectedFilter(filterItem, value) {
    const defaultValue = getDefaultSelectedValue(filterItem);
    const next = { ...selectedFilters.value };
    if (isSameSelectedValue(value, defaultValue)) {
      delete next[filterItem.id];
    } else {
      next[filterItem.id] = value;
    }
    selectedFilters.value = next;
    return next;
  }
  function replaceSelectedFilters(next) {
    selectedFilters.value = sanitizeSelectedFilters(next, filters.value);
  }
  function replaceFilters(nextFilters, nextSelectedFilters = selectedFilters.value) {
    filters.value = nextFilters;
    selectedFilters.value = sanitizeSelectedFilters(
      nextSelectedFilters,
      nextFilters
    );
  }
  function resetSelectedFilters() {
    selectedFilters.value = {};
  }
  return {
    filters,
    selectedFilters,
    getDefaultSelectedValue,
    getSelectedValue,
    updateSelectedFilter,
    replaceSelectedFilters,
    replaceFilters,
    resetSelectedFilters
  };
}
function useViewFiltersController({
  initialPayload,
  loader,
  availableFilters,
  locationContext
}) {
  const {
    filters,
    selectedFilters,
    getSelectedValue,
    updateSelectedFilter: updateSelection,
    replaceFilters,
    replaceSelectedFilters,
    resetSelectedFilters: resetSelection
  } = useFilters({
    initialFilters: initialPayload.filters,
    initialSelectedFilters: initialPayload.selectedFilters
  });
  const seoMeta = shallowRef(initialPayload.seoMeta);
  const facetCombinations = shallowRef(initialPayload.facetCombinations);
  const isLoading = shallowRef(false);
  const lastEditedFilter = shallowRef();
  const fullLocationContext = computed(() => ({
    ...toValue(locationContext),
    facetCombinations: facetCombinations.value
  }));
  const { location } = useFilterLocation(
    filters,
    selectedFilters,
    seoMeta,
    fullLocationContext
  );
  const { isValueDisabled, isValueUnavailable } = useFilterAvailability(
    availableFilters,
    selectedFilters,
    lastEditedFilter
  );
  const { getValuePresentation } = useFilterValuePresentation(
    filters,
    selectedFilters,
    seoMeta,
    fullLocationContext,
    isValueUnavailable
  );
  function rememberLastEditedFilter(filterId, valueId) {
    lastEditedFilter.value = { filterId, valueId };
  }
  function clearLastEditedFilter() {
    lastEditedFilter.value = void 0;
  }
  function updateSelectedFilter(filterItem, value) {
    const next = updateSelection(filterItem, value);
    rememberLastEditedFilter(
      filterItem.id,
      Array.isArray(value) ? value.at(-1) : void 0
    );
    return next;
  }
  function resetSelectedFilters() {
    resetSelection();
    clearLastEditedFilter();
  }
  function applyPayload(payload, preserveSelection = true) {
    replaceFilters(
      payload.filters,
      preserveSelection ? selectedFilters.value : payload.selectedFilters
    );
    seoMeta.value = payload.seoMeta;
    facetCombinations.value = payload.facetCombinations;
  }
  async function reload() {
    const load = loader ? toValue(loader) : void 0;
    if (!load) return;
    isLoading.value = true;
    try {
      applyPayload(await load());
    } finally {
      isLoading.value = false;
    }
  }
  const changePayload = computed(() => ({
    selectedFilters: selectedFilters.value,
    location: location.value,
    lastEditedFilter: lastEditedFilter.value
  }));
  return {
    filters,
    selectedFilters,
    seoMeta,
    facetCombinations,
    location,
    changePayload,
    isLoading,
    getSelectedValue,
    updateSelectedFilter,
    replaceSelectedFilters,
    resetSelectedFilters,
    rememberLastEditedFilter,
    clearLastEditedFilter,
    isValueDisabled,
    getValuePresentation,
    reload
  };
}
const _sfc_main$4 = /* @__PURE__ */ defineComponent({
  __name: "ViewFilters",
  props: {
    initFilters: { default: () => [] },
    initialPayload: { default: void 0 },
    loader: { type: Function, default: void 0 },
    reloadKey: { default: void 0 },
    selectionSyncKey: { default: void 0 },
    availableFilters: { default: () => ({}) },
    locationContext: { default: () => ({
      categorySlug: "",
      categoryHasChildren: false,
      isSubdomain: false,
      isAllowedSubdomain: true
    }) },
    acceptanceValue: { default: void 0 }
  },
  emits: ["change", "reset", "open", "close", "clearAcceptance"],
  setup(__props, { emit: __emit }) {
    const ViewFiltersDesktop = defineAsyncComponent(() => __vitePreload(() => import("./ViewFiltersDesktop-DqaC599N.js"), true ? __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19]) : void 0, import.meta.url));
    const props = __props;
    const emit = __emit;
    const isMobile = useDevice().isMobile;
    const payload = props.initialPayload ?? {
      filters: props.initFilters,
      selectedFilters: {},
      seoMeta: {},
      facetCombinations: []
    };
    const controller = useViewFiltersController({
      initialPayload: payload,
      loader: toRef(props, "loader"),
      availableFilters: toRef(props, "availableFilters"),
      locationContext: toRef(props, "locationContext")
    });
    const {
      filters,
      getSelectedValue,
      selectedFilters,
      getValuePresentation,
      resetSelectedFilters
    } = controller;
    watch(
      () => props.reloadKey,
      async (value, previous) => {
        if (value === previous || previous === void 0) return;
        await controller.reload();
      }
    );
    watch(
      () => props.selectionSyncKey,
      (value, previous) => {
        if (value === previous || previous === void 0) return;
        controller.replaceSelectedFilters(
          props.initialPayload?.selectedFilters ?? {}
        );
        controller.clearLastEditedFilter();
      }
    );
    function emitChange() {
      emit("change", controller.changePayload.value);
    }
    const emitChangeDebounced = useDebounceFn(emitChange, FILTER_CHANGE_DEBOUNCE_MS);
    function updateSelectedFilter(filterItem, value) {
      controller.updateSelectedFilter(filterItem, value);
      emitChangeDebounced();
    }
    function applyMobile(selected, filterId) {
      if (typeof filterId === "number") {
        controller.rememberLastEditedFilter(filterId);
      }
      controller.replaceSelectedFilters(selected);
      emitChange();
    }
    function resetAllFilters() {
      resetSelectedFilters();
      emit("reset");
      emitChange();
    }
    function resetMobile() {
      emit("reset");
    }
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", null, [
        !unref(isMobile) ? (openBlock(), createBlock(unref(ViewFiltersDesktop), {
          key: 0,
          filters: unref(filters),
          selectedFilters: unref(selectedFilters),
          acceptanceValue: __props.acceptanceValue,
          getSelectedValue: unref(getSelectedValue),
          updateSelectedFilter,
          getValuePresentation: unref(getValuePresentation),
          onClearAcceptance: _cache[0] || (_cache[0] = ($event) => emit("clearAcceptance")),
          onResetAll: resetAllFilters
        }, null, 8, ["filters", "selectedFilters", "acceptanceValue", "getSelectedValue", "getValuePresentation"])) : (openBlock(), createBlock(ViewFiltersMobile, {
          key: 1,
          filters: unref(filters),
          selectedFilters: unref(selectedFilters),
          acceptanceValue: __props.acceptanceValue,
          getValuePresentation: unref(getValuePresentation),
          onApply: applyMobile,
          onReset: resetMobile,
          onOpen: _cache[1] || (_cache[1] = ($event) => emit("open")),
          onClose: _cache[2] || (_cache[2] = ($event) => emit("close")),
          onClearAcceptance: _cache[3] || (_cache[3] = ($event) => emit("clearAcceptance"))
        }, createSlots({ _: 2 }, [
          _ctx.$slots["mobile-trigger"] ? {
            name: "trigger",
            fn: withCtx((triggerProps) => [
              renderSlot(_ctx.$slots, "mobile-trigger", normalizeProps(guardReactiveProps(triggerProps)))
            ]),
            key: "0"
          } : void 0
        ]), 1032, ["filters", "selectedFilters", "acceptanceValue", "getValuePresentation"]))
      ]);
    };
  }
});
const _hoisted_1$2 = {
  key: 2,
  class: "categories-item-children"
};
const _sfc_main$3 = /* @__PURE__ */ defineComponent({
  __name: "PageViewCategoriesItem",
  props: {
    category: {},
    isAutoPartsCategory: { type: Boolean, default: false },
    isChild: { type: Boolean, default: false },
    selectOnClick: { type: Boolean, default: false },
    depth: { default: 1 },
    basePath: { default: "catalog" }
  },
  emits: ["select"],
  setup(__props, { emit: __emit }) {
    const emit = __emit;
    const catalogUrl = computed(() => {
      if (!__props.category.fullpath) return "";
      const prefix = String(__props.basePath || "catalog").replace(/^\/+|\/+$/g, "");
      return `/${prefix}/${__props.category.fullpath}/`;
    });
    const title = computed(() => __props.category.name || __props.category.description || "");
    const hasNestedChildren = computed(
      () => Boolean(__props.category.children?.length) && !__props.isAutoPartsCategory
    );
    const titleClass = computed(() => {
      if (__props.isChild) {
        return "title-h3-cardname-primary";
      }
      if (hasNestedChildren.value) {
        return "title-h3-tab-head";
      }
      return "title-h3-cardname-primary";
    });
    return (_ctx, _cache) => {
      const _component_PageViewCategoriesItem = resolveComponent("PageViewCategoriesItem", true);
      return openBlock(), createElementBlock("div", {
        class: normalizeClass(["categories-item", {
          "categories-item--child": __props.isChild,
          "categories-item--deep": __props.depth >= 3
        }])
      }, [
        __props.selectOnClick ? (openBlock(), createElementBlock("button", {
          key: 0,
          type: "button",
          class: "categories-item-hit",
          onClick: _cache[0] || (_cache[0] = ($event) => emit("select", __props.category))
        }, [
          createBaseVNode("div", {
            class: normalizeClass(["categories-item-element", unref(titleClass)])
          }, toDisplayString(unref(title)), 3)
        ])) : (openBlock(), createBlock(_sfc_main$f, {
          key: 1,
          class: "disable-styles",
          url: unref(catalogUrl),
          disableStyles: ""
        }, {
          default: withCtx(() => [
            createBaseVNode("div", {
              class: normalizeClass(["categories-item-element", unref(titleClass)])
            }, toDisplayString(unref(title)), 3)
          ]),
          _: 1
        }, 8, ["url"])),
        unref(hasNestedChildren) ? (openBlock(), createElementBlock("div", _hoisted_1$2, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(__props.category.children, (child) => {
            return openBlock(), createBlock(_component_PageViewCategoriesItem, {
              key: child.id,
              category: child,
              isChild: true,
              selectOnClick: __props.selectOnClick,
              depth: __props.depth + 1,
              basePath: __props.basePath,
              onSelect: _cache[1] || (_cache[1] = ($event) => emit("select", $event))
            }, null, 8, ["category", "selectOnClick", "depth", "basePath"]);
          }), 128))
        ])) : createCommentVNode("", true)
      ], 2);
    };
  }
});
const PageViewCategoriesItem = /* @__PURE__ */ _export_sfc(_sfc_main$3, [["__scopeId", "data-v-383970af"]]);
const _hoisted_1$1 = {
  key: 0,
  class: "categories"
};
const _hoisted_2$1 = {
  key: 0,
  class: "categories-list"
};
const AUTO_PARTS_CATEGORY_ID = 254;
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  __name: "PageViewCategories",
  props: {
    category: {},
    isAutoPartsCategory: { type: Boolean, default: false },
    selectOnClick: { type: Boolean, default: false },
    basePath: { default: "catalog" }
  },
  emits: ["select"],
  setup(__props, { emit: __emit }) {
    const emit = __emit;
    const hideNestedChildren = computed(
      () => __props.isAutoPartsCategory || __props.category?.id === AUTO_PARTS_CATEGORY_ID
    );
    return (_ctx, _cache) => {
      return __props.category?.children?.length ? (openBlock(), createElementBlock("div", _hoisted_1$1, [
        _cache[1] || (_cache[1] = createBaseVNode("div", { class: "categories-title title-h3-tab-head" }, "Категории", -1)),
        __props.category?.children?.length ? (openBlock(), createElementBlock("div", _hoisted_2$1, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(__props.category.children, (child) => {
            return openBlock(), createBlock(PageViewCategoriesItem, {
              key: child.id,
              category: child,
              isAutoPartsCategory: unref(hideNestedChildren),
              selectOnClick: __props.selectOnClick,
              basePath: __props.basePath,
              depth: 1,
              onSelect: _cache[0] || (_cache[0] = ($event) => emit("select", $event))
            }, null, 8, ["category", "isAutoPartsCategory", "selectOnClick", "basePath"]);
          }), 128))
        ])) : createCommentVNode("", true)
      ])) : createCommentVNode("", true);
    };
  }
});
const PageViewCategories = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["__scopeId", "data-v-92f1683b"]]);
const _imports_0 = publicAssetsURL("/icons/filters-icon_black.svg");
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "Sorter",
  props: /* @__PURE__ */ mergeModels({
    options: {},
    title: {}
  }, {
    "sort": { required: true },
    "sortModifiers": {}
  }),
  emits: ["update:sort"],
  setup(__props) {
    const SorterDesktop = defineAsyncComponent(() => __vitePreload(() => import("./SorterDesktop-BH32samC.js"), true ? __vite__mapDeps([20,21,1,2,22,23,24,25]) : void 0, import.meta.url));
    const SorterMobile = defineAsyncComponent(() => __vitePreload(() => import("./SorterMobile-DL-ao9Iq.js"), true ? __vite__mapDeps([26,21,1,2,22,23,27]) : void 0, import.meta.url));
    const sort = useModel(__props, "sort");
    const componentByDevice = computed(() => useDevice().isMobile ? SorterMobile : SorterDesktop);
    return (_ctx, _cache) => {
      return openBlock(), createBlock(resolveDynamicComponent(unref(componentByDevice)), {
        sort: sort.value,
        "onUpdate:sort": _cache[0] || (_cache[0] = ($event) => sort.value = $event),
        options: __props.options,
        title: __props.title
      }, null, 40, ["sort", "options", "title"]);
    };
  }
});
const AppSorter = Object.assign(_sfc_main$1, { __name: "AppSorter" });
const SORT_OPTIONS = [
  {
    by: "popularity",
    type: "desc",
    name: "По популярности"
  },
  {
    by: "discount",
    type: "desc",
    name: "По размеру скидки"
  },
  {
    by: "price",
    type: "asc",
    name: "Сначала дешевле"
  },
  {
    by: "price",
    type: "desc",
    name: "Сначала дороже"
  }
];
const _hoisted_1 = { class: "page-content__view-method-params d-flex justify-content-xs-between align-items-center" };
const _hoisted_2 = { class: "d-flex flex-nowrap align-items-center order-select-wrapper" };
const _hoisted_3 = ["onClick"];
const _hoisted_4 = { class: "right-side d-xs-none d-md-block" };
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "PageViewCatalogToolbar",
  props: {
    sort: {},
    catalogView: {},
    showMobileViewFilters: { type: Boolean },
    viewFiltersPayload: {},
    viewFiltersLoader: { type: Function },
    viewFiltersReloadKey: {},
    viewFiltersSelectionSyncKey: {},
    availableFilters: {},
    locationContext: {},
    acceptanceValue: {}
  },
  emits: ["update:sort", "update:view", "changeFilters", "clearAcceptance"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const catalogViewOptions = [
      { value: "grid", label: "Сетка", icon: "control/grid" },
      { value: "list", label: "Список", icon: "control/list" }
    ];
    const currentSort = computed(() => props.sort ?? SORT_OPTIONS[0]);
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createBaseVNode("div", _hoisted_2, [
          createVNode(AppSorter, {
            sort: unref(currentSort),
            options: unref(SORT_OPTIONS),
            "onUpdate:sort": _cache[0] || (_cache[0] = ($event) => emit("update:sort", $event))
          }, null, 8, ["sort", "options"])
        ]),
        __props.showMobileViewFilters ? (openBlock(), createBlock(_sfc_main$4, {
          key: 0,
          initialPayload: __props.viewFiltersPayload || void 0,
          loader: __props.viewFiltersLoader,
          reloadKey: __props.viewFiltersReloadKey,
          selectionSyncKey: __props.viewFiltersSelectionSyncKey,
          availableFilters: __props.availableFilters || {},
          locationContext: __props.locationContext,
          acceptanceValue: __props.acceptanceValue,
          onChange: _cache[1] || (_cache[1] = ($event) => emit("changeFilters", $event)),
          onClearAcceptance: _cache[2] || (_cache[2] = ($event) => emit("clearAcceptance"))
        }, {
          "mobile-trigger": withCtx(({ open, activeCount }) => [
            createBaseVNode("div", {
              class: "body-badge-primary-sm d-lg-none open-mobile-filters-btn",
              onClick: withModifiers(($event) => {
                open();
                unref(ymGoal)("Filter mobile catalog");
              }, ["prevent"])
            }, [
              _cache[4] || (_cache[4] = createBaseVNode("img", {
                src: _imports_0,
                class: "mr5px",
                alt: ""
              }, null, -1)),
              _cache[5] || (_cache[5] = createTextVNode(" Фильтры ", -1)),
              withDirectives(createBaseVNode("span", { class: "open-mobile-filters-btn__count align-items-center justify-content-center" }, toDisplayString(activeCount), 513), [
                [vShow, activeCount]
              ])
            ], 8, _hoisted_3)
          ]),
          _: 1
        }, 8, ["initialPayload", "loader", "reloadKey", "selectionSyncKey", "availableFilters", "locationContext", "acceptanceValue"])) : createCommentVNode("", true),
        createBaseVNode("div", _hoisted_4, [
          createVNode(UiTabs, {
            view: __props.catalogView,
            views: catalogViewOptions,
            "onUpdate:view": _cache[3] || (_cache[3] = ($event) => emit("update:view", $event))
          }, null, 8, ["view"])
        ])
      ]);
    };
  }
});
function isRecord(value) {
  return typeof value === "object" && value !== null;
}
function asQuery(value) {
  return isRecord(value) && !Array.isArray(value) ? value : {};
}
function asStringArray(value) {
  if (Array.isArray(value)) {
    return value.map(String).filter(Boolean);
  }
  if (typeof value === "string" && value) return [value];
  return [];
}
function asNumberArray(value) {
  return (Array.isArray(value) ? value : []).map((item) => Number(item)).filter(Number.isFinite);
}
function filterValues(item) {
  if (isRangeFilter(item)) return [];
  return item.values.map((value) => ({
    id: value.id,
    slug: value.slug
  }));
}
function idsBySlugs(values, slugs) {
  const wanted = new Set(slugs);
  return values.filter(({ slug }) => wanted.has(slug)).map(({ id }) => id);
}
function isCatalogPropertyPathResolved(propertyPath, filters) {
  const filtersBySlug = new Map(
    filters.flatMap((item) => {
      if (isRangeFilter(item) || !item.slug) return [];
      return [[item.slug, item]];
    })
  );
  return Object.entries(propertyPath).every(([filterSlug, valueSlugs]) => {
    const filter = filtersBySlug.get(filterSlug);
    if (!filter) return false;
    const known = new Set(filter.values.map((value) => value.slug));
    return valueSlugs.every((valueSlug2) => known.has(valueSlug2));
  });
}
function createSelectedFiltersFromCatalogUrl(filters, input) {
  const selected = {};
  const query = asQuery(input.parsedQuery);
  const propertyPath = input.propertyPath ?? {};
  const queryProperties = asQuery(query.properties);
  const queryRanges = asQuery(query.ranges);
  const queryPropertyRanges = asQuery(queryRanges.properties);
  if (input.fastPickup) selected[FILTER_IDS.fastPickup] = true;
  if (input.storeIds?.length) {
    selected[FILTER_IDS.departments] = [...input.storeIds];
  }
  const queryPrice = asQuery(queryRanges.price);
  const priceMin = input.priceRange?.min ?? queryPrice.min;
  const priceMax = input.priceRange?.max ?? queryPrice.max;
  if (priceMin !== void 0 && priceMax !== void 0 && priceMin !== "" && priceMax !== "") {
    const from = Number(priceMin);
    const to = Number(priceMax);
    if (Number.isFinite(from) && Number.isFinite(to)) {
      selected[FILTER_IDS.price] = { from, to };
    }
  }
  filters.forEach((item) => {
    const values = filterValues(item);
    const type = item.type;
    const slug = isRangeFilter(item) ? "" : item.slug ?? "";
    if (item.id === FILTER_IDS.brands) {
      const fromPath = idsBySlugs(values, input.brandSlugs ?? []);
      const fromQuerySlugs = idsBySlugs(values, asStringArray(query.brands));
      const fromQueryIds = asNumberArray(query.brand_ids).filter((id) => values.some((value) => value.id === id));
      const ids2 = [.../* @__PURE__ */ new Set([...fromPath, ...fromQuerySlugs, ...fromQueryIds])];
      if (ids2.length) selected[item.id] = ids2;
      return;
    }
    if (item.id === FILTER_IDS.promotions) {
      if (input.sale || query.sale) {
        const ids3 = values.map(({ id }) => id);
        if (ids3.length) selected[item.id] = ids3;
        return;
      }
      const ids2 = asNumberArray(query.promotions).filter((id) => values.some((value) => value.id === id));
      if (ids2.length) selected[item.id] = ids2;
      return;
    }
    if (item.id === FILTER_IDS.equipments) {
      const ids2 = asNumberArray(query.equipments).filter((id) => values.some((value) => value.id === id));
      if (ids2.length) selected[item.id] = ids2;
      return;
    }
    if (item.id === FILTER_IDS.price || item.id === FILTER_IDS.fastPickup || item.id === FILTER_IDS.departments) {
      return;
    }
    const rangeQuery = queryPropertyRanges[item.id] ?? queryPropertyRanges[String(item.id)];
    if (isRangeFilter(item) && isRecord(rangeQuery)) {
      const from = Number(rangeQuery.min);
      const to = Number(rangeQuery.max);
      if (Number.isFinite(from) && Number.isFinite(to)) {
        selected[item.id] = { from, to };
      }
      return;
    }
    const pathSlugs = slug ? asStringArray(propertyPath[slug]) : [];
    const querySlugs = asStringArray(
      queryProperties[item.id] ?? queryProperties[String(item.id)]
    );
    const slugs = [...pathSlugs, ...querySlugs];
    if (type === "toggle") {
      if (pathSlugs.length || querySlugs.length || queryProperties[item.id] === true) {
        selected[item.id] = true;
      }
      return;
    }
    const ids = idsBySlugs(values, slugs);
    if (ids.length) selected[item.id] = ids;
  });
  return selected;
}
export {
  PageViewCategories as P,
  SORT_OPTIONS as S,
  ViewStickySidebar as V,
  _sfc_main$4 as _,
  isSelectedRange as a,
  _sfc_main as b,
  createSelectedFiltersFromCatalogUrl as c,
  isCatalogPropertyPathResolved as d,
  isFacetCombinationAllowed as e,
  getSelectedFacetIds as f,
  getSelectedValueIds as g,
  buildCatalogFilterLocation as h,
  isRangeFilter as i,
  buildFilterQueryObject as j,
  buildFrontQueryParams as k,
  ViewFiltersPanel as l,
  selectedValueIdsToSlugs as s
};
