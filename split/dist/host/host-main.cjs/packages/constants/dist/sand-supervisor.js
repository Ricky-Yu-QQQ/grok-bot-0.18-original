// ../packages/constants/dist/sand-supervisor.js
function buildSandSupervisorCommand(args) {
  const command = {
    id: args.id,
    kind: args.kind,
    issuedAtMs: args.nowMs
  };
  if (args.reason !== void 0)
    command.reason = args.reason;
  if (args.kind === "upgrade") {
    if (args.mode !== void 0)
      command.mode = args.mode;
    if (args.version !== void 0)
      command.version = args.version;
    if (args.bundlePath !== void 0)
      command.bundlePath = args.bundlePath;
    if (args.forceNow === true)
      command.forceNow = true;
  }
  return command;
}
function serializeSandSupervisorCommand(command) {
  return JSON.stringify(command);
}
function isSandHostUpgradeAvailable(current, target) {
  if (target == null || target.length === 0)
    return false;
  return current !== target;
}
var SAND_SUPERVISOR_DIR, SAND_SUPERVISOR_COMMAND_PATH, SAND_SUPERVISOR_COMMAND_PART_PATH, SAND_SUPERVISOR_STATUS_PATH, SAND_SUPERVISOR_ACKS_DIR, SAND_SUPERVISOR_STAGED_BUNDLE_PATH, SAND_SUPERVISOR_STAGED_BUNDLE_PART_PATH, SAND_SUPERVISOR_DESKTOP_HEALTH_PATH, SAND_BOX_AGENT_DATA_ROOT, SAND_BOX_HOST_UPGRADE_MARKER_PATH, SAND_BOX_HOST_DIR, SAND_BOX_HOST_ENTRY, SAND_BOX_HOST_VERSION_PATH, SAND_HOST_UPGRADE_MAX_DEFER_MS;
var init_sand_supervisor = __esm({
  "../packages/constants/dist/sand-supervisor.js"() {
    "use strict";
    SAND_SUPERVISOR_DIR = "/tmp/sand-supervisor";
    SAND_SUPERVISOR_COMMAND_PATH = `${SAND_SUPERVISOR_DIR}/command.json`;
    SAND_SUPERVISOR_COMMAND_PART_PATH = `${SAND_SUPERVISOR_COMMAND_PATH}.part`;
    SAND_SUPERVISOR_STATUS_PATH = `${SAND_SUPERVISOR_DIR}/status.json`;
    SAND_SUPERVISOR_ACKS_DIR = `${SAND_SUPERVISOR_DIR}/acks`;
    SAND_SUPERVISOR_STAGED_BUNDLE_PATH = `${SAND_SUPERVISOR_DIR}/incoming-host-bundle.tgz`;
    SAND_SUPERVISOR_STAGED_BUNDLE_PART_PATH = `${SAND_SUPERVISOR_STAGED_BUNDLE_PATH}.part`;
    SAND_SUPERVISOR_DESKTOP_HEALTH_PATH = `${SAND_SUPERVISOR_DIR}/desktop-health.json`;
    SAND_BOX_AGENT_DATA_ROOT = "/home/box/sand-data";
    SAND_BOX_HOST_UPGRADE_MARKER_PATH = `${SAND_BOX_AGENT_DATA_ROOT}/.sand-host-upgrade.json`;
    SAND_BOX_HOST_DIR = "/home/box/sand-host";
    SAND_BOX_HOST_ENTRY = `${SAND_BOX_HOST_DIR}/host-main.cjs`;
    SAND_BOX_HOST_VERSION_PATH = `${SAND_BOX_HOST_DIR}/version`;
    SAND_HOST_UPGRADE_MAX_DEFER_MS = 6 * 60 * 60 * 1e3;
  }
});

