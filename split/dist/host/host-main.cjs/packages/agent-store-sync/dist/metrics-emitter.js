// ../packages/agent-store-sync/dist/metrics-emitter.js
var NOOP_METRICS_EMITTER = Object.freeze({
  onDiskFull() {
  },
  onSymlinkRefused() {
  },
  onNetworkError() {
  },
  onRoundCompleted() {
  },
  onRoundLifecycle() {
  },
  onLockEvent() {
  },
  onResumeDetected() {
  },
  onDirtyPassiveStalled() {
  },
  onError() {
  },
  onConflict() {
  },
  recordWriteBarrier() {
  },
  tokenMinted() {
  },
  tokenRefreshUnauthorized() {
  },
  tokenMintNegativeCached() {
  },
  tokenMintFailureCached() {
  }
});
function buildRoundCompletedEvent({ agentId, summary }) {
  var _a21, _b2, _c2, _d, _e2, _f, _g;
  return {
    agentId,
    durationMs: summary.durationMs,
    filesPushed: summary.filesPushed,
    filesPulled: summary.filesPulled,
    filesSkipped: summary.filesSkipped,
    bytesPushed: summary.bytesPushed,
    bytesPulled: summary.bytesPulled,
    refusals: summary.refusals,
    filesConflicted: summary.filesConflicted,
    conflictProtectionDowngrades: summary.conflictProtectionDowngrades,
    legacyProbes: summary.legacyProbes,
    pushEntriesParked: summary.pushEntriesParked,
    pullsDeferred: summary.pullsDeferred,
    filesDeletedRemote: summary.filesDeletedRemote,
    filesDeletedLocal: summary.filesDeletedLocal,
    deleteConflicts: summary.deleteConflicts,
    scanDeletesJournaled: summary.scanDeletesJournaled,
    recoveryDisarms: summary.recoveryDisarms,
    identityRecoveryWipeFailed: summary.identityRecoveryWipeFailed,
    legacyRowsRestored: summary.legacyRowsRestored,
    listingComplete: summary.listingComplete,
    errorCount: summary.errors.length,
    failed: summary.errors.length > 0,
    walkMs: (_a21 = summary.walkMs) !== null && _a21 !== void 0 ? _a21 : 0,
    hashMs: (_b2 = summary.hashMs) !== null && _b2 !== void 0 ? _b2 : 0,
    presignMs: (_c2 = summary.presignMs) !== null && _c2 !== void 0 ? _c2 : 0,
    uploadMs: (_d = summary.uploadMs) !== null && _d !== void 0 ? _d : 0,
    listMs: (_e2 = summary.listMs) !== null && _e2 !== void 0 ? _e2 : 0,
    downloadMs: (_f = summary.downloadMs) !== null && _f !== void 0 ? _f : 0,
    scope: (_g = summary.scope) !== null && _g !== void 0 ? _g : "full"
  };
}

