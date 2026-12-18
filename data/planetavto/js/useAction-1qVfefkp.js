!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "99edf2c1-6032-435a-8e39-4e2abd956c68", e._sentryDebugIdIdentifier = "sentry-dbid-99edf2c1-6032-435a-8e39-4e2abd956c68");
  } catch (e2) {
  }
})();
import { a_ as _export_sfc, b1 as openBlock, b2 as createElementBlock, b3 as createBaseVNode, bw as renderSlot, bB as normalizeClass, cK as useUserStore, cM as useComparisonStore, bd as computed } from "./entry-BT7JN4QJ.js";
const _sfc_main = {
  __name: "CommonUIItemAction",
  props: {
    active: {
      type: Boolean,
      default: false
    },
    action: {
      type: Function,
      default: null
    },
    ignoreCSSActive: {
      type: Boolean,
      default: false
    },
    size: {
      type: String,
      default: "medium",
      validator: (value) => ["medium", "small"].includes(value)
    },
    withoutPadding: {
      type: Boolean,
      default: false
    },
    isGrayBackground: {
      type: Boolean,
      default: false
    }
  },
  emits: ["click"],
  setup(__props, { emit: __emit }) {
    const emit = __emit;
    const props = __props;
    const onClick = () => {
      if (props.action) {
        props.action();
      } else {
        emit("click");
      }
    };
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("button", {
        class: normalizeClass(["item-action", { "without-padding": __props.withoutPadding }]),
        onClick
      }, [
        createBaseVNode("span", {
          class: normalizeClass([
            `item-action__icon item-action__icon_${__props.size}`,
            {
              "is-active": __props.active,
              "is-ignore-active": __props.ignoreCSSActive,
              "is-grey-background": __props.isGrayBackground
            }
          ])
        }, [
          renderSlot(_ctx.$slots, "default", {}, void 0, true)
        ], 2)
      ], 2);
    };
  }
};
const ItemAction = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-72c516bd"]]);
function useAction(product) {
  const userStore = useUserStore();
  const comparisonStore = useComparisonStore();
  const userWishlist = computed(() => userStore.wishlist);
  const comparison = computed(() => comparisonStore.comparison);
  const addToWishlist = (product2) => userStore.addToWishlist(product2);
  const deleteFromWishlist = (id) => userStore.deleteFromWishlist(id);
  const toggleProductToCompare = (payload) => comparisonStore.toggleProductToCompare(payload);
  const inWishlist = computed({
    get: () => {
      if (userWishlist.value?.length && product?.id) {
        return userWishlist.value.some((item) => item.id === product.id);
      }
      return false;
    },
    set: (product2) => {
      inWishlist.value ? deleteFromWishlist(product2.id) : addToWishlist(product2);
    }
  });
  const inCompareList = computed({
    get: () => {
      return !!comparison.value?.productIds?.includes(product.id);
    },
    set: (product2) => {
      return toggleProductToCompare(product2.id);
    }
  });
  const isProductInsideComparison = computed(() => {
    return !!comparison.value?.productIds?.includes(product.id);
  });
  return {
    inWishlist,
    inCompareList,
    isProductInsideComparison,
    toggleProductToCompare
  };
}
export {
  ItemAction as I,
  useAction as u
};
