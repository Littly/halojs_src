var f = function(n, e) {
  var r = n.k, t = n.v, s = /^[a-z0-9\_\-\%\.\!\|]+$/i;
  return !r || !t || !s.test(r) || !s.test(t) ? "" : e ? "&" + r + "=" + t : "?" + r + "=" + t;
}, o = function(n) {
  var e = n.url || "", r = "", t = e.indexOf("#"), s = n.kvs || [], a = Object.prototype.toString.call(n.kvs), i = "";
  if (a === "[object Array]")
    for (var u = 0, l = s.length; u < l; ++u)
      i += f(s[u], u == 0 ? e.indexOf("?") > -1 : 1);
  else a === "[object Object]" && (i += f(s, e.indexOf("?") > -1));
  return t > -1 && (r = e.substring(t, e.length), e = e.substring(0, t)), i = e + i + r, i;
};
window.$ && ($.urlAppend = f);
export {
  o as default
};
