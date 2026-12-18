!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "305273ec-1714-4d77-979f-abb2745464f9", e._sentryDebugIdIdentifier = "sentry-dbid-305273ec-1714-4d77-979f-abb2745464f9");
  } catch (e2) {
  }
})();
import UiLoader from "./UiLoader-DCAXISIo.js";
import { _ as _sfc_main$2 } from "./UiCheckbox-CGMP2rED.js";
import { a_ as _export_sfc, b0 as unref, b1 as openBlock, b2 as createElementBlock, bl as Fragment, bm as renderList, bB as normalizeClass, be as createBlock, b4 as createCommentVNode, b3 as createBaseVNode, bb as toDisplayString, bd as computed, b9 as createVNode, bI as watch, bp as ref } from "./entry-BT7JN4QJ.js";
const _hoisted_1$1 = {
  key: 0,
  class: "list-empty title-h3-cardname-secondary"
};
const _hoisted_2$1 = {
  key: 1,
  class: "list"
};
const _hoisted_3 = ["onClick"];
const _hoisted_4 = {
  key: 0,
  class: "list-item__description body-badge-primary-sm"
};
const _hoisted_5 = { class: "list-item__header body-badge-primary-sm" };
const _hoisted_6 = ["onClick"];
const _sfc_main$1 = {
  __name: "UiSelectList",
  props: {
    options: {
      type: Array,
      default: () => [{ id: "", label: "List Option" }]
    },
    type: {
      type: String,
      default: "basic",
      validator: (value) => ["basic", "multiple", "group"].includes(value)
    },
    withCheckbox: {
      type: Boolean,
      default: false
    },
    labelKey: {
      type: String,
      default: "label"
    },
    modelValue: {
      type: [Object, Array],
      default: null
    },
    valueKey: {
      type: String,
      default: "id"
    },
    searchValue: {
      type: String,
      default: ""
    }
  },
  emits: ["update:modelValue"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const searchQuery = computed(() => props.searchValue.trim().toLowerCase());
    const visibleOptions = computed(() => {
      if (!searchQuery.value) {
        return props.options;
      }
      return props.options.filter((option) => {
        const label = String(option?.[props.labelKey] ?? "").toLowerCase();
        const group = String(option?.group ?? "").toLowerCase();
        return label.includes(searchQuery.value) || group.includes(searchQuery.value);
      });
    });
    const isSearchEmpty = computed(() => Boolean(searchQuery.value) && visibleOptions.value.length === 0);
    const listItems = computed(() => {
      switch (props.type) {
        case "basic":
        case "multiple":
          return visibleOptions.value;
        case "group":
          return visibleOptions.value.reduce((acc, cur) => {
            if (cur.group) {
              if (acc[cur.group]) {
                acc[cur.group].push(cur);
              } else {
                acc[cur.group] = [cur];
              }
            } else {
              if (acc.default) {
                acc.default.push(cur);
              } else {
                acc.default = [cur];
              }
            }
            return acc;
          }, {});
        default:
          return visibleOptions.value;
      }
    });
    const emit = __emit;
    const isSelected = (listItem) => {
      const value = props.modelValue;
      const key = props.valueKey;
      if (!value) return false;
      if (Array.isArray(value)) return value.some((el) => el?.[key] === listItem?.[key]);
      if (typeof value === "object") return value?.[key] === listItem?.[key];
      return false;
    };
    const check = (listItem) => {
      const isMultiSelect = props.type === "multiple" || props.type === "group";
      const key = props.valueKey;
      if (isMultiSelect) {
        const current = Array.isArray(props.modelValue) ? props.modelValue : [];
        const exists = current.some((el) => el?.[key] === listItem?.[key]);
        const next = exists ? current.filter((el) => el?.[key] !== listItem?.[key]) : [...current, listItem];
        emit("update:modelValue", next);
      } else {
        emit("update:modelValue", listItem);
      }
    };
    return (_ctx, _cache) => {
      return unref(isSearchEmpty) ? (openBlock(), createElementBlock("p", _hoisted_1$1, " Ничего не найдено ")) : (openBlock(), createElementBlock("div", _hoisted_2$1, [
        Array.isArray(unref(listItems)) ? (openBlock(true), createElementBlock(Fragment, { key: 0 }, renderList(unref(listItems), (listItem) => {
          return openBlock(), createElementBlock("div", {
            key: listItem[__props.valueKey],
            class: normalizeClass(["list-item title-h3-cardname-secondary", [{ "list-item--checked": isSelected(listItem) }]]),
            onClick: ($event) => check(listItem)
          }, [
            props.withCheckbox && props.type === "multiple" ? (openBlock(), createBlock(_sfc_main$2, {
              key: 0,
              modelValue: isSelected(listItem),
              checkbox: { id: listItem[__props.valueKey], label: "", disabled: false, error: false },
              size: "md",
              style: { "pointer-events": "none" }
            }, null, 8, ["modelValue", "checkbox"])) : createCommentVNode("", true),
            createBaseVNode("div", null, [
              createBaseVNode("div", null, toDisplayString(listItem[props.labelKey]), 1),
              props.type === "multiple" ? (openBlock(), createElementBlock("div", _hoisted_4, toDisplayString(listItem.description), 1)) : createCommentVNode("", true)
            ])
          ], 10, _hoisted_3);
        }), 128)) : (openBlock(true), createElementBlock(Fragment, { key: 1 }, renderList(unref(listItems), (values, key) => {
          return openBlock(), createElementBlock("div", { key }, [
            createBaseVNode("div", _hoisted_5, toDisplayString(key), 1),
            (openBlock(true), createElementBlock(Fragment, null, renderList(values, (listItem) => {
              return openBlock(), createElementBlock("div", {
                key: listItem[__props.valueKey],
                class: normalizeClass(["list-item", [{ "list-item--checked": isSelected(listItem) }]]),
                onClick: ($event) => check(listItem)
              }, [
                props.withCheckbox ? (openBlock(), createBlock(_sfc_main$2, {
                  key: 0,
                  modelValue: isSelected(listItem),
                  checkbox: { id: listItem[__props.valueKey], label: "", disabled: false, error: false },
                  size: "md",
                  style: { "pointer-events": "none" }
                }, null, 8, ["modelValue", "checkbox"])) : createCommentVNode("", true),
                createBaseVNode("div", null, toDisplayString(listItem[props.labelKey]), 1)
              ], 10, _hoisted_6);
            }), 128))
          ]);
        }), 128))
      ]));
    };
  }
};
const UiSelectList = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["__scopeId", "data-v-58bbe11d"]]);
const _hoisted_1 = {
  key: 0,
  class: "select-dropdown-body__loader"
};
const _hoisted_2 = {
  key: 1,
  class: "select-dropdown-body__empty title-h3-cardname-secondary"
};
const _sfc_main = {
  __name: "UiSelectDropdownBody",
  props: {
    loading: {
      type: Boolean,
      default: false
    },
    remote: {
      type: Boolean,
      default: false
    },
    searchValue: {
      type: String,
      default: ""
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
      default: "basic"
    },
    valueKey: {
      type: String,
      default: "id"
    },
    labelKey: {
      type: String,
      default: "label"
    },
    modelValue: {
      type: [Object, Array],
      default: null
    }
  },
  emits: ["update:modelValue"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const selectedLabel = computed(() => {
      const value = props.modelValue;
      if (!value || Array.isArray(value) || typeof value !== "object") {
        return "";
      }
      return String(value[props.labelKey] ?? "");
    });
    const query = computed(() => String(props.searchValue ?? "").trim());
    const isCurrentSelectionQuery = computed(() => {
      return Boolean(query.value && selectedLabel.value && query.value === selectedLabel.value);
    });
    const emptyRemoteMessage = computed(() => {
      if (!query.value) {
        return "Начните вводить для поиска";
      }
      if (isCurrentSelectionQuery.value) {
        return "Измените запрос для нового поиска";
      }
      return "Ничего не найдено";
    });
    return (_ctx, _cache) => {
      return __props.loading ? (openBlock(), createElementBlock("div", _hoisted_1, [
        createVNode(UiLoader, { size: "sm" })
      ])) : __props.remote && !__props.options.length ? (openBlock(), createElementBlock("p", _hoisted_2, toDisplayString(unref(emptyRemoteMessage)), 1)) : __props.options.length ? (openBlock(), createBlock(UiSelectList, {
        key: 2,
        modelValue: __props.modelValue,
        valueKey: __props.valueKey,
        options: __props.options,
        withCheckbox: __props.withCheckbox,
        type: __props.type,
        labelKey: __props.labelKey,
        searchValue: __props.remote ? "" : __props.searchValue,
        "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => emit("update:modelValue", $event))
      }, null, 8, ["modelValue", "valueKey", "options", "withCheckbox", "type", "labelKey", "searchValue"])) : createCommentVNode("", true);
    };
  }
};
const UiSelectDropdownBody = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-cf6f007b"]]);
const useSelectShell = (props, modelValue, searchValue, options = {}) => {
  const isOpen = ref(false);
  const openOnQueryChange = options.openOnQueryChange ?? true;
  const hasSelected = computed(() => {
    const value = modelValue.value;
    if (!value) return false;
    if (Array.isArray(value)) return value.length > 0;
    if (typeof value === "object") return Boolean(value[props.valueKey]);
    return false;
  });
  const isSearchEnabled = computed(() => {
    if (!props.searchable) {
      return false;
    }
    if (props.remote || props.type === "multiple" || props.type === "group") {
      return true;
    }
    return !hasSelected.value;
  });
  const selectedString = computed(() => {
    const value = modelValue.value;
    if (Array.isArray(value)) {
      if (!value.length) return props.placeholder;
      const str = value.map((el) => el?.[props.labelKey]).filter(Boolean).join(", ");
      return str || props.placeholder;
    }
    if (value && typeof value === "object") {
      return String(value?.[props.labelKey] ?? props.placeholder);
    }
    return props.placeholder;
  });
  const fontClass = computed(() => {
    if (props.size === "l") {
      return "title-h3-cardname-primary";
    }
    return "title-h3-cardname-secondary";
  });
  const classes = computed(() => [
    "select",
    `select--size-${props.size}`,
    `select--variant-${props.variant}`,
    {
      "select--open": isOpen.value,
      "select--disabled": props.disabled,
      "select--searchable": isSearchEnabled.value,
      "select--error": props.error
    },
    fontClass.value
  ]);
  const toggleOpen = () => {
    if (props.disabled) {
      return;
    }
    if (!isOpen.value && !props.searchable && !props.options.length) {
      return;
    }
    isOpen.value = !isOpen.value;
  };
  const openContent = () => {
    if (props.disabled || isOpen.value) {
      return;
    }
    if (!props.searchable && !props.options.length) {
      return;
    }
    isOpen.value = true;
  };
  const onTriggerClick = () => {
    if (isSearchEnabled.value) {
      openContent();
      return;
    }
    toggleOpen();
  };
  watch(searchValue, (query) => {
    if (!openOnQueryChange || !props.searchable || props.disabled || !String(query ?? "").trim()) {
      return;
    }
    if (hasSelected.value) {
      const value = modelValue.value;
      const selectedLabel = Array.isArray(value) ? value.map((el) => el?.[props.labelKey]).join(", ") : String(value?.[props.labelKey] ?? "");
      if (query === selectedLabel) {
        return;
      }
    }
    openContent();
  });
  watch(
    modelValue,
    (value) => {
      if (!props.searchable || searchValue.value) {
        return;
      }
      if (!value || Array.isArray(value) || typeof value !== "object") {
        return;
      }
      const label = String(value[props.labelKey] ?? "");
      if (label) {
        searchValue.value = label;
      }
    },
    { immediate: true }
  );
  const closeContent = () => {
    if (!isOpen.value) {
      return;
    }
    isOpen.value = false;
  };
  const onCheck = (value) => {
    modelValue.value = value;
    if (props.searchable) {
      if (value && typeof value === "object" && !Array.isArray(value)) {
        searchValue.value = String(value[props.labelKey] ?? "");
      }
    }
    if (props.closeOnChecked) {
      closeContent();
    }
  };
  const clear = () => {
    if (props.disabled || !hasSelected.value) {
      return;
    }
    modelValue.value = Array.isArray(modelValue.value) ? [] : null;
    searchValue.value = "";
    closeContent();
  };
  return {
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
  };
};
export {
  UiSelectDropdownBody as U,
  useSelectShell as u
};
