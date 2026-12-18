!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "f61eba4a-8333-49da-88c1-044665794d04", e._sentryDebugIdIdentifier = "sentry-dbid-f61eba4a-8333-49da-88c1-044665794d04");
  } catch (e2) {
  }
})();
import { q as qs } from "./index-_UwGmpiK.js";
import { b8 as useNuxtApp } from "./entry-BT7JN4QJ.js";
const PRODUCT_REVIEWS_URL = "/api/v1/product-reviews/product/";
const USER_REVIEWS = "/api/v1/product-reviews/user/";
const USER_PRODUCTS_FOR_REVIEW = "/api/v1/product-reviews/products_for_review/";
const REVIEW_SAVE_IMAGE = "/api/v1/product-reviews/save-image";
const REVIEW_SAVE_VIDEO = "/api/v1/product-reviews/save-video";
const REVIEW_SAVE_ADDITION = "/api/v1/product-reviews/save_addition";
const SEND_PRODUCT_REVIEW = "/api/v1/product-reviews";
const fetchReviewsByProductId = async (id, params = {}, customOptions = {}) => {
  const { $api } = useNuxtApp();
  const stringifiedParams = qs.stringify(params, { encode: true, arrayFormat: "brackets" });
  return $api.get(`${PRODUCT_REVIEWS_URL}${id}?${stringifiedParams}`, { ...customOptions });
};
const fetchAllReviewsImages = async (id, params = {}, customOptions = {}) => {
  const { $api } = useNuxtApp();
  return $api.get(`${PRODUCT_REVIEWS_URL}${id}/images`, { params, ...customOptions });
};
const fetchUserReviews = async (userId, params = {}, customOptions = {}) => {
  const { $api } = useNuxtApp();
  return $api.get(`${USER_REVIEWS}${userId}`, { params, ...customOptions });
};
const fetchUserProductsForReview = async (params = {}, customOptions = {}) => {
  const { $api } = useNuxtApp();
  return $api.get(`${USER_PRODUCTS_FOR_REVIEW}`, { params, ...customOptions });
};
const uploadReviewImage = async (body, params = {}, customOptions = {}) => {
  const { $api } = useNuxtApp();
  return $api.post(REVIEW_SAVE_IMAGE, body, { params, ...customOptions });
};
const uploadReviewVideo = async (body, params = {}, customOptions = {}) => {
  const { $api } = useNuxtApp();
  return $api.post(REVIEW_SAVE_VIDEO, body, { params, ...customOptions });
};
const submitReviewAddition = async (body, params = {}, customOptions = {}) => {
  const { $api } = useNuxtApp();
  return $api.post(REVIEW_SAVE_ADDITION, body, { params, ...customOptions });
};
const submitProductReview = async (body, params = {}, customOptions = {}) => {
  const { $api } = useNuxtApp();
  return $api.post(SEND_PRODUCT_REVIEW, body, { params, ...customOptions });
};
export {
  fetchReviewsByProductId as a,
  fetchAllReviewsImages as b,
  uploadReviewImage as c,
  submitReviewAddition as d,
  fetchUserReviews as e,
  fetchUserProductsForReview as f,
  submitProductReview as s,
  uploadReviewVideo as u
};
