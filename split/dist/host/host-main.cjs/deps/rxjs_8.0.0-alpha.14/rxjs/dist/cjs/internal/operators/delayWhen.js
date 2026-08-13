// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/delayWhen.js
var require_delayWhen = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/delayWhen.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.delayWhen = void 0;
    var concat_js_1 = require_concat();
    var take_js_1 = require_take();
    var ignoreElements_js_1 = require_ignoreElements();
    var mergeMap_js_1 = require_mergeMap();
    var rx_js_1 = require_rx();
    var map_js_1 = require_map();
    function delayWhen(delayDurationSelector, subscriptionDelay) {
      if (subscriptionDelay) {
        return (source) => (0, concat_js_1.concat)((0, rx_js_1.rx)(subscriptionDelay, (0, take_js_1.take)(1), (0, ignoreElements_js_1.ignoreElements)()), (0, rx_js_1.rx)(source, delayWhen(delayDurationSelector)));
      }
      return (0, mergeMap_js_1.mergeMap)((value, index) => (0, rx_js_1.rx)(delayDurationSelector(value, index), (0, take_js_1.take)(1), (0, map_js_1.map)(() => value)));
    }
    exports2.delayWhen = delayWhen;
  }
});

