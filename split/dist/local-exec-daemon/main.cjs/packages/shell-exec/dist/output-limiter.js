// ../packages/shell-exec/dist/output-limiter.js
function coalesceAdjacentShellOutputEvents(events) {
  if (events.length === 0) {
    return [];
  }
  const coalesced = [];
  let currentType = events[0].type;
  let dataChunks = [events[0].data];
  for (let index = 1; index < events.length; index++) {
    const next = events[index];
    if (next.type === currentType) {
      dataChunks.push(next.data);
      continue;
    }
    coalesced.push({ type: currentType, data: Buffer.concat(dataChunks) });
    currentType = next.type;
    dataChunks = [next.data];
  }
  coalesced.push({ type: currentType, data: Buffer.concat(dataChunks) });
  return coalesced;
}
function toError(error4) {
  return error4 instanceof Error ? error4 : new Error(String(error4));
}
function attachShellOutputStreams(options) {
  if (!options.bufferOutputEvents) {
    const writeOutputEvent = (type2, data) => {
      void options.writable.write({ type: type2, data }).catch(() => {
      });
    };
    options.stdout?.on("data", (data) => {
      writeOutputEvent("stdout", data);
    });
    options.stderr?.on("data", (data) => {
      writeOutputEvent("stderr", data);
    });
    return {
      async waitForOutput() {
      },
      async flush() {
      }
    };
  }
  const limiter = new ShellOutputLimiter(options.writable, options.outputLimiterOptions);
  let outputPumpError;
  const outputPumpPromise = Promise.all([
    pumpShellOutputStream(options.stdout, "stdout", limiter),
    pumpShellOutputStream(options.stderr, "stderr", limiter)
  ]).then(() => void 0).catch((error4) => {
    outputPumpError = error4;
  });
  return {
    async waitForOutput() {
      await outputPumpPromise;
      if (outputPumpError !== void 0) {
        throw toError(outputPumpError);
      }
    },
    async flush() {
      await limiter.flush();
    }
  };
}
async function pumpShellOutputStream(stream2, type2, limiter) {
  if (!stream2)
    return;
  for await (const chunk of stream2) {
    await limiter.push(type2, chunk);
  }
}
var SHELL_OUTPUT_LIMITER_DEFAULTS, ShellOutputLimiter;
var init_output_limiter = __esm({
  "../packages/shell-exec/dist/output-limiter.js"() {
    "use strict";
    SHELL_OUTPUT_LIMITER_DEFAULTS = {
      flushIntervalMs: 50,
      maxBufferedBytes: 256 * 1024
    };
    ShellOutputLimiter = class {
      writable;
      pending = [];
      pendingBytes = 0;
      flushTimeout;
      flushPromise;
      flushIntervalMs;
      maxBufferedBytes;
      constructor(writable, options) {
        this.writable = writable;
        this.flushIntervalMs = options?.flushIntervalMs ?? SHELL_OUTPUT_LIMITER_DEFAULTS.flushIntervalMs;
        this.maxBufferedBytes = options?.maxBufferedBytes ?? SHELL_OUTPUT_LIMITER_DEFAULTS.maxBufferedBytes;
      }
      async push(type2, data) {
        if (data.length === 0)
          return;
        this.pending.push({ type: type2, data });
        this.pendingBytes += data.length;
        if (this.pendingBytes >= this.maxBufferedBytes) {
          await this.flush();
          return;
        }
        this.scheduleFlush();
      }
      async flush() {
        this.clearFlushTimeout();
        if (this.flushPromise) {
          await this.flushPromise;
          if (this.pendingBytes > 0) {
            await this.flush();
          }
          return;
        }
        if (this.pendingBytes === 0)
          return;
        const pendingEvents = this.pending;
        this.pending = [];
        this.pendingBytes = 0;
        this.flushPromise = this.writeBufferedOutput(pendingEvents);
        try {
          await this.flushPromise;
        } finally {
          this.flushPromise = void 0;
        }
      }
      async close() {
        await this.flush();
      }
      scheduleFlush() {
        if (this.flushTimeout !== void 0)
          return;
        this.flushTimeout = setTimeout(() => {
          this.flushTimeout = void 0;
          void this.flush();
        }, this.flushIntervalMs);
      }
      clearFlushTimeout() {
        if (this.flushTimeout === void 0)
          return;
        clearTimeout(this.flushTimeout);
        this.flushTimeout = void 0;
      }
      async writeBufferedOutput(events) {
        for (const event of coalesceAdjacentShellOutputEvents(events)) {
          try {
            await this.writable.write(event);
          } catch {
          }
        }
      }
    };
  }
});

