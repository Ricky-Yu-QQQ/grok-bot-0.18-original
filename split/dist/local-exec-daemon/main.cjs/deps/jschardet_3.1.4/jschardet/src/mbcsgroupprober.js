// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/jschardet@3.1.4/node_modules/jschardet/src/mbcsgroupprober.js
var require_mbcsgroupprober = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/jschardet@3.1.4/node_modules/jschardet/src/mbcsgroupprober.js"(exports2, module2) {
    var CharSetGroupProber = require_charsetgroupprober();
    var Big5Prober = require_big5prober();
    var UTF8Prober = require_utf8prober();
    var SJISProber = require_sjisprober();
    var EUCJPProber = require_eucjpprober();
    var GB2312Prober = require_gb2312prober();
    var EUCKRProber = require_euckrprober();
    var EUCTWProber = require_euctwprober();
    function MBCSGroupProber() {
      CharSetGroupProber.apply(this);
      this._mProbers = [
        new UTF8Prober(),
        new SJISProber(),
        new EUCJPProber(),
        new GB2312Prober(),
        new EUCKRProber(),
        new Big5Prober(),
        new EUCTWProber()
      ];
      const supportedCharsetNames = this._mProbers.map((prober) => prober.getCharsetName());
      this.getSupportedCharsetNames = function() {
        return supportedCharsetNames;
      };
      this.reset();
    }
    MBCSGroupProber.prototype = new CharSetGroupProber();
    module2.exports = MBCSGroupProber;
  }
});

