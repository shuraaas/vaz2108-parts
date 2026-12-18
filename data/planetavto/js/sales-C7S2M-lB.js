!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "a081f608-7cce-4170-b97f-4e0f02a7308c", e._sentryDebugIdIdentifier = "sentry-dbid-a081f608-7cce-4170-b97f-4e0f02a7308c");
  } catch (e2) {
  }
})();
import { b8 as useNuxtApp } from "./entry-BT7JN4QJ.js";
const FALLBACK_BANNER = "/no-images/slider-new.webp";
const BANNER_PRIORITY = [
  "main_xxl_m_330_x_218",
  "main_catalog_action_m_690_x_68",
  "main_catalog_full_body_action_xxl_1410_x_140"
];
const findSrcset = (act) => {
  for (const name of BANNER_PRIORITY) {
    const path = act.banners.find((el) => el.name === name)?.path;
    if (path) return path;
  }
  return FALLBACK_BANNER;
};
async function fetchSalesBanners({
  page,
  categoryId,
  departmentId,
  cityId
}) {
  const { $api } = useNuxtApp();
  const res = await $api.get("/api/v1/action/get-banners", {
    params: {
      page_type: page,
      city_id: cityId,
      category_id: categoryId,
      department_id: departmentId
    }
  });
  if (page === "car_services") {
    return res?.car_services_list ?? [];
  }
  if (page === "actions") {
    const list = res ? Object.values(res)[0] ?? [] : [];
    return list.map((action) => ({
      full_path: action.full_path,
      preview_img: findSrcset(action),
      order: action.order,
      erid: action.legal_data
    }));
  }
  if (page === "main") {
    return res ?? {};
  }
  return res ?? [];
}
export {
  fetchSalesBanners as f
};
