!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "7c17f049-4c5a-459c-9bc1-a2fed419de53", e._sentryDebugIdIdentifier = "sentry-dbid-7c17f049-4c5a-459c-9bc1-a2fed419de53");
  } catch (e2) {
  }
})();
import { a_ as _export_sfc, bi as onMounted, bV as onBeforeUnmount, b1 as openBlock, b2 as createElementBlock, b3 as createBaseVNode, bw as renderSlot, bW as withModifiers, b0 as unref, bB as normalizeClass, bp as ref, cj as nextTick } from "./entry-BT7JN4QJ.js";
import { a as ScrollSnapDraggable, S as ScrollSnapSlider } from "./index-BnLpXmhS.js";
const _hoisted_1 = { class: "snap-slider" };
const _sfc_main = {
  __name: "CommonContentSnapSlider",
  props: {
    draggable: {
      type: Boolean,
      default: false
    },
    sliderButton: {
      type: Boolean,
      default: true
    },
    buttonSize: {
      type: String,
      default: "md"
    }
  },
  emits: ["change-slide"],
  setup(__props, { emit: __emit }) {
    const emit = __emit;
    const props = __props;
    let timer = null;
    const slider = ref(null);
    const scrollSnapSlider = ref(null);
    const controlPrev = ref(null);
    const controlNext = ref(null);
    onMounted(() => {
      nextTick(() => {
        const sliderMultiElement = scrollSnapSlider.value;
        const options = [];
        if (props.draggable) {
          options.push(new ScrollSnapDraggable());
        }
        if (sliderMultiElement) {
          slider.value = new ScrollSnapSlider({ element: sliderMultiElement }).with(options);
          nextTick(() => {
            timer = setTimeout(() => {
              slider.value?.slideTo(0);
              updateArrows();
            }, 200);
          });
        }
      });
    });
    onBeforeUnmount(() => {
      clearTimeout(timer);
      timer = null;
    });
    const changeSlide = (slideIndex) => {
      requestAnimationFrame(() => {
        slider.value?.slideTo(slideIndex);
      });
    };
    const updateArrows = () => {
      if (!props.sliderButton) return;
      emit("change-slide", slider.value);
      const a = scrollSnapSlider.value.scrollLeft;
      const b = scrollSnapSlider.value.offsetWidth;
      const c = slider.value.itemSize;
      const d = scrollSnapSlider.value.scrollWidth;
      if (controlPrev.value && scrollSnapSlider.value) {
        controlPrev.value.classList.toggle("snap-slider__control--disabled", a === 0);
      }
      if (controlNext.value && scrollSnapSlider.value) {
        controlNext.value.classList.toggle(
          "snap-slider__control--disabled",
          a + b === d || a + b < d && a + b > d - c / 2
        );
      }
    };
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createBaseVNode("div", {
          ref_key: "scrollSnapSlider",
          ref: scrollSnapSlider,
          class: "scroll-snap-slider",
          onSlideStop: updateArrows
        }, [
          renderSlot(_ctx.$slots, "default", {}, void 0, true)
        ], 544),
        createBaseVNode("div", {
          ref_key: "controlPrev",
          ref: controlPrev,
          class: normalizeClass(["snap-slider__control snap-slider__control--prev snap-slider__control--disabled", [{ "snap-slider__control--md": props.buttonSize === "md" }, { "snap-slider__control--sm": props.buttonSize === "sm" }]]),
          onClick: _cache[0] || (_cache[0] = withModifiers(($event) => changeSlide(unref(slider).state.slide - 1), ["stop"]))
        }, [..._cache[2] || (_cache[2] = [
          createBaseVNode("svg", {
            xmlns: "http://www.w3.org/2000/svg",
            width: "24",
            height: "24",
            viewBox: "0 0 24 24",
            fill: "none"
          }, [
            createBaseVNode("path", {
              "fill-rule": "evenodd",
              "clip-rule": "evenodd",
              d: "M4 12L10.7071 18.7071C11.0976 19.0976 11.7308 19.0976 12.1213 18.7071C12.5118 18.3166 12.5118 17.6834 12.1213 17.2929L7.82821 13H17.4142V11H7.83021L12.1213 6.70711C12.5118 6.31658 12.5118 5.68342 12.1213 5.29289C11.7308 4.90237 11.0976 4.90237 10.7071 5.29289L4 12ZM19.4142 12C19.4142 12.5523 19.8619 13 20.4142 13C20.9665 13 21.4142 12.5523 21.4142 12C21.4142 11.4477 20.9665 11 20.4142 11C19.8619 11 19.4142 11.4477 19.4142 12Z",
              fill: "#1D42C2"
            })
          ], -1)
        ])], 2),
        createBaseVNode("div", {
          ref_key: "controlNext",
          ref: controlNext,
          class: normalizeClass(["snap-slider__control snap-slider__control--next snap-slider__control--disabled", [{ "snap-slider__control--md": props.buttonSize === "md" }, { "snap-slider__control--sm": props.buttonSize === "sm" }]]),
          onClick: _cache[1] || (_cache[1] = withModifiers(($event) => changeSlide(unref(slider).state.slide + 1), ["stop"]))
        }, [..._cache[3] || (_cache[3] = [
          createBaseVNode("svg", {
            xmlns: "http://www.w3.org/2000/svg",
            width: "24",
            height: "24",
            viewBox: "0 0 24 24",
            fill: "none"
          }, [
            createBaseVNode("path", {
              "fill-rule": "evenodd",
              "clip-rule": "evenodd",
              d: "M13.2929 6.70711L17.5858 11H8V13H17.5858L13.2929 17.2929C12.9024 17.6834 12.9024 18.3166 13.2929 18.7071C13.6834 19.0976 14.3166 19.0976 14.7071 18.7071L21.4142 12L14.7071 5.29289C14.3166 4.90237 13.6834 4.90237 13.2929 5.29289C12.9024 5.68342 12.9024 6.31658 13.2929 6.70711ZM6 12C6 11.4477 5.55228 11 5 11C4.44772 11 4 11.4477 4 12C4 12.5523 4.44772 13 5 13C5.55228 13 6 12.5523 6 12Z",
              fill: "#1D42C2"
            })
          ], -1)
        ])], 2)
      ]);
    };
  }
};
const SnapSlider = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-869515de"]]);
export {
  SnapSlider as S
};
