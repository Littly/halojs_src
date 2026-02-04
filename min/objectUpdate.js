var b = (t, n) => () => (n || t((n = { exports: {} }).exports, n), n.exports);
var s = b((O, y) => {
  var p = function(t) {
    return Object.prototype.toString.call(t);
  }, o = function(t) {
    return Object.prototype.toString.call(t) == "[object Object]";
  }, f = function(t) {
    return Object.prototype.toString.call(t) == "[object Array]";
  }, j = 1, l = function(t, n, c) {
    for (var e in n)
      t[e] != n[e] && (o(n[e]) ? (o(t[e]) || (t[e] = {}), l(t[e], n[e])) : f(n[e]) ? (f(t[e]) || (t[e] = []), u(t[e], n[e])) : (
        /*即不是object也不是array*/
        t[e] = n[e]
      ));
    if (!c)
      for (var e in t)
        typeof n[e] > "u" && delete t[e];
  }, u = function(t, n, c) {
    for (var e = 0, d = n.length; e < d; ++e)
      t[e] != n[e] && (o(n[e]) ? (o(t[e]) || (t[e] = {}), l(t[e], n[e])) : f(n[e]) ? (f(t[e]) || (t[e] = []), u(t[e], n[e])) : (
        /*即不是object也不是array*/
        t[e] = n[e]
      ));
    c || t.length > n.length && t.splice(n.length, t.length);
  };
  y.exports = function(t) {
    var n = arguments.length;
    if (!(n <= 0)) {
      n >= 2 && (t = { obj1: arguments[0], obj2: arguments[1], incremental: typeof arguments[2] > "u" ? j : arguments[2] }), t = p(t) != "[object Object]" ? {} : t;
      var c = p(t.obj1), e = p(t.obj2);
      if (c != "[object Object]" && c != "[object Array]")
        throw "objectUpdate fail! Invalid type!";
      if (c != e)
        throw "objectUpdate fail! Can't update different type";
      c == "[object Object]" ? l(t.obj1, t.obj2, t.incremental) : u(t.obj1, t.obj2, t.incremental);
    }
  };
  window.$ && ($.objectUpdate = y.exports);
});
export default s();
