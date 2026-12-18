!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "a768b859-cd96-41dd-b022-3c79658e759a", e._sentryDebugIdIdentifier = "sentry-dbid-a768b859-cd96-41dd-b022-3c79658e759a");
  } catch (e2) {
  }
})();
const getAvailableStores = (queryObject, storeList, city_kladr_id) => {
  let departments = [];
  try {
    const storesQS = queryObject.stores_id ? Object.values(queryObject.stores_id) : [];
    const map_by_city = {};
    Object.values(storeList).forEach((points) => {
      if (points[0].city.fias.substring(0, 6) === city_kladr_id?.substring(0, 6)) {
        map_by_city[points[0].city.name_ru] = map_by_city[points[0].city.name_ru] ? [
          ...map_by_city[points[0].city.name_ru],
          ...points.map((point) => ({
            ...point,
            checked: storesQS.map((el) => Number(el)).includes(point.store_id) || false
          }))
        ] : [
          ...points.map((point) => ({
            ...point,
            checked: storesQS.map((el) => Number(el)).includes(point.store_id) || false
          }))
        ];
      }
    });
    departments = Object.entries(map_by_city).sort((a, b) => b[1].length - a[1].length).map((el) => ({
      ...el[1][0].city,
      values: [
        ...el[1].filter((c) => c.type === "market" || c.type === "point")
      ]
    }));
    return departments;
  } catch (error) {
    console.error(error);
    return [];
  }
};
export {
  getAvailableStores as g
};
