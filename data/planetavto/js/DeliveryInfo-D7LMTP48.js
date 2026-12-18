!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "a3821cba-affb-4535-93dc-07551f0953d3", e._sentryDebugIdIdentifier = "sentry-dbid-a3821cba-affb-4535-93dc-07551f0953d3");
  } catch (e2) {
  }
})();
import { a_ as _export_sfc, b1 as openBlock, b2 as createElementBlock, b3 as createBaseVNode, bo as createTextVNode, bb as toDisplayString, b0 as unref, cA as shippingInfo, bK as useEventBus } from "./entry-BT7JN4QJ.js";
import { c as currency } from "./text-CsB_KjQS.js";
const _hoisted_1 = { class: "shipping-and-payment-section" };
const _hoisted_2 = { class: "shipping-and-payment-section__list" };
const _hoisted_3 = { class: "shipping-and-payment-section__list" };
const _sfc_main = {
  __name: "CommonDeliveryInfo",
  setup(__props) {
    const eventBusCitySidebar = useEventBus("citySidebar");
    const openSidebar = () => eventBusCitySidebar.emit({ visible: true });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        _cache[3] || (_cache[3] = createBaseVNode("h2", { class: "shipping-and-payment-section__title title-h2-primary" }, " Условия доставки по России ", -1)),
        createBaseVNode("p", { class: "shipping-and-payment-section__text" }, [
          _cache[0] || (_cache[0] = createTextVNode(" Доставка товаров осуществляется по всей России. Чтобы узнать стоимость и сроки доставки — ", -1)),
          createBaseVNode("a", { onClick: openSidebar }, "выберите нужный город"),
          _cache[1] || (_cache[1] = createTextVNode(" в шапке сайта. ", -1))
        ]),
        _cache[4] || (_cache[4] = createBaseVNode("p", { class: "shipping-and-payment-section__text" }, " Бесплатная доставка: ", -1)),
        createBaseVNode("ul", _hoisted_2, [
          _cache[2] || (_cache[2] = createBaseVNode("li", null, "в магазины и пункты выдачи Планета АВТО", -1)),
          createBaseVNode("li", null, " в пункты выдачи Яндекс Маркет при заказе от " + toDisplayString(unref(currency)(unref(shippingInfo).yandex)), 1),
          createBaseVNode("li", null, "до двери курьерами Планета АВТО при заказе от " + toDisplayString(unref(currency)(unref(shippingInfo).courier)), 1)
        ]),
        _cache[5] || (_cache[5] = createBaseVNode("p", { class: "shipping-and-payment-section__text" }, " Доставка ТК СДЭК: ", -1)),
        createBaseVNode("ul", _hoisted_3, [
          createBaseVNode("li", null, "В пункты выдачи — от " + toDisplayString(unref(currency)(unref(shippingInfo).cdek.pvz)), 1),
          createBaseVNode("li", null, "До двери курьерами — от " + toDisplayString(unref(currency)(unref(shippingInfo).cdek.courier)), 1)
        ]),
        _cache[6] || (_cache[6] = createBaseVNode("br", null, null, -1)),
        _cache[7] || (_cache[7] = createBaseVNode("p", { class: "shipping-and-payment-section__text" }, " Сроки доставки в среднем от 1 до 5 дней ", -1)),
        _cache[8] || (_cache[8] = createBaseVNode("p", { class: "shipping-and-payment-section__text" }, " Точная стоимость и сроки доставки рассчитываются в корзине при оформлении заказа. ", -1))
      ]);
    };
  }
};
const DeliveryInfo = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-b2b8d18d"]]);
export {
  DeliveryInfo as D
};
