// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/isexe@2.0.0/node_modules/isexe/mode.js
var require_mode = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/isexe@2.0.0/node_modules/isexe/mode.js"(exports2, module2) {
    module2.exports = isexe;
    isexe.sync = sync;
    var fs31 = require("fs");
    function isexe(path29, options2, cb) {
      fs31.stat(path29, function(er2, stat29) {
        cb(er2, er2 ? false : checkStat(stat29, options2));
      });
    }
    function sync(path29, options2) {
      return checkStat(fs31.statSync(path29), options2);
    }
    function checkStat(stat29, options2) {
      return stat29.isFile() && checkMode(stat29, options2);
    }
    function checkMode(stat29, options2) {
      var mod2 = stat29.mode;
      var uid = stat29.uid;
      var gid = stat29.gid;
      var myUid = options2.uid !== void 0 ? options2.uid : process.getuid && process.getuid();
      var myGid = options2.gid !== void 0 ? options2.gid : process.getgid && process.getgid();
      var u2 = parseInt("100", 8);
      var g2 = parseInt("010", 8);
      var o = parseInt("001", 8);
      var ug = u2 | g2;
      var ret = mod2 & o || mod2 & g2 && gid === myGid || mod2 & u2 && uid === myUid || mod2 & ug && myUid === 0;
      return ret;
    }
  }
});

