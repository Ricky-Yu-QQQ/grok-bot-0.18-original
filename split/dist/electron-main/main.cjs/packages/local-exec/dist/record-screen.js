// ../packages/local-exec/dist/record-screen.js
var import_node_child_process7, fs7, path6, import_node_util8, __addDisposableResource6, __disposeResources6, execFileAsync4, RECORDING_STAGING_DIR, LocalRecordScreenExecutor;
var init_record_screen2 = __esm({
  "../packages/local-exec/dist/record-screen.js"() {
    "use strict";
    import_node_child_process7 = require("node:child_process");
    fs7 = __toESM(require("node:fs/promises"), 1);
    path6 = __toESM(require("node:path"), 1);
    import_node_util8 = require("node:util");
    init_dist();
    init_record_screen_exec_pb();
    init_dist3();
    init_esm();
    init_computer_use3();
    __addDisposableResource6 = function(env, value, async) {
      if (value !== null && value !== void 0) {
        if (typeof value !== "object" && typeof value !== "function") throw new TypeError("Object expected.");
        var dispose, inner;
        if (async) {
          if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
          dispose = value[Symbol.asyncDispose];
        }
        if (dispose === void 0) {
          if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
          dispose = value[Symbol.dispose];
          if (async) inner = dispose;
        }
        if (typeof dispose !== "function") throw new TypeError("Object not disposable.");
        if (inner) dispose = function() {
          try {
            inner.call(this);
          } catch (e) {
            return Promise.reject(e);
          }
        };
        env.stack.push({ value, dispose, async });
      } else if (async) {
        env.stack.push({ async: true });
      }
      return value;
    };
    __disposeResources6 = /* @__PURE__ */ (function(SuppressedError2) {
      return function(env) {
        function fail(e) {
          env.error = env.hasError ? new SuppressedError2(e, env.error, "An error was suppressed during disposal.") : e;
          env.hasError = true;
        }
        var r, s3 = 0;
        function next() {
          while (r = env.stack.pop()) {
            try {
              if (!r.async && s3 === 1) return s3 = 0, env.stack.push(r), Promise.resolve().then(next);
              if (r.dispose) {
                var result = r.dispose.call(r.value);
                if (r.async) return s3 |= 2, Promise.resolve(result).then(next, function(e) {
                  fail(e);
                  return next();
                });
              } else s3 |= 1;
            } catch (e) {
              fail(e);
            }
          }
          if (s3 === 1) return env.hasError ? Promise.reject(env.error) : Promise.resolve();
          if (env.hasError) throw env.error;
        }
        return next();
      };
    })(typeof SuppressedError === "function" ? SuppressedError : function(error6, suppressed, message) {
      var e = new Error(message);
      return e.name = "SuppressedError", e.error = error6, e.suppressed = suppressed, e;
    });
    execFileAsync4 = (0, import_node_util8.promisify)(import_node_child_process7.execFile);
    RECORDING_STAGING_DIR = "/opt/cursor/recording-staging/";
    LocalRecordScreenExecutor = class _LocalRecordScreenExecutor {
      constructor(options) {
        this.activeRecording = null;
        this.onRecordingStartedCallback = null;
        this.onRecordingStoppedCallback = null;
        this.recordingStoppedCallbackInvoked = false;
        this.artifactsDir = options.artifactsDir;
        this.stagingDir = options.stagingDir ?? RECORDING_STAGING_DIR;
        this.display = options.display;
        this.disablePolishedRendering = options.disablePolishedRendering ?? false;
        this.polishedRenderer = options.polishedRenderer;
        if (!this.disablePolishedRendering) {
          if (!this.polishedRenderer) {
            throw new Error("record_screen requires a polished recording renderer when polished rendering is enabled. This tool should run via exec-daemon where that dependency is bundled.");
          }
          this.polishedRenderer.assertAvailable();
        }
      }
      /**
       * Set callback for when recording starts.
       * Used to wire the InputEventLogger to the X11Executor.
       */
      setOnRecordingStarted(callback) {
        this.onRecordingStartedCallback = callback;
      }
      /**
       * Set callback for when recording stops.
       */
      setOnRecordingStopped(callback) {
        this.onRecordingStoppedCallback = callback;
      }
      /**
       * Invoke the stopped callback exactly once per recording session.
       */
      invokeStoppedCallbackOnce() {
        if (!this.recordingStoppedCallbackInvoked && this.onRecordingStoppedCallback) {
          this.recordingStoppedCallbackInvoked = true;
          this.onRecordingStoppedCallback();
        }
      }
      /**
       * Clean up recording resources (ffmpeg process, event logger).
       * Safe to call multiple times.
       */
      async cleanupRecording(state) {
        try {
          await state.inputEventLogger.stop();
        } catch {
        }
        if (!state.childProcess.killed && state.childProcess.pid) {
          try {
            await this.stopFfmpegRecording(state);
          } catch {
            try {
              process.kill(state.childProcess.pid, "SIGKILL");
            } catch {
            }
          }
        }
      }
      /**
       * Get the active InputEventLogger (if recording is in progress).
       */
      getActiveInputEventLogger() {
        return this.activeRecording?.inputEventLogger ?? null;
      }
      /**
       * Dispose the executor, cleaning up any active recording.
       * Discards recording data - use SAVE_RECORDING first if you want to keep it.
       */
      async dispose() {
        if (this.activeRecording) {
          await this.cleanupRecording(this.activeRecording);
          this.invokeStoppedCallbackOnce();
          try {
            await fs7.rm(this.activeRecording.sessionDir, {
              force: true,
              recursive: true
            });
          } catch {
          }
          this.activeRecording = null;
        }
      }
      /**
       * Sanitize tool_call_id for use in file paths
       */
      sanitizeToolCallId(toolCallId) {
        return toolCallId.replace(/[^a-zA-Z0-9_-]/g, "_");
      }
      /**
       * Ensure the recordings directory exists
       */
      async ensureRecordingDirectoryExists() {
        await fs7.mkdir(this.stagingDir, { recursive: true });
        await fs7.mkdir(this.artifactsDir, { recursive: true });
      }
      /**
       * Build a unique session directory for a recording.
       * Each recording gets its own directory containing all artifacts.
       */
      buildSessionDir(toolCallId) {
        const sanitized = this.sanitizeToolCallId(toolCallId);
        const timestamp2 = (/* @__PURE__ */ new Date()).toISOString().replace(/[:.]/g, "-");
        const dirname27 = `session-${timestamp2}-${sanitized}`;
        return path6.join(this.stagingDir, dirname27);
      }
      /**
       * Validate and normalize save_as_filename.
       * Returns a result object with either:
       * - success: true with the normalized filename
       * - success: false with a rejection reason
       */
      validateAndNormalizeSaveAsFilename(saveAsFilename) {
        let filename = saveAsFilename.trim();
        if (filename.startsWith(this.artifactsDir)) {
          filename = filename.slice(this.artifactsDir.length);
          if (filename.startsWith("/")) {
            filename = filename.slice(1);
          }
        }
        filename = filename.trim();
        if (filename.length === 0) {
          return {
            success: false,
            reason: RequestedFilePathRejectedReason.UNSPECIFIED
          };
        }
        if (filename.includes("/") || filename.includes("\\")) {
          return {
            success: false,
            reason: RequestedFilePathRejectedReason.SLASHES_NOT_ALLOWED
          };
        }
        filename = filename.replace(/[^a-zA-Z0-9 ._-]/g, "_");
        filename = filename.trim();
        if (filename.length === 0) {
          return {
            success: false,
            reason: RequestedFilePathRejectedReason.UNSPECIFIED
          };
        }
        if (filename.length > 128) {
          filename = filename.slice(0, 128).trim();
        }
        if (!filename.toLowerCase().endsWith(".mp4")) {
          filename = `${filename}.mp4`;
        }
        return { success: true, filename };
      }
      async pathExists(targetPath) {
        try {
          await fs7.access(targetPath);
          return true;
        } catch {
          return false;
        }
      }
      async movePolishedVideo(sourcePath, destinationPath) {
        try {
          await fs7.rename(sourcePath, destinationPath);
          return;
        } catch (error6) {
          if (!(error6 instanceof Error) || !("code" in error6) || error6.code !== "EXDEV") {
            throw error6;
          }
        }
        try {
          await fs7.copyFile(sourcePath, destinationPath, fs7.constants.COPYFILE_EXCL);
        } catch (error6) {
          if (!(error6 instanceof Error) || !("code" in error6) || error6.code !== "EEXIST") {
            await fs7.rm(destinationPath, { force: true }).catch(() => void 0);
          }
          throw error6;
        }
        try {
          await fs7.unlink(sourcePath);
        } catch (error6) {
          await fs7.rm(destinationPath, { force: true }).catch(() => void 0);
          throw error6;
        }
      }
      /**
       * Resolve a unique path in artifactsDir for a preferred filename.
       * If the name is already taken, append "-2", "-3", etc. before extension.
       */
      async getUniqueArtifactVideoPath(preferredFilename) {
        const parsed2 = path6.parse(preferredFilename);
        const baseName = parsed2.name || "recording";
        const extension2 = parsed2.ext || ".mp4";
        let candidateFilename = `${baseName}${extension2}`;
        let suffix = 2;
        while (await this.pathExists(path6.join(this.artifactsDir, candidateFilename))) {
          candidateFilename = `${baseName}-${suffix}${extension2}`;
          suffix++;
        }
        return path6.join(this.artifactsDir, candidateFilename);
      }
      /**
       * Resolve final output video path and any save_as_filename rejection reason.
       */
      async resolveArtifactVideoPath(options) {
        const { saveAsFilename, stagingSessionDir } = options;
        let requestedFilePathRejectedReason;
        let preferredFilename;
        if (saveAsFilename) {
          const validationResult = this.validateAndNormalizeSaveAsFilename(saveAsFilename);
          if (validationResult.success) {
            preferredFilename = validationResult.filename;
          } else {
            requestedFilePathRejectedReason = validationResult.reason;
            preferredFilename = `${path6.basename(stagingSessionDir)}.mp4`;
          }
        } else {
          preferredFilename = `${path6.basename(stagingSessionDir)}.mp4`;
        }
        const finalVideoPath = await this.getUniqueArtifactVideoPath(preferredFilename);
        return { finalVideoPath, requestedFilePathRejectedReason };
      }
      /**
       * Get video duration in milliseconds using ffprobe.
       */
      async getVideoDurationMs(videoPath) {
        const { stdout } = await execFileAsync4("ffprobe", [
          "-v",
          "error",
          "-show_entries",
          "format=duration",
          "-of",
          "default=noprint_wrappers=1:nokey=1",
          videoPath
        ]);
        const durationSec = parseFloat(stdout.trim());
        if (!Number.isFinite(durationSec) || durationSec < 0) {
          throw new Error(`Invalid video duration from ffprobe: ${stdout.trim()}`);
        }
        return Math.floor(durationSec * 1e3);
      }
      /**
       * Get video dimensions using ffprobe.
       */
      async getVideoDimensions(videoPath) {
        const { stdout } = await execFileAsync4("ffprobe", [
          "-v",
          "error",
          "-select_streams",
          "v:0",
          "-show_entries",
          "stream=width,height",
          "-of",
          "csv=p=0:s=x",
          videoPath
        ]);
        const [widthStr, heightStr] = stdout.trim().split("x");
        const width = Number.parseInt(widthStr, 10);
        const height = Number.parseInt(heightStr, 10);
        if (!Number.isFinite(width) || !Number.isFinite(height)) {
          throw new Error(`Invalid video dimensions from ffprobe: ${stdout.trim()}`);
        }
        if (width <= 0 || height <= 0) {
          throw new Error(`Invalid non-positive video dimensions from ffprobe: ${stdout.trim()}`);
        }
        return { width, height };
      }
      async renderPolished(stagingSessionDir) {
        const recordingDir = path6.join(stagingSessionDir, "recording");
        const polishedVideoPath = path6.join(recordingDir, "recording_full.mp4");
        await this.polishedRenderer.renderRecordingSession({
          stagingSessionDir,
          outputVideoPath: polishedVideoPath,
          fps: _LocalRecordScreenExecutor.PROXY_TARGET_FPS,
          includeBrandTag: true
        });
        await fs7.access(polishedVideoPath, fs7.constants.R_OK);
        return polishedVideoPath;
      }
      /**
       * Get video framerate using ffprobe.
       * Returns a rounded fps value, defaults to PROXY_TARGET_FPS on failure.
       */
      async getVideoFramerate(videoPath) {
        try {
          const { stdout } = await execFileAsync4("ffprobe", [
            "-v",
            "error",
            "-select_streams",
            "v:0",
            "-show_entries",
            "stream=r_frame_rate",
            "-of",
            "default=noprint_wrappers=1:nokey=1",
            videoPath
          ]);
          const rate = stdout.trim();
          if (rate.includes("/")) {
            const [numStr, denStr] = rate.split("/");
            const num = Number.parseFloat(numStr);
            const den = Number.parseFloat(denStr);
            if (Number.isFinite(num) && Number.isFinite(den) && den !== 0) {
              const fps = num / den;
              if (fps > 0 && fps < 500) {
                return Math.round(fps);
              }
            }
          } else {
            const fps = Number.parseFloat(rate);
            if (Number.isFinite(fps) && fps > 0 && fps < 500) {
              return Math.round(fps);
            }
          }
          console.warn(`[record-screen] Unexpected ffprobe r_frame_rate output "${rate}", defaulting to ${_LocalRecordScreenExecutor.PROXY_TARGET_FPS}fps`);
        } catch (error6) {
          console.warn(`[record-screen] Failed to read video framerate: ${error6 instanceof Error ? error6.message : String(error6)}, defaulting to ${_LocalRecordScreenExecutor.PROXY_TARGET_FPS}fps`);
        }
        return _LocalRecordScreenExecutor.PROXY_TARGET_FPS;
      }
      /**
       * Start ffmpeg recording to a single MP4 file.
       *
       * Records with crash-resistant settings (movflags +faststart written at end).
       * Returns both the process and a promise that resolves when ffmpeg has started
       * writing frames (for accurate timestamp synchronization).
       */
      async startFfmpegRecording(resolution, sessionDir) {
        const recordingDir = path6.join(sessionDir, "recording");
        await fs7.mkdir(recordingDir, { recursive: true });
        const proxyPath = path6.join(recordingDir, "recording_render_proxy_1080p.mp4");
        let refreshRate;
        try {
          const displayResult = await detectDisplay(this.display);
          refreshRate = displayResult.display.refreshRate;
        } catch (error6) {
          console.warn(`[record-screen] Failed to detect refresh rate: ${error6 instanceof Error ? error6.message : String(error6)}, using default ${_LocalRecordScreenExecutor.DEFAULT_REFRESH_RATE}Hz`);
          refreshRate = _LocalRecordScreenExecutor.DEFAULT_REFRESH_RATE;
        }
        const args = [
          "-video_size",
          resolution,
          "-framerate",
          String(refreshRate),
          "-draw_mouse",
          "0",
          "-f",
          "x11grab",
          "-i",
          this.display,
          "-vf",
          `scale=${_LocalRecordScreenExecutor.PROXY_TARGET_WIDTH}:-2:flags=lanczos,fps=${_LocalRecordScreenExecutor.PROXY_TARGET_FPS}`,
          "-c:v",
          "libx264",
          "-preset",
          _LocalRecordScreenExecutor.PROXY_PRESET,
          "-crf",
          String(_LocalRecordScreenExecutor.PROXY_CRF),
          "-pix_fmt",
          "yuv420p",
          "-profile:v",
          "high",
          "-x264-params",
          "keyint=1:min-keyint=1:scenecut=0:bframes=0",
          "-movflags",
          "+faststart",
          "-tune",
          "fastdecode",
          "-y",
          proxyPath
        ];
        const child = (0, import_node_child_process7.spawn)("ffmpeg", args, {
          stdio: ["ignore", "pipe", "pipe"],
          detached: true
        });
        resetChildOomScoreAdj(child.pid);
        const videoStartedPromise = new Promise((resolve14, reject3) => {
          let stderrBuffer = "";
          let hasStarted = false;
          const onStderr = (data) => {
            stderrBuffer += data.toString();
            if (!hasStarted && stderrBuffer.includes("frame=")) {
              hasStarted = true;
              resolve14(Date.now());
            }
          };
          child.stderr?.on("data", onStderr);
          const timeout2 = setTimeout(() => {
            if (!hasStarted) {
              reject3(new Error("ffmpeg did not start encoding within 5 seconds"));
            }
          }, 5e3);
          child.once("exit", (code, signal) => {
            clearTimeout(timeout2);
            if (!hasStarted) {
              reject3(new Error(`ffmpeg exited before starting: code=${code} signal=${signal}`));
            }
          });
          child.once("error", (err) => {
            clearTimeout(timeout2);
            if (!hasStarted) {
              reject3(new Error(`ffmpeg failed to start: ${err.message}`));
            }
          });
        });
        await new Promise((resolve14, reject3) => {
          const timeout2 = setTimeout(resolve14, 300);
          child.once("error", (err) => {
            clearTimeout(timeout2);
            reject3(new Error(`Failed to start ffmpeg: ${err.message}`));
          });
          child.once("exit", (code, signal) => {
            clearTimeout(timeout2);
            if (code !== null && code !== 0) {
              reject3(new Error(`ffmpeg exited with code ${code}`));
            } else if (signal !== null) {
              reject3(new Error(`ffmpeg killed by signal ${signal}`));
            } else {
              reject3(new Error("ffmpeg exited unexpectedly during startup"));
            }
          });
        });
        return { process: child, videoStartedPromise };
      }
      /**
       * Run an ffmpeg command to completion, capturing stderr for diagnostics.
       */
      async runFfmpegCommand(label, args) {
        return await new Promise((resolve14, reject3) => {
          const child = (0, import_node_child_process7.spawn)("ffmpeg", args, {
            stdio: ["ignore", "ignore", "pipe"]
          });
          resetChildOomScoreAdj(child.pid);
          let stderr = "";
          child.stderr?.on("data", (data) => {
            if (stderr.length < 2e4) {
              stderr += data.toString();
            }
          });
          child.once("error", (error6) => {
            reject3(new Error(`ffmpeg ${label} failed to start: ${error6 instanceof Error ? error6.message : String(error6)}`));
          });
          child.once("close", (code) => {
            if (code === 0) {
              resolve14();
            } else {
              reject3(new Error(`ffmpeg ${label} exited with code ${code}: ${stderr.trim()}`));
            }
          });
        });
      }
      /**
       * Save recording data package to the session directory.
       * Contains input events for preprocessing/rendering.
       */
      async saveRecordingDataPackage(options) {
        const { sessionDir, durationMs, recordingStartEpochMs, ffmpegStartedEpochMs, inputEvents, resolution, renderProxies } = options;
        const recordingDir = path6.join(sessionDir, "recording");
        const dataPath = path6.join(recordingDir, "recording-data.json");
        const eventToVideoOffsetMs = ffmpegStartedEpochMs - recordingStartEpochMs;
        const serializedEvents = inputEvents.map((event) => ({
          executionTimestampMs: event.executionTimestampMs,
          commandDurationMs: event.commandDurationMs,
          positionBefore: event.positionBefore,
          positionAfter: event.positionAfter,
          cursorTypeAfter: event.cursorTypeAfter,
          action: {
            action: this.serializeAction(event.action)
          }
        }));
        const dataPackage = {
          version: 3,
          durationMs,
          recordingStartEpochMs,
          ffmpegStartedEpochMs,
          eventToVideoOffsetMs,
          displayWidth: resolution.display.width,
          displayHeight: resolution.display.height,
          apiWidth: resolution.api.width,
          apiHeight: resolution.api.height,
          inputEvents: serializedEvents,
          renderProxies: renderProxies ?? null
        };
        await fs7.writeFile(dataPath, JSON.stringify(dataPackage, null, 2));
      }
      /**
       * Serialize a ComputerUseAction to a JSON-safe format.
       */
      serializeAction(action) {
        const { action: actionOneof } = action;
        const result = {
          case: actionOneof.case
        };
        switch (actionOneof.case) {
          case "click":
            result.value = {
              coordinate: actionOneof.value.coordinate ? {
                x: actionOneof.value.coordinate.x,
                y: actionOneof.value.coordinate.y
              } : null,
              button: actionOneof.value.button,
              count: actionOneof.value.count,
              modifierKeys: actionOneof.value.modifierKeys
            };
            break;
          case "mouseMove":
            result.value = {
              coordinate: actionOneof.value.coordinate ? {
                x: actionOneof.value.coordinate.x,
                y: actionOneof.value.coordinate.y
              } : null
            };
            break;
          case "type":
            result.value = { text: actionOneof.value.text };
            break;
          case "key":
            result.value = {
              key: actionOneof.value.key,
              holdDurationMs: actionOneof.value.holdDurationMs
            };
            break;
          case "scroll":
            result.value = {
              coordinate: actionOneof.value.coordinate ? {
                x: actionOneof.value.coordinate.x,
                y: actionOneof.value.coordinate.y
              } : null,
              direction: actionOneof.value.direction,
              amount: actionOneof.value.amount,
              modifierKeys: actionOneof.value.modifierKeys
            };
            break;
          case "drag":
            result.value = {
              path: actionOneof.value.path.map((p2) => ({
                x: p2.x,
                y: p2.y
              })),
              button: actionOneof.value.button
            };
            break;
          case "wait":
            result.value = { durationMs: actionOneof.value.durationMs };
            break;
          case "screenshot":
          case "cursorPosition":
          case "mouseDown":
          case "mouseUp":
            result.value = actionOneof.value;
            break;
          default:
            result.value = {};
        }
        return result;
      }
      /**
       * Stop ffmpeg gracefully, allowing it to finalize the MP4 file.
       */
      async stopFfmpegRecording(state) {
        const { childProcess } = state;
        if (childProcess.killed || !childProcess.pid) {
          return;
        }
        const pid = childProcess.pid;
        return new Promise((resolve14, reject3) => {
          const timeout2 = setTimeout(() => {
            try {
              try {
                process.kill(-pid, "SIGKILL");
              } catch {
                process.kill(pid, "SIGKILL");
              }
            } catch {
            }
            reject3(new Error("Timeout waiting for ffmpeg to stop"));
          }, 2e4);
          childProcess.once("exit", () => {
            clearTimeout(timeout2);
            resolve14();
          });
          childProcess.once("error", (error6) => {
            clearTimeout(timeout2);
            reject3(new Error(`Error stopping ffmpeg: ${error6.message}`));
          });
          try {
            try {
              process.kill(-pid, "SIGTERM");
            } catch {
              process.kill(pid, "SIGTERM");
            }
          } catch (error6) {
            clearTimeout(timeout2);
            reject3(new Error(`Failed to send SIGTERM: ${error6 instanceof Error ? error6.message : String(error6)}`));
          }
        });
      }
      async execute(parentCtx, args) {
        const env_1 = { stack: [], error: void 0, hasError: false };
        try {
          const _span = __addDisposableResource6(env_1, createSpan(parentCtx.withName("LocalRecordScreenExecutor.execute")), false);
          try {
            await this.ensureRecordingDirectoryExists();
          } catch (error6) {
            return new RecordScreenResult({
              result: {
                case: "failure",
                value: new RecordScreenFailure({
                  error: `Failed to create recording directory: ${error6 instanceof Error ? error6.message : String(error6)}. Ensure the parent directory exists and has write permissions, or run: sudo mkdir -p ${this.stagingDir} ${this.artifactsDir} && sudo chmod 777 ${this.stagingDir} ${this.artifactsDir}`
                })
              }
            });
          }
          if (args.mode === RecordingMode.UNSPECIFIED) {
            return new RecordScreenResult({
              result: {
                case: "failure",
                value: new RecordScreenFailure({
                  error: "Mode must be one of START_RECORDING, SAVE_RECORDING, DISCARD_RECORDING"
                })
              }
            });
          }
          switch (args.mode) {
            case RecordingMode.START_RECORDING: {
              this.recordingStoppedCallbackInvoked = false;
              let wasPriorRecordingCancelled = false;
              if (this.activeRecording) {
                wasPriorRecordingCancelled = true;
                try {
                  await this.cleanupRecording(this.activeRecording);
                  await fs7.rm(this.activeRecording.sessionDir, {
                    force: true,
                    recursive: true
                  }).catch(() => {
                  });
                } catch {
                }
                this.activeRecording = null;
              }
              let childProcess = null;
              let inputEventLogger = null;
              let sessionDir = null;
              try {
                sessionDir = this.buildSessionDir(args.toolCallId || "recording");
                await fs7.mkdir(sessionDir, { recursive: true });
                const { resolutionString, resolution: resolutionConfig } = await detectDisplay(this.display);
                const { process: ffmpegProcess, videoStartedPromise } = await this.startFfmpegRecording(resolutionString, sessionDir);
                childProcess = ffmpegProcess;
                const displayNum = parseDisplayNum(this.display);
                inputEventLogger = new InputEventLogger({
                  displayNum,
                  resolution: resolutionConfig
                });
                await inputEventLogger.start();
                const startTime = inputEventLogger.getRecordingStartTime();
                let ffmpegStartedEpochMs;
                try {
                  ffmpegStartedEpochMs = await videoStartedPromise;
                } catch (error6) {
                  throw new Error(`ffmpeg failed to start encoding: ${error6 instanceof Error ? error6.message : String(error6)}`);
                }
                this.activeRecording = {
                  childProcess,
                  sessionDir,
                  startTime,
                  inputEventLogger,
                  resolution: resolutionConfig,
                  ffmpegStartedEpochMs,
                  ffmpegDiedEarly: false,
                  ffmpegDiedTime: null,
                  ffmpegExitCode: null,
                  ffmpegExitSignal: null
                };
                if (this.onRecordingStartedCallback) {
                  this.onRecordingStartedCallback(inputEventLogger);
                }
                childProcess.once("exit", (code, signal) => {
                  if (this.activeRecording) {
                    this.activeRecording.ffmpegDiedEarly = true;
                    this.activeRecording.ffmpegDiedTime = Date.now();
                    this.activeRecording.ffmpegExitCode = code;
                    this.activeRecording.ffmpegExitSignal = signal;
                  }
                });
                const wasSaveAsFilenameIgnored = !!args.saveAsFilename;
                return new RecordScreenResult({
                  result: {
                    case: "startSuccess",
                    value: new RecordScreenStartSuccess({
                      wasPriorRecordingCancelled,
                      wasSaveAsFilenameIgnored
                    })
                  }
                });
              } catch (error6) {
                if (inputEventLogger) {
                  try {
                    await inputEventLogger.stop();
                  } catch {
                  }
                }
                if (childProcess && !childProcess.killed && childProcess.pid) {
                  try {
                    process.kill(childProcess.pid, "SIGKILL");
                  } catch {
                  }
                }
                if (sessionDir) {
                  await fs7.rm(sessionDir, { force: true, recursive: true }).catch(() => {
                  });
                }
                this.activeRecording = null;
                return new RecordScreenResult({
                  result: {
                    case: "failure",
                    value: new RecordScreenFailure({
                      error: error6 instanceof Error ? error6.message : String(error6)
                    })
                  }
                });
              }
            }
            case RecordingMode.SAVE_RECORDING: {
              if (!this.activeRecording) {
                return new RecordScreenResult({
                  result: {
                    case: "failure",
                    value: new RecordScreenFailure({
                      error: "No active recording to save"
                    })
                  }
                });
              }
              const state = this.activeRecording;
              try {
                const inputEvents = await state.inputEventLogger.stop();
                const recordingStartEpochMs = state.inputEventLogger.getRecordingStartTime();
                this.invokeStoppedCallbackOnce();
                if (!state.childProcess.killed && state.childProcess.pid) {
                  await this.stopFfmpegRecording(state);
                }
                const ffmpegStartedEpochMs = state.ffmpegStartedEpochMs ?? recordingStartEpochMs;
                const stagingSessionDir = state.sessionDir;
                const { finalVideoPath, requestedFilePathRejectedReason } = await this.resolveArtifactVideoPath({
                  saveAsFilename: args.saveAsFilename,
                  stagingSessionDir
                });
                const stagingRecordingDir = path6.join(stagingSessionDir, "recording");
                const proxyPath = path6.join(stagingRecordingDir, "recording_render_proxy_1080p.mp4");
                try {
                  await fs7.access(proxyPath, fs7.constants.R_OK);
                } catch {
                  this.activeRecording = null;
                  return new RecordScreenResult({
                    result: {
                      case: "failure",
                      value: new RecordScreenFailure({
                        error: `Recording proxy not found at ${proxyPath}`
                      })
                    }
                  });
                }
                const [actualVideoDurationMs, videoDimensions, sourceFps] = await Promise.all([
                  this.getVideoDurationMs(proxyPath),
                  this.getVideoDimensions(proxyPath),
                  this.getVideoFramerate(proxyPath)
                ]);
                const renderProxies = {
                  profileVersion: _LocalRecordScreenExecutor.PROXY_PROFILE_VERSION,
                  generatedAtEpochMs: Date.now(),
                  source: {
                    width: videoDimensions.width,
                    height: videoDimensions.height,
                    durationMs: actualVideoDurationMs,
                    fps: sourceFps
                  },
                  artifacts: [
                    {
                      name: "render_proxy_1080p",
                      path: "recording_render_proxy_1080p.mp4",
                      width: videoDimensions.width,
                      height: videoDimensions.height,
                      fps: _LocalRecordScreenExecutor.PROXY_TARGET_FPS,
                      codec: "h264",
                      profile: _LocalRecordScreenExecutor.PROXY_PROFILE_VERSION,
                      keyint: 1,
                      status: "success",
                      elapsedMs: 0
                    }
                  ]
                };
                await this.saveRecordingDataPackage({
                  sessionDir: stagingSessionDir,
                  durationMs: actualVideoDurationMs,
                  recordingStartEpochMs,
                  ffmpegStartedEpochMs,
                  inputEvents,
                  resolution: state.resolution,
                  renderProxies
                });
                if (this.disablePolishedRendering) {
                  await fs7.copyFile(proxyPath, finalVideoPath);
                } else {
                  const polishedVideoPath = await this.renderPolished(stagingSessionDir);
                  await this.movePolishedVideo(polishedVideoPath, finalVideoPath);
                }
                this.activeRecording = null;
                return new RecordScreenResult({
                  result: {
                    case: "saveSuccess",
                    value: new RecordScreenSaveSuccess({
                      path: finalVideoPath,
                      recordingDurationMs: protoInt64.parse(actualVideoDurationMs.toString()),
                      requestedFilePathRejectedReason
                    })
                  }
                });
              } catch (error6) {
                await this.cleanupRecording(state);
                this.invokeStoppedCallbackOnce();
                this.activeRecording = null;
                return new RecordScreenResult({
                  result: {
                    case: "failure",
                    value: new RecordScreenFailure({
                      error: error6 instanceof Error ? error6.message : String(error6)
                    })
                  }
                });
              }
            }
            case RecordingMode.DISCARD_RECORDING: {
              if (!this.activeRecording) {
                return new RecordScreenResult({
                  result: {
                    case: "failure",
                    value: new RecordScreenFailure({
                      error: "No active recording to discard"
                    })
                  }
                });
              }
              const state = this.activeRecording;
              try {
                await state.inputEventLogger.stop();
                this.invokeStoppedCallbackOnce();
                if (!state.childProcess.killed && state.childProcess.pid) {
                  await this.stopFfmpegRecording(state);
                }
                await fs7.rm(state.sessionDir, { force: true, recursive: true });
                this.activeRecording = null;
                return new RecordScreenResult({
                  result: {
                    case: "discardSuccess",
                    value: new RecordScreenDiscardSuccess()
                  }
                });
              } catch (error6) {
                await this.cleanupRecording(state);
                this.invokeStoppedCallbackOnce();
                const sessionDir = state.sessionDir;
                this.activeRecording = null;
                return new RecordScreenResult({
                  result: {
                    case: "failure",
                    value: new RecordScreenFailure({
                      error: `Failed to discard recording: ${error6 instanceof Error ? error6.message : String(error6)}. Session may remain at: ${sessionDir}`
                    })
                  }
                });
              }
            }
            default: {
              const _exhaustiveCheck = args.mode;
              return new RecordScreenResult({
                result: {
                  case: "failure",
                  value: new RecordScreenFailure({
                    error: `Unhandled recording mode: ${_exhaustiveCheck}`
                  })
                }
              });
            }
          }
        } catch (e_1) {
          env_1.error = e_1;
          env_1.hasError = true;
        } finally {
          __disposeResources6(env_1);
        }
      }
    };
    LocalRecordScreenExecutor.PROXY_TARGET_WIDTH = 1920;
    LocalRecordScreenExecutor.PROXY_TARGET_FPS = 60;
    LocalRecordScreenExecutor.PROXY_CRF = 17;
    LocalRecordScreenExecutor.PROXY_PRESET = "veryfast";
    LocalRecordScreenExecutor.PROXY_PROFILE_VERSION = "render-proxy-h264-all-i-v1";
    LocalRecordScreenExecutor.DEFAULT_REFRESH_RATE = 60;
  }
});

