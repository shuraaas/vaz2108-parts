!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "a003cd65-ea93-4946-9a29-2d584cf8ca87", e._sentryDebugIdIdentifier = "sentry-dbid-a003cd65-ea93-4946-9a29-2d584cf8ca87");
  } catch (e2) {
  }
})();
import { ct as useState, aY as useRuntimeConfig, dd as useCookie, bI as watch, dl as initVarioqubExperiments, bd as computed } from "./entry-BT7JN4QJ.js";
function useVarioqub() {
  const varioqubState = useState("varioqubState", () => ({
    flags: [],
    experiments: "",
    testids: [],
    i: "",
    cookieName: "",
    enable: false
  }));
  const varioqub = useRuntimeConfig().public.varioqub;
  const icookie = useCookie(varioqub.cookieName);
  const flags = computed(() => {
    return varioqubState.value.flags.reduce(
      (acc, cur) => {
        acc[cur.n] = cur.v;
        return acc;
      },
      {}
    );
  });
  const experiments = computed(() => varioqubState.value.experiments);
  const testids = computed(() => varioqubState.value.testids);
  const i = computed(() => varioqubState.value.i);
  const cookieName = computed(() => varioqubState.value.cookieName);
  const clearUserExperimentState = () => {
    varioqubState.value.flags = [];
    varioqubState.value.experiments = "";
    varioqubState.value.testids = [];
    varioqubState.value.i = "";
    {
      localStorage.removeItem("varioqubState");
    }
    icookie.value = null;
  };
  const reloadExperiments = () => initVarioqubExperiments();
  watch(experiments, (newValue) => {
    if (window && window.ym && newValue) {
      window.ym(varioqub.clientId, "experiments", newValue);
    }
  }, { immediate: true });
  return {
    varioqubState,
    flags,
    experiments,
    testids,
    i,
    cookieName,
    clearUserExperimentState,
    reloadExperiments
  };
}
export {
  useVarioqub as u
};
