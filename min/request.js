var o = (function() {
  var t = location.search, r = {};
  if (t) {
    var s = t.replace(/^\?/, ""), e = s.split("&");
    for (i in e) {
      var a = e[i].split("=");
      r[a[0]] = a[1] || "";
    }
  }
  return function(n) {
    return typeof n == "string" ? r[n] : r;
  };
})();
window.$ && ($.request = o);
export {
  o as default
};
