!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "2e76f693-5b39-46af-869f-f2861d71b80d", e._sentryDebugIdIdentifier = "sentry-dbid-2e76f693-5b39-46af-869f-f2861d71b80d");
  } catch (e2) {
  }
})();
import { a_ as _export_sfc, bx as useModel, b1 as openBlock, b2 as createElementBlock, b3 as createBaseVNode, bl as Fragment, bm as renderList, bB as normalizeClass, bb as toDisplayString, b4 as createCommentVNode, cV as mergeModels } from "./entry-BT7JN4QJ.js";
const _hoisted_1 = { class: "d-flex align-items-center flex-wrap" };
const _hoisted_2 = ["id", "value", "checked"];
const _hoisted_3 = ["title", "for"];
const _hoisted_4 = {
  key: 0,
  class: "body-badge-primary-md d-xs-none d-sm-block ml10px"
};
const _sfc_main = {
  __name: "CustomComponentsRatingStarsSelector",
  props: /* @__PURE__ */ mergeModels({
    text: { type: String, default: "" }
  }, {
    "modelValue": { type: Number, default: 0 },
    "modelModifiers": {}
  }),
  emits: ["update:modelValue"],
  setup(__props) {
    const props = __props;
    const model = useModel(
      __props,
      "modelValue"
    );
    const stars = [
      { value: 5, title: "gorgeous" },
      { value: 4, title: "good" },
      { value: 3, title: "regular" },
      { value: 2, title: "poor" },
      { value: 1, title: "bad" }
    ];
    const getRating = (event) => {
      model.value = Number(event.target.value);
    };
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("article", _hoisted_1, [
        createBaseVNode("div", {
          class: normalizeClass(["reviewStars-input", {
            "w-100 d-flex justify-content-between flex-row-reverse": !props.text
          }])
        }, [
          (openBlock(), createElementBlock(Fragment, null, renderList(stars, ({ value, title }) => {
            return openBlock(), createElementBlock(Fragment, {
              key: "input" + value
            }, [
              createBaseVNode("input", {
                id: `star-${value}`,
                type: "radio",
                value,
                name: "reviewStars",
                checked: model.value === value,
                onChange: getRating
              }, null, 40, _hoisted_2),
              createBaseVNode("label", {
                title,
                for: `star-${value}`,
                class: "star"
              }, null, 8, _hoisted_3)
            ], 64);
          }), 64))
        ], 2),
        __props.text ? (openBlock(), createElementBlock("p", _hoisted_4, toDisplayString(__props.text), 1)) : createCommentVNode("", true)
      ]);
    };
  }
};
const RatingStarsSelector = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-2c17bbf2"]]);
export {
  RatingStarsSelector as default
};
