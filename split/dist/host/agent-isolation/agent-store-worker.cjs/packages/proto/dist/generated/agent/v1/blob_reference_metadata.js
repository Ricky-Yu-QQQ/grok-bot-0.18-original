// ../packages/proto/dist/generated/agent/v1/blob_reference_metadata.js
var BLOB_REFERENCE_METADATA_BY_MESSAGE_ID = {
  "agent.v1.AgentConversationTurnStructure": {
    messageType: "agent.v1.AgentConversationTurnStructure",
    fields: [
      { protoFieldName: "user_message", localFieldName: "userMessage", fieldNumber: 1, blobReferenceType: "agent.v1.UserMessage" },
      { protoFieldName: "steps", localFieldName: "steps", fieldNumber: 2, blobReferenceType: "agent.v1.ConversationStep" }
    ]
  },
  "agent.v1.ConversationStateStructure": {
    messageType: "agent.v1.ConversationStateStructure",
    fields: [
      { protoFieldName: "root_prompt_messages_json", localFieldName: "rootPromptMessagesJson", fieldNumber: 1, blobReferenceType: "json" },
      { protoFieldName: "todos", localFieldName: "todos", fieldNumber: 3, blobReferenceType: "agent.v1.TodoItem" },
      { protoFieldName: "summary", localFieldName: "summary", fieldNumber: 6, blobReferenceType: "agent.v1.ConversationSummary" },
      { protoFieldName: "plan", localFieldName: "plan", fieldNumber: 7, blobReferenceType: "agent.v1.ConversationPlan" },
      { protoFieldName: "turns", localFieldName: "turns", fieldNumber: 8, blobReferenceType: "agent.v1.ConversationTurnStructure" },
      { protoFieldName: "summary_archive", localFieldName: "summaryArchive", fieldNumber: 11, blobReferenceType: "agent.v1.ConversationSummaryArchive" },
      { protoFieldName: "file_states", localFieldName: "fileStates", fieldNumber: 12, blobReferenceType: "agent.v1.FileState" },
      { protoFieldName: "summary_archives", localFieldName: "summaryArchives", fieldNumber: 13, blobReferenceType: "agent.v1.ConversationSummaryArchive" },
      { protoFieldName: "subagent_state_refs", localFieldName: "subagentStateRefs", fieldNumber: 31, blobReferenceType: "agent.v1.SubagentPersistedState" }
    ]
  },
  "agent.v1.ConversationSummaryArchive": {
    messageType: "agent.v1.ConversationSummaryArchive",
    fields: [
      { protoFieldName: "summarized_messages", localFieldName: "summarizedMessages", fieldNumber: 1, blobReferenceType: "json" },
      { protoFieldName: "summary_message", localFieldName: "summaryMessage", fieldNumber: 4, blobReferenceType: "json" }
    ]
  },
  "agent.v1.ExtraContextEntry": {
    messageType: "agent.v1.ExtraContextEntry",
    fields: [
      { protoFieldName: "blob_id", localFieldName: "blobId", fieldNumber: 2, blobReferenceType: "string" }
    ]
  },
  "agent.v1.FileStateStructure": {
    messageType: "agent.v1.FileStateStructure",
    fields: [
      { protoFieldName: "content", localFieldName: "content", fieldNumber: 1, blobReferenceType: "string" },
      { protoFieldName: "initial_content", localFieldName: "initialContent", fieldNumber: 2, blobReferenceType: "string" }
    ]
  },
  "agent.v1.GetBlobArgs": {
    messageType: "agent.v1.GetBlobArgs",
    fields: [
      { protoFieldName: "blob_id", localFieldName: "blobId", fieldNumber: 1, blobReferenceType: "bytes" }
    ]
  },
  "agent.v1.InvocationContext": {
    messageType: "agent.v1.InvocationContext",
    fields: [
      { protoFieldName: "blob_id", localFieldName: "blobId", fieldNumber: 10, blobReferenceType: "agent.v1.InvocationContext" }
    ]
  },
  "agent.v1.PreFetchedBlob": {
    messageType: "agent.v1.PreFetchedBlob",
    fields: [
      { protoFieldName: "id", localFieldName: "id", fieldNumber: 1, blobReferenceType: "bytes" }
    ]
  },
  "agent.v1.ReadSuccess": {
    messageType: "agent.v1.ReadSuccess",
    fields: [
      { protoFieldName: "output_blob_id", localFieldName: "outputBlobId", fieldNumber: 7, blobReferenceType: "bytes" }
    ]
  },
  "agent.v1.ReadToolSuccess": {
    messageType: "agent.v1.ReadToolSuccess",
    fields: [
      { protoFieldName: "data_blob_id", localFieldName: "dataBlobId", fieldNumber: 9, blobReferenceType: "bytes" },
      { protoFieldName: "content_blob_id", localFieldName: "contentBlobId", fieldNumber: 10, blobReferenceType: "string" }
    ]
  },
  "agent.v1.RequestContextPartReferences": {
    messageType: "agent.v1.RequestContextPartReferences",
    fields: [
      { protoFieldName: "rules_blob_id", localFieldName: "rulesBlobId", fieldNumber: 1, blobReferenceType: "agent.v1.RequestContextRulesPart" },
      { protoFieldName: "skills_blob_id", localFieldName: "skillsBlobId", fieldNumber: 3, blobReferenceType: "agent.v1.RequestContextSkillsPart" },
      { protoFieldName: "subagents_blob_id", localFieldName: "subagentsBlobId", fieldNumber: 5, blobReferenceType: "agent.v1.RequestContextSubagentsPart" },
      { protoFieldName: "mcps_blob_id", localFieldName: "mcpsBlobId", fieldNumber: 7, blobReferenceType: "agent.v1.RequestContextMcpsPart" }
    ]
  },
  "agent.v1.SelectedDocument": {
    messageType: "agent.v1.SelectedDocument",
    fields: [
      { protoFieldName: "blob_id", localFieldName: "blobId", fieldNumber: 1, blobReferenceType: "bytes" }
    ]
  },
  "agent.v1.SelectedDocument.BlobIdWithData": {
    messageType: "agent.v1.SelectedDocument.BlobIdWithData",
    fields: [
      { protoFieldName: "blob_id", localFieldName: "blobId", fieldNumber: 1, blobReferenceType: "bytes" }
    ]
  },
  "agent.v1.SelectedExternalLink": {
    messageType: "agent.v1.SelectedExternalLink",
    fields: [
      { protoFieldName: "blob_id", localFieldName: "blobId", fieldNumber: 6, blobReferenceType: "string" }
    ]
  },
  "agent.v1.SelectedGitPRDiffSelection": {
    messageType: "agent.v1.SelectedGitPRDiffSelection",
    fields: [
      { protoFieldName: "blob_id", localFieldName: "blobId", fieldNumber: 6, blobReferenceType: "agent.v1.SelectedGitPRDiffSelection" }
    ]
  },
  "agent.v1.SelectedImage": {
    messageType: "agent.v1.SelectedImage",
    fields: [
      { protoFieldName: "blob_id", localFieldName: "blobId", fieldNumber: 1, blobReferenceType: "bytes" }
    ]
  },
  "agent.v1.SelectedImage.BlobIdWithData": {
    messageType: "agent.v1.SelectedImage.BlobIdWithData",
    fields: [
      { protoFieldName: "blob_id", localFieldName: "blobId", fieldNumber: 1, blobReferenceType: "bytes" }
    ]
  },
  "agent.v1.SelectedPullRequest": {
    messageType: "agent.v1.SelectedPullRequest",
    fields: [
      { protoFieldName: "blob_id", localFieldName: "blobId", fieldNumber: 7, blobReferenceType: "agent.v1.SelectedPullRequest" }
    ]
  },
  "agent.v1.SelectedVideo": {
    messageType: "agent.v1.SelectedVideo",
    fields: [
      { protoFieldName: "blob_id", localFieldName: "blobId", fieldNumber: 1, blobReferenceType: "bytes" }
    ]
  },
  "agent.v1.SelectedVideo.BlobIdWithData": {
    messageType: "agent.v1.SelectedVideo.BlobIdWithData",
    fields: [
      { protoFieldName: "blob_id", localFieldName: "blobId", fieldNumber: 1, blobReferenceType: "bytes" }
    ]
  },
  "agent.v1.SetBlobArgs": {
    messageType: "agent.v1.SetBlobArgs",
    fields: [
      { protoFieldName: "blob_id", localFieldName: "blobId", fieldNumber: 1, blobReferenceType: "bytes" }
    ]
  },
  "agent.v1.ShellConversationTurnStructure": {
    messageType: "agent.v1.ShellConversationTurnStructure",
    fields: [
      { protoFieldName: "shell_command", localFieldName: "shellCommand", fieldNumber: 1, blobReferenceType: "agent.v1.ShellCommand" },
      { protoFieldName: "shell_output", localFieldName: "shellOutput", fieldNumber: 2, blobReferenceType: "agent.v1.ShellOutput" }
    ]
  },
  "agent.v1.TruncatedToolCall": {
    messageType: "agent.v1.TruncatedToolCall",
    fields: [
      { protoFieldName: "original_step_blob_id", localFieldName: "originalStepBlobId", fieldNumber: 1, blobReferenceType: "agent.v1.ConversationStep" }
    ]
  },
  "agent.v1.UserMessage": {
    messageType: "agent.v1.UserMessage",
    fields: [
      { protoFieldName: "conversation_state_blob_id", localFieldName: "conversationStateBlobId", fieldNumber: 10, blobReferenceType: "agent.v1.ConversationStateStructure" },
      { protoFieldName: "text_blob_id", localFieldName: "textBlobId", fieldNumber: 18, blobReferenceType: "string" },
      { protoFieldName: "rich_text_blob_id", localFieldName: "richTextBlobId", fieldNumber: 19, blobReferenceType: "string" }
    ]
  }
};
function getBlobReferenceMessageMetadata(messageType) {
  if (!Object.prototype.hasOwnProperty.call(BLOB_REFERENCE_METADATA_BY_MESSAGE_ID, messageType)) {
    return void 0;
  }
  return BLOB_REFERENCE_METADATA_BY_MESSAGE_ID[messageType];
}
var BLOB_REFERENCE_MESSAGE_TYPE_BY_NAME = {
  "agent.v1.ConversationPlan": ConversationPlan,
  "agent.v1.ConversationStateStructure": ConversationStateStructure,
  "agent.v1.ConversationStep": ConversationStep,
  "agent.v1.ConversationSummary": ConversationSummary,
  "agent.v1.ConversationSummaryArchive": ConversationSummaryArchive,
  "agent.v1.ConversationTurnStructure": ConversationTurnStructure,
  "agent.v1.FileState": FileState,
  "agent.v1.InvocationContext": InvocationContext,
  "agent.v1.RequestContextMcpsPart": RequestContextMcpsPart,
  "agent.v1.RequestContextRulesPart": RequestContextRulesPart,
  "agent.v1.RequestContextSkillsPart": RequestContextSkillsPart,
  "agent.v1.RequestContextSubagentsPart": RequestContextSubagentsPart,
  "agent.v1.SelectedGitPRDiffSelection": SelectedGitPRDiffSelection,
  "agent.v1.SelectedPullRequest": SelectedPullRequest,
  "agent.v1.ShellCommand": ShellCommand,
  "agent.v1.ShellOutput": ShellOutput,
  "agent.v1.SubagentPersistedState": SubagentPersistedState,
  "agent.v1.TodoItem": TodoItem,
  "agent.v1.UserMessage": UserMessage
};
function isProtoBlobReferenceTypeName(blobReferenceType) {
  return Object.prototype.hasOwnProperty.call(BLOB_REFERENCE_MESSAGE_TYPE_BY_NAME, blobReferenceType);
}

// src/host/agent-isolation/conversation-blob-gc.ts
var EDGES_NOT_WALKED_SO_REFERENTS_COLLECT = /* @__PURE__ */ new Set([
  "agent.v1.UserMessage.conversation_state_blob_id",
  "agent.v1.ConversationStateStructure.summary_archive",
  "agent.v1.ConversationStateStructure.summary_archives"
]);
function toHexId(bytes) {
  return Buffer.from(bytes.buffer, bytes.byteOffset, bytes.byteLength).toString("hex");
}
function fieldValue(message, field) {
  const record = message;
  if (!field.oneof) return record[field.localName];
  const selection = record[field.oneof.localName];
  if (selection == null || typeof selection !== "object" || selection.case !== field.localName) {
    return void 0;
  }
  return selection.value;
}
function* blobIdsIn(rawValue) {
  if (rawValue instanceof Uint8Array) {
    yield rawValue;
    return;
  }
  if (Array.isArray(rawValue)) {
    for (const entry of rawValue) {
      if (entry instanceof Uint8Array) yield entry;
    }
    return;
  }
  if (rawValue != null && typeof rawValue === "object") {
    for (const entry of Object.values(rawValue)) {
      if (entry instanceof Uint8Array) yield entry;
    }
  }
}
function collectReachableBlobHexIds({
  rootBytes,
  getBlobByHexId
}) {
  const reachableHexIds = /* @__PURE__ */ new Set();
  let unresolvedProtoRefs = 0;
  function visitBlobReference(blobId, blobReferenceType) {
    if (blobId.length === 0) return;
    const hexId = toHexId(blobId);
    if (reachableHexIds.has(hexId)) return;
    reachableHexIds.add(hexId);
    if (!isProtoBlobReferenceTypeName(blobReferenceType)) return;
    const childBytes = getBlobByHexId(hexId);
    if (childBytes == null) {
      unresolvedProtoRefs += 1;
      return;
    }
    let child;
    try {
      child = BLOB_REFERENCE_MESSAGE_TYPE_BY_NAME[blobReferenceType].fromBinary(childBytes);
    } catch {
      unresolvedProtoRefs += 1;
      return;
    }
    visitMessage(child);
  }
  function visitMessage(message) {
    const messageType = message.getType();
    const blobFieldsByLocalName = new Map(
      (getBlobReferenceMessageMetadata(messageType.typeName)?.fields ?? []).map((field) => [
        field.localFieldName,
        field
      ])
    );
    for (const field of messageType.fields.list()) {
      const rawValue = fieldValue(message, field);
      if (rawValue == null) continue;
      const blobField = blobFieldsByLocalName.get(field.localName);
      if (blobField != null) {
        if (EDGES_NOT_WALKED_SO_REFERENTS_COLLECT.has(
          `${messageType.typeName}.${blobField.protoFieldName}`
        )) {
          continue;
        }
        for (const blobId of blobIdsIn(rawValue)) {
          visitBlobReference(blobId, blobField.blobReferenceType);
        }
        continue;
      }
      if (field.kind === "message") {
        if (field.repeated) {
          if (Array.isArray(rawValue)) {
            for (const entry of rawValue) {
              if (isMessage(entry)) visitMessage(entry);
            }
          }
        } else if (isMessage(rawValue)) {
          visitMessage(rawValue);
        }
        continue;
      }
      if (field.kind === "map" && field.V.kind === "message" && typeof rawValue === "object") {
        for (const entry of Object.values(rawValue)) {
          if (isMessage(entry)) visitMessage(entry);
        }
      }
    }
  }
  visitMessage(ConversationStateStructure.fromBinary(rootBytes));
  return { reachableHexIds, unresolvedProtoRefs };
}

// src/host/agent-isolation/legacy-blob-retirement.ts
var import_node_fs3 = require("node:fs");
function defer(reason) {
  return { isRetirable: false, reason, legacyRows: 0, legacyBytes: 0 };
}
function verifyLegacyBlobRetirement(options) {
  const { db, legacyBlobDbPath, retainedRootIdHex } = options;
  if (!(0, import_node_fs3.existsSync)(legacyBlobDbPath)) return defer("legacy-unreadable");
  let quickCheck;
  try {
    quickCheck = db.prepare("PRAGMA quick_check").get()?.quick_check;
  } catch {
    return defer("destination-unhealthy");
  }
  if (quickCheck !== "ok") return defer("destination-unhealthy");
  switch (readConversationBlobMigrationState(db)) {
    case "adoption-complete":
      break;
    case "unstarted":
      return defer("adoption-incomplete");
    case "recovery-rebuilt":
      return defer("recovery-rebuilt");
    default:
      return defer("migration-state-unknown");
  }
  const root = db.prepare("SELECT 1 AS present FROM blobs WHERE id = ?").get(retainedRootIdHex);
  if (root == null) return defer("root-missing");
  let isAttached = false;
  try {
    db.prepare("ATTACH DATABASE ? AS legacy").run(legacyBlobDbPath);
    isAttached = true;
    const totals = db.prepare("SELECT count(*) AS rows, coalesce(sum(length(data)), 0) AS bytes FROM legacy.blobs").get();
    return {
      isRetirable: true,
      legacyRows: Number(totals?.rows ?? 0),
      legacyBytes: Number(totals?.bytes ?? 0)
    };
  } catch {
    return defer("legacy-unreadable");
  } finally {
    if (isAttached) {
      try {
        db.exec("DETACH DATABASE legacy");
      } catch {
      }
    }
  }
}

// src/host/agent-isolation/conversation-blob-store.ts
var MAX_STALE_ROOT_SCAN_BYTES = 64 * 1024 * 1024;
var MAX_TRACKED_RECENT_WRITES = 16384;
var VACUUM_MIN_DELETED_BYTES = 64 * 1024 * 1024;
var VACUUM_MIN_DELETED_SHARE = 1 / 8;
function toHex2(bytes) {
  return Buffer.from(bytes.buffer, bytes.byteOffset, bytes.byteLength).toString("hex");
}
var ConversationBlobStoreDb = class {
  db;
  getBlobStmt;
  setBlobStmt;
  clearBlobsStmt;
  // Held for the store's lifetime, not prepared inline at the scan, because
  // node:sqlite's row iterator does NOT keep its own StatementSync reachable:
  // once the statement is collected its sqlite3_stmt is finalized and the next
  // row throws ERR_INVALID_STATE ("statement has been finalized") mid-scan. A
  // bare local is not enough either — in an optimized frame V8 roots only
  // values that are still LIVE, and a local whose last use is `.iterate()` is
  // already dead at the loop's safepoints. Reachability from `this` is what
  // makes the whole iteration safe.
  scanBlobIndexStmt;
  recentWriteMsByHexId = /* @__PURE__ */ new Map();
  isClosed = false;
  constructor(options) {
    const log = options.log ?? ((message) => console.error(message));
    this.db = openConversationBlobDb({
      dbPath: options.blobDbPath,
      agentId: options.agentId,
      busyTimeoutMs: options.busyTimeoutMs,
      log
    });
    if (options.legacyBlobDbPath != null) {
      this.adoptLegacyBlobs(options.legacyBlobDbPath, log);
    }
    this.getBlobStmt = this.db.prepare("SELECT data FROM blobs WHERE id = ?");
    this.setBlobStmt = this.db.prepare(
      "INSERT INTO blobs (id, data) VALUES (?, ?) ON CONFLICT(id) DO UPDATE SET data = excluded.data"
    );
    this.clearBlobsStmt = this.db.prepare("DELETE FROM blobs");
    this.scanBlobIndexStmt = this.db.prepare("SELECT id, length(data) AS len FROM blobs");
  }
  adoptLegacyBlobs(legacyBlobDbPath, log) {
    const migrationState = readConversationBlobMigrationState(this.db);
    if (migrationState !== "unstarted" && migrationState !== "recovery-rebuilt") {
      return;
    }
    if (!(0, import_node_fs4.existsSync)(legacyBlobDbPath)) return;
    try {
      this.db.prepare("ATTACH DATABASE ? AS legacy").run(legacyBlobDbPath);
      try {
        this.db.exec("INSERT OR IGNORE INTO blobs (id, data) SELECT id, data FROM legacy.blobs");
      } finally {
        this.db.exec("DETACH DATABASE legacy");
      }
    } catch (error) {
      log(`[agent-store-worker] legacy blob adoption failed: ${String(error)}`);
      return;
    }
    this.db.exec(`PRAGMA user_version = ${CONVERSATION_BLOB_ADOPTION_COMPLETE}`);
  }
  getBlob(blobId) {
    if (this.isClosed) return void 0;
    const row = this.getBlobStmt.get(toHex2(blobId));
    return row?.data instanceof Uint8Array ? row.data : void 0;
  }
  findLatestRootBlobId() {
    if (this.isClosed) return void 0;
    return findLatestRootBlobIdInDatabase(this.db) ?? void 0;
  }
  setBlob(blobId, blobData) {
    if (this.isClosed) return;
    const hexId = toHex2(blobId);
    this.setBlobStmt.run(hexId, blobData);
    this.recentWriteMsByHexId.delete(hexId);
    this.recentWriteMsByHexId.set(hexId, Date.now());
    while (this.recentWriteMsByHexId.size > MAX_TRACKED_RECENT_WRITES) {
      const oldest = this.recentWriteMsByHexId.keys().next().value;
      if (oldest == null) break;
      this.recentWriteMsByHexId.delete(oldest);
    }
  }
  clearBlobs() {
    if (this.isClosed) return;
    this.clearBlobsStmt.run();
  }
  // ONE-TIME cleanup of the stale checkpoint roots a store accumulated
  // before fixed-slot persistence; Sand has no resubmission or rewind, so
  // none is reachable product state. Deletion is decided by a conjunction of
  // independent proofs, each of which alone keeps live data safe:
  //   1. id == sha256(bytes) — written by the content-addressed writer;
  //   2. the bytes parse as a ConversationStateStructure whose every turn is
  //      a present blob in this store — the exact structural bar
  //      findLatestRootBlobIdInDatabase already trusts to ADOPT a root;
  //   3. the id is not `retainedRootIdHex` (the live root).
  // A root whose tree is incomplete is deliberately KEPT: deleting an
  // unprovable row is exactly what this predicate exists to forbid. The
  // first pass reads only `id` and `length(data)` (SQLite serves the length
  // from the record header without materializing the blob), so the giant
  // rows that make a store large are never read. The deletes run in one
  // transaction; re-running is an idempotent no-op. Runs on the worker
  // thread.
  clearStaleCheckpointRoots(retainedRootIdHex) {
    if (this.isClosed) return 0;
    const presentIds = /* @__PURE__ */ new Set();
    const candidateIds = [];
    for (const row of this.scanBlobIndexStmt.iterate()) {
      if (typeof row.id !== "string") continue;
      presentIds.add(row.id);
      if (row.id !== retainedRootIdHex && typeof row.len === "number" && row.len > 0 && row.len <= MAX_STALE_ROOT_SCAN_BYTES) {
        candidateIds.push(row.id);
      }
    }
    const staleRootIds = [];
    for (const id of candidateIds) {
      const row = this.getBlobStmt.get(id);
      const data = row?.data;
      if (!(data instanceof Uint8Array)) continue;
      if ((0, import_node_crypto.createHash)("sha256").update(data).digest("hex") !== id) continue;
      let structure;
      try {
        structure = ConversationStateStructure.fromBinary(data);
      } catch {
        continue;
      }
      if (structure.turns.length === 0) continue;
      const isWalkableRoot = structure.turns.every(
        (turnId) => turnId.length === 32 && presentIds.has(toHex2(turnId))
      );
      if (isWalkableRoot) staleRootIds.push(id);
    }
    if (staleRootIds.length === 0) return 0;
    const deleteBlobStmt = this.db.prepare("DELETE FROM blobs WHERE id = ?");
    let deleted = 0;
    let inTransaction = false;
    try {
      this.db.exec("BEGIN IMMEDIATE");
      inTransaction = true;
      for (const id of staleRootIds) {
        deleted += Number(deleteBlobStmt.run(id).changes);
      }
      this.db.exec("COMMIT");
    } catch (error) {
      if (inTransaction) this.db.exec("ROLLBACK");
      throw error;
    }
    return deleted;
  }
  collectGarbage({
    retainedRootIdHex,
    pendingWriteRetentionMs
  }) {
    if (this.isClosed) {
      return { outcome: "skipped", reason: "no-root" };
    }
    const rootRow = this.getBlobStmt.get(retainedRootIdHex);
    if (!(rootRow?.data instanceof Uint8Array)) {
      return { outcome: "skipped", reason: "no-root" };
    }
    let walk;
    try {
      walk = collectReachableBlobHexIds({
        rootBytes: rootRow.data,
        getBlobByHexId: (hexId) => {
          const row = this.getBlobStmt.get(hexId);
          return row?.data instanceof Uint8Array ? row.data : void 0;
        }
      });
    } catch {
      return { outcome: "skipped", reason: "root-undecodable" };
    }
    if (walk.unresolvedProtoRefs > 0) {
      return {
        outcome: "skipped",
        reason: "unresolved-refs",
        unresolvedProtoRefs: walk.unresolvedProtoRefs
      };
    }
    const pendingWriteFloorMs = Date.now() - pendingWriteRetentionMs;
    const deletableHexIds = [];
    let deletedBytes = 0;
    let liveRows = 0;
    let liveBytes = 0;
    let retainedPendingRows = 0;
    for (const row of this.scanBlobIndexStmt.iterate()) {
      if (typeof row.id !== "string" || typeof row.len !== "number") continue;
      if (row.id === retainedRootIdHex || walk.reachableHexIds.has(row.id)) {
        liveRows += 1;
        liveBytes += row.len;
        continue;
      }
      const lastWriteMs = this.recentWriteMsByHexId.get(row.id);
      if (lastWriteMs != null && lastWriteMs > pendingWriteFloorMs) {
        retainedPendingRows += 1;
        liveRows += 1;
        liveBytes += row.len;
        continue;
      }
      deletableHexIds.push(row.id);
      deletedBytes += row.len;
    }
    if (deletableHexIds.length > 0) {
      const deleteBlobStmt = this.db.prepare("DELETE FROM blobs WHERE id = ?");
      let inTransaction = false;
      try {
        this.db.exec("BEGIN IMMEDIATE");
        inTransaction = true;
        for (const hexId of deletableHexIds) {
          deleteBlobStmt.run(hexId);
        }
        this.db.exec("COMMIT");
      } catch (error) {
        if (inTransaction) this.db.exec("ROLLBACK");
        throw error;
      }
    }
    const vacuumed = deletedBytes >= VACUUM_MIN_DELETED_BYTES || deletedBytes > 0 && deletedBytes >= (deletedBytes + liveBytes) * VACUUM_MIN_DELETED_SHARE;
    if (vacuumed) {
      this.db.exec("VACUUM");
    }
    this.db.exec("PRAGMA wal_checkpoint(TRUNCATE)");
    return {
      outcome: "collected",
      deletedRows: deletableHexIds.length,
      deletedBytes,
      liveRows,
      liveBytes,
      retainedPendingRows,
      vacuumed
    };
  }
  verifyLegacyBlobRetirement(retainedRootIdHex, legacyBlobDbPath) {
    if (this.isClosed) {
      return {
        isRetirable: false,
        reason: "store-closed",
        legacyRows: 0,
        legacyBytes: 0
      };
    }
    return verifyLegacyBlobRetirement({
      db: this.db,
      legacyBlobDbPath,
      retainedRootIdHex
    });
  }
  close() {
    if (this.isClosed) return;
    this.isClosed = true;
    this.db.close();
  }
};

// src/host/agent-isolation/agent-store-worker.ts
function post(message, transfer = []) {
  import_node_worker_threads.parentPort?.postMessage(message, transfer);
}
function main() {
  const port = import_node_worker_threads.parentPort;
  invariant(port != null, "agent-store-worker must run as a worker_thread");
  const boot = import_node_worker_threads.workerData;
  let store;
  try {
    store = new ConversationBlobStoreDb({
      agentId: boot.agentId,
      blobDbPath: boot.blobDbPath,
      busyTimeoutMs: boot.busyTimeoutMs ?? 5e3,
      ...boot.legacyBlobDbPath != null ? { legacyBlobDbPath: boot.legacyBlobDbPath } : {}
    });
  } catch (error) {
    const code = error instanceof ConversationBlobRecoveryError ? error.code : typeof error === "object" && error !== null && "code" in error && typeof error.code === "string" ? error.code : "error";
    const detail = error instanceof ConversationBlobRecoveryError ? ` detail=${error.message}` : "";
    console.error(
      `[agent-store-worker] failed to open blob db: agent=${boot.agentId} code=${code}${detail}`
    );
    process.exit(1);
    return;
  }
  port.on("message", (request) => {
    try {
      switch (request.kind) {
        case "init": {
          post({
            kind: "init-ok",
            requestId: request.requestId,
            threadId: import_node_worker_threads.threadId,
            pid: process.pid
          });
          return;
        }
        case "set-blob": {
          store.setBlob(request.blobId, request.blobData);
          post({ kind: "set-blob-ok", requestId: request.requestId });
          return;
        }
        case "get-blob": {
          const blobData = store.getBlob(request.blobId);
          if (blobData == null) {
            post({
              kind: "get-blob-ok",
              requestId: request.requestId,
              blobData: void 0
            });
            return;
          }
          const copy = new Uint8Array(blobData.byteLength);
          copy.set(blobData);
          post(
            {
              kind: "get-blob-ok",
              requestId: request.requestId,
              blobData: copy
            },
            [copy.buffer]
          );
          return;
        }
        case "find-latest-root": {
          post({
            kind: "find-latest-root-ok",
            requestId: request.requestId,
            rootId: store.findLatestRootBlobId()
          });
          return;
        }
        case "clear-blobs": {
          store.clearBlobs();
          post({ kind: "clear-blobs-ok", requestId: request.requestId });
          return;
        }
        case "clear-stale-roots": {
          post({
            kind: "clear-stale-roots-ok",
            requestId: request.requestId,
            deleted: store.clearStaleCheckpointRoots(request.retainedRootIdHex)
          });
          return;
        }
        case "collect-garbage": {
          post({
            kind: "collect-garbage-ok",
            requestId: request.requestId,
            result: store.collectGarbage({
              retainedRootIdHex: request.retainedRootIdHex,
              pendingWriteRetentionMs: request.pendingWriteRetentionMs
            })
          });
          return;
        }
        case "verify-legacy-blob-retirement": {
          post({
            kind: "verify-legacy-blob-retirement-ok",
            requestId: request.requestId,
            verdict: store.verifyLegacyBlobRetirement(
              request.retainedRootIdHex,
              request.legacyBlobDbPath
            )
          });
          return;
        }
        case "flush": {
          post({ kind: "flush-ok", requestId: request.requestId });
          return;
        }
        case "close": {
          store.close();
          post({ kind: "close-ok", requestId: request.requestId });
          port.close();
          return;
        }
      }
    } catch (error) {
      const code = typeof error === "object" && error !== null && "code" in error && typeof error.code === "string" ? error.code : void 0;
      post({
        kind: "error",
        requestId: request.requestId,
        message: error instanceof Error ? error.message : String(error),
        ...error instanceof Error ? { name: error.name } : {},
        ...code != null ? { code } : {}
      });
    }
  });
}
main();