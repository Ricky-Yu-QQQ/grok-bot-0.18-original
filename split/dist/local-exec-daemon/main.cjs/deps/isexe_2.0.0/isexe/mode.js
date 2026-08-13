// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/isexe@2.0.0/node_modules/isexe/mode.js
var require_mode = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/isexe@2.0.0/node_modules/isexe/mode.js"(exports2, module2) {
    module2.exports = isexe;
    isexe.sync = sync;
    var fs10 = require("fs");
    function isexe(path13, options, cb) {
      fs10.stat(path13, function(er2, stat8) {
        cb(er2, er2 ? false : checkStat(stat8, options));
      });
    }
    function sync(path13, options) {
      return checkStat(fs10.statSync(path13), options);
    }
    function checkStat(stat8, options) {
      return stat8.isFile() && checkMode(stat8, options);
    }
    function checkMode(stat8, options) {
      var mod = stat8.mode;
      var uid = stat8.uid;
      var gid = stat8.gid;
      var myUid = options.uid !== void 0 ? options.uid : process.getuid && process.getuid();
      var myGid = options.gid !== void 0 ? options.gid : process.getgid && process.getgid();
      var u2 = parseInt("100", 8);
      var g2 = parseInt("010", 8);
      var o = parseInt("001", 8);
      var ug = u2 | g2;
      var ret = mod & o || mod & g2 && gid === myGid || mod & u2 && uid === myUid || mod & ug && myUid === 0;
      return ret;
    }
  }
});

