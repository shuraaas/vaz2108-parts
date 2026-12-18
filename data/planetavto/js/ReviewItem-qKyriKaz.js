const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./ImageSidebar-wTwJoPyj.js","./entry-BT7JN4QJ.js","./entry.DbKq0CpN.css","./_virtual_public-CIJ79k2V.js","./PriceInProductPage-CQ635ZSG.js","./OldPrice-BN6fOF7q.js","./OldPrice.DyTTscoK.css","./DiscountLabel-p-M-Wois.js","./DiscountLabel.DumPPeZF.css","./text-CsB_KjQS.js","./PriceInProductPage.I5jw_EW4.css","./LastSalePrice-DB1Tv5v_.js","./LastSalePrice.CT5Jm9Oc.css","./ImageSidebar.BMZVxKaS.css","./AsideComponent-B0VxsTBq.js","./_virtual_public-Ca3iWl4_.js","./_virtual_public-BajaPB4Q.js","./_virtual_public-CggNmTrd.js","./AsideComponent.DvmMG6Ad.css","./SimpleSidebar-COQmefYA.js","./SimpleSidebar.CFlXNctn.css"])))=>i.map(i=>d[i]);
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "988c9af2-4135-4b6b-8a7e-daf91e04307a", e._sentryDebugIdIdentifier = "sentry-dbid-988c9af2-4135-4b6b-8a7e-daf91e04307a");
  } catch (e2) {
  }
})();
import { a_ as _export_sfc, b1 as openBlock, b2 as createElementBlock, b3 as createBaseVNode, b9 as createVNode, ba as IconBase, bb as toDisplayString, b0 as unref, bB as normalizeClass, bd as computed, cK as useUserStore, bU as onBeforeRouteLeave, bi as onMounted, be as createBlock, bn as withCtx, b4 as createCommentVNode, bl as Fragment, bM as withDirectives, bO as Transition, bm as renderList, bW as withModifiers, bp as ref, bt as defineAsyncComponent, bu as __vitePreload, aY as useRuntimeConfig } from "./entry-BT7JN4QJ.js";
import { v as vOnClickOutside } from "./index-BnYK4g_T.js";
import { _ as _sfc_main$3 } from "./LinkWithDomain-DDmhNreD.js";
import { _ as _sfc_main$4 } from "./ReviewForm-Ciyc__rF.js";
const _hoisted_1$2 = { class: "review-star" };
const _hoisted_2$1 = { class: "review-star__icon" };
const _hoisted_3$1 = { class: "review-star__rating body-badge-primary-lg" };
const _sfc_main$2 = {
  __name: "CommonReviewsReviewStar",
  props: {
    rating: {
      type: [Number, String]
    }
  },
  setup(__props) {
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$2, [
        createBaseVNode("div", _hoisted_2$1, [
          createVNode(IconBase, {
            width: 20,
            height: 19,
            name: "favorite/star-fill"
          })
        ]),
        createBaseVNode("span", _hoisted_3$1, toDisplayString(Number(__props.rating).toFixed(1)), 1)
      ]);
    };
  }
};
const ReviewStar = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["__scopeId", "data-v-4e93cf2a"]]);
const _hoisted_1$1 = { class: "review-avatar__name body-badge-primary-sm-sb" };
const _sfc_main$1 = {
  __name: "CommonReviewsReviewAvatar",
  props: {
    name: {
      type: String,
      default: ""
    }
  },
  setup(__props) {
    const props = __props;
    const firstLetter = computed(() => {
      return props.name ? props.name[0].toUpperCase() : "А";
    });
    const lastLetter = computed(() => {
      const lastLetter2 = props.name?.split(" ")[1];
      return lastLetter2 ? lastLetter2[0].toUpperCase() : "";
    });
    const getColorByFirstLetter = (firstLetter2) => {
      const colorLetterModel = /* @__PURE__ */ new Map([
        ["1", /[а-жё]|[w-z]/i],
        ["2", /[з-н]|[r-v]/i],
        ["3", /[о-ф]|[k-p]/i],
        ["4", /[х-щ]|[f-j]/i],
        ["5", /[ь-я]|[a-e]/i],
        ["6", /[0-9]/i]
      ]);
      let styleClass = "";
      for (const [color, regExp] of colorLetterModel) {
        if (firstLetter2.match(regExp)) {
          styleClass = `review-avatar_${color}`;
          break;
        }
      }
      return styleClass;
    };
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        class: normalizeClass(["review-avatar", getColorByFirstLetter(unref(firstLetter))])
      }, [
        createBaseVNode("span", _hoisted_1$1, toDisplayString(unref(lastLetter).length ? unref(firstLetter) + unref(lastLetter) : unref(firstLetter)), 1)
      ], 2);
    };
  }
};
const ReviewAvatar = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["__scopeId", "data-v-c5f7e4ed"]]);
const _hoisted_1 = { class: "review-item" };
const _hoisted_2 = { class: "review-item__header" };
const _hoisted_3 = { class: "review-item__header-wrapper" };
const _hoisted_4 = { class: "review-item__name-inner" };
const _hoisted_5 = { class: "review-item__name body-badge-primary-lg" };
const _hoisted_6 = { class: "review-item__date body-buttons-secondary-reg" };
const _hoisted_7 = ["src"];
const _hoisted_8 = { class: "review-item__product-preview-name body-badge-primary-sm" };
const _hoisted_9 = {
  key: 0,
  class: "review-item__dropdown"
};
const _hoisted_10 = { class: "title-h3-cardname-primary-sm" };
const _hoisted_11 = {
  key: 0,
  class: "review-item__item"
};
const _hoisted_12 = { class: "review-item__text body-main-primary" };
const _hoisted_13 = {
  key: 1,
  class: "review-item__item"
};
const _hoisted_14 = { class: "review-item__text body-main-primary" };
const _hoisted_15 = {
  key: 2,
  class: "review-item__item"
};
const _hoisted_16 = { class: "review-item__text body-main-primary" };
const _hoisted_17 = {
  key: 3,
  class: "review-item__item"
};
const _hoisted_18 = { class: "review-item__text body-main-primary" };
const _hoisted_19 = {
  key: 4,
  class: "review-item__item"
};
const _hoisted_20 = { class: "review-item__media" };
const _hoisted_21 = ["src", "onClick"];
const _hoisted_22 = ["src"];
const _hoisted_23 = { class: "review-item__video-icon" };
const _hoisted_24 = { class: "review-item__title body-badge-primary-sm" };
const _hoisted_25 = { class: "review-item__text body-main-primary" };
const _hoisted_26 = {
  key: 0,
  class: "review-item__media"
};
const _hoisted_27 = ["src", "onClick"];
const _hoisted_28 = ["onClick"];
const _hoisted_29 = { class: "review-item__sidebar" };
const _hoisted_30 = { class: "review-item__sidebar-header" };
const _hoisted_31 = { class: "review-item__sidebar-item" };
const _hoisted_32 = { class: "review-item__sidebar-item-image" };
const _hoisted_33 = ["src", "alt"];
const _hoisted_34 = { class: "review-item__sidebar-item-name title-h3-cardname-primary" };
const _sfc_main = {
  __name: "CommonReviewsReviewItem",
  props: {
    review: {
      type: Object,
      default: () => {
      }
    },
    product: {
      type: Object,
      default: () => {
      }
    },
    countProductsInCart: {
      type: Number,
      default: 0
    },
    showPriceForItem: {
      type: Boolean
    },
    availableToBuy: {
      type: Boolean,
      default: false
    },
    isMobile: {
      type: Boolean
    },
    image: {
      type: String,
      default: ""
    },
    isBrandPage: {
      type: Boolean
    }
  },
  emits: ["addToCart"],
  setup(__props) {
    const ImageSidebar = defineAsyncComponent(() => __vitePreload(() => import("./ImageSidebar-wTwJoPyj.js"), true ? __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13]) : void 0, import.meta.url));
    const AsideComponent = defineAsyncComponent(() => __vitePreload(() => import("./AsideComponent-B0VxsTBq.js"), true ? __vite__mapDeps([14,1,2,15,16,17,18]) : void 0, import.meta.url));
    const SimpleSidebar = defineAsyncComponent(() => __vitePreload(() => import("./SimpleSidebar-COQmefYA.js"), true ? __vite__mapDeps([19,1,2,20]) : void 0, import.meta.url));
    const userStore = useUserStore();
    const userId = computed(() => userStore.user?.id);
    const props = __props;
    const stars = ref([]);
    const showImages = ref(false);
    const urlToScroll = ref("");
    const isDropdownVisible = ref(false);
    onBeforeRouteLeave(() => {
      showImages.value = false;
      additionalItemToShow.value = null;
    });
    const productImages = computed(() => {
      return props.product?.images?.map(
        (el) => `https://static.planetavto.ru/${el.full_size}`
      ) || [];
    });
    const userName = computed(() => {
      return props.review.anonymously ? "Аноним" : props.review.user_name || "Аноним";
    });
    onMounted(() => {
      const rating = Number(props.review.rating);
      let value = 0;
      const starsArr = [];
      while (value < rating) {
        starsArr.push("filled");
        value++;
      }
      if (!Number.isInteger(rating)) {
        starsArr[starsArr.length - 1] = "half";
      }
      while (starsArr.length < 5) {
        starsArr.push("empty");
      }
      stars.value = starsArr;
    });
    const dayMonthFromDate = (value) => {
      if (value) {
        const date = new Date(value);
        const currYear = (/* @__PURE__ */ new Date()).getFullYear();
        if (date.getFullYear() === currYear) {
          return date.toLocaleDateString("ru-RU", { day: "numeric", month: "long" });
        }
        return date.toLocaleDateString("ru-RU", { day: "numeric", month: "long", year: "numeric" });
      }
      return "";
    };
    const openImagesPopup = (i) => {
      showImages.value = true;
      urlToScroll.value = i.full_size_url || i.video_url || "";
    };
    const additionalItemToShow = ref(null);
    const openAdditionalImagesPopup = (item, index) => {
      additionalItemToShow.value = index;
      urlToScroll.value = item.url || "";
    };
    const isAddition = ref(false);
    const additionReviewId = ref(0);
    const reviewFormVisible = ref(false);
    const reviewFormData = ref({});
    const imgUrl = computed(() => {
      return useRuntimeConfig().public.imgUrl + "/";
    });
    const reviewAdditionClick = () => {
      reviewFormVisible.value = true;
      isAddition.value = true;
      additionReviewId.value = props.review.id;
      showModalReviewForm({ product: props.product, star: 5 });
    };
    const showModalReviewForm = ({ product, star }) => {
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
        show_car: product.show_car,
        tariffs: product.tariffs
      };
      reviewFormVisible.value = true;
    };
    const onCloseAside = () => {
      reviewFormVisible.value = false;
      reviewFormData.value = null;
    };
    const additionCreate = () => {
      isAddition.value = false;
      additionReviewId.value = 0;
    };
    const dayMonthYearFromDate = (value) => {
      if (value) {
        try {
          const date = new Date(value);
          let str = date.toLocaleDateString("ru-RU", { day: "numeric", month: "long", year: "numeric" });
          str = str.split(/\s/);
          str = `${str[0]} ${str[1].substring(0, 3)} ${str[2]}`;
          return str;
        } catch {
          return "";
        }
      }
      return "";
    };
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createBaseVNode("div", {
          class: normalizeClass(["review-item__wrapper", { "is-ours": __props.review.user_id === unref(userId) }])
        }, [
          createBaseVNode("div", _hoisted_2, [
            createBaseVNode("div", _hoisted_3, [
              createBaseVNode("div", _hoisted_4, [
                createVNode(ReviewAvatar, {
                  class: "review-item__avatar",
                  name: unref(userName)
                }, null, 8, ["name"]),
                createBaseVNode("div", null, [
                  createBaseVNode("div", _hoisted_5, toDisplayString(unref(userName)), 1),
                  createBaseVNode("div", _hoisted_6, toDisplayString(dayMonthFromDate(__props.review.created_at)), 1)
                ]),
                __props.isBrandPage ? (openBlock(), createBlock(_sfc_main$3, {
                  key: 0,
                  class: "review-item__product-preview",
                  url: "/" + __props.product.fullpath + "/"
                }, {
                  default: withCtx(() => [
                    __props.image ? (openBlock(), createElementBlock("img", {
                      key: 0,
                      src: __props.image,
                      width: "40",
                      height: "40",
                      alt: "product-preview",
                      class: "review-item__product-preview-img"
                    }, null, 8, _hoisted_7)) : createCommentVNode("", true),
                    createBaseVNode("p", _hoisted_8, toDisplayString(__props.product.name), 1)
                  ]),
                  _: 1
                }, 8, ["url"])) : createCommentVNode("", true)
              ]),
              createVNode(ReviewStar, {
                class: "review-item__rating",
                rating: __props.review.rating
              }, null, 8, ["rating"])
            ]),
            __props.review.user_id === unref(userId) && __props.review.additions.length < 5 ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
              createBaseVNode("button", {
                class: "review-item__menu",
                onClick: _cache[0] || (_cache[0] = ($event) => isDropdownVisible.value = !unref(isDropdownVisible))
              }, [
                createVNode(IconBase, {
                  width: 20,
                  height: 20,
                  name: "menu/kebab-horizontal"
                })
              ]),
              createVNode(Transition, { name: "fade" }, {
                default: withCtx(() => [
                  unref(isDropdownVisible) ? withDirectives((openBlock(), createElementBlock("div", _hoisted_9, [
                    createBaseVNode("button", {
                      class: "review-item__dropdown-btn title-h3-cardname-secondary",
                      onClick: reviewAdditionClick
                    }, " Дополнить отзыв ")
                  ])), [
                    [unref(vOnClickOutside), () => isDropdownVisible.value = false]
                  ]) : createCommentVNode("", true)
                ]),
                _: 1
              })
            ], 64)) : (openBlock(), createElementBlock("div", {
              key: 1,
              class: normalizeClass(["review-item__buyers-shield", { "is-ours": __props.review.order_item_id }])
            }, [
              __props.review.order_item_id ? (openBlock(), createBlock(IconBase, {
                key: 0,
                name: "control/check-mark",
                width: 20,
                height: 20
              })) : createCommentVNode("", true),
              createBaseVNode("span", _hoisted_10, toDisplayString(__props.review.order_item_id ? "Покупка подтверждена" : "Отзыв без подтвержденной покупки"), 1)
            ], 2))
          ]),
          __props.review.pros ? (openBlock(), createElementBlock("div", _hoisted_11, [
            _cache[8] || (_cache[8] = createBaseVNode("p", { class: "review-item__title body-badge-primary-sm" }, " Плюсы ", -1)),
            createBaseVNode("p", _hoisted_12, toDisplayString(__props.review.pros), 1)
          ])) : createCommentVNode("", true),
          __props.review.cons ? (openBlock(), createElementBlock("div", _hoisted_13, [
            _cache[9] || (_cache[9] = createBaseVNode("p", { class: "review-item__title body-badge-primary-sm" }, " Минусы ", -1)),
            createBaseVNode("p", _hoisted_14, toDisplayString(__props.review.cons), 1)
          ])) : createCommentVNode("", true),
          __props.review.comment ? (openBlock(), createElementBlock("div", _hoisted_15, [
            _cache[10] || (_cache[10] = createBaseVNode("p", { class: "review-item__title body-badge-primary-sm" }, " Комментарий ", -1)),
            createBaseVNode("p", _hoisted_16, toDisplayString(__props.review.comment), 1)
          ])) : createCommentVNode("", true),
          __props.review.car ? (openBlock(), createElementBlock("div", _hoisted_17, [
            _cache[11] || (_cache[11] = createBaseVNode("p", { class: "review-item__title body-badge-primary-sm" }, " Заказ подошёл к автомобилю ", -1)),
            createBaseVNode("p", _hoisted_18, toDisplayString(__props.review.car), 1)
          ])) : createCommentVNode("", true),
          __props.review.images && __props.review.images.length || __props.review.video ? (openBlock(), createElementBlock("div", _hoisted_19, [
            _cache[12] || (_cache[12] = createBaseVNode("p", { class: "review-item__title body-badge-primary-sm" }, " Фото и видео ", -1)),
            createBaseVNode("div", _hoisted_20, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(__props.review.images, (img, i) => {
                return openBlock(), createElementBlock("img", {
                  key: i,
                  src: img.icon_64_url,
                  alt: "product-preview",
                  width: "60",
                  height: "60",
                  onClick: ($event) => openImagesPopup(img)
                }, null, 8, _hoisted_21);
              }), 128)),
              __props.review.video && __props.review.video.video_url ? (openBlock(), createElementBlock("div", {
                key: 0,
                class: "review-item__video-wrapper",
                onClick: _cache[1] || (_cache[1] = ($event) => openImagesPopup(__props.review.video))
              }, [
                createBaseVNode("img", {
                  class: "review-item__video",
                  src: __props.review.video.thumbnail_url,
                  alt: "thumbnail"
                }, null, 8, _hoisted_22),
                createBaseVNode("div", _hoisted_23, [
                  createVNode(IconBase, { name: "control/video" })
                ])
              ])) : createCommentVNode("", true)
            ]),
            unref(showImages) ? (openBlock(), createBlock(unref(AsideComponent), {
              key: 0,
              fullWidthScreen: "",
              isHeaderGrid: true,
              title: __props.product.name,
              class: "min-height-unset",
              onCloseAside: _cache[4] || (_cache[4] = ($event) => showImages.value = false)
            }, {
              default: withCtx(() => [
                createVNode(unref(ImageSidebar), {
                  ref: "ImageSidebarRef",
                  product: __props.product,
                  urlToScroll: unref(urlToScroll),
                  countProductsInCart: __props.countProductsInCart,
                  showPriceForItem: __props.showPriceForItem,
                  availableToBuy: !!__props.availableToBuy,
                  isMobile: __props.isMobile,
                  show: unref(showImages),
                  images: unref(productImages),
                  imagesFromReviews: __props.review.images.map((el) => el.full_size_url),
                  videoFromReview: __props.review.video,
                  image: __props.image,
                  rating: Number(__props.review.rating).toFixed(1),
                  isBrandPage: __props.isBrandPage,
                  onAddToCart: _cache[2] || (_cache[2] = ($event) => _ctx.$emit("addToCart", $event)),
                  onCloseAside: _cache[3] || (_cache[3] = ($event) => showImages.value = false)
                }, null, 8, ["product", "urlToScroll", "countProductsInCart", "showPriceForItem", "availableToBuy", "isMobile", "show", "images", "imagesFromReviews", "videoFromReview", "image", "rating", "isBrandPage"])
              ]),
              _: 1
            }, 8, ["title"])) : createCommentVNode("", true)
          ])) : createCommentVNode("", true),
          __props.review.additions.length ? (openBlock(true), createElementBlock(Fragment, { key: 5 }, renderList(__props.review.additions, (addition, index) => {
            return openBlock(), createElementBlock("div", {
              key: addition.created_at,
              class: "review-item__item"
            }, [
              createBaseVNode("p", _hoisted_24, " Дополнение к отзыву (" + toDisplayString(dayMonthYearFromDate(addition.created_at)) + ") ", 1),
              createBaseVNode("p", _hoisted_25, toDisplayString(addition.comment), 1),
              addition.images.length || addition.videos.length ? (openBlock(), createElementBlock("div", _hoisted_26, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(addition.images, (img) => {
                  return openBlock(), createElementBlock("img", {
                    key: img.url,
                    src: img.url,
                    alt: "",
                    width: "60",
                    height: "60",
                    onClick: ($event) => openAdditionalImagesPopup(img, index)
                  }, null, 8, _hoisted_27);
                }), 128)),
                (openBlock(true), createElementBlock(Fragment, null, renderList(addition.videos, (video) => {
                  return openBlock(), createElementBlock("div", {
                    key: video.url
                  }, [
                    createBaseVNode("div", {
                      class: "review-item__image-wrapper",
                      onClick: ($event) => openAdditionalImagesPopup(video, index)
                    }, [..._cache[13] || (_cache[13] = [
                      createBaseVNode("svg", {
                        class: "review-item__image",
                        width: "24",
                        height: "24",
                        viewBox: "0 0 24 24",
                        fill: "none",
                        xmlns: "http://www.w3.org/2000/svg"
                      }, [
                        createBaseVNode("path", {
                          "fill-rule": "evenodd",
                          "clip-rule": "evenodd",
                          d: "M9.98843 14.5859V8.97425C11.9806 9.91168 13.5236 10.8172 15.3485 11.7935C13.8434 12.6282 11.9806 13.5647 9.98843 14.5859ZM21.091 6.18289C20.7473 5.73013 20.1616 5.37809 19.5381 5.26141C17.7052 4.91336 6.27097 4.91237 4.43914 5.26141C3.9391 5.35515 3.49384 5.58153 3.11134 5.93357C1.49964 7.42947 2.00466 15.4515 2.39314 16.751C2.55651 17.3134 2.76768 17.7193 3.03364 17.9856C3.3763 18.3376 3.84546 18.58 4.38435 18.6887C5.89345 19.0008 13.668 19.1753 19.5062 18.7355C20.0441 18.6418 20.5202 18.3915 20.8958 18.0245C22.3859 16.5345 22.2843 8.06174 21.091 6.18289Z",
                          fill: "#32377D",
                          "fill-opacity": "0.6"
                        })
                      ], -1)
                    ])], 8, _hoisted_28)
                  ]);
                }), 128))
              ])) : createCommentVNode("", true),
              unref(additionalItemToShow) === index ? (openBlock(), createBlock(unref(AsideComponent), {
                key: addition.created_at,
                fullWidthScreen: "",
                isHeaderGrid: true,
                title: __props.product.name,
                class: "min-height-unset",
                onCloseAside: _cache[7] || (_cache[7] = ($event) => additionalItemToShow.value = null)
              }, {
                default: withCtx(() => [
                  createVNode(unref(ImageSidebar), {
                    product: __props.product,
                    urlToScroll: unref(urlToScroll),
                    countProductsInCart: __props.countProductsInCart,
                    showPriceForItem: __props.showPriceForItem,
                    availableToBuy: !!__props.availableToBuy,
                    isMobile: __props.isMobile,
                    image: __props.image,
                    images: [],
                    imagesFromReviews: addition.images?.map((el) => el.url),
                    videoFromReview: addition.videos[0],
                    rating: Number(__props.review.rating).toFixed(1),
                    isBrandPage: __props.isBrandPage,
                    onAddToCart: _cache[5] || (_cache[5] = ($event) => _ctx.$emit("addToCart", $event)),
                    onCloseAside: _cache[6] || (_cache[6] = ($event) => additionalItemToShow.value = null)
                  }, null, 8, ["product", "urlToScroll", "countProductsInCart", "showPriceForItem", "availableToBuy", "isMobile", "image", "imagesFromReviews", "videoFromReview", "rating", "isBrandPage"])
                ]),
                _: 2
              }, 1032, ["title"])) : createCommentVNode("", true)
            ]);
          }), 128)) : createCommentVNode("", true),
          unref(reviewFormVisible) ? (openBlock(), createBlock(unref(SimpleSidebar), {
            key: 6,
            isCartChecker: true,
            onCloseAside
          }, {
            default: withCtx(() => [
              createBaseVNode("div", _hoisted_29, [
                createBaseVNode("div", _hoisted_30, [
                  createBaseVNode("h1", null, toDisplayString(unref(isAddition) ? "Дополнить отзыв" : "Отзыв о товаре"), 1),
                  createBaseVNode("button", {
                    class: "review-item__sidebar-btn",
                    onClick: withModifiers(onCloseAside, ["prevent"])
                  }, [
                    createVNode(IconBase, {
                      width: 28,
                      height: 28,
                      name: "control/close"
                    })
                  ])
                ]),
                createBaseVNode("div", _hoisted_31, [
                  createBaseVNode("div", _hoisted_32, [
                    createBaseVNode("img", {
                      src: unref(reviewFormData).mainImgSrc,
                      width: "90",
                      height: "90",
                      alt: unref(reviewFormData).product.name
                    }, null, 8, _hoisted_33)
                  ]),
                  createBaseVNode("div", null, [
                    createBaseVNode("h3", _hoisted_34, toDisplayString(unref(reviewFormData).product.name), 1)
                  ])
                ]),
                createVNode(_sfc_main$4, {
                  class: "review-item__review-form",
                  star: unref(reviewFormData).star,
                  productId: unref(reviewFormData).product_id,
                  orderItemId: unref(reviewFormData).order_item_id,
                  showCar: unref(reviewFormData).show_car,
                  isAddition: unref(isAddition),
                  additionReviewId: unref(additionReviewId),
                  reviewTariffs: unref(reviewFormData).tariffs,
                  onCloseAside,
                  onAdditionCreate: additionCreate
                }, null, 8, ["star", "productId", "orderItemId", "showCar", "isAddition", "additionReviewId", "reviewTariffs"])
              ])
            ]),
            _: 1
          })) : createCommentVNode("", true)
        ], 2)
      ]);
    };
  }
};
export {
  ReviewStar as R,
  _sfc_main as _
};
