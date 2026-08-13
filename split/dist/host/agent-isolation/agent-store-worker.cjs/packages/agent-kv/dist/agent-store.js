// ../packages/agent-kv/dist/agent-store.js
var AgentModes = ["default", "plan", "debug", "search"];
var ApprovalModeSettings = [
  "allowlist",
  "unrestricted",
  "auto-review"
];
var agentModeSet = new Set(AgentModes);
var approvalModeSettingSet = new Set(ApprovalModeSettings);
var todoItemSerde = new ProtoSerde(TodoItem);
var userMessageSerde = new ProtoSerde(UserMessage);
var conversationStepSerde = new ProtoSerde(ConversationStep);
var conversationTurnStructureSerde = new ProtoSerde(ConversationTurnStructure);
var conversationSummarySerde = new ProtoSerde(ConversationSummary);
var shellCommandSerde = new ProtoSerde(ShellCommand);
var shellOutputSerde = new ProtoSerde(ShellOutput);

