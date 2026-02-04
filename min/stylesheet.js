var r = document.createElement("style"), d = document.getElementsByTagName("head")[0], n = [], o = 0;
d.appendChild(r);
var s = function(e) {
  return n.push(e), r.innerHTML = n.join(`\r
`), o = n.length, o - 1;
}, c = function(e) {
  if (typeof e == "number")
    o >= e && (n[e] = "");
  else if (typeof e == "string") {
    for (var t = 0; t < o; ++t)
      if (n[t] == e) {
        n[t] = "";
        break;
      }
  }
  r.innerHTML = n.join(`\r
`);
}, l = function(e) {
  var t = Object.prototype.toString.call(e);
  if (t == "[object String]" && (e = { css: e, type: arguments[1] }, t = "[object Object]"), t == "[object Object]" && e.css) {
    e.type == "delete", e.type == "delete" ? c(e.css) : s(e.css);
    return;
  }
  throw "stylesheet: arguments parseerror!";
};
window.$ && ($.stylesheet = l);
const i = { add: s, remove: c };
export {
  i as default
};
