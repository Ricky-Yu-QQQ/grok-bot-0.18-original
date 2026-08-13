// ../packages/agent/dist/utils/project-conversation.js
init_dist();
init_agent_pb();
function isRootProjectUserMessage(userMessage) {
  return isRootProjectDetails(userMessage.projectDetails) && userMessage.bestOfNGroupId === void 0;
}
function shouldOmitCloudWorkerProcedure({ gateEnabled, agentType, mode, useLocalAgentPrompting, isNamedAgentSession, isRootProject }) {
  return gateEnabled && agentType === AgentType.BACKGROUND && mode === AgentMode.AGENT && !useLocalAgentPrompting && !isNamedAgentSession && isRootProject;
}
async function resolveProjectConversationContext(ctx, stateHandler) {
  let lastMode;
  for (let index = stateHandler.turns.length - 1; index >= 0; index--) {
    const turn = await stateHandler.turns[index].get(ctx);
    if (!("userMessage" in turn)) {
      continue;
    }
    const userMessage = await turn.userMessage.get(ctx);
    lastMode ??= userMessage.mode;
    const hasProjectBoundary = userMessage.projectDetails !== void 0 || userMessage.bestOfNGroupId !== void 0;
    if (hasProjectBoundary) {
      return {
        lastMode,
        isRootProject: isRootProjectUserMessage(userMessage),
        hasProjectBoundary: true
      };
    }
    if (userMessage.isSimulatedMsg !== true) {
      break;
    }
  }
  return { lastMode, isRootProject: false, hasProjectBoundary: false };
}

