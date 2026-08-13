// ../packages/codebase-telemetry/dist/utils/abort.js
var __awaiter64 = function(thisArg, _arguments, P2, generator) {
  function adopt(value) {
    return value instanceof P2 ? value : new P2(function(resolve30) {
      resolve30(value);
    });
  }
  return new (P2 || (P2 = Promise))(function(resolve30, reject2) {
    function fulfilled(value) {
      try {
        step(generator.next(value));
      } catch (e) {
        reject2(e);
      }
    }
    function rejected(value) {
      try {
        step(generator["throw"](value));
      } catch (e) {
        reject2(e);
      }
    }
    function step(result) {
      result.done ? resolve30(result.value) : adopt(result.value).then(fulfilled, rejected);
    }
    step((generator = generator.apply(thisArg, _arguments || [])).next());
  });
};
function rejectWhenAborted2(signal, operation) {
  return __awaiter64(this, void 0, void 0, function* () {
    let onAbort;
    const result = new Promise((resolve30, reject2) => {
      onAbort = () => reject2(signal.reason);
      signal.addEventListener("abort", onAbort, { once: true });
      signal.throwIfAborted();
      operation().then(resolve30, reject2);
    });
    try {
      return yield result;
    } finally {
      signal.removeEventListener("abort", onAbort);
    }
  });
}

