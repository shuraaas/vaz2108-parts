!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "22139beb-3b47-4b6c-a224-dff99b7cd969", e._sentryDebugIdIdentifier = "sentry-dbid-22139beb-3b47-4b6c-a224-dff99b7cd969");
  } catch (e2) {
  }
})();
import { _ as __nuxt_component_2 } from "./nuxt-link-CYdWmpzJ.js";
import { b8 as useNuxtApp, bi as onMounted, b1 as openBlock, b2 as createElementBlock, b3 as createBaseVNode, bl as Fragment, bm as renderList, bM as withDirectives, bN as vShow, bB as normalizeClass, bb as toDisplayString, b4 as createCommentVNode, bo as createTextVNode, bW as withModifiers, bp as ref, ce as routes, bS as useGarageStore, d5 as useErrorsAlertsStore, bI as watch, b9 as createVNode, b0 as unref, bC as isRef, bn as withCtx, bE as UiButton, aY as useRuntimeConfig, bd as computed } from "./entry-BT7JN4QJ.js";
import { n as normalizePhone, s as simplifyPhone } from "./phone-BcW9SW-P.js";
import ErrorAlert from "./ErrorAlert-CsopN2Hv.js";
import { U as UiTabs } from "./UiTabs-CPZOiXXS.js";
import { _ as __nuxt_component_0 } from "./UiTextArea-BEs1LENg.js";
import { P as PhoneInput } from "./PhoneInput-dsFrHLCu.js";
import _sfc_main$2 from "./MainSelectCarModification-4-cGCA4s.js";
import { u as useFeedbackFormStore } from "./feedback-form-7KfsWoHE.js";
import "./index-BF2idxkc.js";
import "./index-BnYK4g_T.js";
const _hoisted_1$1 = {
  key: 0,
  class: "services-picker__item services-picker__item--spinner"
};
const _hoisted_2$1 = {
  xmlns: "http://www.w3.org/2000/svg",
  fill: "none",
  preserveAspectRatio: "none",
  style: { "height": "24px", "margin-top": "124px" },
  viewBox: "0 0 20 20"
};
const _hoisted_3$1 = ["onClick"];
const _hoisted_4$1 = { class: "services-picker__item-address" };
const _hoisted_5$1 = {
  key: 0,
  class: "services-picker__item-worktime"
};
const _hoisted_6$1 = { class: "services-picker__item-specializations" };
const _hoisted_7$1 = {
  key: 1,
  class: "services-picker__item-worktime"
};
const _hoisted_8$1 = {
  key: 2,
  class: "services-picker__item-worktime"
};
const _hoisted_9$1 = { class: "services-picker__item-worktime--grid" };
const _hoisted_10$1 = { style: { "grid-column": "span 2" } };
const _sfc_main$1 = {
  __name: "CarServicesPicker",
  props: {
    activeService: { type: Object, default: () => {
    } }
  },
  emits: ["changeActiveItem"],
  setup(__props, { emit: __emit }) {
    const { $api } = useNuxtApp();
    const props = __props;
    const emit = __emit;
    const services = ref([]);
    const scrollTimeOut = ref(null);
    const showLoader = ref(false);
    const servicesPickerTemplateRef = ref(null);
    const handleScroll = (e) => {
      if (!scrollTimeOut.value) {
        scrollTimeOut.value = setTimeout(() => {
          if (e.target.scrollTop === 0) {
            servicesPickerTemplateRef.value.classList.remove(
              "services-picker--border-top"
            );
            servicesPickerTemplateRef.value.classList.add(
              "services-picker--border-bottom"
            );
          }
          if (e.target.scrollTop > 0 && e.target.scrollTop < e.target.offsetHeight) {
            servicesPickerTemplateRef.value.classList.add(
              "services-picker--border-top"
            );
            servicesPickerTemplateRef.value.classList.add(
              "services-picker--border-bottom"
            );
          }
          if (e.target.scrollTop >= e.target.offsetHeight) {
            servicesPickerTemplateRef.value.classList.add(
              "services-picker--border-top"
            );
            servicesPickerTemplateRef.value.classList.remove(
              "services-picker--border-bottom"
            );
          }
          clearTimeout(scrollTimeOut.value);
          scrollTimeOut.value = null;
        }, 200);
      }
    };
    const getSpecializationsString = (arr) => {
      let str = "";
      arr.forEach(
        (el, i) => str += i !== arr.length - 1 ? el.name + " • " : el.name
      );
      return str;
    };
    const changeActiveItem = (item) => {
      if (props.activeService) {
        emit("changeActiveItem", null);
      } else {
        emit("changeActiveItem", item);
      }
    };
    const getWorkingDays = (schedule) => {
      let res = [];
      let days = [];
      schedule.forEach((el) => {
        days.push(`${el.start}-${el.end}`);
      });
      days = Array.from(new Set(days));
      switch (days.length) {
        case 1:
          res = [
            [
              "Пн—Вс",
              `с ${days[0].split("-")[0]} до ${days[0].split("-")[1]}`
            ]
          ];
          break;
        case 2:
          res = [
            [
              "Пн—Сб",
              `с ${days[0].split("-")[0]} до ${days[0].split("-")[1]}`
            ],
            [
              "Вс",
              `с ${days[1].split("-")[0]} до ${days[1].split("-")[1]}`
            ]
          ];
          break;
        case 3:
          res = [
            [
              "Пн—Пт",
              `с ${days[0].split("-")[0]} до ${days[0].split("-")[1]}`
            ],
            [
              "Сб",
              `с ${days[1].split("-")[0]} до ${days[1].split("-")[1]}`
            ],
            [
              "Вс",
              `с ${days[2].split("-")[0]} до ${days[2].split("-")[1]}`
            ]
          ];
          break;
      }
      return res;
    };
    onMounted(async () => {
      showLoader.value = true;
      services.value = await $api.get(routes.getAllDepartments() + "?type=service").then((res) => {
        return Object.values(res).reduce((acc, cur) => {
          acc.push(...cur);
          return acc;
        }, []);
      });
      showLoader.value = false;
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", null, [
        createBaseVNode("div", {
          ref_key: "servicesPickerTemplateRef",
          ref: servicesPickerTemplateRef,
          class: normalizeClass(["services-picker services-picker--border-bottom", { "services-picker--no-border": props.activeService || showLoader.value }]),
          onScroll: handleScroll
        }, [
          showLoader.value ? (openBlock(), createElementBlock("div", _hoisted_1$1, [
            (openBlock(), createElementBlock("svg", _hoisted_2$1, [..._cache[1] || (_cache[1] = [
              createBaseVNode("path", {
                fill: "#32377D",
                "fill-opacity": ".6",
                "fill-rule": "evenodd",
                d: "M10.95 1.73C10.85.69 10.15-.1 9.1 0A10.01 10.01 0 0 0 .2 11.9c1.54-7.06 8.2-8.07 9.25-8.16 1.04-.1 1.6-.99 1.5-2.02Zm4.72 10.88c.44-.95 2.9-7.23-2.44-12.1a10.02 10.02 0 0 1 5.84 13.69c-.44.94-1.47 1.17-2.4.74-.95-.44-1.44-1.38-1-2.33Zm-13.28.68c.84-.6 1.9-.56 2.5.3.6.85 4.8 6.13 11.69 3.94a9.99 9.99 0 0 1-14.75-1.78c-.6-.86-.29-1.87.56-2.46Z",
                "clip-rule": "evenodd"
              }, null, -1)
            ])]))
          ])) : !showLoader.value && services.value.length > 0 ? (openBlock(true), createElementBlock(Fragment, { key: 1 }, renderList(services.value, (item) => {
            return withDirectives((openBlock(), createElementBlock("div", {
              key: item.id,
              class: normalizeClass(["services-picker__item", {
                "services-picker__item--active": props.activeService ? item.id === props.activeService.id : false
              }]),
              onClick: ($event) => changeActiveItem(item)
            }, [
              createBaseVNode("div", _hoisted_4$1, [
                createBaseVNode("span", null, toDisplayString(item.city.name_ru) + ",", 1),
                createBaseVNode("span", null, toDisplayString(item.address), 1)
              ]),
              props.activeService && item.store && !item.today_is_open ? (openBlock(), createElementBlock("div", _hoisted_5$1, [..._cache[2] || (_cache[2] = [
                createBaseVNode("div", { class: "services-picker__item-worktime--grid" }, [
                  createBaseVNode("span", { style: { "grid-column": "span 2" } }, "Есть магазин")
                ], -1)
              ])])) : createCommentVNode("", true),
              createBaseVNode("div", _hoisted_6$1, [
                createBaseVNode("div", null, toDisplayString(getSpecializationsString(item.specializations.slice(0, 3))), 1)
              ]),
              !props.activeService ? (openBlock(), createElementBlock("div", _hoisted_7$1, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(getWorkingDays(item.schedule), (time, i) => {
                  return openBlock(), createElementBlock("div", {
                    key: i,
                    class: "services-picker__item-worktime--grid"
                  }, [
                    createBaseVNode("span", null, toDisplayString(time[0]), 1),
                    _cache[3] || (_cache[3] = createTextVNode()),
                    createBaseVNode("span", null, toDisplayString(time[1]), 1)
                  ]);
                }), 128))
              ])) : createCommentVNode("", true),
              props.activeService && item.today_is_open ? (openBlock(), createElementBlock("div", _hoisted_8$1, [
                createBaseVNode("div", _hoisted_9$1, [
                  createBaseVNode("span", _hoisted_10$1, toDisplayString(item.today_is_open.status && `Открыто до ${item.today_is_open.time_end}`), 1)
                ])
              ])) : createCommentVNode("", true),
              _cache[4] || (_cache[4] = createBaseVNode("div", { class: "services-picker__item--has-store" }, " Есть магазин ", -1)),
              _cache[5] || (_cache[5] = createBaseVNode("div", { class: "services-picker__item--change" }, [
                createBaseVNode("svg", {
                  xmlns: "http://www.w3.org/2000/svg",
                  width: "18",
                  height: "18",
                  fill: "none"
                }, [
                  createBaseVNode("path", {
                    fill: "#fff",
                    "fill-rule": "evenodd",
                    d: "M.67 9.11a8.33 8.33 0 1 1 16.66-.22A8.33 8.33 0 0 1 .67 9.1Zm6.22 4.5c.2.24.5.39.83.39h.05c.34-.01.66-.19.84-.47l5.23-8a.97.97 0 0 0-.33-1.38 1.08 1.08 0 0 0-1.44.32l-4.43 6.78-1.76-2.22c-.35-.44-1-.52-1.47-.2a.96.96 0 0 0-.2 1.4l2.68 3.38Z",
                    "clip-rule": "evenodd"
                  })
                ])
              ], -1))
            ], 10, _hoisted_3$1)), [
              [vShow, props.activeService ? item.id === props.activeService.id : true]
            ]);
          }), 128)) : createCommentVNode("", true)
        ], 34),
        props.activeService ? (openBlock(), createElementBlock("button", {
          key: 0,
          class: "services-picker__change-btn",
          onClick: _cache[0] || (_cache[0] = withModifiers(($event) => changeActiveItem(null), ["prevent"]))
        }, " Изменить адрес автосервиса ")) : createCommentVNode("", true)
      ]);
    };
  }
};
const _hoisted_1 = { class: "sif" };
const _hoisted_2 = { class: "sif-content" };
const _hoisted_3 = { class: "validation-error" };
const _hoisted_4 = { class: "sif-content" };
const _hoisted_5 = { class: "sif-content" };
const _hoisted_6 = { class: "sif-content" };
const _hoisted_7 = { class: "validation-error" };
const _hoisted_8 = { class: "sif-content" };
const _hoisted_9 = {
  key: 0,
  href: "tel:88005000150",
  class: "sif--error"
};
const _hoisted_10 = { class: "body-buttons-secondary-reg text-center mt10px" };
const _sfc_main = {
  __name: "CarServicesSignInServiceForm",
  emits: ["formSent"],
  setup(__props, { emit: __emit }) {
    const { $api } = useNuxtApp();
    const emit = __emit;
    const error1TemplateRef = ref(null);
    const selectCarModificationTemplateRef = ref(null);
    const contactInputContent = ref(null);
    const comment = ref("");
    const activeService = ref(null);
    const serviceType = ref("плановое_то");
    const errors = ref([]);
    const errorsCount = ref(0);
    const phoneError = ref(false);
    const commentError = ref(false);
    const errorText = ref("");
    const disableBtn = ref(false);
    const serviceTypeOptions = ref([
      { value: "плановое_то", label: "Плановое ТО" },
      { value: "шиномонтаж", label: "Шиномонтаж" },
      { value: "ремонт", label: "Ремонт" }
    ]);
    const garageStore = useGarageStore();
    const feedbackFormStore = useFeedbackFormStore();
    const errorAlertsStore = useErrorsAlertsStore();
    const addAlert = (payload) => errorAlertsStore.addAlert(payload);
    const form = computed(() => feedbackFormStore.form);
    const selectedCar = computed(() => garageStore.selectedCar);
    watch(() => contactInputContent, () => {
      clearErrors();
    });
    watch(() => selectedCar, () => {
      clearErrors();
    });
    watch(() => errors, (newValue) => {
      if (newValue.length > 0) {
        setTimeout(() => {
          phoneError.value = false;
        }, 500);
      }
    });
    const setFormValue = (v) => feedbackFormStore.SET_FORM_VALUE(v);
    const clearErrors = () => {
      errors.value = [];
    };
    const onChangeActiveService = (item) => {
      activeService.value = item;
    };
    const onChange = (type, value) => {
      setFormValue({ type, value });
    };
    const checkPhone = (phone) => {
      const rePhone = /^(\s*)?(\+)?([- _():=+]?\d[- _():=+]?){11,15}(\s*)?$/;
      return rePhone.test(phone);
    };
    const sendEmail = async () => {
      disableBtn.value = true;
      clearErrors();
      if (!contactInputContent.value) {
        errors.value.push({
          id: 1,
          text: "Мы не сможем с вами связаться без номера телефона"
        });
        phoneError.value = true;
        await addAlert({
          type: 0,
          text: "Введите номер телефона"
        });
      } else if (!checkPhone(contactInputContent.value)) {
        errors.value.push({
          id: 1,
          text: "Введите корректный номер телефона"
        });
        phoneError.value = true;
        await addAlert({
          type: 0,
          text: "Введите корректный номер телефона"
        });
      }
      if (!comment.value) {
        errors.value.push({
          id: 2,
          text: "Поле комментарий обязательно для заполнения"
        });
        commentError.value = true;
        await addAlert({
          type: 0,
          text: "Поле комментарий обязательно для заполнения"
        });
      }
      if (errors.value.length) {
        if (errors.value.filter((el) => el.id === 1).length > 0) {
          error1TemplateRef.value.scrollIntoView({ block: "center", behavior: "smooth" });
          errorsCount.value++;
          disableBtn.value = false;
          return;
        }
        errorsCount.value++;
        disableBtn.value = false;
        return;
      }
      const fields = {
        name: "Запись в автосервис",
        comment: useRuntimeConfig().public.isDev ? "ТЕСТОВАЯ ЗАЯВКА!!! " + comment.value : comment.value,
        service_type: serviceType.value,
        active_service: activeService.value?.id || "",
        phone: contactInputContent.value
      };
      if (selectedCar.value?.vin) {
        fields.vin = selectedCar.value.vin;
      }
      if (selectedCar.value?.modification?.id) {
        fields.planet_modification_id = selectedCar.value.modification.id;
      }
      if (selectCarModificationTemplateRef.value) {
        if (selectedCar.value?.laximo && selectedCar.value?.laximo.laximoData.vehicleId) {
          const carFromLaximo = selectedCar.value.laximo;
          fields.car_fullname = carFromLaximo.mark.value + " " + carFromLaximo.model.value;
        } else if (selectedCar.value.automodel?.acat_id) {
          fields.car_fullname = selectedCar.value.automodel.acat_id + " " + selectedCar.value.automodel.value;
        } else {
          fields.car_fullname = selectedCar.value.mark.value;
        }
      }
      try {
        const res = await $api.post(routes.carServiceRequest(), fields);
        if (res) {
          emit("formSent");
        } else {
          errorText.value = "Произошла ошибка. Вы можете записаться в автосервис по номеру телефона: 8 (800) 5000-150";
          console.error(res.message);
        }
      } catch (error) {
        errorText.value = "Произошла ошибка. Вы можете записаться в автосервис по номеру телефона: 8 (800) 5000-150";
        console.error(error);
      } finally {
        disableBtn.value = false;
      }
    };
    onMounted(() => {
      if (form.value.activeService) {
        activeService.value = form.value.activeService;
      }
      if (form.value.phone) {
        contactInputContent.value = normalizePhone(simplifyPhone(form.value.phone));
      }
      if (form.value.comment) {
        comment.value = "" + form.value.comment;
      }
    });
    return (_ctx, _cache) => {
      const _component_NuxtLink = __nuxt_component_2;
      return openBlock(), createElementBlock("div", _hoisted_1, [
        _cache[8] || (_cache[8] = createBaseVNode("div", { class: "sif-title" }, " Адрес автосервиса ", -1)),
        createBaseVNode("div", _hoisted_2, [
          createVNode(unref(_sfc_main$1), {
            style: { "height": "268px" },
            activeService: unref(activeService),
            onChangeActiveItem: onChangeActiveService
          }, null, 8, ["activeService"])
        ]),
        _cache[9] || (_cache[9] = createBaseVNode("div", { class: "sif-title" }, " Контакты ", -1)),
        createBaseVNode("div", {
          ref_key: "error1TemplateRef",
          ref: error1TemplateRef,
          class: "sif-content"
        }, [
          createVNode(PhoneInput, {
            class: normalizeClass(["sif--phone", {
              "is-invalid": unref(phoneError)
            }]),
            onChangeContent: _cache[0] || (_cache[0] = ($event) => (contactInputContent.value = $event, onChange("phone", $event))),
            onEnterEmitter: sendEmail
          }, null, 8, ["class"]),
          _cache[4] || (_cache[4] = createBaseVNode("p", { class: "sif--phone-p" }, " Перезвоним и согласуем точное время визита ", -1))
        ], 512),
        withDirectives(createBaseVNode("div", _hoisted_3, [
          createVNode(unref(ErrorAlert), {
            errors: unref(errors),
            currentErrorIndex: 1
          }, null, 8, ["errors"])
        ], 512), [
          [vShow, unref(errors).length && unref(errorsCount) > 4]
        ]),
        createBaseVNode("div", _hoisted_4, [
          createVNode(unref(_sfc_main$2), {
            ref_key: "selectCarModificationTemplateRef",
            ref: selectCarModificationTemplateRef,
            mainStyleType: "car-services",
            typeFromPage: "CarServicesSelectCarModification",
            options: ["vertical", "hideTitle"]
          }, null, 512)
        ]),
        _cache[10] || (_cache[10] = createBaseVNode("div", { class: "sif-title" }, " Вид обслуживания ", -1)),
        createBaseVNode("div", _hoisted_5, [
          createVNode(UiTabs, {
            view: unref(serviceType),
            "onUpdate:view": _cache[1] || (_cache[1] = ($event) => isRef(serviceType) ? serviceType.value = $event : null),
            views: unref(serviceTypeOptions)
          }, null, 8, ["view", "views"])
        ]),
        _cache[11] || (_cache[11] = createBaseVNode("div", { class: "sif-title" }, " Комментарий или неисправность ", -1)),
        createBaseVNode("div", _hoisted_6, [
          createVNode(__nuxt_component_0, {
            modelValue: unref(comment),
            "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => isRef(comment) ? comment.value = $event : null),
            class: normalizeClass(["sif--textarea", {
              "is-invalid": unref(commentError)
            }]),
            placeholder: "Например, посторонний шум при движении\nили хочу заменить масло, фильтры",
            onInput: _cache[3] || (_cache[3] = ($event) => onChange("comment", $event))
          }, null, 8, ["modelValue", "class"])
        ]),
        withDirectives(createBaseVNode("div", _hoisted_7, [
          createVNode(unref(ErrorAlert), {
            errors: unref(errors),
            currentErrorIndex: 2
          }, null, 8, ["errors"])
        ], 512), [
          [vShow, unref(errors).length && unref(errorsCount) > 4]
        ]),
        createBaseVNode("div", _hoisted_8, [
          unref(errorText) ? (openBlock(), createElementBlock("a", _hoisted_9, toDisplayString(unref(errorText)), 1)) : createCommentVNode("", true),
          createVNode(UiButton, {
            class: "container mt30px sif-send-button",
            isFullSize: "",
            disabled: unref(disableBtn),
            onOnClick: sendEmail
          }, {
            default: withCtx(() => [..._cache[5] || (_cache[5] = [
              createTextVNode(" Отправить ", -1)
            ])]),
            _: 1
          }, 8, ["disabled"])
        ]),
        createBaseVNode("p", _hoisted_10, [
          _cache[7] || (_cache[7] = createTextVNode(" Я соглашаюсь с ", -1)),
          createVNode(_component_NuxtLink, {
            to: "/legal/oferta",
            class: "agree-link body-badge-primary-lg"
          }, {
            default: withCtx(() => [..._cache[6] || (_cache[6] = [
              createTextVNode(" правилами и политикой обработки персональных данных ", -1)
            ])]),
            _: 1
          })
        ])
      ]);
    };
  }
};
export {
  _sfc_main as default
};
