!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "e66cb866-a635-4539-87dc-5ce515583de5", e._sentryDebugIdIdentifier = "sentry-dbid-e66cb866-a635-4539-87dc-5ce515583de5");
  } catch (e2) {
  }
})();
import { _ as __nuxt_component_0 } from "./NuxtImg-DZ3OL-as.js";
import { S as SnapSlider } from "./SnapSlider-Cg-88H1C.js";
import { _ as _sfc_main$2 } from "./LinkWithDomain-DDmhNreD.js";
import { T as Tooltip } from "./Tooltip-BDJjs5Ga.js";
import { a_ as _export_sfc, bi as onMounted, b1 as openBlock, be as createBlock, bn as withCtx, b2 as createElementBlock, bl as Fragment, bm as renderList, bR as resolveDynamicComponent, bB as normalizeClass, b3 as createBaseVNode, bL as normalizeStyle, b0 as unref, b9 as createVNode, bb as toDisplayString, b4 as createCommentVNode, bp as ref, bd as computed, cj as nextTick } from "./entry-BT7JN4QJ.js";
import "./index-BnLpXmhS.js";
import "./nuxt-link-CYdWmpzJ.js";
import "./index-BnYK4g_T.js";
const _hoisted_1$1 = {
  key: 0,
  class: "base-banner__container"
};
const _hoisted_2 = ["media", "srcset"];
const _hoisted_3 = ["src", "alt"];
const _sfc_main$1 = {
  __name: "CommonBannersBaseBanner",
  props: {
    slides: {
      type: Array,
      default: () => []
    },
    buttonSize: {
      type: String,
      default: "md"
    },
    tooltipPosition: {
      type: String,
      default: "bottom"
    },
    isFullWidth: {
      type: Boolean,
      default: false
    }
  },
  setup(__props) {
    const props = __props;
    const componentWrapper = computed(() => {
      return props.slides.length > 1 ? SnapSlider : "div";
    });
    const imgRefs = ref([]);
    const imageLoaded = ref([]);
    onMounted(async () => {
      await nextTick();
      imgRefs.value.forEach((img, index) => {
        const slideId = props.slides[index]?.id;
        if (!img || !slideId) return;
        const markLoaded = () => {
          if (!imageLoaded.value.includes(slideId)) {
            imageLoaded.value.push(slideId);
          }
        };
        img.addEventListener("load", markLoaded, { once: true });
        img.addEventListener("error", markLoaded, { once: true });
        if (img.complete && img.naturalWidth > 0) {
          markLoaded();
        }
      });
    });
    return (_ctx, _cache) => {
      const _component_NuxtImg = __nuxt_component_0;
      return openBlock(), createBlock(resolveDynamicComponent(unref(componentWrapper)), {
        buttonSize: __props.buttonSize,
        class: "base-banner"
      }, {
        default: withCtx(() => [
          (openBlock(true), createElementBlock(Fragment, null, renderList(__props.slides, (slide) => {
            return openBlock(), createBlock(resolveDynamicComponent(slide.route ? _sfc_main$2 : "div"), {
              key: slide.id,
              url: slide.route || void 0,
              class: normalizeClass(["base-banner__slide scroll-snap-slide", { "is-full-width": __props.isFullWidth }])
            }, {
              default: withCtx(() => [
                slide?.banners.length ? (openBlock(), createElementBlock("div", _hoisted_1$1, [
                  createBaseVNode("div", {
                    class: normalizeClass(["base-banner__placeholder", { "is-hidden": unref(imageLoaded).includes(slide.id) }]),
                    style: normalizeStyle({
                      background: slide.placeholder ? `url(${slide.placeholder}) center/cover` : "#FFFFFF"
                    })
                  }, null, 6),
                  createBaseVNode("picture", null, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(slide.banners, (banner) => {
                      return openBlock(), createElementBlock("source", {
                        key: banner.id,
                        media: banner.media,
                        srcset: banner.srcset
                      }, null, 8, _hoisted_2);
                    }), 128)),
                    createBaseVNode("img", {
                      ref_for: true,
                      ref_key: "imgRefs",
                      ref: imgRefs,
                      class: normalizeClass(["base-banner__image", { "is-hidden": !unref(imageLoaded).includes(slide.id) }]),
                      src: slide.mainImgPath,
                      alt: slide.short_description || "banner-img"
                    }, null, 10, _hoisted_3)
                  ])
                ])) : (openBlock(), createBlock(_component_NuxtImg, {
                  key: 1,
                  class: "base-banner__image",
                  src: slide.mainImgPath,
                  alt: slide.short_description || "banner-img",
                  placeholder: slide.placeholder
                }, null, 8, ["src", "alt", "placeholder"])),
                slide.legal_data ? (openBlock(), createElementBlock("div", {
                  key: 2,
                  class: normalizeClass(["base-banner__tooltip", { "base-banner__tooltip_single": __props.slides.length === 1 }])
                }, [
                  createVNode(Tooltip, {
                    tooltipPosition: __props.tooltipPosition,
                    title: "Реклама"
                  }, {
                    default: withCtx(() => [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(slide.legal_data, (text, idx) => {
                        return openBlock(), createElementBlock("span", {
                          key: `${slide.id} - ${idx}`
                        }, toDisplayString(text), 1);
                      }), 128))
                    ]),
                    _: 2
                  }, 1032, ["tooltipPosition"])
                ], 2)) : createCommentVNode("", true)
              ]),
              _: 2
            }, 1032, ["url", "class"]);
          }), 128))
        ]),
        _: 1
      }, 8, ["buttonSize"]);
    };
  }
};
const BaseBanner = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["__scopeId", "data-v-11572afc"]]);
function bannersDataNormalizer(data, config) {
  if (!data?.length) {
    return [];
  }
  const { mainImgName, pictures, placeholder } = config;
  return data.map((slide) => {
    const bannersLookup = /* @__PURE__ */ new Map();
    slide.banners?.forEach((banner) => {
      bannersLookup.set(banner.name, banner.path);
    });
    const pictureList = pictures?.map((configItem, idx) => ({
      name: configItem.name,
      media: configItem.media,
      srcset: bannersLookup.get(configItem.name) || "",
      id: idx
    })) || [];
    return {
      ...slide,
      mainImgPath: bannersLookup.get(mainImgName) || "",
      route: slide.utm_labels ? `${slide.full_path}/?${slide.utm_labels}` : `${slide.full_path}/`,
      banners: pictureList,
      placeholder: placeholder || ""
    };
  });
}
const _hoisted_1 = { class: "promo-banner" };
const _sfc_main = {
  __name: "CommonBannersPromoBanner",
  props: {
    bannerData: {
      type: Array,
      default: () => []
    },
    config: {
      type: Object,
      default: () => ({
        mainImgName: "main_xxl_m_330_x_218",
        placeholder: "/no-images/long.webp",
        pictures: [
          {
            name: "main_catalog_full_body_action_xxl_1410_x_140",
            media: "(min-width: 1440px)"
          },
          {
            name: "main_catalog_half_body_action_xxl_1050_x_104",
            media: "(min-width: 1080px)"
          },
          {
            name: "main_catalog_half_body_action_xxl_1050_x_104",
            media: "(min-width: 400px)"
          },
          {
            name: "main_catalog_action_m_690_x_68",
            media: "(min-width: 0)"
          },
          {
            name: "main_xxl_m_330_x_218",
            media: "(max-width: 400px)"
          }
        ]
      })
    },
    buttonSize: {
      type: String,
      default: "md"
    },
    tooltipPosition: {
      type: String,
      default: "bottom"
    },
    isFullWidth: {
      type: Boolean,
      default: false
    }
  },
  setup(__props) {
    const props = __props;
    const normalizeBanners = computed(() => bannersDataNormalizer(props.bannerData, props.config));
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createVNode(unref(BaseBanner), {
          slides: unref(normalizeBanners),
          buttonSize: __props.buttonSize,
          tooltipPosition: __props.tooltipPosition,
          isFullWidth: __props.isFullWidth
        }, null, 8, ["slides", "buttonSize", "tooltipPosition", "isFullWidth"])
      ]);
    };
  }
};
const PromoBanner = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-db2db8fa"]]);
export {
  PromoBanner as default
};
