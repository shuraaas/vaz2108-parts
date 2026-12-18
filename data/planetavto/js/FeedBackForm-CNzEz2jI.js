const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./OrderHelpTextArea-CtDCxXpX.js","./entry-BT7JN4QJ.js","./entry.DbKq0CpN.css","./OrderHelpTextArea.DFAkEajc.css"])))=>i.map(i=>d[i]);
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "ca366135-ac7b-4b3d-b8ca-2275662de0d5", e._sentryDebugIdIdentifier = "sentry-dbid-ca366135-ac7b-4b3d-b8ca-2275662de0d5");
  } catch (e2) {
  }
})();
import { a_ as _export_sfc, cK as useUserStore, cs as useComponentsStore, bI as watch, b0 as unref, b1 as openBlock, b2 as createElementBlock, b3 as createBaseVNode, bb as toDisplayString, b9 as createVNode, bM as withDirectives, bN as vShow, be as createBlock, bC as isRef, b4 as createCommentVNode, bW as withModifiers, bo as createTextVNode, bn as withCtx, bd as computed, bp as ref, bt as defineAsyncComponent, bu as __vitePreload } from "./entry-BT7JN4QJ.js";
import { _ as __nuxt_component_2 } from "./nuxt-link-CYdWmpzJ.js";
import RatingStarsSelector from "./RatingStarsSelector-DiBvhKZq.js";
import ErrorAlert from "./ErrorAlert-CsopN2Hv.js";
import { P as PhoneInput } from "./PhoneInput-dsFrHLCu.js";
import { c as checkPhone, a as checkEmail } from "./validators-D4P5UPnT.js";
import { u as useFeedbackFormStore } from "./feedback-form-7KfsWoHE.js";
import "./index-BF2idxkc.js";
const _hoisted_1 = {
  key: 0,
  class: "feedback-form flex-grow-1"
};
const _hoisted_2 = { class: "body-badge-primary-lg mt10px" };
const _hoisted_3 = { class: "form-container d-flex flex-column" };
const _hoisted_4 = ["disabled"];
const _hoisted_5 = { class: "text text-center mt10px" };
const _sfc_main = {
  __name: "FormsFeedBackForm",
  emits: ["formSent"],
  setup(__props, { emit: __emit }) {
    const OrderHelpTextArea = defineAsyncComponent(() => __vitePreload(() => import("./OrderHelpTextArea-CtDCxXpX.js"), true ? __vite__mapDeps([0,1,2,3]) : void 0, import.meta.url));
    const emit = __emit;
    const contactInputContent = ref(null);
    const comment = ref(null);
    const address = ref("");
    const showRating = ref(true);
    const rating = ref(0);
    const email = ref(null);
    const order = ref(null);
    const errors = ref([]);
    const disableBtn = ref(false);
    const userStore = useUserStore();
    const componentsStore = useComponentsStore();
    const feedbackFormStore = useFeedbackFormStore();
    const form = computed(() => feedbackFormStore.form);
    const components = computed(() => componentsStore.components);
    const sendDefaultEmail = (payload) => userStore.sendDefaultEmail(payload);
    const showFeedBackForm = computed(() => {
      return components.value.feedBackAside;
    });
    watch(contactInputContent, () => clearErrors(1));
    watch(comment, () => clearErrors(4));
    watch(order, () => clearErrors(2));
    watch(email, () => clearErrors(3));
    const clearErrors = (...ids) => {
      errors.value = errors.value.filter((error) => !ids.includes(error.id));
    };
    const sendEmail = async () => {
      clearErrors(1, 2, 3);
      const currentForm = showFeedBackForm.value.selectedForm;
      if (!contactInputContent.value) {
        errors.value.push({
          id: 1,
          text: "Мы не сможем с вами связаться без номера телефона"
        });
      } else if (!checkPhone(contactInputContent.value)) {
        errors.value.push({
          id: 1,
          text: "Введите корректный номер телефона"
        });
      }
      if (!comment.value) {
        errors.value.push({
          id: 4,
          text: "Расскажите нам, что вас интересует"
        });
      }
      if (currentForm === 4 && !order.value) {
        errors.value.push({
          id: 2,
          text: "Сообщите нам номер заказа"
        });
      }
      if (!checkEmail(email.value)) {
        errors.value.push({
          id: 3,
          text: "Введите корректный email"
        });
      }
      if (errors.value.length) {
        return;
      }
      const defaultEmail = "customer@planetavto.ru";
      const titles = {
        4: "Вопрос или комментарий к заказу",
        3: "Оставить пожелание или жалобу",
        2: "Запись в автосервис",
        1: "Заявка на подбор"
      };
      const defaultTypeForm = "feedback";
      const fields = {
        name: titles[currentForm],
        user: contactInputContent.value,
        text: comment.value,
        email: form.value.email || defaultEmail,
        form_type: defaultTypeForm,
        additional_fields: {
          rating: rating.value,
          user_email: email.value
        }
      };
      if (currentForm === 4) {
        fields.order = order.value;
      }
      disableBtn.value = true;
      const res = await sendDefaultEmail(fields);
      if (!res.error && res.status === "success") {
        emit("formSent");
      }
    };
    return (_ctx, _cache) => {
      const _component_NuxtLink = __nuxt_component_2;
      return unref(showFeedBackForm).visible ? (openBlock(), createElementBlock("form", _hoisted_1, [
        createBaseVNode("p", _hoisted_2, toDisplayString(unref(address)), 1),
        createBaseVNode("div", _hoisted_3, [
          createVNode(PhoneInput, {
            class: "container",
            onChangeContent: _cache[0] || (_cache[0] = ($event) => contactInputContent.value = $event),
            onEnterEmitter: sendEmail
          }),
          _cache[7] || (_cache[7] = createBaseVNode("p", {
            class: "text ml15px mt5px",
            style: { "opacity": "0.6" }
          }, " Оставьте ваш номер телефона, мы перезвоним ", -1)),
          withDirectives(createBaseVNode("div", null, [
            createVNode(unref(ErrorAlert), {
              errors: unref(errors),
              currentErrorIndex: 1
            }, null, 8, ["errors"])
          ], 512), [
            [vShow, unref(errors).length > 0]
          ]),
          createVNode(unref(OrderHelpTextArea), {
            formType: unref(showFeedBackForm).selectedForm,
            onComment: _cache[1] || (_cache[1] = (value) => comment.value = value),
            onOrder: _cache[2] || (_cache[2] = (value) => order.value = value),
            onEmail: _cache[3] || (_cache[3] = (value) => email.value = value)
          }, null, 8, ["formType"]),
          withDirectives(createBaseVNode("div", null, [
            createVNode(unref(ErrorAlert), {
              errors: unref(errors),
              currentErrorIndex: 2
            }, null, 8, ["errors"]),
            createVNode(unref(ErrorAlert), {
              errors: unref(errors),
              currentErrorIndex: 3
            }, null, 8, ["errors"]),
            createVNode(unref(ErrorAlert), {
              errors: unref(errors),
              currentErrorIndex: 4
            }, null, 8, ["errors"])
          ], 512), [
            [vShow, unref(errors).length > 0]
          ]),
          unref(showRating) ? (openBlock(), createBlock(unref(RatingStarsSelector), {
            key: 0,
            modelValue: unref(rating),
            "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => isRef(rating) ? rating.value = $event : null),
            class: "mt20px",
            text: "Какую оценку мы заслужили?"
          }, null, 8, ["modelValue"])) : createCommentVNode("", true),
          createBaseVNode("button", {
            class: "Price-White container mt30px send-button",
            disabled: unref(disableBtn),
            onClick: withModifiers(sendEmail, ["prevent"])
          }, " Отправить ", 8, _hoisted_4),
          createBaseVNode("p", _hoisted_5, [
            _cache[6] || (_cache[6] = createTextVNode(" Я соглашаюсь с ", -1)),
            createVNode(_component_NuxtLink, {
              to: "/legal/oferta",
              class: "agree-link body-badge-primary-lg"
            }, {
              default: withCtx(() => [..._cache[5] || (_cache[5] = [
                createTextVNode(" правилами и политикой обработки персональных данных ", -1)
              ])]),
              _: 1
            })
          ])
        ])
      ])) : createCommentVNode("", true);
    };
  }
};
const FeedBackForm = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-63a05fe7"]]);
export {
  FeedBackForm as default
};
