import r from "./prefix.js";
import s from "./stylesheet.js";
import l from "./isDom.js";
marquee_classes = {}, make_marquee_class = function(e) {
  if (!e) return "";
  var a = ("halo_marquee" + e).replace(/\./g, "_");
  return marquee_classes[a] || (marquee_classes[a] = 1, setTimeout(function() {
    s.add("@" + r + "keyframes " + a + "{0%{" + r + "transform:translate3d(0,0,0);}100%{" + r + "transform:translate3d(-100%,0,0);}}"), s.add("." + a + "_move{" + r + "animation: " + a + " " + e + "s linear infinite;}");
  }, 500)), a + "_move";
}, make_marquee = function(e) {
  if (e = e || {}, speed = e.speed || 50, e.define = e.define || "halo_text_marquee", e.container)
    if (typeof e.container == "string")
      for (var t = document.querySelectorAll(e.container), a = 0, n = t.length; a < n; ++a)
        make(t[a], speed);
    else l(e.container) && make(e.container, speed);
  else if (l(this))
    make(this, speed);
  else if (this.length > 0)
    for (var a = 0, n = this.length; a < n; ++a)
      make(this[a], speed);
  else
    for (var t = document.querySelectorAll("[" + e.define + "]"), a = 0, n = t.length; a < n; ++a)
      make(t[a], speed);
}, make = function(e, a) {
  var n = 0, t = document.createElement("span");
  e.style.overflow = "hidden", t.style.cssText = "display:inline-block; white-space:nowrap; position:relative; left:100%;", t.innerHTML = e.innerHTML, e.innerHTML = "", e.appendChild(t);
  var m = t.offsetWidth, i = e.offsetWidth, o = m - i;
  if (!(i <= 0)) {
    n = (o + i) / a;
    var f = '<span style="display:inline-block; width:' + i + 'px;"></span>';
    t.innerHTML = t.innerHTML + f, t.className = make_marquee_class(n);
  }
};
window.$ && ($.textMarquee = make_marquee);
const p = make_marquee;
export {
  p as default
};
