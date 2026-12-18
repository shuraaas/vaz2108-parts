!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "4580bbc5-4a7b-4ec5-8077-c3565b6a6b87", e._sentryDebugIdIdentifier = "sentry-dbid-4580bbc5-4a7b-4ec5-8077-c3565b6a6b87");
  } catch (e2) {
  }
})();
import { a_ as _export_sfc, bp as ref, b1 as openBlock, b2 as createElementBlock, bl as Fragment, bm as renderList, b3 as createBaseVNode, bW as withModifiers, b0 as unref, bB as normalizeClass, cK as useUserStore, bS as useGarageStore, b8 as useNuxtApp, bP as useAuth, de as useFeedbackModalsStore, d5 as useErrorsAlertsStore, bI as watch, bi as onMounted, dd as useCookie, bb as toDisplayString, be as createBlock, b4 as createCommentVNode, b9 as createVNode, bM as withDirectives, cy as vModelText, bC as isRef, bn as withCtx, ba as IconBase, bd as computed, ce as routes, cj as nextTick } from "./entry-BT7JN4QJ.js";
import { _ as _sfc_main$4 } from "./ActionsCheckbox-CIyX0RPe.js";
import { _ as _sfc_main$3 } from "./HorizontalScrollBlock-DEfmo-C6.js";
import _sfc_main$2 from "./MainSelectCarModification-4-cGCA4s.js";
import { N as NewBonusSticker } from "./NewBonusSticker-D6gauCbC.js";
const _hoisted_1$1 = ["for", "onMouseenter", "onClick"];
const _hoisted_2$1 = {
  width: "30",
  height: "29",
  viewBox: "0 0 30 29",
  fill: "none",
  xmlns: "http://www.w3.org/2000/svg"
};
const _hoisted_3$1 = ["fill"];
const _hoisted_4$1 = ["id", "value", "checked"];
const _sfc_main$1 = {
  __name: "CommonReviewsReviewStars",
  props: {
    errors: { type: Number, default: 0 },
    rating: { type: Number, default: 0 }
  },
  emits: ["changeRating"],
  setup(__props, { emit: __emit }) {
    const emit = __emit;
    const props = __props;
    const formDataRating = ref(props.rating);
    const hoverValue = ref(0);
    const isIconFilled = (index) => hoverValue.value >= index || !hoverValue.value && formDataRating.value >= index;
    const handleClick = (value) => {
      if (props.rating) {
        formDataRating.value = formDataRating.value === value ? 0 : value;
      }
      emit("changeRating", value);
    };
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        class: normalizeClass(["review-form-block-stars", { "is-invalid": __props.errors }])
      }, [
        (openBlock(), createElementBlock(Fragment, null, renderList(5, (n) => {
          return createBaseVNode("div", {
            key: n,
            class: "review-form-block-stars__star"
          }, [
            createBaseVNode("label", {
              for: "rate-" + n,
              onMouseenter: ($event) => hoverValue.value = n,
              onMouseleave: _cache[0] || (_cache[0] = ($event) => hoverValue.value = 0),
              onClick: withModifiers(($event) => handleClick(n), ["prevent", "stop"])
            }, [
              (openBlock(), createElementBlock("svg", _hoisted_2$1, [
                createBaseVNode("path", {
                  class: "review-form-block-stars__icon-path",
                  d: "M11.8428 2.07289C12.7408 -0.691038 16.651 -0.691031 17.5491 2.0729L18.9617 6.42043C19.3633 7.6565 20.5152 8.49337 21.8149 8.49337H26.3861C29.2923 8.49337 30.5006 12.2122 28.1495 13.9204L24.4512 16.6073C23.3998 17.3713 22.9598 18.7254 23.3614 19.9614L24.774 24.309C25.6721 27.0729 22.5086 29.3713 20.1575 27.6631L16.4593 24.9762C15.4078 24.2122 13.984 24.2122 12.9326 24.9762L9.23434 27.6631C6.8832 29.3713 3.71976 27.0729 4.61782 24.309L6.03041 19.9614C6.43204 18.7254 5.99206 17.3713 4.9406 16.6073L1.24237 13.9204C-1.10877 12.2122 0.0995598 8.49337 3.00573 8.49337H7.57699C8.87667 8.49337 10.0285 7.65649 10.4302 6.42042L11.8428 2.07289Z",
                  fill: isIconFilled(n) ? "#F2B918" : "rgba(2, 8, 17, 0.24)"
                }, null, 8, _hoisted_3$1)
              ]))
            ], 40, _hoisted_1$1),
            createBaseVNode("input", {
              id: "rate-" + n,
              type: "radio",
              name: "rating",
              value: n,
              checked: unref(formDataRating) === n,
              hidden: ""
            }, null, 8, _hoisted_4$1)
          ]);
        }), 64))
      ], 2);
    };
  }
};
const ReviewStars = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["__scopeId", "data-v-2d324734"]]);
const _hoisted_1 = {
  key: 0,
  class: "review-form-block review-form-block--success"
};
const _hoisted_2 = { class: "review-form-success" };
const _hoisted_3 = { class: "review-form-success__title" };
const _hoisted_4 = { class: "review-form-block" };
const _hoisted_5 = {
  key: 1,
  class: "review-form__comment-length"
};
const _hoisted_6 = { class: "review-form-block" };
const _hoisted_7 = {
  key: 1,
  class: "review-form__comment-length"
};
const _hoisted_8 = { class: "review-form-block" };
const _hoisted_9 = { class: "review-form-block__title title-h3-primary-head" };
const _hoisted_10 = {
  key: 3,
  class: "review-form__comment-length"
};
const _hoisted_11 = {
  key: 1,
  class: "review-form-block"
};
const _hoisted_12 = { class: "review-form-block" };
const _hoisted_13 = ["onClick"];
const _hoisted_14 = {
  key: 0,
  class: "review-form-image__progress"
};
const _hoisted_15 = ["src"];
const _hoisted_16 = { class: "review-form-image__close" };
const _hoisted_17 = { class: "review-form-block" };
const _hoisted_18 = ["onClick"];
const _hoisted_19 = {
  key: 0,
  class: "review-form-image__progress"
};
const _hoisted_20 = ["src"];
const _hoisted_21 = { class: "review-form-image__close" };
const _hoisted_22 = { class: "review-form-block" };
const _hoisted_23 = {
  key: 2,
  class: "review-form-block review-form-block--checkbox"
};
const _hoisted_24 = ["disabled"];
const _hoisted_25 = {
  key: 1,
  class: "body-buttons-primary"
};
const _sfc_main = {
  __name: "CommonReviewsReviewForm",
  props: {
    productId: {
      type: Number,
      default: 0
    },
    orderItemId: {
      type: Number,
      default: 0
    },
    star: {
      type: Number,
      default: 0
    },
    showCar: {
      type: Boolean,
      default: null
    },
    // eslint-disable-next-line vue/prop-name-casing
    max_bonuses_for_review: {
      type: Number,
      default: 0
    },
    completed: {
      type: Boolean,
      default: false
    },
    isAddition: {
      type: Boolean
    },
    additionReviewId: {
      type: Number,
      default: 0
    },
    reviewTariffs: {
      type: Object,
      default: () => ({})
    }
  },
  emits: ["sendSuccess", "success", "additionCreate"],
  setup(__props, { emit: __emit }) {
    const userStore = useUserStore();
    const garageStore = useGarageStore();
    const selectedCar = computed(() => garageStore.selectedCar);
    const { $api } = useNuxtApp();
    const { refresh, logout } = useAuth();
    const feedbackModalsStore = useFeedbackModalsStore();
    const errorAlertsStore = useErrorsAlertsStore();
    const addAlert = (payload) => errorAlertsStore.addAlert(payload);
    const emit = __emit;
    const props = __props;
    const formData = ref({
      advantages: "",
      disadvantages: "",
      comment: "",
      images: [],
      videos: [],
      rating: props.star || 0,
      anonymously: false
    });
    const imageFiles = ref([]);
    const videoFiles = ref([]);
    const errors = ref([]);
    const loading = ref(false);
    const commentLengthString = ref("");
    const advantagesLengthString = ref("");
    const disadvantagesLengthString = ref("");
    const bonusesForReview = ref({
      grade: 0,
      plus: 0,
      minus: 0,
      comment: 0,
      compatibility: 0,
      image: 0,
      video: 0
    });
    const additionComment = ref("");
    const selectCarModificationRef = ref(null);
    const starsRef = ref(null);
    const imageInput = ref(null);
    const videoInput = ref(null);
    const isEmployee = computed(() => userStore.isEmployee);
    const getErrors = computed(() => {
      const errorObject = {
        rating: 0,
        images: 0
      };
      errors.value.forEach((el) => {
        switch (el.id) {
          case 1:
            errorObject.rating += 1;
            break;
          case 3:
            errorObject.images += 1;
            break;
        }
      });
      return errorObject;
    });
    watch(
      formData,
      (newValue) => {
        try {
          sessionStorage.setItem(
            "reviewFormData",
            JSON.stringify({ ...newValue, productId: props.productId })
          );
        } catch {
          console.log("User has not access to session storage");
        }
      },
      { deep: true }
    );
    onMounted(async () => {
      garageStore.selectedCar = null;
      const partOfComment = Math.floor(props.reviewTariffs.comment / 3);
      bonusesForReview.value = {
        grade: +props.reviewTariffs.grade,
        plus: +partOfComment,
        minus: +partOfComment,
        comment: +partOfComment,
        compatibility: +props.reviewTariffs.car,
        image: +props.reviewTariffs.image,
        video: +props.reviewTariffs.video
      };
      try {
        if (sessionStorage.getItem("reviewFormData")) {
          const {
            advantages,
            disadvantages,
            comment,
            rating,
            anonymously,
            productId
          } = JSON.parse(sessionStorage.getItem("reviewFormData"));
          if (productId === props.productId) {
            formData.value.advantages = advantages || "";
            formData.value.disadvantages = disadvantages || "";
            formData.value.comment = comment || "";
            formData.value.rating = rating || props.star || 0;
            formData.value.anonymously = anonymously || false;
          } else {
            sessionStorage.removeItem("reviewFormData");
            formData.value.rating = props.star || 0;
          }
        } else {
          formData.value.rating = props.star || 0;
        }
      } catch {
        console.log("User has not access to session storage");
      }
      await nextTick(() => {
        document.querySelectorAll(".review-form__textarea").forEach((element) => {
          element.style.height = element.scrollHeight + "px";
        });
      });
      if (props.completed) {
        await addAlert({
          text: "Спасибо за отзыв! Мы опубликуем его через некоторое время",
          imgType: 0,
          type: 5
        });
      }
    });
    const checkErrors = () => {
      errors.value = [];
      if (!formData.value.rating) {
        errors.value.push({
          id: 1,
          text: "Обязательное поле"
        });
      }
      setTimeout(() => {
        errors.value = [];
      }, 3e3);
      if (errors.value.length > 0) {
        starsRef.value.scrollIntoView({
          block: "center",
          behavior: "smooth"
        });
        return true;
      }
    };
    const onInput = (event, type) => {
      if (event.target.scrollHeight > 0) {
        event.target.style.height = event.target.scrollHeight + "px";
      }
      if (type === "comment" && +event.target.textLength) {
        commentLengthString.value = `${event.target.textLength}/2000`;
      } else if (type === "advantages" && +event.target.textLength) {
        advantagesLengthString.value = `${event.target.textLength}/2000`;
      } else if (type === "disadvantages" && +event.target.textLength) {
        disadvantagesLengthString.value = `${event.target.textLength}/2000`;
      } else if (type === "comment") {
        commentLengthString.value = "";
      } else if (type === "advantages") {
        advantagesLengthString.value = "";
      } else if (type === "disadvantages") {
        disadvantagesLengthString.value = "";
      }
    };
    const isImageDownloading = ref(false);
    const onChangeImage = async (e) => {
      const newFiles = Array.from(e.target.files).filter(
        (file) => ["image/png", "image/jpeg", "image/webp"].includes(file.type)
      );
      imageFiles.value = [...newFiles];
      newFiles.forEach((file) => {
        formData.value.images.push({
          progress: 10,
          index: formData.value.images.length,
          file,
          src: "",
          error: false
        });
      });
      const loadImage = async (file, index) => {
        const data = new FormData();
        data.append("image", file);
        if (props.isAddition) {
          data.append("isProductReviewAddition", 1);
        }
        isImageDownloading.value = true;
        const res = await $api.post("/api/v1/product-reviews/save-image", data, {
          onUploadProgress: (progressEvent) => {
            const percentCompleted = Math.round(
              progressEvent.loaded * 100 / progressEvent.total
            );
            if (percentCompleted > 10) {
              formData.value.images[index].progress = percentCompleted;
            }
          }
        }).catch((err) => {
          formData.value.images[index].error = true;
          addAlert({
            type: 2,
            text: err._data?.message || "Произошла ошибка"
          });
        });
        if (res && res.icon_64_url) {
          formData.value.images[index].previewSrc = URL.createObjectURL(file);
          formData.value.images[index].src = res.icon_64_url;
          formData.value.images[index].id = res.image_id;
        }
      };
      for (let i = 0; i < formData.value.images.length; i++) {
        const element = formData.value.images[i];
        await loadImage(element.file, i);
        if (element.error) {
          setTimeout(() => {
            formData.value.images = formData.value.images.filter((el) => el.id !== element.id);
          }, 2e3);
        }
      }
      imageFiles.value = [];
      isImageDownloading.value = false;
    };
    const isVideoDownloading = ref(false);
    const onChangeVideo = async (e) => {
      const newFiles = Array.from(e.target.files);
      videoFiles.value = [...newFiles];
      formData.value.videos = [];
      newFiles.forEach((file) => {
        formData.value.videos.push({
          progress: 10,
          index: formData.value.videos.length,
          file,
          src: "",
          error: false
        });
      });
      const loadVideo = async (file, index) => {
        const data = new FormData();
        data.append("video", file);
        if (props.isAddition) {
          data.append("isProductReviewAddition", 1);
        }
        isVideoDownloading.value = true;
        const res = await $api.post("/api/v1/product-reviews/save-video", data, {
          onUploadProgress: (progressEvent) => {
            const percentCompleted = Math.round(
              progressEvent.loaded * 100 / progressEvent.total
            );
            if (percentCompleted > 10 && percentCompleted < 99) {
              formData.value.videos[index].progress = percentCompleted;
            }
          }
        }).catch((err) => {
          formData.value.videos[index].error = true;
          addAlert({
            type: 1,
            text: err._data?.message || "Произошла ошибка"
          });
        });
        if (res && res.video_url) {
          formData.value.videos[index].progress = 99;
          setTimeout(() => {
            formData.value.videos[index].progress = 100;
            formData.value.videos[index].previewSrc = URL.createObjectURL(file);
            formData.value.videos[index].src = res.video_url;
            formData.value.videos[index].id = res.video_id;
          }, 500);
        }
      };
      for (let i = 0; i < formData.value.videos.length; i++) {
        const element = formData.value.videos[i];
        await loadVideo(element.file, i);
        if (element.error) {
          setTimeout(() => {
            formData.value.videos = formData.value.videos.filter((el) => el.id !== element.id);
          }, 2e3);
        }
      }
      isVideoDownloading.value = false;
    };
    const removeImage = async (id) => {
      imageInput.value.value = null;
      formData.value.images = formData.value.images.filter((image) => image.id !== id);
      await $api.post("/api/v1/product-reviews/delete-image?imageId=" + id).catch((err) => {
        addAlert({
          type: 2,
          text: err.response.data?.message || "Произошла ошибка"
        });
      });
    };
    const removeVideo = async (id) => {
      videoInput.value.value = null;
      formData.value.videos = formData.value.videos.filter((video) => video.id !== id);
      await $api.post("/api/v1/product-reviews/delete-video?videoId=" + id).catch((err) => {
        addAlert({
          type: 2,
          text: err.response.data?.message || "Произошла ошибка"
        });
      });
    };
    const isError = ref(false);
    const errorMessage = ref("");
    const changeProductReview = async () => {
      loading.value = true;
      try {
        const res = await $api.post(routes.changeProductReview(), {
          product_review_id: props.additionReviewId,
          rating: formData.value.rating + "",
          comment: additionComment.value,
          imageIds: formData.value.images.filter((el) => el.id).map((el) => el.id),
          videoIds: formData.value.videos.filter((el) => el.id).map((el) => el.id)
        });
        if (res.error) {
          isError.value = true;
          errorMessage.value = res.response.message;
        } else {
          await addAlert({
            text: "Спасибо за отзыв! Мы опубликуем его через некоторое время",
            imgType: 0,
            type: 5
          });
        }
      } catch (error) {
        console.warn(error);
      }
      emit("additionCreate");
      loading.value = false;
    };
    const token = useCookie("access_token");
    const onSubmit = async () => {
      if (props.isAddition) {
        await changeProductReview();
        return;
      }
      if (checkErrors()) {
        return;
      }
      let carString = "";
      if (props.showCar && selectedCar.value) {
        const carInfos = [];
        if (selectedCar.value.mark?.value) {
          carInfos.push(selectedCar.value.mark.value);
        }
        if (selectedCar.value.automodel?.value) {
          carInfos.push(selectedCar.value.automodel.value);
        } else if (selectedCar.value.laximo?.model?.value) {
          carInfos.push(selectedCar.value.laximo.model.value);
        }
        if (selectedCar.value.modification?.value) {
          carInfos.push(selectedCar.value.modification.value);
        }
        if (selectedCar.value.body?.value) {
          carInfos.push(selectedCar.value.body.value);
        }
        if (selectedCar.value.year?.value) {
          carInfos.push(selectedCar.value.year.value);
        }
        carString = carInfos.join(" ");
      }
      const data = {
        product_id: props.productId || null,
        order_item_id: props.orderItemId || null,
        rating: formData.value.rating,
        pros: formData.value.advantages,
        cons: formData.value.disadvantages,
        comment: formData.value.comment,
        car: selectedCar.value ? carString : null,
        anonymously: formData.value.anonymously,
        imageIds: formData.value.images.filter((el) => el.id).map((el) => el.id),
        videoIds: formData.value.videos.filter((el) => el.id).map((el) => el.id)
      };
      loading.value = true;
      try {
        if (!token.value) {
          await refresh();
        }
        if (!token) {
          await logout();
          addAlert({
            type: 2,
            text: "Произошла ошибка авторизации. Вы автоматически вышли из своего аккаунта."
          });
          return;
        }
        await $api.post(routes.sendProductReview(), data);
        ym(29743435, "reachGoal", "send_feedback_product_button");
        emit("success");
        await addAlert({
          text: "Спасибо за отзыв! Мы опубликуем его через некоторое время",
          imgType: 0,
          type: 5
        });
        loading.value = false;
        try {
          sessionStorage.removeItem("reviewFormData");
        } catch {
          console.log("User has not access to session storage");
        }
        emit("sendSuccess", props.productId);
        feedbackModalsStore.SET_ALL_MAX_BONUSES(feedbackModalsStore.allAvailableMaxBonuses - props.max_bonuses_for_review);
      } catch (error) {
        await addAlert({ text: error.data.errors.order_item_id[0] });
      }
      loading.value = false;
    };
    const onImageInputClick = () => {
      if (imageInput.value) {
        imageInput.value.click();
      }
    };
    const onVideoInputClick = () => {
      if (videoInput.value) {
        videoInput.value.click();
      }
    };
    const isSendBtnDisabled = computed(() => {
      if (props.isAddition) {
        return loading.value || !additionComment.value.length || isVideoDownloading.value || isImageDownloading.value;
      }
      return loading.value || isVideoDownloading.value || isImageDownloading.value;
    });
    const onChangeRating = (rating) => {
      formData.value.rating = rating;
    };
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("form", {
        ref: "reviewForm",
        class: normalizeClass(["review-form", { "review-form--disabled": unref(loading) }])
      }, [
        unref(isError) ? (openBlock(), createElementBlock("div", _hoisted_1, [
          createBaseVNode("div", _hoisted_2, [
            createBaseVNode("div", null, [
              createBaseVNode("div", _hoisted_3, toDisplayString(unref(errorMessage)), 1)
            ])
          ])
        ])) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
          createBaseVNode("div", {
            ref_key: "starsRef",
            ref: starsRef,
            class: "review-form-block"
          }, [
            _cache[9] || (_cache[9] = createBaseVNode("h3", { class: "review-form-block__title title-h3-primary-head" }, " Оценка товара ", -1)),
            unref(bonusesForReview).grade && !unref(isEmployee) ? (openBlock(), createBlock(NewBonusSticker, {
              key: 0,
              class: "review-form-block__bonus-sticker",
              text: `+${unref(bonusesForReview).grade}`,
              isDisabled: !unref(formData).rating
            }, null, 8, ["text", "isDisabled"])) : createCommentVNode("", true),
            createVNode(ReviewStars, {
              rating: Number(unref(formData).rating),
              errors: unref(getErrors).rating,
              onChangeRating
            }, null, 8, ["rating", "errors"])
          ], 512),
          !__props.isAddition ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
            createBaseVNode("div", _hoisted_4, [
              _cache[10] || (_cache[10] = createBaseVNode("h3", { class: "review-form-block__title title-h3-primary-head" }, " Плюсы ", -1)),
              unref(bonusesForReview).plus && !unref(isEmployee) ? (openBlock(), createBlock(NewBonusSticker, {
                key: 0,
                class: "review-form-block__bonus-sticker",
                text: `+${unref(bonusesForReview).plus}`,
                isDisabled: !unref(formData).advantages
              }, null, 8, ["text", "isDisabled"])) : createCommentVNode("", true),
              withDirectives(createBaseVNode("textarea", {
                "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => unref(formData).advantages = $event),
                type: "text",
                class: "review-form__textarea title-h3-cardname-secondary",
                placeholder: "Что понравилось",
                maxlength: "2000",
                onInput: _cache[1] || (_cache[1] = ($event) => onInput($event, "advantages"))
              }, null, 544), [
                [vModelText, unref(formData).advantages]
              ]),
              unref(advantagesLengthString) ? (openBlock(), createElementBlock("div", _hoisted_5, toDisplayString(unref(advantagesLengthString)), 1)) : createCommentVNode("", true)
            ]),
            createBaseVNode("div", _hoisted_6, [
              _cache[11] || (_cache[11] = createBaseVNode("h3", { class: "review-form-block__title title-h3-primary-head" }, " Минусы ", -1)),
              unref(bonusesForReview).minus && !unref(isEmployee) ? (openBlock(), createBlock(NewBonusSticker, {
                key: 0,
                class: "review-form-block__bonus-sticker",
                text: `+${unref(bonusesForReview).minus}`,
                isDisabled: !unref(formData).disadvantages
              }, null, 8, ["text", "isDisabled"])) : createCommentVNode("", true),
              withDirectives(createBaseVNode("textarea", {
                "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => unref(formData).disadvantages = $event),
                type: "text",
                class: "review-form__textarea title-h3-cardname-secondary",
                placeholder: "Что не понравилось",
                maxlength: "2000",
                onInput: _cache[3] || (_cache[3] = ($event) => onInput($event, "disadvantages"))
              }, null, 544), [
                [vModelText, unref(formData).disadvantages]
              ]),
              unref(disadvantagesLengthString) ? (openBlock(), createElementBlock("div", _hoisted_7, toDisplayString(unref(disadvantagesLengthString)), 1)) : createCommentVNode("", true)
            ])
          ], 64)) : createCommentVNode("", true),
          createBaseVNode("div", _hoisted_8, [
            createBaseVNode("h3", _hoisted_9, toDisplayString(__props.isAddition ? "Дополнение к отзыву" : "Комментарий"), 1),
            unref(bonusesForReview).comment && !__props.isAddition && !unref(isEmployee) ? (openBlock(), createBlock(NewBonusSticker, {
              key: 0,
              class: "review-form-block__bonus-sticker",
              text: `+${unref(bonusesForReview).comment}`,
              isDisabled: !unref(formData).comment
            }, null, 8, ["text", "isDisabled"])) : createCommentVNode("", true),
            __props.isAddition ? withDirectives((openBlock(), createElementBlock("textarea", {
              key: 1,
              "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => isRef(additionComment) ? additionComment.value = $event : null),
              maxlength: "2000",
              type: "text",
              class: "review-form__textarea title-h3-cardname-secondary",
              placeholder: "Дополнение к отзыву"
            }, null, 512)), [
              [vModelText, unref(additionComment)]
            ]) : withDirectives((openBlock(), createElementBlock("textarea", {
              key: 2,
              "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => unref(formData).comment = $event),
              maxlength: "2000",
              type: "text",
              class: "review-form__textarea title-h3-cardname-secondary",
              placeholder: "Комментарии и впечатления",
              onInput: _cache[6] || (_cache[6] = ($event) => onInput($event, "comment"))
            }, null, 544)), [
              [vModelText, unref(formData).comment]
            ]),
            unref(commentLengthString) ? (openBlock(), createElementBlock("div", _hoisted_10, toDisplayString(unref(commentLengthString)), 1)) : createCommentVNode("", true)
          ]),
          __props.showCar ? (openBlock(), createElementBlock("div", _hoisted_11, [
            _cache[12] || (_cache[12] = createBaseVNode("h3", { class: "car-select-on-feedback-form__title" }, [
              createBaseVNode("span", { class: "is-desktop" }, "Товар подошел к автомобилю"),
              createBaseVNode("span", { class: "is-mobile" }, "Товар подошел к авто")
            ], -1)),
            unref(bonusesForReview).compatibility && !unref(isEmployee) ? (openBlock(), createBlock(NewBonusSticker, {
              key: 0,
              class: "review-form-block__bonus-sticker",
              text: `+${unref(bonusesForReview).compatibility}`,
              isDisabled: !unref(selectedCar)
            }, null, 8, ["text", "isDisabled"])) : createCommentVNode("", true),
            createVNode(unref(_sfc_main$2), {
              ref_key: "selectCarModificationRef",
              ref: selectCarModificationRef,
              class: "mt10px",
              typeFromPage: "MarkModelSelectCarModification",
              mainStyleType: "mark-model",
              options: ["vertical"],
              hideSubmitBtn: true
            }, null, 512)
          ])) : createCommentVNode("", true),
          createBaseVNode("div", _hoisted_12, [
            _cache[13] || (_cache[13] = createBaseVNode("h3", { class: "review-form-block__title title-h3-primary-head" }, " Фото ", -1)),
            unref(bonusesForReview).image && !__props.isAddition && !unref(isEmployee) ? (openBlock(), createBlock(NewBonusSticker, {
              key: 0,
              class: "review-form-block__bonus-sticker",
              text: `+${unref(bonusesForReview).image}`,
              isDisabled: !unref(formData).images.length
            }, null, 8, ["text", "isDisabled"])) : createCommentVNode("", true),
            createVNode(unref(_sfc_main$3), null, {
              default: withCtx(() => [
                createBaseVNode("div", {
                  class: normalizeClass(["review-form-block-images", { "is-invalid": unref(getErrors).images }])
                }, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(unref(formData).images, (img, i) => {
                    return openBlock(), createElementBlock("div", {
                      key: i,
                      class: normalizeClass(["review-form-image", [
                        {
                          "review-form-image--loader": img.progress <= 100 && !img.src
                        },
                        { "review-form-image--error": img.error }
                      ]]),
                      onClick: ($event) => removeImage(img.id)
                    }, [
                      img.progress <= 100 && !img.src ? (openBlock(), createElementBlock("div", _hoisted_14, toDisplayString(img.progress) + "% ", 1)) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                        createBaseVNode("img", {
                          ref_for: true,
                          ref: "image",
                          class: "review-form-image__image",
                          src: img.previewSrc,
                          width: "220",
                          height: "220",
                          alt: "image preview"
                        }, null, 8, _hoisted_15),
                        createBaseVNode("button", _hoisted_16, [
                          createVNode(IconBase, {
                            width: 20,
                            height: 20,
                            name: "control/close"
                          })
                        ])
                      ], 64))
                    ], 10, _hoisted_13);
                  }), 128)),
                  createBaseVNode("button", {
                    class: "review-form__action-btn",
                    onClick: withModifiers(onImageInputClick, ["prevent"])
                  }, [
                    createVNode(IconBase, { name: "control/image" })
                  ])
                ], 2)
              ]),
              _: 1
            })
          ]),
          createBaseVNode("div", _hoisted_17, [
            _cache[14] || (_cache[14] = createBaseVNode("h3", { class: "review-form-block__title title-h3-primary-head" }, " Видео ", -1)),
            unref(bonusesForReview).video && !__props.isAddition && !unref(isEmployee) ? (openBlock(), createBlock(NewBonusSticker, {
              key: 0,
              class: "review-form-block__bonus-sticker",
              text: `+${unref(bonusesForReview).video}`,
              isDisabled: !unref(formData).videos.length
            }, null, 8, ["text", "isDisabled"])) : createCommentVNode("", true),
            createVNode(unref(_sfc_main$3), null, {
              default: withCtx(() => [
                createBaseVNode("div", {
                  class: normalizeClass(["review-form-block-images", { "is-invalid": unref(getErrors).images }])
                }, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(unref(formData).videos, (video, i) => {
                    return openBlock(), createElementBlock("div", {
                      key: i,
                      class: normalizeClass(["review-form-image review-form-image--video", [
                        {
                          "review-form-image--loader": video.progress <= 100 && !video.src
                        },
                        { "review-form-image--error": video.error }
                      ]]),
                      onClick: ($event) => removeVideo(video.id)
                    }, [
                      video.progress <= 100 && !video.src ? (openBlock(), createElementBlock("div", _hoisted_19, toDisplayString(video.progress) + "% ", 1)) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                        createBaseVNode("video", {
                          src: video.previewSrc,
                          class: "review-form-image__image",
                          style: { "width": "100%", "height": "100%" }
                        }, null, 8, _hoisted_20),
                        createBaseVNode("button", _hoisted_21, [
                          createVNode(IconBase, {
                            width: 20,
                            height: 20,
                            name: "control/close"
                          })
                        ])
                      ], 64))
                    ], 10, _hoisted_18);
                  }), 128)),
                  createBaseVNode("button", {
                    class: "review-form__action-btn",
                    onClick: withModifiers(onVideoInputClick, ["prevent"])
                  }, [
                    createVNode(IconBase, { name: "control/video" })
                  ])
                ], 2)
              ]),
              _: 1
            })
          ]),
          createBaseVNode("div", _hoisted_22, [
            createBaseVNode("input", {
              ref_key: "imageInput",
              ref: imageInput,
              class: "review-form-input--hidden",
              type: "file",
              accept: "image/png, image/jpeg, image/webp",
              multiple: "",
              onChange: onChangeImage
            }, null, 544),
            createBaseVNode("input", {
              ref_key: "videoInput",
              ref: videoInput,
              class: "review-form-input--hidden",
              type: "file",
              accept: "video/*",
              onChange: onChangeVideo
            }, null, 544)
          ]),
          !__props.isAddition ? (openBlock(), createElementBlock("div", _hoisted_23, [
            createVNode(unref(_sfc_main$4), {
              modelValue: unref(formData).anonymously,
              "onUpdate:modelValue": [
                _cache[7] || (_cache[7] = ($event) => unref(formData).anonymously = $event),
                _cache[8] || (_cache[8] = ($event) => unref(formData).anonymously = $event)
              ],
              class: "review-form-block__checkbox",
              description: "Оставить отзыв анонимно",
              checkboxType: "inline"
            }, null, 8, ["modelValue"])
          ])) : createCommentVNode("", true),
          createBaseVNode("div", {
            class: normalizeClass(["review-form-block", { "review-form-block--loading": unref(loading) }])
          }, [
            createBaseVNode("button", {
              class: "review-form__submit",
              disabled: unref(isSendBtnDisabled),
              onClick: withModifiers(onSubmit, ["prevent"])
            }, [
              unref(loading) ? (openBlock(), createBlock(IconBase, {
                key: 0,
                name: "spinner"
              })) : (openBlock(), createElementBlock("span", _hoisted_25, "Отправить"))
            ], 8, _hoisted_24)
          ], 2)
        ], 64))
      ], 2);
    };
  }
};
export {
  ReviewStars as R,
  _sfc_main as _
};
