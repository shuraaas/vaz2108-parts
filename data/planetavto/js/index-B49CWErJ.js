!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "ccbccf4c-63df-4728-9f4d-0115b562c8c9", e._sentryDebugIdIdentifier = "sentry-dbid-ccbccf4c-63df-4728-9f4d-0115b562c8c9");
  } catch (e2) {
  }
})();
import { b8 as useNuxtApp } from "./entry-BT7JN4QJ.js";
const FILTER_IDS = {
  price: 0,
  brands: 1,
  promotions: 100002,
  fastPickup: 100003,
  equipments: 100004,
  departments: 100005
};
const FILTER_TYPE_ALIASES = {
  checkbox: "checkbox",
  radio: "radio",
  range: "range",
  switch: "toggle",
  toggle: "toggle"
};
const TIRE_SIZE_FILTERS = {
  profile: { id: 16, slug: "profil-" },
  width: { id: 17, slug: "shirina-mm" },
  diameter: { id: 18, slug: "diamyetr-" }
};
const TIRE_SIZE_FILTER_IDS = Object.values(TIRE_SIZE_FILTERS).map(
  ({ id }) => id
);
function isFilterRecord(value) {
  return typeof value === "object" && value !== null;
}
function asFilterValuesList(value) {
  if (Array.isArray(value)) {
    return value;
  }
  if (isFilterRecord(value)) {
    return Object.values(value);
  }
  return [];
}
const SKIP_PROPERTY_IDS = /* @__PURE__ */ new Set([
  FILTER_IDS.price,
  FILTER_IDS.brands,
  FILTER_IDS.fastPickup,
  FILTER_IDS.departments
]);
function toAvailableValues(value) {
  return asFilterValuesList(value).flatMap((item) => {
    if (!isFilterRecord(item) || typeof item.id !== "number") {
      return [];
    }
    return [{
      id: item.id,
      name: typeof item.name === "string" ? item.name : ""
    }];
  });
}
function extractAvailableFilters(filters) {
  const brands = [];
  const properties = [];
  for (const item of filters) {
    if (!isFilterRecord(item) || typeof item.id !== "number") {
      continue;
    }
    if (item.type === "range") {
      continue;
    }
    const values = toAvailableValues(item.values);
    if (item.id === FILTER_IDS.brands) {
      brands.push(...values);
      continue;
    }
    if (SKIP_PROPERTY_IDS.has(item.id)) {
      continue;
    }
    properties.push({
      id: item.id,
      name: typeof item.name === "string" ? item.name : "",
      filter_type: item.type === "radio" || item.type === "toggle" ? item.type : "checkbox",
      values
    });
  }
  return { brands, properties };
}
function isCompositeCatalogListFilter(filter) {
  return filter.type !== "range";
}
const SPECIAL_FILTER_IDS = new Set(Object.values(FILTER_IDS));
function hasFilterSlug(item) {
  return Boolean(item.slug);
}
function extractSeoMeta(filters) {
  return Object.fromEntries(
    filters.flatMap((item) => {
      if (!isCompositeCatalogListFilter(item) || SPECIAL_FILTER_IDS.has(item.id) || !hasFilterSlug(item)) {
        return [];
      }
      return [[
        item.id,
        {
          id: item.id,
          slug: item.slug,
          sort: item.sort ?? 0,
          useFacetHeader: item.use_facet_header ?? false,
          brandLinking: item.brand_linking ?? false,
          values: Object.fromEntries(
            asFilterValuesList(item.values_all).flatMap((value) => {
              if (!isFilterRecord(value) || typeof value.id !== "number" || typeof value.slug !== "string") {
                return [];
              }
              return [[
                value.id,
                {
                  slug: value.slug,
                  isActive: value.is_active !== false && value.is_active !== 0
                }
              ]];
            })
          )
        }
      ]];
    })
  );
}
function normalizeValue(value) {
  if (!isFilterRecord(value) || typeof value.id !== "number" || typeof value.name !== "string" || typeof value.slug !== "string") {
    return null;
  }
  return {
    id: value.id,
    name: value.name,
    popularity: typeof value.popularity === "number" ? value.popularity : 0,
    slug: value.slug
  };
}
function normalizeFilterItems(filters) {
  return filters.flatMap((filter) => {
    if (!isFilterRecord(filter) || typeof filter.id !== "number" || typeof filter.name !== "string" || typeof filter.type !== "string") {
      return [];
    }
    if (filter.type === "range" && isFilterRecord(filter.range)) {
      const { min, max, label } = filter.range;
      if (typeof min !== "number" || typeof max !== "number" || typeof label !== "string") {
        return [];
      }
      return [{
        id: filter.id,
        name: filter.name,
        type: "range",
        range: { min, max, label }
      }];
    }
    const type = FILTER_TYPE_ALIASES[filter.type];
    if (!type || type === "range") {
      return [];
    }
    const slug = typeof filter.slug === "string" && filter.slug ? filter.slug : void 0;
    return [{
      id: filter.id,
      name: filter.name,
      type,
      ...slug ? { slug } : {},
      // Schema только из values_all; availability живёт отдельно в values.
      values: asFilterValuesList(filter.values_all).map(normalizeValue).filter((value) => value !== null)
    }];
  });
}
function asFiltersArray(filters) {
  return Array.isArray(filters) ? filters : [];
}
function asFacetCombinations(value) {
  if (!Array.isArray(value) || !value.every(Array.isArray)) return null;
  return value;
}
function getFacetCombinations(meta) {
  return asFacetCombinations(meta?.facet_combinations) ?? [];
}
function getResponseMeta(response) {
  if (!("meta" in response)) return void 0;
  return response.meta;
}
function adaptCompositeCatalogFilters(filters, meta) {
  const raw = asFiltersArray(filters);
  return {
    filters: normalizeFilterItems(raw),
    selectedFilters: {},
    seoMeta: extractSeoMeta(raw),
    facetCombinations: getFacetCombinations(meta),
    availableFilters: extractAvailableFilters(raw)
  };
}
function filterAdapter(response) {
  if (!response) return null;
  if (!("filters" in response)) {
    return response;
  }
  return {
    ...response,
    filters: adaptCompositeCatalogFilters(response.filters, getResponseMeta(response))
  };
}
const COMPOSITE_CATALOG_API_URL = "/api/v1/composite-catalog";
const fetchCompositeCatalog = async (body, params = {}, customOptions = {}) => {
  const { $api } = useNuxtApp();
  if (!body || !body.slug) {
    return null;
  }
  const response = await $api.post(
    COMPOSITE_CATALOG_API_URL,
    body,
    { params, ...customOptions }
  );
  return filterAdapter(response);
};
export {
  FILTER_IDS as F,
  TIRE_SIZE_FILTERS as T,
  TIRE_SIZE_FILTER_IDS as a,
  fetchCompositeCatalog as f
};
