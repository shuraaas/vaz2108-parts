const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./PageViewProfileBonusesReviews-DGk--4bG.js","./entry-BT7JN4QJ.js","./entry.DbKq0CpN.css","./AccountBlock-BTmYyaoP.js","./AccountBlock.C9Igd_WD.css","./UiInput-D-RqOvKX.js","./UiInput.NypeY7Lr.css","./text-CsB_KjQS.js","./UiSelect-Cb3nBQ8i.js","./UiSwitch-CVjeoeSY.js","./UiSwitch.DeS6MvWm.css","./useAccountNavigation-CKzbtj2Q.js","./PageViewProfileBonusesReviews.O2cWfy51.css","./ViewDeliveryAddresses-BQTrt1-N.js","./UiTabs-CPZOiXXS.js","./UiTabs.Dif0Jhu-.css","./UiRadio-DDPflw39.js","./UiRadio.DtPMuofw.css","./ViewDeliveryAddresses.BXjh64Vl.css"])))=>i.map(i=>d[i]);
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "10df6aba-3fbb-4983-b15a-a02e03078c41", e._sentryDebugIdIdentifier = "sentry-dbid-10df6aba-3fbb-4983-b15a-a02e03078c41");
  } catch (e2) {
  }
})();
import { a_ as _export_sfc, b1 as openBlock, b2 as createElementBlock, b3 as createBaseVNode, bb as toDisplayString, bw as renderSlot, b5 as defineComponent, bx as useModel, be as createBlock, bn as withCtx, b9 as createVNode, cV as mergeModels, bG as useStoreListStore, b0 as unref, bd as computed, b8 as useNuxtApp, cK as useUserStore, d5 as useErrorsAlertsStore, bp as ref, bk as useHead, bE as UiButton, bo as createTextVNode, ba as IconBase, b4 as createCommentVNode, bt as defineAsyncComponent, bu as __vitePreload } from "./entry-BT7JN4QJ.js";
import { A as AccountBlock } from "./AccountBlock-BTmYyaoP.js";
import { _ as __nuxt_component_0 } from "./UiInput-D-RqOvKX.js";
import { _ as _sfc_main$6 } from "./UiSelect-Cb3nBQ8i.js";
import { U as UiSwitch } from "./UiSwitch-CVjeoeSY.js";
import { u as useAccountNavigation } from "./useAccountNavigation-CKzbtj2Q.js";
const _hoisted_1$3 = { class: "account-profile-item" };
const _hoisted_2$1 = { class: "title-h3-subhead" };
const _hoisted_3 = { class: "account-profile-item__content" };
const _sfc_main$5 = {
  __name: "AccountBlockItem",
  props: {
    title: {
      type: String,
      required: true
    }
  },
  setup(__props) {
    const props = __props;
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$3, [
        createBaseVNode("h2", _hoisted_2$1, toDisplayString(props.title), 1),
        createBaseVNode("div", _hoisted_3, [
          renderSlot(_ctx.$slots, "default", {}, void 0, true)
        ])
      ]);
    };
  }
};
const AccountBlockItem = /* @__PURE__ */ _export_sfc(_sfc_main$5, [["__scopeId", "data-v-6439bef1"]]);
const _hoisted_1$2 = { class: "account-profile-contacts" };
const _sfc_main$4 = /* @__PURE__ */ defineComponent({
  __name: "PageViewAccountProfileContacts",
  props: /* @__PURE__ */ mergeModels({
    loading: { type: Boolean }
  }, {
    "phone": {},
    "phoneModifiers": {},
    "email": {},
    "emailModifiers": {},
    "name": {},
    "nameModifiers": {}
  }),
  emits: ["update:phone", "update:email", "update:name"],
  setup(__props) {
    const phone = useModel(__props, "phone");
    const email = useModel(__props, "email");
    const name = useModel(__props, "name");
    const props = __props;
    return (_ctx, _cache) => {
      return openBlock(), createBlock(AccountBlockItem, { title: "Ваши данные" }, {
        default: withCtx(() => [
          createBaseVNode("div", _hoisted_1$2, [
            createVNode(__nuxt_component_0, {
              modelValue: phone.value,
              "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => phone.value = $event),
              placeholder: "Телефон",
              type: "phone",
              variant: "flat",
              disabled: "",
              size: "lg"
            }, null, 8, ["modelValue"]),
            createVNode(__nuxt_component_0, {
              modelValue: email.value,
              "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => email.value = $event),
              placeholder: "Электронная почта",
              variant: "flat",
              disabled: props.loading,
              size: "lg"
            }, null, 8, ["modelValue", "disabled"]),
            createVNode(__nuxt_component_0, {
              modelValue: name.value,
              "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => name.value = $event),
              placeholder: "Имя · Фамилия",
              variant: "flat",
              disabled: props.loading,
              size: "lg"
            }, null, 8, ["modelValue", "disabled"])
          ]),
          _cache[3] || (_cache[3] = createBaseVNode("p", { class: "account-profile-contacts__description body-badge-primary-sm" }, " Для заказов, отправки чеков и доставки товаров ", -1))
        ]),
        _: 1
      });
    };
  }
});
const PageViewAccountProfileContacts = /* @__PURE__ */ _export_sfc(_sfc_main$4, [["__scopeId", "data-v-fca7ecfb"]]);
const _sfc_main$3 = /* @__PURE__ */ defineComponent({
  __name: "PageViewAccountProfileFavoriteStore",
  props: /* @__PURE__ */ mergeModels({
    loading: { type: Boolean }
  }, {
    "modelValue": {},
    "modelModifiers": {}
  }),
  emits: ["update:modelValue"],
  setup(__props) {
    const favoriteStore = useModel(__props, "modelValue");
    const storeListStore = useStoreListStore();
    const storeList = computed(() => Object.values(storeListStore.storeList).map(([store]) => store));
    const props = __props;
    return (_ctx, _cache) => {
      return openBlock(), createBlock(AccountBlockItem, { title: "Любимый магазин" }, {
        default: withCtx(() => [
          createVNode(_sfc_main$6, {
            modelValue: favoriteStore.value,
            "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => favoriteStore.value = $event),
            options: unref(storeList),
            labelKey: "address",
            size: "l",
            variant: "flat",
            disabled: props.loading,
            closeOnChecked: ""
          }, null, 8, ["modelValue", "options", "disabled"])
        ]),
        _: 1
      });
    };
  }
});
const _hoisted_1$1 = { class: "account-profile-settings" };
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  __name: "PageViewAccountProfileSettings",
  props: /* @__PURE__ */ mergeModels({
    loading: { type: Boolean }
  }, {
    "promo": { type: Boolean },
    "promoModifiers": {},
    "order_status_notifications": { type: Boolean },
    "order_status_notificationsModifiers": {},
    "price_alerts": { type: Boolean },
    "price_alertsModifiers": {},
    "tech_service_reminders": { type: Boolean },
    "tech_service_remindersModifiers": {}
  }),
  emits: ["update:promo", "update:order_status_notifications", "update:price_alerts", "update:tech_service_reminders"],
  setup(__props) {
    const promo = useModel(__props, "promo");
    const order_status_notifications = useModel(__props, "order_status_notifications");
    const price_alerts = useModel(__props, "price_alerts");
    const tech_service_reminders = useModel(__props, "tech_service_reminders");
    const props = __props;
    return (_ctx, _cache) => {
      const _component_UiSwitch = UiSwitch;
      return openBlock(), createBlock(AccountBlockItem, { title: "Настройки уведомлений" }, {
        default: withCtx(() => [
          createBaseVNode("div", _hoisted_1$1, [
            createVNode(_component_UiSwitch, {
              modelValue: promo.value,
              "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => promo.value = $event),
              label: "Промо-уведомления",
              disabled: props.loading
            }, null, 8, ["modelValue", "disabled"]),
            createVNode(_component_UiSwitch, {
              modelValue: order_status_notifications.value,
              "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => order_status_notifications.value = $event),
              label: "Уведомления о статусе заказа",
              disabled: props.loading
            }, null, 8, ["modelValue", "disabled"]),
            createVNode(_component_UiSwitch, {
              modelValue: price_alerts.value,
              "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => price_alerts.value = $event),
              label: "Уведомления о ценах",
              disabled: props.loading
            }, null, 8, ["modelValue", "disabled"]),
            createVNode(_component_UiSwitch, {
              modelValue: tech_service_reminders.value,
              "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => tech_service_reminders.value = $event),
              label: "Уведомления о техническом обслуживании",
              disabled: props.loading
            }, null, 8, ["modelValue", "disabled"])
          ])
        ]),
        _: 1
      });
    };
  }
});
const PageViewAccountProfileSettings = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["__scopeId", "data-v-adc814ac"]]);
const USER_API = "/api/v1/users/";
const fetchUpdateUserInfo = async (id, body, params = {}, customOptions = {}) => {
  const { $api } = useNuxtApp();
  return $api.put(USER_API + id, body, { params, ...customOptions });
};
const fetchUserInfo = async (id, params = {}, customOptions = {}) => {
  const { $api } = useNuxtApp();
  return $api.get(USER_API + id, { params, ...customOptions });
};
const _hoisted_1 = {
  key: 0,
  class: "profile"
};
const _hoisted_2 = { class: "profile__personal-info-block" };
const _sfc_main$1 = {
  __name: "profile",
  setup(__props) {
    const PageViewProfileBonusesReviews = defineAsyncComponent(() => __vitePreload(() => import("./PageViewProfileBonusesReviews-DGk--4bG.js"), true ? __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12]) : void 0, import.meta.url));
    const ViewDeliveryAddresses = defineAsyncComponent(() => __vitePreload(() => import("./ViewDeliveryAddresses-BQTrt1-N.js"), true ? __vite__mapDeps([13,14,1,2,15,16,17,5,6,8,18]) : void 0, import.meta.url));
    const userStore = useUserStore();
    const errorAlertsStore = useErrorsAlertsStore();
    const user = computed(() => userStore.user);
    const { isGuest } = useAccountNavigation();
    const loading = ref(false);
    const userInfo = ref({
      promo: user.value.promo || false,
      order_status_notifications: user.value.order_status_notifications || false,
      price_alerts: user.value.price_alerts || false,
      tech_service_reminders: user.value.tech_service_reminders || false,
      name: user.value.name || null,
      favorite_store: user.value.favorite_store || null,
      email: user.value.email || null,
      address: user.value.address || null,
      phone: user.value.phone || null
    });
    const saveUserInfo = async () => {
      loading.value = true;
      try {
        await fetchUpdateUserInfo(user.value.id, userInfo.value);
        errorAlertsStore.addAlert({
          text: "Данные успешно сохранены",
          type: "success",
          imgType: "success"
        });
        const userInfoResponse = await fetchUserInfo(user.value.id);
        userStore.SET_USER(userInfoResponse);
      } catch (error) {
        console.error(error);
        errorAlertsStore.addAlert({
          text: "Ошибка при сохранении данных",
          type: "error",
          imgType: "error"
        });
      } finally {
        loading.value = false;
      }
    };
    useHead({
      title: "Личный кабинет | Данные и настройки"
    });
    return (_ctx, _cache) => {
      const _component_UiButton = UiButton;
      return !unref(isGuest) ? (openBlock(), createElementBlock("div", _hoisted_1, [
        createBaseVNode("div", _hoisted_2, [
          createVNode(AccountBlock, {
            class: "profile__personal-info",
            tag: "form"
          }, {
            default: withCtx(() => [
              createVNode(PageViewAccountProfileContacts, {
                phone: unref(userInfo).phone,
                "onUpdate:phone": _cache[0] || (_cache[0] = ($event) => unref(userInfo).phone = $event),
                email: unref(userInfo).email,
                "onUpdate:email": _cache[1] || (_cache[1] = ($event) => unref(userInfo).email = $event),
                name: unref(userInfo).name,
                "onUpdate:name": _cache[2] || (_cache[2] = ($event) => unref(userInfo).name = $event),
                loading: unref(loading)
              }, null, 8, ["phone", "email", "name", "loading"]),
              createVNode(_sfc_main$3, {
                modelValue: unref(userInfo).favorite_store,
                "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => unref(userInfo).favorite_store = $event),
                loading: unref(loading)
              }, null, 8, ["modelValue", "loading"]),
              createVNode(PageViewAccountProfileSettings, {
                promo: unref(userInfo).promo,
                "onUpdate:promo": _cache[4] || (_cache[4] = ($event) => unref(userInfo).promo = $event),
                order_status_notifications: unref(userInfo).order_status_notifications,
                "onUpdate:order_status_notifications": _cache[5] || (_cache[5] = ($event) => unref(userInfo).order_status_notifications = $event),
                price_alerts: unref(userInfo).price_alerts,
                "onUpdate:price_alerts": _cache[6] || (_cache[6] = ($event) => unref(userInfo).price_alerts = $event),
                tech_service_reminders: unref(userInfo).tech_service_reminders,
                "onUpdate:tech_service_reminders": _cache[7] || (_cache[7] = ($event) => unref(userInfo).tech_service_reminders = $event),
                loading: unref(loading)
              }, null, 8, ["promo", "order_status_notifications", "price_alerts", "tech_service_reminders", "loading"]),
              createVNode(_component_UiButton, {
                disabled: unref(loading),
                onOnClick: saveUserInfo
              }, {
                icon_before: withCtx(() => [
                  !unref(loading) ? (openBlock(), createBlock(IconBase, {
                    key: 0,
                    name: "receipt-check",
                    width: "20",
                    height: "20"
                  })) : (openBlock(), createBlock(IconBase, {
                    key: 1,
                    class: "profile__loader",
                    name: "spinner",
                    width: "20",
                    height: "20"
                  }))
                ]),
                default: withCtx(() => [
                  _cache[8] || (_cache[8] = createTextVNode(" Сохранить ", -1))
                ]),
                _: 1
              }, 8, ["disabled"])
            ]),
            _: 1
          }),
          createVNode(AccountBlock, { class: "profile__addresses" }, {
            default: withCtx(() => [
              createVNode(AccountBlockItem, { title: "Адрес доставки" }, {
                default: withCtx(() => [
                  createVNode(unref(ViewDeliveryAddresses))
                ]),
                _: 1
              })
            ]),
            _: 1
          })
        ]),
        createVNode(unref(PageViewProfileBonusesReviews))
      ])) : createCommentVNode("", true);
    };
  }
};
const Page = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["__scopeId", "data-v-ed799680"]]);
const _sfc_main = {
  __name: "profile",
  setup(__props) {
    return (_ctx, _cache) => {
      return openBlock(), createBlock(Page);
    };
  }
};
const profile = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: _sfc_main
}, Symbol.toStringTag, { value: "Module" }));
export {
  AccountBlockItem as A,
  profile as p
};
