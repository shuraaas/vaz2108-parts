!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "645242aa-8cef-4aec-bb03-b90fcc56cff2", e._sentryDebugIdIdentifier = "sentry-dbid-645242aa-8cef-4aec-bb03-b90fcc56cff2");
  } catch (e2) {
  }
})();
import { dm as useClipboard, d5 as useErrorsAlertsStore } from "./entry-BT7JN4QJ.js";
function useClipboardWithAlert() {
  const addAlert = (alert) => useErrorsAlertsStore().addAlert(alert);
  const { copy, isSupported } = useClipboard();
  function parseClipboardError(error) {
    const errorMap = {
      "NotAllowedError": "Разрешение на доступ к буферу обмена отклонено",
      "SecurityError": "Доступ заблокирован по соображениям безопасности",
      "UnknownError": "Неизвестная ошибка при копировании"
    };
    return errorMap[error.name] || `Ошибка копирования: ${error.message}`;
  }
  async function copyWithAlert(source, alertText = {
    error: "Не скопировано, произошла ошибка",
    success: "Cкопировано в буфер обмена"
  }) {
    if (!isSupported) {
      addAlert({ text: "Clipboard API не поддерживается в вашем браузере" });
      return;
    }
    try {
      await copy(source);
      addAlert({ text: alertText?.success });
    } catch (err) {
      addAlert({ text: alertText?.error, type: 2 });
      console.error(parseClipboardError(err));
    }
  }
  return {
    copyWithAlert
  };
}
export {
  useClipboardWithAlert as u
};
