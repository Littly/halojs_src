var u = function(e, o, t, r, n, i) {
  if (e) {
    var a = "", s = ";path=/", f = "", g = (function() {
      var c = 1e3;
      switch (i) {
        case "second":
          c = 1e3;
          break;
        case "minute":
          c = 60 * 1e3;
          break;
        case "hour":
          c = 3600 * 1e3;
          break;
        case "day":
          c = 1440 * 60 * 1e3;
          break;
        case "week":
          c = 10080 * 60 * 1e3;
          break;
        case "year":
          c = 365 * 24 * 60 * 60 * 1e3;
          break;
        default:
          c = 1440 * 60 * 1e3;
      }
      return c;
    })();
    typeof t == "number" && (a = ";expires=" + new Date(parseInt(t) * g + (/* @__PURE__ */ new Date()).getTime()).toGMTString()), typeof n == "string" && (s = ";path=" + n), typeof r == "string" && (f = ";domain=" + r), Object.prototype.toString.call(o) == "[object Null]" ? l(e, r, n) : document.cookie = e + "=" + escape(o) + a + s + f;
  }
}, l = function(e, o, t) {
  if (e) {
    var r = ";path=/", n = "";
    typeof t == "string" && (r = ";path=" + t), typeof o == "string" ? n = ";domain=" + o : n = "", document.cookie = e + "=;expires=" + (/* @__PURE__ */ new Date()).toGMTString() + n + r;
  }
}, p = function(e, o) {
  if (!e || !document.cookie)
    return null;
  var t = document.cookie.match(new RegExp("(^| )" + e + "=([^;]*)(;|$)", "g"));
  if (typeof o > "u" && t) {
    for (var r, n = 0; n < t.length; ++n) {
      var i = unescape(t[n]);
      if (r = i.substring(i.indexOf("=") + 1, i.length), r = r.replace(/\;$/, ""), r)
        return r;
    }
    return r;
  } else if (t != null && t[o]) {
    var i = unescape(t[o]), r = i.substring(i.indexOf("=") + 1, i.length - 1);
    return r;
  }
  return null;
}, b = function(e, o, t) {
  if (Object.prototype.toString.call(e) == "[object Object]")
    switch (e.type) {
      case "delete":
        return l(e.key, e.domain, e.path);
      case "get":
        return p(e.key, e.index);
      case "set":
        return u(e.key, e.value, e.expires, e.domain, e.path, e.unit);
      default:
        return;
    }
  if (arguments.length == 1 && typeof e == "string")
    return p(e);
  if (2 <= arguments.length && typeof e == "string" && (typeof o == "string" || typeof o == "number" || Object.prototype.toString.call(o) == "[object Null]"))
    return t = Object.prototype.toString.call(t) == "[object Object]" ? t : {}, u(e, o, t.expires, t.domain, t.path, t.unit);
};
window.$ && ($.cookie = b);
export {
  b as default
};
