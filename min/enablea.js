var p = window.TouchEvent.prototype.preventDefault, u = "", c = -1, o = -1;
window.TouchEvent.prototype.preventDefault = function() {
  (this.type == "touchstart" || this.type == "touchmove" || this.type == "touchend" || this.type == "touchcancel") && (u = this.type), p.apply(this, arguments);
};
document.body.addEventListener("touchstart", v, !0);
document.body.addEventListener("touchend", r, !0);
document.body.addEventListener("touchcancel", r, !0);
function v(t) {
  var e = t.targetTouches || t.changedTouches || [], n = e[0];
  n && (c = n.pageX, o = n.pageY);
}
function r(t) {
  var e = t.changedTouches || [], n = e[0];
  if (!(c < 0 || o < 0 || !n)) {
    var h = n.pageX, i = n.pageY, s = Math.abs(c - h), d = Math.abs(o - i);
    c = -1, o = -1, !(s > 5 || d > 5) && (u != "" ? a(t) : setTimeout(function() {
      u != "" && a(t);
    }, 50));
  }
}
function f(t) {
  var e = document.createEvent("HTMLEvents");
  e.initEvent("click", !0, !0), t.dispatchEvent(e);
}
function a(t) {
  var e = t.target;
  f(e);
}
const y = {};
export {
  y as default
};
