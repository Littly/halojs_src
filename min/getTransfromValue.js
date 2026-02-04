import o from "./prefix.js";
import i from "./css.js";
var p = function() {
  var e = arguments[0], a = arguments[1], g = arguments[2];
  typeof e != "string" && typeof e == "object" && (e = i(e, "transform") || i(e, o + "transform") || ""), a = a.replace(/\-/g, "\\-");
  var f = [0];
  if (arguments.length > 2)
    for (var r = 2; r < arguments.length; ++r)
      f[r - 2] = arguments[r];
  if (e == "none" || e == "") return null;
  var l = new RegExp(a + "\\(([^\\)]+)\\)", "ig"), n = e.match(l), s = [], t = [];
  if (n && n.length > 0) {
    n = n[0], s = n.replace(l, "$1").split(",");
    for (var r = 0; r < f.length; ++r)
      t.push(s[f[r]]);
  }
  return t.length == 1 ? t = t[0] : g && (t = t[g]), t;
};
export {
  p as default
};
