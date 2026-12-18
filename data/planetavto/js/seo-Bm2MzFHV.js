!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "4cde6a2c-1b83-4906-b3e2-cfa8602427af", e._sentryDebugIdIdentifier = "sentry-dbid-4cde6a2c-1b83-4906-b3e2-cfa8602427af");
  } catch (e2) {
  }
})();
const getBreadcrumbsJsonld = (breadcrumbs, host) => {
  const allLinks = breadcrumbs.map(({ name, fullpath }, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name,
    item: host + fullpath
  }));
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: allLinks
  }, null, 2);
};
function getStoresJsonld(stores, host) {
  const organization = {
    "@type": "Organization",
    name: "Планета Авто",
    url: host,
    logo: `${host}/images/logo/logo_colored.svg`,
    sameAs: [
      "https://vk.com/planetaautorus",
      "https://telegram.me//tg_planetavto"
    ]
  };
  const storesJson = stores.map((store) => ({
    "@type": "AutoPartsStore",
    "@id": `${host}/${store.slug}`,
    name: `Планета Авто — ${store.store.name}`,
    url: host,
    image: `${host}/images/logo/logo_colored.svg`,
    parentOrganization: {
      "@type": "Organization",
      name: "Планета Авто"
    },
    telephone: store.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: store.address,
      addressLocality: store.city.name_ru,
      postalCode: store.postal_code ?? "",
      addressCountry: "RU"
    },
    openingHoursSpecification: store.schedule.map((s, i) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"][i],
      opens: s.start,
      closes: s.end
    })),
    paymentAccepted: "Cash, Credit Card",
    geo: {
      "@type": "GeoCoordinates",
      latitude: store.store.coords.geo_lat,
      longitude: store.store.coords.geo_lon
    }
  }));
  return JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [organization, ...storesJson]
  });
}
function getFullJsonld(breadcrumbs, stores, host) {
  const breadcrumbsJson = JSON.parse(getBreadcrumbsJsonld(breadcrumbs, host));
  const storesJson = JSON.parse(getStoresJsonld(stores, host));
  const mergedJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      ...breadcrumbsJson["@graph"] || [breadcrumbsJson],
      ...storesJson["@graph"] || [storesJson]
    ]
  };
  return JSON.stringify(mergedJsonLd);
}
export {
  getFullJsonld as a,
  getStoresJsonld as b,
  getBreadcrumbsJsonld as g
};
