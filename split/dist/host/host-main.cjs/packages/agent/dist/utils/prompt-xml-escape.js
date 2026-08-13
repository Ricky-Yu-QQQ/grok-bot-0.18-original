// ../packages/agent/dist/utils/prompt-xml-escape.js
function escapePromptXmlText(value) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

