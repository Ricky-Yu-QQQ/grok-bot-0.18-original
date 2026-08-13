// ../packages/shell-exec/dist/shell-parser.js
var import_tree_sitter = __toESM(require("tree-sitter"), 1);
var import_tree_sitter_bash = __toESM(require("tree-sitter-bash"), 1);
var TREE_SITTER_STUBBED_ERROR_CODE = "CURSOR_TREE_SITTER_STUBBED";
function isStubbedTreeSitterError(error4) {
  return typeof error4 === "object" && error4 !== null && error4.code === TREE_SITTER_STUBBED_ERROR_CODE;
}
var cachedParser;
function getParser() {
  if (cachedParser !== void 0) {
    return cachedParser;
  }
  try {
    const parser = new import_tree_sitter.default();
    parser.setLanguage(import_tree_sitter_bash.default);
    cachedParser = parser;
  } catch (error4) {
    if (!isStubbedTreeSitterError(error4)) {
      throw error4;
    }
    cachedParser = null;
    console.warn("shell-parser: tree-sitter natives are unavailable in this artifact; shell command analysis degrades to parsingFailed");
  }
  return cachedParser;
}
var redirectNodeTypes = /* @__PURE__ */ new Set([
  "file_redirect",
  "heredoc_redirect",
  "herestring_redirect",
  "heredoc",
  "here_string",
  "redirect",
  "redirection"
]);
var fileRedirectOperatorTypes = /* @__PURE__ */ new Set([
  "<",
  ">",
  ">>",
  ">|",
  "<>",
  "<&",
  ">&",
  "&>",
  "&>>"
]);
function analyzeShellCommand(cmd) {
  const parser = getParser();
  if (parser === null) {
    return {
      legacy: {
        simpleCommands: [],
        hasInputRedirect: false,
        hasOutputRedirect: false
      },
      structured: {
        parsingFailed: true,
        executableCommands: [],
        hasRedirects: false,
        hasCommandSubstitution: false,
        redirects: []
      }
    };
  }
  const tree = parser.parse(cmd);
  const processedRedirectNodes = /* @__PURE__ */ new WeakSet();
  let sawRedirect = false;
  let allRedirectsAreAllowlistSafe = true;
  const legacy = {
    simpleCommands: [],
    hasInputRedirect: false,
    hasOutputRedirect: false
  };
  const structured = {
    parsingFailed: false,
    executableCommands: [],
    hasRedirects: false,
    hasCommandSubstitution: false,
    redirects: []
  };
  const recordRedirect = (isAllowlistSafe) => {
    sawRedirect = true;
    structured.hasRedirects = true;
    allRedirectsAreAllowlistSafe = allRedirectsAreAllowlistSafe && isAllowlistSafe;
  };
  const markRedirectsFromText = (txt) => {
    if (/(^|\s)[0-9]*<<?<?/.test(txt)) {
      legacy.hasInputRedirect = true;
    }
    if (/(^|\s)[0-9]*>>/.test(txt) || /(^|\s)[0-9]*>(\||&)?/.test(txt) || /(^|\s)&>/.test(txt) || /(^|\s)[0-9]+>&[0-9]+/.test(txt)) {
      legacy.hasOutputRedirect = true;
    }
  };
  const getFileRedirectParts = (node2) => {
    const children = node2.children;
    const operatorIndex = children.findIndex((child) => fileRedirectOperatorTypes.has(child.type));
    if (operatorIndex === -1) {
      return void 0;
    }
    return {
      operator: children[operatorIndex]?.type ?? "",
      target: children.slice(operatorIndex + 1).find((child) => child.type !== "comment")
    };
  };
  const parseFd = (node2) => {
    if (!node2 || !/^\d+$/.test(node2.text)) {
      return void 0;
    }
    return Number.parseInt(node2.text, 10);
  };
  const getExplicitRedirectFd = (node2) => parseFd(node2.children.find((child) => child.type === "file_descriptor"));
  const createRedirectClassificationState = () => ({
    fdTargets: /* @__PURE__ */ new Map([
      [0, "original-stdin"],
      [1, "original-stdout"],
      [2, "original-stderr"]
    ])
  });
  const isAllowlistSafeOutputTarget = (target) => target === "original-stdout" || target === "original-stderr" || target === "dev-null";
  const getRedirectDestinationFds = (node2, operator) => {
    if (operator === "&>" || operator === "&>>") {
      return [1, 2];
    }
    const explicitFd = getExplicitRedirectFd(node2);
    if (explicitFd !== void 0) {
      return [explicitFd];
    }
    return operator.startsWith("<") ? [0] : [1];
  };
  const markRedirectLegacyFields = (node2) => {
    markRedirectsFromText(node2.text);
    if (node2.type === "heredoc_redirect" || node2.type === "herestring_redirect") {
      legacy.hasInputRedirect = true;
    }
  };
  const getHeredocReceiverCommandName = (node2) => {
    const redirectedStatement = node2.parent;
    if (redirectedStatement?.type !== "redirected_statement") {
      return void 0;
    }
    const commandNode = redirectedStatement.children.find((child) => child.type === "command");
    const commandName = commandNode?.childForFieldName("name");
    return commandName?.text;
  };
  const isInsideUnquotedCommandSubstitution = (node2) => {
    let current = node2.parent;
    while (current) {
      if (current.type === "command_substitution" && current.parent?.type !== "string") {
        return true;
      }
      current = current.parent;
    }
    return false;
  };
  const classifyHeredocRedirect = (node2) => {
    const receiverCommandName = getHeredocReceiverCommandName(node2);
    const isAllowlistSafe = receiverCommandName !== void 0 && !isInsideUnquotedCommandSubstitution(node2);
    const redirect = {
      operator: isAllowlistSafe ? "<<" : "",
      destinationFds: isAllowlistSafe ? [0] : [],
      targetNodeType: node2.type
    };
    if (isAllowlistSafe) {
      redirect.targetText = receiverCommandName;
    }
    return { redirect, isAllowlistSafe };
  };
  const isExactDevNullTarget = (node2) => {
    if (!node2) {
      return false;
    }
    if (node2.type === "word") {
      return node2.text === "/dev/null";
    }
    if (node2.type === "raw_string") {
      return node2.text === "'/dev/null'";
    }
    if (node2.type === "string") {
      const namedChildren = node2.namedChildren;
      return namedChildren.length === 1 && namedChildren[0]?.type === "string_content" && namedChildren[0].text === "/dev/null";
    }
    return false;
  };
  const getStaticRedirectTargetText = (node2) => {
    if (!node2) {
      return void 0;
    }
    if (node2.type === "word") {
      return node2.namedChildren.length === 0 ? node2.text : void 0;
    }
    if (node2.type === "number") {
      return node2.text;
    }
    if (node2.type === "raw_string") {
      if (node2.text.length < 2) {
        return void 0;
      }
      return node2.text.slice(1, -1);
    }
    if (node2.type === "string") {
      const namedChildren = node2.namedChildren;
      if (namedChildren.length === 0 || namedChildren.some((child) => child.type !== "string_content")) {
        return void 0;
      }
      return namedChildren.map((child) => child.text).join("");
    }
    return void 0;
  };
  const classifyFileRedirect = (node2, state) => {
    const parts = getFileRedirectParts(node2);
    if (!parts) {
      return false;
    }
    const { operator, target } = parts;
    const destinationFds = getRedirectDestinationFds(node2, operator);
    const targetText = getStaticRedirectTargetText(target);
    const redirect = {
      operator,
      destinationFds,
      targetNodeType: target?.type ?? ""
    };
    if (targetText !== void 0) {
      redirect.targetText = targetText;
    }
    structured.redirects.push(redirect);
    if (operator === ">&") {
      const sourceFd = parseFd(target);
      const sourceTarget = sourceFd === void 0 ? void 0 : state.fdTargets.get(sourceFd);
      if (!isAllowlistSafeOutputTarget(sourceTarget)) {
        for (const fd of destinationFds) {
          state.fdTargets.set(fd, "unsafe");
        }
        return false;
      }
      for (const fd of destinationFds) {
        state.fdTargets.set(fd, sourceTarget);
      }
      return true;
    }
    if (operator === "<&") {
      const sourceFd = parseFd(target);
      const sourceTarget = sourceFd === void 0 ? void 0 : state.fdTargets.get(sourceFd);
      if (sourceTarget !== "dev-null") {
        for (const fd of destinationFds) {
          state.fdTargets.set(fd, "unsafe");
        }
        return false;
      }
      for (const fd of destinationFds) {
        state.fdTargets.set(fd, sourceTarget);
      }
      return true;
    }
    if (!isExactDevNullTarget(target)) {
      for (const fd of destinationFds) {
        state.fdTargets.set(fd, "unsafe");
      }
      return false;
    }
    for (const fd of destinationFds) {
      state.fdTargets.set(fd, "dev-null");
    }
    return true;
  };
  const processRedirectNode = (node2, state) => {
    if (processedRedirectNodes.has(node2)) {
      return;
    }
    processedRedirectNodes.add(node2);
    markRedirectLegacyFields(node2);
    if (node2.type === "heredoc_redirect") {
      const { redirect, isAllowlistSafe } = classifyHeredocRedirect(node2);
      structured.redirects.push(redirect);
      recordRedirect(isAllowlistSafe);
      return;
    }
    if (node2.type !== "file_redirect") {
      structured.redirects.push({
        operator: "",
        destinationFds: [],
        targetNodeType: node2.type
      });
      recordRedirect(false);
      return;
    }
    recordRedirect(classifyFileRedirect(node2, state));
  };
  const processDirectRedirectChildren = (node2) => {
    const state = createRedirectClassificationState();
    for (const child of node2.children) {
      if (redirectNodeTypes.has(child.type)) {
        processRedirectNode(child, state);
      }
    }
  };
  function traverse(node2) {
    const type2 = node2.type;
    processDirectRedirectChildren(node2);
    if (redirectNodeTypes.has(type2) && !processedRedirectNodes.has(node2)) {
      processRedirectNode(node2, createRedirectClassificationState());
    }
    if (type2 === "command") {
      const commandName = node2.childForFieldName("name");
      if (commandName === null) {
        structured.parsingFailed = true;
      } else {
        legacy.simpleCommands.push(commandName.text);
        let commandFullText = commandName.text;
        const commandArgs = [];
        for (const arg of node2.childrenForFieldName("argument")) {
          commandArgs.push({
            type: arg.type,
            value: arg.text
          });
          commandFullText += ` ${arg.text}`;
        }
        structured.executableCommands.push({
          name: commandName.text,
          args: commandArgs,
          fullText: commandFullText
        });
      }
    }
    if (type2 === "command_name" || type2 === "simple_command") {
      if (type2 === "command_name" && !legacy.simpleCommands.includes(node2.text)) {
        legacy.simpleCommands.push(node2.text);
      } else if (type2 === "simple_command") {
        const firstChild = node2.firstNamedChild;
        if (firstChild && firstChild.type === "command_name") {
          if (!legacy.simpleCommands.includes(firstChild.text)) {
            legacy.simpleCommands.push(firstChild.text);
          }
        } else {
          legacy.simpleCommands.push(node2.text);
        }
      }
    }
    if (type2 === "command_substitution" || type2 === "process_substitution") {
      structured.hasCommandSubstitution = true;
    }
    for (const child of node2.children) {
      traverse(child);
    }
  }
  traverse(tree.rootNode);
  if (sawRedirect) {
    structured.allRedirectsAreDevNull = allRedirectsAreAllowlistSafe;
  }
  return {
    legacy,
    structured
  };
}

