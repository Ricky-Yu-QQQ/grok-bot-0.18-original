// ../packages/constants/dist/index.js
var init_dist = __esm({
  "../packages/constants/dist/index.js"() {
    "use strict";
    init_agent_store_ids();
    init_auto_spillover_ui();
    init_cloud_agent();
    init_environment_setup();
    init_git_diff();
    init_mcp();
    init_permissions();
    init_project_conversation();
    init_project_send_message();
    init_repo_label();
    init_sand_box();
    init_sand_box_archive();
    init_sand_supervisor();
    init_smart_mode_classifier();
    init_system_notification();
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
function createTaskBoundaryPolicy(clock, options2) {
  assertName(options2.name);
  return {
    name: options2.name,
    settled() {
      return new Promise((resolve30) => {
        clock.schedule(0, resolve30);
      });
    }
  };
}
function createDeadlinePolicy(clock, options2) {
  assertName(options2.name);
  assertDuration(options2.timeoutMs, "timeoutMs");
  return {
    name: options2.name,
    async run(work, signal) {
      if (signal?.aborted) throw abortReason2(signal);
      const controller = new AbortController();
      let rejectTimeout = () => {
      };
      const timeout2 = new Promise((_2, reject2) => {
        rejectTimeout = reject2;
      });
      let rejectCancellation = () => {
      };
      const cancellation = new Promise((_2, reject2) => {
        rejectCancellation = reject2;
      });
      let removeAbortListener = () => {
      };
      if (signal != null) {
        const abort = () => {
          const reason = abortReason2(signal);
          rejectCancellation(reason);
          controller.abort(reason);
        };
        signal.addEventListener("abort", abort, { once: true });
        removeAbortListener = () => signal.removeEventListener("abort", abort);
      }
      const deadline = clock.schedule(options2.timeoutMs, () => {
        const error4 = new DeadlineExceededError(options2.name);
        rejectTimeout(error4);
        controller.abort(error4);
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
function createRetryPolicy(clock, options2) {
  assertName(options2.name);
  assertPositiveInteger(options2.maxAttempts, "maxAttempts");
  assertDuration(options2.initialDelayMs, "initialDelayMs");
  assertDuration(options2.maxDelayMs, "maxDelayMs");
  if (options2.maxDelayMs < options2.initialDelayMs) {
    throw new RangeError("maxDelayMs must be at least initialDelayMs");
  }
  const backoffFactor = options2.backoffFactor ?? 2;
  if (!Number.isFinite(backoffFactor) || backoffFactor < 1) {
    throw new RangeError("backoffFactor must be a finite number at least 1");
  }
  const shouldRetry = options2.shouldRetry ?? (() => true);
  const policy = {
    name: options2.name,
    schedule(attempt, signal) {
      assertPositiveInteger(attempt, "attempt");
      const growth = Math.min(backoffFactor ** (attempt - 1), Number.MAX_VALUE);
      const delayMs = Math.min(options2.maxDelayMs, options2.initialDelayMs * growth);
      return createDelay(clock, delayMs, signal);
    },
    async runWithRetry(work, signal) {
      const workSignal = signal ?? new AbortController().signal;
      let rejectCancellation = () => {
      };
      const cancellation = new Promise((_2, reject2) => {
        rejectCancellation = reject2;
      });
      let removeAbortListener = () => {
      };
      if (signal != null) {
        const abort = () => rejectCancellation(abortReason2(signal));
        signal.addEventListener("abort", abort, { once: true });
        removeAbortListener = () => signal.removeEventListener("abort", abort);
      }
      try {
        for (let attempt = 1; ; attempt += 1) {
          if (signal?.aborted) throw abortReason2(signal);
          try {
            return await Promise.race([work(attempt, workSignal), cancellation]);
          } catch (error4) {
            if (signal?.aborted) throw abortReason2(signal);
            if (attempt >= options2.maxAttempts || !shouldRetry(error4, attempt)) {
              throw error4;
            }
            const delay6 = policy.schedule(attempt, signal);
            try {
              await delay6.elapsed;
            } finally {
              delay6.dispose();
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
function createPollingPolicy(clock, options2) {
  assertName(options2.name);
  assertDuration(options2.intervalMs, "intervalMs");
  if (options2.intervalMs === 0) {
    throw new RangeError("intervalMs must be greater than 0");
  }
  return {
    name: options2.name,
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
            scheduled = clock.schedule(options2.intervalMs, run);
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
function createDebouncePolicy(clock, options2) {
  assertName(options2.name);
  assertDuration(options2.delayMs, "delayMs");
  const wrap2 = (fn) => {
    let active = true;
    let scheduled;
    return Object.assign(
      (...args) => {
        if (!active) return;
        scheduled?.dispose();
        scheduled = clock.schedule(options2.delayMs, () => {
          scheduled = void 0;
          fn(...args);
        });
      },
      {
        dispose() {
          if (!active) return;
          active = false;
          scheduled?.dispose();
          scheduled = void 0;
        }
      }
    );
  };
  return {
    name: options2.name,
    wrap: wrap2
  };
}
function createIdleWatchdogPolicy(clock, options2) {
  assertName(options2.name, "name");
  assertDuration(options2.idleMs, "idleMs");
  return {
    name: options2.name,
    arm(onIdle) {
      let active = true;
      let scheduled;
      const rearm = () => {
        scheduled?.dispose();
        scheduled = clock.schedule(options2.idleMs, () => {
          scheduled = void 0;
          onIdle();
        });
      };
      rearm();
      return {
        kick() {
          if (!active) return;
          rearm();
        },
        dispose() {
          if (!active) return;
          active = false;
          scheduled?.dispose();
          scheduled = void 0;
        }
      };
    }
  };
}
function createExpiryPolicy(clock, options2) {
  assertName(options2.name, "name");
  assertDuration(options2.ttlMs, "ttlMs");
  const pending = /* @__PURE__ */ new Map();
  return {
    name: options2.name,
    arm(key, onExpire) {
      pending.get(key)?.dispose();
      const scheduled = clock.schedule(options2.ttlMs, () => {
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
  const elapsed = new Promise((resolve30, reject2) => {
    resolveElapsed = resolve30;
    rejectElapsed = reject2;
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
    cancel(abortReason2(signal));
  } else if (signal != null) {
    const abort = () => cancel(abortReason2(signal));
    signal.addEventListener("abort", abort, { once: true });
    removeAbortListener = () => signal.removeEventListener("abort", abort);
  }
  return {
    elapsed,
    dispose: () => cancel(createAbortError())
  };
}
function abortReason2(signal) {
  return signal.reason ?? createAbortError();
}
function createAbortError() {
  const error4 = new Error("Operation aborted");
  error4.name = "AbortError";
  return error4;
}
function assertName(name17, field = "name") {
  if (name17.trim().length === 0) {
    throw new TypeError(`${field} must not be empty`);
  }
}
function assertDuration(value, name17) {
  if (!Number.isFinite(value) || value < 0) {
    throw new RangeError(`${name17} must be a finite non-negative number`);
  }
}
function assertPositiveInteger(value, name17) {
  if (!Number.isInteger(value) || value < 1) {
    throw new RangeError(`${name17} must be a positive integer`);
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
function createDeadlinePolicy2(options2) {
  return createDeadlinePolicy(realClock, options2);
}
function createRetryPolicy2(options2) {
  return createRetryPolicy(realClock, options2);
}
function createPollingPolicy2(options2) {
  return createPollingPolicy(realClock, options2);
}
function createDebouncePolicy2(options2) {
  return createDebouncePolicy(realClock, options2);
}
function createIdleWatchdogPolicy2(options2) {
  return createIdleWatchdogPolicy(realClock, options2);
}
function createTaskBoundaryPolicy2(options2) {
  return createTaskBoundaryPolicy(realClock, options2);
}
function createExpiryPolicy2(options2) {
  return createExpiryPolicy(realClock, options2);
}
var init_scheduling = __esm({
  "dune/src/scheduling.ts"() {
    "use strict";
    init_clock();
    init_policies();
    init_policies();
  }
});

