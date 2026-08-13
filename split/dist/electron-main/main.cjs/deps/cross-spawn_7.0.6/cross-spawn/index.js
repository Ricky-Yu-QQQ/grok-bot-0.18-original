// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/cross-spawn@7.0.6/node_modules/cross-spawn/index.js
var require_cross_spawn = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/cross-spawn@7.0.6/node_modules/cross-spawn/index.js"(exports2, module2) {
    "use strict";
    var cp2 = require("child_process");
    var parse10 = require_parse4();
    var enoent = require_enoent();
    function spawn10(command, args, options) {
      const parsed2 = parse10(command, args, options);
      const spawned = cp2.spawn(parsed2.command, parsed2.args, parsed2.options);
      enoent.hookChildProcess(spawned, parsed2);
      return spawned;
    }
    function spawnSync(command, args, options) {
      const parsed2 = parse10(command, args, options);
      const result = cp2.spawnSync(parsed2.command, parsed2.args, parsed2.options);
      result.error = result.error || enoent.verifyENOENTSync(result.status, parsed2);
      return result;
    }
    module2.exports = spawn10;
    module2.exports.spawn = spawn10;
    module2.exports.sync = spawnSync;
    module2.exports._parse = parse10;
    module2.exports._enoent = enoent;
  }
});

