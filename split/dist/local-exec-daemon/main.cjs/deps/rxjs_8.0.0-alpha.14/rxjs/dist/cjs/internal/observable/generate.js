// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/observable/generate.js
var require_generate = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/observable/generate.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.generate = void 0;
    var identity_js_1 = require_identity();
    var isScheduler_js_1 = require_isScheduler();
    var defer_js_1 = require_defer();
    var scheduleIterable_js_1 = require_scheduleIterable();
    function generate(initialStateOrOptions, condition, iterate, resultSelectorOrScheduler, scheduler) {
      let resultSelector;
      let initialState;
      if (arguments.length === 1) {
        ({
          initialState,
          condition,
          iterate,
          resultSelector = identity_js_1.identity,
          scheduler
        } = initialStateOrOptions);
      } else {
        initialState = initialStateOrOptions;
        if (!resultSelectorOrScheduler || (0, isScheduler_js_1.isScheduler)(resultSelectorOrScheduler)) {
          resultSelector = identity_js_1.identity;
          scheduler = resultSelectorOrScheduler;
        } else {
          resultSelector = resultSelectorOrScheduler;
        }
      }
      function* gen() {
        for (let state = initialState; !condition || condition(state); state = iterate(state)) {
          yield resultSelector(state);
        }
      }
      return (0, defer_js_1.defer)(scheduler ? () => (0, scheduleIterable_js_1.scheduleIterable)(gen(), scheduler) : gen);
    }
    exports2.generate = generate;
  }
});

