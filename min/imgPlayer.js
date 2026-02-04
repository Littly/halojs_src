import n from "./prefix.js";
import Z from "./klass.js";
import B from "./stylesheet.js";
import ae from "./css.js";
import A from "./isDom.js";
var D = Z.addClass, Y = Z.removeClass;
B.add(".halo_page_drag_keep{" + n + "transition:" + n + "transform .2s linear;}");
B.add(".halo_page_drag_h_keep{" + n + "transition:" + n + "transform .2s linear;}");
B.add(".halo_page_drag_restore{" + n + "transition:" + n + "transform .1s linear;}");
var se = function(c) {
  if (typeof c > "u")
    throw "imgPlayer: takes no arguments, expected 1";
  if (typeof c != "object")
    throw "imgPlayer: takes bad arguments, expected object";
  var i = c.selector, h = c.motion, j = c.showNumList;
  if (i) {
    if (typeof i == "string") {
      var ee = i;
      if (i = document.querySelector(i), !A(i))
        throw "imgPlayer: '" + ee + "' is invalid!";
    }
  } else if (A(this))
    i = this;
  else if (A(this[0]))
    i = this[0];
  else
    throw "imgPlayer: 'this' isn't a HTMLDivElement!";
  typeof j > "u" && (j = !0), h = h || "X", h = h.toUpperCase();
  var G = ae(i, "positon");
  (G == "static" || !G) && (i.style.position = "relative");
  var l = document.createElement("div");
  l.style.cssText = "position:absolute; width:100%; height:100%; left:0; top:0;";
  for (var w = i.childNodes, m = 0, e = []; w.length; )
    w[0].nodeType == 1 && (w[0].style.cssText = "position:absolute; width:100%; height:100%; overflow:hidden; left:0; top:0; " + (m == 0 ? "display:block;" : " display:none;"), ++m, e.push(w[0])), l.appendChild(w[0]);
  if (i.appendChild(l), !(m <= 1)) {
    var I = { move: function() {
    } };
    if (j) {
      var H = document.createElement("div"), J = "border:1px solid rgba(0,0,0,.3); background-color:rgba(255,255,255,.3);", te = "position:relative; display:inline-block; width:8px; height:8px; overflow:hidden; border-radius:5px;", K = "border:1px solid rgba(0,0,0,0); background-color:#e62548;", E = [];
      H.style.cssText = "position:absolute; width:auto; height:10px; text-align:center; left:0; bottom:10px; left:50%; " + n + "transform:translate(-50%,0);";
      for (var S = 0; S < m; ++S) {
        var q = document.createElement("i");
        q.style.cssText = te + (S == 0 ? K : J + " margin-left:8px;"), H.appendChild(q), E.push(q);
      }
      i.appendChild(H), I.move = function(t, f) {
        E[t] && (E[t].style.cssText += J), E[f] && (E[f].style.cssText += K);
      };
    }
    var P = h == "X" ? "halo_page_drag_h_keep" : "halo_page_drag_keep", C = "halo_page_drag_restore", y = function(t) {
      return t >= 0 ? t % m : m + t % m;
    }, u = !1, F = 0, U = 0, o = 0, _ = y(-1), b = y(1), r = 0, d = "none", v = "none", L = "none", a, g = !1, W = function(t) {
      if (x && clearTimeout(x), !s.stop && (g = !0, !u)) {
        var f = t.changedTouches || t.targetTouches;
        F = f[0].pageX, U = f[0].pageY;
      }
    }, z = function(t) {
      if (!s.stop && (g = !0, !u)) {
        var f = t.changedTouches || t.targetTouches, X = f[0].pageX, Q = f[0].pageY;
        if (d == "none") {
          var R = X - F, V = Q - U;
          if (Math.abs(R) == Math.abs(V)) {
            t.preventDefault(), t.stopPropagation();
            return;
          } else Math.abs(R) > Math.abs(V) ? d = "X" : d = "Y";
          if (h != d) {
            l.removeEventListener("touchstart", W, !1), l.removeEventListener("touchmove", z, !1), l.removeEventListener("release", k, !1), l.addEventListener("touchend", N, !1), l.addEventListener("touchcancel", N, !1);
            return;
          }
        }
        t.stopPropagation(), t.preventDefault(), h == "X" ? (r = X - F, e[o].style[n + "transform"] = "translate3d(" + r + "px,0,0)") : (r = Q - U, e[o].style[n + "transform"] = "translate3d(0," + r + "px,0)"), r > 0 ? v = d == "X" ? "right" : "up" : r < 0 ? v = d == "X" ? "left" : "down" : v = "none", v != L && (r > 0 ? (d == "X" ? e[_].style.left = "-100%" : e[_].style.top = "-100%", e[_].style.display = "block", e[b].style.display = "none", a = _) : r < 0 && (d == "X" ? e[b].style.left = "100%" : e[b].style.top = "100%", e[b].style.display = "block", e[_].style.display = "none", a = b), L = v), h == "X" ? e[a].style[n + "transform"] = "translate3d(" + r + "px,0,0)" : e[a].style[n + "transform"] = "translate3d(0," + r + "px,0)", s.ondrag && s.ondrag(r, o, a);
      }
    }, k = function(t) {
      if (!s.stop && (s.auto && T(), !u)) {
        u = !0;
        var f = Math.abs(r), X = f < 30;
        s.release && s.release(X, o, a), X && f != 0 ? (D(e[o], C), D(e[a], C), e[a].style[n + "transform"] = e[o].style[n + "transform"] = "translate3d(0,0,0)", setTimeout(function() {
          Y(e[o], C), Y(e[a], C), e[a].style.display = "none", r = 0, d = "none", v = "none", L = "none", u = !1, g = !1;
        }, 200)) : f != 0 ? O() : (u = !1, g = !1);
      }
    }, O = function() {
      D(e[o], P), D(e[a], P), p = r > 0 ? "" : "-", h == "X" ? e[a].style[n + "transform"] = e[o].style[n + "transform"] = "translate3d(" + p + e[o].offsetWidth + "px,0,0)" : e[a].style[n + "transform"] = e[o].style[n + "transform"] = "translate3d(0," + p + e[o].offsetHeight + "px,0)", setTimeout(function() {
        Y(e[o], P), Y(e[a], P), r = 0, d = "none", v = "none", L = "none", u = !1, g = !1, e[o].style.display = "none", typeof s.onchange == "function" && s.onchange(o, a), I.move(o, a), o = a, _ = y(o - 1), b = y(o + 1), e[o].style.cssText = "position:absolute; width:100%; height:100%; overflow:hidden; left:0; top:0;";
      }, 300);
    }, M = function(t) {
      if (!(u || g)) {
        if (t == o) {
          typeof s.onchange == "function" && s.onchange(o, t);
          return;
        }
        u = !0, a = t, O();
      }
    }, N = function(t) {
      r = 0, d = "none", v = "none", L = "none", u = !1, g = !1, this.removeEventListener("touchend", N, !1), this.removeEventListener("touchcancel", N, !1), this.addEventListener("touchstart", W, !1), this.addEventListener("touchmove", z, !1), this.addEventListener("touchend", k, !1), this.addEventListener("touchcancel", k, !1), s.auto && T();
    }, T = function() {
      x = setTimeout(function() {
        var t = y(o + 1);
        e[t].style.cssText = "position:absolute; width:100%; height:100%; overflow:hidden; left:100%; top:0;", setTimeout(function() {
          s.auto && M(t);
        }, 60), T();
      }, s.duration);
    }, x, oe = function() {
      var t = y(o - 1);
      e[t].style.cssText = "position:absolute; width:100%; height:100%; overflow:hidden; left:100%; top:0; " + n + "transform:translate3d(0,0,0)", x && clearTimeout(x), setTimeout(function() {
        M(t), setTimeout(function() {
          s.auto && T();
        }, 300);
      }, 60);
    }, ne = function() {
      var t = y(o + 1);
      e[t].style.cssText = "position:absolute; width:100%; height:100%; overflow:hidden; left:-100%; top:0; " + n + "transform:translate3d(0,0,0)", x && clearTimeout(x), setTimeout(function() {
        r = 1, M(t), setTimeout(function() {
          s.auto && T();
        }, 300);
      }, 60);
    };
    l.addEventListener("touchstart", W, !1), l.addEventListener("touchmove", z, !1), l.addEventListener("touchend", k, !1), l.addEventListener("touchcancel", k, !1);
    var s = { move: M, prev: oe, next: ne, autoPlay: typeof c.autoPlay > "u" ? 1 : c.autoPlay, duration: c.duration || 4e3, totalPage: m };
    return T(), s;
  }
};
window.$ && ($.fn.imgPlayer = se);
export {
  se as default
};
