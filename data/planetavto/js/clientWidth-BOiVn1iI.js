!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "8de6bc08-d39b-4f90-9b9c-cf6973a6201e", e._sentryDebugIdIdentifier = "sentry-dbid-8de6bc08-d39b-4f90-9b9c-cf6973a6201e");
  } catch (e2) {
  }
})();
import { bi as onMounted, cc as onUnmounted, bp as ref } from "./entry-BT7JN4QJ.js";
function useClientWidth() {
  const clientWidth = ref(null);
  const windowWidth = ref(null);
  const isMobileScreen = ref(false);
  const isTabletScreen = ref(false);
  const isSmallDesktopScreen = ref(false);
  const isSmallMobileScreen = ref(false);
  const isClient = ref(false);
  const onResize = () => {
    clientWidth.value = document.documentElement.clientWidth;
    windowWidth.value = window.innerWidth;
    isSmallMobileScreen.value = windowWidth.value < 475;
    isMobileScreen.value = windowWidth.value < 768;
    isTabletScreen.value = windowWidth.value < 1024;
    isSmallDesktopScreen.value = windowWidth.value < 1280;
  };
  onMounted(() => {
    if (typeof window !== "undefined") {
      isClient.value = true;
      window.addEventListener("resize", onResize);
      onResize();
    }
  });
  onUnmounted(() => {
    if (typeof window !== "undefined") {
      window.removeEventListener("resize", onResize);
    }
  });
  return {
    clientWidth,
    windowWidth,
    isMobileScreen,
    isTabletScreen,
    isSmallDesktopScreen,
    isSmallMobileScreen,
    isClient
  };
}
export {
  useClientWidth as u
};
