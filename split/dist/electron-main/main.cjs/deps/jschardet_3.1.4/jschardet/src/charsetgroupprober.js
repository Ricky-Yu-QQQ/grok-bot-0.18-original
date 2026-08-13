// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/jschardet@3.1.4/node_modules/jschardet/src/charsetgroupprober.js
var require_charsetgroupprober = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/jschardet@3.1.4/node_modules/jschardet/src/charsetgroupprober.js"(exports2, module2) {
    var constants4 = require_constants();
    var CharSetProber = require_charsetprober();
    var logger27 = require_logger();
    function CharSetGroupProber() {
      CharSetProber.apply(this);
      var self2 = this;
      function init2() {
        self2._mActiveNum = 0;
        self2._mProbers = [];
        self2._mBestGuessProber = null;
      }
      this.reset = function() {
        CharSetGroupProber.prototype.reset.apply(this);
        this._mActiveNum = 0;
        for (var i = 0, prober; prober = this._mProbers[i]; i++) {
          if (prober) {
            prober.reset();
            prober.active = true;
            this._mActiveNum++;
          }
        }
        this._mBestGuessProber = null;
      };
      this.getCharsetName = function() {
        if (!this._mBestGuessProber) {
          this.getConfidence();
          if (!this._mBestGuessProber) return null;
        }
        return this._mBestGuessProber.getCharsetName();
      };
      this.getSupportedCharsetNames = function() {
        throw new Error("Unimplemented method getSupportedCharsetNames()");
      };
      this.feed = function(aBuf) {
        for (var i = 0, prober; prober = this._mProbers[i]; i++) {
          if (!prober || !prober.active) continue;
          var st2 = prober.feed(aBuf);
          if (!st2) continue;
          if (st2 == constants4.foundIt) {
            this._mBestGuessProber = prober;
            return this.getState();
          } else if (st2 == constants4.notMe) {
            prober.active = false;
            this._mActiveNum--;
            if (this._mActiveNum <= 0) {
              this._mState = constants4.notMe;
              return this.getState();
            }
          }
        }
        return this.getState();
      };
      this.getConfidence = function() {
        var st2 = this.getState();
        if (st2 == constants4.foundIt) {
          return 0.99;
        } else if (st2 == constants4.notMe) {
          return 0.01;
        }
        var bestConf = 0;
        this._mBestGuessProber = null;
        for (var i = 0, prober; prober = this._mProbers[i]; i++) {
          if (!prober) continue;
          if (!prober.active) {
            logger27.log(prober.getCharsetName() + " not active\n");
            continue;
          }
          var cf = prober.getConfidence();
          logger27.log(prober.getCharsetName() + " confidence = " + cf + "\n");
          if (bestConf < cf) {
            bestConf = cf;
            this._mBestGuessProber = prober;
          }
        }
        if (!this._mBestGuessProber) return 0;
        return bestConf;
      };
      init2();
    }
    CharSetGroupProber.prototype = new CharSetProber();
    module2.exports = CharSetGroupProber;
  }
});

