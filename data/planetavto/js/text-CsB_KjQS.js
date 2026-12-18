!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "224ccace-8ea8-48e9-97d3-7153e37702db", e._sentryDebugIdIdentifier = "sentry-dbid-224ccace-8ea8-48e9-97d3-7153e37702db");
  } catch (e2) {
  }
})();
function currency(value) {
  if (value === void 0 || value === null) {
    return "";
  }
  return +value > 9999 ? Number(value).toLocaleString() + " ₽" : value.toString() + " ₽";
}
function uppercaseFirstLetter(value) {
  if (!value) {
    return "";
  }
  return value.split("")[0].toUpperCase() + value.split("").slice(1).join("").toLowerCase();
}
function declOfNum(number, words) {
  return words[number % 100 > 4 && number % 100 < 20 ? 2 : [2, 0, 1, 1, 1, 2][number % 10 < 5 ? Math.abs(number) % 10 : 5]];
}
function getNumEnding(count) {
  const num = count > 100 ? count % 100 : count;
  if (num > 20) {
    switch (num.toString().slice(-1)) {
      case "1":
        return "";
      case "2":
        return "а";
      case "3":
        return "а";
      case "4":
        return "а";
      default:
        return "ов";
    }
  } else {
    switch (num) {
      case 1:
        return "";
      case 2:
        return "а";
      case 3:
        return "а";
      case 4:
        return "а";
      default:
        return "ов";
    }
  }
}
function getDayEning(number) {
  if (number > 10 && [11, 12, 13, 14].includes(number % 100)) {
    return "дней";
  }
  const last_num = number % 10;
  if (last_num === 1) {
    return "день";
  }
  if ([2, 3, 4].includes(last_num)) {
    return "дня";
  }
  if ([5, 6, 7, 8, 9, 0].includes(last_num)) {
    return "дней";
  }
}
function beautyPrice(price) {
  return new Intl.NumberFormat("ru-RU", {
    style: "currency",
    currency: "RUB",
    maximumFractionDigits: 0,
    minimumFractionDigits: 0
  }).format(price);
}
export {
  getNumEnding as a,
  beautyPrice as b,
  currency as c,
  declOfNum as d,
  getDayEning as g,
  uppercaseFirstLetter as u
};
