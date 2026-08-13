// ../packages/proto/dist/generated/aiserver/v1/analytics_connect.js
init_esm();
var AnalyticsService = {
  typeName: "aiserver.v1.AnalyticsService",
  methods: {
    /**
     * Tracks multiple user application events while respecting privacy mode
     *
     * @generated from rpc aiserver.v1.AnalyticsService.TrackEvents
     */
    trackEvents: {
      name: "TrackEvents",
      I: TrackEventsRequest,
      O: TrackEventsResponse,
      kind: MethodKind.Unary
    },
    /**
     * Batch endpoint for tracking events with user and anonymous identifiers
     *
     * @generated from rpc aiserver.v1.AnalyticsService.Batch
     */
    batch: {
      name: "Batch",
      I: BatchRequest,
      O: BatchResponse,
      kind: MethodKind.Unary
    },
    /**
     * get statsig config for client
     *
     * @generated from rpc aiserver.v1.AnalyticsService.BootstrapStatsig
     */
    bootstrapStatsig: {
      name: "BootstrapStatsig",
      I: BootstrapStatsigRequest,
      O: BootstrapStatsigResponse,
      kind: MethodKind.Unary
    },
    /**
     * Evaluate the first startup window routing decision before the renderer exists.
     *
     * @generated from rpc aiserver.v1.AnalyticsService.GetFirstWindowStatsigDecision
     */
    getFirstWindowStatsigDecision: {
      name: "GetFirstWindowStatsigDecision",
      I: GetFirstWindowStatsigDecisionRequest,
      O: GetFirstWindowStatsigDecisionResponse,
      kind: MethodKind.Unary
    },
    /**
     * Submit structured logs from client
     *
     * @generated from rpc aiserver.v1.AnalyticsService.SubmitLogs
     */
    submitLogs: {
      name: "SubmitLogs",
      I: SubmitLogsRequest,
      O: SubmitLogsResponse,
      kind: MethodKind.Unary
    },
    /**
     * Ingest conversation transcript for server-side summarization
     *
     * @generated from rpc aiserver.v1.AnalyticsService.IngestConversation
     */
    ingestConversation: {
      name: "IngestConversation",
      I: IngestConversationRequest,
      O: IngestConversationResponse,
      kind: MethodKind.Unary
    },
    /**
     * Upload diagnostic issue trace data keyed by a caller-chosen token
     *
     * @generated from rpc aiserver.v1.AnalyticsService.UploadIssueTrace
     */
    uploadIssueTrace: {
      name: "UploadIssueTrace",
      I: UploadIssueTraceRequest,
      O: UploadIssueTraceResponse,
      kind: MethodKind.Unary
    },
    /**
     * Download all issue trace payloads for a given token as a zip archive
     *
     * @generated from rpc aiserver.v1.AnalyticsService.DownloadIssueTraces
     */
    downloadIssueTraces: {
      name: "DownloadIssueTraces",
      I: DownloadIssueTracesRequest,
      O: DownloadIssueTracesResponse,
      kind: MethodKind.Unary
    }
  }
};

// src/electron-main/main.cts
init_scheduling();
var import_electron51 = require("electron");
init_desktop_edge_failures();

// src/shared/window-chrome.ts
var MAC_TRAFFIC_LIGHT_POSITION = { x: 16, y: 15 };
var WINDOWS_TITLEBAR_BLOCK_PX = 52;
var WINDOWS_TITLE_BAR_OVERLAY_HEIGHT_PX = WINDOWS_TITLEBAR_BLOCK_PX - 1;
var WINDOWS_COMPUTER_TOP_BAR_PX = 44;
var WINDOWS_COMPUTER_TITLE_BAR_OVERLAY_HEIGHT_PX = WINDOWS_COMPUTER_TOP_BAR_PX - 1;
function parseHexRgb(backgroundHex) {
  if (!/^#[0-9A-Fa-f]{6}$/.test(backgroundHex)) return void 0;
  const hex3 = backgroundHex.slice(1);
  return [
    Number.parseInt(hex3.slice(0, 2), 16),
    Number.parseInt(hex3.slice(2, 4), 16),
    Number.parseInt(hex3.slice(4, 6), 16)
  ];
}
function toHexByte(value) {
  return value.toString(16).padStart(2, "0").toUpperCase();
}
function blendRgbaOverHex(rgb, alpha, backgroundHex) {
  const bg = parseHexRgb(backgroundHex) ?? [24, 24, 24];
  return `#${toHexByte(Math.round(rgb[0] * alpha + bg[0] * (1 - alpha)))}${toHexByte(
    Math.round(rgb[1] * alpha + bg[1] * (1 - alpha))
  )}${toHexByte(Math.round(rgb[2] * alpha + bg[2] * (1 - alpha)))}`;
}
function windowsTitleBarOverlayHeight(isOverlayTone) {
  return isOverlayTone ? WINDOWS_COMPUTER_TITLE_BAR_OVERLAY_HEIGHT_PX : WINDOWS_TITLE_BAR_OVERLAY_HEIGHT_PX;
}
function windowsTitleBarOverlayBackground(themeBackground, isOverlayTone) {
  if (!isOverlayTone) return themeBackground;
  const cover = blendRgbaOverHex([20, 20, 20], 0.95, themeBackground);
  return blendRgbaOverHex([0, 0, 0], 0.55, cover);
}
function titleBarOverlaySymbolColor(backgroundHex) {
  const hex3 = parseHexRgb(backgroundHex);
  const [r, g2, b2] = hex3 ?? [24, 24, 24];
  return (r * 299 + g2 * 587 + b2 * 114) / 1e3 < 128 ? "#FFFFFF" : "#000000";
}

// src/electron-main/window-state-store.ts
init_zod();
var SAND_MIN_WINDOW_SIZE = { width: 512, height: 520 };
var coordinateSchema = external_exports.number().finite().int();
var sizeSchema = coordinateSchema.positive();
var windowStateSchema = external_exports.object({
  version: external_exports.literal(1),
  normalBounds: external_exports.object({
    x: coordinateSchema,
    y: coordinateSchema,
    width: sizeSchema,
    height: sizeSchema
  }),
  isMaximized: external_exports.boolean()
});
function parsePersistedSandWindowState(value) {
  const parsed2 = windowStateSchema.safeParse(value);
  return parsed2.success ? parsed2.data : null;
}
function resolveSandWindowLaunchPlacement(args) {
  const { persisted, workAreas } = args;
  if (persisted === null || workAreas.length === 0) {
    return { bounds: null, maximize: false };
  }
  let best = null;
  for (const workArea of workAreas) {
    const overlapWidth = Math.max(
      0,
      Math.min(
        persisted.normalBounds.x + persisted.normalBounds.width,
        workArea.x + workArea.width
      ) - Math.max(persisted.normalBounds.x, workArea.x)
    );
    const overlapHeight = Math.max(
      0,
      Math.min(
        persisted.normalBounds.y + persisted.normalBounds.height,
        workArea.y + workArea.height
      ) - Math.max(persisted.normalBounds.y, workArea.y)
    );
    const area = overlapWidth * overlapHeight;
    if (best === null || area > best.area) {
      best = { workArea, overlapWidth, overlapHeight, area };
    }
  }
  if (best === null || best.overlapWidth < 100 || best.overlapHeight < 40 || best.workArea.width < SAND_MIN_WINDOW_SIZE.width || best.workArea.height < SAND_MIN_WINDOW_SIZE.height) {
    return { bounds: null, maximize: persisted.isMaximized };
  }
  const width = Math.min(
    Math.max(persisted.normalBounds.width, SAND_MIN_WINDOW_SIZE.width),
    best.workArea.width
  );
  const height = Math.min(
    Math.max(persisted.normalBounds.height, SAND_MIN_WINDOW_SIZE.height),
    best.workArea.height
  );
  const x = Math.min(
    Math.max(persisted.normalBounds.x, best.workArea.x),
    best.workArea.x + best.workArea.width - width
  );
  const y = Math.min(
    Math.max(persisted.normalBounds.y, best.workArea.y),
    best.workArea.y + best.workArea.height - height
  );
  return {
    bounds: { x, y, width, height },
    maximize: persisted.isMaximized
  };
}
var SandWindowStateStore = class {
  constructor(io2) {
    this.io = io2;
  }
  io;
  writeInFlight = false;
  trailingText = null;
  load() {
    const text = this.io.readTextFile();
    if (text === null) return null;
    try {
      const state = parsePersistedSandWindowState(JSON.parse(text));
      if (state === null) {
        this.io.reportFailure("parse", new Error("schema validation failed"));
      }
      return state;
    } catch (error6) {
      this.io.reportFailure("parse", error6);
      return null;
    }
  }
  note(state) {
    const text = JSON.stringify(state, null, 2);
    if (this.writeInFlight) {
      this.trailingText = text;
      return;
    }
    this.startWrite(text);
  }
  startWrite(text) {
    this.writeInFlight = true;
    void this.io.writeTextFile(text).catch((error6) => this.io.reportFailure("write", error6)).finally(() => {
      this.writeInFlight = false;
      const trailingText = this.trailingText;
      this.trailingText = null;
      if (trailingText !== null) {
        this.startWrite(trailingText);
      }
    });
  }
};

// src/electron-main/window-chrome.ts
function resolveWindowsTitleBarOverlay(backgroundColor, height = WINDOWS_TITLE_BAR_OVERLAY_HEIGHT_PX) {
  return {
    height,
    color: backgroundColor,
    symbolColor: titleBarOverlaySymbolColor(backgroundColor)
  };
}
function windowsTitleBarOverlayFor(themeBackground, isOverlayTone) {
  return resolveWindowsTitleBarOverlay(
    windowsTitleBarOverlayBackground(themeBackground, isOverlayTone),
    windowsTitleBarOverlayHeight(isOverlayTone)
  );
}
function windowChromeOptions(input) {
  if (input.isMac) {
    return {
      frame: true,
      titleBarStyle: "hiddenInset",
      trafficLightPosition: MAC_TRAFFIC_LIGHT_POSITION
    };
  }
  if (input.isWindows) {
    return {
      frame: false,
      titleBarStyle: "hidden",
      titleBarOverlay: resolveWindowsTitleBarOverlay(input.backgroundColor)
    };
  }
  return {
    frame: false,
    titleBarStyle: "default"
  };
}
function syncWindowsTitleBarOverlay(window2, overlay2, isWindows4) {
  if (!isWindows4) return;
  if (window2 == null || window2.isDestroyed()) return;
  if (typeof window2.setTitleBarOverlay !== "function") return;
  window2.setTitleBarOverlay(overlay2);
}
function createWindowsTitleBarOverlaySession(deps) {
  let isOverlayTone = false;
  const apply = () => {
    syncWindowsTitleBarOverlay(
      deps.getWindow(),
      windowsTitleBarOverlayFor(deps.getThemeBackgroundColor(), isOverlayTone),
      deps.isWindows
    );
  };
  return {
    setOverlayTone(next) {
      isOverlayTone = next;
      apply();
    },
    syncFromTheme: apply
  };
}
function toggleHostDevTools(contents, options) {
  if (contents.isDestroyed()) return;
  if (!options.useWindowControlsOverlay) {
    contents.toggleDevTools();
    return;
  }
  if (contents.isDevToolsOpened()) {
    contents.closeDevTools();
    return;
  }
  contents.openDevTools({ mode: "detach" });
}
function readWindowState(window2) {
  return {
    isFullscreen: window2.isFullScreen(),
    isMaximized: window2.isMaximized()
  };
}
function attachWindowStateBroadcast(window2, emitWindowState) {
  const send = () => {
    emitWindowState(readWindowState(window2));
  };
  window2.on("enter-full-screen", send);
  window2.on("leave-full-screen", send);
  window2.on("maximize", send);
  window2.on("unmaximize", send);
}
function attachWindowFocusForwarding(window2, syncWindowFocused2) {
  const forward = () => {
    void syncWindowFocused2();
  };
  window2.on("focus", forward);
  window2.on("blur", forward);
  window2.on("closed", forward);
  forward();
}
function resolveWindowWidthResize(input) {
  const width = Math.min(
    Math.max(input.contentBounds.width + input.deltaWidthDip, input.minWidth),
    input.workArea.width
  );
  const x = Math.min(
    Math.max(input.contentBounds.x, input.workArea.x),
    input.workArea.x + input.workArea.width - width
  );
  return {
    contentBounds: { ...input.contentBounds, x, width },
    appliedDeltaDip: width - input.contentBounds.width
  };
}
function createWindowChromeEdgePort(deps) {
  return {
    getWindowState: () => {
      const window2 = deps.getMainWindow();
      if (window2 == null) return { isFullscreen: false, isMaximized: false };
      return readWindowState(window2);
    },
    minimize: () => {
      deps.getMainWindow()?.minimize();
    },
    toggleMaximize: () => {
      const window2 = deps.getMainWindow();
      if (window2 == null) return;
      if (window2.isMaximized()) window2.unmaximize();
      else window2.maximize();
    },
    close: () => {
      deps.getMainWindow()?.close();
    },
    setTitleBarOverlayTone: (isOverlayTone) => {
      if (deps.getMainWindow() == null) return;
      deps.setTitleBarOverlayTone(isOverlayTone);
    },
    resizeWidth: (deltaWidth) => {
      const window2 = deps.getMainWindow();
      if (window2 == null) return 0;
      if (window2.isMaximized() || window2.isFullScreen()) return 0;
      const zoomFactor = window2.webContents.getZoomFactor();
      const scale = Number.isFinite(zoomFactor) && zoomFactor > 0 ? zoomFactor : 1;
      const resolved = resolveWindowWidthResize({
        contentBounds: window2.getContentBounds(),
        workArea: deps.workAreaFor(window2),
        deltaWidthDip: Math.round(deltaWidth * scale),
        minWidth: Math.round(SAND_MIN_WINDOW_SIZE.width * scale)
      });
      if (resolved.appliedDeltaDip !== 0) window2.setContentBounds(resolved.contentBounds);
      return resolved.appliedDeltaDip / scale;
    }
  };
}
function createWindowFocusSync(deps) {
  let windowFocusPushChain = Promise.resolve();
  return () => {
    const push = windowFocusPushChain.then(async () => {
      try {
        const window2 = deps.getMainWindow();
        await deps.setWindowFocused({
          isFocused: window2 != null && !window2.isDestroyed() && window2.isFocused()
        });
      } catch (error6) {
        deps.reportFailure(error6);
      }
    });
    windowFocusPushChain = push;
    return push;
  };
}

// src/electron-main/main.cts
init_host_paths();

// src/host/extensions/attachments/attachments-service.ts
var import_node_crypto7 = require("node:crypto");
var import_node_fs12 = require("node:fs");
var import_node_path30 = require("node:path");

// src/shared/media/media-extensions.ts
function extensionOf(name) {
  const base = name.slice(Math.max(name.lastIndexOf("/"), name.lastIndexOf("\\")) + 1);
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
function nameLooksLikeVideo(name) {
  return VIDEO_MIME_FROM_EXTENSION[extensionOf(name)] !== void 0;
}
function attachmentByteLimitForName(name) {
  return nameLooksLikeVideo(name) ? VIDEO_BYTE_LIMIT : ATTACHMENT_BYTE_LIMIT;
}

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
function readWebpDimensions(buffer) {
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
  return readWebpDimensions(buffer) ?? HeicDimensions.read(buffer);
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
    const marker = buffer[offset + 1];
    if (marker === 255) {
      offset += 1;
      continue;
    }
    if (JPEG_SEGMENTLESS_MARKERS.has(marker)) {
      offset += 2;
      continue;
    }
    if (marker === 218) return null;
    const segmentLength = readU16BE(buffer, offset + 2);
    if (segmentLength < 2) return null;
    const isFrameHeader = marker >= 192 && marker <= 207 && !JPEG_NON_FRAME_MARKERS.has(marker);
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

// src/shared/media/image-mime.ts
function imageMimeFromPath(filePath) {
  return IMAGE_MIME_FROM_EXTENSION[extensionOf(filePath)];
}
function servableImageMimeFromPath(filePath) {
  const ext2 = extensionOf(filePath);
  return IMAGE_MIME_FROM_EXTENSION[ext2] ?? CLIENT_NATIVE_IMAGE_MIME_FROM_EXTENSION[ext2];
}
function videoMimeFromPath(filePath) {
  return VIDEO_MIME_FROM_EXTENSION[extensionOf(filePath)];
}
function audioMimeFromPath(filePath) {
  return AUDIO_MIME_FROM_EXTENSION[extensionOf(filePath)];
}

// src/host/extensions/attachments/attachments-service.ts
init_paths();

// src/host/connectors/channel-attachment.ts
init_host_paths();
var CHANNEL_ATTACHMENT_MAX_UPLOAD_BYTES = 50 * 1024 * 1024;

// src/host/extensions/attachments/attachments-service.ts
init_host_paths();

// src/host/storage/agent-paths.ts
init_host_paths();

// src/host/extensions/attachments/safe-link-preview-fetch.ts
var import_promises = require("node:dns/promises");
var import_node_https = require("node:https");
var import_node_net = __toESM(require("node:net"), 1);
init_scheduling();

// src/shared/link-preview-policy.ts
var NON_PUBLIC_HOSTNAME_SUFFIXES = [
  ".localhost",
  // pragma: allowlist secret
  ".local",
  ".internal",
  ".lan",
  ".home",
  ".corp",
  ".cluster",
  ".svc",
  ".arpa",
  ".onion"
];
function hasNonPublicHostnameSuffix(hostname5) {
  return NON_PUBLIC_HOSTNAME_SUFFIXES.some(
    (suffix) => hostname5 === suffix.slice(1) || hostname5.endsWith(suffix)
  );
}

// src/shared/product-name.ts
var SAND_PRODUCT_DISPLAY_NAME = "Grok Bot";
var SAND_PRODUCT_HTTP_TOKEN = SAND_PRODUCT_DISPLAY_NAME.replaceAll(/\s+/g, "");

// src/host/extensions/attachments/safe-link-preview-fetch.ts
var SandLinkPreviewError = class extends Error {
};
var MAX_URL_LENGTH = 2048;
var MAX_REDIRECTS = 5;
var REDIRECT_STATUSES = /* @__PURE__ */ new Set([301, 302, 303, 307, 308]);
var LINK_PREVIEW_USER_AGENT = `${SAND_PRODUCT_HTTP_TOKEN}-LinkPreview/1.0`;
var LINK_PREVIEW_DNS_DEADLINE = createDeadlinePolicy2({
  name: "link-preview-dns-lookup",
  timeoutMs: 3e3
});
var LINK_PREVIEW_REQUEST_DEADLINE = createDeadlinePolicy2({
  name: "link-preview-request",
  timeoutMs: 8e3
});
var BLOCKED_HOSTNAMES = /* @__PURE__ */ new Set(["localhost"]);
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
function normalizeHostname(hostname5) {
  const unbracketed = hostname5.startsWith("[") && hostname5.endsWith("]") ? hostname5.slice(1, -1) : hostname5;
  return unbracketed.toLowerCase().replace(/\.$/, "");
}
function isBlockedHostname(hostname5) {
  if (hostname5.length === 0 || !hostname5.includes(".")) return true;
  if (BLOCKED_HOSTNAMES.has(hostname5)) return true;
  return hasNonPublicHostnameSuffix(hostname5);
}
function isBlockedLinkPreviewIp(address) {
  const family3 = import_node_net.default.isIP(address);
  if (family3 === 4) return BLOCKED_IP_RANGES.check(address, "ipv4");
  if (family3 === 6) return BLOCKED_IP_RANGES.check(address, "ipv6");
  return true;
}
function parseSafeLinkPreviewUrl(rawUrl) {
  if (rawUrl.length > MAX_URL_LENGTH) {
    throw new SandLinkPreviewError("Link preview URL is too long.");
  }
  let parsed2;
  try {
    parsed2 = new URL(rawUrl);
  } catch {
    throw new SandLinkPreviewError("Link preview URL must be an absolute HTTPS URL.");
  }
  if (parsed2.protocol !== "https:") {
    throw new SandLinkPreviewError("Link previews require HTTPS.");
  }
  if (parsed2.username !== "" || parsed2.password !== "") {
    throw new SandLinkPreviewError("Link preview URLs cannot contain credentials.");
  }
  if (parsed2.port !== "" && parsed2.port !== "443") {
    throw new SandLinkPreviewError("Link preview URLs cannot use a custom port.");
  }
  const hostname5 = normalizeHostname(parsed2.hostname);
  const family3 = import_node_net.default.isIP(hostname5);
  if (family3 === 0 && isBlockedHostname(hostname5)) {
    throw new SandLinkPreviewError("Link preview URL has a non-public hostname.");
  }
  if (family3 !== 0 && isBlockedLinkPreviewIp(hostname5)) {
    throw new SandLinkPreviewError("Link preview URL has a non-public IP address.");
  }
  return parsed2;
}
function selectPinnedAddress(addresses) {
  return addresses.find((address) => address.family === 4) ?? addresses.find((address) => address.family === 6) ?? addresses[0];
}
function hostHeaderFor(url3) {
  const hostname5 = normalizeHostname(url3.hostname);
  const formatted = import_node_net.default.isIP(hostname5) === 6 ? `[${hostname5}]` : hostname5;
  return url3.port === "" ? formatted : `${formatted}:${url3.port}`;
}
async function getSafeLinkPreviewConnectionTarget(url3, resolver = import_promises.lookup) {
  const parsed2 = parseSafeLinkPreviewUrl(url3.toString());
  const hostname5 = normalizeHostname(parsed2.hostname);
  const family3 = import_node_net.default.isIP(hostname5);
  if (family3 !== 0) {
    return {
      connectHost: hostname5,
      hostHeader: hostHeaderFor(parsed2)
    };
  }
  const addresses = await LINK_PREVIEW_DNS_DEADLINE.run(
    () => resolver(hostname5, { all: true, verbatim: true })
  );
  if (addresses.length === 0) {
    throw new SandLinkPreviewError("Link preview hostname did not resolve.");
  }
  if (addresses.some((address) => isBlockedLinkPreviewIp(address.address))) {
    throw new SandLinkPreviewError("Link preview hostname resolves to a non-public address.");
  }
  const pinned = selectPinnedAddress(addresses);
  return {
    connectHost: pinned.address,
    hostHeader: hostHeaderFor(parsed2),
    servername: hostname5
  };
}
function firstHeaderValue(value) {
  return Array.isArray(value) ? value[0] : value;
}
function resolveSafeLinkPreviewRedirect(currentUrl, location) {
  return parseSafeLinkPreviewUrl(new URL(location, currentUrl).toString());
}
async function requestOnce(url3, maxBytes, accept2, truncateAtByteLimit) {
  const target = await getSafeLinkPreviewConnectionTarget(url3);
  return await LINK_PREVIEW_REQUEST_DEADLINE.run(
    (signal) => new Promise((resolve14, reject3) => {
      let settled = false;
      let removeAbortListener = () => {
      };
      const settle = (complete) => {
        if (settled) return;
        settled = true;
        removeAbortListener();
        complete();
      };
      const succeed = (result) => {
        settle(() => resolve14(result));
      };
      const fail = (error6) => {
        settle(() => reject3(error6));
      };
      const requestOptions = {
        method: "GET",
        host: target.connectHost,
        path: `${url3.pathname}${url3.search}`,
        port: 443,
        servername: target.servername,
        headers: {
          accept: accept2,
          "accept-encoding": "identity",
          connection: "close",
          host: target.hostHeader,
          "user-agent": LINK_PREVIEW_USER_AGENT
        }
      };
      const req = (0, import_node_https.request)(requestOptions, (response) => {
        const statusCode = response.statusCode ?? 0;
        const result = (body) => ({
          statusCode,
          headers: response.headers,
          body
        });
        if (REDIRECT_STATUSES.has(statusCode)) {
          response.destroy();
          succeed(result(Buffer.alloc(0)));
          return;
        }
        const contentLength = Number.parseInt(
          firstHeaderValue(response.headers["content-length"]) ?? "",
          10
        );
        const declaredBodyIsTooLarge = Number.isFinite(contentLength) && contentLength > maxBytes;
        if (!truncateAtByteLimit && declaredBodyIsTooLarge) {
          response.destroy();
          fail(new Error("Link preview response exceeded its byte limit."));
          return;
        }
        const chunks = [];
        let totalBytes = 0;
        const stop = () => {
          response.destroy();
          req.destroy();
        };
        const succeedWithBody = () => {
          succeed(result(Buffer.concat(chunks)));
        };
        response.on("data", (chunk) => {
          const bytes = typeof chunk === "string" ? Buffer.from(chunk) : chunk;
          const remainingBytes = maxBytes - totalBytes;
          const chunkOverflowsLimit = bytes.byteLength > remainingBytes;
          if (chunkOverflowsLimit) {
            if (!truncateAtByteLimit) {
              stop();
              fail(new Error("Link preview response exceeded its byte limit."));
              return;
            }
            if (remainingBytes > 0) {
              chunks.push(bytes.subarray(0, remainingBytes));
            }
            stop();
            succeedWithBody();
            return;
          }
          chunks.push(bytes);
          totalBytes += bytes.byteLength;
          if (truncateAtByteLimit && totalBytes === maxBytes) {
            stop();
            succeedWithBody();
          }
        });
        response.on("end", succeedWithBody);
        response.on("error", fail);
      });
      const abort = () => {
        req.destroy(signal.reason);
      };
      signal.addEventListener("abort", abort, { once: true });
      removeAbortListener = () => signal.removeEventListener("abort", abort);
      req.on("error", fail);
      req.end();
    })
  );
}
async function fetchSafeLinkPreviewResource(rawUrl, {
  maxBytes,
  accept: accept2,
  truncateAtByteLimit = false
}) {
  let currentUrl = parseSafeLinkPreviewUrl(rawUrl);
  const redirectUrls = [];
  for (let redirectCount = 0; ; redirectCount += 1) {
    if (redirectCount > MAX_REDIRECTS) {
      throw new SandLinkPreviewError("Too many redirects while fetching link preview.");
    }
    const response = await requestOnce(currentUrl, maxBytes, accept2, truncateAtByteLimit);
    if (!REDIRECT_STATUSES.has(response.statusCode)) {
      return { ...response, finalUrl: currentUrl.toString(), redirectUrls };
    }
    const location = firstHeaderValue(response.headers.location);
    if (location == null) {
      return { ...response, finalUrl: currentUrl.toString(), redirectUrls };
    }
    currentUrl = resolveSafeLinkPreviewRedirect(currentUrl, location);
    redirectUrls.push(currentUrl.toString());
  }
}

// src/host/box/box-transfer.ts
init_errors2();
init_invariant();
init_system_errno();
var DEFAULT_BOX_TRANSFER_MAX_BYTES = 256 * 1024 * 1024;

// src/host/extensions/attachments/box-staging.ts
var SAND_BOX_STAGE_MAX_BYTES = 50 * 1024 * 1024;

// src/host/extensions/attachments/generate-image-resource-accessor.ts
init_dist6();
init_errors2();
init_paths();

// src/shared/node/cursor-backend/cursor-generate-image.ts
init_aiserver_connect();
init_aiserver_pb();
init_cursor_inference();
var SandGenerateImageError = class extends Error {
};
var SandGenerateImageModelRestrictedError = class extends Error {
  constructor(message) {
    super(message);
    this.name = "SandGenerateImageModelRestrictedError";
  }
};
function createCursorGenerateImageService(options) {
  const client = createSandCursorBackendClient(AiService, options);
  return async (_ctx, description, referenceImages) => {
    const response = await client.runGenerateImage(
      new RunGenerateImageRequest({
        description,
        referenceImages: (referenceImages ?? []).map(
          (image2) => new GenerateImageReferenceImage({
            data: image2.data,
            mimeType: image2.mimeType
          })
        ),
        modelId: options.modelId,
        maxMode: options.maxMode ?? false
      })
    );
    switch (response.result.case) {
      case "success":
        return {
          imageData: response.result.value.imageData,
          mimeType: response.result.value.mimeType
        };
      case "error":
        if (response.result.value.modelRestricted) {
          throw new SandGenerateImageModelRestrictedError(response.result.value.error);
        }
        throw new SandGenerateImageError(response.result.value.error);
      case void 0:
        throw new SandGenerateImageError("Image generation returned no result.");
      default: {
        const _exhaustive = response.result;
        return _exhaustive;
      }
    }
  };
}

// src/host/extensions/attachments/generate-image-service.ts
init_cursor_inference();

// src/host/extensions/attachments/video-playback-rendition.ts
var import_node_os12 = require("node:os");
var import_node_path29 = require("node:path");
init_dist3();
var VIDEO_TOOL_TIMEOUT_MS = 2 * 60 * 1e3;
var VIDEO_TOOL_MAX_OUTPUT_BYTES = 64 * 1024;
var FAILED_RESOLUTION_RETRY_MS = 30 * 1e3;
var renditionCacheDir = (0, import_node_path29.join)((0, import_node_os12.tmpdir)(), `sand-video-playback-${process.pid}`);
var transcodeQueue = new PromiseQueue({ max: 2 });

// src/host/extensions/attachments/attachments-service.ts
var LINK_CACHE_DIRNAME = "link-cache";
var LINK_CACHE_TTL_MS = 24 * 60 * 60 * 1e3;
var LINK_HTML_BYTE_LIMIT = 512 * 1024;
var LINK_IMAGE_BYTE_LIMIT = 2 * 1024 * 1024;
var LINK_TITLE_CHAR_LIMIT = 512;
var LINK_DESCRIPTION_CHAR_LIMIT = 2048;
var LINK_SITE_NAME_CHAR_LIMIT = 256;
var LINK_IMAGE_MIME_TYPES = /* @__PURE__ */ new Set([
  "image/png",
  "image/jpeg",
  "image/webp",
  "image/gif",
  "image/avif",
  "image/x-icon",
  "image/vnd.microsoft.icon"
]);
var LINK_IMAGE_ACCEPT = [...LINK_IMAGE_MIME_TYPES].join(",");
function sha2562(input) {
  return (0, import_node_crypto7.createHash)("sha256").update(input).digest("hex");
}
async function ensureDir(dir) {
  await import_node_fs12.promises.mkdir(dir, { recursive: true });
}
var ATTACHMENT_CHUNK_MAX_BYTES = 8 * 1024 * 1024;
var VIDEO_DIMENSIONS_HEAD_BYTES = 1024 * 1024;
var VIDEO_DIMENSIONS_TAIL_BYTES = 8 * 1024 * 1024;
var ATTACHMENT_TEXT_PREVIEW_BYTE_CAP = 64 * 1024;
function getLinkCachePath(agentDir, url3) {
  return (0, import_node_path30.join)(agentDir, LINK_CACHE_DIRNAME, `${sha2562(url3)}.json`);
}
async function readCachedLinkMetadata(agentDir, url3) {
  try {
    const raw = await import_node_fs12.promises.readFile(getLinkCachePath(agentDir, url3), "utf8");
    const parsed2 = JSON.parse(raw);
    if (parsed2.cacheVersion !== 3) return null;
    if (Date.now() - parsed2.fetchedAt > LINK_CACHE_TTL_MS) return null;
    return parsed2;
  } catch {
    return null;
  }
}
async function writeCachedLinkMetadata(agentDir, url3, metadata) {
  const entry = { ...metadata, cacheVersion: 3 };
  const cachePath = getLinkCachePath(agentDir, url3);
  await ensureDir((0, import_node_path30.dirname)(cachePath));
  await import_node_fs12.promises.writeFile(cachePath, JSON.stringify(entry, null, 2));
}
async function fetchText(url3, byteLimit) {
  const response = await fetchSafeLinkPreviewResource(url3, {
    maxBytes: byteLimit,
    accept: "text/html,application/xhtml+xml,application/xml;q=0.9",
    truncateAtByteLimit: true
  });
  if (response.statusCode < 200 || response.statusCode >= 300) {
    throw new SandLinkPreviewError(`HTTP ${response.statusCode} while fetching link preview.`);
  }
  return {
    body: response.body.toString("utf8"),
    finalUrl: parseSafeLinkPreviewUrl(response.finalUrl),
    redirectUrls: response.redirectUrls.map((url4) => parseSafeLinkPreviewUrl(url4)),
    contentType: response.headers["content-type"] ?? ""
  };
}
async function fetchImageAsDataUrl(url3) {
  let response;
  try {
    response = await fetchSafeLinkPreviewResource(url3, {
      maxBytes: LINK_IMAGE_BYTE_LIMIT,
      accept: LINK_IMAGE_ACCEPT
    });
  } catch {
    return null;
  }
  if (response.statusCode < 200 || response.statusCode >= 300) return null;
  const contentTypeHeader = response.headers["content-type"] ?? "";
  const mime2 = contentTypeHeader.split(";")[0]?.trim().toLowerCase() ?? "";
  if (!LINK_IMAGE_MIME_TYPES.has(mime2)) return null;
  if (response.body.byteLength === 0 || response.body.byteLength > LINK_IMAGE_BYTE_LIMIT) {
    return null;
  }
  const base644 = response.body.toString("base64");
  return `data:${mime2};base64,${base644}`;
}
function decodeHtmlEntities(text) {
  return text.replace(/&(amp|#38);/gi, "&").replace(/&(lt|#60);/gi, "<").replace(/&(gt|#62);/gi, ">").replace(/&(quot|#34);/gi, '"').replace(/&(apos|#39);/gi, "'").replace(/&nbsp;/gi, " ").replace(/&#(\d+);/g, (_2, code) => String.fromCodePoint(Number.parseInt(code, 10))).replace(
    /&#x([0-9a-f]+);/gi,
    (_2, code) => String.fromCodePoint(Number.parseInt(code, 16))
  );
}
function cleanLinkMetadataText(text, charLimit) {
  return text.replace(/[\u0000-\u001f\u007f-\u009f]/g, " ").replace(/\s+/g, " ").trim().slice(0, charLimit);
}
function matchAttr(tag, attr) {
  const re3 = new RegExp(`${attr}\\s*=\\s*("([^"]*)"|'([^']*)'|([^\\s>]+))`, "i");
  const match2 = re3.exec(tag);
  if (match2 == null) return void 0;
  return match2[2] ?? match2[3] ?? match2[4];
}
function findMeta(html, attr, value) {
  const tagRe = /<meta\b[^>]*>/gi;
  let tag;
  while ((tag = tagRe.exec(html)) != null) {
    const text = tag[0];
    const candidateAttr = matchAttr(text, attr);
    if (candidateAttr == null) continue;
    if (candidateAttr.toLowerCase() !== value.toLowerCase()) continue;
    const content = matchAttr(text, "content");
    if (content == null) continue;
    return decodeHtmlEntities(content).trim();
  }
  return void 0;
}
function findFirstLinkHref(html, relValues) {
  const tagRe = /<link\b[^>]*>/gi;
  let tag;
  while ((tag = tagRe.exec(html)) != null) {
    const text = tag[0];
    const rel = matchAttr(text, "rel");
    if (rel == null) continue;
    const tokens = rel.toLowerCase().split(/\s+/);
    if (!relValues.some((value) => tokens.includes(value))) continue;
    const href = matchAttr(text, "href");
    if (href == null) continue;
    return decodeHtmlEntities(href).trim();
  }
  return void 0;
}
function findTitle(html) {
  const match2 = /<title>([^<]*)<\/title>/i.exec(html);
  if (match2 == null) return void 0;
  return decodeHtmlEntities(match2[1] ?? "").trim();
}
function toAbsoluteUrl(href, base) {
  try {
    return parseSafeLinkPreviewUrl(new URL(href, base).toString()).toString();
  } catch {
    return null;
  }
}
function scrapeOpenGraph(html, finalUrl) {
  const title = findMeta(html, "property", "og:title") ?? findMeta(html, "name", "twitter:title") ?? findTitle(html) ?? "";
  const description = findMeta(html, "property", "og:description") ?? findMeta(html, "name", "description") ?? findMeta(html, "name", "twitter:description") ?? "";
  const siteName = findMeta(html, "property", "og:site_name") ?? findMeta(html, "name", "application-name") ?? "";
  const canonicalUrl = findFirstLinkHref(html, ["canonical"]) ?? findMeta(html, "property", "og:url") ?? finalUrl;
  const ogImage = findMeta(html, "property", "og:image") ?? findMeta(html, "property", "og:image:url") ?? findMeta(html, "name", "twitter:image") ?? findMeta(html, "name", "twitter:image:src") ?? null;
  const favicon = findFirstLinkHref(html, [
    "icon",
    "shortcut",
    "apple-touch-icon",
    "apple-touch-icon-precomposed",
    "mask-icon"
  ]) ?? null;
  return {
    title: cleanLinkMetadataText(title, LINK_TITLE_CHAR_LIMIT),
    description: cleanLinkMetadataText(description, LINK_DESCRIPTION_CHAR_LIMIT),
    siteName: cleanLinkMetadataText(siteName, LINK_SITE_NAME_CHAR_LIMIT),
    canonicalUrl: toAbsoluteUrl(canonicalUrl, finalUrl) ?? finalUrl,
    imageUrl: ogImage == null ? null : toAbsoluteUrl(ogImage, finalUrl),
    faviconUrl: favicon == null ? null : toAbsoluteUrl(favicon, finalUrl)
  };
}
function googleFaviconUrl(hostname5) {
  return `https://www.google.com/s2/favicons?domain=${encodeURIComponent(hostname5)}&sz=64`;
}
function normalizeUrl(raw) {
  try {
    return parseSafeLinkPreviewUrl(raw.trim());
  } catch {
    return null;
  }
}
var AUTHENTICATION_HOSTNAMES = /* @__PURE__ */ new Set(["accounts.google.com"]);
var AUTHENTICATION_HOST_LABELS = /* @__PURE__ */ new Set([
  "auth",
  "authenticate",
  "authentication",
  "authenticator",
  "idp",
  "identity",
  "login",
  "oauth",
  "signin",
  "sso"
]);
var AUTHENTICATION_PATH_SEGMENTS = /* @__PURE__ */ new Set([
  "auth",
  "authenticate",
  "authorize",
  "login",
  "saml",
  "sign-in",
  "sign_in",
  "signin",
  "sso"
]);
var NESTED_AUTHENTICATION_PATHS = /* @__PURE__ */ new Set([
  "sign-in/identifier",
  "sign_in/identifier",
  "signin/identifier"
]);
function hasAuthenticationPathSegment(url3) {
  try {
    const segments = url3.pathname.split("/").filter((segment) => segment.length > 0).map((segment) => decodeURIComponent(segment).toLowerCase());
    const finalSegment = segments.at(-1);
    if (finalSegment != null && AUTHENTICATION_PATH_SEGMENTS.has(finalSegment)) return true;
    return segments.some(
      (segment, index) => NESTED_AUTHENTICATION_PATHS.has(`${segment}/${segments[index + 1] ?? ""}`)
    );
  } catch {
    return false;
  }
}
function isAuthenticationDestination(url3) {
  const hostname5 = url3.hostname.toLowerCase();
  if (AUTHENTICATION_HOSTNAMES.has(hostname5) || hostname5.split(".").some((label) => AUTHENTICATION_HOST_LABELS.has(label))) {
    return true;
  }
  return hasAuthenticationPathSegment(url3);
}
async function fetchLinkMetadata(agentDir, rawUrl) {
  const url3 = normalizeUrl(rawUrl);
  if (url3 == null) return null;
  const cached3 = await readCachedLinkMetadata(agentDir, url3.toString());
  if (cached3 != null) return cached3;
  let fetched;
  try {
    fetched = await fetchText(url3.toString(), LINK_HTML_BYTE_LIMIT);
  } catch {
    return null;
  }
  if (fetched.redirectUrls.some(isAuthenticationDestination)) return null;
  const lowerType = fetched.contentType.toLowerCase();
  if (fetched.contentType.length > 0 && !lowerType.includes("html") && !lowerType.includes("xml")) {
    return null;
  }
  const scraped = scrapeOpenGraph(fetched.body, fetched.finalUrl.toString());
  const hostname5 = fetched.finalUrl.hostname;
  const [imageDataUrl, faviconDataUrl] = await Promise.all([
    scraped.imageUrl == null ? null : fetchImageAsDataUrl(scraped.imageUrl),
    (async () => {
      const direct = scraped.faviconUrl == null ? null : await fetchImageAsDataUrl(scraped.faviconUrl);
      if (direct != null) return direct;
      return await fetchImageAsDataUrl(googleFaviconUrl(hostname5));
    })()
  ]);
  const metadata = {
    url: url3.toString(),
    canonicalUrl: scraped.canonicalUrl,
    title: scraped.title,
    description: scraped.description,
    siteName: scraped.siteName,
    hostname: hostname5,
    imageDataUrl,
    faviconDataUrl,
    fetchedAt: Date.now()
  };
  try {
    await writeCachedLinkMetadata(agentDir, url3.toString(), metadata);
  } catch {
  }
  return metadata;
}

// src/host/extensions/attachments/link-preview-image-bounds.ts
var LINK_PREVIEW_MAX_DECODE_PIXELS = 24e6;
var DIB_HEADER_SIZES = /* @__PURE__ */ new Set([40, 52, 56, 108, 124]);
function readIcoBitmapSize(bytes, offset) {
  if (offset + 12 > bytes.length) return null;
  if (!DIB_HEADER_SIZES.has(bytes.readUInt32LE(offset))) return null;
  const width = bytes.readInt32LE(offset + 4);
  const heightIncludingAndMask = Math.abs(bytes.readInt32LE(offset + 8));
  const height = Math.ceil(heightIncludingAndMask / 2);
  if (width <= 0 || height <= 0) return null;
  return { width, height };
}
function readIcoSize(bytes) {
  if (bytes.length < 6 || bytes.readUInt16LE(0) !== 0) return null;
  const kind = bytes.readUInt16LE(2);
  if (kind !== 1 && kind !== 2) return null;
  const entries = bytes.readUInt16LE(4);
  if (entries === 0 || bytes.length < 6 + entries * 16) return null;
  let largest = null;
  let largestPixels = 0;
  for (let index = 0; index < entries; index += 1) {
    const entry = 6 + index * 16;
    const side = (declared) => declared === 0 ? 256 : declared;
    const payload = bytes.readUInt32LE(entry + 12);
    const candidates = [
      { width: side(bytes[entry]), height: side(bytes[entry + 1]) },
      payload < bytes.length ? readPngDimensions(bytes.subarray(payload)) : null,
      readIcoBitmapSize(bytes, payload)
    ];
    for (const candidate of candidates) {
      if (candidate == null) continue;
      const pixels = candidate.width * candidate.height;
      if (pixels <= largestPixels) continue;
      largestPixels = pixels;
      largest = candidate;
    }
  }
  return largest;
}
var PREVIEW_IMAGE_SIZE_READERS_BY_CONTENT = [
  readPngDimensions,
  readJpegDimensions,
  readGifDimensions,
  readIcoSize,
  readWebpOrHeicDimensions
];
function decodeBase64DataUrl(dataUrl) {
  if (!dataUrl.startsWith("data:")) return null;
  const separator = dataUrl.indexOf(",");
  if (separator < 0) return null;
  if (!dataUrl.slice(0, separator).endsWith(";base64")) return null;
  return Buffer.from(dataUrl.slice(separator + 1), "base64");
}
function readEncodedImageSize(dataUrl) {
  const bytes = decodeBase64DataUrl(dataUrl);
  if (bytes == null) return null;
  for (const read of PREVIEW_IMAGE_SIZE_READERS_BY_CONTENT) {
    const size = read(bytes);
    if (size != null && size.width > 0 && size.height > 0) return size;
  }
  return null;
}
function boundPreviewImageDataUrl(dataUrl, bounds, resize) {
  if (dataUrl == null) return null;
  const size = readEncodedImageSize(dataUrl);
  if (size == null) return null;
  if (size.width * size.height > LINK_PREVIEW_MAX_DECODE_PIXELS) return null;
  if (Math.max(size.width, size.height) <= bounds.maxDimension) return dataUrl;
  const target = size.width >= size.height ? { width: bounds.maxDimension } : { height: bounds.maxDimension };
  return resize(dataUrl, target, bounds.encoding) ?? dataUrl;
}

// src/host/local-exec/local-tool-approvals.ts
var import_promises13 = require("node:fs/promises");
var import_node_path32 = require("node:path");

// src/shared/local-tool-permission.ts
var SAND_LOCAL_TOOL_PERMISSIONS = ["always", "ask", "never"];
var SAND_DEFAULT_LOCAL_TOOL_PERMISSION = "ask";
function isSandLocalToolPermission(value) {
  return typeof value === "string" && SAND_LOCAL_TOOL_PERMISSIONS.includes(value);
}
function normalizeSandLocalToolPermission(value) {
  return isSandLocalToolPermission(value) ? value : SAND_DEFAULT_LOCAL_TOOL_PERMISSION;
}
var SAND_LOCAL_TOOL_ACTIONS = [
  "run-command",
  "send-input",
  "read-file",
  "list-directory",
  "write-file"
];
function isSandLocalToolAction(value) {
  return typeof value === "string" && SAND_LOCAL_TOOL_ACTIONS.includes(value);
}
var SAND_LOCAL_TOOL_PERMISSION_RANK = {
  never: 0,
  ask: 1,
  always: 2
};
function resolveSandLocalToolPermission(choice, adminCeiling) {
  if (adminCeiling === void 0) return choice;
  return SAND_LOCAL_TOOL_PERMISSION_RANK[choice] <= SAND_LOCAL_TOOL_PERMISSION_RANK[adminCeiling] ? choice : adminCeiling;
}

// src/shared/node/atomic-write.ts
var import_node_crypto8 = require("node:crypto");
var import_promises12 = require("node:fs/promises");
var import_node_path31 = require("node:path");
async function writeFileAtomic(targetPath, data, options = {}) {
  const dir = (0, import_node_path31.dirname)(targetPath);
  await (0, import_promises12.mkdir)(dir, { recursive: true });
  const tempPath = (0, import_node_path31.join)(dir, `.${(0, import_node_path31.basename)(targetPath)}.${(0, import_node_crypto8.randomBytes)(8).toString("hex")}.part`);
  const handle = await (0, import_promises12.open)(tempPath, "wx", options.mode);
  try {
    await handle.writeFile(data);
    await handle.sync();
  } catch (error6) {
    await handle.close();
    await (0, import_promises12.unlink)(tempPath).catch(() => {
    });
    throw error6;
  }
  await handle.close();
  try {
    await (0, import_promises12.rename)(tempPath, targetPath);
  } catch (error6) {
    await (0, import_promises12.unlink)(tempPath).catch(() => {
    });
    throw error6;
  }
}

// src/host/local-exec/local-tool-approvals.ts
init_host_paths();
var LOCAL_TOOL_APPROVALS_FILENAME = "local-tool-approvals.json";
var writeQueues = /* @__PURE__ */ new Map();
async function serializeWrite(path19, mutate) {
  const prior = writeQueues.get(path19) ?? Promise.resolve();
  const next = prior.then(mutate, mutate);
  const settled = next.then(
    () => void 0,
    () => void 0
  );
  writeQueues.set(path19, settled);
  void settled.then(() => {
    if (writeQueues.get(path19) === settled) writeQueues.delete(path19);
  });
  return await next;
}
function getLocalToolApprovalsPath() {
  return (0, import_node_path32.join)(getSandRootDir(), LOCAL_TOOL_APPROVALS_FILENAME);
}
function parseApproval(value) {
  if (typeof value !== "object" || value === null) return void 0;
  const record3 = value;
  const id = record3.id;
  const action = record3.action;
  const target = record3.target;
  if (typeof id !== "string" || id.length === 0 || !isSandLocalToolAction(action) || typeof target !== "string") {
    return void 0;
  }
  return {
    id,
    action,
    target,
    ...typeof record3.resourcePath === "string" ? { resourcePath: record3.resourcePath } : {}
  };
}
async function readLocalToolApprovals(path19 = getLocalToolApprovalsPath()) {
  try {
    const parsed2 = JSON.parse(await (0, import_promises13.readFile)(path19, "utf-8"));
    const entries = parsed2?.approvals;
    if (!Array.isArray(entries)) return /* @__PURE__ */ new Map();
    const approvals = /* @__PURE__ */ new Map();
    for (const entry of entries) {
      const approval = parseApproval(entry);
      if (approval !== void 0) approvals.set(approval.id, approval);
    }
    return approvals;
  } catch {
    return /* @__PURE__ */ new Map();
  }
}
async function persist(path19, approvals) {
  if (approvals.size === 0) {
    await (0, import_promises13.rm)(path19, { force: true });
    return;
  }
  const contents = { approvals: [...approvals.values()] };
  await writeFileAtomic(path19, new Uint8Array(Buffer.from(JSON.stringify(contents))));
}
async function recordLocalToolApproval(approval, path19 = getLocalToolApprovalsPath()) {
  await serializeWrite(path19, async () => {
    const approvals = new Map(await readLocalToolApprovals(path19));
    approvals.set(approval.id, approval);
    await persist(path19, approvals);
  });
}
async function clearLocalToolApprovals(path19 = getLocalToolApprovalsPath()) {
  await serializeWrite(path19, async () => {
    await (0, import_promises13.rm)(path19, { force: true });
  });
}

// src/host/process-crash-guard.ts
function toError(value) {
  return value instanceof Error ? value : new Error(String(value));
}
function handleProcessCrash(options, kind, value) {
  const error6 = toError(value);
  console.error(`[${options.scope}] ${kind} (kept alive):`, error6);
  try {
    options.onError?.(error6, kind);
  } catch {
  }
}
function installProcessCrashGuards(options) {
  let reporter4 = options.onError;
  const report = (kind, value) => handleProcessCrash({ scope: options.scope, onError: reporter4 }, kind, value);
  process.on("uncaughtException", (value) => report("uncaughtException", value));
  process.on("unhandledRejection", (value) => report("unhandledRejection", value));
  return {
    setReporter: (onError) => {
      reporter4 = onError;
    }
  };
}

// src/shared/desktop.ts
var SAND_THEME_PREFERENCES = ["system", "light", "dark"];
var DEFAULT_SAND_THEME_PREFERENCE = "system";
function isSandThemePreference(value) {
  return typeof value === "string" && SAND_THEME_PREFERENCES.includes(value);
}
function isSandDeepLinkPluginId(value) {
  return typeof value === "string" && /^[0-9]{1,19}$/.test(value);
}
var SAND_PLUGIN_DEEP_LINK_PATH = "/v1/plugin/add";
function buildSandPluginDeepLink(pluginId) {
  return `sand://app${SAND_PLUGIN_DEEP_LINK_PATH}?id=${encodeURIComponent(pluginId)}`;
}

// src/shared/deep-link.ts
var SAND_DEEP_LINK_SCHEME = "sand";
var SAND_DEEP_LINK_AUTHORITY = "app";
var SAND_HTTPS_DEEP_LINK_ORIGIN = "https://cursor.com";
var SAND_HTTPS_DEEP_LINK_PATH_PREFIX = "/sand/link";
var SAND_DEEP_LINK_MAX_LENGTH = 2048;
var CUSTOM_INFO_ROUTE_PATH = "/v1/info";
var CUSTOM_PLUGIN_ADD_ROUTE_PATH = SAND_PLUGIN_DEEP_LINK_PATH;
var CUSTOM_OPEN_ROUTE_PATH = "/v1/open";
var HTTPS_INFO_ROUTE_PATH = `${SAND_HTTPS_DEEP_LINK_PATH_PREFIX}${CUSTOM_INFO_ROUTE_PATH}`;
var HTTPS_PLUGIN_ADD_ROUTE_PATH = `${SAND_HTTPS_DEEP_LINK_PATH_PREFIX}${CUSTOM_PLUGIN_ADD_ROUTE_PATH}`;
var HTTPS_OPEN_ROUTE_PATH = `${SAND_HTTPS_DEEP_LINK_PATH_PREFIX}${CUSTOM_OPEN_ROUTE_PATH}`;
function isPrintableAscii(value) {
  for (let i = 0; i < value.length; i++) {
    const code = value.charCodeAt(i);
    if (code < 33 || code > 126) return false;
  }
  return true;
}
function hasValidPercentEncoding(value) {
  return !/%(?![0-9A-Fa-f]{2})/.test(value);
}
function hasCanonicalPathSection(raw) {
  const queryStart = raw.indexOf("?");
  const beforeQuery = queryStart === -1 ? raw : raw.slice(0, queryStart);
  if (beforeQuery.includes("%")) return false;
  if (/\/\.{1,2}(?:\/|$)/.test(beforeQuery)) return false;
  return true;
}
function readAllowlistedQuery(url3, allowlist) {
  const seen = {};
  for (const [key, value] of url3.searchParams) {
    const allowedValues = allowlist[key];
    if (allowedValues == null) return null;
    if (key in seen) return null;
    if (!allowedValues.includes(value)) return null;
    seen[key] = value;
  }
  for (const key of Object.keys(allowlist)) {
    if (!(key in seen)) return null;
  }
  return seen;
}
function parsePluginAddLink(url3, source) {
  const entries = [...url3.searchParams];
  if (entries.length !== 1) return null;
  const [key, value] = entries[0];
  if (key !== "id") return null;
  if (!isSandDeepLinkPluginId(value)) return null;
  const link = {
    version: 1,
    route: "plugin-add",
    pluginId: value,
    source
  };
  return { link, canonicalUrl: canonicalSandDeepLinkUrl(link) };
}
var SAND_OPEN_DEEP_LINK_URL = `${SAND_DEEP_LINK_SCHEME}://${SAND_DEEP_LINK_AUTHORITY}${CUSTOM_OPEN_ROUTE_PATH}`;
function parseOpenLink(url3, source) {
  if (readAllowlistedQuery(url3, {}) == null) return null;
  const link = { version: 1, route: "open", source };
  return { link, canonicalUrl: canonicalSandDeepLinkUrl(link) };
}
function canonicalSandDeepLinkUrl(link) {
  switch (link.route) {
    case "info":
      return `${SAND_DEEP_LINK_SCHEME}://${SAND_DEEP_LINK_AUTHORITY}/v1/info?topic=${link.topic}`;
    case "plugin-add":
      return buildSandPluginDeepLink(link.pluginId);
    case "open":
      return SAND_OPEN_DEEP_LINK_URL;
    default: {
      const _exhaustive = link;
      return _exhaustive;
    }
  }
}
function parseSandDeepLink(raw) {
  if (typeof raw !== "string") return null;
  if (raw.length === 0 || raw.length > SAND_DEEP_LINK_MAX_LENGTH) return null;
  if (!isPrintableAscii(raw)) return null;
  if (raw.includes("#")) return null;
  if (raw.includes("\\")) return null;
  if (!hasValidPercentEncoding(raw)) return null;
  if (!hasCanonicalPathSection(raw)) return null;
  const lower = raw.toLowerCase();
  let source;
  if (lower.startsWith(`${SAND_DEEP_LINK_SCHEME}:`)) {
    source = "protocol";
  } else if (lower.startsWith("https:")) {
    source = "https";
  } else {
    return null;
  }
  let url3;
  try {
    url3 = new URL(raw);
  } catch {
    return null;
  }
  if (url3.username !== "" || url3.password !== "") return null;
  if (url3.port !== "") return null;
  if (source === "protocol") {
    if (url3.protocol !== `${SAND_DEEP_LINK_SCHEME}:`) return null;
    if (url3.host !== SAND_DEEP_LINK_AUTHORITY) return null;
    if (url3.pathname === CUSTOM_PLUGIN_ADD_ROUTE_PATH) {
      return parsePluginAddLink(url3, source);
    }
    if (url3.pathname === CUSTOM_OPEN_ROUTE_PATH) {
      return parseOpenLink(url3, source);
    }
    if (url3.pathname !== CUSTOM_INFO_ROUTE_PATH) return null;
  } else {
    if (url3.protocol !== "https:") return null;
    const expectedHost = new URL(SAND_HTTPS_DEEP_LINK_ORIGIN).host;
    if (url3.host !== expectedHost) return null;
    if (url3.pathname === HTTPS_PLUGIN_ADD_ROUTE_PATH) {
      return parsePluginAddLink(url3, source);
    }
    if (url3.pathname === HTTPS_OPEN_ROUTE_PATH) {
      return parseOpenLink(url3, source);
    }
    if (url3.pathname !== HTTPS_INFO_ROUTE_PATH) return null;
  }
  const query = readAllowlistedQuery(url3, { topic: ["deep-links"] });
  if (query == null) return null;
  const link = {
    version: 1,
    route: "info",
    topic: "deep-links",
    source
  };
  return { link, canonicalUrl: canonicalSandDeepLinkUrl(link) };
}

// src/electron-main/main.cts
init_invariant();

