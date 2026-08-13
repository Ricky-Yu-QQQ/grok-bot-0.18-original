// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/balanced-match@1.0.2/node_modules/balanced-match/index.js
var require_balanced_match = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/balanced-match@1.0.2/node_modules/balanced-match/index.js"(exports2, module2) {
    "use strict";
    module2.exports = balanced2;
    function balanced2(a, b2, str2) {
      if (a instanceof RegExp) a = maybeMatch2(a, str2);
      if (b2 instanceof RegExp) b2 = maybeMatch2(b2, str2);
      var r = range2(a, b2, str2);
      return r && {
        start: r[0],
        end: r[1],
        pre: str2.slice(0, r[0]),
        body: str2.slice(r[0] + a.length, r[1]),
        post: str2.slice(r[1] + b2.length)
      };
    }
    function maybeMatch2(reg, str2) {
      var m2 = str2.match(reg);
      return m2 ? m2[0] : null;
    }
    balanced2.range = range2;
    function range2(a, b2, str2) {
      var begs, beg, left, right, result;
      var ai2 = str2.indexOf(a);
      var bi2 = str2.indexOf(b2, ai2 + 1);
      var i = ai2;
      if (ai2 >= 0 && bi2 > 0) {
        if (a === b2) {
          return [ai2, bi2];
        }
        begs = [];
        left = str2.length;
        while (i >= 0 && !result) {
          if (i == ai2) {
            begs.push(i);
            ai2 = str2.indexOf(a, i + 1);
          } else if (begs.length == 1) {
            result = [begs.pop(), bi2];
          } else {
            beg = begs.pop();
            if (beg < left) {
              left = beg;
              right = bi2;
            }
            bi2 = str2.indexOf(b2, i + 1);
          }
          i = ai2 < bi2 && ai2 >= 0 ? ai2 : bi2;
        }
        if (begs.length) {
          result = [left, right];
        }
      }
      return result;
    }
  }
});

