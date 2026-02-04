var m = (function() {
  var p = -1, i = navigator.userAgent.indexOf("Android") > -1, t = function(e) {
    if (e.downloadUrl) {
      location.href = e.downloadUrl;
      return;
    }
    location.href = i ? e.downloadAndroid : e.downloadIOS;
  }, f = function(e) {
    if (!window.WeixinJSBridge) {
      d(e);
      return;
    }
    WeixinJSBridge.invoke("getInstallState", {
      //其实不准，只能获用户有没有安装过，如果用户删除了。。。这里会没反应
      packageName: e.packageName,
      packageUrl: e.scheme
    }, function(n) {
      var o = n.err_msg;
      if (o.indexOf("get_install_state:no") > -1)
        t(e);
      else {
        if (i) {
          c(e, 1);
          return;
        }
        (/* @__PURE__ */ new Date()).getTime(), location.href = e.scheme;
      }
    });
  }, s = function(e) {
    var n = i ? e.packageName : e.scheme.replace("://", "");
    mqq.app.isAppInstalled(n, function(o) {
      if (o) {
        if (i) {
          location.href = e.downloadAndroid;
          return;
        }
        mqq.app.launchApp({
          name: n
          //启用程序
        });
      } else
        t(e);
    });
  }, d = function(e) {
    i ? c(e) : r(e);
  }, c = function(e, n) {
    var o = (/* @__PURE__ */ new Date()).getTime();
    a.src = e.scheme, n = !!n, !n && setTimeout(function() {
      (/* @__PURE__ */ new Date()).getTime() - o > 1e3 || t(e);
    }, 600);
  }, r = function(e) {
    t(e);
  }, l = function(e) {
    p == -1 ? setTimeout(function() {
      l(e);
    }, 500) : p == 1 ? s(e) : d(e);
  }, u = function(e) {
    navigator.userAgent.indexOf("MicroMessenger") > -1 ? f(e) : window.mqq && mqq.device ? (mqq.device.isMobileQQ(function(n) {
      p = n ? 1 : 0;
    }), l(e)) : d(e);
  };
  if (i) {
    var a = document.createElement("iframe");
    a.style.display = "none", document.body.appendChild(a);
  } else
    var a = { src: "" };
  return u;
})();
window.$ && ($.launchApp = m);
export {
  m as default
};
