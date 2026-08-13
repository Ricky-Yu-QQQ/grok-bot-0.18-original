// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/jschardet@3.1.4/node_modules/jschardet/src/codingstatemachine.js
var require_codingstatemachine = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/jschardet@3.1.4/node_modules/jschardet/src/codingstatemachine.js"(exports2, module2) {
    var constants3 = require_constants();
    function CodingStateMachine(sm) {
      var self2 = this;
      function init3(sm2) {
        self2._mModel = sm2;
        self2._mCurrentBytePos = 0;
        self2._mCurrentCharLen = 0;
        self2.reset();
      }
      this.reset = function() {
        this._mCurrentState = constants3.start;
      };
      this.nextState = function(c) {
        var byteCls = this._mModel.classTable[c.charCodeAt(0)];
        if (this._mCurrentState == constants3.start) {
          this._mCurrentBytePos = 0;
          this._mCurrentCharLen = this._mModel.charLenTable[byteCls];
        }
        this._mCurrentState = this._mModel.stateTable[this._mCurrentState * this._mModel.classFactor + byteCls];
        this._mCurrentBytePos++;
        return this._mCurrentState;
      };
      this.getCurrentCharLen = function() {
        return this._mCurrentCharLen;
      };
      this.getCodingStateMachine = function() {
        return this._mModel.name;
      };
      init3(sm);
    }
    module2.exports = CodingStateMachine;
  }
});

