// ../packages/agent-exec/dist/agent-tools-file.js
function materializeMcpTextOutput(_a21) {
  return __awaiter40(this, arguments, void 0, function* ({ contentItems, thresholdBytes, write }) {
    const inlineTextItems = contentItems.filter((item) => item.content.case === "text" && item.content.value.outputLocation === void 0);
    const aggregateText = inlineTextItems.map((item) => item.content.case === "text" ? item.content.value.text : "").join("\n\n");
    if (thresholdBytes <= 0 || Buffer.byteLength(aggregateText, "utf8") <= thresholdBytes) {
      return contentItems;
    }
    const outputLocation = yield write(aggregateText);
    if (outputLocation === void 0) {
      return void 0;
    }
    const materializedItems = [];
    let emittedOutputLocation = false;
    for (const item of contentItems) {
      const isInlineText = item.content.case === "text" && item.content.value.outputLocation === void 0;
      if (!isInlineText) {
        materializedItems.push(item);
        continue;
      }
      if (!emittedOutputLocation) {
        materializedItems.push(new McpToolResultContentItem({
          content: {
            case: "text",
            value: new McpTextContent({ text: "", outputLocation })
          }
        }));
        emittedOutputLocation = true;
      }
    }
    return materializedItems;
  });
}
function writeToAgentToolsFile(ctx_1, writeExecutor_1, _a21) {
  return __awaiter40(this, arguments, void 0, function* (ctx, writeExecutor, { content, projectDir, osPlatform, toolCallId, maxSize }) {
    const contentToWrite = content.slice(0, maxSize !== null && maxSize !== void 0 ? maxSize : MAX_OUTPUT_FILE_SIZE);
    const joinFn = osPlatform === "win32" ? import_node_path29.default.win32.join : import_node_path29.default.posix.join;
    const filePath = joinFn(projectDir, AGENT_TOOLS_DIR, `${(0, import_node_crypto10.randomUUID)()}.txt`);
    const lineCount = contentToWrite.split("\n").length;
    const sizeBytes = Buffer.byteLength(contentToWrite, "utf8");
    const result = yield writeExecutor.execute(ctx, new WriteArgs({
      path: filePath,
      fileText: contentToWrite,
      toolCallId
    }));
    switch (result.result.case) {
      case "success":
        return new OutputLocation({
          filePath: result.result.value.path,
          sizeBytes: BigInt(sizeBytes),
          lineCount: BigInt(lineCount)
        });
      case "permissionDenied":
      case "noSpace":
      case "error":
      case "rejected":
      case void 0:
        return void 0;
      default: {
        const _exhaustive = result.result;
        throw new Error(`Unhandled write result case: ${_exhaustive}`);
      }
    }
  });
}
function formatOutputLocationSize(sizeBytes) {
  const total = Number(sizeBytes);
  return total >= 1024 ? `${(total / 1024).toFixed(1)} KB` : `${total} bytes`;
}
function describeOutputLocation(loc, opts) {
  var _a21;
  const lead = (_a21 = opts === null || opts === void 0 ? void 0 : opts.leadText) !== null && _a21 !== void 0 ? _a21 : "Content";
  return `${lead} written to file: ${loc.filePath}
Size: ${formatOutputLocationSize(loc.sizeBytes)}, ${loc.lineCount} lines`;
}
var import_node_crypto10, import_node_path29, __awaiter40, AGENT_TOOLS_DIR, MAX_OUTPUT_FILE_SIZE, MCP_TEXT_FILE_THRESHOLD_BYTES, AGENT_TOOLS_FILE_WRITE_THRESHOLD_BYTES;
var init_agent_tools_file = __esm({
  "../packages/agent-exec/dist/agent-tools-file.js"() {
    "use strict";
    import_node_crypto10 = require("node:crypto");
    import_node_path29 = __toESM(require("node:path"), 1);
    init_mcp_exec_pb();
    init_utils_pb2();
    init_write_exec_pb();
    __awaiter40 = function(thisArg, _arguments, P2, generator) {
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
    AGENT_TOOLS_DIR = "agent-tools";
    MAX_OUTPUT_FILE_SIZE = 1024 * 1024 * 50;
    MCP_TEXT_FILE_THRESHOLD_BYTES = 4e4;
    AGENT_TOOLS_FILE_WRITE_THRESHOLD_BYTES = 2e4;
  }
});

