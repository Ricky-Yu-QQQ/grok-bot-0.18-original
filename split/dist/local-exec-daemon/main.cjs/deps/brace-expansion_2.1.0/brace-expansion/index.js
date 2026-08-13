// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/brace-expansion@2.1.0/node_modules/brace-expansion/index.js
var require_brace_expansion = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/brace-expansion@2.1.0/node_modules/brace-expansion/index.js"(exports2, module2) {
    var balanced2 = require_balanced_match();
    module2.exports = expandTop;
    var escSlash2 = "\0SLASH" + Math.random() + "\0";
    var escOpen2 = "\0OPEN" + Math.random() + "\0";
    var escClose2 = "\0CLOSE" + Math.random() + "\0";
    var escComma2 = "\0COMMA" + Math.random() + "\0";
    var escPeriod2 = "\0PERIOD" + Math.random() + "\0";
    function numeric2(str2) {
      return parseInt(str2, 10) == str2 ? parseInt(str2, 10) : str2.charCodeAt(0);
    }
    function escapeBraces2(str2) {
      return str2.split("\\\\").join(escSlash2).split("\\{").join(escOpen2).split("\\}").join(escClose2).split("\\,").join(escComma2).split("\\.").join(escPeriod2);
    }
    function unescapeBraces2(str2) {
      return str2.split(escSlash2).join("\\").split(escOpen2).join("{").split(escClose2).join("}").split(escComma2).join(",").split(escPeriod2).join(".");
    }
    function parseCommaParts2(str2) {
      if (!str2)
        return [""];
      var parts = [];
      var m2 = balanced2("{", "}", str2);
      if (!m2)
        return str2.split(",");
      var pre = m2.pre;
      var body = m2.body;
      var post = m2.post;
      var p2 = pre.split(",");
      p2[p2.length - 1] += "{" + body + "}";
      var postParts = parseCommaParts2(post);
      if (post.length) {
        p2[p2.length - 1] += postParts.shift();
        p2.push.apply(p2, postParts);
      }
      parts.push.apply(parts, p2);
      return parts;
    }
    function expandTop(str2, options) {
      if (!str2)
        return [];
      options = options || {};
      var max = options.max == null ? Infinity : options.max;
      if (str2.substr(0, 2) === "{}") {
        str2 = "\\{\\}" + str2.substr(2);
      }
      return expand3(escapeBraces2(str2), max, true).map(unescapeBraces2);
    }
    function embrace2(str2) {
      return "{" + str2 + "}";
    }
    function isPadded2(el) {
      return /^-?0\d/.test(el);
    }
    function lte2(i, y) {
      return i <= y;
    }
    function gte2(i, y) {
      return i >= y;
    }
    function expand3(str2, max, isTop) {
      var expansions = [];
      var m2 = balanced2("{", "}", str2);
      if (!m2) return [str2];
      var pre = m2.pre;
      var post = m2.post.length ? expand3(m2.post, max, false) : [""];
      if (/\$$/.test(m2.pre)) {
        for (var k2 = 0; k2 < post.length && k2 < max; k2++) {
          var expansion = pre + "{" + m2.body + "}" + post[k2];
          expansions.push(expansion);
        }
      } else {
        var isNumericSequence = /^-?\d+\.\.-?\d+(?:\.\.-?\d+)?$/.test(m2.body);
        var isAlphaSequence = /^[a-zA-Z]\.\.[a-zA-Z](?:\.\.-?\d+)?$/.test(m2.body);
        var isSequence = isNumericSequence || isAlphaSequence;
        var isOptions = m2.body.indexOf(",") >= 0;
        if (!isSequence && !isOptions) {
          if (m2.post.match(/,(?!,).*\}/)) {
            str2 = m2.pre + "{" + m2.body + escClose2 + m2.post;
            return expand3(str2, max, true);
          }
          return [str2];
        }
        var n;
        if (isSequence) {
          n = m2.body.split(/\.\./);
        } else {
          n = parseCommaParts2(m2.body);
          if (n.length === 1) {
            n = expand3(n[0], max, false).map(embrace2);
            if (n.length === 1) {
              return post.map(function(p2) {
                return m2.pre + n[0] + p2;
              });
            }
          }
        }
        var N2;
        if (isSequence) {
          var x = numeric2(n[0]);
          var y = numeric2(n[1]);
          var width = Math.max(n[0].length, n[1].length);
          var incr = n.length == 3 ? Math.max(Math.abs(numeric2(n[2])), 1) : 1;
          var test = lte2;
          var reverse = y < x;
          if (reverse) {
            incr *= -1;
            test = gte2;
          }
          var pad = n.some(isPadded2);
          N2 = [];
          for (var i = x; test(i, y); i += incr) {
            var c;
            if (isAlphaSequence) {
              c = String.fromCharCode(i);
              if (c === "\\")
                c = "";
            } else {
              c = String(i);
              if (pad) {
                var need = width - c.length;
                if (need > 0) {
                  var z3 = new Array(need + 1).join("0");
                  if (i < 0)
                    c = "-" + z3 + c.slice(1);
                  else
                    c = z3 + c;
                }
              }
            }
            N2.push(c);
          }
        } else {
          N2 = [];
          for (var j2 = 0; j2 < n.length; j2++) {
            N2.push.apply(N2, expand3(n[j2], max, false));
          }
        }
        for (var j2 = 0; j2 < N2.length; j2++) {
          for (var k2 = 0; k2 < post.length && expansions.length < max; k2++) {
            var expansion = pre + N2[j2] + post[k2];
            if (!isTop || isSequence || expansion)
              expansions.push(expansion);
          }
        }
      }
      return expansions;
    }
  }
});

