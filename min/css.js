var c = function(r, n, l) {
  if (r) {
    if (n.constructor != String)
      return;
    var t = n.replace(/\-([a-z]{1})/g, function(u, f) {
      return f.toUpperCase();
    });
    if (typeof l < "u") {
      if (t == "scrollLeft" || t == "scrollTop") {
        r[t] = l;
        return;
      }
      r.style[t] = l, t == "opacity" && document.all && (r.style.filter = "alpha(opacity:" + l * 100 + ")");
    } else {
      if (t == "scrollLeft" || t == "scrollTop")
        return r[t];
      if (document.all) {
        if (t == "opacity") {
          var e = r.currentStyle.filter.replace(/[a-zA-Z\s\(\)\:]/g, "");
          return e = parseFloat(e), e = isNaN(e) ? 1 : e * 0.01, e;
        }
        return r.currentStyle[t];
      } else
        return document.defaultView.getComputedStyle(r, null)[n];
    }
  }
};
export {
  c as default
};
