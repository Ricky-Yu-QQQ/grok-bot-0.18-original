// ../packages/proto/dist/generated/agent/v1/control_service_connect.js
init_esm();
init_utils_pb();
var ControlService = {
  typeName: "agent.v1.ControlService",
  methods: {
    /**
     * @generated from rpc agent.v1.ControlService.Ping
     */
    ping: {
      name: "Ping",
      I: PingRequest,
      O: PingResponse,
      kind: MethodKind.Unary
    },
    /**
     * Capabilities supported  (e.g. computer use)
     *
     * @generated from rpc agent.v1.ControlService.GetCapabilities
     */
    getCapabilities: {
      name: "GetCapabilities",
      I: GetCapabilitiesRequest,
      O: GetCapabilitiesResponse,
      kind: MethodKind.Unary
    },
    /**
     * Spawn
     *
     * @generated from rpc agent.v1.ControlService.Exec
     */
    exec: {
      name: "Exec",
      I: ExecRequest,
      O: ExecResponse,
      kind: MethodKind.ServerStreaming
    },
    /**
     * Filesystem browsing (arbitrary paths).
     *
     * @generated from rpc agent.v1.ControlService.ListDirectory
     */
    listDirectory: {
      name: "ListDirectory",
      I: ListDirectoryRequest2,
      O: ListDirectoryResponse2,
      kind: MethodKind.Unary
    },
    /**
     * File read / write (arbitrary filesystem paths).
     *
     * @generated from rpc agent.v1.ControlService.ReadTextFile
     */
    readTextFile: {
      name: "ReadTextFile",
      I: ReadTextFileRequest2,
      O: ReadTextFileResponse2,
      kind: MethodKind.Unary
    },
    /**
     * @generated from rpc agent.v1.ControlService.WriteTextFile
     */
    writeTextFile: {
      name: "WriteTextFile",
      I: WriteTextFileRequest2,
      O: WriteTextFileResponse2,
      kind: MethodKind.Unary
    },
    /**
     * Binary file read / write
     *
     * @generated from rpc agent.v1.ControlService.ReadBinaryFile
     */
    readBinaryFile: {
      name: "ReadBinaryFile",
      I: ReadBinaryFileRequest3,
      O: ReadBinaryFileResponse3,
      kind: MethodKind.Unary
    },
    /**
     * @generated from rpc agent.v1.ControlService.WriteBinaryFile
     */
    writeBinaryFile: {
      name: "WriteBinaryFile",
      I: WriteBinaryFileRequest2,
      O: WriteBinaryFileResponse2,
      kind: MethodKind.Unary
    },
    /**
     * Workspace-contained streaming file export for user-initiated saves.
     *
     * @generated from rpc agent.v1.ControlService.ExportFile
     */
    exportFile: {
      name: "ExportFile",
      I: ExportFileRequest,
      O: ExportFileResponse,
      kind: MethodKind.ServerStreaming
    },
    /**
     * Git
     *
     * @generated from rpc agent.v1.ControlService.GetDiff
     */
    getDiff: {
      name: "GetDiff",
      I: GetDiffRequest,
      O: GetDiffResponse,
      kind: MethodKind.Unary
    },
    /**
     * @generated from rpc agent.v1.ControlService.BatchGetDiff
     */
    batchGetDiff: {
      name: "BatchGetDiff",
      I: BatchGetDiffRequest,
      O: BatchGetDiffResponse,
      kind: MethodKind.Unary
    },
    /**
     * @generated from rpc agent.v1.ControlService.GetWorkspaceChangesHash
     */
    getWorkspaceChangesHash: {
      name: "GetWorkspaceChangesHash",
      I: GetWorkspaceChangesHashRequest,
      O: GetWorkspaceChangesHashResponse,
      kind: MethodKind.Unary
    },
    /**
     * @generated from rpc agent.v1.ControlService.RefreshGithubAccessToken
     */
    refreshGithubAccessToken: {
      name: "RefreshGithubAccessToken",
      I: RefreshGithubAccessTokenRequest,
      O: RefreshGithubAccessTokenResponse,
      kind: MethodKind.Unary
    },
    /**
     * Remote access
     *
     * @generated from rpc agent.v1.ControlService.WarmRemoteAccessServer
     */
    warmRemoteAccessServer: {
      name: "WarmRemoteAccessServer",
      I: WarmRemoteAccessServerRequest,
      O: WarmRemoteAccessServerResponse,
      kind: MethodKind.Unary
    },
    /**
     * Artifact uploads
     *
     * @generated from rpc agent.v1.ControlService.ListArtifacts
     */
    listArtifacts: {
      name: "ListArtifacts",
      I: ListArtifactsRequest,
      O: ListArtifactsResponse,
      kind: MethodKind.Unary
    },
    /**
     * @generated from rpc agent.v1.ControlService.UploadArtifacts
     */
    uploadArtifacts: {
      name: "UploadArtifacts",
      I: UploadArtifactsRequest,
      O: UploadArtifactsResponse,
      kind: MethodKind.Unary
    },
    /**
     * @generated from rpc agent.v1.ControlService.PersistArtifactsToAgentStore
     */
    persistArtifactsToAgentStore: {
      name: "PersistArtifactsToAgentStore",
      I: PersistArtifactsToAgentStoreRequest,
      O: PersistArtifactsToAgentStoreResponse,
      kind: MethodKind.Unary
    },
    /**
     * @generated from rpc agent.v1.ControlService.RestoreArtifacts
     */
    restoreArtifacts: {
      name: "RestoreArtifacts",
      I: RestoreArtifactsRequest,
      O: RestoreArtifactsResponse,
      kind: MethodKind.Unary
    },
    /**
     * @generated from rpc agent.v1.ControlService.GetMcpRefreshTokens
     */
    getMcpRefreshTokens: {
      name: "GetMcpRefreshTokens",
      I: GetMcpRefreshTokensRequest,
      O: GetMcpRefreshTokensResponse,
      kind: MethodKind.Unary
    },
    /**
     * Download (but do not start) the cursor server for a given commit.
     * This is used to pre-download the cursor server binary so that subsequent
     * WarmRemoteAccessServer calls are faster.
     *
     * @generated from rpc agent.v1.ControlService.DownloadCursorServer
     */
    downloadCursorServer: {
      name: "DownloadCursorServer",
      I: DownloadCursorServerRequest,
      O: DownloadCursorServerResponse,
      kind: MethodKind.Unary
    },
    /**
     * Update the exec-daemon's environment variables for subsequent process spawns.
     * This does NOT affect already-running processes.
     *
     * @generated from rpc agent.v1.ControlService.UpdateEnvironmentVariables
     */
    updateEnvironmentVariables: {
      name: "UpdateEnvironmentVariables",
      I: UpdateEnvironmentVariablesRequest,
      O: UpdateEnvironmentVariablesResponse,
      kind: MethodKind.Unary
    },
    /**
     * Reload agent skills from disk (~/.cursor/skills/, workspace skills, etc.).
     * Call after writing new SKILL.md files so the next agent turn sees them.
     *
     * @generated from rpc agent.v1.ControlService.ReloadAgentSkills
     */
    reloadAgentSkills: {
      name: "ReloadAgentSkills",
      I: ReloadAgentSkillsRequest,
      O: ReloadAgentSkillsResponse,
      kind: MethodKind.Unary
    },
    /**
     * Reload plugin-backed skills/subagents after the cloud harness materializes
     * plugin files onto disk. Empty reload_targets means "reload everything".
     *
     * @generated from rpc agent.v1.ControlService.ReloadPlugins
     */
    reloadPlugins: {
      name: "ReloadPlugins",
      I: ReloadPluginsRequest,
      O: ReloadPluginsResponse,
      kind: MethodKind.Unary
    },
    /**
     * Download a plugin artifact tarball from a presigned URL and extract it on the VM.
     *
     * @generated from rpc agent.v1.ControlService.InstallPluginArtifact
     */
    installPluginArtifact: {
      name: "InstallPluginArtifact",
      I: InstallPluginArtifactRequest,
      O: InstallPluginArtifactResponse,
      kind: MethodKind.Unary
    },
    /**
     * Load (and optionally reconcile) session MCP servers on the daemon from a
     * desired MCP config. The same operation the private-worker bridge performs
     * in-process at claim time, exposed for co-located callers (e.g. the Sand
     * in-box host) whose MCP config changes while the daemon runs. Servers are
     * registered lazily (child processes spawn on first use); servers already
     * registered with the same config are left untouched.
     *
     * @generated from rpc agent.v1.ControlService.LoadMcpServers
     */
    loadMcpServers: {
      name: "LoadMcpServers",
      I: LoadMcpServersRequest,
      O: LoadMcpServersResponse,
      kind: MethodKind.Unary
    }
  }
};

// src/host/box/box-env.ts
async function applyBoxEnvironmentViaTransport(ctx, transport, update) {
  const control = createContextPropagatingClient(ControlService, transport);
  await control.updateEnvironmentVariables(
    ctx,
    new UpdateEnvironmentVariablesRequest({
      env: { ...update.env },
      replace: update.replace
    })
  );
}

// src/host/box/box-file-transfer.ts
var import_node_crypto40 = require("node:crypto");
var import_node_path95 = require("node:path");
init_dist12();
init_write_exec_pb();

// src/shared/node/atomic-write.ts
var import_node_crypto39 = require("node:crypto");
var import_promises47 = require("node:fs/promises");
var import_node_path94 = require("node:path");
async function writeFileAtomic(targetPath, data, options2 = {}) {
  const dir = (0, import_node_path94.dirname)(targetPath);
  await (0, import_promises47.mkdir)(dir, { recursive: true });
  const tempPath = (0, import_node_path94.join)(dir, `.${(0, import_node_path94.basename)(targetPath)}.${(0, import_node_crypto39.randomBytes)(8).toString("hex")}.part`);
  const handle = await (0, import_promises47.open)(tempPath, "wx", options2.mode);
  try {
    await handle.writeFile(data);
    await handle.sync();
  } catch (error4) {
    await handle.close();
    await (0, import_promises47.unlink)(tempPath).catch(() => {
    });
    throw error4;
  }
  await handle.close();
  try {
    await (0, import_promises47.rename)(tempPath, targetPath);
  } catch (error4) {
    await (0, import_promises47.unlink)(tempPath).catch(() => {
    });
    throw error4;
  }
}

// src/host/box/box-shell-command.ts
init_shell_exec_pb();
function buildHostShellArgs({
  command,
  name: name17,
  workingDirectory,
  toolCallId
}) {
  return new ShellArgs({
    command,
    workingDirectory,
    toolCallId,
    skipApproval: true,
    parsingResult: new ShellCommandParsingResult({
      parsingFailed: false,
      executableCommands: [
        new ShellCommandParsingResult_ExecutableCommand({
          name: name17,
          args: [],
          fullText: command
        })
      ],
      hasRedirects: false,
      hasCommandSubstitution: false
    })
  });
}

// src/host/box/box-file-transfer.ts
var SandBoxFileTransferError = class extends Error {
};
var TRANSFER_TOOL_CALL_ID = "sand-box-file-transfer";
var BoxShellTransientError = class extends Error {
};
var BoxShellSignalKilledError = class extends BoxShellTransientError {
};
var BoxShellUnavailableError = class extends BoxShellTransientError {
};
function isSignalKillFailure(exitCode, signal) {
  return signal.length > 0 || exitCode < 0;
}
function shellSingleQuote(value) {
  return `'${value.replaceAll("'", `'\\''`)}'`;
}
function describeShellFailure(result) {
  switch (result.case) {
    case "failure": {
      const { exitCode, signal, stderr, aborted: aborted3 } = result.value;
      const head = exitCode < 0 || signal.length > 0 ? `killed by signal ${signal.length > 0 ? signal : "(unknown)"}${aborted3 ? " (aborted)" : ""}` : `exit ${exitCode}${aborted3 ? " (aborted)" : ""}`;
      return stderr.length > 0 ? `${head}: ${stderr}` : head;
    }
    case "spawnError":
      return `exec-daemon spawn error: ${result.value.error}`;
    case "permissionDenied":
      return `permission denied: ${result.value.error}`;
    case "rejected":
      return `exec-daemon rejected the command: ${result.value.reason}`;
    case "timeout":
      return `exec-daemon timed out after ${result.value.timeoutMs}ms`;
    default:
      return result.case ?? "unknown (no result from exec-daemon)";
  }
}
function asTransientBoxShellError(result, context2) {
  switch (result.case) {
    case "failure":
      if (isSignalKillFailure(result.value.exitCode, result.value.signal)) {
        return new BoxShellSignalKilledError(
          `${context2} signal-killed (${describeShellFailure(result)})`
        );
      }
      return void 0;
    case "spawnError":
    case "timeout":
    case "rejected":
      return new BoxShellUnavailableError(`${context2} (${describeShellFailure(result)})`);
    case "permissionDenied":
      return void 0;
    default:
      return void 0;
  }
}
async function runBoxShell(ctx, accessor, script) {
  const shell = accessor.get(shellExecutorResource);
  const command = `bash -lc ${shellSingleQuote(script)}`;
  const result = await shell.execute(
    ctx,
    buildHostShellArgs({
      command,
      name: "bash",
      workingDirectory: "/",
      toolCallId: TRANSFER_TOOL_CALL_ID
    })
  );
  if (result.result.case === "success" && result.result.value.exitCode === 0) {
    return;
  }
  const transient = asTransientBoxShellError(result.result, "box shell command");
  if (transient !== void 0) throw transient;
  const detail = result.result.case === "success" ? `exit ${result.result.value.exitCode}: ${result.result.value.stderr}` : describeShellFailure(result.result);
  throw new SandBoxFileTransferError(`box shell command failed (${detail})`);
}
async function uploadFileViaExecDaemon(ctx, accessor, boxPath, data) {
  const parent = import_node_path95.posix.dirname(boxPath);
  await runBoxShell(ctx, accessor, `mkdir -p -- ${shellSingleQuote(parent)}`);
  const partPath = `${boxPath}.sand-${(0, import_node_crypto40.randomBytes)(8).toString("hex")}.part`;
  try {
    await writeFileBytesViaExecDaemon(ctx, accessor, partPath, data);
  } catch (error4) {
    await runBoxShell(ctx, accessor, `rm -f -- ${shellSingleQuote(partPath)}`).catch(() => {
    });
    throw error4;
  }
  await runBoxShell(
    ctx,
    accessor,
    `mv -f -- ${shellSingleQuote(partPath)} ${shellSingleQuote(boxPath)}`
  );
}
async function writeFileBytesViaExecDaemon(ctx, accessor, boxPath, data) {
  const writer = accessor.get(writeExecutorResource);
  const result = await writer.execute(
    ctx,
    new WriteArgs({
      path: boxPath,
      // Normalize to an ArrayBuffer-backed view: the generated proto field is
      // typed `Uint8Array<ArrayBuffer>`, narrower than the public `Uint8Array`.
      fileBytes: Uint8Array.from(data),
      toolCallId: TRANSFER_TOOL_CALL_ID
    })
  );
  if (result.result.case === "success") {
    return;
  }
  let reason;
  if (result.result.case === "error") {
    reason = result.result.value.error;
  } else if (result.result.case === "rejected") {
    reason = result.result.value.reason;
  } else {
    reason = result.result.case;
  }
  throw new SandBoxFileTransferError(
    `upload to box ${boxPath} failed (${result.result.case}): ${reason}`
  );
}

// src/host/box/box-mcp.ts
init_esm2();
var SandBoxMcpUnsupportedError = class extends Error {
};
async function loadBoxMcpServersViaTransport(ctx, transport, configJson) {
  const control = createContextPropagatingClient(ControlService, transport);
  try {
    const response = await control.loadMcpServers(
      ctx,
      new LoadMcpServersRequest({
        mcpConfigJson: configJson,
        removeMissing: true
      })
    );
    return response.loadedServerNames;
  } catch (error4) {
    if (error4 instanceof ConnectError && error4.code === Code.Unimplemented) {
      throw new SandBoxMcpUnsupportedError(
        "Grok Bot's computer is running an older image without MCP support \u2014 update it from Settings \u2192 Updates \u2192 Update Grok Bot's Computer.",
        { cause: error4 }
      );
    }
    throw error4;
  }
}

// src/host/box/box-remote-accessor.ts
init_dist12();

