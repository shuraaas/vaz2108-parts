const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./AsideComponent-B0VxsTBq.js","./entry-BT7JN4QJ.js","./entry.DbKq0CpN.css","./_virtual_public-Ca3iWl4_.js","./_virtual_public-BajaPB4Q.js","./_virtual_public-CggNmTrd.js","./AsideComponent.DvmMG6Ad.css","./SignInServiceForm-BB_0-tGR.js","./nuxt-link-CYdWmpzJ.js","./phone-BcW9SW-P.js","./ErrorAlert-CsopN2Hv.js","./ErrorAlert.OGHwsPDp.css","./UiTabs-CPZOiXXS.js","./UiTabs.Dif0Jhu-.css","./UiTextArea-BEs1LENg.js","./UiTextArea.DDCIJTgc.css","./PhoneInput-dsFrHLCu.js","./index-BF2idxkc.js","./PhoneInput.DOTMSPaM.css","./MainSelectCarModification-4-cGCA4s.js","./index-BnYK4g_T.js","./MainSelectCarModification.C0NmHZbA.css","./feedback-form-7KfsWoHE.js","./SignInServiceForm.BNzk8jwR.css","./FeedBackForm-CNzEz2jI.js","./RatingStarsSelector-DiBvhKZq.js","./RatingStarsSelector.BYLW0cMZ.css","./validators-D4P5UPnT.js","./FeedBackForm.B49LDd-4.css","./SparePartsForm-nuQGcLI4.js","./Overlay-DtcZ04UN.js","./_virtual_public-BDPnv6vO.js","./Overlay.DYHJygQk.css","./FindPartsComponent-BzpKEvFy.js","./FindPartsInput-BItm5y_Z.js","./ItemTemplateString-DcUD7aLE.js","./NewVueSuggestion-_QEX_faZ.js","./NewVueSuggestion.55ECDkdB.css","./FindPartsInput.PNes5lfQ.css","./FindPartsComponent.M_LQCwvi.css","./GetInfoAboutUserComponent-5fTromc-.js","./GetInfoAboutUserComponent.CVGkFtm4.css","./useLaximo-cLsK-5Zu.js","./SparePartsForm.COWcC22j.css","./CallbackForm-DlTJjIR_.js","./LinkWithDomain-DDmhNreD.js","./LinkWithDomain.DGwWsEjL.css","./CallbackForm.D7fZM_5N.css","./ProductReturnForm-D8DRpgTQ.js"])))=>i.map(i=>d[i]);
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "6fea73c7-5283-4d7d-9347-422edd60f18e", e._sentryDebugIdIdentifier = "sentry-dbid-6fea73c7-5283-4d7d-9347-422edd60f18e");
  } catch (e2) {
  }
})();
import { aZ as publicAssetsURL, a_ as _export_sfc, cs as useComponentsStore, b1 as openBlock, b2 as createElementBlock, b0 as unref, be as createBlock, bn as withCtx, b3 as createBaseVNode, bl as Fragment, bm as renderList, b9 as createVNode, bB as normalizeClass, bC as isRef, b4 as createCommentVNode, bR as resolveDynamicComponent, bW as withModifiers, bd as computed, bp as ref, bt as defineAsyncComponent, bu as __vitePreload } from "./entry-BT7JN4QJ.js";
import { U as UiRadio } from "./UiRadio-DDPflw39.js";
const _imports_0 = publicAssetsURL("/images/icons/done/done_blue.svg");
const _hoisted_1 = {
  style: { "height": "100%" },
  class: "d-flex flex-column align-items-center justify-content-between"
};
const _hoisted_2 = {
  key: 0,
  class: "d-flex flex-column",
  style: { "width": "100%", "min-height": "100%" }
};
const _hoisted_3 = { class: "mt10px themes" };
const _hoisted_4 = {
  key: 0,
  class: "body-buttons-secondary-reg spare-parts-notice"
};
const _sfc_main = {
  __name: "FeedBackAside",
  setup(__props) {
    const AsideComponent = defineAsyncComponent(() => __vitePreload(() => import("./AsideComponent-B0VxsTBq.js"), true ? __vite__mapDeps([0,1,2,3,4,5,6]) : void 0, import.meta.url));
    const SignInServiceForm = defineAsyncComponent(() => __vitePreload(() => import("./SignInServiceForm-BB_0-tGR.js"), true ? __vite__mapDeps([7,8,1,2,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23]) : void 0, import.meta.url));
    const FeedBackForm = defineAsyncComponent(() => __vitePreload(() => import("./FeedBackForm-CNzEz2jI.js"), true ? __vite__mapDeps([24,1,2,8,25,26,10,11,16,17,18,27,22,28]) : void 0, import.meta.url));
    const SparePartsForm = defineAsyncComponent(() => __vitePreload(() => import("./SparePartsForm-nuQGcLI4.js"), true ? __vite__mapDeps([29,8,1,2,30,31,32,33,34,35,36,37,38,39,10,11,40,41,19,20,21,16,17,18,27,42,22,43]) : void 0, import.meta.url));
    const CallbackForm = defineAsyncComponent(() => __vitePreload(() => import("./CallbackForm-DlTJjIR_.js"), true ? __vite__mapDeps([44,10,1,2,11,9,16,17,18,45,8,46,22,47]) : void 0, import.meta.url));
    const ProductReturnForm = defineAsyncComponent(() => __vitePreload(() => import("./ProductReturnForm-D8DRpgTQ.js"), true ? __vite__mapDeps([48,1,2]) : void 0, import.meta.url));
    const componentsStore = useComponentsStore();
    const themes = [
      {
        id: 1,
        name: "Заказать подбор запчастей",
        title: "Заявка на подбор запчастей"
      },
      {
        id: 2,
        name: "Записаться в автосервис",
        title: "Заявка в автосервис"
      },
      // {
      //   id: 3,
      //   name: 'Оставить пожелание или жалобу'
      // },
      {
        id: 4,
        name: "Вопрос или комментарий к заказу"
      },
      {
        id: 5,
        name: "Заказать обратный звонок",
        title: "Заказ обратного звонка"
      },
      {
        id: 6,
        name: "Заявление на возврат товара",
        title: "Оформление заявления"
      }
    ];
    const formSuccess = ref(false);
    const feedBackAside = computed(() => componentsStore.components.feedBackAside);
    const setVisibleComponent = (payload) => componentsStore.setVisibleComponent(payload);
    const setSelectedFormInAside = (payload) => componentsStore.SET_SELECTED_FORM_IN_ASIDE(payload);
    const selectedForm = computed({
      get: () => feedBackAside.value.selectedForm,
      set: (id) => {
        setSelectedFormInAside({
          selectedForm: id,
          actions: feedBackAside.value.actions
        });
      }
    });
    const currentForm = computed(() => {
      const forms = {
        2: SignInServiceForm,
        3: FeedBackForm,
        4: FeedBackForm,
        1: SparePartsForm,
        5: CallbackForm,
        6: ProductReturnForm
      };
      return forms[selectedForm.value];
    });
    const getTitle = computed(() => {
      return themes.find((item) => item.id === selectedForm.value)?.title || "Обращение в магазин";
    });
    const closeAside = () => {
      setVisibleComponent({
        componentName: "feedBackAside",
        status: false
      });
      formSuccess.value = false;
    };
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", null, [
        unref(feedBackAside)?.visible ? (openBlock(), createBlock(unref(AsideComponent), {
          key: 0,
          title: unref(getTitle),
          onCloseAside: _cache[2] || (_cache[2] = () => closeAside())
        }, {
          default: withCtx(() => [
            createBaseVNode("div", _hoisted_1, [
              !unref(formSuccess) ? (openBlock(), createElementBlock("div", _hoisted_2, [
                unref(feedBackAside).actions.length > 1 ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                  _cache[3] || (_cache[3] = createBaseVNode("div", { class: "body-badge-primary-lg mt40px" }, " Тема обращения ", -1)),
                  createBaseVNode("div", _hoisted_3, [
                    (openBlock(), createElementBlock(Fragment, null, renderList(themes, (theme) => {
                      return createBaseVNode("div", {
                        key: theme.id
                      }, [
                        unref(feedBackAside).actions.includes(theme.id) ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                          createVNode(UiRadio, {
                            modelValue: unref(selectedForm),
                            "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => isRef(selectedForm) ? selectedForm.value = $event : null),
                            id: theme.id,
                            label: theme.name,
                            name: "themes-radio",
                            class: normalizeClass({ "spare-parts": theme.id === 1 })
                          }, null, 8, ["modelValue", "id", "label", "class"]),
                          theme.id === 1 ? (openBlock(), createElementBlock("span", _hoisted_4, "Отвечаем на запрос в течение часа. Ежедневно с 9 до 22:00.")) : createCommentVNode("", true)
                        ], 64)) : createCommentVNode("", true)
                      ]);
                    }), 64))
                  ])
                ], 64)) : createCommentVNode("", true),
                (openBlock(), createBlock(resolveDynamicComponent(unref(currentForm)), {
                  class: "mt30px",
                  onFormSent: _cache[1] || (_cache[1] = ($event) => formSuccess.value = true)
                }, null, 32))
              ])) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                _cache[4] || (_cache[4] = createBaseVNode("div", null, null, -1)),
                _cache[5] || (_cache[5] = createBaseVNode("img", {
                  class: "done-icon",
                  src: _imports_0,
                  alt: "done"
                }, null, -1)),
                _cache[6] || (_cache[6] = createBaseVNode("div", { class: "text" }, null, -1)),
                createBaseVNode("button", {
                  class: "Price-White send-button blueberry pointer",
                  onClick: withModifiers(closeAside, ["prevent"])
                }, " Вернуться к сайту ")
              ], 64))
            ])
          ]),
          _: 1
        }, 8, ["title"])) : createCommentVNode("", true)
      ]);
    };
  }
};
const FeedBackAside = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-087a46e1"]]);
export {
  FeedBackAside as default
};
