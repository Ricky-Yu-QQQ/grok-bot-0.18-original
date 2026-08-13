// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@bufbuild+protobuf@1.10.1/node_modules/@bufbuild/protobuf/dist/esm/index.js
var init_esm = __esm({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@bufbuild+protobuf@1.10.1/node_modules/@bufbuild/protobuf/dist/esm/index.js"() {
    init_proto3();
    init_proto_int64();
    init_proto_base64();
    init_message();
    init_service_type();
    init_plugin_pb();
    init_api_pb();
    init_any_pb();
    init_descriptor_pb();
    init_duration_pb();
    init_empty_pb();
    init_field_mask_pb();
    init_source_context_pb();
    init_struct_pb();
    init_timestamp_pb();
    init_type_pb();
    init_wrappers_pb();
  }
});

// dune/src/internal/scheduling/clock.ts
function assertDelay(delayMs) {
  if (!Number.isFinite(delayMs) || delayMs < 0) {
    throw new RangeError("delayMs must be a finite non-negative number");
  }
}
var realClock;
var init_clock = __esm({
  "dune/src/internal/scheduling/clock.ts"() {
    "use strict";
    realClock = {
      now: () => Date.now(),
      monotonicNow: () => performance.now(),
      schedule(delayMs, fn) {
        assertDelay(delayMs);
        let active = true;
        const timer = globalThis.setTimeout(() => {
          if (!active) return;
          active = false;
          fn();
        }, delayMs);
        timer.unref?.();
        return {
          dispose() {
            if (!active) return;
            active = false;
            globalThis.clearTimeout(timer);
          }
        };
      }
    };
  }
});

// dune/src/internal/scheduling/policies.ts
function createTaskBoundaryPolicy(clock, options) {
  assertName(options.name);
  return {
    name: options.name,
    settled() {
      return new Promise((resolve14) => {
        clock.schedule(0, resolve14);
      });
    }
  };
}
function createDeadlinePolicy(clock, options) {
  assertName(options.name);
  assertDuration(options.timeoutMs, "timeoutMs");
  return {
    name: options.name,
    async run(work, signal) {
      if (signal?.aborted) throw abortReason(signal);
      const controller = new AbortController();
      let rejectTimeout = () => {
      };
      const timeout2 = new Promise((_2, reject3) => {
        rejectTimeout = reject3;
      });
      let rejectCancellation = () => {
      };
      const cancellation = new Promise((_2, reject3) => {
        rejectCancellation = reject3;
      });
      let removeAbortListener = () => {
      };
      if (signal != null) {
        const abort = () => {
          const reason = abortReason(signal);
          rejectCancellation(reason);
          controller.abort(reason);
        };
        signal.addEventListener("abort", abort, { once: true });
        removeAbortListener = () => signal.removeEventListener("abort", abort);
      }
      const deadline = clock.schedule(options.timeoutMs, () => {
        const error6 = new DeadlineExceededError(options.name);
        rejectTimeout(error6);
        controller.abort(error6);
      });
      try {
        return await Promise.race([work(controller.signal), timeout2, cancellation]);
      } finally {
        deadline.dispose();
        removeAbortListener();
      }
    }
  };
}
function createRetryPolicy(clock, options) {
  assertName(options.name);
  assertPositiveInteger(options.maxAttempts, "maxAttempts");
  assertDuration(options.initialDelayMs, "initialDelayMs");
  assertDuration(options.maxDelayMs, "maxDelayMs");
  if (options.maxDelayMs < options.initialDelayMs) {
    throw new RangeError("maxDelayMs must be at least initialDelayMs");
  }
  const backoffFactor = options.backoffFactor ?? 2;
  if (!Number.isFinite(backoffFactor) || backoffFactor < 1) {
    throw new RangeError("backoffFactor must be a finite number at least 1");
  }
  const shouldRetry = options.shouldRetry ?? (() => true);
  const policy = {
    name: options.name,
    schedule(attempt, signal) {
      assertPositiveInteger(attempt, "attempt");
      const growth = Math.min(backoffFactor ** (attempt - 1), Number.MAX_VALUE);
      const delayMs = Math.min(options.maxDelayMs, options.initialDelayMs * growth);
      return createDelay(clock, delayMs, signal);
    },
    async runWithRetry(work, signal) {
      const workSignal = signal ?? new AbortController().signal;
      let rejectCancellation = () => {
      };
      const cancellation = new Promise((_2, reject3) => {
        rejectCancellation = reject3;
      });
      let removeAbortListener = () => {
      };
      if (signal != null) {
        const abort = () => rejectCancellation(abortReason(signal));
        signal.addEventListener("abort", abort, { once: true });
        removeAbortListener = () => signal.removeEventListener("abort", abort);
      }
      try {
        for (let attempt = 1; ; attempt += 1) {
          if (signal?.aborted) throw abortReason(signal);
          try {
            return await Promise.race([work(attempt, workSignal), cancellation]);
          } catch (error6) {
            if (signal?.aborted) throw abortReason(signal);
            if (attempt >= options.maxAttempts || !shouldRetry(error6, attempt)) {
              throw error6;
            }
            const delay4 = policy.schedule(attempt, signal);
            try {
              await delay4.elapsed;
            } finally {
              delay4.dispose();
            }
          }
        }
      } finally {
        removeAbortListener();
      }
    }
  };
  return policy;
}
function createPollingPolicy(clock, options) {
  assertName(options.name);
  assertDuration(options.intervalMs, "intervalMs");
  if (options.intervalMs === 0) {
    throw new RangeError("intervalMs must be greater than 0");
  }
  return {
    name: options.name,
    start(tick, signal) {
      let active = true;
      let scheduled;
      let removeAbortListener = () => {
      };
      const dispose = () => {
        if (!active) return;
        active = false;
        scheduled?.dispose();
        scheduled = void 0;
        removeAbortListener();
      };
      const run = () => {
        scheduled = void 0;
        if (!active) return;
        let completion;
        try {
          completion = tick();
        } catch {
          dispose();
          return;
        }
        void completion.then(
          () => {
            if (!active) return;
            scheduled = clock.schedule(options.intervalMs, run);
          },
          () => dispose()
        );
      };
      const polling = { dispose };
      if (signal?.aborted) {
        dispose();
        return polling;
      }
      if (signal != null) {
        signal.addEventListener("abort", dispose, { once: true });
        removeAbortListener = () => signal.removeEventListener("abort", dispose);
      }
      run();
      return polling;
    }
  };
}
function createExpiryPolicy(clock, options) {
  assertName(options.name, "name");
  assertDuration(options.ttlMs, "ttlMs");
  const pending = /* @__PURE__ */ new Map();
  return {
    name: options.name,
    arm(key, onExpire) {
      pending.get(key)?.dispose();
      const scheduled = clock.schedule(options.ttlMs, () => {
        pending.delete(key);
        onExpire();
      });
      pending.set(key, scheduled);
      return {
        dispose() {
          const isCurrentArming = pending.get(key) === scheduled;
          if (!isCurrentArming) return;
          pending.delete(key);
          scheduled.dispose();
        }
      };
    }
  };
}
function createDelay(clock, delayMs, signal) {
  let settled = false;
  let resolveElapsed = () => {
  };
  let rejectElapsed = () => {
  };
  const elapsed = new Promise((resolve14, reject3) => {
    resolveElapsed = resolve14;
    rejectElapsed = reject3;
  });
  void elapsed.catch(() => {
  });
  let removeAbortListener = () => {
  };
  const scheduled = clock.schedule(delayMs, () => {
    if (settled) return;
    settled = true;
    removeAbortListener();
    resolveElapsed();
  });
  const cancel = (reason) => {
    if (settled) return;
    settled = true;
    scheduled.dispose();
    removeAbortListener();
    rejectElapsed(reason);
  };
  if (signal?.aborted) {
    cancel(abortReason(signal));
  } else if (signal != null) {
    const abort = () => cancel(abortReason(signal));
    signal.addEventListener("abort", abort, { once: true });
    removeAbortListener = () => signal.removeEventListener("abort", abort);
  }
  return {
    elapsed,
    dispose: () => cancel(createAbortError())
  };
}
function abortReason(signal) {
  return signal.reason ?? createAbortError();
}
function createAbortError() {
  const error6 = new Error("Operation aborted");
  error6.name = "AbortError";
  return error6;
}
function assertName(name, field = "name") {
  if (name.trim().length === 0) {
    throw new TypeError(`${field} must not be empty`);
  }
}
function assertDuration(value, name) {
  if (!Number.isFinite(value) || value < 0) {
    throw new RangeError(`${name} must be a finite non-negative number`);
  }
}
function assertPositiveInteger(value, name) {
  if (!Number.isInteger(value) || value < 1) {
    throw new RangeError(`${name} must be a positive integer`);
  }
}
var DeadlineExceededError;
var init_policies = __esm({
  "dune/src/internal/scheduling/policies.ts"() {
    "use strict";
    DeadlineExceededError = class extends Error {
      constructor(policyName) {
        super(`Deadline exceeded for ${policyName}`);
        this.policyName = policyName;
        this.name = "DeadlineExceededError";
      }
      policyName;
      code = "deadline_exceeded";
    };
  }
});

// dune/src/scheduling.ts
function createDeadlinePolicy2(options) {
  return createDeadlinePolicy(realClock, options);
}
function createRetryPolicy2(options) {
  return createRetryPolicy(realClock, options);
}
function createPollingPolicy2(options) {
  return createPollingPolicy(realClock, options);
}
function createTaskBoundaryPolicy2(options) {
  return createTaskBoundaryPolicy(realClock, options);
}
function createExpiryPolicy2(options) {
  return createExpiryPolicy(realClock, options);
}
var init_scheduling = __esm({
  "dune/src/scheduling.ts"() {
    "use strict";
    init_clock();
    init_policies();
    init_policies();
  }
});

// src/electron-main/desktop-edge-failures.ts
function installDesktopEdgeFailureReporter(next) {
  reporter = next;
  const flush2 = pendingPreInstall;
  pendingPreInstall = [];
  if (next == null) return;
  for (const failure of flush2) next(failure);
}
function errorClassOf(error6) {
  if (!(error6 instanceof Error)) return typeof error6;
  return error6.name.length > 0 ? error6.name : "Error";
}
function reportDesktopEdgeFailure(area, leg, error6) {
  reportDesktopEdgeFailureClass(area, leg, errorClassOf(error6));
}
function reportDesktopEdgeFailureClass(area, leg, errorClass) {
  const failure = { area, leg, errorClass };
  if (reporter != null) {
    reporter(failure);
    return;
  }
  if (pendingPreInstall.length >= PRE_INSTALL_BUFFER_CAP) return;
  pendingPreInstall.push(failure);
}
var PRE_INSTALL_BUFFER_CAP, reporter, pendingPreInstall;
var init_desktop_edge_failures = __esm({
  "src/electron-main/desktop-edge-failures.ts"() {
    "use strict";
    PRE_INSTALL_BUFFER_CAP = 32;
    pendingPreInstall = [];
  }
});

