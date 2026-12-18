!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "0449615b-09eb-4239-8adb-d77ee2c1f828", e._sentryDebugIdIdentifier = "sentry-dbid-0449615b-09eb-4239-8adb-d77ee2c1f828");
  } catch (e2) {
  }
})();
import { dW as useIntervalFn, bd as computed, bp as ref } from "./entry-BT7JN4QJ.js";
const pad2 = (n) => String(n).padStart(2, "0");
const pad3 = (n) => String(n).padStart(3, "0");
const formatRemaining = (ms, format) => {
  const safeMs = Math.max(0, ms);
  const totalSeconds = Math.ceil(safeMs / 1e3);
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor(totalSeconds % 3600 / 60);
  const s = totalSeconds % 60;
  const msInSecond = totalSeconds <= 0 ? 0 : safeMs % 1e3;
  const dict = {
    hh: pad2(h),
    mm: pad2(m),
    ss: pad2(s),
    ms: pad3(msInSecond)
  };
  return format.replace(/ms|hh|mm|ss|h|m|s/g, (t) => {
    if (t === "h") return String(h);
    if (t === "m") return String(m);
    if (t === "s") return String(s);
    return dict[t];
  });
};
const useTimer = ({
  /** Duration in milliseconds. */
  time,
  step = 250,
  format = "hh:mm:ss"
}) => {
  const endAt = ref(null);
  const remainingMs = ref(time);
  const started = ref(false);
  const finished = ref(false);
  const countdown = computed(() => {
    if (!started.value) return "";
    if (finished.value) return "";
    return formatRemaining(remainingMs.value, format);
  });
  const tick = () => {
    if (endAt.value == null) {
      remainingMs.value = time;
      return;
    }
    const ms = endAt.value - Date.now();
    remainingMs.value = ms;
    if (ms <= 0) {
      remainingMs.value = 0;
      endAt.value = null;
      finished.value = true;
      pause();
    }
  };
  const { pause, resume } = useIntervalFn(tick, step, { immediate: false });
  const stop = () => {
    endAt.value = null;
    remainingMs.value = 0;
    started.value = false;
    finished.value = false;
    pause();
  };
  const start = (newTime) => {
    if (newTime) {
      remainingMs.value = newTime;
    }
    endAt.value = Date.now() + remainingMs.value;
    started.value = true;
    finished.value = false;
    tick();
    resume();
  };
  return { countdown, start, pause, stop };
};
export {
  useTimer as u
};
