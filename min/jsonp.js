var _jsonp = function(arg) {
  if (Object.prototype.toString.call(arg) != "[object Object]")
    throw "jsonp: arguments parseerror!";
  var script = document.createElement("script"), hasLoaded = !1, isTimeout = !1, charset = arg.charset;
  script.type = "text/javascript", charset && (script.charset = charset), script.onload = function() {
    if (!isTimeout) {
      hasLoaded = !0;
      try {
        document.head.removeChild(script);
      } catch {
      }
      setTimeout(function() {
        abort("parseerror");
      }, 100);
    }
  };
  var parameter = "_=" + (/* @__PURE__ */ new Date()).getTime();
  if (typeof arg.data == "object")
    for (var i in arg.data)
      parameter += "&" + i + "=" + arg.data[i];
  arg.jsonp = typeof arg.jsonp == "string" ? arg.jsonp : "callback", arg.jsonpCallback = typeof arg.jsonpCallback == "string" ? arg.jsonpCallback : "HALO_" + ++jr + (/* @__PURE__ */ new Date()).getTime(), parameter += "&" + arg.jsonp + "=" + arg.jsonpCallback, typeof arg.callback != "function" && (arg.callback = function() {
  }), eval(arg.jsonpCallback + "=callback;");
  var url = arg.url;
  url += (url.indexOf("?") < 0 ? "?" : "&") + parameter, script.src = url;
  var abort = function(err) {
    err = err || "abort", eval(arg.jsonpCallback + '("' + err + '");');
    try {
      document.head.removeChild(script);
    } catch (a) {
    }
  };
  timeout = parseInt(arg.timeout), isNaN(timeout) || setTimeout(function() {
    hasLoaded || abort("timeout"), isTimeout = !0;
  }, timeout), document.head.appendChild(script);
  var o = {};
  return o.abort = abort, o;
}, jr = 0;
window.$ && ($.jsonp = _jsonp);
export {
  _jsonp as default
};
