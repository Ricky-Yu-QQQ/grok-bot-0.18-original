// ../packages/metrics/dist/index.js
function getMetricsBackend(ctx) {
  return ctx.get(metricsKey);
}
function createCounter(name, options) {
  const handle = {
    name,
    type: "counter",
    description: options === null || options === void 0 ? void 0 : options.description,
    labelNames: options === null || options === void 0 ? void 0 : options.labelNames
  };
  return {
    increment: (ctx, value, labels) => {
      const backend = getMetricsBackend(ctx);
      backend.increment(ctx, handle, value !== null && value !== void 0 ? value : 1, labels);
    },
    record: (ctx, value, labels) => {
      const backend = getMetricsBackend(ctx);
      backend.record(ctx, handle, value, labels);
    }
  };
}
function createGauge(name, options) {
  const handle = {
    name,
    type: "gauge",
    description: options === null || options === void 0 ? void 0 : options.description,
    labelNames: options === null || options === void 0 ? void 0 : options.labelNames
  };
  return {
    gauge: (ctx, value, labels) => {
      const backend = getMetricsBackend(ctx);
      backend.gauge(ctx, handle, value, labels);
    },
    record: (ctx, value, labels) => {
      const backend = getMetricsBackend(ctx);
      backend.record(ctx, handle, value, labels);
    }
  };
}
function createHistogram(name, options) {
  const handle = {
    name,
    type: "histogram",
    description: options === null || options === void 0 ? void 0 : options.description,
    labelNames: options === null || options === void 0 ? void 0 : options.labelNames
  };
  return {
    histogram: (ctx, value, labels) => {
      const backend = getMetricsBackend(ctx);
      backend.histogram(ctx, handle, value, labels);
    },
    record: (ctx, value, labels) => {
      const backend = getMetricsBackend(ctx);
      backend.record(ctx, handle, value, labels);
    }
  };
}
var defaultMetricsBackend, metricsKey;
var init_dist2 = __esm({
  "../packages/metrics/dist/index.js"() {
    "use strict";
    init_dist();
    init_label_middleware();
    defaultMetricsBackend = {
      record: () => {
      },
      increment: () => {
      },
      gauge: () => {
      },
      histogram: () => {
      }
    };
    metricsKey = createKey(/* @__PURE__ */ Symbol("metricsBackend"), defaultMetricsBackend);
  }
});

