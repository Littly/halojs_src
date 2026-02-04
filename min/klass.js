const l = {
  addClass: function(a, e) {
    var s = a.className, n = new RegExp("(^" + e + "\\s+)|(\\s+" + e + "\\s+)|(\\s+" + e + "$)|(^" + e + "$)", "g");
    if (!s) a.className = e;
    else {
      if (n.test(s)) return;
      a.className = s + " " + e;
    }
  },
  removeClass: function(a, e) {
    var s = a.className, n = new RegExp("(^" + e + "\\s+)|(\\s+" + e + "\\s+)|(\\s+" + e + "$)|(^" + e + "$)", "g");
    s = s.replace(n, function(t, u, r, f, g) {
      return r ? " " : "";
    }), a.className = s;
  },
  hasClass: function(a, e) {
    var s = a.className, n = new RegExp("(^" + e + "\\s+)|(\\s+" + e + "\\s+)|(\\s+" + e + "$)|(^" + e + "$)", "g");
    return !!n.test(s);
  }
};
export {
  l as default
};
