!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "10e3e18e-fd6e-42bc-b978-8fa4cdeb5601", e._sentryDebugIdIdentifier = "sentry-dbid-10e3e18e-fd6e-42bc-b978-8fa4cdeb5601");
  } catch (e2) {
  }
})();
import ErrorAlert from "./ErrorAlert-CsopN2Hv.js";
import { s as simplifyPhone, n as normalizePhone } from "./phone-BcW9SW-P.js";
import { P as PhoneInput } from "./PhoneInput-dsFrHLCu.js";
import { _ as _sfc_main$1 } from "./LinkWithDomain-DDmhNreD.js";
import { a_ as _export_sfc, cs as useComponentsStore, cK as useUserStore, d5 as useErrorsAlertsStore, bi as onMounted, b0 as unref, b1 as openBlock, b2 as createElementBlock, b3 as createBaseVNode, b9 as createVNode, bn as withCtx, bo as createTextVNode, bE as UiButton, b4 as createCommentVNode, bd as computed, bp as ref } from "./entry-BT7JN4QJ.js";
import { u as useFeedbackFormStore } from "./feedback-form-7KfsWoHE.js";
import "./index-BF2idxkc.js";
import "./nuxt-link-CYdWmpzJ.js";
const _hoisted_1 = {
  key: 0,
  class: "feedback-form flex-grow-1"
};
const _hoisted_2 = { class: "form-container d-flex flex-column justify-content-between" };
const _hoisted_3 = { style: { "margin-top": "auto" } };
const _hoisted_4 = { class: "text text-center mt10px" };
const _sfc_main = {
  __name: "FormsCallbackForm",
  emits: ["formSent"],
  setup(__props, { emit: __emit }) {
    const componentsStore = useComponentsStore();
    useFeedbackFormStore();
    const userStore = useUserStore();
    const emit = __emit;
    const errors = ref([]);
    const contactInputContent = ref("");
    const disableBtn = ref(false);
    const components = computed(() => componentsStore.components);
    const user = computed(() => userStore.user);
    const requestCallback = (payload) => userStore.requestCallback(payload);
    const errorAlertsStore = useErrorsAlertsStore();
    const addAlert = (payload) => errorAlertsStore.addAlert(payload);
    const showFeedBackForm = computed(() => {
      return components.value.feedBackAside;
    });
    onMounted(() => {
      if (user.value.phone) {
        contactInputContent.value = normalizePhone(user.value.phone);
      }
    });
    const send = async () => {
      errors.value = [];
      if (contactInputContent.value.length < 11) {
        errors.value.push({
          id: 0,
          text: "Мы не сможем с вами связаться без номера телефона"
        });
        return;
      }
      if (errors.value.length) {
        return;
      }
      disableBtn.value = true;
      const data = {
        command_id: Date.now(),
        to: simplifyPhone(contactInputContent.value)
      };
      const send2 = async () => {
        await requestCallback(data);
      };
      emit("formSent");
      const res = await addAlert({
        text: "Заказ на обратный звонок отправлен"
      });
      if (!res.clicked) {
        await send2();
      }
      disableBtn.value = false;
    };
    return (_ctx, _cache) => {
      return unref(showFeedBackForm).visible ? (openBlock(), createElementBlock("form", _hoisted_1, [
        createBaseVNode("div", _hoisted_2, [
          createBaseVNode("div", null, [
            createVNode(PhoneInput, {
              class: "container",
              onChangeContent: _cache[0] || (_cache[0] = ($event) => contactInputContent.value = $event),
              onEnterEmitter: send
            }),
            _cache[1] || (_cache[1] = createBaseVNode("p", { class: "text ml15px mt5px" }, " Оставьте ваш номер телефона, мы перезвоним ", -1)),
            createVNode(unref(ErrorAlert), {
              errors: unref(errors),
              currentErrorIndex: 0
            }, null, 8, ["errors"])
          ]),
          createBaseVNode("div", _hoisted_3, [
            createVNode(UiButton, {
              class: "mt30px container send-button",
              size: "m",
              type: "accent",
              buttonStyle: "main",
              disabled: unref(disableBtn),
              onOnClick: send
            }, {
              default: withCtx(() => [..._cache[2] || (_cache[2] = [
                createTextVNode(" Позвоните мне ", -1)
              ])]),
              _: 1
            }, 8, ["disabled"]),
            createBaseVNode("p", _hoisted_4, [
              _cache[4] || (_cache[4] = createTextVNode(" Я соглашаюсь с ", -1)),
              createVNode(_sfc_main$1, {
                url: "/legal/oferta",
                class: "agree-link body-badge-primary-lg"
              }, {
                default: withCtx(() => [..._cache[3] || (_cache[3] = [
                  createTextVNode(" правилами и политикой обработки персональных данных ", -1)
                ])]),
                _: 1
              })
            ])
          ])
        ])
      ])) : createCommentVNode("", true);
    };
  }
};
const CallbackForm = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-24d15093"]]);
export {
  CallbackForm as default
};
