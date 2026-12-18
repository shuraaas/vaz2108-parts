!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "f3b5af53-c46a-4dac-99f9-1ffe29fab376", e._sentryDebugIdIdentifier = "sentry-dbid-f3b5af53-c46a-4dac-99f9-1ffe29fab376");
  } catch (e2) {
  }
})();
import { aY as useRuntimeConfig, cN as resolveTags, cO as initGtag, bk as useHead, cP as withQuery, cQ as gtag } from "./entry-BT7JN4QJ.js";
function disableAnalytics(id) {
  window[`ga-disable-${id}`] = true;
}
function enableAnalytics(id) {
  const key = `ga-disable-${id}`;
  if (key in window)
    delete window[key];
}
function useGtag() {
  const options = useRuntimeConfig().public.gtag;
  const rawTags = resolveTags(options);
  let _gtag;
  _gtag = gtag;
  const getTag = (id) => {
    const tags = [...rawTags];
    let tag = tags.find((tag2) => tag2.id === id);
    if (!tag) {
      if (id) {
        tag = {
          id,
          initCommands: options.initCommands,
          config: options.config
        };
        tags.unshift(tag);
      } else {
        tag = tags[0];
      }
    }
    if (!tag)
      console.error("[nuxt-gtag] Missing Google tag ID");
    return { tag, tags };
  };
  const initialize = (id) => {
    {
      const { tag, tags } = getTag(id);
      if (!tag)
        return;
      if (!window.dataLayer)
        initGtag({ tags });
      if (!document.head.querySelector("script[data-gtag]")) {
        useHead({
          script: [{
            "src": withQuery(options.url, { id: tag.id }),
            "data-gtag": ""
          }]
        });
      }
    }
  };
  function disableAnalytics$1(id) {
    {
      const { tag } = getTag(id);
      if (tag)
        disableAnalytics(tag.id);
    }
  }
  function enableAnalytics$1(id) {
    {
      const { tag } = getTag(id);
      if (tag)
        enableAnalytics(tag.id);
    }
  }
  return {
    gtag: _gtag,
    initialize,
    disableAnalytics: disableAnalytics$1,
    enableAnalytics: enableAnalytics$1
  };
}
function useGoogleAnalytics() {
  const { gtag: gtag2 } = useGtag();
  const viewItemGoogleEvent = (product) => {
    gtag2("event", "view_item", {
      currency: "RUB",
      items: [
        {
          item_id: String(product.id),
          ecomm_prodid: String(product.id),
          id: String(product.id),
          item_name: product.name,
          promotion_id: "0",
          promotion_name: "action",
          google_business_vertical: "retail",
          discount: product.bonus_points,
          item_category: product.direction,
          item_list_name: product.direction,
          currency: "RUB",
          price: product.price
        }
      ]
    });
  };
  const viewItemListGoogleEvent = (list, listName) => {
    const viewList = list.filter((item) => item.type !== "banner").map(
      ({ id, name, bonus_points, category, price }) => ({
        item_id: String(id),
        ecomm_prodid: String(id),
        id: String(id),
        item_name: name,
        promotion_id: "0",
        google_business_vertical: "retail",
        discount: bonus_points,
        item_category: category.name,
        item_list_name: category.name,
        currency: "RUB",
        price
      })
    );
    gtag2("event", "view_item_list", {
      items: viewList,
      item_list_name: listName
    });
  };
  const loginGoogleEvent = () => {
    gtag2("event", "login");
  };
  const viewCartGoogleEvent = () => {
    gtag2("event", "view_cart");
  };
  const viewPromotionGoogleEvent = () => {
    gtag2("event", "view_promotion");
  };
  const selectPromotionGoogleEvent = () => {
    gtag2("event", "select_promotion");
  };
  const purchaseGoogleEvent = (order) => {
    const orderItems = order.items.map((item) => {
      return {
        item_id: String(item.id),
        ecomm_prodid: String(item.id),
        id: String(item.id),
        item_name: item.name,
        promotion_id: "0",
        promotion_name: "action",
        discount: item.bonus_points,
        quantity: item.quantity,
        price: item.price,
        currency: "RUB",
        item_list_name: item.category.name,
        item_list_id: String(item.category.id),
        google_business_vertical: "retail"
      };
    });
    const sum = order.items.reduce(
      (acc, item) => acc + item.price * item.quantity,
      0
    );
    gtag2("event", "purchase", {
      currency: "RUB",
      items: orderItems,
      transaction_id: String(order.id),
      value: order.sum,
      shipping: order.costOfDelivery
    });
    gtag2("event", "conversion", {
      send_to: "AW-393050690/WQsJCImFm_4BEML0tbsB",
      value: sum,
      currency: "RUB",
      transaction_id: ""
    });
  };
  const addToCartGoogleEvent = (product, path) => {
    const pages = {
      index: "Подборки на главной",
      "catalog-all": "Каталог",
      prod1: "Карточка товара",
      market: "Маркет"
    };
    const cartItem = {
      item_id: `SKU_${product.id}`,
      ecomm_prodid: String(product.id),
      id: String(product.id),
      item_name: product.name,
      item_category: product.category?.name || "",
      item_list_name: product.category?.name || "",
      price: product.price,
      quantity: product.quantity || 1,
      promotion_id: "0",
      currency: "RUB",
      google_business_vertical: "retail"
    };
    gtag2("event", "add_to_cart", {
      items: [cartItem],
      value: product.price,
      currency: "RUB",
      creative_slot: pages[path] || "unknown"
    });
    gtag2("event", "conversion", {
      send_to: "AW-393050690/IibnCMSxuv4BEML0tbsB",
      value: product.price,
      currency: "RUB"
    });
  };
  const removeFromCartGoogleEvent = ({ id, name, price }) => {
    const item = {
      item_id: String(id),
      ecomm_prodid: String(id),
      id: String(id),
      item_name: name,
      price,
      google_business_vertical: "retail"
    };
    gtag2("event", "remove_from_cart", {
      items: [item]
    });
  };
  const beginCheckoutGoogleEvent = (products) => {
    const cartItems = products.map(
      ({ id, name, price, quantity, bonus_points, category }) => {
        return {
          item_id: String(id),
          ecomm_prodid: String(id),
          id: String(id),
          item_name: name,
          promotion_id: "0",
          discount: bonus_points,
          item_category: category?.name,
          item_list_name: category?.name,
          price,
          quantity,
          creative_slot: "cart",
          currency: "RUB",
          google_business_vertical: "retail"
        };
      }
    );
    const sum = products.reduce((acc, item) => acc + item.price, 0);
    gtag2("event", "begin_checkout", {
      items: cartItems,
      currency: "RUB",
      value: sum
    });
    gtag2("event", "conversion", {
      send_to: "AW-393050690/xlI5CJ6Om_4BEML0tbsB",
      value: sum,
      currency: "RUB"
    });
  };
  const addShippingInfoGoogleEvent = (shppingType) => {
    gtag2("event", "add_shipping_info", {
      shipping_tier: shppingType
    });
  };
  return {
    viewItemGoogleEvent,
    viewItemListGoogleEvent,
    loginGoogleEvent,
    viewCartGoogleEvent,
    viewPromotionGoogleEvent,
    selectPromotionGoogleEvent,
    purchaseGoogleEvent,
    addToCartGoogleEvent,
    removeFromCartGoogleEvent,
    beginCheckoutGoogleEvent,
    addShippingInfoGoogleEvent
  };
}
export {
  useGoogleAnalytics as u
};
