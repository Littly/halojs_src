var t = typeof HTMLElement == "object" ? function(e) {
  return e instanceof HTMLElement;
} : function(e) {
  return e && typeof e == "object" && e.nodeType === 1 && typeof e.nodeName == "string";
};
window.$ && ($.isDom = t);
export {
  t as default
};
