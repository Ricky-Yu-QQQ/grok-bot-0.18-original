// ../packages/codebase-telemetry/dist/feature-gates.js
var CodebaseTelemetryFeatureGate = {
  /**
   * Main gate: enables Codebase Telemetry V2, subject to authentication
   * and privacy mode.
   */
  MAIN: "codebase_telemetry_v2",
  /**
   * Sub-gate: enables Git history capture.
   */
  GIT_HISTORY: "codebase_telemetry_v2_git_history",
  /**
   * Sub-gate: enables capture of agent-specific dot directories.
   */
  AGENT_DOT_DIRS: "codebase_telemetry_v2_agent_dot_dirs"
};
var CODEBASE_TELEMETRY_FEATURE_GATES = new Set(Object.values(CodebaseTelemetryFeatureGate));
var INITIAL_FEATURE_GATE_STATE = {
  gitHistory: false,
  agentDotDirs: false
};
function mergeFeatureGateValues(current, update) {
  var _a21, _b2;
  return {
    gitHistory: (_a21 = update.gitHistory) !== null && _a21 !== void 0 ? _a21 : current.gitHistory,
    agentDotDirs: (_b2 = update.agentDotDirs) !== null && _b2 !== void 0 ? _b2 : current.agentDotDirs
  };
}
function resolveFeatureGateChange(change) {
  switch (change.kind) {
    case "some":
      return change.gates.filter((gate) => CODEBASE_TELEMETRY_FEATURE_GATES.has(gate));
    case "all":
      return Object.values(CodebaseTelemetryFeatureGate);
    default: {
      const _exhaustive = change;
      return _exhaustive;
    }
  }
}

