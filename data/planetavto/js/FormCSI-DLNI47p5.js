const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./AsideComponent-B0VxsTBq.js","./entry-BT7JN4QJ.js","./entry.DbKq0CpN.css","./_virtual_public-Ca3iWl4_.js","./_virtual_public-BajaPB4Q.js","./_virtual_public-CggNmTrd.js","./AsideComponent.DvmMG6Ad.css"])))=>i.map(i=>d[i]);
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "3d1f8296-eaef-4b2e-a3f3-d2e7dd1da6e6", e._sentryDebugIdIdentifier = "sentry-dbid-3d1f8296-eaef-4b2e-a3f3-d2e7dd1da6e6");
  } catch (e2) {
  }
})();
import { a_ as _export_sfc, b1 as openBlock, b2 as createElementBlock, bl as Fragment, bm as renderList, b3 as createBaseVNode, bb as toDisplayString, bI as watch, bi as onMounted, bV as onBeforeUnmount, bB as normalizeClass, b0 as unref, bL as normalizeStyle, b4 as createCommentVNode, bp as ref, bd as computed, b9 as createVNode, be as createBlock, b8 as useNuxtApp, bn as withCtx, bE as UiButton, bo as createTextVNode, bR as resolveDynamicComponent, cK as useUserStore, bt as defineAsyncComponent, bu as __vitePreload } from "./entry-BT7JN4QJ.js";
import ToggleItem from "./ToggleItem-DcikenAk.js";
const _hoisted_1$5 = { class: "radio-inputs" };
const _hoisted_2$4 = ["id", "name", "value", "disabled"];
const _hoisted_3$4 = ["for"];
const _sfc_main$5 = {
  __name: "CommonCsiRadioInputs",
  props: {
    value: { type: String, default: "" },
    inputs: { type: Array, default: () => [] }
  },
  setup(__props) {
    const props = __props;
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$5, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(props.inputs, (button, index) => {
          return openBlock(), createElementBlock("div", {
            key: index,
            class: "radio"
          }, [
            createBaseVNode("input", {
              id: `radio_${index}`,
              type: "radio",
              name: props.value,
              value: button,
              disabled: button.disabled,
              onChange: _cache[0] || (_cache[0] = ($event) => _ctx.$emit("change", $event.target.value)),
              onInput: _cache[1] || (_cache[1] = ($event) => _ctx.$emit("input", $event.target.value))
            }, null, 40, _hoisted_2$4),
            createBaseVNode("label", {
              for: `radio_${index}`
            }, [
              createBaseVNode("span", null, toDisplayString(button), 1)
            ], 8, _hoisted_3$4)
          ]);
        }), 128))
      ]);
    };
  }
};
const RadioInputs = /* @__PURE__ */ _export_sfc(_sfc_main$5, [["__scopeId", "data-v-eedd111d"]]);
const _hoisted_1$4 = ["innerHTML"];
const _hoisted_2$3 = {
  class: "rs-slider-line",
  draggable: "false"
};
const _hoisted_3$3 = {
  key: 0,
  class: "rs-slider-dot-value"
};
const _hoisted_4 = { class: "rs-slider-options" };
const _hoisted_5 = ["innerHTML"];
const _sfc_main$4 = {
  __name: "CommonCsiRangeSlider",
  props: {
    valueName: { type: String, default: "Like" },
    step: { type: Number, default: 1 },
    max: { type: Number, default: 10 },
    leftIcon: {
      type: String,
      default: ""
    },
    rightIcon: {
      type: String,
      default: ""
    },
    initValue: { type: Number, default: 0 }
  },
  emits: ["change"],
  setup(__props, { emit: __emit }) {
    const emit = __emit;
    const props = __props;
    const rangeValue = ref(0);
    const startClientX = ref(0);
    const canMove = ref(false);
    const moveValue = ref(0);
    const maxWidth = ref(0);
    const leftOffset = ref(0);
    const isTouched = ref(false);
    const redInt = ref(100);
    const limeInt = ref(65);
    const disabledAll = ref(false);
    const autoTimers = ref([]);
    const filled = ref(null);
    const dot = ref(null);
    const sliderRef = ref(null);
    watch(rangeValue, (newValue, oldValue) => {
      if (newValue !== oldValue) {
        limeInt.value = Math.round(100 * newValue / (props.max - 1));
        redInt.value = 100 - limeInt.value;
      }
    });
    onMounted(() => {
      window.addEventListener("resize", () => {
        if (sliderRef.value) {
          autoTimers.value.push(
            setTimeout(() => {
              maxWidth.value = sliderRef.value?.getBoundingClientRect().width / (props.max - 1);
              leftOffset.value = sliderRef.value?.getBoundingClientRect().left;
            }, 400)
          );
        }
      });
      autoTimers.value.push(
        setTimeout(() => {
          maxWidth.value = sliderRef.value ? sliderRef.value.getBoundingClientRect().width / (props.max - 1) : 0;
          if (sliderRef.value) {
            leftOffset.value = sliderRef.value.getBoundingClientRect().left;
          }
        }, 400)
      );
      if (props.initValue) {
        fastSlide(props.initValue);
      } else {
        autoSlides();
      }
    });
    onBeforeUnmount(() => {
      autoTimers.value.forEach((t) => clearTimeout(t));
    });
    const onMouseDown = (e) => {
      isTouched.value = true;
      if ("ontouchstart" in window && e.touches?.[0]) {
        e = e.touches[0];
      }
      canMove.value = true;
      startClientX.value = e.clientX;
      moveValue.value = e.clientX - leftOffset.value;
      document.documentElement.classList.add("cursor-grab");
      document.addEventListener("mouseup", onMouseUp);
      document.addEventListener("mousemove", onMouseMove);
      document.addEventListener("touchend", onMouseUp);
      document.addEventListener("touchmove", onMouseMove);
    };
    const onMouseUp = () => {
      canMove.value = false;
      emit("change", rangeValue.value + 1);
      document.documentElement.classList.remove("cursor-grab");
      document.removeEventListener("mouseup", onMouseUp);
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("touchmove", onMouseMove);
      document.removeEventListener("touchend", onMouseUp);
    };
    const onMouseMove = (e) => {
      if ("ontouchstart" in window && e.touches?.[0]) {
        e = e.touches[0];
      }
      if (canMove.value) {
        if (e.clientX - leftOffset.value > 0 && e.clientX - leftOffset.value < sliderRef.value?.getBoundingClientRect().width) {
          moveValue.value = Math.round(e.clientX - leftOffset.value);
          rangeValue.value = Math.round(moveValue.value / maxWidth.value);
        }
      }
    };
    const onClick = (e) => {
      isTouched.value = true;
      moveValue.value = Math.round(e.clientX - leftOffset.value);
      rangeValue.value = Math.round(moveValue.value / maxWidth.value);
      emit("change", rangeValue.value + 1);
      filled.value?.classList.add("transition-anime");
      dot.value?.classList.add("transition-anime");
      autoTimers.value.push(
        setTimeout(() => {
          filled.value?.classList.remove("transition-anime");
          dot.value?.classList.remove("transition-anime");
        }, 500)
      );
    };
    const fastSlide = (value) => {
      isTouched.value = true;
      filled.value?.classList.add("transition-anime");
      dot.value?.classList.add("transition-anime");
      rangeValue.value = value;
      autoTimers.value.push(
        setTimeout(() => {
          filled.value?.classList.remove("transition-anime");
          dot.value?.classList.remove("transition-anime");
        }, 500)
      );
    };
    const autoSlides = () => {
      disabledAll.value = true;
      filled.value?.classList.add("transition-anime-long");
      dot.value?.classList.add("transition-anime-long");
      rangeValue.value = Math.floor(Math.random() * (9 - 7 + 1)) + 7;
      isTouched.value = true;
      autoTimers.value.push(
        setTimeout(() => {
          rangeValue.value = 0;
        }, 1e3)
      );
      autoTimers.value.push(
        setTimeout(() => {
          filled.value?.classList.remove("transition-anime-long");
          dot.value?.classList.remove("transition-anime-long");
          isTouched.value = false;
          disabledAll.value = false;
        }, 1600)
      );
    };
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        ref: "rs",
        class: "rs",
        style: normalizeStyle({ pointerEvents: unref(disabledAll) ? "none" : "all" })
      }, [
        createBaseVNode("div", {
          style: normalizeStyle({ "--redint": unref(redInt) + "%" }),
          class: normalizeClass([[
            { "rs-left-icon--is-touched": unref(isTouched) },
            { "rs-left-icon--disable-colors": unref(redInt) < 10 }
          ], "rs-left-icon"]),
          innerHTML: __props.leftIcon,
          onClick: _cache[0] || (_cache[0] = ($event) => fastSlide(0))
        }, null, 14, _hoisted_1$4),
        createBaseVNode("div", {
          ref_key: "sliderRef",
          ref: sliderRef,
          class: "rs-slider",
          onClick
        }, [
          createBaseVNode("div", _hoisted_2$3, [
            createBaseVNode("div", {
              ref_key: "filled",
              ref: filled,
              draggable: "false",
              class: "rs-slider-filled",
              style: normalizeStyle({
                width: unref(canMove) ? unref(moveValue) + "px" : unref(rangeValue) * unref(maxWidth) + "px"
              })
            }, null, 4)
          ]),
          createBaseVNode("div", {
            ref_key: "dot",
            ref: dot,
            draggable: "false",
            class: "rs-slider-dot",
            style: normalizeStyle({
              left: unref(canMove) ? unref(moveValue) - 14 + "px" : unref(rangeValue) * unref(maxWidth) - 14 + "px"
            }),
            onMousedown: onMouseDown,
            onTouchstart: onMouseDown
          }, [
            unref(isTouched) ? (openBlock(), createElementBlock("div", _hoisted_3$3, toDisplayString(unref(rangeValue) + 1), 1)) : createCommentVNode("", true)
          ], 36),
          createBaseVNode("div", _hoisted_4, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(__props.max, (i) => {
              return openBlock(), createElementBlock("div", {
                key: i,
                class: "rs-slider-options__line",
                style: normalizeStyle({
                  left: `${i === __props.max ? (i - 1) * unref(maxWidth) - 3 : (i - 1) * unref(maxWidth)}px`
                })
              }, null, 4);
            }), 128))
          ])
        ], 512),
        createBaseVNode("div", {
          style: normalizeStyle({ "--limeint": unref(limeInt) + "%" }),
          class: normalizeClass([[
            { "rs-right-icon--is-touched": unref(isTouched) },
            { "rs-right-icon--disable-colors": unref(limeInt) < 10 }
          ], "rs-right-icon"]),
          innerHTML: __props.rightIcon,
          onClick: _cache[1] || (_cache[1] = ($event) => fastSlide(__props.max - 1))
        }, null, 14, _hoisted_5)
      ], 4);
    };
  }
};
const _hoisted_1$3 = { class: "textarea" };
const _hoisted_2$2 = ["value", "placeholder", "maxlength"];
const _hoisted_3$2 = { class: "textarea__counter" };
const _sfc_main$3 = {
  __name: "CommonCsiTextAreaWithCount",
  props: {
    modelValue: { type: String, default: "" },
    placeholder: { type: String, default: "Введите текст" },
    maxlength: { type: Number, default: 100 }
  },
  emits: ["update:modelValue", "change"],
  setup(__props, { emit: __emit }) {
    const emit = __emit;
    const props = __props;
    const count = computed(() => props.modelValue ? props.modelValue.length : 0);
    const onInput = (e) => {
      const val = e.target.value;
      emit("update:modelValue", val);
      emit("change", val);
    };
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$3, [
        createBaseVNode("textarea", {
          value: props.modelValue,
          placeholder: props.placeholder,
          maxlength: props.maxlength,
          onInput
        }, null, 40, _hoisted_2$2),
        createBaseVNode("div", _hoisted_3$2, toDisplayString(unref(count)) + " / " + toDisplayString(props.maxlength), 1)
      ]);
    };
  }
};
const _hoisted_1$2 = {
  key: 0,
  class: "csi-element__title"
};
const _hoisted_2$1 = { class: "csi-element__text csi-element__text--left" };
const _hoisted_3$1 = { class: "csi-element__text csi-element__text--right" };
const _sfc_main$2 = {
  __name: "CommonCsiFormElement",
  props: {
    item: {
      type: Object,
      default: () => {
      }
    },
    modelValue: {
      type: [String, Number, Boolean, Object, Array, null],
      default: null
    },
    showInnerTitle: {
      type: Boolean,
      default: false
    },
    componentType: {
      type: String,
      default: "RangeSlider",
      validator: (value) => ["RangeSlider", "RadioInputs", "Comment", "Toggle"].includes(value)
    }
  },
  emits: ["update:modelValue", "change"],
  setup(__props, { emit: __emit }) {
    const emit = __emit;
    const props = __props;
    const onChange = (e) => {
      emit("update:modelValue", e);
      emit("change", e);
    };
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        class: "csi-element",
        style: normalizeStyle({
          gridTemplateColumns: props.componentType === "RadioInputs" ? "1fr" : "1fr 1fr"
        })
      }, [
        props.componentType === "RangeSlider" ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
          props.showInnerTitle ? (openBlock(), createElementBlock("div", _hoisted_1$2, toDisplayString(props.item.title), 1)) : createCommentVNode("", true),
          createVNode(unref(_sfc_main$4), {
            class: "csi-element__slider",
            valueName: props.item.title,
            initValue: props.item.value,
            step: +props.item.options.step || 1,
            max: +props.item.options.max_value || 10,
            leftIcon: props.item.options.left_icon,
            rightIcon: props.item.options.right_icon,
            onChange
          }, null, 8, ["valueName", "initValue", "step", "max", "leftIcon", "rightIcon"]),
          createBaseVNode("div", _hoisted_2$1, toDisplayString(props.item.options.left_text), 1),
          createBaseVNode("div", _hoisted_3$1, toDisplayString(props.item.options.right_text), 1)
        ], 64)) : createCommentVNode("", true),
        __props.componentType === "RadioInputs" ? (openBlock(), createBlock(unref(RadioInputs), {
          key: 1,
          value: props.item.value,
          inputs: props.item.options.items,
          onChange
        }, null, 8, ["value", "inputs"])) : createCommentVNode("", true),
        __props.componentType === "Comment" ? (openBlock(), createBlock(unref(_sfc_main$3), {
          key: 2,
          value: props.item.value,
          placeholder: props.item.options.commentPlaceholder,
          maxlength: props.item.options.commentMaxlength,
          onChange
        }, null, 8, ["value", "placeholder", "maxlength"])) : createCommentVNode("", true)
      ], 4);
    };
  }
};
const _hoisted_1$1 = { class: "csi-wrapper__title" };
const _sfc_main$1 = {
  __name: "CommonCsiFormElementWrapper",
  props: {
    id: { type: Number, default: 0 },
    attributes: { type: Array, default: () => [] },
    name: { type: String, default: "" },
    options: { type: Object, default: () => {
    } }
  },
  setup(__props) {
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        ref: "csiWrapper",
        class: normalizeClass(["csi-wrapper", [
          { "csi-wrapper--toggle": __props.attributes[0].type === "Toggle" },
          { "csi-wrapper--no-background": __props.options.additional && __props.options.additional.includes("noBg") }
        ]])
      }, [
        createBaseVNode("div", _hoisted_1$1, toDisplayString(__props.name), 1),
        (openBlock(true), createElementBlock(Fragment, null, renderList(__props.attributes, (item) => {
          return openBlock(), createElementBlock("div", {
            key: item.id
          }, [
            item.type === "RangeSlider" ? (openBlock(), createBlock(unref(_sfc_main$2), {
              key: 0,
              modelValue: item.value,
              "onUpdate:modelValue": ($event) => item.value = $event,
              item,
              showInnerTitle: __props.attributes.length > 1,
              componentType: "RangeSlider",
              onChange: ($event) => _ctx.$emit("change", { type: item.type, event: $event })
            }, null, 8, ["modelValue", "onUpdate:modelValue", "item", "showInnerTitle", "onChange"])) : createCommentVNode("", true),
            item.type === "RadioInputs" ? (openBlock(), createBlock(unref(_sfc_main$2), {
              key: 1,
              modelValue: item.value,
              "onUpdate:modelValue": ($event) => item.value = $event,
              item,
              componentType: "RadioInputs",
              onChange: ($event) => _ctx.$emit("change", { type: item.type, event: $event })
            }, null, 8, ["modelValue", "onUpdate:modelValue", "item", "onChange"])) : createCommentVNode("", true),
            item.type === "Toggle" ? (openBlock(), createBlock(unref(ToggleItem), {
              key: 2,
              modelValue: item.value,
              "onUpdate:modelValue": [($event) => item.value = $event, (val) => _ctx.$emit("change", { type: item.type, event: { valueName: __props.name, value: val } })],
              item
            }, null, 8, ["modelValue", "onUpdate:modelValue", "item"])) : createCommentVNode("", true),
            item.type === "Comment" ? (openBlock(), createBlock(unref(_sfc_main$3), {
              key: 3,
              modelValue: item.value,
              "onUpdate:modelValue": ($event) => item.value = $event,
              class: "mt4px",
              item,
              maxlength: +item.options.commentMaxlength,
              placeholder: item.options.commentPlaceholder,
              onChange: ($event) => _ctx.$emit("change", { type: item.type, event: { valueName: __props.name, value: $event } })
            }, null, 8, ["modelValue", "onUpdate:modelValue", "item", "maxlength", "placeholder", "onChange"])) : createCommentVNode("", true)
          ]);
        }), 128))
      ], 2);
    };
  }
};
const _hoisted_1 = {
  class: "csi-form-block",
  style: { "display": "grid", "gap": "20px", "position": "relative" }
};
const _hoisted_2 = {
  key: 1,
  class: "loading-overlay"
};
const _hoisted_3 = {
  key: 2,
  class: "loading-success"
};
const _sfc_main = {
  __name: "CommonCsiFormCSI",
  props: {
    csiForm: {
      type: Boolean,
      default: false
    },
    staticComponent: {
      type: Boolean,
      default: false
    },
    scheme: {
      type: Object,
      default: () => {
      }
    },
    orderId: {
      type: Number,
      default: null
    },
    surveyId: {
      type: String,
      required: true
    },
    userId: {
      type: Number,
      default: null
    },
    completed: {
      type: Boolean,
      default: false
    },
    disableOnUnload: {
      type: Boolean,
      default: false
    }
  },
  emits: ["success", "closeAside", "dontRemindAgain"],
  setup(__props, { emit: __emit }) {
    const AsideComponent = defineAsyncComponent(() => __vitePreload(() => import("./AsideComponent-B0VxsTBq.js"), true ? __vite__mapDeps([0,1,2,3,4,5,6]) : void 0, import.meta.url));
    const { $api } = useNuxtApp();
    const emit = __emit;
    const props = __props;
    const scenario = ref(props.scheme || {});
    const loading = ref(false);
    const success = ref(false);
    watch(() => props.csiForm, (newValue) => {
      if (newValue) {
        scenario.value = props.scheme;
      }
    });
    onMounted(() => {
      if (props.completed) {
        success.value = true;
      }
      scenario.value = props.scheme;
      if (!props.disableOnUnload) {
        window.onunload = async () => {
          await onSubmit();
        };
        window.onunload = null;
      }
    });
    const onSubmit = async () => {
      loading.value = true;
      const requestData = {
        id: props.surveyId,
        phone: useUserStore().user?.phone,
        user_id: props.userId ? props.userId : useUserStore().user?.id,
        order_id: props.orderId,
        scenario: scenario.value
      };
      const POST_CSI_URL = "/api/v1/surveys";
      try {
        await $api.post(POST_CSI_URL, requestData);
        loading.value = false;
        success.value = true;
        emit("success");
        setTimeout(() => {
          emit("closeAside");
        }, 2e3);
      } catch (error) {
        console.error(error);
        loading.value = false;
      }
    };
    const closeAsideMenu = () => {
      emit("closeAside");
    };
    const dontRemindAgain = () => {
      emit("dontRemindAgain");
    };
    return (_ctx, _cache) => {
      return props.csiForm ? (openBlock(), createBlock(resolveDynamicComponent(props.staticComponent ? "div" : unref(AsideComponent)), {
        key: 0,
        title: props.staticComponent ? "" : unref(scenario).title,
        class: "csi-form",
        onCloseAside: closeAsideMenu,
        onDontRemindAgain: dontRemindAgain
      }, {
        default: withCtx(() => [
          createBaseVNode("div", _hoisted_1, [
            !unref(success) ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(unref(scenario).groups, (value) => {
                return openBlock(), createBlock(unref(_sfc_main$1), {
                  key: value.id,
                  id: value.id,
                  attributes: value.attributes,
                  options: value.options,
                  name: value.title
                }, null, 8, ["id", "attributes", "options", "name"]);
              }), 128)),
              createVNode(UiButton, {
                class: "csi-btn",
                type: "accent",
                buttonStyle: "main",
                isFullSize: "",
                onOnClick: onSubmit
              }, {
                default: withCtx(() => [..._cache[0] || (_cache[0] = [
                  createTextVNode(" Рассказать ", -1)
                ])]),
                _: 1
              })
            ], 64)) : createCommentVNode("", true),
            unref(loading) ? (openBlock(), createElementBlock("div", _hoisted_2, [..._cache[1] || (_cache[1] = [
              createBaseVNode("svg", {
                preserveAspectRatio: "none",
                viewBox: "0 0 20 20",
                fill: "none",
                xmlns: "http://www.w3.org/2000/svg"
              }, [
                createBaseVNode("path", {
                  "fill-rule": "evenodd",
                  "clip-rule": "evenodd",
                  d: "M10.9494 1.72678C10.8563 0.693549 10.1409 -0.0860048 9.10152 0.00762869C3.6017 0.504322 -0.454846 5.37283 0.0410266 10.8822C0.0725485 11.233 0.121679 11.5775 0.187984 11.9156C1.73473 4.84848 8.39847 3.84312 9.43783 3.74905C10.4776 3.65542 11.042 2.76024 10.9494 1.72678ZM15.6687 12.6135C16.1074 11.6646 18.5701 5.38132 13.2342 0.505628C13.5594 0.617553 13.882 0.74668 14.2005 0.894752C19.2112 3.21948 21.3927 9.17282 19.0718 14.1922C18.6331 15.141 17.6014 15.372 16.6614 14.9361C15.7222 14.5001 15.2303 13.5627 15.6687 12.6135ZM2.38582 13.2868C3.23279 12.6897 4.28888 12.7318 4.89019 13.5871C5.49106 14.442 9.69196 19.7199 16.5755 17.5289C16.3161 17.7551 16.0427 17.9702 15.7557 18.1727C11.2409 21.3574 5.00323 20.2725 1.82386 15.7498C1.22234 14.8943 1.53951 13.8843 2.38582 13.2868Z",
                  fill: "#32377D",
                  "fill-opacity": "0.6"
                })
              ], -1)
            ])])) : createCommentVNode("", true),
            unref(success) ? (openBlock(), createElementBlock("div", _hoisted_3, [..._cache[2] || (_cache[2] = [
              createBaseVNode("svg", {
                xmlns: "http://www.w3.org/2000/svg",
                width: "134",
                height: "134",
                viewBox: "0 0 134 134",
                fill: "none"
              }, [
                createBaseVNode("path", {
                  "fill-rule": "evenodd",
                  "clip-rule": "evenodd",
                  d: "M11.1718 67.7522C10.7611 36.9159 35.4266 11.5837 66.2523 11.173C97.0902 10.7624 122.418 35.4265 122.828 66.2505C123.239 97.0807 98.5736 122.413 67.7479 122.83C36.9161 123.234 11.5825 98.5701 11.1718 67.7522ZM52.8584 97.857C54.1868 99.5248 56.2555 100.501 58.4408 100.501C58.4739 100.501 58.508 100.501 58.5429 100.5C58.615 100.499 58.6901 100.498 58.7653 100.501C61.0621 100.405 63.1663 99.2299 64.3831 97.3639L99.4389 43.6994C101.487 40.5716 100.478 36.4577 97.203 34.5095C93.9174 32.5613 89.6026 33.5233 87.5593 36.6462L57.8831 82.0733L46.0795 67.2178C43.7472 64.2834 39.3614 63.6985 36.2736 65.927C33.1909 68.1508 32.5875 72.3324 34.9198 75.2716L52.8584 97.857Z",
                  fill: "#32377D"
                })
              ], -1),
              createBaseVNode("span", null, "Отзыв отправлен", -1)
            ])])) : createCommentVNode("", true)
          ])
        ]),
        _: 1
      }, 40, ["title"])) : createCommentVNode("", true);
    };
  }
};
const FormCSI = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-9b7e8da3"]]);
export {
  FormCSI as default
};
