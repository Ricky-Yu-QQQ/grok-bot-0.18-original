// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+core@10.17.0/node_modules/@sentry/core/build/esm/utils/exports.js
function replaceExports(exports2, exportName, wrappedConstructor) {
  const original = exports2[exportName];
  if (typeof original !== "function") {
    return;
  }
  try {
    exports2[exportName] = wrappedConstructor;
  } catch (error4) {
    Object.defineProperty(exports2, exportName, {
      value: wrappedConstructor,
      writable: true,
      configurable: true,
      enumerable: true
    });
  }
  if (exports2.default === original) {
    try {
      exports2.default = wrappedConstructor;
    } catch (error4) {
      Object.defineProperty(exports2, "default", {
        value: wrappedConstructor,
        writable: true,
        configurable: true,
        enumerable: true
      });
    }
  }
}

