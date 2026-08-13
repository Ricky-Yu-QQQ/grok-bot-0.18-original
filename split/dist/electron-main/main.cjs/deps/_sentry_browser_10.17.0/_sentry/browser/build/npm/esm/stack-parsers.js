// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+browser@10.17.0/node_modules/@sentry/browser/build/npm/esm/stack-parsers.js
function createFrame(filename, func, lineno, colno) {
  const frame = {
    filename,
    function: func === "<anonymous>" ? UNKNOWN_FUNCTION : func,
    in_app: true
    // All browser frames are considered in_app
  };
  if (lineno !== void 0) {
    frame.lineno = lineno;
  }
  if (colno !== void 0) {
    frame.colno = colno;
  }
  return frame;
}
var CHROME_PRIORITY, GECKO_PRIORITY, chromeRegexNoFnName, chromeRegex, chromeEvalRegex, chromeDataUriRegex, chromeStackParserFn, chromeStackLineParser, geckoREgex, geckoEvalRegex, gecko, geckoStackLineParser, defaultStackLineParsers, defaultStackParser2, extractSafariExtensionDetails;
var init_stack_parsers = __esm({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+browser@10.17.0/node_modules/@sentry/browser/build/npm/esm/stack-parsers.js"() {
    init_esm22();
    CHROME_PRIORITY = 30;
    GECKO_PRIORITY = 50;
    chromeRegexNoFnName = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i;
    chromeRegex = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i;
    chromeEvalRegex = /\((\S*)(?::(\d+))(?::(\d+))\)/;
    chromeDataUriRegex = /at (.+?) ?\(data:(.+?),/;
    chromeStackParserFn = (line) => {
      const dataUriMatch = line.match(chromeDataUriRegex);
      if (dataUriMatch) {
        return {
          filename: `<data:${dataUriMatch[2]}>`,
          function: dataUriMatch[1]
        };
      }
      const noFnParts = chromeRegexNoFnName.exec(line);
      if (noFnParts) {
        const [, filename, line2, col] = noFnParts;
        return createFrame(filename, UNKNOWN_FUNCTION, +line2, +col);
      }
      const parts = chromeRegex.exec(line);
      if (parts) {
        const isEval = parts[2] && parts[2].indexOf("eval") === 0;
        if (isEval) {
          const subMatch = chromeEvalRegex.exec(parts[2]);
          if (subMatch) {
            parts[2] = subMatch[1];
            parts[3] = subMatch[2];
            parts[4] = subMatch[3];
          }
        }
        const [func, filename] = extractSafariExtensionDetails(parts[1] || UNKNOWN_FUNCTION, parts[2]);
        return createFrame(filename, func, parts[3] ? +parts[3] : void 0, parts[4] ? +parts[4] : void 0);
      }
      return;
    };
    chromeStackLineParser = [CHROME_PRIORITY, chromeStackParserFn];
    geckoREgex = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i;
    geckoEvalRegex = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i;
    gecko = (line) => {
      const parts = geckoREgex.exec(line);
      if (parts) {
        const isEval = parts[3] && parts[3].indexOf(" > eval") > -1;
        if (isEval) {
          const subMatch = geckoEvalRegex.exec(parts[3]);
          if (subMatch) {
            parts[1] = parts[1] || "eval";
            parts[3] = subMatch[1];
            parts[4] = subMatch[2];
            parts[5] = "";
          }
        }
        let filename = parts[3];
        let func = parts[1] || UNKNOWN_FUNCTION;
        [func, filename] = extractSafariExtensionDetails(func, filename);
        return createFrame(filename, func, parts[4] ? +parts[4] : void 0, parts[5] ? +parts[5] : void 0);
      }
      return;
    };
    geckoStackLineParser = [GECKO_PRIORITY, gecko];
    defaultStackLineParsers = [chromeStackLineParser, geckoStackLineParser];
    defaultStackParser2 = createStackParser(...defaultStackLineParsers);
    extractSafariExtensionDetails = (func, filename) => {
      const isSafariExtension = func.indexOf("safari-extension") !== -1;
      const isSafariWebExtension = func.indexOf("safari-web-extension") !== -1;
      return isSafariExtension || isSafariWebExtension ? [
        func.indexOf("@") !== -1 ? func.split("@")[0] : UNKNOWN_FUNCTION,
        isSafariExtension ? `safari-extension:${filename}` : `safari-web-extension:${filename}`
      ] : [func, filename];
    };
  }
});

