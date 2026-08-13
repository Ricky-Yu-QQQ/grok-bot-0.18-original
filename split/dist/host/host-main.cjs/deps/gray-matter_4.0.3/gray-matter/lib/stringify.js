// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/gray-matter@4.0.3/node_modules/gray-matter/lib/stringify.js
var require_stringify = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/gray-matter@4.0.3/node_modules/gray-matter/lib/stringify.js"(exports2, module2) {
    "use strict";
    var typeOf = require_kind_of();
    var getEngine = require_engine();
    var defaults2 = require_defaults();
    module2.exports = function(file2, data, options2) {
      if (data == null && options2 == null) {
        switch (typeOf(file2)) {
          case "object":
            data = file2.data;
            options2 = {};
            break;
          case "string":
            return file2;
          default: {
            throw new TypeError("expected file to be a string or object");
          }
        }
      }
      const str3 = file2.content;
      const opts = defaults2(options2);
      if (data == null) {
        if (!opts.data) return file2;
        data = opts.data;
      }
      const language = file2.language || opts.language;
      const engine = getEngine(language, opts);
      if (typeof engine.stringify !== "function") {
        throw new TypeError('expected "' + language + '.stringify" to be a function');
      }
      data = Object.assign({}, file2.data, data);
      const open9 = opts.delimiters[0];
      const close = opts.delimiters[1];
      const matter2 = engine.stringify(data, options2).trim();
      let buf = "";
      if (matter2 !== "{}") {
        buf = newline(open9) + newline(matter2) + newline(close);
      }
      if (typeof file2.excerpt === "string" && file2.excerpt !== "") {
        if (str3.indexOf(file2.excerpt.trim()) === -1) {
          buf += newline(file2.excerpt) + newline(close);
        }
      }
      return buf + newline(str3);
    };
    function newline(str3) {
      return str3.slice(-1) !== "\n" ? str3 + "\n" : str3;
    }
  }
});

