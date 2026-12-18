!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "6a059758-7609-4677-ad47-c1eec86e4e99", e._sentryDebugIdIdentifier = "sentry-dbid-6a059758-7609-4677-ad47-c1eec86e4e99");
  } catch (e2) {
  }
})();
import { b5 as defineComponent, b1 as openBlock, b2 as createElementBlock, bl as Fragment, bm as renderList, bW as withModifiers, bB as normalizeClass, bb as toDisplayString, a_ as _export_sfc, be as createBlock, bn as withCtx, b3 as createBaseVNode, bo as createTextVNode, cg as useMango, bf as useRoute, ch as useEventListener, bi as onMounted, bI as watch, bV as onBeforeUnmount, b0 as unref, b9 as createVNode, bc as createStaticVNode, b4 as createCommentVNode, ci as __nuxt_component_0$1, bC as isRef, bd as computed, bp as ref, cj as nextTick, bz as inject, bw as renderSlot } from "./entry-BT7JN4QJ.js";
import { _ as __nuxt_component_2 } from "./nuxt-link-CYdWmpzJ.js";
import { j as journalThemesKey } from "./journalThemes-CvlCDR9P.js";
const _hoisted_1$3 = ["href", "aria-current", "onClick"];
const _sfc_main$3 = /* @__PURE__ */ defineComponent({
  __name: "ArticleNavigationAnchors",
  props: {
    links: {},
    activeId: {},
    deferScroll: { type: Boolean }
  },
  emits: ["select"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const anchorId = (url) => url.startsWith("#") ? decodeURIComponent(url.slice(1)) : "";
    const scrollTo = (url) => {
      const id = anchorId(url);
      document.getElementById(id)?.scrollIntoView({ behavior: "auto", block: "start" });
    };
    const onClick = (url) => {
      emit("select", anchorId(url));
      if (window.location.hash !== url) {
        window.history.pushState(null, "", url);
      }
      if (props.deferScroll) {
        window.setTimeout(() => scrollTo(url), 320);
        return;
      }
      scrollTo(url);
    };
    return (_ctx, _cache) => {
      return openBlock(true), createElementBlock(Fragment, null, renderList(__props.links, (link) => {
        return openBlock(), createElementBlock("a", {
          key: link.id,
          href: link.url,
          class: normalizeClass(["article-navigation__link title-h3-cardname-secondary", { "article-navigation__link--active": __props.activeId === anchorId(link.url) }]),
          "aria-current": __props.activeId === anchorId(link.url) ? "location" : void 0,
          onClick: withModifiers(($event) => onClick(link.url), ["prevent"])
        }, toDisplayString(link.name), 11, _hoisted_1$3);
      }), 128);
    };
  }
});
const ArticleNavigationAnchors = /* @__PURE__ */ Object.assign(_export_sfc(_sfc_main$3, [["__scopeId", "data-v-ad32ded7"]]), { __name: "AppArticleNavigationAnchors" });
const _hoisted_1$2 = ["href", "onClick"];
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  __name: "ArticleNavigationCategories",
  props: {
    links: {},
    animated: { type: Boolean }
  },
  emits: ["navigate"],
  setup(__props, { emit: __emit }) {
    const emit = __emit;
    const onAnimatedClick = (navigate) => {
      window.setTimeout(() => navigate(), 100);
      emit("navigate");
    };
    return (_ctx, _cache) => {
      const _component_nuxt_link = __nuxt_component_2;
      return __props.animated ? (openBlock(true), createElementBlock(Fragment, { key: 0 }, renderList(__props.links, (link) => {
        return openBlock(), createBlock(_component_nuxt_link, {
          key: link.id,
          to: link.url,
          onClick: _cache[0] || (_cache[0] = withModifiers(() => {
          }, ["prevent"]))
        }, {
          default: withCtx(({ navigate, href, isExactActive }) => [
            createBaseVNode("a", {
              class: normalizeClass(["article-navigation__link", { "nuxt-link-exact-active": isExactActive }]),
              href,
              onClick: withModifiers(($event) => onAnimatedClick(navigate), ["prevent"])
            }, toDisplayString(link.name), 11, _hoisted_1$2)
          ]),
          _: 2
        }, 1032, ["to"]);
      }), 128)) : (openBlock(true), createElementBlock(Fragment, { key: 1 }, renderList(__props.links, (link) => {
        return openBlock(), createBlock(_component_nuxt_link, {
          key: link.id,
          to: link.url,
          class: "article-navigation__link"
        }, {
          default: withCtx(() => [
            createTextVNode(toDisplayString(link.name), 1)
          ]),
          _: 2
        }, 1032, ["to"]);
      }), 128));
    };
  }
});
const ArticleNavigationCategories = /* @__PURE__ */ Object.assign(_export_sfc(_sfc_main$2, [["__scopeId", "data-v-46c0fa1e"]]), { __name: "AppArticleNavigationCategories" });
const _hoisted_1$1 = {
  key: 0,
  class: "article-navigation"
};
const _hoisted_2$1 = { class: "article-navigation__panel" };
const _hoisted_3 = { class: "article-navigation__sheet-content" };
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "ArticleNavigation",
  props: {
    links: {}
  },
  setup(__props) {
    const props = __props;
    const { hide: hideMango, show: showMango } = useMango();
    const route = useRoute();
    const hasAnchors = computed(() => props.links.some((item) => item.url?.startsWith("#")));
    const shortMenuOpen = ref(false);
    const contentsModalOpen = ref(false);
    const scrolled = ref(false);
    const scrollTimer = ref(null);
    const activeId = ref("");
    const anchorId = (url) => url.startsWith("#") ? decodeURIComponent(url.slice(1)) : "";
    const readingOffset = () => {
      const styles = getComputedStyle(document.documentElement);
      const raw = styles.getPropertyValue("--header-offset") || styles.getPropertyValue("--header-height");
      const header = Number.parseFloat(raw) || 154;
      return header + 16;
    };
    const updateActive = () => {
      if (!hasAnchors.value) {
        activeId.value = "";
        return;
      }
      const offset = readingOffset();
      let current = "";
      props.links.forEach((link) => {
        const id = anchorId(link.url);
        const element = id ? document.getElementById(id) : null;
        if (element && element.getBoundingClientRect().top <= offset) {
          current = id;
        }
      });
      if (!current && props.links[0]) {
        current = anchorId(props.links[0].url);
      }
      const lastLink = props.links[props.links.length - 1];
      const lastId = lastLink ? anchorId(lastLink.url) : "";
      const lastElement = lastId ? document.getElementById(lastId) : null;
      const atBottom = window.scrollY > offset && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      if (atBottom && lastElement && lastElement.getBoundingClientRect().top < window.innerHeight) {
        current = lastId;
      }
      activeId.value = current;
    };
    const selectAnchor = (id) => {
      activeId.value = id;
      contentsModalOpen.value = false;
    };
    const markScrolled = () => {
      scrolled.value = true;
      if (scrollTimer.value) {
        clearTimeout(scrollTimer.value);
      }
      scrollTimer.value = setTimeout(() => {
        scrolled.value = false;
        scrollTimer.value = null;
      }, 300);
    };
    const onScroll = () => {
      markScrolled();
      updateActive();
    };
    useEventListener("scroll", onScroll, { passive: true });
    useEventListener("resize", updateActive, { passive: true });
    onMounted(updateActive);
    watch(() => props.links, () => {
      nextTick(updateActive);
    });
    let stopPopstate = null;
    const releaseShortMenu = () => {
      stopPopstate?.();
      stopPopstate = null;
      shortMenuOpen.value = false;
      showMango();
    };
    const closeShortMenu = () => {
      const shouldGoBack = window.history.state === "#short-menu";
      releaseShortMenu();
      if (shouldGoBack) {
        window.history.back();
      }
    };
    const openShortMenu = () => {
      shortMenuOpen.value = true;
      window.history.pushState("#short-menu", "", `${document.location.href}#short-menu`);
      stopPopstate?.();
      stopPopstate = useEventListener("popstate", closeShortMenu);
      hideMango();
    };
    const openMobile = () => {
      if (hasAnchors.value) {
        contentsModalOpen.value = true;
        return;
      }
      openShortMenu();
    };
    watch(() => route.path, () => {
      contentsModalOpen.value = false;
      if (shortMenuOpen.value) {
        releaseShortMenu();
      }
    });
    onBeforeUnmount(() => {
      if (scrollTimer.value) {
        clearTimeout(scrollTimer.value);
      }
      if (shortMenuOpen.value) {
        releaseShortMenu();
      }
    });
    return (_ctx, _cache) => {
      return __props.links.length ? (openBlock(), createElementBlock("div", _hoisted_1$1, [
        createBaseVNode("div", _hoisted_2$1, [
          unref(hasAnchors) ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
            _cache[1] || (_cache[1] = createBaseVNode("p", { class: "article-navigation__title" }, " Содержание ", -1)),
            createVNode(ArticleNavigationAnchors, {
              links: __props.links,
              activeId: unref(activeId),
              onSelect: selectAnchor
            }, null, 8, ["links", "activeId"])
          ], 64)) : (openBlock(), createBlock(ArticleNavigationCategories, {
            key: 1,
            links: __props.links
          }, null, 8, ["links"]))
        ]),
        !unref(shortMenuOpen) && !unref(contentsModalOpen) ? (openBlock(), createElementBlock("a", {
          key: 0,
          href: "#short-menu",
          class: normalizeClass(["article-navigation__controller", { "article-navigation__controller--scrolled": unref(scrolled) }]),
          onClick: withModifiers(openMobile, ["prevent"])
        }, [..._cache[2] || (_cache[2] = [
          createStaticVNode('<div class="article-navigation__controller-bg" data-v-c316b46e><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" data-v-c316b46e><path d="M17.3793 11C17.9509 11 18 11.4475 18 12C18 12.5525 17.9509 13 17.3793 13H6.62069C6.04911 13 6 12.5525 6 12C6 11.4475 6.04911 11 6.62069 11H17.3793Z" fill="#020811" data-v-c316b46e></path><path d="M15.5862 16C15.9673 16 16 16.4475 16 17C16 17.5525 15.9673 18 15.5862 18H8.41379C8.03274 18 8 17.5525 8 17C8 16.4475 8.03274 16 8.41379 16H15.5862Z" fill="#020811" fill-opacity="0.6" data-v-c316b46e></path><path d="M15.5862 6C15.9673 6 16 6.44747 16 7C16 7.55253 15.9673 8 15.5862 8H8.41379C8.03274 8 8 7.55253 8 7C8 6.44747 8.03274 6 8.41379 6H15.5862Z" fill="#020811" fill-opacity="0.6" data-v-c316b46e></path></svg></div>', 1)
        ])], 2)) : createCommentVNode("", true),
        !unref(hasAnchors) ? (openBlock(), createElementBlock("div", {
          key: 1,
          class: normalizeClass(["article-navigation__sheet", { "article-navigation__sheet--open": unref(shortMenuOpen) }]),
          onClick: withModifiers(closeShortMenu, ["self"])
        }, [
          createBaseVNode("div", _hoisted_3, [
            createVNode(ArticleNavigationCategories, {
              links: __props.links,
              animated: "",
              onNavigate: closeShortMenu
            }, null, 8, ["links"])
          ])
        ], 2)) : createCommentVNode("", true),
        unref(hasAnchors) ? (openBlock(), createBlock(__nuxt_component_0$1, {
          key: 2,
          modelValue: unref(contentsModalOpen),
          "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => isRef(contentsModalOpen) ? contentsModalOpen.value = $event : null),
          type: "bottom",
          title: "Содержание"
        }, {
          default: withCtx(() => [
            createVNode(ArticleNavigationAnchors, {
              links: __props.links,
              activeId: unref(activeId),
              deferScroll: "",
              onSelect: selectAnchor
            }, null, 8, ["links", "activeId"])
          ]),
          _: 1
        }, 8, ["modelValue"])) : createCommentVNode("", true)
      ])) : createCommentVNode("", true);
    };
  }
});
const ArticleNavigation = /* @__PURE__ */ Object.assign(_export_sfc(_sfc_main$1, [["__scopeId", "data-v-c316b46e"]]), { __name: "AppArticleNavigation" });
const _hoisted_1 = { class: "journal-columns" };
const _hoisted_2 = { class: "journal-columns__content" };
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "JournalColumns",
  props: {
    links: { default: () => [] }
  },
  setup(__props) {
    const props = __props;
    const themes = inject(journalThemesKey, ref([]));
    const navLinks = computed(() => props.links.length ? props.links : themes.value);
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createBaseVNode("div", _hoisted_2, [
          renderSlot(_ctx.$slots, "default", {}, void 0, true)
        ]),
        unref(navLinks).length ? (openBlock(), createBlock(ArticleNavigation, {
          key: 0,
          links: unref(navLinks)
        }, null, 8, ["links"])) : createCommentVNode("", true)
      ]);
    };
  }
});
const __nuxt_component_0 = /* @__PURE__ */ Object.assign(_export_sfc(_sfc_main, [["__scopeId", "data-v-8c4cccd9"]]), { __name: "AppJournalColumns" });
export {
  __nuxt_component_0 as _
};
