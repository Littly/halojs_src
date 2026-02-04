import T from "./prefix.js";
var L = function(r, l, c) {
  c = c || 1, r = typeof r > "u" ? 1 : r;
  for (var v = function(f) {
    var t = f.offsetParent;
    if (t == null) return -1;
    for (var a = f.offsetTop; t.tagName != "BODY" && t.tagName != "HTML"; )
      a += t.offsetTop, t = t.offsetParent;
    return a * c;
  }, w = window.screen.height, p = function() {
    window.addEventListener("scroll", u);
  }, y = function() {
    window.removeEventListener("scroll", u);
  }, u = function() {
    for (var f = document.body.scrollTop || document.documentElement.scrollTop || window.HALO_ST || 0, t = 0, a = n.length; t < a; ++t)
      f + l >= n[t][0] && (n[t][2] || (function(d) {
        var s = n[d][3];
        e[s].onload = e[s].onerror = function() {
          typeof i.load_change == "function" && i.load_change(e[s]), ++g == a && y(), r && (this.style.opacity = "1");
        }, n[d][2] = 1, e[s].src = n[d][1];
      })(t));
  }, g = 0, e = document.querySelectorAll("[halo-data-ez]"), n = [], o = 0, m = e.length; o < m; ++o) {
    var h = v(e[o]);
    h < 0 || (n.push([h, e[o].getAttribute("halo-data-ez"), 0, o]), e[o].removeAttribute("halo-data-ez"), r && (e[o].style.opacity = 0, e[o].style[T + "transition"] = "opacity .6s linear"));
  }
  l = l || 0, l += w, u(), p();
  var i = {};
  return i;
};
window.$ && ($.ezLoader = L);
export {
  L as default
};
