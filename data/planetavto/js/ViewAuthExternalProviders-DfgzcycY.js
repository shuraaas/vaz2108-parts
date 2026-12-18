!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "2c40df07-0cd0-4465-b155-aa0bbeffb0d4", e._sentryDebugIdIdentifier = "sentry-dbid-2c40df07-0cd0-4465-b155-aa0bbeffb0d4");
  } catch (e2) {
  }
})();
import { fU as withScope, dt as captureException, b8 as useNuxtApp, dd as useCookie, aY as useRuntimeConfig, dW as useIntervalFn, dx as useUser, bi as onMounted, bp as ref, b5 as defineComponent, b1 as openBlock, b2 as createElementBlock, b3 as createBaseVNode, bB as normalizeClass, b0 as unref, a_ as _export_sfc } from "./entry-BT7JN4QJ.js";
import { u as useViewAuthAlerts } from "./useViewAuthAlerts-BHCldzvQ.js";
const ERRORS_LIST = {
  vk: {
    0: {
      orig: "timeout",
      text: "Что-то пошло не так, попробуйте позднее"
    },
    2: {
      orig: "New tab has been closed",
      text: "Окно авторизации было закрыто"
    }
  },
  yandex: {
    not_available: {
      orig: "not_available",
      text: "Запрашиваемый ресурс или доступ к нему временно недоступен"
    },
    connection_error: {
      orig: "CONNECTION_ERROR",
      text: "Ошибка соединения"
    },
    security_error: {
      orig: "SECURITY_ERROR",
      text: "Ошибка безопасности"
    },
    jwt_authorization_error: {
      orig: "JWT_AUTHORIZATION_ERROR",
      text: "Ошибка безопасности"
    },
    oauth_token_error: {
      orig: "OAUTH_TOKEN_ERROR",
      text: "OAuth-токен невалиден"
    }
  }
};
function useAuthWidgets() {
  const getNormalizeError = (provider, code, defaultError) => {
    let errorCode = code;
    if (typeof code === "string") {
      errorCode = code.toLowerCase();
    }
    return ERRORS_LIST[provider]?.[errorCode]?.text ?? defaultError ?? JSON.stringify(code);
  };
  const logErrorToSentry = (provider, error) => {
    withScope((scope) => {
      scope.setTag("AuthWidget", provider);
      const normalizedError = error instanceof Error ? error : new Error(`AuthWidget ${provider} failed: ${JSON.stringify(error)}`);
      captureException(normalizedError);
    });
    console.error(`Error AuthWidget ${provider}:`, error);
  };
  return {
    logErrorToSentry,
    getNormalizeError
  };
}
const useViewAuthTbank = (closeSidebar, showAlerts, onWidgetClick) => {
  const { $api } = useNuxtApp();
  const { logErrorToSentry } = useAuthWidgets();
  const tidToken = useCookie("tid_token", { domain: useRuntimeConfig().public.cookiesDomainUrl });
  const { addAlert } = useViewAuthAlerts();
  const { pause, resume } = useIntervalFn(() => {
    if (tidToken.value && (tidToken.value !== "undefined" && tidToken.value !== "null")) {
      $api.post("/api/v1/auth_user/login_by_tinkoff_id", {
        access_token: tidToken.value
      }).then((res) => {
        useUser().doAfterSignInPipeline(res, { authMethod: "tinkoff" });
        closeSidebar(true);
      }).catch((error) => {
        logErrorToSentry("T-ID", error);
        if (!showAlerts.value.tinkoff) {
          return;
        }
        const errorMessage = error?.errorMessage || error?.message || error;
        addAlert({
          text: `Ошибка T-ID: ${JSON.stringify(errorMessage)}`
        });
      }).finally(() => {
        pause();
      });
    }
  }, 1e3, { immediate: false });
  const watchTbankCookie = () => {
    onWidgetClick("tinkoff", true);
    tidToken.value = null;
    resume();
  };
  onMounted(() => {
    const tAuthSuggestSrc = "https://sso-forms-prod.t-static.ru/tid/widget.js";
    const tAuthSuggestEl = document.createElement("script");
    tAuthSuggestEl.src = tAuthSuggestSrc;
    document.body.appendChild(tAuthSuggestEl);
    tAuthSuggestEl.onload = () => {
      const authParams = {
        redirectUri: "https://planetavto.ru/tauth.html",
        responseType: "code",
        clientId: "tid_planetavto",
        state: "asdasd"
      };
      const uiParams = {
        container: "#tauth",
        size: "m",
        color: "white",
        // primary | black | grey | business
        text: "Т-Банк",
        target: "_blank",
        recognized: true
      };
      const tidSdk = new window.TidSDK(authParams);
      tidSdk.addButton(uiParams);
    };
  });
  return {
    watchTbankCookie
  };
};
const useViewAuthVk = (closeSidebar, showAlerts) => {
  const { $api } = useNuxtApp();
  const { logErrorToSentry, getNormalizeError } = useAuthWidgets();
  const { addAlert } = useViewAuthAlerts();
  onMounted(() => {
    const vkAuthScriptSrc = "https://unpkg.com/@vkid/sdk@<3.0.0/dist-sdk/umd/index.js";
    const vkAuthScriptEl = document.createElement("script");
    vkAuthScriptEl.src = vkAuthScriptSrc;
    document.body.appendChild(vkAuthScriptEl);
    vkAuthScriptEl.onload = () => {
      if ("VKIDSDK" in window) {
        let vkidOnError = function(error) {
          if (error.code !== 0) {
            logErrorToSentry("VK ID", error);
          }
          if (!showAlerts.value.vk) {
            return;
          }
          addAlert({
            text: `Ошибка VK ID: ${getNormalizeError("vk", error?.code, "Что-то пошло не так, попробуйте позднее")}`
          });
        };
        const VKID = window.VKIDSDK;
        VKID.Config.init({
          app: 53241350,
          redirectUrl: useRuntimeConfig().public.siteUrl + "/vkauth.html",
          responseMode: VKID.ConfigResponseMode.Callback,
          source: VKID.ConfigSource.LOWCODE,
          scope: "vkid.personal_info phone email"
          // Заполните нужными доступами по необходимости
        });
        const oneTap = new VKID.OneTap();
        oneTap.render({
          container: document.getElementById("authvkparent"),
          showAlternativeLogin: false,
          skin: "secondary",
          styles: {
            borderRadius: 8,
            height: 44
          }
        }).on(VKID.WidgetEvents.ERROR, vkidOnError).on(VKID.OneTapInternalEvents.LOGIN_SUCCESS, function(payload) {
          const code = payload.code;
          const deviceId = payload.device_id;
          VKID.Auth.exchangeCode(code, deviceId).then(vkidOnSuccess).catch(vkidOnError);
        });
        async function vkidOnSuccess(data) {
          const res = await $api.post("/api/v1/auth_user/login_by_vk_id", data, {
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json"
            }
          });
          await useUser().doAfterSignInPipeline(res, { authMethod: "vk" });
          closeSidebar(true);
        }
      }
    };
  });
};
const useViewAuthYandex = (closeSidebar, showAlerts) => {
  const showYandexBtn = ref(false);
  const { $api } = useNuxtApp();
  const { logErrorToSentry, getNormalizeError } = useAuthWidgets();
  const { addAlert } = useViewAuthAlerts();
  onMounted(() => {
    const yaAuthSuggestSrc = "https://yastatic.net/s3/passport-sdk/autofill/v1/sdk-suggest-with-polyfills-latest.js";
    const yaAuthSuggestEl = document.createElement("script");
    yaAuthSuggestEl.src = yaAuthSuggestSrc;
    document.body.appendChild(yaAuthSuggestEl);
    yaAuthSuggestEl.onload = () => {
      showYandexBtn.value = true;
      window.YaAuthSuggest.init(
        {
          client_id: "3bb2b216957342ceb530505963fc7105",
          response_type: "token",
          redirect_uri: "https://planetavto.ru/yauth.html?to=" + document.location.host
        },
        "https://planetavto.ru",
        {
          view: "button",
          parentId: "authyparent",
          buttonSize: "l",
          buttonView: "additional",
          buttonTheme: "light",
          buttonBorderRadius: "8",
          buttonIcon: "ya"
        }
      ).then(({ handler }) => handler()).then((handlerData) => {
        return $api.post("/api/v1/auth_user/login_by_yandex_id", handlerData, {
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          }
        });
      }).then((res) => {
        useUser().doAfterSignInPipeline(res, { authMethod: "yandex" });
        closeSidebar(true);
      }).catch((error) => {
        if (!showAlerts.value.yandex) {
          return;
        }
        if (error?.code === "not_available") {
          return;
        }
        logErrorToSentry("Yandex ID", error);
        addAlert({
          text: `Ошибка Яндекс ID: ${getNormalizeError("yandex", error?.code, "Что-то пошло не так, попробуйте позднее")}`
        });
      });
    };
  });
  return {
    showYandexBtn
  };
};
const _hoisted_1 = { class: "view-auth__external-providers" };
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "ViewAuthExternalProviders",
  emits: ["close"],
  setup(__props, { emit: __emit }) {
    const showAlerts = ref({
      vk: false,
      yandex: false,
      tinkoff: false
    });
    const onWidgetClick = (provider, value) => {
      showAlerts.value[provider] = value;
    };
    const emit = __emit;
    const closeSidebar = () => emit("close");
    const { showYandexBtn } = useViewAuthYandex(closeSidebar, showAlerts);
    useViewAuthVk(closeSidebar, showAlerts);
    const { watchTbankCookie } = useViewAuthTbank(closeSidebar, showAlerts, onWidgetClick);
    const ymClickHandler = (provider) => {
      if (window.ym) {
        window.ym(29743435, "reachGoal", `click_auth_by_${provider}`);
      }
    };
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createBaseVNode("div", {
          id: "authvkparent",
          onClick: _cache[0] || (_cache[0] = ($event) => {
            onWidgetClick("vk", true);
            ymClickHandler("vk");
          })
        }),
        createBaseVNode("div", {
          id: "authyparent",
          class: normalizeClass({ "authyparent--visible": unref(showYandexBtn) }),
          onClick: _cache[1] || (_cache[1] = ($event) => {
            onWidgetClick("yandex", true);
            ymClickHandler("yandex");
          })
        }, null, 2),
        createBaseVNode("div", {
          id: "tauth",
          onClick: _cache[2] || (_cache[2] = ($event) => {
            unref(watchTbankCookie);
            ymClickHandler("tinkoff");
          })
        })
      ]);
    };
  }
});
const ViewAuthExternalProviders = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-6ed9a71c"]]);
export {
  ViewAuthExternalProviders as default
};
