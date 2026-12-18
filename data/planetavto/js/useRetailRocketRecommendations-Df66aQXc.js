!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "5d872716-8689-44ca-9753-86aa73bc53ff", e._sentryDebugIdIdentifier = "sentry-dbid-5d872716-8689-44ca-9753-86aa73bc53ff");
  } catch (e2) {
  }
})();
import { b8 as useNuxtApp, br as useLocationStore, bd as computed, dh as runWhenRrApiReady, di as getRrWindow, dj as ensureRrScript } from "./entry-BT7JN4QJ.js";
let sessionIdPromise = null;
let sessionRejected = false;
const isInvalidSessionError = (e) => {
  const err = e;
  const status = err?.statusCode ?? err?.status;
  return status === 400 && Boolean(err?.data?.Session);
};
const readRrSessionId = () => {
  try {
    const w = getRrWindow();
    const fromApi = w.retailrocket?.api?.getSessionId?.();
    if (fromApi) {
      return String(fromApi);
    }
    if (w.rrVisitorSessionId) {
      return String(w.rrVisitorSessionId);
    }
  } catch (e) {
    console.error("RetailRocket ERROR", e);
  }
  return "";
};
const getRrSessionId = () => {
  if (sessionRejected) {
    return Promise.resolve("");
  }
  if (sessionIdPromise) {
    return sessionIdPromise;
  }
  const existingSessionId = readRrSessionId();
  if (existingSessionId) {
    sessionIdPromise = Promise.resolve(existingSessionId);
    return sessionIdPromise;
  }
  sessionIdPromise = new Promise((resolve) => {
    runWhenRrApiReady(() => {
      try {
        const sessionId = readRrSessionId();
        getRrWindow().rrVisitorSessionId = sessionId;
        resolve(sessionId);
      } catch (e) {
        console.error("RetailRocket ERROR", e);
        resolve("");
      }
    });
    ensureRrScript().catch(() => {
      sessionIdPromise = null;
      resolve("");
    });
  });
  return sessionIdPromise;
};
const useRetailRocketRecommendations = () => {
  const { $api } = useNuxtApp();
  const locationStore = useLocationStore();
  const stock_id = computed(() => locationStore.stock_id || "Global");
  const callRrApi = async (endpoint, params) => {
    if (sessionRejected) {
      return null;
    }
    const sessionId = await getRrSessionId();
    if (!sessionId || sessionRejected) {
      return null;
    }
    try {
      return await $api(endpoint, {
        params: {
          ...params,
          session: sessionId,
          stockId: stock_id.value,
          isProductIdString: true
        }
      });
    } catch (e) {
      if (isInvalidSessionError(e)) {
        sessionRejected = true;
        return null;
      }
      console.error("RetailRocket ERROR", e);
      return null;
    }
  };
  const postRrApi = async (endpoint, body) => {
    if (sessionRejected) {
      return;
    }
    const sessionId = await getRrSessionId();
    if (!sessionId || sessionRejected) {
      return;
    }
    try {
      await $api(endpoint, {
        method: "POST",
        body: {
          ...body,
          session: sessionId,
          isProductIdString: true
        }
      });
    } catch (e) {
      if (isInvalidSessionError(e)) {
        sessionRejected = true;
        return;
      }
      console.error("RetailRocket ERROR", e);
    }
  };
  const trackRecommendationsBlockViewed = (recommendationBlockId) => {
    return postRrApi("/api/v1/retail-rocket/recommendationsInteractions/recomBlockViewed", {
      recomBlockId: recommendationBlockId
    });
  };
  const trackRecommendationsTap = (recommendationBlockId, product) => {
    const productGuid = product.code || `ECOM${product.id}`;
    return postRrApi("/api/v1/retail-rocket/recommendationsInteractions/recomTap", {
      recomBlockId: recommendationBlockId,
      productId: productGuid,
      stockId: stock_id.value
    });
  };
  const trackRecommendationsAddToBasket = (recommendationBlockId, product) => {
    const productGuid = product.code || `ECOM${product.id}`;
    return postRrApi("/api/v1/retail-rocket/recommendationsInteractions/recomAddToBasket", {
      recomBlockId: recommendationBlockId,
      productId: productGuid,
      stockId: stock_id.value
    });
  };
  const getProductRecommendationsAlternatives = (productGuids) => {
    return callRrApi("/api/v1/retail-rocket/productRecommendations/alternatives", {
      productIds: productGuids,
      stockId: stock_id.value
    });
  };
  const getProductRecommendationsRelated = (productGuids) => {
    return callRrApi("/api/v1/retail-rocket/productRecommendations/related", {
      productIds: productGuids,
      stockId: stock_id.value
    });
  };
  const getPersonalRecommendationsByCategory = (categoryIds) => {
    return callRrApi(
      "/api/v1/retail-rocket/partnerRecommendations/personalCompositeForCategory",
      { categoryIds }
    );
  };
  const getPopularInCategory = (categoryIds) => {
    return callRrApi("/api/v1/retail-rocket/categoryRecommendations/popular", {
      categoryIds
    });
  };
  const getPersonalRecommendations = () => {
    return callRrApi("/api/v1/retail-rocket/partnerRecommendations/personalComposite");
  };
  const getPopularProducts = () => {
    return callRrApi("/api/v1/retail-rocket/partnerRecommendations/popular");
  };
  const getSearchRecommendationsProducts = (searchPhrase) => {
    return callRrApi("/api/v1/retail-rocket/searchRecommendations/search", {
      searchPhrase
    });
  };
  const getCategoryRecommendationsSales = (categoryIds) => {
    return callRrApi("/api/v1/retail-rocket/categoryRecommendations/saleByPopular", {
      categoryIds
    });
  };
  return {
    trackRecommendationsBlockViewed,
    trackRecommendationsTap,
    trackRecommendationsAddToBasket,
    //
    getPersonalRecommendations,
    getPopularProducts,
    getSearchRecommendationsProducts,
    //
    getPersonalRecommendationsByCategory,
    getPopularInCategory,
    //
    getProductRecommendationsAlternatives,
    getProductRecommendationsRelated,
    //
    getCategoryRecommendationsSales
  };
};
export {
  useRetailRocketRecommendations as u
};
