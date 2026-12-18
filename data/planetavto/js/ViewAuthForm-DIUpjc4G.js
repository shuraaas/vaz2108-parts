!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "ab6d6687-6138-42db-a500-241ef313b360", e._sentryDebugIdIdentifier = "sentry-dbid-ab6d6687-6138-42db-a500-241ef313b360");
  } catch (e2) {
  }
})();
import { a_ as _export_sfc, b1 as openBlock, b2 as createElementBlock, bb as toDisplayString, b8 as useNuxtApp, bi as onMounted, bl as Fragment, bm as renderList, bM as withDirectives, cy as vModelText, b0 as unref, bB as normalizeClass, bp as ref, cj as nextTick, dt as captureException, dx as useUser, aY as useRuntimeConfig, bx as useModel, b9 as createVNode, cV as mergeModels, b3 as createBaseVNode, bo as createTextVNode, cH as withKeys, bW as withModifiers, bd as computed, b5 as defineComponent, bZ as useTemplateRef, bV as onBeforeUnmount, b4 as createCommentVNode, cK as useUserStore, be as createBlock } from "./entry-BT7JN4QJ.js";
import { u as useGoogleAnalytics } from "./useGoogleAnalytics-BRZ8UdBL.js";
import { u as useViewAuthAlerts } from "./useViewAuthAlerts-BHCldzvQ.js";
import { I as IMask } from "./index-BF2idxkc.js";
import { c as checkPhone } from "./validators-D4P5UPnT.js";
import { u as useTimer } from "./useTimer-CD9S5fuN.js";
import { u as useVarioqub } from "./composable-ClxeNG9z.js";
const _hoisted_1$5 = ["disabled"];
const _sfc_main$5 = {
  __name: "ViewAuthButton",
  props: {
    text: {
      type: String,
      default: "Войти"
    },
    disabled: {
      type: Boolean,
      default: false
    }
  },
  setup(__props) {
    const props = __props;
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("button", {
        class: "view-auth-button body-buttons-primary",
        disabled: props.disabled
      }, toDisplayString(props.text), 9, _hoisted_1$5);
    };
  }
};
const ViewAuthButton = /* @__PURE__ */ _export_sfc(_sfc_main$5, [["__scopeId", "data-v-807050bb"]]);
const _hoisted_1$4 = { class: "OTP" };
const _hoisted_2$3 = ["onUpdate:modelValue", "disabled", "onKeydown", "onInput", "onPaste", "onBeforeinput"];
const _sfc_main$4 = {
  __name: "CommonInputOTP",
  props: {
    otpLength: {
      type: Number,
      default: 4
    },
    wrongPhoneCode: {
      type: Boolean,
      default: false
    },
    disabled: {
      type: Boolean,
      default: false
    }
  },
  emits: ["focus", "paste", "otp-complete"],
  setup(__props, { emit: __emit }) {
    const { $device } = useNuxtApp();
    const emit = __emit;
    const props = __props;
    const otpArray = ref([]);
    const joinedValue = ref("");
    const otpInput = ref(null);
    onMounted(() => {
      if ($device.isDesktop) {
        makeActive();
      }
    });
    const makeActive = () => {
      otpInput.value[0].focus();
      emit("focus");
    };
    const handleBeforeInput = (index, event) => {
      if (event.inputType === "deleteContentBackward") {
        event.preventDefault();
        if (index > 0 && !otpArray.value[index]) {
          otpArray.value[index - 1] = "";
          otpInput.value[index - 1].value = "";
          otpInput.value[index - 1].focus();
        } else {
          otpArray.value[index] = "";
          otpInput.value[index].value = "";
        }
      }
    };
    const handleEnter = (index, event) => {
      const keypressed = event.keyCode || event.which;
      const isNumericKey = keypressed >= 48 && keypressed <= 57 || // Цифры на основной клавиатуре
      keypressed >= 96 && keypressed <= 105;
      if (!isNumericKey && keypressed !== 8 && !event.ctrlKey) {
        event.preventDefault();
      }
      if (keypressed === 8 || keypressed === 46) {
        event.preventDefault();
        if (!otpArray.value[index] && index > 0) {
          otpArray.value[index - 1] = "";
          otpInput.value[index - 1].value = "";
          otpInput.value[Math.max(0, index - 1)].focus();
        } else {
          otpArray.value[index] = "";
          otpInput.value[index].value = "";
        }
      }
    };
    const handleInput = (index, event) => {
      event.preventDefault();
      if (event.target.value.length > 1) {
        handlePasteEvent(index, event.target.value);
      }
      const value = event.target.value.replace(/[^0-9]/g, "").slice(0, 1);
      otpArray.value[index] = value;
      otpInput.value[index].value = value;
      if (value && index < props.otpLength - 1) {
        otpInput.value[index + 1].focus();
      }
      nextTick(() => {
        joinedValue.value = otpArray.value.join("");
        if (joinedValue.value.length === props.otpLength) {
          emit("otp-complete", joinedValue.value);
        }
      });
    };
    const handlePasteEvent = (index, event) => {
      let clipboardData = "";
      if (typeof event !== "string") {
        event.preventDefault();
        clipboardData = event.clipboardData || window?.clipboardData;
      } else {
        clipboardData = event;
      }
      if (clipboardData) {
        const pastedText = typeof event !== "string" ? clipboardData.getData("text").trim() : clipboardData;
        const shavedText = pastedText.replace(/[^0-9]/g, "");
        for (let i = 0; i < shavedText.length && index + i < props.otpLength; i++) {
          otpArray.value[index + i] = shavedText.charAt(i);
          if (index + i + 1 < props.otpLength) {
            otpInput.value[index + i + 1].dispatchEvent(
              new Event("input")
            );
          }
        }
      } else {
        captureException("Invalid characters in the pasted OTP", event);
      }
    };
    const handlePaste = (index, event) => {
      handlePasteEvent(index, event);
      emit("paste", event);
      nextTick(() => {
        otpInput.value[3].focus();
      });
    };
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$4, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(__props.otpLength, (_, index) => {
          return withDirectives((openBlock(), createElementBlock("input", {
            "onUpdate:modelValue": ($event) => unref(otpArray)[index] = $event,
            key: index,
            ref_for: true,
            ref_key: "otpInput",
            ref: otpInput,
            type: "number",
            step: "1",
            maxlength: "1",
            class: normalizeClass(["OTP__input title-h3-primary-head", { "is-invalid": __props.wrongPhoneCode }]),
            inputmode: "numeric",
            autocomplete: "one-time-code",
            placeholder: "-",
            disabled: __props.disabled,
            onKeydown: ($event) => handleEnter(index, $event),
            onInput: ($event) => handleInput(index, $event),
            onPaste: ($event) => handlePaste(index, $event),
            onBeforeinput: ($event) => handleBeforeInput(index, $event)
          }, null, 42, _hoisted_2$3)), [
            [vModelText, unref(otpArray)[index]]
          ]);
        }), 128))
      ]);
    };
  }
};
const InputOTP = /* @__PURE__ */ _export_sfc(_sfc_main$4, [["__scopeId", "data-v-a02b795c"]]);
const _hoisted_1$3 = { class: "pass-input" };
const _sfc_main$3 = {
  __name: "ViewAuthPass",
  props: /* @__PURE__ */ mergeModels({
    phoneContent: { type: String, default: "" },
    authMethod: { type: String, default: "voice" }
  }, {
    "isLoading": { type: Boolean, default: false },
    "isLoadingModifiers": {}
  }),
  emits: /* @__PURE__ */ mergeModels(["hideAside", "focus", "blur", "captchaRequired"], ["update:isLoading"]),
  setup(__props, { emit: __emit }) {
    const { authUser } = useUser();
    const { loginGoogleEvent } = useGoogleAnalytics();
    const { addAlert } = useViewAuthAlerts();
    const { isCaptchaEnabled } = useRuntimeConfig().public;
    const emit = __emit;
    const props = __props;
    const isLoading = useModel(__props, "isLoading");
    const check = async (event) => {
      isLoading.value = true;
      try {
        await authUser(props.phoneContent, event, props.authMethod).then(() => {
          emit("hideAside");
          loginGoogleEvent();
          if (window.ym) {
            window.ym(29743435, "reachGoal", `success_auth_code_by_${props.authMethod}`);
          }
        }).catch((error) => {
          console.error(error);
          addAlert({ text: error?.data?.message ?? "Ошибка проверки кода авторизации" });
          if (isCaptchaEnabled && error?.statusCode === 403) {
            emit("captchaRequired");
            return;
          }
          addAlert({ text: error?.data?.message ?? "Ошибка проверки кода авторизации" });
        });
      } finally {
        isLoading.value = false;
      }
    };
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$3, [
        createVNode(InputOTP, {
          ref: "pass",
          id: "pass-code",
          disabled: isLoading.value,
          onFocus: _cache[0] || (_cache[0] = ($event) => _ctx.$emit("focus")),
          onBlur: _cache[1] || (_cache[1] = ($event) => _ctx.$emit("blur")),
          onOtpComplete: check
        }, null, 8, ["disabled"])
      ]);
    };
  }
};
const ViewAuthPass = /* @__PURE__ */ _export_sfc(_sfc_main$3, [["__scopeId", "data-v-79fdf26b"]]);
const _hoisted_1$2 = ["focus"];
const _hoisted_2$2 = { class: "phone-input__input" };
const _hoisted_3$1 = { class: "phone-input__mask" };
const _hoisted_4$1 = { style: { "color": "#787878" } };
const _hoisted_5 = ["disabled", "value"];
const _sfc_main$2 = {
  __name: "ViewAuthPhone",
  props: {
    disabled: {
      type: Boolean,
      default: false
    }
  },
  emits: ["changeContent", "enterEmitter", "onFocus", "onBlur"],
  setup(__props, { emit: __emit }) {
    const emit = __emit;
    const props = __props;
    const mask = ref({});
    const isFocused = ref(false);
    const inp = ref(null);
    const inputValue = ref("");
    const emptyMask = computed(() => {
      const resMask = "7 (000) 000-00-00";
      return resMask.substring(maskedValue.value.length);
    });
    const maskedValue = computed(() => {
      switch (inputValue.value.length) {
        case 0:
          return "";
        case 1:
          return inputValue.value + " (";
        case 2:
        case 3:
          return inputValue.value.substring(0, 1) + " (" + inputValue.value.substring(1);
        case 4:
          return inputValue.value.substring(0, 1) + " (" + inputValue.value.substring(1) + ") ";
        case 5:
        case 6:
          return inputValue.value.substring(0, 1) + " (" + inputValue.value.substring(1, 4) + ") " + inputValue.value.substring(4);
        case 7:
          return inputValue.value.substring(0, 1) + " (" + inputValue.value.substring(1, 4) + ") " + inputValue.value.substring(4) + "-";
        case 8:
          return inputValue.value.substring(0, 1) + " (" + inputValue.value.substring(1, 4) + ") " + inputValue.value.substring(4, 7) + "-" + inputValue.value.substring(7, 9);
        case 9:
          return inputValue.value.substring(0, 1) + " (" + inputValue.value.substring(1, 4) + ") " + inputValue.value.substring(4, 7) + "-" + inputValue.value.substring(7, 9) + "-";
        case 10:
          return inputValue.value.substring(0, 1) + " (" + inputValue.value.substring(1, 4) + ") " + inputValue.value.substring(4, 7) + "-" + inputValue.value.substring(7, 9) + "-" + inputValue.value.substring(9, 10);
        case 11:
          return inputValue.value.substring(0, 1) + " (" + inputValue.value.substring(1, 4) + ") " + inputValue.value.substring(4, 7) + "-" + inputValue.value.substring(7, 9) + "-" + inputValue.value.substring(9, 11);
        default:
          return inputValue.value.substring(0, 1) + " (" + inputValue.value.substring(1, 4) + ") " + inputValue.value.substring(4, 7) + "-" + inputValue.value.substring(7, 9) + "-" + inputValue.value.substring(9, 11);
      }
    });
    const maskedValueArr = computed(() => {
      return maskedValue.value.split("");
    });
    onMounted(async () => {
      mask.value = IMask(inp.value, {
        mask: "{7} (000) 000-00-00",
        lazy: true,
        // make placeholder always visible
        placeholderChar: "#"
        // defaults to '_'
      });
      await nextTick();
    });
    const onInput = async (val) => {
      inputValue.value = val.replaceAll(/[^\d]/g, "");
      if (inputValue.value.length > 11) {
        inputValue.value = inputValue.value.substring(0, 11);
      }
      const splitted = inputValue.value.split("");
      if (+splitted[0] === 8) {
        splitted.splice(0, 1, 7);
      } else if (splitted.length && +splitted[0] !== 7) {
        splitted.unshift(7);
      }
      inputValue.value = splitted.join("");
      emit("changeContent", inputValue.value);
      mask.value.value = inputValue.value;
    };
    const onPaste = (e) => {
      onInput(
        String(e.clipboardData.getData("text")).replaceAll(/[^\d]/g, "")
      );
    };
    const onEnter = () => {
      if (inputValue.value.length === 11) {
        emit("enterEmitter");
      }
    };
    const onFocus = (focused) => {
      emit("onFocus");
      isFocused.value = focused;
    };
    const onBlur = () => {
      emit("onBlur");
    };
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        class: normalizeClass(["phone-input", { "phone-input--disabled": props.disabled }]),
        focus: unref(isFocused)
      }, [
        createBaseVNode("div", _hoisted_2$2, [
          createBaseVNode("span", _hoisted_3$1, [
            _cache[2] || (_cache[2] = createTextVNode("Телефон: +", -1)),
            (openBlock(true), createElementBlock(Fragment, null, renderList(unref(maskedValueArr), (item, i) => {
              return openBlock(), createElementBlock("span", {
                key: i,
                class: "animation-fade-in"
              }, toDisplayString(item), 1);
            }), 128)),
            createBaseVNode("span", _hoisted_4$1, toDisplayString(unref(emptyMask)), 1)
          ]),
          createBaseVNode("input", {
            ref_key: "inp",
            ref: inp,
            disabled: props.disabled,
            value: unref(mask).value,
            class: "phone-input__hidden-input",
            inputmode: "tel",
            onInput: _cache[0] || (_cache[0] = withModifiers(($event) => onInput($event.target.value), ["prevent"])),
            onPaste,
            onKeyup: withKeys(onEnter, ["enter"]),
            onFocus: _cache[1] || (_cache[1] = ($event) => onFocus(true)),
            onBlur
          }, null, 40, _hoisted_5)
        ])
      ], 10, _hoisted_1$2);
    };
  }
};
const ViewAuthPhone = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["__scopeId", "data-v-bf19787a"]]);
const DDG_SRC = "https://captcha.ddos-guard.net/static/api.js";
const YANDEX_SMART_SRC = "https://captcha-api.yandex.ru/captcha.js";
const scripts = /* @__PURE__ */ new Map();
const loadScript = (src) => {
  const cached = scripts.get(src);
  if (cached) return cached;
  const promise = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = src;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => {
      scripts.delete(src);
      script.remove();
      reject(new Error(`captcha script load failed: ${src}`));
    };
    document.head.appendChild(script);
  });
  scripts.set(src, promise);
  return promise;
};
const mountDdg = async (el, sitekey, { onToken }) => {
  if (!sitekey) throw new Error("dCAPTCHA sitekey is empty");
  await loadScript(DDG_SRC);
  const lib = window.ddgcaptcha;
  if (!lib) throw new Error("ddgcaptcha is undefined");
  await new Promise((resolve) => lib.ready(resolve));
  lib.render(el, {
    sitekey,
    callback: (arg) => {
      const token = typeof arg === "string" && arg ? arg : lib.getResponse();
      if (token) onToken(token);
    }
  });
  return () => {
  };
};
const mountYandexSmart = async (el, sitekey, { onToken, onCancel }) => {
  if (!sitekey) throw new Error("Yandex SmartCaptcha sitekey is empty");
  await loadScript(YANDEX_SMART_SRC);
  const lib = window.smartCaptcha;
  if (!lib) throw new Error("smartCaptcha is undefined");
  let isDone = false;
  const finish = (token) => {
    if (isDone || !token) return;
    isDone = true;
    onToken(token);
  };
  const id = lib.render(el, { sitekey, invisible: true, hl: "ru", callback: finish });
  lib.subscribe(id, "challenge-hidden", () => {
    setTimeout(() => {
      if (!isDone) onCancel?.();
    }, 300);
  });
  const result = lib.execute(id);
  if (result && typeof result.then === "function") {
    result.then(finish).catch(() => {
      if (!isDone) onCancel?.();
    });
  }
  return () => lib.destroy(id);
};
const useCaptcha = () => {
  const config = useRuntimeConfig().public;
  const provider = config.captchaProvider === "yandex_smart" ? "yandex_smart" : "ddg";
  const mount = (el, handlers) => provider === "yandex_smart" ? mountYandexSmart(el, config.captchaYandexSitekey, handlers) : mountDdg(el, config.captchaDdgSitekey, handlers);
  return { provider, isInvisible: provider === "yandex_smart", mount };
};
const _hoisted_1$1 = { class: "view-auth-captcha" };
const _hoisted_2$1 = {
  key: 0,
  class: "title-h3-cardname-primary"
};
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "ViewAuthCaptcha",
  emits: ["token", "error", "cancel"],
  setup(__props, { emit: __emit }) {
    const emit = __emit;
    const container = useTemplateRef("container");
    const { provider, isInvisible, mount } = useCaptcha();
    let destroy;
    onMounted(async () => {
      try {
        destroy = await mount(container.value, {
          onToken: (token) => emit("token", token),
          onCancel: () => emit("cancel")
        });
      } catch (e) {
        console.error(e);
        emit("error");
      }
    });
    onBeforeUnmount(() => destroy?.());
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$1, [
        !unref(isInvisible) ? (openBlock(), createElementBlock("div", _hoisted_2$1, "Подтвердите, что вы не робот")) : createCommentVNode("", true),
        createBaseVNode("div", {
          ref_key: "container",
          ref: container,
          class: normalizeClass(["view-auth-captcha__widget", { "ddg-captcha-container": unref(provider) === "ddg" }]),
          "data-ddg-trigger-border": "1px solid rgba(2, 8, 17, 0.16)",
          "data-ddg-trigger-border-hover": "rgba(2, 8, 17, 0.4)",
          "data-ddg-trigger-checkbox-border": "1px solid rgba(2, 8, 17, 0.16)",
          "data-ddg-trigger-checkbox-border-hover": "rgba(2, 8, 17, 0.4)",
          "data-ddg-trigger-radius": "16px"
        }, null, 2)
      ]);
    };
  }
});
const ViewAuthCaptcha = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["__scopeId", "data-v-6839fecc"]]);
const _hoisted_1 = { class: "view-auth-form" };
const _hoisted_2 = {
  key: 0,
  class: "title-h3-cardname-primary"
};
const _hoisted_3 = {
  key: 1,
  class: "title-h3-cardname-primary"
};
const _hoisted_4 = ["disabled"];
const DEFAULT_AUTH_METHOD = "voice";
const MAX_CAPTCHA_ATTEMPTS = 3;
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "ViewAuthForm",
  emits: ["close"],
  setup(__props, { emit: __emit }) {
    const { countdown, start: startTimer, stop: stopTimer } = useTimer({ time: 6e4, format: "mm:ss" });
    const emit = __emit;
    const phone = ref("");
    const isLoading = ref(false);
    const buttonText = computed(() => {
      if (isCodeRequested.value) {
        return countdown.value ? `Получить новый код (${countdown.value})` : "Получить новый код";
      }
      return "Вход";
    });
    const isPhoneValid = computed(() => checkPhone(phone.value));
    const { sendConfirmationCode: requestCodeByPhone } = useUserStore();
    const { addAlert } = useViewAuthAlerts();
    const isCodeRequested = ref(false);
    const authMethod = ref(DEFAULT_AUTH_METHOD);
    const { isCaptchaEnabled } = useRuntimeConfig().public;
    const isCaptchaVisible = ref(false);
    const captchaAttempts = ref(0);
    const pendingRequestType = ref(DEFAULT_AUTH_METHOD);
    const isCaptchaError = (error) => Boolean(isCaptchaEnabled) && error?.statusCode === 403 && error?.data?.code === "CAPTCHA_REQUIRED";
    const requestAuth = (requestType, captchaToken) => {
      if (!isPhoneValid.value || isCaptchaVisible.value || isLoading.value) {
        return;
      }
      isLoading.value = true;
      const payload = { phone: phone.value.replace(/\D/g, ""), type: 1 };
      authMethod.value = requestType;
      if (isCodeRequested.value && !captchaToken) {
        addAlert({
          type: 1,
          text: "Отправлен запрос на повторное получение кода"
        });
        if (window.ym) {
          window.ym(29743435, "reachGoal", "repeated_request_auth_code");
        }
      }
      requestCodeByPhone(payload, { requestType, captchaToken }).then(() => {
        captchaAttempts.value = 0;
        if (window.ym) {
          window.ym(29743435, "reachGoal", `start_auth_by_${requestType}`);
        }
        startTimer();
        isCodeRequested.value = true;
      }).catch((error) => {
        console.error(error);
        if (isCaptchaError(error)) {
          if (++captchaAttempts.value > MAX_CAPTCHA_ATTEMPTS) {
            captchaAttempts.value = 0;
            addAlert({ text: "Не удалось пройти проверку. Попробуйте позже" });
            return;
          }
          pendingRequestType.value = requestType;
          isCaptchaVisible.value = true;
          return;
        }
        if (error.statusCode === 400) {
          stopTimer();
          startTimer(1e4);
          isCodeRequested.value = true;
          addAlert({ text: error?.data?.message ?? "Произошла ошибка. Попробуйте авторизоваться с помощью SMS" });
        } else {
          addAlert({ text: error?.data?.message ?? "Ошибка получения кода авторизации" });
        }
      }).finally(() => {
        isLoading.value = false;
      });
    };
    const onCaptchaToken = (token) => {
      isCaptchaVisible.value = false;
      requestAuth(pendingRequestType.value, token);
    };
    const onCaptchaError = () => {
      isCaptchaVisible.value = false;
      captchaAttempts.value = 0;
      addAlert({ text: "Не удалось загрузить проверку. Попробуйте позже" });
    };
    const onCaptchaCancel = () => {
      isCaptchaVisible.value = false;
    };
    const onPassCaptchaRequired = () => {
      stopTimer();
      pendingRequestType.value = authMethod.value;
      isCaptchaVisible.value = true;
    };
    const { flags } = useVarioqub();
    const authComponentType = computed(() => {
      if (!flags.value.authMethod) {
        return DEFAULT_AUTH_METHOD;
      }
      return flags.value.authMethod;
    });
    const callRequestType = computed(() => {
      return authComponentType.value;
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        unref(authComponentType) === "voice" ? (openBlock(), createElementBlock("div", _hoisted_2, [
          _cache[9] || (_cache[9] = createTextVNode(" Вам поступит звонок", -1)),
          _cache[10] || (_cache[10] = createBaseVNode("br", null, null, -1)),
          _cache[11] || (_cache[11] = createTextVNode(" Введите 4 цифры, продиктованные оператором ", -1)),
          unref(isCodeRequested) ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
            _cache[6] || (_cache[6] = createBaseVNode("br", null, null, -1)),
            _cache[7] || (_cache[7] = createBaseVNode("br", null, null, -1)),
            _cache[8] || (_cache[8] = createTextVNode("Если звонок не поступил в течение минуты — нажмите «Отправить смс» ", -1))
          ], 64)) : createCommentVNode("", true)
        ])) : (openBlock(), createElementBlock("div", _hoisted_3, [
          _cache[15] || (_cache[15] = createTextVNode(" Вам поступит звонок, отвечать не нужно", -1)),
          _cache[16] || (_cache[16] = createBaseVNode("br", null, null, -1)),
          _cache[17] || (_cache[17] = createTextVNode(" Введите 4 последние цифры входящего номера ", -1)),
          unref(isCodeRequested) ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
            _cache[12] || (_cache[12] = createBaseVNode("br", null, null, -1)),
            _cache[13] || (_cache[13] = createBaseVNode("br", null, null, -1)),
            _cache[14] || (_cache[14] = createTextVNode("Если звонок не поступил в течение минуты — нажмите «Отправить смс» ", -1))
          ], 64)) : createCommentVNode("", true)
        ])),
        createBaseVNode("div", null, [
          createVNode(ViewAuthPhone, {
            inputVal: unref(phone),
            disabled: unref(isLoading) || unref(isCaptchaVisible),
            onChangeContent: _cache[0] || (_cache[0] = ($event) => phone.value = $event),
            onEnterEmitter: _cache[1] || (_cache[1] = ($event) => requestAuth(unref(callRequestType)))
          }, null, 8, ["inputVal", "disabled"]),
          unref(isCodeRequested) ? (openBlock(), createElementBlock("button", {
            key: 0,
            class: "view-auth-form__sms-button",
            type: "button",
            disabled: Boolean(unref(countdown)) || unref(isLoading) || unref(isCaptchaVisible),
            onClick: _cache[2] || (_cache[2] = ($event) => requestAuth("sms"))
          }, "Отправить смс", 8, _hoisted_4)) : createCommentVNode("", true)
        ]),
        unref(isCaptchaVisible) ? (openBlock(), createBlock(ViewAuthCaptcha, {
          key: 2,
          onToken: onCaptchaToken,
          onError: onCaptchaError,
          onCancel: onCaptchaCancel
        })) : createCommentVNode("", true),
        unref(isCodeRequested) && !unref(isCaptchaVisible) ? (openBlock(), createBlock(ViewAuthPass, {
          key: 3,
          phoneContent: unref(phone),
          authMethod: unref(authMethod),
          isLoading: unref(isLoading),
          onHideAside: _cache[3] || (_cache[3] = ($event) => emit("close")),
          onCaptchaRequired: onPassCaptchaRequired,
          "onUpdate:isLoading": _cache[4] || (_cache[4] = ($event) => isLoading.value = $event)
        }, null, 8, ["phoneContent", "authMethod", "isLoading"])) : createCommentVNode("", true),
        createVNode(ViewAuthButton, {
          disabled: Boolean(unref(countdown)) || unref(isLoading) || unref(isCaptchaVisible),
          text: unref(buttonText),
          onClick: _cache[5] || (_cache[5] = ($event) => requestAuth(unref(callRequestType)))
        }, null, 8, ["disabled", "text"])
      ]);
    };
  }
});
const ViewAuthForm = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-075f2131"]]);
export {
  ViewAuthForm as default
};
