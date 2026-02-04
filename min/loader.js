var l = function(e) {
  if (!(typeof e > "u"))
    for (var r = e.source || [], f = e.onchange || function() {
    }, u = e.complete || function() {
    }, n = r.length, c = 0, a = 0, o = 0; o < n; ++o)
      ~(function(d) {
        var t = new Image();
        t.onload = t.onerror = function() {
          a = ++c / n * 100 + "%", f(a), c == n && u();
        }, t.src = r[d];
      })(o);
};
window.$ && ($.loader = l);
export {
  l as default
};
