// ../packages/agent/dist/utils/event-tracking.js
init_dist6();
init_dist8();
var skillApplied = createCounter("skill.applied", {
  description: "Skill applications (e.g. SKILL.md reads), tagged by the catalog truncation that ran for the current turn, the skill source, and the entrypoint that triggered the application",
  labelNames: ["truncation", "skill_source", "entrypoint"]
});
function skillCatalogBudgetStrategyToTruncation(strategy) {
  if (strategy === void 0) {
    return "none";
  }
  return strategy;
}
var agentEventTrackerKey = createKey(/* @__PURE__ */ Symbol("agentEventTracker"), {
  trackUnfinishedTodos: () => {
  },
  trackUnfinishedTodosWhenCreatedTodos: () => {
  },
  trackUnfinishedTodosWhenHadUnfinishedTodosAtStart: () => {
  },
  trackSummarizationTriggered: () => {
  },
  trackPromptTokens: () => {
  },
  trackNumberOfToolCalls: () => {
  },
  trackToolCallStarted: () => {
  },
  trackToolCallResult: () => {
  },
  trackComputerUseExecution: () => {
  },
  trackLoopDetected: () => {
  },
  trackSubagentCreated: () => {
  },
  trackSubagentCompleted: () => {
  },
  trackShellSandboxResult: () => {
  },
  trackSkillUsed: () => {
  },
  trackSkillApplied: () => {
  },
  trackHookExecuted: () => {
  },
  trackSmartModeClassifierCall: () => {
  },
  trackPlanModeModelFinished: () => {
  },
  trackMcpToolCall: () => {
  },
  trackMcpToolCallResult: () => {
  }
});
var getAgentEventTracker = (ctx) => {
  return ctx.get(agentEventTrackerKey);
};
function recordSkillApplied(ctx, input) {
  const truncation = input.entrypoint === "manually_attached" ? "bypassed" : skillCatalogBudgetStrategyToTruncation(input.stateHandler?.lastSkillCatalogBudgetStrategy);
  const tracker = getAgentEventTracker(ctx);
  tracker.trackSkillApplied(ctx, {
    skillId: input.skillId,
    skillSource: input.skillSource,
    entrypoint: input.entrypoint,
    plugin: input.plugin,
    marketplace: input.marketplace,
    pluginId: input.pluginId,
    marketplaceId: input.marketplaceId
  });
  skillApplied.increment(ctx, 1, {
    truncation,
    skill_source: input.skillSource,
    entrypoint: input.entrypoint
  });
}

