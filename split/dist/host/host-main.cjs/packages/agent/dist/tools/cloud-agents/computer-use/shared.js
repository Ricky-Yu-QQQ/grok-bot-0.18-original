// ../packages/agent/dist/tools/cloud-agents/computer-use/shared.js
init_dist9();
init_agent_pb();
init_computer_use_tool_pb();
var DEFAULT_SCREENSHOT_MIME_TYPE = "image/webp";
var COMPUTER_USE_UNSUPPORTED_ON_VM_MESSAGE = "Computer use is not supported on this Cloud Agent VM because the computer-use executor is not enabled. Do NOT retry this tool call. If the user was directly requesting computer use, end your response immediately with an informative error description. Otherwise, continue testing via automated testing rather than manual testing.";
function createComputerUseUnsupportedOnVmError() {
  return new CustomToolCallError(ToolErrorClassification.UNEXPECTED_ENVIRONMENT, {
    clientVisibleErrorMessage: COMPUTER_USE_UNSUPPORTED_ON_VM_MESSAGE,
    modelVisibleErrorMessage: COMPUTER_USE_UNSUPPORTED_ON_VM_MESSAGE,
    error: COMPUTER_USE_UNSUPPORTED_ON_VM_MESSAGE
  });
}
function createToolCallProto(computerUseTool) {
  return new ToolCall({
    tool: {
      case: "computerUseToolCall",
      value: computerUseTool
    }
  });
}
function serializeComputerUseError(error4) {
  const errorMessage3 = error4 instanceof Error ? error4.message : String(error4);
  return createToolCallProto(new ComputerUseToolCall({
    result: new ComputerUseResult({
      result: {
        case: "error",
        value: new ComputerUseError({
          error: errorMessage3,
          actionCount: 0,
          durationMs: 0
        })
      }
    })
  }));
}
async function renderComputerUseResult(_ctx, output, includeCursorPosition = false, _props) {
  const content = [];
  const { result } = output;
  if (result.case === "success") {
    const { log: log4, screenshot, screenshotPath, cursorPosition } = result.value;
    if (log4) {
      content.push({ type: "text", text: log4 });
    }
    if (includeCursorPosition && cursorPosition) {
      content.push({
        type: "text",
        text: `Cursor position: (${cursorPosition.x}, ${cursorPosition.y})`
      });
    }
    if (screenshotPath) {
      content.push({
        type: "text",
        text: `Screenshot saved to ${screenshotPath}`
      });
    }
    if (screenshot) {
      content.push({
        type: "image",
        data: screenshot,
        mimeType: DEFAULT_SCREENSHOT_MIME_TYPE
      });
    }
    return { content, isError: false };
  } else if (result.case === "error") {
    const { error: error4, log: log4 } = result.value;
    if (log4) {
      content.push({ type: "text", text: log4 });
    }
    content.push({ type: "text", text: `Error: ${error4}` });
    return { content, isError: true };
  }
  return createStringResult("Unknown error", true);
}

