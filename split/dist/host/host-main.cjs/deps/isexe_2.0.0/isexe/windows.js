// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/isexe@2.0.0/node_modules/isexe/windows.js
var require_windows = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/isexe@2.0.0/node_modules/isexe/windows.js"(exports2, module2) {
    module2.exports = isexe;
    isexe.sync = sync;
    var fs31 = require("fs");
    function checkPathExt(path29, options2) {
      var pathext = options2.pathExt !== void 0 ? options2.pathExt : process.env.PATHEXT;
      if (!pathext) {
        return true;
      }
      pathext = pathext.split(";");
      if (pathext.indexOf("") !== -1) {
        return true;
      }
      for (var i = 0; i < pathext.length; i++) {
        var p2 = pathext[i].toLowerCase();
        if (p2 && path29.substr(-p2.length).toLowerCase() === p2) {
          return true;
        }
      }
      return false;
    }
    function checkStat(stat29, path29, options2) {
      if (!stat29.isSymbolicLink() && !stat29.isFile()) {
        return false;
      }
      return checkPathExt(path29, options2);
    }
    function isexe(path29, options2, cb) {
      fs31.stat(path29, function(er2, stat29) {
        cb(er2, er2 ? false : checkStat(stat29, path29, options2));
      });
    }
    function sync(path29, options2) {
      return checkStat(fs31.statSync(path29), path29, options2);
    }
  }
});

