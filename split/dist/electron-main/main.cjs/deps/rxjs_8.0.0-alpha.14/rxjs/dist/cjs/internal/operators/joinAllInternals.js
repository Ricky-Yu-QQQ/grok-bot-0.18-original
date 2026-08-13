// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/joinAllInternals.js
var require_joinAllInternals = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/joinAllInternals.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.joinAllInternals = void 0;
    var identity_js_1 = require_identity();
    var mapOneOrManyArgs_js_1 = require_mapOneOrManyArgs();
    var pipe_js_1 = require_pipe();
    var mergeMap_js_1 = require_mergeMap();
    var toArray_js_1 = require_toArray();
    function joinAllInternals(joinFn, project2) {
      return (0, pipe_js_1.pipe)((0, toArray_js_1.toArray)(), (0, mergeMap_js_1.mergeMap)((sources) => joinFn(sources)), project2 ? (0, mapOneOrManyArgs_js_1.mapOneOrManyArgs)(project2) : identity_js_1.identity);
    }
    exports2.joinAllInternals = joinAllInternals;
  }
});

