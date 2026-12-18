!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "9e7a778e-1847-4fcb-8e83-dc3a1d861cab", e._sentryDebugIdIdentifier = "sentry-dbid-9e7a778e-1847-4fcb-8e83-dc3a1d861cab");
  } catch (e2) {
  }
})();
import { _ as _imports_0 } from "./_virtual_public-Dyqki3lm.js";
import DropDownText from "./DropDownText-gXc1MiUw.js";
import { c as currency } from "./text-CsB_KjQS.js";
import { u as useInstallmentsStore } from "./installments-DKl8k_id.js";
import { a_ as _export_sfc, b8 as useNuxtApp, b1 as openBlock, b2 as createElementBlock, bb as toDisplayString, b0 as unref, b3 as createBaseVNode, bl as Fragment, bm as renderList, bB as normalizeClass, b4 as createCommentVNode, bc as createStaticVNode, b9 as createVNode, bn as withCtx, bd as computed } from "./entry-BT7JN4QJ.js";
const _hoisted_1 = { class: "information-block" };
const _hoisted_2 = {
  key: 0,
  class: "information-block__title h2"
};
const _hoisted_3 = {
  key: 1,
  class: "information-block__title h2"
};
const _hoisted_4 = { class: "information-block__payment-scheme payment-scheme" };
const _hoisted_5 = { class: "payment-scheme__item-date" };
const _hoisted_6 = {
  key: 0,
  class: "payment-scheme__item-value"
};
const _hoisted_7 = {
  key: 1,
  class: "payment-scheme__item-value"
};
const _hoisted_8 = { class: "information-block__short-instruction short-instruction" };
const _hoisted_9 = { class: "short-instruction__list" };
const _hoisted_10 = ["src"];
const _hoisted_11 = { class: "short-instruction__list-item-text" };
const _hoisted_12 = { class: "information-block__description" };
const _sfc_main = {
  __name: "GlobalV2InstallmentsHalvaInformationBlock",
  props: {
    mockData: {
      type: Boolean,
      default: false
    }
  },
  setup(__props) {
    const { $dayjs } = useNuxtApp();
    const props = __props;
    const schemeItems = [
      {
        id: 1,
        value: "25%",
        date: "Сейчас"
      },
      {
        id: 2,
        value: "25%",
        date: $dayjs().add(2, "weeks").format("D MMMM")
      },
      {
        id: 3,
        value: "25%",
        date: $dayjs().add(4, "weeks").format("D MMMM")
      },
      {
        id: 4,
        value: "25%",
        date: $dayjs().add(6, "weeks").format("D MMMM")
      }
    ];
    const instructions = [
      {
        id: 1,
        icon: "add-to-cart-halva",
        text: "Добавляйте товары в корзину"
      },
      {
        id: 2,
        icon: "plait-logo-small",
        text: "Выбирайте способ оплаты частями"
      },
      {
        id: 3,
        icon: "percent-icon-halva",
        text: "Оплачивайте сегодня только 25% картой любого банка"
      },
      {
        id: 4,
        icon: "get-product-halva",
        text: "Получайте товар выбранным способом"
      },
      {
        id: 5,
        icon: "pay-logo-halva",
        text: "Оставшиеся 75% будут списываться с вашей карты по 25% каждые 2 недели"
      }
    ];
    const volume = computed(() => useInstallmentsStore().volume);
    const paymentVolume = (id) => {
      if (props.mockData) {
        return "25%";
      }
      if (volume.value == null) {
        return null;
      }
      if (id === 1) {
        return Math.floor(volume.value / 4) + volume.value % 4;
      }
      return Math.floor(volume.value / 4);
    };
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        !props.mockData ? (openBlock(), createElementBlock("h1", _hoisted_2, " Платите " + toDisplayString(unref(currency)(paymentVolume(1))) + " сегодня остальное потом ", 1)) : (openBlock(), createElementBlock("h1", _hoisted_3, " Платите " + toDisplayString(paymentVolume(1)) + " сегодня остальное потом ", 1)),
        _cache[2] || (_cache[2] = createBaseVNode("img", {
          class: "information-block__logo",
          src: _imports_0,
          alt: "plait-logo"
        }, null, -1)),
        _cache[3] || (_cache[3] = createBaseVNode("p", { class: "information-block__pre-title" }, " Для клиентов всех банков ", -1)),
        createBaseVNode("div", _hoisted_4, [
          (openBlock(), createElementBlock(Fragment, null, renderList(schemeItems, (item) => {
            return createBaseVNode("div", {
              key: item.id,
              class: "payment-scheme__item"
            }, [
              createBaseVNode("p", _hoisted_5, toDisplayString(item.date), 1),
              !props.mockData ? (openBlock(), createElementBlock("p", _hoisted_6, toDisplayString(unref(currency)(paymentVolume(item.id))), 1)) : (openBlock(), createElementBlock("p", _hoisted_7, toDisplayString(paymentVolume(item.id)), 1))
            ]);
          }), 64))
        ]),
        createBaseVNode("div", _hoisted_8, [
          createBaseVNode("ul", _hoisted_9, [
            (openBlock(), createElementBlock(Fragment, null, renderList(instructions, (instruction) => {
              return createBaseVNode("li", {
                key: instruction.id,
                class: "short-instruction__list-item"
              }, [
                instruction.id !== 3 ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                  createBaseVNode("span", {
                    class: normalizeClass([`short-instruction__list-icon short-instruction__list-icon_${instruction.icon}`])
                  }, [
                    createBaseVNode("img", {
                      src: `/images/plait/${instruction.icon}.svg`,
                      alt: "instruction"
                    }, null, 8, _hoisted_10)
                  ], 2),
                  createBaseVNode("p", _hoisted_11, toDisplayString(instruction.text), 1)
                ], 64)) : createCommentVNode("", true),
                instruction.id === 3 ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                  _cache[0] || (_cache[0] = createStaticVNode('<span class="short-instruction__list-icon" data-v-54d7203b><img src="/images/plait/percent-icon-halva.svg" alt="percent-icon" data-v-54d7203b></span><p class="short-instruction__list-item-text" data-v-54d7203b> Оплачивайте сегодня только <span class="strong-text" data-v-54d7203b>25% картой любого банка</span><br data-v-54d7203b><img src="/images/plait/any-bank-icon.svg" alt="any-bank" data-v-54d7203b></p>', 2))
                ], 64)) : createCommentVNode("", true)
              ]);
            }), 64))
          ])
        ]),
        _cache[4] || (_cache[4] = createBaseVNode("div", { class: "diving-line" }, null, -1)),
        createBaseVNode("div", _hoisted_12, [
          createVNode(DropDownText, {
            title: `Подробнее об оплате Плайтом`,
            isInstallments: true
          }, {
            default: withCtx(() => [..._cache[1] || (_cache[1] = [
              createBaseVNode("ul", { class: "information-block__description-list description-list" }, [
                createBaseVNode("li", { class: "description-list__item" }, [
                  createBaseVNode("p", { class: "description-list__item-title" }, " Что такое оплата Плайтом? "),
                  createBaseVNode("p", { class: "description-list__item-text" }, " Это короткая мгновенная беспроцентная рассрочка. Вы оплачиваете сразу только 25% от суммы покупки, а оставшиеся части будут списываться автоматически с привязанной карты раз в 2 недели по графику. ")
                ]),
                createBaseVNode("li", { class: "description-list__item" }, [
                  createBaseVNode("p", { class: "description-list__item-title" }, " Есть ли переплата? "),
                  createBaseVNode("p", { class: "description-list__item-text" }, " Нет. Вы ничего не переплачиваетей. Нет никаких скрытых комиссий. ")
                ]),
                createBaseVNode("li", { class: "description-list__item" }, [
                  createBaseVNode("p", { class: "description-list__item-title" }, " Это кредит? "),
                  createBaseVNode("p", { class: "description-list__item-text" }, " Нет, это не кредит. Кредитный договор не оформляется. ")
                ]),
                createBaseVNode("li", { class: "description-list__item" }, [
                  createBaseVNode("p", { class: "description-list__item-title" }, " Как будут списывать деньги за оставшиеся части? "),
                  createBaseVNode("p", { class: "description-list__item-text" }, " Всё работает также как в сервисах подписки, например, Яндекс.Музыка или ivi. Вы делаете первый платёж, а дальше с вашей карты списываются средства один раз в 2 недели. ")
                ])
              ], -1)
            ])]),
            _: 1
          })
        ]),
        _cache[5] || (_cache[5] = createBaseVNode("div", { class: "diving-line" }, null, -1)),
        _cache[6] || (_cache[6] = createBaseVNode("div", { class: "information-block__faq" }, [
          createBaseVNode("p", { class: "information-block__faq-text" }, " Остались вопросы? "),
          createBaseVNode("a", {
            class: "information-block__faq-number",
            href: "tel:88003020251"
          }, "8 (800) 302 02 51")
        ], -1))
      ]);
    };
  }
};
const HalvaInformationBlock = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-54d7203b"]]);
export {
  HalvaInformationBlock as default
};
