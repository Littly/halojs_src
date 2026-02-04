import f from "./prefix.js";
var I = function(A) {
  return config = {
    round: 3,
    //默认三圈
    duration: 1,
    //默认1s
    direction: "alternate",
    //方向，有三个值，up,down,alternate。默认是alternate
    l2r: 1,
    //滚动顺序，如果为1表示 从左到右 如果为0表示 从右到左
    delay: 0.3,
    //组之间的时间延迟，默认.3s
    groupNum: 2,
    //默认2个一组
    diffrentiation: 1,
    //差异化滚动，默认是差异化滚动
    minLen: 0,
    //强制数字最小长度，0表示没有限制
    undreg: ""
    //强制无差异化匹配 ^ooxx 表示开头第3，4为无差异化滚动 xxx$ 表示倒数的后三们为无差异滚动
  }, scroll = function() {
    for (var e = document.querySelectorAll("[halo-number-scroll]"), i = 0, o = e.length; i < o; ++i)
      e[i].style.overflow = "hidden!important", initNumberScroll(e[i]);
  }, w, h, initNumberScroll = function(e, i) {
    w = e.offsetWidth, h = e.offsetHeight;
    var o = e.querySelector("input[type=hidden]"), a = e.getAttribute("diffrentiation") || config.diffrentiation, r = e.getAttribute("undreg") || config.undreg, n = e.getAttribute("l2r") || config.l2r, x = e.getAttribute("groupNum") || config.groupNum, u = e.getAttribute("minLen") || config.minLen;
    if (a = parseInt(a), n = parseInt(n), x = parseInt(x) || 1, u = parseInt(u) || 0, !!o) {
      var v = parseInt(o.value) || 0, g = e.querySelector("[HALO-NUMBERS-CONTAINER]"), y = o.getAttribute("HALO-NUMBERS") || "";
      if (v < 0)
        throw "wrong number!";
      if (g || (g = document.createElement("div"), g.setAttribute("HALO-NUMBERS-CONTAINER", ""), e.appendChild(g)), !(!v || v == y)) {
        var d = (v + "").split(""), l = d.length;
        if (u && u > l) {
          for (var t = 0; t < u - l; ++t)
            d.unshift(0);
          l = u;
        }
        if (y == "")
          for (var t = 0; t < l; ++t)
            y += "-";
        var c = (y + "").split(""), p = c.length;
        if (l > p) {
          for (var S = l - p, t = 0; t < S; ++t)
            c.unshift("0");
          p = l;
        } else if (l < p) {
          for (var S = p - l, t = 0; t < S; ++t)
            d.unshift("0");
          l = p;
        }
        var L = [];
        if (!a)
          r = "";
        else if (r != "") {
          var E = r.length;
          if (r = r.toLowerCase(), r.indexOf("^") == 0)
            for (var t = 0; t < E; ++t)
              r[t] == "x" && (L[t - 1] = 1);
          else if (r.indexOf("$") == E - 1)
            for (var M = r.replace(/\$$/g, "").split(""), t = l - 1; t >= 0 && M.length; --t)
              M.pop() == "x" && (L[t] = 1);
          else
            r = "";
        }
        var O = w / l, N = "", s = e.getAttribute("direction") || config.direction;
        s != "up" && s != "down" && (s = "alternate");
        for (var R = s == "alternate", H = n ? 0 : l, t = 0; t < l; ++t)
          i || d[t] == c[t] && a && !L[t] ? N += '<i style="display:inline-block; vertical-align:top; position:relative; width: ' + O + "px; height: " + h + "px; line-height: " + h + 'px; text-align: center; overflow: hidden;">' + d[t] + "</i>" : (R && (s = t % 2 == 0 ? "up" : "down"), n ? N += '<i style="display:inline-block; vertical-align:top; position:relative; width: ' + O + "px; height: " + h + "px; line-height: " + h + 'px; text-align: center; overflow: hidden;">' + createNum(d[t], c[t], Math.ceil(H++ / x), s, h) + "</i>" : N += '<i style="display:inline-block; vertical-align:top; position:relative; width: ' + O + "px; height: " + h + "px; line-height: " + h + 'px; text-align: center; overflow: hidden;">' + createNum(d[t], c[t], Math.ceil(H-- / x), s, h) + "</i>");
        o.setAttribute("HALO-NUMBERS", v), g.innerHTML = N;
        var b = document.querySelectorAll("[HALO-NUMBER]");
        setTimeout(function() {
          for (var m = 0, B = b.length; m < B; ++m)
            b[m].getAttribute("direction") == "up" ? b[m].style[f + "transform"] = "translate3d(0,-100%,0)" : b[m].style[f + "transform"] = "translate3d(0,0,0)";
        }, 0);
      }
    }
  }, createScrollNum = function() {
    for (var e = "", i = 0; i <= 9; ++i)
      e += '<div style="position:relative; width:100%; height: ' + h + "px; line-height: " + h + 'px; overflow:hidden; padding: 0; margin: 0; left: 0; top: 0;">' + i + "</div>";
    return e;
  }, createScrollNum2 = function(e) {
    for (var i = "", o = 9; o >= 0; --o)
      i += '<div style="position:relative; width:100%; height: ' + e + "px; line-height: " + e + 'px; overflow:hidden; padding: 0; margin: 0; left: 0; top: 0;">' + o + "</div>";
    return i;
  }, createNum = function(e, i, o, a) {
    var r = "";
    if (a == "up") {
      r += '<div style="' + f + "transform: translate3d(0,0,0); " + f + "transition: " + f + "transform " + config.duration + "s ease-in-out " + config.delay * o + 's; position: absolute; width: 100%; height: auto; top: 0;" HALO-NUMBER direction="' + a + '">', r += '<div style="position:relative; width:100%; height: ' + h + "px; line-height: " + h + 'px; overflow:hidden; padding: 0; margin: 0; left: 0; top: 0;">' + i + "</div>";
      for (var n = 0; n < config.round; ++n)
        r += createScrollNum(h);
      for (var n = 0; n <= e; ++n)
        r += '<div style="position:relative; width:100%; height: ' + h + "px; line-height: " + h + "px; overflow:hidden; padding: 0; margin: 0 0 " + (n == e ? "-" + h + "px" : "0") + ' 0; left: 0; top: 0;">' + n + "</div>";
    } else {
      r += '<div style="' + f + "transform: translate3d(0,-100%,0); " + f + "transition: " + f + "transform " + config.duration + "s ease-in-out " + config.delay * o + 's; position: absolute; width: 100%; height: auto; top: 0;" HALO-NUMBER direction="' + a + '">';
      for (var n = e; n >= 0; --n)
        r += '<div style="position:relative; width:100%; height: ' + h + "px; line-height: " + h + 'px; overflow:hidden; padding: 0; margin: 0 0 0 0; left: 0; top: 0;">' + n + "</div>";
      for (var n = 0; n < config.round; ++n)
        r += createScrollNum2(h);
      r += '<div style="position:relative; width:100%; height: ' + h + "px; line-height: " + h + "px; overflow:hidden; padding: 0; margin: 0 0 -" + h + 'px 0; left: 0; top: 0;">' + i + "</div>";
    }
    return r += "</div>", r;
  }, set = function(e) {
    if (e)
      for (var i in config)
        e.hasOwnProperty(i) && (config[i] = e[i]);
  }, show = function() {
    for (var e = document.querySelectorAll("[halo-number-scroll]"), i = 0, o = e.length; i < o; ++i)
      e[i].style.overflow = "hidden!important", initNumberScroll(e[i], !0);
  }, A = A || config, set(A), { scroll, set, show };
};
window.$ && ($.numberScroll = I);
export {
  I as default
};
