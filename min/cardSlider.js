var K = (o, h) => () => (h || o((h = { exports: {} }).exports, h), h.exports);
import e from "./prefix.js";
import D from "./isDom.js";
var Q = K((tt, j) => {
  var M = function(o) {
    var h, p, a = "", f = "", S, Y, c = document.documentElement.clientHeight, E, k, C;
    if (typeof o.container == "string") {
      if (h = document.querySelector(o.container), h)
        throw "Container unexist!";
    } else {
      if (!o.container.nodeType || o.container.nodeType != 1)
        throw "Container unexist!";
      h = o.container;
    }
    o.onchange = typeof o.onchange == "function" ? o.onchange : function() {
    }, o.duration = o.duration || 300, o.duration2 = o.duration2 || 100, o.direction = o.direction || "Y", E = !!o.scale, p = o.direction == "Y", p ? (a = "translate3d(0,", f = ",0)") : (a = "translate3d(", f = ",0,0)"), Y = p ? "pageY" : "pageX", k = p ? "center top" : "left center", C = p ? "center bottom" : "right center", c = p ? document.documentElement.clientHeight : document.documentElement.clientWidth;
    var t = (function() {
      for (var n = h.childNodes, u = [], d = 0, y = n.length; d < y; ++d)
        h.childNodes[d].nodeType == 1 && u.push(h.childNodes[d]);
      return u;
    })();
    if (t.length) {
      var m = t.length;
      o.cover = o.cover || 0, o.cover >= m ? o.cover = m - 1 : o.cover < 0 && (o.cover = 0);
      var s = o.cover, r = s + 1, i = s - 1;
      o.infinite && (i < 0 && (i = m - 1), r > m - 1 && (r = 0)), h.parentNode.style.overflow = "hidden", window.addEventListener("resize", function() {
        c = p ? document.documentElement.clientHeight : document.documentElement.clientWidth;
      });
      for (var B, X, z = function(n, u) {
        X = n, B = setTimeout(function() {
          n(), X = n = null;
        }, u);
      }, F = function() {
        clearTimeout(B), typeof X == "function" && X();
      }, w = !1, I = !1, W = function(n) {
        var u = n.targetTouches || n.changedTouches, d = u[0];
        d.pageX, d.pageY, S = d[Y], F();
      }, q = function(n) {
        var u = n.targetTouches || n.changedTouches, d = u[0], y = d[Y], l = y - S;
        t[i].style[e + "transform"] = a + (l - c) + "px" + f, t[r].style[e + "transform"] = a + (l + c) + "px" + f, Z(l);
      }, A = function(n) {
        var u = n.targetTouches || n.changedTouches, d = u[0], y = d[Y], l = y - S;
        s < m - 1 && s > 0 ? (t[i].style[e + "transform"] = a + (l - c) + "px" + f, t[r].style[e + "transform"] = a + (l + c) + "px" + f, Z(l), w = I = !1) : l > 0 ? s == 0 ? (t[s].style[e + "transform"] = a + l / 3 + "px" + f, t[r].style[e + "transform"] = a + c + "px" + f, w = !0) : (t[i].style[e + "transform"] = a + (l - c) + "px" + f, Z(l), I = !1) : l < 0 && (s == m - 1 ? (t[s].style[e + "transform"] = a + l / 3 + "px" + f, t[i].style[e + "transform"] = a + -1 * c + "px" + f, I = !0) : (t[r].style[e + "transform"] = a + (l + c) + "px" + f, Z(l), w = !1));
      }, Z = function(n) {
        E && (n > 0 ? (t[s].style[e + "transform-origin"] = C, t[s].style[e + "transform"] = "scale(" + (1 - 0.2 * Math.abs(n / c)) + ") translateZ(0)") : n < 0 ? (t[s].style[e + "transform-origin"] = k, t[s].style[e + "transform"] = "scale(" + (1 - 0.2 * Math.abs(n / c)) + ") translateZ(0)") : (t[s].style[e + "transform-origin"] = "", t[s].style[e + "transform"] = ""));
      }, b = function(n) {
        var u = n.changedTouches || n.targetTouches, d = u[0], y = d[Y], l = y - S;
        if (l > 0 && l >= o.offset) {
          var x = e + "transform " + o.duration / 1e3 + "s linear";
          t[i].style[e + "transition"] = x, t[i].style[e + "transform"] = a + 0 + "px" + f, E && (t[s].style[e + "transition"] = x, t[s].style[e + "transform"] = "scale(.8,.8) translateZ(0)"), r <= m - 1 && (t[r].style[e + "transform"] = a + c + "px" + f);
          var v = s, T = i, L = r;
          z(function() {
            t[v].style[e + "transition"] = "", t[v].style[e + "transform"] = a + c + "px" + f, t[v].style.zIndex = "1", t[T].style[e + "transition"] = "", t[T].style.zIndex = "0", o.onchange.call(t, v, T);
          }, o.duration), P(-1);
        } else if (l < 0 && -1 * l >= o.offset) {
          var x = e + "transform " + o.duration / 1e3 + "s linear";
          E && (t[s].style[e + "transition"] = x, t[s].style[e + "transform"] = "scale(.8,.8) translateZ(0)"), t[r].style[e + "transition"] = x, t[r].style[e + "transform"] = a + 0 + "px" + f, i >= 0 && (t[i].style[e + "transform"] = a + -1 * c + "px" + f);
          var v = s, T = i, L = r;
          z(function() {
            t[v].style[e + "transition"] = "", t[v].style[e + "transform"] = a + -1 * c + "px" + f, t[v].style.zIndex = "1", t[L].style[e + "transition"] = "", t[L].style.zIndex = "0", o.onchange.call(t, v, L);
          }, o.duration), P(1);
        } else if (l != 0) {
          var x = e + "transform " + o.duration2 / 1e3 + "s linear";
          i >= 0 && (t[i].style[e + "transition"] = x, t[i].style[e + "transform"] = a + -1 * c + "px" + f), E && (t[s].style[e + "transition"] = x, t[s].style[e + "transform"] = "scale(1,1) translateZ(0)"), r <= m - 1 && (t[r].style[e + "transition"] = x, t[r].style[e + "transform"] = a + c + "px" + f);
          var v = s, T = i, L = r;
          z(function() {
            H || (t[v].style[e + "transition"] = ""), i >= 0 && (t[T].style[e + "transition"] = ""), r <= m - 1 && (t[L].style[e + "transition"] = "");
          }, o.duration2);
        }
      }, H = !1, N = function(n) {
        w || I ? (t[s].style[e + "transition"] = e + "transform " + o.duration2 / 1e3 + "s linear", t[s].style[e + "transform"] = a + 0 + "px" + f, z(function() {
          w = I = !1, t[s].style[e + "transition"] = "";
        }, o.duration2)) : b(n);
      }, P = function(n) {
        s = s + n, i = s - 1, r = s + 1, o.infinite && (s >= m ? (s = 0, i = m - 1, r = 1) : s == m - 1 ? r = 0 : s < 0 ? (s = m - 1, i = s - 1, r = 0) : s == 0 && (i = m - 1));
      }, R = function() {
        for (var n = 0, u = t.length; n < u; ++n)
          t[n].addEventListener("touchstart", W), o.infinite ? (t[n].addEventListener("touchmove", q), t[n].addEventListener("touchend", b), t[n].addEventListener("touchcancel", b)) : (t[n].addEventListener("touchmove", A), t[n].addEventListener("touchend", N), t[n].addEventListener("touchcancel", N));
      }, G = function() {
        for (var n = 0, u = t.length; n < u; ++n)
          t[n].removeEventListener("touchstart", W), o.infinite ? (t[n].removeEventListener("touchmove", q), t[n].removeEventListener("touchend", b), t[n].removeEventListener("touchcancel", b)) : (t[n].removeEventListener("touchmove", A), t[n].removeEventListener("touchend", N), t[n].removeEventListener("touchcancel", N));
      }, O = 0, J = t.length; O < J; ++O)
        t[O].style.cssText = "position:absolute; left:0; top:0; width:100%; height:100%; " + (o.cover == O ? " z-index:0;" : e + "transform:" + a + c + "px" + f + "; z-index:1;");
      R();
      var _ = {};
      return _.lock = function() {
        G();
      }, _.unlock = function() {
        R();
      }, _.move = function(n) {
        if (n = parseInt(n) || 0, n != s && (n >= 0 || n <= m - 1)) {
          var u = e + "transform " + o.duration / 1e3 + "s linear", d = n > s ? -1 : 1;
          o.infinite && (d = t[n].style[e + "transform"].indexOf("-") >= 0 ? 1 : -1), console.log(d), E && (d == -1 ? t[s].style[e + "transform-origin"] = k : t[s].style[e + "transform-origin"] = C, t[s].style[e + "transition"] = u, t[s].style[e + "transform"] = "scale(.8,.8) translateZ(0)"), t[n].style[e + "transition"] = u, t[n].style[e + "transform"] = a + 0 + "px" + f, H = !0;
          var y = s, l = n;
          z(function() {
            H = !1, t[y].style[e + "transition"] = "", t[y].style[e + "transform-origin"] = "", t[y].style[e + "transform"] = "", t[y].style.zIndex = 1, t[y].style[e + "transform"] = a + d * c + "px" + f, t[l].style[e + "transition"] = "", t[l].style.zIndex = 0, o.onchange.call(t, y, l);
          }, o.duration), o.infinite ? (s = n, i = s - 1, r = s + 1, i < 0 && (i = m - 1), r > m - 1 && (r = 0)) : (s = n, i = s - 1, r = s + 1);
        }
      }, _;
    }
  };
  j.exports = function(o) {
    if (D(this))
      o.container = this, M(o);
    else if (Object.prototype.toString.call(this) == "[object Array]")
      for (var h = 0, p = this.length; h < p; ++p)
        o.container = this[h], D(this[h]) && M(o);
    else
      M(o);
  };
  window.$ && ($.cardSlider = $.fn.cardSlider = j.exports);
});
export default Q();
