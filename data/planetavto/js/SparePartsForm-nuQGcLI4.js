!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "a6a001ee-40ce-48be-be7d-172934d6e158", e._sentryDebugIdIdentifier = "sentry-dbid-a6a001ee-40ce-48be-be7d-172934d6e158");
  } catch (e2) {
  }
})();
import { _ as __nuxt_component_2 } from "./nuxt-link-CYdWmpzJ.js";
import { a_ as _export_sfc, b8 as useNuxtApp, cK as useUserStore, bS as useGarageStore, bp as ref, bI as watch, bi as onMounted, bV as onBeforeUnmount, b1 as openBlock, b2 as createElementBlock, b0 as unref, be as createBlock, b4 as createCommentVNode, b3 as createBaseVNode, b9 as createVNode, bM as withDirectives, cy as vModelText, bo as createTextVNode, bn as withCtx, bW as withModifiers, bB as normalizeClass, bd as computed, d5 as useErrorsAlertsStore, ce as routes, d9 as alertsTexts, bK as useEventBus } from "./entry-BT7JN4QJ.js";
import Overlay from "./Overlay-DtcZ04UN.js";
import FindPartsComponent from "./FindPartsComponent-BzpKEvFy.js";
import ErrorAlert from "./ErrorAlert-CsopN2Hv.js";
import GetInfoAboutUserComponent from "./GetInfoAboutUserComponent-5fTromc-.js";
import _sfc_main$1 from "./MainSelectCarModification-4-cGCA4s.js";
import { P as PhoneInput } from "./PhoneInput-dsFrHLCu.js";
import { c as checkPhone, a as checkEmail } from "./validators-D4P5UPnT.js";
import { u as useLaximo } from "./useLaximo-cLsK-5Zu.js";
import { u as useFeedbackFormStore } from "./feedback-form-7KfsWoHE.js";
import "./_virtual_public-BDPnv6vO.js";
import "./FindPartsInput-BItm5y_Z.js";
import "./ItemTemplateString-DcUD7aLE.js";
import "./NewVueSuggestion-_QEX_faZ.js";
import "./index-BnYK4g_T.js";
import "./index-BF2idxkc.js";
const _hoisted_1 = { class: "products-list mt40px" };
const _hoisted_2 = {
  key: 0,
  class: "mt5px"
};
const _hoisted_3 = { class: "contacts mt40px" };
const _hoisted_4 = {
  key: 0,
  class: "mt5px"
};
const _hoisted_5 = {
  key: 1,
  class: "body-buttons-secondary-reg contacts_phone-description"
};
const _hoisted_6 = { class: "send-request mt60px" };
const _hoisted_7 = ["disabled"];
const _hoisted_8 = { class: "body-buttons-secondary-reg text-center mt10px" };
const _sfc_main = {
  __name: "AutoPartsSparePartsForm",
  emits: ["formSent"],
  setup(__props, { emit: __emit }) {
    const { $api } = useNuxtApp();
    const emit = __emit;
    const bus = useEventBus("createPodbor");
    const userStore = useUserStore();
    const feedbackFormStore = useFeedbackFormStore();
    const garageStore = useGarageStore();
    const selectedCar = computed(() => garageStore.selectedCar);
    const carRef = ref(null);
    const errors = ref([]);
    const disableBtn = ref(false);
    const sent = ref(false);
    const isSending = ref(false);
    const user = computed(() => userStore.user);
    const vin = computed(() => selectedCar.value?.vin);
    const selectionPartsFromData = computed(() => feedbackFormStore.selectionPartsFromData);
    const saveFormData = (payload) => feedbackFormStore.SET_SELECTION_PARTS_FORM_DATA(payload);
    const form = ref({
      car: null,
      parts: [],
      phone: "",
      name: user.value.name || "",
      comment: "",
      vin: "",
      reg_number: "",
      email: user.value.email || ""
    });
    const carInForm = computed(() => {
      if (!form.value.car) {
        return null;
      }
      const carObj = getCarParts();
      return carObj?.carModification || null;
    });
    watch(() => form.value.phone, () => {
      clearErrors(0);
    });
    watch(() => form.value.email, () => {
      clearErrors(4);
    });
    watch(selectedCar, (newValue) => {
      if (!newValue) {
        form.value.car = null;
        form.value.vin = "";
        form.value.reg_number = "";
      } else {
        onCarSelected(newValue);
      }
    });
    onMounted(() => {
      if (user.value.id) {
        const { phone, email, name } = user.value;
        if (phone) {
          form.value.phone = user.value.phone;
        }
        if (name) {
          form.value.name = user.value.name;
        }
        if (email) {
          form.value.email = user.value.email;
        }
      }
      if (vin.value) {
        form.value.vin = vin.value;
      }
      if (selectedCar.value) {
        onCarSelected(selectedCar.value);
      }
      const savedFormData = Object.entries(selectionPartsFromData.value);
      if (savedFormData.length) {
        savedFormData.forEach(([key, value]) => {
          return form.value[key] = value;
        });
      }
    });
    onBeforeUnmount(() => {
      if (sent.value) {
        saveFormData(null);
      } else {
        const savedData = { ...form.value };
        delete savedData.vin;
        saveFormData(savedData);
      }
    });
    const { currentVin } = useLaximo();
    watch(currentVin, (value) => {
      if (!form.value.vin && value) {
        form.value.vin = value;
        if (!form.value.comment?.includes("VIN:")) {
          form.value.comment = `VIN: ${value}`;
        }
      }
    });
    const send = async () => {
      isSending.value = true;
      try {
        clearErrors(2, 3, 0, 1);
        if (!checkPhone(form.value.phone)) {
          errors.value.push({
            id: 0,
            text: "Введите корректный номер телефона"
          });
        }
        if (form.value.email.length && !checkEmail(form.value.email)) {
          errors.value.push({
            id: 4,
            text: "Введите корректный email"
          });
        }
        if (form.value.parts.filter((el) => !!el.value).length === 0) {
          errors.value.push({
            id: 2,
            text: "Добавьте товары"
          });
        }
        const effectiveVin = form.value.vin || currentVin.value || "";
        if (!form.value.vin && effectiveVin) {
          form.value.comment = `VIN: ${effectiveVin}`;
          form.value.vin = effectiveVin;
        }
        const checkForCarByVin = selectedCar.value?.mark?.catalog_type !== "acat_by_auto" && !form.value.vin;
        const checkForCarByAcat = selectedCar.value?.mark?.catalog_type === "acat_by_auto" && !carInForm.value;
        const checkForCarByLaximo = selectedCar.value?.mark?.catalog_type === "laximo" && !selectedCar.value.automodel && !selectedCar.value.modification;
        const checkSelectedCar = (checkForCarByVin || checkForCarByAcat) && !checkForCarByLaximo;
        if (checkSelectedCar) {
          carRef.value?.classList.add("is-invalid");
          errors.value.push({
            id: 1,
            text: "Выберите автомобиль из гаража или заполните вручную"
          });
          setTimeout(() => {
            carRef.value?.classList.remove("is-invalid");
          }, 1e3);
          if (selectedCar.value && selectedCar.value.mark && selectedCar.value.mark?.catalog_type !== "acat_by_auto" && !form.value.vin) {
            if (!selectedCar.value.mark) {
              await useErrorsAlertsStore().addAlert({
                type: 2,
                text: "Ошибка в выбранном авто"
              });
              garageStore.removeCar(selectedCar.value.id);
              garageStore.selectedCar = null;
              isSending.value = false;
              return;
            }
            garageStore.selectedCar = null;
          }
        }
        let concat_comment = "";
        if (selectedCar.value && !form.value.vin) {
          concat_comment = `${form.value.comment} Выбранный автомобиль: ${selectedCar.value.laximo?.mark?.value ?? ""} ${selectedCar.value?.laximo?.model?.value ?? ""}`;
        }
        const email_to = "podbor@planetavto.ru";
        const fields = {
          name: "Заявка на подбор",
          user: form.value.phone,
          email: email_to,
          form_type: "spare_parts_order",
          additional_fields: {
            user_name: form.value.name,
            user_email: form.value.email,
            comment: checkSelectedCar ? concat_comment : form.value.comment,
            products: form.value.parts.filter((el) => !!el.value).map((el) => el.value),
            vin: form.value.vin,
            reg_number: form.value.reg_number,
            car: carInForm.value
          }
        };
        if (errors.value.length) {
          isSending.value = false;
          await useErrorsAlertsStore().addAlert({
            type: 1,
            text: errors.value[0].text
          });
          return;
        }
        if (errors.value.length === 0) {
          disableBtn.value = true;
          const res = await $api.post(
            routes.applicationsSelection(),
            fields,
            { errorSuppression: { text: alertsTexts.ALERT } }
          );
          if (res && !res.error) {
            sent.value = true;
            isSending.value = false;
            emit("formSent");
            bus.emit();
          }
          form.value = {
            car: null,
            parts: [],
            phone: "",
            name: user.value.name || "",
            comment: "",
            vin: "",
            reg_number: "",
            email: user.value.email || ""
          };
        }
      } catch (error) {
        isSending.value = false;
        console.error(error);
      }
    };
    const getInfoAboutUser = ({ email, name }) => {
      form.value.name = name;
      form.value.email = email;
    };
    const clearErrors = (...ids) => {
      errors.value = errors.value.filter((error) => !ids.includes(error.id));
    };
    const onCarSelected = (car) => {
      form.value.car = car;
      form.value.vin = car.vin;
      form.value.reg_number = car.reg_number;
    };
    const updatePartsList = (list) => {
      clearErrors(2);
      form.value.parts = list;
    };
    const getCarParts = () => {
      return {
        carModification: selectedCar.value?.modification?.id
      };
    };
    return (_ctx, _cache) => {
      const _component_NuxtLink = __nuxt_component_2;
      return openBlock(), createElementBlock("form", {
        class: normalizeClass(["spare-parts-form d-flex flex-column justify-content-between", [{ "spare-parts-form--disabled": unref(sent) }]]),
        onSubmit: withModifiers(send, ["prevent"])
      }, [
        unref(isSending) ? (openBlock(), createBlock(Overlay, {
          key: 0,
          margin: "15%"
        })) : createCommentVNode("", true),
        createBaseVNode("div", null, [
          createBaseVNode("div", {
            ref_key: "carRef",
            ref: carRef
          }, [
            createVNode(unref(_sfc_main$1), {
              class: "spare-parts-form",
              typeFromPage: "CatalogSelectCarModification"
            })
          ], 512),
          createBaseVNode("div", _hoisted_1, [
            _cache[2] || (_cache[2] = createBaseVNode("div", { class: "h3 mb10px" }, " Список товаров ", -1)),
            createVNode(unref(FindPartsComponent), {
              class: "mt5px",
              initValue: unref(form).parts,
              onUpdateList: updatePartsList
            }, null, 8, ["initValue"]),
            unref(errors).length > 0 ? (openBlock(), createElementBlock("div", _hoisted_2, [
              createVNode(unref(ErrorAlert), {
                errors: unref(errors),
                currentErrorIndex: 2
              }, null, 8, ["errors"])
            ])) : createCommentVNode("", true)
          ]),
          createBaseVNode("div", _hoisted_3, [
            _cache[3] || (_cache[3] = createBaseVNode("div", { class: "h3 mb10px" }, " Контакты ", -1)),
            createVNode(PhoneInput, {
              class: "container",
              onChangeContent: _cache[0] || (_cache[0] = ($event) => unref(form).phone = $event)
            }),
            unref(errors).length > 0 ? (openBlock(), createElementBlock("div", _hoisted_4, [
              createVNode(unref(ErrorAlert), {
                errors: unref(errors),
                currentErrorIndex: 0
              }, null, 8, ["errors"])
            ])) : (openBlock(), createElementBlock("div", _hoisted_5, " Нужен для согласования списка товаров и оформления заказа ")),
            createVNode(unref(GetInfoAboutUserComponent), {
              class: "mt10px",
              initialName: unref(form).name,
              initialEmail: unref(form).email,
              onGetInfo: getInfoAboutUser
            }, null, 8, ["initialName", "initialEmail"]),
            createVNode(unref(ErrorAlert), {
              errors: unref(errors),
              currentErrorIndex: 4
            }, null, 8, ["errors"]),
            withDirectives(createBaseVNode("textarea", {
              "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => unref(form).comment = $event),
              id: "comment",
              name: "comment",
              placeholder: "Комментарий",
              class: "mt20px body-badge-primary-md w-100 main-input",
              style: { "resize": "vertical" },
              cols: "30",
              rows: "3"
            }, null, 512), [
              [vModelText, unref(form).comment]
            ])
          ])
        ]),
        createBaseVNode("div", _hoisted_6, [
          createBaseVNode("button", {
            class: "H3-White blueberry",
            type: "submit",
            disabled: unref(disableBtn)
          }, " Отправить заявку ", 8, _hoisted_7),
          createBaseVNode("p", _hoisted_8, [
            _cache[5] || (_cache[5] = createTextVNode(" Я соглашаюсь с ", -1)),
            createVNode(_component_NuxtLink, {
              to: "/legal/oferta",
              class: "agree-link body-badge-primary-lg"
            }, {
              default: withCtx(() => [..._cache[4] || (_cache[4] = [
                createTextVNode(" правилами и политикой обработки персональных данных ", -1)
              ])]),
              _: 1
            })
          ])
        ])
      ], 34);
    };
  }
};
const SparePartsForm = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-a5e9e0f6"]]);
export {
  SparePartsForm as default
};
