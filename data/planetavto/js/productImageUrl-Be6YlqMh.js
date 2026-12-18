!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "f7a2e8dc-07ce-4ebe-bffa-b1bd7cd36675", e._sentryDebugIdIdentifier = "sentry-dbid-f7a2e8dc-07ce-4ebe-bffa-b1bd7cd36675");
  } catch (e2) {
  }
})();
import { aY as useRuntimeConfig, bd as computed } from "./entry-BT7JN4QJ.js";
const useProductImageUrl = (image, giftImage) => {
  const defaultImage = "/images/goods/default.svg";
  const imgUrl = useRuntimeConfig().public.imgUrl;
  const url = computed(() => {
    if (image && Object.values(image)?.length) {
      return `${imgUrl}/${image.full_size}`;
    } else {
      return defaultImage;
    }
  });
  const useProductIcon = (size) => {
    let res;
    do {
      res = image?.[`icon_${size}`];
      size *= 2;
    } while (!res && size <= 128);
    return res ? imgUrl + "/" + res : url.value;
  };
  const useGiftIcon = (size) => {
    let res;
    do {
      res = giftImage?.[`icon_${size}`];
      size *= 2;
    } while (!res && size <= 128);
    return res ? imgUrl + "/" + res : url.value;
  };
  return { url, useProductIcon, useGiftIcon };
};
export {
  useProductImageUrl as u
};
