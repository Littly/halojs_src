var f = function(r, n) {
  var e = a(r), c = a(n);
  return e != c ? 0 : e == "[object Array]" ? i(r, n) : e == "[object Object]" ? l(r, n) : r === n;
}, a = function(r) {
  return Object.prototype.toString.call(r);
}, i = function(r, n) {
  var e = r.length, c = n.length;
  if (e != c) return 0;
  for (var t = 0; t < e; ++t) {
    var u = r[t], o = n[t];
    if (!f(u, o))
      return 0;
  }
  return 1;
}, l = function(r, n) {
  for (var e in r) {
    var c = r[e], t = n[e];
    if (!f(c, t))
      return 0;
  }
  return 1;
}, s = function(r) {
  var n = a(r);
  if (n == "[object Object]") {
    var e = r.obj1, c = r.obj2, t = a(e), u = a(c);
    if (t == u && t == "[object Object]" || t == "[object Array]")
      f(e, c);
    else if (2 <= arguments.length)
      e = arguments[0], c = arguments[1], t = a(e), u = a(c), (t == u && t == "[object Object]" || t == "[object Array]") && f(e, c);
    else
      throw "compare: parse error!";
  } else
    throw "compare: parse error!";
};
window.$ && ($.compare = s);
export {
  s as default
};
