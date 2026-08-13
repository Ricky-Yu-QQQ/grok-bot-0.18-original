// ../packages/cursor-config/dist/schema.js
var ModelDetailsProtoSchema, StatusLineCommandSchema, PermissionsSchema, EditorConfigSchema, DisplayConfigSchema, BedrockConfigSchema, ModelParameterEntrySchema, SelectedModelSchema, SubagentModelSelectionSchema, ExploreSubagentModelSettingSchema, SubagentModelsConfigSchema, PrivacyCacheSchema, AutoReviewAvailabilityCacheSchema, AgentUrlConfigSchema, ServerConfigCacheSchema, AuthInfoSchema, NetworkConfigSchema, SandboxConfigSchema, AttributionConfigSchema, ConversationClassificationEntrySchema, BaseConfigSchema, SystemConfigSchema, ProjectConfigSchema, CursorConfigSchema;
var init_schema = __esm({
  "../packages/cursor-config/dist/schema.js"() {
    "use strict";
    init_agent_pb();
    init_zod();
    ModelDetailsProtoSchema = external_exports.any().transform((val, ctx) => {
      if (val instanceof ModelDetails2)
        return val;
      try {
        return ModelDetails2.fromJson(val, {
          ignoreUnknownFields: false
        });
      } catch (e) {
        ctx.addIssue({
          code: external_exports.ZodIssueCode.custom,
          message: e instanceof Error ? e.message : String(e)
        });
        return val;
      }
    });
    StatusLineCommandSchema = external_exports.object({
      type: external_exports.literal("command"),
      command: external_exports.string().min(1),
      padding: external_exports.number().int().min(0).optional(),
      updateIntervalMs: external_exports.number().int().positive().optional(),
      timeoutMs: external_exports.number().int().positive().optional()
    });
    PermissionsSchema = external_exports.object({
      allow: external_exports.array(external_exports.string()),
      deny: external_exports.array(external_exports.string())
    });
    EditorConfigSchema = external_exports.object({
      vimMode: external_exports.boolean(),
      defaultBehavior: external_exports.enum(["ide", "agent"]).optional()
    });
    DisplayConfigSchema = external_exports.object({
      showLineNumbers: external_exports.boolean().default(false),
      showThinkingBlocks: external_exports.boolean().default(false),
      showStatusIndicators: external_exports.boolean().default(false),
      showStatusLineRunningTime: external_exports.boolean().default(false),
      // Display mode for the transcript. "zen" renders tool calls as compact
      // one-line rows so many parallel tool calls can't overflow the terminal
      // (which forces Ink into full clear-and-redraw flicker); "standard" is the
      // regular multi-line rendering. Default zen.
      mode: external_exports.enum(["zen", "standard"]).default("zen")
    });
    BedrockConfigSchema = external_exports.object({
      enabled: external_exports.boolean().default(false),
      mode: external_exports.enum(["access-key", "team-role"]).default("access-key"),
      region: external_exports.string().optional(),
      testModel: external_exports.string().optional(),
      teamRoleArn: external_exports.string().optional(),
      teamExternalId: external_exports.string().optional()
    });
    ModelParameterEntrySchema = external_exports.object({ id: external_exports.string(), value: external_exports.string() });
    SelectedModelSchema = external_exports.object({
      modelId: external_exports.string(),
      parameters: external_exports.array(ModelParameterEntrySchema)
    });
    SubagentModelSelectionSchema = external_exports.object({
      modelId: external_exports.string(),
      // When omitted, the saved per-model parameter preferences apply at request
      // time. When present (even empty), the stored parameters are used as-is.
      parameters: external_exports.array(ModelParameterEntrySchema).optional(),
      // When omitted, the parent conversation's max mode applies.
      maxMode: external_exports.boolean().optional()
    });
    ExploreSubagentModelSettingSchema = external_exports.union([
      external_exports.enum(["default", "inherit", "disabled"]),
      SubagentModelSelectionSchema
    ]);
    SubagentModelsConfigSchema = external_exports.object({
      explore: ExploreSubagentModelSettingSchema.optional()
    });
    PrivacyCacheSchema = external_exports.object({
      ghostMode: external_exports.boolean(),
      privacyMode: external_exports.number().optional(),
      updatedAt: external_exports.number()
    });
    AutoReviewAvailabilityCacheSchema = external_exports.object({
      backendUrl: external_exports.string(),
      authCacheKey: external_exports.string(),
      teamId: external_exports.number().optional(),
      available: external_exports.boolean(),
      updatedAt: external_exports.number()
    });
    AgentUrlConfigSchema = external_exports.object({
      agentUrl: external_exports.string(),
      agentnUrl: external_exports.string()
    });
    ServerConfigCacheSchema = external_exports.object({
      backendUrl: external_exports.string(),
      authCacheKey: external_exports.string().optional(),
      teamId: external_exports.number().optional(),
      agentUrlConfig: AgentUrlConfigSchema.optional(),
      cliSandboxDefaultEnabled: external_exports.boolean().optional(),
      serverHttp2Config: external_exports.number().optional(),
      updatedAt: external_exports.number()
    });
    AuthInfoSchema = external_exports.object({
      email: external_exports.string().optional(),
      displayName: external_exports.string().optional(),
      teamId: external_exports.number().optional(),
      teamName: external_exports.string().optional(),
      userId: external_exports.number().optional(),
      authId: external_exports.string().optional(),
      // Internal organization id (stringified int64) for Statsig targeting parity
      // with teamId. Stored as a string because org ids are 64-bit.
      organizationId: external_exports.string().optional()
    });
    NetworkConfigSchema = external_exports.object({
      // Use HTTP/1.1 for agent connections (enables SSE-based bidirectional streaming)
      useHttp1ForAgent: external_exports.boolean().default(false)
    });
    SandboxConfigSchema = external_exports.object({
      mode: external_exports.enum(["disabled", "enabled"]).default("disabled"),
      networkAccess: external_exports.preprocess((val) => {
        if (val === "allowlist")
          return "user_config_with_defaults";
        if (val === "enabled")
          return "allow_all";
        return val;
      }, external_exports.enum(["user_config_only", "user_config_with_defaults", "allow_all"])).optional(),
      networkAllowlist: external_exports.array(external_exports.string()).default([]).optional(),
      readBoundary: external_exports.enum(["system", "workspace"]).optional()
    });
    AttributionConfigSchema = external_exports.object({
      attributeCommitsToAgent: external_exports.boolean().default(true),
      attributePRsToAgent: external_exports.boolean().default(true)
    });
    ConversationClassificationEntrySchema = external_exports.object({
      conversationId: external_exports.string(),
      lastUpdatedAt: external_exports.number()
    });
    BaseConfigSchema = external_exports.object({
      permissions: PermissionsSchema
    });
    SystemConfigSchema = BaseConfigSchema.extend({
      version: external_exports.number(),
      editor: EditorConfigSchema,
      display: DisplayConfigSchema.default({
        showLineNumbers: false,
        showThinkingBlocks: false,
        showStatusIndicators: false,
        showStatusLineRunningTime: false,
        mode: "zen"
      }),
      notifications: external_exports.boolean().default(true),
      hints: external_exports.boolean().default(true),
      modelSlashCommands: external_exports.boolean().default(true),
      // Enables the `/rewind` flow. Defaults to on; toggle from `/config`.
      rewind: external_exports.boolean().default(true),
      statusLine: StatusLineCommandSchema.optional(),
      channel: external_exports.literal("static").or(external_exports.literal("prod")).or(external_exports.literal("lab")).or(external_exports.literal("prod-stable-internal")).optional(),
      model: ModelDetailsProtoSchema.optional(),
      bedrock: BedrockConfigSchema.optional(),
      awsAuthRefresh: external_exports.string().optional(),
      hasChangedDefaultModel: external_exports.boolean().default(false).optional(),
      // Max mode preference - persisted separately from model selection so it survives model changes
      maxMode: external_exports.boolean().default(false).optional(),
      // True when maxMode was flipped on automatically because the selected model
      // variant required it (e.g. /fast or a 1M context selection), rather than by
      // an explicit /max-mode toggle. Auto-enabled max mode is cleared again when
      // the selection no longer requires it; explicit max mode is sticky.
      maxModeAutoEnabled: external_exports.boolean().optional(),
      // Per-model parameter preferences - persists parameter choices so they survive model switching
      // Keys are base model IDs (e.g. "claude-4.5-sonnet"), values are arrays of {id, value} parameter pairs
      modelParameters: external_exports.record(external_exports.string(), external_exports.array(ModelParameterEntrySchema)).optional(),
      // Selected model as base ID + parameters (for parameterized model picker)
      selectedModel: SelectedModelSchema.optional(),
      modelSelectionHistory: external_exports.array(external_exports.string()).max(32).optional(),
      exploreSubagentModel: external_exports.enum(["default", "inherit"]).default("default"),
      // Per-subagent model settings. `explore` accepts "default" | "inherit" |
      // "disabled" or an explicit model selection. Kept as a separate key rather
      // than widening the legacy `exploreSubagentModel` enum: an out-of-enum
      // value on an existing key makes older CLIs back up and regenerate the
      // whole config file, while an unknown key is just stripped on downgrade.
      // When both are set, this key wins (see
      // resolveExploreSubagentModelSetting).
      subagentModels: SubagentModelsConfigSchema.optional(),
      // Local, best-effort cache for privacy mode derived headering
      privacyCache: PrivacyCacheSchema.optional(),
      // Local, best-effort cache of the last resolved Auto-review availability.
      autoReviewAvailabilityCache: AutoReviewAvailabilityCacheSchema.optional(),
      // Local, best-effort cache for CLI startup server config values.
      serverConfigCache: ServerConfigCacheSchema.optional(),
      authInfo: AuthInfoSchema.optional(),
      // Network configuration
      network: NetworkConfigSchema.default({
        useHttp1ForAgent: false
      }),
      approvalMode: external_exports.enum(["allowlist", "unrestricted", "auto-review"]).default("allowlist").optional(),
      autoAcceptWebSearch: external_exports.boolean().default(false),
      sandbox: SandboxConfigSchema.optional(),
      showSandboxIntro: external_exports.boolean().default(false).optional(),
      runEverythingSettingsPromptStreak: external_exports.number().int().nonnegative().optional(),
      runEverythingSettingsPromptCooldownUntilMs: external_exports.number().int().nonnegative().optional(),
      attribution: AttributionConfigSchema.optional(),
      // Domain allowlist for web fetch tool (e.g., "docs.github.com", "*.example.com", "*")
      webFetchDomainAllowlist: external_exports.array(external_exports.string()).default([]).optional(),
      // Cache for conversation classification scored conversations (CLI only)
      conversationClassificationScoredConversations: external_exports.array(ConversationClassificationEntrySchema).optional()
    });
    ProjectConfigSchema = BaseConfigSchema.strict().extend({});
    CursorConfigSchema = SystemConfigSchema.merge(ProjectConfigSchema);
  }
});

