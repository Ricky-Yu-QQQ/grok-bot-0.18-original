// ../packages/agent-store-sync/dist/path-sync-request.js
var import_node_crypto2 = require("node:crypto");
var fs7 = __toESM(require("node:fs"), 1);
var path8 = __toESM(require("node:path"), 1);
var __awaiter6 = function(thisArg, _arguments, P2, generator) {
  function adopt(value) {
    return value instanceof P2 ? value : new P2(function(resolve30) {
      resolve30(value);
    });
  }
  return new (P2 || (P2 = Promise))(function(resolve30, reject2) {
    function fulfilled(value) {
      try {
        step(generator.next(value));
      } catch (e) {
        reject2(e);
      }
    }
    function rejected(value) {
      try {
        step(generator["throw"](value));
      } catch (e) {
        reject2(e);
      }
    }
    function step(result) {
      result.done ? resolve30(result.value) : adopt(result.value).then(fulfilled, rejected);
    }
    step((generator = generator.apply(thisArg, _arguments || [])).next());
  });
};
var AGENT_STORE_PATH_SYNC_REQUESTS_DIR_NAME = "path-sync-requests";
var PATH_SYNC_REQUEST_STALE_MS = 6e4;
var PATH_SYNC_REQUEST_POLL_MS = 250;
var PATH_SYNC_REQUEST_WAIT_POLL_MS = 50;
var PRIVATE_FILE_MODE3 = 384;
var REQUEST_VERSION = 1;
function pathSyncRequestsDirForFilesDir(filesDir) {
  return path8.join(path8.dirname(path8.resolve(filesDir)), AGENT_STORE_SYNC_DIR_NAME, AGENT_STORE_PATH_SYNC_REQUESTS_DIR_NAME);
}
function requestPath(dir, id) {
  return path8.join(dir, `${id}.json`);
}
function tryNormalizeRelPaths(relPaths) {
  const out = [];
  const seen = /* @__PURE__ */ new Set();
  for (const raw of relPaths) {
    let canonical;
    try {
      canonical = normalizeRelPath(raw);
    } catch (_a21) {
      return void 0;
    }
    if (seen.has(canonical)) {
      continue;
    }
    seen.add(canonical);
    out.push(canonical);
  }
  return out;
}
function enqueuePathSyncRequest(args) {
  return __awaiter6(this, void 0, void 0, function* () {
    var _a21;
    const relPaths = tryNormalizeRelPaths(args.relPaths);
    if (relPaths === void 0 || relPaths.length === 0) {
      return void 0;
    }
    const dir = pathSyncRequestsDirForFilesDir(args.filesDir);
    try {
      ensureSecureDirectoryChain(dir);
    } catch (_b2) {
      return void 0;
    }
    const id = (0, import_node_crypto2.randomBytes)(16).toString("hex");
    const body = {
      v: REQUEST_VERSION,
      id,
      relPaths,
      createdAtMs: ((_a21 = args.now) !== null && _a21 !== void 0 ? _a21 : Date.now)()
    };
    const target = requestPath(dir, id);
    try {
      yield writeLockFileExclusive(target, `${JSON.stringify(body)}
`, PRIVATE_FILE_MODE3);
    } catch (_c2) {
      return void 0;
    }
    return id;
  });
}
function parseRequest(raw) {
  let parsed;
  try {
    parsed = JSON.parse(raw);
  } catch (_a21) {
    return void 0;
  }
  if (typeof parsed !== "object" || parsed === null) {
    return void 0;
  }
  const record3 = parsed;
  if (record3.v !== REQUEST_VERSION) {
    return void 0;
  }
  if (typeof record3.id !== "string" || record3.id.length === 0) {
    return void 0;
  }
  if (!Array.isArray(record3.relPaths)) {
    return void 0;
  }
  if (typeof record3.createdAtMs !== "number" || !Number.isFinite(record3.createdAtMs)) {
    return void 0;
  }
  const relPaths = tryNormalizeRelPaths(record3.relPaths.filter((p2) => typeof p2 === "string"));
  if (relPaths === void 0 || relPaths.length === 0) {
    return void 0;
  }
  return {
    v: REQUEST_VERSION,
    id: record3.id,
    relPaths,
    createdAtMs: record3.createdAtMs
  };
}
function listPathSyncRequests(args) {
  var _a21, _b2;
  const dir = pathSyncRequestsDirForFilesDir(args.filesDir);
  let names3;
  try {
    names3 = fs7.readdirSync(dir);
  } catch (_c2) {
    return [];
  }
  const now = ((_a21 = args.now) !== null && _a21 !== void 0 ? _a21 : Date.now)();
  const staleMs = (_b2 = args.staleMs) !== null && _b2 !== void 0 ? _b2 : PATH_SYNC_REQUEST_STALE_MS;
  const out = [];
  for (const name17 of names3) {
    if (!name17.endsWith(".json")) {
      continue;
    }
    const full = path8.join(dir, name17);
    let stat29;
    try {
      stat29 = fs7.lstatSync(full);
    } catch (_d) {
      continue;
    }
    if (stat29.isSymbolicLink() || !stat29.isFile()) {
      try {
        fs7.unlinkSync(full);
      } catch (_e2) {
      }
      continue;
    }
    let raw;
    try {
      raw = fs7.readFileSync(full, "utf8");
    } catch (_f) {
      continue;
    }
    const request3 = parseRequest(raw);
    if (request3 === void 0) {
      try {
        fs7.unlinkSync(full);
      } catch (_g) {
      }
      continue;
    }
    if (now - request3.createdAtMs > staleMs) {
      try {
        fs7.unlinkSync(full);
      } catch (_h) {
      }
      continue;
    }
    out.push(request3);
  }
  return out;
}
function inspectPathSyncRequest(args) {
  var _a21, _b2;
  const dir = pathSyncRequestsDirForFilesDir(args.filesDir);
  const full = requestPath(dir, args.requestId);
  let stat29;
  try {
    stat29 = fs7.lstatSync(full);
  } catch (error4) {
    if (typeof error4 === "object" && error4 !== null && "code" in error4 && error4.code === "ENOENT") {
      return "acked";
    }
    return "pending";
  }
  if (stat29.isSymbolicLink() || !stat29.isFile()) {
    try {
      fs7.unlinkSync(full);
    } catch (_c2) {
    }
    return "stale";
  }
  let raw;
  try {
    raw = fs7.readFileSync(full, "utf8");
  } catch (_d) {
    return "pending";
  }
  const request3 = parseRequest(raw);
  if (request3 === void 0) {
    try {
      fs7.unlinkSync(full);
    } catch (_e2) {
    }
    return "stale";
  }
  const now = ((_a21 = args.now) !== null && _a21 !== void 0 ? _a21 : Date.now)();
  const staleMs = (_b2 = args.staleMs) !== null && _b2 !== void 0 ? _b2 : PATH_SYNC_REQUEST_STALE_MS;
  if (now - request3.createdAtMs > staleMs) {
    try {
      fs7.unlinkSync(full);
    } catch (_f) {
    }
    return "stale";
  }
  return "pending";
}
function ackPathSyncRequests(args) {
  const dir = pathSyncRequestsDirForFilesDir(args.filesDir);
  for (const id of args.requestIds) {
    if (!/^[0-9a-f]+$/i.test(id)) {
      continue;
    }
    try {
      fs7.unlinkSync(requestPath(dir, id));
    } catch (_a21) {
    }
  }
}
function waitForPathSyncRequestAck(args) {
  return __awaiter6(this, void 0, void 0, function* () {
    var _a21;
    var _b2, _c2;
    const pollMs = (_b2 = args.pollMs) !== null && _b2 !== void 0 ? _b2 : PATH_SYNC_REQUEST_WAIT_POLL_MS;
    const delay6 = (_c2 = args.delay) !== null && _c2 !== void 0 ? _c2 : ((ms2) => new Promise((resolve30) => setTimeout(resolve30, ms2)));
    for (; ; ) {
      const presence = inspectPathSyncRequest(args);
      if (presence === "acked") {
        return "acked";
      }
      if (presence === "stale") {
        return "stale";
      }
      if (((_a21 = args.shouldAbort) === null || _a21 === void 0 ? void 0 : _a21.call(args)) === true) {
        return "aborted";
      }
      yield delay6(pollMs);
    }
  });
}

