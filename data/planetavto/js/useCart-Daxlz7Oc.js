!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "07714ee8-f671-472f-9571-c01ee0c07945", e._sentryDebugIdIdentifier = "sentry-dbid-07714ee8-f671-472f-9571-c01ee0c07945");
  } catch (e2) {
  }
})();
import { b8 as useNuxtApp, bq as useRouter, bP as useAuth, cK as useUserStore, cz as useCartStore, d5 as useErrorsAlertsStore, bJ as useDepartmentsStore, dd as useCookie, bp as ref, ce as routes, dn as andataEvent, aY as useRuntimeConfig, bd as computed, br as useLocationStore } from "./entry-BT7JN4QJ.js";
import { u as useGoogleAnalytics } from "./useGoogleAnalytics-BRZ8UdBL.js";
const responseToTariff = (response) => {
  const tariff = { cdek: {}, yandex: {} };
  tariff.cdek = response.tariff?.cdek?.tariff || null;
  tariff.yandex = response.tariff?.yandex?.tariff || null;
  return tariff;
};
const getErrorsForCdek = (address, availableProducts) => {
  const cdekErrors = [];
  let message = "";
  let notValid = false;
  const orderWeight = +availableProducts.reduce((total, item) => total += item.m * item.quantity, 0).toFixed(2) || 0;
  if (address.hasOwnProperty("weight_min") && orderWeight < address.weight_min) {
    message = `Вес заказа в выбранном пункте выдачи не может быть ниже ${address.weight_min} кг. Добавьте товары или замените пункт выдачи.`;
    notValid = true;
  } else if (address.hasOwnProperty("weight_max") && orderWeight > address.weight_max) {
    message = `Вес заказа в выбранном пункте выдачи не может быть выше ${address.weight_max} кг. Оформите разными заказами или замените пункт выдачи.`;
    notValid = true;
  }
  if (notValid) {
    cdekErrors.push({
      id: "weight",
      message,
      weight: orderWeight
    });
  }
  return cdekErrors;
};
const isLoadingOrder = ref(false);
const getOrderAnalytics = (userId, ubtcuid) => {
  let domainUserId = "";
  if (window.globalid) {
    window.globalid(function() {
      const tracker = this["cf-planeta-avto_itevoz"];
      domainUserId = tracker?.getDomainUserId?.() || "";
    });
  }
  return {
    domain_userid: String(domainUserId || ""),
    ubtcuid: String(ubtcuid || ""),
    user_id: String(userId || "")
  };
};
function useCart(emit) {
  const { $api, $isEkb } = useNuxtApp();
  const router = useRouter();
  const { isAdmin } = useAuth();
  const { purchaseGoogleEvent } = useGoogleAnalytics();
  const userStore = useUserStore();
  const cartStore = useCartStore();
  const errorAlertsStore = useErrorsAlertsStore();
  const departmentsStore = useDepartmentsStore();
  const user = computed(() => userStore.user);
  const isEmployee = computed(() => userStore.isEmployee && !isAdmin.value);
  const cartItems = computed(() => cartStore.cart);
  const selectedPromo = computed(() => cartStore.selectedPromo);
  const giftsFree = computed(() => cartStore.giftsFree);
  const currentOrder = computed(() => cartStore.selectedOrderData);
  const saveSelectedOrderData = (payload) => cartStore.SAVE_SELECTED_ORDER_DATA(payload);
  const setInsufficientBonuses = (payload) => cartStore.SET_INSUFFICIENT_BONUSES(payload);
  const clearCart = (payload) => cartStore.clearCart(payload);
  const removeAlert = (id) => errorAlertsStore.REMOVE_ALERT(id);
  const addAlert = (payload) => errorAlertsStore.addAlert(payload);
  const calculateDeliveryCost = (payload) => departmentsStore.calculateDeliveryCost(payload);
  const calculateProductDeliveryCost = (payload) => departmentsStore.calculateProductDeliveryCost(payload);
  const unauthorizedUserId = useCookie("unauthorizedUserId");
  const ubtcuid = useCookie("_ubtcuid");
  const fetchOrder = async (order, user2) => {
    isLoadingOrder.value = true;
    let res, alertId;
    alertId = await addAlert({
      text: "Заказ отправляется, секундочку…",
      imgType: 3
    });
    const cdek = [41, 42].includes(order.deliveryType);
    if (cdek) {
      const deliveryCdekInfo = getDeliveryCdekInfo(order);
      order = { ...order, cdek_delivery: deliveryCdekInfo };
    }
    const orderPayload = {
      ...order,
      analytics: getOrderAnalytics(userStore.user?.id || order.user_id, ubtcuid.value)
    };
    res = await $api.post(routes.orders(), orderPayload, {
      errorSuppression: { sendOrder: true }
    });
    if (res) {
      await addAlert({
        text: "Заказ отправлен",
        imgType: 0,
        type: 5
      });
    }
    emit("successSendOrder", res.order);
    if (res.error_code === "insufficient_bonuses") {
      setInsufficientBonuses(true);
      await addAlert({
        text: res.text,
        type: 0,
        btn: "Обновить страницу"
      });
      isLoadingOrder.value = false;
    }
    if (res.error) {
      isLoadingOrder.value = false;
      return false;
    }
    {
      if (!user2.id) {
        unauthorizedUserId.value = res?.order?.user?.id.toString();
      }
    }
    if (order.paymentMethod === 6) {
      saveSelectedOrderData({
        payment: {}
      });
    }
    if (typeof alertId !== "undefined") {
      removeAlert(alertId);
    }
    saveSelectedOrderData({
      comment: "",
      companyInfo: null,
      showBonuses: false,
      applyBonuses: 0
    });
    emit("closeCheckout");
    ym(29743435, "reachGoal", "button_to_order");
    purchaseGoogleEvent({ ...order, id: res.order.id });
    try {
      const deliveryValue = order.costOfDelivery || 0;
      andataEvent("order_created", {
        order_id: String(res.order.id),
        transaction_id: String(res.order.id),
        items_count: order.items?.length ?? 0,
        order_value: order.sum,
        andata_revenue: order.sum - deliveryValue,
        delivery_value: deliveryValue,
        currency: "RUB",
        user_id: String(userStore.user?.id || res.order?.user?.id || ""),
        ...order.promo_code ? { promocode: order.promo_code } : {}
      });
    } catch {
    }
    if (window.PricePort && !useRuntimeConfig().public.isDev) {
      window.pricePort?.createOrder({
        order: {
          id: res.order.id.toString(),
          datetime: /* @__PURE__ */ new Date(),
          promoCode: order.promo_code,
          cost: order.sum - order.costOfDelivery,
          deliveryCost: order.costOfDelivery,
          totalCost: order.sum,
          localityName: order.dadata.value,
          items: order.items.map((item) => ({
            id: item.product_id.toString(),
            name: item.name,
            price: item.price,
            count: item.quantity,
            cost: item.price * item.quantity
          }))
        },
        user: {
          email: order.email || user2.email || "",
          name: order.name || user2.name || ""
        }
      });
    }
    await clearCart();
    await router.push(`/confirm-order?order_id=${res.order.url}&new=1`);
    isLoadingOrder.value = false;
    return res.order.id;
  };
  const buildExtraBonusPayload = (product) => {
    const bonusForSet = product.actions?.find((a) => a.type === "bonus_for_set");
    if (bonusForSet?.pivot?.action_id != null) {
      const required = Number(bonusForSet.required_quantity) || 0;
      const perSet = Number(bonusForSet.amount) || 0;
      const qty = Number(product.quantity) || 0;
      if (required > 0) {
        const amount = perSet > 0 ? Math.floor(qty / required) * perSet : 0;
        return { action_id: bonusForSet.pivot.action_id, amount };
      }
    }
    const existing = product.extra_bonus;
    if (existing?.action_id != null) {
      return {
        action_id: existing.action_id,
        amount: existing.amount ?? 0
      };
    }
    return null;
  };
  const getProductsForOrder = (items) => {
    const products = [];
    const gifts = [];
    const addedProducts = [];
    items.forEach((item) => {
      if (item.isGift) {
        gifts.push(item);
      } else {
        products.push(item);
      }
    });
    const filteredProducts = products.filter((el) => el.isChecked).map((product) => {
      const giftsForProduct = gifts.filter((gift) => gift.parentId === product.id && gift.isChecked && gift.availableGift && gift.quantity > 0);
      const giftsCopy = JSON.parse(JSON.stringify(giftsForProduct));
      giftsCopy.forEach((gift) => {
        const giftsFreeQuantity = giftsFree.value[product.id][gift.id];
        if (gift.quantity > giftsFreeQuantity) {
          addedProducts.push({
            article: gift.article,
            product_id: gift.id,
            price: gift.price,
            name: gift.name,
            store_id: gift.id,
            category: gift.category,
            product: gift,
            quantity: gift.quantity - giftsFreeQuantity
          });
          gift.quantity = giftsFreeQuantity;
        }
      });
      const giftsByActionForProduct = useCartStore().giftsByAction[product.id] || { gifts: [] };
      const giftsArray = Object.entries(useCartStore().giftsFree[product.id] || {}).map(([id, quantity]) => ({
        id,
        quantity
      })) || [];
      const getPrice = computed(() => {
        if (product.employee_price && isEmployee.value) {
          return product.employee_price;
        } else if (product.use_lowest_price && product.lowestPrice?.price) {
          return product.lowestPrice.price;
        } else {
          return product.price;
        }
      });
      return {
        article: product.article,
        product_id: product.id,
        quantity: product.quantity,
        price: getPrice.value,
        // price: product.price,
        name: product.name,
        store_id: product.id,
        category: product.category,
        product,
        gifts: giftsCopy.concat(giftsByActionForProduct.gifts).concat(giftsArray),
        extra_bonus: buildExtraBonusPayload(product),
        use_lowest_price: product.use_lowest_price || false
      };
    });
    return filteredProducts.concat(addedProducts);
  };
  const costOfDelivery = (sum, kladr) => {
    if (!kladr) {
      return null;
    }
    if (!$isEkb(kladr)) {
      return null;
    }
    const dispatch = {
      66000001e5: (sum2) => sum2 > useLocationStore().deliveryByCitySettings.minOrderPrice ? 0 : useLocationStore().deliveryByCitySettings.sum
    };
    return dispatch[kladr](sum);
  };
  const sumSaleByPromo = (items) => {
    let discountPromoMap = {};
    if (selectedPromo.value) {
      const promo = selectedPromo.value;
      if (promo.products) {
        const products = promo.products?.filter((el) => el.isChecked) || [];
        discountPromoMap = products.reduce((acc, item) => {
          const sale = Math.round(item.price * (promo.amount / 100));
          return { ...acc, [item.id]: sale };
        }, {});
      } else {
        const products = availableProducts.value.filter((el) => el.isChecked);
        discountPromoMap = products.reduce((acc, item) => {
          const sale = Math.round(item.price * (promo.amount / 100));
          return { ...acc, [item.id]: sale };
        }, {});
      }
    }
    const discount = items.reduce((acc, item) => {
      const sale = discountPromoMap[item.id] || 0;
      return acc + sale * item.quantity;
    }, 0);
    if (selectedPromo.value?.max_discount) {
      return Math.round(discount) > selectedPromo.value?.max_discount ? selectedPromo.value.max_discount : Math.round(discount);
    } else {
      return Math.round(discount);
    }
  };
  const getSum = (items) => {
    const products = [];
    const gifts = [];
    items.forEach((item) => {
      if (item.isGift) {
        gifts.push(item);
      } else {
        products.push(item);
      }
    });
    let sum = products.reduce((acc, item) => {
      if (item.isChecked) {
        return acc + (item.employee_price && isEmployee.value ? item.employee_price : item.price) * item.quantity;
      } else {
        return acc;
      }
    }, 0);
    products.forEach((product) => {
      gifts.forEach((gift) => {
        if (gift.parentId === product.id && gift.quantity > giftsFree.value[product.id][gift.id]) {
          sum += (gift.quantity - giftsFree.value[product.id][gift.id]) * gift.price;
        }
      });
    });
    return sum;
  };
  const getDeliveryCdekInfo = (order) => {
    let tariff, location;
    switch (order.deliveryType) {
      case 41:
        tariff = currentOrder.value.selectedPvz.tariff;
        location = {
          ...currentOrder.value.selectedPvz.pvz.location,
          pvz_code: currentOrder.value.selectedPvz.pvz.code
        };
        break;
      case 42:
        tariff = currentOrder.value.deliveryTariff.cdek;
        location = currentOrder.value.deliveryAddress.item.location;
        break;
    }
    return { location, tariff_id: tariff.tariff_code, tariff_name: tariff.tariff_name };
  };
  const availableProducts = computed(() => {
    const isCdekPickup = currentOrder.value.selectedPvz?.pvz.owner_code === "cdek";
    const isYandexPickup = currentOrder.value.selectedPvz?.pvz.owner_code === "yandex";
    if (currentOrder.value.methodOfReceipt && currentOrder.value.methodOfReceipt === 41 && (isCdekPickup || isYandexPickup) || currentOrder.value.methodOfReceipt === 42) {
      return cartItems.value.filter((el) => el.available && !el.danger);
    } else {
      return cartItems.value.filter((el) => el.available);
    }
  });
  const getCostOfDelivery = async (address, mode) => {
    try {
      const { email, phone, name, id } = user.value;
      const { applyBonuses, companyInfo, bonusInfo, methodOfReceipt, comment } = currentOrder.value;
      const payload = {
        location: { ...address.location, pvz_code: address.code, owner_code: address?.owner_code },
        order: {
          email,
          phone,
          name,
          user_id: id,
          commentClient: comment,
          paymentMethod: null,
          deliveryType: methodOfReceipt,
          deliveryAddress: null,
          costOfDelivery: 0,
          sum: getSum(availableProducts.value),
          store_id: null,
          pickup_date: null,
          payment_info: companyInfo,
          vin: null,
          items: getProductsForOrder(availableProducts.value),
          bonusCard: bonusInfo?.card || null,
          applyBonuses
        }
      };
      const response = await calculateDeliveryCost({ payload, mode });
      const tariff = responseToTariff(response);
      let error = null;
      if (address.owner_code && address.owner_code === "cdek") {
        response.tariff[address.owner_code].errors = getErrorsForCdek(address, availableProducts.value);
      }
      if (address.owner_code) {
        const errors = response.tariff?.[address.owner_code]?.errors || [];
        if (!response.tariff?.[address.owner_code]?.status) {
          errors.push({
            id: "unknown",
            message: response.tariff?.[address.owner_code]?.message || "Unknown error"
          });
        }
        error = errors.map((el) => ({ ...el, address_code: address.code }));
      }
      return { tariff, error };
    } catch (error) {
      console.error(error);
      return null;
    }
  };
  const getCostOfDeliveryByProduct = async (location, productId) => {
    try {
      if (!location) {
        throw new Error("location is required");
      }
      const response = await calculateProductDeliveryCost({ location, productId });
      if (!response) {
        return null;
      }
      const tariff = responseToTariff(response);
      return { tariff, error: response?.error || [] };
    } catch (error) {
      console.error(error);
      return null;
    }
  };
  return {
    costOfDelivery,
    giftsFree,
    getSum,
    getProductsForOrder,
    fetchOrder,
    sumSaleByPromo,
    getCostOfDelivery,
    getCostOfDeliveryByProduct,
    isLoadingOrder
  };
}
export {
  responseToTariff as r,
  useCart as u
};
