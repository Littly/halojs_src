if (window.localStorage) {
  var o = location.protocol + "//" + location.host + location.pathname + location.search;
  window.onunload = function() {
    var n = document.body.scrollTop;
    localStorage[o] = n;
  };
  var e = parseInt(localStorage[o]) || 0;
  if (e) {
    var t = document.createElement("div"), a = document.documentElement.clientHeight || document.body.clientHeight;
    t.style.cssText = "position:absolute; width:1px; height:1px; left:1px; top:" + (e + a - 1) + "px;", document.body.appendChild(t);
  }
  document.body.scrollTop = e, delete localStorage[o];
}
const l = void 0;
export {
  l as default
};
