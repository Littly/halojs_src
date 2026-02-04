var e = (function() {
  var t = document.createElement("div");
  return t.style.cssText = "-webkit-transition:all .1s; -moz-transition:all .1s; -o-transition:all .1s; -ms-transition:all .1s; transition:all .1s;", t.style.webkitTransition ? "-webkit-" : t.style.MozTransition ? "-moz-" : t.style.oTransition ? "-o-" : t.style.msTransition ? "-ms-" : "";
})();
window.$ && ($.prefix = e);
export {
  e as default
};
