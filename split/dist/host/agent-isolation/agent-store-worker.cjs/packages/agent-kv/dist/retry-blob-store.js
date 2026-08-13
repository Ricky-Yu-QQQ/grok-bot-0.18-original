// ../packages/agent-kv/dist/retry-blob-store.js
var logger6 = createLogger("RetryBlobStore");
var retryAttempts = createCounter("agent_kv.retry.retries", {
  description: "Number of RetryBlobStore retry attempts (one per re-issued operation, not counting the first try)",
  labelNames: ["operation", "outcome"]
});
var retryGetBlobLatency = createHistogram("agent_kv.retry.get_blob.duration_ms", {
  description: "Duration of RetryBlobStore getBlob operations in milliseconds"
});
var retrySetBlobLatency = createHistogram("agent_kv.retry.set_blob.duration_ms", {
  description: "Duration of RetryBlobStore setBlob operations in milliseconds"
});
var retrySetBlobLocallyOnlyLatency = createHistogram("agent_kv.retry.set_blob_locally_only.duration_ms", {
  description: "Duration of RetryBlobStore setBlobLocallyOnly operations in milliseconds"
});
var retryFlushLatency = createHistogram("agent_kv.retry.flush.duration_ms", {
  description: "Duration of RetryBlobStore flush operations in milliseconds"
});

// src/host/extensions/session/conversation-recovery.ts
var MAX_ROOT_BLOB_BYTES = 8 * 1024 * 1024;
function scoreRootCandidate(data, presentIds) {
  if (data.length > MAX_ROOT_BLOB_BYTES) return null;
  let structure;
  try {
    structure = ConversationStateStructure.fromBinary(data);
  } catch {
    return null;
  }
  const turns = structure.turns;
  if (turns.length === 0) return null;
  for (const turnId of turns) {
    if (!presentIds.has(toHex(turnId))) return null;
  }
  return {
    turns: turns.length,
    rootPrompts: structure.rootPromptMessagesJson.length,
    bytes: data.length
  };
}
function isBetterRoot(candidate, best) {
  if (best == null) return true;
  if (candidate.turns !== best.turns) return candidate.turns > best.turns;
  if (candidate.rootPrompts !== best.rootPrompts) {
    return candidate.rootPrompts > best.rootPrompts;
  }
  return candidate.bytes > best.bytes;
}
function findLatestRootBlobIdInDatabase(db) {
  const presentIds = /* @__PURE__ */ new Set();
  const idStatement = db.prepare("SELECT id FROM blobs");
  for (const row of idStatement.iterate()) {
    if (typeof row.id === "string") presentIds.add(row.id);
  }
  let bestId = null;
  let bestScore = null;
  const blobStatement = db.prepare("SELECT id, data FROM blobs");
  for (const row of blobStatement.iterate()) {
    if (typeof row.id !== "string" || !(row.data instanceof Uint8Array)) {
      continue;
    }
    const score = scoreRootCandidate(row.data, presentIds);
    if (score != null && isBetterRoot(score, bestScore)) {
      bestScore = score;
      bestId = row.id;
    }
  }
  return bestId != null ? fromHex(bestId) : null;
}

