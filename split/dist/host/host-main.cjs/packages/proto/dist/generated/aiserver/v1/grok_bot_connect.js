// ../packages/proto/dist/generated/aiserver/v1/grok_bot_connect.js
init_esm();
var GrokBotService = {
  typeName: "aiserver.v1.GrokBotService",
  methods: {
    /**
     * @generated from rpc aiserver.v1.GrokBotService.EnsureSandBox
     */
    ensureSandBox: {
      name: "EnsureSandBox",
      I: EnsureSandBoxRequest,
      O: EnsureSandBoxResponse,
      kind: MethodKind.Unary
    },
    /**
     * @generated from rpc aiserver.v1.GrokBotService.EnsureSandBoxWindow
     */
    ensureSandBoxWindow: {
      name: "EnsureSandBoxWindow",
      I: EnsureSandBoxWindowRequest,
      O: EnsureSandBoxResponse,
      kind: MethodKind.Unary
    },
    /**
     * @generated from rpc aiserver.v1.GrokBotService.RecreateSandBox
     */
    recreateSandBox: {
      name: "RecreateSandBox",
      I: RecreateSandBoxRequest,
      O: RecreateSandBoxResponse,
      kind: MethodKind.Unary
    },
    /**
     * @generated from rpc aiserver.v1.GrokBotService.ForceRecreateSandBox
     */
    forceRecreateSandBox: {
      name: "ForceRecreateSandBox",
      I: ForceRecreateSandBoxRequest,
      O: RecreateSandBoxResponse,
      kind: MethodKind.Unary
    },
    /**
     * @generated from rpc aiserver.v1.GrokBotService.AdminRecreateSandBox
     */
    adminRecreateSandBox: {
      name: "AdminRecreateSandBox",
      I: AdminRecreateSandBoxRequest,
      O: RecreateSandBoxResponse,
      kind: MethodKind.Unary
    },
    /**
     * @generated from rpc aiserver.v1.GrokBotService.AdminForceRecreateSandBox
     */
    adminForceRecreateSandBox: {
      name: "AdminForceRecreateSandBox",
      I: AdminForceRecreateSandBoxRequest,
      O: RecreateSandBoxResponse,
      kind: MethodKind.Unary
    },
    /**
     * @generated from rpc aiserver.v1.GrokBotService.PresignSandBoxStoreWrites
     */
    presignSandBoxStoreWrites: {
      name: "PresignSandBoxStoreWrites",
      I: PresignSandBoxStoreWritesRequest,
      O: PresignSandBoxStoreWritesResponse,
      kind: MethodKind.Unary
    },
    /**
     * @generated from rpc aiserver.v1.GrokBotService.CompleteSandBoxStoreMultipartWrites
     */
    completeSandBoxStoreMultipartWrites: {
      name: "CompleteSandBoxStoreMultipartWrites",
      I: CompleteSandBoxStoreMultipartWritesRequest,
      O: CompleteSandBoxStoreMultipartWritesResponse,
      kind: MethodKind.Unary
    },
    /**
     * @generated from rpc aiserver.v1.GrokBotService.AbortSandBoxStoreMultipartWrites
     */
    abortSandBoxStoreMultipartWrites: {
      name: "AbortSandBoxStoreMultipartWrites",
      I: AbortSandBoxStoreMultipartWritesRequest,
      O: AbortSandBoxStoreMultipartWritesResponse,
      kind: MethodKind.Unary
    },
    /**
     * @generated from rpc aiserver.v1.GrokBotService.PresignSandBoxStoreReads
     */
    presignSandBoxStoreReads: {
      name: "PresignSandBoxStoreReads",
      I: PresignSandBoxStoreReadsRequest,
      O: PresignSandBoxStoreReadsResponse,
      kind: MethodKind.Unary
    },
    /**
     * @generated from rpc aiserver.v1.GrokBotService.StatSandBoxStoreObject
     */
    statSandBoxStoreObject: {
      name: "StatSandBoxStoreObject",
      I: StatSandBoxStoreObjectRequest,
      O: StatSandBoxStoreObjectResponse,
      kind: MethodKind.Unary
    },
    /**
     * @generated from rpc aiserver.v1.GrokBotService.ListSandBoxStoreObjects
     */
    listSandBoxStoreObjects: {
      name: "ListSandBoxStoreObjects",
      I: ListSandBoxStoreObjectsRequest,
      O: ListSandBoxStoreObjectsResponse,
      kind: MethodKind.Unary
    },
    /**
     * @generated from rpc aiserver.v1.GrokBotService.AdminGetSandBoxStoreStatus
     */
    adminGetSandBoxStoreStatus: {
      name: "AdminGetSandBoxStoreStatus",
      I: AdminSandBoxStoreStatusRequest,
      O: AdminSandBoxStoreStatusResponse,
      kind: MethodKind.Unary
    },
    /**
     * @generated from rpc aiserver.v1.GrokBotService.AdminUpdateSandBoxHost
     */
    adminUpdateSandBoxHost: {
      name: "AdminUpdateSandBoxHost",
      I: AdminUpdateSandBoxHostRequest,
      O: AdminUpdateSandBoxHostResponse,
      kind: MethodKind.Unary
    },
    /**
     * @generated from rpc aiserver.v1.GrokBotService.AdminGetSandBoxHostStatus
     */
    adminGetSandBoxHostStatus: {
      name: "AdminGetSandBoxHostStatus",
      I: AdminSandBoxHostStatusRequest,
      O: AdminSandBoxHostStatusResponse,
      kind: MethodKind.Unary
    },
    /**
     * @generated from rpc aiserver.v1.GrokBotService.AdminSnapshotSandBoxStore
     */
    adminSnapshotSandBoxStore: {
      name: "AdminSnapshotSandBoxStore",
      I: AdminSnapshotSandBoxStoreRequest,
      O: AdminSnapshotSandBoxStoreResponse,
      kind: MethodKind.Unary
    },
    /**
     * @generated from rpc aiserver.v1.GrokBotService.AdminHibernateSandBox
     */
    adminHibernateSandBox: {
      name: "AdminHibernateSandBox",
      I: AdminHibernateSandBoxRequest,
      O: AdminHibernateSandBoxResponse,
      kind: MethodKind.Unary
    },
    /**
     * @generated from rpc aiserver.v1.GrokBotService.AdminListSandAgents
     */
    adminListSandAgents: {
      name: "AdminListSandAgents",
      I: AdminListSandAgentsRequest,
      O: AdminListSandAgentsResponse,
      kind: MethodKind.Unary
    },
    /**
     * @generated from rpc aiserver.v1.GrokBotService.AdminGetSandAgentTranscriptPage
     */
    adminGetSandAgentTranscriptPage: {
      name: "AdminGetSandAgentTranscriptPage",
      I: AdminGetSandAgentTranscriptPageRequest,
      O: AdminGetSandAgentTranscriptPageResponse,
      kind: MethodKind.Unary
    },
    /**
     * @generated from rpc aiserver.v1.GrokBotService.WatchSandBoxMigration
     */
    watchSandBoxMigration: {
      name: "WatchSandBoxMigration",
      I: WatchSandBoxMigrationRequest,
      O: SandBoxMigrationEvent,
      kind: MethodKind.ServerStreaming
    },
    /**
     * @generated from rpc aiserver.v1.GrokBotService.AdminWatchSandBoxMigration
     */
    adminWatchSandBoxMigration: {
      name: "AdminWatchSandBoxMigration",
      I: AdminWatchSandBoxMigrationRequest,
      O: SandBoxMigrationEvent,
      kind: MethodKind.ServerStreaming
    },
    /**
     * @generated from rpc aiserver.v1.GrokBotService.GetSandBoxRunState
     */
    getSandBoxRunState: {
      name: "GetSandBoxRunState",
      I: GetSandBoxRunStateRequest,
      O: GetSandBoxRunStateResponse,
      kind: MethodKind.Unary
    },
    /**
     * @generated from rpc aiserver.v1.GrokBotService.ListSandBoxes
     */
    listSandBoxes: {
      name: "ListSandBoxes",
      I: ListSandBoxesRequest,
      O: ListSandBoxesResponse,
      kind: MethodKind.Unary
    },
    /**
     * @generated from rpc aiserver.v1.GrokBotService.NotifySandAgentTurnFinished
     */
    notifySandAgentTurnFinished: {
      name: "NotifySandAgentTurnFinished",
      I: NotifySandAgentTurnFinishedRequest,
      O: NotifySandAgentTurnFinishedResponse,
      kind: MethodKind.Unary
    },
    /**
     * @generated from rpc aiserver.v1.GrokBotService.ListSandSetupManifests
     */
    listSandSetupManifests: {
      name: "ListSandSetupManifests",
      I: ListSandSetupManifestsRequest,
      O: ListSandSetupManifestsResponse,
      kind: MethodKind.Unary
    },
    /**
     * @generated from rpc aiserver.v1.GrokBotService.ListTeamSandSetupManifests
     */
    listTeamSandSetupManifests: {
      name: "ListTeamSandSetupManifests",
      I: ListTeamSandSetupManifestsRequest,
      O: ListTeamSandSetupManifestsResponse,
      kind: MethodKind.Unary
    },
    /**
     * @generated from rpc aiserver.v1.GrokBotService.SaveTeamSandSetupManifest
     */
    saveTeamSandSetupManifest: {
      name: "SaveTeamSandSetupManifest",
      I: SaveTeamSandSetupManifestRequest,
      O: SaveTeamSandSetupManifestResponse,
      kind: MethodKind.Unary
    },
    /**
     * @generated from rpc aiserver.v1.GrokBotService.DeleteTeamSandSetupManifest
     */
    deleteTeamSandSetupManifest: {
      name: "DeleteTeamSandSetupManifest",
      I: DeleteTeamSandSetupManifestRequest,
      O: DeleteTeamSandSetupManifestResponse,
      kind: MethodKind.Unary
    },
    /**
     * @generated from rpc aiserver.v1.GrokBotService.ListTeamMemberSandBoxes
     */
    listTeamMemberSandBoxes: {
      name: "ListTeamMemberSandBoxes",
      I: ListTeamMemberSandBoxesRequest,
      O: ListTeamMemberSandBoxesResponse,
      kind: MethodKind.Unary
    },
    /**
     * @generated from rpc aiserver.v1.GrokBotService.KillTeamMemberSandBox
     */
    killTeamMemberSandBox: {
      name: "KillTeamMemberSandBox",
      I: KillTeamMemberSandBoxRequest,
      O: KillTeamMemberSandBoxResponse,
      kind: MethodKind.Unary
    }
  }
};

// src/host/extensions/box-store-sync/sand-box-store-files.ts
init_esm2();
init_cursor_inference();

// src/host/extensions/box-store-sync/request-coalescer.ts
function createRequestCoalescer(options2) {
  const maxBatchSize = Math.max(1, Math.floor(options2.maxBatchSize));
  const queue = [];
  let draining = false;
  function takeBatch() {
    const batch = [];
    const claimed = /* @__PURE__ */ new Set();
    const deferred = [];
    while (batch.length < maxBatchSize) {
      const pending = queue.shift();
      if (pending === void 0) break;
      const key = options2.conflictKey?.(pending.request);
      if (key !== void 0 && claimed.has(key)) {
        deferred.push(pending);
        continue;
      }
      if (key !== void 0) claimed.add(key);
      batch.push(pending);
    }
    queue.unshift(...deferred);
    return batch;
  }
  async function runBatch(batch) {
    try {
      const results = await options2.run(batch.map((pending) => pending.request));
      if (results.length !== batch.length) {
        throw new SandBoxStoreSyncError(
          `Batched request returned ${results.length} results for ${batch.length} requests`
        );
      }
      batch.forEach((pending, index) => {
        pending.resolve(results[index]);
      });
    } catch (error4) {
      if (batch.length > 1 && (options2.shouldSplitOnError?.(error4) ?? false)) {
        await runIndividually(batch);
        return;
      }
      for (const pending of batch) pending.reject(error4);
    }
  }
  async function runIndividually(batch) {
    for (const pending of batch) {
      try {
        const results = await options2.run([pending.request]);
        const result = results[0];
        if (result === void 0) {
          throw new SandBoxStoreSyncError("Batched request returned no result for its request");
        }
        pending.resolve(result);
      } catch (error4) {
        pending.reject(error4);
      }
    }
  }
  async function drain() {
    if (draining) return;
    draining = true;
    try {
      while (queue.length > 0) {
        const batch = takeBatch();
        if (batch.length === 0) break;
        await runBatch(batch);
      }
    } finally {
      draining = false;
    }
  }
  return (request3) => new Promise((resolve30, reject2) => {
    queue.push({ request: request3, resolve: resolve30, reject: reject2 });
    void drain();
  });
}

// src/host/extensions/box-store-sync/sand-box-store-files.ts
function createSandBoxStoreServiceClient(deps) {
  return createPromiseClient(
    GrokBotService,
    createSandBackendTransport({
      getAccessToken: deps.getAccessToken,
      getMachineId: deps.getMachineId
    })
  );
}
var PREFETCHED_READ_FRESHNESS_MARGIN_MS = 3e4;
var SAND_BOX_STORE_MULTIPART_THRESHOLD_BYTES = 64 * 1024 * 1024;
var SAND_BOX_STORE_MULTIPART_PART_SIZE_BYTES = 128 * 1024 * 1024;
var S3_MAX_SINGLE_PUT_BYTES = 5 * 1024 * 1024 * 1024;
var MULTIPART_COMPLETE_MAX_ATTEMPTS = 3;
async function planSandBoxStoreMultipartParts(srcPath, sizeBytes, partSizeBytes = SAND_BOX_STORE_MULTIPART_PART_SIZE_BYTES) {
  if (sizeBytes <= 0 || !Number.isSafeInteger(sizeBytes)) {
    throw new SandBoxStoreSyncError(`multipart plan requires a positive size, got ${sizeBytes}`);
  }
  if (partSizeBytes <= 0 || !Number.isSafeInteger(partSizeBytes)) {
    throw new SandBoxStoreSyncError(
      `multipart plan requires a positive part size, got ${partSizeBytes}`
    );
  }
  const parts = [];
  const wholeHash = (0, import_node_crypto13.createHash)("sha256");
  let partHash = (0, import_node_crypto13.createHash)("sha256");
  let partStart = 0;
  let position = 0;
  const finishPart = () => {
    parts.push({
      partNumber: parts.length + 1,
      offsetBytes: partStart,
      sizeBytes: position - partStart,
      sha256: partHash.digest("hex")
    });
    partHash = (0, import_node_crypto13.createHash)("sha256");
    partStart = position;
  };
  for await (const chunk of (0, import_node_fs15.createReadStream)(srcPath)) {
    let buffer = chunk;
    while (buffer.byteLength > 0) {
      const take = Math.min(partStart + partSizeBytes - position, buffer.byteLength);
      const slice = buffer.subarray(0, take);
      partHash.update(slice);
      wholeHash.update(slice);
      position += take;
      buffer = buffer.subarray(take);
      if (position - partStart === partSizeBytes) finishPart();
    }
  }
  if (position !== sizeBytes) {
    throw new SandBoxStoreSyncError(
      `multipart plan read ${position}B but expected ${sizeBytes}B: the file changed under the plan`
    );
  }
  if (position > partStart) finishPart();
  return { parts, wholeSha256: wholeHash.digest("hex") };
}
async function streamPutRangeFromFile(url3, headers, srcPath, offsetBytes, sizeBytes) {
  const parsedUrl = new URL(url3);
  const transport = parsedUrl.protocol === "http:" ? import_node_http2.default : import_node_https2.default;
  const body = (0, import_node_fs15.createReadStream)(srcPath, {
    start: offsetBytes,
    end: offsetBytes + sizeBytes - 1
  });
  try {
    return await new Promise((resolve30, reject2) => {
      let settled = false;
      const settle = (error4, result) => {
        if (settled) return;
        settled = true;
        if (error4 == null) resolve30(result ?? { status: 0, etag: "" });
        else reject2(error4);
      };
      const request3 = transport.request(parsedUrl, { method: "PUT", headers }, (response) => {
        response.on("error", (error4) => settle(error4));
        const rawEtag = response.headers.etag;
        const etag = typeof rawEtag === "string" ? rawEtag.replaceAll('"', "").trim() : "";
        response.resume();
        response.on("end", () => {
          settle(void 0, { status: response.statusCode ?? 0, etag });
        });
      });
      request3.on("error", (error4) => settle(error4));
      void (0, import_promises27.pipeline)(body, request3).catch((error4) => settle(error4));
    });
  } catch (error4) {
    body.destroy();
    throw error4;
  }
}
var READ_PRESIGN_BATCH_MAX = 500;
var WRITE_PRESIGN_BATCH_MAX = 64;
var SandBoxStoreServiceProvider = class {
  client;
  multipartThresholdBytes;
  multipartPartSizeBytes;
  // ONE store object per provider so the session etag baselines + prefetch
  // cache live for the Sand session (forStore is called repeatedly).
  storeInstance;
  constructor(deps) {
    this.client = deps.client ?? createSandBoxStoreServiceClient(deps);
    this.multipartThresholdBytes = deps.multipartThresholdBytes ?? SAND_BOX_STORE_MULTIPART_THRESHOLD_BYTES;
    this.multipartPartSizeBytes = deps.multipartPartSizeBytes ?? SAND_BOX_STORE_MULTIPART_PART_SIZE_BYTES;
  }
  // The server derives the store from the caller's tenant, so the resolved
  // legacy store id is deliberately ignored: one tenant, one V2 store.
  forStore(_storeId) {
    this.storeInstance ??= new SandBoxStoreServiceObjectStore(
      this.client,
      this.multipartThresholdBytes,
      this.multipartPartSizeBytes
    );
    return this.storeInstance;
  }
};
var SandBoxStoreServiceObjectStore = class {
  constructor(client, multipartThresholdBytes, multipartPartSizeBytes) {
    this.client = client;
    this.multipartThresholdBytes = multipartThresholdBytes;
    this.multipartPartSizeBytes = multipartPartSizeBytes;
    this.writePresignCoalescer = createRequestCoalescer({
      maxBatchSize: WRITE_PRESIGN_BATCH_MAX,
      run: (files) => this.presignWriteBatch(files),
      // Two writes to the same key describe different intended states and could
      // not be told apart by rel path in one response.
      conflictKey: (file2) => file2.relPath,
      // The RPC rejects the WHOLE request on its first invalid file, so re-run
      // those individually to keep one bad blob from failing the batch beside it.
      // Nothing else splits; box-store-sync retries the whole cycle instead.
      shouldSplitOnError: isInvalidArgumentConnectError
    });
  }
  client;
  multipartThresholdBytes;
  multipartPartSizeBytes;
  // Session-long mutable-write baselines (last etag this process observed per
  // key), the warm-path optimization over the authoritative per-key Stat.
  sessionEtags = /* @__PURE__ */ new Map();
  // Presigned GET URLs from prefetchReads, consumed by the get()/getToFile()
  // that uses them (same pure-performance-hint contract as V1).
  prefetchedReads = /* @__PURE__ */ new Map();
  // Folds the per-blob write presigns box-store-sync's upload workers issue
  // concurrently into as few calls as the fan-out allows. Owned per store (which
  // is per session), so the batching window spans the whole snapshot-out.
  writePresignCoalescer;
  async prefetchReads(keys) {
    for (let i = 0; i < keys.length; i += READ_PRESIGN_BATCH_MAX) {
      const chunk = keys.slice(i, i + READ_PRESIGN_BATCH_MAX);
      const response = await this.client.presignSandBoxStoreReads({
        relPaths: [...chunk]
      });
      for (const instruction of response.instructions) {
        this.prefetchedReads.set(instruction.relPath, {
          url: instruction.url,
          expiresAtMs: Number(instruction.expiresAtMs)
        });
      }
    }
  }
  takePrefetchedRead(key) {
    const cached3 = this.prefetchedReads.get(key);
    if (cached3 == null) return void 0;
    this.prefetchedReads.delete(key);
    return cached3.expiresAtMs - Date.now() > PREFETCHED_READ_FRESHNESS_MARGIN_MS ? cached3 : void 0;
  }
  async presignRead(key) {
    const response = await this.client.presignSandBoxStoreReads({
      relPaths: [key]
    });
    return response.instructions[0]?.url ?? null;
  }
  async get(key) {
    const cached3 = this.takePrefetchedRead(key);
    if (cached3 != null) {
      try {
        const viaCache = await fetchAgentStoreObjectFromUrl(cached3.url, key);
        if (viaCache != null) return viaCache;
      } catch {
      }
    }
    const url3 = await this.presignRead(key);
    if (url3 == null) return null;
    return fetchAgentStoreObjectFromUrl(url3, key);
  }
  async getToFile(key, destPath, opts) {
    const cached3 = this.takePrefetchedRead(key);
    if (cached3 != null) {
      try {
        const viaCache = await fetchAgentStoreObjectToFileFromUrl(
          cached3.url,
          key,
          destPath,
          opts?.maxBytes
        );
        if (viaCache != null) return viaCache;
      } catch {
      }
    }
    const url3 = await this.presignRead(key);
    if (url3 == null) return null;
    return fetchAgentStoreObjectToFileFromUrl(url3, key, destPath, opts?.maxBytes);
  }
  async put(key, bytes, opts) {
    if (opts?.contentAddressed === true) {
      await this.putContentAddressed(key, bytes);
      return;
    }
    await this.putMutable(key, bytes);
  }
  // Create-only content-addressed blob: the key derives from the content
  // hash, so a 412 ("already exists") is idempotent success and a second 409
  // (concurrent conditional ops) is an error, never proof of existence —
  // identical semantics to the V1 blob upload.
  async putContentAddressed(key, bytes) {
    const instruction = await this.presignWrite({
      relPath: key,
      sha256: sha256Hex(bytes),
      sizeBytes: BigInt(bytes.byteLength),
      contentAddressed: true,
      ifMatchEtag: "",
      expectAbsent: false
    });
    const putOnce = () => fetch(instruction.url, {
      method: "PUT",
      headers: { ...instruction.headers },
      body: Buffer.from(bytes)
    });
    let response = await putOnce();
    if (response.status === 409) {
      response = await putOnce();
    }
    if (response.status === 412) {
      return;
    }
    if (!response.ok) {
      throw new SandBoxStoreSyncError(`sand-box-store write failed for ${key}: ${response.status}`);
    }
  }
  // Compare-and-set mutable write (the canonical manifest). Baseline: the
  // session's last-observed etag, else ONE authoritative per-key Stat —
  // existence and the exact etag If-Match compares against, immune to store
  // size (the listing-derived baseline this replaces wedged big stores). A
  // lost race throws the SAME typed conflict error the V1 transport throws
  // (box-store-sync's retry/acceptance recovery is transport-agnostic), with
  // no conflict sidecar to point at.
  async putMutable(key, bytes) {
    const known = this.sessionEtags.get(key);
    let baseEtag;
    let baselineSource;
    if (known !== void 0) {
      baseEtag = known;
      baselineSource = "session";
    } else {
      const stat29 = await this.client.statSandBoxStoreObject({ relPath: key });
      if (stat29.exists) {
        if (stat29.etag.length === 0) {
          throw new SandBoxStoreSyncError(
            `sand-box-store write for ${key} has no usable baseline: the object exists but stat carried no etag`
          );
        }
        baseEtag = stat29.etag;
        baselineSource = "probe";
      } else {
        baseEtag = null;
        baselineSource = "absent";
      }
    }
    const instruction = await this.presignWrite({
      relPath: key,
      sha256: sha256Hex(bytes),
      sizeBytes: BigInt(bytes.byteLength),
      contentAddressed: false,
      ifMatchEtag: baseEtag ?? "",
      expectAbsent: baseEtag == null
    });
    const putOnce = () => fetch(instruction.url, {
      method: "PUT",
      headers: { ...instruction.headers },
      body: Buffer.from(bytes)
    });
    let response = await putOnce();
    if (response.status === 409) {
      response = await putOnce();
    }
    if (response.status === 412 || response.status === 409) {
      this.sessionEtags.delete(key);
      throw new BoxStoreCanonicalWriteConflictError({
        key,
        conflictRelPath: null,
        baseEtag,
        baselineSource
      });
    }
    if (!response.ok) {
      throw new SandBoxStoreSyncError(`sand-box-store write failed for ${key}: ${response.status}`);
    }
    const etag = response.headers.get("etag");
    const normalized = etag == null ? "" : etag.replaceAll('"', "").trim();
    if (normalized.length > 0) {
      this.sessionEtags.set(key, normalized);
    } else {
      this.sessionEtags.delete(key);
    }
  }
  async putFromFile(key, srcPath, sha, size) {
    const multipartParts = size >= this.multipartThresholdBytes ? await this.planMultipartParts(key, srcPath, sha, size) : void 0;
    const instruction = await this.writePresignCoalescer({
      relPath: key,
      sha256: sha,
      sizeBytes: BigInt(size),
      contentAddressed: true,
      ifMatchEtag: "",
      expectAbsent: false,
      ...multipartParts !== void 0 ? { multipartParts } : {}
    });
    if (instruction.multipart != null) {
      await this.uploadMultipart(key, srcPath, instruction.multipart);
      return;
    }
    if (size > S3_MAX_SINGLE_PUT_BYTES) {
      throw new SandBoxStoreSyncError(
        `sand-box-store write for ${key} is ${size}B, over the S3 single-PUT maximum, and the backend returned no multipart instruction`
      );
    }
    const headers = {
      ...instruction.headers,
      "content-length": String(size)
    };
    let status = await streamPutFromFile(instruction.url, headers, srcPath);
    if (status === 409) {
      status = await streamPutFromFile(instruction.url, headers, srcPath);
    }
    if (status === 412) {
      return;
    }
    if (status < 200 || status >= 300) {
      throw new SandBoxStoreSyncError(`sand-box-store write failed for ${key}: ${status}`);
    }
  }
  async planMultipartParts(key, srcPath, sha, size) {
    const plan = await planSandBoxStoreMultipartParts(srcPath, size, this.multipartPartSizeBytes);
    if (plan.wholeSha256 !== sha) {
      throw new SandBoxStoreSyncError(
        `sand-box-store multipart plan for ${key} hashed ${plan.wholeSha256} but the caller expected ${sha}`
      );
    }
    return plan.parts.map((part) => ({
      partNumber: part.partNumber,
      sizeBytes: BigInt(part.sizeBytes),
      sha256: part.sha256
    }));
  }
  // Upload every part of a server-minted multipart instruction (sequentially:
  // one box link is bandwidth-bound, and box-store-sync already fans out
  // across objects), then complete through the backend. Streams each byte
  // range straight from disk — a 32 GiB object never buffers in memory. ANY
  // failure best-effort-aborts the upload before rethrowing, so S3's per-part
  // storage is released now instead of waiting for the bucket's
  // abort-incomplete-multipart lifecycle sweep; box-store-sync's cycle retry
  // then starts over with a fresh presign.
  async uploadMultipart(key, srcPath, multipart) {
    const context2 = multipart.context;
    if (context2 == null) {
      throw new SandBoxStoreSyncError(
        `sand-box-store multipart instruction for ${key} carries no upload context`
      );
    }
    try {
      const uploaded = [];
      const parts = [...multipart.parts].sort((a, b2) => a.partNumber - b2.partNumber);
      for (const part of parts) {
        const headers = {
          ...part.headers,
          "content-length": String(part.sizeBytes)
        };
        const putPart = () => streamPutRangeFromFile(
          part.url,
          headers,
          srcPath,
          Number(part.offsetBytes),
          Number(part.sizeBytes)
        );
        let result = await putPart();
        if (result.status < 200 || result.status >= 300) {
          result = await putPart();
        }
        if (result.status < 200 || result.status >= 300) {
          throw new SandBoxStoreSyncError(
            `sand-box-store multipart part ${part.partNumber} failed for ${key}: ${result.status}`
          );
        }
        if (result.etag.length === 0) {
          throw new SandBoxStoreSyncError(
            `sand-box-store multipart part ${part.partNumber} for ${key} returned no etag`
          );
        }
        uploaded.push({ partNumber: part.partNumber, etag: result.etag });
      }
      let lastFailure = "no result";
      for (let attempt = 1; attempt <= MULTIPART_COMPLETE_MAX_ATTEMPTS; attempt++) {
        let result;
        try {
          const response = await this.client.completeSandBoxStoreMultipartWrites({
            completions: [{ context: context2, parts: uploaded }]
          });
          result = response.results[0];
        } catch (error4) {
          lastFailure = error4 instanceof Error ? error4.message : String(error4);
          continue;
        }
        if (result?.outcome.case === "success") {
          return;
        }
        const code = result?.outcome.case === "failure" ? result.outcome.value.code : void 0;
        if (code === SandBoxStoreMultipartOperationFailureCode.PRECONDITION_FAILED) {
          return;
        }
        lastFailure = code == null ? "no result" : SandBoxStoreMultipartOperationFailureCode[code];
        if (code !== SandBoxStoreMultipartOperationFailureCode.TRANSIENT) {
          break;
        }
      }
      throw new SandBoxStoreSyncError(
        `sand-box-store multipart complete failed for ${key}: ${lastFailure}`
      );
    } catch (error4) {
      await this.bestEffortAbortMultipart(context2);
      throw error4;
    }
  }
  async bestEffortAbortMultipart(context2) {
    try {
      await this.client.abortSandBoxStoreMultipartWrites({
        uploads: [{ context: context2 }]
      });
    } catch {
    }
  }
  // One backend round-trip for a whole batch. The server builds its instructions
  // in request order, so results correlate by index; the rel-path assertion
  // catches a server that stops honoring that rather than handing a caller a
  // presigned URL for somebody else's key.
  async presignWriteBatch(files) {
    const response = await this.client.presignSandBoxStoreWrites({
      files: files.map(({ multipartParts, ...file2 }) => ({
        ...file2,
        ...multipartParts !== void 0 ? { multipartParts: multipartParts.map((part) => ({ ...part })) } : {}
      }))
    });
    return files.map((file2, index) => {
      const instruction = response.instructions[index];
      if (instruction?.relPath !== file2.relPath) {
        throw new SandBoxStoreSyncError(
          `sand-box-store presign returned ${instruction?.relPath ?? "nothing"} for ${file2.relPath}`
        );
      }
      return instruction;
    });
  }
  async presignWrite(file2) {
    const instruction = await this.writePresignCoalescer(file2);
    return { url: instruction.url, headers: { ...instruction.headers } };
  }
  // Full listing under a prefix: pages the explicit-truncation RPC to
  // completion, so — unlike the V1 flat listing — a capped page can never
  // masquerade as "everything".
  async list(prefix) {
    const keys = [];
    let cursor = "";
    for (; ; ) {
      const page = await this.client.listSandBoxStoreObjects({
        prefix,
        cursor,
        maxEntries: 0
      });
      for (const entry of page.entries) {
        keys.push(entry.relPath);
      }
      if (!page.truncated || page.nextCursor.length === 0) {
        return keys;
      }
      cursor = page.nextCursor;
    }
  }
  // The V2 store is append-only from the box's side, exactly like V1: prune
  // is manifest-only and server-side deletion (reset / retention) is the
  // backend's job. Loud so a future caller can't mistake a no-op for success.
  async delete(key) {
    invariant(false, () => `SandBoxStoreServiceObjectStore is append-only; cannot delete ${key}`);
  }
};

// src/host/extensions/box-store-sync/box-object-store.ts
var AgentStoreObjectStoreProvider = class {
  constructor(deps) {
    this.deps = deps;
    this.clientInstance = deps.client;
  }
  deps;
  clientInstance;
  // Mutable-write baselines live on the PROVIDER (the object that owns the
  // client), not the per-forStore() stores, so the session-long etag state
  // survives repeated forStore() calls (see AgentStoreMutableWriteEtags).
  mutableEtags = new AgentStoreMutableWriteEtags();
  forStore(storeId) {
    return new AgentStoreObjectStore(this.client(), storeId, this.mutableEtags);
  }
  client() {
    this.clientInstance ??= createAgentStoreClient({
      getAccessToken: this.deps.getAccessToken ?? (() => {
        invariant(false, "AgentStoreObjectStore: no getAccessToken provided");
      }),
      getMachineId: this.deps.getMachineId ?? (() => {
        invariant(false, "AgentStoreObjectStore: no getMachineId provided");
      })
    });
    return this.clientInstance;
  }
};
var PREFETCHED_READ_FRESHNESS_MARGIN_MS2 = 3e4;
var AgentStoreObjectStore = class {
  constructor(client, storeId, mutableEtags) {
    this.client = client;
    this.storeId = storeId;
    this.mutableEtags = mutableEtags;
  }
  client;
  storeId;
  mutableEtags;
  // Presigned GET URLs from prefetchReads, keyed by object key and CONSUMED
  // (deleted) by the get()/getToFile() that uses them — so the cache only ever
  // holds not-yet-fetched keys and its memory tracks the in-flight window, not
  // the whole store. A stale/absent entry falls back to the per-key presign.
  prefetchedReads = /* @__PURE__ */ new Map();
  async prefetchReads(keys) {
    const presigned = await presignAgentStoreReadBatch(this.client, this.storeId, keys);
    for (const [key, url3] of presigned) {
      this.prefetchedReads.set(key, url3);
    }
  }
  takePrefetchedRead(key) {
    const cached3 = this.prefetchedReads.get(key);
    if (cached3 == null) return void 0;
    this.prefetchedReads.delete(key);
    return cached3.expiresAtMs - Date.now() > PREFETCHED_READ_FRESHNESS_MARGIN_MS2 ? cached3 : void 0;
  }
  async get(key) {
    const cached3 = this.takePrefetchedRead(key);
    if (cached3 != null) {
      try {
        const viaCache = await fetchAgentStoreObjectFromUrl(cached3.url, key);
        if (viaCache != null) return viaCache;
      } catch {
      }
    }
    return getAgentStoreObject(this.client, this.storeId, key);
  }
  async put(key, bytes, opts) {
    if (opts?.contentAddressed === true) {
      await putAgentStoreObjectContentAddressed({
        client: this.client,
        sourceId: this.storeId,
        relPath: key,
        data: bytes
      });
      return;
    }
    const result = await putAgentStoreObject({
      client: this.client,
      sourceId: this.storeId,
      relPath: key,
      data: bytes,
      etags: this.mutableEtags
    });
    if (result.outcome === "conflict") {
      throw new BoxStoreCanonicalWriteConflictError({
        key,
        conflictRelPath: result.conflictRelPath,
        baseEtag: result.baseEtag,
        baselineSource: result.baselineSource
      });
    }
  }
  async getToFile(key, destPath, opts) {
    const cached3 = this.takePrefetchedRead(key);
    if (cached3 != null) {
      try {
        const viaCache = await fetchAgentStoreObjectToFileFromUrl(
          cached3.url,
          key,
          destPath,
          opts?.maxBytes
        );
        if (viaCache != null) return viaCache;
      } catch {
      }
    }
    return getAgentStoreObjectToFile(this.client, this.storeId, key, destPath, opts?.maxBytes);
  }
  putFromFile(key, srcPath, sha, size) {
    return putAgentStoreObjectFromFile({
      client: this.client,
      sourceId: this.storeId,
      relPath: key,
      srcPath,
      sha,
      size
    });
  }
  list(prefix) {
    return listAgentStoreObjects(this.client, this.storeId, prefix);
  }
  // The agent store is append-only and content-addressed (no delete RPC, and a
  // blob may back several keys), so prune in box-store-sync is manifest-only and
  // never reaches here. Surfaced rather than silently swallowed so a future
  // caller that needs real deletion can't mistake a no-op for success.
  async delete(key) {
    invariant(false, () => `AgentStoreObjectStore is append-only; cannot delete ${key}`);
  }
};
var LocalFsObjectStoreProvider = class {
  constructor(baseDir) {
    this.baseDir = baseDir;
  }
  baseDir;
  forStore(storeId) {
    return new LocalFsObjectStore((0, import_node_path43.join)(this.baseDir, storeId));
  }
};
var LocalFsObjectStore = class {
  constructor(root) {
    this.root = root;
  }
  root;
  async get(key) {
    try {
      return new Uint8Array(await (0, import_promises28.readFile)(this.pathFor(key)));
    } catch (error4) {
      if (findSystemErrno(error4) === "ENOENT") return null;
      throw error4;
    }
  }
  async put(key, bytes, _opts) {
    const dest = this.pathFor(key);
    await (0, import_promises28.mkdir)((0, import_node_path43.dirname)(dest), { recursive: true });
    await (0, import_promises28.writeFile)(dest, bytes);
  }
  async getToFile(key, destPath, opts) {
    const src = this.pathFor(key);
    let size;
    try {
      size = (await (0, import_promises28.stat)(src)).size;
    } catch (error4) {
      if (findSystemErrno(error4) === "ENOENT") return null;
      throw error4;
    }
    if (opts?.maxBytes != null && size > opts.maxBytes) {
      throw new SandBoxStoreSyncError(`object ${key} is ${size}B over the ${opts.maxBytes}B cap`);
    }
    await (0, import_promises28.mkdir)((0, import_node_path43.dirname)(destPath), { recursive: true });
    await (0, import_promises29.pipeline)((0, import_node_fs16.createReadStream)(src), (0, import_node_fs16.createWriteStream)(destPath));
    return size;
  }
  async putFromFile(key, srcPath, _sha, _size3) {
    const dest = this.pathFor(key);
    await (0, import_promises28.mkdir)((0, import_node_path43.dirname)(dest), { recursive: true });
    await (0, import_promises29.pipeline)((0, import_node_fs16.createReadStream)(srcPath), (0, import_node_fs16.createWriteStream)(dest));
  }
  async list(prefix) {
    const found = [];
    await walkFiles(this.root, found);
    return found.map((abs) => (0, import_node_path43.relative)(this.root, abs).split(import_node_path43.sep).join("/")).filter((key) => isUnderPrefix(key, prefix)).sort();
  }
  async delete(key) {
    try {
      await (0, import_promises28.unlink)(this.pathFor(key));
    } catch (error4) {
      if (findSystemErrno(error4) !== "ENOENT") throw error4;
    }
  }
  pathFor(key) {
    return (0, import_node_path43.join)(this.root, ...key.split("/"));
  }
};
function resolveBoxObjectStoreProvider(deps) {
  const policy = getBoxStoreBackendPolicy(deps.env);
  switch (policy.kind) {
    case "local-fs":
      return new LocalFsObjectStoreProvider(policy.localDir ?? "");
    case "sand-box-store-v2":
      invariant(
        deps.agentStore.getAccessToken != null && deps.agentStore.getMachineId != null,
        "sand-box-store v2 selected but no backend auth was provided"
      );
      return new SandBoxStoreServiceProvider({
        getAccessToken: deps.agentStore.getAccessToken,
        getMachineId: deps.agentStore.getMachineId
      });
    case "agent-store":
      return new AgentStoreObjectStoreProvider(deps.agentStore);
  }
}
function isUnderPrefix(key, prefix) {
  return prefix === "" || key.startsWith(`${prefix.replace(/\/+$/, "")}/`);
}
async function walkFiles(dir, out) {
  let entries;
  try {
    entries = await (0, import_promises28.readdir)(dir, { withFileTypes: true });
  } catch (error4) {
    if (findSystemErrno(error4) === "ENOENT") return;
    throw error4;
  }
  for (const entry of entries) {
    if (entry.isSymbolicLink()) continue;
    const abs = (0, import_node_path43.join)(dir, entry.name);
    if (entry.isDirectory()) {
      await walkFiles(abs, out);
    } else if (entry.isFile()) {
      out.push(abs);
    }
  }
}

// src/host/extensions/box-store-sync/box-store-hydration.ts
var import_promises30 = require("node:fs/promises");
var import_node_path44 = require("node:path");
var INCOMPLETE_LEGACY_HYDRATE_REASON = "incomplete_legacy_hydrate";
var BOX_STORE_HYDRATION_HANDOFF_FILE_NAME = ".box-store-legacy-hydration-complete";
var BOX_STORE_HYDRATION_HANDOFF_MANIFEST_PATH = `home/box/sand-data/${BOX_STORE_HYDRATION_HANDOFF_FILE_NAME}`;
function isHydrationHandoffManifestPath(relPath) {
  return relPath === BOX_STORE_HYDRATION_HANDOFF_MANIFEST_PATH || relPath.startsWith(`${BOX_STORE_HYDRATION_HANDOFF_MANIFEST_PATH}.`) && relPath.endsWith(".tmp");
}
function isCount(value) {
  return value != null && Number.isInteger(value) && value >= 0;
}
function isBoxStoreFullyHydrated(evidence) {
  if (evidence?.failures == null || evidence.failures.length !== 0) return false;
  if (!isCount(evidence.manifestEntries) || !isCount(evidence.files) || !isCount(evidence.verified)) {
    return false;
  }
  if (evidence.hydrateSource === "legacy") {
    return isCount(evidence.authoritativeStoreDbEntries) && isCount(evidence.restoredStoreDbEntries) && evidence.restoredStoreDbEntries >= evidence.authoritativeStoreDbEntries;
  }
  return evidence.files === evidence.manifestEntries && evidence.verified === evidence.manifestEntries;
}
async function writeHydrationHandoffMarker(markerPath) {
  await (0, import_promises30.mkdir)((0, import_node_path44.dirname)(markerPath), { recursive: true });
  const tempPath = `${markerPath}.${process.pid}.tmp`;
  try {
    const handle = await (0, import_promises30.open)(tempPath, "w", 384);
    try {
      await handle.writeFile("complete\n");
      await handle.sync();
    } finally {
      await handle.close();
    }
    await (0, import_promises30.rename)(tempPath, markerPath);
    const directory = await (0, import_promises30.open)((0, import_node_path44.dirname)(markerPath), "r");
    try {
      await directory.sync();
    } finally {
      await directory.close();
    }
  } finally {
    await (0, import_promises30.rm)(tempPath, { force: true }).catch((error4) => {
      reportBoxStoreDiagnostic({
        extension: "box_store",
        kind: "hydration_temp_cleanup_failed",
        errorClass: errorLogTag(error4)
      });
    });
  }
}
async function removeHydrationHandoffMarker(markerPath) {
  await (0, import_promises30.rm)(markerPath, { force: true });
  await (0, import_promises30.mkdir)((0, import_node_path44.dirname)(markerPath), { recursive: true });
  const directory = await (0, import_promises30.open)((0, import_node_path44.dirname)(markerPath), "r");
  try {
    await directory.sync();
  } finally {
    await directory.close();
  }
}

// src/host/extensions/box-store-sync/box-store-manifest-format.ts
init_zod();
var BOX_STORE_MANIFEST_REL_PATH = "manifest.json";
var BOX_STORE_BLOBS_PREFIX = "blobs";
var BOX_STORE_LEGACY_MANIFEST_VERSION = 1;
var BOX_STORE_MANIFEST_VERSION = 2;
var SAND_MANIFEST_V2_ENV = "SAND_MANIFEST_V2";
var manifestFileIdentitySchema = {
  sha: external_exports.string().min(1),
  size: external_exports.number().int().nonnegative()
};
var legacyManifestFileEntrySchema = external_exports.object({
  ...manifestFileIdentitySchema,
  kind: external_exports.undefined().optional(),
  mode: external_exports.undefined().optional()
});
var manifestFileEntrySchema = external_exports.object({
  kind: external_exports.literal("file"),
  ...manifestFileIdentitySchema,
  mode: external_exports.number().int().min(0).max(511)
});
var manifestSymlinkEntrySchema = external_exports.object({
  kind: external_exports.literal("symlink"),
  target: external_exports.string().min(1)
});
var manifestEntrySchema = external_exports.union([
  manifestFileEntrySchema,
  manifestSymlinkEntrySchema,
  legacyManifestFileEntrySchema
]);
var manifestHeaderSchema = {
  updatedAtMs: external_exports.number().int().nonnegative(),
  writerWindowId: external_exports.string().optional(),
  fullyHydrated: external_exports.boolean().optional()
};
var legacyManifestSchema = external_exports.object({
  version: external_exports.literal(BOX_STORE_LEGACY_MANIFEST_VERSION),
  ...manifestHeaderSchema,
  entries: external_exports.record(external_exports.string(), legacyManifestFileEntrySchema)
});
var currentManifestSchema = external_exports.object({
  version: external_exports.literal(BOX_STORE_MANIFEST_VERSION),
  ...manifestHeaderSchema,
  entries: external_exports.record(external_exports.string(), manifestEntrySchema)
});
var manifestSchema = external_exports.discriminatedUnion("version", [
  legacyManifestSchema,
  currentManifestSchema
]);
function isBoxStoreManifestFileEntry(entry) {
  return entry.kind !== "symlink";
}
function isBoxStoreManifestSymlinkEntry(entry) {
  return entry.kind === "symlink";
}
function boxStoreManifestEntriesEqual(left, right) {
  if (left == null || right == null) return left === right;
  if (isBoxStoreManifestSymlinkEntry(left) || isBoxStoreManifestSymlinkEntry(right)) {
    return isBoxStoreManifestSymlinkEntry(left) && isBoxStoreManifestSymlinkEntry(right) && left.target === right.target;
  }
  return left.sha === right.sha && left.size === right.size && left.kind === right.kind && left.mode === right.mode;
}
function isSymlinkManifestValue(entry) {
  return manifestSymlinkEntrySchema.safeParse(entry).success;
}

// src/host/extensions/box-store-sync/box-store-sync-service.ts
var import_node_fs29 = require("node:fs");
var import_node_path57 = require("node:path");
init_dist();

// src/host/durable-file-policy.ts
var SAND_UPGRADE_RESUME_FILE_NAME = "host-upgrade-resume.json";
var SAND_ACK_OBLIGATIONS_FILE_NAME = "ack-obligations.json";
var SAND_PENDING_WAKE_FILE_NAME = "host-pending-wakes.json";
var SAND_XUSER_TURN_DEDUPE_FILE_NAME = "host-xuser-turn-nonces.json";
var SAND_DISK_PRESSURE_REMINDERS_FILE_NAME = "host-disk-pressure-reminders.json";
var BOX_STORE_SAND_DATA_EXCLUDED_FILE_NAMES = [
  SAND_UPGRADE_RESUME_FILE_NAME,
  SAND_ACK_OBLIGATIONS_FILE_NAME,
  SAND_PENDING_WAKE_FILE_NAME,
  SAND_XUSER_TURN_DEDUPE_FILE_NAME,
  SAND_DISK_PRESSURE_REMINDERS_FILE_NAME
];

// src/host/extensions/box-store-sync/box-store-sync.ts
var import_node_fs25 = require("node:fs");
var import_node_path53 = require("node:path");

// src/host/extensions/box-store-sync/box-store-manifest.ts
var import_node_fs17 = require("node:fs");
init_zod();
var AGENT_STORE_DB_BASENAMES = ["store.db", "conversation-blobs.db"];
var STORE_DB_MANIFEST_KEY_RE = /^home\/box\/sand-data\/agents\/([^/]+)\/store\.db$/;
function countStoreDbManifestEntries(manifest) {
  if (manifest == null) return 0;
  let count = 0;
  for (const [relPath, entry] of manifest) {
    if (STORE_DB_MANIFEST_KEY_RE.test(relPath) && !isSymlinkManifestValue(entry)) count += 1;
  }
  return count;
}
function getStoreDbManifestAgentIds(manifest) {
  const agentIds = /* @__PURE__ */ new Set();
  for (const [relPath, entry] of manifest ?? []) {
    const match2 = STORE_DB_MANIFEST_KEY_RE.exec(relPath);
    if (match2?.[1] != null && !isSymlinkManifestValue(entry)) agentIds.add(match2[1]);
  }
  return agentIds;
}
var AGENT_DIR_MANIFEST_KEY_RE = /^home\/box\/sand-data\/agents\/([^/]+)\//;
function countAgentDirManifestEntries(manifest) {
  if (manifest == null) return 0;
  const ids = /* @__PURE__ */ new Set();
  for (const relPath of manifest.keys()) {
    const match2 = AGENT_DIR_MANIFEST_KEY_RE.exec(relPath);
    if (match2 != null) ids.add(match2[1]);
  }
  return ids.size;
}
var manifestVersionSchema = external_exports.object({ version: external_exports.number().int() });
var BoxStoreUnsupportedManifestVersionError = class extends SandBoxStoreSyncError {
  constructor(version4) {
    super(`unsupported box store manifest version ${version4}`);
    this.version = version4;
  }
  version;
};
var BoxStoreManifestPathConflictError = class extends SandBoxStoreSyncError {
  constructor() {
    super("box store manifest contains conflicting node paths");
  }
};
function hasManifestPathConflict(entries) {
  const relPaths = new Set(Object.keys(entries));
  for (const relPath of relPaths) {
    for (let separatorIndex = relPath.indexOf("/"); separatorIndex >= 0; separatorIndex = relPath.indexOf("/", separatorIndex + 1)) {
      if (relPaths.has(relPath.slice(0, separatorIndex))) return true;
    }
  }
  return false;
}
function parseManifest(bytes, onWriteBlockedError) {
  const invalidJson = /* @__PURE__ */ Symbol();
  let value;
  try {
    value = JSON.parse(Buffer.from(bytes).toString("utf8"));
  } catch {
    value = invalidJson;
  }
  if (value === invalidJson) return null;
  const header = manifestVersionSchema.safeParse(value);
  if (header.success && header.data.version !== BOX_STORE_LEGACY_MANIFEST_VERSION && header.data.version !== BOX_STORE_MANIFEST_VERSION) {
    const error4 = new BoxStoreUnsupportedManifestVersionError(header.data.version);
    onWriteBlockedError?.(error4);
    throw error4;
  }
  const parsed = manifestSchema.safeParse(value);
  if (!parsed.success) return null;
  if (hasManifestPathConflict(parsed.data.entries)) {
    const error4 = new BoxStoreManifestPathConflictError();
    onWriteBlockedError?.(error4);
    throw error4;
  }
  return parsed.data;
}
var BoxStoreManifestRevisionState = class {
  revisionValue = 0;
  persisted;
  pendingRevisionCounts = /* @__PURE__ */ new Map();
  constructionCount = 0;
  constructor(persisted) {
    this.persisted = persisted;
  }
  get revision() {
    return this.revisionValue;
  }
  get persistedRevision() {
    return this.persisted?.revision;
  }
  get snapshotConstructionCount() {
    return this.constructionCount;
  }
  // Whether a save carrying the CURRENT revision is queued or running, i.e. why
  // capture() coalesced. A caller that needs to know its snapshot became
  // canonical settles with that write instead of resolving early.
  get hasPendingWriteForRevision() {
    return (this.pendingRevisionCounts.get(this.revisionValue) ?? 0) > 0;
  }
  markChanged() {
    this.revisionValue += 1;
  }
  capture(manifest, fullyHydrated, isRequiredWrite) {
    if (!isRequiredWrite && ((this.pendingRevisionCounts.get(this.revisionValue) ?? 0) > 0 || this.persisted?.revision === this.revisionValue && this.persisted.fullyHydrated === fullyHydrated)) {
      return null;
    }
    const entries = {};
    for (const [relPath, entry] of manifest) {
      entries[relPath] = entry;
    }
    this.constructionCount += 1;
    this.pendingRevisionCounts.set(
      this.revisionValue,
      (this.pendingRevisionCounts.get(this.revisionValue) ?? 0) + 1
    );
    return { revision: this.revisionValue, entries };
  }
  markPersisted(capture, fullyHydrated) {
    this.persisted = { revision: capture.revision, fullyHydrated };
  }
  markFailed() {
    this.persisted = void 0;
  }
  release(capture) {
    const count = this.pendingRevisionCounts.get(capture.revision);
    if (count == null || count <= 1) {
      this.pendingRevisionCounts.delete(capture.revision);
    } else {
      this.pendingRevisionCounts.set(capture.revision, count - 1);
    }
  }
};
var ManifestRetryStoppedError = class extends Error {
  constructor(conflict) {
    super(conflict.message);
    this.conflict = conflict;
    this.name = "ManifestRetryStoppedError";
  }
  conflict;
};
var BoxStoreManifestStore = class {
  deps;
  now;
  log;
  // A creation-time stamp opts a box into v2 writes. Seeing an existing v2
  // canonical manifest also makes the choice sticky so an unstamped/older
  // process can read it without downgrading away mode or symlink metadata.
  writeManifestV2;
  // Once BoxStoreSync teardown has begun, a lost canonical CAS is not retried
  // (a make-before-break successor may own the store; see
  // writeManifestWithRetry). The facade owns the flag and threads this read.
  isDisposed;
  manifest;
  manifestRevisions = /* @__PURE__ */ new WeakMap();
  manifestAncestorRefCounts = /* @__PURE__ */ new WeakMap();
  // Optional for backward compatibility. Explicit false is sticky across every
  // ordinary/partial write; only a marker-backed clean full cycle or reset may
  // promote it to true.
  fullyHydrated;
  // A pending/stale handoff marker makes an unreadable canonical hydration
  // header ambiguous. No manifest write may proceed until a later read succeeds.
  hydrationManifestReadBlocked = false;
  manifestWriteBlock;
  // Agent-db manifest entries (keyed by relPath) whose blob is durable and whose
  // entry is staged in the live map, but whose canonical publication has NOT been
  // proven. Without it a later capture that finds the same content unchanged
  // performs no write at all and would report the unpublished snapshot as
  // durable. Cleared by the write that publishes the exact entry, and whenever
  // the entry leaves the manifest or the live map is replaced by a canonical read.
  uncommittedStoreDbEntries = /* @__PURE__ */ new Map();
  // Tail of the SERIALIZED canonical-manifest write queue (see saveManifest).
  // The cycle single-flight does NOT cover the turn-end snapshotStoreDb /
  // clearStore / forgetAgent saves, so without this queue two saves could race
  // the same compare-and-set baseline and divert one to a conflict sidecar.
  // Kept always-resolved-shaped: a failed save is observed by ITS caller and
  // swallowed here, so it can never wedge later saves.
  manifestWriteQueue = Promise.resolve();
  // The in-flight first load of the live manifest map (see loadManifest): all
  // concurrent writers must hydrate the SAME map, or the last loader's
  // assignment discards the earlier writers' in-flight mutations.
  manifestLoadInFlight;
  constructor(args) {
    this.deps = args.deps;
    this.now = args.now;
    this.log = args.log;
    this.isDisposed = args.isDisposed;
    this.writeManifestV2 = args.deps.manifestV2;
  }
  // The tail of the serialized canonical-manifest write queue, for callers
  // that must settle with queued/in-flight saves WITHOUT enqueueing a write of
  // their own (dispose's drain, a store.db capture judging publication). The
  // tail never rejects (saveManifest swallows per-save failures into it).
  get writeQueue() {
    return this.manifestWriteQueue;
  }
  get isManifestV2Enabled() {
    return this.writeManifestV2;
  }
  enrollManifestV2() {
    this.writeManifestV2 = true;
  }
  objectStore(storeId) {
    return this.deps.objectStoreProvider.forStore(storeId);
  }
  configuredManifestVersion() {
    return this.writeManifestV2 ? BOX_STORE_MANIFEST_VERSION : BOX_STORE_LEGACY_MANIFEST_VERSION;
  }
  configuredEntry(entry) {
    if (this.writeManifestV2) return entry;
    if (entry.kind === "symlink") return void 0;
    return { sha: entry.sha, size: entry.size };
  }
  configuredEntries(entries) {
    const configured2 = {};
    for (const [relPath, entry] of Object.entries(entries)) {
      const value = this.configuredEntry(entry);
      if (value != null) configured2[relPath] = value;
    }
    return configured2;
  }
  parseManifest(bytes) {
    const parsed = parseManifest(bytes, (error4) => {
      if (error4 instanceof BoxStoreUnsupportedManifestVersionError || this.manifestWriteBlock == null) {
        this.manifestWriteBlock = error4;
      }
    });
    if (parsed?.version === BOX_STORE_MANIFEST_VERSION) {
      this.writeManifestV2 = true;
    }
    return parsed;
  }
  manifestRevisionState(manifest) {
    let state = this.manifestRevisions.get(manifest);
    if (state == null) {
      state = new BoxStoreManifestRevisionState();
      this.manifestRevisions.set(manifest, state);
    }
    return state;
  }
  initializeManifestRevision(manifest, persisted) {
    this.manifestRevisions.set(manifest, new BoxStoreManifestRevisionState(persisted));
  }
  ancestorRefCounts(manifest) {
    let counts = this.manifestAncestorRefCounts.get(manifest);
    if (counts != null) return counts;
    counts = /* @__PURE__ */ new Map();
    for (const relPath of manifest.keys()) {
      this.adjustAncestorRefCounts(counts, relPath, 1);
    }
    this.manifestAncestorRefCounts.set(manifest, counts);
    return counts;
  }
  adjustAncestorRefCounts(counts, relPath, delta) {
    for (let separatorIndex = relPath.indexOf("/"); separatorIndex >= 0; separatorIndex = relPath.indexOf("/", separatorIndex + 1)) {
      const ancestor = relPath.slice(0, separatorIndex);
      const next = (counts.get(ancestor) ?? 0) + delta;
      if (next === 0) {
        counts.delete(ancestor);
      } else {
        counts.set(ancestor, next);
      }
    }
  }
  deleteManifestEntryWithIndex(manifest, relPath, counts) {
    if (!manifest.delete(relPath)) return false;
    if (counts != null) this.adjustAncestorRefCounts(counts, relPath, -1);
    this.uncommittedStoreDbEntries.delete(relPath);
    this.manifestRevisionState(manifest).markChanged();
    return true;
  }
  // Returns whether the map actually advanced, so an agent-db bundle can record
  // exactly the entries whose canonical publication is still outstanding.
  setManifestEntry(manifest, relPath, entry) {
    const configured2 = this.configuredEntry(entry);
    if (configured2 == null) {
      return this.deleteManifestEntryWithIndex(
        manifest,
        relPath,
        this.manifestAncestorRefCounts.get(manifest)
      );
    }
    const counts = this.ancestorRefCounts(manifest);
    let removedConflict = false;
    for (let separatorIndex = relPath.indexOf("/"); separatorIndex >= 0; separatorIndex = relPath.indexOf("/", separatorIndex + 1)) {
      removedConflict = this.deleteManifestEntryWithIndex(manifest, relPath.slice(0, separatorIndex), counts) || removedConflict;
    }
    if ((counts.get(relPath) ?? 0) > 0) {
      const descendantPrefix = `${relPath}/`;
      for (const existingPath of manifest.keys()) {
        if (!existingPath.startsWith(descendantPrefix)) continue;
        removedConflict = this.deleteManifestEntryWithIndex(manifest, existingPath, counts) || removedConflict;
      }
    }
    const current = manifest.get(relPath);
    if (boxStoreManifestEntriesEqual(current, configured2)) return removedConflict;
    manifest.set(relPath, configured2);
    if (current == null) this.adjustAncestorRefCounts(counts, relPath, 1);
    this.manifestRevisionState(manifest).markChanged();
    return true;
  }
  deleteManifestEntry(manifest, relPath) {
    return this.deleteManifestEntryWithIndex(
      manifest,
      relPath,
      this.manifestAncestorRefCounts.get(manifest)
    );
  }
  elapsedDurationMs(startedAt) {
    return Math.max(0, this.now() - startedAt);
  }
  // A successful canonical write publishes EXACTLY the entries it captured, so
  // any outstanding agent-db entry it carried byte-identically is now durable.
  // An entry a newer capture has since advanced stays outstanding: publishing
  // the older digest proves nothing about the newer one.
  markStoreDbEntriesCommitted(entries) {
    for (const [relPath, pending] of this.uncommittedStoreDbEntries) {
      const committed = entries[relPath];
      if (boxStoreManifestEntriesEqual(committed, pending)) {
        this.uncommittedStoreDbEntries.delete(relPath);
      }
    }
  }
  // Whether the map a capture staged into is STILL the live one. A reset
  // (clearStore), a strict canonical re-read, or a restore REPLACES
  // `this.manifest`, and every later save serializes the NEW map — so entries
  // staged into the old one are durable orphans that no write will ever
  // publish, and the outstanding-entry ledger those captures were tracked in
  // was dropped with it. Identity is the exact test: both replacement paths
  // install a freshly constructed Map, so a matching reference means no reset
  // has intervened since the capture loaded it.
  isLiveManifest(manifest) {
    return manifest != null && this.manifest === manifest;
  }
  // Whether every agent-db entry a sweep vouched for is now canonical. Scoped to
  // the sweep's OWN paths, never the whole outstanding set: a turn-end capture
  // that staged a DIFFERENT agent after this cycle's save says nothing about
  // whether this sweep published.
  isStoreDbSweepCommitted(manifest, capturedThisSweep) {
    if (!this.isLiveManifest(manifest)) return false;
    for (const relPath of capturedThisSweep) {
      if (this.uncommittedStoreDbEntries.has(relPath)) return false;
    }
    return true;
  }
  // SINGLE-FLIGHTED: concurrent writers (the cycle, a debounced turn-end
  // store.db capture, forgetAgent) all load on first use, and each building its
  // OWN map meant the last `this.manifest` assignment silently DISCARDED the
  // earlier writers' in-flight mutations — entries captured into a discarded
  // map never reached the persisted manifest until a later cycle re-walked
  // them. Coalescing the load means every in-process writer mutates the ONE
  // live map, which is also what lets the serialized saveManifest below write
  // every writer's content.
  loadManifest(storeId) {
    if (this.manifestWriteBlock != null) return Promise.reject(this.manifestWriteBlock);
    if (this.manifest != null) return Promise.resolve(this.manifest);
    this.manifestLoadInFlight ??= (async () => {
      try {
        const map4 = /* @__PURE__ */ new Map();
        let persisted;
        const hydrationHandoffPending = this.deps.hydrationHandoffMarkerPath != null && (0, import_node_fs17.existsSync)(this.deps.hydrationHandoffMarkerPath);
        try {
          const bytes = await this.objectStore(storeId).get(BOX_STORE_MANIFEST_REL_PATH);
          if (bytes == null && hydrationHandoffPending) {
            throw new SandBoxStoreSyncError(
              "manifest missing while legacy hydration handoff is pending"
            );
          }
          if (bytes != null) {
            const decoded = this.parseManifest(bytes);
            if (decoded == null && hydrationHandoffPending) {
              throw new SandBoxStoreSyncError(
                "manifest unreadable while legacy hydration handoff is pending"
              );
            }
            if (decoded != null) {
              if (hydrationHandoffPending && decoded.fullyHydrated == null && this.deps.hydrationHandoffMarkerPath != null) {
                await removeHydrationHandoffMarker(this.deps.hydrationHandoffMarkerPath);
              }
              this.hydrationManifestReadBlocked = false;
              this.fullyHydrated = decoded.fullyHydrated;
              let isCanonicalSnapshot = true;
              const entries = Object.fromEntries(
                Object.entries(decoded.entries).filter(([relPath]) => {
                  if (!isHydrationHandoffManifestPath(relPath)) return true;
                  isCanonicalSnapshot = false;
                  return false;
                })
              );
              for (const [relPath, entry] of Object.entries(entries)) {
                map4.set(relPath, entry);
              }
              if (isCanonicalSnapshot && decoded.version === this.configuredManifestVersion()) {
                persisted = {
                  revision: 0,
                  fullyHydrated: decoded.fullyHydrated
                };
              }
            }
          }
        } catch (error4) {
          if (error4 instanceof BoxStoreUnsupportedManifestVersionError || error4 instanceof BoxStoreManifestPathConflictError) {
            throw error4;
          }
          if (hydrationHandoffPending) {
            this.hydrationManifestReadBlocked = true;
            throw error4;
          }
          this.log(`manifest load failed, starting empty: ${errorMessage(error4)}`);
        }
        this.initializeManifestRevision(map4, persisted);
        this.manifest ??= map4;
        return this.manifest;
      } finally {
        this.manifestLoadInFlight = void 0;
      }
    })();
    return this.manifestLoadInFlight;
  }
  // Persist the writer's in-memory manifest as the canonical `manifest.json`.
  //
  // SERIALIZED per instance (manifestWriteQueue): the cycle's end-of-run save,
  // the debounced per-agent turn-end saves (snapshotStoreDb — NOT under the
  // cycle single-flight), clearStore and forgetAgent can all fire concurrently.
  // The canonical write is a compare-and-set against the session's last-seen
  // etag, so two OVERLAPPING saves from this process would both presign off the
  // same baseline and the second PUT to land would 412 — diverting its bytes to
  // a `manifest.<ts>.<id>.conflict.json` sidecar and failing the caller. That
  // failed a pre-swap flush whose data was FULLY durable (every blob is
  // uploaded before the manifest), which the backend recreate gate then read as
  // "store-not-durable" and refused the Update — the false-negative incident.
  // Queueing the writes means the second save CASes against the first save's
  // fresh etag and wins cleanly: no spurious sidecar, no failed cycle. Content
  // is never lost by waiting: every writer mutates the SHARED live map before
  // enqueueing its own save, and the queue is FIFO, so the last queued save's
  // snapshot includes every earlier writer's entries.
  //
  // Callers still observe only their OWN save's outcome; one save's failure
  // never poisons the queue for later saves.
  saveManifest(storeId, options2 = {}) {
    if (this.manifestWriteBlock != null) return Promise.reject(this.manifestWriteBlock);
    if (this.hydrationManifestReadBlocked) {
      return Promise.reject(
        new Error("manifest write blocked until hydration metadata can be read")
      );
    }
    const manifest = this.manifest ??= /* @__PURE__ */ new Map();
    const revisionState = this.manifestRevisionState(manifest);
    const isRequiredWrite = options2.acceptMatchingCanonicalOnConflict === true || options2.isForced === true || options2.hydrationUpdate != null;
    const captureTrace = options2.captureTrace;
    const queuedAt = captureTrace == null ? void 0 : this.now();
    const capture = revisionState.capture(manifest, this.fullyHydrated, isRequiredWrite);
    if (capture == null) {
      if (!revisionState.hasPendingWriteForRevision) return Promise.resolve();
      const settled = this.manifestWriteQueue;
      if (captureTrace == null || queuedAt == null) return settled;
      return settled.then(() => {
        captureTrace.queueDurationMs += this.elapsedDurationMs(queuedAt);
      });
    }
    const run = async () => {
      if (captureTrace != null && queuedAt != null) {
        captureTrace.queueDurationMs += this.elapsedDurationMs(queuedAt);
      }
      const commitStartedAt = this.now();
      try {
        if (this.manifestWriteBlock != null) throw this.manifestWriteBlock;
        let fullyHydrated = this.fullyHydrated;
        if (options2.hydrationUpdate === "mark-incomplete") {
          fullyHydrated = false;
        } else if (options2.hydrationUpdate === "promote-complete" || options2.hydrationUpdate === "reset-complete") {
          fullyHydrated = true;
        }
        const entries = this.configuredEntries(capture.entries);
        await this.writeManifestWithRetry(storeId, entries, fullyHydrated, options2);
        revisionState.markPersisted(capture, fullyHydrated);
        this.fullyHydrated = fullyHydrated;
        this.markStoreDbEntriesCommitted(entries);
      } catch (error4) {
        revisionState.markFailed();
        throw error4;
      } finally {
        if (captureTrace != null) {
          captureTrace.manifestCommitDurationMs += this.elapsedDurationMs(commitStartedAt);
        }
        revisionState.release(capture);
      }
    };
    const save = this.manifestWriteQueue.then(run, run);
    this.manifestWriteQueue = save.then(
      () => {
      },
      () => {
      }
    );
    return save;
  }
  // One serialized manifest save: CAS-PUT the caller's entry snapshot,
  // retrying a BOUNDED number of times when the canonical write loses a
  // concurrent-write race to a CROSS-PROCESS writer (in-process writers are
  // serialized above). Recovery is safe by construction: the losing attempt's
  // bytes are already preserved at the conflict sidecar, every blob the
  // manifest references was uploaded BEFORE this save (manifest-written-last
  // invariant), and the transport dropped the stale etag baseline + listing
  // cache on the 412 — so the retry re-resolves the winner's CURRENT etag and
  // rewrites a clean canonical manifest from this writer's complete view
  // (hydrated from the canonical manifest at load + this session's captures).
  // The retry deliberately re-asserts THIS writer's view rather than merging
  // the displaced winner's (there is no per-entry freshness to merge on, and a
  // union would resurrect prune/forget/clear deletions); that is the
  // long-standing pre-CAS last-writer-wins semantic with strictly more safety
  // — the displaced content stays durable at the sidecar and every round is
  // logged. Retries exhausted ⇒ rethrow, so a store under genuine live
  // contention still fails LOUDLY and the recreate gate fails closed rather
  // than trusting an unconfirmed write.
  async writeManifestWithRetry(storeId, entries, fullyHydrated, options2 = {}) {
    let attempts = 0;
    let lastConflict;
    try {
      await this.deps.manifestRetry.runWithRetry(async (attempt) => {
        if (attempt > 1 && this.isDisposed() && lastConflict != null) {
          throw new ManifestRetryStoppedError(lastConflict);
        }
        attempts = attempt;
        const manifest = {
          version: this.configuredManifestVersion(),
          updatedAtMs: this.now(),
          writerWindowId: this.deps.windowId,
          fullyHydrated,
          entries
        };
        try {
          await this.writeManifestAttempt(storeId, manifest);
        } catch (error4) {
          if (error4 instanceof ManifestRetryStoppedError) {
            lastConflict = error4.conflict;
          } else if (error4 instanceof BoxStoreCanonicalWriteConflictError) {
            lastConflict = error4;
          }
          throw error4;
        }
      });
      return;
    } catch (error4) {
      const conflict = error4 instanceof ManifestRetryStoppedError ? error4.conflict : error4;
      if (!(conflict instanceof BoxStoreCanonicalWriteConflictError)) {
        throw error4;
      }
      if (await this.handleExhaustedManifestConflict(
        storeId,
        entries,
        fullyHydrated,
        conflict,
        attempts,
        options2
      )) {
        return;
      }
      throw conflict;
    }
  }
  async writeManifestAttempt(storeId, manifest) {
    try {
      await this.objectStore(storeId).put(
        BOX_STORE_MANIFEST_REL_PATH,
        new Uint8Array(Buffer.from(JSON.stringify(manifest), "utf8"))
      );
    } catch (error4) {
      if (error4 instanceof BoxStoreCanonicalWriteConflictError && this.isDisposed()) {
        throw new ManifestRetryStoppedError(error4);
      }
      if (error4 instanceof BoxStoreCanonicalWriteConflictError) {
        const canonical = await this.objectStore(storeId).get(BOX_STORE_MANIFEST_REL_PATH);
        if (canonical != null) this.parseManifest(canonical);
        this.log(
          `manifest save lost a concurrent-write race; retry policy will use the winner's baseline${error4.conflictRelPath == null ? "" : ` (lost attempt preserved at ${error4.conflictRelPath})`}`
        );
      }
      throw error4;
    }
  }
  // The final-loss handler: read the canonical manifest back, decide whether
  // the save can be ACCEPTED because the canonical already IS the attempted
  // content, and emit the repeated-winner diagnostics either way. Returns
  // whether the save was accepted (the caller returns success) — otherwise the
  // caller rethrows and the save stays failed (fail-closed preserved).
  //
  // ACCEPTANCE (`acceptMatchingCanonicalOnConflict` — set ONLY by the
  // pre-recreate handoff flush): a repeated winner can hold a canonical
  // manifest that ALREADY references what this save attempted (a twin writer
  // of the same box converges on the same content-addressed shas). The store
  // is then durable FOR THIS HANDOFF even though our own write keeps landing
  // in a conflict sidecar, so failing the flush — and having the recreate gate
  // refuse a fully-durable store — would be the same false negative this
  // file's write queue fixed for the in-process race. Accept ONLY on proof
  // that the durable state equals the intended state:
  //   1. EVERY attempted entry present in the canonical with exact identity
  //      (key presence is not enough — stale content or metadata is older), AND
  //   2. NO extra canonical entries (equality, not coverage): an extra may be
  //      exactly the deletion this save was applying (pruneMissingAgentStoreDbs,
  //      forgetAgent), and accepting a superset would resurrect a deleted
  //      agent on the next hydration, AND
  //   3. the LIVE map still serializes to this attempt (a concurrent turn-end
  //      capture that landed mid-retry enqueued a LATER save that may also
  //      lose — reporting THIS save ok would let the flush read durable while
  //      the freshest capture is unpersisted), AND
  //   4. a NON-EMPTY attempted set (a clearStore save must never be vacuously
  //      "matched" — clear never passes the option anyway).
  // Anything less — including an unreadable/garbled canonical — rejects, the
  // save fails, and the gate stays closed.
  //
  // Deliberately NOT adopted into `this.manifest`: writers concurrently hold
  // and mutate the ONE live map (see loadManifest — never replace a map
  // writers may already be mutating), and equality means the live view already
  // IS the canonical content.
  async handleExhaustedManifestConflict(storeId, entries, fullyHydrated, conflict, attempts, options2) {
    const canonical = await this.readCanonicalManifestForDiagnostics(storeId);
    const attempted = Object.entries(entries);
    const covered = canonical != null && attempted.length > 0 && attempted.every(([relPath, entry]) => {
      const held = canonical.entries[relPath];
      return boxStoreManifestEntriesEqual(held, entry);
    });
    const canonicalMatchesAttempt = covered && canonical != null && Object.keys(canonical.entries).length === attempted.length && canonical.fullyHydrated === fullyHydrated;
    const live = this.manifest ?? /* @__PURE__ */ new Map();
    const liveViewChanged = live.size !== attempted.length || attempted.some(([relPath, entry]) => {
      const current = live.get(relPath);
      return !boxStoreManifestEntriesEqual(current, entry);
    });
    const accepted = options2.acceptMatchingCanonicalOnConflict === true && canonicalMatchesAttempt && !liveViewChanged;
    this.reportManifestWriteConflict({
      storeId,
      attempts,
      accepted,
      covered,
      canonicalMatchesAttempt,
      liveViewChanged,
      attemptedEntries: attempted.length,
      lastBaseEtag: conflict.baseEtag,
      lastBaselineSource: conflict.baselineSource,
      lastConflictRelPath: conflict.conflictRelPath,
      canonicalReadable: canonical != null,
      canonicalEntryCount: canonical == null ? null : Object.keys(canonical.entries).length,
      canonicalUpdatedAtMs: canonical?.updatedAtMs ?? null,
      canonicalWriterWindowId: canonical?.writerWindowId ?? null,
      ourWindowId: this.deps.windowId ?? null
    });
    if (accepted) {
      this.log(
        `manifest save lost a concurrent-write race; canonical manifest already covers the attempted entries (winner ${canonical?.writerWindowId ?? "unknown"}${conflict.conflictRelPath == null ? "" : `; lost attempt preserved at ${conflict.conflictRelPath}`})`
      );
    }
    return accepted;
  }
  // Read + parse the canonical manifest for the final-loss diagnostics /
  // covered acceptance. Never throws and never touches the live map or the
  // writer caches: an unreadable or garbled canonical reads as null, which
  // both fails coverage (fail-closed) and reports canonicalReadable:false.
  async readCanonicalManifestForDiagnostics(storeId) {
    try {
      const bytes = await this.objectStore(storeId).get(BOX_STORE_MANIFEST_REL_PATH);
      if (bytes == null) return null;
      const parsed = parseManifest(bytes);
      if (parsed == null) return null;
      return {
        entries: parsed.entries,
        updatedAtMs: parsed.updatedAtMs,
        writerWindowId: parsed.writerWindowId ?? null,
        fullyHydrated: parsed.fullyHydrated
      };
    } catch (error4) {
      this.log(`canonical manifest readback failed after a lost write: ${errorMessage(error4)}`);
      return null;
    }
  }
  async readCanonicalManifestSnapshot() {
    const storeId = await this.deps.resolveStoreId();
    const store = this.objectStore(storeId);
    const bytes = await store.get(BOX_STORE_MANIFEST_REL_PATH);
    if (bytes == null) return null;
    return this.parseManifest(bytes);
  }
  // Best-effort delivery of the repeated-winner diagnostics, mirroring
  // reportStoreDbCapture: observability must never destabilize a save.
  reportManifestWriteConflict(info) {
    try {
      this.deps.onManifestWriteConflict?.(info);
    } catch {
    }
  }
  async prepareCanonicalManifestReset(storeId) {
    const bytes = await this.objectStore(storeId).get(BOX_STORE_MANIFEST_REL_PATH);
    if (bytes == null) return;
    try {
      this.parseManifest(bytes);
    } catch (error4) {
      if (!(error4 instanceof BoxStoreManifestPathConflictError)) throw error4;
      if (this.manifestWriteBlock instanceof BoxStoreUnsupportedManifestVersionError) {
        throw this.manifestWriteBlock;
      }
    }
    if (this.manifestWriteBlock instanceof BoxStoreManifestPathConflictError) {
      this.manifestWriteBlock = void 0;
    }
  }
  // A STRICT manifest read for the boot-time copy-in. Returns the live manifest
  // from the store, or an EMPTY map ONLY when the manifest object genuinely does
  // not exist yet (a never-seeded store / first-ever boot). Unlike loadManifest,
  // it THROWS on a read/parse error (network, auth, corrupt) instead of silently
  // treating it as empty — so copy-in can tell "store empty" (safe to leave local
  // untouched and boot fresh) apart from "couldn't read the store" (must
  // fail-closed, because booting a fresh/empty box would let snapshot-out later
  // prune the durable store down to the empty rootfs and lose data).
  async readManifestStrict() {
    return (await this.readManifestStrictDetailed()).manifest;
  }
  // The presence-aware strict read behind readManifestStrict, for the
  // V2-migration copy-in. It distinguishes a manifest OBJECT that does not
  // exist (a never-seeded store — the ONLY shape the V2→legacy dual-read
  // fallback may fire on) from a PRESENT manifest with zero entries (a
  // deliberately cleared store — reset writes an EMPTY manifest, it never
  // deletes the object — which must boot FRESH; falling back there would
  // resurrect pre-reset legacy data). Same throw-on-error contract as
  // readManifestStrict.
  async readManifestStrictDetailed() {
    if (this.manifestWriteBlock != null) throw this.manifestWriteBlock;
    const storeId = await this.deps.resolveStoreId();
    const bytes = await this.objectStore(storeId).get(BOX_STORE_MANIFEST_REL_PATH);
    const map4 = /* @__PURE__ */ new Map();
    if (bytes == null) {
      this.initializeManifestRevision(map4, void 0);
      this.manifest = map4;
      this.uncommittedStoreDbEntries.clear();
      this.fullyHydrated = void 0;
      this.hydrationManifestReadBlocked = false;
      return { present: false, manifest: map4 };
    }
    const decoded = this.parseManifest(bytes);
    if (decoded == null) {
      throw new SandBoxStoreSyncError("box store manifest is present but unparseable");
    }
    for (const [relPath, entry] of Object.entries(decoded.entries)) {
      map4.set(relPath, entry);
    }
    this.initializeManifestRevision(
      map4,
      decoded.version === this.configuredManifestVersion() ? {
        revision: 0,
        fullyHydrated: decoded.fullyHydrated
      } : void 0
    );
    this.manifest = map4;
    this.uncommittedStoreDbEntries.clear();
    this.fullyHydrated = decoded.fullyHydrated;
    this.hydrationManifestReadBlocked = false;
    return {
      present: true,
      manifest: map4,
      fullyHydrated: decoded.fullyHydrated
    };
  }
  // Called by boot-time copy-in while it owns the shared box-store writer lock.
  // This writes only the primary manifest's metadata and existing entries; it
  // never imports legacy entries into V2.
  async markLegacyHydrationIncomplete() {
    const storeId = await this.deps.resolveStoreId();
    if (this.deps.hydrationHandoffMarkerPath != null) {
      await removeHydrationHandoffMarker(this.deps.hydrationHandoffMarkerPath);
    }
    this.hydrationManifestReadBlocked = false;
    await this.loadManifest(storeId);
    await this.saveManifest(storeId, { hydrationUpdate: "mark-incomplete" });
  }
  // Durable-local handoff to the long-lived host. The marker is intentionally
  // outside the remote manifest and is consumed only by a clean full cycle.
  async markLegacyHydrationCompleteForHandoff() {
    const markerPath = this.deps.hydrationHandoffMarkerPath;
    invariant(markerPath != null, "hydration handoff marker path is not configured");
    await writeHydrationHandoffMarker(markerPath);
  }
};

// src/host/extensions/box-store-sync/box-store-pack.ts
var import_node_crypto14 = require("node:crypto");
var import_node_fs18 = require("node:fs");
var import_promises31 = require("node:fs/promises");
var import_node_zlib2 = require("node:zlib");
init_zod();
var BOX_STORE_PACKS_PREFIX = "packs";
var BOX_STORE_PACK_INDEX_KEY = "packs/index.json";
var BOX_STORE_PACK_RETIRED_KEY = "packs/retired.json";
var PACK_INDEX_VERSION = 1;
var PACK_RETIRED_VERSION = 1;
var PACK_MEMBER_MAX_BYTES = 8 * 1024 * 1024;
var PACK_MAX_MEMBER_SIZE_SUM = 256 * 1024 * 1024;
var PACK_MEMBER_CLEN_BOUND = (size) => size + 4096 + Math.ceil(size / 512);
var PACK_OBJECT_MAX_BYTES = 320 * 1024 * 1024;
var PACK_INDEX_MAX_BYTES = 64 * 1024 * 1024;
var packMemberSchema = external_exports.object({
  sha: external_exports.string().min(1),
  // Uncompressed member length == the manifest entry size for this sha.
  size: external_exports.number().int().nonnegative().max(PACK_MEMBER_MAX_BYTES),
  // Compressed byte range of the member within the pack object.
  offset: external_exports.number().int().nonnegative(),
  clen: external_exports.number().int().nonnegative(),
  // Grouping order only (§5); never identity.
  vmtime: external_exports.number().int().nonnegative()
}).refine((member) => member.clen <= PACK_MEMBER_CLEN_BOUND(member.size), {
  message: "member clen exceeds the gzip expansion bound for its size"
});
var packEntrySchema = external_exports.object({
  id: external_exports.string().min(1),
  // Total pack object size (the restore's download cap).
  bytes: external_exports.number().int().nonnegative().max(PACK_OBJECT_MAX_BYTES),
  members: external_exports.array(packMemberSchema)
}).superRefine((pack, ctx) => {
  let sizeSum = 0;
  for (const member of pack.members) {
    if (member.offset + member.clen > pack.bytes) {
      ctx.addIssue({
        code: external_exports.ZodIssueCode.custom,
        message: "member range exceeds the pack object size"
      });
      return;
    }
    sizeSum += member.size;
  }
  if (sizeSum > PACK_MAX_MEMBER_SIZE_SUM) {
    ctx.addIssue({
      code: external_exports.ZodIssueCode.custom,
      message: "member size sum exceeds the pack cap"
    });
  }
});
var packIndexSchema = external_exports.object({
  version: external_exports.number().int(),
  maxVmtime: external_exports.number().int().nonnegative(),
  packs: external_exports.array(packEntrySchema)
});
var packRetiredSchema = external_exports.object({
  version: external_exports.number().int(),
  retired: external_exports.array(external_exports.string().min(1))
});
function parsePackIndex(raw) {
  let parsed;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return null;
  }
  const result = packIndexSchema.safeParse(parsed);
  if (!result.success || result.data.version !== PACK_INDEX_VERSION) {
    return null;
  }
  return result.data;
}
function serializePackIndex(index) {
  return JSON.stringify(index);
}
function parsePackRetired(raw) {
  let parsed;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return null;
  }
  const result = packRetiredSchema.safeParse(parsed);
  if (!result.success || result.data.version !== PACK_RETIRED_VERSION) {
    return null;
  }
  return result.data.retired;
}
function serializePackRetired(retired) {
  return JSON.stringify({ version: PACK_RETIRED_VERSION, retired });
}
async function buildPackFile(destPath, sources, shouldAbort) {
  const members = [];
  let offset = 0;
  let skipped = 0;
  const out = (0, import_node_fs18.createWriteStream)(destPath);
  let outError;
  out.on("error", (error4) => {
    outError ??= error4;
  });
  const write = (buf) => new Promise((resolve30, reject2) => {
    out.write(buf, (error4) => error4 == null ? resolve30() : reject2(error4));
  });
  try {
    for (const source of sources) {
      if (shouldAbort?.() === true) {
        out.destroy();
        return null;
      }
      let bytes;
      try {
        bytes = await (0, import_promises31.readFile)(source.absPath);
      } catch {
        skipped += 1;
        continue;
      }
      if (bytes.byteLength !== source.size || (0, import_node_crypto14.createHash)("sha256").update(bytes).digest("hex") !== source.sha) {
        skipped += 1;
        continue;
      }
      const compressed = (0, import_node_zlib2.gzipSync)(bytes);
      await write(compressed);
      members.push({
        sha: source.sha,
        size: source.size,
        offset,
        clen: compressed.byteLength,
        vmtime: source.vmtime
      });
      offset += compressed.byteLength;
    }
    await new Promise((resolve30) => {
      out.end(() => resolve30());
    });
    if (outError != null) throw outError;
  } catch (error4) {
    out.destroy();
    throw error4;
  }
  const fileBytes = (await (0, import_promises31.stat)(destPath)).size;
  return { members, fileBytes, skipped };
}
async function extractPackMembers(args) {
  const handle = await (0, import_promises31.open)(args.packPath, "r");
  const concurrency = Math.max(1, args.concurrency ?? 1);
  let extracted = 0;
  let mismatched = 0;
  let next = 0;
  const extractOne = async (member) => {
    const release = args.admitBytes ? await args.admitBytes(member.clen + member.size) : void 0;
    try {
      const compressed = Buffer.alloc(member.clen);
      const { bytesRead } = await handle.read(compressed, 0, member.clen, member.offset);
      let bytes;
      try {
        if (bytesRead !== member.clen) throw new SandBoxStoreSyncError("short read");
        bytes = (0, import_node_zlib2.gunzipSync)(compressed, {
          maxOutputLength: Math.max(member.size, 1)
        });
      } catch {
        mismatched += 1;
        return;
      }
      if (bytes.byteLength !== member.size || (0, import_node_crypto14.createHash)("sha256").update(bytes).digest("hex") !== member.sha) {
        mismatched += 1;
        return;
      }
      await args.onBlob(member, new Uint8Array(bytes.buffer, bytes.byteOffset, bytes.byteLength));
      extracted += 1;
    } finally {
      release?.();
    }
  };
  try {
    const workers = [];
    for (let w2 = 0; w2 < Math.min(concurrency, args.members.length); w2++) {
      workers.push(
        (async () => {
          for (; ; ) {
            const index = next++;
            if (index >= args.members.length) return;
            const member = args.members[index];
            if (!args.wants(member)) continue;
            await extractOne(member);
          }
        })()
      );
    }
    const settled = await Promise.allSettled(workers);
    const failure2 = settled.find(
      (result) => result.status === "rejected"
    );
    if (failure2 != null) throw failure2.reason;
  } finally {
    await handle.close();
  }
  return { extracted, mismatched };
}
function compareBySha(a, b2) {
  if (a.sha < b2.sha) return -1;
  if (a.sha > b2.sha) return 1;
  return 0;
}
function planPackMaintenance(input) {
  const index = input.index;
  const keptPacks = [];
  const retiredPackIds = [];
  const survivors = [];
  const packedShas = /* @__PURE__ */ new Set();
  for (const pack of index?.packs ?? []) {
    const isLive = (member) => input.live.get(member.sha) === member.size;
    if (pack.members.length > 0 && pack.members.every(isLive)) {
      keptPacks.push(pack);
      for (const member of pack.members) packedShas.add(member.sha);
    } else {
      retiredPackIds.push(pack.id);
      for (const member of pack.members) {
        if (isLive(member)) survivors.push({ sha: member.sha, size: member.size });
      }
    }
  }
  let untouchedMax = 0;
  for (const pack of keptPacks) {
    for (const member of pack.members) {
      untouchedMax = Math.max(untouchedMax, member.vmtime);
    }
  }
  const survivorShas = new Set(survivors.map((s3) => s3.sha));
  const newbies = [];
  for (const [sha, size] of input.eligible) {
    if (packedShas.has(sha) || survivorShas.has(sha)) continue;
    newbies.push({ sha, size });
  }
  newbies.sort(compareBySha);
  survivors.sort(compareBySha);
  const candidates = [
    ...survivors.map((s3) => ({ ...s3, survivor: true })),
    ...newbies.map((n) => ({ ...n, survivor: false }))
  ];
  const groups = [];
  let current = [];
  let currentBytes = 0;
  for (const member of candidates) {
    if (current.length > 0 && currentBytes + member.size > input.maxPackMemberSizeSum) {
      groups.push(current);
      current = [];
      currentBytes = 0;
    }
    current.push(member);
    currentBytes += member.size;
  }
  if (current.length > 0) groups.push(current);
  let deferredMembers = 0;
  const lastGroup = groups[groups.length - 1];
  if (lastGroup != null) {
    const lastBytes = lastGroup.reduce((sum, m2) => sum + m2.size, 0);
    if (lastGroup.length < input.minPackMembers && lastBytes < input.minPackBytes) {
      deferredMembers = lastGroup.length;
      groups.pop();
    }
  }
  let nextVmtime = Math.max(index?.maxVmtime ?? 0, untouchedMax);
  const newPacks = groups.map(
    (group) => group.map((member) => {
      if (member.survivor) {
        return { sha: member.sha, size: member.size, vmtime: untouchedMax };
      }
      nextVmtime += 1;
      return { sha: member.sha, size: member.size, vmtime: nextVmtime };
    })
  );
  return {
    keptPacks,
    retiredPackIds,
    newPacks,
    deferredMembers,
    newMaxVmtime: Math.max(nextVmtime, untouchedMax, index?.maxVmtime ?? 0)
  };
}
function isBoxStorePackBuildEnabled(env = process.env) {
  const raw = env.SAND_BOX_STORE_PACKS?.trim().toLowerCase();
  return !(raw === "0" || raw === "false" || raw === "no");
}

// src/host/extensions/box-store-sync/box-store-transfer.ts
var import_node_crypto17 = require("node:crypto");
var import_node_fs21 = require("node:fs");
var import_promises35 = require("node:fs/promises");
var import_node_path49 = require("node:path");

// src/host/box/box-transfer.ts
var import_node_path45 = require("node:path");
var SAND_BOX_UPLOADS_DIR = "/workspace/uploads";
var SAND_BOX_WORKSPACE_ROOT = "/workspace";
var BOX_PATH_ROOTS = ["/workspace", "/home", "/root"];
function isBoxRootPath(path29) {
  return BOX_PATH_ROOTS.some((root) => path29 === root || path29.startsWith(`${root}/`));
}
function resolveBoxWorkspacePath(boxPath) {
  return import_node_path45.posix.isAbsolute(boxPath) ? import_node_path45.posix.normalize(boxPath) : import_node_path45.posix.join(SAND_BOX_WORKSPACE_ROOT, boxPath);
}
var BoxTransferError = class extends Error {
  constructor(message, options2) {
    super(message, options2);
    this.name = "BoxTransferError";
  }
};
var BoxFileUnreadableError = class extends Error {
};
var DEFAULT_BOX_TRANSFER_MAX_BYTES = 256 * 1024 * 1024;
function isSourceMissingError(error4) {
  if (error4 instanceof BoxFileUnreadableError) return true;
  if (findSystemErrno(error4) === "ENOENT") return true;
  const message = error4 instanceof Error ? error4.message.toLowerCase() : "";
  return message.includes("no such file or directory") || message.includes("enoent");
}
async function transferFileBetweenBoxes(ctx, args) {
  const { source, dest } = args;
  const maxBytes = args.maxBytes ?? DEFAULT_BOX_TRANSFER_MAX_BYTES;
  let data;
  try {
    data = await source.box.downloadFile(ctx, source.agentId, source.path);
  } catch (error4) {
    if (isSourceMissingError(error4)) {
      throw new BoxTransferError(`source file not found on ${source.label}: ${source.path}`, {
        cause: error4
      });
    }
    throw new BoxTransferError(
      `failed to read ${source.path} from ${source.label}: ${errorMessage(error4)}`,
      { cause: error4 }
    );
  }
  if (data.byteLength > maxBytes) {
    throw new BoxTransferError(
      `file is too large to transfer: ${source.path} on ${source.label} is ${data.byteLength} bytes, over the ${maxBytes}-byte limit`
    );
  }
  try {
    await dest.box.uploadFile(ctx, dest.agentId, dest.path, data);
  } catch (error4) {
    throw new BoxTransferError(
      `failed to write ${dest.path} on ${dest.label}: ${errorMessage(error4)}`,
      { cause: error4 }
    );
  }
  return data.byteLength;
}
var DEFAULT_BOX_TRANSFER_CONCURRENCY = 4;
async function forEachBounded(items, limit, fn) {
  const bound = Math.max(1, limit);
  let cursor = 0;
  let isAborted2 = false;
  async function worker() {
    while (cursor < items.length && !isAborted2) {
      const item = items[cursor++];
      try {
        await fn(item);
      } catch (error4) {
        isAborted2 = true;
        throw error4;
      }
    }
  }
  await Promise.all(Array.from({ length: Math.min(bound, items.length) }, worker));
}
async function forEachWavePipelined(items, opts) {
  const waveSize = Math.max(1, opts.waveSize);
  const concurrency = Math.max(1, opts.concurrency);
  const queue = [];
  let nextWaveStart = 0;
  let prepareInFlight;
  let failure2;
  let failed = false;
  let wakeWaiters = [];
  const wakeAll = () => {
    const waiters = wakeWaiters;
    wakeWaiters = [];
    for (const wake of waiters) wake();
  };
  const beginPrepareIfNeeded = () => {
    if (failed || prepareInFlight != null) return;
    if (nextWaveStart >= items.length) return;
    if (queue.length >= waveSize) return;
    const wave = items.slice(nextWaveStart, nextWaveStart + waveSize);
    nextWaveStart += waveSize;
    prepareInFlight = opts.prepareWave(wave).then((work) => {
      queue.push(...work);
    }).catch((error4) => {
      failed = true;
      failure2 ??= error4;
    }).finally(() => {
      prepareInFlight = void 0;
      beginPrepareIfNeeded();
      wakeAll();
    });
  };
  const worker = async () => {
    for (; ; ) {
      if (failed) return;
      if (queue.length > 0) {
        const work = queue.shift();
        beginPrepareIfNeeded();
        try {
          await opts.process(work);
        } catch (error4) {
          failed = true;
          failure2 ??= error4;
          wakeAll();
          return;
        }
        continue;
      }
      if (prepareInFlight == null && nextWaveStart >= items.length) return;
      beginPrepareIfNeeded();
      if (queue.length > 0) continue;
      if (prepareInFlight == null && nextWaveStart >= items.length) return;
      await new Promise((resolve30) => wakeWaiters.push(resolve30));
    }
  };
  beginPrepareIfNeeded();
  await Promise.all(Array.from({ length: concurrency }, worker));
  if (failed) throw failure2;
}
async function downloadBoxFiles(ctx, box, agentId, boxPaths, opts) {
  const uniquePaths = [...new Set(boxPaths)];
  const downloaded = /* @__PURE__ */ new Map();
  await forEachBounded(
    uniquePaths,
    opts?.maxConcurrency ?? DEFAULT_BOX_TRANSFER_CONCURRENCY,
    async (boxPath) => {
      downloaded.set(boxPath, await box.downloadFile(ctx, agentId, boxPath));
    }
  );
  return new Map(
    uniquePaths.map((boxPath) => {
      const bytes = downloaded.get(boxPath);
      invariant(bytes !== void 0, () => `download from box ${boxPath} produced no bytes`);
      return [boxPath, bytes];
    })
  );
}
async function uploadBoxFiles(ctx, box, agentId, uploads, opts) {
  const seen = /* @__PURE__ */ new Set();
  const unique = uploads.filter(({ boxPath }) => {
    if (seen.has(boxPath)) return false;
    seen.add(boxPath);
    return true;
  });
  await forEachBounded(
    unique,
    opts?.maxConcurrency ?? DEFAULT_BOX_TRANSFER_CONCURRENCY,
    async ({ boxPath, data }) => {
      await box.uploadFile(ctx, agentId, boxPath, data);
    }
  );
  return unique.map((upload) => upload.boxPath);
}

// src/host/storage/store-db.ts
var import_node_fs19 = require("node:fs");
var import_node_path46 = require("node:path");
var import_node_sqlite = require("node:sqlite");
var DB_BUSY_TIMEOUT_MS = 5e3;
var dbWriteGenerations = /* @__PURE__ */ new Map();
function getSandAgentDbWriteGeneration(dbPath) {
  return dbWriteGenerations.get((0, import_node_path46.resolve)(dbPath)) ?? 0;
}
function bumpDbWriteGeneration(resolvedDbPath) {
  dbWriteGenerations.set(resolvedDbPath, (dbWriteGenerations.get(resolvedDbPath) ?? 0) + 1);
}
function deleteSandAgentDbWriteGeneration(dbPath) {
  dbWriteGenerations.delete((0, import_node_path46.resolve)(dbPath));
}
var liveDbHandlesByPath = /* @__PURE__ */ new Map();
function liveDbHandleCount(resolvedDbPath) {
  return liveDbHandlesByPath.get(resolvedDbPath) ?? 0;
}
function registerLiveDbHandle(resolvedDbPath) {
  liveDbHandlesByPath.set(resolvedDbPath, liveDbHandleCount(resolvedDbPath) + 1);
}
function releaseLiveDbHandle(resolvedDbPath) {
  const next = liveDbHandleCount(resolvedDbPath) - 1;
  if (next <= 0) liveDbHandlesByPath.delete(resolvedDbPath);
  else liveDbHandlesByPath.set(resolvedDbPath, next);
}
function hasLiveSandAgentDbHandle(dbPath) {
  return liveDbHandleCount((0, import_node_path46.resolve)(dbPath)) > 0;
}
function walFramesFullyFolded(row) {
  const log4 = typeof row?.log === "number" ? row.log : void 0;
  const checkpointed = typeof row?.checkpointed === "number" ? row.checkpointed : void 0;
  if (log4 === void 0 || checkpointed === void 0) return void 0;
  if (log4 < 0 || checkpointed < 0) return void 0;
  return checkpointed >= log4;
}
function checkpointSandAgentDb(dbPath, busyTimeoutMs = DB_BUSY_TIMEOUT_MS) {
  if (!(0, import_node_fs19.existsSync)(dbPath)) return true;
  let db;
  let result;
  try {
    db = new import_node_sqlite.DatabaseSync(dbPath);
    db.exec(`PRAGMA busy_timeout = ${busyTimeoutMs}`);
    result = db.prepare("PRAGMA wal_checkpoint(TRUNCATE)").get();
  } catch {
    return false;
  } finally {
    db?.close();
  }
  const folded = walFramesFullyFolded(result);
  if (folded !== void 0) {
    return folded;
  }
  try {
    return (0, import_node_fs19.statSync)(`${dbPath}-wal`).size === 0;
  } catch (error4) {
    return error4?.code === "ENOENT";
  }
}
var SQLITE_DB_SIDECAR_SUFFIXES = ["-wal", "-shm", "-journal"];

// src/host/extensions/box-store-sync/box-store-download.ts
var import_node_crypto15 = require("node:crypto");
var import_node_fs20 = require("node:fs");
var import_promises32 = require("node:fs/promises");
var import_node_path47 = require("node:path");
var import_node_stream5 = require("node:stream");
var import_promises33 = require("node:stream/promises");
var COPY_IN_LARGE_BLOB_CONCURRENCY = 4;
var COPY_IN_WAVE_SIZE = 500;
var BOX_STORE_RESTORE_TMP_SUFFIX = ".box-store-part-";
var LARGE_OBJECT_FREE_SPACE_FACTOR = 2;
var COPY_IN_CRITICAL_BASENAMES = /* @__PURE__ */ new Set([
  "store.db",
  "conversation-blobs.db",
  "Cookies",
  "Login Data",
  "Web Data",
  "source-map.json"
]);
function isCriticalRelPath(relPath) {
  return COPY_IN_CRITICAL_BASENAMES.has(relPath.slice(relPath.lastIndexOf("/") + 1));
}
var BoxStoreDownload = class {
  resolveStoreId;
  objectStore;
  manifestStore;
  log;
  downloadConcurrency;
  largeObjectThreshold;
  downloadByteBudget;
  hasDiskSpaceForLargeObject;
  discardTemp;
  packPipeline;
  constructor(args) {
    this.resolveStoreId = args.resolveStoreId;
    this.objectStore = args.objectStore;
    this.manifestStore = args.manifestStore;
    this.log = args.log;
    this.downloadConcurrency = args.downloadConcurrency;
    this.largeObjectThreshold = args.largeObjectThreshold;
    this.downloadByteBudget = args.downloadByteBudget;
    this.hasDiskSpaceForLargeObject = args.hasDiskSpaceForLargeObject;
    this.discardTemp = args.discardTemp;
    this.packPipeline = args.packPipeline;
  }
  // The copy-in primitive: reconstruct the box's durable tree from the store into
  // `targetDir`, verifying each blob's sha. Wired into boot by box-copy-in.ts
  // with targetDir="/"; each relPath is written under targetDir (so
  // `targetDir/<relPrefix>/…`), matching the archive's `tar -C /` layout. It
  // replaces manifest paths only with sha-verified store bytes and never deletes
  // paths absent from the manifest. The caller (copy-in) treats any missing write
  // as fail-closed.
  //
  // Built for a MANY-FILE store (a monorepo /workspace is easily 100k+ entries),
  // where the cost is round-trips, not bytes:
  //   - Entries are grouped by content address (sha+size), so N paths sharing a
  //     blob (node_modules duplication) cost ONE download and N local writes.
  //   - Groups restore in WAVES: each wave pre-authorizes its blobs with ONE
  //     batched presign RPC (store.prefetchReads) instead of one backend
  //     round-trip per blob, and a wave's warm-up overlaps the previous wave's
  //     downloads so the pipeline never stalls on authorization.
  //   - A path already holding its entry's exact bytes (same size AND sha —
  //     verified as strictly as a downloaded blob) is counted restored without
  //     network work, so the whole-hydrate retry loop (runBoxCopyInWithRetry)
  //     is INCREMENTAL: a pass that failed 1 blob of 100k re-fetches 1 blob,
  //     not 100k. Only byte-identical content is ever skipped, so this can
  //     never mask a stale/partial file.
  //   - The buffered small-blob fan-out admits work under an in-flight BYTE
  //     budget, so the high task fan-out cannot buffer unbounded bytes.
  async download(targetDir, options2 = {}) {
    const storeId = await this.resolveStoreId();
    const store = this.objectStore(storeId);
    let manifest;
    if (options2.manifest != null) {
      manifest = options2.manifest;
    } else {
      this.manifestStore.manifest = void 0;
      manifest = await this.manifestStore.loadManifest(storeId);
    }
    const failures = [];
    let files = 0;
    let bytes = 0;
    let verified = 0;
    const targetRoot = (0, import_node_path47.resolve)(targetDir);
    const fileEntries = /* @__PURE__ */ new Map();
    const symlinkEntries = /* @__PURE__ */ new Map();
    const destinationPaths = /* @__PURE__ */ new Map();
    const claimedDestinations = /* @__PURE__ */ new Set();
    for (const [relPath, entry] of manifest) {
      const destPath = resolveRestoreDestination({ targetRoot, relPath });
      if (destPath == null || claimedDestinations.has(destPath)) {
        failures.push(`${relPath}: unsafe manifest path`);
        continue;
      }
      claimedDestinations.add(destPath);
      destinationPaths.set(relPath, destPath);
      if (isBoxStoreManifestFileEntry(entry)) {
        fileEntries.set(relPath, entry);
      } else if (isBoxStoreManifestSymlinkEntry(entry)) {
        symlinkEntries.set(relPath, entry);
      }
    }
    let symlinksStarted = 0;
    let symlinksCompleted = 0;
    const activeSymlinkSteps = {
      "prepare-parent": 0,
      "match-existing": 0,
      "create-temp": 0,
      "inspect-destination": 0,
      "remove-directory": 0,
      "rename-temp": 0,
      "apply-owner": 0,
      "verify-target": 0,
      "cleanup-temp": 0
    };
    const reportTrace = (event, detail = {}) => {
      options2.onTrace?.({
        event,
        manifestEntries: manifest.size,
        fileEntries: fileEntries.size,
        symlinkEntries: symlinkEntries.size,
        symlinksStarted,
        symlinksCompleted,
        symlinksInFlight: symlinksStarted - symlinksCompleted,
        activeSymlinkSteps: { ...activeSymlinkSteps },
        ...detail
      });
    };
    const runSymlinkStep = async (step, symlinkOrdinal, operation) => {
      activeSymlinkSteps[step] += 1;
      reportTrace("symlink-step-started", { symlinkOrdinal, symlinkStep: step });
      try {
        return await operation();
      } finally {
        activeSymlinkSteps[step] -= 1;
        reportTrace("symlink-step-finished", { symlinkOrdinal, symlinkStep: step });
      }
    };
    reportTrace("manifest-planned");
    const mkdirOwned = async (dir) => {
      const relDir = (0, import_node_path47.relative)(targetRoot, dir);
      if (relDir === ".." || relDir.startsWith(`..${import_node_path47.sep}`) || (0, import_node_path47.isAbsolute)(relDir)) {
        throw new SandBoxStoreSyncError("restore directory escapes target root");
      }
      const rootStat = await (0, import_promises32.lstat)(targetRoot);
      if (!rootStat.isDirectory()) {
        throw new SandBoxStoreSyncError("restore target root is not a directory");
      }
      let current = targetRoot;
      for (const segment of relDir === "" ? [] : relDir.split(import_node_path47.sep)) {
        current = (0, import_node_path47.join)(current, segment);
        let created = false;
        let info;
        try {
          info = await (0, import_promises32.lstat)(current);
        } catch (error4) {
          if (findSystemErrno(error4) !== "ENOENT") throw error4;
          try {
            await (0, import_promises32.mkdir)(current);
            created = true;
          } catch (mkdirError) {
            if (findSystemErrno(mkdirError) !== "EEXIST") throw mkdirError;
          }
          info = await (0, import_promises32.lstat)(current);
        }
        if (!info.isDirectory()) {
          try {
            await (0, import_promises32.unlink)(current);
          } catch (error4) {
            if (findSystemErrno(error4) !== "ENOENT") {
              const raced = await (0, import_promises32.lstat)(current).then(
                (value) => value,
                () => void 0
              );
              if (!raced?.isDirectory()) throw error4;
              info = raced;
            }
          }
          if (!info.isDirectory()) {
            try {
              await (0, import_promises32.mkdir)(current);
              created = true;
            } catch (mkdirError) {
              if (findSystemErrno(mkdirError) !== "EEXIST") throw mkdirError;
            }
            info = await (0, import_promises32.lstat)(current);
          }
          if (!info.isDirectory()) {
            throw new SandBoxStoreSyncError("restore parent is not a directory");
          }
        }
        if (created && options2.uid != null && options2.gid != null) {
          if (options2.chown != null) {
            await options2.chown(current, options2.uid, options2.gid);
          } else {
            await (0, import_promises32.lchown)(current, options2.uid, options2.gid);
          }
        }
      }
    };
    const applyOpenFileMetadata = async (path29, entry, deferInjectedChown, legacyReplacementMode) => {
      const handle = await (0, import_promises32.open)(path29, import_node_fs20.constants.O_RDONLY | import_node_fs20.constants.O_NOFOLLOW);
      try {
        const info = await handle.stat();
        if (!info.isFile()) {
          throw new SandBoxStoreSyncError("restore destination is not a regular file");
        }
        if (options2.uid != null && options2.gid != null && options2.chown == null) {
          await handle.chown(options2.uid, options2.gid);
        }
        const mode = entry.kind === "file" ? entry.mode : legacyReplacementMode;
        if (mode != null) await handle.chmod(mode);
      } finally {
        await handle.close();
      }
      if (!deferInjectedChown && options2.chown != null && options2.uid != null && options2.gid != null) {
        await options2.chown(path29, options2.uid, options2.gid);
      }
    };
    const existingRegularFileMode = async (path29) => {
      const destination = await (0, import_promises32.lstat)(path29).then(
        (value) => value,
        (error4) => {
          if (findSystemErrno(error4) === "ENOENT") return void 0;
          throw error4;
        }
      );
      return destination?.isFile() ? destination.mode & 511 : void 0;
    };
    const replaceDestinationWithTemp = async (tmpPath, destPath, symlinkOrdinal) => {
      const inspectDestination = async () => await (0, import_promises32.lstat)(destPath).then(
        (value) => value,
        (error4) => {
          if (findSystemErrno(error4) === "ENOENT") return void 0;
          throw error4;
        }
      );
      const destination = symlinkOrdinal == null ? await inspectDestination() : await runSymlinkStep("inspect-destination", symlinkOrdinal, inspectDestination);
      if (destination?.isDirectory()) {
        if (symlinkOrdinal == null) {
          await (0, import_promises32.rm)(destPath, { recursive: true, force: true });
        } else {
          await runSymlinkStep("remove-directory", symlinkOrdinal, async () => {
            await (0, import_promises32.rm)(destPath, { recursive: true, force: true });
          });
        }
      }
      if (symlinkOrdinal == null) {
        await (0, import_promises32.rename)(tmpPath, destPath);
      } else {
        await runSymlinkStep("rename-temp", symlinkOrdinal, async () => {
          await (0, import_promises32.rename)(tmpPath, destPath);
        });
      }
    };
    const installVerifiedTemp = async (tmpPath, destPath, relPath) => {
      const entry = fileEntries.get(relPath);
      if (entry == null) {
        throw new SandBoxStoreSyncError("regular-file manifest entry is missing");
      }
      const legacyReplacementMode = entry.kind === void 0 ? await existingRegularFileMode(destPath) : void 0;
      await applyOpenFileMetadata(tmpPath, entry, true, legacyReplacementMode);
      await replaceDestinationWithTemp(tmpPath, destPath);
      if (options2.chown != null && options2.uid != null && options2.gid != null) {
        await options2.chown(destPath, options2.uid, options2.gid);
      }
    };
    const applyExistingFileMetadata = async (destPath, relPath) => {
      const entry = fileEntries.get(relPath);
      if (entry == null) {
        throw new SandBoxStoreSyncError("regular-file manifest entry is missing");
      }
      await applyOpenFileMetadata(destPath, entry, false);
    };
    const writeVerifiedBytes = async (destPath, relPath, blob) => {
      const tmpPath = `${destPath}${BOX_STORE_RESTORE_TMP_SUFFIX}${(0, import_node_crypto15.randomBytes)(8).toString("hex")}`;
      try {
        await (0, import_promises32.writeFile)(tmpPath, blob, { flag: "wx" });
        await installVerifiedTemp(tmpPath, destPath, relPath);
      } finally {
        await this.discardTemp({ tmpPath, label: relPath });
      }
    };
    const applySymlinkOwner = async (path29) => {
      if (options2.uid == null || options2.gid == null) return;
      await (options2.lchown ?? import_promises32.lchown)(path29, options2.uid, options2.gid);
    };
    const localSymlinkMatches = async (destPath, entry) => {
      const info = await (0, import_promises32.lstat)(destPath).then(
        (value) => value,
        () => null
      );
      if (!info?.isSymbolicLink()) return false;
      const target = await (0, import_promises32.readlink)(destPath).then(
        (value) => value,
        () => null
      );
      return target === entry.target;
    };
    const restoreSymlink = async (relPath, entry, symlinkOrdinal) => {
      const destPath = destinationPaths.get(relPath);
      if (destPath == null || !symlinkTargetStaysWithinRoot({
        targetRoot,
        destPath,
        target: entry.target
      })) {
        failures.push(`${relPath}: unsafe symlink target`);
        return false;
      }
      try {
        await runSymlinkStep("prepare-parent", symlinkOrdinal, async () => {
          await mkdirOwned((0, import_node_path47.dirname)(destPath));
        });
        if (await runSymlinkStep(
          "match-existing",
          symlinkOrdinal,
          async () => await localSymlinkMatches(destPath, entry)
        )) {
          await runSymlinkStep("apply-owner", symlinkOrdinal, async () => {
            await applySymlinkOwner(destPath);
          });
        } else {
          const tmpPath = `${destPath}${BOX_STORE_RESTORE_TMP_SUFFIX}${(0, import_node_crypto15.randomBytes)(8).toString("hex")}`;
          try {
            await runSymlinkStep("create-temp", symlinkOrdinal, async () => {
              await (0, import_promises32.symlink)(entry.target, tmpPath);
            });
            await replaceDestinationWithTemp(tmpPath, destPath, symlinkOrdinal);
            await runSymlinkStep("apply-owner", symlinkOrdinal, async () => {
              await applySymlinkOwner(destPath);
            });
          } finally {
            await runSymlinkStep("cleanup-temp", symlinkOrdinal, async () => {
              await this.discardTemp({ tmpPath, label: relPath });
            });
          }
          if (!await runSymlinkStep(
            "verify-target",
            symlinkOrdinal,
            async () => await localSymlinkMatches(destPath, entry)
          )) {
            throw new SandBoxStoreSyncError("restored symlink target does not match");
          }
        }
      } catch (error4) {
        failures.push(`${relPath}: ${errorMessage(error4)}`);
        return false;
      }
      verified += 1;
      files += 1;
      reportProgress();
      return true;
    };
    const reportProgress = () => {
      options2.onProgress?.({ files, bytes, verified, total: manifest.size });
    };
    const byteBudget = makeInFlightByteBudget(this.downloadByteBudget);
    const restoreSmallGroup = async (group, pending) => {
      await byteBudget.acquire(group.size);
      try {
        let blob;
        try {
          blob = await store.get(`${BOX_STORE_BLOBS_PREFIX}/${group.sha}`);
        } catch (error4) {
          for (const relPath of pending) {
            failures.push(`${relPath}: ${errorMessage(error4)}`);
          }
          return;
        }
        if (blob == null) {
          for (const relPath of pending) {
            failures.push(`${relPath}: blob ${group.sha} missing`);
          }
          return;
        }
        if (blob.byteLength !== group.size || sha256Hex(blob) !== group.sha) {
          for (const relPath of pending) {
            failures.push(`${relPath}: sha/size mismatch`);
          }
          return;
        }
        for (const relPath of pending) {
          verified += 1;
          const destPath = destinationPaths.get(relPath);
          if (destPath == null) {
            failures.push(`${relPath}: unsafe manifest path`);
            continue;
          }
          try {
            await mkdirOwned((0, import_node_path47.dirname)(destPath));
            await writeVerifiedBytes(destPath, relPath, blob);
          } catch (error4) {
            failures.push(`${relPath}: ${errorMessage(error4)}`);
            continue;
          }
          files += 1;
          bytes += blob.byteLength;
          reportProgress();
        }
      } finally {
        byteBudget.release(group.size);
      }
    };
    const restoreLargeToPath = async (group, relPath) => {
      const destPath = destinationPaths.get(relPath);
      if (destPath == null) {
        failures.push(`${relPath}: unsafe manifest path`);
        return false;
      }
      try {
        await mkdirOwned((0, import_node_path47.dirname)(destPath));
      } catch (error4) {
        failures.push(`${relPath}: ${errorMessage(error4)}`);
        return false;
      }
      if (!await this.hasDiskSpaceForLargeObject(destPath, group.size)) {
        failures.push(
          `${relPath}: insufficient disk space for ${group.size}B restore (x${LARGE_OBJECT_FREE_SPACE_FACTOR} required)`
        );
        return false;
      }
      const tmpPath = `${destPath}${BOX_STORE_RESTORE_TMP_SUFFIX}${(0, import_node_crypto15.randomBytes)(8).toString("hex")}`;
      let written;
      try {
        written = await store.getToFile(`${BOX_STORE_BLOBS_PREFIX}/${group.sha}`, tmpPath, {
          maxBytes: group.size
        });
      } catch (error4) {
        await this.discardTemp({ tmpPath, label: relPath });
        failures.push(`${relPath}: ${errorMessage(error4)}`);
        return false;
      }
      if (written == null) {
        await this.discardTemp({ tmpPath, label: relPath });
        failures.push(`${relPath}: blob ${group.sha} missing`);
        return false;
      }
      let actualSha;
      try {
        actualSha = await sha256File(tmpPath);
      } catch (error4) {
        await this.discardTemp({ tmpPath, label: relPath });
        failures.push(`${relPath}: ${errorMessage(error4)}`);
        return false;
      }
      if (written !== group.size || actualSha !== group.sha) {
        await this.discardTemp({ tmpPath, label: relPath });
        failures.push(`${relPath}: sha/size mismatch`);
        return false;
      }
      verified += 1;
      try {
        await installVerifiedTemp(tmpPath, destPath, relPath);
      } catch (error4) {
        await this.discardTemp({ tmpPath, label: relPath });
        failures.push(`${relPath}: ${errorMessage(error4)}`);
        return false;
      }
      files += 1;
      bytes += written;
      reportProgress();
      return true;
    };
    const copyLargeToPath = async (sourcePath, group, relPath) => {
      const destPath = destinationPaths.get(relPath);
      if (destPath == null) {
        failures.push(`${relPath}: unsafe manifest path`);
        return;
      }
      try {
        await mkdirOwned((0, import_node_path47.dirname)(destPath));
      } catch (error4) {
        failures.push(`${relPath}: ${errorMessage(error4)}`);
        return;
      }
      if (!await this.hasDiskSpaceForLargeObject(destPath, group.size)) {
        failures.push(
          `${relPath}: insufficient disk space for ${group.size}B restore (x${LARGE_OBJECT_FREE_SPACE_FACTOR} required)`
        );
        return;
      }
      const tmpPath = `${destPath}${BOX_STORE_RESTORE_TMP_SUFFIX}${(0, import_node_crypto15.randomBytes)(8).toString("hex")}`;
      try {
        const copied = await copyFileHashing(sourcePath, tmpPath);
        if (copied.size !== group.size || copied.sha !== group.sha) {
          await this.discardTemp({ tmpPath, label: relPath });
          failures.push(`${relPath}: sha/size mismatch`);
          return;
        }
        verified += 1;
        await installVerifiedTemp(tmpPath, destPath, relPath);
      } catch (error4) {
        await this.discardTemp({ tmpPath, label: relPath });
        failures.push(`${relPath}: ${errorMessage(error4)}`);
        return;
      }
      files += 1;
      bytes += group.size;
      reportProgress();
    };
    const restoreLargeGroup = async (group, pending) => {
      let restoredPath;
      for (const relPath of pending) {
        if (restoredPath == null) {
          if (await restoreLargeToPath(group, relPath)) {
            restoredPath = destinationPaths.get(relPath);
          }
        } else {
          await copyLargeToPath(restoredPath, group, relPath);
        }
      }
    };
    const localFileMatches = async (destPath, group) => {
      try {
        const local = await (0, import_promises32.lstat)(destPath);
        if (!local.isFile() || local.size !== group.size) return false;
        return await sha256File(destPath) === group.sha;
      } catch {
        return false;
      }
    };
    const runPhase = async (groups, concurrency, restoreGroup) => {
      await forEachWavePipelined(groups, {
        waveSize: COPY_IN_WAVE_SIZE,
        concurrency,
        prepareWave: async (wave) => {
          const remote = [];
          await forEachBounded(wave, concurrency, async (group) => {
            const pending = [];
            for (const relPath of group.relPaths) {
              const destPath = destinationPaths.get(relPath);
              if (destPath == null) continue;
              try {
                await mkdirOwned((0, import_node_path47.dirname)(destPath));
              } catch (error4) {
                failures.push(`${relPath}: ${errorMessage(error4)}`);
                continue;
              }
              if (await localFileMatches(destPath, group)) {
                verified += 1;
                try {
                  await applyExistingFileMetadata(destPath, relPath);
                } catch (error4) {
                  failures.push(`${relPath}: ${errorMessage(error4)}`);
                  continue;
                }
                files += 1;
                bytes += group.size;
                reportProgress();
              } else {
                pending.push(relPath);
              }
            }
            if (pending.length > 0) remote.push({ group, pending });
          });
          if (remote.length > 0 && store.prefetchReads != null) {
            try {
              await store.prefetchReads(
                remote.map((r) => `${BOX_STORE_BLOBS_PREFIX}/${r.group.sha}`)
              );
            } catch (error4) {
              this.log(
                `read prefetch failed (falling back to per-blob presign): ${errorMessage(error4)}`
              );
            }
          }
          return remote;
        },
        process: (r) => restoreGroup(r.group, r.pending)
      });
    };
    const criticalSmall = /* @__PURE__ */ new Map();
    const criticalLarge = /* @__PURE__ */ new Map();
    const bulkSmall = /* @__PURE__ */ new Map();
    const bulkLarge = /* @__PURE__ */ new Map();
    for (const [relPath, entry] of fileEntries) {
      const isLarge = entry.size >= this.largeObjectThreshold;
      let phase;
      if (isCriticalRelPath(relPath)) {
        phase = isLarge ? criticalLarge : criticalSmall;
      } else {
        phase = isLarge ? bulkLarge : bulkSmall;
      }
      const key = `${entry.sha}:${entry.size}`;
      const group = phase.get(key);
      if (group == null) {
        phase.set(key, {
          sha: entry.sha,
          size: entry.size,
          relPaths: [relPath]
        });
      } else {
        group.relPaths.push(relPath);
      }
    }
    await runPhase([...criticalSmall.values()], this.downloadConcurrency, restoreSmallGroup);
    await runPhase([...criticalLarge.values()], COPY_IN_LARGE_BLOB_CONCURRENCY, restoreLargeGroup);
    const restoredByPack = await this.packPipeline.restoreBulkSmallFromPacks({
      store,
      targetDir,
      groups: bulkSmall,
      byteBudget,
      localFileMatches,
      mkdirOwned,
      applyExistingFileMetadata,
      writeVerifiedBytes,
      recordRestoredPath: (byteSize) => {
        verified += 1;
        files += 1;
        bytes += byteSize;
        reportProgress();
      }
    });
    const remainingBulkSmall = [];
    for (const group of bulkSmall.values()) {
      const pending = group.relPaths.filter((relPath) => !restoredByPack.has(relPath));
      if (pending.length === 0) continue;
      remainingBulkSmall.push({
        sha: group.sha,
        size: group.size,
        relPaths: pending
      });
    }
    await Promise.all([
      runPhase(remainingBulkSmall, this.downloadConcurrency, restoreSmallGroup),
      runPhase([...bulkLarge.values()], COPY_IN_LARGE_BLOB_CONCURRENCY, restoreLargeGroup)
    ]);
    const symlinks = [...symlinkEntries].map(([relPath, entry], index) => ({
      relPath,
      entry,
      ordinal: index + 1
    }));
    if (symlinks.length > 0) {
      reportTrace("symlink-phase-started");
      await forEachBounded(symlinks, this.downloadConcurrency, async (symlinkEntry) => {
        symlinksStarted += 1;
        reportTrace("symlink-entry-started", {
          symlinkOrdinal: symlinkEntry.ordinal
        });
        const restored = await restoreSymlink(
          symlinkEntry.relPath,
          symlinkEntry.entry,
          symlinkEntry.ordinal
        );
        symlinksCompleted += 1;
        reportTrace("symlink-entry-finished", {
          symlinkOrdinal: symlinkEntry.ordinal,
          symlinkOutcome: restored ? "restored" : "failed"
        });
      });
      reportTrace("symlink-phase-finished");
    }
    return { manifestEntries: manifest.size, files, bytes, verified, failures };
  }
};
function resolveRestoreDestination(args) {
  const { targetRoot, relPath } = args;
  if (relPath.length === 0 || (0, import_node_path47.isAbsolute)(relPath)) return void 0;
  const segments = relPath.split("/");
  if (segments.some((segment) => segment.length === 0 || segment === "." || segment === "..")) {
    return void 0;
  }
  const destPath = (0, import_node_path47.resolve)(targetRoot, relPath);
  const rel = (0, import_node_path47.relative)(targetRoot, destPath);
  if (rel === "" || rel === ".." || rel.startsWith(`..${import_node_path47.sep}`) || (0, import_node_path47.isAbsolute)(rel)) {
    return void 0;
  }
  return destPath;
}
function symlinkTargetStaysWithinRoot(args) {
  const { targetRoot, destPath, target } = args;
  const targetPath = (0, import_node_path47.isAbsolute)(target) ? (0, import_node_path47.resolve)(target) : (0, import_node_path47.resolve)((0, import_node_path47.dirname)(destPath), target);
  const rel = (0, import_node_path47.relative)(targetRoot, targetPath);
  return rel === "" || rel !== ".." && !rel.startsWith(`..${import_node_path47.sep}`) && !(0, import_node_path47.isAbsolute)(rel);
}
function makeInFlightByteBudget(budgetBytes) {
  let inFlightBytes = 0;
  const waiters = [];
  const admitWaiters = () => {
    while (waiters.length > 0) {
      const head = waiters[0];
      if (inFlightBytes > 0 && inFlightBytes + head.bytes > budgetBytes) break;
      waiters.shift();
      inFlightBytes += head.bytes;
      head.admit();
    }
  };
  return {
    async acquire(byteCount) {
      if (byteCount <= 0) return;
      if (waiters.length === 0 && (inFlightBytes === 0 || inFlightBytes + byteCount <= budgetBytes)) {
        inFlightBytes += byteCount;
        return;
      }
      await new Promise((admit) => {
        waiters.push({ bytes: byteCount, admit });
      });
    },
    release(byteCount) {
      if (byteCount <= 0) return;
      inFlightBytes = Math.max(0, inFlightBytes - byteCount);
      admitWaiters();
    }
  };
}
async function sha256File(path29) {
  const hash2 = (0, import_node_crypto15.createHash)("sha256");
  const handle = await (0, import_promises32.open)(path29, import_node_fs20.constants.O_RDONLY | import_node_fs20.constants.O_NOFOLLOW);
  try {
    const info = await handle.stat();
    if (!info.isFile()) {
      throw new SandBoxStoreSyncError("hash source is not a regular file");
    }
    await (0, import_promises33.pipeline)(handle.createReadStream({ autoClose: false }), hash2);
    return hash2.digest("hex");
  } finally {
    await handle.close();
  }
}
async function copyFileHashing(srcPath, destPath) {
  const hash2 = (0, import_node_crypto15.createHash)("sha256");
  let size = 0;
  const tap = new import_node_stream5.Transform({
    transform(chunk, _encoding, callback) {
      const buffer = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
      hash2.update(buffer);
      size += buffer.byteLength;
      callback(null, buffer);
    }
  });
  const handle = await (0, import_promises32.open)(srcPath, import_node_fs20.constants.O_RDONLY | import_node_fs20.constants.O_NOFOLLOW);
  try {
    const info = await handle.stat();
    if (!info.isFile()) {
      throw new SandBoxStoreSyncError("copy source is not a regular file");
    }
    await (0, import_promises33.pipeline)(
      handle.createReadStream({ autoClose: false }),
      tap,
      (0, import_node_fs20.createWriteStream)(destPath, { flags: "wx" })
    );
    return { sha: hash2.digest("hex"), size, mode: info.mode & 511 };
  } finally {
    await handle.close();
  }
}

// src/host/extensions/box-store-sync/box-store-pack-pipeline.ts
var import_node_crypto16 = require("node:crypto");
var import_promises34 = require("node:fs/promises");
var import_node_os15 = require("node:os");
var import_node_path48 = require("node:path");
var PACK_DOWNLOAD_CONCURRENCY = 2;
var PACK_RESTORE_MIN_MEMBERS = 16;
var PACK_RESTORE_MIN_BYTE_SHARE = 8;
var PACK_EXTRACT_CONCURRENCY = 16;
var PACK_BUILD_MIN_MEMBERS = PACK_RESTORE_MIN_MEMBERS;
var PACK_BUILD_MIN_BYTES = 4 * 1024 * 1024;
var PACK_TMP_DIR_NAME = "sand-box-store-pack";
var PACK_TMP_MAX_AGE_MS = 24 * 60 * 60 * 1e3;
var BoxStorePackPipeline = class {
  categories;
  objectStore;
  manifestStore;
  now;
  log;
  getFlushWaiters;
  discardTemp;
  sha256File;
  constructor(args) {
    this.categories = args.categories;
    this.objectStore = args.objectStore;
    this.manifestStore = args.manifestStore;
    this.now = args.now;
    this.log = args.log;
    this.getFlushWaiters = args.getFlushWaiters;
    this.discardTemp = args.discardTemp;
    this.sha256File = args.sha256File;
  }
  // Map a manifest relPath back to the LOCAL file currently holding its bytes,
  // via the category whose relPrefix owns it (longest prefix wins so a nested
  // category shadows its parent). Undefined when no category claims the path —
  // that entry simply stays on the per-blob restore path.
  //
  // stageOnly categories are SKIPPED: their absRoot points at the stage
  // SOURCE (e.g. chrome-session's `.../chrome-profile/Default`), not the tree
  // their relPrefix names, so prefix math against them fabricates paths that
  // do not exist (`.../Default/Default/Cookies`). Their manifest entries are
  // staged consistent copies whose live bytes rarely match the captured sha
  // anyway — such entries stay on the loose path by design.
  resolveLocalPathForRelPath(relPath) {
    let best;
    for (const category of this.categories) {
      if (category.stageOnly) continue;
      if (!relPath.startsWith(`${category.relPrefix}/`)) continue;
      if (best == null || category.relPrefix.length > best.relPrefix.length) {
        best = category;
      }
    }
    if (best == null) return void 0;
    return (0, import_node_path48.join)(best.absRoot, ...relPath.slice(best.relPrefix.length + 1).split("/"));
  }
  // Best-effort sweep of the shared pack temp directory: a hard-killed
  // process leaks its in-progress build/restore temp, and nothing else cleans
  // this directory (sweepLeakedTemps only walks category roots). Returns the
  // directory path, created.
  async ensureSweptPackTmpDir() {
    const dir = (0, import_node_path48.join)((0, import_node_os15.tmpdir)(), PACK_TMP_DIR_NAME);
    await (0, import_promises34.mkdir)(dir, { recursive: true });
    try {
      const now = this.now();
      for (const name17 of await (0, import_promises34.readdir)(dir)) {
        const path29 = (0, import_node_path48.join)(dir, name17);
        try {
          const info = await (0, import_promises34.stat)(path29);
          if (now - info.mtimeMs > PACK_TMP_MAX_AGE_MS) {
            await (0, import_promises34.unlink)(path29);
          }
        } catch {
        }
      }
    } catch {
    }
    return dir;
  }
  // One pack MAINTENANCE ROUND (sand-box-store-packs.md §6, format and planner
  // in box-store-pack.ts). Runs strictly AFTER the cycle's manifest save, so
  // the plan works against the last COMMITTED manifest. Steps, in the spec's
  // atomic-replace order:
  //   1. plan (keep / rebuild-on-unref / new packs, vmtime rules §5);
  //   2. PUT every new pack object (content-addressed, create-only);
  //   3. CAS-PUT packs/index.json — the single switch point;
  //   4. DELETE retired packs, or append them to packs/retired.json where the
  //      transport is append-only (§3.3).
  // Best-effort throughout: any failure aborts the round and the previous
  // index stays authoritative — restore falls back to loose blobs, so a pack
  // failure never fails a cycle or a flush. Summary semantics: filesScanned =
  // packs planned, filesUploaded = packs uploaded, bytesUploaded = pack bytes,
  // skippedUnchanged = packs kept, removed = packs retired.
  async syncPacks(storeId) {
    const summary = {
      name: "packs",
      filesScanned: 0,
      filesUploaded: 0,
      bytesUploaded: 0,
      skippedUnchanged: 0,
      removed: 0,
      oversize: 0,
      failures: 0,
      metadataFailures: 0
    };
    try {
      const store = this.objectStore(storeId);
      const manifest = await this.manifestStore.loadManifest(storeId);
      const live = /* @__PURE__ */ new Map();
      const eligible = /* @__PURE__ */ new Map();
      const localBySha = /* @__PURE__ */ new Map();
      for (const [relPath, entry] of manifest) {
        if (!isBoxStoreManifestFileEntry(entry)) continue;
        live.set(entry.sha, entry.size);
        if (entry.size >= PACK_MEMBER_MAX_BYTES) continue;
        if (eligible.has(entry.sha)) continue;
        const absPath = this.resolveLocalPathForRelPath(relPath);
        if (absPath == null) continue;
        try {
          const info = await (0, import_promises34.lstat)(absPath);
          if (!info.isFile() || info.size !== entry.size) continue;
        } catch {
          continue;
        }
        eligible.set(entry.sha, entry.size);
        localBySha.set(entry.sha, absPath);
      }
      const rawIndex = await store.get(BOX_STORE_PACK_INDEX_KEY);
      const index = rawIndex == null || rawIndex.byteLength > PACK_INDEX_MAX_BYTES ? null : parsePackIndex(Buffer.from(rawIndex).toString("utf8"));
      if (rawIndex != null && index == null) {
        this.log("pack index unparseable; rebuilding from scratch");
      }
      const plan = planPackMaintenance({
        live,
        eligible,
        index,
        maxPackMemberSizeSum: PACK_MAX_MEMBER_SIZE_SUM,
        minPackMembers: PACK_BUILD_MIN_MEMBERS,
        minPackBytes: PACK_BUILD_MIN_BYTES
      });
      summary.skippedUnchanged = plan.keptPacks.length;
      summary.removed = plan.retiredPackIds.length;
      summary.filesScanned = plan.newPacks.length;
      if (plan.newPacks.length === 0 && plan.retiredPackIds.length === 0) {
        return summary;
      }
      const yieldToFlush = () => this.getFlushWaiters() > 0;
      const tmpDir = await this.ensureSweptPackTmpDir();
      const builtPacks = [];
      for (const planned of plan.newPacks) {
        if (yieldToFlush()) {
          this.log("pack round yielded to a waiting flush; will retry later");
          return summary;
        }
        const tmpPath = (0, import_node_path48.join)(tmpDir, `build-${(0, import_node_crypto16.randomBytes)(8).toString("hex")}`);
        try {
          const built = await buildPackFile(
            tmpPath,
            planned.flatMap((member) => {
              const absPath = localBySha.get(member.sha);
              return absPath == null ? [] : [{ ...member, absPath }];
            }),
            yieldToFlush
          );
          if (built == null) {
            this.log("pack round yielded to a waiting flush; will retry later");
            return summary;
          }
          if (built.members.length === 0) continue;
          const builtSizeSum = built.members.reduce((sum, member) => sum + member.size, 0);
          if (built.members.length < PACK_BUILD_MIN_MEMBERS && builtSizeSum < PACK_BUILD_MIN_BYTES) {
            continue;
          }
          const packId = await this.sha256File(tmpPath);
          await store.putFromFile(
            `${BOX_STORE_PACKS_PREFIX}/${packId}`,
            tmpPath,
            packId,
            built.fileBytes
          );
          builtPacks.push({
            id: packId,
            bytes: built.fileBytes,
            members: [...built.members]
          });
          summary.filesUploaded += 1;
          summary.bytesUploaded += built.fileBytes;
        } finally {
          await this.discardTemp({ tmpPath, label: "pack build" });
        }
      }
      if (yieldToFlush()) {
        this.log("pack round yielded to a waiting flush; will retry later");
        return summary;
      }
      if (builtPacks.length === 0 && plan.retiredPackIds.length === 0) {
        return summary;
      }
      const nextIndex = {
        version: 1,
        // Derived from what actually landed, so a skipped member never
        // advances the persistent counter.
        maxVmtime: Math.max(
          index?.maxVmtime ?? 0,
          ...builtPacks.flatMap((pack) => pack.members.map((m2) => m2.vmtime))
        ),
        packs: [...plan.keptPacks, ...builtPacks]
      };
      const referenced = new Set(nextIndex.packs.map((pack) => pack.id));
      const retiring = plan.retiredPackIds.filter((id) => !referenced.has(id));
      try {
        const rawRetired = await store.get(BOX_STORE_PACK_RETIRED_KEY);
        let existing;
        if (rawRetired == null) {
          existing = [];
        } else {
          existing = parsePackRetired(Buffer.from(rawRetired).toString("utf8"));
        }
        if (existing == null) {
          if (retiring.length > 0) {
            throw new SandBoxStoreSyncError(
              "packs/retired.json is present but unreadable; refusing to overwrite"
            );
          }
          this.log(
            "packs/retired.json unreadable; proceeding without tombstone update (nothing retiring)"
          );
        } else {
          const merged = [.../* @__PURE__ */ new Set([...existing, ...retiring])].filter(
            (id) => !referenced.has(id)
          );
          const changed = merged.length !== existing.length || merged.some((id, i) => existing[i] !== id);
          if (changed) {
            await store.put(
              BOX_STORE_PACK_RETIRED_KEY,
              new Uint8Array(Buffer.from(serializePackRetired(merged), "utf8"))
            );
          }
        }
      } catch (error4) {
        this.log(`pack retired-list write failed: ${errorMessage(error4)}`);
        summary.failures += 1;
        return summary;
      }
      await store.put(
        BOX_STORE_PACK_INDEX_KEY,
        new Uint8Array(Buffer.from(serializePackIndex(nextIndex), "utf8"))
      );
      for (const packId of retiring) {
        try {
          await store.delete(`${BOX_STORE_PACKS_PREFIX}/${packId}`);
        } catch {
        }
      }
      if (plan.deferredMembers > 0) {
        this.log(`pack round deferred ${plan.deferredMembers} member(s) under the build floor`);
      }
    } catch (error4) {
      this.log(`pack maintenance round failed: ${errorMessage(error4)}`);
      summary.failures += 1;
    }
    return summary;
  }
  // PACK phase (sand-box-store-packs.md §7): bulk-restore the small groups
  // from packs — a handful of large, bandwidth-bound GETs instead of one
  // round-trip per blob (the 150k-file box). Strictly an ACCELERATOR over
  // the loose-blob waves below: every member is sha-verified before any
  // write (extractPackMembers), only paths whose manifest entry references
  // that exact sha+size are written, and ANY pack problem (missing index or
  // pack, unparseable index, member mismatch, write error) just leaves those
  // paths pending for the waves — no failure is recorded here, so a pack can
  // never fail a hydrate the loose path would have completed.
  // `restoredByPack` marks the paths that landed so the waves neither
  // re-download nor re-hash them.
  async restoreBulkSmallFromPacks(args) {
    const {
      store,
      targetDir,
      groups: bulkSmall,
      byteBudget,
      localFileMatches,
      mkdirOwned,
      applyExistingFileMetadata,
      writeVerifiedBytes,
      recordRestoredPath
    } = args;
    const restoredByPack = /* @__PURE__ */ new Set();
    const ensuredDirs = /* @__PURE__ */ new Set();
    const ensureDir2 = async (dir) => {
      if (ensuredDirs.has(dir)) return;
      await mkdirOwned(dir);
      ensuredDirs.add(dir);
    };
    const restoreFromPack = async (pack) => {
      const usable = [];
      let usableClen = 0;
      let usableSize = 0;
      for (const member of pack.members) {
        const group = bulkSmall.get(`${member.sha}:${member.size}`);
        if (group == null) continue;
        let pending = false;
        for (const relPath of group.relPaths) {
          if (restoredByPack.has(relPath)) continue;
          const destPath = (0, import_node_path48.join)(targetDir, relPath);
          await ensureDir2((0, import_node_path48.dirname)(destPath));
          if (await localFileMatches(destPath, group)) {
            continue;
          }
          pending = true;
          break;
        }
        if (pending) {
          usable.push(member);
          usableClen += member.clen;
          usableSize += member.size;
        }
      }
      if (usable.length < PACK_RESTORE_MIN_MEMBERS && usableSize < PACK_BUILD_MIN_BYTES) {
        return;
      }
      if (usableClen * PACK_RESTORE_MIN_BYTE_SHARE < pack.bytes) return;
      const tmpPath = (0, import_node_path48.join)(
        await this.ensureSweptPackTmpDir(),
        `restore-${(0, import_node_crypto16.randomBytes)(8).toString("hex")}`
      );
      try {
        const written = await store.getToFile(`${BOX_STORE_PACKS_PREFIX}/${pack.id}`, tmpPath, {
          maxBytes: pack.bytes
        });
        if (written == null) return;
        const result = await extractPackMembers({
          packPath: tmpPath,
          members: pack.members,
          // Bounded-concurrency extraction: the per-member fs hops (range
          // read, stat probe, write) dominate a pack restore once network is
          // amortized, and overlapping them ~2x'es extraction throughput.
          // Memory stays bounded by the SAME in-flight byte budget the
          // loose-blob path admits through, charged for each member's
          // compressed + decompressed footprint — the invariant is
          // budget-bounded memory, not one-member-at-a-time.
          concurrency: PACK_EXTRACT_CONCURRENCY,
          admitBytes: async (memberBytes) => {
            await byteBudget.acquire(memberBytes);
            return () => byteBudget.release(memberBytes);
          },
          wants: (member) => {
            const group = bulkSmall.get(`${member.sha}:${member.size}`);
            return group != null && group.relPaths.some((relPath) => !restoredByPack.has(relPath));
          },
          onBlob: async (member, blobBytes) => {
            const group = bulkSmall.get(`${member.sha}:${member.size}`);
            if (group == null) return;
            for (const relPath of group.relPaths) {
              if (restoredByPack.has(relPath)) continue;
              restoredByPack.add(relPath);
              const destPath = (0, import_node_path48.join)(targetDir, relPath);
              try {
                await ensureDir2((0, import_node_path48.dirname)(destPath));
                if (await localFileMatches(destPath, group)) {
                  await applyExistingFileMetadata(destPath, relPath);
                } else {
                  await writeVerifiedBytes(destPath, relPath, blobBytes);
                }
              } catch {
                restoredByPack.delete(relPath);
                continue;
              }
              recordRestoredPath(group.size);
            }
          }
        });
        if (result.mismatched > 0) {
          this.log(
            `pack ${pack.id}: ${result.mismatched} member(s) failed sha verify; falling back to loose blobs`
          );
        }
      } finally {
        await this.discardTemp({ tmpPath, label: `pack ${pack.id}` });
      }
    };
    if (bulkSmall.size > 0) {
      let packIndex = null;
      try {
        const rawIndex = await store.get(BOX_STORE_PACK_INDEX_KEY);
        packIndex = rawIndex == null || rawIndex.byteLength > PACK_INDEX_MAX_BYTES ? null : parsePackIndex(Buffer.from(rawIndex).toString("utf8"));
      } catch (error4) {
        this.log(`pack index read failed (falling back to loose blobs): ${errorMessage(error4)}`);
      }
      if (packIndex != null && packIndex.packs.length > 0) {
        await forEachBounded([...packIndex.packs], PACK_DOWNLOAD_CONCURRENCY, async (pack) => {
          try {
            await restoreFromPack(pack);
          } catch (error4) {
            this.log(
              `pack ${pack.id} restore failed (falling back to loose blobs): ${errorMessage(error4)}`
            );
          }
        });
      }
    }
    return restoredByPack;
  }
};

// src/host/extensions/box-store-sync/box-store-transfer.ts
var SNAPSHOT_OUT_LARGE_CONCURRENCY = 2;
var BOX_STORE_SNAPSHOT_TMP_SUFFIX = ".box-store-snap-";
async function readFreeDiskBytes(path29) {
  let current = path29;
  for (; ; ) {
    try {
      const stats = await (0, import_promises35.statfs)(current);
      return Number(stats.bavail) * Number(stats.bsize);
    } catch {
      const parent = (0, import_node_path49.dirname)(current);
      if (parent === current) return void 0;
      current = parent;
    }
  }
}
function globToRegExp(glob) {
  const escaped = glob.replace(/[.+^${}()|[\]\\?]/g, "\\$&");
  const body = escaped.replace(/\*\*/g, "\0").replace(/\*/g, "[^/]*").replace(/\u0000/g, ".*");
  return new RegExp(`^${body}(?:/.*)?$`);
}
function tallyFileOutcome(summary, outcome, size) {
  if (outcome === "uploaded") {
    summary.filesUploaded += 1;
    summary.bytesUploaded += size;
  } else if (outcome === "unchanged") {
    summary.skippedUnchanged += 1;
  } else if (outcome === "oversize") {
    summary.oversize += 1;
  } else {
    summary.failures += 1;
    if (outcome === "metadata-error") summary.metadataFailures += 1;
  }
}
function tallyMetadataFailure(summary) {
  summary.failures += 1;
  summary.metadataFailures += 1;
}
function isSnapshotNodeRace(error4) {
  const errno = findSystemErrno(error4);
  return errno === "ENOENT" || errno === "ELOOP" || error4 instanceof SandBoxStoreSyncError;
}
function classifyFileFailure(existing, mode, fallback2) {
  return existing != null && (existing.kind === "symlink" || existing.kind === "file" && existing.mode !== mode) ? "metadata-error" : fallback2;
}
var BoxStoreTransfer = class {
  deps;
  now;
  log;
  manifestStore;
  maxObjectBytes;
  readFreeDiskBytes;
  uploadConcurrency;
  largeObjectThreshold;
  packPipeline;
  downloader;
  localStat = /* @__PURE__ */ new Map();
  constructor(args) {
    this.deps = args.deps;
    this.now = args.now;
    this.log = args.log;
    this.manifestStore = args.manifestStore;
    this.maxObjectBytes = args.maxObjectBytes;
    this.readFreeDiskBytes = args.deps.readFreeDiskBytes ?? readFreeDiskBytes;
    this.uploadConcurrency = args.uploadConcurrency;
    this.largeObjectThreshold = args.largeObjectThreshold;
    this.packPipeline = new BoxStorePackPipeline({
      categories: args.deps.categories,
      objectStore: (storeId) => this.objectStore(storeId),
      manifestStore: args.manifestStore,
      now: args.now,
      log: args.log,
      getFlushWaiters: args.getFlushWaiters,
      discardTemp: (temp) => this.discardTemp(temp),
      sha256File
    });
    this.downloader = new BoxStoreDownload({
      resolveStoreId: args.deps.resolveStoreId,
      objectStore: (storeId) => this.objectStore(storeId),
      manifestStore: args.manifestStore,
      log: args.log,
      downloadConcurrency: args.downloadConcurrency,
      largeObjectThreshold: args.largeObjectThreshold,
      downloadByteBudget: args.downloadByteBudget,
      hasDiskSpaceForLargeObject: (path29, objectBytes) => this.hasDiskSpaceForLargeObject(path29, objectBytes),
      discardTemp: (temp) => this.discardTemp(temp),
      packPipeline: this.packPipeline
    });
  }
  objectStore(storeId) {
    return this.deps.objectStoreProvider.forStore(storeId);
  }
  // ENOENT = never created; anything else leaks a file until the idle sweep.
  async discardTemp(args) {
    try {
      await (0, import_promises35.unlink)(args.tmpPath);
    } catch (error4) {
      if (findSystemErrno(error4) === "ENOENT") return;
      this.log(`temp cleanup failed ${args.label}: ${errorMessage(error4)}`);
    }
  }
  async hasDiskSpaceForLargeObject(path29, objectBytes) {
    const freeBytes = await this.readFreeDiskBytes((0, import_node_path49.dirname)(path29));
    if (freeBytes === void 0) return true;
    return freeBytes >= objectBytes * LARGE_OBJECT_FREE_SPACE_FACTOR;
  }
  // Uploads one file's bytes content-addressed (skip-if-unchanged), updating the
  // passed-in manifest. Returns the per-file outcome so the caller can total it.
  // Does NOT save the manifest — the cycle saves it once at the end. The manifest
  // is a PARAMETER (the caller loads it once before any parallel fan-out) so
  // concurrent syncFile calls all mutate the SAME map instance.
  async syncFile(storeId, manifest, relPath, absPath, fileStat, bypassStatCache = false, modeOverride) {
    const existing = manifest.get(relPath);
    let mode = (modeOverride ?? fileStat.mode) & 511;
    if (fileStat.size > this.maxObjectBytes) {
      this.log(`oversize ${relPath}: ${fileStat.size}B over ${this.maxObjectBytes}B`);
      return classifyFileFailure(existing, mode, "oversize");
    }
    const cached3 = this.localStat.get(relPath);
    if (!bypassStatCache && cached3 != null && cached3.mtimeMs === fileStat.mtimeMs && cached3.size === fileStat.size && existing != null && isBoxStoreManifestFileEntry(existing) && existing.sha === cached3.sha && existing.size === cached3.size) {
      this.localStat.set(relPath, { ...cached3, mode });
      this.manifestStore.setManifestEntry(manifest, relPath, {
        kind: "file",
        sha: cached3.sha,
        size: cached3.size,
        mode
      });
      return "unchanged";
    }
    if (fileStat.size >= this.largeObjectThreshold) {
      return this.syncLargeFile(
        storeId,
        manifest,
        relPath,
        absPath,
        fileStat.size,
        mode,
        modeOverride
      );
    }
    let bytes;
    let effectiveStat = fileStat;
    try {
      const handle = await (0, import_promises35.open)(absPath, import_node_fs21.constants.O_RDONLY | import_node_fs21.constants.O_NOFOLLOW);
      try {
        const live = await handle.stat();
        if (!live.isFile()) {
          throw new SandBoxStoreSyncError("snapshot source is not a regular file");
        }
        mode = (modeOverride ?? live.mode) & 511;
        effectiveStat = {
          mtimeMs: live.mtimeMs,
          size: live.size,
          mode
        };
        bytes = await handle.readFile();
      } finally {
        await handle.close();
      }
    } catch (error4) {
      this.log(`read failed ${relPath}: ${errorMessage(error4)}`);
      return isSnapshotNodeRace(error4) ? "metadata-error" : classifyFileFailure(existing, mode, "error");
    }
    const sha = sha256Hex(bytes);
    this.localStat.set(relPath, {
      mtimeMs: effectiveStat.mtimeMs,
      size: bytes.byteLength,
      sha,
      mode
    });
    if (existing != null && isBoxStoreManifestFileEntry(existing) && existing.sha === sha && existing.size === bytes.byteLength) {
      this.manifestStore.setManifestEntry(manifest, relPath, {
        kind: "file",
        sha,
        size: bytes.byteLength,
        mode
      });
      return "unchanged";
    }
    try {
      await this.objectStore(storeId).put(
        `${BOX_STORE_BLOBS_PREFIX}/${sha}`,
        bytes,
        // The key is derived from the content hash: create-only idempotent,
        // never a mutable compare-and-set.
        { contentAddressed: true }
      );
    } catch (error4) {
      this.log(`upload failed ${relPath}: ${errorMessage(error4)}`);
      return classifyFileFailure(existing, mode, "error");
    }
    this.manifestStore.setManifestEntry(manifest, relPath, {
      kind: "file",
      sha,
      size: bytes.byteLength,
      mode
    });
    return "uploaded";
  }
  // Snapshot one LARGE file by STREAMING into an IMMUTABLE temp first, so the
  // sha, the size/content-length, and the uploaded bytes are ONE mutually
  // consistent snapshot. Hashing the live file in one read and then PUTting it in
  // a second read raced a concurrent writer: the manifest sha/size could end up
  // describing bytes the store never held, or the presigned PUT could
  // hang/fail when content-length != the streamed body length. Streaming the live
  // file once into a temp (hashing + counting in the SAME pass) makes the temp the
  // single source of truth — it can't change under the PUT — so the manifest never
  // references bytes the blob doesn't hold. Bytes never sit whole in memory (the
  // copy and the upload both stream); the temp is a sibling (same filesystem) and
  // is always cleaned up. (Only the periodic walk's regular files reach here now —
  // store.db captures VACUUM INTO an immutable snapshot and upload that directly.)
  async syncLargeFile(storeId, manifest, relPath, absPath, expectedSizeBytes, expectedMode, modeOverride) {
    const existing = manifest.get(relPath);
    if (existing != null && isBoxStoreManifestFileEntry(existing) && existing.mode !== expectedMode) {
      const [matchResult] = await Promise.allSettled([
        this.matchExistingLargeFile(absPath, existing, expectedMode, modeOverride != null)
      ]);
      const matched = matchResult.status === "fulfilled" ? matchResult.value : void 0;
      if (matched != null) {
        this.localStat.set(relPath, matched);
        this.manifestStore.setManifestEntry(manifest, relPath, {
          kind: "file",
          sha: matched.sha,
          size: matched.size,
          mode: matched.mode
        });
        return "unchanged";
      }
    }
    const hasDiskSpace = await this.hasDiskSpaceForLargeObject(absPath, expectedSizeBytes);
    if (!hasDiskSpace) {
      this.log(
        `insufficient disk space for ${relPath} snapshot copy (${expectedSizeBytes}B needed x${LARGE_OBJECT_FREE_SPACE_FACTOR}); deferring to a later cycle`
      );
      return classifyFileFailure(existing, expectedMode, "error");
    }
    const tmpPath = `${absPath}${BOX_STORE_SNAPSHOT_TMP_SUFFIX}${(0, import_node_crypto17.randomBytes)(8).toString("hex")}`;
    let sha;
    let size;
    let mode;
    try {
      const copied = await copyFileHashing(absPath, tmpPath);
      sha = copied.sha;
      size = copied.size;
      mode = (modeOverride ?? copied.mode) & 511;
    } catch (error4) {
      await this.discardTemp({ tmpPath, label: relPath });
      this.log(`read failed ${relPath}: ${errorMessage(error4)}`);
      return isSnapshotNodeRace(error4) ? "metadata-error" : classifyFileFailure(existing, expectedMode, "error");
    }
    try {
      if (size > this.maxObjectBytes) {
        this.log(`oversize ${relPath}: ${size}B over ${this.maxObjectBytes}B`);
        return classifyFileFailure(existing, mode, "oversize");
      }
      const alreadyStored = existing != null && isBoxStoreManifestFileEntry(existing) && existing.sha === sha && existing.size === size;
      if (!alreadyStored) {
        await this.objectStore(storeId).putFromFile(
          `${BOX_STORE_BLOBS_PREFIX}/${sha}`,
          tmpPath,
          sha,
          size
        );
      }
      this.manifestStore.setManifestEntry(manifest, relPath, {
        kind: "file",
        sha,
        size,
        mode
      });
      await this.rememberLargeLocalStat(relPath, absPath, sha, size, mode);
      return alreadyStored ? "unchanged" : "uploaded";
    } catch (error4) {
      this.log(`upload failed ${relPath}: ${errorMessage(error4)}`);
      return classifyFileFailure(existing, mode, "error");
    } finally {
      await this.discardTemp({ tmpPath, label: relPath });
    }
  }
  async matchExistingLargeFile(absPath, existing, expectedMode, hasModeOverride) {
    const before = await (0, import_promises35.lstat)(absPath, { bigint: true });
    if (!before.isFile() || before.size !== BigInt(existing.size)) return void 0;
    const sha = await sha256File(absPath);
    const after = await (0, import_promises35.lstat)(absPath, { bigint: true });
    const sourceMode = Number(after.mode) & 511;
    if (!after.isFile() || before.dev !== after.dev || before.ino !== after.ino || before.size !== after.size || before.mtimeNs !== after.mtimeNs || before.ctimeNs !== after.ctimeNs || before.mode !== after.mode || sha !== existing.sha || !hasModeOverride && sourceMode !== expectedMode) {
      return void 0;
    }
    return {
      mtimeMs: Number(after.mtimeNs) / 1e6,
      size: existing.size,
      sha,
      mode: expectedMode
    };
  }
  // Cache the large file's identity for the next cycle's fast-path, but ONLY when
  // the live file still matches the snapshot we just stored (same size). If it
  // changed under us, drop any cache entry so the next cycle re-checks instead of
  // skipping the file against a now-stale blob.
  async rememberLargeLocalStat(relPath, absPath, sha, size, mode) {
    try {
      const live = await (0, import_promises35.lstat)(absPath);
      if (live.isFile() && live.size === size && (live.mode & 511) === mode) {
        this.localStat.set(relPath, {
          mtimeMs: live.mtimeMs,
          size,
          sha,
          mode
        });
        return;
      }
    } catch {
    }
    this.localStat.delete(relPath);
  }
  async syncSymlink(args) {
    const { manifest, relPath, absPath } = args;
    try {
      const target = await (0, import_promises35.readlink)(absPath);
      const changed = this.manifestStore.setManifestEntry(manifest, relPath, {
        kind: "symlink",
        target
      });
      this.localStat.delete(relPath);
      return changed ? "uploaded" : "unchanged";
    } catch (error4) {
      this.log(`readlink failed ${relPath}: ${errorMessage(error4)}`);
      return "metadata-error";
    }
  }
  async syncCategory(storeId, category) {
    const summary = {
      name: category.name,
      filesScanned: 0,
      filesUploaded: 0,
      bytesUploaded: 0,
      skippedUnchanged: 0,
      removed: 0,
      oversize: 0,
      failures: 0,
      metadataFailures: 0
    };
    const treeExists = category.stageOnly || (0, import_node_fs21.existsSync)(category.absRoot);
    let staged;
    if (category.stage != null && treeExists) {
      try {
        staged = await category.stage();
      } catch (error4) {
        this.log(`stage ${category.name} failed: ${errorMessage(error4)}`);
      }
    }
    try {
      const excludes = (category.excludes ?? []).map(globToRegExp);
      if (category.containsAgentStoreDbs) {
        for (const basename25 of AGENT_STORE_DB_BASENAMES) {
          for (const suffix of ["", ...SQLITE_DB_SIDECAR_SUFFIXES]) {
            excludes.push(globToRegExp(`${category.relPrefix}/**/${basename25}${suffix}`));
          }
          excludes.push(globToRegExp(`${category.relPrefix}/**/${basename25}.corrupt-*`));
          excludes.push(globToRegExp(`${category.relPrefix}/**/${basename25}.replacement*`));
          excludes.push(globToRegExp(`${category.relPrefix}/**/${basename25}.pending`));
        }
      }
      const seen = /* @__PURE__ */ new Set();
      const manifest = await this.manifestStore.loadManifest(storeId);
      const ignore4 = category.ignore?.();
      const candidates = [];
      let walkComplete = true;
      if (!category.stageOnly && treeExists) {
        const shouldSkipDir = ignore4 ? (relDir) => {
          if (!ignore4.canPruneDir(relDir)) return false;
          summary.prunedDirs = (summary.prunedDirs ?? 0) + 1;
          return true;
        } : void 0;
        for await (const node of walkNodes(category.absRoot, shouldSkipDir)) {
          if (node.kind === "readdir-error") {
            walkComplete = false;
            tallyMetadataFailure(summary);
            continue;
          }
          const absPath = node.absPath;
          const markerPath = this.deps.hydrationHandoffMarkerPath;
          if (markerPath != null && (absPath === markerPath || absPath.startsWith(`${markerPath}.`) && absPath.endsWith(".tmp"))) {
            continue;
          }
          const relUnderRoot = (0, import_node_path49.relative)(category.absRoot, absPath).split(import_node_path49.sep).join("/");
          const relPath = `${category.relPrefix}/${relUnderRoot}`;
          if (excludes.some((re3) => re3.test(relPath))) continue;
          if (relPath.includes(BOX_STORE_SNAPSHOT_TMP_SUFFIX) || relPath.includes(BOX_STORE_RESTORE_TMP_SUFFIX)) {
            continue;
          }
          let fileStat;
          try {
            fileStat = await (0, import_promises35.lstat)(absPath);
          } catch {
            seen.add(relPath);
            tallyMetadataFailure(summary);
            continue;
          }
          if (!fileStat.isFile() && !fileStat.isSymbolicLink()) {
            seen.add(relPath);
            tallyMetadataFailure(summary);
            continue;
          }
          if (ignore4?.ignores(relUnderRoot)) {
            summary.excludedFiles = (summary.excludedFiles ?? 0) + 1;
            summary.excludedBytes = (summary.excludedBytes ?? 0) + fileStat.size;
            continue;
          }
          seen.add(relPath);
          candidates.push({
            relPath,
            absPath,
            fileStat,
            nodeKind: fileStat.isSymbolicLink() ? "symlink" : "file"
          });
        }
      }
      if (ignore4 != null && ((summary.prunedDirs ?? 0) > 0 || (summary.excludedFiles ?? 0) > 0)) {
        this.log(
          `${category.name} ignore: pruned ${summary.prunedDirs ?? 0} dirs, excluded ${summary.excludedFiles ?? 0} files (${summary.excludedBytes ?? 0}B)`
        );
      }
      for (const file2 of staged?.files ?? []) {
        let fileStat;
        try {
          fileStat = await (0, import_promises35.lstat)(file2.absPath);
        } catch {
          tallyMetadataFailure(summary);
          continue;
        }
        if (!fileStat.isFile()) {
          tallyMetadataFailure(summary);
          continue;
        }
        seen.add(file2.relPath);
        candidates.push({
          relPath: file2.relPath,
          absPath: file2.absPath,
          fileStat,
          nodeKind: "file",
          modeOverride: file2.mode,
          bypassStatCache: true
        });
      }
      await this.uploadCandidates(storeId, manifest, candidates, summary);
      summary.failures += staged?.skipped ?? 0;
      if (!category.stageOnly && walkComplete) {
        for (const relPath of [...manifest.keys()]) {
          if (!relPath.startsWith(`${category.relPrefix}/`)) continue;
          if (excludes.some((re3) => re3.test(relPath))) continue;
          if (seen.has(relPath)) continue;
          this.manifestStore.deleteManifestEntry(manifest, relPath);
          this.localStat.delete(relPath);
          summary.removed += 1;
        }
      }
      return summary;
    } finally {
      await staged?.cleanup().catch((error4) => {
        this.log(`stage cleanup ${category.name} failed: ${errorMessage(error4)}`);
      });
    }
  }
  // Upload a category's candidate files with BOUNDED concurrency (was a serial
  // walk — the per-file presign + PUT round-trip dominates and the files are
  // independent, so the serial seed of a multi-GB box took minutes). Large files
  // (streamed) run at a lower fan-out than the many small files so concurrent
  // reads can't exhaust the box's RAM. The summary mutations are safe because
  // each runs synchronously after an await — single-threaded JS never interleaves
  // a read-modify-write — and syncFile catches its OWN errors (returns "error"
  // rather than throwing), so the fan-out processes EVERY candidate exactly as
  // the serial loop did.
  async uploadCandidates(storeId, manifest, candidates, summary) {
    const small = [];
    const large = [];
    for (const candidate of candidates) {
      (candidate.nodeKind === "file" && candidate.fileStat.size >= this.largeObjectThreshold ? large : small).push(candidate);
    }
    const upload = async (candidate) => {
      let fileStat;
      try {
        fileStat = await (0, import_promises35.lstat)(candidate.absPath);
      } catch {
        tallyMetadataFailure(summary);
        return;
      }
      summary.filesScanned += 1;
      if (fileStat.isSymbolicLink()) {
        const outcome2 = await this.syncSymlink({
          manifest,
          relPath: candidate.relPath,
          absPath: candidate.absPath
        });
        tallyFileOutcome(summary, outcome2, 0);
        return;
      }
      if (!fileStat.isFile()) {
        tallyMetadataFailure(summary);
        return;
      }
      const outcome = await this.syncFile(
        storeId,
        manifest,
        candidate.relPath,
        candidate.absPath,
        {
          mtimeMs: fileStat.mtimeMs,
          size: fileStat.size,
          mode: fileStat.mode
        },
        candidate.bypassStatCache === true,
        candidate.modeOverride
      );
      tallyFileOutcome(summary, outcome, fileStat.size);
    };
    await forEachBounded(small, this.uploadConcurrency, upload);
    await forEachBounded(large, SNAPSHOT_OUT_LARGE_CONCURRENCY, upload);
  }
  async syncPacks(storeId) {
    return this.packPipeline.syncPacks(storeId);
  }
  async download(targetDir, options2 = {}) {
    return this.downloader.download(targetDir, options2);
  }
  async sweepLeakedTemps() {
    const roots = dedupeNestedRoots(
      this.deps.categories.filter((c) => !c.stageOnly).map((c) => c.absRoot)
    );
    let removed = 0;
    for (const root of roots) {
      for await (const node of walkNodes(root)) {
        if (node.kind !== "file") continue;
        const absPath = node.absPath;
        if (!absPath.includes(BOX_STORE_SNAPSHOT_TMP_SUFFIX) && !absPath.includes(BOX_STORE_RESTORE_TMP_SUFFIX)) {
          continue;
        }
        try {
          await (0, import_promises35.unlink)(absPath);
          removed += 1;
        } catch {
          continue;
        }
      }
    }
    return removed;
  }
};
async function* walkNodes(root, shouldSkipDir) {
  async function* walk(dir) {
    let entries;
    try {
      entries = await (0, import_promises35.readdir)(dir, { withFileTypes: true });
    } catch {
      yield { kind: "readdir-error" };
      return;
    }
    for (const entry of entries) {
      const abs = (0, import_node_path49.join)(dir, entry.name);
      if (entry.isSymbolicLink()) {
        yield { absPath: abs, kind: "symlink" };
      } else if (entry.isDirectory()) {
        if (shouldSkipDir != null) {
          const relDir = (0, import_node_path49.relative)(root, abs).split(import_node_path49.sep).join("/");
          if (shouldSkipDir(relDir)) continue;
        }
        yield* walk(abs);
      } else if (entry.isFile()) {
        yield { absPath: abs, kind: "file" };
      }
    }
  }
  yield* walk(root);
}
function dedupeNestedRoots(roots) {
  const unique = [...new Set(roots)];
  return unique.filter(
    (root) => !unique.some((other) => other !== root && root.startsWith(`${other}/`))
  );
}

// src/host/extensions/box-store-sync/store-db-capture.ts
var import_node_fs24 = require("node:fs");
var import_promises38 = require("node:fs/promises");
var import_node_path52 = require("node:path");

// src/host/extensions/box-store-sync/store-db-bundle-capture.ts
var import_node_crypto18 = require("node:crypto");
var import_promises36 = require("node:fs/promises");
var import_node_path50 = require("node:path");
var STORE_DB_CAPTURE_FAILURE_PHASE_RANK = {
  capture: 0,
  blob_upload: 1,
  manifest_commit: 2
};
function createStoreDbCaptureTrace() {
  return {
    queueDurationMs: 0,
    captureDurationMs: 0,
    blobUploadDurationMs: 0,
    manifestCommitDurationMs: 0
  };
}
function recordStoreDbCaptureFailure(trace2, phase) {
  if (trace2.failurePhase == null || STORE_DB_CAPTURE_FAILURE_PHASE_RANK[phase] > STORE_DB_CAPTURE_FAILURE_PHASE_RANK[trace2.failurePhase]) {
    trace2.failurePhase = phase;
  }
}
var StoreDbBundleCapture = class {
  now;
  log;
  manifestStore;
  transfer;
  largeObjectThreshold;
  snapshotUpload;
  vacuumInto;
  getWriteGeneration;
  storeDbCaptures;
  // Serializes captures for one agent across the periodic sweep and turn-end
  // path. Different agents still use the existing bounded concurrency.
  agentDbCaptureQueues = /* @__PURE__ */ new Map();
  constructor(args) {
    this.now = args.now;
    this.log = args.log;
    this.manifestStore = args.manifestStore;
    this.transfer = args.transfer;
    this.largeObjectThreshold = args.largeObjectThreshold;
    this.snapshotUpload = args.snapshotUpload;
    this.vacuumInto = args.vacuumInto ?? ((vacuumArgs) => args.snapshotUpload.runVacuumOffThread(vacuumArgs));
    this.getWriteGeneration = args.getWriteGeneration ?? getSandAgentDbWriteGeneration;
    this.storeDbCaptures = args.storeDbCaptures;
  }
  elapsedDurationMs(startedAt) {
    return Math.max(0, this.now() - startedAt);
  }
  // Whether the canonical manifest references the COMPLETE attempted bundle:
  // every member is in the live manifest and none is still awaiting its
  // canonical write. Bundles are manifest-atomic, so a partially published one
  // is not a durable snapshot.
  isAgentDbBundleCommitted(manifest, targets) {
    return this.manifestStore.isLiveManifest(manifest) && targets.length > 0 && targets.every(
      (target) => manifest.has(target.relPath) && !this.manifestStore.uncommittedStoreDbEntries.has(target.relPath)
    );
  }
  // Capture one agent's present SQLite files as a manifest-atomic bundle. Blob
  // uploads remain content-addressed and may safely become unreferenced, but the
  // shared manifest advances only when every file captured successfully. This
  // prevents a fresh store.db root pointer from becoming durable beside a stale
  // conversation-blobs.db after an oversize or failed blob snapshot.
  async captureAgentDbBundle(args) {
    const previous = this.agentDbCaptureQueues.get(args.agentId);
    const queuedAt = previous == null ? void 0 : this.now();
    const operation = (previous ?? Promise.resolve()).then(() => {
      if (queuedAt != null) {
        args.captureTrace.queueDurationMs += this.elapsedDurationMs(queuedAt);
      }
      return this.captureAgentDbBundleUnlocked(args);
    });
    const tail = operation.then(
      () => {
      },
      () => {
      }
    );
    this.agentDbCaptureQueues.set(args.agentId, tail);
    try {
      return await operation;
    } finally {
      if (this.agentDbCaptureQueues.get(args.agentId) === tail) {
        this.agentDbCaptureQueues.delete(args.agentId);
      }
    }
  }
  async captureAgentDbBundleUnlocked(args) {
    const initialIdentity = await this.agentDbBundleIdentity(args);
    if (initialIdentity == null) {
      recordStoreDbCaptureFailure(args.captureTrace, "capture");
      return false;
    }
    const stagedManifest = new Map(args.manifest);
    let complete = true;
    for (const target of args.targets) {
      args.summary.filesScanned += 1;
      try {
        const fileStat = await (0, import_promises36.stat)(target.absPath);
        const result = await this.captureAgentSqliteDb(
          args.storeId,
          stagedManifest,
          target.relPath,
          target.absPath,
          fileStat
        );
        args.captureTrace.captureDurationMs += result.captureDurationMs;
        args.captureTrace.blobUploadDurationMs += result.blobUploadDurationMs;
        if ("failurePhase" in result) {
          recordStoreDbCaptureFailure(args.captureTrace, result.failurePhase);
        }
        tallyFileOutcome(args.summary, result.outcome, target.effectiveSize);
        if (result.outcome === "error" || result.outcome === "oversize") {
          complete = false;
        }
      } catch (error4) {
        this.log(`agent db ${target.relPath} capture failed: ${errorMessage(error4)}`);
        args.summary.failures += 1;
        recordStoreDbCaptureFailure(args.captureTrace, "capture");
        complete = false;
      }
    }
    if (!complete) {
      return false;
    }
    if (await this.agentDbBundleIdentity(args) !== initialIdentity) {
      recordStoreDbCaptureFailure(args.captureTrace, "capture");
      return false;
    }
    const hasAbsentTrackedSibling = initialIdentity.includes(":absent-tracked");
    if (hasAbsentTrackedSibling) {
      for (const target of args.targets) {
        const staged = stagedManifest.get(target.relPath);
        const current = args.manifest.get(target.relPath);
        const contentEqual = staged != null && current != null && isBoxStoreManifestFileEntry(staged) && isBoxStoreManifestFileEntry(current) && staged.sha === current.sha && staged.size === current.size;
        if (!contentEqual) {
          recordStoreDbCaptureFailure(args.captureTrace, "capture");
          return false;
        }
      }
    }
    for (const target of args.targets) {
      const entry = stagedManifest.get(target.relPath);
      if (entry == null) continue;
      if (this.manifestStore.setManifestEntry(args.manifest, target.relPath, entry)) {
        this.manifestStore.uncommittedStoreDbEntries.set(target.relPath, entry);
      }
    }
    return true;
  }
  async agentDbBundleIdentity(args) {
    const blobRecoveryPending = await this.agentHasPendingDbRecovery(args.agentDir);
    if (blobRecoveryPending) return null;
    const targetPaths = new Set(args.targets.map((target) => target.relPath));
    const identities = [];
    for (const basename25 of AGENT_STORE_DB_BASENAMES) {
      const relPath = `${args.relPrefix}/agents/${args.agentId}/${basename25}`;
      let fileStat;
      try {
        fileStat = await (0, import_promises36.stat)((0, import_node_path50.join)(args.agentDir, basename25));
      } catch (error4) {
        if (findSystemErrno(error4) !== "ENOENT") return null;
      }
      const present = fileStat != null;
      if (present !== targetPaths.has(relPath)) return null;
      identities.push(
        fileStat == null ? `${basename25}:${args.manifest.has(relPath) ? "absent-tracked" : "absent"}` : `${basename25}:${fileStat.dev}:${fileStat.ino}:${fileStat.mode & 511}`
      );
    }
    return identities.join("|");
  }
  async agentHasPendingDbRecovery(agentDir) {
    let names3;
    try {
      names3 = await (0, import_promises36.readdir)(agentDir);
    } catch {
      return true;
    }
    for (const name17 of names3) {
      if (name17 === "conversation-blobs.db.pending" || name17.startsWith("conversation-blobs.db.corrupt-") && (name17.endsWith(".intent") || name17.endsWith(".pending"))) {
        return true;
      }
    }
    return false;
  }
  // Capture ONE agent's store.db for an includeStoreDbs cycle as a
  // TRANSACTIONALLY-CONSISTENT snapshot (SQLite VACUUM INTO), with a -wal-aware
  // fast-path so re-capturing an unchanged, already-durable db is cheap.
  //
  // SKIP (return "unchanged", ~two stats, no snapshot) only when the db is PROVABLY
  // unchanged since this host last captured it — isAgentDbDurablyCaptured, whose
  // -wal + write-generation reads mean an idle write living only in the -wal (an
  // unread / last-activity mutation via withAgentDb that never fires a turn-end) is
  // never skipped — a changed db is always re-snapshotted so the stored copy tracks
  // the latest committed state, never a stale one.
  //
  // Otherwise take a fresh snapshot with VACUUM INTO. It opens the source READ-ONLY
  // and copies it inside a read transaction, folding every committed frame (main +
  // -wal) into a self-contained file WITHOUT stopping — or even locking out — a live
  // writer or a live READER holding the -wal. This is the heavy-box "cannot roll" fix
  // (SAND-154): the old checkpoint→copy could not TRUNCATE the -wal under live readers
  // and reported a byte-copy of the un-folded main file as uncaptured, wedging every
  // roll. VACUUM reads the merged view coherently — no checkpoint, no torn read.
  //
  // CONSISTENCY, NOT FRESHNESS: that point-in-time copy is what a make-before-break
  // recreate hydrates from, so once a bundle commits it, the agent is durable EVEN IF
  // a BACKGROUND writer advances the live db afterward (verifyAgentDbsComplete counts
  // a committed bundle durable via capturedThisSweep). Requiring the live db to stay
  // byte-frozen from capture through the end-of-sweep pass is impossible for a box
  // under continuous non-turn writes (agent hydration, memory/labeling, MCP
  // tool-state) and was the store-not-durable wedge (SAND-154): the store already held
  // a valid snapshot every cycle, yet the gate refused it. User-turn writes cannot
  // silently ride this: they are quiesced before the flush (the isBusy gate), so a
  // write that outruns a committed snapshot is background activity whose loss across a
  // user-initiated recreate is acceptable.
  //
  // FAIL CLOSED on a genuine failure: a VACUUM error ("error") or an oversize snapshot
  // never commits its bundle, so the agent stays NOT durable and the swap refuses. The
  // change-signature stamped below still drives the fast-path skip and the
  // provably-unchanged completeness fallback (isAgentDbDurablyCaptured); an unverifiable
  // -wal yields a sentinel (< 0) that never matches, so the signature is dropped.
  async captureAgentSqliteDb(storeId, manifest, relPath, absPath, fileStat) {
    const captureStartedAt = this.now();
    if (await this.isAgentDbDurablyCaptured(relPath, absPath, fileStat, manifest)) {
      return {
        outcome: "unchanged",
        bytesUploaded: 0,
        blobUploadDurationMs: 0,
        captureDurationMs: this.elapsedDurationMs(captureStartedAt)
      };
    }
    if (fileStat.size >= this.largeObjectThreshold && !await this.transfer.hasDiskSpaceForLargeObject(absPath, fileStat.size)) {
      this.log(
        `insufficient disk space for ${relPath} VACUUM snapshot (${fileStat.size}B needed x${LARGE_OBJECT_FREE_SPACE_FACTOR}); deferring to a later cycle`
      );
      return {
        outcome: "error",
        bytesUploaded: 0,
        blobUploadDurationMs: 0,
        failurePhase: "capture",
        captureDurationMs: this.elapsedDurationMs(captureStartedAt)
      };
    }
    const previousCapture = this.storeDbCaptures.get(relPath);
    const capturedGeneration = this.agentDbWriteGeneration({
      relPath,
      absPath
    });
    const capturedWalRef = await this.readWalStat(absPath) ?? {
      size: -1,
      mtimeMs: -1
    };
    const capturedMainStat = await (0, import_promises36.stat)(absPath).catch((error4) => {
      if (findSystemErrno(error4) !== "ENOENT") {
        this.log(`store.db ${relPath} pre-snapshot stat failed: ${errorMessage(error4)}`);
      }
      return void 0;
    });
    const tmpPath = `${absPath}${BOX_STORE_SNAPSHOT_TMP_SUFFIX}${(0, import_node_crypto18.randomBytes)(8).toString("hex")}`;
    let result;
    try {
      await this.vacuumInto({ srcPath: absPath, destPath: tmpPath });
      result = await this.snapshotUpload.uploadAgentDbSnapshot(
        storeId,
        manifest,
        relPath,
        tmpPath,
        fileStat.mode
      );
    } catch (error4) {
      this.log(`store.db ${relPath} snapshot failed; uncaptured: ${errorMessage(error4)}`);
      if (this.storeDbCaptures.get(relPath) === previousCapture) {
        this.storeDbCaptures.delete(relPath);
      }
      result = {
        outcome: "error",
        bytesUploaded: 0,
        blobUploadDurationMs: 0,
        failurePhase: "capture"
      };
    } finally {
      await this.snapshotUpload.discardSnapshotTemp({ tmpPath, label: relPath });
    }
    const outcome = result.outcome;
    if (this.storeDbCaptures.get(relPath) === previousCapture) {
      if (outcome === "uploaded" || outcome === "unchanged") {
        const entry = manifest.get(relPath);
        if (entry != null && isBoxStoreManifestFileEntry(entry) && capturedMainStat != null && capturedWalRef.size >= 0) {
          this.storeDbCaptures.set(relPath, {
            writeGeneration: capturedGeneration,
            mtimeMs: capturedMainStat.mtimeMs,
            size: capturedMainStat.size,
            sha: entry.sha,
            mode: fileStat.mode & 511,
            walSize: capturedWalRef.size,
            walMtimeMs: capturedWalRef.mtimeMs
          });
        } else {
          this.storeDbCaptures.delete(relPath);
        }
      } else {
        this.storeDbCaptures.delete(relPath);
      }
    }
    return {
      ...result,
      // The blob PUT is timed separately, so the capture phase is everything
      // else this helper did (VACUUM snapshot, hashing, freshness checks).
      captureDurationMs: Math.max(
        0,
        this.elapsedDurationMs(captureStartedAt) - result.blobUploadDurationMs
      )
    };
  }
  // The -wal sidecar's identity (size + mtime), `{0,0}` when it is definitely ABSENT
  // (ENOENT — equivalent to empty), or `null` when it could not be stat'd
  // (EACCES/transient) — an unknown state callers must fail closed on.
  async readWalStat(dbPath) {
    try {
      const s3 = await (0, import_promises36.stat)(`${dbPath}-wal`);
      return { size: s3.size, mtimeMs: s3.mtimeMs };
    } catch (error4) {
      if (findSystemErrno(error4) === "ENOENT") return { size: 0, mtimeMs: 0 };
      return null;
    }
  }
  // Whether a store.db's -wal holds NO new committed frames beyond the reference
  // state captured at snapshot time — i.e. the db has not been written since. The
  // snapshot (VACUUM INTO) captured the merged main + -wal view, so a non-empty -wal
  // is NOT proof of an uncaptured write: it is unchanged as long as the -wal is EMPTY
  // now (a live writer's checkpoint folded + truncated its frames) or byte-identical to
  // the reference (the same frames, e.g. a live reader blocked TRUNCATE). A -wal that GREW or
  // otherwise changed signals a NEW commit (in- or cross-process) — stale. An
  // unverifiable -wal (EACCES/transient), or a reference that was itself
  // unverifiable (sentinel size < 0), fails closed. Used by the fast-path (skip an
  // unchanged db) and the completeness durability check, so "skippable" and "counts
  // as durable" can never disagree.
  async walHasNoNewFramesSince(dbPath, ref) {
    if (ref.size < 0) return false;
    const cur = await this.readWalStat(dbPath);
    if (cur === null) return false;
    if (cur.size === 0) return true;
    return cur.size === ref.size && cur.mtimeMs === ref.mtimeMs;
  }
  // Whether a store.db is PROVABLY durable AND unchanged since this host last captured
  // it: present in the durable manifest, its -wal holding NO new frames since capture
  // (empty, or byte-identical to the captured reference — fail closed on an
  // unverifiable -wal), and the signature this host stamped at capture (write
  // generation + mtime + size + sha + mode) still matching the current file. The write
  // generation is bumped on EVERY mutation, so a stale/older manifest entry never
  // passes. SAND-1702: compare durable kind/mode only when the on-store entry carries
  // them; live-file mode drift is still caught by the cached-signature compare against
  // fileStat.
  // A non-empty-but-UNCHANGED -wal is unchanged, not new: a live reader can
  // block a writer's TRUNCATE while every frame is already captured (VACUUM INTO reads
  // the merged main + -wal view), so requiring an EMPTY -wal here would wrongly refuse
  // a fully-durable heavy box its roll. Powers the capture fast-path (skip an unchanged
  // db) and, as the provably-unchanged branch of isAgentDbSnapshotDurable, the
  // completeness pass for a db NOT re-captured this sweep (idle / deferred live-handle);
  // a db captured THIS sweep is durable via capturedThisSweep instead.
  async isAgentDbDurablyCaptured(relPath, absPath, fileStat, manifest) {
    const cached3 = this.storeDbCaptures.get(relPath);
    const durable = manifest.get(relPath);
    return cached3 != null && durable != null && isBoxStoreManifestFileEntry(durable) && cached3.writeGeneration === this.agentDbWriteGeneration({ relPath, absPath }) && cached3.mtimeMs === fileStat.mtimeMs && cached3.size === fileStat.size && cached3.sha === durable.sha && cached3.mode === (fileStat.mode & 511) && (durable.mode === void 0 || durable.mode === cached3.mode) && await this.walHasNoNewFramesSince(absPath, {
      size: cached3.walSize,
      mtimeMs: cached3.walMtimeMs
    });
  }
  // store.db writes have an in-process SandAgentDb generation counter.
  // conversation-blobs.db is owned by a worker thread, so its freshness policy
  // deliberately relies on the main-file and WAL signatures instead.
  agentDbWriteGeneration(args) {
    return args.relPath.endsWith("/store.db") ? this.getWriteGeneration(args.absPath) : 0;
  }
  // Whether an agent db counts DURABLE for the completeness verdict. Two independent
  // ways to qualify, both meaning "the store already holds a consistent snapshot a
  // recreate's copy-in can hydrate this db from":
  //   1. Its bundle COMMITTED a snapshot into the manifest THIS sweep
  //      (capturedThisSweep) and the manifest still holds that entry. VACUUM INTO
  //      produced a transactionally-consistent, self-contained point-in-time copy, so
  //      this stays durable even if a BACKGROUND writer has since advanced the live db
  //      past the snapshot point — the immutable snapshot, not the live db, is what
  //      the swap restores. This is the concurrent-writer fix: a box under continuous
  //      non-turn writes still reports complete instead of wedging on store-not-durable.
  //   2. The live db is PROVABLY UNCHANGED since a prior durable capture
  //      (isAgentDbDurablyCaptured). Covers an idle db and the periodic sweep's
  //      deferred live-handle agents, which are not re-captured this cycle but whose
  //      earlier snapshot is still current.
  // Fails CLOSED otherwise: a genuinely failed capture (VACUUM error / oversize /
  // blob-recovery-pending) never commits its bundle, and a never-captured db (created
  // late, ENOENT-skipped, or deferred-and-since-changed) matches neither branch →
  // NOT durable. User-turn writes cannot silently ride branch 1: they are quiesced
  // before the flush (the isBusy gate), so the only writes that outrun a committed
  // snapshot are background activity, whose loss across a user-initiated recreate is
  // acceptable — and make-before-break keeps the OLD box until the new one hydrates.
  async isAgentDbSnapshotDurable(relPath, absPath, fileStat, manifest, capturedThisSweep) {
    const entry = manifest.get(relPath);
    if (capturedThisSweep.has(relPath) && entry != null && isBoxStoreManifestFileEntry(entry)) {
      return true;
    }
    return this.isAgentDbDurablyCaptured(relPath, absPath, fileStat, manifest);
  }
};

// src/host/extensions/box-store-sync/store-db-snapshot-upload.ts
var import_node_fs23 = require("node:fs");
var import_promises37 = require("node:fs/promises");
var import_node_path51 = require("node:path");
var import_node_url3 = require("node:url");
var import_node_worker_threads = require("node:worker_threads");

// src/host/extensions/box-store-sync/sqlite-snapshot.ts
var import_node_fs22 = require("node:fs");
var import_node_sqlite2 = require("node:sqlite");

// src/shared/node/async.ts
init_scheduling();
function delay3(ms2, signal) {
  return delayWith(realClock, ms2, signal);
}
function delayWith(clock, ms2, signal) {
  return new Promise((resolve30) => {
    if (signal?.aborted === true) {
      resolve30();
      return;
    }
    const onAbort = () => {
      scheduled.dispose();
      resolve30();
    };
    const scheduled = clock.schedule(Number.isFinite(ms2) && ms2 > 0 ? ms2 : 0, () => {
      signal?.removeEventListener("abort", onAbort);
      resolve30();
    });
    signal?.addEventListener("abort", onAbort, { once: true });
  });
}

// src/host/storage/sqlite-busy.ts
var SQLITE_BUSY = 5;
var SQLITE_LOCKED = 6;
function isSqliteBusyError(error4) {
  if (!(error4 instanceof Error)) return false;
  const errcode = error4.errcode;
  if (errcode === SQLITE_BUSY || errcode === SQLITE_LOCKED) return true;
  const message = error4.message.toLowerCase();
  return message.includes("database is locked") || message.includes("database table is locked") || message.includes("database schema is locked");
}
var SQLITE_IOERR = 10;
function isSqliteIoError(error4) {
  if (!(error4 instanceof Error)) return false;
  const errcode = error4.errcode;
  if (typeof errcode === "number" && (errcode & 255) === SQLITE_IOERR) {
    return true;
  }
  const message = error4.message.toLowerCase();
  return message.includes("disk i/o error") || message.includes("short read");
}
var SQLITE_CANTOPEN = 14;
function isSqliteCantOpenError(error4) {
  if (!(error4 instanceof Error)) return false;
  const errcode = error4.errcode;
  if (typeof errcode === "number" && (errcode & 255) === SQLITE_CANTOPEN) {
    return true;
  }
  return error4.message.toLowerCase().includes("unable to open database");
}
var SQLITE_CORRUPT = 11;
var SQLITE_NOTADB = 26;
function isSqliteCorruptError(error4) {
  if (!(error4 instanceof Error)) return false;
  const errcode = error4.errcode;
  if (typeof errcode === "number") {
    const primary = errcode & 255;
    if (primary === SQLITE_CORRUPT || primary === SQLITE_NOTADB) return true;
  }
  const message = error4.message.toLowerCase();
  return message.includes("malformed") || message.includes("is not a database") || message.includes("database disk image");
}
async function retrySqliteBusy(operation, options2 = {}) {
  const attempts = Math.max(1, options2.attempts ?? 5);
  const baseDelayMs = options2.baseDelayMs ?? 100;
  let lastError;
  for (let attempt = 0; attempt < attempts; attempt++) {
    try {
      return await operation();
    } catch (error4) {
      if (!isSqliteBusyError(error4)) throw error4;
      lastError = error4;
      if (attempt < attempts - 1) {
        await delay3(baseDelayMs * 2 ** attempt);
      }
    }
  }
  throw lastError;
}

// src/host/extensions/box-store-sync/sqlite-snapshot.ts
function sqliteVacuumInto(srcPath, destPath, busyTimeoutMs = DB_BUSY_TIMEOUT_MS) {
  const db = new import_node_sqlite2.DatabaseSync(srcPath, { readOnly: true });
  try {
    db.exec(`PRAGMA busy_timeout = ${busyTimeoutMs}`);
    db.exec(`VACUUM INTO '${destPath.replace(/'/g, "''")}'`);
  } finally {
    db.close();
  }
}
var LOCKED_DB_COPY_ATTEMPTS = 3;
function classifySqliteSnapshotFailure(error4, operation, pathStage) {
  const candidate = error4?.errcode;
  const sqliteCode = typeof candidate === "number" && Number.isSafeInteger(candidate) && candidate >= 0 ? candidate : void 0;
  const systemErrno = sqliteCode === void 0 ? findSystemErrno(error4) : void 0;
  const errno = brandedErrno(systemErrno);
  const primarySqliteCode = sqliteCode === void 0 ? void 0 : sqliteCode & 255;
  const isCapacityFailure = systemErrno === "ENOSPC" || systemErrno === "EDQUOT" || primarySqliteCode === 13;
  let resolvedPathStage = pathStage;
  if (operation === "vacuum_into" && isCapacityFailure) {
    resolvedPathStage = "staged_main";
  } else if (operation === "copy_source_sidecars" && isCapacityFailure) {
    resolvedPathStage = "staged_sidecars";
  } else if (operation === "vacuum_into" && (isSqliteBusyError(error4) || isSqliteCorruptError(error4))) {
    resolvedPathStage = "source_main";
  }
  let errorClass = "unknown";
  if (error4 instanceof TypeError) errorClass = "TypeError";
  else if (error4 instanceof RangeError) errorClass = "RangeError";
  else if (error4 instanceof Error) errorClass = "Error";
  let cause = "unknown";
  if (isSqliteBusyError(error4)) cause = "busy";
  else if (isSqliteIoError(error4)) cause = "io";
  else if (isSqliteCorruptError(error4)) cause = "corrupt";
  else if (isSqliteCantOpenError(error4)) cause = "cant_open";
  else if (sqliteCode !== void 0) cause = "sqlite";
  else if (errno !== void 0) cause = "system";
  else if (error4 instanceof Error) cause = "error";
  return {
    operation,
    pathStage: resolvedPathStage,
    cause,
    errorClass,
    ...errno === void 0 ? {} : { errno },
    ...sqliteCode === void 0 ? {} : { sqliteCode }
  };
}
function copyLockedSqliteDb(args) {
  const { srcPath, destPath } = args;
  const readFile32 = args.readFile ?? import_node_fs22.readFileSync;
  let lastFailure = {
    operation: "prepare_staged",
    pathStage: "staged_main",
    cause: "unknown",
    errorClass: "unknown"
  };
  for (let attempt = 1; attempt <= LOCKED_DB_COPY_ATTEMPTS; attempt += 1) {
    let verified = false;
    let attemptFailure;
    let db;
    let operation = "prepare_staged";
    let pathStage = "staged_main";
    try {
      (0, import_node_fs22.rmSync)(destPath, { force: true });
      pathStage = "staged_sidecars";
      for (const suffix of SQLITE_DB_SIDECAR_SUFFIXES) {
        (0, import_node_fs22.rmSync)(`${destPath}${suffix}`, { force: true });
      }
      operation = "read_source_main";
      pathStage = "source_main";
      const mainBytes = readFile32(srcPath);
      operation = "write_staged_main";
      pathStage = "staged_main";
      (0, import_node_fs22.writeFileSync)(destPath, mainBytes);
      operation = "copy_source_sidecars";
      pathStage = "source_and_staged_sidecars";
      for (const suffix of SQLITE_DB_SIDECAR_SUFFIXES) {
        const sidecar = `${srcPath}${suffix}`;
        if ((0, import_node_fs22.existsSync)(sidecar)) (0, import_node_fs22.copyFileSync)(sidecar, `${destPath}${suffix}`);
      }
      operation = "verify_source_stability";
      pathStage = "source_main";
      if (!readFile32(srcPath).equals(mainBytes)) {
        attemptFailure = {
          operation,
          pathStage,
          cause: "source_changed",
          errorClass: "none"
        };
      } else {
        operation = "open_staged";
        pathStage = "staged_main";
        db = new import_node_sqlite2.DatabaseSync(destPath);
        operation = "checkpoint_staged";
        db.exec("PRAGMA wal_checkpoint(TRUNCATE)");
        operation = "set_staged_journal_mode";
        db.exec("PRAGMA journal_mode=DELETE");
        operation = "quick_check_staged";
        const row = db.prepare("PRAGMA quick_check").get();
        verified = row?.quick_check === "ok";
        if (!verified) {
          attemptFailure = {
            operation,
            pathStage,
            cause: "quick_check_failed",
            errorClass: "none"
          };
        }
      }
    } catch (error4) {
      attemptFailure = classifySqliteSnapshotFailure(error4, operation, pathStage);
      verified = false;
    } finally {
      try {
        db?.close();
      } catch (error4) {
        verified = false;
        attemptFailure ??= classifySqliteSnapshotFailure(error4, "close_staged", "staged_main");
      }
      for (const suffix of SQLITE_DB_SIDECAR_SUFFIXES) {
        try {
          (0, import_node_fs22.rmSync)(`${destPath}${suffix}`, { force: true });
        } catch (error4) {
          verified = false;
          attemptFailure ??= classifySqliteSnapshotFailure(
            error4,
            "cleanup_staged",
            "staged_sidecars"
          );
        }
      }
      if (!verified) {
        try {
          (0, import_node_fs22.rmSync)(destPath, { force: true });
        } catch (error4) {
          attemptFailure ??= classifySqliteSnapshotFailure(error4, "cleanup_staged", "staged_main");
        }
      }
    }
    if (verified && attemptFailure === void 0) return true;
    if (attemptFailure !== void 0) lastFailure = attemptFailure;
  }
  args.onFailure?.(lastFailure);
  return false;
}

// src/host/extensions/box-store-sync/store-db-snapshot-upload.ts
var StoreDbSnapshotUpload = class {
  objectStoreProvider;
  now;
  log;
  manifestStore;
  maxObjectBytes;
  largeObjectThreshold;
  // Tri-state cache for the off-thread VACUUM worker: undefined = not yet probed,
  // true = spawned + ran, false = unavailable (missing bundle / spawn error) so we
  // stop trying and use the in-process fallback for the host's lifetime.
  vacuumWorkerAvailable = void 0;
  constructor(args) {
    this.objectStoreProvider = args.objectStoreProvider;
    this.now = args.now;
    this.log = args.log;
    this.manifestStore = args.manifestStore;
    this.maxObjectBytes = args.maxObjectBytes;
    this.largeObjectThreshold = args.largeObjectThreshold;
  }
  objectStore(storeId) {
    return this.objectStoreProvider.forStore(storeId);
  }
  elapsedDurationMs(startedAt) {
    return Math.max(0, this.now() - startedAt);
  }
  // Upload a VACUUM'd store.db snapshot (an immutable, self-contained temp with no
  // sidecars) content-addressed, updating the manifest. The syncFile / syncLargeFile
  // counterpart for a snapshot that CANNOT change under us (VACUUM INTO already
  // isolated it), so it needs none of their live-file race handling: large snapshots
  // STREAM (hash + putFromFile) straight from the ONE temp (no second copy) so a
  // multi-GB store.db never sits whole in the heap; small ones buffer. The
  // large/small decision keys off the SNAPSHOT's true size (re-stat'd here), so a
  // WAL-heavy db routes correctly. Content-addressing means a snapshot whose bytes
  // match the manifest re-uploads nothing ("unchanged"). Never throws — a read/upload
  // failure reads as "error" so the caller fails closed.
  async uploadAgentDbSnapshot(storeId, manifest, relPath, snapshotPath, mode) {
    let size;
    try {
      size = (await (0, import_promises37.stat)(snapshotPath)).size;
    } catch (error4) {
      this.log(`store.db ${relPath} snapshot stat failed: ${errorMessage(error4)}`);
      return {
        outcome: "error",
        bytesUploaded: 0,
        blobUploadDurationMs: 0,
        failurePhase: "capture"
      };
    }
    if (size > this.maxObjectBytes) {
      this.log(`oversize ${relPath}: ${size}B over ${this.maxObjectBytes}B`);
      return {
        outcome: "oversize",
        bytesUploaded: 0,
        blobUploadDurationMs: 0,
        failurePhase: "capture"
      };
    }
    let sha;
    let bytes;
    try {
      if (size >= this.largeObjectThreshold) {
        sha = await sha256File(snapshotPath);
      } else {
        bytes = await (0, import_promises37.readFile)(snapshotPath);
        sha = sha256Hex(bytes);
      }
    } catch (error4) {
      this.log(`read failed ${relPath}: ${errorMessage(error4)}`);
      return {
        outcome: "error",
        bytesUploaded: 0,
        blobUploadDurationMs: 0,
        failurePhase: "capture"
      };
    }
    const entry = {
      kind: "file",
      sha,
      size,
      mode: mode & 511
    };
    const existing = manifest.get(relPath);
    if (existing != null && isBoxStoreManifestFileEntry(existing) && existing.sha === sha && existing.size === size) {
      this.manifestStore.setManifestEntry(manifest, relPath, entry);
      return {
        outcome: "unchanged",
        bytesUploaded: 0,
        blobUploadDurationMs: 0
      };
    }
    const uploadStartedAt = this.now();
    try {
      if (bytes === void 0) {
        await this.objectStore(storeId).putFromFile(
          `${BOX_STORE_BLOBS_PREFIX}/${sha}`,
          snapshotPath,
          sha,
          size
        );
      } else {
        await this.objectStore(storeId).put(
          `${BOX_STORE_BLOBS_PREFIX}/${sha}`,
          bytes,
          // Content-addressed key: create-only idempotent, never a mutable CAS.
          { contentAddressed: true }
        );
      }
    } catch (error4) {
      this.log(`upload failed ${relPath}: ${errorMessage(error4)}`);
      return {
        outcome: "error",
        bytesUploaded: 0,
        blobUploadDurationMs: this.elapsedDurationMs(uploadStartedAt),
        failurePhase: "blob_upload"
      };
    }
    this.manifestStore.setManifestEntry(manifest, relPath, entry);
    return {
      outcome: "uploaded",
      bytesUploaded: size,
      blobUploadDurationMs: this.elapsedDurationMs(uploadStartedAt)
    };
  }
  // Run VACUUM INTO OFF the host event loop, in a worker thread. node:sqlite is
  // synchronous, so a multi-GB VACUUM on the host thread would freeze the gateway
  // (health, in-flight turns) for the whole copy — the exact "Can't reach your
  // computer" stall this store-durability work is fighting. Falls back to an
  // in-process VACUUM when the worker bundle is absent (unit tests, or a build that
  // did not emit it) or cannot spawn, so a worker problem degrades to the pre-existing
  // synchronous behavior rather than a broken flush. A VACUUM error reported BY the
  // worker (it ran and failed — disk full, unreadable) is rethrown, NOT retried
  // in-process: the caller fails closed.
  async runVacuumOffThread(args) {
    const entry = defaultVacuumWorkerEntryPath();
    if (this.vacuumWorkerAvailable === void 0) {
      this.vacuumWorkerAvailable = (0, import_node_fs23.existsSync)(entry);
      if (!this.vacuumWorkerAvailable) {
        this.log(`vacuum worker bundle absent (${entry}); using in-process VACUUM`);
      }
    }
    if (this.vacuumWorkerAvailable) {
      try {
        await runVacuumInWorker({
          entryPath: entry,
          srcPath: args.srcPath,
          destPath: args.destPath,
          busyTimeoutMs: DB_BUSY_TIMEOUT_MS
        });
        return;
      } catch (error4) {
        if (!(error4 instanceof VacuumWorkerUnavailableError)) throw error4;
        this.vacuumWorkerAvailable = false;
        this.log(`vacuum worker unavailable; using in-process VACUUM: ${errorMessage(error4)}`);
      }
    }
    await this.discardSnapshotTemp({ tmpPath: args.destPath, label: "vacuum fallback pre-clean" });
    sqliteVacuumInto(args.srcPath, args.destPath);
  }
  async discardSnapshotTemp(args) {
    try {
      await (0, import_promises37.unlink)(args.tmpPath);
    } catch (error4) {
      if (findSystemErrno(error4) === "ENOENT") return;
      this.log(`temp cleanup failed ${args.label}: ${errorMessage(error4)}`);
    }
  }
};
function defaultVacuumWorkerEntryPath() {
  return (0, import_node_path51.join)(
    (0, import_node_path51.dirname)((0, import_node_url3.fileURLToPath)(__import_meta_url)),
    "extensions/box-store-sync/box-store-vacuum-worker.cjs"
  );
}
var VacuumWorkerUnavailableError = class extends Error {
};
function runVacuumInWorker(args) {
  const { entryPath, srcPath, destPath, busyTimeoutMs } = args;
  return new Promise((resolve30, reject2) => {
    let worker;
    try {
      worker = new import_node_worker_threads.Worker(entryPath);
    } catch (error4) {
      reject2(new VacuumWorkerUnavailableError(errorMessage(error4)));
      return;
    }
    let settled = false;
    const finish = (run) => {
      if (settled) return;
      settled = true;
      void worker.terminate();
      run();
    };
    worker.on(
      "message",
      (msg) => {
        if (msg?.ok === true) finish(resolve30);
        else finish(() => reject2(new Error(msg?.message ?? "vacuum worker reported failure")));
      }
    );
    worker.on(
      "error",
      (error4) => finish(() => reject2(new VacuumWorkerUnavailableError(errorMessage(error4))))
    );
    worker.on(
      "exit",
      (code) => finish(
        () => reject2(
          new VacuumWorkerUnavailableError(`vacuum worker exited (${code}) before completing`)
        )
      )
    );
    worker.postMessage({ srcPath, destPath, busyTimeoutMs });
  });
}

// src/host/extensions/box-store-sync/store-db-capture.ts
function aggregateStoreDbSweepOutcome(summary) {
  if (summary.failures > 0) return "error";
  if (summary.oversize > 0) return "oversize";
  if (summary.filesUploaded > 0) return "uploaded";
  if (summary.filesScanned === 0) return "skipped";
  return "unchanged";
}
var StoreDbCapture = class {
  deps;
  log;
  manifestStore;
  transfer;
  uploadConcurrency;
  largeObjectThreshold;
  hasLiveHandle;
  // The single-writer lock and the clearStore reset latch stay with the
  // facade's lifecycle state; captures read them through these threads.
  ensureWriterLock;
  isStopped;
  snapshotUpload;
  bundleCapture;
  // Per-agent store.db capture signatures (keyed by manifest relPath) powering the
  // idle-capture fast-path. Cleared alongside localStat whenever an agent's
  // store.db leaves the manifest (prune / forget / mid-snapshot delete) so it
  // never pins a deleted agent.
  storeDbCaptures = /* @__PURE__ */ new Map();
  constructor(args) {
    this.deps = args.deps;
    this.log = args.log;
    this.manifestStore = args.manifestStore;
    this.transfer = args.transfer;
    this.uploadConcurrency = args.uploadConcurrency;
    this.largeObjectThreshold = args.largeObjectThreshold;
    this.hasLiveHandle = args.deps.hasLiveHandle ?? hasLiveSandAgentDbHandle;
    this.ensureWriterLock = args.ensureWriterLock;
    this.isStopped = args.isStopped;
    this.snapshotUpload = new StoreDbSnapshotUpload({
      objectStoreProvider: args.deps.objectStoreProvider,
      now: args.now,
      log: args.log,
      manifestStore: args.manifestStore,
      maxObjectBytes: args.maxObjectBytes,
      largeObjectThreshold: args.largeObjectThreshold
    });
    this.bundleCapture = new StoreDbBundleCapture({
      now: args.now,
      log: args.log,
      manifestStore: args.manifestStore,
      transfer: args.transfer,
      largeObjectThreshold: args.largeObjectThreshold,
      snapshotUpload: this.snapshotUpload,
      vacuumInto: args.deps.vacuumInto,
      getWriteGeneration: args.deps.getWriteGeneration,
      storeDbCaptures: this.storeDbCaptures
    });
  }
  // Capture EVERY agent's store.db (a VACUUM INTO snapshot, content-addressed) into
  // the store in one pass — the complete-flush counterpart to the periodic walk, which
  // excludes store.db. Two callers set includeStoreDbs and reach here:
  //   - the pre-recreate handoff flush, so the store is fully durable before a
  //     data-preserving swap (otherwise a box whose only data is an agent's
  //     store.db never becomes durable and the recreate refuses forever); and
  //   - the FREQUENT periodic cycle when the whole box is idle (see
  //     runBoxStoreSyncCycle's `includeStoreDbs: idle`), so an idle agent's
  //     store.db is durable continuously rather than only after a turn-end or a
  //     graceful teardown — the FLEET-WIDE durability backstop against a 24h TTL
  //     reap that kills an unreachable box with no handoff flush.
  // Per agent it runs the -wal-aware fast-path in captureAgentSqliteDb: an unchanged,
  // already-durable store.db costs ~a couple of stats (no re-snapshot / re-hash /
  // re-upload), so riding the frequent idle cycle stays cheap. Best-effort per
  // agent: a single agent's capture failure is logged and tallied, never aborting
  // the others or the cycle. Does NOT save the manifest — the cycle saves it once
  // at the end. Returns a StoreDbSweepResult whose `complete` flag is the honest
  // "every on-disk store.db became durable" signal the pre-recreate swap gate reads
  // (see runAgentStoreDbsSweep / buildSummary / evaluateBoxStoreFlush).
  //
  // `skipLiveHandles` (set only by the frequent periodic idle cycle) skips any
  // agent whose store.db a live SandAgentDb handle currently holds open, deferring
  // it to its own turn-end capture or a later idle cycle — a cost optimization that
  // avoids re-snapshotting a likely-changing live db every idle cycle (VACUUM reads a
  // live-held store coherently, so it is safe, just wasteful). The complete
  // pre-recreate handoff flush leaves it off and captures every agent; VACUUM INTO
  // snapshots a live-held store read-only, taking no lock the writer blocks on.
  //
  // REGRESSION GUARD (#159847): `skipLiveHandles` MUST reach this sweep, whose
  // loop reads it — an earlier wrapper passed only `storeId`, leaving the loop's
  // `skipLiveHandles` reference OUT OF SCOPE and throwing a ReferenceError that
  // crashed the whole store.db flush (the minified bundle renamed the outer param
  // to `skipLiveHandles2`, so the bare inner reference was definitively undefined).
  // The thrown sweep was swallowed by runCycle and the flush still reported ok,
  // uploading a stub store — the actual agent data-loss. Never drop this argument.
  //
  // The single `flush` store.db-capture summary for the whole sweep is fired by
  // runCycle AFTER the manifest save, not here: the sweep's blobs are only a
  // durable SNAPSHOT once the canonical manifest references them, so reporting
  // before the commit was even attempted is what let a post-upload commit
  // failure read as a clean capture.
  async runAgentStoreDbsSweep(storeId, skipLiveHandles) {
    const captureTrace = createStoreDbCaptureTrace();
    const summary = {
      name: "store.db",
      filesScanned: 0,
      filesUploaded: 0,
      bytesUploaded: 0,
      skippedUnchanged: 0,
      removed: 0,
      oversize: 0,
      failures: 0,
      metadataFailures: 0
    };
    const category = this.deps.categories.find((c) => c.containsAgentStoreDbs);
    if (category == null)
      return {
        summary,
        complete: true,
        agentCount: 0,
        capturedThisSweep: /* @__PURE__ */ new Set(),
        captureTrace,
        manifest: void 0
      };
    const agentsRoot = (0, import_node_path52.join)(category.absRoot, "agents");
    let roster;
    try {
      roster = await (0, import_promises38.readdir)(agentsRoot, { withFileTypes: true });
    } catch (error4) {
      const complete2 = findSystemErrno(error4) === "ENOENT";
      if (!complete2) recordStoreDbCaptureFailure(captureTrace, "capture");
      return {
        summary,
        complete: complete2,
        agentCount: 0,
        capturedThisSweep: /* @__PURE__ */ new Set(),
        captureTrace,
        manifest: void 0
      };
    }
    const manifest = await this.manifestStore.loadManifest(storeId);
    const bundles = [];
    for (const entry of roster) {
      if (!entry.isDirectory()) continue;
      const targets = [];
      let bundleBlocked = false;
      const blobRecoveryPending = await this.bundleCapture.agentHasPendingDbRecovery(
        (0, import_node_path52.join)(agentsRoot, entry.name)
      );
      if (blobRecoveryPending) {
        summary.failures += 1;
        recordStoreDbCaptureFailure(captureTrace, "capture");
        continue;
      }
      for (const basename25 of AGENT_STORE_DB_BASENAMES) {
        const relPath = `${category.relPrefix}/agents/${entry.name}/${basename25}`;
        const absPath = (0, import_node_path52.join)(agentsRoot, entry.name, basename25);
        let fileStat;
        try {
          fileStat = await (0, import_promises38.stat)(absPath);
        } catch (error4) {
          if (findSystemErrno(error4) === "ENOENT") {
          } else {
            this.log(`agent db ${relPath} stat failed: ${errorMessage(error4)}`);
            summary.failures += 1;
            recordStoreDbCaptureFailure(captureTrace, "capture");
            bundleBlocked = true;
          }
          continue;
        }
        const walStat = await this.bundleCapture.readWalStat(absPath);
        const effectiveSize = fileStat.size + (walStat != null && walStat.size > 0 ? walStat.size : 0);
        targets.push({ relPath, absPath, effectiveSize });
      }
      if (bundleBlocked) continue;
      if (targets.length === 0) continue;
      const storeTarget = targets.find((target) => target.relPath.endsWith("/store.db"));
      if (skipLiveHandles && storeTarget != null && this.hasLiveHandle(storeTarget.absPath)) {
        continue;
      }
      bundles.push({
        agentId: entry.name,
        targets,
        effectiveSize: targets.reduce((total, target) => total + target.effectiveSize, 0)
      });
    }
    const bySizeDesc = (a, b2) => b2.effectiveSize - a.effectiveSize;
    const large = bundles.filter((bundle) => bundle.effectiveSize >= this.largeObjectThreshold).sort(bySizeDesc);
    const small = bundles.filter((bundle) => bundle.effectiveSize < this.largeObjectThreshold).sort(bySizeDesc);
    let agentCount = 0;
    const capturedThisSweep = /* @__PURE__ */ new Set();
    const capture = async (bundle) => {
      agentCount += 1;
      const failuresBefore = summary.failures;
      const oversizeBefore = summary.oversize;
      let committed = false;
      try {
        committed = await this.bundleCapture.captureAgentDbBundle({
          agentId: bundle.agentId,
          agentDir: (0, import_node_path52.join)(agentsRoot, bundle.agentId),
          relPrefix: category.relPrefix,
          storeId,
          manifest,
          targets: bundle.targets,
          summary,
          captureTrace
        });
      } catch (error4) {
        this.log(`agent db bundle ${bundle.agentId} capture failed: ${errorMessage(error4)}`);
        recordStoreDbCaptureFailure(captureTrace, "capture");
      }
      if (committed) {
        for (const target of bundle.targets) {
          capturedThisSweep.add(target.relPath);
        }
      } else if (summary.failures === failuresBefore && summary.oversize === oversizeBefore) {
        summary.failures += 1;
        recordStoreDbCaptureFailure(captureTrace, "capture");
      }
    };
    await forEachBounded(large, SNAPSHOT_OUT_LARGE_CONCURRENCY, capture);
    await forEachBounded(small, this.uploadConcurrency, capture);
    const complete = await this.verifyAgentDbsComplete(
      agentsRoot,
      category.relPrefix,
      manifest,
      capturedThisSweep
    );
    return {
      summary,
      complete,
      agentCount,
      capturedThisSweep,
      captureTrace,
      manifest
    };
  }
  // The SINGLE AUTHORITATIVE completeness verdict for a store.db sweep. Rather than
  // incrementally tracking "uncaptured" as TOCTOU variants keep surfacing (a
  // late-appearing file, an ENOENT-then-exists roster entry, a dir added under the
  // sweep, a stale manifest entry), re-derive it from the CURRENT on-disk state in ONE
  // pass at the very end: re-readdir the roster and require every present agent db to
  // be durable via isAgentDbSnapshotDurable. Every one of those TOCTOU variants fails
  // that check by construction → NOT complete (fail safe). Only a DEFINITELY-absent db
  // (ENOENT) is "nothing to capture". A store that appears AFTER this pass is the
  // irreducible snapshot-of-a-live-tree tail. Fails closed: a non-ENOENT readdir/stat
  // error (can't enumerate/verify who exists) → NOT complete.
  //
  // `capturedThisSweep` carries the relPaths whose bundle committed a consistent
  // snapshot into the manifest this cycle. Those count durable EVEN IF a BACKGROUND
  // writer has advanced the live db since (see isAgentDbSnapshotDurable) — the fix for
  // the wedge where a healthy box under continuous non-turn writes (agent hydration,
  // memory/labeling, MCP tool-state) could never satisfy a live-db-must-match gate and
  // was permanently refused "Update Grok Bot's Computer" with store-not-durable.
  async verifyAgentDbsComplete(agentsRoot, relPrefix, manifest, capturedThisSweep) {
    let entries;
    try {
      entries = await (0, import_promises38.readdir)(agentsRoot, { withFileTypes: true });
    } catch (error4) {
      return findSystemErrno(error4) === "ENOENT";
    }
    for (const entry of entries) {
      if (!entry.isDirectory()) continue;
      const blobRecoveryPending = await this.bundleCapture.agentHasPendingDbRecovery(
        (0, import_node_path52.join)(agentsRoot, entry.name)
      );
      if (blobRecoveryPending) return false;
      for (const basename25 of AGENT_STORE_DB_BASENAMES) {
        const relPath = `${relPrefix}/agents/${entry.name}/${basename25}`;
        const absPath = (0, import_node_path52.join)(agentsRoot, entry.name, basename25);
        let fileStat;
        try {
          fileStat = await (0, import_promises38.stat)(absPath);
        } catch (error4) {
          if (findSystemErrno(error4) === "ENOENT") continue;
          return false;
        }
        if (!await this.bundleCapture.isAgentDbSnapshotDurable(
          relPath,
          absPath,
          fileStat,
          manifest,
          capturedThisSweep
        )) {
          return false;
        }
      }
    }
    return true;
  }
  // Removes excluded database entries for agents whose whole directory is gone,
  // so deleted agents cannot be resurrected by copy-in. Individual missing files
  // are retained because corrupt-open recovery temporarily renames the live DB.
  // Handles two shapes:
  //   - a top-level agent whose whole `agents/<id>/` folder is gone, and
  //   - a LEGACY nested group-member entry (`<roomId>/members/<memberId>/store.db`)
  //     written by a pre-unification host: group turns now run on each member's own
  //     store.db and the host deletes leftover members/ dirs on start, so every
  //     nested entry is orphaned by definition and is pruned unconditionally —
  //     otherwise a recreate's copy-in would keep restoring directories nothing
  //     reads.
  // Fails SAFE on the top level: a readdir error leaves the manifest untouched
  // rather than pruning every store.db off a transient blip.
  async pruneMissingAgentStoreDbs(storeId) {
    const category = this.deps.categories.find((c) => c.containsAgentStoreDbs);
    if (category == null) return 0;
    const agentsRoot = (0, import_node_path52.join)(category.absRoot, "agents");
    let existing;
    try {
      const entries = await (0, import_promises38.readdir)(agentsRoot, { withFileTypes: true });
      existing = new Set(entries.filter((entry) => entry.isDirectory()).map((entry) => entry.name));
    } catch {
      return 0;
    }
    const manifest = await this.manifestStore.loadManifest(storeId);
    const prefix = `${category.relPrefix}/agents/`;
    let removed = 0;
    for (const relPath of [...manifest.keys()]) {
      if (!relPath.startsWith(prefix)) continue;
      const fileName = relPath.slice(relPath.lastIndexOf("/") + 1);
      if (AGENT_STORE_DB_BASENAMES.some((name17) => fileName.startsWith(`${name17}.corrupt-`)) || AGENT_STORE_DB_BASENAMES.some(
        (name17) => SQLITE_DB_SIDECAR_SUFFIXES.some((suffix2) => fileName === `${name17}${suffix2}`)
      ) || AGENT_STORE_DB_BASENAMES.some(
        (name17) => fileName === `${name17}.pending` || fileName.startsWith(`${name17}.replacement`)
      )) {
        this.manifestStore.deleteManifestEntry(manifest, relPath);
        this.transfer.localStat.delete(relPath);
        this.storeDbCaptures.delete(relPath);
        removed += 1;
        continue;
      }
      const basename25 = AGENT_STORE_DB_BASENAMES.find((name17) => relPath.endsWith(`/${name17}`));
      if (basename25 == null) continue;
      const suffix = `/${basename25}`;
      const rest = relPath.slice(prefix.length, relPath.length - suffix.length);
      const topId = rest.split("/")[0] ?? "";
      if (topId.length === 0) continue;
      const isGone = !existing.has(topId) || rest.includes("/");
      if (!isGone) continue;
      this.manifestStore.deleteManifestEntry(manifest, relPath);
      this.transfer.localStat.delete(relPath);
      this.storeDbCaptures.delete(relPath);
      removed += 1;
    }
    if (removed > 0) {
      this.log(`pruned ${removed} agent db entries for deleted files/agents`);
    }
    return removed;
  }
  // The turn-end capture body, returning the per-file outcome plus the tally,
  // phase accounting, canonical publication state, and resolved store id the
  // capture summary reports. The tally and store id are hoisted OUT of the try
  // so a failure — most importantly a manifest commit that fails on blobs that
  // already uploaded — reports the work that really succeeded instead of
  // flattening it to zero bytes. Never throws (a thrown capture reads as
  // "error").
  async runAgentStoreDbSnapshot(agentId) {
    const summary = {
      name: "store.db",
      filesScanned: 0,
      filesUploaded: 0,
      bytesUploaded: 0,
      skippedUnchanged: 0,
      removed: 0,
      oversize: 0,
      failures: 0,
      metadataFailures: 0
    };
    const captureTrace = createStoreDbCaptureTrace();
    let storeId = null;
    const finish = (outcome, isCommitted) => ({
      outcome,
      summary,
      captureTrace,
      isCommitted,
      storeId
    });
    if (this.isStopped()) return finish("skipped", false);
    const category = this.deps.categories.find((c) => c.containsAgentStoreDbs);
    if (category == null) return finish("skipped", false);
    const agentDir = (0, import_node_path52.join)(category.absRoot, "agents", agentId);
    if (!AGENT_STORE_DB_BASENAMES.some((basename25) => (0, import_node_fs24.existsSync)((0, import_node_path52.join)(agentDir, basename25)))) {
      return finish("skipped", false);
    }
    try {
      if (!await this.ensureWriterLock()) {
        return finish("skipped", false);
      }
      storeId = await this.deps.resolveStoreId();
      const manifest = await this.manifestStore.loadManifest(storeId);
      let manifestChanged = false;
      const targets = [];
      let bundleBlocked = false;
      const blobRecoveryPending = await this.bundleCapture.agentHasPendingDbRecovery(agentDir);
      if (blobRecoveryPending) {
        summary.failures += 1;
        recordStoreDbCaptureFailure(captureTrace, "capture");
        bundleBlocked = true;
      }
      for (const basename25 of AGENT_STORE_DB_BASENAMES) {
        const absPath = (0, import_node_path52.join)(agentDir, basename25);
        const relPath = `${category.relPrefix}/agents/${agentId}/${basename25}`;
        let fileStat;
        try {
          fileStat = await (0, import_promises38.stat)(absPath);
        } catch (error4) {
          if (findSystemErrno(error4) === "ENOENT") {
          } else {
            this.log(`agent db ${relPath} stat failed: ${errorMessage(error4)}`);
            summary.failures += 1;
            recordStoreDbCaptureFailure(captureTrace, "capture");
            bundleBlocked = true;
          }
          continue;
        }
        const walStat = await this.bundleCapture.readWalStat(absPath);
        const effectiveSize = fileStat.size + (walStat != null && walStat.size > 0 ? walStat.size : 0);
        targets.push({ relPath, absPath, effectiveSize });
      }
      let bundleCommitted = false;
      if (!bundleBlocked && targets.length > 0) {
        const failuresBefore = summary.failures;
        const oversizeBefore = summary.oversize;
        const targetEntriesBeforeCapture = new Map(
          targets.map((target) => [target.relPath, manifest.get(target.relPath)])
        );
        bundleCommitted = await this.bundleCapture.captureAgentDbBundle({
          agentId,
          agentDir,
          relPrefix: category.relPrefix,
          storeId,
          manifest,
          targets,
          summary,
          captureTrace
        });
        if (bundleCommitted) {
          manifestChanged = targets.some(
            (target) => !boxStoreManifestEntriesEqual(
              targetEntriesBeforeCapture.get(target.relPath),
              manifest.get(target.relPath)
            )
          );
        } else if (summary.failures === failuresBefore && summary.oversize === oversizeBefore) {
          summary.failures += 1;
          recordStoreDbCaptureFailure(captureTrace, "capture");
        }
      }
      try {
        await (0, import_promises38.stat)(agentDir);
      } catch (error4) {
        if (findSystemErrno(error4) === "ENOENT") {
          for (const basename25 of AGENT_STORE_DB_BASENAMES) {
            const relPath = `${category.relPrefix}/agents/${agentId}/${basename25}`;
            if (this.manifestStore.deleteManifestEntry(manifest, relPath)) {
              this.transfer.localStat.delete(relPath);
              this.storeDbCaptures.delete(relPath);
              summary.removed += 1;
              manifestChanged = true;
            }
          }
        }
      }
      if (manifestChanged || summary.failures > 0) {
        try {
          await this.manifestStore.saveManifest(storeId, {
            isForced: summary.failures > 0,
            captureTrace
          });
        } catch (error4) {
          recordStoreDbCaptureFailure(captureTrace, "manifest_commit");
          throw error4;
        }
      }
      if (targets.some((target) => this.manifestStore.uncommittedStoreDbEntries.has(target.relPath))) {
        await this.manifestStore.writeQueue;
      }
      const outcome = aggregateStoreDbSweepOutcome(summary);
      const isCommitted = bundleCommitted && (outcome === "uploaded" || outcome === "unchanged") && this.bundleCapture.isAgentDbBundleCommitted(manifest, targets);
      if (!isCommitted && (outcome === "uploaded" || outcome === "unchanged")) {
        recordStoreDbCaptureFailure(captureTrace, "manifest_commit");
        return finish("error", false);
      }
      if (outcome === "uploaded") this.log(`agent db bundle ${agentId} uploaded`);
      return finish(outcome, isCommitted);
    } catch (error4) {
      this.log(`store.db ${agentId} failed: ${errorMessage(error4)}`);
      recordStoreDbCaptureFailure(captureTrace, "capture");
      return finish("error", false);
    }
  }
};
function boxStoreDbCaptureTelemetry(summary) {
  return {
    level: summary.outcome === "error" || summary.outcome === "skipped" ? "warn" : "info",
    metadata: {
      outcome: summary.outcome,
      trigger: summary.trigger,
      failure_phase: summary.failurePhase,
      committed: String(summary.isCommitted),
      agent_count: String(summary.agentCount),
      files_scanned: String(summary.filesScanned),
      files_uploaded: String(summary.filesUploaded),
      bytes: String(summary.bytes),
      duration_ms: String(summary.durationMs),
      queue_duration_ms: String(summary.queueDurationMs),
      capture_duration_ms: String(summary.captureDurationMs),
      blob_upload_duration_ms: String(summary.blobUploadDurationMs),
      manifest_commit_duration_ms: String(summary.manifestCommitDurationMs),
      store_id: summary.storeId ?? void 0
    }
  };
}

// src/host/extensions/box-store-sync/box-store-sync.ts
var DEFAULT_MAX_OBJECT_BYTES = 32 * 1024 * 1024 * 1024;
var DEFAULT_COPY_IN_CONCURRENCY = 128;
var DEFAULT_SNAPSHOT_OUT_CONCURRENCY = 8;
var LARGE_OBJECT_THRESHOLD_BYTES = 64 * 1024 * 1024;
var DOWNLOAD_IN_FLIGHT_BYTE_BUDGET = 256 * 1024 * 1024;
var BoxStoreSync = class {
  constructor(deps) {
    this.deps = deps;
    const maxObjectBytes = deps.maxObjectBytes ?? DEFAULT_MAX_OBJECT_BYTES;
    const downloadConcurrency = Math.max(
      1,
      deps.downloadConcurrency ?? DEFAULT_COPY_IN_CONCURRENCY
    );
    const uploadConcurrency = Math.max(
      1,
      deps.uploadConcurrency ?? DEFAULT_SNAPSHOT_OUT_CONCURRENCY
    );
    const largeObjectThreshold = Math.max(
      1,
      deps.largeObjectThresholdBytes ?? LARGE_OBJECT_THRESHOLD_BYTES
    );
    const downloadByteBudget = Math.max(
      1,
      deps.downloadInFlightByteBudgetBytes ?? DOWNLOAD_IN_FLIGHT_BYTE_BUDGET
    );
    this.now = deps.now ?? Date.now;
    this.log = deps.log ?? ((message) => console.log(`[box-store-sync] ${message}`));
    this.manifestStore = new BoxStoreManifestStore({
      deps,
      now: this.now,
      log: this.log,
      isDisposed: () => this.disposed
    });
    this.transfer = new BoxStoreTransfer({
      deps,
      now: this.now,
      log: this.log,
      manifestStore: this.manifestStore,
      maxObjectBytes,
      downloadConcurrency,
      uploadConcurrency,
      largeObjectThreshold,
      downloadByteBudget,
      getFlushWaiters: () => this.flushWaiters
    });
    this.storeDbCapture = new StoreDbCapture({
      deps,
      now: this.now,
      log: this.log,
      manifestStore: this.manifestStore,
      transfer: this.transfer,
      maxObjectBytes,
      uploadConcurrency,
      largeObjectThreshold,
      ensureWriterLock: () => this.ensureWriterLock(),
      isStopped: () => this.stopped
    });
  }
  deps;
  manifestStore;
  transfer;
  storeDbCapture;
  now;
  log;
  writerLock;
  pendingStoreDb = /* @__PURE__ */ new Map();
  cycleInFlight = false;
  // How many waitForInFlight callers (the pre-swap handoff flush, the cookie
  // watcher's session flush) are currently blocked on the in-flight cycle.
  // The pack maintenance round polls this and YIELDS — aborts before its
  // index write — so budgeted flushes never wait behind gigabytes of pack
  // streaming (spec §4.5: maintenance stays off the interactive path).
  flushWaiters = 0;
  // The currently-running cycle, so a must-run flush (waitForInFlight) can await it
  // and then run instead of coalescing away — a pre-swap flush returning success
  // must imply a fresh capture actually happened. Always set/cleared together with
  // cycleInFlight (no await between), so cycleInFlight ⟺ inFlight !== undefined.
  inFlight;
  disposed = false;
  // Set by clearStore (reset): once stopped, no further snapshot ever writes the
  // manifest, so a dying box can't re-seed the store between its clear and its
  // teardown.
  stopped = false;
  get manifestV2Enabled() {
    return this.manifestStore.isManifestV2Enabled;
  }
  enrollManifestV2() {
    this.manifestStore.enrollManifestV2();
  }
  objectStore(storeId) {
    return this.deps.objectStoreProvider.forStore(storeId);
  }
  elapsedDurationMs(startedAt) {
    return Math.max(0, this.now() - startedAt);
  }
  // Acquires (once) the single-writer lock so a lingering old host can't clobber
  // the box store concurrently. Returns false when another live writer holds it,
  // in which case the cycle skips all writes. Re-attempted each cycle until held,
  // so a transient hold resolves on its own.
  async ensureWriterLock() {
    if (this.writerLock != null) return true;
    const acquire = this.deps.acquireWriterLock ?? defaultAcquireWriterLock;
    const lockPath = this.deps.lockPath;
    if (lockPath == null) return true;
    try {
      const lock = await acquire({
        lockPath,
        windowId: this.deps.windowId ?? `box-store-${process.pid}`
      });
      if (lock == null) return false;
      this.writerLock = lock;
      return true;
    } catch (error4) {
      this.log(`writer lock error: ${errorMessage(error4)}`);
      return false;
    }
  }
  // One full snapshot-out cycle across the durable set. `includeIdleOnly` adds the
  // idle-only trees (chrome-profile) — the caller passes it only when the box is
  // idle. `includeStoreDbs` additionally captures every agent's store.db, which the
  // periodic walk excludes (store.db rides the turn-end path); a handoff flush
  // (pre-recreate) sets it so the store is COMPLETE before the swap. Best-effort
  // and single-flighted: it never throws into the caller and overlapping cycles
  // coalesce.
  async snapshotNow(options2 = {}) {
    if (this.stopped) {
      return this.emptyCycle("stopped", this.now());
    }
    if (this.cycleInFlight) {
      if (!options2.waitForInFlight) {
        return this.emptyCycle("in-flight", this.now());
      }
      this.flushWaiters += 1;
      try {
        while (this.cycleInFlight) {
          await Promise.allSettled([this.inFlight]);
        }
      } finally {
        this.flushWaiters -= 1;
      }
    }
    this.cycleInFlight = true;
    const run = this.runCycle(options2);
    this.inFlight = run;
    try {
      return await run;
    } finally {
      this.cycleInFlight = false;
      this.inFlight = void 0;
    }
  }
  // One snapshot-out cycle body (guarded by snapshotNow's single-flight). Never
  // throws into the caller: a thrown cycle is reported as a failed empty cycle.
  async runCycle(options2) {
    const start = this.now();
    let storeDbCapture;
    let isStoreDbCaptureReported = false;
    try {
      if (!await this.ensureWriterLock()) {
        return this.report(this.emptyCycle("locked", start));
      }
      const storeId = await this.deps.resolveStoreId();
      const categories = [];
      for (const category of this.deps.categories) {
        if (options2.chromeSessionOnly && !category.stageOnly) continue;
        if (category.idleOnly && !options2.includeIdleOnly) continue;
        try {
          categories.push(await this.transfer.syncCategory(storeId, category));
        } catch (error4) {
          this.log(`category ${category.name} failed: ${errorMessage(error4)}`);
          categories.push({
            name: category.name,
            filesScanned: 0,
            filesUploaded: 0,
            bytesUploaded: 0,
            skippedUnchanged: 0,
            removed: 0,
            oversize: 0,
            failures: 1,
            metadataFailures: 0
          });
        }
      }
      await this.storeDbCapture.pruneMissingAgentStoreDbs(storeId);
      let storeDbComplete = false;
      let capturedThisSweep = /* @__PURE__ */ new Set();
      if (options2.includeStoreDbs) {
        const startedAt = this.now();
        let sweep;
        try {
          sweep = await this.storeDbCapture.runAgentStoreDbsSweep(
            storeId,
            options2.skipLiveHandleStoreDbs === true
          );
        } catch (error4) {
          this.log(`store.db flush failed: ${errorMessage(error4)}`);
          const captureTrace = createStoreDbCaptureTrace();
          recordStoreDbCaptureFailure(captureTrace, "capture");
          sweep = {
            summary: {
              name: "store.db",
              filesScanned: 0,
              filesUploaded: 0,
              bytesUploaded: 0,
              skippedUnchanged: 0,
              removed: 0,
              oversize: 0,
              failures: 1,
              metadataFailures: 0
            },
            complete: false,
            agentCount: 0,
            capturedThisSweep: /* @__PURE__ */ new Set(),
            captureTrace,
            manifest: void 0
          };
        }
        storeDbCapture = { startedAt, storeId, sweep };
        categories.push(sweep.summary);
        storeDbComplete = sweep.complete;
        capturedThisSweep = sweep.capturedThisSweep;
      }
      const prunedAfterSweep = await this.storeDbCapture.pruneMissingAgentStoreDbs(storeId);
      if (options2.includeStoreDbs && storeDbComplete && prunedAfterSweep > 0) {
        const category = this.deps.categories.find((candidate) => candidate.containsAgentStoreDbs);
        if (category != null) {
          storeDbComplete = await this.storeDbCapture.verifyAgentDbsComplete(
            (0, import_node_path53.join)(category.absRoot, "agents"),
            category.relPrefix,
            await this.manifestStore.loadManifest(storeId),
            capturedThisSweep
          );
        }
      }
      const markerPath = this.deps.hydrationHandoffMarkerPath;
      const promoteFullyHydrated = markerPath != null && (0, import_node_fs25.existsSync)(markerPath) && options2.includeIdleOnly === true && options2.includeStoreDbs === true && storeDbComplete && categories.every((category) => category.failures === 0 && category.oversize === 0);
      const hasCycleFailures = categories.some(
        (category) => category.failures > 0 || category.oversize > 0
      );
      try {
        await this.manifestStore.saveManifest(storeId, {
          acceptMatchingCanonicalOnConflict: options2.acceptMatchingCanonicalOnConflict === true,
          isForced: hasCycleFailures,
          hydrationUpdate: promoteFullyHydrated ? "promote-complete" : void 0,
          captureTrace: storeDbCapture?.sweep.captureTrace
        });
      } catch (error4) {
        if (storeDbCapture != null) {
          recordStoreDbCaptureFailure(storeDbCapture.sweep.captureTrace, "manifest_commit");
        }
        throw error4;
      }
      if (storeDbCapture != null) {
        const outcome = aggregateStoreDbSweepOutcome(storeDbCapture.sweep.summary);
        this.reportStoreDbSweepCapture(storeDbCapture, outcome, {
          isCommitted: storeDbCapture.sweep.complete && (outcome === "uploaded" || outcome === "unchanged") && this.manifestStore.isStoreDbSweepCommitted(
            storeDbCapture.sweep.manifest,
            storeDbCapture.sweep.capturedThisSweep
          )
        });
        isStoreDbCaptureReported = true;
      }
      if (promoteFullyHydrated) {
        await removeHydrationHandoffMarker(markerPath).catch((error4) => {
          this.log(`hydration handoff marker cleanup failed: ${errorMessage(error4)}`);
        });
      }
      if (options2.includePacks === true && isBoxStorePackBuildEnabled()) {
        categories.push(await this.transfer.syncPacks(storeId));
      }
      return this.report(this.buildSummary(storeId, start, categories, storeDbComplete));
    } catch (error4) {
      if (storeDbCapture != null && !isStoreDbCaptureReported) {
        recordStoreDbCaptureFailure(storeDbCapture.sweep.captureTrace, "capture");
        this.reportStoreDbSweepCapture(storeDbCapture, "error", {
          isCommitted: false
        });
      }
      this.log(`cycle failed: ${errorMessage(error4)}`);
      return this.report(this.emptyCycle(errorMessage(error4), start));
    }
  }
  // Debounced turn-end trigger for one agent's store.db, mirroring
  // SandStateBackstop.scheduleSnapshot. Never throws into the caller.
  scheduleStoreDbSnapshot(agentId) {
    if (this.disposed || this.stopped) return;
    let trigger = this.pendingStoreDb.get(agentId);
    if (trigger === void 0) {
      trigger = this.deps.storeDbDebounce.wrap(() => {
        void this.snapshotStoreDb(agentId).catch((error4) => {
          this.log(`turn-end store.db snapshot rejected: ${errorMessage(error4)}`);
        });
      });
      this.pendingStoreDb.set(agentId, trigger);
    }
    trigger();
  }
  // Snapshots a single agent's store.db (a VACUUM INTO snapshot, content-addressed)
  // at turn end. Saves the manifest after the one file. Best-effort. Emits ONE
  // `turn_end` store.db-capture summary (the currently-silent durability signal)
  // whatever the outcome, so a box whose turn-end capture keeps skipping/erroring
  // is watchable.
  async snapshotStoreDb(agentId) {
    const start = this.now();
    const result = await this.storeDbCapture.runAgentStoreDbSnapshot(agentId);
    this.reportStoreDbCapture({
      trigger: "turn_end",
      outcome: result.outcome,
      agentCount: result.outcome === "skipped" ? 0 : 1,
      filesScanned: result.summary.filesScanned,
      filesUploaded: result.summary.filesUploaded,
      bytes: result.summary.bytesUploaded,
      durationMs: this.elapsedDurationMs(start),
      queueDurationMs: result.captureTrace.queueDurationMs,
      captureDurationMs: result.captureTrace.captureDurationMs,
      blobUploadDurationMs: result.captureTrace.blobUploadDurationMs,
      manifestCommitDurationMs: result.captureTrace.manifestCommitDurationMs,
      isCommitted: result.isCommitted,
      failurePhase: result.captureTrace.failurePhase,
      storeId: result.storeId
    });
    return result.outcome;
  }
  // The copy-in primitive; see BoxStoreTransfer.download for the contract.
  async download(targetDir, options2 = {}) {
    return this.transfer.download(targetDir, options2);
  }
  // Manifest-domain reads; see BoxStoreManifestStore for the contracts.
  async readManifestStrict() {
    return this.manifestStore.readManifestStrict();
  }
  async readManifestStrictDetailed() {
    return this.manifestStore.readManifestStrictDetailed();
  }
  async markLegacyHydrationIncomplete() {
    return this.manifestStore.markLegacyHydrationIncomplete();
  }
  async markLegacyHydrationCompleteForHandoff() {
    return this.manifestStore.markLegacyHydrationCompleteForHandoff();
  }
  // Leaked snapshot/restore temps are transfer-domain (the suffixes and the
  // walk live there); see BoxStoreTransfer.sweepLeakedTemps.
  async sweepLeakedTemps() {
    return this.transfer.sweepLeakedTemps();
  }
  // Read the box's durable-store status straight from the manifest it persisted —
  // the in-box counterpart to the backend's (cross-account-blocked) direct S3
  // read, so durability is judged through the box that owns store access. Always
  // reads the LIVE manifest from the store (not the writer cache). A missing,
  // empty, garbled, or unreadable manifest reads as NOT durable + zeros, so the
  // backend's delete-only-if-durable gate fails CLOSED on a bad read.
  async readStoreStatus() {
    const empty2 = {
      durable: false,
      fullyHydrated: void 0,
      entryCount: 0,
      storeDbEntries: 0,
      agentDirEntries: 0,
      totalBytes: 0,
      lastSnapshotAtMs: 0
    };
    try {
      const snapshot = await this.manifestStore.readCanonicalManifestSnapshot();
      if (snapshot == null) return empty2;
      const manifest = new Map(Object.entries(snapshot.entries));
      const entries = [...manifest.values()];
      const totalBytes = entries.reduce(
        (sum, entry) => sum + (isBoxStoreManifestFileEntry(entry) ? entry.size : 0),
        0
      );
      return {
        durable: entries.length > 0,
        fullyHydrated: snapshot.fullyHydrated,
        entryCount: entries.length,
        storeDbEntries: countStoreDbManifestEntries(manifest),
        agentDirEntries: countAgentDirManifestEntries(manifest),
        totalBytes,
        lastSnapshotAtMs: snapshot.updatedAtMs
      };
    } catch (error4) {
      this.log(`readStoreStatus failed: ${errorMessage(error4)}`);
      return empty2;
    }
  }
  // Clear the box's durable store on reset: STOP snapshotting first (so the dying
  // box can't re-seed the store between this clear and its teardown), then
  // overwrite the manifest with an EMPTY one via the box's working presigned PUT.
  // The store then reads NOT durable, so a recreated box's copy-in no-ops; the
  // orphaned blobs age out via the bucket's lifecycle. Routed through the box
  // because the backend's cross-account direct delete of the agent-stores bucket
  // is denied. Best-effort: returns ok:false with a reason rather than throwing,
  // so the backend can verify + fail loud.
  async clearStore() {
    this.stopped = true;
    for (const trigger of this.pendingStoreDb.values()) trigger.dispose();
    this.pendingStoreDb.clear();
    try {
      if (!await this.ensureWriterLock()) {
        return { ok: false, reason: "locked" };
      }
      const storeId = await this.deps.resolveStoreId();
      await this.manifestStore.prepareCanonicalManifestReset(storeId);
      if (this.deps.hydrationHandoffMarkerPath != null) {
        await removeHydrationHandoffMarker(this.deps.hydrationHandoffMarkerPath);
      }
      this.manifestStore.hydrationManifestReadBlocked = false;
      this.manifestStore.manifest = /* @__PURE__ */ new Map();
      this.manifestStore.initializeManifestRevision(this.manifestStore.manifest, void 0);
      this.manifestStore.uncommittedStoreDbEntries.clear();
      await this.manifestStore.saveManifest(storeId, {
        hydrationUpdate: "reset-complete"
      });
      return { ok: true };
    } catch (error4) {
      return { ok: false, reason: errorMessage(error4) };
    }
  }
  // Permanently drops a deleted agent from the durable store so a box recreate's
  // copy-in can never resurrect it. store.db rides its own turn-end path and is
  // excluded from the walk-and-prune, so a deleted agent's store.db would
  // otherwise linger in the manifest forever; this removes every manifest entry
  // under the agent's dir (store.db plus any not-yet-pruned siblings) and cancels
  // any pending store.db snapshot so a debounced upload can't re-add it right
  // after. Best-effort: returns ok:false with a reason rather than throwing, so a
  // delete never fails on it.
  async forgetAgent(agentId) {
    const pending = this.pendingStoreDb.get(agentId);
    if (pending != null) {
      pending.dispose();
      this.pendingStoreDb.delete(agentId);
    }
    try {
      if (!await this.ensureWriterLock()) {
        return { ok: false, reason: "locked" };
      }
      const storeId = await this.deps.resolveStoreId();
      const manifest = await this.manifestStore.loadManifest(storeId);
      const needle = `/agents/${agentId}/`;
      const ownPrefix = `agents/${agentId}/`;
      let removed = 0;
      for (const relPath of [...manifest.keys()]) {
        if (relPath.includes(needle) || relPath.startsWith(ownPrefix)) {
          this.manifestStore.deleteManifestEntry(manifest, relPath);
          this.transfer.localStat.delete(relPath);
          this.storeDbCapture.storeDbCaptures.delete(relPath);
          removed += 1;
        }
      }
      if (removed > 0) {
        await this.manifestStore.saveManifest(storeId);
        this.log(`forgot ${agentId} (${removed} entries)`);
      }
      return { ok: true };
    } catch (error4) {
      this.log(`forget ${agentId} failed: ${errorMessage(error4)}`);
      return { ok: false, reason: errorMessage(error4) };
    }
  }
  async dispose() {
    this.disposed = true;
    for (const trigger of this.pendingStoreDb.values()) trigger.dispose();
    this.pendingStoreDb.clear();
    await this.manifestStore.writeQueue;
    await this.writerLock?.release().catch((error4) => {
      this.log(`writer lock release failed: ${errorMessage(error4)}`);
    });
    this.writerLock = void 0;
  }
  buildSummary(storeId, start, categories, storeDbComplete) {
    return {
      ok: true,
      storeId,
      durationMs: this.now() - start,
      categories,
      manifestEntries: this.manifestStore.manifest?.size ?? 0,
      storeDbEntries: countStoreDbManifestEntries(this.manifestStore.manifest),
      // Honest store.db durability: `ok` only means the cycle RAN — this says
      // whether the store.db sweep actually captured every on-disk agent (see
      // runAgentStoreDbsSweep). The pre-recreate swap gate reads this so a partial
      // capture never masquerades as a durable flush.
      storeDbComplete,
      agentDirEntries: countAgentDirManifestEntries(this.manifestStore.manifest),
      totalFilesUploaded: categories.reduce((n, c) => n + c.filesUploaded, 0),
      totalBytesUploaded: categories.reduce((n, c) => n + c.bytesUploaded, 0),
      totalFailures: categories.reduce((n, c) => n + c.failures + c.oversize, 0),
      metadataFailures: categories.reduce((n, c) => n + c.metadataFailures, 0)
    };
  }
  emptyCycle(reason, start) {
    return {
      ok: false,
      reason,
      storeId: null,
      durationMs: this.now() - start,
      categories: [],
      manifestEntries: this.manifestStore.manifest?.size ?? 0,
      storeDbEntries: countStoreDbManifestEntries(this.manifestStore.manifest),
      // A skipped/failed cycle (locked, stopped, thrown) captured nothing, so it is
      // never a complete store.db handoff.
      storeDbComplete: false,
      agentDirEntries: countAgentDirManifestEntries(this.manifestStore.manifest),
      totalFilesUploaded: 0,
      totalBytesUploaded: 0,
      totalFailures: 0,
      metadataFailures: 0
    };
  }
  // The ONE `flush` store.db-capture summary for a sweep, fired by runCycle after
  // the manifest save so a complete handoff/flush that captured ZERO store.dbs,
  // errored, or uploaded fine and then failed its commit is watchable alongside
  // the per-agent turn_end captures.
  reportStoreDbSweepCapture(capture, outcome, publication) {
    const { sweep } = capture;
    this.reportStoreDbCapture({
      trigger: "flush",
      outcome,
      agentCount: sweep.agentCount,
      filesScanned: sweep.summary.filesScanned,
      filesUploaded: sweep.summary.filesUploaded,
      bytes: sweep.summary.bytesUploaded,
      durationMs: this.elapsedDurationMs(capture.startedAt),
      queueDurationMs: sweep.captureTrace.queueDurationMs,
      captureDurationMs: sweep.captureTrace.captureDurationMs,
      blobUploadDurationMs: sweep.captureTrace.blobUploadDurationMs,
      manifestCommitDurationMs: sweep.captureTrace.manifestCommitDurationMs,
      isCommitted: publication.isCommitted,
      failurePhase: sweep.captureTrace.failurePhase,
      storeId: capture.storeId
    });
  }
  // Best-effort delivery of a store.db capture summary to the host hook, mirroring
  // report()'s onCycle wiring: observability must never destabilize the backstop,
  // so a throwing hook is swallowed.
  reportStoreDbCapture(summary) {
    try {
      this.deps.onStoreDbCapture?.(summary);
    } catch {
    }
  }
  // One summary line per cycle (never per file) plus the structured hook so
  // seeding is watchable in Datadog.
  report(summary) {
    if (summary.ok) {
      this.log(
        `cycle ok in ${summary.durationMs}ms: ${summary.totalFilesUploaded} files / ${summary.totalBytesUploaded}B up, ${summary.manifestEntries} entries, ${summary.totalFailures} failures`
      );
    } else {
      this.log(`cycle skipped (${summary.reason})`);
    }
    try {
      this.deps.onCycle?.(summary);
    } catch {
    }
    return summary;
  }
};
async function defaultAcquireWriterLock(args) {
  const result = await tryAcquireStoreLock({
    lockPath: args.lockPath,
    windowId: args.windowId
  });
  if (result.kind === "acquired") {
    return { release: () => result.lock.dispose() };
  }
  return null;
}
function boxStoreSyncCycleTelemetry(summary) {
  if (!summary.ok) {
    if (summary.reason === "in-flight") return null;
    return {
      level: "warn",
      metadata: {
        ok: "false",
        // BOUNDED to a privacy-safe set: a failed cycle's reason can be a raw
        // thrown-error message that embeds a path, and this event rides the
        // privacy-safe pipeline ("never paths or content"), so only the known
        // "locked" token passes through — anything else collapses to "error". The
        // verbatim message still lands in the in-box /tmp log for a deep dive.
        reason: summary.reason === "locked" ? "locked" : "error",
        duration_ms: String(summary.durationMs),
        manifest_entries: String(summary.manifestEntries),
        // store.db entries even on a skipped/failed cycle come from the cached
        // manifest, so a box whose store is durable-but-store.db-less is visible
        // regardless of whether THIS cycle wrote. store_id is null here (no cycle
        // ran) and is dropped by cleanMetadata.
        store_db_entries: String(summary.storeDbEntries)
      }
    };
  }
  const excludedFiles = summary.categories.reduce((n, c) => n + (c.excludedFiles ?? 0), 0);
  const excludedBytes = summary.categories.reduce((n, c) => n + (c.excludedBytes ?? 0), 0);
  const prunedDirs = summary.categories.reduce((n, c) => n + (c.prunedDirs ?? 0), 0);
  const metadata = {
    ok: "true",
    duration_ms: String(summary.durationMs),
    files_uploaded: String(summary.totalFilesUploaded),
    bytes_uploaded: String(summary.totalBytesUploaded),
    manifest_entries: String(summary.manifestEntries),
    excluded_files: String(excludedFiles),
    excluded_bytes: String(excludedBytes),
    pruned_dirs: String(prunedDirs),
    // The count of durable per-agent store.db keys + the store id, so a manifest
    // that is non-empty but holds ZERO store.dbs (the "healthy-looking but
    // store.db-less manifest" failure) is queryable per box. Counts/ids only —
    // privacy-safe.
    store_db_entries: String(summary.storeDbEntries),
    store_id: summary.storeId ?? "",
    failures: String(summary.totalFailures)
  };
  for (const category of summary.categories) {
    metadata[`${category.name}_uploaded`] = String(category.filesUploaded);
    metadata[`${category.name}_bytes`] = String(category.bytesUploaded);
  }
  return { level: "info", metadata };
}
function evaluateBoxStoreFlush(summary, opts) {
  if (summary?.ok !== true) {
    return {
      ok: false,
      manifestEntries: 0,
      storeDbEntries: 0,
      agentDirEntries: 0,
      storeDbComplete: false,
      filesUploaded: 0,
      reason: summary?.reason ?? "error"
    };
  }
  const storeDbAttempted = summary.categories.some((c) => c.name === "store.db");
  if (storeDbAttempted && !summary.storeDbComplete) {
    return {
      ok: false,
      manifestEntries: summary.manifestEntries,
      storeDbEntries: summary.storeDbEntries,
      agentDirEntries: summary.agentDirEntries,
      storeDbComplete: false,
      filesUploaded: summary.totalFilesUploaded,
      reason: "store-db-incomplete"
    };
  }
  if (summary.metadataFailures > 0) {
    return {
      ok: false,
      manifestEntries: summary.manifestEntries,
      storeDbEntries: summary.storeDbEntries,
      agentDirEntries: summary.agentDirEntries,
      storeDbComplete: summary.storeDbComplete,
      filesUploaded: summary.totalFilesUploaded,
      reason: "filesystem-metadata-incomplete"
    };
  }
  const sessionFailures = summary.categories.find((c) => c.name === opts.sessionCategoryName)?.failures ?? 0;
  if (sessionFailures > 0) {
    return {
      ok: false,
      manifestEntries: summary.manifestEntries,
      storeDbEntries: summary.storeDbEntries,
      agentDirEntries: summary.agentDirEntries,
      // store.db was complete (or not attempted) here — the incomplete branch above
      // already returned — so carry the real signal.
      storeDbComplete: summary.storeDbComplete,
      filesUploaded: summary.totalFilesUploaded,
      reason: "chrome-session-stage-failed"
    };
  }
  return {
    ok: true,
    manifestEntries: summary.manifestEntries,
    storeDbEntries: summary.storeDbEntries,
    agentDirEntries: summary.agentDirEntries,
    storeDbComplete: summary.storeDbComplete,
    filesUploaded: summary.totalFilesUploaded,
    reason: ""
  };
}

// src/host/extensions/box-store-sync/chrome-session-stage.ts
var import_node_fs26 = require("node:fs");
var import_promises39 = require("node:fs/promises");
var import_node_os16 = require("node:os");
var import_node_path54 = require("node:path");
var CHROME_SESSION_CATEGORY_NAME = "chrome-session";
var CHROME_SESSION_DB_DIR = "/home/box/chrome-profile/Default";
var CHROME_SESSION_DB_REL_DIR = "home/box/chrome-profile/Default";
var CHROME_SESSION_DB_NAMES = [
  "Cookies",
  "Login Data",
  "Login Data For Account",
  "Web Data"
];
var CHROME_AUTH_STATE_REL_DIRS = [
  "Local Storage",
  "Session Storage",
  "IndexedDB",
  "Service Worker"
];
var CHROME_AUTH_STATE_CACHE_EXCLUDE_NAMES = ["CacheStorage", "ScriptCache"];
var CHROME_SESSION_STAGE_MAX_ATTEMPTS = 1;
var CHROME_SESSION_STAGE_RETRY_DELAY_MS = 150;
var CHROME_SESSION_STAGE_VACUUM_BUSY_TIMEOUT_MS = 100;
async function stageBoxChromeSession(deps) {
  const sessionDbDir = deps.sessionDbDir ?? CHROME_SESSION_DB_DIR;
  const sessionDbRelDir = deps.sessionDbRelDir ?? CHROME_SESSION_DB_REL_DIR;
  const sessionDbNames = deps.sessionDbNames ?? CHROME_SESSION_DB_NAMES;
  const fileExists = deps.fileExists ?? import_node_fs26.existsSync;
  const vacuum = deps.vacuum ?? ((src, dest) => sqliteVacuumInto(src, dest, CHROME_SESSION_STAGE_VACUUM_BUSY_TIMEOUT_MS));
  const copyLockedDb = deps.copyLockedDb ?? copyLockedSqliteDb;
  const log4 = deps.log ?? ((message) => console.log(`[chrome-session-stage] ${message}`));
  const dir = await (0, import_promises39.mkdtemp)((0, import_node_path54.join)((0, import_node_os16.tmpdir)(), "sand-chrome-session-"));
  const files = [];
  const skippedDbNames = [];
  const copiedDbNames = [];
  let lastErrorClass = null;
  let lastFailure;
  for (const name17 of sessionDbNames) {
    const src = (0, import_node_path54.join)(sessionDbDir, name17);
    if (!fileExists(src)) continue;
    const dest = (0, import_node_path54.join)(dir, name17);
    let mode;
    try {
      mode = (await (0, import_promises39.stat)(src)).mode & 511;
    } catch (error4) {
      skippedDbNames.push(name17);
      lastErrorClass = classifySqliteSnapshotFailure(
        error4,
        "read_source_main",
        "source_main"
      ).errorClass;
      log4(`stage skipped ${name17} because its mode could not be read: ${String(error4)}`);
      continue;
    }
    try {
      await vacuumIntoWithRetry(src, dest, {
        vacuum,
        retry: deps.retry,
        log: log4
      });
      files.push({
        relPath: `${sessionDbRelDir}/${name17}`,
        absPath: dest,
        mode
      });
    } catch (error4) {
      let failure2 = {
        db: name17,
        phase: "vacuum",
        ...classifySqliteSnapshotFailure(error4, "vacuum_into", "source_or_staged_main")
      };
      if (isSqliteBusyError(error4)) {
        let rawCopyFailure;
        const copied = copyLockedDb({
          srcPath: src,
          destPath: dest,
          onFailure: (value) => {
            rawCopyFailure = value;
          }
        });
        if (copied) {
          files.push({
            relPath: `${sessionDbRelDir}/${name17}`,
            absPath: dest,
            mode
          });
          copiedDbNames.push(name17);
          continue;
        }
        if (rawCopyFailure !== void 0) {
          failure2 = { db: name17, phase: "raw_copy", ...rawCopyFailure };
        }
      }
      skippedDbNames.push(name17);
      lastErrorClass = failure2.errorClass;
      lastFailure = failure2;
      log4(`stage skipped ${name17} after retries: ${String(error4)}`);
    }
  }
  if (copiedDbNames.length > 0) {
    log4(
      `staged ${copiedDbNames.length} exclusively-locked db(s) via raw-copy fallback: ${copiedDbNames.join(", ")}`
    );
  }
  if (deps.report !== void 0 && (files.length > 0 || skippedDbNames.length > 0)) {
    deps.report({
      staged: files.length,
      skipped: skippedDbNames.length,
      skippedDbNames,
      errorClass: lastErrorClass,
      ...lastFailure === void 0 ? {} : { failure: lastFailure }
    });
  }
  return {
    files,
    skipped: skippedDbNames.length,
    cleanup: () => (0, import_promises39.rm)(dir, { recursive: true, force: true })
  };
}
async function vacuumIntoWithRetry(src, dest, deps) {
  const vacuum = deps.vacuum ?? sqliteVacuumInto;
  const log4 = deps.log ?? ((message) => console.log(`[chrome-session-stage] ${message}`));
  await deps.retry.runWithRetry(async (attempt) => {
    if (attempt > 1) {
      await (0, import_promises39.rm)(dest, { force: true }).catch((error4) => {
        log4(`retry pre-clean failed: ${errorMessage(error4)}`);
      });
    }
    vacuum(src, dest);
  });
}
function isChromeSessionStageRetryable(error4) {
  return /busy|locked/i.test(String(error4));
}

// src/host/extensions/box-store-sync/chrome-session-watcher.ts
var import_node_fs27 = require("node:fs");
var import_node_path55 = require("node:path");
var ChromeSessionWatcher = class {
  constructor(deps) {
    this.deps = deps;
    this.startWatch = deps.startWatch ?? ((dir, listener) => (0, import_node_fs27.watch)(
      dir,
      { persistent: false },
      (_event, name17) => listener(typeof name17 === "string" ? name17 : null)
    ));
    this.trigger = deps.debounce.wrap(() => {
      if (this.stopped) return;
      try {
        this.deps.onSessionChange();
      } catch (error4) {
        this.log(`onSessionChange threw (ignored): ${String(error4)}`);
      }
    });
    this.statMtimeMs = deps.statMtimeMs ?? ((path29) => {
      try {
        return (0, import_node_fs27.statSync)(path29).mtimeMs;
      } catch {
        return void 0;
      }
    });
    this.log = deps.log ?? ((message) => console.log(`[chrome-session-watcher] ${message}`));
  }
  deps;
  watcher;
  stopped = false;
  startWatch;
  trigger;
  statMtimeMs;
  log;
  // Last-seen mtime per session db, so a null-filename event (Linux emits these for
  // dir-level changes) only schedules a flush when a session db ACTUALLY changed.
  lastMtimes = /* @__PURE__ */ new Map();
  start() {
    if (this.stopped || this.watcher !== void 0) return;
    this.refreshSessionDbMtimes();
    try {
      this.watcher = this.startWatch(this.deps.watchDir, (name17) => this.handleFsEvent(name17));
      this.log(`watching ${this.deps.watchDir} for session-db changes`);
    } catch (error4) {
      this.log(`watch could not arm (periodic cycle is the backstop): ${String(error4)}`);
    }
  }
  // Visible for tests: the node:fs.watch listener forwards here. A NAMED change to a
  // session db (or its sidecar) (re)arms the debounce; an unrelated named file (e.g.
  // Preferences) is ignored. A NULL filename (a dir-level event) only (re)arms when
  // an actual session db's mtime advanced — so the frequent null events Linux emits
  // for unrelated profile writes don't churn the flush.
  handleFsEvent(filename) {
    if (this.stopped) return;
    if (filename === null) {
      if (!this.sessionDbChangedSinceLastCheck()) return;
    } else if (!this.isSessionDbFile(filename)) {
      return;
    }
    this.trigger();
  }
  isSessionDbFile(filename) {
    return this.deps.sessionDbNames.some((name17) => filename.startsWith(name17));
  }
  // Whether any session db's mtime advanced since we last looked, updating the
  // baseline as it goes. A first sighting (no baseline yet) counts as a change.
  sessionDbChangedSinceLastCheck() {
    let changed = false;
    for (const name17 of this.deps.sessionDbNames) {
      const mtime = this.statMtimeMs((0, import_node_path55.join)(this.deps.watchDir, name17));
      if (mtime === void 0) continue;
      const last = this.lastMtimes.get(name17);
      if (last === void 0 || mtime > last) {
        this.lastMtimes.set(name17, mtime);
        changed = true;
      }
    }
    return changed;
  }
  refreshSessionDbMtimes() {
    for (const name17 of this.deps.sessionDbNames) {
      const mtime = this.statMtimeMs((0, import_node_path55.join)(this.deps.watchDir, name17));
      if (mtime !== void 0) this.lastMtimes.set(name17, mtime);
    }
  }
  stop() {
    this.stopped = true;
    this.trigger.dispose();
    try {
      this.watcher?.close();
    } catch {
    }
    this.watcher = void 0;
  }
};

// src/host/extensions/box-store-sync/workspace-ignore.ts
var import_node_fs28 = require("node:fs");
var import_node_path56 = require("node:path");
init_dist();
var IGNORE_NOTHING = {
  ignores: () => false,
  canPruneDir: () => false
};
function parseIgnorePatterns(text2) {
  const patterns = [];
  for (const rawLine of text2.split(/\r?\n/)) {
    const line = rawLine.replace(/\s+$/, "");
    if (line === "" || line.startsWith("#")) continue;
    patterns.push(line);
  }
  return patterns;
}
function compileWorkspaceIgnore(patterns) {
  const rules = [];
  for (const pattern of patterns) {
    let rule;
    try {
      rule = compileRule(pattern);
    } catch {
      if (pattern.startsWith("!")) return IGNORE_NOTHING;
      continue;
    }
    if (rule != null) rules.push(rule);
  }
  if (rules.length === 0) return IGNORE_NOTHING;
  const positiveDirRes = rules.filter((r) => !r.negated).map((r) => r.dirRe);
  const negations = rules.filter((r) => r.negated);
  return {
    ignores(relPath) {
      let ignored = false;
      for (const rule of rules) {
        if (rule.fileRe.test(relPath)) ignored = !rule.negated;
      }
      return ignored;
    },
    canPruneDir(relDir) {
      if (!positiveDirRes.some((re3) => re3.test(relDir))) return false;
      for (const negation of negations) {
        if (negationReaches(negation.negationReach, relDir)) return false;
      }
      return true;
    }
  };
}
function loadWorkspaceIgnore(workspaceDir, defaults2 = SAND_BOX_WORKSPACE_DEFAULT_IGNORE_PATTERNS) {
  const patterns = [...defaults2];
  try {
    const text2 = (0, import_node_fs28.readFileSync)((0, import_node_path56.join)(workspaceDir, SAND_WORKSPACE_IGNORE_FILE_NAME), "utf8");
    patterns.push(...parseIgnorePatterns(text2));
  } catch {
  }
  return compileWorkspaceIgnore(patterns);
}
function compileRule(rawPattern) {
  let pattern = rawPattern;
  let negated = false;
  if (pattern.startsWith("!")) {
    negated = true;
    pattern = pattern.slice(1);
  } else if (pattern.startsWith("\\!") || pattern.startsWith("\\#")) {
    pattern = pattern.slice(1);
  }
  let isDir = false;
  if (pattern.endsWith("/")) {
    isDir = true;
    pattern = pattern.slice(0, -1);
  }
  let anchored = false;
  if (pattern.startsWith("/")) {
    anchored = true;
    pattern = pattern.slice(1);
  }
  if (pattern === "") return null;
  if (pattern.includes("/")) anchored = true;
  const body = globToRegexBody(pattern);
  const prefix = anchored ? "^" : "^(?:.*/)?";
  const fileRe = new RegExp(`${prefix}${body}${isDir ? "/.*" : "(?:/.*)?"}$`);
  const dirRe = new RegExp(`${prefix}${body}(?:/.*)?$`);
  return {
    negated,
    fileRe,
    dirRe,
    negationReach: negated ? computeNegationReach(pattern, anchored) : void 0
  };
}
function computeNegationReach(pattern, anchored) {
  if (!anchored) return { everywhere: true, literalPrefix: "" };
  const literal3 = [];
  for (const segment of pattern.split("/")) {
    if (/[*?[]/.test(segment)) break;
    literal3.push(segment);
  }
  if (literal3.length === 0) return { everywhere: true, literalPrefix: "" };
  return { everywhere: false, literalPrefix: literal3.join("/") };
}
function negationReaches(reach, relDir) {
  if (reach == null) return false;
  if (reach.everywhere) return true;
  const prefix = reach.literalPrefix;
  return prefix === relDir || prefix.startsWith(`${relDir}/`) || relDir.startsWith(`${prefix}/`);
}
function globToRegexBody(glob) {
  let re3 = "";
  const n = glob.length;
  let i = 0;
  while (i < n) {
    const c = glob[i];
    if (c === "*") {
      let j2 = i;
      while (j2 < n && glob[j2] === "*") j2 += 1;
      const doubleStar = j2 - i >= 2;
      const segAligned = i === 0 || glob[i - 1] === "/";
      if (doubleStar && segAligned && glob[j2] === "/") {
        re3 += "(?:.*/)?";
        i = j2 + 1;
      } else if (doubleStar && segAligned) {
        re3 += ".*";
        i = j2;
      } else {
        re3 += "[^/]*";
        i = j2;
      }
    } else if (c === "?") {
      re3 += "[^/]";
      i += 1;
    } else if (c === "[") {
      const cls = readCharClass(glob, i);
      if (cls == null) {
        re3 += "\\[";
        i += 1;
      } else {
        re3 += cls.regex;
        i = cls.end;
      }
    } else if (c === "/") {
      re3 += "/";
      i += 1;
    } else {
      re3 += escapeRegexChar(c);
      i += 1;
    }
  }
  return re3;
}
function readCharClass(glob, start) {
  let j2 = start + 1;
  let negate2 = false;
  if (glob[j2] === "!" || glob[j2] === "^") {
    negate2 = true;
    j2 += 1;
  }
  const contentStart = j2;
  if (glob[j2] === "]") j2 += 1;
  while (j2 < glob.length && glob[j2] !== "]") j2 += 1;
  if (j2 >= glob.length) return null;
  const inner = glob.slice(contentStart, j2);
  return { regex: `[${negate2 ? "^" : ""}${inner}]`, end: j2 + 1 };
}
function escapeRegexChar(c) {
  return /[.*+?^${}()|[\]\\]/.test(c) ? `\\${c}` : c;
}

// src/host/extensions/box-store-sync/box-store-sync-service.ts
var SAND_STORE_BETTER_CLI_ENV = "SAND_STORE_BETTER_CLI";
var BOX_HOME_CATEGORY_NAME = "home";
var BOX_HOME_DIR = "/home/box";
var BOX_HOME_REL_PREFIX = "home/box";
var BOX_HOME_PRUNE_GUARDED_FOREIGN_TREES = [
  `${BOX_HOME_REL_PREFIX}/cli-config`,
  `${BOX_HOME_REL_PREFIX}/chrome-profile*`,
  `${BOX_HOME_REL_PREFIX}/sand-data`,
  `${BOX_HOME_REL_PREFIX}/sand-host`,
  `${BOX_HOME_REL_PREFIX}/deps`
];
var BOX_HOME_REGENERABLE_JUNK_IGNORE_PATTERNS = [
  "/cli-config/",
  "/chrome-profile*/",
  "/sand-data/",
  "/sand-host/",
  "/deps/",
  ".cache/",
  "/.npm/",
  "/.nvm/",
  "/.rustup/",
  "/.cargo/registry/",
  "/.cargo/git/",
  "/.local/share/pnpm/",
  "/.local/share/Trash/",
  "/.local/state/",
  "/.docker/buildx/",
  "/.gradle/caches/",
  "/.gradle/daemon/",
  "/.gradle/wrapper/",
  "/.m2/repository/",
  "/.vnc/",
  "/.dbus/",
  "/.Xauthority",
  "*.sock"
];
function buildBoxHomeCategory(absRoot) {
  return {
    name: BOX_HOME_CATEGORY_NAME,
    absRoot,
    relPrefix: BOX_HOME_REL_PREFIX,
    excludes: BOX_HOME_PRUNE_GUARDED_FOREIGN_TREES,
    ignore: () => compileWorkspaceIgnore(BOX_HOME_REGENERABLE_JUNK_IGNORE_PATTERNS)
  };
}
var BOX_STORE_SYNC_INTERVAL_MS = 2 * 6e4;
var BOX_STORE_CHROME_INTERVAL_MS = 15 * 6e4;
var BOX_STORE_DB_DEBOUNCE_MS = 5e3;
var CHROME_SESSION_CHANGE_DEBOUNCE_MS = 5e3;
var BOX_STORE_MANIFEST_RETRY_ATTEMPTS = 3;
var BOX_STORE_MANIFEST_RETRY_DELAY_MS = 100;
var DefaultBoxStoreSyncService = class {
  constructor(deps) {
    this.deps = deps;
    this.env = deps.env ?? process.env;
    this.sandRoot = getSandRootDir();
    this.backendPolicy = getBoxStoreBackendPolicy(this.env);
    const objectStoreProvider = resolveBoxObjectStoreProvider({
      env: this.env,
      agentStore: deps.auth
    });
    const enabled = isBoxStoreSyncEnabled(this.env);
    this.lastChromeSyncMs = deps.clock.monotonicNow();
    this.sync = enabled ? this.createSync(
      buildBoxStoreCategories({
        sandRoot: this.sandRoot,
        chromeStageRetry: deps.chromeStageRetry,
        reportChromeSessionStage: (outcome) => this.reportChromeSessionStage(outcome),
        env: this.env
      }),
      objectStoreProvider,
      `[box-store-sync]`
    ) : void 0;
    this.api = {
      isEnabled: enabled,
      objectStoreProvider,
      getStoreId: () => this.getStoreId(),
      snapshotBoxStoreNow: (args) => this.snapshotBoxStoreNow(args),
      getBoxStoreStatus: () => this.accessor().readStoreStatus(),
      clearBoxStoreNow: () => this.clearBoxStoreNow(),
      scheduleStoreDbSnapshot: (agentId) => this.sync?.scheduleStoreDbSnapshot(agentId),
      forgetAgent: async (agentId) => {
        await (this.sync ?? this.accessor()).forgetAgent(agentId);
      }
    };
  }
  deps;
  api;
  env;
  sandRoot;
  backendPolicy;
  sync;
  accessorInstance;
  pollingHandle;
  chromeSessionWatcher;
  lastChromeSyncMs;
  started = false;
  start() {
    if (this.started) return;
    this.started = true;
    if (this.sync == null) {
      this.deps.telemetry.reportBoxStoreSyncCycle("warn", {
        ok: "false",
        reason: "disabled",
        phase: "startup"
      });
      return;
    }
    const startupSweep = this.sync.sweepLeakedTemps().then((removed) => {
      if (removed > 0) {
        this.deps.log(`swept ${removed} leaked box-store temp file(s)`);
      }
    }).catch((error4) => {
      this.deps.log(`box-store temp sweep failed: ${errorMessage(error4)}`);
    });
    this.pollingHandle = this.deps.polling.start(async () => {
      await startupSweep;
      await this.runCycle();
    });
    this.chromeSessionWatcher = new ChromeSessionWatcher({
      watchDir: CHROME_SESSION_DB_DIR,
      sessionDbNames: CHROME_SESSION_DB_NAMES,
      debounce: this.deps.chromeSessionDebounce,
      onSessionChange: () => {
        void this.sync?.snapshotNow({ chromeSessionOnly: true, waitForInFlight: true }).catch((error4) => {
          this.deps.log(`chrome-session snapshot rejected: ${errorMessage(error4)}`);
        });
      },
      log: this.deps.log
    });
    this.chromeSessionWatcher.start();
    this.deps.log("box-store sync enabled (snapshot-out only)");
    this.deps.telemetry.reportBoxStoreSyncCycle("info", {
      ok: "true",
      reason: "enabled",
      phase: "startup"
    });
  }
  async dispose() {
    this.pollingHandle?.dispose();
    this.pollingHandle = void 0;
    this.chromeSessionWatcher?.stop();
    this.chromeSessionWatcher = void 0;
    await this.sync?.dispose();
    if (this.accessorInstance != null && this.accessorInstance !== this.sync) {
      await this.accessorInstance.dispose();
    }
    this.accessorInstance = void 0;
  }
  createSync(categories, objectStoreProvider, logPrefix) {
    return new BoxStoreSync({
      resolveStoreId: () => this.getStoreId(),
      categories,
      objectStoreProvider,
      manifestV2: this.env[SAND_MANIFEST_V2_ENV] === "1",
      hydrationHandoffMarkerPath: (0, import_node_path57.join)(this.sandRoot, BOX_STORE_HYDRATION_HANDOFF_FILE_NAME),
      storeDbDebounce: this.deps.storeDbDebounce,
      manifestRetry: this.deps.manifestRetry,
      now: () => this.deps.clock.now(),
      log: (message) => this.deps.log(`${logPrefix} ${message}`),
      ...categories.length > 0 ? {
        lockPath: (0, import_node_path57.join)(this.sandRoot, "box-store-sync.lock"),
        windowId: `sand-host-${process.pid}`,
        onCycle: (summary) => this.reportBoxStoreSyncCycle(summary),
        onStoreDbCapture: (summary) => this.reportBoxStoreDbCapture(summary),
        onManifestWriteConflict: (info) => this.reportBoxStoreManifestConflict(info)
      } : {}
    });
  }
  accessor() {
    if (this.sync != null) return this.sync;
    this.accessorInstance ??= this.createSync(
      [],
      this.api.objectStoreProvider,
      "[box-store-access]"
    );
    return this.accessorInstance;
  }
  async getStoreId() {
    const override = this.env.SAND_BOX_STORE_ID?.trim();
    if (override != null && override.length > 0 && isAgentStoreSourceId(override)) {
      return override;
    }
    return (await this.deps.sourceMap.getOrCreateBoxStore()).sourceId;
  }
  async snapshotBoxStoreNow(args) {
    if (this.sync == null) {
      return {
        ok: false,
        manifestEntries: 0,
        storeDbEntries: 0,
        agentDirEntries: 0,
        filesUploaded: 0,
        reason: "store-sync-disabled"
      };
    }
    const summary = await this.sync.snapshotNow({
      includeIdleOnly: args.includeIdleOnly === true,
      includeStoreDbs: true,
      waitForInFlight: true,
      acceptMatchingCanonicalOnConflict: true
    }).catch((error4) => {
      this.deps.log(`flush snapshot rejected: ${errorMessage(error4)}`);
      return void 0;
    });
    return evaluateBoxStoreFlush(summary, {
      sessionCategoryName: CHROME_SESSION_CATEGORY_NAME
    });
  }
  async clearBoxStoreNow() {
    if (this.backendPolicy.kind === "sand-box-store-v2") {
      const legacy = this.createSync(
        [],
        new AgentStoreObjectStoreProvider(this.deps.auth),
        "[box-store-clear-legacy]"
      );
      const legacyResult = await legacy.clearStore();
      await legacy.dispose();
      if (!legacyResult.ok) {
        return {
          ok: false,
          reason: `legacy store clear failed: ${legacyResult.reason ?? "unknown"}`
        };
      }
    }
    return await this.accessor().clearStore();
  }
  async runCycle() {
    if (this.sync == null) return;
    const idle = this.deps.isIdle();
    const now = this.deps.clock.monotonicNow();
    const hydrationHandoffPending = (0, import_node_fs29.existsSync)(
      (0, import_node_path57.join)(this.sandRoot, BOX_STORE_HYDRATION_HANDOFF_FILE_NAME)
    );
    const sealHydrationHandoff = hydrationHandoffPending && idle;
    const includeIdleOnly = sealHydrationHandoff || idle && now - this.lastChromeSyncMs >= BOX_STORE_CHROME_INTERVAL_MS;
    if (includeIdleOnly) this.lastChromeSyncMs = now;
    await this.sync.snapshotNow({
      includeIdleOnly,
      includeStoreDbs: idle,
      skipLiveHandleStoreDbs: !sealHydrationHandoff,
      includePacks: includeIdleOnly
    }).catch((error4) => {
      this.deps.log(`periodic snapshot rejected: ${errorMessage(error4)}`);
    });
  }
  reportChromeSessionStage(outcome) {
    const failure2 = outcome.failure;
    this.deps.telemetry.reportChromeSessionStage(outcome.skipped > 0 ? "warn" : "info", {
      staged: String(outcome.staged),
      skipped: String(outcome.skipped),
      skipped_dbs: outcome.skippedDbNames.length > 0 ? outcome.skippedDbNames.join(",") : void 0,
      error_class: outcome.errorClass ?? void 0,
      failure_db: failure2?.db,
      failure_phase: failure2?.phase,
      failure_operation: failure2?.operation,
      failure_path_stage: failure2?.pathStage,
      failure_cause: failure2?.cause,
      errno: failure2?.errno,
      sqlite_code: failure2?.sqliteCode === void 0 ? void 0 : String(failure2.sqliteCode)
    });
  }
  reportBoxStoreSyncCycle(summary) {
    const event = boxStoreSyncCycleTelemetry(summary);
    if (event == null) return;
    this.deps.telemetry.reportBoxStoreSyncCycle(event.level, event.metadata);
  }
  reportBoxStoreManifestConflict(info) {
    this.deps.telemetry.reportBoxStoreManifestConflict("warn", {
      store_id: info.storeId,
      attempts: String(info.attempts),
      accepted: String(info.accepted),
      covered: String(info.covered),
      canonical_matches_attempt: String(info.canonicalMatchesAttempt),
      live_view_changed: String(info.liveViewChanged),
      attempted_entries: String(info.attemptedEntries),
      last_base_etag: info.lastBaseEtag ?? void 0,
      last_baseline_source: info.lastBaselineSource ?? void 0,
      last_conflict_rel_path: info.lastConflictRelPath ?? void 0,
      canonical_readable: String(info.canonicalReadable),
      canonical_entry_count: info.canonicalEntryCount == null ? void 0 : String(info.canonicalEntryCount),
      canonical_updated_at_ms: info.canonicalUpdatedAtMs == null ? void 0 : String(info.canonicalUpdatedAtMs),
      canonical_writer_window_id: info.canonicalWriterWindowId ?? void 0,
      our_window_id: info.ourWindowId ?? void 0
    });
  }
  reportBoxStoreDbCapture(summary) {
    const event = boxStoreDbCaptureTelemetry(summary);
    this.deps.telemetry.reportBoxStoreDbCapture(event.level, event.metadata);
  }
};
function buildBoxStoreCategories(args) {
  const sandDataPrefix = "home/box/sand-data";
  return [
    {
      name: "sand-data",
      absRoot: args.sandRoot,
      relPrefix: sandDataPrefix,
      containsAgentStoreDbs: true,
      excludes: [
        `${sandDataPrefix}/host.lock`,
        `${sandDataPrefix}/gateway.json`,
        `${sandDataPrefix}/box-store-sync.lock`,
        `${sandDataPrefix}/${BOX_STORE_HYDRATION_HANDOFF_FILE_NAME}`,
        ...BOX_STORE_SAND_DATA_EXCLUDED_FILE_NAMES.map((name17) => `${sandDataPrefix}/${name17}`)
      ]
    },
    {
      name: "workspace",
      absRoot: "/workspace",
      relPrefix: "workspace",
      ignore: () => loadWorkspaceIgnore("/workspace")
    },
    {
      name: "cli-config",
      absRoot: "/home/box/cli-config",
      relPrefix: "home/box/cli-config",
      excludes: [
        "home/box/cli-config/.cli-auth-tmp*",
        "home/box/cli-config/*.cli-auth-old",
        "home/box/cli-config/**/*.cli-auth-old"
      ]
    },
    {
      name: CHROME_SESSION_CATEGORY_NAME,
      absRoot: CHROME_SESSION_DB_DIR,
      relPrefix: "home/box/chrome-profile",
      stageOnly: true,
      stage: () => stageBoxChromeSession({
        retry: args.chromeStageRetry,
        report: args.reportChromeSessionStage
      })
    },
    ...CHROME_AUTH_STATE_REL_DIRS.map(
      (dir) => ({
        name: `chrome-${dir.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
        absRoot: `${CHROME_SESSION_DB_DIR}/${dir}`,
        relPrefix: `${CHROME_SESSION_DB_REL_DIR}/${dir}`,
        excludes: CHROME_AUTH_STATE_CACHE_EXCLUDE_NAMES.map(
          (cache2) => `${CHROME_SESSION_DB_REL_DIR}/${dir}/${cache2}`
        )
      })
    ),
    {
      name: "chrome-profile",
      absRoot: "/home/box/chrome-profile",
      relPrefix: "home/box/chrome-profile",
      excludes: [
        ...SAND_BOX_PERSIST_ARCHIVE_EXCLUDES,
        ...CHROME_SESSION_DB_NAMES.flatMap(
          (name17) => ["", "-wal", "-shm", "-journal"].map(
            (suffix) => `${CHROME_SESSION_DB_REL_DIR}/${name17}${suffix}`
          )
        ),
        ...CHROME_AUTH_STATE_REL_DIRS.map((dir) => `${CHROME_SESSION_DB_REL_DIR}/${dir}`)
      ],
      idleOnly: true
    },
    ...args.env[SAND_STORE_BETTER_CLI_ENV] === "1" && args.env.SAND_USER_NON_ROOT === "1" ? [buildBoxHomeCategory(BOX_HOME_DIR)] : []
  ];
}
function createBoxStoreSyncService(deps) {
  return new DefaultBoxStoreSyncService(deps);
}

// src/host/extensions/box-store-sync/box-copy-in.ts
function resolveCopyInConcurrency(env = process.env) {
  const raw = env.SAND_BOX_STORE_COPY_IN_CONCURRENCY?.trim();
  if (raw == null || raw === "") return void 0;
  const parsed = Number.parseInt(raw, 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : void 0;
}
var BOX_COPY_IN_EXIT_NOOP = 0;
var BOX_COPY_IN_EXIT_FAILED = 1;
var BOX_COPY_IN_EXIT_HYDRATED = 10;
function classifyCopyInMeteredOutcome(result) {
  if (result.outcome === "hydrated") return "hydrated";
  if (result.outcome === "noop") return "empty";
  return result.reason.startsWith("partial hydrate") || result.reason.startsWith(INCOMPLETE_LEGACY_HYDRATE_REASON) ? "partial" : "failed";
}
var SAND_BOX_COPY_IN_STATUS_PATH = "/tmp/sand-copy-in-status.json";
var COPY_IN_STATUS_THROTTLE_MS = 750;
function buildCopyInStatusFromResult(result) {
  return {
    phase: result.outcome === "failed" ? "failed" : "done",
    restored: result.files,
    total: result.manifestEntries,
    bytes: result.bytes,
    outcome: classifyCopyInMeteredOutcome(result),
    storeDbEntries: result.storeDbEntries
  };
}
function makeCopyInStatusWriter(path29 = SAND_BOX_COPY_IN_STATUS_PATH, now = Date.now) {
  let lastWriteMs = 0;
  return (status, options2) => {
    const ts2 = now();
    if (!(options2?.force ?? false) && ts2 - lastWriteMs < COPY_IN_STATUS_THROTTLE_MS) {
      return;
    }
    lastWriteMs = ts2;
    try {
      const tmpPath = `${path29}.tmp`;
      (0, import_node_fs30.writeFileSync)(tmpPath, JSON.stringify(status));
      (0, import_node_fs30.renameSync)(tmpPath, path29);
    } catch {
    }
  };
}
var COPY_IN_RETRY_ATTEMPTS = 5;
var COPY_IN_RETRY_BASE_MS = 1e3;
var COPY_IN_RETRY_MAX_MS = 15e3;
var COPY_IN_CREDENTIAL_RETRY = createRetryPolicy2({
  name: "box-copy-in-inference-credential",
  maxAttempts: COPY_IN_RETRY_ATTEMPTS,
  initialDelayMs: COPY_IN_RETRY_BASE_MS,
  maxDelayMs: COPY_IN_RETRY_MAX_MS
});
var COPY_IN_STORE_DB_DEBOUNCE = createDebouncePolicy2({
  name: "box-copy-in-store-db",
  delayMs: 0
});
var COPY_IN_MANIFEST_RETRY = createRetryPolicy2({
  name: "box-copy-in-manifest",
  maxAttempts: BOX_STORE_MANIFEST_RETRY_ATTEMPTS,
  initialDelayMs: BOX_STORE_MANIFEST_RETRY_DELAY_MS,
  maxDelayMs: BOX_STORE_MANIFEST_RETRY_DELAY_MS,
  shouldRetry: (error4) => error4 instanceof BoxStoreCanonicalWriteConflictError
});
var COPY_IN_HYDRATE_ATTEMPTS = 8;
function resolveCopyInAttempts(env = process.env) {
  const raw = env.SAND_BOX_COPY_IN_ATTEMPTS?.trim();
  if (raw == null || raw === "") return COPY_IN_HYDRATE_ATTEMPTS;
  const parsed = Number.parseInt(raw, 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : COPY_IN_HYDRATE_ATTEMPTS;
}
var TOKEN_REFRESH_LEEWAY_MS2 = 6e4;
var COPY_IN_STUCK_THRESHOLD_MS = 5 * 60 * 1e3;
function resolveCopyInStuckThresholdMs(env = process.env) {
  const raw = env.SAND_BOX_COPY_IN_STUCK_MS?.trim();
  if (raw == null || raw === "") return COPY_IN_STUCK_THRESHOLD_MS;
  const parsed = Number.parseInt(raw, 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : COPY_IN_STUCK_THRESHOLD_MS;
}
function buildCopyInWatchdogEvent(input) {
  const metadata = {
    outcome: input.progressedSinceLastTick ? "slow" : "stuck",
    reason: input.progressedSinceLastTick ? "moving-data-in-slow-but-advancing" : "moving-data-in-exceeded-threshold",
    manifest_entries: String(input.progress.total),
    files: String(input.progress.files),
    bytes: String(input.progress.bytes),
    duration_ms: String(input.elapsedMs),
    threshold_ms: String(input.thresholdMs)
  };
  const trace2 = input.trace;
  if (trace2?.copyStage != null) metadata.stage = trace2.copyStage;
  if (trace2?.fileEntries != null) metadata.file_entries = String(trace2.fileEntries);
  if (trace2?.symlinkEntries != null) metadata.symlink_entries = String(trace2.symlinkEntries);
  if (trace2?.symlinksStarted != null) metadata.symlinks_started = String(trace2.symlinksStarted);
  if (trace2?.symlinksCompleted != null)
    metadata.symlinks_completed = String(trace2.symlinksCompleted);
  if (trace2?.symlinksInFlight != null) metadata.symlinks_in_flight = String(trace2.symlinksInFlight);
  if (trace2?.activeSymlinkSteps != null) {
    const activeSteps = Object.entries(trace2.activeSymlinkSteps).filter(([, count]) => count > 0).map(([step, count]) => `${step}:${count}`).join(",");
    if (activeSteps !== "") metadata.active_symlink_steps = activeSteps;
  }
  return {
    level: input.progressedSinceLastTick ? "info" : "warn",
    metadata
  };
}
async function resolveCopyInDownloadOwner(deps) {
  const getuid = deps?.getuid ?? process.getuid;
  if (getuid == null || getuid() !== 0) return void 0;
  try {
    const home = await (deps?.statHomeDir ?? (() => (0, import_promises40.stat)(BOX_HOME_DIR)))();
    return home.uid > 0 ? { uid: home.uid, gid: home.gid } : void 0;
  } catch {
    return void 0;
  }
}
async function runBoxCopyIn(deps) {
  const log4 = deps.log ?? (() => {
  });
  let manifestPresent;
  let manifest;
  let primaryFullyHydrated;
  try {
    ({
      present: manifestPresent,
      manifest,
      fullyHydrated: primaryFullyHydrated
    } = await deps.sync.readManifestStrictDetailed());
  } catch (error4) {
    return {
      outcome: "failed",
      reason: `store manifest unreadable: ${errorMessage(error4)}`,
      manifestEntries: 0,
      storeDbEntries: 0,
      files: 0,
      bytes: 0,
      verified: 0,
      failures: [errorMessage(error4)]
    };
  }
  let downloadVia = deps.sync;
  let hydrateSource;
  let downloadFromLegacy = false;
  let authoritativeStoreDbEntries;
  let authoritativeStoreDbAgentIds;
  if ((!manifestPresent || primaryFullyHydrated === false) && deps.legacySync != null) {
    let legacyManifest;
    try {
      legacyManifest = await deps.legacySync.readManifestStrict();
    } catch (error4) {
      return {
        outcome: "failed",
        reason: `legacy store manifest unreadable: ${errorMessage(error4)}`,
        manifestEntries: 0,
        storeDbEntries: 0,
        files: 0,
        bytes: 0,
        verified: 0,
        failures: [errorMessage(error4)],
        hydrateSource: "legacy"
      };
    }
    if (legacyManifest.size > 0) {
      if (deps.legacySync.manifestV2Enabled === true) {
        deps.sync.enrollManifestV2?.();
      }
      authoritativeStoreDbEntries = countStoreDbManifestEntries(legacyManifest);
      authoritativeStoreDbAgentIds = getStoreDbManifestAgentIds(legacyManifest);
      hydrateSource = "legacy";
      if (primaryFullyHydrated === false && manifest.size > 0) {
        const primaryStoreDbAgentIds = getStoreDbManifestAgentIds(manifest);
        if (authoritativeStoreDbAgentIds.size === 0) {
          return {
            outcome: "failed",
            reason: `${INCOMPLETE_LEGACY_HYDRATE_REASON} legacy source has no store.db identities to validate V2`,
            manifestEntries: manifest.size,
            storeDbEntries: 0,
            restoredStoreDbEntries: 0,
            files: 0,
            bytes: 0,
            verified: 0,
            failures: ["legacy source store.db identity set is empty"],
            hydrateSource
          };
        }
        const primaryCoversLegacyAgents = [...authoritativeStoreDbAgentIds].every(
          (agentId) => primaryStoreDbAgentIds.has(agentId)
        );
        if (!primaryCoversLegacyAgents) {
          return {
            outcome: "failed",
            reason: `${INCOMPLETE_LEGACY_HYDRATE_REASON} primary V2 store.db coverage is below the legacy source`,
            manifestEntries: manifest.size,
            storeDbEntries: authoritativeStoreDbEntries,
            restoredStoreDbEntries: [...authoritativeStoreDbAgentIds].filter(
              (agentId) => primaryStoreDbAgentIds.has(agentId)
            ).length,
            files: 0,
            bytes: 0,
            verified: 0,
            failures: ["incomplete primary V2 store.db agent coverage"],
            hydrateSource
          };
        }
        log4(
          `primary V2 manifest is not sealed but covers all ${authoritativeStoreDbEntries} legacy store.db entries; hydrating the newer V2 store`
        );
      } else {
        log4(
          `own store never seeded; hydrating ${legacyManifest.size} entries from the legacy store (v2 migration)`
        );
        manifest = legacyManifest;
        downloadVia = deps.legacySync;
        downloadFromLegacy = true;
      }
    } else if (primaryFullyHydrated === false) {
      return {
        outcome: "failed",
        reason: "legacy source manifest is empty for incomplete primary",
        manifestEntries: manifest.size,
        storeDbEntries: countStoreDbManifestEntries(manifest),
        restoredStoreDbEntries: 0,
        files: 0,
        bytes: 0,
        verified: 0,
        failures: ["legacy source manifest is empty"],
        hydrateSource: "legacy"
      };
    }
  }
  if (manifest.size === 0) {
    return empty("store empty; first boot");
  }
  if (hydrateSource === "legacy") {
    try {
      if (deps.sync.markLegacyHydrationIncomplete == null) {
        throw new SandBoxStoreSyncError("primary sync cannot mark legacy hydrate incomplete");
      }
      await deps.sync.markLegacyHydrationIncomplete();
    } catch (error4) {
      return {
        outcome: "failed",
        reason: `failed to mark legacy hydrate incomplete: ${errorMessage(error4)}`,
        manifestEntries: manifest.size,
        storeDbEntries: countStoreDbManifestEntries(manifest),
        files: 0,
        bytes: 0,
        verified: 0,
        failures: [errorMessage(error4)],
        hydrateSource
      };
    }
  }
  const advertisedStoreDbEntries = authoritativeStoreDbEntries ?? countStoreDbManifestEntries(manifest);
  let summary;
  try {
    summary = await downloadVia.download(deps.targetDir, {
      manifest,
      onProgress: deps.onProgress,
      onTrace: deps.onTrace,
      ...deps.downloadOwner
    });
  } catch (error4) {
    return {
      outcome: "failed",
      reason: `download threw: ${errorMessage(error4)}`,
      manifestEntries: manifest.size,
      storeDbEntries: advertisedStoreDbEntries,
      restoredStoreDbEntries: 0,
      files: 0,
      bytes: 0,
      verified: 0,
      failures: [errorMessage(error4)],
      hydrateSource
    };
  }
  const restoredStoreDbEntries = authoritativeStoreDbAgentIds == null ? countStoreDbManifestEntries(
    new Map([...manifest].filter(([relPath]) => (0, import_node_fs30.existsSync)((0, import_node_path58.join)(deps.targetDir, relPath))))
  ) : [...authoritativeStoreDbAgentIds].filter(
    (agentId) => (0, import_node_fs30.existsSync)((0, import_node_path58.join)(deps.targetDir, "home/box/sand-data/agents", agentId, "store.db"))
  ).length;
  const legacyStoreDbsComplete = restoredStoreDbEntries >= advertisedStoreDbEntries;
  const fullyHydrated = isBoxStoreFullyHydrated({
    hydrateSource: downloadFromLegacy ? "legacy" : void 0,
    failures: summary.failures,
    manifestEntries: manifest.size,
    files: summary.files,
    verified: summary.verified,
    authoritativeStoreDbEntries: advertisedStoreDbEntries,
    restoredStoreDbEntries
  }) && (hydrateSource !== "legacy" || legacyStoreDbsComplete);
  if (!fullyHydrated) {
    log4(
      `partial hydrate: ${summary.files}/${manifest.size} files, ${summary.failures.length} failures`
    );
    const reason = hydrateSource === "legacy" && !legacyStoreDbsComplete ? `${INCOMPLETE_LEGACY_HYDRATE_REASON} advertised_store_db=${advertisedStoreDbEntries} restored_store_db=${restoredStoreDbEntries} advisory_advertised_files=${manifest.size} advisory_restored_files=${summary.files}` : `partial hydrate (${summary.files}/${manifest.size} files, ${summary.failures.length} failures)`;
    return {
      outcome: "failed",
      reason,
      manifestEntries: manifest.size,
      storeDbEntries: advertisedStoreDbEntries,
      restoredStoreDbEntries,
      files: summary.files,
      bytes: summary.bytes,
      verified: summary.verified,
      failures: summary.failures,
      hydrateSource
    };
  }
  if (hydrateSource === "legacy") {
    try {
      if (deps.sync.markLegacyHydrationCompleteForHandoff == null) {
        throw new SandBoxStoreSyncError("primary sync cannot persist legacy hydrate handoff");
      }
      await deps.sync.markLegacyHydrationCompleteForHandoff();
    } catch (error4) {
      log4(
        `failed to persist legacy hydrate handoff after complete restore: ${errorMessage(error4)}`
      );
    }
  }
  return {
    outcome: "hydrated",
    reason: hydrateSource === "legacy" ? "store hydrated from legacy (v2 migration)" : "store hydrated",
    manifestEntries: manifest.size,
    storeDbEntries: advertisedStoreDbEntries,
    files: summary.files,
    bytes: summary.bytes,
    verified: summary.verified,
    failures: [],
    hydrateSource
  };
}
async function runBoxCopyInWithRetry(deps, options2) {
  let advertisedLegacyManifest;
  const legacySync = deps.legacySync;
  const retryDeps = legacySync == null ? deps : {
    ...deps,
    legacySync: {
      get manifestV2Enabled() {
        return legacySync.manifestV2Enabled;
      },
      download: legacySync.download.bind(legacySync),
      readManifestStrict: async () => {
        if (advertisedLegacyManifest != null) {
          return advertisedLegacyManifest;
        }
        const liveLegacyManifest = await legacySync.readManifestStrict();
        if (liveLegacyManifest.size > 0) {
          advertisedLegacyManifest = liveLegacyManifest;
        }
        return liveLegacyManifest;
      }
    }
  };
  let result = await runBoxCopyIn(retryDeps);
  for (let attempt = 1; attempt < options2.attempts && isTransientCopyInFailure(result); attempt += 1) {
    const backoff2 = options2.backoffMs(attempt);
    deps.log?.(
      `copy-in failed transiently (attempt ${attempt}/${options2.attempts}): ${result.reason}; retrying in ${backoff2}ms`
    );
    await options2.sleep(backoff2, attempt);
    result = await runBoxCopyIn(retryDeps);
  }
  return result;
}
async function executeBoxCopyInFromEnv(env = process.env) {
  const startedAt = Date.now();
  const log4 = (message) => console.log(`[box-copy-in] ${message}`);
  if (!isBoxStoreCopyInEnabled(env)) {
    log4("disabled (SAND_BOX_STORE_COPY_IN not truthy); no-op");
    return BOX_COPY_IN_EXIT_NOOP;
  }
  const sandRoot = getSandRootDir();
  const storeId = await resolveCopyInStoreId(env, new SandSourceMap());
  if (storeId == null) {
    log4(
      "no per-box store id (SAND_BOX_STORE_ID unset and no source-map entry); boot fresh \u2014 no-op"
    );
    return BOX_COPY_IN_EXIT_NOOP;
  }
  const backendPolicy = getBoxStoreBackendPolicy(env);
  const accessToken = backendPolicy.localDir != null ? null : makeCopyInAccessTokenGetter(env, getSandInferenceBackendUrl(), log4);
  const sync = new BoxStoreSync({
    objectStoreProvider: resolveBoxObjectStoreProvider({
      env,
      agentStore: {
        getAccessToken: accessToken ?? (async () => ""),
        getMachineId: () => getOrCreateHostMachineId()
      }
    }),
    resolveStoreId: async () => storeId,
    categories: [],
    manifestV2: env[SAND_MANIFEST_V2_ENV] === "1",
    storeDbDebounce: COPY_IN_STORE_DB_DEBOUNCE,
    manifestRetry: COPY_IN_MANIFEST_RETRY,
    hydrationHandoffMarkerPath: (0, import_node_path58.join)(sandRoot, BOX_STORE_HYDRATION_HANDOFF_FILE_NAME),
    downloadConcurrency: resolveCopyInConcurrency(env),
    log: log4
  });
  const legacySync = backendPolicy.kind === "sand-box-store-v2" ? new BoxStoreSync({
    objectStoreProvider: new AgentStoreObjectStoreProvider({
      getAccessToken: accessToken ?? (async () => ""),
      getMachineId: () => getOrCreateHostMachineId()
    }),
    resolveStoreId: async () => storeId,
    categories: [],
    manifestV2: env[SAND_MANIFEST_V2_ENV] === "1",
    storeDbDebounce: COPY_IN_STORE_DB_DEBOUNCE,
    manifestRetry: COPY_IN_MANIFEST_RETRY,
    downloadConcurrency: resolveCopyInConcurrency(env),
    log: (message) => log4(`[legacy] ${message}`)
  }) : void 0;
  const telemetry = new SandStructuredLogTelemetry({
    getAccessToken: async () => {
      if (accessToken == null) return "";
      try {
        return await accessToken();
      } catch {
        return "";
      }
    },
    getMachineId: () => getOrCreateHostMachineId(),
    identityTags: {
      ...resolveSandBoxIdentityTags(env),
      store_backend: backendPolicy.kind
    },
    flushPolling: createPollingPolicy2({
      name: "sand-box-copy-in-telemetry-flush",
      intervalMs: TELEMETRY_FLUSH_TICK_MS
    }),
    submitDeadline: createDeadlinePolicy2({
      name: "sand-box-copy-in-structured-log-submit",
      timeoutMs: STRUCTURED_LOG_SUBMIT_DEADLINE_MS
    })
  });
  pinBoxStoreDiagnosticsReporter(
    (diagnostic) => telemetry.reportHostExtensionDiagnostic(diagnostic)
  );
  let lastProgress = {
    files: 0,
    bytes: 0,
    total: 0
  };
  let progressEvents = 0;
  let lastTraceStatus = {};
  const reportCopyIn = (result) => {
    telemetry.reportBoxCopyIn(result.outcome === "failed" ? "error" : "info", {
      outcome: result.outcome,
      hydrate_source: result.hydrateSource,
      reason: bucketCopyInReason(result),
      error_class: classifyCopyInFailure(result),
      error_summary: result.outcome === "failed" ? redactCopyInErrorForTelemetry(result.failures[0] ?? result.reason) : "",
      manifest_entries: String(result.manifestEntries),
      store_db_entries: String(result.storeDbEntries),
      restored_store_db_entries: result.restoredStoreDbEntries == null ? void 0 : String(result.restoredStoreDbEntries),
      files: String(result.files),
      bytes: String(result.bytes),
      verified: String(result.verified),
      failures: String(result.failures.length),
      duration_ms: String(Date.now() - startedAt)
    });
  };
  telemetry.reportBoxCopyIn("info", {
    outcome: "started",
    reason: "hydrate-started",
    duration_ms: "0"
  });
  const stuckThresholdMs = resolveCopyInStuckThresholdMs(env);
  let progressEventsAtLastTick = 0;
  const stuckWatchdog = createIdleWatchdogPolicy2({
    name: "box-copy-in-stuck",
    idleMs: stuckThresholdMs
  });
  const stuckWatchdogHandle = stuckWatchdog.arm(() => {
    const elapsedMs2 = Date.now() - startedAt;
    const tick = buildCopyInWatchdogEvent({
      elapsedMs: elapsedMs2,
      thresholdMs: stuckThresholdMs,
      progressedSinceLastTick: progressEvents > progressEventsAtLastTick,
      progress: lastProgress,
      trace: lastTraceStatus
    });
    progressEventsAtLastTick = progressEvents;
    log4(
      `STILL copying after ${elapsedMs2}ms (files=${lastProgress.files}/${lastProgress.total} bytes=${lastProgress.bytes} active_symlink_steps=${tick.metadata.active_symlink_steps ?? "none"}); emitting ${tick.metadata.outcome} event`
    );
    telemetry.reportBoxCopyIn(tick.level, tick.metadata);
    stuckWatchdogHandle.kick();
  });
  try {
    const lockPath = (0, import_node_path58.join)(sandRoot, "box-store-sync.lock");
    const lock = await acquireCopyInLock(lockPath, log4);
    if (lock == null) {
      log4("could not acquire box-store lock (live writer?); failing closed");
      const lockResult = {
        outcome: "failed",
        reason: "lock-held",
        manifestEntries: 0,
        storeDbEntries: 0,
        files: 0,
        bytes: 0,
        verified: 0,
        failures: []
      };
      makeCopyInStatusWriter()(buildCopyInStatusFromResult(lockResult), {
        force: true
      });
      reportCopyIn(lockResult);
      return BOX_COPY_IN_EXIT_FAILED;
    }
    const writeStatus = makeCopyInStatusWriter();
    writeStatus({ phase: "copying", restored: 0, total: 0, bytes: 0 }, { force: true });
    try {
      const hydrateAttempts = resolveCopyInAttempts(env);
      const hydrateRetry = createRetryPolicy2({
        name: "box-copy-in-hydrate",
        maxAttempts: hydrateAttempts,
        initialDelayMs: COPY_IN_RETRY_BASE_MS,
        maxDelayMs: COPY_IN_RETRY_MAX_MS
      });
      const result = await runBoxCopyInWithRetry(
        {
          sync,
          legacySync,
          targetDir: "/",
          downloadOwner: await resolveCopyInDownloadOwner(),
          log: log4,
          onProgress: (progress) => {
            progressEvents += 1;
            lastProgress = {
              files: progress.files,
              bytes: progress.bytes,
              total: progress.total
            };
            writeStatus({
              phase: "copying",
              restored: progress.files,
              total: progress.total,
              bytes: progress.bytes,
              ...lastTraceStatus
            });
          },
          onTrace: (trace2) => {
            const copyStage = trace2.event === "manifest-planned" ? "manifest" : "symlink";
            lastTraceStatus = {
              copyStage,
              fileEntries: trace2.fileEntries,
              symlinkEntries: trace2.symlinkEntries,
              symlinksStarted: trace2.symlinksStarted,
              symlinksCompleted: trace2.symlinksCompleted,
              symlinksInFlight: trace2.symlinksInFlight,
              activeSymlinkSteps: trace2.activeSymlinkSteps
            };
          }
        },
        {
          attempts: hydrateAttempts,
          backoffMs: (attempt) => Math.min(COPY_IN_RETRY_BASE_MS * 2 ** (attempt - 1), COPY_IN_RETRY_MAX_MS),
          sleep: async (_ms, attempt) => {
            const wait = hydrateRetry.schedule(attempt);
            try {
              await wait.elapsed;
            } finally {
              wait.dispose();
            }
          }
        }
      );
      writeStatus(buildCopyInStatusFromResult(result), { force: true });
      log4(
        `result outcome=${result.outcome} store_entries=${result.manifestEntries} files=${result.files} bytes=${result.bytes} verified=${result.verified} failures=${result.failures.length} duration_ms=${Date.now() - startedAt} reason="${result.reason}"`
      );
      for (const failure2 of result.failures.slice(0, 20)) {
        log4(`  failure: ${failure2}`);
      }
      reportCopyIn(result);
      return outcomeToExitCode(result.outcome);
    } catch (error4) {
      const thrown = {
        outcome: "failed",
        reason: `copy-in threw: ${errorMessage(error4)}`,
        manifestEntries: 0,
        storeDbEntries: 0,
        files: 0,
        bytes: 0,
        verified: 0,
        failures: [errorMessage(error4)]
      };
      writeStatus(buildCopyInStatusFromResult(thrown), { force: true });
      reportCopyIn(thrown);
      return BOX_COPY_IN_EXIT_FAILED;
    } finally {
      await lock.release().catch(() => {
      });
    }
  } finally {
    stuckWatchdogHandle.dispose();
    await telemetry.dispose().catch(() => {
    });
  }
}
function bucketCopyInReason(result) {
  if (result.outcome === "hydrated") return "hydrated";
  if (result.outcome === "noop") return "noop";
  const reason = result.reason;
  if (reason.startsWith(INCOMPLETE_LEGACY_HYDRATE_REASON)) {
    return INCOMPLETE_LEGACY_HYDRATE_REASON;
  }
  if (reason.startsWith("partial hydrate")) return "partial-hydrate";
  if (reason.startsWith("store manifest unreadable") || reason.startsWith("legacy store manifest unreadable")) {
    return "manifest-unreadable";
  }
  if (reason.startsWith("download threw")) return "download-error";
  return "error";
}
function classifyCopyInFailure(result) {
  if (result.outcome !== "failed") return "";
  if (result.reason.startsWith("lock-held")) return "lock-held";
  const text2 = (result.failures[0] ?? result.reason).toLowerCase();
  if (/no inference credential/.test(text2)) return "no-credential";
  if (/\b(401|403)\b|forbidden|access denied|unauthorized|unauthenticated|notloggedin|does not have access|not authorized|access is not enabled/.test(
    text2
  )) {
    return "auth";
  }
  if (/timed?\s?out|etimedout|deadline/.test(text2)) return "timeout";
  if (/enotfound|econnrefused|econnreset|fetch failed|network|socket|getaddrinfo|dns/.test(text2)) {
    return "network";
  }
  if (/nosuchkey|presign|amazonaws|s3|bucket/.test(text2)) return "s3";
  return "unknown";
}
function isTransientCopyInFailure(result) {
  if (result.outcome !== "failed") return false;
  if (result.reason.includes("primary V2 store.db coverage is below") || result.reason.includes("no store.db identities to validate V2") || result.reason.startsWith("legacy source manifest is empty")) {
    return false;
  }
  if (result.reason.startsWith("partial hydrate") || result.reason.startsWith(INCOMPLETE_LEGACY_HYDRATE_REASON)) {
    return true;
  }
  const cls = classifyCopyInFailure(result);
  return cls !== "auth" && cls !== "no-credential" && cls !== "lock-held";
}
function redactCopyInErrorForTelemetry(raw) {
  return raw.replace(/https?:\/\/\S+/gi, "<url>").replace(/\/[^\s"']+/g, "<path>").replace(/[A-Za-z0-9_-]{24,}/g, "<id>").replace(/\s+/g, " ").trim().slice(0, 200);
}
function outcomeToExitCode(outcome) {
  switch (outcome) {
    case "hydrated":
      return BOX_COPY_IN_EXIT_HYDRATED;
    case "failed":
      return BOX_COPY_IN_EXIT_FAILED;
    case "noop":
      return BOX_COPY_IN_EXIT_NOOP;
  }
}
async function resolveCopyInStoreId(env, sourceMap) {
  const override = env.SAND_BOX_STORE_ID?.trim();
  if (override != null && override.length > 0 && isAgentStoreSourceId(override)) {
    return override;
  }
  return (await sourceMap.getBoxStore())?.sourceId ?? null;
}
function makeCopyInAccessTokenGetter(env, backendUrl, log4) {
  let cached3;
  return async () => {
    if (cached3 != null && cached3.expiresAtMs - Date.now() > TOKEN_REFRESH_LEEWAY_MS2) {
      return cached3.token;
    }
    const renewed = await withRetry(
      "inference credential",
      () => fetchCopyInCredential(env, backendUrl),
      log4
    );
    cached3 = { token: renewed.accessToken, expiresAtMs: renewed.expiresAtMs };
    return renewed.accessToken;
  };
}
async function fetchCopyInCredential(env, backendUrl) {
  const devTokenFile = env[SAND_DEV_INFERENCE_TOKEN_FILE_ENV]?.trim();
  if (devTokenFile != null && devTokenFile.length > 0) {
    return readDevInferenceCredentialFile({ path: devTokenFile });
  }
  const credential = env[SAND_INFERENCE_RENEWAL_CREDENTIAL_ENV]?.trim();
  if (credential != null && credential.length > 0) {
    return renewSandBoxInferenceCredential({ backendUrl, credential });
  }
  throw new SandBoxStoreSyncError(
    `no inference credential for copy-in (set ${SAND_INFERENCE_RENEWAL_CREDENTIAL_ENV} or ${SAND_DEV_INFERENCE_TOKEN_FILE_ENV})`
  );
}
async function acquireCopyInLock(lockPath, log4) {
  try {
    const result = await tryAcquireStoreLock({
      lockPath,
      windowId: `sand-copy-in-${process.pid}`
    });
    if (result.kind === "acquired") {
      return { release: () => result.lock.dispose() };
    }
    return null;
  } catch (error4) {
    log4(`store lock error: ${errorMessage(error4)}`);
    return null;
  }
}
async function withRetry(label, fn, log4) {
  return COPY_IN_CREDENTIAL_RETRY.runWithRetry(async (attempt) => {
    try {
      return await fn();
    } catch (error4) {
      if (attempt < COPY_IN_RETRY_ATTEMPTS) {
        const backoff2 = Math.min(COPY_IN_RETRY_BASE_MS * 2 ** (attempt - 1), COPY_IN_RETRY_MAX_MS);
        log4(
          `${label} failed (attempt ${attempt}/${COPY_IN_RETRY_ATTEMPTS}): ${errorMessage(error4)}; retrying in ${backoff2}ms`
        );
      }
      throw error4;
    }
  });
}
function empty(reason) {
  return {
    outcome: "noop",
    reason,
    manifestEntries: 0,
    storeDbEntries: 0,
    files: 0,
    bytes: 0,
    verified: 0,
    failures: []
  };
}

// src/host/gateway-config.ts
var import_node_crypto19 = require("node:crypto");
var import_node_fs31 = require("node:fs");

// src/host/gateway-protocol.ts
function parseCommandArgs(body) {
  return body.length > 0 ? JSON.parse(body) : {};
}
var SAND_GATEWAY_COMMANDS = {
  getTranscript: (api) => api.getTranscript(),
  getAgentTranscript: (api, body) => api.getAgentTranscript(parseCommandArgs(body)),
  getAgentTranscriptPage: (api, body) => api.getAgentTranscriptPage(parseCommandArgs(body)),
  openAgentWindowed: (api, body) => api.openAgentWindowed(parseCommandArgs(body)),
  getAgentTranscriptWindow: (api, body) => api.getAgentTranscriptWindow(parseCommandArgs(body)),
  openAgentTail: (api, body) => api.openAgentTail(parseCommandArgs(body)),
  getAgentTranscriptTail: (api, body) => api.getAgentTranscriptTail(parseCommandArgs(body)),
  getAgentThread: (api, body) => api.getAgentThread(parseCommandArgs(body)),
  sendPrompt: (api, body) => api.sendPrompt(parseCommandArgs(body)),
  promptAcceptanceStatus: (api, body) => api.promptAcceptanceStatus(parseCommandArgs(body)),
  respondToWidget: (api, body) => api.respondToWidget(parseCommandArgs(body)),
  resolveAutoReviewApproval: (api, body) => api.resolveAutoReviewApproval(parseCommandArgs(body)),
  resolveLocalToolPermission: (api, body) => api.resolveLocalToolPermission(parseCommandArgs(body)),
  dismissWidget: (api, body) => api.dismissWidget(parseCommandArgs(body)),
  submitSecret: (api, body) => api.submitSecret(parseCommandArgs(body)),
  reactToMessage: (api, body) => api.reactToMessage(parseCommandArgs(body)),
  appendConnectorCard: (api, body) => api.appendConnectorCard(parseCommandArgs(body)),
  listAgents: (api) => api.listAgents(),
  countAgents: (api) => api.countAgents(),
  searchAgents: (api, body) => api.searchAgents(parseCommandArgs(body)),
  searchMedia: (api, body) => api.searchMedia(parseCommandArgs(body)),
  createAgent: (api, body) => api.createAgent(parseCommandArgs(body)),
  kickstartAgent: (api, body) => api.kickstartAgent(parseCommandArgs(body)),
  requestDiskSaverAudit: (api, body) => api.requestDiskSaverAudit(parseCommandArgs(body)),
  createGroup: (api, body) => api.createGroup(parseCommandArgs(body)),
  setGroupMembers: (api, body) => api.setGroupMembers(parseCommandArgs(body)),
  updateAgent: (api, body) => api.updateAgent(parseCommandArgs(body)),
  deleteAgent: (api, body) => api.deleteAgent(parseCommandArgs(body)),
  deleteAgents: (api, body) => api.deleteAgents(parseCommandArgs(body)),
  duplicateAgent: (api, body) => api.duplicateAgent(parseCommandArgs(body)),
  setAgentUnread: (api, body) => api.setAgentUnread(parseCommandArgs(body)),
  setAgentNotificationsEnabled: (api, body) => api.setAgentNotificationsEnabled(parseCommandArgs(body)),
  setAgentNotifyOnUpdates: (api, body) => api.setAgentNotifyOnUpdates(parseCommandArgs(body)),
  setAgentHiddenFromSidebar: (api, body) => api.setAgentHiddenFromSidebar(parseCommandArgs(body)),
  openAgent: (api, body) => api.openAgent(parseCommandArgs(body)),
  setWindowFocused: (api, body) => api.setWindowFocused(parseCommandArgs(body)),
  getAgentMemories: (api, body) => api.getAgentMemories(parseCommandArgs(body)),
  deleteAgentMemory: (api, body) => api.deleteAgentMemory(parseCommandArgs(body)),
  clearAgentMemories: (api, body) => api.clearAgentMemories(parseCommandArgs(body)),
  getAgentAutomations: (api, body) => api.getAgentAutomations(parseCommandArgs(body)),
  listAllAutomations: (api) => api.listAllAutomations(),
  isAgentNetworkEnabled: (api) => api.isAgentNetworkEnabled(),
  isGlobalSearchEnabled: (api) => api.isGlobalSearchEnabled(),
  isEgressTunnelAvailable: (api) => api.isEgressTunnelAvailable(),
  getSharingState: (api) => api.getSharingState(),
  createRoomFromAgent: (api, body) => api.createRoomFromAgent(parseCommandArgs(body)),
  createRoomInvite: (api, body) => api.createRoomInvite(parseCommandArgs(body)),
  joinSharedRoom: (api, body) => api.joinSharedRoom(parseCommandArgs(body)),
  respondToRoomJoinRequest: (api, body) => api.respondToRoomJoinRequest(parseCommandArgs(body)),
  createSharedRoom: (api, body) => api.createSharedRoom(parseCommandArgs(body)),
  addOwnAgentToSharedRoom: (api, body) => api.addOwnAgentToSharedRoom(parseCommandArgs(body)),
  removeOwnAgentFromSharedRoom: (api, body) => api.removeOwnAgentFromSharedRoom(parseCommandArgs(body)),
  setSharedRoomTyping: (api, body) => api.setSharedRoomTyping(parseCommandArgs(body)),
  leaveSharedRoom: (api, body) => api.leaveSharedRoom(parseCommandArgs(body)),
  setAgentAutomationEnabled: (api, body) => api.setAgentAutomationEnabled(parseCommandArgs(body)),
  createAgentAutomation: (api, body) => api.createAgentAutomation(parseCommandArgs(body)),
  updateAgentAutomation: (api, body) => api.updateAgentAutomation(parseCommandArgs(body)),
  deleteAgentAutomation: (api, body) => api.deleteAgentAutomation(parseCommandArgs(body)),
  runAgentAutomationNow: (api, body) => api.runAgentAutomationNow(parseCommandArgs(body)),
  broadcastToAgents: (api, body) => api.broadcastToAgents(parseCommandArgs(body)),
  getAgentWorkflows: (api, body) => api.getAgentWorkflows(parseCommandArgs(body)),
  createAgentWorkflow: (api, body) => api.createAgentWorkflow(parseCommandArgs(body)),
  updateAgentWorkflow: (api, body) => api.updateAgentWorkflow(parseCommandArgs(body)),
  setAgentWorkflowEnabled: (api, body) => api.setAgentWorkflowEnabled(parseCommandArgs(body)),
  deleteAgentWorkflow: (api, body) => api.deleteAgentWorkflow(parseCommandArgs(body)),
  runAgentWorkflowNow: (api, body) => api.runAgentWorkflowNow(parseCommandArgs(body)),
  importAgentWorkflowText: (api, body) => api.importAgentWorkflowText(parseCommandArgs(body)),
  importAgentWorkflowUrl: (api, body) => api.importAgentWorkflowUrl(parseCommandArgs(body)),
  portAgentLocalSkills: (api, body) => api.portAgentLocalSkills(parseCommandArgs(body)),
  getConversationOutline: (api, body) => api.getConversationOutline(parseCommandArgs(body)),
  skillsCatalog: (api) => api.skillsCatalog(),
  syncPluginSkills: (api) => api.syncPluginSkills(),
  getPluginSyncStatus: (api) => api.getPluginSyncStatus(),
  getSkillPublishTargets: (api) => api.getSkillPublishTargets(),
  publishSkill: (api, body) => api.publishSkill(parseCommandArgs(body)),
  resyncPublishedSkill: (api, body) => api.resyncPublishedSkill(parseCommandArgs(body)),
  unpublishSkill: (api, body) => api.unpublishSkill(parseCommandArgs(body)),
  getAgentChannels: (api, body) => api.getAgentChannels(parseCommandArgs(body)),
  connectChannel: (api, body) => api.connectChannel(parseCommandArgs(body)),
  disconnectChannel: (api, body) => api.disconnectChannel(parseCommandArgs(body)),
  refreshChannel: (api, body) => api.refreshChannel(parseCommandArgs(body)),
  getListenerIntegrations: (api) => api.getListenerIntegrations(),
  getListenerConnectUrl: (api, body) => api.getListenerConnectUrl(parseCommandArgs(body)),
  getSubagents: (api, body) => api.getSubagents(parseCommandArgs(body)),
  getAsyncTasks: (api, body) => api.getAsyncTasks(parseCommandArgs(body)),
  setAgentAvatarBytes: (api, body) => api.setAgentAvatarBytes(parseCommandArgs(body)),
  getAgentAvatar: (api, body) => api.getAgentAvatar(parseCommandArgs(body)),
  getForeverBoxStatus: (api, body) => api.getForeverBoxStatus(parseCommandArgs(body)),
  getCloudAgentInfo: (api, body) => api.getCloudAgentInfo(parseCommandArgs(body)),
  ensureForeverBox: (api, body) => api.ensureForeverBox(parseCommandArgs(body)),
  resetForeverBox: (api, body) => api.resetForeverBox(parseCommandArgs(body)),
  updateForeverBox: (api, body) => api.updateForeverBox(parseCommandArgs(body)),
  autoUpdateBoxNow: (api) => api.autoUpdateBoxNow(),
  snapshotBoxStoreNow: (api, body) => api.snapshotBoxStoreNow(parseCommandArgs(body)),
  getBoxStoreStatus: (api) => api.getBoxStoreStatus(),
  clearBoxStoreNow: (api) => api.clearBoxStoreNow(),
  updateHostNow: (api, body) => api.updateHostNow(parseCommandArgs(body)),
  getHostStatus: (api) => api.getHostStatus(),
  setBoxMigrating: (api, body) => api.setBoxMigrating(parseCommandArgs(body)),
  prepareBoxForRecreate: (api) => api.prepareBoxForRecreate(),
  resumeBoxAfterRecreate: (api, body) => api.resumeBoxAfterRecreate(parseCommandArgs(body)),
  handBackForeverBox: (api, body) => api.handBackForeverBox(parseCommandArgs(body)),
  startTeachRecording: (api, body) => api.startTeachRecording(parseCommandArgs(body)),
  stopTeachRecording: (api, body) => api.stopTeachRecording(parseCommandArgs(body)),
  getTeachRecordingStatus: (api) => api.getTeachRecordingStatus(),
  getTrays: (api) => api.getTrays(),
  dismissTray: (api, body) => api.dismissTray(parseCommandArgs(body)),
  clearTrays: (api) => api.clearTrays(),
  uploadAttachment: (api, body) => api.uploadAttachment(parseCommandArgs(body)),
  readAttachmentImage: (api, body) => api.readAttachmentImage(parseCommandArgs(body)),
  readAttachmentText: (api, body) => api.readAttachmentText(parseCommandArgs(body)),
  readAttachmentChunk: (api, body) => api.readAttachmentChunk(parseCommandArgs(body)),
  getHostSettings: (api) => api.getHostSettings(),
  setHostSettings: (api, body) => api.setHostSettings(parseCommandArgs(body)),
  setBoxSecrets: (api, body) => api.setBoxSecrets(parseCommandArgs(body)),
  getBoxSecretsStatus: (api) => api.getBoxSecretsStatus(),
  completeMcpOAuth: (api, body) => api.completeMcpOAuth(parseCommandArgs(body)),
  requestWebAuthnCeremony: (api, body) => api.requestWebAuthnCeremony(parseCommandArgs(body)),
  refreshMcp: (api, body) => api.refreshMcp(parseCommandArgs(body)),
  listBoxMcpServers: (api, body) => api.listBoxMcpServers(parseCommandArgs(body))
};
var GATEWAY_PREPARE_UPGRADE_PATH = "/prepare-upgrade";
var LOOPBACK_HOSTS = /* @__PURE__ */ new Set(["127.0.0.1", "localhost", "::1", "[::1]"]);
function isLoopbackHost(host) {
  return LOOPBACK_HOSTS.has(host.trim().toLowerCase());
}
function stripSummaryInlineAvatar(summary) {
  if (summary.avatarDataUrl == null) return summary;
  return { ...summary, avatarDataUrl: null };
}
function stripSummaryRows(rows) {
  let isChanged = false;
  const stripped = rows.map((row) => {
    const slim = stripSummaryInlineAvatar(row);
    if (slim !== row) isChanged = true;
    return slim;
  });
  return isChanged ? stripped : rows;
}
function stripNullableSummary(summary) {
  return summary == null ? null : stripSummaryInlineAvatar(summary);
}
function stripCreateAgentResult(result) {
  const agent = stripSummaryInlineAvatar(result.agent);
  return agent === result.agent ? result : { ...result, agent };
}
var SAND_GATEWAY_SLIM_COMMANDS = {
  ...SAND_GATEWAY_COMMANDS,
  listAgents: async (api, body) => stripSummaryRows(await SAND_GATEWAY_COMMANDS.listAgents(api, body)),
  updateAgent: async (api, body) => stripNullableSummary(await SAND_GATEWAY_COMMANDS.updateAgent(api, body)),
  setGroupMembers: async (api, body) => stripNullableSummary(await SAND_GATEWAY_COMMANDS.setGroupMembers(api, body)),
  setAgentAvatarBytes: async (api, body) => stripNullableSummary(await SAND_GATEWAY_COMMANDS.setAgentAvatarBytes(api, body)),
  createAgent: async (api, body) => stripCreateAgentResult(await SAND_GATEWAY_COMMANDS.createAgent(api, body)),
  createGroup: async (api, body) => stripCreateAgentResult(await SAND_GATEWAY_COMMANDS.createGroup(api, body)),
  duplicateAgent: async (api, body) => stripCreateAgentResult(await SAND_GATEWAY_COMMANDS.duplicateAgent(api, body))
};
function stripInlineAvatarsFromEvent(event) {
  if (event.channel === "agents") {
    const agents = stripSummaryRows(event.payload.agents);
    if (agents === event.payload.agents) return event;
    return { channel: "agents", payload: { ...event.payload, agents } };
  }
  if (event.channel === "agent-upserted") {
    const agent = stripSummaryInlineAvatar(event.payload.agent);
    if (agent === event.payload.agent) return event;
    return { channel: "agent-upserted", payload: { ...event.payload, agent } };
  }
  return event;
}

// src/host/gateway-config.ts
var SandGatewayConfigError = class extends Error {
};
function isTruthyEnv(value) {
  if (value == null) return false;
  const normalized = value.trim().toLowerCase();
  return normalized === "1" || normalized === "true" || normalized === "yes";
}
function readPort(raw) {
  if (raw == null || raw.length === 0) return void 0;
  const parsed = Number.parseInt(raw, 10);
  return Number.isInteger(parsed) && parsed > 0 ? parsed : void 0;
}
function resolveTls(env) {
  const certPath = env.SAND_GATEWAY_TLS_CERT?.trim();
  const keyPath = env.SAND_GATEWAY_TLS_KEY?.trim();
  if ((certPath == null || certPath.length === 0) && (keyPath == null || keyPath.length === 0)) {
    return void 0;
  }
  if (certPath == null || certPath.length === 0 || keyPath == null || keyPath.length === 0) {
    throw new SandGatewayConfigError(
      "Gateway TLS needs both SAND_GATEWAY_TLS_CERT and SAND_GATEWAY_TLS_KEY."
    );
  }
  try {
    return { cert: (0, import_node_fs31.readFileSync)(certPath), key: (0, import_node_fs31.readFileSync)(keyPath) };
  } catch (error4) {
    throw new SandGatewayConfigError(
      `Failed to read gateway TLS cert/key (${certPath}, ${keyPath}): ${String(error4)}`
    );
  }
}
function resolveGatewayServerConfig(env = process.env, generateToken = () => (0, import_node_crypto19.randomBytes)(32).toString("base64url")) {
  const host = env.SAND_GATEWAY_BIND_HOST?.trim() || "127.0.0.1";
  const port = readPort(env.SAND_HOST_PORT);
  const tls = resolveTls(env);
  const pinnedToken = env.SAND_GATEWAY_TOKEN?.trim();
  const requireAuth = !isLoopbackHost(host) || isTruthyEnv(env.SAND_GATEWAY_REQUIRE_AUTH) || pinnedToken != null && pinnedToken.length > 0;
  const authToken = requireAuth ? pinnedToken != null && pinnedToken.length > 0 ? pinnedToken : generateToken() : void 0;
  return { host, port, authToken, tls };
}
function gatewayScheme(config3) {
  return config3.tls != null ? "https" : "http";
}

// src/host/gateway-server.ts
var import_node_crypto20 = require("node:crypto");
var import_node_http3 = require("node:http");
var import_node_https3 = require("node:https");
var import_node_zlib3 = require("node:zlib");

// src/shared/agents/agents.ts
var SAND_AGENT_PURPOSES = [
  "disk-saver",
  "plugin-auth"
];
function isSandAgentPurpose(value) {
  return typeof value === "string" && SAND_AGENT_PURPOSES.includes(value);
}
var TEMPLATE_ID_PATTERN = /^[a-z0-9-]{1,64}$/;
function sanitizeTemplateId(value) {
  return typeof value === "string" && TEMPLATE_ID_PATTERN.test(value) ? value : void 0;
}
function areAgentActivitiesEqual(left, right) {
  if (left === right) return true;
  if (left == null || right == null) return false;
  return left.kind === right.kind && left.tool === right.tool && left.detail === right.detail && left.target === right.target && left.callId === right.callId;
}
var SAND_DEFAULT_AGENT_NAME = "New Bot";
var LEGACY_SAND_DEFAULT_AGENT_NAME = "New Agent";
function isSandDefaultAgentName(name17) {
  const trimmed = name17.trim();
  return trimmed === SAND_DEFAULT_AGENT_NAME || trimmed === LEGACY_SAND_DEFAULT_AGENT_NAME;
}
var GROUP_MAX_MEMBERS = 6;
var MAX_AGENTS_PER_USER = 50;
var SAND_AGENT_LIMIT_MESSAGE = `${MAX_AGENTS_PER_USER} is the maximum`;
var SandAgentLimitError = class extends Error {
  constructor() {
    super(SAND_AGENT_LIMIT_MESSAGE);
    this.name = "SandAgentLimitError";
  }
};
function isSandAgentLimitError(error4) {
  return error4 instanceof Error && error4.message === SAND_AGENT_LIMIT_MESSAGE;
}

// src/shared/gateway-wire.ts
var GATEWAY_API_PREFIX = "/api";
var GATEWAY_EVENTS_PATH = "/events";
var GATEWAY_HEALTH_PATH = "/health";
var GATEWAY_AUTH_SCHEME = "Bearer";
var GATEWAY_SLIM_AVATARS_HEADER = "x-sand-slim-avatars";
var GATEWAY_MINT_DEDUPE_HEADER = "x-sand-mint-dedupe";
var GATEWAY_TRACEPARENT_HEADER = "traceparent";
var GATEWAY_AVATARS_PATH = "/avatars";

// src/shared/local-exec-gateway.ts
var GATEWAY_LOCAL_EXEC_REQUESTS_PATH = "/local-exec/requests";
var GATEWAY_LOCAL_EXEC_RESPONSES_PATH = "/local-exec/responses";
var SAND_NO_LOCAL_MACHINE_MESSAGE = "Your local machine isn't connected right now (the Grok Bot desktop app must be open and online to run commands on it). Try again once it's reachable.";
var COMPUTER_UNAVAILABLE_SUFFIX = "is unavailable \u2014 it looks disconnected. Reconnect it (or focus the computer you want commands to run on) and try again.";
var SAND_COMPUTER_UNAVAILABLE_MESSAGE = `Your computer ${COMPUTER_UNAVAILABLE_SUFFIX}`;
function sandComputerUnavailableMessage(label) {
  if (label === void 0 || label.length === 0) {
    return SAND_COMPUTER_UNAVAILABLE_MESSAGE;
  }
  return `Your computer "${label}" ${COMPUTER_UNAVAILABLE_SUFFIX}`;
}
var SAND_LOCAL_EXEC_LIVENESS_WINDOW_MS = 3e4;
var SAND_LOCAL_EXEC_RESPONSE_TIMEOUT_MS = 1e4;
var DEFAULT_MAX_LOCAL_EXEC_FILE_BYTES = 100 * 1024 * 1024;
function describeLocalExecBytes(bytes) {
  return `${(bytes / (1024 * 1024)).toFixed(1)} MiB`;
}
function localExecFileTooLargeMessage(actualBytes, maxBytes) {
  return `File is ${describeLocalExecBytes(actualBytes)}, which exceeds Grok Bot's ${describeLocalExecBytes(maxBytes)} limit for reading or transferring a single file over local-exec. Read a slice with offset/limit, or use a shell command (grep, head, tail) to extract just what you need.`;
}

// src/shared/observability/send-trace.ts
var SEND_TRACE_SAMPLE_RATIO = 1;
var HEX_TRACE_ID = /^[0-9a-f]{32}$/;
var HEX_SPAN_ID = /^[0-9a-f]{16}$/;
var HEX_FLAGS = /^[0-9a-f]{2}$/;
var ZERO_TRACE_ID = "0".repeat(32);
var ZERO_SPAN_ID = "0".repeat(16);
function randomHex(byteLength) {
  const bytes = new Uint8Array(byteLength);
  globalThis.crypto.getRandomValues(bytes);
  let out = "";
  for (const byte of bytes) {
    out += byte.toString(16).padStart(2, "0");
  }
  return out;
}
function shouldSampleSend(ratio = SEND_TRACE_SAMPLE_RATIO) {
  if (!(ratio > 0)) return false;
  if (ratio >= 1) return true;
  return Math.random() < ratio;
}
function mintTraceparent(sampled = true) {
  try {
    const traceId = randomHex(16);
    const spanId = randomHex(8);
    const flags = sampled ? "01" : "00";
    return { traceparent: `00-${traceId}-${spanId}-${flags}`, traceId, spanId };
  } catch {
    return void 0;
  }
}
function parseTraceparent(traceparent) {
  if (typeof traceparent !== "string") return void 0;
  const parts = traceparent.trim().split("-");
  if (parts.length !== 4) return void 0;
  const [version4 = "", traceId = "", spanId = "", flags = ""] = parts;
  if (version4 !== "00") return void 0;
  if (!HEX_TRACE_ID.test(traceId) || traceId === ZERO_TRACE_ID) return void 0;
  if (!HEX_SPAN_ID.test(spanId) || spanId === ZERO_SPAN_ID) return void 0;
  if (!HEX_FLAGS.test(flags)) return void 0;
  const traceFlags = Number.parseInt(flags, 16);
  if (Number.isNaN(traceFlags)) return void 0;
  return { traceId, spanId, traceFlags };
}

// src/shared/webauthn-gateway.ts
var GATEWAY_WEBAUTHN_REQUESTS_PATH = "/webauthn/requests";
var GATEWAY_WEBAUTHN_RESPONSES_PATH = "/webauthn/responses";
var SAND_NO_WEBAUTHN_MACHINE_MESSAGE = "Your computer isn't connected right now, so the security key can't be reached. Open Grok Bot on the machine your key is plugged into and try again.";
var SAND_WEBAUTHN_MACHINE_UNAVAILABLE_MESSAGE = "Your computer looks disconnected, so the security key can't be reached. Reconnect it and try again.";
var SAND_WEBAUTHN_LIVENESS_WINDOW_MS = 3e4;
var SAND_WEBAUTHN_CEREMONY_TIMEOUT_MS = 12e4;
function sandWebAuthnOriginClass(origin) {
  let hostname5;
  try {
    hostname5 = new URL(origin).hostname;
  } catch {
    return "external";
  }
  if (hostname5 === "cursor.com") {
    return "cursor_com";
  }
  return hostname5.endsWith(".cursor.com") ? "subdomain" : "external";
}

// src/shared/workflows.ts
var SAND_SKILL_PUBLISH_REFUSED = "skill-publish/refused";
var SKILL_PUBLISH_REFUSAL_PREFIX = `${SAND_SKILL_PUBLISH_REFUSED}: `;
var SandSkillPublishError = class extends Error {
  constructor(reason) {
    super(`${SKILL_PUBLISH_REFUSAL_PREFIX}${reason}`);
    this.name = "SandSkillPublishError";
  }
};
var WORKFLOW_REFERENCE_NODE_TYPE = "workflowReference";

// src/host/ports/box.ts
init_dist6();
var sandBoxPullProgressKey = createKey(/* @__PURE__ */ Symbol("sand.box.pull-progress"), void 0);
var sandBackgroundWorkRegistryKey = createKey(
  /* @__PURE__ */ Symbol("sand.box.background-work-registry"),
  void 0
);
var SAND_BOX_NOT_READY_MESSAGE = "The computer is still starting up (downloading its image or booting). Try again in a moment.";
var SAND_BOX_NOT_RESPONDING_MESSAGE = "The computer isn't responding \u2014 it may be wedged. Try again in a moment, or recover it from Settings \u2192 Updates \u2192 Update Grok Bot's Computer.";
var SAND_BOX_NO_MONITOR_AVAILABLE_MESSAGE = "Every desktop monitor on the shared computer is in use right now, so this agent can't get its own screen. Wait a moment and try again \u2014 one frees up when another agent or parallel computer-use subagent finishes.";
var SandBoxDaemonUnreachableError = class extends Error {
  outcome;
  constructor(outcome, message, options2) {
    super(message, options2);
    this.name = "SandBoxDaemonUnreachableError";
    this.outcome = outcome;
  }
};
var SandBoxNoMonitorAvailableError = class extends Error {
  constructor(message = "No private desktop monitor is available on the shared box.") {
    super(message);
    this.name = "SandBoxNoMonitorAvailableError";
  }
};
function boxNotReadyMessageForError(error4) {
  if (error4 instanceof SandBoxNoMonitorAvailableError) {
    return SAND_BOX_NO_MONITOR_AVAILABLE_MESSAGE;
  }
  if (error4 instanceof SandBoxDaemonUnreachableError && (error4.outcome === "timeout" || error4.outcome === "crash")) {
    return SAND_BOX_NOT_RESPONDING_MESSAGE;
  }
  return SAND_BOX_NOT_READY_MESSAGE;
}
var noMonitorComputerUseExecutor = {
  async execute() {
    throw new SandBoxNoMonitorAvailableError();
  }
};
function isNoMonitorComputerUseExecutor(executor) {
  return executor === noMonitorComputerUseExecutor;
}
var SAND_BOX_PRIMARY_WINDOW_INDEX = 1;
var SAND_BOX_FIRST_FORK_WINDOW_INDEX = SAND_BOX_PRIMARY_WINDOW_INDEX + 1;
function isPrimaryWindowIndex(windowIndex) {
  return windowIndex <= SAND_BOX_PRIMARY_WINDOW_INDEX;
}
var BoxEnvironmentSyncUnsupportedError = class extends Error {
  constructor() {
    super("This box does not support environment sync.");
    this.name = "BoxEnvironmentSyncUnsupportedError";
  }
};
var BoxMcpUnsupportedError = class extends Error {
  constructor() {
    super("This box does not support running MCP servers.");
    this.name = "BoxMcpUnsupportedError";
  }
};

// src/host/gateway-command-error.ts
var NETWORK_ERRNOS = /* @__PURE__ */ new Set([
  "ECONNRESET",
  "EPIPE",
  "ECONNABORTED",
  "EHOSTUNREACH",
  "ENETUNREACH",
  "ENETDOWN",
  "ENETRESET"
]);
function hasTimeoutName(error4) {
  const seen = /* @__PURE__ */ new Set();
  let current = error4;
  while (current != null && typeof current === "object" && !seen.has(current)) {
    seen.add(current);
    const name17 = current.name;
    if (typeof name17 === "string" && (name17 === "AbortError" || /TimeoutError$/.test(name17))) {
      return true;
    }
    current = current.cause;
  }
  return false;
}
function classifyGatewayCommandError(error4) {
  const errorClass = error4 instanceof Error ? error4.name || "Error" : "unknown";
  const errno = findSystemErrno(error4);
  if (error4 instanceof SandBoxDaemonUnreachableError) {
    const reason = error4.outcome === "refused" ? "daemon_refused" : error4.outcome === "timeout" ? "daemon_timeout" : "daemon_crash";
    return { reason, errorClass, errno };
  }
  if (error4 instanceof SandBoxNoMonitorAvailableError) {
    return { reason: "no_monitor", errorClass, errno };
  }
  if (errno === "ECONNREFUSED") return { reason: "refused", errorClass, errno };
  if (errno === "ENOTFOUND" || errno === "EAI_AGAIN") {
    return { reason: "dns", errorClass, errno };
  }
  if (errno === "ETIMEDOUT" || hasTimeoutName(error4)) {
    return { reason: "timeout", errorClass, errno };
  }
  if (errno != null && NETWORK_ERRNOS.has(errno)) {
    return { reason: "network", errorClass, errno };
  }
  return { reason: "application", errorClass, errno };
}
function commandErrorReportToTelemetry(report) {
  return {
    level: "error",
    metadata: {
      method: report.method,
      reason: report.reason,
      error_class: report.errorClass,
      errno: report.errno,
      duration_ms: String(Math.round(report.durationMs)),
      request_id: report.requestId,
      trace_id: report.traceId,
      span_id: report.spanId
    }
  };
}
function commandSuccessReportToTelemetry(report) {
  return {
    level: "info",
    metadata: {
      method: report.method,
      duration_ms: String(Math.round(report.durationMs)),
      request_id: report.requestId,
      trace_id: report.traceId,
      span_id: report.spanId
    }
  };
}

// src/host/send-trace-host.ts
init_dist6();
function beginSendTrace(traceparent) {
  return adoptRemoteParent(traceparent, "sand.send");
}
function adoptRemoteParent(traceparent, spanName) {
  const parsed = parseTraceparent(traceparent);
  if (parsed === void 0) return void 0;
  try {
    const ctx = createContextFromSpanContext(
      {
        traceId: parsed.traceId,
        spanId: parsed.spanId,
        traceFlags: parsed.traceFlags
      },
      spanName,
      createContext()
    );
    const span = getSpan2(ctx);
    if (span === void 0) return void 0;
    return new DisposableSpan(ctx, span);
  } catch {
    return void 0;
  }
}
function beginGatewayCommandTrace(options2) {
  return adoptRemoteParent(options2.traceparent, `sand.gateway.${options2.method}`);
}
var SAND_TURN_ROOT_SPAN_NAME = "sand.turn.run";
var turnTraceHostBundleVersion;
function setTurnTraceHostBundleVersion(hostBundleVersion) {
  const normalized = hostBundleVersion?.trim();
  turnTraceHostBundleVersion = normalized != null && normalized.length > 0 ? normalized : void 0;
}
function resolveTurnTraceSampleRatio(raw = process.env.SAND_TURN_TRACE_SAMPLE_RATIO) {
  if (raw == null || raw.length === 0) return 1;
  const parsed = Number.parseFloat(raw);
  return Number.isFinite(parsed) && parsed >= 0 && parsed <= 1 ? parsed : 1;
}
function resolveTurnTraceType(options2) {
  if (options2.automationWake != null) return "automation";
  if (options2.requestSource != null && options2.requestSource !== "turn") {
    return options2.requestSource;
  }
  return options2.hidden === true ? "hidden" : "user";
}
function beginTurnTrace(options2) {
  try {
    let base = options2.parentCtx;
    if (base === void 0 || getSpan2(base) === void 0) {
      const ratio = options2.sampleRatio ?? resolveTurnTraceSampleRatio();
      if (!shouldSampleSend(ratio)) return void 0;
      const minted = mintTraceparent(true);
      const parsed = parseTraceparent(minted?.traceparent);
      if (parsed === void 0) return void 0;
      base = createContextFromRemoteSpanContext(
        {
          traceId: parsed.traceId,
          spanId: parsed.spanId,
          traceFlags: parsed.traceFlags
        },
        void 0,
        createContext()
      );
    }
    let ctx = withSpan(
      base.withName(SAND_TURN_ROOT_SPAN_NAME),
      options2.startTime !== void 0 ? { startTime: options2.startTime } : void 0
    );
    const span = getSpan2(ctx);
    if (span === void 0) return void 0;
    ctx = withInheritableAttribute(ctx, "sand.conversation_id", options2.conversationId);
    ctx = withInheritableAttribute(ctx, "sand.turn_type", options2.turnType);
    if (turnTraceHostBundleVersion !== void 0) {
      span.setAttribute("sand.host_bundle_version", turnTraceHostBundleVersion);
    }
    for (const [key, value] of Object.entries(options2.attributes ?? {})) {
      span.setAttribute(key, value);
    }
    return new DisposableSpan(ctx, span);
  } catch {
    return void 0;
  }
}
function resolveTurnTraceOutcome(result) {
  if (result.quiescedForUpgrade === true) return "quiesced_for_upgrade";
  if (result.aborted) return "aborted";
  if (result.awaitingUserSelection === true) return "awaiting_user";
  return "success";
}
function setTurnTraceAttributes(trace2, attributes) {
  if (trace2 === void 0) return;
  try {
    for (const [key, value] of Object.entries(attributes)) {
      trace2.span.setAttribute(key, value);
    }
  } catch {
    return;
  }
}
function markTurnTraceError(trace2, error4) {
  if (trace2 === void 0) return;
  try {
    trace2.span.recordException(error4 instanceof Error ? error4 : new Error(String(error4)));
    trace2.span.setStatus({ code: 2 });
    trace2.span.setAttribute("sand.outcome", "error");
  } catch {
    return;
  }
}
async function traceSendPhase(ctx, name17, fn) {
  if (ctx === void 0 || getSpan2(ctx) === void 0) {
    return await fn(ctx ?? createContext());
  }
  let childCtx;
  try {
    childCtx = withSpan(ctx.withName(name17));
  } catch {
    return await fn(ctx);
  }
  const span = getSpan2(childCtx);
  if (span === void 0) {
    return await fn(ctx);
  }
  try {
    return await fn(childCtx);
  } catch (error4) {
    try {
      span.recordException(error4 instanceof Error ? error4 : new Error(String(error4)));
      span.setStatus({ code: 2 });
    } catch {
    }
    throw error4;
  } finally {
    try {
      span.end();
    } catch {
    }
  }
}

// src/host/gateway-server.ts
var SandGatewayRequestError = class extends Error {
};
var DOMAIN_REFUSALS = [SandAgentLimitError, SandSkillPublishError];
function statusForCommandError(error4) {
  return DOMAIN_REFUSALS.some((refusal) => error4 instanceof refusal) ? 409 : 500;
}
var GATEWAY_REQUEST_ID_HEADER = "x-sand-request-id";
var SSE_HEARTBEAT_MS = 15e3;
var MAX_REQUEST_PAYLOAD_BYTES = 256 * 1024 * 1024;
var MAX_BODY_BYTES = Math.ceil(MAX_REQUEST_PAYLOAD_BYTES * 4 / 3) + 64 * 1024;
function parseArgs(body) {
  return body.length > 0 ? JSON.parse(body) : {};
}
async function readBody(req) {
  const chunks = [];
  let totalBytes = 0;
  for await (const chunk of req) {
    const buffer = chunk instanceof Buffer ? chunk : Buffer.from(chunk);
    totalBytes += buffer.length;
    if (totalBytes > MAX_BODY_BYTES) {
      throw new SandGatewayRequestError("Request body is too large.");
    }
    chunks.push(buffer);
  }
  return Buffer.concat(chunks).toString("utf8");
}
var GZIP_MIN_BYTES = 1400;
function clientAcceptsGzip(req) {
  const header = req.headers["accept-encoding"];
  const value = Array.isArray(header) ? header.join(",") : header;
  return typeof value === "string" && value.toLowerCase().includes("gzip");
}
function clientWantsSlimAvatars(req) {
  const header = req.headers[GATEWAY_SLIM_AVATARS_HEADER];
  const value = Array.isArray(header) ? header[0] : header;
  return value === "1";
}
function respondJson(res, value, req) {
  const raw = Buffer.from(JSON.stringify(value ?? null), "utf8");
  const respondRaw = () => {
    res.writeHead(200, {
      "content-type": "application/json",
      "content-length": raw.byteLength,
      [GATEWAY_MINT_DEDUPE_HEADER]: "1"
    });
    res.end(raw);
  };
  if (req != null && raw.byteLength >= GZIP_MIN_BYTES && clientAcceptsGzip(req)) {
    (0, import_node_zlib3.gzip)(raw, (error4, gzipped) => {
      if (res.destroyed || res.writableEnded || res.headersSent) return;
      if (error4 != null) {
        respondRaw();
        return;
      }
      res.writeHead(200, {
        "content-type": "application/json",
        "content-encoding": "gzip",
        "content-length": gzipped.byteLength,
        vary: "Accept-Encoding",
        [GATEWAY_MINT_DEDUPE_HEADER]: "1"
      });
      res.end(gzipped);
    });
    return;
  }
  respondRaw();
}
function respondError(res, status, message) {
  const body = JSON.stringify({ error: message });
  res.writeHead(status, {
    "content-type": "application/json",
    "content-length": Buffer.byteLength(body)
  });
  res.end(body);
}
function isAuthorized(req, expectedToken) {
  const header = req.headers.authorization;
  if (typeof header !== "string") return false;
  const prefix = `${GATEWAY_AUTH_SCHEME} `;
  if (!header.startsWith(prefix)) return false;
  const provided = Buffer.from(header.slice(prefix.length));
  const expected = Buffer.from(expectedToken);
  return provided.length === expected.length && (0, import_node_crypto20.timingSafeEqual)(provided, expected);
}
function hostHeaderHostname(req) {
  const header = req.headers.host;
  if (typeof header !== "string" || header.length === 0) return null;
  try {
    return new URL(`http://${header}`).hostname;
  } catch {
    return null;
  }
}
function rejectUntrustedBrowserRequest(deps, req, res) {
  if (req.headers.origin !== void 0) {
    respondError(res, 403, "browser-origin gateway requests are not allowed");
    return true;
  }
  if (deps.authToken == null) {
    const hostname5 = hostHeaderHostname(req);
    if (hostname5 == null || !isLoopbackHost(hostname5)) {
      respondError(res, 403, "untrusted gateway host");
      return true;
    }
  }
  return false;
}
function requestId(req) {
  const header = req.headers[GATEWAY_REQUEST_ID_HEADER];
  const value = Array.isArray(header) ? header[0] : header;
  return typeof value === "string" && value.length > 0 ? value : void 0;
}
function commandTrace(req) {
  const header = req.headers[GATEWAY_TRACEPARENT_HEADER];
  const value = Array.isArray(header) ? header[0] : header;
  const parsed = parseTraceparent(value);
  if (parsed === void 0) return {};
  return { traceparent: value, traceId: parsed.traceId, spanId: parsed.spanId };
}
async function routeCommand(api, method, body, res, req, onCommandError, onCommandComplete) {
  if (!Object.hasOwn(SAND_GATEWAY_COMMANDS, method)) {
    return respondError(res, 404, `unknown gateway method: ${method}`);
  }
  const table = clientWantsSlimAvatars(req) ? SAND_GATEWAY_SLIM_COMMANDS : SAND_GATEWAY_COMMANDS;
  const handler = table[method];
  const id = requestId(req);
  const { traceparent, ...traceIds } = commandTrace(req);
  const commandSpan = beginGatewayCommandTrace({ traceparent, method });
  const startedAt = Date.now();
  let result;
  try {
    try {
      result = await handler(api, body);
    } finally {
      commandSpan?.span.end();
    }
  } catch (error4) {
    if (onCommandError != null && statusForCommandError(error4) >= 500) {
      try {
        const { reason, errorClass, errno } = classifyGatewayCommandError(error4);
        onCommandError({
          method,
          reason,
          errorClass,
          errno,
          durationMs: Date.now() - startedAt,
          requestId: id,
          ...traceIds
        });
      } catch {
      }
    }
    throw error4;
  }
  if (onCommandComplete != null) {
    try {
      onCommandComplete({
        method,
        durationMs: Date.now() - startedAt,
        requestId: id,
        ...traceIds
      });
    } catch {
    }
  }
  return respondJson(res, result, req);
}
var DISABLE_SSE_GZIP_ENV = "SAND_DISABLE_GATEWAY_SSE_GZIP";
function openSseStream(req, res, register) {
  const isGzipEnabled = process.env[DISABLE_SSE_GZIP_ENV] !== "1" && clientAcceptsGzip(req);
  res.writeHead(200, {
    "content-type": "text/event-stream",
    "cache-control": "no-cache, no-transform",
    connection: "keep-alive",
    ...isGzipEnabled ? { "content-encoding": "gzip", vary: "Accept-Encoding" } : {}
  });
  const gzip4 = isGzipEnabled ? (0, import_node_zlib3.createGzip)({ flush: import_node_zlib3.constants.Z_SYNC_FLUSH }) : null;
  if (gzip4 != null) gzip4.pipe(res);
  const sink = gzip4 ?? res;
  sink.write("retry: 1000\n\n");
  const unsubscribe = register((data) => {
    sink.write(`data: ${data}

`);
  });
  const heartbeat = setInterval(() => sink.write(":ping\n\n"), SSE_HEARTBEAT_MS);
  res.on("close", () => {
    clearInterval(heartbeat);
    unsubscribe();
    gzip4?.destroy();
  });
}
function parseSubscribedChannels(url3) {
  const raw = url3.searchParams.get("channels");
  if (raw === null) return void 0;
  const channels = raw.split(",").map((channel) => channel.trim()).filter((channel) => channel.length > 0);
  return channels.length > 0 ? new Set(channels) : void 0;
}
function handleEvents(deps, req, res, subscribedChannels) {
  const isSlim = clientWantsSlimAvatars(req);
  res.on("close", () => deps.onEventStreamClosed?.());
  openSseStream(
    req,
    res,
    (write) => deps.subscribe((event) => {
      if (subscribedChannels !== void 0 && !subscribedChannels.has(event.channel)) {
        return;
      }
      write(JSON.stringify(isSlim ? stripInlineAvatarsFromEvent(event) : event));
    })
  );
}
var DATA_URL_PATTERN = /^data:([a-z0-9.+/-]+);base64,(.*)$/i;
var AVATAR_NO_EXECUTE_HEADERS = {
  "content-disposition": "attachment",
  "x-content-type-options": "nosniff",
  "content-security-policy": "default-src 'none'; sandbox"
};
async function handleAvatarImage(deps, req, res, url3) {
  if (req.headers["sec-fetch-site"] === "cross-site") {
    return respondError(res, 403, "cross-site avatar loads are not allowed");
  }
  const agentId = decodeURIComponent(url3.pathname.slice(GATEWAY_AVATARS_PATH.length + 1));
  if (agentId.length === 0) {
    return respondError(res, 404, "missing agent id");
  }
  const avatar = await deps.api.getAgentAvatar({ id: agentId });
  const match2 = avatar.dataUrl == null ? null : DATA_URL_PATTERN.exec(avatar.dataUrl);
  if (avatar.version == null || match2?.[1] == null || match2[2] == null) {
    return respondError(res, 404, "agent has no avatar");
  }
  const requestedVersion = url3.searchParams.get("v");
  if (requestedVersion != null && requestedVersion !== avatar.version) {
    return respondError(res, 404, "no such avatar version");
  }
  const etag = `"${avatar.version}"`;
  const cacheHeaders = requestedVersion != null ? { "cache-control": "private, max-age=31536000, immutable", etag } : { "cache-control": "no-store", etag };
  if (req.headers["if-none-match"] === etag) {
    res.writeHead(304, cacheHeaders);
    res.end();
    return;
  }
  const bytes = Buffer.from(match2[2], "base64");
  res.writeHead(200, {
    ...cacheHeaders,
    ...AVATAR_NO_EXECUTE_HEADERS,
    "content-type": match2[1],
    "content-length": bytes.byteLength
  });
  res.end(bytes);
}
function handleLocalExecRequests(deps, req, res) {
  const bridge = deps.localExec;
  if (bridge == null) {
    return respondError(res, 404, "local-exec channel not enabled");
  }
  openSseStream(
    req,
    res,
    (write) => bridge.registerProvider((frame) => write(JSON.stringify(frame)))
  );
}
function handleLocalExecResponses(deps, body, res) {
  const bridge = deps.localExec;
  if (bridge == null) {
    return respondError(res, 404, "local-exec channel not enabled");
  }
  const batch = parseArgs(body);
  bridge.submitResponses(batch);
  respondJson(res, { ok: true });
}
function handleWebAuthnRequests(deps, req, res) {
  const bridge = deps.webauthn;
  if (bridge == null) {
    return respondError(res, 404, "webauthn channel not enabled");
  }
  openSseStream(
    req,
    res,
    (write) => bridge.registerProvider((frame) => write(JSON.stringify(frame)))
  );
}
function handleWebAuthnResponses(deps, body, res) {
  const bridge = deps.webauthn;
  if (bridge == null) {
    return respondError(res, 404, "webauthn channel not enabled");
  }
  const batch = parseArgs(body);
  bridge.submitResponses(batch);
  respondJson(res, { ok: true });
}
async function startGatewayServer(deps) {
  const host = deps.host ?? "127.0.0.1";
  const requestListener = (req, res) => {
    void handleRequest(deps, req, res).catch((error4) => {
      const message = errorMessage(error4);
      if (!res.headersSent) respondError(res, statusForCommandError(error4), message);
      else res.end();
    });
  };
  const server = deps.tls != null ? (0, import_node_https3.createServer)({ cert: deps.tls.cert, key: deps.tls.key }, requestListener) : (0, import_node_http3.createServer)(requestListener);
  await new Promise((resolve30, reject2) => {
    server.once("error", reject2);
    server.listen(deps.port ?? 0, host, () => {
      server.off("error", reject2);
      resolve30();
    });
  });
  const address = server.address();
  return {
    port: address.port,
    close: () => new Promise((resolve30, reject2) => {
      server.closeAllConnections();
      server.close((error4) => error4 != null ? reject2(error4) : resolve30());
    })
  };
}
async function handleRequest(deps, req, res) {
  const url3 = new URL(req.url ?? "/", "http://127.0.0.1");
  if (rejectUntrustedBrowserRequest(deps, req, res)) return;
  if (req.method === "GET" && url3.pathname === GATEWAY_HEALTH_PATH) {
    const health = deps.getHealth();
    const payload = {
      ok: true,
      pid: process.pid,
      isBusy: health.isBusy,
      ...health.busyOnlyAwaitingApproval !== void 0 ? { busyOnlyAwaitingApproval: health.busyOnlyAwaitingApproval } : {},
      activeAgentId: health.activeAgentId,
      startedAt: deps.startedAt,
      lastBusyAtMs: health.lastBusyAtMs
    };
    return respondJson(res, payload);
  }
  const isEvents = req.method === "GET" && url3.pathname === GATEWAY_EVENTS_PATH;
  const isPrepareUpgrade = req.method === "POST" && url3.pathname === GATEWAY_PREPARE_UPGRADE_PATH;
  const isAvatar = req.method === "GET" && url3.pathname.startsWith(`${GATEWAY_AVATARS_PATH}/`);
  const isLocalExecRequests = req.method === "GET" && url3.pathname === GATEWAY_LOCAL_EXEC_REQUESTS_PATH;
  const isLocalExecResponses = req.method === "POST" && url3.pathname === GATEWAY_LOCAL_EXEC_RESPONSES_PATH;
  const isWebAuthnRequests = req.method === "GET" && url3.pathname === GATEWAY_WEBAUTHN_REQUESTS_PATH;
  const isWebAuthnResponses = req.method === "POST" && url3.pathname === GATEWAY_WEBAUTHN_RESPONSES_PATH;
  const isCommand = req.method === "POST" && url3.pathname.startsWith(`${GATEWAY_API_PREFIX}/`);
  if (isEvents || isAvatar || isCommand || isPrepareUpgrade || isLocalExecRequests || isLocalExecResponses || isWebAuthnRequests || isWebAuthnResponses) {
    if ((isLocalExecRequests || isLocalExecResponses) && deps.authToken == null) {
      return respondError(res, 401, "local-exec requires gateway authentication");
    }
    if ((isWebAuthnRequests || isWebAuthnResponses) && deps.authToken == null) {
      return respondError(res, 401, "webauthn requires gateway authentication");
    }
    if (deps.authToken != null && !isAuthorized(req, deps.authToken)) {
      return respondError(res, 401, "unauthorized");
    }
    if (isPrepareUpgrade) {
      const result = deps.prepareForUpgrade != null ? await deps.prepareForUpgrade() : { quiescing: false, runningTurns: 0 };
      return respondJson(res, result);
    }
    if (isLocalExecRequests || isLocalExecResponses) {
      deps.onDesktopContact?.();
    }
    if (isLocalExecRequests) {
      return handleLocalExecRequests(deps, req, res);
    }
    if (isLocalExecResponses) {
      return handleLocalExecResponses(deps, await readBody(req), res);
    }
    if (isWebAuthnRequests) {
      return handleWebAuthnRequests(deps, req, res);
    }
    if (isWebAuthnResponses) {
      return handleWebAuthnResponses(deps, await readBody(req), res);
    }
    if (isEvents) {
      return handleEvents(deps, req, res, parseSubscribedChannels(url3));
    }
    if (isAvatar) {
      return handleAvatarImage(deps, req, res, url3);
    }
    const method = url3.pathname.slice(GATEWAY_API_PREFIX.length + 1);
    const body = await readBody(req);
    return routeCommand(
      deps.api,
      method,
      body,
      res,
      req,
      deps.onCommandError,
      deps.onCommandComplete
    );
  }
  respondError(res, 404, `not found: ${req.method} ${url3.pathname}`);
}

// src/host/host-diagnostics.ts
var pinnedReporter2 = null;
function pinHostDiagnosticsReporter(reporter) {
  pinnedReporter2 = reporter;
}
function reportHostDiagnostic(diagnostic) {
  pinnedReporter2?.(diagnostic);
}

// src/host/host-discovery.ts
var import_node_fs32 = require("node:fs");
var import_node_path59 = require("node:path");
init_zod();
var discoverySchema = external_exports.object({
  port: external_exports.number().int().positive(),
  pid: external_exports.number().int().positive(),
  startedAt: external_exports.number(),
  // How to reach the gateway when it runs beyond the loopback default. All
  // optional so a record written by an older host (or read by an older desktop)
  // still parses: absent `scheme`/`host` => plain HTTP on 127.0.0.1, absent
  // `token` => an unauthenticated gateway. The dev supervisor only reads `pid`,
  // so adding these never affects it.
  scheme: external_exports.enum(["http", "https"]).optional(),
  host: external_exports.string().optional(),
  token: external_exports.string().optional()
});
async function writeGatewayDiscovery(info, path29 = getGatewayDiscoveryPath()) {
  await import_node_fs32.promises.mkdir((0, import_node_path59.dirname)(path29), { recursive: true });
  const tempPath = `${path29}.${process.pid}.tmp`;
  await import_node_fs32.promises.writeFile(tempPath, JSON.stringify(info, null, 2), "utf8");
  await import_node_fs32.promises.rename(tempPath, path29);
}
async function clearGatewayDiscovery(path29 = getGatewayDiscoveryPath()) {
  await import_node_fs32.promises.rm(path29, { force: true });
}

// src/host/host-lock.ts
var import_node_child_process9 = require("node:child_process");
var import_node_fs33 = require("node:fs");
var import_node_path60 = require("node:path");
var DEFAULT_TAKEOVER_TIMEOUT_MS = 3e3;
var DEFAULT_POLL_INTERVAL_MS = 100;
var MAX_ACQUIRE_ATTEMPTS = 5;
function defaultIsProcessAlive(pid) {
  try {
    process.kill(pid, 0);
    return true;
  } catch {
    return false;
  }
}
function readProcessCommand(pid) {
  try {
    const cmdline = (0, import_node_fs33.readFileSync)(`/proc/${pid}/cmdline`, "utf8");
    if (cmdline.length > 0) return cmdline.replace(/\0/g, " ").trim();
  } catch {
  }
  try {
    return (0, import_node_child_process9.execFileSync)("ps", ["-p", String(pid), "-o", "command="], {
      encoding: "utf8",
      timeout: 2e3
    }).trim();
  } catch {
    return null;
  }
}
function isSandHostProcess(pid) {
  const command = readProcessCommand(pid);
  return command != null && command.includes("host-main");
}
function defaultTerminateProcess(pid, signal) {
  try {
    process.kill(pid, signal);
  } catch {
  }
}
function defaultDelay(ms2) {
  return new Promise((resolve30) => setTimeout(resolve30, ms2));
}
function readLockPid(path29) {
  let raw;
  try {
    raw = (0, import_node_fs33.readFileSync)(path29, "utf8");
  } catch {
    return null;
  }
  const pid = Number.parseInt(raw.trim(), 10);
  return Number.isInteger(pid) && pid > 0 ? pid : null;
}
function removeLock(path29) {
  try {
    (0, import_node_fs33.unlinkSync)(path29);
  } catch {
  }
}
function tryCreateLock(path29, pid) {
  try {
    const fd = (0, import_node_fs33.openSync)(path29, "wx");
    try {
      (0, import_node_fs33.writeFileSync)(fd, String(pid), "utf8");
    } finally {
      (0, import_node_fs33.closeSync)(fd);
    }
    return true;
  } catch (error4) {
    if (findSystemErrno(error4) === "EEXIST") return false;
    throw error4;
  }
}
function makeHandle(path29, pid) {
  return {
    path: path29,
    pid,
    release() {
      if (readLockPid(path29) !== pid) return;
      removeLock(path29);
    }
  };
}
async function waitForExit(pid, isProcessAlive, delay6, timeoutMs, pollIntervalMs) {
  const deadline = Date.now() + timeoutMs;
  while (isProcessAlive(pid) && Date.now() < deadline) {
    await delay6(pollIntervalMs);
  }
}
async function acquireHostLock(options2 = {}) {
  const path29 = options2.path ?? getHostLockPath();
  const pid = options2.pid ?? process.pid;
  const isProcessAlive = options2.isProcessAlive ?? defaultIsProcessAlive;
  const isSandHostProcessCheck = options2.isSandHostProcess ?? isSandHostProcess;
  const terminateProcess = options2.terminateProcess ?? defaultTerminateProcess;
  const delay6 = options2.delay ?? defaultDelay;
  const takeoverTimeoutMs = options2.takeoverTimeoutMs ?? DEFAULT_TAKEOVER_TIMEOUT_MS;
  const pollIntervalMs = options2.pollIntervalMs ?? DEFAULT_POLL_INTERVAL_MS;
  (0, import_node_fs33.mkdirSync)((0, import_node_path60.dirname)(path29), { recursive: true });
  let outcome = "created";
  let previousPid;
  for (let attempt = 0; attempt < MAX_ACQUIRE_ATTEMPTS; attempt++) {
    if (tryCreateLock(path29, pid)) {
      return { outcome, lock: makeHandle(path29, pid), previousPid };
    }
    const holder = readLockPid(path29);
    if (holder == null) {
      outcome = "reclaimed-dead";
      removeLock(path29);
      continue;
    }
    if (holder === pid) {
      removeLock(path29);
      continue;
    }
    if (!isProcessAlive(holder)) {
      outcome = "reclaimed-dead";
      previousPid = holder;
      removeLock(path29);
      continue;
    }
    if (!isSandHostProcessCheck(holder)) {
      outcome = "reclaimed-foreign";
      previousPid = holder;
      removeLock(path29);
      continue;
    }
    outcome = "took-over";
    previousPid = holder;
    terminateProcess(holder, "SIGTERM");
    await waitForExit(holder, isProcessAlive, delay6, takeoverTimeoutMs, pollIntervalMs);
    if (isProcessAlive(holder)) {
      terminateProcess(holder, "SIGKILL");
      await waitForExit(holder, isProcessAlive, delay6, takeoverTimeoutMs, pollIntervalMs);
    }
    removeLock(path29);
  }
  (0, import_node_fs33.writeFileSync)(path29, String(pid), "utf8");
  return { outcome, lock: makeHandle(path29, pid), previousPid };
}

// src/host/process-crash-guard.ts
function toError(value) {
  return value instanceof Error ? value : new Error(String(value));
}
function handleProcessCrash(options2, kind, value) {
  const error4 = toError(value);
  console.error(`[${options2.scope}] ${kind} (kept alive):`, error4);
  try {
    options2.onError?.(error4, kind);
  } catch {
  }
}
function installProcessCrashGuards(options2) {
  let reporter = options2.onError;
  const report = (kind, value) => handleProcessCrash({ scope: options2.scope, onError: reporter }, kind, value);
  process.on("uncaughtException", (value) => report("uncaughtException", value));
  process.on("unhandledRejection", (value) => report("unhandledRejection", value));
  return {
    setReporter: (onError) => {
      reporter = onError;
    }
  };
}

// src/host/sand-host.ts
var import_promises77 = require("node:fs/promises");
init_dist6();

// dune/src/host-extensions/define.ts
var hostExtensionDeclarations = /* @__PURE__ */ new WeakSet();
function defineHostExtension(options2) {
  const declaration = Object.freeze({
    kind: "host-extension",
    ...options2,
    dependencies: Object.freeze([...options2.dependencies])
  });
  hostExtensionDeclarations.add(declaration);
  return declaration;
}

// dune/src/host-extensions/events.ts
function createHostEvents(options2) {
  const handlers = /* @__PURE__ */ new Map();
  return {
    async emit(topic, payload, emitOptions) {
      const subscribed = handlers.get(topic);
      if (subscribed == null || subscribed.size === 0) return;
      const settled = await Promise.allSettled(
        [...subscribed].map(
          async (handler) => handler(payload)
        )
      );
      let firstFailure;
      for (const outcome of settled) {
        if (outcome.status === "rejected") {
          options2.onHandlerFailure(topic, outcome.reason);
          if (emitOptions?.failureMode === "reject") {
            firstFailure ??= { error: outcome.reason };
          }
        }
      }
      if (firstFailure !== void 0) {
        throw firstFailure.error;
      }
    },
    on(topic, handler) {
      const subscribed = handlers.get(topic) ?? /* @__PURE__ */ new Set();
      subscribed.add(handler);
      handlers.set(topic, subscribed);
      return () => {
        subscribed.delete(handler);
      };
    }
  };
}

// dune/src/host-extensions/boot.ts
var HostExtensionGraphError = class extends Error {
  constructor(message) {
    super(message);
    this.name = "HostExtensionGraphError";
  }
};
var HostExtensionStartError = class extends Error {
  // Declared rather than a constructor parameter property, so this module
  // stays runnable under Node's type stripping: genHostExtensionTypes.mts
  // imports the resolver directly instead of reimplementing boot order.
  extensionId;
  constructor(extensionId, cause) {
    super(`host extension "${extensionId}" failed to start`, { cause });
    this.name = "HostExtensionStartError";
    this.extensionId = extensionId;
  }
};
function resolveHostExtensionBootOrder(extensions) {
  const peersOf = /* @__PURE__ */ new Map();
  for (const extension3 of extensions) {
    if (peersOf.has(extension3.id)) {
      throw new HostExtensionGraphError(`two host extensions declare the id "${extension3.id}"`);
    }
    peersOf.set(extension3.id, new Set(extension3.dependencies));
  }
  for (const extension3 of extensions) {
    for (const dependency of extension3.dependencies) {
      if (dependency === extension3.id) {
        throw new HostExtensionGraphError(
          `host extension "${extension3.id}" declares itself as a peer`
        );
      }
      if (!peersOf.has(dependency)) {
        throw new HostExtensionGraphError(
          `host extension "${extension3.id}" requires the peer "${dependency}", which is not in this build`
        );
      }
    }
  }
  const remaining = [...peersOf.keys()].sort();
  const started = /* @__PURE__ */ new Set();
  const order = [];
  while (remaining.length > 0) {
    const index = remaining.findIndex(
      (id2) => [...peersOf.get(id2) ?? []].every((peer) => started.has(peer))
    );
    if (index === -1) {
      throw new HostExtensionGraphError(
        `host extension peer cycle: ${describeCycle(peersOf, started)}`
      );
    }
    const id = remaining[index];
    remaining.splice(index, 1);
    started.add(id);
    order.push(id);
  }
  return order;
}
async function startHostExtensions(options2) {
  const order = resolveHostExtensionBootOrder(options2.extensions);
  const byId = new Map(options2.extensions.map((extension3) => [extension3.id, extension3]));
  const apis = {};
  const teardowns = [];
  const stopStarted = async () => {
    for (const teardown of teardowns.splice(0).reverse()) {
      try {
        await teardown.run();
      } catch (error4) {
        options2.onStopFailure(teardown.extensionId, error4);
      }
    }
  };
  for (const id of order) {
    const extension3 = byId.get(id);
    if (extension3 == null) {
      throw new HostExtensionGraphError(
        `the resolved boot order names an unknown host extension "${id}"`
      );
    }
    const deps = {};
    for (const dependency of extension3.dependencies) deps[dependency] = apis[dependency];
    try {
      apis[id] = await extension3.start({
        deps,
        host: options2.host,
        onStop: (teardown) => {
          teardowns.push({ extensionId: id, run: teardown });
        }
      });
    } catch (error4) {
      await stopStarted();
      throw new HostExtensionStartError(id, error4);
    }
  }
  return { order, apis, stop: stopStarted };
}
function describeCycle(peersOf, started) {
  const onPath = [];
  const walk = (id) => {
    const seenAt = onPath.indexOf(id);
    if (seenAt !== -1) return [...onPath.slice(seenAt), id];
    onPath.push(id);
    for (const peer of [...peersOf.get(id) ?? []].sort()) {
      if (started.has(peer)) continue;
      const cycle = walk(peer);
      if (cycle != null) return cycle;
    }
    onPath.pop();
    return null;
  };
  const unsettled = [...peersOf.keys()].filter((id) => !started.has(id)).sort();
  for (const id of unsettled) {
    const cycle = walk(id);
    if (cycle != null) return cycle.join(" \u2192 ");
  }
  return unsettled.join(" \u2192 ");
}

// src/host/extensions/action-audit/extension.ts
init_scheduling();

// src/host/extensions/extension-ids.generated.ts
var HostExtensions = {
  ActionAudit: "action-audit",
  Attachments: "attachments",
  Auth: "auth",
  AutoReview: "auto-review",
  Automations: "automations",
  BoxLifecycle: "box-lifecycle",
  BoxStoreSync: "box-store-sync",
  BrowserUa: "browser-ua",
  CloudAgents: "cloud-agents",
  CodebaseTelemetry: "codebase-telemetry",
  ContentSearch: "content-search",
  CrossUserSharing: "cross-user-sharing",
  Experiments: "experiments",
  ForeverBox: "forever-box",
  HostUpgrade: "host-upgrade",
  Inference: "inference",
  LocalExec: "local-exec",
  LocalToolPermission: "local-tool-permission",
  ManagedSetup: "managed-setup",
  Mcp: "mcp",
  Memory: "memory",
  Notifications: "notifications",
  NotifyBus: "notify-bus",
  Secrets: "secrets",
  Session: "session",
  Settings: "settings",
  SourceMap: "source-map",
  StateBackstop: "state-backstop",
  TeachRecording: "teach-recording",
  Telemetry: "telemetry",
  Transcript: "transcript",
  Trays: "trays",
  TurnExecution: "turn-execution",
  Wallpaper: "wallpaper",
  WebauthnProxy: "webauthn-proxy"
};

// src/host/extensions/action-audit/action-audit-backend.ts
init_dashboard_connect();
init_dashboard_pb();
init_cursor_inference();
function toProtoEvent(event) {
  const action = event.action;
  const base = {
    eventId: event.eventId,
    occurredAtMs: BigInt(Math.max(0, Math.round(event.occurredAtMs))),
    agentId: event.agentId,
    turnId: event.turnId,
    boxId: event.boxId
  };
  switch (action.kind) {
    case "mcpToolCall":
      return new SandAuditEvent({
        ...base,
        action: {
          case: "mcpToolCall",
          value: new SandAuditEvent_McpToolCall({
            toolCallId: action.toolCallId,
            serverIdentifier: action.serverIdentifier,
            serverName: action.serverName,
            toolName: action.toolName,
            status: action.status,
            durationMs: BigInt(Math.max(0, Math.round(action.durationMs)))
          })
        }
      });
    case "shellCommand": {
      const legacyShell = action;
      const allowed = legacyShell.allowed ?? true;
      return new SandAuditEvent({
        ...base,
        action: {
          case: "shellCommand",
          value: new SandAuditEvent_ShellCommand({
            command: action.command,
            kind: action.shellKind,
            target: action.target,
            allowed,
            blockedReason: allowed ? "" : legacyShell.blockedReason ?? "",
            classificationReasons: [...legacyShell.classificationReasons ?? []]
          })
        }
      });
    }
    case "browserNavigation":
      return new SandAuditEvent({
        ...base,
        action: {
          case: "browserNavigation",
          value: new SandAuditEvent_BrowserNavigation({
            url: action.url,
            pageTitle: action.pageTitle
          })
        }
      });
    case "computerUseSession": {
      const actionCounts = {};
      for (const [kind, count] of Object.entries(action.actionCounts)) {
        actionCounts[kind] = BigInt(Math.max(0, Math.round(count)));
      }
      return new SandAuditEvent({
        ...base,
        action: {
          case: "computerUseSession",
          value: new SandAuditEvent_ComputerUseSession({
            toolCallId: action.toolCallId ?? "",
            actionCount: BigInt(Math.max(0, Math.round(action.actionCount))),
            actionCounts,
            durationMs: BigInt(Math.max(0, Math.round(action.durationMs))),
            screenshotCount: BigInt(Math.max(0, Math.round(action.screenshotCount)))
          })
        }
      });
    }
    default: {
      const _exhaustive = action;
      return _exhaustive;
    }
  }
}
function createSandAuditBatchSender(deps) {
  const client = createSandCursorBackendClient(DashboardService, {
    getAccessToken: deps.getAccessToken,
    getMachineId: deps.getMachineId
  });
  return async (events) => {
    if (events.length === 0) return;
    await client.recordSandAuditEvents(
      new RecordSandAuditEventsRequest({
        events: events.map(toProtoEvent)
      })
    );
  };
}

// src/host/extensions/action-audit/action-audit-service.ts
var import_promises41 = require("node:fs/promises");
var import_node_path62 = require("node:path");

// src/host/storage/agent-paths.ts
var import_node_os17 = require("node:os");
var import_node_path61 = require("node:path");

// src/host/storage/folder-id.ts
function isSafeFolderId(id) {
  return typeof id === "string" && id.length > 0 && !id.includes("/") && !id.includes("\\") && !id.includes("\0") && id !== "." && id !== "..";
}

// src/host/storage/agent-paths.ts
var SandInvalidAgentIdError = class extends Error {
};
function getSandAgentsRootDir(homeDir = (0, import_node_os17.homedir)()) {
  return (0, import_node_path61.join)(getSandRootDir(homeDir), "agents");
}
function assertValidSandAgentId(agentId) {
  if (!isSafeFolderId(agentId) || agentId !== agentId.trim()) {
    throw new SandInvalidAgentIdError(`Invalid Sand agent id: ${agentId}`);
  }
}
function resolveSandAgentDir(agentId, homeDir = (0, import_node_os17.homedir)()) {
  assertValidSandAgentId(agentId);
  const agentsRoot = getSandAgentsRootDir(homeDir);
  const agentDir = (0, import_node_path61.join)(agentsRoot, agentId);
  const rel = (0, import_node_path61.relative)(agentsRoot, agentDir);
  if (rel.length === 0 || rel === ".." || rel.startsWith(`..${import_node_path61.sep}`) || (0, import_node_path61.isAbsolute)(rel) || rel.includes(import_node_path61.sep)) {
    throw new SandInvalidAgentIdError(`Invalid Sand agent id: ${agentId}`);
  }
  return agentDir;
}

// src/host/extensions/action-audit/action-audit-service.ts
var ACTION_AUDIT_FLUSH_INTERVAL_MS = 5e3;
var MAX_BATCH_SIZE = 50;
var MAX_PENDING_EVENTS = 2e3;
var FLUSH_FAILURE_BACKOFF_MS = 3e4;
function flushFailureBackoffMs(error4, nowMs2) {
  if (!isRateLimitConnectError(error4)) return FLUSH_FAILURE_BACKOFF_MS;
  return Math.max(getConnectRetryAfterMs(error4, nowMs2) ?? 0, FLUSH_FAILURE_BACKOFF_MS);
}
function outboxPath() {
  return (0, import_node_path62.join)(getSandAgentsRootDir(), "audit-outbox.json");
}
function auditJsonlPath(agentId) {
  return (0, import_node_path62.join)(resolveSandAgentDir(agentId), "audit.jsonl");
}
function isBackendForwardable(record3) {
  if (record3.action.kind === "mcpToolCall") {
    return record3.action.transport === "stdio";
  }
  return true;
}
function localJsonlLine(record3, eventId) {
  const action = record3.action;
  const base = {
    ts: new Date(record3.occurredAtMs).toISOString(),
    agentId: record3.agentId,
    eventId,
    ...record3.turnId != null && record3.turnId.length > 0 ? { turnId: record3.turnId } : {}
  };
  switch (action.kind) {
    case "mcpToolCall":
      return `${JSON.stringify({
        ...base,
        type: "mcp_tool_call",
        serverIdentifier: action.serverIdentifier,
        toolName: action.toolName,
        toolCallId: action.toolCallId,
        transport: action.transport,
        status: action.status,
        durationMs: action.durationMs
      })}
`;
    case "browserNavigation":
      return `${JSON.stringify({
        ...base,
        type: "browser_navigation",
        url: action.url,
        pageTitle: action.pageTitle
      })}
`;
    case "computerUseSession":
      return `${JSON.stringify({
        ...base,
        type: "computer_use_session",
        toolCallId: action.toolCallId ?? "",
        actionCount: action.actionCount,
        actionCounts: action.actionCounts,
        durationMs: action.durationMs,
        screenshotCount: action.screenshotCount
      })}
`;
    case "shellCommand":
      return `${JSON.stringify({
        ...base,
        type: "shell_command",
        command: action.command,
        shellKind: action.shellKind,
        target: action.target
      })}
`;
    default: {
      const _exhaustive = action;
      return _exhaustive;
    }
  }
}
function createSandActionAuditor(deps) {
  const now = deps.now ?? Date.now;
  let pending = [];
  let outboxLoaded = false;
  let flushInFlight;
  let localWriteTail = Promise.resolve();
  let acceptingLocalWrites = true;
  let backoffUntilMs = 0;
  let acceptingRecords = true;
  const appendLocalLine = deps.appendLocalLine ?? (async (path29, line) => {
    await (0, import_promises41.mkdir)((0, import_node_path62.dirname)(path29), { recursive: true });
    await (0, import_promises41.appendFile)(path29, line, "utf8");
  });
  const loadOutbox = async () => {
    if (outboxLoaded) return;
    outboxLoaded = true;
    try {
      const raw = await (0, import_promises41.readFile)(outboxPath(), "utf8");
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        const loaded = parsed.slice(0, MAX_PENDING_EVENTS);
        const remainingCapacity = Math.max(0, MAX_PENDING_EVENTS - loaded.length);
        const keptPending = remainingCapacity === 0 ? [] : pending.slice(-remainingCapacity);
        pending = [...loaded, ...keptPending];
      }
    } catch {
    }
  };
  const persistOutbox = async () => {
    try {
      const path29 = outboxPath();
      if (pending.length === 0) {
        await (0, import_promises41.rm)(path29, { force: true });
        return;
      }
      await (0, import_promises41.mkdir)((0, import_node_path62.dirname)(path29), { recursive: true });
      const tempPath = `${path29}.${process.pid}.tmp`;
      await (0, import_promises41.writeFile)(tempPath, JSON.stringify(pending), "utf8");
      await (0, import_promises41.rename)(tempPath, path29);
    } catch {
    }
  };
  const removeDelivered = (batch) => {
    const delivered = new Set(batch.map((event) => event.eventId));
    pending = pending.filter((event) => !delivered.has(event.eventId));
  };
  const runFlush = async () => {
    if (now() < backoffUntilMs) return;
    try {
      await loadOutbox();
      if (pending.length === 0) {
        await persistOutbox();
        return;
      }
      if (!await deps.isBackendForwardingEnabled()) {
        await persistOutbox();
        return;
      }
      while (pending.length > 0) {
        const batch = pending.slice(0, MAX_BATCH_SIZE);
        await deps.sendBatch(batch);
        removeDelivered(batch);
      }
      await persistOutbox();
    } catch (error4) {
      backoffUntilMs = now() + flushFailureBackoffMs(error4, now());
      await persistOutbox();
    }
  };
  const flushOnce = () => {
    if (flushInFlight != null) return flushInFlight;
    const flush = runFlush().finally(() => {
      if (flushInFlight === flush) flushInFlight = void 0;
    });
    flushInFlight = flush;
    return flush;
  };
  let isInitialTick = true;
  const polling = deps.flushPolicy.start(async () => {
    if (isInitialTick) {
      isInitialTick = false;
      return;
    }
    await flushOnce();
  });
  const auditor = {
    record(record3) {
      try {
        const eventId = crypto.randomUUID();
        try {
          const line = localJsonlLine(record3, eventId);
          if (line.length > 0 && acceptingLocalWrites) {
            const path29 = auditJsonlPath(record3.agentId);
            localWriteTail = localWriteTail.then(() => appendLocalLine(path29, line)).catch((error4) => {
              deps.report?.({
                extension: "action_audit",
                errorClass: errorLogTag(error4)
              });
            });
          }
        } catch {
        }
        if (acceptingRecords && isBackendForwardable(record3)) {
          pending.push({
            eventId,
            occurredAtMs: record3.occurredAtMs,
            agentId: record3.agentId,
            turnId: record3.turnId ?? "",
            boxId: record3.boxId ?? "",
            action: record3.action
          });
          if (pending.length > MAX_PENDING_EVENTS) {
            pending = pending.slice(pending.length - MAX_PENDING_EVENTS);
          }
        }
      } catch {
      }
    }
  };
  let disposePromise;
  const dispose = () => {
    if (disposePromise != null) return disposePromise;
    disposePromise = (async () => {
      acceptingRecords = false;
      polling.dispose();
      await flushInFlight;
      await flushOnce();
      await persistOutbox();
      while (acceptingLocalWrites) {
        const tail = localWriteTail;
        await tail;
        if (localWriteTail !== tail) continue;
        acceptingLocalWrites = false;
      }
    })();
    return disposePromise;
  };
  return {
    auditor,
    dispose
  };
}

// src/host/extensions/action-audit/extension.ts
var actionAuditExtension = defineHostExtension({
  id: "action-audit",
  dependencies: [HostExtensions.Auth, HostExtensions.Experiments, HostExtensions.Telemetry],
  start: (context2) => {
    const service = createSandActionAuditor({
      isBackendForwardingEnabled: () => context2.deps.experiments.checkGate("sand_action_audit_logs"),
      sendBatch: createSandAuditBatchSender({
        getAccessToken: context2.deps.auth.getAccessToken,
        getMachineId: context2.deps.auth.getMachineId
      }),
      report: (diagnostic) => context2.deps.telemetry.logs.reportHostExtensionDiagnostic(diagnostic),
      flushPolicy: createPollingPolicy2({
        name: "action-audit-flush",
        intervalMs: ACTION_AUDIT_FLUSH_INTERVAL_MS
      })
    });
    context2.onStop(() => service.dispose());
    return service.auditor;
  }
});

// src/host/extensions/attachments/extension.ts
init_dist6();

// src/host/extensions/attachments/attachments-service.ts
var import_node_crypto22 = require("node:crypto");
var import_node_fs37 = require("node:fs");
var import_node_path68 = require("node:path");
var import_node_url5 = require("node:url");

// src/shared/media/media-extensions.ts
function extensionOf(name17) {
  const base = name17.slice(Math.max(name17.lastIndexOf("/"), name17.lastIndexOf("\\")) + 1);
  const dot = base.lastIndexOf(".");
  return dot <= 0 ? "" : base.slice(dot).toLowerCase();
}
var IMAGE_MIME_FROM_EXTENSION = {
  ".avif": "image/avif",
  ".bmp": "image/bmp",
  ".gif": "image/gif",
  ".ico": "image/x-icon",
  ".jpeg": "image/jpeg",
  ".jpg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".webp": "image/webp"
};
var CLIENT_NATIVE_IMAGE_MIME_FROM_EXTENSION = {
  ".heic": "image/heic",
  ".heif": "image/heif"
};
var EXTENSION_FROM_IMAGE_MIME = {
  "image/avif": ".avif",
  "image/bmp": ".bmp",
  "image/gif": ".gif",
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/svg+xml": ".svg",
  "image/webp": ".webp",
  "image/x-icon": ".ico",
  "image/vnd.microsoft.icon": ".ico"
};
var VIDEO_MIME_FROM_EXTENSION = {
  ".m4v": "video/mp4",
  ".mov": "video/quicktime",
  ".mp4": "video/mp4",
  ".ogv": "video/ogg",
  ".webm": "video/webm"
};
var AUDIO_MIME_FROM_EXTENSION = {
  ".aac": "audio/aac",
  ".flac": "audio/flac",
  ".m4a": "audio/mp4",
  ".mp3": "audio/mpeg",
  ".oga": "audio/ogg",
  ".ogg": "audio/ogg",
  ".opus": "audio/ogg",
  ".wav": "audio/wav",
  ".weba": "audio/webm"
};

// src/shared/media/attachment-limits.ts
var ATTACHMENT_BYTE_LIMIT = 25 * 1024 * 1024;
var VIDEO_BYTE_LIMIT = 200 * 1024 * 1024;
var BYTES_PER_MB = 1024 * 1024;
function nameLooksLikeVideo(name17) {
  return VIDEO_MIME_FROM_EXTENSION[extensionOf(name17)] !== void 0;
}
function attachmentByteLimitForName(name17) {
  return nameLooksLikeVideo(name17) ? VIDEO_BYTE_LIMIT : ATTACHMENT_BYTE_LIMIT;
}
function formatMegabytes(bytes) {
  return `${Math.round(bytes / BYTES_PER_MB)} MB`;
}
function formatAttachmentTooLargeNotice(filename) {
  const isVideo = nameLooksLikeVideo(filename);
  const limit = isVideo ? VIDEO_BYTE_LIMIT : ATTACHMENT_BYTE_LIMIT;
  const suffix = isVideo ? " for video" : "";
  return `"${filename}" is too large to attach (max ${formatMegabytes(limit)}${suffix}).`;
}
var AttachmentTooLargeError = class extends Error {
  limitBytes;
  constructor(limitBytes) {
    super(`Attachment exceeds ${limitBytes} bytes.`);
    this.name = "AttachmentTooLargeError";
    this.limitBytes = limitBytes;
  }
};

// src/shared/media/attachment-open-policy.ts
function attachmentExtension(nameOrPath) {
  const segments = nameOrPath.split(/[/\\]/);
  const base = segments[segments.length - 1] ?? "";
  const dot = base.lastIndexOf(".");
  if (dot <= 0 || dot === base.length - 1) return null;
  return base.slice(dot + 1).toLowerCase();
}

// src/shared/media/attachment-preview.ts
var TEXT_PREVIEWABLE_EXTENSIONS = /* @__PURE__ */ new Set([
  "txt",
  "text",
  "log",
  "md",
  "markdown",
  "mdx",
  "rst",
  "adoc",
  "tex",
  "json",
  "jsonc",
  "json5",
  "ndjson",
  "csv",
  "tsv",
  "xml",
  "yaml",
  "yml",
  "toml",
  "ini",
  "cfg",
  "conf",
  "env",
  "properties",
  "plist",
  "gradle",
  "html",
  "htm",
  "css",
  "scss",
  "sass",
  "less",
  "svg",
  "js",
  "jsx",
  "mjs",
  "cjs",
  "ts",
  "tsx",
  "mts",
  "cts",
  "py",
  "pyi",
  "rb",
  "go",
  "rs",
  "java",
  "kt",
  "kts",
  "c",
  "h",
  "cc",
  "cpp",
  "cxx",
  "hpp",
  "hh",
  "cs",
  "php",
  "swift",
  "scala",
  "dart",
  "lua",
  "pl",
  "pm",
  "r",
  "sql",
  "graphql",
  "gql",
  "proto",
  "vue",
  "svelte",
  "astro",
  "sh",
  "bash",
  "zsh",
  "fish",
  "bat",
  "ps1",
  "tf",
  "tfvars",
  "dockerfile",
  "diff",
  "patch"
]);
function isTextPreviewableName(nameOrPath) {
  const ext2 = attachmentExtension(nameOrPath);
  return ext2 != null && TEXT_PREVIEWABLE_EXTENSIONS.has(ext2);
}
var BINARY_SNIFF_BYTE_WINDOW = 8 * 1024;
var BINARY_CONTROL_BYTE_RATIO = 0.3;
function looksLikeBinary(bytes) {
  const sample = bytes.byteLength > BINARY_SNIFF_BYTE_WINDOW ? bytes.subarray(0, BINARY_SNIFF_BYTE_WINDOW) : bytes;
  if (sample.byteLength === 0) return false;
  let controlBytes = 0;
  for (const byte of sample) {
    if (byte === 0) return true;
    const isTextWhitespace = byte >= 9 && byte <= 13;
    if (byte < 32 && !isTextWhitespace) controlBytes += 1;
  }
  return controlBytes / sample.byteLength > BINARY_CONTROL_BYTE_RATIO;
}

// src/shared/media/image-dimensions.ts
function toImageDimensions({ width, height }) {
  if (!Number.isFinite(width) || !Number.isFinite(height)) return null;
  if (width <= 0 || height <= 0) return null;
  return { width, height };
}
function readU16BE(bytes, offset) {
  return bytes[offset] << 8 | bytes[offset + 1];
}
function readU32BE(bytes, offset) {
  return (bytes[offset] << 24 | bytes[offset + 1] << 16 | bytes[offset + 2] << 8 | bytes[offset + 3]) >>> 0;
}
function readU16LE(bytes, offset) {
  return bytes[offset] | bytes[offset + 1] << 8;
}
function readU24LE(bytes, offset) {
  return bytes[offset] | bytes[offset + 1] << 8 | bytes[offset + 2] << 16;
}
function readU32LE(bytes, offset) {
  return (bytes[offset] | bytes[offset + 1] << 8 | bytes[offset + 2] << 16 | bytes[offset + 3] << 24) >>> 0;
}
function fourCharTag(bytes, offset) {
  return String.fromCharCode(
    bytes[offset],
    bytes[offset + 1],
    bytes[offset + 2],
    bytes[offset + 3]
  );
}
function indexOfFourCharTag(bytes, tag) {
  const t0 = tag.charCodeAt(0);
  const t1 = tag.charCodeAt(1);
  const t2 = tag.charCodeAt(2);
  const t3 = tag.charCodeAt(3);
  for (let at2 = 0; at2 + 4 <= bytes.length; at2++) {
    if (bytes[at2] === t0 && bytes[at2 + 1] === t1 && bytes[at2 + 2] === t2 && bytes[at2 + 3] === t3) {
      return at2;
    }
  }
  return -1;
}
var HeicDimensions = class _HeicDimensions {
  static read(buffer) {
    if (buffer.length < 12 || fourCharTag(buffer, 4) !== "ftyp") {
      return null;
    }
    const selected = _HeicDimensions.selectPrimary(buffer);
    if (selected == null) return null;
    const width = readU32BE(buffer, selected.ispeBody);
    const height = readU32BE(buffer, selected.ispeBody + 4);
    if (selected.quarterTurns === 1 || selected.quarterTurns === 3) {
      return toImageDimensions({ width: height, height: width });
    }
    return toImageDimensions({ width, height });
  }
  static boxes(buffer, { start, end }) {
    const boxes = [];
    let offset = start;
    while (offset + 8 <= end) {
      let size = readU32BE(buffer, offset);
      let header = 8;
      if (size === 1) {
        if (offset + 16 > end) break;
        size = readU32BE(buffer, offset + 12);
        header = 16;
      } else if (size === 0) {
        size = end - offset;
      }
      if (size < header || offset + size > end) break;
      boxes.push({
        type: fourCharTag(buffer, offset + 4),
        body: offset + header,
        end: offset + size
      });
      offset += size;
    }
    return boxes;
  }
  static find(boxes, type2) {
    return boxes.find((box) => box.type === type2);
  }
  static contents(box, skip = 0) {
    return { start: box.body + skip, end: box.end };
  }
  // `pitm` is a FullBox. Version 0 carries a 16-bit primary item id and later
  // versions carry a 32-bit id after the version and flags.
  static primaryItemId(buffer, pitm) {
    if (pitm.body + 6 > pitm.end) return null;
    const version4 = buffer[pitm.body];
    const at2 = pitm.body + 4;
    if (version4 === 0) return readU16BE(buffer, at2);
    if (at2 + 4 > pitm.end) return null;
    return readU32BE(buffer, at2);
  }
  static itemPropertyIndices(buffer, ipma, itemId) {
    let offset = ipma.body;
    if (offset + 8 > ipma.end) return null;
    const version4 = buffer[offset];
    const flags = buffer[offset + 1] << 16 | buffer[offset + 2] << 8 | buffer[offset + 3];
    offset += 4;
    const entryCount = readU32BE(buffer, offset);
    offset += 4;
    const idBytes = version4 >= 1 ? 4 : 2;
    const indexIs16 = (flags & 1) === 1;
    for (let entry = 0; entry < entryCount; entry++) {
      if (offset + idBytes + 1 > ipma.end) return null;
      const id = idBytes === 4 ? readU32BE(buffer, offset) : readU16BE(buffer, offset);
      offset += idBytes;
      const associations = buffer[offset];
      offset += 1;
      const indices = [];
      for (let association = 0; association < associations; association++) {
        if (indexIs16) {
          if (offset + 2 > ipma.end) return null;
          indices.push(readU16BE(buffer, offset) & 32767);
          offset += 2;
        } else {
          if (offset + 1 > ipma.end) return null;
          indices.push(buffer[offset] & 127);
          offset += 1;
        }
      }
      if (id === itemId) return indices;
    }
    return null;
  }
  static selectPrimary(buffer) {
    const firstIspe = indexOfFourCharTag(buffer, "ispe");
    const firstIrot = indexOfFourCharTag(buffer, "irot");
    const fallback2 = () => {
      if (firstIspe < 0 || firstIspe + 16 > buffer.length) return null;
      return {
        ispeBody: firstIspe + 8,
        quarterTurns: firstIrot >= 0 && firstIrot + 4 < buffer.length ? buffer[firstIrot + 4] & 3 : 0
      };
    };
    const meta3 = _HeicDimensions.find(
      _HeicDimensions.boxes(buffer, { start: 0, end: buffer.length }),
      "meta"
    );
    if (meta3 == null) return fallback2();
    const metaBoxes = _HeicDimensions.boxes(buffer, _HeicDimensions.contents(meta3, 4));
    const pitm = _HeicDimensions.find(metaBoxes, "pitm");
    const iprp = _HeicDimensions.find(metaBoxes, "iprp");
    if (pitm == null || iprp == null) return fallback2();
    const iprpBoxes = _HeicDimensions.boxes(buffer, _HeicDimensions.contents(iprp));
    const ipco = _HeicDimensions.find(iprpBoxes, "ipco");
    const ipma = _HeicDimensions.find(iprpBoxes, "ipma");
    if (ipco == null || ipma == null) return fallback2();
    const properties = _HeicDimensions.boxes(buffer, _HeicDimensions.contents(ipco));
    const primaryId = _HeicDimensions.primaryItemId(buffer, pitm);
    const indices = primaryId == null ? null : _HeicDimensions.itemPropertyIndices(buffer, ipma, primaryId);
    if (indices == null) return fallback2();
    let ispeBody = null;
    let quarterTurns = 0;
    for (const index of indices) {
      const property = properties[index - 1];
      if (property == null) continue;
      if (property.type === "ispe" && ispeBody == null && property.body + 12 <= property.end) {
        ispeBody = property.body + 4;
      } else if (property.type === "irot" && property.body < property.end) {
        quarterTurns = buffer[property.body] & 3;
      }
    }
    if (ispeBody == null) return fallback2();
    return { ispeBody, quarterTurns };
  }
};
function readWebpDimensions2(buffer) {
  if (buffer.length < 30) return null;
  if (fourCharTag(buffer, 0) !== "RIFF") return null;
  if (fourCharTag(buffer, 8) !== "WEBP") return null;
  switch (fourCharTag(buffer, 12)) {
    case "VP8 ": {
      const width = readU16LE(buffer, 26) & 16383;
      const height = readU16LE(buffer, 28) & 16383;
      return toImageDimensions({ width, height });
    }
    case "VP8L": {
      const packed = readU32LE(buffer, 21);
      const width = (packed & 16383) + 1;
      const height = (packed >>> 14 & 16383) + 1;
      return toImageDimensions({ width, height });
    }
    case "VP8X": {
      const width = readU24LE(buffer, 24) + 1;
      const height = readU24LE(buffer, 27) + 1;
      return toImageDimensions({ width, height });
    }
    default:
      return null;
  }
}
function readWebpOrHeicDimensions(buffer) {
  return readWebpDimensions2(buffer) ?? HeicDimensions.read(buffer);
}
var PNG_SIGNATURE = [137, 80, 78, 71, 13, 10, 26, 10];
var JPEG_SEGMENTLESS_MARKERS = /* @__PURE__ */ new Set([
  1,
  208,
  209,
  210,
  211,
  212,
  213,
  214,
  215,
  216,
  217
]);
var JPEG_NON_FRAME_MARKERS = /* @__PURE__ */ new Set([196, 200, 204]);
function readPngDimensions(buffer) {
  if (buffer.length < 24 || !PNG_SIGNATURE.every((byte, index) => buffer[index] === byte)) {
    return null;
  }
  if (fourCharTag(buffer, 12) !== "IHDR") return null;
  return toImageDimensions({
    width: readU32BE(buffer, 16),
    height: readU32BE(buffer, 20)
  });
}
function readGifDimensions(buffer) {
  if (buffer.length < 10) return null;
  const header = String.fromCharCode(...buffer.subarray(0, 6));
  if (header !== "GIF87a" && header !== "GIF89a") return null;
  return toImageDimensions({
    width: readU16LE(buffer, 6),
    height: readU16LE(buffer, 8)
  });
}
function readJpegDimensions(buffer) {
  if (buffer.length < 4 || buffer[0] !== 255 || buffer[1] !== 216) return null;
  let offset = 2;
  while (offset + 3 < buffer.length) {
    if (buffer[offset] !== 255) {
      offset += 1;
      continue;
    }
    const marker17 = buffer[offset + 1];
    if (marker17 === 255) {
      offset += 1;
      continue;
    }
    if (JPEG_SEGMENTLESS_MARKERS.has(marker17)) {
      offset += 2;
      continue;
    }
    if (marker17 === 218) return null;
    const segmentLength = readU16BE(buffer, offset + 2);
    if (segmentLength < 2) return null;
    const isFrameHeader = marker17 >= 192 && marker17 <= 207 && !JPEG_NON_FRAME_MARKERS.has(marker17);
    if (isFrameHeader) {
      if (offset + 9 > buffer.length) return null;
      return toImageDimensions({
        width: readU16BE(buffer, offset + 7),
        height: readU16BE(buffer, offset + 5)
      });
    }
    offset += 2 + segmentLength;
  }
  return null;
}
function readImageFileDimensions(buffer) {
  return readWebpOrHeicDimensions(buffer) ?? readPngDimensions(buffer) ?? readGifDimensions(buffer) ?? readJpegDimensions(buffer);
}

// src/shared/media/image-mime.ts
function imageMimeFromPath(filePath) {
  return IMAGE_MIME_FROM_EXTENSION[extensionOf(filePath)];
}
function servableImageMimeFromPath(filePath) {
  const ext2 = extensionOf(filePath);
  return IMAGE_MIME_FROM_EXTENSION[ext2] ?? CLIENT_NATIVE_IMAGE_MIME_FROM_EXTENSION[ext2];
}
function extensionFromImageMime(mime2) {
  return EXTENSION_FROM_IMAGE_MIME[mime2.toLowerCase()];
}
function videoMimeFromPath(filePath) {
  return VIDEO_MIME_FROM_EXTENSION[extensionOf(filePath)];
}
function audioMimeFromPath(filePath) {
  return AUDIO_MIME_FROM_EXTENSION[extensionOf(filePath)];
}

// src/shared/media/video-dimensions.ts
function toDimensions({ width, height }) {
  if (!Number.isFinite(width) || !Number.isFinite(height)) return null;
  if (width <= 0 || height <= 0) return null;
  return { width, height };
}
function readU32BE2(bytes, offset) {
  return (bytes[offset] << 24 | bytes[offset + 1] << 16 | bytes[offset + 2] << 8 | bytes[offset + 3]) >>> 0;
}
function fourCharTag2(bytes, offset) {
  return String.fromCharCode(
    bytes[offset],
    bytes[offset + 1],
    bytes[offset + 2],
    bytes[offset + 3]
  );
}
var Mp4Dimensions = class _Mp4Dimensions {
  static read(window2) {
    let searchFrom = 0;
    while (searchFrom + 4 <= window2.length) {
      const moovTag = _Mp4Dimensions.indexOfTag(window2, "moov", searchFrom);
      if (moovTag < 0) return null;
      const dimensions = _Mp4Dimensions.readMoov(window2, moovTag);
      if (dimensions != null) return dimensions;
      searchFrom = moovTag + 4;
    }
    return null;
  }
  static indexOfTag(bytes, tag, from2) {
    const t0 = tag.charCodeAt(0);
    const t1 = tag.charCodeAt(1);
    const t2 = tag.charCodeAt(2);
    const t3 = tag.charCodeAt(3);
    for (let at2 = Math.max(from2, 4); at2 + 4 <= bytes.length; at2++) {
      if (bytes[at2] === t0 && bytes[at2 + 1] === t1 && bytes[at2 + 2] === t2 && bytes[at2 + 3] === t3) {
        return at2;
      }
    }
    return -1;
  }
  static readMoov(bytes, moovTag) {
    const box = _Mp4Dimensions.clampedBoxAt(bytes, { at: moovTag - 4, end: bytes.length });
    if (box == null) return null;
    for (const trak of _Mp4Dimensions.childBoxes(bytes, box.body, "trak")) {
      for (const tkhd of _Mp4Dimensions.childBoxes(bytes, trak, "tkhd")) {
        const dimensions = _Mp4Dimensions.readTkhd(bytes, tkhd);
        if (dimensions != null) return dimensions;
      }
    }
    return null;
  }
  static clampedBoxAt(bytes, { at: at2, end }) {
    if (at2 < 0 || at2 + 8 > end) return null;
    let size = readU32BE2(bytes, at2);
    let header = 8;
    if (size === 1) {
      if (at2 + 16 > end) return null;
      size = readU32BE2(bytes, at2 + 12);
      header = 16;
    } else if (size === 0) {
      size = end - at2;
    }
    if (size < header) return null;
    return {
      body: { start: at2 + header, end: Math.min(at2 + size, end) },
      next: at2 + size
    };
  }
  static childBoxes(bytes, range2, type2) {
    const children = [];
    let offset = range2.start;
    while (offset + 8 <= range2.end) {
      const box = _Mp4Dimensions.clampedBoxAt(bytes, { at: offset, end: range2.end });
      if (box == null) break;
      if (fourCharTag2(bytes, offset + 4) === type2) {
        children.push(box.body);
      }
      if (box.next > range2.end) break;
      offset = box.next;
    }
    return children;
  }
  static readTkhd(bytes, box) {
    if (box.start >= box.end) return null;
    const version4 = bytes[box.start];
    const widenedTimestamps = version4 === 1 ? 12 : 0;
    const matrixAt = box.start + 40 + widenedTimestamps;
    const widthAt = matrixAt + 36;
    if (widthAt + 8 > box.end) return null;
    const width = _Mp4Dimensions.read16Dot16(bytes, widthAt);
    const height = _Mp4Dimensions.read16Dot16(bytes, widthAt + 4);
    if (_Mp4Dimensions.matrixIsQuarterTurn(bytes, matrixAt)) {
      return toDimensions({ width: height, height: width });
    }
    return toDimensions({ width, height });
  }
  static read16Dot16(bytes, offset) {
    return readU32BE2(bytes, offset) >>> 16;
  }
  static matrixIsQuarterTurn(bytes, matrixAt) {
    const a = readU32BE2(bytes, matrixAt);
    const b2 = readU32BE2(bytes, matrixAt + 4);
    const c = readU32BE2(bytes, matrixAt + 12);
    const d = readU32BE2(bytes, matrixAt + 16);
    return a === 0 && d === 0 && b2 !== 0 && c !== 0;
  }
};

// src/host/attachment-paths.ts
var import_node_path63 = require("node:path");
var ATTACHMENTS_DIRNAME = "attachments";
var ASSETS_DIRNAME = "assets";
function getAgentAttachmentsDir(agentDir) {
  return (0, import_node_path63.join)(agentDir, ATTACHMENTS_DIRNAME);
}
function getAgentAssetsDir(agentDir) {
  return (0, import_node_path63.join)(agentDir, ASSETS_DIRNAME);
}
function getAgentMediaStoreRoots(agentDir) {
  return [getAgentAttachmentsDir(agentDir), getAgentAssetsDir(agentDir)];
}

// src/host/connectors/channel-attachment.ts
var import_node_fs34 = require("node:fs");
var import_node_path64 = require("node:path");
var import_node_url4 = require("node:url");
var CHANNEL_ATTACHMENT_MAX_UPLOAD_BYTES = 50 * 1024 * 1024;
var GENERIC_BINARY_MIME = "application/octet-stream";
function tryParseUrl(raw) {
  try {
    return new URL(raw);
  } catch {
    return null;
  }
}
function toLocalPath(raw) {
  const parsed = tryParseUrl(raw);
  if (parsed == null) {
    return raw.length > 0 ? raw : null;
  }
  if (parsed.protocol === "file:") {
    try {
      return (0, import_node_url4.fileURLToPath)(parsed);
    } catch {
      return null;
    }
  }
  return null;
}
function urlLooksLikeImage(raw) {
  const parsed = tryParseUrl(raw);
  if (parsed == null) return false;
  return imageMimeFromPath(parsed.pathname) != null;
}
async function resolveChannelAttachment(rawUrl) {
  if (typeof rawUrl !== "string" || rawUrl.length === 0) return null;
  const parsed = tryParseUrl(rawUrl);
  if (parsed?.protocol === "https:" || parsed?.protocol === "http:") {
    return { transport: "url", isImage: urlLooksLikeImage(rawUrl), url: rawUrl };
  }
  const localPath = toLocalPath(rawUrl);
  if (localPath == null) return null;
  const resolved = reanchorSandPath(localPath);
  let size;
  try {
    const stat29 = await import_node_fs34.promises.stat(resolved);
    if (!stat29.isFile()) return null;
    size = stat29.size;
  } catch {
    return null;
  }
  if (size === 0 || size > CHANNEL_ATTACHMENT_MAX_UPLOAD_BYTES) return null;
  let data;
  try {
    data = await import_node_fs34.promises.readFile(resolved);
  } catch {
    return null;
  }
  const imageMime = imageMimeFromPath(resolved);
  const mime2 = imageMime ?? videoMimeFromPath(resolved) ?? GENERIC_BINARY_MIME;
  return {
    transport: "upload",
    isImage: imageMime != null,
    bytes: new Uint8Array(data),
    filename: (0, import_node_path64.basename)(resolved),
    mime: mime2
  };
}

// src/host/extensions/attachments/safe-link-preview-fetch.ts
var import_node_net = __toESM(require("node:net"), 1);
init_scheduling();

// src/shared/product-name.ts
var SAND_PRODUCT_DISPLAY_NAME = "Grok Bot";
var SAND_PRODUCT_HTTP_TOKEN = SAND_PRODUCT_DISPLAY_NAME.replaceAll(/\s+/g, "");

// src/host/extensions/attachments/safe-link-preview-fetch.ts
var LINK_PREVIEW_USER_AGENT = `${SAND_PRODUCT_HTTP_TOKEN}-LinkPreview/1.0`;
var LINK_PREVIEW_DNS_DEADLINE = createDeadlinePolicy2({
  name: "link-preview-dns-lookup",
  timeoutMs: 3e3
});
var LINK_PREVIEW_REQUEST_DEADLINE = createDeadlinePolicy2({
  name: "link-preview-request",
  timeoutMs: 8e3
});
function buildBlockedIpRanges() {
  const list = new import_node_net.default.BlockList();
  list.addSubnet("0.0.0.0", 8, "ipv4");
  list.addSubnet("10.0.0.0", 8, "ipv4");
  list.addSubnet("100.64.0.0", 10, "ipv4");
  list.addSubnet("127.0.0.0", 8, "ipv4");
  list.addSubnet("169.254.0.0", 16, "ipv4");
  list.addSubnet("172.16.0.0", 12, "ipv4");
  list.addSubnet("192.0.0.0", 24, "ipv4");
  list.addSubnet("192.0.2.0", 24, "ipv4");
  list.addSubnet("192.88.99.0", 24, "ipv4");
  list.addSubnet("192.168.0.0", 16, "ipv4");
  list.addSubnet("198.18.0.0", 15, "ipv4");
  list.addSubnet("198.51.100.0", 24, "ipv4");
  list.addSubnet("203.0.113.0", 24, "ipv4");
  list.addSubnet("224.0.0.0", 4, "ipv4");
  list.addSubnet("240.0.0.0", 4, "ipv4");
  list.addSubnet("::", 127, "ipv6");
  list.addSubnet("64:ff9b::", 96, "ipv6");
  list.addSubnet("64:ff9b:1::", 48, "ipv6");
  list.addSubnet("100::", 64, "ipv6");
  list.addSubnet("2001::", 32, "ipv6");
  list.addSubnet("2001:db8::", 32, "ipv6");
  list.addSubnet("2002::", 16, "ipv6");
  list.addSubnet("fc00::", 7, "ipv6");
  list.addSubnet("fe80::", 10, "ipv6");
  list.addSubnet("fec0::", 10, "ipv6");
  list.addSubnet("ff00::", 8, "ipv6");
  return list;
}
var BLOCKED_IP_RANGES = buildBlockedIpRanges();

// src/host/extensions/attachments/box-staging.ts
var import_promises42 = require("node:fs/promises");
var import_node_path65 = require("node:path");
var SAND_BOX_STAGE_MAX_BYTES = 50 * 1024 * 1024;
async function stageAttachmentsIntoBox(deps, agentId, hostPaths) {
  const staged = /* @__PURE__ */ new Map();
  if (hostPaths.length === 0) return staged;
  try {
    if (await deps.box.runState(deps.ctx, agentId) !== "running") {
      return staged;
    }
  } catch {
    return staged;
  }
  const uploads = [];
  for (const hostPath of hostPaths) {
    if (videoMimeFromPath(hostPath) !== void 0) continue;
    if (deps.resolveOwnerDir(hostPath) == null) continue;
    try {
      const info = await (0, import_promises42.stat)(hostPath);
      if (!info.isFile() || info.size > SAND_BOX_STAGE_MAX_BYTES) continue;
      const data = new Uint8Array(await (0, import_promises42.readFile)(hostPath));
      const boxPath = import_node_path65.posix.join(SAND_BOX_UPLOADS_DIR, (0, import_node_path65.basename)(hostPath));
      uploads.push({ boxPath, data });
      staged.set(hostPath, boxPath);
    } catch {
    }
  }
  if (uploads.length === 0) return staged;
  try {
    await uploadBoxFiles(deps.ctx, deps.box, agentId, uploads);
  } catch {
    return /* @__PURE__ */ new Map();
  }
  return staged;
}

// src/host/extensions/attachments/generate-image-resource-accessor.ts
var import_node_fs35 = require("node:fs");
var import_node_path66 = require("node:path");
init_dist12();
init_read_exec_pb();
init_write_exec_pb();
function createSandGenerateImageResourceAccessor(agentDir) {
  const assetsDir = getAgentAssetsDir(agentDir);
  const registry3 = new RegistryResourceAccessor();
  registry3.register(writeExecutorResource, {
    execute: async (_ctx, args) => {
      const target = await containWithin([assetsDir], args.path);
      if (target == null) {
        return new WriteResult({
          result: {
            case: "error",
            value: new WriteError({
              error: "Refused to write the generated image outside the agent's media store."
            })
          }
        });
      }
      const bytes = Buffer.from(args.fileBytes);
      await import_node_fs35.promises.mkdir((0, import_node_path66.dirname)(target), { recursive: true });
      await import_node_fs35.promises.writeFile(target, bytes);
      return new WriteResult({
        result: {
          case: "success",
          value: new WriteSuccess({ path: target, fileSize: bytes.length })
        }
      });
    }
  });
  registry3.register(readExecutorResource, {
    execute: async (_ctx, args) => {
      const resolved = await containWithin(getAgentMediaStoreRoots(agentDir), args.path);
      if (resolved == null) {
        return new ReadResult({
          result: {
            case: "error",
            value: new ReadError({
              path: args.path,
              error: "Refused to read a reference image outside the agent's sandboxed media store."
            })
          }
        });
      }
      try {
        const data = await import_node_fs35.promises.readFile(resolved);
        return new ReadResult({
          result: {
            case: "success",
            value: new ReadSuccess({
              output: { case: "data", value: new Uint8Array(data) }
            })
          }
        });
      } catch (error4) {
        return new ReadResult({
          result: {
            case: "error",
            value: new ReadError({
              path: args.path,
              error: errorMessage(error4)
            })
          }
        });
      }
    }
  });
  return registry3;
}

