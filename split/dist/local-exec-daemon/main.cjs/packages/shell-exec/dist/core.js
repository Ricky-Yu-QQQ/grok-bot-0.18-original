// ../packages/shell-exec/dist/core.js
function spawnWithSignal(command, args = [], options = {}, sandboxPolicy, signal) {
  if (signal?.aborted) {
    const error4 = new Error("Operation was aborted");
    error4.name = "AbortError";
    const mockChild = new (require("node:events")).EventEmitter();
    process.nextTick(() => {
      mockChild.emit("error", error4);
    });
    return mockChild;
  }
  const child = spawnInSandbox(command, args, {
    ...options,
    env: withConfiguredRipgrepEnv(options.env ?? process.env)
  }, sandboxPolicy);
  if (signal) {
    const abortHandler = () => {
      if (child.pid) {
        try {
          if (options.detached) {
            try {
              process.kill(-child.pid, "SIGTERM");
            } catch {
              child.kill("SIGTERM");
            }
          } else {
            child.kill("SIGTERM");
          }
          const forceKillTimeout = setTimeout(() => {
            if (!child.killed && child.pid) {
              try {
                if (options.detached) {
                  try {
                    process.kill(-child.pid, "SIGKILL");
                  } catch {
                    child.kill("SIGKILL");
                  }
                } else {
                  child.kill("SIGKILL");
                }
              } catch (_killError) {
              }
            }
          }, 1e3);
          child.once("exit", () => {
            clearTimeout(forceKillTimeout);
          });
        } catch (_error) {
        }
      }
    };
    signal.addEventListener("abort", abortHandler, { once: true });
    child.once("exit", () => {
      signal.removeEventListener("abort", abortHandler);
    });
  }
  return child;
}
function killDetachedProcessGroup(pid, signal, forceKillAfterMs) {
  if (!pid) {
    return;
  }
  try {
    process.kill(-pid, signal);
  } catch {
    return;
  }
  if (signal === "SIGTERM" && forceKillAfterMs !== void 0 && forceKillAfterMs > 0) {
    setTimeout(() => {
      try {
        process.kill(-pid, "SIGKILL");
      } catch {
      }
    }, forceKillAfterMs);
  }
}
function ignoreStreamErrors(stream2) {
  stream2?.on("error", () => {
  });
}
function writeShellStatePipe(inFd, state) {
  if (!inFd) {
    return;
  }
  ignoreStreamErrors(inFd);
  inFd.write(state);
  inFd.end();
}
function attachShellStateOutput(outFd, onChunk) {
  if (!outFd) {
    return;
  }
  ignoreStreamErrors(outFd);
  outFd.on("data", (data) => {
    onChunk(data.toString());
  });
}
function splitPwdAndState(state) {
  const firstLineIndex = state.indexOf("\n");
  const cwd = state.substring(0, firstLineIndex);
  const rest = state.substring(firstLineIndex);
  return { cwd, rest };
}
function parseShellStateOutput(fullOutput, marker) {
  const markerWithNewline = `${marker}
`;
  const markerIndex = fullOutput.indexOf(markerWithNewline);
  return markerIndex >= 0 ? fullOutput.slice(markerIndex + markerWithNewline.length) : fullOutput;
}
var init_core2 = __esm({
  "../packages/shell-exec/dist/core.js"() {
    "use strict";
    init_ripgrep();
    init_sandbox();
    init_types3();
  }
});

