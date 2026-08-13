// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/jschardet@3.1.4/node_modules/jschardet/src/charsetprober.js
var require_charsetprober = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/jschardet@3.1.4/node_modules/jschardet/src/charsetprober.js"(exports2, module2) {
    var constants4 = require_constants();
    function CharSetProber() {
      this.reset = function() {
        this._mState = constants4.detecting;
      };
      this.getCharsetName = function() {
        return null;
      };
      this.getSupportedCharsetNames = function() {
        throw new Error("Unimplemented method getSupportedCharsetNames()");
      };
      this.feed = function(aBuf) {
      };
      this.getState = function() {
        return this._mState;
      };
      this.getConfidence = function() {
        return 0;
      };
      this.filterHighBitOnly = function(aBuf) {
        aBuf = aBuf.replace(/[\x00-\x7F]+/g, " ");
        return aBuf;
      };
      this.filterWithoutEnglishLetters = function(aBuf) {
        aBuf = aBuf.replace(/[A-Za-z]+/g, " ");
        return aBuf;
      };
      this.removeXmlTags = function(aBuf) {
        var result = "";
        var inTag = false;
        var prev = 0;
        for (var curr = 0; curr < aBuf.length; curr++) {
          var c = aBuf[curr];
          if (c == ">" && aBuf[curr - 1] !== "?") {
            prev = curr + 1;
            inTag = false;
          } else if (c == "<" && aBuf[curr + 1] !== "?") {
            if (curr > prev && !inTag) {
              result = result + aBuf.substring(prev, curr) + " ";
            }
            inTag = true;
          }
        }
        if (!inTag) {
          result = result + aBuf.substring(prev);
        }
        return result;
      };
    }
    module2.exports = CharSetProber;
  }
});

