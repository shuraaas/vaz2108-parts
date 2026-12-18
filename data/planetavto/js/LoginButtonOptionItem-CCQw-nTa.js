!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "36e2079d-3d18-4248-9cf6-b31ced4a3deb", e._sentryDebugIdIdentifier = "sentry-dbid-36e2079d-3d18-4248-9cf6-b31ced4a3deb");
  } catch (e2) {
  }
})();
import { a_ as _export_sfc, b1 as openBlock, b2 as createElementBlock, b3 as createBaseVNode, bb as toDisplayString, cK as useUserStore, b9 as createVNode, ba as IconBase, be as createBlock, bB as normalizeClass, bL as normalizeStyle, b0 as unref, b4 as createCommentVNode, bd as computed } from "./entry-BT7JN4QJ.js";
import Sticker from "./Sticker-Auwm8DQE.js";
const _hoisted_1$1 = { class: "bonuses-sticker" };
const _hoisted_2 = { class: "bonuses-sticker__text" };
const _sfc_main$1 = {
  __name: "CommonUIBonusSticker",
  props: {
    value: { type: String, required: true }
  },
  setup(__props) {
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$1, [
        createBaseVNode("p", _hoisted_2, toDisplayString(__props.value), 1),
        _cache[0] || (_cache[0] = createBaseVNode("div", { class: "bonuses-sticker__cringe-left" }, null, -1)),
        _cache[1] || (_cache[1] = createBaseVNode("div", { class: "bonuses-sticker__cringe-right" }, null, -1))
      ]);
    };
  }
};
const BonusSticker = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["__scopeId", "data-v-227e1ae6"]]);
const BonusSticker$1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: BonusSticker
}, Symbol.toStringTag, { value: "Module" }));
const _hoisted_1 = { class: "login-button-option-item__name" };
const _sfc_main = {
  __name: "LkLoginButtonOptionItem",
  props: {
    item: {
      type: Object,
      default: () => {
      }
    }
  },
  emits: ["on-click"],
  setup(__props) {
    const props = __props;
    const userStore = useUserStore();
    const user = computed(() => userStore.user);
    const showLoginSticker = computed(() => {
      return props.item.needAuth && !user.value.id;
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        class: "login-button-option-item",
        onClick: _cache[0] || (_cache[0] = ($event) => _ctx.$emit("on-click", __props.item))
      }, [
        createVNode(IconBase, {
          class: "login-button-option-item__icon",
          name: __props.item.icon
        }, null, 8, ["name"]),
        createBaseVNode("span", _hoisted_1, toDisplayString(__props.item.label), 1),
        __props.item.label === "Заказы" && __props.item.sticker.content ? (openBlock(), createBlock(unref(Sticker), {
          key: 0,
          style: normalizeStyle({ backgroundColor: __props.item.sticker.bgColor, color: __props.item.sticker.textColor }),
          label: __props.item.sticker.content,
          class: normalizeClass(["login-button-option-item__sticker", __props.item.sticker.class])
        }, null, 8, ["style", "label", "class"])) : unref(showLoginSticker) ? (openBlock(), createBlock(unref(Sticker), {
          key: 1,
          color: "asphalt_light",
          label: "Войти",
          class: "login-button-option-item__sticker"
        })) : __props.item.sticker && __props.item.sticker.content ? (openBlock(), createBlock(unref(BonusSticker), {
          key: 2,
          value: __props.item.sticker.content,
          style: normalizeStyle({ backgroundColor: __props.item.sticker.bgColor, color: __props.item.sticker.textColor }),
          class: "login-button-option-item__sticker"
        }, null, 8, ["value", "style"])) : createCommentVNode("", true)
      ]);
    };
  }
};
const LoginButtonOptionItem = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: _sfc_main
}, Symbol.toStringTag, { value: "Module" }));
export {
  BonusSticker$1 as B,
  LoginButtonOptionItem as L,
  _sfc_main as _
};
