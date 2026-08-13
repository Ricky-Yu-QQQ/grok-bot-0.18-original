// ../packages/utils/dist/workspace-paths.js
var TRANSCRIPTS_SUBDIR = "agent-transcripts";
var MAX_CONVERSATION_ID_LENGTH = 200;
function getSafeConversationId(conversationId) {
  let safe = encodeURIComponent(conversationId);
  safe = safe.replace(/%/g, "_");
  if (safe.length > MAX_CONVERSATION_ID_LENGTH) {
    safe = safe.slice(0, MAX_CONVERSATION_ID_LENGTH);
  }
  return safe;
}

