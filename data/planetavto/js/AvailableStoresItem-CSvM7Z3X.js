!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "d5bee8df-fc5e-4916-bfae-44aa22ce0b7c", e._sentryDebugIdIdentifier = "sentry-dbid-d5bee8df-fc5e-4916-bfae-44aa22ce0b7c");
  } catch (e2) {
  }
})();
import { aZ as publicAssetsURL, b8 as useNuxtApp, bY as toRef, bX as watchEffect, b1 as openBlock, b2 as createElementBlock, b3 as createBaseVNode, b4 as createCommentVNode, bB as normalizeClass, bb as toDisplayString, b0 as unref, bd as computed, bH as beautyDate, br as useLocationStore, dp as getWorkingStatus, bp as ref } from "./entry-BT7JN4QJ.js";
import { _ as _imports_2 } from "./_virtual_public-D_PcZVnS.js";
import { S as StoreTransformer } from "./ymap-transformer-CMcV0iAu.js";
import "./text-CsB_KjQS.js";
const _imports_0 = publicAssetsURL("/icons/YANDEX.svg");
const _imports_1 = publicAssetsURL("/icons/CDEK.svg");
const _hoisted_1 = { class: "available-stores-item__header" };
const _hoisted_2 = {
  key: 0,
  class: "available-stores-item__new-pvz-label"
};
const _hoisted_3 = { key: 0 };
const _hoisted_4 = { key: 1 };
const _hoisted_5 = { class: "available-stores-item__address title-h3-cardname-primary" };
const _hoisted_6 = { class: "available-stores-item__bottom" };
const _hoisted_7 = { class: "available-stores-item__hours-and-cost" };
const _hoisted_8 = {
  key: 0,
  class: "time-item"
};
const _hoisted_9 = {
  key: 1,
  class: "available-stores-item__delivery-operator"
};
const _hoisted_10 = {
  key: 0,
  src: _imports_0,
  alt: "пункт выдачи Yandex"
};
const _hoisted_11 = {
  key: 1,
  src: _imports_1,
  alt: "пункт выдачи CDEK"
};
const _hoisted_12 = {
  key: 2,
  class: "available-stores-item__delivery-operator"
};
const _hoisted_13 = {
  key: 0,
  class: "available-stores-item__quantity"
};
const _sfc_main = {
  __name: "StoreItemsAvailableStoresItem",
  props: {
    delivery: { type: String, default: "" },
    storeItem: { type: Object, default: null },
    pvzItem: { type: Object, default: null },
    allPvzPriceAndDate: { type: Object, default: () => ({}) },
    product: { type: Object, default: () => ({}) },
    isCurrentStore: { type: Boolean },
    pickupCosts: { type: Object, default: () => ({}) }
  },
  emits: ["setCoordsAndSelect"],
  setup(__props, { emit: __emit }) {
    const { $dayjs } = useNuxtApp();
    const props = __props;
    const emit = __emit;
    const {
      getDeliveryDateString,
      workingStatus,
      workingEnd,
      address,
      quantityString,
      costOfDelivery
    } = useStoreItemInfo(
      toRef(props, "storeItem"),
      toRef(props, "pvzItem"),
      toRef(props, "allPvzPriceAndDate"),
      props.product,
      toRef(props, "pickupCosts")
    );
    const emitCoords = () => {
      let geo_lat, geo_lon;
      if (props.pvzItem) {
        const item = props.pvzItem.location;
        geo_lat = item.latitude;
        geo_lon = item.longitude;
      } else if (props.storeItem) {
        const item = props.storeItem.coords;
        geo_lat = item.geo_lat;
        geo_lon = item.geo_lon;
      }
      emit("setCoordsAndSelect", {
        coords: [geo_lat, geo_lon],
        item: props.pvzItem || props.storeItem
      });
    };
    function useStoreItemInfo(storeItem, pvzItem, allPvzPriceAndDate, product, pickupCosts) {
      const getDeliveryDateString2 = computed(() => {
        const store = storeItem.value || pvzItem.value;
        return storeItem.value ? storeItem.value.delivery_time_dt?.date : allPvzPriceAndDate.value?.[store.owner_code]?.date ? beautyDate(allPvzPriceAndDate.value?.[store.owner_code]?.date, !useLocationStore().isCdek, $dayjs) : "";
      });
      const workingStatus2 = computed(() => {
        return pvzItem.value ? getWorkingStatus(pvzItem.value) : getWorkingStatus(storeItem.value);
      });
      const workingEnd2 = computed(() => {
        const { end, statusCode } = workingStatus2.value;
        if (!end || statusCode) {
          return end;
        }
        return ` | Откроется ${end.charAt(0).toLowerCase()}${end.slice(1)}`;
      });
      const address2 = computed(() => {
        let res = "";
        if (storeItem.value) {
          const { department } = storeItem.value;
          res = department.city?.name_ru ? `${department.city.name_ru}, ${department.address}` : department.address;
        } else if (pvzItem.value) {
          res = `${pvzItem.value.location.city}, ${pvzItem.value.location.address}`;
        }
        return res.replace(/ул.\s/, "").replace(/,,/, ",");
      });
      const quantityString2 = computed(() => {
        const quantityInStock = storeItem.value ? storeItem.value.pivot?.quantity : 0;
        const quantityToOrder = product.only_central_store_count + product.external_store_count;
        if (!quantityInStock && !quantityToOrder) {
          return "";
        }
        let result = "";
        let inStockString = "";
        let toOrderString = "";
        const beautyString = (count) => count > 8 ? "Много" : count;
        if (quantityInStock) {
          inStockString = "В наличии: " + beautyString(quantityInStock);
          result = inStockString;
        }
        if (quantityToOrder) {
          toOrderString = "На складе: " + beautyString(quantityToOrder);
          result = toOrderString;
        }
        if (inStockString && toOrderString) {
          result = inStockString + " | " + toOrderString;
        }
        return result;
      });
      const costOfDelivery2 = ref("");
      watchEffect(() => {
        if (storeItem.value && storeItem.value.department) {
          costOfDelivery2.value = pickupCosts.value[StoreTransformer.ownerCode(storeItem.value.department)] || "бесплатно";
        } else if (pvzItem.value) {
          costOfDelivery2.value = pickupCosts.value[StoreTransformer.ownerCode(pvzItem.value)] || "бесплатно";
        }
      });
      return {
        getDeliveryDateString: getDeliveryDateString2,
        workingStatus: workingStatus2,
        workingEnd: workingEnd2,
        address: address2,
        quantityString: quantityString2,
        costOfDelivery: costOfDelivery2
      };
    }
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        class: normalizeClass(["available-stores-item", [{ "delivery-item": props.delivery }, { "is-current-store": props.isCurrentStore }]]),
        onClick: emitCoords
      }, [
        createBaseVNode("div", _hoisted_1, [
          props.storeItem && props.storeItem.new ? (openBlock(), createElementBlock("span", _hoisted_2, "Новый")) : createCommentVNode("", true),
          createBaseVNode("p", {
            class: normalizeClass(["available-stores-item__pickup-time body-badge-primary-sm", { "on-order": !(props.storeItem && props.storeItem.pivot), "from-30-minutes": !!(props.storeItem && props.storeItem.pivot) }])
          }, [
            !(props.storeItem && props.storeItem.pivot) ? (openBlock(), createElementBlock("span", _hoisted_3, toDisplayString(unref(getDeliveryDateString)), 1)) : (openBlock(), createElementBlock("span", _hoisted_4, "от 30 минут"))
          ], 2)
        ]),
        createBaseVNode("div", _hoisted_5, toDisplayString(unref(address)), 1),
        createBaseVNode("div", _hoisted_6, [
          createBaseVNode("p", _hoisted_7, [
            createBaseVNode("span", {
              class: normalizeClass(!unref(workingStatus).statusCode ? "close-title" : "open-title")
            }, toDisplayString(unref(workingStatus).status), 3),
            unref(workingEnd) ? (openBlock(), createElementBlock("span", _hoisted_8, toDisplayString(unref(workingEnd)), 1)) : createCommentVNode("", true),
            _cache[1] || (_cache[1] = createBaseVNode("span", { class: "delimiter" }, "|", -1)),
            _cache[2] || (_cache[2] = createBaseVNode("span", { class: "delivery-word" }, "Доставка ", -1)),
            createBaseVNode("span", null, toDisplayString(unref(costOfDelivery)), 1),
            props.pvzItem ? (openBlock(), createElementBlock("span", _hoisted_9, [
              props.pvzItem.owner_code === "yandex" ? (openBlock(), createElementBlock("img", _hoisted_10)) : createCommentVNode("", true),
              props.pvzItem.owner_code === "cdek" ? (openBlock(), createElementBlock("img", _hoisted_11)) : createCommentVNode("", true)
            ])) : createCommentVNode("", true),
            props.storeItem && props.storeItem.department.owner_code === "boxberry" ? (openBlock(), createElementBlock("span", _hoisted_12, [..._cache[0] || (_cache[0] = [
              createBaseVNode("img", {
                src: _imports_2,
                alt: "пункт выдачи Яндекс"
              }, null, -1)
            ])])) : createCommentVNode("", true)
          ]),
          unref(quantityString) ? (openBlock(), createElementBlock("p", _hoisted_13, toDisplayString(unref(quantityString)), 1)) : createCommentVNode("", true)
        ])
      ], 2);
    };
  }
};
export {
  _sfc_main as default
};
