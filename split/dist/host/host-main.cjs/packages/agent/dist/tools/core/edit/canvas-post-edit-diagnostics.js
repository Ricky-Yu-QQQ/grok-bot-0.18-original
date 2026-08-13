// ../packages/agent/dist/tools/core/edit/canvas-post-edit-diagnostics.js
init_canvas_diagnostics_exec_pb();
init_diagnostics_exec_pb();
var TIMEOUT = /* @__PURE__ */ Symbol("canvasPostEditDiagnosticsTimeout");
async function runCanvasPostEditDiagnostics(ctx, executor, filePath, timeoutMs, toolCallId) {
  let timeoutId;
  const timeoutPromise = new Promise((resolve30) => {
    timeoutId = setTimeout(() => resolve30(TIMEOUT), timeoutMs);
  });
  try {
    const raced = await Promise.race([
      executor.execute(ctx, new CanvasDiagnosticsArgs({ path: filePath, toolCallId })),
      timeoutPromise
    ]);
    if (raced === TIMEOUT || raced.result.case !== "success") {
      return void 0;
    }
    const { path: path29, diagnostics } = raced.result.value;
    const filtered = diagnostics.filter((d) => d.severity === DiagnosticSeverity.ERROR || d.severity === DiagnosticSeverity.WARNING);
    if (filtered.length === 0) {
      return "Canvas TypeScript check: no errors.";
    }
    return formatCanvasDiagnostics(path29, filtered);
  } catch {
    return void 0;
  } finally {
    if (timeoutId !== void 0)
      clearTimeout(timeoutId);
  }
}
function formatCanvasDiagnostics(path29, diagnostics) {
  const lines2 = [
    `Canvas TypeScript check: ${diagnostics.length} issue${diagnostics.length > 1 ? "s" : ""} in ${path29}:`
  ];
  for (const d of diagnostics) {
    const severity = d.severity === DiagnosticSeverity.WARNING ? "WARNING" : "ERROR";
    const line = d.range?.start?.line ?? 0;
    const column = d.range?.start?.column ?? 0;
    const source = d.source ? ` (${d.source})` : "";
    lines2.push(`  [${severity}] L${line}:${column} - ${d.message}${source}`);
  }
  return lines2.join("\n");
}

