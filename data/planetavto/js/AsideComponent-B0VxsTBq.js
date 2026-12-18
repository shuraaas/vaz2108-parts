!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "84782be5-a54b-40ea-9ac1-490f16ac6176", e._sentryDebugIdIdentifier = "sentry-dbid-84782be5-a54b-40ea-9ac1-490f16ac6176");
  } catch (e2) {
  }
})();
import { aZ as publicAssetsURL, a_ as _export_sfc, b8 as useNuxtApp, bS as useGarageStore, bI as watch, bi as onMounted, bV as onBeforeUnmount, b1 as openBlock, b2 as createElementBlock, b3 as createBaseVNode, bB as normalizeClass, b4 as createCommentVNode, bL as normalizeStyle, bl as Fragment, bb as toDisplayString, b0 as unref, bw as renderSlot, bM as withDirectives, bN as vShow, bW as withModifiers, bp as ref, cj as nextTick, cu as ymGoal } from "./entry-BT7JN4QJ.js";
import { _ as _imports_0 } from "./_virtual_public-Ca3iWl4_.js";
import { _ as _imports_1 } from "./_virtual_public-BajaPB4Q.js";
import { _ as _imports_3 } from "./_virtual_public-CggNmTrd.js";
const _imports_2 = publicAssetsURL("/icons/close-icon.svg");
const _hoisted_1 = { class: "body-buttons-secondary-md" };
const _hoisted_2 = ["innerHTML"];
const _hoisted_3 = { class: "w-100" };
const _sfc_main = {
  __name: "ModalsAsideComponent",
  props: {
    title: { type: String, default: "" },
    inputClasses: { type: String, default: "" },
    closeTitle: { type: String, default: "Скрыть" },
    touchEvents: { type: Boolean, default: true },
    headerLine: { type: Boolean, default: true },
    showTitle: { type: Boolean, default: true },
    bgColor: { type: String, default: "" },
    showTemplateTitle: { type: Boolean },
    mobileSelectMode: { type: Boolean },
    expandedHeader: { type: Boolean },
    alwaysOnBottom: { type: Boolean },
    isBrandsFilter: { type: Boolean },
    isHeaderGrid: { type: Boolean },
    fullSize: { type: Boolean },
    width: { type: String, default: "" },
    isCartChecker: { type: Boolean },
    withSticky: { type: Boolean, default: true },
    fullWidthScreen: { type: Boolean, default: false },
    contentWidth: { type: String, default: "" },
    stickyHeight: { type: String, default: "48px" }
  },
  emits: ["beforeDestroy", "closeAside", "closeToBottom", "closed", "onScroll"],
  setup(__props, { emit: __emit }) {
    const { $enableBodyScroll, $disableBodyScroll } = useNuxtApp();
    const garageStore = useGarageStore();
    const emit = __emit;
    const props = __props;
    const bottom = ref(0);
    const top = ref("auto");
    const opacity = ref(1);
    const closed = ref(true);
    const swipeAreaRise = ref(50);
    const contentScroll = ref(false);
    const fullLoaded = ref(false);
    const content = ref(null);
    const header = ref(null);
    const aside = ref(null);
    const wrapper = ref(null);
    const handle = ref(null);
    let isHistoryPushed = false;
    const handlePopState = () => {
      if (isHistoryPushed) {
        isHistoryPushed = false;
        ymGoal("exit with open modal");
      }
    };
    watch(closed, (value) => {
      emit("closed", value);
      if (value) {
        if (props.alwaysOnBottom) {
          closeToBottom();
        }
        document.body.classList.remove("hide-online-chat");
        if (props.alwaysOnBottom) {
          content.value.scrollTop = 0;
        }
      } else {
        openFromBottom();
        document.body.classList.add("hide-online-chat");
      }
    });
    onMounted(() => {
      if (props.alwaysOnBottom) {
        opacity.value = 0;
      } else {
        closed.value = false;
      }
      $disableBodyScroll();
      const wrapperEl = wrapper.value;
      document.body.appendChild(wrapperEl);
      if (props.mobileSelectMode) {
        if (props.alwaysOnBottom) {
          closeToBottom();
        }
      }
      const contentEl = content.value;
      const contentHeight = Array.from(contentEl.children).reduce(
        (acc, item) => acc += item.offsetHeight,
        0
      );
      let el;
      if (contentHeight > contentEl.offsetHeight) {
        contentScroll.value = true;
        el = header.value;
      }
      if (handle.value) {
        el = handle.value;
      }
      if (el) {
        el.addEventListener("touchstart", handleTouchStart, {
          passive: true
        });
      }
      requestAnimationFrame(() => {
        fullLoaded.value = true;
      });
      history.pushState({ aside: true }, "");
      isHistoryPushed = true;
      window.addEventListener("popstate", handlePopState);
    });
    onBeforeUnmount(() => {
      emit("beforeDestroy");
      $enableBodyScroll();
      window.removeEventListener("popstate", handlePopState);
    });
    const toggleFocus = (payload) => garageStore.TOGGLE_FOCUS(payload);
    const clickOutsideHandle = () => {
      closeAside();
    };
    const closeAside = () => {
      emit("closeAside");
      toggleFocus(false);
      if (isHistoryPushed) {
        isHistoryPushed = false;
        history.back();
      }
    };
    const closeToBottom = () => {
      nextTick(() => {
        top.value = window.innerHeight - header.value.offsetHeight - 20 + "px";
        bottom.value = "auto";
        opacity.value = 0;
        emit("closeToBottom");
      });
    };
    const openFromBottom = () => {
      bottom.value = 0;
      opacity.value = 1;
      top.value = "auto";
    };
    const handleTouchStart = (event) => {
      if (props.mobileSelectMode && props.touchEvents) {
        const asideCoords = aside.value?.getBoundingClientRect();
        const start = event.touches[0].clientY;
        const asideHeight = asideCoords?.height || 100;
        const slideLimit = asideHeight / 3.5;
        const asideTop = asideCoords?.top;
        if (asideCoords && start >= asideCoords.top - swipeAreaRise.value) {
          let current;
          event.target.ontouchmove = (e) => {
            if (e.cancelable) {
              e.preventDefault();
            }
            current = e.touches[0].clientY;
            const pased = Math.abs(current - start);
            if (current > start) {
              bottom.value = start - current + "px";
              top.value = "auto";
              opacity.value = 1 - pased / slideLimit / 2;
            } else if (props.alwaysOnBottom && closed.value) {
              top.value = asideTop - (start - current) + "px";
              bottom.value = "auto";
              opacity.value = pased / slideLimit / 2;
            }
            event.target.ontouchend = () => {
              const pased2 = Math.abs(current - start);
              if (pased2 >= slideLimit) {
                if (!props.alwaysOnBottom) {
                  emit("closeAside");
                } else if (closed.value && current < start || !closed.value && current > start) {
                  closed.value = !closed.value;
                }
              } else if (!props.alwaysOnBottom) {
                openFromBottom();
              } else if (closed.value) {
                closeToBottom();
              } else {
                openFromBottom();
              }
              event.target.ontouchmove = null;
              event.target.ontouchend = null;
            };
            if (closed.value) {
              const coords = aside.value?.getBoundingClientRect();
              if (coords && coords.height + coords.top <= window.innerHeight) {
                closed.value = false;
                event.target.ontouchmove = null;
                event.target.ontouchend = null;
              }
            }
          };
        }
      }
    };
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        ref_key: "wrapper",
        ref: wrapper,
        class: normalizeClass(["bg-wrapper aside-component", [{ "is-cart-checker": __props.isCartChecker }]]),
        onMousedown: withModifiers(clickOutsideHandle, ["self"])
      }, [
        createBaseVNode("div", {
          ref_key: "aside",
          ref: aside,
          class: normalizeClass(["aside-container", [
            __props.mobileSelectMode ? "move-from-bottom" : "move-from-right",
            {
              "full-width": __props.fullWidthScreen,
              "p-0": __props.fullSize,
              "mobile-select-mod": __props.mobileSelectMode,
              "always-on-bottom": __props.alwaysOnBottom,
              "no-touch-events": !__props.touchEvents,
              [`${__props.inputClasses}`]: true,
              opened: !unref(closed),
              closed: unref(closed)
            }
          ]]),
          style: normalizeStyle({ bottom: unref(bottom), top: unref(top), background: __props.bgColor, width: __props.width })
        }, [
          __props.mobileSelectMode ? (openBlock(), createElementBlock("div", {
            key: 0,
            ref_key: "handle",
            ref: handle,
            class: normalizeClass(["aside-component__sidebar-handle", [{ "with-reset-button": __props.alwaysOnBottom }]])
          }, [..._cache[2] || (_cache[2] = [
            createBaseVNode("span", { class: "line" }, null, -1)
          ])], 2)) : createCommentVNode("", true),
          createBaseVNode("div", {
            class: normalizeClass(["home-page-container", { "w-100": __props.fullSize }])
          }, [
            __props.withSticky ? (openBlock(), createElementBlock("div", {
              key: 0,
              class: "sticky",
              style: normalizeStyle({ background: __props.bgColor, minHeight: __props.stickyHeight })
            }, [
              createBaseVNode("div", {
                ref_key: "header",
                ref: header,
                class: normalizeClass(["header", {
                  "p-0": __props.fullSize,
                  expanded: __props.expandedHeader,
                  "header-line": __props.headerLine,
                  "is-grid": __props.isHeaderGrid
                }]),
                style: normalizeStyle({ width: __props.contentWidth })
              }, [
                !__props.mobileSelectMode ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                  createBaseVNode("button", {
                    class: "hide-button d-none d-sm-flex align-items-center",
                    onClick: closeAside
                  }, [
                    createBaseVNode("span", _hoisted_1, toDisplayString(__props.closeTitle), 1),
                    _cache[3] || (_cache[3] = createBaseVNode("img", {
                      src: _imports_0,
                      alt: "Скрыть"
                    }, null, -1))
                  ]),
                  createBaseVNode("img", {
                    src: _imports_1,
                    class: "d-sm-none mr5px exit-button",
                    style: { "transform": "scaleX(-1)" },
                    alt: "",
                    onClick: closeAside
                  })
                ], 64)) : createCommentVNode("", true),
                __props.title || __props.showTemplateTitle ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                  !unref(closed) || __props.showTitle ? renderSlot(_ctx.$slots, "title", {}, () => [
                    withDirectives(createBaseVNode("p", {
                      class: normalizeClass(["title-h2-primary", { "grow-center": !__props.isCartChecker }]),
                      innerHTML: __props.title
                    }, null, 10, _hoisted_2), [
                      [vShow, __props.showTitle]
                    ])
                  ], true, 0) : createCommentVNode("", true),
                  !__props.mobileSelectMode ? (openBlock(), createElementBlock("img", {
                    key: 1,
                    src: _imports_2,
                    class: "d-sm-none close-button",
                    alt: "",
                    onClick: closeAside
                  })) : createCommentVNode("", true)
                ], 64)) : createCommentVNode("", true),
                withDirectives(createBaseVNode("div", _hoisted_3, [
                  renderSlot(_ctx.$slots, "closedTitle", {}, void 0, true)
                ], 512), [
                  [vShow, unref(closed) && !__props.showTitle]
                ]),
                __props.alwaysOnBottom ? withDirectives((openBlock(), createElementBlock("button", {
                  key: 2,
                  class: "reset-button",
                  style: normalizeStyle({ transform: unref(closed) ? "" : "scale(-1)" }),
                  onClick: _cache[0] || (_cache[0] = ($event) => closed.value = !unref(closed))
                }, [..._cache[4] || (_cache[4] = [
                  createBaseVNode("img", {
                    src: _imports_3,
                    alt: ""
                  }, null, -1)
                ])], 4)), [
                  [vShow, !unref(closed) || __props.showTitle]
                ]) : createCommentVNode("", true),
                renderSlot(_ctx.$slots, "openedTitle", {}, void 0, true)
              ], 6)
            ], 4)) : createCommentVNode("", true),
            createBaseVNode("div", {
              ref_key: "content",
              ref: content,
              class: "main-content",
              style: normalizeStyle({
                opacity: unref(opacity),
                width: __props.contentWidth
              }),
              onScroll: _cache[1] || (_cache[1] = (e) => _ctx.$emit("onScroll", e))
            }, [
              unref(fullLoaded) ? renderSlot(_ctx.$slots, "default", {}, void 0, true, 0) : createCommentVNode("", true)
            ], 36)
          ], 2)
        ], 6)
      ], 34);
    };
  }
};
const AsideComponent = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-ab217c65"]]);
export {
  AsideComponent as default
};
