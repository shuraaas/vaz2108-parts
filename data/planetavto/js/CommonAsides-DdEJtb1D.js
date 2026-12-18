const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./AsideComponent-B0VxsTBq.js","./entry-BT7JN4QJ.js","./entry.DbKq0CpN.css","./_virtual_public-Ca3iWl4_.js","./_virtual_public-BajaPB4Q.js","./_virtual_public-CggNmTrd.js","./AsideComponent.DvmMG6Ad.css","./FormCSI-DLNI47p5.js","./ToggleItem-DcikenAk.js","./ToggleItem.QjxyL7zy.css","./FormCSI.SXJCL6b7.css","./ViewAuthPolicy-DLvXvGiO.js","./LinkWithDomain-DDmhNreD.js","./nuxt-link-CYdWmpzJ.js","./LinkWithDomain.DGwWsEjL.css","./ViewAuthPolicy.D4LzFStC.css","./ViewAuthExternalProviders-DfgzcycY.js","./useViewAuthAlerts-BHCldzvQ.js","./ViewAuthExternalProviders.CEk8cHYd.css","./ViewAuthForm-DIUpjc4G.js","./useGoogleAnalytics-BRZ8UdBL.js","./index-BF2idxkc.js","./validators-D4P5UPnT.js","./useTimer-CD9S5fuN.js","./composable-ClxeNG9z.js","./ViewAuthForm.m5dVnB2S.css"])))=>i.map(i=>d[i]);
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "c199a2ca-e551-4d65-9fee-efd9519d1e3e", e._sentryDebugIdIdentifier = "sentry-dbid-c199a2ca-e551-4d65-9fee-efd9519d1e3e");
  } catch (e2) {
  }
})();
import AlertsNotifications from "./AlertsNotifications-B6oFZZ7l.js";
import { a_ as _export_sfc, de as useFeedbackModalsStore, bi as onMounted, bV as onBeforeUnmount, dd as useCookie, aY as useRuntimeConfig, b1 as openBlock, b2 as createElementBlock, b3 as createBaseVNode, bb as toDisplayString, bo as createTextVNode, b9 as createVNode, bn as withCtx, ba as IconBase, b4 as createCommentVNode, be as createBlock, bl as Fragment, bm as renderList, b0 as unref, bp as ref, bd as computed, b8 as useNuxtApp, bP as useAuth, bf as useRoute, bI as watch, bB as normalizeClass, ce as routes, bt as defineAsyncComponent, bu as __vitePreload, aZ as publicAssetsURL, bE as UiButton, cK as useUserStore, cJ as useRetailRocketEvents, cg as useMango, bM as withDirectives, cy as vModelText, cH as withKeys, bC as isRef, bL as normalizeStyle, bW as withModifiers, cu as ymGoal, bh as useInitStore, bK as useEventBus, bw as renderSlot, cC as mergeProps, e0 as Ro, cW as Z_INDEX, cX as useDevice, dx as useUser, cs as useComponentsStore, cj as nextTick } from "./entry-BT7JN4QJ.js";
import { _ as _sfc_main$9 } from "./HorizontalScrollBlock-DEfmo-C6.js";
import { _ as _sfc_main$8 } from "./LinkWithDomain-DDmhNreD.js";
import { R as ReviewStars, _ as _sfc_main$a } from "./ReviewForm-Ciyc__rF.js";
import { a as checkEmail } from "./validators-D4P5UPnT.js";
import { _ as __nuxt_component_2 } from "./nuxt-link-CYdWmpzJ.js";
import FeedBackAside from "./FeedBackAside-DfBogmAN.js";
import { b as createLazyIdleComponent } from "./lazy-hydrated-component-BC0M_ZN7.js";
import "./BaseToast-DxJjqsXK.js";
import "./BaseToastButton-DgbGQWg9.js";
import "./ActionsCheckbox-CIyX0RPe.js";
import "./MainSelectCarModification-4-cGCA4s.js";
import "./index-BnYK4g_T.js";
import "./NewBonusSticker-D6gauCbC.js";
import "./UiRadio-DDPflw39.js";
const _hoisted_1$6 = {
  key: 0,
  class: "feedback-modal__title"
};
const _hoisted_2$6 = {
  key: 1,
  class: "feedback-modal__title"
};
const _hoisted_3$4 = {
  key: 2,
  class: "feedback-modal-row"
};
const _hoisted_4$3 = { class: "feedback-modal-row__item feedback-modal-row__item--full-w" };
const _hoisted_5$3 = ["src", "alt"];
const _hoisted_6$2 = { class: "feedback-modal-row__item-row" };
const _hoisted_7$1 = { class: "feedback-modal-row__item-title" };
const _hoisted_8$1 = { class: "feedback-modal-row" };
const _hoisted_9$1 = ["src", "alt"];
const _hoisted_10$1 = { class: "feedback-modal-row__item-row" };
const _hoisted_11$1 = { class: "feedback-modal-row__item-title" };
const _sfc_main$7 = {
  __name: "CommonFeedbackModalsFeedbackModalContent",
  props: {
    text: { type: String, default: "" },
    btns: { type: Array, default: () => [] },
    timeout: { type: Number, default: () => void 0 },
    products: { type: Array, default: () => [] },
    id: { type: Number, default: 0 },
    showSalesLink: { type: Boolean, default: false }
  },
  setup(__props) {
    const feedbackModalsStore = useFeedbackModalsStore();
    const props = __props;
    const fadeOutTimeout = ref(null);
    const modalRef = ref(null);
    const imgUrl = computed(() => {
      return useRuntimeConfig().public.imgUrl + "/";
    });
    onMounted(() => {
      if (props.products.length > 0) {
        modalRef.value?.classList.add("fade-in");
        if (props.timeout) {
          fadeOutTimeout.value = setTimeout(() => {
            modalRef.value?.classList.add("fade-out");
          }, props.timeout - 1e3);
        }
      }
    });
    onBeforeUnmount(() => {
      clearTimeout(fadeOutTimeout.value);
      fadeOutTimeout.value = null;
    });
    const onClick = (btn, product, star) => {
      if (btn.callback) {
        btn.callback({ product, reviewItemId: props.id, star });
      }
    };
    const disableReviewToastCookie = useCookie("disable-review-toast", {
      maxAge: 60 * 60 * 24 * 7,
      domain: useRuntimeConfig().public.cookiesDomainUrl
    });
    const onClose = () => {
      feedbackModalsStore.REMOVE_MODAL(props.id);
      disableReviewToastCookie.value = 1;
    };
    const getProductImg = (product) => {
      let imgFromStorage = product?.images?.[0]?.icon_128 || product?.images?.[0]?.icon_64 || product?.images?.[0]?.full_size || product?.images?.[0]?.url || "";
      if (imgFromStorage) {
        if (imgFromStorage.startsWith("/")) {
          imgFromStorage = imgFromStorage.replace("/", "");
        }
        return imgUrl.value + imgFromStorage;
      } else {
        return "/no-images/slider-new.webp";
      }
    };
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", null, [
        createBaseVNode("div", {
          ref_key: "modalRef",
          ref: modalRef,
          class: "feedback-modal feedback-modal--small-paddings"
        }, [
          !__props.showSalesLink ? (openBlock(), createElementBlock("p", _hoisted_1$6, toDisplayString(__props.text), 1)) : (openBlock(), createElementBlock("p", _hoisted_2$6, [
            createTextVNode(toDisplayString(__props.text) + " ", 1),
            createVNode(_sfc_main$8, { url: "/sales/bonuses-for-reviews/" }, {
              default: withCtx(() => [
                createVNode(IconBase, {
                  class: "feedback-modal__info-icon",
                  width: 20,
                  height: 20,
                  name: "notify/info-stroke"
                })
              ]),
              _: 1
            })
          ])),
          createBaseVNode("div", {
            class: "feedback-modal__close",
            onClick: onClose
          }, [
            createVNode(IconBase, { name: "close" })
          ]),
          __props.products.length === 1 ? (openBlock(), createElementBlock("div", _hoisted_3$4, [
            createBaseVNode("div", _hoisted_4$3, [
              createBaseVNode("img", {
                src: getProductImg(__props.products[0]),
                width: "94",
                height: "94",
                alt: __props.products[0].name,
                class: "feedback-modal-row__item-img"
              }, null, 8, _hoisted_5$3),
              createBaseVNode("div", _hoisted_6$2, [
                createBaseVNode("div", _hoisted_7$1, toDisplayString(__props.products[0].name), 1),
                createVNode(ReviewStars, {
                  class: "feedback-modal-stars",
                  onChangeRating: _cache[0] || (_cache[0] = ($event) => onClick(__props.btns[0], __props.products[0], Number($event)))
                })
              ])
            ])
          ])) : createCommentVNode("", true),
          __props.products.length > 1 ? (openBlock(), createBlock(unref(_sfc_main$9), { key: 3 }, {
            default: withCtx(() => [
              createBaseVNode("div", _hoisted_8$1, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(__props.products, (product, i) => {
                  return openBlock(), createElementBlock("div", {
                    key: i,
                    class: "feedback-modal-row__item"
                  }, [
                    createBaseVNode("img", {
                      src: getProductImg(product),
                      width: "94",
                      height: "94",
                      alt: product.name,
                      class: "feedback-modal-row__item-img"
                    }, null, 8, _hoisted_9$1),
                    createBaseVNode("div", _hoisted_10$1, [
                      createBaseVNode("div", _hoisted_11$1, toDisplayString(product.name), 1),
                      createVNode(ReviewStars, {
                        class: "feedback-modal-stars",
                        onChangeRating: ($event) => onClick(__props.btns[0], product, Number($event))
                      }, null, 8, ["onChangeRating"])
                    ])
                  ]);
                }), 128))
              ])
            ]),
            _: 1
          })) : createCommentVNode("", true)
        ], 512)
      ]);
    };
  }
};
const FeedbackModalContent = /* @__PURE__ */ _export_sfc(_sfc_main$7, [["__scopeId", "data-v-d5839d24"]]);
const _hoisted_1$5 = { class: "feedback-modals-item-in-review-side" };
const _hoisted_2$5 = { class: "feedback-modals-item-in-review-side__image" };
const _hoisted_3$3 = ["src", "alt"];
const _hoisted_4$2 = { class: "feedback-modals-item-in-review-side__name body-badge-primary-lg" };
const _hoisted_5$2 = { class: "feedback-modals-item-in-review-side__article" };
const _sfc_main$6 = {
  __name: "CommonFeedbackModals",
  setup(__props) {
    const AsideComponent = defineAsyncComponent(() => __vitePreload(() => import("./AsideComponent-B0VxsTBq.js"), true ? __vite__mapDeps([0,1,2,3,4,5,6]) : void 0, import.meta.url));
    const { $api } = useNuxtApp();
    const { isUserFullAuthorized, logout } = useAuth();
    const route = useRoute();
    const feedbackModalsStore = useFeedbackModalsStore();
    const reviewFormVisible = ref(false);
    const reviewFormData = ref(null);
    const getModals = computed(() => feedbackModalsStore.modals);
    const addRequestFeedback = (payload) => feedbackModalsStore.addRequestFeedback(payload);
    const removeRequestFeedback = (payload) => feedbackModalsStore.removeRequestFeedback(payload);
    const imgUrl = computed(() => {
      return useRuntimeConfig().public.imgUrl + "/";
    });
    const disableReviewToastCookie = useCookie("disable-review-toast", {
      maxAge: 60 * 60 * 24 * 7,
      domain: useRuntimeConfig().public.cookiesDomainUrl
    });
    onMounted(() => {
      if (disableReviewToastCookie.value) {
        if (!getModals.value.length) {
          feedbackModalsStore.CHANGE_VISIBLE_CSI_MODALS(true);
        }
        return;
      }
      feedbackModalsStore.REMOVE_ALL_MODALS();
      checkReviews().then(() => {
        if (!getModals.value.length) {
          feedbackModalsStore.CHANGE_VISIBLE_CSI_MODALS(true);
        }
      });
    });
    watch(
      () => route.path,
      (newValue, oldValue) => {
        if (newValue !== oldValue && !disableReviewToastCookie.value) {
          feedbackModalsStore.REMOVE_ALL_MODALS();
          checkReviews();
        }
      }
    );
    onBeforeUnmount(() => {
      feedbackModalsStore.REMOVE_ALL_MODALS();
    });
    const showModalReviewForm = ({ product, reviewItemId, star }) => {
      reviewFormData.value = {
        mainImgSrc: product.images?.[0] ? imgUrl.value + (product.images?.[0]?.icon_128 || product.images?.[0]?.full_size) : "/no-images/slider-new.webp",
        product_id: product.id,
        order_item_id: product.order_item_id,
        order_id: product.order_id,
        product: {
          name: product.name,
          article: product.article
        },
        star,
        reviewItemId,
        show_car: product.show_car,
        max_bonuses_for_review: product.max_bonuses_for_review,
        tariffs: product.tariffs
      };
      reviewFormVisible.value = true;
    };
    const checkReviews = async () => {
      const url = routes.getProductForReview({ count: 3 });
      if (route.path === "/confirm-order") {
        return;
      }
      if (!isUserFullAuthorized.value) {
        return;
      }
      const responseProducts = await $api.get(url).then((res) => {
        if (res) {
          return res;
        } else {
          return { products: [] };
        }
      }).catch(async (err) => {
        console.error(err);
        await logout();
        return { products: [] };
      });
      if (!responseProducts.products || !responseProducts.products.length) {
        return;
      }
      const maxBonuses = responseProducts.products.reduce((acc, cur) => acc + cur.max_bonuses_for_review, 0);
      const text = maxBonuses ? `До ${maxBonuses} бонусов за отзывы` : "Расскажите, как вам товар?";
      addRequestFeedback({
        text,
        type: "reviews",
        btns: [
          {
            text: "Оставить отзыв",
            callback: showModalReviewForm,
            class: "active"
          },
          {
            text: "Позже",
            callback: null,
            class: "default"
          }
        ],
        showSalesLink: !!maxBonuses,
        maxBonuses,
        products: responseProducts.products
      });
    };
    const onSendSuccess = () => {
      disableReviewToastCookie.value = 1;
      onCloseAside();
    };
    const onCloseAside = () => {
      reviewFormVisible.value = false;
      removeRequestFeedback({ id: reviewFormData.value.reviewItemId });
      reviewFormData.value = null;
    };
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", null, [
        unref(getModals).length > 0 ? (openBlock(), createElementBlock("div", {
          key: 0,
          class: normalizeClass(["feedback-modals", { "feedback-modals--prod": unref(route).name === "prod1" }])
        }, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(unref(getModals), ({ text, id, btns, timeout, products, showSalesLink }) => {
            return openBlock(), createBlock(FeedbackModalContent, {
              key: id,
              id,
              text,
              showSalesLink,
              products,
              btns,
              timeout
            }, null, 8, ["id", "text", "showSalesLink", "products", "btns", "timeout"]);
          }), 128))
        ], 2)) : createCommentVNode("", true),
        unref(reviewFormVisible) ? (openBlock(), createBlock(unref(AsideComponent), {
          key: 1,
          title: "Отзыв о товаре",
          isCartChecker: true,
          onCloseAside
        }, {
          default: withCtx(() => [
            createBaseVNode("div", _hoisted_1$5, [
              createBaseVNode("div", _hoisted_2$5, [
                createBaseVNode("img", {
                  src: unref(reviewFormData).mainImgSrc,
                  width: "90",
                  height: "90",
                  alt: unref(reviewFormData).product.name
                }, null, 8, _hoisted_3$3)
              ]),
              createBaseVNode("div", null, [
                createBaseVNode("div", _hoisted_4$2, toDisplayString(unref(reviewFormData).product.name), 1),
                createBaseVNode("div", _hoisted_5$2, " Арт.: " + toDisplayString(unref(reviewFormData).product.article), 1)
              ])
            ]),
            createVNode(unref(_sfc_main$a), {
              star: unref(reviewFormData).star,
              productId: unref(reviewFormData).product_id,
              orderItemId: unref(reviewFormData).order_item_id,
              showCar: unref(reviewFormData).show_car,
              max_bonuses_for_review: unref(reviewFormData).max_bonuses_for_review,
              reviewTariffs: unref(reviewFormData).tariffs,
              onSendSuccess,
              onCloseAside
            }, null, 8, ["star", "productId", "orderItemId", "showCar", "max_bonuses_for_review", "reviewTariffs"])
          ]),
          _: 1
        })) : createCommentVNode("", true)
      ]);
    };
  }
};
const FeedbackModals = /* @__PURE__ */ _export_sfc(_sfc_main$6, [["__scopeId", "data-v-59020bca"]]);
const _imports_0$2 = publicAssetsURL("/icons/close-cross.svg");
const _hoisted_1$4 = {
  key: 0,
  class: "csi-modals"
};
const _hoisted_2$4 = { class: "csi-modal" };
const _hoisted_3$2 = {
  key: 0,
  class: "csi-modal-title"
};
const _sfc_main$5 = {
  __name: "CommonCSIModal",
  setup(__props) {
    const FormCSI = defineAsyncComponent(() => __vitePreload(() => import("./FormCSI-DLNI47p5.js"), true ? __vite__mapDeps([7,1,2,8,9,10]) : void 0, import.meta.url));
    const { $api } = useNuxtApp();
    const route = useRoute();
    const formVisible = ref(false);
    const feedbackModalsStore = useFeedbackModalsStore();
    const modal = computed(() => feedbackModalsStore.getModalCSI);
    const addModalCSI = (payload) => feedbackModalsStore.addModalCSI(payload);
    const removeModalCSI = (payload) => feedbackModalsStore.removeModalCSI(payload);
    const closeAsideForm = () => {
      formVisible.value = false;
    };
    const dontRemindAgain = (modalId, dontRemindAgain2) => {
      removeModalCSI({ id: modalId, dontRemindAgain: dontRemindAgain2 });
      formVisible.value = false;
    };
    const reviewToastVisible = computed(() => {
      return useFeedbackModalsStore().csiModalsVisible && !route.path.includes("csi");
    });
    const fetchCSIModal = async () => {
      if (useUserStore().user.id) {
        await $api.get(routes.csiGetListForPage, {
          params: {
            page: route.path,
            user_id: useUserStore().user.id
          }
        }).then((response) => {
          if (response && Array.isArray(response)) {
            response.forEach((item) => {
              $api.get(routes.csiScenario(item.scenario_id)).then((res) => {
                addModalCSI({
                  modalOptions: { ...item, scenario: res.scenario }
                });
              });
            });
          }
        });
      }
    };
    const disableCSIToastCookie = useCookie("disable-csi-toast", { domain: useRuntimeConfig().public.cookiesDomainUrl });
    onMounted(() => {
      if (!disableCSIToastCookie.value) {
        setTimeout(() => {
          if (!route.path.includes("confirm")) {
            fetchCSIModal();
          }
        }, 1e3);
      }
    });
    return (_ctx, _cache) => {
      return unref(modal) && unref(reviewToastVisible) ? (openBlock(), createElementBlock("div", _hoisted_1$4, [
        createBaseVNode("div", _hoisted_2$4, [
          unref(modal) && unref(modal).scenario && unref(modal).scenario.title ? (openBlock(), createElementBlock("p", _hoisted_3$2, toDisplayString(unref(modal).scenario.title), 1)) : createCommentVNode("", true),
          createVNode(UiButton, {
            class: "mb20px",
            type: "accent",
            buttonStyle: "main",
            size: "xs",
            isFullSize: "",
            onOnClick: _cache[0] || (_cache[0] = ($event) => formVisible.value = true)
          }, {
            default: withCtx(() => [..._cache[4] || (_cache[4] = [
              createTextVNode(" Рассказать ", -1)
            ])]),
            _: 1
          }),
          createVNode(UiButton, {
            class: "mb10px",
            type: "accent",
            buttonStyle: "outline",
            size: "xs",
            isFullSize: "",
            onOnClick: _cache[1] || (_cache[1] = ($event) => removeModalCSI({ id: unref(modal).id, dontRemindAgain: true }))
          }, {
            default: withCtx(() => [..._cache[5] || (_cache[5] = [
              createTextVNode(" Позже ", -1)
            ])]),
            _: 1
          }),
          createBaseVNode("div", {
            class: "csi-modal-close",
            onClick: _cache[2] || (_cache[2] = ($event) => removeModalCSI({ id: unref(modal).id, dontRemindAgain: true }))
          }, [..._cache[6] || (_cache[6] = [
            createBaseVNode("img", {
              src: _imports_0$2,
              alt: "Закрыть"
            }, null, -1)
          ])])
        ]),
        unref(formVisible) && unref(modal) ? (openBlock(), createBlock(unref(FormCSI), {
          key: 0,
          csiForm: unref(formVisible),
          surveyId: unref(modal).id,
          orderId: unref(modal).order_id,
          scheme: JSON.parse(JSON.stringify(unref(modal).scenario)),
          onCloseAside: closeAsideForm,
          onDontRemindAgain: _cache[3] || (_cache[3] = ($event) => dontRemindAgain(unref(modal).id, true))
        }, null, 8, ["csiForm", "surveyId", "orderId", "scheme"])) : createCommentVNode("", true)
      ])) : createCommentVNode("", true);
    };
  }
};
const CSIModal = /* @__PURE__ */ _export_sfc(_sfc_main$5, [["__scopeId", "data-v-59c61d0a"]]);
const _imports_0$1 = publicAssetsURL("/images/mail-request/cash-rebuild.webp");
const _hoisted_1$3 = { class: "mail-request-toast-content__wrapper" };
const _hoisted_2$3 = {
  key: 2,
  class: "mail-request-toast__text"
};
const _hoisted_3$1 = {
  key: 3,
  class: "mail-request-toast__text"
};
const _hoisted_4$1 = {
  key: 0,
  class: "mail-request-toast-action"
};
const _hoisted_5$1 = {
  key: 1,
  class: "mail-request-toast-action mail-request-toast-action--mobile"
};
const _hoisted_6$1 = {
  key: 5,
  class: "mail-request-toast-action"
};
const _sfc_main$4 = {
  __name: "CommonMailRequestPopupMailRequestToast",
  props: {
    name: {
      type: String,
      default: "mail-toast-default",
      validate: (v) => typeof v === "string" && v.startsWith("mail-toast-")
    },
    cookieValue: {
      type: String,
      /* cookieValue:
            'closed':     закрыт без отправки почты (не показывается тост)
            'completed':  закрыт с отправкой почты (не показывается тост)
            'pending':    включился таймаут, через который повесится слушатель на увод мышки вверх окна (не показывается тост)
            'ready':      произошёл увод мышки вверх экрана (показывается тост),
            'authorized': авторизованный юзер ИЛИ был авторизован ИЛИ отправлял тост (вводил почту) (не показывается тост)
        */
      validate: (v) => typeof v === "string" && ["closed", "completed", "pending", "ready", "authorized"].includes(v),
      required: true
    },
    cookieOptions: {
      type: Object,
      default: () => ({
        expires: 30,
        domain: ".planetavto.ru"
      }),
      validate: (v) => typeof v === "object" && v.expires && v.domain
    }
  },
  emits: ["close"],
  setup(__props, { emit: __emit }) {
    const { $api } = useNuxtApp();
    const { trackSubscription } = useRetailRocketEvents();
    const emit = __emit;
    const props = __props;
    const visible = ref(false);
    const emailIsValid = ref(true);
    const email = ref("");
    const canShowToast = ref(false);
    const success = ref(false);
    const error = ref({
      status: false,
      title: "",
      message: "",
      showButtonGoToBuy: false
    });
    const mailErrorContent = ref("");
    const { hide: hideMango, show: showMango } = useMango();
    watch(() => props.cookieValue, () => {
      checkCookieValue();
    });
    onMounted(() => {
      checkCookieValue();
      ymGoal("The modal appeared");
    });
    const userHasMailCookie = useCookie("userHasMail", {
      maxAge: 60 * 60 * 24 * 30,
      domain: props.cookieOptions.domain
    });
    const toastCookie = useCookie(props.name, props.cookieOptions);
    const closeToast = async ({ delay = 0, value = "closed" }) => {
      if (delay) {
        await new Promise((resolve) => setTimeout(resolve, delay));
      }
      if (success.value || error.value.showButtonGoToBuy) {
        userHasMailCookie.value = 1;
      }
      toastCookie.value = success.value || error.value.showButtonGoToBuy ? "completed" : value;
      emit("close", success.value || error.value.showButtonGoToBuy ? "completed" : value);
      visible.value = false;
      ymGoal("closed the modal");
      setTimeout(() => {
        canShowToast.value = false;
        showMango();
      }, 120);
    };
    const saveEmail = async () => {
      validate();
      if (emailIsValid.value) {
        try {
          const result = await $api.post("api/v1/promocodes", {
            email: email.value
          });
          if (!result.data) {
            error.value.status = false;
            success.value = true;
            error.value.title = "";
            error.value.message = "";
            trackSubscription(email.value);
            ymGoal("Mail Success");
          } else {
            error.value.title = result.error.title;
            error.value.message = result.error.message;
          }
        } catch (err) {
          error.value.showButtonGoToBuy = err?.data?.showButtonGoToBuy;
          error.value.status = true;
          error.value.title = err?.data?.error;
          error.value.message = err?.data?.message;
        }
      }
    };
    const validate = () => {
      emailIsValid.value = checkEmail(email.value);
      ymGoal("Entered email");
      if (!emailIsValid.value) {
        mailErrorContent.value = "Проверьте адрес электронной почты";
      }
    };
    const checkCookieValue = () => {
      if (props.cookieValue === "ready") {
        setTimeout(() => {
          hideMango();
        }, 200);
      }
    };
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        ref: "mailRequestToast",
        class: "mail-request-toast mail-request-toast--visible",
        onClick: withModifiers(closeToast, ["self"])
      }, [
        createBaseVNode("div", {
          class: normalizeClass(["mail-request-toast-content", { "mail-request-toast-content--success": unref(success) }])
        }, [
          createBaseVNode("div", {
            class: normalizeClass(["mail-request-toast__img", { "mail-request-toast__img--success": unref(success) }])
          }, [..._cache[2] || (_cache[2] = [
            createBaseVNode("img", {
              src: _imports_0$1,
              alt: "cash-img"
            }, null, -1)
          ])], 2),
          createBaseVNode("div", _hoisted_1$3, [
            !unref(error).status ? (openBlock(), createElementBlock("p", {
              key: 0,
              class: normalizeClass(["mail-request-toast__header", { "mail-request-toast__header--success": unref(success) }])
            }, toDisplayString(unref(success) ? "Промокод уже ждет на почте" : "Подарим 300 ₽ на покупку"), 3)) : (openBlock(), createElementBlock("p", {
              key: 1,
              class: normalizeClass(["mail-request-toast__header", { "mail-request-toast__header--success": unref(success) }])
            }, toDisplayString(unref(error).title), 3)),
            !unref(success) && !unref(error).status ? (openBlock(), createElementBlock("p", _hoisted_2$3, [..._cache[3] || (_cache[3] = [
              createTextVNode(" Если подпишетесь на нашу рассылку.", -1),
              createBaseVNode("br", null, null, -1),
              createTextVNode(" Не присылаем лишнее, только наши интересные и выгодные предложения ", -1)
            ])])) : createCommentVNode("", true),
            unref(error).message ? (openBlock(), createElementBlock("p", _hoisted_3$1, toDisplayString(unref(error).message), 1)) : createCommentVNode("", true),
            !unref(error).showButtonGoToBuy ? (openBlock(), createElementBlock(Fragment, { key: 4 }, [
              !unref(success) ? (openBlock(), createElementBlock("div", _hoisted_4$1, [
                createBaseVNode("div", null, [
                  withDirectives(createBaseVNode("input", {
                    "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => isRef(email) ? email.value = $event : null),
                    placeholder: "Введите вашу почту",
                    class: normalizeClass([{ "mail-request-toast-action__input--error": !unref(emailIsValid) }, { "mail-request-toast-action__input--warn": unref(error) }]),
                    onBlur: validate,
                    onFocus: _cache[1] || (_cache[1] = ($event) => (emailIsValid.value = true, mailErrorContent.value = "")),
                    onKeyup: withKeys(saveEmail, ["enter"])
                  }, null, 34), [
                    [vModelText, unref(email)]
                  ]),
                  createBaseVNode("p", {
                    class: "mail-request-toast-action__input-error-message",
                    style: normalizeStyle([`opacity: ${unref(emailIsValid) ? 0 : 1}`])
                  }, toDisplayString(unref(mailErrorContent)), 5)
                ]),
                createBaseVNode("button", {
                  onClick: withModifiers(saveEmail, ["prevent"])
                }, " Получить промокод ")
              ])) : (openBlock(), createElementBlock("p", _hoisted_5$1, [
                createBaseVNode("button", {
                  onClick: withModifiers(closeToast, ["prevent"])
                }, " Закрыть и перейти к покупкам ")
              ]))
            ], 64)) : createCommentVNode("", true),
            unref(error).showButtonGoToBuy ? (openBlock(), createElementBlock("p", _hoisted_6$1, [
              createBaseVNode("button", {
                onClick: withModifiers(closeToast, ["prevent"])
              }, " Перейти к покупкам ")
            ])) : createCommentVNode("", true)
          ]),
          createBaseVNode("button", {
            class: "mail-request-toast__close-btn",
            onClick: withModifiers(closeToast, ["prevent"])
          }, [
            createVNode(IconBase, {
              width: 28,
              height: 28,
              name: "close"
            })
          ])
        ], 2)
      ], 512);
    };
  }
};
const MailRequestToast = /* @__PURE__ */ _export_sfc(_sfc_main$4, [["__scopeId", "data-v-35400f80"]]);
const _imports_0 = publicAssetsURL("/images/mail-request/cash-small.webp");
const _hoisted_1$2 = { class: "mail-request-for-authorized__top" };
const _hoisted_2$2 = { class: "mail-request-for-authorized__img-wrapper" };
const _hoisted_3 = {
  key: 0,
  xmlns: "http://www.w3.org/2000/svg",
  width: "68",
  height: "68",
  fill: "none",
  viewBox: "0 0 68 68"
};
const _hoisted_4 = {
  key: 1,
  src: _imports_0,
  alt: ""
};
const _hoisted_5 = { class: "mail-request-for-authorized__header title-h3-primary-head" };
const _hoisted_6 = { key: 0 };
const _hoisted_7 = { key: 1 };
const _hoisted_8 = { class: "mail-request-for-authorized__text body-main-primary" };
const _hoisted_9 = { key: 0 };
const _hoisted_10 = { key: 1 };
const _hoisted_11 = { class: "mail-request-for-authorized__header title-h3-primary-head" };
const _hoisted_12 = {
  key: 0,
  class: "mail-request-for-authorized__action"
};
const _hoisted_13 = { class: "input-wrapper" };
const _hoisted_14 = {
  key: 1,
  class: "mail-request-for-authorized__action"
};
const _sfc_main$3 = {
  __name: "CommonMailRequestPopupMailRequestForAuthorized",
  props: {
    cookiesDomain: {
      type: String,
      default: ""
    }
  },
  emits: ["close"],
  setup(__props, { emit: __emit }) {
    const { $api } = useNuxtApp();
    const emailBus = useEventBus("email");
    const emit = __emit;
    const props = __props;
    const resolvedCookiesDomain = computed(() => {
      return props.cookiesDomain || useRuntimeConfig().public.cookiesDomainUrl;
    });
    const isEmailSent = ref(false);
    const emailIsValid = ref(true);
    const email = ref("");
    const success = ref(false);
    const error = ref({
      status: false,
      title: "",
      message: "",
      showButtonGoToBuy: false
    });
    const mailErrorContent = ref("");
    const { hide: hideMango, show: showMango } = useMango();
    onMounted(() => {
      setTimeout(() => {
        hideMango();
      }, 200);
    });
    const userStore = useUserStore();
    const user = computed(() => userStore.user);
    const bonusesForEmail = useInitStore().bonusesForEmail;
    const fetchUser = (id) => userStore.fetchUser(id);
    const userHasMailCookie = useCookie("userHasMail", {
      maxAge: 60 * 60 * 24 * 30,
      domain: resolvedCookiesDomain.value
    });
    const closeToast = async () => {
      emit("close");
      setTimeout(() => {
        showMango();
      }, 120);
      userHasMailCookie.value = 1;
    };
    const saveEmail = async () => {
      validate();
      if (emailIsValid.value) {
        try {
          const res = await $api.put(
            routes.fetchUser(user.value?.id),
            { ...user.value, email: email.value }
          );
          if (res) {
            success.value = true;
            isEmailSent.value = true;
            userHasMailCookie.value = 1;
            await fetchUser(user.value?.id);
            emailBus.emit(email.value);
          }
        } catch (error2) {
          if (error2) {
            success.value = false;
            isEmailSent.value = true;
            userHasMailCookie.value = 1;
          }
        }
      }
    };
    const validate = () => {
      emailIsValid.value = checkEmail(email.value);
      if (!emailIsValid.value) {
        mailErrorContent.value = "Проверьте адрес электронной почты";
      }
    };
    return (_ctx, _cache) => {
      const _component_nuxt_link = __nuxt_component_2;
      return openBlock(), createElementBlock("div", {
        class: "mail-request-for-authorized",
        onClick: withModifiers(closeToast, ["self"])
      }, [
        createBaseVNode("div", {
          class: normalizeClass(["mail-request-for-authorized__content", { "is-success": unref(success) }])
        }, [
          createBaseVNode("div", _hoisted_1$2, [
            createBaseVNode("div", _hoisted_2$2, [
              unref(success) ? (openBlock(), createElementBlock("svg", _hoisted_3, [..._cache[2] || (_cache[2] = [
                createBaseVNode("path", {
                  stroke: "#fff",
                  "stroke-width": "3",
                  d: "M66.5 34a32.5 32.5 0 1 1-65 0 32.5 32.5 0 0 1 65 0Z"
                }, null, -1),
                createBaseVNode("path", {
                  fill: "#fff",
                  "fill-rule": "evenodd",
                  d: "M30.42 48c-.91 0-1.77-.4-2.33-1.1l-7.5-9.44a2.7 2.7 0 0 1 .57-3.9 3.02 3.02 0 0 1 4.1.53l4.93 6.2 12.4-18.98a3.01 3.01 0 0 1 4.03-.89 2.71 2.71 0 0 1 .94 3.84L32.9 46.7A2.95 2.95 0 0 1 30.56 48h-.14Z",
                  "clip-rule": "evenodd"
                }, null, -1)
              ])])) : (openBlock(), createElementBlock("img", _hoisted_4))
            ]),
            unref(isEmailSent) ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
              createBaseVNode("p", _hoisted_5, [
                unref(success) ? (openBlock(), createElementBlock("span", _hoisted_6, "Вам зачислено " + toDisplayString(unref(bonusesForEmail)) + " бонусов", 1)) : (openBlock(), createElementBlock("span", _hoisted_7, "Бонусы уже получены"))
              ]),
              createBaseVNode("p", _hoisted_8, [
                unref(success) ? (openBlock(), createElementBlock("span", _hoisted_9, [
                  _cache[4] || (_cache[4] = createTextVNode("Узнать состояние баланса бонусов", -1)),
                  _cache[5] || (_cache[5] = createBaseVNode("br", null, null, -1)),
                  _cache[6] || (_cache[6] = createTextVNode("можно в ", -1)),
                  createVNode(_component_nuxt_link, { to: "/account/loyalty" }, {
                    default: withCtx(() => [..._cache[3] || (_cache[3] = [
                      createTextVNode("личном кабинете", -1)
                    ])]),
                    _: 1
                  })
                ])) : (openBlock(), createElementBlock("span", _hoisted_10, [
                  _cache[8] || (_cache[8] = createTextVNode("Возможно, бонусы уже начислены,", -1)),
                  _cache[9] || (_cache[9] = createBaseVNode("br", null, null, -1)),
                  _cache[10] || (_cache[10] = createTextVNode("узнать можно в ", -1)),
                  createVNode(_component_nuxt_link, { to: "/account/loyalty" }, {
                    default: withCtx(() => [..._cache[7] || (_cache[7] = [
                      createTextVNode("личном кабинете", -1)
                    ])]),
                    _: 1
                  })
                ]))
              ])
            ], 64)) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
              createBaseVNode("p", _hoisted_11, " Начислим " + toDisplayString(unref(bonusesForEmail)) + " бонусов на счёт ", 1),
              _cache[11] || (_cache[11] = createBaseVNode("p", { class: "mail-request-for-authorized__text body-main-primary" }, [
                createTextVNode(" Если подпишетесь на нашу рассылку."),
                createBaseVNode("br"),
                createTextVNode("В ней только интересные предложения ")
              ], -1))
            ], 64))
          ]),
          !unref(success) ? (openBlock(), createElementBlock("div", _hoisted_12, [
            createBaseVNode("div", _hoisted_13, [
              withDirectives(createBaseVNode("input", {
                "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => isRef(email) ? email.value = $event : null),
                placeholder: "Введите вашу почту",
                class: normalizeClass(["title-h3-cardname-secondary", [{ "mail-request-for-authorized__action-input--error": !unref(emailIsValid) }, { "mail-request-for-authorized__action__input--warn": unref(error) }]]),
                onBlur: validate,
                onFocus: _cache[1] || (_cache[1] = ($event) => (emailIsValid.value = true, mailErrorContent.value = "")),
                onKeyup: withKeys(saveEmail, ["enter"])
              }, null, 34), [
                [vModelText, unref(email)]
              ]),
              createBaseVNode("p", {
                class: "mail-request-for-authorized__action-input-error-message body-badge-primary-sm",
                style: normalizeStyle([`opacity: ${unref(emailIsValid) ? 1 : 0}`])
              }, toDisplayString(unref(mailErrorContent)), 5)
            ]),
            createBaseVNode("button", {
              class: "mail-request-for-authorized__red-button body-buttons-primary",
              onClick: withModifiers(saveEmail, ["prevent"])
            }, " Получить бонусы ")
          ])) : (openBlock(), createElementBlock("p", _hoisted_14, [
            createVNode(_component_nuxt_link, {
              to: "/catalog/",
              class: "mail-request-for-authorized__red-button body-buttons-primary full-width"
            }, {
              default: withCtx(() => [..._cache[12] || (_cache[12] = [
                createTextVNode(" Потратить бонусы ", -1)
              ])]),
              _: 1
            })
          ])),
          createBaseVNode("button", {
            class: "mail-request-for-authorized__close-btn",
            onClick: withModifiers(closeToast, ["prevent"])
          }, [
            createVNode(IconBase, {
              width: 28,
              height: 28,
              name: "close"
            })
          ])
        ], 2)
      ]);
    };
  }
};
const _hoisted_1$1 = {
  key: 0,
  class: "ui-modal__grabber"
};
const _hoisted_2$1 = {
  key: 1,
  class: "ui-modal__title title-h1-primary"
};
const _sfc_main$2 = {
  __name: "UiUiModal",
  props: {
    title: {
      type: String,
      default: ""
    },
    showCloseButton: {
      type: Boolean,
      default: false
    },
    options: {
      type: Object,
      default: () => ({})
    },
    modelValue: {
      type: Boolean,
      default: true
    },
    type: {
      type: String,
      default: "default",
      validator: (value) => ["default", "bottom"].includes(value)
    }
  },
  emits: ["update:modelValue"],
  setup(__props, { emit: __emit }) {
    const defaultOptions = {
      background: "non-interactive",
      clickToClose: true,
      contentTransition: "vfm-fade",
      displayDirective: "if",
      escToClose: true,
      hideOverlay: false,
      lockScroll: true,
      overlayTransition: "vfm-fade",
      reserveScrollBarGap: false,
      swipeToClose: "none",
      zIndexFn: () => Z_INDEX.modal
    };
    const bottomOptions = {
      swipeToClose: "down",
      contentTransition: "vfm-slide-down",
      overlayTransition: "vfm-fade"
    };
    const props = __props;
    const mergedOptions = computed(
      () => ({
        ...defaultOptions,
        ...props.type === "bottom" ? bottomOptions : {},
        ...props.options
      })
    );
    const emit = __emit;
    const modalClass = computed(() => [
      "ui-modal",
      {
        "ui-modal--bottom": props.type === "bottom"
      }
    ]);
    const contentClass = computed(() => [
      "ui-modal-content",
      {
        "ui-modal-content--bottom": props.type === "bottom"
      }
    ]);
    return (_ctx, _cache) => {
      return openBlock(), createBlock(unref(Ro), mergeProps({
        class: unref(modalClass),
        contentClass: unref(contentClass)
      }, unref(mergedOptions), {
        modelValue: __props.modelValue,
        "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => emit("update:modelValue", $event))
      }), {
        default: withCtx(() => [
          __props.type === "bottom" ? (openBlock(), createElementBlock("div", _hoisted_1$1, [..._cache[2] || (_cache[2] = [
            createBaseVNode("div", { class: "ui-modal__grabber-line" }, null, -1)
          ])])) : createCommentVNode("", true),
          __props.title ? (openBlock(), createElementBlock("div", _hoisted_2$1, toDisplayString(__props.title), 1)) : createCommentVNode("", true),
          __props.showCloseButton ? (openBlock(), createElementBlock("div", {
            key: 2,
            class: "ui-modal__close",
            onClick: _cache[0] || (_cache[0] = ($event) => emit("update:modelValue", false))
          }, [
            createVNode(IconBase, {
              name: "control/close",
              width: 28,
              height: 28
            })
          ])) : createCommentVNode("", true),
          renderSlot(_ctx.$slots, "default")
        ]),
        _: 3
      }, 16, ["class", "contentClass", "modelValue"]);
    };
  }
};
const _hoisted_1 = { class: "view-auth" };
const _hoisted_2 = { class: "view-auth__external" };
const _sfc_main$1 = {
  __name: "ViewAuth",
  props: {
    modelValue: {
      type: Boolean,
      default: false
    }
  },
  emits: ["update:modelValue"],
  setup(__props, { emit: __emit }) {
    const ViewAuthPolicy = createLazyIdleComponent("../components/ViewAuthPolicy.vue", () => __vitePreload(() => import("./ViewAuthPolicy-DLvXvGiO.js"), true ? __vite__mapDeps([11,12,13,1,2,14,15]) : void 0, import.meta.url));
    const ViewAuthExternalProviders = createLazyIdleComponent("../components/ViewAuthExternalProviders.vue", () => __vitePreload(() => import("./ViewAuthExternalProviders-DfgzcycY.js"), true ? __vite__mapDeps([16,1,2,17,18]) : void 0, import.meta.url));
    const ViewAuthForm = createLazyIdleComponent("../components/auth-form/ViewAuthForm.vue", () => __vitePreload(() => import("./ViewAuthForm-DIUpjc4G.js"), true ? __vite__mapDeps([19,1,2,20,17,21,22,23,24,25]) : void 0, import.meta.url));
    const isMobile = computed(() => useDevice().isMobile);
    const props = __props;
    const emit = __emit;
    watch(() => props.modelValue, (newVal) => {
      if (newVal) {
        if (window.ym) {
          window.ym(29743435, "reachGoal", "open_auth_modal");
        }
      }
    });
    return (_ctx, _cache) => {
      return openBlock(), createBlock(_sfc_main$2, {
        title: "Введите номер телефона",
        showCloseButton: !unref(isMobile),
        type: unref(isMobile) ? "bottom" : "default",
        modelValue: props.modelValue,
        "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => emit("update:modelValue", $event))
      }, {
        default: withCtx(() => [
          createBaseVNode("div", _hoisted_1, [
            createVNode(unref(ViewAuthForm), {
              onClose: _cache[0] || (_cache[0] = ($event) => emit("update:modelValue", false))
            }),
            createBaseVNode("div", _hoisted_2, [
              _cache[3] || (_cache[3] = createBaseVNode("div", { class: "view-auth__yandex-divider" }, [
                createBaseVNode("div", { class: "line" }),
                createBaseVNode("div", { class: "title-h3-cardname-primary" }, "или"),
                createBaseVNode("div", { class: "line" })
              ], -1)),
              createVNode(unref(ViewAuthExternalProviders), {
                onClose: _cache[1] || (_cache[1] = ($event) => emit("update:modelValue", false))
              })
            ]),
            createVNode(unref(ViewAuthPolicy))
          ])
        ]),
        _: 1
      }, 8, ["showCloseButton", "type", "modelValue"]);
    };
  }
};
const ViewAuth = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["__scopeId", "data-v-07d6d8a9"]]);
const _sfc_main = {
  __name: "CommonAsides",
  setup(__props) {
    const { $device } = useNuxtApp();
    const config = useRuntimeConfig();
    const { user } = useUser();
    const componentsStore = useComponentsStore();
    const userStore = useUserStore();
    const isRegistrationAside = computed(() => componentsStore.components.registrationAside);
    const isEmployee = computed(() => userStore.isEmployee);
    const showMailRequestForAuthorized = ref(false);
    const mailRequest = ref({
      name: "mail-request-promo300",
      cookieValue: "pending",
      cookieOptions: { maxAge: 30 * 24 * 60 * 60, domain: config.public.cookiesDomainUrl }
    });
    const showMailRequestPopup = computed(() => !$device.isMobile && mailRequest.value.cookieValue === "ready");
    const closeShowMailRequestPopup = (v) => mailRequest.value.cookieValue = v;
    const setToastCookie = (v) => {
      const toastCookie = useCookie(v.name, v.cookieOptions);
      toastCookie.value = v.cookieValue;
      return v.cookieValue;
    };
    const userHasMailCookie = useCookie("userHasMail", {
      maxAge: 60 * 60 * 24 * 30,
      domain: mailRequest.value.cookieOptions.domain
    });
    const mailRequestCookie = useCookie(mailRequest.value.name);
    watch(() => user.value, async (newValue, oldValue) => {
      if (!$device.isMobile && newValue !== oldValue && newValue && !isEmployee.value) {
        await nextTick();
        const mouseMoveHandler = (e) => {
          if (e.clientY < 20) {
            document.removeEventListener("mousemove", mouseMoveHandler);
            mailRequest.value.cookieValue = "ready";
            setToastCookie(mailRequest.value);
          }
        };
        const userHasMail = Boolean(Number(userHasMailCookie.value));
        if (!newValue.id && !userHasMail) {
          const toastInfo = mailRequestCookie.value ? mailRequestCookie.value : setToastCookie(mailRequest.value);
          mailRequest.value.cookieValue = toastInfo;
          if (mailRequest.value.cookieValue === "authorized") {
            setToastCookie(mailRequest.value);
          }
          if (!["completed", "closed"].includes(toastInfo)) {
            window.addEventListener("load", () => {
              if ("ontouchstart" in window) {
                mouseMoveHandler({ clientY: 0 });
              } else {
                document.addEventListener("mousemove", mouseMoveHandler);
              }
            });
          }
        } else if (newValue.id && !userHasMail && !newValue.email_bonuses_awarded) {
          setTimeout(() => {
            showMailRequestForAuthorized.value = true;
          }, 7e3);
        } else {
          userHasMailCookie.value = 1;
          mailRequest.value.cookieValue = "authorized";
          setToastCookie(mailRequest.value);
        }
      }
    }, { immediate: true });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", null, [
        createVNode(ViewAuth, {
          modelValue: unref(isRegistrationAside).visible,
          "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => unref(isRegistrationAside).visible = $event)
        }, null, 8, ["modelValue"]),
        createVNode(AlertsNotifications),
        !unref(isEmployee) ? (openBlock(), createBlock(FeedbackModals, { key: 0 })) : createCommentVNode("", true),
        createVNode(CSIModal),
        !unref($device).isMobile && unref(showMailRequestForAuthorized) && !unref(isEmployee) ? (openBlock(), createBlock(_sfc_main$3, {
          key: 1,
          cookiesDomain: unref(mailRequest).cookieOptions.domain,
          onClose: _cache[1] || (_cache[1] = ($event) => showMailRequestForAuthorized.value = false)
        }, null, 8, ["cookiesDomain"])) : createCommentVNode("", true),
        unref(showMailRequestPopup) && !unref(isEmployee) ? (openBlock(), createBlock(MailRequestToast, {
          key: 2,
          name: unref(mailRequest).name,
          cookieValue: unref(mailRequest).cookieValue,
          cookieOptions: unref(mailRequest).cookieOptions,
          onClose: closeShowMailRequestPopup
        }, null, 8, ["name", "cookieValue", "cookieOptions"])) : createCommentVNode("", true),
        createVNode(FeedBackAside)
      ]);
    };
  }
};
const CommonAsides = Object.assign(_sfc_main, { __name: "CommonAsides" });
export {
  CommonAsides as default
};
