var f = function(n) {
  var r = n.length;
  if (r <= 0) return n;
  r = parseInt(r) || 0;
  var o = [], d = [], e = n.length, a = e;
  r <= 0 && (r = e);
  for (var t = 0; t < e; ++t) o[t] = t;
  for (; a > 0 && r; ) {
    var l = parseInt(Math.random() * a);
    d[e - a] = n[o.splice(l, 1)], --a, --r;
  }
  return d;
};
window.$ && ($.randomSort = f);
export {
  f as default
};
