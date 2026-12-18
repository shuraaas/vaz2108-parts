!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "58669193-4252-41f7-b8ec-bebe29e2ee75", e._sentryDebugIdIdentifier = "sentry-dbid-58669193-4252-41f7-b8ec-bebe29e2ee75");
  } catch (e2) {
  }
})();
import { bi as onMounted, b1 as openBlock, b2 as createElementBlock, b3 as createBaseVNode, bB as normalizeClass, b0 as unref, bw as renderSlot, bp as ref, cG as debounce } from "./entry-BT7JN4QJ.js";
const _sfc_main = {
  __name: "CommonHorizontalScrollBlock",
  props: {
    withBorderBg: {
      type: Boolean,
      default: false
    }
  },
  setup(__props) {
    const props = __props;
    const startX = ref(0);
    const canDrag = ref(false);
    const prevScrollX = ref(0);
    const isPrevent = ref(false);
    const scrollBlock = ref(null);
    const scrollActions = ref(null);
    const scrollActionsLine = ref(null);
    const onChangeDebounced = debounce((e) => {
      scrollActionsHandler(e);
    }, 100);
    onMounted(() => {
      setTimeout(() => {
        if (props.withBorderBg && scrollActions.value?.classList && scrollActionsLine?.value.offsetWidth && scrollActions.value?.offsetWidth) {
          if (scrollActionsLine.value.offsetWidth > scrollActions.value.offsetWidth) {
            scrollBlock.value.classList.add("horizontal-scroll-block__right-border");
          }
        }
      }, 22);
    });
    const scrollActionsHandler = ({ target }) => {
      if (!scrollActions.value?.classList) {
        return;
      }
      if (props.withBorderBg && target.scrollLeft > 5) {
        scrollBlock.value.classList.add("horizontal-scroll-block__left-border");
      } else {
        scrollBlock.value.classList.remove("horizontal-scroll-block__left-border");
      }
      if (props.withBorderBg && target.scrollWidth - target.offsetWidth > target.scrollLeft) {
        scrollBlock.value.classList.add("horizontal-scroll-block__right-border");
      } else {
        scrollBlock.value.classList.remove("horizontal-scroll-block__right-border");
      }
    };
    const onMouseDown = (e) => {
      const { pageX } = e;
      startX.value = pageX;
      canDrag.value = true;
      isPrevent.value = false;
      document.addEventListener("mouseup", onMouseUp);
    };
    const onMouseMove = (e) => {
      const { pageX } = e;
      if (canDrag.value && scrollActions.value) {
        scrollActions.value.scrollLeft = prevScrollX.value + startX.value - pageX;
        isPrevent.value = scrollActions.value.scrollLeft !== prevScrollX.value;
      }
    };
    const onMouseUp = (e) => {
      const { pageX } = e;
      startX.value = pageX;
      canDrag.value = false;
      if (scrollActions.value && scrollActions.value.scrollLeft !== prevScrollX.value) {
        setTimeout(() => {
          isPrevent.value = false;
        }, 100);
      } else {
        isPrevent.value = false;
      }
      if (scrollActions.value) {
        prevScrollX.value = scrollActions.value.scrollLeft;
      }
      document.removeEventListener("mouseup", onMouseUp);
    };
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        ref_key: "scrollBlock",
        ref: scrollBlock,
        class: "horizontal-scroll-block"
      }, [
        createBaseVNode("div", {
          ref_key: "scrollActions",
          ref: scrollActions,
          class: "horizontal-scroll-block__content",
          onMousedown: onMouseDown,
          onMousemove: onMouseMove,
          onScroll: _cache[0] || (_cache[0] = (...args) => unref(onChangeDebounced) && unref(onChangeDebounced)(...args))
        }, [
          createBaseVNode("div", {
            ref_key: "scrollActionsLine",
            ref: scrollActionsLine,
            class: normalizeClass(["horizontal-scroll-block__line", { "horizontal-scroll-block__line--prevent": unref(isPrevent) }])
          }, [
            renderSlot(_ctx.$slots, "default")
          ], 2)
        ], 544)
      ], 512);
    };
  }
};
export {
  _sfc_main as _
};
