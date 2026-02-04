import "./enablea.js";
import w from "./stylesheet.js";
import B from "./compare.js";
import n from "./prefix.js";
var A = {
  //默认配置
  type: "messagebox",
  text: "",
  closer: 1,
  btns: [],
  zoom: 1,
  //缩放值
  closeBtn: {
    //关闭按钮
    show: 1,
    close: 1
  },
  stroke: {
    width: 1,
    color: "#fff"
  },
  mask: {
    //蒙层相关的属性，目前只有css(内联样式),className 类名,attr - 属性（attribute）
    className: "",
    css: "",
    attr: {}
  },
  box: {
    //窗口相关的属性，目前只有css(内联样式),className 类名,attr - 属性（attribute）
    className: "",
    css: "",
    attr: {}
  }
}, e = {}, b = -1, C = function() {
  b >= 0 && w.remove(b), b = w.add('.halo-dialog-mask{position: fixed; width: 100%; height: 100%; left: 0; top: 0; text-align: center;}.halo-dialog-mask::before{content: ""; display: inline-block; width: 0; height: 100%; overflow: hidden; vertical-align: middle;}.halo-dialog-box{position: relative; display:inline-block; width: 240px; height: auto; padding: 15px; background-color: rgba(0,0,0,.9); vertical-align: middle; border-radius: 3px; color: #fff; zoom: ' + e.zoom + ";}.halo-dialog-alert,.halo-dialog-error,.halo-dialog-success{display: block; position: relative; width: 50px; height: 50px; border-radius: 25px; box-sizing: border-box; border: " + e.stroke.width + "px solid " + e.stroke.color + '; margin: 0 auto 20px;}.halo-dialog-alert::before{content: ""; display: block; width: ' + e.stroke.width + "px; height: 20px; background-color: " + e.stroke.color + '; margin: 10px auto 2px;}.halo-dialog-alert::after{content: ""; display: block; width: 10px; height: 10px; margin: 0 auto; border: 1px solid ' + e.stroke.color + "; border-radius: 6px; " + n + "transform-origin: center top; " + n + 'transform: scale(.3) translate3d(2px,0,0);}.halo-dialog-error::before{content: ""; display: block; position: absolute; width: ' + e.stroke.width + "px; height: 24px; background-color: " + e.stroke.color + "; left: 50%; top: 50%; margin: -12px 0 0 0; " + n + 'transform: rotate(45deg);}.halo-dialog-error::after{content: ""; display: block; position: absolute; width: ' + e.stroke.width + "px; height: 24px; background-color: " + e.stroke.color + "; left: 50%; top: 50%; margin: -12px 0 0 0; " + n + 'transform: rotate(-45deg);}.halo-dialog-success::before{content: ""; display: block; position: absolute; width: 24px; height: 12px; border-left: ' + e.stroke.width + "px solid " + e.stroke.color + ";  border-bottom:" + e.stroke.width + "px solid " + e.stroke.color + "; top: 22px; left: 20px; " + n + "transform-origin: left bottom; " + n + 'transform: rotate(-45deg);}.halo-dialog-text{margin: 20px; overflow: hidden;}.halo-dialog-one-btn,.halo-dialog-one-btn:active,.halo-dialog-one-btn:visited{display: block; position: relative; width: 210px; height: 30px; line-height: 30px; text-align: center; text-decoration: none; border-radius: 3px; color: #fff; background-color: #3985ff; margin: 10px auto 0;}.halo-dialog-two-btn,.halo-dialog-two-btn:active,.halo-dialog-two-btn:visited{display: block; position: relative; width: 100px; height: 30px; line-height: 30px; text-align: center; text-decoration: none; border-radius: 3px; color: #fff; background-color: #3985ff; left: -55px; margin: 10px auto 0;}.halo-dialog-two-btn:nth-child(even),.halo-dialog-two-btn:active:nth-child(even),.halo-dialog-two-btn:visited:nth-child(even){margin-top: -30px; left: 55px; background-color: #f3f3f3; color: #333;}.halo-dialog-close{position: absolute; width: 20px; height: 20px; border: 10px solid transparent; top: 0; right: 0; display: block;}.halo-dialog-close::before,.halo-dialog-close::after{content: ""; position: absolute; display: block; width: ' + e.stroke.width + "px; height: 20px; left: 50%; top: 0; background-color: " + e.stroke.color + "; " + n + 'transform: rotate(45deg) translate3d(-50%,0,0);}.halo-dialog-close::after{content: ""; ' + n + "transform: rotate(-45deg) translate3d(-50%,0,0);}.halo-dialog-loading-box{position: relative; display: inline-block; width: 100px; height: 100px; background-color: rgba(0,0,0,.5); padding: 10px; border-radius: 3px; zoom: " + e.zoom + ";}.halo-dialog-loading{background:url(data:image/png;base64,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) 0 0 no-repeat; background-size:100%; width:50px; height:50px; margin: 16px auto 0; " + n + "animation: halo-dialog-loading-round 1.6s linear infinite;}.halo-dialog-loading-box .halo-dialog-text{margin: 10px; color: #fff; white-space: nowrap; overflow: hidden;}@" + n + "keyframes halo-dialog-loading-round{0%{" + n + "transform: rotate(0deg);}100%{" + n + "transform: rotate(360deg);}}");
}, u = function(o) {
  var t = Object.prototype.toString.call(o), d = this;
  if (t == "[object Object]")
    o = [o];
  else {
    if (t == "[object Undefined]")
      return;
    if (t != "[object Array]") {
      console.log("wrong type for makeAttr");
      return;
    }
  }
  for (var l = 0, s = o.length; l < s; ++l) {
    var a = o[l].dom, i = o[l].arg;
    i.className && (a.className = i.className, delete i.className), i.css && (a.style.cssText = i.css, delete i.css);
    var f = i.attr || {}, p = i.addEvent;
    for (var h in f)
      a.setAttribute(h, f[h]);
    for (var h in p)
      ~(function(x, c, r) {
        setTimeout(function() {
          x.close = d.close, typeof c[r] == "function" && typeof r == "string" && x.addEventListener(r, c[r]);
        }, 100);
      })(a, p, h);
  }
}, E = function() {
  document.body.addEventListener("touchstart", k);
}, I = function() {
  document.body.removeEventListener("touchstart", k);
}, k = function(o) {
  o.preventDefault();
}, y = function() {
  var o = document.documentElement.clientWidth || document.body.clientWidth || 0, t = 640, d = 320;
  o = Math.min(Math.max(o, d), t), A.zoom = o / d;
};
y();
window.addEventListener("resize", y);
var Q = function(o) {
  E();
  for (var t in A)
    o[t] || (o[t] = A[t]);
  B(o, e) || (e = o, C());
  var d = document.createElement("div"), l = document.createElement("div"), s = "", a = function() {
    try {
      document.body.removeChild(d);
    } catch {
    }
    I();
  };
  d.className = "halo-dialog-mask", l.className = "halo-dialog-box", u.call(
    { close: a },
    [
      { dom: d, arg: o.mask },
      { dom: l, arg: o.box }
    ]
  ), d.appendChild(l), o.type == "alert" ? s += '<div class="halo-dialog-alert"></div>' : o.type == "error" ? s += '<div class="halo-dialog-error"></div>' : o.type == "success" ? s += '<div class="halo-dialog-success"></div>' : o.type == "loading" && (o.closeBtn = { show: 0 }, l.className = "halo-dialog-loading-box", s += '<div class="halo-dialog-loading"></div>'), s += '<div class="halo-dialog-text">' + o.text + "</div>", l.innerHTML = s;
  var i = o.btns.length;
  if (1 <= i) {
    for (var f = i == 1 ? "halo-dialog-one-btn" : "halo-dialog-two-btn", p = document.createElement("div"), h = i - 1, v = i % 2, t = 0, x = o.btns; t < i; ++t) {
      var c = document.createElement("a"), r = o.btns[t];
      r.text && (c.innerHTML = r.text, delete r.text), c.className = f, t == h && v && (c.className = "halo-dialog-one-btn"), u.call({ close: a }, { dom: c, arg: r }), ~(function(F, m) {
        c.addEventListener("click", function() {
          m.close && a(), typeof m.cb == "function" && m.cb.call({ close: a });
        });
      })(t, r), p.appendChild(c);
    }
    l.appendChild(p);
  }
  var g = document.createElement("a");
  g.className = "halo-dialog-close", u.call({ close: a }, { dom: g, arg: o.closeBtn }), o.closeBtn.show || (g.style.display = "none"), g.addEventListener("click", function() {
    o.closeBtn.close && a(), typeof o.closeBtn.cb == "function" && o.closeBtn.cb.call({ close: a });
  }), l.appendChild(g), document.body.appendChild(d);
};
$.dialog = Q;
export {
  Q as default
};
