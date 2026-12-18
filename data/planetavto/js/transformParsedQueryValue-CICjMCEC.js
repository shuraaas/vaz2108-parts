!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "dce4cff2-e65a-4a48-91e0-00197656e078", e._sentryDebugIdIdentifier = "sentry-dbid-dce4cff2-e65a-4a48-91e0-00197656e078");
  } catch (e2) {
  }
})();
function getParsedQueryValues(query) {
  const d = {};
  if (!Array.isArray(query)) {
    query = [query];
  }
  query.forEach((part) => {
    if (typeof part === "string") {
      const [path, value] = part.split("_");
      let pointer = d;
      path.split("-").forEach((part2, i, arr) => {
        if (!pointer[part2]) {
          pointer[part2] = i === arr.length - 1 ? decodeURIComponent(value) : {};
        }
        pointer = pointer[part2];
      });
    }
  });
  return d;
}
function getPropertiesFromParsedQueryWithArrays(parsedQuery) {
  const propertiesFromParsedQueryWithArrays = {};
  for (const key in parsedQuery.properties) {
    if (Object.hasOwnProperty.call(parsedQuery.properties, key)) {
      const element = parsedQuery.properties[key];
      const keyString = String(key);
      if (!propertiesFromParsedQueryWithArrays.hasOwnProperty(keyString)) {
        propertiesFromParsedQueryWithArrays[keyString] = Object.values(element);
      }
    }
  }
  if (parsedQuery.hasOwnProperty("properties")) {
    parsedQuery.properties = propertiesFromParsedQueryWithArrays;
  }
  return parsedQuery;
}
function strToNum(v, defaultValue) {
  if (typeof v === "string") {
    const numeric = +v.replace(/\s/g, "");
    if (!isNaN(numeric)) {
      return numeric;
    } else {
      return defaultValue;
    }
  } else if (typeof v === "number") {
    return v;
  } else {
    return defaultValue;
  }
}
function transformParsedQueryValue(parsedQuery) {
  if (parsedQuery.equipments) {
    parsedQuery.equipments = Object.values(parsedQuery.equipments).map(
      (el) => strToNum(el)
    );
  }
  if (parsedQuery.promotions) {
    parsedQuery.promotions = Object.values(parsedQuery.promotions).map(
      (el) => strToNum(el)
    );
  }
  if (parsedQuery.brands) {
    parsedQuery.brands = Object.values(parsedQuery.brands);
  }
  return parsedQuery;
}
export {
  getParsedQueryValues as a,
  getPropertiesFromParsedQueryWithArrays as g,
  transformParsedQueryValue as t
};
