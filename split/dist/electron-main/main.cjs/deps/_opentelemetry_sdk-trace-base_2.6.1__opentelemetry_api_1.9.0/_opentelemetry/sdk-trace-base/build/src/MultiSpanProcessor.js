// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@opentelemetry+sdk-trace-base@2.6.1_@opentelemetry+api@1.9.0/node_modules/@opentelemetry/sdk-trace-base/build/src/MultiSpanProcessor.js
var require_MultiSpanProcessor = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@opentelemetry+sdk-trace-base@2.6.1_@opentelemetry+api@1.9.0/node_modules/@opentelemetry/sdk-trace-base/build/src/MultiSpanProcessor.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.MultiSpanProcessor = void 0;
    var core_1 = require_src4();
    var MultiSpanProcessor = class {
      _spanProcessors;
      constructor(spanProcessors) {
        this._spanProcessors = spanProcessors;
      }
      forceFlush() {
        const promises4 = [];
        for (const spanProcessor of this._spanProcessors) {
          promises4.push(spanProcessor.forceFlush());
        }
        return new Promise((resolve14) => {
          Promise.all(promises4).then(() => {
            resolve14();
          }).catch((error6) => {
            (0, core_1.globalErrorHandler)(error6 || new Error("MultiSpanProcessor: forceFlush failed"));
            resolve14();
          });
        });
      }
      onStart(span, context2) {
        for (const spanProcessor of this._spanProcessors) {
          spanProcessor.onStart(span, context2);
        }
      }
      onEnding(span) {
        for (const spanProcessor of this._spanProcessors) {
          if (spanProcessor.onEnding) {
            spanProcessor.onEnding(span);
          }
        }
      }
      onEnd(span) {
        for (const spanProcessor of this._spanProcessors) {
          spanProcessor.onEnd(span);
        }
      }
      shutdown() {
        const promises4 = [];
        for (const spanProcessor of this._spanProcessors) {
          promises4.push(spanProcessor.shutdown());
        }
        return new Promise((resolve14, reject3) => {
          Promise.all(promises4).then(() => {
            resolve14();
          }, reject3);
        });
      }
    };
    exports2.MultiSpanProcessor = MultiSpanProcessor;
  }
});

