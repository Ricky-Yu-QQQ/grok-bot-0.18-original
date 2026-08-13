// ../packages/local-exec/dist/computer-use/display.js
function parseDisplayNum(display) {
  const colonIndex = display.lastIndexOf(":");
  if (colonIndex === -1) {
    throw new Error(`Invalid X11 display string: ${display} (missing ':')`);
  }
  const afterColon = display.slice(colonIndex + 1);
  const numStr = afterColon.split(".")[0];
  const num = parseInt(numStr, 10);
  if (!Number.isFinite(num) || num < 0) {
    throw new Error(`Invalid X11 display number in: ${display} (parsed: ${numStr})`);
  }
  return num;
}
function parseXrandrOutput(output) {
  let width;
  let height;
  let refreshRate;
  for (const line of output.split("\n")) {
    if (line.includes("*")) {
      const resMatch = line.trim().match(/^(\d+)x(\d+)/);
      if (resMatch) {
        width = parseInt(resMatch[1], 10);
        height = parseInt(resMatch[2], 10);
      }
      const rateMatch = line.match(/(\d+(?:\.\d+)?)\*(?:\+)?/);
      if (rateMatch) {
        const rate = parseFloat(rateMatch[1]);
        if (rate > 0 && rate <= 500) {
          refreshRate = Math.round(rate);
        }
      }
      if (width && height) {
        break;
      }
    }
  }
  if (!width || !height) {
    const currentMatch = output.match(/current\s+(\d+)\s*x\s*(\d+)/i);
    if (currentMatch) {
      width = parseInt(currentMatch[1], 10);
      height = parseInt(currentMatch[2], 10);
    }
  }
  if (!width || !height) {
    throw new Error(`Could not detect display resolution from xrandr output.
Expected a line with '*' indicating active mode, or 'current WxH'.
xrandr output:
${output}`);
  }
  if (!refreshRate) {
    refreshRate = 60;
  }
  return { width, height, refreshRate };
}
function buildResolutionConfig(displayWidth, displayHeight) {
  const aspectRatio = displayWidth / displayHeight;
  const apiHeight = Math.round(API_WIDTH / aspectRatio);
  return {
    display: { width: displayWidth, height: displayHeight },
    api: { width: API_WIDTH, height: apiHeight }
  };
}
async function detectDisplay(display) {
  const { stdout } = await execFileAsync3("xrandr", ["--display", display], {
    timeout: 5e3
  });
  const info2 = parseXrandrOutput(stdout);
  const resolution = buildResolutionConfig(info2.width, info2.height);
  return {
    display: info2,
    resolution,
    resolutionString: `${info2.width}x${info2.height}`
  };
}
var import_node_child_process6, import_node_util7, execFileAsync3, API_WIDTH;
var init_display = __esm({
  "../packages/local-exec/dist/computer-use/display.js"() {
    "use strict";
    import_node_child_process6 = require("node:child_process");
    import_node_util7 = require("node:util");
    execFileAsync3 = (0, import_node_util7.promisify)(import_node_child_process6.execFile);
    API_WIDTH = 1280;
  }
});

