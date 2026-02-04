var J = (s, m) => () => (m || s((m = { exports: {} }).exports, m), m.exports);
import e from "./prefix.js";
import M from "./isDom.js";
import K from "./stylesheet.js";
var Q = J((et, q) => {
  var j = function(s) {
    var m, L, r = "", i = "", H, T, d = document.documentElement.clientHeight;
    if (typeof s.container == "string") {
      if (m = document.querySelector(s.container), !m)
        throw "Container unexist!";
    } else {
      if (!s.container.nodeType || s.container.nodeType != 1)
        throw "Container unexist!";
      m = s.container;
    }
    s.onchange = typeof s.onchange == "function" ? s.onchange : function() {
    }, s.duration = s.duration || 300, s.duration2 = s.duration2 || 100, s.direction = s.direction || "Y", L = s.direction == "Y", L ? (r = "translate3d(0,", i = ",0)") : (r = "translate3d(", i = ",0,0)"), T = L ? "pageY" : "pageX", d = L ? document.documentElement.clientHeight : document.documentElement.clientWidth;
    var t = (function() {
      for (var o = m.childNodes, l = [], u = 0, y = o.length; u < y; ++u)
        m.childNodes[u].nodeType == 1 && l.push(m.childNodes[u]);
      return l;
    })();
    if (t.length) {
      for (var h = t.length, v = [], p = 0; p < h; ++p) {
        var I = t[p].querySelector("[halo-slider-speed]");
        I ? v[p] = [I, parseFloat(I.getAttribute("halo-slider-speed")) || 1] : v[p] = void 0;
      }
      s.cover = s.cover || 0, s.cover >= h ? s.cover = h - 1 : s.cover < 0 && (s.cover = 0);
      var n = s.cover, f = n + 1, c = n - 1;
      s.infinite && (c < 0 && (c = h - 1), f > h - 1 && (f = 0)), K.add("[HALOSLIDER] > *{" + e + "transform:translateZ(0);}"), m.style.cssText += "width:100%; height:100%; overflow:hidden;", m.parentNode.style.overflow = "hidden", window.addEventListener("resize", function() {
        d = L ? document.documentElement.clientHeight : document.documentElement.clientWidth;
      });
      for (var R, k, w = function(o, l) {
        k = o, R = setTimeout(function() {
          o(), k = o = null;
        }, l);
      }, P = function() {
        clearTimeout(R), typeof k == "function" && k();
      }, _ = !1, Y = !1, W = function(o) {
        var l = o.targetTouches || o.changedTouches, u = l[0];
        u.pageX, u.pageY, H = u[T], P();
      }, z = function(o) {
        var l = o.targetTouches || o.changedTouches, u = l[0], y = u[T], a = y - H;
        t[c].style[e + "transform"] = r + (a - d) + "px" + i, t[n].style[e + "transform"] = r + a + "px" + i, t[f].style[e + "transform"] = r + (a + d) + "px" + i, X(n, a);
      }, B = function(o) {
        var l = o.targetTouches || o.changedTouches, u = l[0], y = u[T], a = y - H;
        n < h - 1 && n > 0 ? (t[c].style[e + "transform"] = r + (a - d) + "px" + i, t[n].style[e + "transform"] = r + a + "px" + i, t[f].style[e + "transform"] = r + (a + d) + "px" + i, X(n, a), _ = Y = !1) : a > 0 ? n == 0 ? (t[n].style[e + "transform"] = r + a / 3 + "px" + i, t[f].style[e + "transform"] = r + d + "px" + i, X(n, a), _ = !0) : (t[c].style[e + "transform"] = r + (a - d) + "px" + i, t[n].style[e + "transform"] = r + a + "px" + i, Y = !1) : a < 0 && (n == h - 1 ? (t[n].style[e + "transform"] = r + a / 3 + "px" + i, t[c].style[e + "transform"] = r + -1 * d + "px" + i, X(n, a / 3), Y = !0) : (t[n].style[e + "transform"] = r + a + "px" + i, t[f].style[e + "transform"] = r + (a + d) + "px" + i, X(n, a), _ = !1));
      }, X = function(o, l) {
        if (!(!v[o] || !l)) {
          var u = v[o][0], y = v[o][1];
          l >= 0 ? u.style[e + "transform"] = "translate3d(0,0,0)" : u.style[e + "transform"] = "translate3d(0," + l * (y - 1) + "px,0)";
        }
      }, S = function(o) {
        var l = o.changedTouches || o.targetTouches, u = l[0], y = u[T], a = y - H;
        if (a > 0 && a >= s.offset) {
          var x = e + "transform " + s.duration / 1e3 + "s linear";
          t[n].style[e + "transition"] = x, t[c].style[e + "transition"] = x, t[c].style[e + "transform"] = r + 0 + "px" + i, t[n].style[e + "transform"] = r + d + "px" + i, f <= h - 1 && (t[f].style[e + "transform"] = r + d + "px" + i);
          var E = n, b = c, N = f;
          w(function() {
            t[E].style[e + "transition"] = t[b].style[e + "transition"] = "", s.onchange.call(t, E, b);
          }, s.duration), D(-1);
        } else if (a < 0 && -1 * a >= s.offset) {
          var x = e + "transform " + s.duration / 1e3 + "s linear";
          t[n].style[e + "transition"] = x, t[n].style[e + "transform"] = r + -1 * d + "px" + i, t[f].style[e + "transition"] = x, t[f].style[e + "transform"] = r + 0 + "px" + i, c >= 0 && (t[c].style[e + "transform"] = r + -1 * d + "px" + i);
          var E = n, b = c, N = f;
          w(function() {
            t[E].style[e + "transition"] = t[N].style[e + "transition"] = "", v[E] && (v[E][0].style[e + "transform"] = r + "0px" + i), s.onchange.call(t, E, N);
          }, s.duration), D(1);
        } else if (a != 0) {
          var x = e + "transform " + s.duration2 / 1e3 + "s linear";
          c >= 0 && (t[c].style[e + "transition"] = x, t[c].style[e + "transform"] = r + -1 * d + "px" + i), t[n].style[e + "transition"] = x, t[n].style[e + "transform"] = r + 0 + "px" + i, f <= h - 1 && (t[f].style[e + "transition"] = x, t[f].style[e + "transform"] = r + d + "px" + i), v[n] && (v[n][0].style[e + "transition"] = x, v[n][0].style[e + "transform"] = r + "0px" + i);
          var E = n, b = c, N = f;
          w(function() {
            O || (t[E].style[e + "transition"] = ""), c >= 0 && (t[b].style[e + "transition"] = ""), f <= h - 1 && (t[N].style[e + "transition"] = ""), v[n] && (v[n][0].style[e + "transition"] = "");
          }, s.duration2);
        }
      }, O = !1, A = function(o) {
        if (_ || Y) {
          var l = e + "transform " + s.duration2 / 1e3 + "s linear";
          t[n].style[e + "transition"] = l, t[n].style[e + "transform"] = r + 0 + "px" + i, v[n] && (v[n][0].style[e + "transition"] = l, v[n][0].style[e + "transform"] = r + "0px" + i), w(function() {
            _ = Y = !1, t[n].style[e + "transition"] = "", v[n] && (v[n][0].style[e + "transition"] = "");
          }, s.duration2);
        } else
          S(o);
      }, D = function(o) {
        n = n + o, c = n - 1, f = n + 1, s.infinite && (n >= h ? (n = 0, c = h - 1, f = 1) : n == h - 1 ? f = 0 : n < 0 ? (n = h - 1, c = n - 1, f = 0) : n == 0 && (c = h - 1));
      }, F = function() {
        for (var o = 0, l = t.length; o < l; ++o)
          t[o].addEventListener("touchstart", W), s.infinite ? (t[o].addEventListener("touchmove", z), t[o].addEventListener("touchend", S), t[o].addEventListener("touchcancel", S)) : (t[o].addEventListener("touchmove", B), t[o].addEventListener("touchend", A), t[o].addEventListener("touchcancel", A));
      }, Z = function() {
        for (var o = 0, l = t.length; o < l; ++o)
          t[o].removeListener("touchstart", W), s.infinite ? (t[o].removeListener("touchmove", z), t[o].removeListener("touchend", S), t[o].removeListener("touchcancel", S)) : (t[o].removeListener("touchmove", B), t[o].removeListener("touchend", A), t[o].removeListener("touchcancel", A));
      }, p = 0, G = t.length; p < G; ++p)
        t[p].style.cssText = "position:absolute; left:0; top:0; width:100%; height:100%; overflow:hidden; " + (s.cover == p ? "" : e + "transform:" + r + d + "px" + i);
      F();
      var C = {};
      return C.lock = function() {
        Z();
      }, C.unlock = function() {
        F();
      }, C.move = function(o) {
        if (o = parseInt(o) || 0, o >= 0 || o <= h - 1) {
          var l = e + "transform " + s.duration / 1e3 + "s linear", u = o > n ? -1 : 1;
          s.infinite && (u = t[o].style[e + "transform"].indexOf("-") >= 0 ? 1 : -1), t[n].style[e + "transition"] = l, t[n].style[e + "transform"] = r + u * d + "px" + i, t[o].style[e + "transition"] = l, t[o].style[e + "transform"] = r + 0 + "px" + i, O = !0;
          var y = n, a = o;
          w(function() {
            O = !1, t[y].style[e + "transition"] = t[a].style[e + "transition"] = "", s.onchange.call(t, y, a);
          }, s.duration), s.infinite ? (n = o, c = n - 1, f = n + 1, c < 0 && (c = h - 1), f > h - 1 && (f = 0)) : (n = o, c = n - 1, f = n + 1);
        }
      }, C;
    }
  };
  q.exports = function(s) {
    if (M(this))
      s.container = this, j(s);
    else if (Object.prototype.toString.call(this) == "[object Array]")
      for (var m = 0, L = this.length; m < L; ++L)
        s.container = this[m], M(this[m]) && j(s);
    else
      j(s);
  };
  window.$ && ($.parallaxSlider = q.exports);
});
export default Q();
