!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "9f932305-ffc4-4c49-9804-87c428e64e03", e._sentryDebugIdIdentifier = "sentry-dbid-9f932305-ffc4-4c49-9804-87c428e64e03");
  } catch (e2) {
  }
})();
const getParentNode = (nodelist, id) => {
  let found = null;
  for (let node of nodelist) {
    if (node.id === id) return node;
    if (node.children && node.children.length > 0) {
      found = getParentNode(node.children, id);
      if (found !== null) {
        return found;
      }
    }
  }
  return found;
};
const isAutoPartsCategory = (autoPartsTree, id) => {
  let found = false;
  for (let node of autoPartsTree) {
    if (node.id === id) return true;
    if (node.children && node.children.length > 0) {
      found = isAutoPartsCategory(node.children, id);
      if (found) return found;
    }
  }
  return found;
};
export {
  getParentNode as g,
  isAutoPartsCategory as i
};
