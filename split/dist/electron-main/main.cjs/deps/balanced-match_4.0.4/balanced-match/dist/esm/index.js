// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/balanced-match@4.0.4/node_modules/balanced-match/dist/esm/index.js
var balanced, maybeMatch, range;
var init_esm18 = __esm({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/balanced-match@4.0.4/node_modules/balanced-match/dist/esm/index.js"() {
    balanced = (a, b2, str2) => {
      const ma = a instanceof RegExp ? maybeMatch(a, str2) : a;
      const mb = b2 instanceof RegExp ? maybeMatch(b2, str2) : b2;
      const r = ma !== null && mb != null && range(ma, mb, str2);
      return r && {
        start: r[0],
        end: r[1],
        pre: str2.slice(0, r[0]),
        body: str2.slice(r[0] + ma.length, r[1]),
        post: str2.slice(r[1] + mb.length)
      };
    };
    maybeMatch = (reg, str2) => {
      const m2 = str2.match(reg);
      return m2 ? m2[0] : null;
    };
    range = (a, b2, str2) => {
      let begs, beg, left, right = void 0, result;
      let ai2 = str2.indexOf(a);
      let bi2 = str2.indexOf(b2, ai2 + 1);
      let i = ai2;
      if (ai2 >= 0 && bi2 > 0) {
        if (a === b2) {
          return [ai2, bi2];
        }
        begs = [];
        left = str2.length;
        while (i >= 0 && !result) {
          if (i === ai2) {
            begs.push(i);
            ai2 = str2.indexOf(a, i + 1);
          } else if (begs.length === 1) {
            const r = begs.pop();
            if (r !== void 0)
              result = [r, bi2];
          } else {
            beg = begs.pop();
            if (beg !== void 0 && beg < left) {
              left = beg;
              right = bi2;
            }
            bi2 = str2.indexOf(b2, i + 1);
          }
          i = ai2 < bi2 && ai2 >= 0 ? ai2 : bi2;
        }
        if (begs.length && right !== void 0) {
          result = [left, right];
        }
      }
      return result;
    };
  }
});

