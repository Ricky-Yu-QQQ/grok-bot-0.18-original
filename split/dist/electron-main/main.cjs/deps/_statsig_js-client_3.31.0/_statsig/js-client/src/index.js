// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@statsig+js-client@3.31.0/node_modules/@statsig/js-client/src/index.js
var require_src13 = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@statsig+js-client@3.31.0/node_modules/@statsig/js-client/src/index.js"(exports2) {
    "use strict";
    var __createBinding = exports2 && exports2.__createBinding || (Object.create ? (function(o, m2, k2, k22) {
      if (k22 === void 0) k22 = k2;
      var desc = Object.getOwnPropertyDescriptor(m2, k2);
      if (!desc || ("get" in desc ? !m2.__esModule : desc.writable || desc.configurable)) {
        desc = { enumerable: true, get: function() {
          return m2[k2];
        } };
      }
      Object.defineProperty(o, k22, desc);
    }) : (function(o, m2, k2, k22) {
      if (k22 === void 0) k22 = k2;
      o[k22] = m2[k2];
    }));
    var __exportStar = exports2 && exports2.__exportStar || function(m2, exports3) {
      for (var p2 in m2) if (p2 !== "default" && !Object.prototype.hasOwnProperty.call(exports3, p2)) __createBinding(exports3, m2, p2);
    };
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.StatsigClient = void 0;
    var client_core_1 = require_src12();
    var StatsigClient_1 = require_StatsigClient();
    exports2.StatsigClient = StatsigClient_1.default;
    __exportStar(require_src12(), exports2);
    var __STATSIG__2 = Object.assign((0, client_core_1._getStatsigGlobal)(), {
      StatsigClient: StatsigClient_1.default
    });
    exports2.default = __STATSIG__2;
  }
});

// src/shared/node/experiments/experiment-config.gen.ts
function parseEnum(enumValues) {
  const parserFn = (value) => {
    if (enumValues.findIndex((v2) => v2 === value) === -1) {
      throw new Error(
        `Invalid value for enum: ${value}, expected one of: ${enumValues.join(", ")}`
      );
    }
    return value;
  };
  return Object.assign(parserFn, { enumValues });
}
function parseBoolean(value) {
  if (typeof value !== "boolean") {
    throw new Error(`Invalid value for boolean: ${value}`);
  }
  return value;
}
function parseString(value) {
  if (typeof value !== "string") {
    throw new Error(`Invalid value for string: ${value}`);
  }
  return value;
}
function parseNumber(value) {
  if (typeof value !== "number") {
    throw new Error(`Invalid value for number: ${value}`);
  }
  return value;
}
function parseNumberArray(value) {
  if (!Array.isArray(value)) {
    throw new Error(`Invalid value for number array: ${value}`);
  }
  return value.map(parseNumber);
}
function parseStringArray(value) {
  if (!Array.isArray(value)) {
    throw new Error(`Invalid value for string array: ${value}`);
  }
  return value.map(parseString);
}
var ModelLifecycleTypeSchema, ModelDynamicConfigSchema, FLAGS, FEATURE_FLAGS, EXPERIMENTS, EXPERIMENT_NAMES, mcpReconnectConfigFields, mcpReconnectConfigOverrideSchema, mcpReconnectConfigSchema, DEFAULT_FIRST_WINDOW_REACTIVATION_INACTIVE_DAYS, GLASS_FTUX_FIRST_ACTION_APP_KEYS, GLASS_FTUX_FIRST_ACTION_ICON_COUNT, GlassFtuxFirstActionConfigEntrySchema, GlassFtuxFirstActionConfigListSchema, GlassFtuxFirstActionRoleConfigSchema, GLASS_FTUX_FIRST_ACTION_JOB_ROLE_KEYS, GlassFtuxFirstActionConfigByJobRoleSchema, DYNAMIC_CONFIG_SCHEMAS, DYNAMIC_CONFIGS, DYNAMIC_CONFIGS_KEYS, LAYERS;
var init_experiment_config_gen = __esm({
  "src/shared/node/experiments/experiment-config.gen.ts"() {
    "use strict";
    init_dist4();
    init_zod();
    ModelLifecycleTypeSchema = external_exports.enum([
      "off",
      "default-on",
      "default-off",
      "hidden",
      // We no longer show the model on the model picker, and we will show a deprecation warning if the user tries to use it.
      "end-of-life",
      // The model is not available to users externally (not in the model picker, not usable from agentserver),
      // but can be used internally by backend services (e.g. as a summarization model).
      "internal"
    ]);
    ModelDynamicConfigSchema = external_exports.object({
      lifecycle: ModelLifecycleTypeSchema,
      // Nullable (not optional/undefined): native Statsig rejects undefined
      // getValue fallbacks ("undefined cannot be represented as a serde_json::Value").
      pickerDisplayName: external_exports.string().min(1).nullish(),
      // Optional override for the model's catalog `upgradeModelId` (the deprecation
      // successor surfaced to clients and used for the end-of-life "Switch model"
      // suggestion). When set, it takes precedence over the inline catalog value,
      // letting us retarget deprecations without a deploy. Because these per-model
      // dynamic configs are evaluated with the user's country, this can differ by
      // region via Statsig targeting rules. Validated against the catalog at read
      // time; an invalid or self-referential value falls back to the inline value.
      // Nullable for the same Statsig fallback reason as pickerDisplayName.
      upgradeModelId: external_exports.string().min(1).nullish()
    });
    FLAGS = {
      agent_goal_continuation: {
        client: true,
        default: false
      },
      // Dispatch queued composer prompts as a fresh run (new request id / new
      // stream) at turn end instead of handing them to the live
      // conversation-action stream. The inline handoff reuses the current request
      // id for a brand-new user prompt, colliding request-id-keyed attribution
      // (completion logs, datagen snapshots, telemetry). Default-off ships the
      // legacy inline behavior until the gate is ramped.
      agent_queued_prompt_new_request_id: {
        client: true,
        default: false
      },
      // Dark-launch kill switch for the Org Billing Admin role (ENT-3122). Gates
      // whether `setOrganizationMemberRole` will assign `BILLING_ADMIN`; default OFF
      // so the role is unassignable until we intentionally enable it. `client: true`
      // so the portal org-members role picker can gate the "Billing Admin" option
      // on it; the backend still enforces the gate on assignment.
      org_billing_admin_role: {
        client: true,
        default: false
      },
      // Focus-gates the Glass local-agent PR lifecycle batch poll
      // (`PrLifecycleStore`, RPC `BatchGetPullRequestStatus`). When ON, the steady
      // 30s batch poll slows down while the window is unfocused and catches up with
      // one refresh on refocus; failure backoff is unaffected. Default OFF keeps
      // today's always-on cadence byte-for-byte. Read client-side (VS Code/Glass)
      // via `IExperimentService.checkFeatureGate`.
      focus_gate_local_agent_pr_poll: {
        client: true,
        default: true
      },
      // Client-side rollout gate for the response-comparison post-vote comment
      // prompt: after voting in the side-by-side "Which response is better?"
      // comparison, the vote button morphs into an optional inline comment box
      // and the comparison collapses after submit/skip instead of immediately.
      // Comments report as `agent.response_comparison.comment`, privacy-gated to
      // USAGE_CODEBASE_TRAINING_ALLOWED like the other comparison events. Default
      // OFF preserves the shipped instant-collapse behavior.
      response_comparison_comment_prompt: {
        client: true,
        default: false
      },
      // Client rollout of sand-mobile's Settings → Agent → Agent Computer console
      // (the pushed page stating disk and software facts about the one shared
      // computer, and its Update Computer action). When OFF (the default for
      // everyone) the Agent group omits the row and the `/settings/agent-computer`
      // route redirects, so a stale nav entry cannot reach the page either.
      sand_mobile_agent_computer_console: {
        client: true,
        default: false
      },
      // Client rollout of sand-mobile's Settings → Haptics page, which carries the
      // one switch for press haptics. When OFF (the default for everyone) Settings
      // omits the row and the `/settings/haptics` route redirects, so a stale nav
      // entry cannot reach the page either — and a press stays silent whatever the
      // stored switch says, so a reader who opted in during a rollout does not keep
      // buzzing after the gate goes back off. The press SCALE is ungated; only the
      // haptic rides this.
      sand_mobile_haptics_settings: {
        client: true,
        default: false
      },
      // Client rollout of where sand-mobile seats the unread signal. When ON, the
      // chat's own mark wears the unread / awaiting badge on its outline and the
      // trailing dot at the end of the roster row, the pinned tile and the hidden
      // chats row is gone. When OFF (the default for everyone) the mark stays
      // quiet and that trailing dot is the signal, exactly as it shipped. The two
      // seats are mutually exclusive on every surface, so the gate moves the
      // marker rather than adding a second one.
      sand_mobile_unread_on_avatar: {
        client: true,
        default: false
      },
      // KILL SWITCH for sand-mobile's in-product feedback (Settings → Send
      // Feedback, which POSTs `/sand/feedback` to the same handler desktop uses).
      // When ON, Settings omits the row and the `/settings/feedback` route
      // redirects, so a stale nav entry cannot reach the page either. Default OFF,
      // which is what makes the feature on for everyone without a rollout: an app
      // whose bootstrap has not landed, or predates this gate, reads OFF and keeps
      // the feature. Turning it ON takes feedback away with no app release.
      sand_mobile_feedback_kill_switch: {
        client: true,
        default: false
      },
      // Client rollout of sand-mobile's special Settings card (the inset group
      // above Agent that currently hosts Model). When OFF (the default
      // for everyone) the card and its fields are omitted from Settings — the
      // Model sub-page itself is not redirected by this gate. When ON, the card
      // mounts only if at least one field inside it has something to show (today:
      // Model, which also yields to `sand_model_selection`).
      sand_special_settings: {
        client: true,
        default: false
      },
      // Per-user rollout of Sand's multitask orchestration: the main 1:1 agent
      // becomes an always-available dispatcher that tracks work with TodoWrite and
      // delegates execution to hidden background "executor" subagents (one per
      // independent work stream, in parallel), so rapid-fire user messages get
      // timely replies instead of queueing behind long inline work. When ON, the
      // agent's system prompt teaches the orchestration pattern and the runner
      // offers TodoWrite plus the executor subagent type; when OFF (the default
      // for everyone) none of that surfaces and turns run inline exactly as
      // before. Evaluated in the Sand host via its SandExperimentService (read
      // live per turn so a rollout or kill applies without a runner rebuild).
      // Default OFF.
      sand_multitask: {
        client: true,
        default: true
      },
      // Per-user Sand rollout for the native SendMessage delivery scan. Default OFF
      // makes Sand skip historical hydration and keep generic empty-response
      // recovery eligible; callers that omit the AgentConfig field still scan.
      sand_send_message_delivery_owed: {
        client: true,
        default: false
      },
      grok_bot_dynamic_tools: {
        client: true,
        default: false
      },
      // Clean default-off rollout for Sand's replacement memory pipeline. The host
      // pins the first authenticated evaluation for its lifetime: control users
      // keep legacy extraction and treatment users get background synthesis.
      sand_memory_dreaming: {
        client: true,
        default: false
      },
      // Sand's append-only transcript journal. Assignment unit: userID. Control
      // keeps the production legacy mirror; treatment pins a conversation to the
      // turn-only journal. Once treatment claims a transcript, its durable mode
      // marker keeps that conversation on the journal even if this gate turns off.
      sand_new_transcript_journal: {
        client: true,
        default: false
      },
      sand_computer_use_playwright: {
        client: true,
        default: true
      },
      // How Sand's Computer tool types characters that have no key on the X keymap.
      // They go straight to `xdotool type`, which silently drops or mistypes them
      // (`Aprenderás` reached a live page as `Aprenders`, SAND-1271). When ON, a
      // keycode is bound for each one first, which delivers them exactly. Read live
      // per Computer tool call, so a rollout or a kill applies to the next action
      // with no box or runner restart. Default OFF.
      // NOTE: the gate does not exist in Statsig yet, so it reads false everywhere.
      // Create it before trying to enable this
      // (scripts/create-statsig-gate.sh sand_computer_use_unicode_typing); the
      // in-box Sand host evaluates it from the client bootstrap, which only carries
      // gates that exist in Statsig.
      sand_computer_use_unicode_typing: {
        client: true,
        default: false
      },
      // Sand's Settings → Usage & Billing page (non-enterprise accounts). When
      // OFF (the default) the section is hidden and the desktop's usage-summary
      // read returns null without touching the backend.
      sand_usage_page: {
        client: true,
        default: false
      },
      // Sand's browserUse subagent: DOM-level automation of the box browser over
      // loopback CDP (mirrors Glass's browser-use subagent), dispatched via Task.
      // Evaluated in the Sand host via its SandExperimentService (read live per
      // run so a rollout or kill applies without a runner rebuild). Default OFF.
      sand_browser_use_subagent: {
        client: true,
        default: false
      },
      sand_auto_update_when_idle: {
        client: true,
        default: false
      },
      // Server-controlled rollout of Sand's org chart (the agent-network view): the
      // Cmd-K palette's "Open Org Chart" command and the org-chart primary view that
      // draws the live agent/group graph. When OFF (the default for everyone) the
      // command is hidden and the org chart is unreachable; when ON it appears.
      // Evaluated in the Sand host via its SandExperimentService (read live so a
      // rollout takes effect without an app rebuild) and surfaced to the renderer
      // over the gateway. Default OFF.
      sand_agent_network: {
        client: true,
        default: false
      },
      // Server-controlled rollout of Sand's product-analytics pipeline (DAU / WAU,
      // messages-per-user, and the starter set of product events). When ON for the
      // signed-in Cursor user, the Sand host activates its analytics buffer and ships
      // events to AnalyticsService.TrackEvents; when OFF (the default for everyone)
      // the host holds then drops events and trackEvent is a no-op. Evaluated in the
      // Sand host via its SandExperimentService — a rollout/kill switch with no app
      // rebuild. Default OFF.
      sand_product_analytics: {
        client: true,
        default: true
      },
      // The Sand host's pressure-triggered CPU flight recorder; read live per
      // pressure window, so this doubles as the kill switch. Knobs live in
      // sand_pressure_cpu_profiler_config.
      sand_enable_pressure_cpu_profiler: {
        client: true,
        default: true
      },
      // Rollout of Sand's customer-facing action audit trail: when ON for the
      // signed-in Cursor user, the Sand host reports agent actions (stdio MCP tool
      // calls, shell commands, browser navigations, computer-use session summaries)
      // to DashboardService.RecordSandAuditEvents, and the backend emits
      // server-observed audit events for HTTP MCP calls inside ExecuteSandMcpTool.
      // Both land in the team audit log (customer_log -> audit_events). When OFF
      // (the default) the host drops events locally after writing its per-agent
      // audit.jsonl, and the backend emits nothing. Evaluated in the Sand host via
      // its SandExperimentService and re-checked server-side. Default OFF.
      sand_action_audit_logs: {
        client: true,
        default: false
      },
      // Per-user rollout of Sand's one-time stale checkpoint-root cleanup: on
      // session open, an existing store's superseded content-addressed
      // conversation roots (accumulated before fixed-slot checkpoint persistence)
      // are deleted once, keyed off a per-store version marker (see
      // SandAgentSessionStore.clearStaleCheckpointRootsOnce). Evaluated in the
      // Sand host via its SandExperimentService and pinned once at host startup
      // (the SAND_STALE_ROOT_GC env var still overrides it, as a dev switch /
      // kill switch). While OFF the cleanup does nothing and records no marker,
      // so stores clean up on their first open after the gate reaches them.
      // Default OFF.
      sand_stale_root_gc: {
        client: true,
        default: false
      },
      // Per-user rollout of Sand's one-time retirement of the frozen legacy
      // conversation blobs in an existing agent's store.db. Conversation blobs are
      // owned by the agent's worker in its own conversation-blobs.db; store.db's
      // `blobs` table is the pre-isolation copy nothing writes any more. When ON,
      // a session open asks the agent's worker to prove that dedicated database is
      // authoritative — adoption completed, the pointer's whole current graph
      // resolves there, every shared row is byte-identical, and every legacy-only
      // row is a provably superseded checkpoint root — and only then clears the
      // table and records a per-store version marker (see
      // SandAgentSessionStore.retireLegacyStoreBlobsOnce). Evaluated in the Sand
      // host via its SandExperimentService and pinned once at host startup. There
      // is deliberately no env override: this is the only switch. While OFF the
      // retirement does nothing and records no marker, so a store retires on its
      // first open after the gate reaches it. Default OFF.
      sand_legacy_store_blob_retirement: {
        client: true,
        default: false
      },
      // Sand conversation-bundle size limits: background reachability GC over
      // conversation-blobs.db past the soft threshold, plus the turn-start hard
      // cap that compacts and refuses turns when the bundle stays over the limit.
      grok_bot_conversation_gc: {
        client: true,
        default: false
      },
      // Per-user rollout of Sand cross-user sharing: share links for one agent,
      // owner-approved access grants, the shared per-agent transcript room, and
      // cross-user group chats — all relayed through the backend
      // (backend/server/src/sand/handleSandShareEndpoints.ts). Evaluated on the
      // backend for every sharing endpoint (fail closed) AND pinned at Sand host
      // startup, so the box's poll loop and the
      // renderer affordances only exist for gated-in users. Default OFF.
      sand_multiplayer: {
        client: true,
        default: false
      },
      // Per-user rollout of the Sand notify bus: the in-box host holds one
      // /sand/notify SSE stream and drains the relay queues (automation fires,
      // listener events, xuser events) on notify frames instead of short-polling
      // them every 4-15s. Evaluated in the Sand host via its
      // SandExperimentService; when OFF (the default) the host keeps the shipped
      // short-poll loops untouched, so every failure mode degrades to today's
      // behavior. Delivery correctness never depends on the stream: queues stay
      // durable and the host keeps a slow safety poll while connected.
      sand_notify_bus: {
        client: true,
        default: false
      },
      // Kill switch for the notify-connected pollers' 120s safety polls (the
      // periodic drains that cover a lost pub/sub publish while the /sand/notify
      // stream is up). KILL polarity: ON (the default) keeps the safety cadence;
      // turning it OFF makes a connected host drain only on notify frames,
      // (re)connect drain-alls, and owed acks — the zero-idle-poll end state.
      // Evaluated in the Sand host; gate-read failures degrade to ON, so every
      // failure mode keeps the safety net.
      sand_notify_safety_poll: {
        client: true,
        default: true
      },
      // Kill switch for the own-box tool surface of Sand cross-user shared-room
      // turns (the sand_multiplayer rollout's exec allowlist — the member's OWN
      // box tools plus SendMessage; SHARED_ROOM_TOOL_NAMES in
      // sand/src/host/runner/sand-agent-runner.ts is the authority). KILL polarity:
      // passing narrows a shared-room turn back to SendMessage only, so every
      // failure mode (gate not yet created in the console, anonymous or missing
      // bootstrap, gate-read error) degrades to the shipped tool surface.
      // Evaluated in the Sand host via its SandExperimentService, read live per
      // turn and combined with the SAND_SHARED_ROOM_BOX_TOOLS env override
      // (enabled = NOT this gate AND the env resolver). Default OFF.
      sand_shared_room_box_tools_kill_switch: {
        client: true,
        default: false
      },
      // Kill switch for the GrokAgent UA token stamped onto box Chrome browsing
      // (box-chrome's --user-agent suffix and the special-treatment CDP override,
      // including the opaque `(u:<owner>)` stamp). KILL polarity: passing makes
      // the Sand host write the /tmp/sand-ua-token-disabled marker, which drops
      // the token from new Chrome launches and from every new tab's CDP override;
      // every failure mode (gate not yet created in the console, anonymous or
      // missing bootstrap, gate-read error) degrades to the shipped stamped UA.
      // Evaluated in the Sand host via its SandExperimentService and reconciled
      // live to the marker, so flipping it needs no host restart. Default OFF.
      sand_browser_ua_token_kill_switch: {
        client: true,
        default: false
      },
      // Per-user rollout of Sand global search v2: the Cmd-K palette's
      // cross-conversation search (the Messages / Files / Links / Routines tabs and
      // their message/media hits, plus the jump-to-entry reveal) AND the host-side
      // FTS5 content-search index over every agent's chat + media that serves it.
      // Evaluated in the Sand host via its SandExperimentService and surfaced to the
      // renderer over the gateway (isGlobalSearchEnabled), the exact mirror of
      // sand_agent_network. When OFF (the default for everyone) the palette falls
      // back to its pre-search behavior (jump between agents/actions only), the FTS5
      // index is never built, populated, or queried, and the searchAgents/searchMedia
      // RPCs no-op — so gated-out users pay no disk/CPU cost. Default OFF.
      sand_global_search: {
        client: true,
        default: true
      },
      // Per-user rollout of Sand's `#` PR-reference menu: typing `#` in the composer
      // lists the PRs the conversation already references and picking one inserts a
      // titled chip, plus the matching `#<n>` decoration in the assistant's prose.
      // Evaluated in the Sand host via its SandExperimentService and read in the
      // renderer straight off the experiments snapshot (useSandPrMenuGate) — the
      // lightweight mirror of sand_auto_review, with no gateway RPC of its own. When
      // OFF (the default for everyone) the `#` suggestion plugin and its node schema
      // are never registered, so a typed `#<n>` stays plain text, and the known-PR
      // set stays empty so no prose `#<n>` resolves either. A chip in an
      // already-sent message still renders from its stored attrs. Default OFF.
      sand_pr_menu: {
        client: true,
        default: true
      },
      // Per-user rollout of Sand's automatic Disk Saver: when the box reports disk
      // pressure, the desktop provisions the Disk Saver agent (or asks an existing
      // idle one to re-audit) in the background, once per pressure episode, and the
      // low-disk banner becomes a pointer to that agent ("Go to Disk Saver")
      // instead of an offer to start one. Evaluated on the desktop's
      // SandExperimentService and read in the renderer straight off the experiments
      // snapshot (useSandAutoDiskSaverGate), the lightweight mirror of
      // sand_pr_menu. When OFF (the default for everyone) nothing launches on its
      // own and the banner keeps its manual "Open Disk Saver" behavior. Default OFF.
      sand_auto_disk_saver: {
        client: true,
        default: false
      },
      // Sand desktop's CLIENT-SIDE pause kill switch. ON replaces the whole window
      // with the paused-computer cover and stops the desktop from reaching any box:
      // the coordinator refuses to resolve a gateway connection (dropping the live
      // event stream) and Electron main's connector refuses connect/recreate, so no
      // EnsureSandBox and no in-box request is made. The desktop keeps polling
      // Statsig off the cursor backend while paused, so flipping this back OFF
      // releases every client on its own. Evaluated in Electron main's
      // SandExperimentService; the renderer reads it straight off the experiments
      // snapshot (useSandClientPauseGate). Distinct from the backend's own
      // SAND_BOX_BLOCKED refusal, which shows the same cover from the server side.
      // Default OFF, and every fail-closed state (no bootstrap, gate absent,
      // exception) resolves to "not paused".
      sand_client_pause: {
        client: true,
        default: false
      },
      // Sand desktop's "Get Grok Bot for iOS" account-menu row (opens the iOS
      // download page). When OFF (the default) the row is absent from the menu.
      sand_get_grok_bot_ios: {
        client: true,
        default: false
      },
      // Teach by demonstration in Sand: the box screen recorder (Teach entry
      // points, recording HUD, stop-and-learn synthetic message) and the
      // learn-from-demonstration managed skill both key off this one gate, so a
      // bad rollout is a single kill switch. Default OFF.
      sand_teach_by_demonstration: {
        client: true,
        default: false
      },
      // Rollout gate for Sand's window-focus staleness catch-up. OFF (the shipped
      // default, and what a Statsig-unknown gate resolves to) keeps the old edge:
      // every window focus runs the full noteReconnect. ON runs the pull-only
      // catch-up instead. The polarity puts every fail-closed state (no bootstrap,
      // gate absent from the console, exception) on the old behavior: roll out by
      // ramping ON; flipping back OFF is the kill switch.
      sand_focus_staleness_catch_up: {
        client: true,
        default: false
      },
      // Kill switch for routed-model disclosure under Smart Router. When ON, the
      // portal hides the team/group control, dashboard reads return false, writes
      // cannot enable it, and runtime disclosure ignores stored true values.
      // Client-facing because the portal reads it directly. Intentionally not
      // created in Statsig yet; the absent/default OFF state preserves disclosure.
      disable_smart_auto_show_routed_model: {
        client: true,
        default: false
      },
      migrate_default_model_config_to_auto_smart_cost: {
        client: true,
        default: false
      },
      // Enables the IDE setting that lets users keep their last-used model instead
      // of receiving product model nudges. Team-admin model resets remain active.
      model_nudge_opt_out_setting: {
        client: true,
        default: true
      },
      // Slows (and catches up on refocus) the window-scoped model-catalog refresh
      // poll in `modelCatalogRefreshService` while the app is unfocused, mirroring
      // the GetTeams unfocused slowdown. When OFF the client keeps the fixed
      // focus-agnostic ~5m/~30m timers; when ON it polls on the focused cadence
      // while focused, a slower cadence in the background, and refreshes on
      // refocus if stale. Default OFF.
      slow_model_catalog_refresh_when_unfocused: {
        client: true,
        default: true
      },
      // Gates the GitHub workflow-run triage and PR-review-comment autofix
      // automation templates (and their new trigger types) on the client. Off by
      // default so old clients that lack the new trigger UI never surface them;
      // enable per client app version once those builds ship. Web (portal) does not
      // gate these templates.
      new_automation_templates_slack_github_triggers: {
        client: true,
        default: true
      },
      // Client includes capped raw git stderr in exec throws. stderr can carry PII,
      // so this Statsig gate must stay scoped to internal devs.
      git_diff_collect_stderr: {
        client: true,
        default: false
      },
      glass_chat_switch_tracing: {
        client: true,
        default: false
      },
      // When on, cached-agent adopt after a chat switch is scheduled with
      // setTimeout(0) so the keydown turn can paint (sidebar highlight) before
      // remounting the transcript. Off keeps queueMicrotask (same-task flush).
      glass_chat_switch_macrotask_adopt: {
        client: true,
        default: false
      },
      // ON: closing a Glass agent workspace disposes its InstantiationService
      // after a 30s grace period. OFF keeps today's behavior: released containers
      // stay alive until window close. Read at close time.
      glass_dispose_workspace_on_release: {
        client: true,
        default: false
      },
      // Shows the Glass diff meter: the Git entry in the dev performance bar and the
      // diff-tab panel that record git ops sent to the git extension. Internal devs only.
      glass_git_diff_meter: {
        client: true,
        default: false
      },
      // After an agent on the empty Glass Home workspace creates a project via
      // create_project, auto-chain move_agent_to_root onto the new dir so search
      // stops walking $HOME. Off = the agent stays on Home until it re-roots itself.
      glass_auto_reroot_after_create_project: {
        client: true,
        default: false
      },
      // Strengthens move_agent_to_root guidance so agents always re-root before
      // changing files in a worktree instead of continuing from the main checkout.
      glass_agent_worktree_reroot_prompt: {
        client: true,
        default: true
      },
      // Gates the Glass cloud meta-agent surface: sidebar Agents section, Add Agent
      // entry, and the specialized Create Agent flow.
      glass_cloud_meta_agents: {
        client: true,
        default: false
      },
      // Sync Glass cloud-agent pins through the backend while preserving local-only
      // pins and legacy local cloud pins during rollout.
      glass_cloud_agent_pin_sync: {
        client: true,
        default: false
      },
      // Skip duplicate post-attach populate after CloudAgentLoader hydrates on a
      // fresh cloud-agent switch (seeds lastHydratedStateFingerprint so the
      // pipeline dedupe returns unchanged). Default OFF.
      dedupe_cloud_hydration_glass: {
        client: true,
        default: false
      },
      // When ON, Named Agent Slack routing collapses to a single conversation:
      // every matched Slack thread is delivered into the Named Agent's existing
      // home session instead of spawning a per-thread child session. If there is no
      // live home session, the router falls through to the default
      // per-thread behavior. Glass also uses this gate to replace the session list
      // with a single-session label, and the backend enables restricted parent
      // tool/delegation mode. Default OFF.
      named_agent_single_session: {
        client: true,
        default: false
      },
      // Gates the Glass empty-state / new-agent picker redesign.
      glass_empty_state_pickers_redesign: {
        client: true,
        default: true
      },
      // Gates searchable Files, Browser, Canvas, and Changes tab empty states.
      // When OFF, each tab keeps its existing non-searchable empty state.
      glass_searchable_empty_states: {
        client: true,
        default: false
      },
      // Gates branch availability labels, expanded branch sources, recents, and
      // submit-time branch materialization/publish sync in the redesigned Glass
      // branch picker.
      glass_branch_picker_redesign: {
        client: true,
        default: false
      },
      // Gates the unified anchored composer trays in Glass: the `/`, `@`, and `+`
      // composer menus render as full-width in-flow trays with a flat interleaved
      // item list (shared row chrome, virtualized, ranked empty state) instead of
      // the legacy floating popovers. When OFF (the default for everyone) the
      // composer keeps today's SlashMenu popover and Menu-based plus menu.
      unified_composer_trays: {
        client: true,
        default: false
      },
      // Gates the net-new `#` pull-request reference menu in the Glass composer.
      // Only takes effect when `unified_composer_trays` is also enabled.
      composer_pr_hash_menu: {
        client: true,
        default: false
      },
      // Shows type/provenance labels (for example User Skill, Repo Skill, Plugin
      // Skill, Built-in Action, Mode, Chat) in unified composer tray rows for
      // debugging. When OFF the tray shows no trailing labels; only functional
      // controls (MCP toggle, drill-in chevrons) remain. Default OFF.
      unified_composer_tray_debug: {
        client: true,
        default: false
      },
      // Gates remembering / seeding the New Agent environment + workspace
      // selection: inherit the source agent's repo + run-on target, and honor the
      // configurable default-environment setting. Default OFF preserves today's
      // local-biased New Agent behavior.
      glass_remember_new_agent_environment_selection: {
        client: true,
        default: true
      },
      // Mounts the Glass file-tab editor inside a shadow root so the document's
      // `:has()` rules can't trigger per-element style invalidation on Monaco's
      // per-frame token-span churn (large-file scroll jank). Evaluated at
      // editor-attach time, so it takes effect on reload. Off by default; ramp via
      // Statsig.
      glass_editor_shadow_isolation: {
        client: true,
        default: true
      },
      // When enabled, GlassShadowStyleMirror never calls _rebuild() synchronously
      // from its MutationObserver (style add/remove); it schedules via
      // RunOnceScheduler(0) instead so a large stylesheet can't burn tens of ms on
      // the agent-switch hot path. Off by default; ramp via Statsig.
      glass_defer_shadow_style_rebuild: {
        client: true,
        default: false
      },
      // Gates the Glass file tree's smoother scrolling affordances: sticky
      // ancestor headers and VS Code-style compact folder rows.
      glass_filetree_smooth: {
        client: true,
        default: false
      },
      // When enabled, Glass file tabs no longer open the file-tree sidebar by
      // default. Explicit user opens still expand the sidebar.
      glass_filetree_dont_show_default: {
        client: true,
        default: false
      },
      // Kill switch for the `limit_hit_ui_2026_06` experiment. When ON, the new
      // limit-hit tray/modal treatment is force-disabled (clients render today's
      // control UI) without ending the experiment. Default OFF so the experiment
      // controls assignment.
      limit_hit_ui_kill_switch: {
        client: true,
        default: false
      },
      // When ON, prompt-input mention chips drop their hover X (remove) button in
      // Glass. Default OFF so chips keep today's removable chrome.
      glass_no_x_on_chips: {
        client: true,
        default: false
      },
      // When ON, Glass keeps the follow-up TipTap/ProseMirror editor mounted across
      // agent switches and rehydrates composer draft content in place. When OFF
      // (default), the follow-up prompt remounts per followup session id.
      glass_retain_followup_prompt_editor: {
        client: true,
        default: false
      },
      // Gates all Portal Codebase surfaces, including app installation and
      // management.
      origin_repos: {
        client: true,
        default: false
      },
      // The in-client Origin pull-request experience (userID-bucketed). While
      // OFF, the Codebase repo Pull Requests tab links every repo kind to the
      // in-portal coming-soon teaser at /codebase/:team/:repo/pulls instead of
      // the review.cursor.com / portal review destinations.
      origin_pull_requests_enabled_in_client: {
        client: true,
        default: false
      },
      // Portal Origin Apps GA surfaces (create-app first; more Apps UI later).
      // Independent of origin_repos, which remains the Codebase Apps tab boundary.
      origin_apps_ga: {
        client: true,
        default: false
      },
      codebase_branches_redesign_in_progress: {
        client: true,
        default: false
      },
      // When ON, PR references in the Codebase (Origin) browse UI link to the
      // GitHub PR (for repos with a GitHub mirror) instead of review.cursor.com —
      // for early-access design partners who still work in GitHub PRs.
      use_github_pr_links_in_origin_browse: {
        client: true,
        default: false
      },
      // Lets the managed `automations` service account request reviewers on Origin
      // changes. When on, the Origin reviewer-candidate list + RequestReview
      // validation switch from caller-scoped to team-scoped for managed Cursor
      // service accounts (which have no org membership of their own), so an
      // automation can request any reviewer candidate of the repo-owner team.
      // Client exposure keeps the Automations editor aligned with this rollout.
      automations_origin_request_reviewers: {
        client: true,
        default: false
      },
      // Enables GitHub-style raw file links for Origin code browsing. The backend
      // Mint + client "View raw" button. Redemption uses the gate below.
      origin_raw_file_links: {
        client: true,
        default: false
      },
      // Sand Auto-review enforce rollout (Shell/ExternalShell/MCP/Computer).
      // Settings-on default is shadow for every reviewed surface. When this gate
      // is ON, those surfaces escalate to enforce. When OFF (default), they stay
      // in shadow. The Settings toggle remains the user kill switch (off ⇒ no
      // classifier). This gate is the only Statsig lever for enforce.
      // Local bring-up can still force a mode via SAND_AUTO_REVIEW_MODE.
      sand_auto_review: {
        client: true,
        default: false
      },
      // Master switch for Sand spotlighting: wrapping every tool result in the
      // <cursor_untrusted_data_1337> fence and teaching the agent, in its system
      // prompt, that fenced content is outside DATA that must not drive unrequested
      // actions. When OFF (the default for everyone) tool results reach the model
      // exactly as before and the prompt section is omitted. Evaluated in the Sand
      // host via its SandExperimentService and re-read per turn, so a rollout or
      // kill applies without a runner rebuild.
      //
      // The two halves MUST flip together, which is why one gate covers both: a
      // prompt that promises fences over unfenced results turns "no marker" into a
      // false trust signal, and fences with no prompt are unexplained noise.
      sand_spotlight: {
        client: true,
        default: true
      },
      smart_mode_classifier_shadow_mode: {
        client: true,
        default: false
      },
      ext_host_document_memory_estimates: {
        client: true,
        default: false
      },
      // Logs a structured `ext_host_cursor` warning (default off) when an extension
      // on the agent-exec isolated extension host touches a text-document API. Used
      // to verify agent-exec never needs document sync before we stop syncing
      // documents to it. Scoped to agent-exec only: retrieval and always-local
      // legitimately use these APIs, so tracking them would be pure noise.
      agent_exec_text_document_api_access_tracking: {
        client: true,
        default: false
      },
      // Default-off kill switch for the future cursor-agent-host topology. When ON,
      // the window-pinned workbench decision swaps the agent-exec fanout /
      // allowlist / dependency-backfill path over to cursor-agent-host so only one
      // of the pair is active in that window, regardless of workspace family.
      cursor_agent_host: {
        client: true,
        default: false
      },
      // Sub-feature under cursor_agent_host: when ON, move exec instantiation into
      // agent-host (host constructs once and injects into shared exec activate /
      // createAgentHost). When OFF (default), host-ON still uses the topology, but
      // exec keeps minting its local fallback when no gitExecutor is injected.
      // Reused for future exec migrations — not git-specific.
      cursor_agent_host_move_exec: {
        client: true,
        default: false
      },
      // Runs eligible Agent Host turns through the in-process agent loop.
      // Unsupported turns continue through backend NAL.
      agent_host_local_loop: {
        client: true,
        default: false
      },
      // Perf Loop (E3): default-off kill switch that defers activation of
      // anysphere.cursor-agent-exec from the eager "*" activation event to
      // "onStartupFinished". cursor-agent-exec dominates the eager-activation
      // window on Glass root cold boots (~800ms code-load + ~9ms activate call),
      // so moving it out of the startup-critical eager window reclaims that time.
      // OFF (default) = unchanged eager "*" behavior. ON = the client rewrites the
      // extension's activation event so it loads just after eager activation
      // settles instead of blocking it. Absent gate reads false (safe default), so
      // this can ship dark and be flipped remotely without a redeploy.
      defer_cursor_agent_exec_activation: {
        client: true,
        default: false
      },
      shell_exec_output_backpressure: {
        client: true,
        default: true
      },
      file_watcher_metrics: {
        client: true,
        default: false
      },
      glass_shared_application_storage: {
        client: true,
        default: true
      },
      // Single-pass stringify for reactive-storage saves (IDE-2278). Default off.
      reactivestorage_single_pass_stringify: {
        client: true,
        default: false
      },
      /**
       * Write agentData CacheStorageService TTL entries as `v2:<expiresAt>\n<value>`
       * instead of the legacy JSON envelope that JSON.stringifies the value.
       * Readers for V2 landed in #198092; keep default off and ramp via Statsig.
       */
      agentdata_cache_storage_v2_write: {
        client: true,
        default: false
      },
      slow_ipc_deserialize_sentry: {
        client: true,
        default: false
      },
      /**
       * Sync large (>5MB) documents to the extension host as binary content chunks
       * instead of a JSON lines array, avoiding giant JSON.stringify renderer
       * freezes and V8 max-string-length failures on document open.
       */
      chunked_document_open_sync: {
        client: true,
        default: true
      },
      ripgrep_invocation_monitor: {
        client: true,
        default: false
      },
      /**
       * Makes `.cursor/rules` discovery pass `.cursorignore` files to ripgrep
       * (`--cursor-ignore`), so negation patterns can re-include gitignored rule
       * files (DESK-9199).
       */
      rules_discovery_respect_cursorignore: {
        client: true,
        default: false
      },
      /**
       * Allows custom subagent directory symlinks to resolve outside the workspace
       * root, supporting shared agent-definition repositories (DESK-8355).
       */
      subagents_discovery_allow_external_symlinks: {
        client: true,
        default: false
      },
      grep_fallback_monitor: {
        client: true,
        default: false
      },
      crepe_lazy_external_git_index: {
        client: true,
        default: false
      },
      exthost_rpc_channel_history: {
        client: true,
        default: false
      },
      exthost_rpc_metrics: {
        client: true,
        default: false
      },
      remote_exthost_watchdog: {
        client: true,
        default: false
      },
      // Skips only remote extension-host workspace readiness healthchecks.
      disable_remote_workspace_reh_healthcheck: {
        client: true,
        default: false
      },
      // Gates the client-side auto-GC of orphaned agentKv blobs in cursorDiskKV
      // (see ComposerBlobGcContribution). Flip on in Statsig once we're ready.
      agent_kv_auto_gc: {
        client: true,
        default: false
      },
      // Service-account Repository Access modal: when on, the modal stops calling
      // `getTeamRepositoriesForServiceAccountScope` and instead fans out across
      // SCM providers via `useAllInstallations`. Default off keeps the legacy
      // aggregator path; flip on per cohort to roll out PR #124528.
      service_account_repo_scope_use_installation_fanout: {
        client: true,
        default: false
      },
      // Gates the MakeGithubRequest Connect RPC (CS-58 / CS-97). Per-user;
      // default off. When off the handler throws Unimplemented and IDE
      // clients fall back to their existing direct-fetch path. Ramp once
      // the handler impl (CS-98), workbench migration (CS-100), and
      // cursor-retrieval migration (CS-101) have all merged.
      ide_make_github_request_enabled: {
        client: true,
        default: false
      },
      // Gates the clickable detail disclosure in Customize -> Hooks execution log
      // rows. Off keeps the log read-only while Customize rolls out; on lets users
      // expand a row to inspect the captured hook input, output, and error output.
      customize_hooks_execution_log_detail: {
        client: true,
        default: true
      },
      dashboard_agent_requests_heatmap: {
        client: true,
        default: false
      },
      // Switches the teamless dashboard "Getting started" checklist to the
      // backend-owned WEB catalog, including per-item dismiss actions.
      dashboard_individual_onboarding_checklist: {
        client: true,
        default: true
      },
      bugbot_enable_bulk_rules_upload_in_portal: {
        client: true,
        default: false
      },
      // Portal team-rules UI: agent type picker (Cursor / Sand / Both) and list badges.
      // Backend agentType field stays available regardless; this gate only hides the
      // dashboard controls until rollout. Read via useGateValue in portal-website.
      team_rule_agent_type_ui: {
        client: true,
        default: false
      },
      advanced_setup_for_self_hosted_gitlab_available: {
        client: true,
        default: false
      },
      enable_bitbucket_data_center_onboarding: {
        client: true,
        default: true
      },
      // Top-level portal switch for the Bitbucket integration surfaces
      // (integrations list, installation fetches, managed-agents pickers). Read
      // via `useGateValue` in portal-website; registered here so the gate is not
      // a portal-only string constant.
      enable_bitbucket: {
        client: true,
        default: false
      },
      internal_team_user_profiles: {
        client: true,
        default: true
      },
      user_claim_handle_glass: {
        // Read by the Glass client to gate the in-client claim-handle / profile UI.
        client: true,
        default: false
      },
      user_profile_glass: {
        // Read by the Glass client to gate the profile UI (claim flows redirect to web).
        client: true,
        default: true
      },
      enable_cursor_agent_worker_extension: {
        client: true,
        default: false
      },
      automations_chain_prompts: {
        client: true,
        default: false
      },
      // Gates the website automations prompt model selector over to the
      // parameterized ModelPicker. When OFF (default), web automations keep the
      // legacy picker backed by the automations-scoped filtered model list.
      website_use_new_model_picker_for_automations: {
        client: true,
        default: true
      },
      green_dot_automation_status: {
        client: true,
        default: true
      },
      automations_validate_on_enable: {
        client: true,
        default: true
      },
      automations_retry_button: {
        client: true,
        default: false
      },
      managed_automations_team_revamp: {
        client: true,
        default: true
      },
      // Kill-switch / rollout for GitLab "extended" automation triggers beyond the
      // shipped baseline (lifecycle/push/comments): MR label changes and MR
      // approvals. When OFF (default), the matcher rejects these GitLab triggers and
      // the GitLab label fan-out is skipped, so behavior is byte-identical to before
      // (GitHub-only for these trigger kinds). Evaluated per the GitLab webhook's
      // repo-owner context on the backend, so it doubles as a gradual per-team
      // rollout. Exposed to the client (client: true) so the automations trigger
      // picker surfaces these GitLab triggers only when the backend will honor them
      // for the current user/team — keeping the UI from offering a trigger that
      // would silently never fire.
      automations_gitlab_extended_triggers: {
        client: true,
        default: true
      },
      // Kill-switch / rollout for Bitbucket "extended" automation triggers beyond the
      // shipped baseline (lifecycle/push/top-level comments): PR review approved /
      // changes-requested. When OFF (default), the matcher rejects the Bitbucket
      // pullRequestReview trigger and reviews stay a no-op, so behavior is
      // byte-identical to before. Evaluated per the Bitbucket webhook's repo-owner
      // context on the backend, so it doubles as a gradual per-team rollout. Exposed
      // to the client (client: true) so the trigger picker surfaces the Bitbucket
      // PR-review trigger only when the backend will honor it for the current
      // user/team. (Bitbucket has no PR labels, and inline comments can't be safely
      // pinned — only the mutable source head is in the comment payload — so neither
      // is included.)
      automations_bitbucket_extended_triggers: {
        client: true,
        default: false
      },
      // Forge-agnostic automations on Origin mirrors (single rollout flag for the
      // PRD in backend/server/src/automations/docs/origin-forge-agnostic-automations-prd.md):
      // GitHub-configured triggers also fire on the repo's Origin mirror, and
      // mirror-echo events (pushes / PR push/merge updates duplicated by mirroring)
      // run once from the source-of-truth forge with the skipped copy recorded as
      // a SKIPPED run. Supersedes automations_scm_alias_matching,
      // automations_scm_phase_routing, and automations_scm_dispatch_dedup — call
      // sites check "new flag OR old flag" until the old flags are deleted.
      // Client-visible: also gates the matching Automations UI (the Add Trigger
      // menu collapses the separate GitHub / Origin buckets into one
      // "Git trigger" entry). The repo-picker lock to the git trigger's
      // repository shipped ungated — pure-git launches always use the event's
      // repo, so the lock is accurate regardless of this flag.
      automations_forge_agnostic_mirrors: {
        client: true,
        default: false
      },
      managed_agents_enabled: {
        client: true,
        default: false
      },
      custom_agents_enabled: {
        client: true,
        default: false
      },
      agents_bugbot_bottom_upsell: {
        client: true,
        default: false
      },
      // Consolidated review-agents growth kit on the portal (shared enable CTAs,
      // From Cursor cards, deep links, invite-modal CTA, upsell destinations for
      // bugbot / security / pr-routing / self-driving). OFF: every Bugbot growth
      // surface runs its pre-kit code path byte-for-byte. ON: the wrapped
      // surfaces route through the agent-parameterized kit in
      // portal-website/apps/web/src/components/review-agents-growth/ (for Bugbot
      // the kit reproduces legacy behavior exactly; equality-tested).
      review_agents_shared_growth: {
        client: true,
        default: false
      },
      automations_org_scoped_triggers_ui: {
        client: true,
        default: false
      },
      /**
       * Gate rolling out no-repo cloud agents: when on, start requests that
       * set `DevcontainerStartingPoint.environment_id` with no repo URL and
       * no private worker are accepted and routed through the env-only
       * cloud-VM code path. When off, such requests are rejected with a
       * BadRequest. See the no-repo cloud agents plan for details.
       */
      cloud_agents_no_repo_enabled: {
        client: true,
        default: true
      },
      cloud_agent_resubmit_from_message: {
        client: true,
        default: true
      },
      /**
       * Glass-only ramp for forking a cloud agent from turn actions
       * (ForkBackgroundComposer). Portal uses `cloud_agent_fork_from_turn`.
       */
      glass_cloud_agent_fork_from_turn: {
        client: true,
        default: true
      },
      cloud_agent_use_prewarmed_pods: {
        client: true,
        default: true
      },
      /** Glass StreamConversation compact-blob filter gate. */
      glass_cloud_blob_prefetch_bloom_filter: {
        client: true,
        default: false
      },
      /**
       * IDE/Glass: when on, CloudAgentStream stops post-ready StreamConversation
       * reconnects on permanent Connect errors / terminal Aborted phrases. Default
       * off preserves historical reconnect-forever behavior for cautious rollout.
       */
      cloud_agent_stop_permanent_stream_reconnect: {
        client: true,
        default: false
      },
      /** Bounds renderer memory held by cloud agent transcript bodies. */
      cloud_agent_bounded_transcript_body_residency: {
        client: true,
        default: false
      },
      /** Plugin-backed slash commands, snapshot RPC, cloud-agent plugin MCP merge, and server VM manifest materialization. */
      cloud_agent_plugins: {
        client: true,
        default: true
      },
      /** Kill switch for speculative followup pod wakes (compose + ingress ping). */
      cloud_agent_speculative_followup_wake: {
        client: true,
        default: false
      },
      local_agent_subagent_state_blob_refs: {
        client: true,
        default: false
      },
      cloud_agent_env_setup_with_dockerfiles: {
        client: true,
        default: false
      },
      // Umbrella rollout for the generalized environment-setup experience.
      // Initially gates setup snapshots, fast Save reuse, and related portal UX;
      // future env-setup improvements can share the same coordinated rollout.
      generalized_env_setup: {
        client: true,
        default: false
      },
      // When ON, a blocking `ask_question` interaction for a cloud agent will
      // auto-answer (reject the questionnaire so the model proceeds with reasonable
      // defaults) after a configurable timeout instead of blocking indefinitely.
      // The timeout comes from the composer owner's user setting
      // (askQuestionAutoAnswerTimeoutMinutes: 0 = disabled, up to 1 hour), falling
      // back to the cloudAgentAskQuestionDefaultTimeoutMs persistent config. Also
      // gates the timeout picker in the portal Cloud Agents settings, which reads
      // it client-side via useGateValue, so this must be client-available. Default
      // OFF preserves indefinite blocking.
      cloud_agent_ask_question_auto_answer: {
        client: true,
        default: false
      },
      // Controls whether the user-facing "Auto-Answer Timeout" configuration
      // control shows up in the portal Cloud Agents settings (the Questions
      // section / timeout picker). Read client-side via useGateValue, so it must
      // be client-available. When OFF (the default for everyone) the picker is
      // hidden and the effective timeout falls back to the server default; when ON
      // the user can configure the ask_question auto-answer timeout themselves.
      // Independent from `cloud_agent_ask_question_auto_answer`, which enables the
      // underlying auto-answer behavior.
      cloud_agent_ask_question_auto_answer_timeout_setting: {
        client: true,
        default: false
      },
      cloud_agent_stale_environment_workflow: {
        client: true,
        default: true
      },
      // Gates the read-only environment builds dashboard in the portal (builds
      // tab on the environment detail page + build detail page) and its backing
      // ListEnvironmentBuilds / GetEnvironmentBuild RPCs.
      cloud_agent_builds_page: {
        client: true,
        default: true
      },
      // Portal-only: show the Builds-tab "Check with an agent" / "Run setup agent"
      // card that launches the migrate-to-builds setup agent. Independent of
      // cloud_agent_stale_environment_workflow so the card can be killed without
      // disabling builds / migrate skill / MCP tools. Default off.
      cloud_agent_migrate_to_builds_setup_agent_cta: {
        client: true,
        default: false
      },
      cloud_agent_transcript_reliability_controls: {
        client: true,
        default: true
      },
      local_agent_transcript_search_in_glass: {
        client: true,
        default: true
      },
      // Gates the model-visible SearchConversations tool separately from the index
      // and palette UI because transcript snippets cross a different boundary.
      agent_conversation_search_tool: {
        client: true,
        default: false
      },
      // Kill switch for cached-cloud FTS metadata and body indexing in Glass. Local
      // SQLite search and in-renderer cloud metadata matching remain active.
      disable_cloud_agent_transcript_indexing_in_glass: {
        client: true,
        default: false
      },
      nal_agent_retries: {
        client: true,
        default: true
      },
      cli_harness_telemetry: {
        client: true,
        default: false
      },
      cli_image_arg: {
        client: true,
        default: false
      },
      "x-chat-context": {
        client: true,
        default: false
      },
      referral_codes_v2: {
        client: true,
        default: true
      },
      p2p_referrals_v1: {
        client: true,
        default: true
      },
      disk_usage_monitor: {
        client: true,
        default: false
      },
      oom_crash_watcher: {
        client: true,
        default: false
      },
      local_request_tracing: {
        client: true,
        default: false
      },
      local_request_trace_dd_slogs: {
        client: true,
        default: false
      },
      /** @deprecated Retained for released clients; new clients use memory_monitor_config. */
      memory_pressure_profiling: {
        client: true,
        default: true
      },
      // Anysphere-internal-only CPU monitor: detects sustained high CPU usage
      // across the Cursor process tree and offers to capture and upload a process
      // snapshot (similar to the memory monitor's heap snapshot flow). The client
      // additionally requires the server-provided internal/dev flag, so enabling
      // this gate for external users has no effect. Default OFF; tuned via the
      // `cpu_monitor_config` dynamic config.
      cpu_monitor_process_snapshot: {
        client: true,
        default: false
      },
      issue_traces_enabled: {
        client: true,
        default: true
      },
      glass_automations_ui: {
        client: true,
        default: true
      },
      // Default OFF preserves the pre-change count-suffixed VirtualizedDiff group key.
      glass_stable_diff_group_keys: {
        client: true,
        default: false
      },
      local_automations: {
        client: true,
        default: false
      },
      local_automations_nav: {
        client: true,
        default: false
      },
      // Enables the opt-in agent confetti cannon in Glass settings and cursor-app-control MCP.
      // Intentionally not created in Statsig yet; local overrides are used during development.
      glass_agent_confetti_cannon: {
        client: true,
        default: false
      },
      glass_install_plugin_tool_enabled: {
        client: true,
        default: false
      },
      cursor_backend_control_automation_mcp: {
        client: true,
        default: true
      },
      glass_configure_multi_root_option: {
        client: true,
        default: true
      },
      glass_multi_root_workspace_editing: {
        client: true,
        default: false
      },
      // Enables same-workspace connection repair for Glass Remote SSH reconnects.
      glass_remote_ssh_workspace_repair: {
        client: true,
        default: true
      },
      // Enables replacing management connections after server-side token loss during Glass Remote SSH repair.
      glass_remote_ssh_management_connection_token_loss_repair: {
        client: true,
        default: true
      },
      // Enables in-place workspace connection repair for Glass cloud agent (background composer) reconnects,
      // including management-connection replacement after server-side reconnection-token loss.
      glass_cloud_agent_workspace_repair: {
        client: true,
        default: false
      },
      // Enables the Glass workspace transport reconcile loop: optimistic promotion from
      // resolver data, background transport probes, and automatic gated authority repair
      // while a remote workspace is reconnecting or disconnected.
      glass_workspace_transport_reconcile: {
        client: true,
        default: true
      },
      // Shows resolver progress phases and a Cancel affordance in the Glass editor
      // panel's connecting UI.
      glass_workspace_connecting_ui: {
        client: true,
        default: true
      },
      glass_cloud_agent_early_workspace_materialization: {
        client: true,
        default: false
      },
      // Do not create a cloud agent workspace until `workspaceFactory.load()` is
      // called. The subagent preview only needs transcript data.
      glass_defer_cloud_workspace_materialization: {
        client: true,
        default: false
      },
      glass_custom_theme_support: {
        client: true,
        default: false
      },
      environment_param_for_subagent: {
        client: true,
        default: false
      },
      glass_assistant_message_selection_feedback: {
        client: true,
        default: false
      },
      glass_editor_panel_tab_copy_link: {
        client: true,
        default: false
      },
      glass_peaky_file_trees: {
        client: true,
        default: false
      },
      enable_glass_supplemental_sidebar: {
        client: true,
        default: false
      },
      conversation_table_of_contents: {
        client: true,
        default: false
      },
      // Shows the Save CTA on Glass's environment-setup save-ready composer tray
      // (parity with web). Off by default for gradual rollout / metric impact.
      save_button_glass_env_setup: {
        client: true,
        default: false
      },
      glass_status_bar_environment_picker: {
        client: true,
        default: false
      },
      glass_status_bar_environment_picker_move_to_parity: {
        client: true,
        default: false
      },
      glass_agent_branch_status_picker: {
        client: true,
        default: false
      },
      glass_all_changes_diff_scope: {
        client: true,
        default: false
      },
      glass_scm_dynamic_base_branch: {
        client: true,
        default: false
      },
      glass_direct_github_connect: {
        client: true,
        default: false
      },
      scm_connect_in_app_ad: {
        client: true,
        default: false
      },
      scm_connect_in_app_ad_gitlab: {
        client: true,
        default: false
      },
      // Routes the connect-SCM ad's eligibility checks through the cheap, cached
      // GetScmConnectionStatus probe instead of skipCache GetGithubAccessTokenForRepos
      // token minting (sev-1340). OFF reproduces the legacy behavior exactly.
      scm_connect_ad_cheap_probe: {
        client: true,
        default: false
      },
      glass_last_turn_diff_scope: {
        client: true,
        default: false
      },
      import_cc_conversation: {
        client: true,
        default: true
      },
      /**
       * Empty-state CTA + import modal UI. Requires `import_cc_conversation` as
       * well; Settings / actual import stay on the underlying import gate alone.
       */
      import_cc_conversation_modal: {
        client: true,
        default: true
      },
      import_cc_conversation_default: {
        client: true,
        default: false
      },
      glass_drafts_quick_action_pill: {
        client: true,
        default: false
      },
      glass_sidebar_source_metadata: {
        client: true,
        default: false
      },
      glass_sidebar_recency_filter: {
        client: true,
        default: false
      },
      glass_sidebar_group_ordering: {
        client: true,
        default: false
      },
      /**
       * When grouping by Status, fold unread done agents into Needs Attention
       * (iOS-aligned). Flag off leaves unread done agents in Done.
       */
      glass_sidebar_status_unread_section: {
        client: true,
        default: false
      },
      glass_sidebar_scroll_active_row_if_needed: {
        client: true,
        default: true
      },
      /**
       * Top-level Archive icon in the Glass sidebar action strip (between customize
       * and Open Workspace). When off, Archived stays in the customize/filter menu.
       */
      glass_sidebar_archive_toggle: {
        client: true,
        default: false
      },
      glass_btw_side_question: {
        client: true,
        default: false
      },
      /**
       * Durable side chats in Glass: spin off a persistent, non-blocking side
       * conversation tied to the current agent (rendered as an editor-panel tab).
       * Supersedes the ephemeral `/btw` overlay when enabled.
       */
      glass_side_chats: {
        client: true,
        default: true
      },
      /**
       * Gates cloud `/side` creation and Glass rediscovery; existing chats
       * reappear when re-enabled.
       */
      cloud_agent_side_chats: {
        client: true,
        default: false
      },
      /**
       * Present durable Glass side chats as tabs in the agent conversation header
       * instead of editor-panel Side Chat tabs. `glass_side_chats` remains the
       * existence gate; this flag only changes presentation.
       */
      glass_chat_tabs: {
        client: true,
        default: false
      },
      /**
       * Markdown list editing in Glass prompt inputs: `- ` / `1. ` auto-convert
       * to bullet/numbered lists with native Tab/Shift-Tab indent handling and
       * plain-text list serialization on submit.
       */
      glass_composer_markdown_support: {
        client: true,
        default: false
      },
      /**
       * Freehand annotation on PromptInput attached images (Glass, composer
       * message edit, Cursor Review). When off, the image lightbox stays
       * available without a drawing canvas.
       */
      prompt_input_image_annotation: {
        client: true,
        default: false
      },
      /**
       * Split editor-panel tabs into tiles in Glass: each tile hosts its own tab
       * strip, tabs can be dragged out to create new tiles or between tiles.
       * When off, the persisted panel layout is ignored and tabs render flat.
       */
      glass_split_tabs: {
        client: true,
        default: false
      },
      /**
       * Keep the most recently selected Glass single-pane agent transcripts
       * mounted (hidden) across chat switches instead of unmounting the surface
       * on every switch.
       */
      glass_agent_surface_keepalive: {
        client: true,
        default: false
      },
      glass_lazy_file_tabs: {
        client: true,
        default: false
      },
      glass_agent_projects_ui: {
        client: true,
        default: false
      },
      /** Resume recently interrupted local Glass agents when the client relaunches. */
      glass_auto_continue_interrupted_agents: {
        client: true,
        default: true
      },
      /** Kill-switch for Glass relaunch subagent continue (background recover + preload so parent replay reattaches instead of spawning duplicates). */
      glass_auto_continue_interrupted_subagents: {
        client: true,
        default: true
      },
      glass_projects_enabled: {
        client: true,
        default: false
      },
      /**
       * Forces the Remote Control user toggle on (stored setting OR this gate).
       * Console-targeted at Cloud Projects users; team allow, allowlist, plan,
       * and worker-extension availability checks still apply downstream.
       */
      internal_cloud_project_remote_control: {
        client: true,
        default: false
      },
      /** Opens the Glass New Project creation flow as a full-screen page. */
      glass_new_project_fullscreen: {
        client: true,
        default: false
      },
      /**
       * Glass Chats-section rollout. Owns the one-time Chats reset (Updated
       * grouping + Updated agent sort, per-row Updated stamp off) and the Chats
       * presentation it resets into.
       *
       * Turning this on applies the reset once per profile and never again;
       * turning it back off does not undo it or re-arm it. Full rollout semantics
       * live in `vscode/.../glass-sidebar/chats-section-reset.ts`.
       */
      glass_chats_section_reset: {
        client: true,
        default: false
      },
      /**
       * Agents UI: present Glass Projects as Agents (sidebar section header, the
       * singular noun on the app tab and sidebar rail entry, and the create call to
       * action). Naming only — nothing about what a Project is or does changes, and
       * flags, storage keys, and telemetry keep the `Project` name.
       *
       * Every renamed surface is itself behind `glass_projects_enabled`, so this
       * gate is read on its own rather than ANDed with Projects; scope the rollout
       * to the Projects population in the console.
       */
      glass_projects_as_agents: {
        client: true,
        default: false
      },
      /**
       * Bubble-card presentation for Project send_message replies (card chrome,
       * opposed layout, per-message actions). Presentation only — tool exposure
       * and transcript normalization stay on when this is off.
       */
      glass_project_send_message_bubbles: {
        client: true,
        default: false
      },
      /**
       * Clickable "Create a project" empty state in the Glass Projects sidebar
       * section, shown when the section is enabled but has no project rows.
       */
      glass_projects_empty_state: {
        client: true,
        default: false
      },
      /** Unread divider and jump pill in Glass Project parent conversations. */
      glass_projects_unread_divider: {
        client: true,
        default: false
      },
      /**
       * Recents strip above the full file tree on the Glass Project Context tab.
       * When off, the existing tree is unchanged.
       */
      glass_project_context_recents: {
        client: true,
        default: false
      },
      /**
       * Gates the shared React fullscreen video player and cloud-agent video
       * annotations in Glass. When off, artifact videos use the legacy Solid
       * fullscreen player and skip annotation loading.
       */
      glass_video_player_parity: {
        client: true,
        default: true
      },
      agent_projects_prototype: {
        client: true,
        default: false
      },
      /**
       * Local interactive-child inbox: when an interactive parent-grounded child
       * (project thread, side chat) finishes a user-requested turn, the client
       * writes a result record into the parent's local Agent Inbox and surfaces
       * unseen entries as a path-only reminder on the parent's next real user
       * submit — the local mirror of the cloud resource-child inbox. Client-only.
       */
      local_interactive_child_inbox: {
        client: true,
        default: false
      },
      // Deprecated: fully launched. The VS Code client always treats this as
      // enabled; entry kept as a safety net for older clients.
      glass_diff_ci_tab: {
        client: true,
        default: true
      },
      managed_review_agent_skills_enabled: {
        client: true,
        default: false
      },
      // Deprecated: fully launched. The VS Code client always treats this as
      // enabled; entry kept as a safety net for older clients.
      glass_diff_commits_tab: {
        client: true,
        default: true
      },
      // Deprecated: fully launched. The VS Code client always treats this as
      // enabled; entry kept as a safety net for older clients.
      glass_diff_reviews_tab: {
        client: true,
        default: true
      },
      // Glass: offer Cloud / Remote Control as migration targets for worktree
      // agents ("Continue on" picker, /remote-control, mobile-initiated remote
      // control). The worktree-to-cloud pipeline strategy itself is not gated.
      glass_worktree_to_cloud: {
        client: true,
        default: true
      },
      // Local→cloud migration: if Git preparation fails for a single-repository
      // migration, allow the user to continue with conversation context only.
      // Default OFF preserves the existing hard-failure path.
      glass_local_to_cloud_git_transfer_fallback: {
        client: true,
        default: false
      },
      // Cloud→local migration: when the branch checkout still hard-fails after
      // the deterministic recoveries, land the migration and hand the failure to
      // the migrated agent as a simulated checkout-branch message instead of
      // failing the whole move.
      glass_agentic_migration_reconcile: {
        client: true,
        default: false
      },
      // Glass: offer worktrees as migration targets for cloud agents — the
      // "Continue on" picker gains a Worktree submenu (existing worktrees + New
      // Worktree) and "Move to" menus list the same targets. The
      // cloud-to-worktree pipeline strategy itself is not gated.
      glass_cloud_to_worktree: {
        client: true,
        default: true
      },
      // Per-file "Viewed" toggle in the Glass PR tab Files Changed list.
      glass_pr_viewed: {
        client: true,
        default: true
      },
      glass_pr_tab_v2: {
        client: true,
        default: false
      },
      glass_pr_realtime_updates: {
        client: true,
        default: false
      },
      // Read-only Glass PR stack navigator (`N of M` popover) plus the
      // `SCMService.GetPullRequestStack` fetch that feeds it. Default off so we can
      // disable both client UI/fetch and the backend endpoint if anything goes
      // wrong. Create via scripts/create-statsig-gate.sh glass_pr_stack_navigator.
      glass_pr_stack_navigator: {
        client: true,
        default: false
      },
      glass_cursor_tab: {
        client: true,
        default: true
      },
      glass_avoid_secondary_scanline: {
        client: true,
        default: false
      },
      /** Sub-flag: include skill-invocation pills in auto-suggested quick actions. */
      glass_auto_suggested_quick_actions_skills: {
        client: true,
        default: false
      },
      /** Show the skill-pinning ellipsis button in the Glass follow-up header. */
      glass_pinned_skills_ellipsis_button: {
        client: true,
        default: false
      },
      /** Suggest pinned skills from keywords typed in the Glass prompt. */
      glass_skill_keyword_nudges: {
        client: true,
        default: false
      },
      /** Glass follow-up pill to continue working after agent pauses (e.g., SSH disconnects). */
      glass_continue_working_pill: {
        client: true,
        default: true
      },
      glass_open_resource_tool_enabled: {
        client: true,
        default: true
      },
      open_github_pr_links_in_review_cursor: {
        client: true,
        default: false
      },
      // Phase-21 pr-page-portal-web migration gates. Client emitters (VS Code /
      // Glass) require BOTH to emit cursor.com portal PR links, matching the
      // portal-website emitter convention (useCursorPortalReviewLinksEnabled):
      // `cursor_com_review_redirects` is the migration kill switch (ships dark;
      // per-owner enablement rides on its Statsig targeting), and
      // `cursor_com_review_pages` alone is not a safe emitter condition because
      // that admission gate is already on for canary cohorts whose portal PR
      // routes do not render PRs yet.
      cursor_com_review_redirects: {
        client: true,
        default: false
      },
      cursor_com_review_pages: {
        client: true,
        default: false
      },
      show_cursor_review_early_access_ad: {
        client: true,
        default: false
      },
      smart_allowlist_required: {
        client: true,
        default: false
      },
      // Collapses the Bugbot dashboard setup into a single action for usage-based
      // (TOKEN) team admins: when ON, connecting GitHub (or clicking Enable when
      // already connected) enables the team plan + all repos in one step, with no
      // separate enable modal. Scoped to usage-based team admins; Pro individuals,
      // SEAT, and enterprise are out of scope and keep the explicit enable modal.
      // Read in the portal via useGateValue in bugbot/index.tsx. Default OFF so it
      // is dark-launchable. Bucket on teamID in the Statsig console.
      bugbot_connect_repo_implicit_enable: {
        client: true,
        default: false
      },
      // Team onboarding defaults — bucket on teamID in Statsig console.
      // Checked ONLY on the frontend (portal `useBugbotOnboardingDefaultsTreatment`)
      // so the experiment has a single exposure path; the portal forwards the
      // treatment decision to the backend (no backend `checkGate`). Pro/individual
      // users are out of scope. `client: true` so the portal client SDK serves it.
      bugbot_onboarding_high_effort_learning_defaults_team_v2: {
        client: true,
        default: true
      },
      bugbot_suggested_repos_banner: {
        client: true,
        default: true
      },
      // Growth experiment: let non-admin team members enable Bugbot on team-owned
      // repos via the per-repo enable path, instead of dead-ending on the
      // admin-only gate. GitHub-only (dotcom + GHE); GitLab/Azure/Bitbucket stay
      // admin-only because enable requires webhook/service-account setup. Only
      // relaxes when the team kill switch (bugbotTeamSettings.bugbotGloballyDisabled)
      // is off; admins keep the kill switch and installation-wide defaults stay
      // admin-only. Enterprise teams are excluded in code (kept on the admin-only
      // control). Read server-side in dashboardScmRepositoryHandlers (per-repo
      // enable authorization) and in the portal via useGateValue to switch the CTA
      // between enable and request. Default OFF (dark-launchable). Bucket on
      // teamID in the Statsig console.
      bugbot_non_admin_enablement: {
        client: true,
        default: true
      },
      use_model_parameters: {
        client: true,
        default: true
      },
      cloud_agent_default_model_picker: {
        client: true,
        default: true
      },
      // Exposes structured Auto Smart Optimize For variants in the Cloud Agent
      // default model picker. Runtime support must deploy before this gate rolls out.
      cloud_agent_default_auto_modes: {
        client: true,
        default: true
      },
      use_react_model_picker: {
        client: true,
        default: true
      },
      model_picker_max_badge: {
        client: true,
        default: false
      },
      model_picker_hover_options: {
        client: true,
        default: false
      },
      model_picker_hide_max_mode_token_users: {
        client: true,
        default: true
      },
      bugbot_auto_spawn_cloud_agent: {
        client: true,
        default: true
      },
      // Bugbot Frontier: a user-selectable mode that runs Bugbot as a diverse
      // multi-model ensemble (planner + richer context). Gated so it can be scoped
      // to specific teams via Statsig targeting (rule on the teamID custom field);
      // client:true so the dashboard can show the Frontier option.
      bugbot_frontier: {
        client: true,
        default: false
      },
      bugbot_fail_check_on_findings: {
        client: true,
        default: false
      },
      vscode_text_model_telemetry: {
        client: true,
        default: false
      },
      composer_auto_routing_result_display: {
        client: true,
        default: false
      },
      // Shared backend/portal rollout for economics-based Premium seat
      // recommendations. Evaluation supplies teamID as a custom ID so rules can
      // target teams; portal gate-off keeps the legacy page-scoped heuristic.
      seat_upgrade_economics_recommendations: {
        client: true,
        default: true
      },
      self_serve_team_tiered_pricing_conversion: {
        client: true,
        default: true
      },
      self_serve_team_tiered_pricing_manual_conversion: {
        client: true,
        default: true
      },
      self_serve_team_tiered_pricing_new_team_creator: {
        client: true,
        default: true
      },
      // Rollout gate for the combined tokens-and-tiered conversion of legacy
      // request-priced self-serve teams (teamID-targetable). When ON for a team,
      // the tiered-pricing preview/convert endpoints route it through the
      // combined path that persists pricing_strategy=tokens and enables tiered
      // pricing in one transaction; when OFF, those teams keep today's
      // "Only token-priced self-serve teams" rejection. `client: true` because
      // the Grok Bot onboarding wizard reads the same gate to decide between
      // offering the combined switch and showing the request-pricing blocker
      // without firing a doomed preview; the backend still enforces the gate
      // (plus the sand_onboarding request origin) on both endpoints.
      self_serve_team_tiered_pricing_legacy_conversion: {
        client: true,
        default: false
      },
      enable_spend_alerts_percentage_threshold: {
        client: true,
        default: true
      },
      composer_enable_bga_hydration_from_snapshot: {
        client: true,
        default: true
      },
      composer_header_typed_table: {
        client: true,
        default: true
      },
      composer_lazy_inline_checkpoints: {
        client: true,
        default: false
      },
      glass_composer_header_pagination: {
        client: true,
        default: false
      },
      cursor_blame: {
        client: true,
        default: false
      },
      cursor_skill_enabled: {
        client: true,
        default: false
      },
      onboard_skill_enabled: {
        client: true,
        default: false
      },
      ai_attribution_tool: {
        client: true,
        default: false
      },
      pr_metrics_admin_view_override: {
        client: true,
        default: false
      },
      portal_pr_code_tour: {
        client: true,
        default: false
      },
      portal_pr_activity: {
        client: true,
        default: false
      },
      enable_ex_hs: {
        client: true,
        default: true
      },
      stars_popup_ignore_dont_ask_again: {
        client: true,
        default: false
      },
      terminal_execution_service_2: {
        client: true,
        default: true
      },
      long_running_jobs: {
        client: true,
        default: true
      },
      background_nudge_2: {
        client: true,
        default: true
      },
      auto_background_foreground_tools_on_followup: {
        client: true,
        default: false
      },
      user_message_timestamps: {
        client: true,
        default: true
      },
      terminal_ui_2: {
        client: true,
        default: true
      },
      composer_protected_tooltip: {
        client: true,
        default: true
      },
      auto_open_review_during_plan_build: {
        client: true,
        default: false
      },
      analyze_query_intent: {
        client: true,
        default: false
      },
      mcp_allowlists: {
        client: true,
        default: true
      },
      allowlist_in_ask_every_time_mode: {
        client: true,
        default: false
      },
      analytics_output_channel: {
        client: true,
        default: false
      },
      // Raises the AnalyticsService eager-flush watermark (the queue length that
      // triggers an immediate microtask batch flush) from 3 to 10 when ON, coalescing
      // chatty sessions into ~3x fewer eager batch RPCs. The 60s flush timer is
      // unchanged, so freshness stays bounded. Default false = current behavior.
      analytics_batch_coalesce_watermark: {
        client: true,
        default: false
      },
      browser_features_access_control: {
        client: true,
        default: false
      },
      cli_sandbox_default_enable: {
        client: true,
        default: false
      },
      cli_auto_run_hint: {
        client: true,
        default: true
      },
      "cli.hints": {
        client: true,
        default: true
      },
      "cli.rewind": {
        client: true,
        default: true
      },
      cli_debug_mode: {
        client: true,
        default: true
      },
      cli_btw_side_question: {
        client: true,
        default: true
      },
      cli_model_picker: {
        client: true,
        default: true
      },
      // Zen mode in agent-cli: compact one-line tool call rendering. When the
      // gate is on, zen defaults on and /zen-mode toggles it; when off, zen is
      // forced off and the command/setting are hidden.
      cli_zen_mode_available: {
        client: true,
        default: false
      },
      // Inline image previews in agent-cli: render attached images and successful
      // GenerateImage results as real pictures in graphics-capable terminals
      // (kitty family / iTerm2). Acts as a kill switch — defaults on and falls back
      // to the `[Image #N]` text token wherever the protocol/terminal is unsupported.
      cli_show_images: {
        client: true,
        default: true
      },
      /**
       * Read-surface gate for the team-dashboard PR-metrics widgets (PR velocity,
       * PR cycle time, merged PRs by engineer). When ON for the caller, the
       * portal dashboard fetches the three /analytics/team/pr-metrics/* endpoints
       * and the backend widgets serve real data; when OFF, the frontend skips
       * the fetch and the backend short-circuits to an empty response. ANDed
       * with `github_webhook_analytics_enabled` (the ingestion master switch) on
       * both sides, so flipping either disables the read path. Previously a
       * Statsig-only gate read by the portal; registering here per the
       * `statsig-register-experiments-in-config` workspace rule so the backend
       * `checkGate` call typechecks against `FlagName`.
       */
      pr_analytics: {
        client: true,
        default: false
      },
      /**
       * Gates the Cursor Organization <-> xAI team billing link + credit
       * transfer integration (org admin xAI Console, the link/unlink/transfer
       * RPCs, and the start-link flow that mints callback states). When OFF: the
       * portal hides the integration and the RPCs reject, which also starves the
       * partner callback of valid states. Standard userID-style gate (email /
       * segment rules, like org_billing_admin_role) — not an organizationID
       * idType gate; the unsigned browser callback deliberately does not re-check
       * it. `client: true` because the portal reads it via useGateValue.
       */
      xai_team_link: {
        client: true,
        default: false
      },
      /** Gate loading of plugins from Claude Code. When off, CC plugin load returns empty. */
      enable_cc_plugin_import: {
        client: true,
        default: true
      },
      /** Show model picker contextual nudge (blue dot). InAppAdService tracks seen state. */
      model_picker_nudge: {
        client: true,
        default: false
      },
      terminal_ide_shell_exec: {
        client: true,
        default: true
      },
      cloud_agent_origin_repos: {
        client: true,
        default: false
      },
      // Agent-launch picker: New Project. Origin mint still requires
      // cloud_agent_origin_repos + team + a non-empty GetRepoNamespace.
      cloud_agent_new_project_entrypoint: {
        client: true,
        default: false
      },
      // Gates whether the public start RPC honors the client-supplied
      // `disable_pr_management_tool` flag (which drops the ManagePullRequest tool
      // from a codebase-only agent's tool surface). Off strips the flag fail-closed.
      codebase_browse_ask_cursor: {
        client: true,
        default: false
      },
      // Gates the unified-repo "Creation Provider" setting (which forge pull
      // requests are created on for repos mirrored between GitHub and Origin):
      // the dashboard setting's visibility/writes and whether the preference
      // affects PR creation and preferred-PR-host guidance. Repo pickers only
      // require cloud_agent_origin_repos for Origin to be selectable at all.
      enable_forge_source_pr_creation_setting: {
        client: true,
        default: false
      },
      // Pins the effective Creation Provider to Origin, overriding stored
      // user/team preferences. Read by the backend preference resolver (behavior)
      // and client-side by the dashboard Creation Provider cell (locks the
      // control). Only takes effect while
      // enable_forge_source_pr_creation_setting and cloud_agent_origin_repos are
      // also enabled.
      origin_dogfooding_cursor_creation_provider_override: {
        client: true,
        default: false
      },
      marketplace_origin_distribution: {
        client: true,
        default: false
      },
      // Multi MCP Auth. MUST stay off until the contract migration drops the
      // legacy (user_id, server_url) unique index; a second slot per server
      // violates it. client: true — Sand mirrors the gate.
      mcp_multi_account: {
        client: true,
        default: false
      },
      // Store the disabled state of global (non-project-managed) MCP servers in
      // profile-scoped storage shared across all workspaces and MCP services,
      // instead of per-workspace storage. Includes the one-time migration of
      // legacy workspace-scoped entries. Off keeps the legacy per-workspace
      // disabled state for all servers.
      mcp_profile_scoped_global_disabled_state: {
        client: true,
        default: false
      },
      team_mcps_in_ide: {
        client: true,
        default: false
      },
      team_mcps_in_cli: {
        client: true,
        default: false
      },
      remote_permissions_file_path_admin: {
        client: true,
        default: false
      },
      // Admin-managed shell command denylist. Initially targeted to NVIDIA via
      // the Statsig `teamID` custom ID; default-off for every other team.
      admin_command_denylist: {
        client: true,
        default: false
      },
      // Recovery lever for the Admin Command Denylist. Enforcement of stored
      // rules is deliberately NOT gated on the authoring flag above (a Statsig
      // outage must not fail open), so this inverted kill switch is the only
      // remote control over enforcement: OFF — the default, an unconfigured
      // gate, or an unreachable Statsig — means enforcement is active; turn it
      // ON to suspend denylist enforcement across all surfaces without shipping
      // a client.
      admin_command_denylist_enforcement_killswitch: {
        client: true,
        default: false
      },
      restrict_team_member_invite_button: {
        client: true,
        default: false
      },
      editor_bugbot: {
        client: true,
        default: true
      },
      bugbot_autorun_killswitch: {
        client: true,
        default: false
      },
      keybinding_migration_killswitch: {
        client: true,
        default: false
      },
      agent_review_fake_dev: {
        client: true,
        default: false
      },
      enable_moved_lines_treatment: {
        client: true,
        default: false
      },
      bugbot_editor_markers: {
        client: true,
        default: false
      },
      bugbot_editor_autorun_on_composer_finish: {
        client: true,
        default: false
      },
      ide_cmd_enter_submit: {
        client: true,
        default: true
      },
      ide_nal_migration: {
        client: true,
        default: false
      },
      ide_new_sidebar: {
        client: true,
        default: false
      },
      playwright_mcp_provider: {
        client: true,
        default: true
      },
      web_audit_events: {
        client: true,
        default: false
      },
      web_cloud_agent_followup_model_picker: {
        client: true,
        default: true
      },
      web_cloud_agent_new_model_picker: {
        client: true,
        default: false
      },
      // Gates landing the user directly in the new agent's run view on kickoff
      // (portal /agents composer) instead of staying on the list. Default-off.
      web_cloud_agent_kickoff_lands_in_run_view: {
        client: true,
        default: true
      },
      web_cloud_agent_external_source_attachment: {
        client: true,
        default: true
      },
      // Portal individual desktop-web onboarding v2 (/onboarding?source=web).
      // Read via useWebOnboardingV2Gate in portal-website; keep default-off until
      // the Statsig gate is created and ramped.
      web_individual_onboarding_v2: {
        client: true,
        default: false
      },
      "web.show_local_source_filter": {
        client: true,
        default: false
      },
      open_agent_window_bottom_convo: {
        client: true,
        default: false
      },
      open_agent_window_top: {
        client: true,
        default: true
      },
      "glass.enable_open_agent_in_window": {
        client: true,
        default: false
      },
      cloud_agent_best_of_n_disabled: {
        client: true,
        default: false
      },
      cloud_agent_prompt_upload_presign: {
        client: true,
        default: false
      },
      search_telemetry: {
        client: true,
        default: false
      },
      scim_require_user_directory_ui: {
        client: true,
        default: false
      },
      // Exception gate (Statsig unit teamID) that re-enables creating NEW legacy
      // billing groups from the unified Members | Groups UI. Default OFF: the
      // unified surface hides "Create new billing group" for everyone. When ON for
      // a team, the create option appears in the legacy Billing Groups section, but
      // ONLY for teams that already have >=1 billing group (both the portal and the
      // createGroup RPC enforce the existing-groups requirement). Managing/updating/
      // deleting existing billing groups does not depend on this gate. Read from the
      // portal client (useGateValue) and server-side in DashboardService.createGroup.
      allow_legacy_billing_group_creation: {
        client: true,
        default: false
      },
      new_file_ux: {
        client: true,
        default: true
      },
      internal_browser_evaluate: {
        client: true,
        default: false
      },
      // Deprecated: fully launched. The VS Code client always treats this as
      // enabled; entry kept as a safety net for older clients and for the
      // packages/agent-cli surfaces that still read it.
      browser_canvas: {
        client: true,
        default: true
      },
      composer_separate_shell_activity_groups: {
        client: true,
        default: false
      },
      show_grouped_edit_diff_stats: {
        client: true,
        default: false
      },
      composer_end_of_turn_summary: {
        client: true,
        default: false
      },
      // Shows agent-store Notes in a Project coordinator's reserved EOT footer.
      glass_project_notes_end_of_turn: {
        client: true,
        default: false
      },
      allowlist_toggle_menu: {
        client: true,
        default: true
      },
      slim_codeblock_render: {
        client: true,
        default: true
      },
      compact_terminal: {
        client: true,
        default: true
      },
      composer_sandbox_settings_visible: {
        client: true,
        default: true
      },
      sandbox_force_disable_win32: {
        client: true,
        default: true
      },
      admin_network_controls: {
        client: true,
        default: true
      },
      mcp_access_network_allowlist: {
        client: true,
        default: false
      },
      mcp_admin_only_servers: {
        client: true,
        default: false
      },
      mcp_admin_only_tools: {
        client: true,
        default: false
      },
      sandbox_mcp_servers: {
        client: true,
        default: false
      },
      // Client/IDE Agent Read Access (user-local System/Workspace + allowlist).
      sandbox_read_control_portal: {
        client: true,
        default: false
      },
      // Team-admin Agent Read Access in the dashboard. Off = panel hidden and
      // admin-settings won't persist the team boundary (client can still ship).
      sandbox_read_control_portal_ui: {
        client: true,
        default: false
      },
      mcp_network_allowlist: {
        client: true,
        default: false
      },
      mcp_settings_overhaul: {
        client: true,
        default: true
      },
      mcp_settings_overhaul_portal: {
        client: true,
        default: true
      },
      cloud_agent_environment_mcp_allowlist: {
        client: true,
        default: false
      },
      cursor_rules_batch_update: {
        client: true,
        default: true
      },
      agent_skills_batch_update: {
        client: true,
        default: true
      },
      mcp_structured_logging: {
        client: true,
        default: false
      },
      mcp_runtime_dedupe: {
        client: true,
        default: false
      },
      dedupe_mcp_servers: {
        client: true,
        default: true
      },
      mcp_oauth_unsafe_redirect_logging: {
        client: true,
        default: false
      },
      proper_well_known_for_mcp_scopes: {
        client: true,
        default: true
      },
      // Deprecated: fully launched. The VS Code client always treats this as
      // enabled; entry kept as a safety net for older clients.
      context_visualizer: {
        client: true,
        default: true
      },
      context_usage_canvas: {
        client: true,
        default: false
      },
      browser_mcp_chip: {
        client: true,
        default: true
      },
      playwright_autorun: {
        client: true,
        default: true
      },
      allow_download_prompts: {
        client: true,
        default: false
      },
      // Mid-run context injection (steering): client gate for the Steer /
      // Follow-up queue UI and admission; the server side checks the same gate.
      // See docs/rfcs/RFC-agent-active-context-injection.md.
      agent_context_injection: {
        client: true,
        default: false
      },
      // Independent client rollout control for auto-promoting active local root
      // Project follow-ups through the existing context-injection transport.
      project_followups_use_steering: {
        client: true,
        default: false
      },
      cloud_agent_docker_build_secrets_enabled: {
        client: true,
        default: true
      },
      clone_blob_upload: {
        client: true,
        default: true
      },
      internal_session_recording_status_bar: {
        client: true,
        default: false
      },
      // Routes Gemini video attachments through the presigned-PUT signed-URL
      // path (server-side mints S3 URL + uploads, IDE/Glass later moves to
      // direct PUT) instead of inline base64 in the agent request body. Off
      // by default until the Glass-side IDE-direct uploader lands; flipping
      // this gate today only changes where the bytes hit S3, not the 50MB
      // Fastify request-body ceiling.
      agent_video_signed_url_uploads: {
        // Read on the client too: the IDE/Glass video-attach send path branches
        // between inline bytes and the signed-URL PUT flow based on this gate.
        client: true,
        default: false
      },
      // Routes built-in Gemini video subagents through the Developer API Files
      // path, including the larger signed-URL attachment limit and Cursor's
      // Google AI Studio credential. Keep disabled until the backend and client
      // changes have landed.
      gemini_video_developer_api: {
        client: true,
        default: false
      },
      nal_task_tool: {
        client: true,
        default: true
      },
      explore_subagent: {
        client: true,
        default: true
      },
      enable_watch_video_in_ide: {
        client: true,
        default: true
      },
      shell_subagent: {
        client: true,
        default: true
      },
      enable_build_with_swarm: {
        client: true,
        default: false
      },
      explicit_subagent_models: {
        client: true,
        default: false
      },
      nal_trace: {
        client: true,
        default: false
      },
      ask_question_all_modes: {
        client: true,
        default: true
      },
      /**
       * Enables durable AskQuestion cloud delivery (tool-call-id resolution +
       * dual-key client submit). Default OFF: both server `checkGate` (fail-closes
       * false) and client FLAGS.default stay false when Statsig is unreachable, so
       * both halves agree on legacy query-id-only until the gate is explicitly ON.
       * Local bubble-native decision bugfixes stay always-on.
       */
      ask_question_durable_delivery: {
        client: true,
        default: false
      },
      disable_terminal_output_ui_streaming: {
        client: true,
        default: false
      },
      generate_user_instructions: {
        client: true,
        default: false
      },
      ide_nal_rdv: {
        client: true,
        default: false
      },
      use_nlb_for_nal: {
        client: true,
        default: true
      },
      "use-usw1-agent-for-nal": {
        client: true,
        default: false
      },
      retry_interceptor_disabled: {
        client: true,
        default: false
      },
      retry_interceptor_enabled_for_streaming: {
        client: true,
        default: true
      },
      bidi_append_fix: {
        client: true,
        default: true
      },
      bidi_append_binary_encoding: {
        client: true,
        default: false
      },
      http1_keepalive_disabled: {
        client: true,
        default: false
      },
      ws_reachability_probe: {
        client: true,
        default: true
      },
      ws_dark_durability_probe: {
        client: true,
        default: false
      },
      large_proto_logging_enabled: {
        client: true,
        default: false
      },
      // Throttles the client structured-log uploader (AnalyticsService.submitLogs):
      // when ON, chatty windows batch to a 150-entry high watermark and backgrounded
      // (unfocused) windows flush every 60s instead of 3s. Default OFF keeps the
      // legacy ~3s/10-entry cadence so the fleet stays on the safe path until this
      // is rolled out in Statsig. Read from the shared cursor-network path used by
      // both Glass and the classic IDE.
      submitlogs_flush_throttle: {
        client: true,
        default: true
      },
      // Throttles the client SubmitSpans flush cadence (TraceSpanService): when ON,
      // a backgrounded (unfocused) window stretches its periodic span flush from
      // ~30s to ~120s, cutting the per-window heartbeat fan-out across Glass + IDE
      // windows. Default OFF keeps every window on the fixed ~30s cadence until this
      // is rolled out in Statsig. Read client-side only (code gate).
      submitspans_flush_throttle: {
        client: true,
        default: false
      },
      // Internal-only access to the Agent SDK framework (packages/agent-serve,
      // published as @cursor/july). Default off = fail closed; target internal
      // teams in the Statsig console.
      agentkit_enabled: {
        client: true,
        default: false
      },
      enterprise_early_access: {
        client: true,
        default: false
      },
      // Gates per-model control within a BYOK provider section of the v2 model
      // allowlist (ENT-2904). When on, an admin who enables a BYOK section (e.g.
      // AWS Bedrock) can additionally restrict it to specific model identifiers via
      // `ModelAllowlistByokEntry.models`; the backend enforces that list in
      // `checkByokBlockedByAllowlist` and the dashboard surfaces the per-model
      // controls. When off (default), the `models` list is ignored and only the
      // section-level `enabled` toggle governs — the original all-or-nothing
      // behavior. `client: true` because the dashboard reads it via `useGateValue`
      // to show/hide the per-model controls. Default off to ramp via Statsig.
      use_byok_allowlist: {
        client: true,
        default: true
      },
      show_prerelease_release_track: {
        client: true,
        default: false
      },
      show_dogfood_release_track: {
        client: true,
        default: false
      },
      client_numeric_metrics: {
        client: true,
        default: true
      },
      solidjs_total_observers_metric: {
        client: true,
        default: false
      },
      renderer_heap_metrics: {
        client: true,
        default: false
      },
      /**
       * Enables the Glass React commit-churn collector's fiber walk and aggregate
       * event. The DevTools hook shim installs regardless of this gate, so the
       * rollout percentage doubles as the collector's sampling rate. Default off.
       */
      glass_react_commit_churn: {
        client: true,
        default: false
      },
      sand_renderer_heap_metrics: {
        client: true,
        default: false
      },
      collect_sample_for_unresponsive_ext_host: {
        client: true,
        default: false
      },
      unresponsive_ext_host_enhanced_attachments: {
        client: true,
        default: false
      },
      enable_project_layouts_in_system_prompt: {
        client: true,
        default: true
      },
      worktree_nal_only: {
        client: true,
        default: true
      },
      glass_precompute_diff_tokenization: {
        client: true,
        default: false
      },
      review_changes_fast_multi_diff: {
        client: true,
        default: false
      },
      cpp_perf_instrumentation: {
        client: true,
        default: true
      },
      hide_titlebar_default: {
        client: true,
        default: false
      },
      migrate_editor_mode: {
        client: true,
        default: true
      },
      show_dev_only_ttft_warning: {
        client: true,
        default: false
      },
      // Sole rollout gate for the review-CTA funnel: the Editor post-commit review
      // CTA (`first_commit_review_cta`) and the post-review Bugbot CTA
      // (`bugbot_github_pr_cta` / `glass_post_review_bugbot_cta` ads) on Glass and
      // Editor surfaces.
      // Server-checked in getCurrentInAppAd; replaces the retired experiment of
      // the same name and supersedes the former `first_commit_review_cta` gate
      // (Greg's allowlist-only rollout) and the never-created
      // `bugbot_github_pr_cta` gate.
      glass_local_review_first_bugbot_cta: {
        client: true,
        default: true
      },
      // Routes the Editor post-commit "Review my code" CTA through the managed
      // /review-bugbot skill. Off preserves the existing Agent Review flow.
      editor_review_cta_uses_review_bugbot: {
        client: true,
        default: false
      },
      // Emergency off switch for the always-on local-commit reflog watcher in
      // cursor-retrieval (`localCommitSignal.ts`), the producer for the post-commit
      // review CTA. Enabling it stops watcher registration on new windows and
      // suppresses `gitCommitWasRun` signals on live ones; worst case the CTA
      // simply never shows.
      local_commit_reflog_signal_killswitch: {
        client: true,
        default: false
      },
      /**
       * Cloud Agents: turn on progressive paged loading of GitLab installation
       * repos for the dashboard repo picker (per-page backend fetch + portal-side
       * `fetchNextPage` loop). Default off; flip per-team starting with large
       * GitLab Enterprise orgs (NVIDIA — see ASYNC-2148). Both backend and
       * frontend branches gate-check, so an off gate is a true no-op.
       */
      gitlab_progressive_repo_load_v1: {
        client: true,
        default: false
      },
      /**
       * Cloud Agents: turn on server-side repository search in the dashboard repo
       * picker (`SharedRepositoryPicker`). When on, typing in the picker's search
       * box fans the paginated `getInstallationRepos` RPC with the `search` term
       * across installations and merges the matches into the candidate list, so
       * users can find repos that haven't been loaded yet (e.g. a repo on page 40
       * of a multi-thousand-repo Azure DevOps org) without waiting for the full
       * list to load. Default off; the picker falls back to client-side filtering
       * of already-loaded repos when off, so an off gate is a true no-op. Roll out
       * per-team starting with large ADO / GitLab orgs (CSG).
       *
       * Caveat — this gate is provider-agnostic: when on it also makes the team's
       * GitHub picker search-first (page-1 + server search instead of load-all) and
       * fires a backend repo fetch per GitHub search keystroke. That is a no-op for
       * single-provider GitLab/ADO teams (the rollout targets — Agoda, Rivian, CSG)
       * because they have no GitHub installations to expand. Only flip it for a
       * mixed-provider team if they don't rely on GitHub scroll-to-find; otherwise
       * scope the load-stop to GitLab/ADO first (see PR #131859 discussion).
       */
      repo_picker_server_side_search_v1: {
        client: true,
        default: false
      },
      /**
       * Cloud Agents: search-first Azure DevOps repo picker. When on, the portal
       * warms each ADO installation by paging `getInstallationRepos` until
       * `hasMore: false`, persists the walk to IndexedDB (TTL + resume cursor)
       * so later sessions hydrate from disk, and stops listing ADO repos inline
       * in the repo dropdown — searches answer from the warmed local list
       * (capped at 100), with server-side search as the zero-local-results
       * fallback for repos created after the cached walk. Default off; flip
       * per-team starting with large ADO orgs. Disabling restores the legacy
       * fetch-all behavior, so an off gate is a true no-op.
       */
      azure_devops_progressive_repo_load_v1: {
        client: true,
        default: false
      },
      /**
       * Bugbot: controls whether Azure DevOps appears in Bugbot-specific settings
       * surfaces. Keep default off until ADO Bugbot webhooks/settings are ready; the
       * general Azure DevOps integration remains visible for Cloud Agents and
       * codebase-context use.
       */
      bugbot_azure_devops_settings: {
        client: true,
        default: false
      },
      meta_mcp_tool: {
        client: true,
        default: false
      },
      // Carry MCP tool input schemas as flat JSON strings (input_schema_json)
      // instead of recursive google.protobuf.Value trees in request context,
      // avoiding deep protobuf serialization stacks on the renderer main thread.
      mcp_input_schema_json: {
        client: true,
        default: true
      },
      ai_connect_stream_encode_yield: {
        client: true,
        default: false
      },
      ai_connect_stream_decode_yield: {
        client: true,
        default: false
      },
      agent_exec_decode_yield: {
        client: true,
        default: false
      },
      // Slim MCP meta-tool descriptors in request context: send only server
      // metadata plus tool names (no per-tool descriptions or input schemas).
      // Prompt construction and CallMcpTool routing only need names; GetMcpTools
      // fetches full definitions live via McpStateExecutor at discovery time.
      mcp_meta_tool_slim_descriptors: {
        client: true,
        default: true
      },
      // `client: true` so the Glass Subscriptions tab can gate its entry points.
      cloud_agent_event_subscriptions: {
        client: true,
        default: false
      },
      web_cloud_agent_conversation_quick_access_rail: {
        client: true,
        default: false
      },
      mcp_direct_client_tool_fetch: {
        client: true,
        default: false
      },
      mcp_always_expose_auth_tool: {
        client: true,
        default: false
      },
      glass_mcp_app_focus_on_type_guard: {
        client: true,
        default: true
      },
      // Focus/visibility-gate the CloudEnvironmentTemplateService background poll so
      // an unfocused/hidden window stops re-pulling the personal+team environment
      // templates, GitHub repos, and logical environments on the tight 10-min
      // cadence. Default OFF preserves today's unconditional 10-min setInterval
      // byte-for-byte. Mirrors the team-hooks focus-gate above.
      cloud_env_template_focus_poll: {
        client: true,
        default: false
      },
      shared_chats: {
        client: true,
        default: false
      },
      shared_canvases: {
        client: true,
        default: true
      },
      share_transcripts_include_plan: {
        client: true,
        default: false
      },
      shared_transcripts_bulk_download: {
        client: true,
        default: false
      },
      use_ide_browser_script: {
        client: true,
        default: false
      },
      plan_mode_build_in_cloud: {
        client: true,
        default: true
      },
      expose_babysit_pr_cloud_entrypoint: {
        client: true,
        default: false
      },
      expose_branch_mismatch_continue_in_cloud_entrypoint: {
        client: true,
        default: false
      },
      expose_plan_build_in_cloud_entrypoint: {
        client: true,
        default: false
      },
      new_plan_editor: {
        client: true,
        default: true
      },
      ai_code_tracking_format_detection: {
        client: true,
        default: true
      },
      ai_code_tracking_v2_scoring: {
        client: true,
        default: true
      },
      ai_code_tracking_assume_all_commits_ai: {
        client: true,
        default: false
      },
      ai_code_tracking_use_commit_timestamp_for_tracking_start: {
        client: true,
        default: false
      },
      ai_code_tracking_git_operations_binding_fix: {
        client: true,
        default: false
      },
      ai_code_tracking_extension_backend: {
        client: true,
        default: false
      },
      /** Per-user Slack default-worker rules (repo -> My Machines worker): launch-path injection, the `@Cursor worker` management command, and the dashboard "Default Workers" section (client-read for the portal UI gate). */
      cloud_agent_slack_default_worker: {
        client: true,
        default: false
      },
      enable_cloud_agent_timings: {
        client: true,
        default: false
      },
      subagent_support_interrupt: {
        client: true,
        default: true
      },
      web_cloud_agent_environment_defaults: {
        client: true,
        default: false
      },
      web_cloud_agent_no_repo_entrypoint: {
        client: true,
        default: false
      },
      // Glass New Agent "No Repo" + Cloud entrypoint (parity with the iOS/web
      // entrypoints). The backend independently enforces
      // cloud_agents_no_repo_enabled.
      glass_cloud_agent_no_repo_entrypoint: {
        client: true,
        default: false
      },
      agent_store_dashboard: {
        client: true,
        default: false
      },
      // Gates @ Past Chat / @bcId attachment for cloud agents. Backend attaches
      // selected past-chat traces; Glass/portal hide the Past Chats picker when off.
      cloud_agent_bc_id_attachment: {
        client: true,
        default: false
      },
      cloud_persistent_terminals: {
        client: true,
        default: true
      },
      cloud_glass_shared_sessions: {
        client: true,
        default: false
      },
      shared_terminal_env_setup: {
        client: true,
        default: false
      },
      instant_grep_indexing: {
        client: true,
        default: false
      },
      cli_instant_grep_indexing: {
        client: true,
        default: false
      },
      push_git_tracked_state_exp: {
        client: true,
        default: true
      },
      instant_grep_user_search: {
        client: true,
        default: false
      },
      parallel_agent_workflow: {
        client: true,
        default: false
      },
      enable_multitask_mode: {
        client: true,
        default: true
      },
      // Offers Multitask Mode on cloud agents. Separate from the base gate because
      // multitask forks the agent into an async subagent, which a cloud parent can
      // only do with first-class cloud subagents and task_resume_self_fork.
      cloud_multitask_mode: {
        client: true,
        default: false
      },
      // Route side-chat workspace and machine operations through the machine owner.
      // Off preserves per-chat workspace identity.
      cloud_guest_chats_no_workspace: {
        client: true,
        default: false
      },
      glass_subagent_followups: {
        client: true,
        default: false
      },
      // Gates skill-backed custom mode UI and reminder injection.
      glass_custom_modes: {
        client: true,
        default: false
      },
      cloud_custom_modes: {
        client: true,
        default: false
      },
      hide_async_subagent_task_notifications: {
        client: true,
        default: false
      },
      // Muted compact rows (and collapse groups) for unaddressed Slack thread
      // chatter in cloud agent conversations. Off (the default) renders every
      // Slack reply as a full user prompt card — the pre-muting behavior; enable
      // the gate in Statsig to roll the muted treatment out.
      cloud_agent_slack_chatter_muted_rows: {
        client: true,
        default: false
      },
      // Per-message sender attribution on cloud agent conversations in the
      // portal: renders the triggering user's name on human messages whose
      // sender differs from the viewer. Off (the default) keeps the pre-existing
      // unattributed message cards.
      cloud_agent_message_sender_attribution: {
        client: true,
        default: false
      },
      glass_subagent_tray_done_section: {
        client: true,
        default: false
      },
      enable_await_for_subagents: {
        client: true,
        default: false
      },
      fix_claude_subagent_await: {
        client: true,
        default: true
      },
      // Extends the SEV-1252 AwaitShell subagent-wait mitigation to Grok 4.6,
      // which vacuously slept on AwaitShell instead of ending its turn to collect
      // background Task subagent results (same failure mode Fable had).
      fix_grok_subagent_await: {
        client: true,
        default: false
      },
      enable_grind_mode: {
        client: true,
        default: true
      },
      public_leaderboard_web: {
        client: true,
        default: false
      },
      enable_cloud_agent_repo_selector: {
        client: true,
        default: false
      },
      route_ent_trial_to_model: {
        client: true,
        default: false
      },
      debug_mode_autorun_support_enabled: {
        client: true,
        default: false
      },
      analytics_conversation_classification: {
        client: true,
        default: false
      },
      use_cursor_github_app_id: {
        client: true,
        default: true
      },
      // Deprecated: legacy gate for early push-to-cloud UI.
      // Replaced by: send_to_cloud_on_followup, midturn_move_to_cloud_ads.
      push_local_agent_to_cloud: {
        client: true,
        default: false
      },
      send_to_cloud_on_followup: {
        client: true,
        default: false
      },
      midturn_move_to_cloud_ads: {
        client: true,
        default: false
      },
      cloud_agent_checkout_convert_to_local: {
        client: true,
        default: false
      },
      show_browser_popup: {
        client: true,
        default: false
      },
      agent_layout_show_diffs_quick_settings: {
        client: true,
        default: false
      },
      skip_git_telemetry_computations: {
        client: true,
        default: false
      },
      // Limits the throttling disable to remote workspaces so local turns retain Electron background throttling.
      composer_background_throttling_remote_only: {
        client: true,
        default: false
      },
      composer_gc_handles: {
        client: true,
        default: true
      },
      // Expensive structural byte walks on the composer retention metrics tick /
      // solidLeakStats probe (toolFormerData, conversationState, per-bubble
      // checkpoints, appliedDiffs). Off by default — dogfood freeze incident
      // (#204626 / RendererBlocked on cyclic graphs introduced by #203007).
      // Keep a kill switch even after the iterative `seen`-set estimator fix.
      composer_retention_structural_byte_metrics: {
        client: true,
        default: false
      },
      // Responsive, content-hugging user-message speech bubbles in Glass and the
      // classic IDE. Control retains each host's existing full-width treatment.
      composer_user_message_bubbles: {
        client: true,
        default: false
      },
      // Incremental (grammar-state) tokenization for streaming transcript code
      // blocks via the VS Code TextMate tokenizer (Glass only).
      tokenize_stream_code_blocks: {
        client: true,
        default: false
      },
      composer_react_transcript_working_indicator: {
        client: true,
        default: false
      },
      // Dedupes Solid signal subscriptions in the composer transcript virtualizer,
      // tool-bubble retention, and subagent tray so opening/revisiting very large
      // chats no longer fans out O(bubbles) observers and freezes the renderer.
      optimize_tab_switch: {
        client: true,
        default: false
      },
      diff_tab_viewport_virtualization: {
        client: true,
        default: false
      },
      private_cloud_workers: {
        client: true,
        default: false
      },
      allow_shared_private_worker_assignment: {
        client: true,
        default: true
      },
      private_workers_label_filtering: {
        client: true,
        default: false
      },
      skip_github_app_for_private_worker: {
        client: true,
        default: false
      },
      update_use_localhost: {
        client: true,
        default: false
      },
      hide_inline_changed_files: {
        client: true,
        default: false
      },
      wysiwyg_markdown_default: {
        client: true,
        default: false
      },
      markdown_embedded_project_databases: {
        client: true,
        default: false
      },
      skill_icon_color: {
        client: true,
        default: false
      },
      opt_devs_into_experimental_model_toggle: {
        client: true,
        default: false
      },
      default_on_chat_editors: {
        client: true,
        default: false
      },
      /**
       * Internal Anysphere: default tsgo on for engineers who have not previously
       * installed native-preview. When on, installs `typescriptteam.native-preview`
       * when missing and sets `js/ts.experimental.useTsgo` at user scope. Scoped
       * to team 1 in Statsig; client also guards with `isAnysphereUser()`.
       */
      default_tsgo_internal: {
        client: true,
        default: false
      },
      // CLI-to-desktop thread messaging bridge (internal rollout).
      desktop_bridge: {
        client: true,
        default: false
      },
      disable_no_title_bar: {
        client: true,
        default: false
      },
      show_debug_aux_pane_border: {
        client: true,
        default: false
      },
      // Glass typography refresh. Client-only styling gate; default off so control
      // renders today's typography. When on: (1) compressed chat markdown heading
      // scale in the React transcript only (h1 down to today's h2 size,
      // smooth gradient, em-based vertical rhythm), and (2) app-wide de-washed
      // full-opacity primary text color.
      glass_typography_refresh: {
        client: true,
        default: true
      },
      browser_subagent: {
        client: true,
        default: true
      },
      browser_subagent_gating: {
        client: true,
        default: false
      },
      browser_cpp_telemetry: {
        client: true,
        default: true
      },
      network_access_control: {
        client: true,
        default: true
      },
      git_snapshot_indexing: {
        client: true,
        default: true
      },
      cpp_telem_chunking: {
        client: true,
        default: true
        // Default: no chunking (original behavior)
      },
      // Deprecated: fully launched. The VS Code client always treats this as
      // enabled; entry kept as a safety net for older clients.
      marketplaces_enabled: {
        client: true,
        default: true
      },
      customize_page: {
        client: true,
        default: false
      },
      customize_page_leaderboard_enabled: {
        client: true,
        default: false
      },
      customize_manage_scope_multiselect: {
        client: true,
        default: false
      },
      customize_global_search: {
        client: true,
        default: false
      },
      customize_plugin_detail_mcp_management: {
        client: true,
        default: false
      },
      web_agent_pilled_page: {
        client: true,
        default: false
      },
      team_marketplace_mcps: {
        client: true,
        default: true
      },
      /**
       * Gates the Customize "Publish Skill" and "Unpublish Skill" row actions.
       * Publish packs a personal `~/.cursor/skills` skill, publishes it to the team
       * marketplace via `DashboardService.PublishPlugin`, and trashes the local copy
       * once the published commit is confirmed loaded from the plugin cache;
       * unpublish restores the skill to `~/.cursor/skills` and deletes that plugin.
       * Off means the skill row's overflow menu offers neither, so nothing
       * client-side can reach either RPC. The two share one gate so it can never
       * leave someone with a published skill and no way to take it back.
       */
      publish_user_skills: {
        client: true,
        default: false
      },
      /**
       * Portal Edit MCP unification: when on, marketplace / picker / dashboard
       * edit flows use PluginAwareMcpServerModal (free vs configure-variables vs
       * read-only managed). When off, keep EditMcpFormView / McpServerModal with
       * isPluginManaged locking.
       */
      plugin_aware_mcp_edit_modal: {
        client: true,
        default: true
      },
      plugin_marketplace_allowlisted_publisher: {
        client: true,
        default: false
      },
      prompt_suggestion: {
        client: true,
        default: false
      },
      extension_signature_verification: {
        client: true,
        default: false
      },
      extension_gallery_query_chunking: {
        client: true,
        default: false
      },
      subagents_client_side_vscode: {
        client: true,
        default: true
      },
      // Sampling gate for MCP coalesce/throttle/debounce metrics.
      // Controls whether clients emit detailed mcp.coalescer.*, mcp.refresh_caches,
      // and mcp.instructions_for_composer metrics. Use rollout % to control volume.
      mcp_coalesce_metrics_sampling: {
        client: true,
        default: false
      },
      mcp_shared_process_transports: {
        client: true,
        default: false
      },
      // Per-box kill switch for the in-box egress tunnel: when on for the box owner,
      // the backend exposes the tunnel port and stamps the enable/bearer env so the
      // in-pod supervisor launches sand-egress-tunnel (workload egress can then exit
      // through an authenticated client, fail-open when none). Default off; the box
      // is byte-for-byte unchanged when off. client:true so the Sand desktop can read
      // it to gate the Beta-tab "route egress through this desktop" toggle (the box
      // is still stamped server-side, keyed to the owner, in sandBoxServer.ts).
      sand_box_egress_tunnel: {
        client: true,
        default: false
      },
      task_card_tips_enabled: {
        client: true,
        default: false
      },
      // Controls whether Codebase Telemetry V2 is enabled on the client.
      codebase_telemetry_v2: {
        client: true,
        default: true
      },
      // Controls whether Git history capture is enabled in Codebase Telemetry V2.
      codebase_telemetry_v2_git_history: {
        client: true,
        default: true
      },
      // Controls whether agent dotdirs other than `~/.cursor` are included
      // by Codebase Telemetry V2.
      codebase_telemetry_v2_agent_dot_dirs: {
        client: true,
        default: true
      },
      // Gates the gradual deprecation of Codebase Telemetry V1.
      codebase_telemetry_v1_deprecation: {
        client: true,
        default: false
      },
      // Gates Codebase Telemetry in the Sand host.
      sand_codebase_telemetry: {
        client: true,
        default: false
      },
      // Kill switch for client-side codebase index building. When ON, the client
      // sends `x-codebase-indexing-enabled: false` on the indexing RPCs for ALL
      // users (semantic indexers included), so the server skips building/updating a
      // queryable Turbopuffer index while the client keeps syncing and emitting
      // training telemetry. Hides only semantic-index UI in IndexingView — do not
      // hide the Indexing & Docs settings tab (Docs / .cursorignore stay reachable).
      // Default OFF (indexing on); the client fails open so a Statsig outage never
      // silently disables indexing.
      disable_codebase_indexing: {
        client: true,
        default: true
      },
      // Client kill switch to hide @Docs mentions/settings ahead of deprecation.
      // Pair with disable_docs_server_usage for the backend turbopuffer no-op.
      // Default OFF so docs stay available until we intentionally disable them.
      disable_docs_client_usage: {
        client: true,
        default: true
      },
      composer_promo_expiration_reminder: {
        client: true,
        default: true
      },
      enable_plugin_nudge: {
        client: true,
        default: false
      },
      import_3p_plugins: {
        client: true,
        default: true
      },
      enable_local_3p_plugin_imports: {
        client: true,
        default: true
      },
      enable_new_team_member_usage_boost: {
        client: true,
        default: true
      },
      disable_push_request_context: {
        client: true,
        default: false
      },
      enable_ide_enterprise_plan_usage: {
        client: true,
        default: true
      },
      // Merged-PR scan ("we found a bug you merged" upsell). Master gate defaults
      // off; force-dry-run and circuit-breaker default on so the first enabled
      // ticks cannot send email until both are explicitly configured in Statsig.
      bugbot_merged_pr_scan: {
        client: true,
        default: true
      },
      windows_linux_update_auth_headers: {
        client: true,
        default: false
      },
      glass_focus_outline: {
        client: true,
        default: false
      },
      glass_inline_assistant_turn_actions_bar: {
        client: true,
        default: true
      },
      // Skips the synchronous whole-file LCS diff that `addDecorationsOnlyDiff`
      // runs per streamed file change in Glass, where inline diff decorations are
      // always suppressed. The diff is computed on the first read instead.
      inline_diff_defer_hidden_diff_state: {
        client: true,
        default: false
      },
      enable_marketplace_plugin_logging: {
        client: true,
        default: true
      },
      // Rollout of sparse partial clones + subprocess kill budgets for plugin
      // repos, so plugins in large monorepos install without hitting the legacy
      // 30s full-clone timeout. See @anysphere/cursor-plugins.
      enable_sparse_plugin_clones: {
        client: true,
        default: true
      },
      /**
       * Kill-switch for running cursor-always-local in glass agent workspaces
       * (PR #89691). When ON, cursor-always-local loads in glass non-BC agent
       * workspaces (SSH remotes, devboxes) via the shared connect transport.
       * When OFF, the extension only loads in the glass root workspace — the
       * pre-PR behavior.
       */
      glass_always_local_agent_workspace: {
        client: true,
        default: true
      },
      /**
       * When ON, Glass local agent workspaces do not automatically start codebase
       * indexing. Explicit Compute/Sync index requests remain available.
       */
      glass_disable_eager_indexing_for_local_sessions: {
        client: true,
        default: false
      },
      /**
       * Kill-switch for allowlisting mechatroner.rainbow-csv in Glass root and
       * agent workspaces. When OFF, rainbow-csv remains filtered out.
       */
      glass_rainbow_csv_extension: {
        client: true,
        default: false
      },
      retry_hydration_optimization: {
        client: true,
        default: false
      },
      full_self_driving: {
        client: true,
        default: false
      },
      full_self_driving_glass: {
        client: true,
        default: false
      },
      full_self_driving_glass_pr_tab: {
        client: true,
        default: false
      },
      shutdown_hang_watchdog_darwin_sigkill: {
        client: true,
        default: true
      },
      cursor_shared_session_file_watcher: {
        client: true,
        default: false
      },
      cursor_update_supervisor: {
        client: true,
        default: false
      },
      cursor_private_inference_download_prompt: {
        client: true,
        default: false
      },
      cursor_cli_private_inference_download_prompt: {
        client: true,
        default: false
      },
      disable_sqlite_storage_backup: {
        client: true,
        default: true
      },
      /**
       * Client-driven Agent Store surfaces: the IDE / local CLI sync runtimes,
       * backend RPC enablement for those non-credentialed callers
       * (`isAgentStoreBackendEnabled`), and the cloud prompt's mounted-store
       * block. Deliberately NOT composed into private-worker sync
       * (`agent_store_sync_private_worker`) or cloud in-pod FUSE delivery
       * (`agent_store_fuse_in_pod`) — those surfaces carry their own kill
       * switches, and their post-mint RPCs pass the backend gate via verified
       * agent-store credentials.
       */
      agent_store_sync_client: {
        client: true,
        default: false
      },
      /** Auto-mount durable USER and TEAM stores for local IDE agents. */
      agent_store_principal_local_mounts: {
        client: true,
        default: false
      },
      /**
       * Agent-store conflict notices. Same Statsig key as the remote/workflow gate
       * from #173261; `client: true` so local-sync drain / barrier / eager can read
       * it (was `client: false` for server-only). Composes with
       * `agent_store_sync_client` and in-pod fuse eligibility for remote delivery.
       */
      agent_store_conflict_notices: {
        client: true,
        default: false
      },
      /**
       * Kill switch for the write-path force barrier only. Journal drain /
       * turn-end / eager stay under `agent_store_conflict_notices`.
       */
      agent_store_sync_on_write: {
        client: true,
        default: true
      },
      /** Kill switch / rollout for the proxy-agent TLS SecureContext cache (read in the ext host). */
      proxy_agent_secure_context_cache: {
        client: true,
        default: false
      },
      /**
       * Rollout for the client auto-disabling models unused past the backend's
       * disable_unused_models_after_n_hours threshold. When off, the client still
       * tracks last-used timestamps and logs what it would disable (dry run)
       * without writing the disable.
       */
      auto_disable_unused_models: {
        client: true,
        default: false
      },
      // When enabled, drops all user/project/team-customized prompt context — rules
      // (workspace .mdc, AGENTS.md, team/knowledge-base rules), skills, and MCP
      // (prompt instructions + tools) — from the agent prompt so the model runs
      // against a minimal, static prompt. Used for internal prompt experiments /
      // baselines. Default OFF preserves the full customized context.
      drop_custom_prompt_context: {
        client: true,
        default: false
      },
      // Reuses the ComposerEditorInput already installed in an editor group instead
      // of constructing a duplicate that is never disposed and leaks its SolidJS
      // effects. Default OFF until the rollout confirms tab open/close/replace
      // behavior is unchanged.
      composer_reuse_editor_input: {
        client: true,
        default: false
      }
    };
    FEATURE_FLAGS = Object.keys(FLAGS);
    EXPERIMENTS = {
      /* BEGIN_EXPERIMENT_CONFIG */
      // User-level FinalizationRegistry safety-net cadence (60s control vs 1s
      // treatment). Fallback keeps the 60s default until the experiment is live.
      composer_gc_safety_net_1s: {
        client: true,
        fallbackValues: {
          enabled: false
        },
        parseValue: {
          enabled: parseBoolean
        }
      },
      // Internal Anysphere user-level tsgo memory experiment. Control preserves
      // auto imports; treatment disables their default and restarts native-preview.
      tsgo_disable_auto_imports_internal: {
        client: true,
        fallbackValues: {
          enabled: false
        },
        parseValue: {
          enabled: parseBoolean
        }
      },
      // Sand "Sand Model Selection" experiment (client-only; read by the Sand app).
      // The `enabled` parameter is the arm signal: Control = false, Test = true.
      // Fallback (not started / unallocated) is `enabled: false`, which — combined
      // with Sand keying "experiment active" off the Statsig group name rather than
      // this flag — means Sand behaves exactly as today until Jacob starts it.
      sand_model_selection: {
        client: true,
        fallbackValues: {
          enabled: false
        },
        parseValue: {
          enabled: parseBoolean
        }
      },
      // New stage-based limit-hit experience (notice bubble above the composer +
      // Get More Usage / Adjust on-demand limit modals), in both Glass and Classic.
      // Control keeps today's usage-limit banners. Exposure is logged only once the
      // user is actually in a limit-hit stage (shared eligibility for both arms).
      // Also gated by the `limit_hit_ui_kill_switch` flag for instant rollback.
      limit_hit_ui_2026_06: {
        client: true,
        fallbackValues: {
          group: "control"
        },
        parseValue: {
          group: parseEnum(["control", "treatment"])
        }
      },
      // Original proactive third-party-usage nudge experiment. Keep registered
      // after the follow-up launches so existing Statsig results remain intact.
      third_party_usage_nudge_2026_07: {
        client: true,
        fallbackValues: {
          group: "control"
        },
        parseValue: {
          group: parseEnum(["control", "treatment"])
        }
      },
      // Follow-up policy experiment (see ExperimentParamTypes above). Backend-read
      // only, but marked client-facing because it drives a VS Code surface.
      third_party_usage_nudge_policy_2026_07: {
        client: true,
        fallbackValues: {
          policy: "none"
        },
        parseValue: {
          policy: parseEnum(["none", "90", "75_90"])
        }
      },
      // On-demand nudge experiment (see ExperimentParamTypes above). Backend-read
      // only, but marked client-facing because it drives a VS Code surface.
      third_party_on_demand_nudge_2026_08: {
        client: true,
        fallbackValues: {
          group: "control",
          copy: "cursor_models"
        },
        parseValue: {
          group: parseEnum(["control", "treatment"]),
          copy: parseEnum(["cursor_models", "grok_45"])
        }
      },
      // Controls whether the Automations entrypoint row is shown in the editor/IDE
      // agents sidebar. Treatment (`enabled: true`) renders the row; control hides
      // it. Read on the client via `createExposedExperimentBoolean`.
      automations_button_in_ide: {
        client: true,
        fallbackValues: {
          enabled: false
        },
        parseValue: {
          enabled: parseBoolean
        }
      },
      // Glass-only "Local agents interruption" move-to-cloud tray. Control keeps
      // today's behavior (nothing); treatment shows a tray above the composer when
      // a generating local agent is interrupted by laptop sleep or a bad
      // connection, offering to continue the run in the cloud. Exposure is logged
      // at the shared eligibility boundary (interruption detected for an eligible
      // local agent, 24h cooldown elapsed) so both arms are counted symmetrically.
      local_agent_interruption_move_to_cloud_glass: {
        client: true,
        fallbackValues: {
          enabled: false
        },
        parseValue: {
          enabled: parseBoolean
        }
      },
      // Glass-only "parallel local work" cloud nudge. Control keeps today's
      // behavior (nothing); `try_cloud` shows a toast with a "Try Cloud" routing
      // CTA; `educational` shows the same body copy with a single "Got It" button
      // and no routing (permanently suppresses on click). Exposure is logged at
      // the shared eligibility boundary (pattern held for the debounce window,
      // repo URL resolvable, 7-day cooldown elapsed) so all arms are counted
      // symmetrically.
      parallel_agents_try_cloud_nudge_glass: {
        client: true,
        fallbackValues: {
          variant: "control"
        },
        parseValue: {
          variant: parseEnum(["control", "try_cloud", "educational"])
        }
      },
      long_running_local_agent_cloud_nudge_glass: {
        client: true,
        fallbackValues: {
          variant: "control"
        },
        parseValue: {
          variant: parseEnum(["control", "try_cloud"])
        }
      },
      glass_sidebar_one_repo_environment_grouping: {
        client: true,
        fallbackValues: {
          enabled: false
        },
        parseValue: {
          enabled: parseBoolean
        }
      },
      // Unit: userID. Extends the "Getting started" user checklist to enterprise
      // members. Default control (enabled:false) = no checklist for enterprise.
      dashboard_user_checklist_enterprise: {
        client: true,
        fallbackValues: {
          enabled: false
        },
        parseValue: {
          enabled: parseBoolean
        }
      },
      // Unit: teamID. Extends the "Team Setup" admin checklist to enterprise admins.
      // Default control (enabled:false) = no checklist for enterprise admins.
      dashboard_admin_setup_enterprise: {
        client: true,
        fallbackValues: {
          enabled: false
        },
        parseValue: {
          enabled: parseBoolean
        }
      },
      // Unit: teamID. Replaces the existing non-enterprise team-admin dashboard
      // checklist with the team-wide onboarding treatment. Default control keeps
      // the shipped checklist unchanged.
      dashboard_team_admin_onboarding_checklist: {
        client: true,
        fallbackValues: {
          enabled: false
        },
        parseValue: {
          enabled: parseBoolean
        }
      },
      new_team_admin_setup_wizard: {
        client: true,
        fallbackValues: {
          enabled: false
        },
        parseValue: {
          enabled: parseBoolean
        }
      },
      new_team_add_teammates_callout: {
        client: true,
        fallbackValues: {
          group: "control"
        },
        parseValue: {
          group: parseEnum(["control", "callout"])
        }
      },
      new_team_name_prefill: {
        client: true,
        fallbackValues: {
          group: "control"
        },
        parseValue: {
          group: parseEnum(["control", "domain_brand"])
        }
      },
      dashboard_member_remove_modal: {
        client: true,
        fallbackValues: {
          group: "control"
        },
        parseValue: {
          group: parseEnum([
            "control",
            "treatment_info",
            "treatment_warning"
          ])
        }
      },
      push_mcps: {
        client: true,
        fallbackValues: {
          group: "control"
        },
        parseValue: {
          group: parseEnum(["control", "enabled"])
        }
      },
      glass_setup_cloud_pill: {
        client: true,
        fallbackValues: {
          enabled: false,
          variant: "ghost"
        },
        parseValue: {
          enabled: parseBoolean,
          variant: parseEnum(["ghost", "primary"])
        }
      },
      // Unit: userID. Control restores the persisted active chat; treatment opens
      // New Agent without deleting the last-chat selection. Eligibility requires
      // an initial app start, an authoritative assignment, and a persisted active
      // chat. Explicit IDE launch intents are excluded.
      glass_start_on_new_chat: {
        client: true,
        fallbackValues: {
          enabled: false
        },
        parseValue: {
          enabled: parseBoolean
        }
      },
      glass_individual_onboarding_checklist: {
        client: true,
        fallbackValues: {
          enabled: false
        },
        parseValue: {
          enabled: parseBoolean
        }
      },
      send_to_cloud_composer_glass: {
        client: true,
        fallbackValues: {
          enabled: false
        },
        parseValue: {
          enabled: parseBoolean
        }
      },
      connect_repo_env_setup_pill_glass: {
        client: true,
        fallbackValues: {
          variant: "control"
        },
        parseValue: {
          variant: parseEnum([
            "control",
            "primary",
            "secondary",
            "tertiary"
          ])
        }
      },
      branch_mismatch_move_to_cloud_glass: {
        client: true,
        fallbackValues: {
          enabled: false
        },
        parseValue: {
          enabled: parseBoolean
        }
      },
      plan_build_cloud_button: {
        client: true,
        fallbackValues: {
          enabled: false
        },
        parseValue: {
          enabled: parseBoolean
        }
      },
      ide_connect_git_repos_start: {
        client: true,
        fallbackValues: {
          variant: "control"
        },
        parseValue: {
          variant: parseEnum([
            "control",
            "primary",
            "secondary",
            "tertiary"
          ])
        }
      },
      ide_steer_from_cloud_start: {
        client: true,
        fallbackValues: {
          enabled: false
        },
        parseValue: {
          enabled: parseBoolean
        }
      },
      cloud_agent_steer_from_phone_glass: {
        client: true,
        fallbackValues: {
          enabled: false
        },
        parseValue: {
          enabled: parseBoolean
        }
      },
      glass_account_menu_ios_download: {
        client: true,
        fallbackValues: {
          enabled: false
        },
        parseValue: {
          enabled: parseBoolean
        }
      },
      glass_account_menu_usage_remaining: {
        client: true,
        fallbackValues: {
          enabled: false
        },
        parseValue: {
          enabled: parseBoolean
        }
      },
      glass_agent_demos_setup_pill: {
        client: true,
        fallbackValues: {
          enabled: false,
          variant: "ghost",
          cloud_target_only: false
        },
        parseValue: {
          enabled: parseBoolean,
          variant: parseEnum(["ghost", "primary"]),
          cloud_target_only: parseBoolean
        }
      },
      cloud_setup_cta_glass_running_agent_session: {
        client: true,
        fallbackValues: {
          variant: "control"
        },
        parseValue: {
          variant: parseEnum(["control", "chat_title", "composer_pill"])
        }
      },
      set_up_env_pill_glass: {
        client: true,
        fallbackValues: {
          variant: "control"
        },
        parseValue: {
          variant: parseEnum([
            "control",
            "primary",
            "secondary",
            "tertiary"
          ])
        }
      },
      agent_desktop_glass_env_setup: {
        client: true,
        fallbackValues: {
          enabled: false
        },
        parseValue: {
          enabled: parseBoolean
        }
      },
      glass_automations_sidebar_new_tag: {
        client: true,
        fallbackValues: {
          enabled: false
        },
        parseValue: {
          enabled: parseBoolean
        }
      },
      new_tag_cloud_runtime_glass: {
        client: true,
        fallbackValues: {
          enabled: false
        },
        parseValue: {
          enabled: parseBoolean
        }
      },
      runtime_picker_discovery_nudge_glass: {
        client: true,
        fallbackValues: {
          enabled: false
        },
        parseValue: {
          enabled: parseBoolean
        }
      },
      remote_control_runtime_picker_glass: {
        client: true,
        fallbackValues: {
          enabled: false
        },
        parseValue: {
          enabled: parseBoolean
        }
      },
      default_web_users_cloud_in_glass: {
        client: true,
        fallbackValues: {
          enabled: false
        },
        parseValue: {
          enabled: parseBoolean
        }
      },
      cloud_setup_cta_web_running_agent_session: {
        client: true,
        fallbackValues: {
          variant: "control"
        },
        parseValue: {
          variant: parseEnum([
            "control",
            "primary",
            "secondary",
            "tertiary"
          ])
        }
      },
      suggested_prompts: {
        client: true,
        fallbackValues: {
          enabled: false
        },
        parseValue: {
          enabled: parseBoolean
        }
      },
      suggested_mode_switch: {
        client: true,
        fallbackValues: {
          group: "control"
        },
        parseValue: {
          group: parseEnum(["control", "nudge"])
        }
      },
      plugin_keyword_nudge_rollout: {
        client: true,
        fallbackValues: {
          group: "control"
        },
        parseValue: {
          group: parseEnum(["control", "treatment"])
        }
      },
      plugin_keyword_nudge_latency: {
        client: true,
        fallbackValues: {
          group: "control"
        },
        parseValue: {
          group: parseEnum(["control", "debounce_50ms", "debounce_0ms"])
        }
      },
      plugin_keyword_nudge_inline: {
        client: true,
        fallbackValues: {
          enabled: false
        },
        parseValue: {
          enabled: parseBoolean
        }
      },
      marketplace_tab_customize_label: {
        client: true,
        fallbackValues: {
          group: "control"
        },
        parseValue: {
          group: parseEnum(["control", "treatment"])
        }
      },
      customize_default_manage_tab: {
        client: true,
        fallbackValues: {
          tab: "plugins"
        },
        parseValue: {
          tab: parseEnum(["plugins", "mcps"])
        }
      },
      customize_migration: {
        client: true,
        fallbackValues: {
          stage: "control"
        },
        parseValue: {
          stage: parseEnum(["control", "cta", "banner", "full"])
        }
      },
      marketplace_card_install_cta_ab: {
        client: true,
        fallbackValues: {
          group: "control"
        },
        parseValue: {
          group: parseEnum(["control", "card_cta"])
        }
      },
      marketplace_detail_authenticate_cta_ab: {
        client: true,
        fallbackValues: {
          group: "control"
        },
        parseValue: {
          group: parseEnum(["control", "detail_auth_cta"])
        }
      },
      marketplace_try_in_chat_prompt_ab: {
        client: true,
        fallbackValues: {
          group: "control"
        },
        parseValue: {
          group: parseEnum(["control", "concrete_use_case_prompt"])
        }
      },
      composer_run_button_style: {
        client: true,
        fallbackValues: {
          buttonStyle: "primary"
        },
        parseValue: {
          buttonStyle: parseEnum(["primary", "secondary"])
        }
      },
      new_placeholder: {
        client: true,
        fallbackValues: {
          enabled: false
        },
        parseValue: {
          enabled: parseBoolean
        }
      },
      cursor_launch_at_login: {
        client: true,
        fallbackValues: {
          enabled: false
        },
        parseValue: {
          enabled: parseBoolean
        }
      },
      subscription_only_degraded_extended_usage: {
        client: true,
        fallbackValues: {
          enabled: false
        },
        parseValue: {
          enabled: parseBoolean
        }
      },
      onboarding_default_layout_agent: {
        client: true,
        fallbackValues: {
          enabled: "false"
        },
        parseValue: {
          enabled: parseString
        }
      },
      onboarding_left_right_chat: {
        client: true,
        fallbackValues: {
          enabled: "left"
        },
        parseValue: {
          enabled: parseEnum(["left", "right"])
        }
      },
      separate_auto_and_api_usage_bars_for_individuals: {
        client: true,
        fallbackValues: {
          group: "control"
        },
        parseValue: {
          group: parseEnum(["control", "test"])
        }
      },
      onboarding_skip_post_login: {
        client: true,
        fallbackValues: {
          enabled: "control"
        },
        parseValue: {
          enabled: parseEnum(["control", "remove_features"])
        }
      },
      /**
       * A/B test for which model the locked free-user model picker is pinned to.
       * See type definition for variant semantics. Free-user lock UX itself is
       * always on (the `locked_picker` arm of the predecessor experiment shipped);
       * this experiment varies only the pinned model.
       *
       * Statsig ops: ramp via experiment allocation only (0% = off). No separate
       * gate. Fallback is honest control: a Statsig outage or 0% allocation keeps
       * today's "Auto"-pinned behavior.
       */
      free_user_locked_model_2026_05: {
        client: true,
        fallbackValues: {
          variant: "control"
        },
        parseValue: {
          variant: parseEnum([
            "control",
            "composer_2_5_fast",
            "composer_2_5"
          ])
        }
      },
      free_user_composer_grok_picker_2026_07: {
        client: true,
        fallbackValues: {
          group: "control"
        },
        parseValue: {
          group: parseEnum(["control", "treatment"])
        }
      },
      /**
       * Client-side model picker layout experiment allocated through the
       * `model_picker_experiments` layer. See the type definition for arm
       * semantics. Fallback is honest control: a Statsig outage keeps today's
       * layout.
       */
      model_picker_promote_first_party: {
        client: true,
        fallbackValues: {
          variant: "control"
        },
        parseValue: {
          variant: parseEnum([
            "control",
            "grok_primary",
            "pinned_selection"
          ])
        }
      },
      // v3 in `model_picker_experiments`. Console groups set layer param
      // `promote_first_party_variant` to `control` / `grouped_auto_expand`.
      model_picker_promote_first_party_v3: {
        client: true,
        fallbackValues: {
          variant: "control"
        },
        parseValue: {
          variant: parseEnum(["control", "grouped_auto_expand"])
        }
      },
      model_picker_usage_display_2026_08: {
        client: true,
        fallbackValues: {
          group: "control"
        },
        parseValue: {
          group: parseEnum(["control", "show_labels"])
        }
      },
      free_user_usage_summary_display_mode: {
        client: true,
        fallbackValues: {
          group: "control"
        },
        parseValue: {
          group: parseEnum(["control", "always_show_percentage"])
        }
      },
      pro_auto_mode_new_users: {
        client: true,
        fallbackValues: {
          group: "control"
        },
        parseValue: {
          group: parseEnum([
            "control",
            "pro_and_auto_default_auto",
            "pro_and_auto_default_pro"
          ])
        }
      },
      pro_auto_mode_existing_users: {
        client: true,
        fallbackValues: {
          group: "control"
        },
        parseValue: {
          group: parseEnum([
            "control",
            "pro_and_auto_default_auto_with_nudge"
          ])
        }
      },
      premium_auto_mode: {
        client: true,
        fallbackValues: {
          group: "control"
        },
        parseValue: {
          group: parseEnum(["control", "premium_auto_option"])
        }
      },
      terminal_tip: {
        client: true,
        fallbackValues: {
          enabled: false,
          message: "Install Cursor CLI?",
          action: "curl https://cursor.com/install -fsS | bash",
          show_every_hours: 0,
          show_count: 0
        },
        parseValue: {
          enabled: parseBoolean,
          message: parseString,
          action: parseString,
          show_every_hours: parseNumber,
          show_count: parseNumber
        }
      },
      /**
       * Experiment for the CLI install in-app ad.
       * Shows an ad to users who have claude/codex CLI but not Cursor agent CLI.
       * This is a separate experiment from terminal_tip to keep assignment close to exposure.
       */
      cli_install_ad: {
        client: true,
        fallbackValues: {
          enabled: false
        },
        parseValue: {
          enabled: parseBoolean
        }
      },
      /**
       * Experiment for the CLI install in-app ad v2.
       * Tests different timing strategies for showing the ad to users with competing CLIs.
       * - control: No ad shown
       * - minutes_delay: Show ad 5 minutes after first detecting a competing CLI
       * - day_delay: Show ad 24 hours after first detecting a competing CLI
       */
      cli_install_ad_v2: {
        client: true,
        fallbackValues: {
          variant: "control"
        },
        parseValue: {
          variant: parseEnum(["control", "minutes_delay", "day_delay"])
        }
      },
      /** A/B test for agent backend selection.
       * - control: Users see normal behavior (cursor-agent by default)
       * - hometown: cursor-agent backend with model switching disabled while the test is active
       * - ombre: claude-code backend with model switching disabled for the conversation
       */
      agent_backend_ab_test_1: {
        client: true,
        fallbackValues: {
          // null (not undefined): native Statsig rejects undefined getValue fallbacks.
          group: null
        },
        parseValue: {
          group: parseEnum(["hometown", "ombre"])
        }
      },
      agent_backend_ab_test_2: {
        client: true,
        fallbackValues: {
          group: null
        },
        parseValue: {
          group: parseEnum(["hometown", "ombre"])
        }
      },
      new_chat_auto_switch: {
        client: true,
        fallbackValues: {
          group: "control"
        },
        parseValue: {
          group: parseEnum(["control", "popup", "inline_banner"])
        }
      },
      new_teams_pricing_cancellation_flow: {
        client: true,
        fallbackValues: {
          enabled: false
        },
        parseValue: {
          enabled: parseBoolean
        }
      },
      team_pending_cancellation_cancel_now: {
        client: true,
        fallbackValues: {
          enabled: false
        },
        parseValue: {
          enabled: parseBoolean
        }
      },
      yearly_upgrade_inplace: {
        client: true,
        fallbackValues: {
          enabled: false
        },
        parseValue: {
          enabled: parseBoolean
        }
      },
      cloud_agent_remove_on_demand_requirement: {
        client: true,
        fallbackValues: {
          variant: "control"
        },
        parseValue: {
          variant: parseEnum([
            "control",
            "treatment_suggest_switch",
            "treatment_no_warning"
          ])
        }
      },
      dashboard_user_menu_view_plans: {
        client: true,
        fallbackValues: {
          enabled: false
        },
        parseValue: {
          enabled: parseBoolean
        }
      },
      dashboard_create_team_sidebar_cta: {
        client: true,
        fallbackValues: {
          enabled: false
        },
        parseValue: {
          enabled: parseBoolean
        }
      },
      sidebar_bottom_section_cta: {
        client: true,
        fallbackValues: {
          group: "control"
        },
        parseValue: {
          group: parseEnum(["control", "create_team", "upgrade_to_pro"])
        }
      },
      free_user_create_team_cta: {
        client: true,
        fallbackValues: {
          enabled: false
        },
        parseValue: {
          enabled: parseBoolean
        }
      },
      dashboard_free_overview_cleanup: {
        client: true,
        fallbackValues: {
          group: "control"
        },
        parseValue: {
          group: parseEnum([
            "control",
            "used_percentage",
            "remaining_percentage"
          ])
        }
      },
      download_bottom_dashboard: {
        client: true,
        fallbackValues: {
          enabled: false
        },
        parseValue: {
          enabled: parseBoolean
        }
      },
      web_mobile_ios_launch_ad: {
        client: true,
        fallbackValues: {
          enabled: false
        },
        parseValue: {
          enabled: parseBoolean
        }
      },
      web_cloud_agents_agent_window_ad: {
        client: true,
        fallbackValues: {
          enabled: false
        },
        parseValue: {
          enabled: parseBoolean
        }
      },
      router_settings_disabled_info: {
        client: true,
        fallbackValues: {
          enabled: false
        },
        parseValue: {
          enabled: parseBoolean
        }
      },
      onboarding_redirect_git_to_login_deep_control: {
        client: true,
        fallbackValues: {
          enabled: false
        },
        parseValue: {
          enabled: parseBoolean
        }
      },
      dashboard_invite_modal_version: {
        client: true,
        fallbackValues: {
          variant: "v2"
        },
        parseValue: {
          variant: parseEnum(["v2", "v3", "v3-contacts"])
        }
      },
      // Concluded (shipped `tertiary`); kept registered so deployed clients still
      // resolve it. Superseded on the pill by completely_free_env_setup_glass_and_web.
      set_up_env_pill_web: {
        client: true,
        fallbackValues: {
          variant: "control"
        },
        parseValue: {
          variant: parseEnum([
            "control",
            "primary",
            "secondary",
            "tertiary"
          ])
        }
      },
      completely_free_env_setup_glass_and_web: {
        client: true,
        fallbackValues: {
          variant: "control"
        },
        parseValue: {
          variant: parseEnum([
            "control",
            "primary",
            "secondary",
            "tertiary"
          ])
        }
      },
      env_setup_free_callout_web: {
        client: true,
        fallbackValues: {
          enabled: false
        },
        parseValue: {
          enabled: parseBoolean
        }
      },
      completely_free_env_setup_glass: {
        client: true,
        fallbackValues: {
          variant: "control"
        },
        parseValue: {
          variant: parseEnum(["control", "treatment"])
        }
      },
      dynamic_automation_templates: {
        client: true,
        fallbackValues: {
          group: "control"
        },
        parseValue: {
          group: parseEnum(["control", "treatment"])
        }
      },
      team_pinned_marketplace_plugins: {
        client: true,
        fallbackValues: {
          group: "control"
        },
        parseValue: {
          group: parseEnum(["control", "treatment"])
        }
      },
      glass_new_chat_header: {
        client: true,
        fallbackValues: {
          enabled: false
        },
        parseValue: {
          enabled: parseBoolean
        }
      },
      glass_ftux_wizard: {
        client: true,
        fallbackValues: {
          enabled: false
        },
        parseValue: {
          enabled: parseBoolean
        }
      },
      glass_ftux_first_action: {
        client: true,
        fallbackValues: {
          enabled: false
        },
        parseValue: {
          enabled: parseBoolean
        }
      },
      glass_ftux_app_scan: {
        client: true,
        fallbackValues: {
          enabled: false
        },
        parseValue: {
          enabled: parseBoolean
        }
      },
      glass_recommended_actions: {
        client: true,
        fallbackValues: {
          enabled: false
        },
        parseValue: {
          enabled: parseBoolean
        }
      },
      glass_start_onboarding_pill: {
        client: true,
        fallbackValues: {
          enabled: false
        },
        parseValue: {
          enabled: parseBoolean
        }
      },
      terminal_agent_integration: {
        client: true,
        fallbackValues: {
          enabled: false
        },
        parseValue: {
          enabled: parseBoolean
        }
      },
      ide_update_ux_exp: {
        client: true,
        fallbackValues: {
          variant: "control"
        },
        parseValue: {
          variant: parseEnum(["control", "sidebar", "non_sidebar"])
        }
      },
      vega_launch_broadcast: {
        client: true,
        fallbackValues: {
          enabled: false
        },
        parseValue: {
          enabled: parseBoolean
        }
      },
      effort_first_model_picker: {
        client: true,
        fallbackValues: {
          variant: "control"
        },
        parseValue: {
          variant: parseEnum(["control", "treatment"])
        }
      },
      effort_first_grouped_models_2026_08: {
        client: true,
        // Honest control: a Statsig outage or 0% allocation keeps the plain
        // effort-first submenu.
        fallbackValues: {
          enabled: false
        },
        parseValue: {
          enabled: parseBoolean
        }
      },
      slash_menu_team_discovery_ranking: {
        client: true,
        fallbackValues: {
          policy: "strict_tiers",
          half_life_ms: 7 * 24 * 60 * 60 * 1e3,
          team_pseudocount_cap: 0.8,
          team_min_sample_count: 5,
          team_min_score: 0.05,
          discovery_personal_recency_window_ms: 28 * 24 * 60 * 60 * 1e3,
          visible_item_count: 5,
          discovery_slot_positions: [4, 5],
          protected_top_count: 3,
          max_discovery_score_deficit: 0.25,
          discovery_seed: ""
        },
        parseValue: {
          policy: parseEnum([
            "strict_tiers",
            "blended",
            "floating_team_slots"
          ]),
          half_life_ms: parseNumber,
          team_pseudocount_cap: parseNumber,
          team_min_sample_count: parseNumber,
          team_min_score: parseNumber,
          discovery_personal_recency_window_ms: parseNumber,
          visible_item_count: parseNumber,
          discovery_slot_positions: parseNumberArray,
          protected_top_count: parseNumber,
          max_discovery_score_deficit: parseNumber,
          discovery_seed: parseString
        }
      }
      /* END_EXPERIMENT_CONFIG */
    };
    EXPERIMENT_NAMES = Object.keys(EXPERIMENTS);
    mcpReconnectConfigFields = {
      fastRetryBaseDelayMs: external_exports.number().min(1e3).max(36e5),
      fastRetryMaxDelayMs: external_exports.number().min(1e3).max(36e5),
      /** Fast retry attempts before entering periodic retry (V2 FSM). */
      fastRetryMaxAttempts: external_exports.number().min(1).max(20).optional(),
      periodicRetryBaseDelayMs: external_exports.number().min(3e4).max(36e5),
      periodicRetryMaxDelayMs: external_exports.number().min(3e4).max(36e5),
      /** Max periodic retry rounds; null/undefined = unlimited (V1 compat). */
      maxPeriodicCycles: external_exports.number().min(0).max(1e4).nullish(),
      focusRetryCooldownMs: external_exports.number().min(5 * 6e4).max(36e5),
      /** Min time between inline transport re-inits on tool-call retry (per adapter instance). */
      inlineReconnectCooldownMs: external_exports.number().min(1e3).max(36e5).optional(),
      /** Client poll interval while waiting for a Redis refresh winner's backend OAuth tokens. */
      oauthBackendRefreshHydrationPollIntervalMs: external_exports.number().min(200).max(5e3).optional(),
      /** Consecutive streamable-HTTP session HTTP 404s before quarantine (non-retryable). */
      streamableHttpSession404TombstoneThreshold: external_exports.number().min(1).max(50).optional(),
      healthProbeTimeoutMs: external_exports.number().min(1e3).max(12e4).optional(),
      /**
       * Kill switch for AQ-1514 progress-aware MCP tool-call timeouts.
       * When false, desktop tool calls use the legacy hard 1-hour timeout.
       */
      toolCallBoundedTimeoutEnabled: external_exports.boolean().optional(),
      /** Idle silence before a tool call times out (progress resets this). */
      toolCallIdleTimeoutMs: external_exports.number().min(5e3).max(30 * 6e4).optional(),
      /** Absolute wall-clock cap for one tool call, even with progress. */
      toolCallMaxTotalTimeoutMs: external_exports.number().min(5e3).max(60 * 6e4).optional(),
      degradedProbeDelayMs: external_exports.number().min(1e3).max(36e5).optional(),
      maxDegradedProbeFailures: external_exports.number().min(1).max(20).optional(),
      keepaliveProbeDelayMs: external_exports.number().min(1e4).max(36e5).optional(),
      keepaliveJitterMs: external_exports.number().min(0).max(36e5).optional(),
      stabilityThresholdMs: external_exports.number().min(5e3).max(6e5).optional(),
      stdioConnectFailuresAreNonRetryable: external_exports.boolean().optional(),
      retryNonRetryableOnWake: external_exports.boolean().optional(),
      nonRetryableWakeRetryCooldownMs: external_exports.number().min(1e3).max(36e5).optional(),
      retryNonRetryableAutomatically: external_exports.boolean().optional(),
      networkResumeReconnectEnabled: external_exports.boolean().optional(),
      networkResumeReconnectDebounceMs: external_exports.number().min(0).max(18e5).optional()
    };
    mcpReconnectConfigOverrideSchema = external_exports.object(mcpReconnectConfigFields).partial().extend({
      identifier: external_exports.string().optional(),
      hostname: external_exports.string().optional()
    }).refine(
      (value) => value.identifier !== void 0 || value.hostname !== void 0,
      {
        message: "Each mcp_reconnect_config override requires identifier and/or hostname."
      }
    );
    mcpReconnectConfigSchema = external_exports.object({
      ...mcpReconnectConfigFields,
      // nullish: native Statsig rejects undefined getValue fallbacks.
      overrides: external_exports.array(mcpReconnectConfigOverrideSchema).nullish()
    });
    DEFAULT_FIRST_WINDOW_REACTIVATION_INACTIVE_DAYS = 7;
    GLASS_FTUX_FIRST_ACTION_APP_KEYS = [
      "figma",
      "slack",
      "linear",
      "notion-workspace"
    ];
    GLASS_FTUX_FIRST_ACTION_ICON_COUNT = 3;
    GlassFtuxFirstActionConfigEntrySchema = external_exports.discriminatedUnion("type", [
      external_exports.object({
        type: external_exports.literal("app"),
        app: external_exports.enum(GLASS_FTUX_FIRST_ACTION_APP_KEYS),
        title: external_exports.string().min(1),
        description: external_exports.string().min(1),
        prompt: external_exports.string().min(1)
      }).strict(),
      external_exports.object({
        type: external_exports.literal("icon"),
        icon: external_exports.string().min(1),
        title: external_exports.string().min(1),
        description: external_exports.string().min(1),
        prompt: external_exports.string().min(1)
      }).strict()
    ]);
    GlassFtuxFirstActionConfigListSchema = external_exports.array(GlassFtuxFirstActionConfigEntrySchema).length(
      GLASS_FTUX_FIRST_ACTION_APP_KEYS.length + GLASS_FTUX_FIRST_ACTION_ICON_COUNT
    ).superRefine((entries, ctx) => {
      const appKeys = entries.flatMap(
        (entry) => entry.type === "app" ? [entry.app] : []
      );
      const iconCount = entries.length - appKeys.length;
      if (iconCount !== GLASS_FTUX_FIRST_ACTION_ICON_COUNT) {
        ctx.addIssue({
          code: external_exports.ZodIssueCode.custom,
          message: `Expected exactly ${GLASS_FTUX_FIRST_ACTION_ICON_COUNT} icon actions, got ${iconCount}`
        });
      }
      for (const appKey of GLASS_FTUX_FIRST_ACTION_APP_KEYS) {
        const matches = appKeys.filter(
          (candidate) => candidate === appKey
        ).length;
        if (matches !== 1) {
          ctx.addIssue({
            code: external_exports.ZodIssueCode.custom,
            message: `Expected exactly one "${appKey}" action, got ${matches}`
          });
        }
      }
    });
    GlassFtuxFirstActionRoleConfigSchema = external_exports.object({
      coding: GlassFtuxFirstActionConfigListSchema,
      tasks: GlassFtuxFirstActionConfigListSchema
    }).strict();
    GLASS_FTUX_FIRST_ACTION_JOB_ROLE_KEYS = [
      "software-engineer",
      "designer",
      "product-manager",
      "researcher",
      "data-scientist",
      "student",
      "marketer",
      "operations",
      "something-else"
    ];
    GlassFtuxFirstActionConfigByJobRoleSchema = external_exports.record(external_exports.string().max(100), GlassFtuxFirstActionRoleConfigSchema).superRefine((byJobRole, ctx) => {
      const allowed = new Set(GLASS_FTUX_FIRST_ACTION_JOB_ROLE_KEYS);
      for (const roleKey of Object.keys(byJobRole)) {
        if (!allowed.has(roleKey)) {
          ctx.addIssue({
            code: external_exports.ZodIssueCode.custom,
            message: `Unknown FTUX first-action job role key: ${roleKey}`,
            path: [roleKey]
          });
        }
      }
    });
    DYNAMIC_CONFIG_SCHEMAS = {
      mobile_iap_products: external_exports.object({
        products: external_exports.record(external_exports.string(), external_exports.enum(["pro", "pro_plus", "ultra"]))
      }),
      remote_workspace_readiness_config: external_exports.object({
        healthcheck_timeout_ms: external_exports.number().int().positive(),
        remote_extension_host_startup_grace_ms: external_exports.number().int().nonnegative()
      }),
      // Poll cadence for the cursor-blame commit poller (aiCodeTrackingService).
      ai_code_tracking_poll: external_exports.object({
        interval_ms: external_exports.number().int().positive()
      }),
      solidjs_stack_trace_limit: external_exports.object({
        stackTraceLimitFloor: external_exports.number().int().nonnegative()
      }),
      idle_extension_host_killer_config: external_exports.object({
        idleMinutesToKillExtensionHost: external_exports.number().int().nonnegative(),
        freeMemoryPercentageToKillExtensionHost: external_exports.number().min(0).max(100),
        // When cursor extension isolation is enabled (IDE only), whether the idle
        // killer also stops the user extension host. true = aggressive (kill the
        // user host too, more memory reclaimed but go-to-definition cold starts);
        // false = spare the user host and only stop Cursor builtin hosts. No effect
        // when isolation is disabled (single shared host is always stopped).
        killUserExtensionHost: external_exports.boolean()
      }),
      marketplace_listing_config: external_exports.object({
        rpcTimeoutMs: external_exports.number().int().positive()
      }),
      shell_exec_output_backpressure_config: external_exports.object({
        outputSuppressionWindowMs: external_exports.number().int().positive(),
        outputSuppressionThresholdCharsPerSecond: external_exports.number().int().positive(),
        outputSuppressionMinChars: external_exports.number().int().positive(),
        outputLimiterFlushIntervalMs: external_exports.number().int().positive(),
        outputLimiterMaxBufferedBytes: external_exports.number().int().positive(),
        extHostMinBatchIntervalMs: external_exports.number().int().positive(),
        extHostMaxBatchIntervalMs: external_exports.number().int().positive(),
        extHostBytesPerIntervalStep: external_exports.number().int().positive()
      }),
      editor_bugbot_config: external_exports.object({
        model: external_exports.string(),
        iterations: external_exports.number(),
        agentic_iterations: external_exports.number(),
        agentic_model: external_exports.string(),
        context_lines: external_exports.number()
      }),
      client_speculative_summarization_config: external_exports.object({
        tokenUsageThresholdPercentage: external_exports.number(),
        tolerancePercentage: external_exports.number(),
        /** Maximum age for an in-flight speculative summarization before considered stale (minutes) */
        inflightMaxAgeMinutes: external_exports.number(),
        /** Timeout for the speculative summaries stream (minutes) */
        speculativeStreamTimeoutMinutes: external_exports.number()
      }),
      new_conversation_ux_config: external_exports.object({
        enable: external_exports.boolean(),
        enabled_models: external_exports.array(external_exports.string()),
        force_enable_on_all_models: external_exports.boolean(),
        group_text: external_exports.boolean(),
        group_thinking: external_exports.boolean(),
        group_todos: external_exports.boolean(),
        group_edits: external_exports.boolean(),
        smooth_stream_enable: external_exports.boolean(),
        grouped_text_max_length: external_exports.number(),
        grouped_text_max_length_composer_family: external_exports.number(),
        tool_summary_mode: external_exports.string(),
        nest_tool_blocks: external_exports.boolean()
      }),
      meta_agent_config: external_exports.object({
        meta_parent_model: external_exports.string(),
        allow_subagent_followups: external_exports.boolean(),
        enable_notes: external_exports.boolean()
      }),
      task_card_tips: external_exports.object({
        startup_tips: external_exports.array(
          external_exports.object({
            id: external_exports.string(),
            text: external_exports.string(),
            enabled: external_exports.boolean().optional()
          })
        )
      }),
      product_tips_config: external_exports.object({
        tips: external_exports.array(
          external_exports.object({
            id: external_exports.string(),
            /**
             * Tip copy. To show OS-specific keyboard shortcuts, embed a
             * `{{key:commandId}}` token (optionally `{{key:commandId|fallback}}`)
             * instead of hardcoding keys — the client resolves it to the
             * platform label (e.g. `⌘D` on macOS, `Ctrl+D` elsewhere). Example:
             * "Use {{key:glass.splitTileHorizontalFromKeyboard|Ctrl+D}} to split
             * your view into tiled panes".
             */
            text: external_exports.string(),
            targetSurfaces: external_exports.array(external_exports.enum(["editor", "glass"])).min(1)
          }).strict()
        ),
        config: external_exports.object({
          intervalMs: external_exports.number().positive(),
          devIntervalMs: external_exports.number().positive().optional(),
          /** Minimum IDE semver. Clients below this version do not see product tips. */
          minClientVersion: external_exports.string()
        }).strict()
      }).strict(),
      agent_layout_migration: external_exports.object({
        showSettings: external_exports.boolean(),
        keepIsland: external_exports.boolean(),
        sidebarLocation: external_exports.enum(["left", "right", "user", "noop"])
      }),
      default_diff_mode: external_exports.object({
        default_diff_mode: external_exports.enum(["unified", "diffs"])
      }),
      switch_mode_tool_config: external_exports.object({
        enabledForNal: external_exports.boolean(),
        enabledForOal: external_exports.boolean(),
        fromModes: external_exports.array(external_exports.string()),
        targetModes: external_exports.array(external_exports.string())
      }),
      mcp_auth_status_copy_config: external_exports.object({
        authToolDescription: external_exports.string(),
        errorStatusMessage: external_exports.string(),
        needsAuthStatusMessageWithAuthTool: external_exports.string()
      }),
      mcp_reconnect_config: mcpReconnectConfigSchema,
      mcp_oauth_sweep_config: external_exports.object({
        /** Max age for OAuth attempt memento keys before they are swept (ms). */
        oauthAttemptTtlMs: external_exports.number().min(6e4).max(7 * 24 * 60 * 6e4),
        /** TTL for cross-process OAuth refresh lock (ms). */
        // nullish: native Statsig rejects undefined getValue fallbacks.
        refreshLockTtlMs: external_exports.number().min(2e3).max(12e4).nullish(),
        /** Max refresh lock hold (ms), including heartbeat renewals. */
        refreshLockMaxHoldMs: external_exports.number().min(3e4).max(36e5).optional(),
        /** TTL for cross-process OAuth registration lock (ms). */
        registrationLockTtlMs: external_exports.number().min(2e3).max(12e4).nullish()
      }),
      /** When enabled, preserve refresh tokens on clear network timeouts only; still wipe invalid-grant failures. */
      mcp_oauth_refresh_policy: external_exports.object({
        classifyBeforeWipe: external_exports.boolean()
      }),
      mcp_oauth_loopback_redirect: external_exports.object({
        enabled: external_exports.boolean(),
        denylist: external_exports.array(external_exports.string())
      }),
      /**
       * MCP OAuth Redis lock coordinator scoping and timing knobs. Coordination
       * itself is unconditional; these only decide which traffic it covers and
       * how long it waits.
       */
      mcp_oauth_backend_redis_lock_config: external_exports.object({
        operations: external_exports.array(external_exports.enum(["refresh", "registration"])),
        executorKinds: external_exports.array(
          external_exports.enum([
            "backendHttpMcp",
            "cloudAgent",
            "localIde",
            "remoteExtensionHost"
          ])
        ),
        providerAllowlist: external_exports.array(external_exports.string()),
        fallbackMode: external_exports.enum(["fail_open", "fail_closed"]),
        refreshLockTtlMs: external_exports.number().min(2e3).max(12e4),
        registrationLockTtlMs: external_exports.number().min(2e3).max(12e4),
        waitPollIntervalMs: external_exports.number().min(25).max(5e3),
        waitJitterMs: external_exports.number().min(0).max(5e3),
        maxWaitMs: external_exports.number().min(0).max(12e4)
      }),
      sand_pressure_cpu_profiler_config: external_exports.object({
        // A capture arms only when two pressure windows land within this span.
        sustainedPressureWindowMs: external_exports.number(),
        profileDurationMs: external_exports.number(),
        // Minimum time between capture starts.
        minIntervalMs: external_exports.number(),
        // Newest profiles kept on the box's disk.
        maxRetainedProfiles: external_exports.number()
      }),
      inline_diff_performance_config: external_exports.object({
        maxDecorations: external_exports.number()
      }),
      tray_refresh_config: external_exports.object({
        /** Allow Electron main to refresh cloud rows when no renderer is visible. */
        enableMainProcessCloudRefresh: external_exports.boolean().default(false),
        /** Unfocused poll while any tray agent is running. */
        activeIntervalMs: external_exports.number().int().min(5e3).max(36e5),
        /** Unfocused poll when the tray list is non-empty and idle. */
        idleIntervalMs: external_exports.number().int().min(5e3).max(36e5),
        /** Unfocused poll when the tray list is empty. */
        emptyIntervalMs: external_exports.number().int().min(5e3).max(36e5),
        /** Min gap between hover/click refresh requests. */
        engagementThrottleMs: external_exports.number().int().min(1e3).max(6e4),
        /** Max agent rows across all tray sections. */
        menuCap: external_exports.number().int().min(1).max(100),
        /** Background poll while unfocused. */
        enablePoll: external_exports.boolean(),
        /** Refresh on tray hover/click. */
        enableEngagement: external_exports.boolean(),
        /** Refresh on resume / unlock-screen. */
        enablePower: external_exports.boolean()
      }),
      performance_events_config: external_exports.object({
        enabled: external_exports.boolean(),
        flushIntervalMs: external_exports.number(),
        sampleRate: external_exports.number(),
        maxScriptsPerLoaf: external_exports.number(),
        maxBatchBytes: external_exports.number(),
        loafThresholdMs: external_exports.number(),
        maxEventsPerFlush: external_exports.number()
      }),
      composer_sandboxing_promo: external_exports.object({
        version: external_exports.number()
      }),
      sandbox_default_network_allowlist: external_exports.object({
        allowlist: external_exports.array(external_exports.string())
      }),
      playwright_log_configs: external_exports.object({
        logSizeThreshold: external_exports.number(),
        logPreviewLines: external_exports.number(),
        logPreviewChars: external_exports.number()
      }),
      privacy_mode_acknowledgement_onboarding: external_exports.object({
        mode: external_exports.enum(["off", "on_logged_in", "on"])
      }),
      tools_concurrency_config: external_exports.object({
        // Map of tool names to their concurrency settings
        // Tool names match ClientSideToolV2 enum string values (e.g., "RIPGREP_RAW_SEARCH")
        tools: external_exports.record(
          external_exports.string(),
          external_exports.object({
            ttl: external_exports.number().optional(),
            maxConcurrent: external_exports.number().optional()
          })
        ),
        // Default values for tools not explicitly configured
        defaultTtl: external_exports.number(),
        defaultMaxConcurrent: external_exports.number()
      }),
      client_rg: external_exports.object({
        num_threads: external_exports.number(),
        fallback_num_threads: external_exports.number(),
        use_batch_executor: external_exports.boolean(),
        batch_executor_wait_ms: external_exports.number()
      }),
      http2_ping_config: external_exports.object({
        enabled: external_exports.array(external_exports.string()),
        pingIdleConnection: external_exports.boolean().nullable(),
        pingIntervalMs: external_exports.number().nullable(),
        pingTimeoutMs: external_exports.number().nullable(),
        idleConnectionTimeoutMs: external_exports.number().nullable()
      }),
      http2_agent_connection_pool_config: external_exports.object({
        poolSize: external_exports.number()
      }),
      http1_keepalive_config: external_exports.object({
        keepAliveInitialDelayMs: external_exports.number().nullable()
      }),
      // Live-tunable knobs for the dark WebSocket durability probe (master gate
      // `ws_dark_durability_probe`). All three params default to today's hardcoded
      // client constants and are clamped client-side (see cursor-network's
      // ws-reachability-probe.ts) so a bad remote value cannot make the probe
      // abusive: idle hold is capped below the server's 45s socket lifetime, the
      // echo/verification timeout has a floor + ceiling, and concurrency has a
      // small cap. Client-read only.
      ws_dark_durability_probe_config: external_exports.object({
        // Idle hold between the initial and final echo, in ms (default ~30s).
        idleHoldMs: external_exports.number(),
        // Per-echo verification timeout / cadence, in ms (default 5s).
        echoTimeoutMs: external_exports.number(),
        // Number of concurrent probe sockets (default 4).
        concurrency: external_exports.number()
      }),
      abort_controller_logging_config: external_exports.object({
        sampling_rate: external_exports.number()
      }),
      hooks_client_config: external_exports.object({
        // How long the agent submit gate waits for managed hooks to finish loading
        // before proceeding, in milliseconds (EXTY-779 readiness barrier).
        hooks_ready_timeout_ms: external_exports.number()
      }),
      composer_hang_detection_config: external_exports.object({
        thresholds_ms: external_exports.array(external_exports.number())
      }),
      composer_errors_without_button_support: external_exports.object({
        error_type_denylist: external_exports.array(external_exports.string())
      }),
      nal_stall_detector_timeout_config: external_exports.object({
        advisoryTimeoutMs: external_exports.number(),
        failTimeoutMs: external_exports.number()
      }),
      nal_request_context_blob_transport_config: external_exports.object({
        mode: external_exports.enum(["legacy", "dual", "ref_only"]),
        max_blob_bytes: external_exports.number().int().positive(),
        max_inline_dynamic_bytes: external_exports.number().int().positive()
      }),
      simulated_thinking_error_timeout: external_exports.object({
        timeout_ms: external_exports.number()
      }),
      agent_loop_phase_display: external_exports.object({
        enabled: external_exports.boolean(),
        min_display_threshold_ms: external_exports.number()
      }),
      in_app_ads_dev_override_config: external_exports.object({
        ad_id_to_show: external_exports.string()
      }),
      in_app_ads_quiet_period_config: external_exports.object({
        quiet_period_ms: external_exports.number(),
        first_launch_quiet_period_ms: external_exports.number()
      }),
      environment_setup_resume_config: external_exports.object({
        max_resume_age_ms: external_exports.number().int().min(MIN_ENVIRONMENT_SETUP_MAX_RESUME_AGE_MS).max(MAX_ENVIRONMENT_SETUP_MAX_RESUME_AGE_MS)
      }),
      perf_monitor_control: external_exports.object({
        enabled: external_exports.boolean(),
        subsample_polling_rate_sec: external_exports.number(),
        sample_polling_rate_min: external_exports.number()
      }),
      glass_reactivated_user_routing_config: external_exports.object({
        user_routing_enabled: external_exports.boolean(),
        inactive_days: external_exports.number(),
        ch_timeout_ms: external_exports.number(),
        ch_cache_ttl_seconds: external_exports.number(),
        /** Kill switch for client-local first-window reactivation (disk-mirrored). */
        local_routing_enabled: external_exports.boolean()
      }),
      retry_interceptor_config: external_exports.object({
        // Array of retriable error configurations
        // Each entry specifies a code and optional errorMessage substring to match
        retriableErrors: external_exports.array(
          external_exports.object({
            // ConnectRPC error code name (e.g., "Unavailable", "Internal")
            code: external_exports.string(),
            // Optional substring to match in error message
            errorMessage: external_exports.string().optional(),
            // Optional method name to scope this rule to a specific RPC method
            method: external_exports.string().optional()
          })
        )
      }),
      retry_interceptor_params_config: external_exports.object({
        // Override parameters for retry interceptor behavior.
        // nullish: native Statsig rejects undefined getValue fallbacks.
        maxRetries: external_exports.number().nullish(),
        baseDelayMs: external_exports.number().nullish(),
        maxDelayMs: external_exports.number().nullish()
      }),
      text_delta_pacing_config: external_exports.object({
        // Max chars released per frame-driven coalescer flush; 0 disables pacing
        // (pure coalescing). Codex desktop uses 24.
        targetCharsPerFrame: external_exports.number(),
        // A frame releases at least ceil(buffered/maxLagFrames) chars so display
        // lag stays bounded under sustained pressure.
        maxLagFrames: external_exports.number(),
        // Max ms an ordering barrier waits for a graceful paced drain before
        // force-flushing; 0 = barriers flush instantly.
        barrierMaxWaitMs: external_exports.number()
      }),
      extension_monitor_control: external_exports.object({
        local_enabled: external_exports.boolean(),
        backend_reporting_enabled: external_exports.boolean(),
        // Gates per-process network bandwidth diagnostics (nettop reads, sample
        // network fields, live column). Optional and off unless explicitly set true.
        network_diagnostics_reporting_enabled: external_exports.boolean().optional(),
        subsample_polling_rate_sec: external_exports.number(),
        sample_polling_rate_min: external_exports.number()
      }),
      agent_memory_pressure_monitor: external_exports.object({
        // Master switch for the client-side monitor that identifies agent-spawned
        // processes and reports them under sustained low system memory. When false
        // the monitor is a complete no-op.
        monitor_enabled: external_exports.boolean(),
        // How long available memory must stay low, in seconds, before a report is
        // produced (converted to consecutive proclist samples at the configured
        // sampling cadence).
        low_memory_sustained_sec: external_exports.number(),
        // Minimum observed age, in seconds, for an agent-spawned process to be
        // included in a report. 0 includes every currently-observed process.
        min_agent_process_age_sec: external_exports.number(),
        // Memory is considered low when availability drops below this percentage
        // of total memory OR below the absolute floor in GB.
        low_memory_available_pct: external_exports.number(),
        low_memory_available_abs_gb: external_exports.number(),
        // System CPU utilization (0-100, all cores) at or above which the system
        // is considered under CPU pressure.
        cpu_high_pct: external_exports.number(),
        // How long CPU must stay high, in seconds, before a report is produced
        // (converted to consecutive proclist samples at the configured cadence).
        cpu_high_sustained_sec: external_exports.number(),
        // Agent processes below this CPU utilization (0-100, per core) are left
        // out of a report, so it surfaces the actual CPU consumers.
        min_reported_cpu_pct: external_exports.number()
      }),
      sand_process_metrics: external_exports.object({
        local_enabled: external_exports.boolean(),
        backend_reporting_enabled: external_exports.boolean(),
        subsample_polling_rate_sec: external_exports.number(),
        sample_polling_rate_min: external_exports.number()
      }),
      sand_rpc_tracing: external_exports.object({
        // Master switch for the Sand desktop backend-RPC CLIENT spans; when off
        // the interceptor is a pure passthrough (no spans, no traceparent header).
        enabled: external_exports.boolean(),
        // Fraction (0..1) of desktop-minted RPCs that record a span, decided per
        // request; read live so a Statsig change applies without restart.
        sample_ratio: external_exports.number()
      }),
      gc_trace_control: external_exports.object({
        enabled: external_exports.boolean(),
        drain_interval_sec: external_exports.number()
      }),
      disable_infinite_cloud_agent_stream_retries: external_exports.object({
        enabled: external_exports.boolean()
      }),
      cloud_agent_shared_blob_cache: external_exports.object({
        /** Max bytes for the IDE's shared cloud agent blob cache. */
        max_bytes: external_exports.number()
      }),
      // Minimum Sand desktop version, as two independently movable floors:
      //  - min_version: DESKTOP updater floor (real stamped app version → update blocker).
      //  - backend_min_version: BACKEND gate on desktop-originated box endpoints
      //    (utils/sandMinClientVersionGate.ts). Keep the code fallback "". Intended
      //    prod floor after the accurate-version client ships and dry-run confirms
      //    coverage: "0.1.255". Separate from min_version because every build that
      //    still sends frozen 0.1.0 on the wire would share that desktop floor and
      //    block the whole fleet. While "" the backend gate only dry-runs.
      sand_min_client_version: external_exports.object({
        min_version: external_exports.string(),
        backend_min_version: external_exports.string()
      }),
      // Sand-mobile build support. An install below `min_recommended_build` gets a
      // dismissible update prompt; below `min_allowed_build` it must update before
      // continuing. The floor is the native build number (iOS `CFBundleVersion`),
      // not a version string, because CI stamps that number per release.
      // A floor of 0 keeps that level off. The client also requires an https
      // apple.com / cursor.com `update_url`, so a bad config fails open.
      sand_mobile_version_support: external_exports.object({
        min_recommended_build: external_exports.number(),
        min_allowed_build: external_exports.number(),
        update_url: external_exports.string()
      }),
      sand_computer_use_playwright_config: external_exports.object({
        modelId: external_exports.string().min(1),
        maxMode: external_exports.boolean(),
        parameters: external_exports.array(
          external_exports.object({
            id: external_exports.string().min(1),
            value: external_exports.string()
          })
        )
      }),
      // The complete model selection Sand's browserUse subagent runs on while the
      // sand_browser_use_subagent gate is on (the gate that offers the subagent at
      // all). Read in the Sand host via getBrowserUseModelOverride; when the gate
      // is off the subagent does not exist, so this config never applies.
      sand_browser_use_model: external_exports.object({
        modelId: external_exports.string().min(1),
        maxMode: external_exports.boolean(),
        parameters: external_exports.array(
          external_exports.object({
            id: external_exports.string().min(1),
            value: external_exports.string()
          })
        )
      }),
      // Grok bot conversation-bundle size limits (MB), enforced only while the
      // grok_bot_conversation_gc gate is on: past soft_limit_mb the host schedules
      // the background reachability sweep; a bundle still over hard_limit_mb after
      // the turn-start sweep refuses the turn. Read live per evaluation in the
      // grok bot host (not pinned at bootstrap), so a raise reaches a capped
      // conversation without a host restart. Non-positive values fall back to the
      // defaults.
      grok_bot_conversation_size_limits: external_exports.object({
        soft_limit_mb: external_exports.number(),
        hard_limit_mb: external_exports.number()
      }),
      // Sand's named-model allowlist outside `sand_model_selection`, plus optional
      // parameters mobile applies when the user explicitly picks a model.
      sand_model_filter: external_exports.object({
        allowedModelIds: external_exports.array(external_exports.string()),
        defaultParameters: external_exports.record(
          external_exports.string().min(1),
          external_exports.array(
            external_exports.object({
              id: external_exports.string().min(1),
              value: external_exports.string()
            })
          )
        )
      }),
      // The complete model request Sand's `sand_model_selection` TREATMENT arm
      // runs on: a catalog model id plus whatever structured parameters that model
      // supports. It replaces the retired `sand_default_model_auto` boolean gate,
      // whose only expressible destination was the backend Auto tier. Read live per
      // turn in the Sand host and decoded there by resolveSandDefaultModelConfig
      // (sand/src/shared/node/experiments/sand-model-config.ts), which refuses anything this schema
      // would reject and every payload below and keeps the turn on Sand's baked-in
      // default instead. Users outside the experiment, the control arm, explicit
      // user model selections, and the independent summarizer / computer-use /
      // pinned-subagent models are never affected.
      // No `version` key, and not `.strict()`: an unrecognized top-level key is
      // dropped rather than refusing the payload, so a console value still carrying
      // the retired `version` keeps routing as it does today.
      sand_default_model: external_exports.object({
        // The catalog model id to request, verbatim — a named model
        // (`claude-opus-4-8`, `gpt-5.6-sol`) or a routed tier (`default` for
        // Auto). Empty means "no override": the treatment arm keeps Sand's
        // baked-in default Opus request, byte-identical to the control arm.
        modelId: external_exports.string(),
        maxMode: external_exports.boolean(),
        // The model's parameters as structured id/value pairs — exactly the
        // `RequestedModel.parameters` wire shape Sand's own picker persists,
        // never a legacy encoded slug. Ids must be unique, and a routed model id
        // must carry none (routed tiers own their parameters server-side).
        parameters: external_exports.array(
          external_exports.object({
            id: external_exports.string().min(1),
            value: external_exports.string()
          })
        )
      }),
      // The `sand_default_model` counterpart for AUTOMATION runs: the model request
      // an allocated `sand_model_selection` user's automation wakes use instead of
      // `sand_default_model`. Same contract in every respect — same fields, same
      // shallow top-level inheritance over the fallback below, same decoder
      // (resolveSandDefaultModelConfig in sand/src/shared/node/experiments/sand-model-config.ts) —
      // so the two cannot drift. It applies only while the experiment is active,
      // and only to turns this box's own automation runtime stamped
      // `requestSource: "automation"`: a scheduled/event/"Run now" wake, the LOCAL
      // members of a room it fires, their subagents, and a forced-upgrade resume of
      // one. A member turn a foreign room host requests over the cross-user relay
      // is excluded — the receiving box cannot verify that claim — and a refused
      // payload falls back to `sand_default_model`, i.e. today's behavior.
      sand_automations_model: external_exports.object({
        modelId: external_exports.string(),
        maxMode: external_exports.boolean(),
        parameters: external_exports.array(
          external_exports.object({
            id: external_exports.string().min(1),
            value: external_exports.string()
          })
        )
      }),
      /**
       * Sync-based agent-store client knobs (glass / IDE / CLI / private workers).
       * Top-level fields apply to every surface; optional `surfaces.ide|cli|
       * private_worker` overrides layer on top. Clients clamp via
       * resolveAgentStoreSyncClientConfig.
       */
      agent_store_sync_client_config: external_exports.object({
        sync_debounce_ms: external_exports.number().int().min(250).max(36e5),
        sync_backoff_base_ms: external_exports.number().int().min(100).max(36e5),
        sync_backoff_max_ms: external_exports.number().int().min(100).max(36e5),
        passive_retry_interval_ms: external_exports.number().int().min(0).max(36e5),
        passive_index_poll_interval_ms: external_exports.number().int().min(0).max(36e5),
        max_file_size_bytes: external_exports.number().int().min(1024).max(1024 * 1024 * 1024),
        token_refresh_buffer_ms: external_exports.number().int().min(0).max(10 * 6e4),
        rpc_retry_max_attempts: external_exports.number().int().min(1).max(10),
        rpc_retry_base_delay_ms: external_exports.number().int().min(1).max(6e4),
        rpc_retry_max_delay_ms: external_exports.number().int().min(1).max(5 * 6e4),
        rpc_retry_multiplier: external_exports.number().min(1).max(10),
        rpc_timeout_ms: external_exports.number().int().min(1e3).max(6e5),
        blob_idle_timeout_ms: external_exports.union([
          external_exports.literal(0),
          external_exports.number().int().min(1e3).max(6e5)
        ]),
        // `0` disables the whole-round watchdog.
        sync_round_timeout_ms: external_exports.union([
          external_exports.literal(0),
          external_exports.number().int().min(3e4).max(36e5)
        ]),
        sync_round_unwind_timeout_ms: external_exports.number().int().min(1e3).max(6e5),
        lock_release_failure_threshold: external_exports.number().int().min(1).max(20),
        // `0` disables host suspend/resume detection.
        resume_gap_threshold_ms: external_exports.union([
          external_exports.literal(0),
          external_exports.number().int().min(3e4).max(36e5)
        ]),
        // `0` disables the dirty-passive stalled-holder watchdog (observability).
        dirty_passive_stalled_threshold_ms: external_exports.union([
          external_exports.literal(0),
          external_exports.number().int().min(3e4).max(36e5)
        ]),
        s3_concurrency: external_exports.number().int().min(1).max(64),
        list_concurrency: external_exports.number().int().min(1).max(64),
        hash_concurrency: external_exports.number().int().min(1).max(64),
        presign_concurrency: external_exports.number().int().min(1).max(64),
        multipart_upload_threshold_bytes: external_exports.number().int().min(5 * 1024 * 1024).max(1024 * 1024 * 1024),
        multipart_part_size_bytes: external_exports.number().int().min(5 * 1024 * 1024).max(512 * 1024 * 1024),
        multipart_presign_window_size: external_exports.number().int().min(1).max(32),
        // Max pinned to the server presign cap (`agentStore:maxPresignFiles`).
        pull_presign_window_size: external_exports.number().int().min(1).max(1e3),
        multipart_complete_max_attempts: external_exports.number().int().min(1).max(5),
        multipart_max_restarts: external_exports.number().int().min(0).max(2),
        multipart_max_conflict_renames: external_exports.number().int().min(0).max(2),
        multipart_max_expiry_refreshes: external_exports.number().int().min(0).max(3),
        write_barrier_timeout_ms: external_exports.number().int().min(0).max(6e4),
        scoped_reserved_slots: external_exports.number().int().min(0).max(8),
        path_sync_request_poll_ms: external_exports.number().int().min(0).max(6e4),
        path_sync_request_wait_poll_ms: external_exports.number().int().min(1).max(6e4),
        surfaces: external_exports.record(
          external_exports.string(),
          external_exports.object({
            sync_debounce_ms: external_exports.number().int().min(250).max(36e5).optional(),
            sync_backoff_base_ms: external_exports.number().int().min(100).max(36e5).optional(),
            sync_backoff_max_ms: external_exports.number().int().min(100).max(36e5).optional(),
            passive_retry_interval_ms: external_exports.number().int().min(0).max(36e5).optional(),
            passive_index_poll_interval_ms: external_exports.number().int().min(0).max(36e5).optional(),
            max_file_size_bytes: external_exports.number().int().min(1024).max(1024 * 1024 * 1024).optional(),
            token_refresh_buffer_ms: external_exports.number().int().min(0).max(10 * 6e4).optional(),
            rpc_retry_max_attempts: external_exports.number().int().min(1).max(10).optional(),
            rpc_retry_base_delay_ms: external_exports.number().int().min(1).max(6e4).optional(),
            rpc_retry_max_delay_ms: external_exports.number().int().min(1).max(5 * 6e4).optional(),
            rpc_retry_multiplier: external_exports.number().min(1).max(10).optional(),
            rpc_timeout_ms: external_exports.number().int().min(1e3).max(6e5).optional(),
            blob_idle_timeout_ms: external_exports.union([external_exports.literal(0), external_exports.number().int().min(1e3).max(6e5)]).optional(),
            sync_round_timeout_ms: external_exports.union([
              external_exports.literal(0),
              external_exports.number().int().min(3e4).max(36e5)
            ]).optional(),
            sync_round_unwind_timeout_ms: external_exports.number().int().min(1e3).max(6e5).optional(),
            lock_release_failure_threshold: external_exports.number().int().min(1).max(20).optional(),
            resume_gap_threshold_ms: external_exports.union([
              external_exports.literal(0),
              external_exports.number().int().min(3e4).max(36e5)
            ]).optional(),
            dirty_passive_stalled_threshold_ms: external_exports.union([
              external_exports.literal(0),
              external_exports.number().int().min(3e4).max(36e5)
            ]).optional(),
            s3_concurrency: external_exports.number().int().min(1).max(64).optional(),
            list_concurrency: external_exports.number().int().min(1).max(64).optional(),
            hash_concurrency: external_exports.number().int().min(1).max(64).optional(),
            presign_concurrency: external_exports.number().int().min(1).max(64).optional(),
            multipart_upload_threshold_bytes: external_exports.number().int().min(5 * 1024 * 1024).max(1024 * 1024 * 1024).optional(),
            multipart_part_size_bytes: external_exports.number().int().min(5 * 1024 * 1024).max(512 * 1024 * 1024).optional(),
            multipart_presign_window_size: external_exports.number().int().min(1).max(32).optional(),
            pull_presign_window_size: external_exports.number().int().min(1).max(1e3).optional(),
            multipart_complete_max_attempts: external_exports.number().int().min(1).max(5).optional(),
            multipart_max_restarts: external_exports.number().int().min(0).max(2).optional(),
            multipart_max_conflict_renames: external_exports.number().int().min(0).max(2).optional(),
            multipart_max_expiry_refreshes: external_exports.number().int().min(0).max(3).optional(),
            write_barrier_timeout_ms: external_exports.number().int().min(0).max(6e4).optional(),
            scoped_reserved_slots: external_exports.number().int().min(0).max(8).optional(),
            path_sync_request_poll_ms: external_exports.number().int().min(0).max(6e4).optional(),
            path_sync_request_wait_poll_ms: external_exports.number().int().min(1).max(6e4).optional()
          }).strict()
        ).default({})
      }).strict(),
      gemini_video_attachment_config: external_exports.object({
        maxBytes: external_exports.number().int().positive(),
        inlineMaxBytes: external_exports.number().int().positive(),
        signedUrlMaxBytes: external_exports.number().int().positive(),
        cloudMaxVideoAttachmentsPerRequest: external_exports.number().int().nonnegative(),
        cloudMaxDocumentAttachmentsPerRequest: external_exports.number().int().nonnegative(),
        localMaxVideoAttachmentsPerRequest: external_exports.number().int().positive(),
        localMaxTotalInlineVideoBytesPerRequest: external_exports.number().int().positive()
      }),
      background_composer_list_limit: external_exports.object({
        limit: external_exports.number()
      }),
      switch_to_model_slug_config: external_exports.object({
        /** The model slug to switch to when the switchToDynamicModelSlug command is executed */
        modelSlug: external_exports.string(),
        modelIdWithParams: external_exports.object({
          modelId: external_exports.string(),
          params: external_exports.array(
            external_exports.object({
              id: external_exports.string(),
              value: external_exports.string()
            })
          )
        })
      }),
      debug_mode_ui_instructions_config: external_exports.object({
        proceed_instructions: external_exports.string(),
        mark_fixed_instructions: external_exports.string()
      }),
      user_intent_config: external_exports.object({
        /** Maximum number of recent chats to read */
        maxChatsToRead: external_exports.number(),
        /** Maximum number of projects to group */
        maxProjectsToGroup: external_exports.number(),
        /** Model to use for user intent generation */
        model: external_exports.string(),
        /** The first step prompt template (context gathering). Use placeholders: {{agentTranscriptsPath}}, {{projectDirPath}}, {{maxChatsToRead}}, {{maxProjectsToGroup}}, {{userIntentDirPath}}, {{finalUserIntentDirPath}} */
        promptTemplate: external_exports.string(),
        /** The second step prompt template (file writing). Use placeholders: {{agentTranscriptsPath}}, {{projectDirPath}}, {{maxChatsToRead}}, {{maxProjectsToGroup}}, {{userIntentDirPath}}, {{finalUserIntentDirPath}} */
        secondStepPromptTemplate: external_exports.string()
      }),
      browser_default_url_config: external_exports.object({
        defaultUrl: external_exports.string()
      }),
      glass_per_app_tabs_config: external_exports.object({
        agentTabSelectionTTL: external_exports.number()
      }),
      glass_tiling_config: external_exports.object({
        showDraftsInSidebar: external_exports.boolean()
      }),
      glass_fsd_launch_pill_config: external_exports.object({
        /** Primary label on the FSD launch pill in Glass followup chrome. */
        pillLabel: external_exports.string().min(1).max(80),
        /** Tooltip shown on hover/focus for the launch pill. */
        tooltip: external_exports.string().min(1).max(240),
        /** aria-label for the cloud/local runtime dropdown trigger. */
        dropdownAriaLabel: external_exports.string().min(1).max(120),
        /** Dropdown menu option for cloud FSD. */
        cloudOptionLabel: external_exports.string().min(1).max(80),
        /** Dropdown menu option for local FSD. */
        localOptionLabel: external_exports.string().min(1).max(80),
        /** Fix-CI pill label when exactly one check failed (default chrome copy). */
        fixCiPillSingleLabel: external_exports.string().min(1).max(80),
        /** Fix-CI pill label template when multiple checks failed; use `{count}`. */
        fixCiPillPluralLabelTemplate: external_exports.string().min(1).max(120),
        fixCiPillLoadingLabel: external_exports.string().min(1).max(80),
        fixCiPillLoadingProgressLabel: external_exports.string().min(1).max(80),
        /** Fix-CI pill copy shown when `full_self_driving_glass` is enabled. */
        fsdFixCiPillSingleLabel: external_exports.string().min(1).max(80),
        /** FSD Fix-CI pill plural template when multiple checks failed; use `{count}`. */
        fsdFixCiPillPluralLabelTemplate: external_exports.string().min(1).max(120),
        fsdFixCiPillLoadingLabel: external_exports.string().min(1).max(80),
        fsdFixCiPillLoadingProgressLabel: external_exports.string().min(1).max(80)
      }),
      glass_btw_side_question_prompt_config: external_exports.object({
        promptTemplate: external_exports.string()
      }),
      // Per-repository LRU cap for the Glass loaded-agent caches (local and cloud each); clients clamp to [2, 10].
      glass_loaded_agent_lru_cap: external_exports.object({
        max_loaded_agents: external_exports.number().int().min(2).max(10)
      }),
      // Datadog reporting of Glass workspace lifecycle: materialized gauges plus
      // created/closed/GC-finalized counters from the WorkspaceRetentionTracker.
      glass_workspace_lifecycle_metrics: external_exports.object({
        enabled: external_exports.boolean(),
        /** Interval in milliseconds between metric sweeps. */
        sweep_interval_ms: external_exports.number().int().positive(),
        /** Age in milliseconds after close before a still-unfinalized workspace counts as retained (leak signal). */
        retained_after_close_threshold_ms: external_exports.number().int().positive()
      }),
      glass_pr_operations_polling_config: external_exports.object({
        /** Glass PR tab CI checks (`usePullRequestChecks`). */
        prChecksPollIntervalMs: external_exports.number().int().positive(),
        prChecksPollMaxBackoffMs: external_exports.number().int().positive(),
        /** Per-error backoff multiplier for Glass PR checks polling (>= 1). */
        prChecksErrorBackoffMultiplier: external_exports.number().min(1).max(4),
        /** Redis TTL for SCM PR check status cache (`scmPullRequestCheckStatusCache`). */
        prChecksCacheTtlSeconds: external_exports.number().int().positive(),
        /** Redis TTL for SCM PR metadata cache (`scmPullRequestCache` metadata entries). */
        scmPrMetadataCacheTtlSeconds: external_exports.number().int().positive(),
        /** Per-viewer detailed PR status blob cache (`scmPullRequestCache`). */
        scmPrDetailedStatusCacheTtlSeconds: external_exports.number().int().positive(),
        /** Branch → PR URL list cache when at least one PR exists (`scmPullRequestForBranchCache`). */
        scmPrForBranchCacheTtlWhenPrsSeconds: external_exports.number().int().positive(),
        /** Branch → PR URL list negative cache (`scmPullRequestForBranchCache`). */
        scmPrForBranchCacheTtlWhenEmptySeconds: external_exports.number().int().positive(),
        /** PR codeowners path lookup cache (`scmPullRequestCodeownersCache`). */
        scmPrCodeownersCacheTtlSeconds: external_exports.number().int().positive(),
        /** PR commits page cache (`scmPullRequestPanelDataCache`). */
        scmPrCommitsCacheTtlSeconds: external_exports.number().int().positive(),
        /** PR timeline events page cache (`scmPullRequestPanelDataCache`). */
        scmPrTimelineEventsCacheTtlSeconds: external_exports.number().int().positive(),
        /** PR discussions cache (`scmPullRequestPanelDataCache`). */
        scmPrDiscussionsCacheTtlSeconds: external_exports.number().int().positive(),
        /** Successful check log excerpt cache (`scmPullRequestCheckLogExcerptCache`). */
        scmPrCheckLogExcerptOkTtlSeconds: external_exports.number().int().positive(),
        /** Miss / non-OK check log excerpt cache (`scmPullRequestCheckLogExcerptCache`). */
        scmPrCheckLogExcerptNegativeTtlSeconds: external_exports.number().int().positive(),
        /** Redis breaker after checks-scoped auth failure (`getDetailedPullRequestStatus`). */
        detailedPrStatusChecksScopedAuthBreakerTtlSeconds: external_exports.number().int().positive(),
        /** GitLab emoji reaction idempotency cache (`providerGitlab`). */
        scmGitlabEmojiReactionCacheTtlSeconds: external_exports.number().int().positive(),
        /** Local agent sidebar/header PR metadata batch refresh. */
        localAgentPrHeaderBatchPollIntervalMs: external_exports.number().int().positive(),
        /** Steady-state local agent PR state refresh. */
        localAgentPrStatePollIntervalMs: external_exports.number().int().positive(),
        /** Wall-clock offsets for local PR burst bumps after git/PR actions. */
        localAgentPrBurstBumpOffsetsMs: external_exports.array(external_exports.number().int().nonnegative()),
        /** Steady-state cloud agent PR state poller interval. */
        cloudAgentPrStatePollIntervalMs: external_exports.number().int().positive(),
        /** Wall-clock offsets for cloud PR burst bumps after git/PR actions. */
        cloudAgentPrBurstBumpOffsetsMs: external_exports.array(external_exports.number().int().nonnegative()),
        /** Cap cloud agent PR state poller error backoff (ms). */
        cloudAgentPrStatePollMaxBackoffMs: external_exports.number().int().positive(),
        /** Per-failure backoff multiplier for cloud PR state poller (>= 1). */
        cloudAgentPrErrorBackoffMultiplier: external_exports.number().min(1).max(4)
      }),
      cloud_agent_stream_reattach: external_exports.object({
        /** Kill switch: when false, a reconnect always resumes from the last offset (pre-fix behavior). */
        enabled: external_exports.boolean(),
        /** Reconnect gap past which the client re-attaches fresh and hydrates the snapshot atomically instead of replaying the missed backlog through the live lane. */
        rehydrateAfterMs: external_exports.number().int().nonnegative()
      }),
      tool_limits_config: external_exports.object({
        /** Maximum file size in bytes for deep search (default: 2MB) */
        readFilesToolMaxFileSizeInBytes: external_exports.number(),
        /** Maximum file size in characters before switching to search/replace (default: 150000) */
        editFileToolMaxFileSizeInChars: external_exports.number(),
        /** Maximum number of results for file search (default: 10) */
        fileSearchToolMaxResults: external_exports.number(),
        /** Character budget for list_dir_v2 on client side (default: 1000) */
        listDirV2ClientSideCharacterBudget: external_exports.number(),
        /** Maximum file size in bytes for read_file_v2 (default: 200MB) */
        readFileV2ToolMaxFileSizeInBytes: external_exports.number(),
        /** Maximum computation time in ms for composer diff (default: 1000) */
        composerDiffMaxComputationTimeMs: external_exports.number()
      }),
      /** Update prompt configuration for controlling frequency and throttling */
      update_prompt_config: external_exports.object({
        /** Minimum hours between any two prompts for a user */
        min_hours_between_prompts: external_exports.number(),
        /** Maximum times to prompt about a specific target version */
        max_prompts_per_version: external_exports.number(),
        /** Maximum prompts per day */
        max_prompts_per_day: external_exports.number(),
        /** How long "Remind me later" suppresses prompts (hours) */
        snooze_duration_hours: external_exports.number()
      }),
      internal_release_track_override: external_exports.object({
        releaseTrack: external_exports.string(),
        statsigUrl: external_exports.string(),
        // Unlocks dogfood/candidate as selectable tracks without forcing one.
        unlockInternalTracks: external_exports.boolean()
      }),
      sand_internal_release_track_override: external_exports.object({
        // Managed track override; "" leaves the user's saved selection in charge.
        releaseTrack: external_exports.string(),
        // Reveals internal tracks (dogfood) in Sand's picker without forcing one.
        unlockInternalTracks: external_exports.boolean()
      }),
      /** Configuration for giant JSON.stringify detection */
      giant_json_stringify_config: external_exports.object({
        /** Threshold in bytes above which to report to Sentry */
        sentry_threshold_bytes: external_exports.number(),
        /** When true, attach the JSON content to the Sentry error */
        attach_content: external_exports.boolean()
      }),
      /** Configuration for giant buffer retention detection */
      giant_buffer_retention_config: external_exports.object({
        /** Threshold in bytes above which to track VSBuffer allocations */
        allocation_threshold_bytes: external_exports.number(),
        /** Threshold in bytes above which to track blob URLs */
        blob_url_threshold_bytes: external_exports.number(),
        /** Age in milliseconds before a live allocation/blob URL is reported */
        retention_age_ms: external_exports.number(),
        /** Sweep interval in milliseconds */
        sweep_interval_ms: external_exports.number()
      }),
      /** Configuration for giant JSON.parse detection */
      giant_json_parse_config: external_exports.object({
        /** Threshold in bytes above which to report to Sentry */
        sentry_threshold_bytes: external_exports.number()
      }),
      /** Configuration for giant VSBuffer decode (TextDecoder) detection */
      giant_vsbuffer_decode_config: external_exports.object({
        /** Threshold in bytes above which to report to Sentry */
        sentry_threshold_bytes: external_exports.number()
      }),
      /** MCP IPC timeouts (ms) */
      mcp_ipc_timeouts: external_exports.object({
        metadata_timeout_ms: external_exports.number(),
        lifecycle_timeout_ms: external_exports.number(),
        dashboard_timeout_ms: external_exports.number(),
        recovery_per_retry_timeout_ms: external_exports.number()
      }),
      /** Configuration for the agent-backend override - list of models eligible for the claude-code backend */
      cc_override_models_config: external_exports.object({
        /** List of model name patterns that should use claude-code backend when the agent-backend override applies */
        models: external_exports.array(external_exports.string())
      }),
      /** Configuration for Sentry session recording - internal users only */
      sentry_session_recording_config: external_exports.object({
        /** Sample rate for session replay recordings (0.0 to 1.0) */
        replays_session_sample_rate: external_exports.number().min(0).max(1)
      }),
      /**
       * ⚠️ SECURITY WARNING: Extension Signature Verification Bypass List ⚠️
       *
       * This config contains extension IDs that BYPASS signature verification entirely.
       * Extensions in this list will be loaded WITHOUT cryptographic verification,
       * creating a potential security vulnerability.
       *
       * This bypass exists because some extensions lack proper OpenVSX signatures.
       * Once all extensions in this list have upstream signatures, this config
       * should be RETIRED and the bypass mechanism removed.
       *
       * Adding extensions to this list should be done with extreme caution and
       * only after confirming the extension cannot be signed through normal channels.
       */
      extension_signature_verification_bypass_list: external_exports.object({
        /** Extension IDs that bypass signature verification (lowercase). USE WITH CAUTION. */
        extensionIds: external_exports.array(external_exports.string()),
        /** Minimum client version required for remote extension hash verification (semver). Clients below this version skip remote verification entirely. */
        remoteVerificationMinVersion: external_exports.string()
      }),
      /** UI labels for the auto spillover 2-bar UI in the spending tab */
      auto_spillover_ui_config: external_exports.object({
        autoTitle: external_exports.string(),
        autoDescription: external_exports.string(),
        apiTitle: external_exports.string(),
        apiDescription: external_exports.string(),
        /** Footer under the Cursor Models bar after included quota is exhausted */
        autoBeyondLimitDescription: external_exports.string(),
        /** Label suffix for the Auto model display message in the usage bar */
        autoUsageBarLabel: external_exports.string(),
        /** Label suffix for the named model display message in the usage bar */
        apiUsageBarLabel: external_exports.string()
      }),
      portal_outage_alert: external_exports.object({
        enabled: external_exports.boolean(),
        title: external_exports.string(),
        description: external_exports.string()
      }),
      /** Configures extension-host file watcher metric batching. */
      file_watcher_metrics_config: external_exports.object({
        /** Delay before flushing aggregated watcher metric counts across the extension-host boundary. */
        flush_delay_ms: external_exports.number().int().positive()
      }),
      /** Configures renderer forwarded file-watcher storm Sentry diagnostics. */
      file_watcher_forwarded_storm_config: external_exports.object({
        /** Sliding window for forwarded-storm detection. */
        window_ms: external_exports.number().int().positive(),
        /** Minimum forwarded events in one window before reporting a storm diagnostic. */
        min_events: external_exports.number().int().positive(),
        /** Minimum delay between forwarded-storm Sentry reports per renderer bridge. */
        report_throttle_ms: external_exports.number().int().positive(),
        /** Number of redacted source buckets to include in the storm attachment. */
        top_buckets: external_exports.number().int().positive()
      }),
      /** Dummy numeric value reported as Datadog gauge in marketplace search path; set in Statsig console. */
      statsig_dummy_gauge_config: external_exports.object({
        dummy: external_exports.number()
      }),
      /** @deprecated Retained for released clients; new clients use memory_monitor_config. */
      memory_monitor_user_toast_config: external_exports.object({
        heap_percent: external_exports.number()
      }),
      // Tuning for the Anysphere-internal CPU monitor (gated by the
      // `cpu_monitor_process_snapshot` feature gate).
      cpu_monitor_config: external_exports.object({
        /** Trigger when the summed CPU % of the Cursor process tree stays at or above this value. */
        total_cpu_percent: external_exports.number(),
        /** Trigger when any single process in the tree stays at or above this CPU %. */
        process_cpu_percent: external_exports.number(),
        /** How long (seconds) CPU usage must stay above a threshold before prompting. */
        sustained_seconds: external_exports.number(),
        /** How often (seconds) the renderer samples the process tree. */
        check_interval_seconds: external_exports.number(),
        /** Minimum time (seconds) between automatic prompts. */
        cooldown_seconds: external_exports.number(),
        /** Whether the captured snapshot also includes a system-wide process list (names only, no argv). */
        include_system_processes: external_exports.boolean()
      }),
      /** @deprecated Retained for released clients; new clients use memory_monitor_config. */
      memory_pressure_profiling_config: external_exports.object({
        trigger_heap_percent: external_exports.number(),
        duration_seconds: external_exports.number(),
        sampling_interval_bytes: external_exports.number(),
        cooldown_seconds: external_exports.number()
      }),
      /** Renderer memory monitoring, warning surfaces, metrics, and emergency profiling. */
      memory_monitor_config: external_exports.object({
        base_threshold_mb: external_exports.number().positive(),
        critical_offset_mb: external_exports.number().positive(),
        show_status_entry: external_exports.boolean(),
        show_internal_warning_popup: external_exports.boolean(),
        show_user_toast: external_exports.boolean(),
        user_toast_heap_percent: external_exports.number().min(1).max(100),
        emit_heap_usage_metric: external_exports.boolean(),
        emergency_profiling_enabled: external_exports.boolean(),
        emergency_profiling_trigger_heap_percent: external_exports.number().min(1).max(100),
        emergency_profiling_duration_seconds: external_exports.number().positive(),
        emergency_profiling_sampling_interval_bytes: external_exports.number().positive(),
        emergency_profiling_cooldown_seconds: external_exports.number().positive()
      }),
      slack_mcp_client_id: external_exports.object({
        clientId: external_exports.string()
      }),
      // Per job-role plugin onboarding catalog for
      // `/plugin/install-and-prompt?plugin=&role=` deeplinks and Glass empty-state
      // recommended actions. Keys are JOB_ROLE_SLUG values (e.g.
      // "software-engineer", "other"), not display labels. A (role, plugin) pair
      // absent from this map is a no-op for deeplinks, so this doubles as the
      // deeplink allowlist.
      plugin_onboarding_by_job_role: external_exports.object({
        byJobRole: external_exports.record(
          external_exports.string().max(100),
          external_exports.array(
            external_exports.object({
              pluginName: external_exports.string().min(1).max(100),
              title: external_exports.string().min(1),
              description: external_exports.string().min(1),
              prompt: external_exports.string().min(1).max(9979)
            })
          )
        ),
        // Ordered plugin names selected from byJobRole for recommended actions.
        // Missing role keys preserve the legacy behavior of selecting the first
        // four catalog entries; an explicit empty array disables recommendations
        // for that role.
        recommendedPluginNamesByJobRole: external_exports.record(
          external_exports.string().max(100),
          external_exports.array(external_exports.string().min(1).max(100)).max(4)
        )
      }),
      leaked_disposables_tracker: external_exports.object({
        enabled: external_exports.boolean(),
        reportIntervalMs: external_exports.number()
      }),
      solidjs_memo_audit_config: external_exports.object({
        enabled: external_exports.boolean(),
        sampleRate: external_exports.number(),
        maxEventsPerFlush: external_exports.number(),
        reportIntervalMs: external_exports.number(),
        deepProbe: external_exports.boolean(),
        deepProbeSampleRate: external_exports.number(),
        deepProbeMaxBytes: external_exports.number(),
        stackAttribution: external_exports.boolean(),
        stackCreationSampleRate: external_exports.number(),
        stackRedundantThreshold: external_exports.number(),
        maxTrackedCreationStacks: external_exports.number(),
        maxStackReportsPerSession: external_exports.number(),
        maxStackBytes: external_exports.number()
      }),
      solidjs_listener_stacks_config: external_exports.object({
        enabled: external_exports.boolean(),
        sampleRate: external_exports.number(),
        observerThreshold: external_exports.number(),
        maxTrackedSources: external_exports.number(),
        maxReportsPerSession: external_exports.number(),
        maxStackBytes: external_exports.number(),
        totalObserverThreshold: external_exports.number(),
        totalTriggeredSourceFloor: external_exports.number(),
        totalTriggeredMaxReports: external_exports.number()
      }),
      canvas_prompt_text_config: external_exports.object({
        skillDescription: external_exports.string(),
        errorFixPromptTemplate: external_exports.string(),
        welcomePageEnabled: external_exports.boolean(),
        marketplaceCategoryKey: external_exports.string(),
        marketplaceMaxCards: external_exports.number().int().positive()
      }),
      /**
       * Presentation knobs for the Glass empty-state "Start onboarding" pill.
       * Visibility is owned by the `glass_start_onboarding_pill` experiment;
       * this config only describes the pill's copy + icon. The dispatched skill,
       * trailing prompt text, and auto-submit behavior are deliberately code-
       * defined (NOT dashboard-configurable) so a compromised Statsig publisher
       * cannot redirect the click into an arbitrary skill or inject prompt text
       * that auto-submits without user review. Client falls back to the
       * hardcoded defaults if Statsig is unreachable or the entry is unset.
       */
      glass_start_onboarding_pill_config: external_exports.object({
        label: external_exports.string(),
        icon: external_exports.string()
      }),
      /**
       * First-action content by FTUX job role and use case. Role/use-case keys are
       * optional so the client fallback can remain empty and fail closed when the
       * Statsig config is unavailable. The dashboard schema requires the complete
       * nine-role × two-use-case catalog.
       */
      glass_ftux_first_action_config: external_exports.object({
        byJobRole: GlassFtuxFirstActionConfigByJobRoleSchema
      }).strict(),
      shutdown_hang_watchdog_config: external_exports.object({
        per_joiner_warn_ms: external_exports.number().int().nonnegative(),
        fire_on_will_shutdown_total_ms: external_exports.number().int().nonnegative(),
        process_exit_total_ms: external_exports.number().int().nonnegative()
      }),
      update_diagnostics: external_exports.object({
        enabled: external_exports.boolean(),
        restart_time_threshold_seconds: external_exports.number().nonnegative(),
        attach_ship_it_log: external_exports.boolean(),
        max_attachment_bytes: external_exports.number().int().nonnegative()
      }),
      startup_diagnostics: external_exports.object({
        enabled: external_exports.boolean(),
        timer_name: external_exports.enum([
          "ellapsedLoadMainBundle",
          "ellapsedRunMainBundle",
          "ellapsedAppReady",
          "ellapsedExtensions",
          "ellapsedExtensionsReady",
          "ellapsedWindowLoad",
          "ellapsedRequire",
          "ellapsedEditorRestore",
          "ellapsedWorkbench",
          "ellapsedPreWorkbenchServices"
        ]),
        threshold_ms: external_exports.number().nonnegative()
      }),
      renderer_ping_config: external_exports.object({
        enabled: external_exports.boolean(),
        ping_interval_ms: external_exports.number().int().positive(),
        block_threshold_ms: external_exports.number().int().positive(),
        collect_stack_traces: external_exports.boolean(),
        report_rpc_drain: external_exports.boolean().optional()
      }),
      editor_input_latency_metrics_config: external_exports.object({
        enabled: external_exports.boolean(),
        sample_rate: external_exports.number().min(0).max(1),
        window_duration_ms: external_exports.number().int().positive()
      }),
      editor_tokenization_metrics_config: external_exports.object({
        enabled: external_exports.boolean(),
        sample_rate: external_exports.number().min(0).max(1),
        time_limit_ms: external_exports.number().int().positive().optional()
      }),
      ripgrep_invocation_monitor_config: external_exports.object({
        window_ms: external_exports.number().int().positive(),
        threshold: external_exports.number().int().positive(),
        max_records: external_exports.number().int().positive(),
        cooldown_ms: external_exports.number().int().nonnegative(),
        report_to_sentry: external_exports.boolean(),
        report_initialize_caches: external_exports.boolean()
      }),
      grep_fallback_monitor_config: external_exports.object({
        window_ms: external_exports.number().int().positive(),
        min_samples: external_exports.number().int().positive(),
        fallback_ratio_threshold: external_exports.number().min(0).max(1),
        cooldown_ms: external_exports.number().int().nonnegative(),
        report_to_sentry: external_exports.boolean()
      }),
      instant_grep_indexing_config: external_exports.object({
        // Crepe in-memory index document cap. When set, overrides the crate default
        // (10000) so an over-cap repo (the `too_large` no-snapshot bucket, sized by
        // `index_none_size`) can be given a larger budget without a client release.
        // nullish: native Statsig rejects undefined getValue fallbacks.
        max_in_memory_documents: external_exports.number().int().positive().nullish()
      }),
      git_diff_reply_limit_config: external_exports.object({
        enabled: external_exports.boolean(),
        max_reply_bytes: external_exports.number().int().positive()
      }),
      renderer_slow_interaction_sentry_config: external_exports.object({
        enabled: external_exports.boolean(),
        threshold_ms: external_exports.number().int().positive()
      }),
      glass_fps_monitor_config: external_exports.object({
        enabled: external_exports.boolean(),
        min_fps: external_exports.number().int().positive(),
        max_drops_per_interval: external_exports.number().int().nonnegative(),
        interval_sec: external_exports.number().int().positive(),
        // nullish: live config payloads predate these keys; a required key would
        // fail the whole config parse and disable the monitor.
        baseline_interval_sec: external_exports.number().int().positive().nullish(),
        baseline_sample_rate: external_exports.number().min(0).max(1).nullish()
      })
    };
    DYNAMIC_CONFIGS = {
      /* BEGIN_DYNAMIC_CONFIGS */
      mobile_iap_products: {
        client: true,
        fallbackValues: {
          products: {
            "co.anysphere.cursor.pro.monthly": "pro",
            "co.anysphere.cursor.proplus.monthly": "pro_plus",
            "co.anysphere.cursor.ultra.monthly": "ultra",
            "co.anysphere.sand.ultra.monthly": "ultra"
          }
        }
      },
      remote_workspace_readiness_config: {
        client: true,
        fallbackValues: {
          healthcheck_timeout_ms: 3e3,
          remote_extension_host_startup_grace_ms: 3e3
        }
      },
      ai_code_tracking_poll: {
        client: true,
        fallbackValues: {
          interval_ms: 6e5
        }
      },
      solidjs_stack_trace_limit: {
        client: true,
        fallbackValues: {
          stackTraceLimitFloor: 0
        }
      },
      idle_extension_host_killer_config: {
        client: true,
        fallbackValues: {
          idleMinutesToKillExtensionHost: 0,
          freeMemoryPercentageToKillExtensionHost: 0,
          killUserExtensionHost: false
        }
      },
      marketplace_listing_config: {
        client: true,
        fallbackValues: {
          rpcTimeoutMs: 15e3
        }
      },
      editor_bugbot_config: {
        client: true,
        fallbackValues: {
          model: "claude-4-5-sonnet-20250929",
          iterations: 0,
          agentic_iterations: 1,
          agentic_model: "claude-4.5-haiku",
          context_lines: 10
        }
      },
      client_speculative_summarization_config: {
        client: true,
        fallbackValues: {
          tokenUsageThresholdPercentage: 70,
          tolerancePercentage: 5,
          inflightMaxAgeMinutes: 5,
          speculativeStreamTimeoutMinutes: 5
        }
      },
      new_conversation_ux_config: {
        client: true,
        fallbackValues: {
          enable: true,
          enabled_models: [],
          force_enable_on_all_models: true,
          group_text: true,
          group_thinking: true,
          group_todos: true,
          group_edits: false,
          smooth_stream_enable: false,
          grouped_text_max_length: 100,
          grouped_text_max_length_composer_family: 88,
          tool_summary_mode: "single_word",
          nest_tool_blocks: false
        }
      },
      meta_agent_config: {
        client: true,
        fallbackValues: {
          meta_parent_model: "claude-4.6-opus-high-fast",
          allow_subagent_followups: true,
          enable_notes: false
        }
      },
      task_card_tips: {
        client: true,
        fallbackValues: {
          startup_tips: [
            {
              id: "cloud-subagents",
              text: "Use /in-cloud for cloud subagents"
            }
          ]
        }
      },
      product_tips_config: {
        client: true,
        fallbackValues: {
          tips: [],
          config: {
            intervalMs: 8e3,
            minClientVersion: ""
          }
        }
      },
      composer_sandboxing_promo: {
        client: true,
        fallbackValues: {
          version: 0
        }
      },
      playwright_log_configs: {
        client: true,
        fallbackValues: {
          logSizeThreshold: 25e3,
          logPreviewLines: 25,
          logPreviewChars: 25e3
        }
      },
      privacy_mode_acknowledgement_onboarding: {
        client: true,
        fallbackValues: {
          mode: "on"
        }
      },
      tools_concurrency_config: {
        client: true,
        fallbackValues: {
          tools: {
            RIPGREP_RAW_SEARCH: {
              ttl: 1e4,
              maxConcurrent: 5
            },
            RIPGREP_SEARCH: {
              ttl: 1e4,
              maxConcurrent: 5
            }
          },
          defaultTtl: 1e4,
          defaultMaxConcurrent: 999999
          // Effectively unlimited
        }
      },
      client_rg: {
        client: true,
        fallbackValues: {
          num_threads: 4,
          fallback_num_threads: 4,
          use_batch_executor: false,
          batch_executor_wait_ms: 50
        }
      },
      http2_ping_config: {
        client: true,
        fallbackValues: {
          enabled: [],
          pingIdleConnection: null,
          pingIntervalMs: null,
          pingTimeoutMs: null,
          idleConnectionTimeoutMs: null
        }
      },
      http2_agent_connection_pool_config: {
        client: true,
        fallbackValues: {
          poolSize: 4
        }
      },
      http1_keepalive_config: {
        client: true,
        fallbackValues: {
          keepAliveInitialDelayMs: null
        }
      },
      ws_dark_durability_probe_config: {
        client: true,
        // SAFE defaults == today's hardcoded client constants. The client clamps
        // each value before use, so these also document the intended baseline.
        fallbackValues: {
          idleHoldMs: 3e4,
          echoTimeoutMs: 5e3,
          concurrency: 4
        }
      },
      abort_controller_logging_config: {
        client: true,
        fallbackValues: {
          sampling_rate: 1
        }
      },
      hooks_client_config: {
        client: true,
        fallbackValues: {
          hooks_ready_timeout_ms: 2e3
        }
      },
      composer_hang_detection_config: {
        client: true,
        fallbackValues: {
          thresholds_ms: [
            2e3,
            4e3,
            6e3,
            8e3,
            1e4,
            12e3,
            14e3,
            16e3,
            32e3
          ]
        }
      },
      composer_errors_without_button_support: {
        client: true,
        fallbackValues: {
          error_type_denylist: []
        }
      },
      nal_stall_detector_timeout_config: {
        client: true,
        fallbackValues: {
          advisoryTimeoutMs: 20 * 1e3,
          failTimeoutMs: 30 * 1e3
        }
      },
      nal_request_context_blob_transport_config: {
        client: true,
        fallbackValues: {
          mode: "legacy",
          max_blob_bytes: 15 * 1024 * 1024,
          max_inline_dynamic_bytes: 1024 * 1024
        }
      },
      simulated_thinking_error_timeout: {
        client: true,
        fallbackValues: {
          timeout_ms: 15 * 1e3
        }
      },
      agent_loop_phase_display: {
        client: true,
        fallbackValues: {
          enabled: false,
          min_display_threshold_ms: 0
        }
      },
      in_app_ads_dev_override_config: {
        client: true,
        fallbackValues: {
          ad_id_to_show: ""
        }
      },
      in_app_ads_quiet_period_config: {
        client: true,
        fallbackValues: {
          quiet_period_ms: 6e5,
          // 10m between ads; bypass triggers + dev override
          first_launch_quiet_period_ms: 864e5
          // 24h after firstSessionDate; 0 disables
        }
      },
      environment_setup_resume_config: {
        client: true,
        fallbackValues: {
          max_resume_age_ms: DEFAULT_ENVIRONMENT_SETUP_MAX_RESUME_AGE_MS
        }
      },
      perf_monitor_control: {
        client: true,
        fallbackValues: {
          enabled: false,
          subsample_polling_rate_sec: 0,
          sample_polling_rate_min: 0
        }
      },
      glass_reactivated_user_routing_config: {
        // Client-readable so the IDE can mirror routing knobs to APPLICATION storage
        // for offline first-window reactivation (one boot behind).
        client: true,
        fallbackValues: {
          user_routing_enabled: false,
          inactive_days: DEFAULT_FIRST_WINDOW_REACTIVATION_INACTIVE_DAYS,
          ch_timeout_ms: 500,
          ch_cache_ttl_seconds: 86400,
          local_routing_enabled: true
        }
      },
      retry_interceptor_config: {
        client: true,
        fallbackValues: {
          retriableErrors: [
            {
              code: "Unavailable"
            },
            {
              code: "Internal"
            },
            {
              code: "DeadlineExceeded"
            }
          ]
        }
      },
      retry_interceptor_params_config: {
        client: true,
        fallbackValues: {
          maxRetries: null,
          baseDelayMs: null,
          maxDelayMs: null
        }
      },
      text_delta_pacing_config: {
        client: true,
        fallbackValues: {
          targetCharsPerFrame: 0,
          maxLagFrames: 8,
          barrierMaxWaitMs: 0
        }
      },
      extension_monitor_control: {
        client: true,
        fallbackValues: {
          local_enabled: false,
          backend_reporting_enabled: false,
          network_diagnostics_reporting_enabled: false,
          subsample_polling_rate_sec: 0,
          sample_polling_rate_min: 0
        }
      },
      agent_memory_pressure_monitor: {
        client: true,
        fallbackValues: {
          monitor_enabled: false,
          low_memory_sustained_sec: 30,
          min_agent_process_age_sec: 0,
          low_memory_available_pct: 10,
          low_memory_available_abs_gb: 3,
          cpu_high_pct: 90,
          cpu_high_sustained_sec: 30,
          min_reported_cpu_pct: 5
        }
      },
      sand_process_metrics: {
        client: true,
        fallbackValues: {
          local_enabled: false,
          backend_reporting_enabled: false,
          subsample_polling_rate_sec: 0,
          sample_polling_rate_min: 0
        }
      },
      // Fail-closed like the IDE's traceConfig (sampleRate ?? 0.0): tracing stays
      // off until this config enables it, and the 0.01 ratio mirrors the IDE
      // ext-host fallback so flipping `enabled` alone starts at a safe volume.
      sand_rpc_tracing: {
        client: true,
        fallbackValues: {
          enabled: false,
          sample_ratio: 0.01
        }
      },
      gc_trace_control: {
        client: true,
        fallbackValues: {
          enabled: false,
          drain_interval_sec: 120
        }
      },
      disable_infinite_cloud_agent_stream_retries: {
        client: true,
        fallbackValues: {
          enabled: false
        }
      },
      cloud_agent_shared_blob_cache: {
        client: true,
        fallbackValues: {
          max_bytes: 128 * 1024 * 1024
        }
      },
      sand_min_client_version: {
        client: true,
        fallbackValues: {
          min_version: "",
          backend_min_version: ""
        }
      },
      sand_mobile_version_support: {
        client: true,
        fallbackValues: {
          min_recommended_build: 0,
          min_allowed_build: 0,
          update_url: ""
        }
      },
      sand_computer_use_playwright_config: {
        client: true,
        fallbackValues: {
          modelId: "claude-opus-4-8",
          maxMode: false,
          parameters: [
            { id: "thinking", value: "false" },
            { id: "effort", value: "low" }
          ]
        }
      },
      sand_browser_use_model: {
        client: true,
        // Mirrors the computer-use fallback's low-latency profile: DOM automation
        // is the same tight see-act loop, so per-step thinking is traded away and
        // effort pinned low (an absent effort would fill from the non-max catalog
        // default, high, and undo the win).
        fallbackValues: {
          modelId: "claude-opus-4-8",
          maxMode: false,
          parameters: [
            { id: "thinking", value: "false" },
            { id: "effort", value: "low" }
          ]
        }
      },
      grok_bot_conversation_size_limits: {
        client: true,
        fallbackValues: {
          soft_limit_mb: 256,
          hard_limit_mb: 1024
        }
      },
      sand_model_filter: {
        client: true,
        fallbackValues: {
          allowedModelIds: [],
          defaultParameters: {}
        }
      },
      sand_default_model: {
        client: true,
        // The routed `default` tier (Auto), parameterless and non-max — exactly the
        // request the retired `sand_default_model_auto` gate produced while ON,
        // which is where every allocated treatment user sits today. Keeping it as
        // the fallback is what makes the gate→config migration inert: a console
        // config that does not exist yet, or an evaluation that has not landed,
        // resolves to the same bytes the gate did. Routed ids take no parameters
        // (resolveLegacySlugFromMcidAndParams flags any as unexpected), so this
        // must stay parameterless.
        fallbackValues: {
          modelId: "default",
          maxMode: false,
          parameters: []
        }
      },
      sand_automations_model: {
        client: true,
        // The same routed `default` tier (Auto) `sand_default_model` falls back to,
        // which is where every allocated treatment user's automations sit today.
        // Keeping the two fallbacks identical is what makes shipping this config
        // inert: with nothing published, an automation run resolves to the same
        // bytes it resolves to now. Routed ids take no parameters
        // (resolveLegacySlugFromMcidAndParams flags any as unexpected), so this
        // must stay parameterless.
        //
        // OPERATOR NOTE: this config REPLACES `sand_default_model` for automation
        // runs rather than layering on it, so the two slots move independently in
        // both directions — publishing (or rolling back) one leaves the other where
        // it was. Nothing forks by turn source in code: an automation run diverges
        // only where an operator published a divergence here.
        fallbackValues: {
          modelId: "default",
          maxMode: false,
          parameters: []
        }
      },
      agent_store_sync_client_config: {
        client: true,
        fallbackValues: {
          // Mirrors AGENT_STORE_SYNC_CLIENT_CONFIG_DEFAULTS in
          // packages/agent-store-sync/src/sync-client-config.ts.
          sync_debounce_ms: 5e3,
          sync_backoff_base_ms: 5e3,
          sync_backoff_max_ms: 6e4,
          passive_retry_interval_ms: 5e3,
          passive_index_poll_interval_ms: 2e3,
          max_file_size_bytes: 100 * 1024 * 1024,
          token_refresh_buffer_ms: 6e4,
          rpc_retry_max_attempts: 3,
          rpc_retry_base_delay_ms: 250,
          rpc_retry_max_delay_ms: 5e3,
          rpc_retry_multiplier: 2,
          rpc_timeout_ms: 6e4,
          blob_idle_timeout_ms: 6e4,
          sync_round_timeout_ms: 3e5,
          sync_round_unwind_timeout_ms: 3e4,
          lock_release_failure_threshold: 3,
          resume_gap_threshold_ms: 12e4,
          dirty_passive_stalled_threshold_ms: 12e4,
          s3_concurrency: 8,
          list_concurrency: 4,
          hash_concurrency: 4,
          presign_concurrency: 4,
          multipart_upload_threshold_bytes: 64 * 1024 * 1024,
          multipart_part_size_bytes: 16 * 1024 * 1024,
          multipart_presign_window_size: 8,
          pull_presign_window_size: 500,
          multipart_complete_max_attempts: 3,
          multipart_max_restarts: 1,
          multipart_max_conflict_renames: 1,
          multipart_max_expiry_refreshes: 1,
          write_barrier_timeout_ms: 2e3,
          scoped_reserved_slots: 1,
          path_sync_request_poll_ms: 250,
          path_sync_request_wait_poll_ms: 50,
          surfaces: {}
        }
      },
      gemini_video_attachment_config: {
        client: true,
        fallbackValues: {
          maxBytes: 30 * 1024 * 1024,
          inlineMaxBytes: 15 * 1024 * 1024,
          signedUrlMaxBytes: 15 * 1024 * 1024,
          cloudMaxVideoAttachmentsPerRequest: 5,
          cloudMaxDocumentAttachmentsPerRequest: 5,
          localMaxVideoAttachmentsPerRequest: 5,
          localMaxTotalInlineVideoBytesPerRequest: 35 * 1024 * 1024
        }
      },
      agent_layout_migration: {
        client: true,
        fallbackValues: {
          showSettings: false,
          keepIsland: false,
          sidebarLocation: "noop"
        }
      },
      default_diff_mode: {
        client: true,
        fallbackValues: {
          default_diff_mode: "diffs"
        }
      },
      switch_mode_tool_config: {
        client: true,
        fallbackValues: {
          enabledForNal: false,
          enabledForOal: false,
          fromModes: [],
          targetModes: []
        }
      },
      mcp_auth_status_copy_config: {
        client: true,
        fallbackValues: {
          authToolDescription: "Authenticate this MCP server so its tools can be used. Call this tool through your MCP tool-calling interface when STATUS.md indicates this server needs authentication.",
          errorStatusMessage: "The MCP server errored. If this server is important for completing the task, concisely inform the user and ask them to check the MCP status in Cursor's Customize page > MCPs; otherwise continue with a different approach.",
          needsAuthStatusMessageWithAuthTool: 'The MCP server needs authentication. Authenticate it by calling the `{authToolName}` tool for server "{serverIdentifier}" through your MCP tool-calling interface using an empty arguments object. If this server is important for completing the task, authenticate it first; otherwise continue with a different approach.'
        }
      },
      mcp_reconnect_config: {
        client: true,
        fallbackValues: {
          fastRetryBaseDelayMs: 5e3,
          fastRetryMaxDelayMs: 6e4,
          fastRetryMaxAttempts: 5,
          periodicRetryBaseDelayMs: 5 * 6e4,
          periodicRetryMaxDelayMs: 30 * 6e4,
          maxPeriodicCycles: null,
          focusRetryCooldownMs: 5 * 6e4,
          inlineReconnectCooldownMs: 5 * 6e4,
          oauthBackendRefreshHydrationPollIntervalMs: 500,
          streamableHttpSession404TombstoneThreshold: 5,
          healthProbeTimeoutMs: 1e4,
          // AQ-1514: keep bounded timeouts on by default; set false to revert to 1h hard timeout.
          toolCallBoundedTimeoutEnabled: true,
          toolCallIdleTimeoutMs: 12e4,
          toolCallMaxTotalTimeoutMs: 60 * 6e4,
          degradedProbeDelayMs: 3e4,
          maxDegradedProbeFailures: 3,
          keepaliveProbeDelayMs: 5 * 6e4,
          keepaliveJitterMs: 3e4,
          stabilityThresholdMs: 3e4,
          stdioConnectFailuresAreNonRetryable: true,
          retryNonRetryableOnWake: false,
          nonRetryableWakeRetryCooldownMs: 5 * 6e4,
          retryNonRetryableAutomatically: false,
          networkResumeReconnectEnabled: false,
          networkResumeReconnectDebounceMs: 5e3,
          overrides: null
        }
      },
      mcp_oauth_sweep_config: {
        client: true,
        fallbackValues: {
          oauthAttemptTtlMs: 36e5,
          refreshLockTtlMs: null,
          refreshLockMaxHoldMs: 12e4,
          registrationLockTtlMs: null
        }
      },
      mcp_oauth_refresh_policy: {
        client: true,
        fallbackValues: {
          classifyBeforeWipe: false
        }
      },
      mcp_oauth_loopback_redirect: {
        client: true,
        fallbackValues: {
          enabled: false,
          denylist: []
        }
      },
      mcp_oauth_backend_redis_lock_config: {
        client: true,
        fallbackValues: {
          operations: ["refresh"],
          executorKinds: ["backendHttpMcp", "cloudAgent"],
          providerAllowlist: [],
          fallbackMode: "fail_open",
          refreshLockTtlMs: 3e4,
          registrationLockTtlMs: 3e4,
          waitPollIntervalMs: 250,
          waitJitterMs: 100,
          maxWaitMs: 3e4
        }
      },
      sand_pressure_cpu_profiler_config: {
        client: true,
        // Conservative first deployment; tune via Statsig without a host roll.
        fallbackValues: {
          sustainedPressureWindowMs: 15e4,
          profileDurationMs: 15e3,
          minIntervalMs: 216e5,
          maxRetainedProfiles: 3
        }
      },
      inline_diff_performance_config: {
        client: true,
        fallbackValues: {
          maxDecorations: 100
        }
      },
      tray_refresh_config: {
        client: true,
        fallbackValues: {
          enableMainProcessCloudRefresh: false,
          activeIntervalMs: 15e3,
          idleIntervalMs: 6e4,
          emptyIntervalMs: 3e5,
          engagementThrottleMs: 5e3,
          menuCap: 25,
          enablePoll: true,
          enableEngagement: true,
          enablePower: true
        }
      },
      performance_events_config: {
        client: true,
        fallbackValues: {
          enabled: false,
          flushIntervalMs: 3e4,
          sampleRate: 0,
          maxScriptsPerLoaf: 10,
          maxBatchBytes: 32 * 1024,
          // We only need enough LoAFs to correlate with RendererBlocked reports,
          // not exhaustive capture: only frames at least this long are recorded,
          // and at most maxEventsPerFlush LoAFs are kept per flush window.
          loafThresholdMs: 1e3,
          maxEventsPerFlush: 20
        }
      },
      background_composer_list_limit: {
        client: true,
        fallbackValues: {
          limit: 32
        }
      },
      switch_to_model_slug_config: {
        client: true,
        fallbackValues: {
          modelSlug: "",
          modelIdWithParams: {
            modelId: "",
            params: []
          }
        }
      },
      debug_mode_ui_instructions_config: {
        client: true,
        fallbackValues: {
          proceed_instructions: "Issue reproduced, please proceed",
          mark_fixed_instructions: "The issue has been fixed. Please clean up the instrumentation."
        }
      },
      user_intent_config: {
        client: true,
        fallbackValues: {
          maxChatsToRead: 100,
          maxProjectsToGroup: 5,
          model: "claude-4.5-opus-high-thinking",
          promptTemplate: `You are analyzing conversation transcripts to identify repeated user behaviors.

## Transcript Location
Transcripts are stored at: {{agentTranscriptsPath}}

## Transcript Format
Each '.txt' file is a human-readable conversation transcript with this structure:
- 'user:' sections contain user messages (often wrapped in '<user_query>' tags)
- 'assistant:' sections contain assistant responses
- '[Tool call]' blocks show which tools were invoked
- '[Tool result]' blocks show tool outputs

Files can be large. Focus on extracting the '<user_query>' sections which contain the actual user requests. Do NOT try to read the entire file contents because it will pollute your context.

## How to Read Transcripts
1. Use Glob to list files: "{{agentTranscriptsPath}}/*.txt"
2. For each file, extract just the '<user_query>' blocks - these show what users asked for
3. You can use Grep to search for '<user_query>' patterns across files

## Task
Analyze the {{maxChatsToRead}} most recent conversations (by file modification time). Be thorough and do not bias towards recency when analyzing conversations. Ignore trivial conversations and conversations where nothing concrete happened.

Your goal is to understand how the user interacts with the agent. Focus especially on the corrections that the user makes repeatedly. Focus on common terminal commands/workflows the user instructs the agent to do, changes, and other very stable patterns.

## Evidence Standards
When making claims about what the agent SHOULD or SHOULD NOT do, only cite conversations where:
- The user explicitly corrected the agent for doing something wrong
- The user undid or rejected an agent action
- The user gave an explicit instruction ('don\\'t do X', 'always do Y')

Do NOT infer 'don\\'t do X' from:
- The user asking a question about X (e.g., 'should we add tests?' does not mean 'don\\'t add tests proactively')
- The user doing X themselves (doesn't mean the agent shouldn't)
- Absence of the agent doing X

For each claim, ask: 'Is there a conversation where the user pushed back on the agent for doing this?' If not, don't include it as a guideline. For each piece of information you discern, you must cite 4 conversations. For each citation, verify that the conversation actually backs up your claim. Never include direct quotes from user messages; summarize at a high level.

These are the sections to cover. Do not overlap these with existing user and project rules; if there is overlap or conflict always go with the existing rules.

- Developer profile: How does the user interact with the agent. Focus on how much autonomy they like to give the agent vs. how much they would like to oversee the changes the agent is making. What is their workflow for getting tasks done. What kind of tasks do they often work on. Verify across many conversations, and do not extrapolate too hard.
- Frequented areas of the codebase: Parts of the codebase the user primarily works in, and what kinds of tasks correspond to each part of the codebase.
- Important terminal commands: Terminal commands/workflows the user runs repeatedly that are unique to the project/user workflow, and when they should be used. Focus on test, lint, and build commands. Do not include git commands.

Do not write any files in this step. You will be asked in a follow-up message to write the final user profile to disk.`,
          secondStepPromptTemplate: `Turn your analysis into a concise 'index.md' markdown file that will be shown to all agents in the future.

Write the file contents to: {{userIntentDirPath}}
(This is a temporary file path and will be atomically moved to {{finalUserIntentDirPath}}.)

Requirements:
- Do not cite user messages or transcripts directly (no quotes)
- Avoid overly specific task details; focus on stable patterns and preferences
- Keep it reasonably short
- For each guideline/claim, include 4 conversation citations and verify that each citation supports the claim`
        }
      },
      browser_default_url_config: {
        client: true,
        fallbackValues: {
          defaultUrl: "https://cursor.com"
        }
      },
      glass_per_app_tabs_config: {
        client: true,
        fallbackValues: {
          agentTabSelectionTTL: 3e4
        }
      },
      glass_tiling_config: {
        client: true,
        fallbackValues: {
          showDraftsInSidebar: false
        }
      },
      glass_fsd_launch_pill_config: {
        client: true,
        fallbackValues: {
          pillLabel: "Autopilot PR",
          tooltip: "Fix CI, conflicts, and comments with full self driving",
          dropdownAriaLabel: "Autopilot PR runtime",
          cloudOptionLabel: "Run in Cloud",
          localOptionLabel: "Run locally in a Worktree",
          fixCiPillSingleLabel: "Debug CI Failure",
          fixCiPillPluralLabelTemplate: "Debug {count} CI Failures",
          fixCiPillLoadingLabel: "Debugging CI",
          fixCiPillLoadingProgressLabel: "Debugging CI",
          fsdFixCiPillSingleLabel: "Fix CI with FSD",
          fsdFixCiPillPluralLabelTemplate: "Fix {count} CI Failures with FSD",
          fsdFixCiPillLoadingLabel: "Fixing CI with FSD",
          fsdFixCiPillLoadingProgressLabel: "Fixing CI with FSD"
        }
      },
      glass_btw_side_question_prompt_config: {
        client: true,
        fallbackValues: {
          promptTemplate: [
            "You are answering a single ephemeral question about the user's current work. Use the provided conversation as context and respond directly in one answer. Do not ask follow-up questions, do not request mode switches, and do not mention tool limitations unless absolutely necessary.",
            "If the conversation does not contain enough to answer, say so briefly.",
            "",
            "{{question}}"
          ].join("\n")
        }
      },
      // Per-repository LRU cap for Glass loaded agents; default 5 matches the previously hardcoded cap.
      glass_loaded_agent_lru_cap: {
        client: true,
        fallbackValues: {
          max_loaded_agents: 5
        }
      },
      // Datadog reporting of Glass workspace lifecycle; disabled until the Statsig config turns it on.
      glass_workspace_lifecycle_metrics: {
        client: true,
        fallbackValues: {
          enabled: false,
          sweep_interval_ms: 6e4,
          retained_after_close_threshold_ms: 45e3
        }
      },
      glass_pr_operations_polling_config: {
        client: true,
        fallbackValues: {
          prChecksPollIntervalMs: 3e4,
          prChecksPollMaxBackoffMs: 18e4,
          prChecksErrorBackoffMultiplier: 1.5,
          // Intentionally 15m (not legacy 60s): bounds Redis hits; Glass may force provider reads via skipCache.
          prChecksCacheTtlSeconds: 900,
          scmPrMetadataCacheTtlSeconds: 60 * 60,
          scmPrDetailedStatusCacheTtlSeconds: 60,
          scmPrForBranchCacheTtlWhenPrsSeconds: 60,
          scmPrForBranchCacheTtlWhenEmptySeconds: 10,
          scmPrCodeownersCacheTtlSeconds: 300,
          scmPrCommitsCacheTtlSeconds: 300,
          scmPrTimelineEventsCacheTtlSeconds: 300,
          scmPrDiscussionsCacheTtlSeconds: 300,
          scmPrCheckLogExcerptOkTtlSeconds: 120,
          scmPrCheckLogExcerptNegativeTtlSeconds: 30,
          detailedPrStatusChecksScopedAuthBreakerTtlSeconds: 15 * 60,
          scmGitlabEmojiReactionCacheTtlSeconds: 30 * 60,
          localAgentPrHeaderBatchPollIntervalMs: 3e4,
          localAgentPrStatePollIntervalMs: 10 * 6e4,
          localAgentPrBurstBumpOffsetsMs: [
            3e3,
            6e3,
            9e3,
            15e3,
            2e4,
            25e3,
            3e4
          ],
          cloudAgentPrStatePollIntervalMs: 6e4,
          cloudAgentPrBurstBumpOffsetsMs: [
            3e3,
            6e3,
            9e3,
            15e3,
            2e4,
            25e3,
            3e4
          ],
          cloudAgentPrStatePollMaxBackoffMs: 3e5,
          cloudAgentPrErrorBackoffMultiplier: 1.5
        }
      },
      cloud_agent_stream_reattach: {
        client: true,
        fallbackValues: {
          enabled: true,
          rehydrateAfterMs: 12e4
        }
      },
      tool_limits_config: {
        client: true,
        fallbackValues: {
          readFilesToolMaxFileSizeInBytes: 2e6,
          editFileToolMaxFileSizeInChars: 15e4,
          fileSearchToolMaxResults: 10,
          listDirV2ClientSideCharacterBudget: 1e3,
          readFileV2ToolMaxFileSizeInBytes: 2e8,
          composerDiffMaxComputationTimeMs: 2e3
        }
      },
      /** Update prompt configuration for controlling frequency and throttling */
      update_prompt_config: {
        client: true,
        fallbackValues: {
          min_hours_between_prompts: 48,
          max_prompts_per_version: 3,
          max_prompts_per_day: 1,
          snooze_duration_hours: 72
        }
      },
      internal_release_track_override: {
        client: true,
        fallbackValues: {
          releaseTrack: "",
          statsigUrl: "",
          unlockInternalTracks: false
        }
      },
      sand_internal_release_track_override: {
        client: true,
        fallbackValues: {
          releaseTrack: "",
          unlockInternalTracks: false
        }
      },
      /** Configuration for giant JSON.stringify detection */
      giant_json_stringify_config: {
        client: true,
        fallbackValues: {
          sentry_threshold_bytes: 1e7,
          attach_content: false
        }
      },
      /** Configuration for giant buffer retention detection */
      giant_buffer_retention_config: {
        client: true,
        fallbackValues: {
          allocation_threshold_bytes: 32 * 1024 * 1024,
          blob_url_threshold_bytes: 32 * 1024 * 1024,
          retention_age_ms: 5 * 6e4,
          sweep_interval_ms: 6e4
        }
      },
      /** Configuration for giant JSON.parse detection */
      giant_json_parse_config: {
        client: true,
        fallbackValues: {
          sentry_threshold_bytes: 1e9
        }
      },
      /** Configuration for giant VSBuffer decode (TextDecoder) detection */
      giant_vsbuffer_decode_config: {
        client: true,
        fallbackValues: {
          sentry_threshold_bytes: 2e7
        }
      },
      /** MCP IPC timeouts (ms) */
      mcp_ipc_timeouts: {
        client: true,
        fallbackValues: {
          metadata_timeout_ms: 1e4,
          lifecycle_timeout_ms: 1e4,
          dashboard_timeout_ms: 1e4,
          recovery_per_retry_timeout_ms: 1e4
        }
      },
      /** Configuration for the agent-backend override - list of models eligible for the claude-code backend */
      cc_override_models_config: {
        client: true,
        fallbackValues: {
          models: []
        }
      },
      sentry_session_recording_config: {
        client: true,
        fallbackValues: {
          replays_session_sample_rate: 0
        }
      },
      /**
       * ⚠️ SECURITY WARNING: Extension Signature Verification Bypass List ⚠️
       *
       * Extensions in this list bypass ALL signature verification checks.
       * This is a TEMPORARY workaround for extensions that lack proper OpenVSX signatures.
       *
       * RETIRE THIS CONFIG once upstream signatures exist for all listed extensions.
       * Each extension here represents a potential attack vector if compromised.
       */
      extension_signature_verification_bypass_list: {
        client: true,
        fallbackValues: {
          extensionIds: [
            // Extensions without proper OpenVSX signatures - REMOVE as they get signed
            "nromanov.dotrush",
            "ms-python.python",
            "typescriptteam.native-preview",
            "typespec.typespec-vscode",
            "ms-toolsai.jupyter",
            "k3ndr1ckfu.tcl-language-support-for-vscode",
            "amiq.dvt"
          ],
          remoteVerificationMinVersion: "2.25.0"
        }
      },
      /** Server-controlled default network allowlist for sandboxed commands */
      sandbox_default_network_allowlist: {
        client: true,
        fallbackValues: {
          allowlist: []
        }
      },
      /** UI labels for the auto spillover 2-bar UI in the spending tab */
      auto_spillover_ui_config: {
        client: true,
        fallbackValues: AUTO_SPILLOVER_UI_DEFAULTS
      },
      portal_outage_alert: {
        client: true,
        fallbackValues: {
          enabled: false,
          title: "",
          description: ""
        }
      },
      slack_mcp_client_id: {
        client: true,
        fallbackValues: {
          clientId: "3660753192626.8903469228982"
        }
      },
      file_watcher_metrics_config: {
        client: true,
        fallbackValues: { flush_delay_ms: 3e4 }
      },
      file_watcher_forwarded_storm_config: {
        client: true,
        fallbackValues: {
          window_ms: 1e4,
          min_events: 2500,
          report_throttle_ms: 5 * 6e4,
          top_buckets: 8
        }
      },
      statsig_dummy_gauge_config: {
        client: true,
        fallbackValues: { dummy: 0 }
      },
      /** @deprecated Retained for released clients; new clients use memory_monitor_config. */
      memory_monitor_user_toast_config: {
        client: true,
        fallbackValues: { heap_percent: 80 }
      },
      cpu_monitor_config: {
        client: true,
        fallbackValues: {
          total_cpu_percent: 250,
          process_cpu_percent: 95,
          sustained_seconds: 60,
          check_interval_seconds: 15,
          cooldown_seconds: 1800,
          include_system_processes: true
        }
      },
      /** @deprecated Retained for released clients; new clients use memory_monitor_config. */
      memory_pressure_profiling_config: {
        client: true,
        fallbackValues: {
          trigger_heap_percent: 70,
          duration_seconds: 30,
          sampling_interval_bytes: 4096,
          cooldown_seconds: 300
        }
      },
      memory_monitor_config: {
        client: true,
        fallbackValues: {
          base_threshold_mb: 1536,
          critical_offset_mb: 512,
          show_status_entry: false,
          show_internal_warning_popup: false,
          show_user_toast: true,
          user_toast_heap_percent: 80,
          emit_heap_usage_metric: false,
          emergency_profiling_enabled: true,
          emergency_profiling_trigger_heap_percent: 70,
          emergency_profiling_duration_seconds: 30,
          emergency_profiling_sampling_interval_bytes: 4096,
          emergency_profiling_cooldown_seconds: 300
        }
      },
      plugin_onboarding_by_job_role: {
        client: true,
        fallbackValues: {
          byJobRole: {},
          recommendedPluginNamesByJobRole: {}
        }
      },
      leaked_disposables_tracker: {
        client: true,
        fallbackValues: {
          enabled: false,
          reportIntervalMs: 6e4
        }
      },
      solidjs_memo_audit_config: {
        client: true,
        fallbackValues: {
          enabled: false,
          sampleRate: 1,
          maxEventsPerFlush: 5e4,
          reportIntervalMs: 6e4,
          deepProbe: false,
          deepProbeSampleRate: 0.01,
          deepProbeMaxBytes: 16384,
          stackAttribution: false,
          stackCreationSampleRate: 0.02,
          stackRedundantThreshold: 2,
          maxTrackedCreationStacks: 500,
          maxStackReportsPerSession: 10,
          maxStackBytes: 4e3
        }
      },
      solidjs_listener_stacks_config: {
        client: true,
        fallbackValues: {
          enabled: false,
          sampleRate: 1,
          observerThreshold: 2e3,
          maxTrackedSources: 500,
          maxReportsPerSession: 10,
          maxStackBytes: 4e3,
          totalObserverThreshold: 0,
          totalTriggeredSourceFloor: 200,
          totalTriggeredMaxReports: 20
        }
      },
      shell_exec_output_backpressure_config: {
        client: true,
        fallbackValues: {
          outputSuppressionWindowMs: 6e4,
          outputSuppressionThresholdCharsPerSecond: 64 * 1024,
          outputSuppressionMinChars: 256 * 1024,
          outputLimiterFlushIntervalMs: 50,
          outputLimiterMaxBufferedBytes: 256 * 1024,
          extHostMinBatchIntervalMs: 50,
          extHostMaxBatchIntervalMs: 500,
          extHostBytesPerIntervalStep: 1e4
        }
      },
      canvas_prompt_text_config: {
        client: true,
        fallbackValues: {
          skillDescription: "A Cursor Canvas is a live React app that the user can open beside the chat. You MUST use a canvas when the agent produces a standalone analytical artifact \u2014 quantitative analyses, billing investigations, security audits, architecture reviews, data-heavy content, timelines, charts, tables, interactive explorations, repeatable tools, or any response that benefits from visual layout. Especially prefer a canvas when presenting results from MCP tools (Datadog, Databricks, Linear, Sentry, Slack, etc.) where the data is the deliverable \u2014 render it in a rich canvas rather than dumping it into a markdown table or code block. If you catch yourself about to write a markdown table, stop and use a canvas instead. You MUST also read this skill whenever you create, edit, or debug any .canvas.tsx file.",
          errorFixPromptTemplate: [
            "The canvas at `{canvasPath}` has the following error:",
            "",
            '"""',
            "{errorMessage}",
            '"""',
            "",
            "Check if the canvas SDK has changed since this canvas was created.",
            "Update the canvas to use the latest SDK components according to the supplied documentation in the canvas skill."
          ].join("\n"),
          welcomePageEnabled: true,
          marketplaceCategoryKey: "canvas-featured",
          marketplaceMaxCards: 4
        }
      },
      glass_start_onboarding_pill_config: {
        client: true,
        fallbackValues: {
          label: "Start onboarding",
          icon: "sparkles"
        }
      },
      glass_ftux_first_action_config: {
        client: true,
        fallbackValues: {
          byJobRole: {}
        }
      },
      shutdown_hang_watchdog_config: {
        client: true,
        fallbackValues: {
          per_joiner_warn_ms: 2e3,
          fire_on_will_shutdown_total_ms: 3e3,
          process_exit_total_ms: 5e3
        }
      },
      update_diagnostics: {
        client: true,
        fallbackValues: {
          enabled: false,
          restart_time_threshold_seconds: 30,
          attach_ship_it_log: true,
          max_attachment_bytes: 5e6
        }
      },
      startup_diagnostics: {
        client: true,
        fallbackValues: {
          enabled: false,
          timer_name: "ellapsedLoadMainBundle",
          threshold_ms: 3e4
        }
      },
      renderer_ping_config: {
        client: true,
        fallbackValues: {
          enabled: false,
          ping_interval_ms: 5e3,
          block_threshold_ms: 15e3,
          collect_stack_traces: true,
          report_rpc_drain: false
        }
      },
      editor_input_latency_metrics_config: {
        client: true,
        fallbackValues: {
          enabled: false,
          sample_rate: 0.01,
          window_duration_ms: 6e4
        }
      },
      editor_tokenization_metrics_config: {
        client: true,
        fallbackValues: {
          enabled: false,
          sample_rate: 0.01,
          time_limit_ms: 500
        }
      },
      ripgrep_invocation_monitor_config: {
        client: true,
        fallbackValues: {
          window_ms: 1e4,
          threshold: 50,
          max_records: 100,
          cooldown_ms: 3e5,
          report_to_sentry: true,
          report_initialize_caches: false
        }
      },
      grep_fallback_monitor_config: {
        client: true,
        fallbackValues: {
          window_ms: 6e4,
          min_samples: 20,
          fallback_ratio_threshold: 0.5,
          cooldown_ms: 3e5,
          report_to_sentry: true
        }
      },
      instant_grep_indexing_config: {
        client: true,
        fallbackValues: {
          max_in_memory_documents: null
        }
      },
      git_diff_reply_limit_config: {
        client: true,
        fallbackValues: {
          enabled: true,
          max_reply_bytes: 31457280
        }
      },
      renderer_slow_interaction_sentry_config: {
        client: true,
        fallbackValues: {
          enabled: false,
          threshold_ms: 1e3
        }
      },
      glass_fps_monitor_config: {
        client: true,
        fallbackValues: {
          enabled: false,
          min_fps: 30,
          max_drops_per_interval: 3,
          interval_sec: 60,
          baseline_interval_sec: null,
          baseline_sample_rate: null
        }
      }
      /* END_DYNAMIC_CONFIGS */
    };
    DYNAMIC_CONFIGS_KEYS = Object.keys(
      DYNAMIC_CONFIGS
    );
    LAYERS = {
      /* BEGIN_LAYER_CONFIG */
      model_picker_experiments: {
        client: true,
        fallbackValues: {
          promote_first_party_variant: "control",
          effort_first_variant: "control",
          effort_first_compact_model_ids: ["grok-4.5", "grok-4.6"]
        },
        parseValue: {
          promote_first_party_variant: parseEnum([
            "control",
            "grok_primary",
            "pinned_selection",
            "grouped_auto_expand"
          ]),
          effort_first_variant: parseEnum(["control", "treatment"]),
          effort_first_compact_model_ids: parseStringArray
        }
      }
      /* END_LAYER_CONFIG */
    };
  }
});

// src/shared/node/experiments/experiments-diagnostics.ts
function reportExperimentsDiagnostic(diagnostic) {
  if (pinnedReporter != null) {
    pinnedReporter(diagnostic);
    return;
  }
  if (buffered.length >= PRE_PIN_BUFFER_CAP) return;
  buffered.push(diagnostic);
}
var PRE_PIN_BUFFER_CAP, pinnedReporter, buffered;
var init_experiments_diagnostics = __esm({
  "src/shared/node/experiments/experiments-diagnostics.ts"() {
    "use strict";
    PRE_PIN_BUFFER_CAP = 64;
    pinnedReporter = null;
    buffered = [];
  }
});

// src/shared/node/experiments/feature-flag-overrides.ts
function isFlagName(name) {
  return Object.hasOwn(FLAGS, name);
}
function isStoredFeatureFlagOverride(entry) {
  return typeof entry === "object" && entry != null && "value" in entry && typeof entry.value === "boolean" && "expiresAtMs" in entry && typeof entry.expiresAtMs === "number";
}
var import_node_fs24, import_node_fs25, import_node_path48, FEATURE_FLAG_OVERRIDES_FILENAME, FEATURE_FLAG_OVERRIDE_TTL_MS, SandFeatureFlagOverrideStore;
var init_feature_flag_overrides = __esm({
  "src/shared/node/experiments/feature-flag-overrides.ts"() {
    "use strict";
    import_node_fs24 = require("node:fs");
    import_node_fs25 = require("node:fs");
    import_node_path48 = require("node:path");
    init_errors2();
    init_experiment_config_gen();
    init_experiments_diagnostics();
    FEATURE_FLAG_OVERRIDES_FILENAME = "sand-feature-flag-overrides.json";
    FEATURE_FLAG_OVERRIDE_TTL_MS = 24 * 60 * 60 * 1e3;
    SandFeatureFlagOverrideStore = class {
      constructor(getCacheDir) {
        this.getCacheDir = getCacheDir;
      }
      getCacheDir;
      overrides = /* @__PURE__ */ new Map();
      getOverridesPath() {
        return (0, import_node_path48.join)(this.getCacheDir(), FEATURE_FLAG_OVERRIDES_FILENAME);
      }
      hydrateFromDisk() {
        try {
          const path19 = this.getOverridesPath();
          if (!(0, import_node_fs24.existsSync)(path19)) return;
          const parsed2 = JSON.parse((0, import_node_fs24.readFileSync)(path19, "utf-8"));
          if (parsed2 == null || typeof parsed2 !== "object" || !("overrides" in parsed2)) return;
          const overrides = parsed2.overrides;
          if (overrides == null || typeof overrides !== "object") return;
          const now = Date.now();
          for (const [name, entry] of Object.entries(overrides)) {
            if (!isFlagName(name)) continue;
            if (!isStoredFeatureFlagOverride(entry)) continue;
            if (entry.expiresAtMs <= now) continue;
            this.overrides.set(name, {
              value: entry.value,
              expiresAtMs: entry.expiresAtMs
            });
          }
        } catch (error6) {
          reportExperimentsDiagnostic({
            kind: "overrides_load_failed",
            errorClass: errorLogTag(error6)
          });
        }
      }
      async persist() {
        try {
          const path19 = this.getOverridesPath();
          await import_node_fs25.promises.mkdir((0, import_node_path48.dirname)(path19), { recursive: true });
          const overrides = {};
          for (const [name, entry] of this.overrides) {
            overrides[name] = entry;
          }
          const tempPath = `${path19}.${process.pid}.${crypto.randomUUID()}.tmp`;
          await import_node_fs25.promises.writeFile(tempPath, JSON.stringify({ overrides }), "utf-8");
          await import_node_fs25.promises.rename(tempPath, path19);
        } catch (error6) {
          reportExperimentsDiagnostic({
            kind: "overrides_persist_failed",
            errorClass: errorLogTag(error6)
          });
        }
      }
      read(name) {
        const entry = this.overrides.get(name);
        if (entry == null) return void 0;
        if (entry.expiresAtMs <= Date.now()) {
          this.overrides.delete(name);
          return void 0;
        }
        return entry.value;
      }
      activeOverrides() {
        const result = /* @__PURE__ */ new Map();
        const now = Date.now();
        for (const [name, entry] of this.overrides) {
          if (entry.expiresAtMs > now) result.set(name, entry.value);
        }
        return result;
      }
      activeRecord() {
        const record3 = {};
        for (const [name, value] of this.activeOverrides()) {
          record3[name] = value;
        }
        return record3;
      }
      get size() {
        return this.overrides.size;
      }
      // False means nothing changed (an unknown flag is a renderer/registry skew).
      set(name, value) {
        if (FLAGS[name] == null) return false;
        this.overrides.set(name, {
          value,
          expiresAtMs: Date.now() + FEATURE_FLAG_OVERRIDE_TTL_MS
        });
        return true;
      }
      clear(name) {
        return this.overrides.delete(name);
      }
      clearAll() {
        this.overrides.clear();
      }
      setAllToBundledDefaults() {
        const expiresAtMs = Date.now() + FEATURE_FLAG_OVERRIDE_TTL_MS;
        for (const name of Object.keys(FLAGS)) {
          if (!isFlagName(name)) continue;
          this.overrides.set(name, {
            value: FLAGS[name]?.default ?? false,
            expiresAtMs
          });
        }
      }
      replaceAll(overrides) {
        const expiresAtMs = Date.now() + FEATURE_FLAG_OVERRIDE_TTL_MS;
        this.overrides.clear();
        for (const [name, value] of Object.entries(overrides)) {
          if (typeof value !== "boolean" || !isFlagName(name)) continue;
          this.overrides.set(name, { value, expiresAtMs });
        }
      }
    };
  }
});

// src/shared/node/experiments/gate-property.ts
var MutableGateProperty;
var init_gate_property = __esm({
  "src/shared/node/experiments/gate-property.ts"() {
    "use strict";
    init_errors2();
    init_experiments_diagnostics();
    MutableGateProperty = class {
      constructor(value) {
        this.value = value;
      }
      value;
      listeners = /* @__PURE__ */ new Set();
      get() {
        return this.value;
      }
      subscribe(listener) {
        this.listeners.add(listener);
        return () => {
          this.listeners.delete(listener);
        };
      }
      set(value) {
        if (this.value === value) return;
        this.value = value;
        for (const listener of this.listeners) {
          try {
            listener(value);
          } catch (error6) {
            reportExperimentsDiagnostic({
              kind: "gate_listener_failed",
              errorClass: errorLogTag(error6)
            });
          }
        }
      }
      clearListeners() {
        this.listeners.clear();
      }
    };
  }
});

// src/shared/node/experiments/sand-model-config.ts
function refuse(rejection) {
  return { selection: void 0, rejection };
}
function resolveSandDefaultModelConfig(inputs) {
  if (!inputs.hasHydratedStatsigUserId) return refuse("identity_unhydrated");
  const parsed2 = sandDefaultModelConfigSchema.safeParse(inputs.raw);
  if (!parsed2.success) return refuse("malformed");
  const { modelId, maxMode, parameters } = parsed2.data;
  if (modelId.length === 0) return KEEP_DEFAULT;
  if (modelId.length > MAX_MODEL_ID_LENGTH || /[\s\p{Cc}]/u.test(modelId)) {
    return refuse("invalid_model_id");
  }
  if (parameters.length > MAX_PARAMETERS) {
    return refuse("parameters_out_of_bounds");
  }
  const ids = /* @__PURE__ */ new Set();
  for (const parameter of parameters) {
    if (parameter.value.length > MAX_PARAMETER_VALUE_LENGTH) {
      return refuse("parameters_out_of_bounds");
    }
    if (ids.has(parameter.id)) return refuse("duplicate_parameter");
    ids.add(parameter.id);
  }
  if (ROUTED_MODEL_IDS.has(modelId) && (maxMode || parameters.length > 0)) {
    return refuse("routed_model_parameters");
  }
  return {
    selection: { modelId, maxMode, parameters },
    rejection: void 0
  };
}
var SAND_DEFAULT_MODEL_CONFIG_NAME, SAND_AUTOMATIONS_MODEL_CONFIG_NAME, SAND_MODEL_FILTER_CONFIG_NAME, MAX_MODEL_ID_LENGTH, MAX_PARAMETERS, MAX_PARAMETER_VALUE_LENGTH, ROUTED_MODEL_IDS, sandDefaultModelConfigSchema, KEEP_DEFAULT;
var init_sand_model_config = __esm({
  "src/shared/node/experiments/sand-model-config.ts"() {
    "use strict";
    init_zod();
    SAND_DEFAULT_MODEL_CONFIG_NAME = "sand_default_model";
    SAND_AUTOMATIONS_MODEL_CONFIG_NAME = "sand_automations_model";
    SAND_MODEL_FILTER_CONFIG_NAME = "sand_model_filter";
    MAX_MODEL_ID_LENGTH = 128;
    MAX_PARAMETERS = 16;
    MAX_PARAMETER_VALUE_LENGTH = 64;
    ROUTED_MODEL_IDS = /* @__PURE__ */ new Set([
      "default",
      "premium",
      "auto-low",
      "auto-medium",
      "auto-high",
      "auto-smart"
    ]);
    sandDefaultModelConfigSchema = external_exports.object({
      modelId: external_exports.string(),
      maxMode: external_exports.boolean(),
      parameters: external_exports.array(external_exports.object({ id: external_exports.string().min(1), value: external_exports.string() }))
    });
    KEEP_DEFAULT = {
      selection: void 0,
      rejection: void 0
    };
  }
});

// src/shared/node/experiments/sand-model-experiment.ts
function readSandModelExperimentEnvOverride() {
  const raw = process.env.SAND_MODEL_EXPERIMENT_OVERRIDE?.trim().toLowerCase();
  if (raw == null || raw.length === 0) return void 0;
  if (raw === "control") return { active: true, arm: "control" };
  if (raw === "treatment" || raw === "test") {
    return { active: true, arm: "treatment" };
  }
  return void 0;
}
function resolveSandModelExperimentState(inputs) {
  if (inputs.envOverride != null) return inputs.envOverride;
  if (inputs.groupName == null) return void 0;
  return { active: true, arm: inputs.enabled ? "treatment" : "control" };
}
var SAND_MODEL_EXPERIMENT_NAME;
var init_sand_model_experiment = __esm({
  "src/shared/node/experiments/sand-model-experiment.ts"() {
    "use strict";
    SAND_MODEL_EXPERIMENT_NAME = "sand_model_selection";
  }
});

// src/shared/node/experiments/statsig-bootstrap.ts
function sandStatsigNetworkUrlAllowed(url3) {
  return url3.includes("/rgstr");
}
function sandStatsigNetworkOverride(url3, args) {
  if (sandStatsigNetworkUrlAllowed(url3)) {
    return fetch(url3, args);
  }
  return Promise.resolve(new Response(null, { status: 204 }));
}
function extractStatsigUser(config3) {
  const parsed2 = JSON.parse(config3);
  return parsed2.user ?? {};
}
function readStatsigBootstrapUserId(config3) {
  try {
    const parsed2 = JSON.parse(config3);
    if (parsed2 == null || typeof parsed2 !== "object" || !("user" in parsed2)) return null;
    const user = parsed2.user;
    if (user == null || typeof user !== "object" || !("userID" in user)) return null;
    return typeof user.userID === "string" ? user.userID : null;
  } catch (error6) {
    reportExperimentsDiagnostic({
      kind: "bootstrap_config_unparseable",
      errorClass: errorLogTag(error6)
    });
    return null;
  }
}
async function fetchStatsigBootstrap(options) {
  const { backendUrl, deadline, getAccessToken, getMachineId } = options;
  const accessToken = await getAccessToken({ backendUrl }).catch((error6) => {
    reportExperimentsDiagnostic({
      kind: "bootstrap_anonymous",
      errorClass: errorLogTag(error6)
    });
    return void 0;
  });
  const machineId = await getMachineId();
  const headers = new Headers({
    "content-type": "application/json",
    "x-cursor-checksum": createCursorChecksum(machineId),
    ...getSandBackendClientHeaders(),
    "x-ghost-mode": "true",
    "x-request-id": crypto.randomUUID()
  });
  if (accessToken != null) {
    headers.set("authorization", `Bearer ${accessToken}`);
  }
  applyLocalCliModeHeader(headers);
  return await deadline.run(async (signal) => {
    const response = await fetch(
      new URL("aiserver.v1.AnalyticsService/BootstrapStatsig", backendUrl),
      { method: "POST", headers, body: "{}", signal }
    );
    if (!response.ok) {
      return {
        retryAfterMs: parseRetryAfterHeaderMs(response.headers.get("retry-after"))
      };
    }
    const data = await response.json();
    if (data == null || typeof data !== "object" || !("config" in data)) {
      return {};
    }
    return { config: typeof data.config === "string" ? data.config : void 0 };
  });
}
function bootstrapCachePath(cacheDir) {
  return (0, import_node_path49.join)(cacheDir, BOOTSTRAP_CACHE_FILENAME);
}
function loadCachedBootstrap(cacheDir) {
  const path19 = bootstrapCachePath(cacheDir);
  try {
    if (!(0, import_node_fs26.existsSync)(path19)) {
      return null;
    }
    const parsed2 = JSON.parse((0, import_node_fs26.readFileSync)(path19, "utf-8"));
    if (parsed2 == null || typeof parsed2 !== "object" || !("config" in parsed2)) {
      return null;
    }
    if (typeof parsed2.config !== "string") {
      return null;
    }
    const userId = "userId" in parsed2 ? parsed2.userId : void 0;
    const fetchedAtMs = "fetchedAtMs" in parsed2 ? parsed2.fetchedAtMs : void 0;
    return {
      config: parsed2.config,
      userId: typeof userId === "string" ? userId : null,
      ...typeof fetchedAtMs === "number" && Number.isFinite(fetchedAtMs) && fetchedAtMs >= 0 ? { fetchedAtMs } : {}
    };
  } catch (error6) {
    reportExperimentsDiagnostic({
      kind: "bootstrap_cache_read_failed",
      errorClass: errorLogTag(error6)
    });
    return null;
  }
}
async function saveCachedBootstrap(cacheDir, cache) {
  try {
    const path19 = bootstrapCachePath(cacheDir);
    await import_node_fs27.promises.mkdir((0, import_node_path49.dirname)(path19), { recursive: true });
    const tempPath = `${path19}.${process.pid}.tmp`;
    await import_node_fs27.promises.writeFile(tempPath, JSON.stringify(cache), "utf-8");
    await import_node_fs27.promises.rename(tempPath, path19);
  } catch (error6) {
    reportExperimentsDiagnostic({
      kind: "bootstrap_cache_write_failed",
      errorClass: errorLogTag(error6)
    });
  }
}
var import_node_fs26, import_node_fs27, import_node_path49, STATSIG_CLIENT_KEY, STATSIG_LOG_EVENT_PROXY_URL, BOOTSTRAP_CACHE_FILENAME;
var init_statsig_bootstrap = __esm({
  "src/shared/node/experiments/statsig-bootstrap.ts"() {
    "use strict";
    import_node_fs26 = require("node:fs");
    import_node_fs27 = require("node:fs");
    import_node_path49 = require("node:path");
    init_dist15();
    init_errors2();
    init_retry_after();
    init_cursor_inference();
    init_experiments_diagnostics();
    STATSIG_CLIENT_KEY = "client-Bm4HJ0aDjXHQVsoACMREyLNxm5p6zzuzhO50MgtoT5D";
    STATSIG_LOG_EVENT_PROXY_URL = "https://api3.cursor.sh/tev1/v1";
    BOOTSTRAP_CACHE_FILENAME = "sand-statsig-bootstrap.json";
  }
});

// src/shared/node/experiments/cursor-experiments.ts
var cursor_experiments_exports = {};
__export(cursor_experiments_exports, {
  STATSIG_LOG_EVENT_PROXY_URL: () => STATSIG_LOG_EVENT_PROXY_URL,
  SandExperimentService: () => SandExperimentService,
  computePollDelayMs: () => computePollDelayMs,
  envGateOverride: () => envGateOverride,
  jitteredSandExperimentPollIntervalMs: () => jitteredSandExperimentPollIntervalMs,
  sandStatsigNetworkOverride: () => sandStatsigNetworkOverride,
  sandStatsigNetworkUrlAllowed: () => sandStatsigNetworkUrlAllowed
});
function computePollDelayMs(args) {
  const jittered = Math.floor(args.baseIntervalMs * (1 + args.jitterRoll * POLL_JITTER_FRACTION));
  return args.retryAfterMs != null ? Math.max(args.retryAfterMs, jittered) : jittered;
}
function isExperimentName(name) {
  return Object.hasOwn(EXPERIMENTS, name);
}
function isDynamicConfigName(name) {
  return Object.hasOwn(DYNAMIC_CONFIGS, name);
}
function envGateOverride(name) {
  const raw = process.env.SAND_FEATURE_GATE_OVERRIDES;
  if (raw == null || raw.length === 0) return void 0;
  for (const pair of raw.split(",")) {
    const [key, value] = pair.split("=", 2).map((part) => part.trim());
    if (key === name) {
      return value === "1" || value === "true" || value === "on";
    }
  }
  return void 0;
}
function jitteredSandExperimentPollIntervalMs(isDevBuild) {
  const base = isDevBuild ? MIN_POLL_INTERVAL_MS : Math.max(BASE_POLL_INTERVAL_MS, MIN_POLL_INTERVAL_MS);
  return Math.floor(base * (1 + Math.random() * POLL_JITTER_FRACTION));
}
var import_js_client, BASE_POLL_INTERVAL_MS, MIN_POLL_INTERVAL_MS, POLL_JITTER_FRACTION, BOOTSTRAP_TIMEOUT_MS, GATE_READY_TIMEOUT_MS, READ_OPTIONS, SandExperimentService;
var init_cursor_experiments = __esm({
  "src/shared/node/experiments/cursor-experiments.ts"() {
    "use strict";
    init_scheduling();
    import_js_client = __toESM(require_src13(), 1);
    init_errors2();
    init_cursor_inference();
    init_experiment_config_gen();
    init_experiments_diagnostics();
    init_feature_flag_overrides();
    init_gate_property();
    init_sand_model_config();
    init_sand_model_experiment();
    init_statsig_bootstrap();
    init_statsig_bootstrap();
    BASE_POLL_INTERVAL_MS = 5 * 60 * 1e3;
    MIN_POLL_INTERVAL_MS = 30 * 1e3;
    POLL_JITTER_FRACTION = 0.3;
    BOOTSTRAP_TIMEOUT_MS = 3e4;
    GATE_READY_TIMEOUT_MS = 1e4;
    READ_OPTIONS = { disableExposureLog: true };
    SandExperimentService = class {
      constructor(options) {
        this.options = options;
        this.bootstrapDeadline = createDeadlinePolicy2({
          name: "sand-experiments-bootstrap",
          timeoutMs: options.bootstrapTimeoutMs ?? BOOTSTRAP_TIMEOUT_MS
        });
        this.refreshPoll = createPollingPolicy2({
          name: "sand-experiments-refresh-poll",
          intervalMs: options.pollIntervalMs ?? jitteredSandExperimentPollIntervalMs(options.isDevBuild === true)
        });
        this.overrideStore = new SandFeatureFlagOverrideStore(options.getCacheDir);
        if (this.canUseFeatureFlagOverrides()) {
          this.overrideStore.hydrateFromDisk();
        }
        this.snapshot = this.computeSnapshot();
      }
      options;
      client = null;
      isInitialized = false;
      isRefreshing = false;
      // INVARIANT: a trigger arriving mid-refresh is stashed and re-run when the in-flight refresh settles.
      pendingRefreshTrigger = null;
      isDisposed = false;
      pollHandle;
      hasStartupTickRun = false;
      currentRefresh = null;
      hasAuthenticatedNetworkBootstrap = false;
      // INVARIANT: flips only on a NETWORK bootstrap hydrate; a cache hydrate never satisfies readiness.
      hasLiveNetworkBootstrap = false;
      // SAFETY: advances on every auth event; a bootstrap discards its response if this advanced meanwhile.
      authRevision = 0;
      snapshot;
      listeners = /* @__PURE__ */ new Set();
      gateProperties = /* @__PURE__ */ new Map();
      overrideStore;
      isAnysphereUser = false;
      loggedModelConfigRejections = /* @__PURE__ */ new Map();
      rateLimitedUntilMs;
      flagsFetchedAtMs;
      bootstrapDeadline;
      refreshPoll;
      start() {
        const cached3 = loadCachedBootstrap(this.options.getCacheDir());
        if (cached3 != null) {
          try {
            this.hydrate(cached3.config);
            this.flagsFetchedAtMs = cached3.fetchedAtMs;
          } catch (error6) {
            reportExperimentsDiagnostic({
              kind: "bootstrap_cache_hydrate_failed",
              errorClass: errorLogTag(error6)
            });
          }
        }
        this.refreshSnapshot();
        this.pollHandle = this.refreshPoll.start(() => {
          const trigger = this.hasStartupTickRun ? "poll" : "startup";
          this.hasStartupTickRun = true;
          return this.refresh(trigger);
        });
      }
      handleAuthChange() {
        this.authRevision += 1;
        void this.refresh("auth_change");
      }
      async refreshNow() {
        await this.refresh("manual");
      }
      subscribe(listener) {
        this.listeners.add(listener);
        return () => {
          this.listeners.delete(listener);
        };
      }
      getSnapshot() {
        return this.snapshot;
      }
      // INVARIANT: prefer this over a bare read for any value that outlives the read.
      getFeatureGateProperty(name) {
        let property = this.gateProperties.get(name);
        if (property == null) {
          property = new MutableGateProperty(this.checkFeatureGate(name));
          this.gateProperties.set(name, property);
        }
        return property;
      }
      // INVARIANT: only an evaluation the backend just made for this user may pin.
      pinGateOnAuthenticatedBootstrap(name, pin) {
        if (this.hasAuthenticatedNetworkBootstrap) {
          pin(this.checkFeatureGate(name));
          return;
        }
        const unsubscribe2 = this.subscribe(() => {
          if (!this.hasAuthenticatedNetworkBootstrap) return;
          unsubscribe2();
          pin(this.checkFeatureGate(name));
        });
      }
      // Precedence: dev override, env switch, Statsig, registry default (fail-closed).
      checkFeatureGate(name) {
        const localOverride = this.overrideStore.read(name);
        if (localOverride != null) return localOverride;
        const override = this.canUseFeatureFlagOverrides() ? envGateOverride(name) : void 0;
        if (override != null) return override;
        const client = this.client;
        if (client == null) {
          return FLAGS[name]?.default ?? false;
        }
        try {
          return client.checkGate(name, READ_OPTIONS);
        } catch {
          return FLAGS[name]?.default ?? false;
        }
      }
      hasAuthenticatedStatsigBootstrap() {
        return this.hasAuthenticatedNetworkBootstrap;
      }
      hasLiveStatsigBootstrap() {
        return this.hasLiveNetworkBootstrap;
      }
      getFlagsAgeMs() {
        return this.flagsFetchedAtMs == null ? void 0 : Math.max(0, Date.now() - this.flagsFetchedAtMs);
      }
      canUseFeatureFlagOverrides() {
        return this.options.isDevBuild === true || this.isAnysphereUser;
      }
      setIsAnysphereUser(isAnysphereUser) {
        if (this.isAnysphereUser === isAnysphereUser) return;
        const wasEnabled = this.canUseFeatureFlagOverrides();
        this.isAnysphereUser = isAnysphereUser;
        const isEnabled3 = this.canUseFeatureFlagOverrides();
        if (wasEnabled === isEnabled3) return;
        if (isEnabled3) {
          this.overrideStore.hydrateFromDisk();
        } else {
          this.overrideStore.clearAll();
        }
        this.refreshSnapshot();
      }
      getFeatureFlagOverrides() {
        return this.overrideStore.activeOverrides();
      }
      setFeatureFlagOverride(name, value) {
        if (!this.canUseFeatureFlagOverrides()) return;
        if (!this.overrideStore.set(name, value)) return;
        this.persistAndBroadcastOverrides();
      }
      clearFeatureFlagOverride(name) {
        if (!this.canUseFeatureFlagOverrides()) return;
        if (this.overrideStore.clear(name)) {
          this.persistAndBroadcastOverrides();
        }
      }
      clearAllFeatureFlagOverrides() {
        if (!this.canUseFeatureFlagOverrides() || this.overrideStore.size === 0) {
          return;
        }
        this.overrideStore.clearAll();
        this.persistAndBroadcastOverrides();
      }
      setAllFeatureFlagOverridesToBundledValues() {
        if (!this.canUseFeatureFlagOverrides()) return;
        this.overrideStore.setAllToBundledDefaults();
        this.persistAndBroadcastOverrides();
      }
      // INVARIANT: deliberately ungated — the in-box host cannot resolve team membership.
      replaceFeatureFlagOverrides(overrides) {
        this.overrideStore.replaceAll(overrides);
        this.persistAndBroadcastOverrides();
      }
      getFeatureFlagOverridesRecord() {
        return this.overrideStore.activeRecord();
      }
      applyFeatureFlagOverrideCommand(command) {
        switch (command.kind) {
          case "set":
            if (isFlagName(command.name)) {
              this.setFeatureFlagOverride(command.name, command.value);
            }
            break;
          case "clear":
            if (isFlagName(command.name)) {
              this.clearFeatureFlagOverride(command.name);
            }
            break;
          case "clear-all":
            this.clearAllFeatureFlagOverrides();
            break;
          case "set-all-bundled":
            this.setAllFeatureFlagOverridesToBundledValues();
            break;
        }
      }
      persistAndBroadcastOverrides() {
        void this.overrideStore.persist();
        this.refreshSnapshot();
      }
      computeFeatureFlagDevPanel() {
        if (!this.canUseFeatureFlagOverrides()) return void 0;
        const overrides = this.overrideStore.activeOverrides();
        const items = [];
        for (const name of Object.keys(FLAGS)) {
          if (!isFlagName(name)) continue;
          const override = overrides.get(name);
          items.push({
            name,
            value: this.checkFeatureGate(name),
            defaultValue: FLAGS[name]?.default ?? false,
            override: override === void 0 ? null : override
          });
        }
        return { items, isLive: this.hasLiveNetworkBootstrap };
      }
      // INVARIANT: only a bootstrap that APPLIED satisfies a waiter; failed attempts are drained past.
      async whenReady(timeoutMs = GATE_READY_TIMEOUT_MS) {
        if (this.hasLiveNetworkBootstrap) return;
        const drain = async () => {
          let lastAwaited = null;
          while (!this.hasLiveNetworkBootstrap && !this.isDisposed) {
            const inFlight = this.currentRefresh;
            if (inFlight == null || inFlight === lastAwaited) return;
            lastAwaited = inFlight;
            await inFlight;
          }
        };
        if (timeoutMs <= 0) {
          await drain();
          return;
        }
        const deadline = createDeadlinePolicy2({
          name: "sand-experiments-gate-ready",
          timeoutMs
        });
        try {
          await deadline.run(drain);
        } catch (error6) {
          if (!(error6 instanceof DeadlineExceededError)) throw error6;
        }
      }
      // Readiness-aware gate read for startup-time decisions; fail-closed.
      async checkGate(name, options) {
        await this.whenReady(options?.timeoutMs);
        return this.checkFeatureGate(name);
      }
      getExperiment(name) {
        const fallback2 = EXPERIMENTS[name].fallbackValues;
        const client = this.client;
        if (client == null) {
          return fallback2;
        }
        try {
          const experiment = client.getExperiment(name, READ_OPTIONS);
          return { ...fallback2, ...experiment.value };
        } catch {
          return fallback2;
        }
      }
      getExperimentGroupName(name) {
        const client = this.client;
        if (client == null) {
          return null;
        }
        try {
          return client.getExperiment(name, READ_OPTIONS).groupName;
        } catch {
          return null;
        }
      }
      hasHydratedStatsigUserId() {
        return this.lastHydratedUserId != null && this.lastHydratedUserId.length > 0;
      }
      async waitForHydratedStatsigUserId(timeoutMs = 6e4) {
        if (this.hasHydratedStatsigUserId()) {
          return true;
        }
        if (this.hydratedUserIdReady == null) {
          this.hydratedUserIdReady = new Promise((resolve14) => {
            this.resolveHydratedUserIdReady = resolve14;
          });
        }
        const ready2 = this.hydratedUserIdReady;
        const deadline = createDeadlinePolicy2({
          name: "sand-experiments-hydrated-user",
          timeoutMs
        });
        try {
          return await deadline.run(() => ready2);
        } catch (error6) {
          if (error6 instanceof DeadlineExceededError) return false;
          throw error6;
        }
      }
      getSandModelExperimentState() {
        const envOverride = readSandModelExperimentEnvOverride();
        if (envOverride != null) return envOverride;
        if (!this.hasHydratedStatsigUserId()) {
          return void 0;
        }
        if (!Object.hasOwn(EXPERIMENTS, SAND_MODEL_EXPERIMENT_NAME)) {
          return void 0;
        }
        return resolveSandModelExperimentState({
          groupName: this.getExperimentGroupName(SAND_MODEL_EXPERIMENT_NAME),
          enabled: this.getExperiment(SAND_MODEL_EXPERIMENT_NAME).enabled
        });
      }
      /** Logs exposure only for allocated users; true means the latch was set. */
      logSandModelExperimentExposure() {
        const client = this.client;
        if (client == null) {
          return false;
        }
        if (!this.hasHydratedStatsigUserId()) {
          return false;
        }
        if (!Object.hasOwn(EXPERIMENTS, SAND_MODEL_EXPERIMENT_NAME)) {
          return false;
        }
        try {
          const peek = client.getExperiment(SAND_MODEL_EXPERIMENT_NAME, READ_OPTIONS);
          if (peek.groupName == null) {
            return false;
          }
          client.getExperiment(SAND_MODEL_EXPERIMENT_NAME);
          void client.flush().catch((error6) => {
            reportExperimentsDiagnostic({
              kind: "exposure_flush_failed",
              errorClass: errorLogTag(error6)
            });
          });
          return true;
        } catch {
          return false;
        }
      }
      getDynamicConfig(name) {
        const fallback2 = DYNAMIC_CONFIGS[name].fallbackValues;
        const client = this.client;
        if (client == null) {
          return fallback2;
        }
        try {
          const config3 = client.getDynamicConfig(name, READ_OPTIONS);
          return { ...fallback2, ...config3.value };
        } catch {
          return fallback2;
        }
      }
      getConfiguredDefaultModel() {
        return this.resolveConfiguredModel(SAND_DEFAULT_MODEL_CONFIG_NAME);
      }
      getConfiguredAutomationsModel() {
        return this.resolveConfiguredModel(SAND_AUTOMATIONS_MODEL_CONFIG_NAME);
      }
      resolveConfiguredModel(configName) {
        const isRegistered = Object.hasOwn(DYNAMIC_CONFIGS, configName);
        const resolution = resolveSandDefaultModelConfig({
          raw: isRegistered ? this.getDynamicConfig(configName) : void 0,
          hasHydratedStatsigUserId: this.hasHydratedStatsigUserId()
        });
        if (resolution.rejection != null) {
          this.reportModelConfigRejection(configName, resolution.rejection);
        }
        return resolution.selection;
      }
      // SAFETY: log the normalized token once per reason per config, never the operator-authored payload.
      reportModelConfigRejection(configName, rejection) {
        let logged = this.loggedModelConfigRejections.get(configName);
        if (logged == null) {
          logged = /* @__PURE__ */ new Set();
          this.loggedModelConfigRejections.set(configName, logged);
        }
        if (logged.has(rejection)) return;
        logged.add(rejection);
        reportExperimentsDiagnostic({
          kind: "config_not_applied",
          stage: configName,
          reason: rejection
        });
      }
      getComputerUseModelOverride() {
        return this.checkFeatureGate("sand_computer_use_playwright") ? this.getDynamicConfig("sand_computer_use_playwright_config") : void 0;
      }
      getBrowserUseModelOverride() {
        return this.checkFeatureGate("sand_browser_use_subagent") ? this.getDynamicConfig("sand_browser_use_model") : void 0;
      }
      async dispose() {
        this.isDisposed = true;
        this.pollHandle?.dispose();
        this.pollHandle = void 0;
        const resolve14 = this.resolveHydratedUserIdReady;
        this.resolveHydratedUserIdReady = null;
        this.hydratedUserIdReady = null;
        resolve14?.(false);
        this.hasAuthenticatedNetworkBootstrap = false;
        this.listeners.clear();
        for (const property of this.gateProperties.values()) {
          property.clearListeners();
        }
        const client = this.client;
        this.client = null;
        try {
          await client?.shutdown();
        } catch (error6) {
          reportExperimentsDiagnostic({
            kind: "shutdown_failed",
            errorClass: errorLogTag(error6)
          });
        }
      }
      refresh(trigger) {
        if (this.isDisposed) {
          return Promise.resolve();
        }
        if (this.isRefreshing) {
          this.pendingRefreshTrigger = trigger;
          return this.currentRefresh ?? Promise.resolve();
        }
        this.isRefreshing = true;
        const work = this.runRefresh(trigger);
        this.currentRefresh = work;
        return work;
      }
      async waitOutRateLimit() {
        const untilMs = this.rateLimitedUntilMs;
        if (untilMs == null) return;
        const remainingMs = Math.max(0, untilMs - realClock.now());
        if (remainingMs <= 0) return;
        await new Promise((resolve14) => {
          realClock.schedule(remainingMs, resolve14);
        });
      }
      async runRefresh(trigger) {
        try {
          if (trigger === "auth_change") {
            this.rateLimitedUntilMs = void 0;
          } else {
            await this.waitOutRateLimit();
            if (this.isDisposed) {
              return;
            }
          }
          const requestAuthRevision = this.authRevision;
          const result = await fetchStatsigBootstrap({
            backendUrl: getSandInferenceBackendUrl(),
            deadline: this.bootstrapDeadline,
            getAccessToken: this.options.getAccessToken,
            getMachineId: this.options.getMachineId
          });
          if (this.isDisposed) {
            return;
          }
          const config3 = result.config;
          if (config3 == null) {
            if (result.retryAfterMs != null && result.retryAfterMs > 0) {
              this.rateLimitedUntilMs = realClock.now() + result.retryAfterMs;
            }
            return;
          }
          this.rateLimitedUntilMs = void 0;
          if (requestAuthRevision !== this.authRevision) {
            reportExperimentsDiagnostic({
              kind: "bootstrap_discarded_auth_changed",
              stage: trigger
            });
            return;
          }
          const userId = readStatsigBootstrapUserId(config3);
          this.hydrate(config3);
          this.flagsFetchedAtMs = Date.now();
          this.hasLiveNetworkBootstrap = true;
          this.hasAuthenticatedNetworkBootstrap = userId != null && userId.length > 0;
          await saveCachedBootstrap(this.options.getCacheDir(), {
            config: config3,
            userId,
            fetchedAtMs: this.flagsFetchedAtMs
          });
          this.refreshSnapshot();
          const gatesOnCount = Object.values(this.snapshot.featureGates).filter(Boolean).length;
          reportExperimentsDiagnostic({
            kind: "bootstrap_resolved",
            stage: trigger,
            authenticated: this.hasAuthenticatedNetworkBootstrap,
            gatesOnCount
          });
        } catch (error6) {
          reportExperimentsDiagnostic({
            kind: "bootstrap_failed",
            stage: trigger,
            errorClass: errorLogTag(error6)
          });
        } finally {
          this.isRefreshing = false;
          const pending = this.pendingRefreshTrigger;
          this.pendingRefreshTrigger = null;
          if (pending != null && !this.isDisposed) {
            void this.refresh(pending);
          }
        }
      }
      lastHydratedUserId = null;
      hydratedUserIdReady = null;
      resolveHydratedUserIdReady = null;
      settleHydratedUserIdReady() {
        if (!this.hasHydratedStatsigUserId()) return;
        const resolve14 = this.resolveHydratedUserIdReady;
        this.resolveHydratedUserIdReady = null;
        this.hydratedUserIdReady = null;
        resolve14?.(true);
      }
      hydrate(config3) {
        const user = extractStatsigUser(config3);
        this.lastHydratedUserId = typeof user.userID === "string" ? user.userID : null;
        if (this.client == null) {
          this.client = new import_js_client.StatsigClient(STATSIG_CLIENT_KEY, user, {
            loggingEnabled: "always",
            disableStorage: true,
            logEventCompressionMode: import_js_client.LogEventCompressionMode.Forced,
            networkConfig: {
              api: STATSIG_LOG_EVENT_PROXY_URL,
              networkOverrideFunc: sandStatsigNetworkOverride
            }
          });
          this.client.dataAdapter.setData(config3);
          this.client.initializeSync();
        } else {
          this.client.dataAdapter.setData(config3);
          this.client.updateUserSync(user);
        }
        this.isInitialized = true;
        this.settleHydratedUserIdReady();
      }
      computeSnapshot() {
        const featureGates = {};
        for (const name of Object.keys(FLAGS)) {
          if (!isFlagName(name)) continue;
          featureGates[name] = this.checkFeatureGate(name);
        }
        const experiments = {};
        for (const name of Object.keys(EXPERIMENTS)) {
          if (!isExperimentName(name)) continue;
          experiments[name] = this.getExperiment(name);
        }
        const dynamicConfigs = {};
        for (const name of Object.keys(DYNAMIC_CONFIGS)) {
          if (!isDynamicConfigName(name)) continue;
          dynamicConfigs[name] = this.getDynamicConfig(name);
        }
        const sandModelExperiment = this.getSandModelExperimentState();
        const rawAllowedModelIds = this.hasAuthenticatedNetworkBootstrap && sandModelExperiment == null && Object.hasOwn(DYNAMIC_CONFIGS, SAND_MODEL_FILTER_CONFIG_NAME) ? this.getDynamicConfig(SAND_MODEL_FILTER_CONFIG_NAME).allowedModelIds : void 0;
        const sandModelFilterAllowedIds = Array.isArray(rawAllowedModelIds) && rawAllowedModelIds.length > 0 && rawAllowedModelIds.every((modelId) => typeof modelId === "string") ? [...new Set(rawAllowedModelIds)] : void 0;
        return {
          isInitialized: this.isInitialized,
          featureGates,
          experiments,
          dynamicConfigs,
          sandModelExperiment,
          sandModelFilterAllowedIds,
          featureFlags: this.computeFeatureFlagDevPanel()
        };
      }
      refreshSnapshot() {
        this.snapshot = this.computeSnapshot();
        for (const [name, property] of this.gateProperties) {
          property.set(this.snapshot.featureGates[name]);
        }
        for (const listener of this.listeners) {
          try {
            listener(this.snapshot);
          } catch (error6) {
            reportExperimentsDiagnostic({
              kind: "snapshot_listener_failed",
              errorClass: errorLogTag(error6)
            });
          }
        }
      }
    };
  }
});

// src/shared/mcp.ts
function normalizeMcpAccountLabel(rawLabel) {
  return rawLabel.trim().toLowerCase();
}
function provisionalMcpAccountServerIdentifier(rowIdentifier, accountKey2) {
  return accountKey2 === DEFAULT_MCP_ACCOUNT_KEY ? rowIdentifier : `${rowIdentifier}--${accountKey2}`;
}
function isEffectivePluginInstalled(plugin) {
  return plugin.isEnabled;
}
function stripMarkupAndBoundConnectorError(raw) {
  const collapsed = raw.slice(0, MAX_UNTRUSTED_MARKUP_SCAN_LENGTH).replace(/<(script|style)\b[^<>]*>[\s\S]*?(?:<\/\1>|$)/gi, " ").replace(/<[^<>]*>/g, " ").replace(/\s+/g, " ").trim();
  if (collapsed.length === 0) return "";
  return collapsed.length > MAX_CONNECTOR_ERROR_LENGTH ? `${collapsed.slice(0, MAX_CONNECTOR_ERROR_LENGTH - 1).trimEnd()}\u2026` : collapsed;
}
var DEFAULT_MCP_ACCOUNT_KEY, MAX_CONNECTOR_ERROR_LENGTH, MAX_UNTRUSTED_MARKUP_SCAN_LENGTH;
var init_mcp6 = __esm({
  "src/shared/mcp.ts"() {
    "use strict";
    DEFAULT_MCP_ACCOUNT_KEY = "default";
    MAX_CONNECTOR_ERROR_LENGTH = 300;
    MAX_UNTRUSTED_MARKUP_SCAN_LENGTH = 16384;
  }
});

// src/shared/node/mcp/mcp-diagnostics.ts
function pinMcpDiagnosticsReporter(reporter4) {
  pinnedReporter2 = reporter4;
  const backlog = buffered2;
  buffered2 = [];
  if (reporter4 == null) return;
  for (const failure of backlog) reporter4(failure);
}
function mcpErrorClassOf(error6) {
  if (error6 instanceof ConnectError) return `ConnectError.${Code[error6.code]}`;
  if (!(error6 instanceof Error)) return typeof error6;
  return error6.name.length > 0 ? error6.name : "Error";
}
function reportMcpHostEdgeFailure(leg, error6) {
  const failure = { leg, errorClass: mcpErrorClassOf(error6) };
  if (pinnedReporter2 != null) {
    pinnedReporter2(failure);
    return;
  }
  if (buffered2.length >= PRE_PIN_BUFFER_CAP2) return;
  buffered2.push(failure);
}
function reportMcpHostEdgeDegraded(leg, errorClass) {
  const failure = { leg, errorClass };
  if (pinnedReporter2 != null) {
    pinnedReporter2(failure);
    return;
  }
  if (buffered2.length >= PRE_PIN_BUFFER_CAP2) return;
  buffered2.push(failure);
}
function recordMcpExecErrorClass(toolCallId, error6) {
  if (toolCallId.length === 0) return;
  if (execErrorClassByToolCallId.size >= EXEC_ERROR_CLASS_CAP) {
    const oldest = execErrorClassByToolCallId.keys().next().value;
    if (oldest != null) execErrorClassByToolCallId.delete(oldest);
  }
  execErrorClassByToolCallId.set(toolCallId, mcpErrorClassOf(error6));
}
var PRE_PIN_BUFFER_CAP2, pinnedReporter2, buffered2, EXEC_ERROR_CLASS_CAP, execErrorClassByToolCallId;
var init_mcp_diagnostics = __esm({
  "src/shared/node/mcp/mcp-diagnostics.ts"() {
    "use strict";
    init_esm15();
    PRE_PIN_BUFFER_CAP2 = 32;
    pinnedReporter2 = null;
    buffered2 = [];
    EXEC_ERROR_CLASS_CAP = 128;
    execErrorClassByToolCallId = /* @__PURE__ */ new Map();
  }
});

// src/shared/mcp-oauth-callback-page.ts
function escapeHtml(value) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function renderCallbackPage(args) {
  const { title, message, hint } = args;
  return [
    "<!doctype html>",
    '<html lang="en">',
    "<head>",
    '<meta charset="utf-8">',
    '<meta name="viewport" content="width=device-width, initial-scale=1">',
    `<title>${escapeHtml(title)}</title>`,
    "<style>",
    "html,body{margin:0;min-height:100%;}",
    'body{font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;background:#0c0c0d;color:#f4f4f5;}',
    ".page{display:flex;min-height:100vh;flex:1;align-items:center;justify-content:center;}",
    ".content{text-align:center;}",
    ".message{font-size:1.125rem;line-height:1.75rem;margin:0;font-weight:400;}",
    ".hint{margin:0.5rem 0 0;font-size:1rem;line-height:1.5rem;color:#a1a1aa;}",
    "</style>",
    "</head>",
    "<body>",
    '<main class="page">',
    '<div class="content">',
    `<p class="message">${escapeHtml(message)}</p>`,
    `<p class="hint">${escapeHtml(hint)}</p>`,
    "</div>",
    "</main>",
    "</body>",
    "</html>"
  ].join("");
}
function renderMcpOAuthSuccessPage(args) {
  const serverName = args?.serverName?.trim();
  const hasName = serverName != null && serverName.length > 0;
  return renderCallbackPage({
    title: hasName ? `${serverName} connected` : "Authentication complete",
    message: "Authorization complete!",
    hint: "You can close this tab."
  });
}
function renderMcpOAuthErrorPage(args) {
  const serverName = args?.serverName?.trim();
  const hasName = serverName != null && serverName.length > 0;
  return renderCallbackPage({
    title: hasName ? `${serverName} \u2014 Authentication failed` : "Authentication failed",
    message: "OAuth callback failed.",
    hint: "Close this tab and try connecting again."
  });
}
var init_mcp_oauth_callback_page = __esm({
  "src/shared/mcp-oauth-callback-page.ts"() {
    "use strict";
  }
});

// src/shared/node/mcp/mcp-oauth-loopback.ts
var mcp_oauth_loopback_exports = {};
__export(mcp_oauth_loopback_exports, {
  CONNECTOR_OAUTH_CALLBACK_FAILURE_REASONS: () => CONNECTOR_OAUTH_CALLBACK_FAILURE_REASONS,
  createSandMcpOAuthLoopback: () => createSandMcpOAuthLoopback,
  parseMcpOAuthLoopbackAuthorization: () => parseMcpOAuthLoopbackAuthorization
});
function parseMcpOAuthLoopbackAuthorization(url3, loopbackRedirectUrl = MCP_OAUTH_LOOPBACK_CALLBACK_URL) {
  let authorization;
  let loopback;
  try {
    authorization = new URL(url3);
    loopback = new URL(loopbackRedirectUrl);
  } catch {
    return null;
  }
  const redirectUriParam = authorization.searchParams.get("redirect_uri");
  const state = authorization.searchParams.get("state");
  if (redirectUriParam == null || state == null || state.length === 0) {
    return null;
  }
  let redirectUri;
  try {
    redirectUri = new URL(redirectUriParam);
  } catch {
    return null;
  }
  if (redirectUri.protocol !== "http:") return null;
  if (!isLoopbackHostname(redirectUri.hostname)) return null;
  if (redirectUri.port !== loopback.port) return null;
  if (redirectUri.pathname !== loopback.pathname) return null;
  return { state };
}
function isLoopbackHostname(hostname5) {
  return hostname5 === "localhost" || hostname5 === "127.0.0.1" || hostname5 === "[::1]" || hostname5 === "::1";
}
function loopbackBindHosts(redirectHost) {
  return redirectHost === "localhost" ? ["127.0.0.1", "::1"] : [redirectHost];
}
function createSandMcpOAuthLoopback(deps) {
  const loopbackRedirectUrl = deps.loopbackRedirectUrl ?? MCP_OAUTH_LOOPBACK_CALLBACK_URL;
  const redirectUrl = new URL(loopbackRedirectUrl);
  const pendingExpiry = deps.pendingExpiry ?? createExpiryPolicy2({
    name: "sand-mcp-oauth-loopback-pending",
    ttlMs: MCP_OAUTH_PENDING_TTL_MS
  });
  const completionRetry = deps.completionRetry ?? createRetryPolicy2({
    name: "sand-mcp-oauth-loopback-completion",
    maxAttempts: 2,
    initialDelayMs: MCP_OAUTH_COMPLETION_RETRY_DELAY_MS,
    maxDelayMs: MCP_OAUTH_COMPLETION_RETRY_DELAY_MS,
    shouldRetry: (error6) => isTransientConnectError(error6) && !isRateLimitConnectError(error6)
  });
  const bindRetry = deps.bindRetry ?? createPollingPolicy2({
    name: "sand-mcp-oauth-loopback-bind-retry",
    intervalMs: MCP_OAUTH_BIND_RETRY_INTERVAL_MS
  });
  const bindHosts = loopbackBindHosts(redirectUrl.hostname);
  const port = Number.parseInt(redirectUrl.port, 10);
  const pending = /* @__PURE__ */ new Map();
  const servers = /* @__PURE__ */ new Map();
  let bindAttempt = null;
  let bindPoll = null;
  let loggedBindFailure = false;
  let serversClosed = Promise.resolve();
  let isDisposed = false;
  const writeHtml = (response, statusCode, body) => {
    response.writeHead(statusCode, {
      "Content-Type": "text/html; charset=utf-8",
      Connection: "close"
    });
    response.end(body);
  };
  const closeServers = async (servers2) => {
    await Promise.all(
      servers2.filter((server) => server.listening).map(
        (server) => new Promise((resolve14) => {
          server.close(() => resolve14());
          server.closeIdleConnections?.();
        })
      )
    );
  };
  const stopBindPoll = () => {
    bindPoll?.dispose();
    bindPoll = null;
  };
  const closeIfDrained = () => {
    if (pending.size > 0) return;
    stopBindPoll();
    loggedBindFailure = false;
    if (servers.size === 0) return;
    const toClose = [...servers.values()];
    servers.clear();
    serversClosed = serversClosed.then(() => closeServers(toClose)).catch(() => {
    });
  };
  const settle = (state) => {
    const auth2 = pending.get(state);
    if (auth2 == null) return;
    pending.delete(state);
    auth2.expiry.dispose();
    closeIfDrained();
  };
  const runCompletion = async (state, auth2, requestUrl) => {
    const serverName = auth2.serverName;
    const reportCallbackFailed = (reason) => {
      deps.onCallback?.({
        phase: "callback_received",
        outcome: "failed",
        serverName,
        error: SandError.connectorOauthCallbackFailed({ reason: callbackFailureReason(reason) })
      });
    };
    const error6 = requestUrl.searchParams.get("error");
    if (error6 != null) {
      reportCallbackFailed("provider_error");
      settle(state);
      return { kind: "refused" };
    }
    const code = requestUrl.searchParams.get("code");
    if (code == null || code.length === 0) {
      reportCallbackFailed("missing_code");
      settle(state);
      return { kind: "refused" };
    }
    try {
      await completionRetry.runWithRetry(() => deps.completeOAuth({ stateId: state, code }));
      deps.onCallback?.({ phase: "callback_received", outcome: "ok", serverName });
      settle(state);
      return { kind: "success" };
    } catch (completionError) {
      reportCallbackFailed(
        isDeadlineExceededConnectError(completionError) ? "completion_timeout" : "completion_rejected"
      );
      deps.log(
        `[sand:mcp] loopback OAuth completion failed: ${completionError instanceof Error ? completionError.message : String(completionError)}`
      );
      if (isTransientConnectError(completionError)) {
        auth2.completing = null;
      } else {
        settle(state);
      }
      return { kind: "failed" };
    }
  };
  const handleRequest = async (requestUrl, method, response) => {
    if (method !== "GET") {
      response.writeHead(405).end("Method not allowed");
      return;
    }
    if (requestUrl.pathname !== redirectUrl.pathname) {
      response.writeHead(404).end("Not found");
      return;
    }
    const state = requestUrl.searchParams.get("state");
    const auth2 = state == null ? void 0 : pending.get(state);
    if (state == null || auth2 == null) {
      response.writeHead(404).end("Not found");
      return;
    }
    const serverName = auth2.serverName;
    if (auth2.completing == null) {
      auth2.completing = runCompletion(state, auth2, requestUrl);
    }
    const outcome = await auth2.completing;
    if (outcome.kind === "success") {
      writeHtml(response, 200, renderMcpOAuthSuccessPage({ serverName }));
    } else {
      writeHtml(
        response,
        outcome.kind === "refused" ? 400 : 500,
        renderMcpOAuthErrorPage({ serverName })
      );
    }
  };
  const requestListener = (request3, response) => {
    let requestUrl;
    try {
      requestUrl = new URL(request3.url ?? "/", redirectUrl.origin);
    } catch {
      response.writeHead(400).end("Bad request");
      return;
    }
    void handleRequest(requestUrl, request3.method ?? "GET", response);
  };
  const bindMissingHosts = async () => {
    await serversClosed;
    if (isDisposed || pending.size === 0) return;
    const errors = [];
    for (const host of bindHosts) {
      if (servers.has(host)) continue;
      const server = (0, import_node_http3.createServer)(requestListener);
      try {
        await new Promise((resolve14, reject3) => {
          const onError = (error6) => reject3(error6);
          server.once("error", onError);
          server.listen(port, host, () => {
            server.off("error", onError);
            resolve14();
          });
        });
        if (isDisposed || pending.size === 0) {
          server.close();
          continue;
        }
        server.unref();
        servers.set(host, server);
      } catch (error6) {
        errors.push(error6 instanceof Error ? error6 : new Error(String(error6)));
        server.close();
      }
    }
    if (servers.size === bindHosts.length) {
      stopBindPoll();
      if (loggedBindFailure) {
        loggedBindFailure = false;
        deps.log("[sand:mcp] loopback OAuth listener bound after retry");
      }
    } else if (errors.length > 0 && !loggedBindFailure) {
      loggedBindFailure = true;
      deps.log(
        `[sand:mcp] loopback OAuth listener failed to bind port ${port} (retrying while auth is pending): ${errors[0] instanceof Error ? errors[0].message : String(errors[0])}`
      );
    }
  };
  const ensureBound = async () => {
    if (bindAttempt == null) {
      bindAttempt = bindMissingHosts().finally(() => {
        bindAttempt = null;
      });
    }
    await bindAttempt;
    if (isDisposed || pending.size === 0) return;
    if (servers.size < bindHosts.length && bindPoll == null) {
      bindPoll = bindRetry.start(async () => {
        await ensureBound();
      });
    }
  };
  return {
    async registerPendingAuthFromUrl({ authorizationUrl, serverName }) {
      if (isDisposed) return false;
      const parsed2 = parseMcpOAuthLoopbackAuthorization(authorizationUrl, loopbackRedirectUrl);
      if (parsed2 == null) return false;
      const known = pending.get(parsed2.state);
      if (known != null) {
        known.expiry.dispose();
        known.expiry = pendingExpiry.arm(parsed2.state, () => {
          settle(parsed2.state);
        });
        if (known.serverName == null && serverName != null) {
          known.serverName = serverName;
        }
        return true;
      }
      pending.set(parsed2.state, {
        serverName,
        expiry: pendingExpiry.arm(parsed2.state, () => {
          settle(parsed2.state);
        }),
        completing: null
      });
      await ensureBound();
      return true;
    },
    async dispose() {
      isDisposed = true;
      for (const auth2 of pending.values()) {
        auth2.expiry.dispose();
      }
      pending.clear();
      stopBindPoll();
      if (bindAttempt != null) {
        try {
          await bindAttempt;
        } catch {
        }
      }
      const toClose = [...servers.values()];
      servers.clear();
      await closeServers(toClose);
      await serversClosed;
    }
  };
}
var import_node_http3, BACKEND_MCP_OAUTH_PENDING_STATE_TTL_MS, MCP_OAUTH_PENDING_TTL_MS, MCP_OAUTH_COMPLETION_RETRY_DELAY_MS, MCP_OAUTH_BIND_RETRY_INTERVAL_MS, CONNECTOR_OAUTH_CALLBACK_FAILURE_REASONS, callbackFailureReason;
var init_mcp_oauth_loopback = __esm({
  "src/shared/node/mcp/mcp-oauth-loopback.ts"() {
    "use strict";
    import_node_http3 = require("node:http");
    init_dist4();
    init_scheduling();
    init_connect_errors();
    init_bounded();
    init_registry();
    init_mcp_oauth_callback_page();
    BACKEND_MCP_OAUTH_PENDING_STATE_TTL_MS = 15 * 60 * 1e3;
    MCP_OAUTH_PENDING_TTL_MS = BACKEND_MCP_OAUTH_PENDING_STATE_TTL_MS + 60 * 1e3;
    MCP_OAUTH_COMPLETION_RETRY_DELAY_MS = 500;
    MCP_OAUTH_BIND_RETRY_INTERVAL_MS = 2e3;
    CONNECTOR_OAUTH_CALLBACK_FAILURE_REASONS = [
      "provider_error",
      "missing_code",
      "completion_rejected",
      "completion_timeout"
    ];
    callbackFailureReason = brandedEnumOf(
      CONNECTOR_OAUTH_CALLBACK_FAILURE_REASONS,
      "completion_rejected"
    );
  }
});

// src/shared/node/cursor-backend/backend-mcp-exec.ts
var backend_mcp_exec_exports = {};
__export(backend_mcp_exec_exports, {
  SandBackendMcpExecError: () => SandBackendMcpExecError,
  createDashboardSandBackendMcpExec: () => createDashboardSandBackendMcpExec
});
function backendToolToNamed(tool) {
  return {
    name: tool.name,
    providerIdentifier: tool.providerIdentifier,
    toolName: tool.toolName,
    clientKey: tool.providerIdentifier,
    description: tool.description.length > 0 ? tool.description : void 0,
    inputSchema: tool.inputSchema !== void 0 ? tool.inputSchema.toJson() : void 0
  };
}
function errorResult(message) {
  return new McpResult({
    result: {
      case: "error",
      value: new McpError({ error: message })
    }
  });
}
function errorLabel(error6) {
  if (error6 instanceof ConnectError) {
    return Code[error6.code];
  }
  if (error6 instanceof Error) {
    return error6.name.length > 0 ? error6.name : "Error";
  }
  return typeof error6;
}
function normalizeAccountLabel(label) {
  return label != null && label.length > 0 ? label : "default";
}
function createDashboardSandBackendMcpExec(deps) {
  const client = createSandCursorBackendClient(DashboardService, {
    getAccessToken: deps.getAccessToken,
    getMachineId: deps.getMachineId
  });
  return {
    async listTools(serverIdentifiers) {
      try {
        const response = await client.listSandMcpTools(
          new ListSandMcpToolsRequest({
            serverIdentifiers: [...serverIdentifiers]
          }),
          { timeoutMs: LIST_TOOLS_TIMEOUT_MS }
        );
        return response.servers.map((server) => ({
          serverIdentifier: server.serverIdentifier,
          status: server.status,
          tools: server.tools.map(backendToolToNamed),
          accountLabel: normalizeAccountLabel(server.accountLabel),
          rowServerIdentifier: server.rowServerIdentifier != null && server.rowServerIdentifier.length > 0 ? server.rowServerIdentifier : server.serverIdentifier
        }));
      } catch (error6) {
        reportMcpHostEdgeFailure("backend-list-tools", error6);
        throw new SandBackendMcpExecError(
          `Backend MCP tool discovery failed: ${errorLabel(error6)}`,
          {
            cause: error6
          }
        );
      }
    },
    async executeTool(args) {
      try {
        const response = await client.executeSandMcpTool(
          new ExecuteSandMcpToolRequest({
            serverIdentifier: args.serverIdentifier,
            toolName: args.toolName,
            args: Struct.fromJson(args.args),
            toolCallId: args.toolCallId,
            agentId: args.agentId ?? ""
          }),
          { timeoutMs: EXECUTE_TOOL_DIAL_DISCOVER_CALL_TIMEOUT_MS }
        );
        return response.result ?? errorResult(`Backend MCP execution returned no result for "${args.toolName}".`);
      } catch (error6) {
        recordMcpExecErrorClass(args.toolCallId, error6);
        if (error6 instanceof ConnectError && error6.code === Code.DeadlineExceeded) {
          return errorResult(
            `Backend MCP execution for "${args.toolName}" timed out after ${EXECUTE_TOOL_DIAL_DISCOVER_CALL_TIMEOUT_MS / 1e3}s. The connector may still have applied it, so retry only if repeating the call is safe.`
          );
        }
        return errorResult(
          `Backend MCP execution failed for "${args.toolName}": ${errorLabel(error6)}`
        );
      }
    },
    async checkAuthStatus(args) {
      try {
        const response = await client.checkHttpMcpStatus(
          new CheckHttpMcpStatusRequest({
            serverIds: [args.serverId],
            oauthRedirectUri: args.oauthRedirectUri,
            forceReauth: args.forceReauth === true,
            accountKey: args.accountKey
          }),
          { timeoutMs: CONTROL_RPC_TIMEOUT_MS }
        );
        const status = response.statuses.find((entry) => entry.id === args.serverId);
        if (status == null) {
          throw new SandBackendMcpExecError(
            "The backend did not report OAuth status for this connector."
          );
        }
        return {
          isAvailable: status.isAvailable,
          requiresAuth: status.requiresAuth,
          hasValidToken: status.hasValidToken,
          authUrl: status.authUrl,
          error: status.error
        };
      } catch (error6) {
        reportMcpHostEdgeFailure("backend-check-auth-status", error6);
        throw new SandBackendMcpExecError(
          `Backend MCP OAuth status check failed: ${errorLabel(error6)}`,
          {
            cause: error6
          }
        );
      }
    },
    async completeOAuth(args) {
      await client.completeMcpOAuth(
        new CompleteMcpOAuthRequest({
          stateId: args.stateId,
          authorizationCode: args.code
        }),
        { timeoutMs: CONTROL_RPC_TIMEOUT_MS }
      );
    },
    async validateTokens(targets) {
      const cleaned = targets.map((target) => ({
        serverUrl: target.serverUrl.trim(),
        accountKey: target.accountKey
      })).filter((target) => target.serverUrl.length > 0);
      if (cleaned.length === 0) return [];
      try {
        const response = await client.validateMcpOAuthTokens(
          new ValidateMcpOAuthTokensRequest({
            targets: cleaned.map((target) => new ValidateMcpOAuthTokensRequest_Target(target))
          }),
          { timeoutMs: CONTROL_RPC_TIMEOUT_MS }
        );
        return response.results.map((result) => ({
          serverUrl: result.serverUrl,
          accountKey: normalizeAccountLabel(result.accountKey),
          hasValidToken: result.hasValidToken
        }));
      } catch (error6) {
        reportMcpHostEdgeFailure("backend-validate-tokens", error6);
        return [];
      }
    },
    async logoutAccount(args) {
      await client.deleteMcpOAuthToken(
        new DeleteMcpOAuthTokenRequest({
          serverUrl: args.serverUrl,
          accountKey: args.accountKey,
          source: "sand"
        }),
        { timeoutMs: CONTROL_RPC_TIMEOUT_MS }
      );
    },
    async renameAccount(args) {
      await client.renameMcpOAuthAccount(
        new RenameMcpOAuthAccountRequest({
          serverId: args.serverId,
          accountKey: args.accountKey,
          newAccountKey: args.newAccountKey
        }),
        { timeoutMs: CONTROL_RPC_TIMEOUT_MS }
      );
    },
    async deleteAccount(args) {
      await client.deleteMcpOAuthAccount(
        new DeleteMcpOAuthAccountRequest({
          serverId: args.serverId,
          accountKey: args.accountKey
        }),
        { timeoutMs: CONTROL_RPC_TIMEOUT_MS }
      );
    }
  };
}
var SandBackendMcpExecError, LIST_TOOLS_TIMEOUT_MS, CONTROL_RPC_TIMEOUT_MS, MCP_SDK_REQUEST_TIMEOUT_MS, EXECUTE_TOOL_DIAL_DISCOVER_CALL_TIMEOUT_MS;
var init_backend_mcp_exec = __esm({
  "src/shared/node/cursor-backend/backend-mcp-exec.ts"() {
    "use strict";
    init_mcp_exec_pb();
    init_dashboard_connect();
    init_dashboard_pb();
    init_esm();
    init_esm15();
    init_mcp_diagnostics();
    init_cursor_inference();
    SandBackendMcpExecError = class extends Error {
    };
    LIST_TOOLS_TIMEOUT_MS = 6e4;
    CONTROL_RPC_TIMEOUT_MS = 3e4;
    MCP_SDK_REQUEST_TIMEOUT_MS = 6e4;
    EXECUTE_TOOL_DIAL_DISCOVER_CALL_TIMEOUT_MS = 3 * MCP_SDK_REQUEST_TIMEOUT_MS;
  }
});

// src/shared/node/mcp/account-display-cache.ts
function mergeUnresolvedAccountServers(display, cached3) {
  if (cached3 == null || !display.unresolvedServerIds?.length) return display;
  const unresolvedIds = new Set(display.unresolvedServerIds);
  const freshById = new Map(display.servers.map((server) => [server.id, server]));
  const cachedIds = new Set(cached3.servers.map((server) => server.id));
  return {
    ...display,
    servers: [
      ...cached3.servers.flatMap((server) => {
        const fresh = freshById.get(server.id);
        return fresh != null ? [fresh] : unresolvedIds.has(server.id) ? [server] : [];
      }),
      ...display.servers.filter((server) => !cachedIds.has(server.id))
    ]
  };
}
var init_account_display_cache = __esm({
  "src/shared/node/mcp/account-display-cache.ts"() {
    "use strict";
  }
});

// src/shared/node/mcp/mcp-config-error.ts
var SandMcpConfigError;
var init_mcp_config_error = __esm({
  "src/shared/node/mcp/mcp-config-error.ts"() {
    "use strict";
    SandMcpConfigError = class extends Error {
    };
  }
});

// src/shared/node/mcp/mcp-display-runtime.ts
function normalizeAccountKey(rawAccountKey) {
  const accountKey2 = normalizeMcpAccountLabel(rawAccountKey);
  if (accountKey2.length === 0) {
    throw new SandMcpConfigError("MCP account label is required.");
  }
  return accountKey2;
}
function runtimeConfigFromDisplay(display) {
  if (display == null) return null;
  return {
    mcpServers: Object.fromEntries(
      display.servers.flatMap(
        (server) => server.serverIdentifier != null && !server.disabledByTeamAdminPolicy ? [[server.serverIdentifier, server.config]] : []
      )
    )
  };
}
function validateMarketplacePluginId(rawPluginId) {
  const value = rawPluginId.trim();
  if (!/^\d+$/.test(value)) {
    throw new SandMcpConfigError(`Invalid marketplace plugin id "${rawPluginId}".`);
  }
  return value;
}
function pluginAttributionFromDisplayServer(server) {
  return {
    ...server.pluginId != null ? { pluginId: server.pluginId } : {},
    ...server.isRequired === true ? { isRequired: true } : {},
    ...server.managedByTeamPluginPolicy === true ? { managedByTeamPluginPolicy: true } : {}
  };
}
function statusFromBackendListStatus(status) {
  switch (status) {
    case "connected":
      return { status: "connected" };
    case "needsAuth":
      return { status: "needsAuth", statusDetail: "Authentication required" };
    case "loading":
      return { status: "initializing" };
    case "error":
      return { status: "error", statusDetail: "Failed to load MCP server" };
    default:
      return { status: "error", statusDetail: "Not reported by backend" };
  }
}
function statusFromBoxListStatus(status, discoveryUnavailable = false, statusDetail) {
  switch (status) {
    case "connected":
      return { status: "connected" };
    case "needsAuth":
      return { status: "needsAuth", statusDetail: "Authentication required" };
    case "loading":
      return { status: "initializing" };
    case "error":
      return {
        status: "error",
        statusDetail: statusDetail != null && statusDetail.length > 0 ? statusDetail : "Failed to load MCP server"
      };
    default:
      return discoveryUnavailable ? {
        status: "error",
        statusDetail: "Grok Bot's computer unreachable"
      } : {
        status: "error",
        statusDetail: "Not reported by Grok Bot's computer"
      };
  }
}
var init_mcp_display_runtime = __esm({
  "src/shared/node/mcp/mcp-display-runtime.ts"() {
    "use strict";
    init_mcp6();
    init_mcp_config_error();
  }
});

// src/shared/node/mcp/mcp-server-id.ts
function isMcpServerId(rawId) {
  return MCP_SERVER_ID_PATTERN.test(rawId.trim());
}
function validateMcpServerId(rawId) {
  const id = rawId.trim();
  if (!isMcpServerId(id)) {
    throw new SandMcpConfigError("MCP server ID must be a positive decimal string.");
  }
  return id;
}
function parseInt32McpServerId(rawId) {
  const parsed2 = Number(validateMcpServerId(rawId));
  if (!Number.isSafeInteger(parsed2) || parsed2 > 2147483647) {
    throw new SandMcpConfigError("MCP server ID is outside the supported range.");
  }
  return parsed2;
}
var MCP_SERVER_ID_PATTERN;
var init_mcp_server_id = __esm({
  "src/shared/node/mcp/mcp-server-id.ts"() {
    "use strict";
    init_mcp_config_error();
    MCP_SERVER_ID_PATTERN = /^[1-9]\d*$/;
  }
});

// src/shared/node/mcp/mcp-account-slot-lifecycle.ts
var SandMcpAccountSlotLifecycle;
var init_mcp_account_slot_lifecycle = __esm({
  "src/shared/node/mcp/mcp-account-slot-lifecycle.ts"() {
    "use strict";
    init_mcp6();
    init_mcp_config_error();
    init_mcp_display_runtime();
    init_mcp_server_id();
    SandMcpAccountSlotLifecycle = class {
      constructor(deps) {
        this.deps = deps;
      }
      deps;
      async resolveHttpDisplayServer(rawServerId) {
        const serverId = validateMcpServerId(rawServerId);
        const server = await this.deps.resolveDisplayServer(serverId);
        if (server == null) {
          throw new SandMcpConfigError("MCP server not found.");
        }
        if (!("url" in server.config)) {
          throw new SandMcpConfigError(
            "This connector runs on Grok Bot's computer and has no OAuth accounts."
          );
        }
        return { serverId, serverUrl: server.config.url };
      }
      async logoutAccount(rawServerId, rawAccountKey) {
        const accountKey2 = normalizeAccountKey(rawAccountKey);
        const { serverId, serverUrl } = await this.resolveHttpDisplayServer(rawServerId);
        await this.deps.backendMcpExec.logoutAccount({
          serverUrl,
          accountKey: accountKey2
        });
        this.deps.clearPendingAuthWatch(serverId, accountKey2);
        return await this.deps.reloadServers();
      }
      // The per-account identifier derives from the label, so a rename propagates
      // at the NEXT listing — never rewrite identifiers client-side.
      async renameAccount(rawServerId, rawAccountKey, rawNewAccountKey) {
        const accountKey2 = normalizeAccountKey(rawAccountKey);
        const newAccountKey = normalizeAccountKey(rawNewAccountKey);
        const { serverId } = await this.resolveHttpDisplayServer(rawServerId);
        await this.deps.backendMcpExec.renameAccount({
          serverId: parseInt32McpServerId(serverId),
          accountKey: accountKey2,
          newAccountKey
        });
        const clearedWatch = this.deps.clearPendingAuthWatch(serverId, accountKey2);
        if (clearedWatch != null) this.deps.notifyWatchCancelled(clearedWatch);
        const patched = this.commitLocalAccountSlotMutation(
          serverId,
          (slots) => slots.map(
            (slot) => slot.accountKey === accountKey2 ? { accountKey: newAccountKey, hasToken: slot.hasToken } : slot
          ),
          (summaries, rowIdentifier) => summaries.map(
            (summary) => summary.id === serverId && summary.accountKey === accountKey2 ? {
              ...summary,
              accountKey: newAccountKey,
              serverIdentifier: provisionalMcpAccountServerIdentifier(
                rowIdentifier,
                newAccountKey
              )
            } : summary
          )
        );
        if (patched == null) return await this.deps.reloadServers();
        return patched;
      }
      async removeAccount(rawServerId, rawAccountKey) {
        const accountKey2 = normalizeAccountKey(rawAccountKey);
        const { serverId } = await this.resolveHttpDisplayServer(rawServerId);
        await this.deps.backendMcpExec.deleteAccount({
          serverId: parseInt32McpServerId(serverId),
          accountKey: accountKey2
        });
        const clearedWatch = this.deps.clearPendingAuthWatch(serverId, accountKey2);
        if (clearedWatch != null) this.deps.notifyWatchCancelled(clearedWatch);
        const patched = this.commitLocalAccountSlotMutation(
          serverId,
          (slots) => slots.filter((slot) => slot.accountKey !== accountKey2),
          (summaries) => summaries.filter(
            (summary) => !(summary.id === serverId && summary.accountKey === accountKey2)
          )
        );
        if (patched == null) return await this.deps.reloadServers();
        return patched;
      }
      // Patches the display-config cache and the last listed snapshot together so the
      // definition source, tools cache, and returned state agree; null → caller reloads.
      commitLocalAccountSlotMutation(serverId, patchSlots, patchSummaries) {
        const display = this.deps.lastAccountDisplayConfig();
        const state = this.deps.lastListedState();
        if (display == null || state == null) return null;
        const row = display.servers.find((server) => server.id === serverId);
        if (row == null) return null;
        const rowIdentifier = row.serverIdentifier ?? `mcp-row-${row.id}`;
        const accounts = patchSlots(row.accounts ?? []);
        if (accounts.length === 0) return null;
        const patchedDisplay = {
          ...display,
          servers: display.servers.map(
            (server) => server.id === serverId ? { ...server, accounts } : server
          )
        };
        this.deps.setLastAccountDisplayConfig(patchedDisplay);
        this.deps.definitionSource.adoptAccountConfig(runtimeConfigFromDisplay(patchedDisplay));
        this.deps.invalidateToolsCache();
        this.deps.resetPushState();
        const patchedState = {
          ...state,
          servers: patchSummaries(state.servers, rowIdentifier)
        };
        this.deps.setLastListedState(patchedState);
        return patchedState;
      }
    };
  }
});

// src/shared/node/mcp/mcp-auth-watch.ts
function authWatchKey(serverId, accountKey2) {
  return `${serverId}::${accountKey2}`;
}
var AUTH_WATCH_POLL_INTERVAL_MS, AUTH_WATCH_TIMEOUT_MS, AUTH_WATCH_POLL_TIMEOUT_MS;
var init_mcp_auth_watch = __esm({
  "src/shared/node/mcp/mcp-auth-watch.ts"() {
    "use strict";
    AUTH_WATCH_POLL_INTERVAL_MS = 5e3;
    AUTH_WATCH_TIMEOUT_MS = 15 * 60 * 1e3;
    AUTH_WATCH_POLL_TIMEOUT_MS = 3e4;
  }
});

// src/shared/node/mcp/mcp-catalog-cache.ts
function isLoopbackHostname2(hostname5) {
  return hostname5 === "localhost" || hostname5 === "127.0.0.1";
}
function validateAuthorizationUrl(authUrl, serverUrl) {
  let parsed2;
  try {
    parsed2 = new URL(authUrl.trim());
  } catch {
    return void 0;
  }
  if (parsed2.protocol === "https:") {
    return parsed2.toString();
  }
  if (parsed2.protocol === "http:" && isLoopbackHostname2(parsed2.hostname)) {
    try {
      const server = serverUrl != null ? new URL(serverUrl) : void 0;
      if (server != null && isLoopbackHostname2(server.hostname)) {
        return parsed2.toString();
      }
    } catch {
    }
  }
  return void 0;
}
var CATALOG_CACHE_TTL_MS;
var init_mcp_catalog_cache = __esm({
  "src/shared/node/mcp/mcp-catalog-cache.ts"() {
    "use strict";
    CATALOG_CACHE_TTL_MS = 30 * 1e3;
  }
});

// src/shared/node/mcp/mcp-auth-watch-lifecycle.ts
var CONNECTOR_AUTH_START_REFUSAL_REASONS, startRefusalReason, CONNECTOR_AUTH_START_FAILURE_REASONS, startFailureReason, SandMcpAuthWatchLifecycle;
var init_mcp_auth_watch_lifecycle = __esm({
  "src/shared/node/mcp/mcp-auth-watch-lifecycle.ts"() {
    "use strict";
    init_dist4();
    init_scheduling();
    init_connect_errors();
    init_bounded();
    init_registry();
    init_mcp6();
    init_mcp_auth_watch();
    init_mcp_catalog_cache();
    init_mcp_diagnostics();
    init_mcp_display_runtime();
    init_mcp_server_id();
    CONNECTOR_AUTH_START_REFUSAL_REASONS = [
      "not_configured",
      "admin_blocked",
      "stdio_unsupported",
      "invalid_auth_url",
      "no_auth_link",
      "unreachable"
    ];
    startRefusalReason = brandedEnumOf(CONNECTOR_AUTH_START_REFUSAL_REASONS, "no_auth_link");
    CONNECTOR_AUTH_START_FAILURE_REASONS = ["probe_failed", "rpc_timeout"];
    startFailureReason = brandedEnumOf(CONNECTOR_AUTH_START_FAILURE_REASONS, "probe_failed");
    SandMcpAuthWatchLifecycle = class {
      constructor(deps) {
        this.deps = deps;
        this.authWatchPollDeadline = createDeadlinePolicy2({
          name: "mcp-auth-watch-poll",
          timeoutMs: deps.authWatchPollTimeoutMs
        });
        this.authWatchPolling = createPollingPolicy2({
          name: "mcp-auth-watch",
          intervalMs: deps.authWatchPollIntervalMs
        });
      }
      deps;
      pendingAuthWatches = /* @__PURE__ */ new Map();
      authCompletionObserver = null;
      authWatchPollDeadline;
      authWatchPolling;
      setAuthCompletionObserver(observer) {
        this.authCompletionObserver = observer;
      }
      reportFlowStartRefused(refusal) {
        this.deps.onConnectorAuth?.({
          phase: "flow_started",
          outcome: "failed",
          serverName: refusal.serverName,
          serverId: refusal.serverId,
          error: SandError.connectorAuthStartRefused({ reason: startRefusalReason(refusal.reason) })
        });
      }
      // One cancelled funnel terminal per torn-down watch; cross-surface
      // supersede and dispose-time clears stay silent (README carries the map).
      clearPendingAuthWatchCancelled(serverId, accountKey2) {
        const watch = this.clearPendingAuthWatch(serverId, accountKey2);
        if (watch != null) {
          this.deps.onConnectorAuth?.({
            phase: "token_stored",
            outcome: "cancelled",
            serverName: watch.serverName,
            serverId: watch.serverId
          });
        }
        return watch;
      }
      async authenticateServer(rawServerId, rawAccountKey, requestingAgentId = null, forceReauth = false, trigger = null) {
        const serverId = validateMcpServerId(rawServerId);
        const accountKey2 = normalizeAccountKey(rawAccountKey);
        const server = await this.deps.resolveDisplayServer(serverId);
        if (trigger === "connector_card") {
          this.deps.onConnectorAuth?.({
            phase: "card_clicked",
            outcome: "ok",
            serverName: server?.name,
            serverId
          });
        }
        if (server == null) {
          this.reportFlowStartRefused({ reason: "not_configured", serverId });
          return { status: "not-configured", serverName: serverId };
        }
        if (server.disabledByTeamAdminPolicy) {
          let confirmedBlocked = false;
          try {
            const fresh = await this.deps.resolveDisplayServer(serverId, {
              requireFreshRead: true
            });
            confirmedBlocked = fresh == null || fresh.disabledByTeamAdminPolicy === true;
          } catch {
            confirmedBlocked = false;
          }
          if (confirmedBlocked) {
            const clearedWatches = this.clearPendingAuthWatchesForServer(serverId);
            try {
              await this.deps.reload();
            } catch {
            }
            for (const watch of clearedWatches) {
              this.notifyWatchCancelled(watch);
            }
            this.reportFlowStartRefused({ reason: "admin_blocked", serverId, serverName: server.name });
            return {
              status: "not-supported",
              serverName: server.name,
              message: "This connector is disabled by your team admin's MCP policy, so it can't be authenticated."
            };
          }
        }
        const { name, config: config3 } = server;
        if ("command" in config3) {
          this.reportFlowStartRefused({ reason: "stdio_unsupported", serverId, serverName: name });
          return {
            status: "not-supported",
            serverName: name,
            message: "This connector runs on Grok Bot's computer and does not use browser sign-in. Configure credentials via its env settings instead."
          };
        }
        let status;
        try {
          status = await this.deps.backendMcpExec.checkAuthStatus({
            serverId: parseInt32McpServerId(serverId),
            accountKey: accountKey2,
            oauthRedirectUri: MCP_OAUTH_LOOPBACK_CALLBACK_URL,
            forceReauth
          });
        } catch (error6) {
          this.deps.onConnectorAuth?.({
            phase: "flow_started",
            outcome: "failed",
            serverName: name,
            serverId,
            error: SandError.connectorAuthStartFailed({
              reason: startFailureReason(
                isDeadlineExceededConnectError(error6) ? "rpc_timeout" : "probe_failed"
              )
            })
          });
          throw error6;
        }
        if (!forceReauth && (status.hasValidToken || status.isAvailable && !status.requiresAuth)) {
          await this.deps.reload();
          return { status: "already-authenticated", serverName: name };
        }
        const failWithoutLink = async (status2, message) => {
          if (forceReauth) {
            this.clearPendingAuthWatchCancelled(serverId, accountKey2);
            await this.deps.reload();
          }
          return { status: status2, serverName: name, message };
        };
        if (status.requiresAuth && status.authUrl != null && status.authUrl.length > 0) {
          const authorizationUrl = validateAuthorizationUrl(status.authUrl, config3.url);
          if (authorizationUrl == null) {
            this.reportFlowStartRefused({ reason: "invalid_auth_url", serverId, serverName: name });
            return await failWithoutLink(
              "not-supported",
              "Only HTTPS authentication URLs are supported unless the MCP server is running on localhost."
            );
          }
          const slotIdentifier = server.accounts?.find((slot) => slot.accountKey === accountKey2)?.serverIdentifier ?? (server.serverIdentifier == null ? void 0 : provisionalMcpAccountServerIdentifier(server.serverIdentifier, accountKey2));
          this.beginPendingAuthWatch({
            serverId,
            accountKey: accountKey2,
            serverName: name,
            ...slotIdentifier == null ? {} : { serverIdentifier: slotIdentifier },
            serverUrl: config3.url,
            requestingAgentId,
            forceReauth
          });
          this.deps.onConnectorAuth?.({
            phase: "flow_started",
            outcome: "ok",
            serverName: name,
            serverId,
            reauth: forceReauth
          });
          return { status: "started", authorizationUrl, serverName: name };
        }
        const reportedError = stripMarkupAndBoundConnectorError(status.error ?? "");
        const probeReachedTheServer = status.isAvailable;
        const probeLearnedServerWantsOAuth = status.requiresAuth;
        if (!probeReachedTheServer && !probeLearnedServerWantsOAuth) {
          this.reportFlowStartRefused({ reason: "unreachable", serverId, serverName: name });
          return await failWithoutLink(
            "unreachable",
            reportedError.length > 0 ? reportedError : "The connector reported no details."
          );
        }
        this.reportFlowStartRefused({ reason: "no_auth_link", serverId, serverName: name });
        return await failWithoutLink(
          "not-supported",
          reportedError.length > 0 ? reportedError : "This connector did not provide a sign-in link."
        );
      }
      beginPendingAuthWatch(args) {
        const watchKey = authWatchKey(args.serverId, args.accountKey);
        const existing = this.pendingAuthWatches.get(watchKey);
        const requestingAgentId = args.requestingAgentId ?? existing?.requestingAgentId ?? null;
        this.clearPendingAuthWatchCancelled(args.serverId, args.accountKey);
        this.pendingAuthWatches.set(watchKey, {
          serverId: args.serverId,
          accountKey: args.accountKey,
          serverName: args.serverName,
          ...args.serverIdentifier == null ? {} : { serverIdentifier: args.serverIdentifier },
          serverUrl: args.serverUrl,
          requestingAgentId,
          poll: { dispose: () => {
          } },
          suppressFirstPoll: args.forceReauth,
          expiresAtMs: Date.now() + this.deps.authWatchTimeoutMs,
          isPolling: false
        });
        const registered = this.pendingAuthWatches.get(watchKey);
        if (registered != null) {
          registered.poll = this.authWatchPolling.start(async () => {
            try {
              await this.pollPendingAuthWatch(watchKey);
            } catch (error6) {
              reportMcpHostEdgeFailure("auth-watch-poll", error6);
            }
          });
        }
      }
      clearPendingAuthWatch(serverId, accountKey2) {
        const watchKey = authWatchKey(serverId, accountKey2);
        const watch = this.pendingAuthWatches.get(watchKey);
        if (watch == null) return null;
        watch.poll.dispose();
        this.pendingAuthWatches.delete(watchKey);
        return watch;
      }
      notifyWatchCancelled(watch) {
        this.notifyAuthCompleted({
          serverId: watch.serverId,
          accountKey: watch.accountKey,
          serverName: watch.serverName,
          ...watch.serverIdentifier == null ? {} : { serverIdentifier: watch.serverIdentifier },
          requestingAgentId: watch.requestingAgentId,
          outcome: "cancelled"
        });
      }
      // A redundant own-watch firing after an external completion would notify the
      // same completion twice (a double agent revive). Drop it quietly and hand back
      // the agent it was holding so the external completion revives exactly it.
      noteAuthCompletedElsewhere(rawServerId, rawAccountKey) {
        let serverId;
        let accountKey2;
        try {
          serverId = validateMcpServerId(rawServerId);
          accountKey2 = normalizeAccountKey(rawAccountKey);
        } catch {
          return null;
        }
        const watch = this.pendingAuthWatches.get(authWatchKey(serverId, accountKey2));
        if (watch == null) return null;
        this.clearPendingAuthWatch(serverId, accountKey2);
        return watch.requestingAgentId;
      }
      clearPendingAuthWatchesForServer(serverId) {
        const cleared = [];
        for (const watch of [...this.pendingAuthWatches.values()]) {
          if (watch.serverId !== serverId) continue;
          this.clearPendingAuthWatchCancelled(watch.serverId, watch.accountKey);
          cleared.push(watch);
        }
        return cleared;
      }
      clearAllPendingAuthWatches() {
        for (const watch of [...this.pendingAuthWatches.values()]) {
          this.clearPendingAuthWatch(watch.serverId, watch.accountKey);
        }
      }
      clearAllPendingAuthWatchesCancelled() {
        for (const watch of [...this.pendingAuthWatches.values()]) {
          this.clearPendingAuthWatchCancelled(watch.serverId, watch.accountKey);
        }
      }
      async pollPendingAuthWatch(watchKey) {
        const watch = this.pendingAuthWatches.get(watchKey);
        if (watch == null || watch.isPolling) return;
        if (watch.suppressFirstPoll) {
          watch.suppressFirstPoll = false;
          return;
        }
        if (Date.now() >= watch.expiresAtMs) {
          this.clearPendingAuthWatch(watch.serverId, watch.accountKey);
          this.deps.onConnectorAuth?.({
            phase: "token_stored",
            outcome: "timeout",
            serverName: watch.serverName,
            serverId: watch.serverId,
            error: SandError.connectorAuthAbandoned()
          });
          return;
        }
        watch.isPolling = true;
        try {
          const landed = await this.authWatchPollDeadline.run(async () => {
            const serverUrl = watch.serverUrl.trim();
            if (serverUrl.length === 0) return false;
            const results = await this.deps.backendMcpExec.validateTokens([
              { serverUrl, accountKey: watch.accountKey }
            ]);
            return results.some(
              (result) => result.serverUrl === serverUrl && result.accountKey === watch.accountKey && result.hasValidToken
            );
          });
          if (!landed) return;
          if (this.pendingAuthWatches.get(watchKey) !== watch) return;
          let current;
          let resolveFailed = false;
          try {
            current = await this.authWatchPollDeadline.run(
              () => this.deps.resolveDisplayServer(watch.serverId, { requireFreshRead: true })
            );
          } catch {
            resolveFailed = true;
          }
          if (this.pendingAuthWatches.get(watchKey) !== watch) return;
          if (!resolveFailed && (current == null || current.disabledByTeamAdminPolicy === true)) {
            this.clearPendingAuthWatchCancelled(watch.serverId, watch.accountKey);
            try {
              await this.deps.reload();
            } catch {
            }
            this.notifyAuthCompleted({
              serverId: watch.serverId,
              accountKey: watch.accountKey,
              serverName: watch.serverName,
              ...watch.serverIdentifier == null ? {} : { serverIdentifier: watch.serverIdentifier },
              requestingAgentId: watch.requestingAgentId,
              outcome: "cancelled"
            });
            return;
          }
          this.clearPendingAuthWatch(watch.serverId, watch.accountKey);
          this.notifyAuthCompleted({
            serverId: watch.serverId,
            accountKey: watch.accountKey,
            serverName: watch.serverName,
            ...watch.serverIdentifier == null ? {} : { serverIdentifier: watch.serverIdentifier },
            requestingAgentId: watch.requestingAgentId
          });
          try {
            await this.deps.reload();
          } catch {
          }
        } catch {
        } finally {
          watch.isPolling = false;
        }
      }
      notifyAuthCompleted(completion) {
        if (completion.outcome !== "cancelled") {
          this.deps.onConnectorAuth?.({
            phase: "token_stored",
            outcome: "ok",
            serverName: completion.serverName,
            serverId: completion.serverId
          });
        }
        if (this.authCompletionObserver == null) return;
        try {
          this.authCompletionObserver(completion);
        } catch {
        }
      }
    };
  }
});

// src/shared/node/mcp/mcp-plugin-variables.ts
function humanizeVariableName(name) {
  return name.split("_").filter((word) => word.length > 0).map((word) => {
    const lower = word.toLowerCase();
    if (ACRONYMS.has(lower)) return word.toUpperCase();
    return word.charAt(0).toUpperCase() + lower.slice(1);
  }).join(" ");
}
function asRecord(value) {
  return value != null && typeof value === "object" && !Array.isArray(value) ? value : void 0;
}
function pluginVariablesSchemaToFields(schema2) {
  const root = asRecord(schema2);
  const properties = asRecord(root?.properties);
  if (properties == null) return [];
  const required3 = Array.isArray(root?.required) ? new Set(root.required.filter((key) => typeof key === "string")) : /* @__PURE__ */ new Set();
  const fields = [];
  for (const [key, value] of Object.entries(properties)) {
    const property = asRecord(value) ?? {};
    const title = typeof property.title === "string" ? property.title : void 0;
    const description = typeof property.description === "string" ? property.description : void 0;
    const defaultValue = typeof property.default === "string" ? property.default : void 0;
    const isSecret = property.format === "password" || property.writeOnly === true || SECRET_NAME_PATTERN.test(key);
    fields.push({
      key,
      label: title ?? humanizeVariableName(key),
      placeholder: key,
      isRequired: required3.has(key),
      isSecret,
      ...defaultValue != null ? { defaultValue } : {},
      ...description != null ? { hint: description } : {}
    });
  }
  return fields;
}
function findMissingRequiredCatalogFields(fields, values) {
  return fields.filter((field) => {
    if (field.isRequired !== true) return false;
    const provided = values[field.key]?.trim();
    const effective = provided != null && provided.length > 0 ? provided : field.defaultValue?.trim() ?? "";
    return effective.length === 0;
  });
}
var SECRET_NAME_PATTERN, ACRONYMS;
var init_mcp_plugin_variables = __esm({
  "src/shared/node/mcp/mcp-plugin-variables.ts"() {
    "use strict";
    SECRET_NAME_PATTERN = /TOKEN|SECRET|KEY|PASSWORD|CREDENTIAL/;
    ACRONYMS = /* @__PURE__ */ new Set([
      "url",
      "uri",
      "api",
      "id",
      "ssl",
      "tls",
      "http",
      "https",
      "db",
      "aws",
      "gcp"
    ]);
  }
});

// src/shared/node/marketplace/cursor-marketplace-client.ts
async function bestEffortToken(getAccessToken) {
  try {
    const token = await getAccessToken();
    return token != null && token.length > 0 ? token : void 0;
  } catch {
    return void 0;
  }
}
function createMarketplaceInterceptor(getAccessToken, getMachineId) {
  return (next) => async (req) => {
    try {
      if (getMachineId != null) {
        const machineId = await getMachineId();
        req.header.set("x-cursor-checksum", createCursorChecksum(machineId));
      }
    } catch {
    }
    for (const [name, value] of Object.entries(getSandBackendClientHeaders())) {
      req.header.set(name, value);
    }
    req.header.set("x-ghost-mode", "true");
    req.header.set("x-request-id", crypto.randomUUID());
    const token = await bestEffortToken(getAccessToken);
    if (token != null) {
      req.header.set("authorization", `Bearer ${token}`);
    }
    return await next(req);
  };
}
function createDashboardClient2(getAccessToken, getMachineId) {
  const transport = createConnectTransport({
    baseUrl: getSandInferenceBackendUrl(),
    httpVersion: "1.1",
    interceptors: [createMarketplaceInterceptor(getAccessToken, getMachineId)]
  });
  return createClient(DashboardService, transport);
}
var CURSOR_MARKETPLACE_REQUEST_TIMEOUT_MS;
var init_cursor_marketplace_client = __esm({
  "src/shared/node/marketplace/cursor-marketplace-client.ts"() {
    "use strict";
    init_dashboard_connect();
    init_esm15();
    init_esm16();
    init_cursor_inference();
    init_sand_client_metadata();
    CURSOR_MARKETPLACE_REQUEST_TIMEOUT_MS = 12e3;
  }
});

// src/shared/node/marketplace/cursor-marketplace-logo-registry.ts
function rememberPluginLogoUrl(url3) {
  knownLogoUrls.add(url3);
}
function isKnownPluginLogoUrl(url3) {
  return knownLogoUrls.has(url3);
}
var knownLogoUrls;
var init_cursor_marketplace_logo_registry = __esm({
  "src/shared/node/marketplace/cursor-marketplace-logo-registry.ts"() {
    "use strict";
    knownLogoUrls = /* @__PURE__ */ new Set();
  }
});

// src/shared/node/mcp/mcp-marketplace-logo.ts
async function withLogoFetchSlot(run) {
  if (activeLogoFetches >= LOGO_FETCH_CONCURRENCY) {
    await new Promise((resolve14) => pendingLogoFetches.push(resolve14));
  }
  activeLogoFetches += 1;
  try {
    return await run();
  } finally {
    activeLogoFetches -= 1;
    pendingLogoFetches.shift()?.();
  }
}
async function resolvePluginLogo(url3) {
  if (logoCache.has(url3)) {
    return logoCache.get(url3) ?? null;
  }
  if (!isKnownPluginLogoUrl(url3)) {
    return null;
  }
  let parsed2;
  try {
    parsed2 = new URL(url3);
  } catch {
    logoCache.set(url3, null);
    return null;
  }
  if (parsed2.protocol !== "https:") {
    logoCache.set(url3, null);
    return null;
  }
  try {
    const dataUrl = await withLogoFetchSlot(async () => {
      const response = await MARKETPLACE_FETCH_DEADLINE.run(
        (signal) => fetch(parsed2.toString(), { signal })
      );
      return responseToImageDataUrl(response, LOGO_MAX_BYTES);
    });
    logoCache.set(url3, dataUrl);
    return dataUrl;
  } catch {
    logoCache.set(url3, null);
    return null;
  }
}
var LOGO_MAX_BYTES, LOGO_FETCH_CONCURRENCY, logoCache, activeLogoFetches, pendingLogoFetches, MARKETPLACE_FETCH_DEADLINE;
var init_mcp_marketplace_logo = __esm({
  "src/shared/node/mcp/mcp-marketplace-logo.ts"() {
    "use strict";
    init_scheduling();
    init_http_image();
    init_cursor_marketplace_client();
    init_cursor_marketplace_logo_registry();
    LOGO_MAX_BYTES = 512 * 1024;
    LOGO_FETCH_CONCURRENCY = 6;
    logoCache = /* @__PURE__ */ new Map();
    activeLogoFetches = 0;
    pendingLogoFetches = [];
    MARKETPLACE_FETCH_DEADLINE = createDeadlinePolicy2({
      name: "mcp-marketplace-logo-fetch",
      timeoutMs: CURSOR_MARKETPLACE_REQUEST_TIMEOUT_MS
    });
  }
});

// src/shared/node/mcp/mcp-marketplace.ts
var mcp_marketplace_exports = {};
__export(mcp_marketplace_exports, {
  bestEffortToken: () => bestEffortToken,
  fetchMarketplaceMcpPlugins: () => fetchMarketplaceMcpPlugins,
  fetchPluginServers: () => fetchPluginServers,
  marketplacePluginToView: () => marketplacePluginToView,
  normalizePluginConfig: () => normalizePluginConfig,
  resolvePluginLogo: () => resolvePluginLogo,
  toRawGithubUrl: () => toRawGithubUrl
});
function marketplacePluginToView(plugin) {
  return {
    id: plugin.pluginId,
    name: plugin.name,
    displayName: plugin.displayName,
    description: plugin.description,
    category: plugin.category,
    homepage: plugin.homepage,
    iconUrl: plugin.logoUrl,
    connectors: plugin.connectors,
    skills: plugin.skills,
    ...plugin.variableFields.length > 0 ? { fields: plugin.variableFields } : {},
    ...plugin.marketplace != null ? { marketplace: plugin.marketplace } : {},
    ...plugin.publisher != null ? { publisher: plugin.publisher } : {}
  };
}
function toCategoryLabel(keys) {
  const key = keys.find((value) => value.length > 0);
  if (key == null) return "MCP";
  return key.toLowerCase().split("_").map((word) => word.length > 0 ? word[0].toUpperCase() + word.slice(1) : word).join(" ");
}
function isPrivateMarketplace(marketplace) {
  return marketplace.teamId != null || marketplace.userId != null;
}
function privateMarketplaceSummary(marketplace) {
  const displayName = marketplace.displayName != null && marketplace.displayName.length > 0 ? marketplace.displayName : marketplace.name;
  return {
    name: marketplace.name,
    displayName,
    ownership: marketplace.teamId != null ? "team" : "user"
  };
}
function publisherSummary(publisher) {
  return {
    name: publisher.name,
    displayName: publisher.displayName.length > 0 ? publisher.displayName : publisher.name,
    isUserOwned: publisher.isUserOwned
  };
}
function toSandMarketplacePlugin(plugin) {
  const skills = plugin.skills.flatMap((skill) => {
    const sourceUrl = skill.sourceUrl;
    return [
      {
        name: skill.name,
        description: skill.description ?? "",
        ...sourceUrl != null && sourceUrl.length > 0 ? { sourceUrl } : {}
      }
    ];
  });
  if (plugin.mcpServers.length === 0 && skills.length === 0) return null;
  const primaryName = plugin.mcpServers[0]?.name ?? plugin.name;
  const publisher = plugin.publisher;
  const logoUrl = publisher?.logoUrl || plugin.logoUrl || void 0;
  if (logoUrl != null) rememberPluginLogoUrl(logoUrl);
  const marketplace = plugin.marketplace;
  return {
    pluginId: plugin.id.toString(),
    name: primaryName,
    displayName: plugin.displayName.length > 0 ? plugin.displayName : plugin.name,
    description: plugin.description ?? "",
    category: toCategoryLabel(plugin.curatedCategoryKeys),
    logoUrl,
    homepage: plugin.repositoryUrl || publisher?.websiteUrl || void 0,
    sourceUrls: plugin.mcpServers.map((server) => server.sourceUrl ?? "").filter((url3) => url3.length > 0),
    connectors: plugin.mcpServers.map((server) => ({
      name: server.name,
      description: server.description ?? ""
    })),
    skills,
    variableFields: pluginVariablesSchemaToFields(plugin.variables?.toJson()),
    ...marketplace != null && isPrivateMarketplace(marketplace) ? { marketplace: privateMarketplaceSummary(marketplace) } : {},
    ...publisher != null ? { publisher: publisherSummary(publisher) } : {}
  };
}
async function fetchPrivateMarketplacePlugins(client) {
  let marketplaces;
  try {
    const response = await client.listMarketplaces(
      {},
      { timeoutMs: CURSOR_MARKETPLACE_REQUEST_TIMEOUT_MS }
    );
    marketplaces = response.marketplaces.filter(isPrivateMarketplace);
  } catch {
    return [];
  }
  const lists = await Promise.all(
    marketplaces.map(async (marketplace) => {
      try {
        const response = await client.listMarketplacePlugins(
          { marketplaceId: marketplace.id, excludeCloudAgentPlugins: true },
          { timeoutMs: CURSOR_MARKETPLACE_REQUEST_TIMEOUT_MS }
        );
        return response.plugins;
      } catch {
        return [];
      }
    })
  );
  return lists.flat();
}
async function fetchMarketplaceMcpPlugins(getAccessToken, getMachineId) {
  const client = createDashboardClient2(getAccessToken, getMachineId);
  const response = await client.listMarketplacePlugins(
    { excludeCloudAgentPlugins: true },
    { timeoutMs: CURSOR_MARKETPLACE_REQUEST_TIMEOUT_MS }
  );
  const byPluginId = /* @__PURE__ */ new Map();
  const add2 = (plugin) => {
    const converted = toSandMarketplacePlugin(plugin);
    if (converted != null) byPluginId.set(converted.pluginId, converted);
  };
  for (const plugin of response.plugins) add2(plugin);
  const includesPrivateMarketplaces = await bestEffortToken(getAccessToken) != null;
  if (includesPrivateMarketplaces) {
    for (const plugin of await fetchPrivateMarketplacePlugins(client)) {
      add2(plugin);
    }
  }
  const plugins = [...byPluginId.values()];
  plugins.sort((a, b2) => a.displayName.localeCompare(b2.displayName));
  return { plugins, includesPrivateMarketplaces };
}
function toRawGithubUrl(blobUrl) {
  let parsed2;
  try {
    parsed2 = new URL(blobUrl);
  } catch {
    return null;
  }
  if (parsed2.hostname !== "github.com") return null;
  const parts = parsed2.pathname.split("/").filter((part) => part.length > 0);
  if (parts.length < 5 || parts[2] !== "blob") return null;
  const [owner, repo, , ref, ...rest] = parts;
  return `https://raw.githubusercontent.com/${owner}/${repo}/${ref}/${rest.join("/")}`;
}
function isJsonObject(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function normalizeServer(value) {
  const { transport, ...rest } = { ...value };
  if (typeof transport === "string" && rest.type == null) {
    if (transport === "sse") {
      rest.type = "sse";
    } else if (transport === "http" || transport === "streamableHttp") {
      rest.type = "http";
    }
  }
  return rest;
}
function normalizePluginConfig(raw) {
  if (!isJsonObject(raw)) return {};
  const candidate = raw.mcpServers != null && isJsonObject(raw.mcpServers) ? raw.mcpServers : raw;
  const servers = {};
  for (const [name, value] of Object.entries(candidate)) {
    if (!isJsonObject(value)) continue;
    const parsed2 = mcpServerSchema.safeParse(normalizeServer(value));
    if (parsed2.success) {
      servers[name] = parsed2.data;
    }
  }
  return servers;
}
function parseConfigText(text) {
  try {
    return normalizePluginConfig(JSON.parse(text));
  } catch {
    return {};
  }
}
async function fetchOfficialPluginConfig(pluginId, getAccessToken, getMachineId) {
  if (await bestEffortToken(getAccessToken) == null) {
    return {};
  }
  try {
    const client = createDashboardClient2(getAccessToken, getMachineId);
    const response = await client.getPluginMcpConfig(
      { pluginId: BigInt(pluginId) },
      { timeoutMs: CURSOR_MARKETPLACE_REQUEST_TIMEOUT_MS }
    );
    return parseConfigText(response.configJson ?? "");
  } catch {
    return {};
  }
}
async function fetchPublicPluginConfig(sourceUrls) {
  for (const sourceUrl of sourceUrls) {
    const rawUrl = toRawGithubUrl(sourceUrl);
    if (rawUrl == null) continue;
    try {
      const response = await MARKETPLACE_FETCH_DEADLINE2.run((signal) => fetch(rawUrl, { signal }));
      if (!response.ok) continue;
      const servers = parseConfigText(await response.text());
      if (Object.keys(servers).length > 0) {
        return servers;
      }
    } catch {
      continue;
    }
  }
  return {};
}
async function fetchPluginServers(plugin, getAccessToken, getMachineId) {
  const official = await fetchOfficialPluginConfig(plugin.pluginId, getAccessToken, getMachineId);
  if (Object.keys(official).length > 0) {
    return official;
  }
  return await fetchPublicPluginConfig(plugin.sourceUrls);
}
var MARKETPLACE_FETCH_DEADLINE2;
var init_mcp_marketplace = __esm({
  "src/shared/node/mcp/mcp-marketplace.ts"() {
    "use strict";
    init_dist13();
    init_cursor_marketplace_client();
    init_cursor_marketplace_logo_registry();
    init_mcp_plugin_variables();
    init_cursor_marketplace_client();
    init_scheduling();
    init_mcp_marketplace_logo();
    MARKETPLACE_FETCH_DEADLINE2 = createDeadlinePolicy2({
      name: "mcp-marketplace-fetch",
      timeoutMs: CURSOR_MARKETPLACE_REQUEST_TIMEOUT_MS
    });
  }
});

// src/shared/node/mcp/mcp-catalog-flow.ts
var SandMcpCatalogFlow;
var init_mcp_catalog_flow = __esm({
  "src/shared/node/mcp/mcp-catalog-flow.ts"() {
    "use strict";
    init_mcp6();
    init_mcp_catalog_cache();
    init_mcp_config_error();
    init_mcp_plugin_variables();
    SandMcpCatalogFlow = class {
      constructor(core2) {
        this.core = core2;
      }
      core;
      catalogCache = /* @__PURE__ */ new Map();
      catalogViewsCache = null;
      /** Lists catalog entries without resolving per-plugin setup fields; a view's fields come from the listing's own variables schema. */
      async getCatalog(getAccessToken, options) {
        const { bestEffortToken: bestEffortToken2, fetchMarketplaceMcpPlugins: fetchMarketplaceMcpPlugins2, marketplacePluginToView: marketplacePluginToView2 } = await Promise.resolve().then(() => (init_mcp_marketplace(), mcp_marketplace_exports));
        const isAuthenticated = await bestEffortToken2(getAccessToken) != null;
        const cached3 = this.catalogViewsCache;
        const isCacheUsable = cached3 != null && cached3.includesPrivateMarketplaces === isAuthenticated;
        if (options?.forceRefresh !== true && isCacheUsable && Date.now() - cached3.atMs < CATALOG_CACHE_TTL_MS) {
          return cached3.views;
        }
        let listing;
        try {
          listing = await fetchMarketplaceMcpPlugins2(getAccessToken, this.core.getMachineId);
        } catch (error6) {
          if (!isCacheUsable) throw error6;
          return cached3.views;
        }
        this.catalogCache.clear();
        const views = [];
        for (const plugin of listing.plugins) {
          this.catalogCache.set(plugin.pluginId, plugin);
          views.push(marketplacePluginToView2(plugin));
        }
        const sorted = views.sort((a, b2) => a.displayName.localeCompare(b2.displayName));
        this.catalogViewsCache = {
          views: sorted,
          atMs: Date.now(),
          includesPrivateMarketplaces: listing.includesPrivateMarketplaces
        };
        return sorted;
      }
      async resolvePluginLogo(url3) {
        const { resolvePluginLogo: resolvePluginLogo2 } = await Promise.resolve().then(() => (init_mcp_marketplace(), mcp_marketplace_exports));
        return await resolvePluginLogo2(url3);
      }
      // Installs a plugin the user picked in the marketplace: added server-side by
      // id, so the backend resolves its config and variable substitutions.
      async installEntry(request3, getAccessToken) {
        const plugin = await this.requireCachedPlugin(request3.entryId, getAccessToken);
        const writer = this.core.requireAccountWriter();
        const teamVariablesKnown = request3.hasTeamConfiguredVariables === true || await this.pluginHasTeamConfiguredVariables(plugin.pluginId);
        if (!teamVariablesKnown) {
          this.assertPluginRequiredFieldsProvided(plugin, request3.values ?? {});
        }
        await writer.installPlugin({
          pluginId: BigInt(plugin.pluginId),
          ...request3.values != null ? { variables: request3.values } : {}
        });
        return await this.core.reloadServers();
      }
      async requireCachedPlugin(pluginId, getAccessToken) {
        let cached3 = this.catalogCache.get(pluginId);
        if (cached3 == null) {
          await this.getCatalog(getAccessToken, { forceRefresh: true });
          cached3 = this.catalogCache.get(pluginId);
        }
        if (cached3 == null) {
          throw new SandMcpConfigError(
            `Unknown marketplace plugin "${pluginId}". Reopen settings and try again.`
          );
        }
        return cached3;
      }
      async updatePluginInstall(request3, getAccessToken) {
        const plugin = await this.requireCachedPlugin(request3.pluginId, getAccessToken);
        this.assertPluginRequiredFieldsProvided(plugin, request3.values);
        const writer = this.core.requireAccountWriter();
        await writer.updatePluginInstall({
          pluginId: BigInt(plugin.pluginId),
          variables: request3.values
        });
        return await this.core.reloadServers();
      }
      assertPluginRequiredFieldsProvided(plugin, values) {
        const missing = findMissingRequiredCatalogFields(plugin.variableFields, values);
        if (missing.length === 0) return;
        const labels = missing.map((field) => field.label).join(", ");
        const keys = missing.map((field) => field.key).join(", ");
        throw new SandMcpConfigError(
          `"${plugin.displayName}" needs a value for ${labels} before it can be installed. Ask the user for it and pass it in "values" (key${missing.length > 1 ? "s" : ""}: ${keys}), then try again.`
        );
      }
      async pluginHasTeamConfiguredVariables(pluginId) {
        const list = this.core.listEffectivePlugins;
        if (list == null) return false;
        try {
          const plugins = await list();
          return plugins.some(
            (plugin) => plugin.pluginId === pluginId && plugin.hasTeamConfiguredVariables === true
          );
        } catch {
          return false;
        }
      }
    };
  }
});

// src/shared/node/mcp/builtin-mcp.ts
function isTruthyFlag(value) {
  const flag = value?.trim().toLowerCase();
  return flag === "1" || flag === "true";
}
function resolveBoxComputerRuntime(opts, env = process.env) {
  const explicitShared = isTruthyFlag(env.SAND_BOX_COMPUTER_SHARED_DOCKER);
  const hostOverrideRaw = env.SAND_BOX_COMPUTER_DOCKER_HOST?.trim();
  const hostOverride = hostOverrideRaw != null && hostOverrideRaw.length > 0 && hostOverrideRaw.toLowerCase() !== LOCAL_DOCKER_HOST_SENTINEL ? hostOverrideRaw : void 0;
  const containerNameOverride = env.SAND_BOX_COMPUTER_SHARED_CONTAINER?.trim();
  const containerName = containerNameOverride != null && containerNameOverride.length > 0 ? containerNameOverride : DEFAULT_BOX_CONTAINER_NAME;
  return {
    shared: explicitShared || opts.boxMcpActive,
    containerName,
    dockerHost: hostOverride,
    dockerPath: "docker"
  };
}
function resolveBoxComputerEntry() {
  const override = process.env.SAND_BOX_COMPUTER_ENTRY?.trim();
  if (override != null && override.length > 0) {
    return override;
  }
  const here = import_node_path50.default.dirname((0, import_node_url4.fileURLToPath)(__import_meta_url));
  return import_node_path50.default.resolve(here, "../../../projects/cursor-box-computer/dist/mcp.js");
}
function buildBoxComputerEnv(runtime) {
  const env = {};
  for (const [key, value] of Object.entries(process.env)) {
    if (typeof value === "string") {
      env[key] = value;
    }
  }
  env.ELECTRON_RUN_AS_NODE = "1";
  env.SAND_BOX_COMPUTER = "1";
  if (runtime.shared) {
    env.BOX_COMPUTER_BACKEND = "shared-docker";
    env.BOX_COMPUTER_SHARED_CONTAINER_NAME = runtime.containerName;
    if (runtime.dockerHost != null) {
      env.DOCKER_HOST = runtime.dockerHost;
    } else {
      delete env.DOCKER_HOST;
    }
  }
  return env;
}
function getBuiltinMcpServers(runtime = resolveBoxComputerRuntime({
  boxMcpActive: false
})) {
  const entry = resolveBoxComputerEntry();
  if (!(0, import_node_fs28.existsSync)(entry)) {
    return {};
  }
  return {
    [BOX_COMPUTER_SERVER_NAME]: {
      type: "stdio",
      command: process.execPath,
      args: [entry],
      env: buildBoxComputerEnv(runtime)
    }
  };
}
var import_node_fs28, import_node_path50, import_node_url4, BOX_COMPUTER_SERVER_NAME, BUILTIN_MCP_SERVER_NAMES, DEFAULT_BOX_CONTAINER_NAME, LOCAL_DOCKER_HOST_SENTINEL;
var init_builtin_mcp = __esm({
  "src/shared/node/mcp/builtin-mcp.ts"() {
    "use strict";
    import_node_fs28 = require("node:fs");
    import_node_path50 = __toESM(require("node:path"), 1);
    import_node_url4 = require("node:url");
    BOX_COMPUTER_SERVER_NAME = "cursor-box-computer";
    BUILTIN_MCP_SERVER_NAMES = /* @__PURE__ */ new Set([BOX_COMPUTER_SERVER_NAME]);
    DEFAULT_BOX_CONTAINER_NAME = "cursor-box-shared";
    LOCAL_DOCKER_HOST_SENTINEL = "local";
  }
});

// src/shared/node/mcp/mcp-definition-source.ts
function backendEntryBelongsToRow(entry, rowIdentifier) {
  return entry.rowServerIdentifier === rowIdentifier;
}
function displayRowOwnsIdentifier(identifier, rowIdentifier, slots) {
  return identifier === rowIdentifier || (slots?.some((slot) => slot.serverIdentifier === identifier) ?? false);
}
var EMPTY_MCP_CONFIG, SandMcpDefinitionSource;
var init_mcp_definition_source = __esm({
  "src/shared/node/mcp/mcp-definition-source.ts"() {
    "use strict";
    init_builtin_mcp();
    EMPTY_MCP_CONFIG = { mcpServers: {} };
    SandMcpDefinitionSource = class {
      constructor(includeBuiltins, accountConfigProvider) {
        this.includeBuiltins = includeBuiltins;
        this.accountConfigProvider = accountConfigProvider;
        this.accountConfigPromise = this.loadAccountConfig();
      }
      includeBuiltins;
      accountConfigProvider;
      accountConfigPromise;
      accountConfigEpoch = 0;
      lastKnownConfig = null;
      loadAccountConfig() {
        const epoch = ++this.accountConfigEpoch;
        const promise2 = this.accountConfigProvider?.() ?? Promise.resolve(null);
        void promise2.then(
          (config3) => {
            if (config3 != null && epoch === this.accountConfigEpoch) {
              this.lastKnownConfig = config3;
            }
          },
          () => {
          }
        );
        return promise2;
      }
      clearLastKnownAccountConfig() {
        this.accountConfigEpoch++;
        this.lastKnownConfig = null;
        this.accountConfigPromise = Promise.resolve(null);
      }
      adoptAccountConfig(config3) {
        this.accountConfigEpoch++;
        this.lastKnownConfig = config3;
        this.accountConfigPromise = Promise.resolve(config3);
      }
      /** Returns cached HTTP/SSE names, or undefined before the first account read. */
      peekHttpServerNames() {
        if (this.lastKnownConfig === null) {
          return void 0;
        }
        return Object.entries(this.lastKnownConfig.mcpServers).filter(([name, config3]) => !BUILTIN_MCP_SERVER_NAMES.has(name) && "url" in config3).map(([name]) => name);
      }
      // Synchronous, NON-BLOCKING snapshot of the user's stdio server names (the
      // subset that runs on the box's exec-daemon). Same cold semantics as
      // `peekHttpServerNames`.
      peekStdioServerNames() {
        if (this.lastKnownConfig === null) {
          return void 0;
        }
        return Object.entries(this.lastKnownConfig.mcpServers).filter(([name, config3]) => !BUILTIN_MCP_SERVER_NAMES.has(name) && "command" in config3).map(([name]) => name);
      }
      // The user's stdio server configs (non-builtin, `{ command, ... }`) — the set
      // the manager pushes to (and executes on) the box's exec-daemon.
      async getStdioServerConfigs() {
        const userServers = await this.getUserServerConfigs();
        const stdioServers = {};
        for (const [name, config3] of Object.entries(userServers)) {
          if ("command" in config3) {
            stdioServers[name] = config3;
          }
        }
        return stdioServers;
      }
      // Hard, synchronous cache drop: the next read re-fetches and blocks on it.
      // Used only by the explicit reload path (reloadServers/restart), where the
      // caller reads the list right after and must see the re-fetched config.
      clearCache() {
        this.accountConfigPromise = this.loadAccountConfig();
      }
      /** Refreshes account config, retrying once and falling back to the last good snapshot. */
      async ensureConfigLoaded() {
        this.clearCache();
        if (await this.accountConfigPromise.catch(() => null) != null) {
          return;
        }
        this.clearCache();
        if (await this.accountConfigPromise.catch(() => null) == null && this.lastKnownConfig != null) {
          this.accountConfigPromise = Promise.resolve(this.lastKnownConfig);
        }
      }
      /** Refreshes account config without blocking reads from the last good snapshot. */
      refreshInBackground() {
        const superseded = this.accountConfigPromise;
        void this.loadAccountConfig().then(
          (config3) => {
            if (config3 != null && this.accountConfigPromise === superseded) {
              this.accountConfigPromise = Promise.resolve(config3);
            }
          },
          () => {
          }
        );
      }
      // The user's account MCP servers (excluding the built-ins), the source of
      // truth for the settings list and the agent's MCP surface.
      async getUserServerConfigs() {
        const account = await this.accountConfigPromise ?? EMPTY_MCP_CONFIG;
        const servers = {};
        for (const [name, config3] of Object.entries(account.mcpServers)) {
          if (!BUILTIN_MCP_SERVER_NAMES.has(name)) {
            servers[name] = config3;
          }
        }
        return servers;
      }
      /** Resolves a server URL, falling back to the last good snapshot. */
      async getServerUrlForIdentifier(identifier) {
        const account = await this.accountConfigPromise ?? this.lastKnownConfig;
        if (account == null) return void 0;
        const server = account.mcpServers[identifier];
        return server != null && "url" in server ? server.url : void 0;
      }
      async getDefinitions() {
        const runtime = resolveBoxComputerRuntime({ boxMcpActive: false });
        const builtins = this.includeBuiltins ? getBuiltinMcpServers(runtime) : {};
        const builtinDefinitions = Object.entries(builtins).map(
          ([identifier, serverConfig]) => ({
            identifier,
            serverConfig,
            source: "builtin"
          })
        );
        const userServers = await this.getUserServerConfigs();
        const userDefinitions = Object.entries(userServers).filter(([identifier, serverConfig]) => !(identifier in builtins) && "url" in serverConfig).map(([identifier, serverConfig]) => ({
          identifier,
          serverConfig,
          source: "account"
        }));
        return [...builtinDefinitions, ...userDefinitions];
      }
    };
  }
});

// src/shared/node/mcp/mcp-instructions-and-toggles.ts
var SandMcpInstructionsAndToggles;
var init_mcp_instructions_and_toggles = __esm({
  "src/shared/node/mcp/mcp-instructions-and-toggles.ts"() {
    "use strict";
    init_mcp_custom_instructions();
    init_mcp_config_error();
    init_mcp_definition_source();
    init_mcp_server_id();
    SandMcpInstructionsAndToggles = class {
      constructor(deps) {
        this.deps = deps;
      }
      deps;
      migrateCustomInstructions(servers) {
        for (const server of servers) {
          if (server.id === "0") continue;
          this.deps.settingsStore().migrateMcpCustomInstructionToServerId({
            serverId: server.id,
            displayName: server.name
          });
        }
      }
      // No reload is needed: instructions don't affect the MCP connection, and the
      // host re-reads the settings file fresh on each tool call and prompt build.
      async setServerCustomInstructions(args) {
        const serverId = validateMcpServerId(args.serverId);
        const server = await this.deps.resolveDisplayServer(serverId);
        if (server == null) {
          throw new SandMcpConfigError("MCP server not found.");
        }
        const sameNameRows = (this.deps.lastAccountDisplayConfig()?.servers ?? []).filter(
          (candidate) => candidate.name === server.name
        ).length;
        this.deps.settingsStore().setMcpCustomInstructionByServerId({
          serverId,
          displayName: server.name,
          value: args.instructions,
          mirrorLegacyName: sameNameRows <= 1
        });
        return await this.deps.listServers();
      }
      // The display row owning a runtime identifier: the row identifier itself or
      // a registry slot's minted-identifier echo (never parsed out of the string).
      displayRowForIdentifier(identifier) {
        return this.deps.lastAccountDisplayConfig()?.servers.find(
          (server) => server.serverIdentifier != null && displayRowOwnsIdentifier(identifier, server.serverIdentifier, server.accounts)
        );
      }
      // Slots share per-row tool state, so a multi-account row's fanned-out tool
      // copies dedupe onto one entry per bare name.
      async listServerTools(rawServerId) {
        const serverId = validateMcpServerId(rawServerId);
        const server = await this.deps.resolveDisplayServer(serverId);
        if (server == null) {
          throw new SandMcpConfigError("MCP server not found.");
        }
        const tools = await this.deps.getToolsRaw();
        const disabled = this.deps.settingsStore().getMcpDisabledToolsByServerId()[serverId] ?? [];
        const byName = /* @__PURE__ */ new Map();
        for (const tool of tools) {
          if (this.displayRowForIdentifier(tool.providerIdentifier)?.id !== serverId) {
            continue;
          }
          if (byName.has(tool.toolName)) continue;
          byName.set(tool.toolName, {
            name: tool.toolName,
            ...tool.title != null && tool.title.length > 0 ? { title: tool.title } : {},
            ...tool.description != null && tool.description.length > 0 ? { description: tool.description } : {},
            isDisabled: disabled.includes(tool.toolName)
          });
        }
        return [...byName.values()];
      }
      async toggleMcpToolDisabled(args) {
        const serverId = validateMcpServerId(args.serverId);
        const toolName = args.toolName;
        if (toolName.length === 0) {
          throw new SandMcpConfigError("MCP tool name is required.");
        }
        if (await this.deps.resolveDisplayServer(serverId) == null) {
          throw new SandMcpConfigError("MCP server not found.");
        }
        const disabledByServerId = {
          ...this.deps.settingsStore().getMcpDisabledToolsByServerId()
        };
        const current = disabledByServerId[serverId] ?? [];
        disabledByServerId[serverId] = current.includes(toolName) ? current.filter((name) => name !== toolName) : [...current, toolName];
        this.deps.settingsStore().setMcpDisabledToolsByServerId(disabledByServerId);
        return await this.listServerTools(serverId);
      }
      deleteDisabledToolsForServer(serverId) {
        const disabledByServerId = this.deps.settingsStore().getMcpDisabledToolsByServerId();
        if (disabledByServerId[serverId] == null) return;
        const { [serverId]: _removed, ...rest } = disabledByServerId;
        this.deps.settingsStore().setMcpDisabledToolsByServerId(rest);
      }
      getMcpCustomInstructions() {
        const legacy = this.deps.settingsStore().getMcpCustomInstructions();
        const byServerId = this.deps.settingsStore().getMcpCustomInstructionsByServerId();
        const result = new Map(Object.entries(legacy));
        for (const server of this.deps.lastAccountDisplayConfig()?.servers ?? []) {
          if (server.serverIdentifier == null) continue;
          const instruction = resolveMcpCustomInstruction(
            server.name,
            byServerId[server.id] ?? legacy[server.name]
          );
          result.set(server.serverIdentifier, instruction);
          for (const slot of server.accounts ?? []) {
            if (slot.serverIdentifier == null) continue;
            result.set(slot.serverIdentifier, instruction);
          }
        }
        return result;
      }
    };
  }
});

// src/shared/node/mcp/mcp-validation.ts
function getTransport(config3) {
  if ("command" in config3) return "stdio";
  return config3.type === "sse" ? "sse" : "http";
}
function getCommand(config3) {
  if (!("command" in config3)) return void 0;
  return [config3.command, ...config3.args ?? []].join(" ");
}
function validateServerName(rawName) {
  const name = rawName.trim();
  if (name.length === 0) {
    throw new SandMcpConfigError("MCP server name is required.");
  }
  if (RESERVED_SERVER_NAMES.has(name)) {
    throw new SandMcpConfigError(`MCP server name "${name}" is reserved.`);
  }
  if (name.includes("/") || name.includes("\\") || name.includes("\0")) {
    throw new SandMcpConfigError("MCP server names cannot include slashes or null bytes.");
  }
  if (name.includes("--")) {
    throw new SandMcpConfigError('MCP server names cannot include "--".');
  }
  return name;
}
function parseServerConfig(configJson) {
  const parsed2 = JSON.parse(configJson);
  return mcpServerSchema.parse(parsed2);
}
function toJsonArgs(args) {
  const result = {};
  for (const [key, value] of Object.entries(args)) {
    result[key] = value.toJson();
  }
  return result;
}
var RESERVED_SERVER_NAMES;
var init_mcp_validation = __esm({
  "src/shared/node/mcp/mcp-validation.ts"() {
    "use strict";
    init_dist13();
    init_mcp_config_error();
    RESERVED_SERVER_NAMES = /* @__PURE__ */ new Set(["__proto__", "constructor", "prototype"]);
  }
});

// src/shared/node/mcp/mcp-listing-summaries.ts
var SandMcpListingSummaries;
var init_mcp_listing_summaries = __esm({
  "src/shared/node/mcp/mcp-listing-summaries.ts"() {
    "use strict";
    init_mcp_custom_instructions();
    init_mcp6();
    init_mcp_display_runtime();
    init_mcp_validation();
    SandMcpListingSummaries = class {
      constructor(deps) {
        this.deps = deps;
      }
      deps;
      countEnabledTools(serverId, tools) {
        const disabled = this.deps.settingsStore().getMcpDisabledToolsByServerId()[serverId];
        if (disabled == null || disabled.length === 0) {
          return tools.length;
        }
        return tools.filter((tool) => !disabled.includes(tool.toolName)).length;
      }
      // Each entry's `accountLabel` decides which slot it serves — never parsed
      // out of the identifier.
      createBackendServerSummaries(server, backendEntries) {
        const slots = server.accounts ?? [];
        if (slots.length === 0) {
          const entry = backendEntries.find((candidate) => candidate.accountLabel === DEFAULT_MCP_ACCOUNT_KEY) ?? backendEntries[0];
          return [this.createBackendServerSummary(server, entry, DEFAULT_MCP_ACCOUNT_KEY)];
        }
        return slots.map(
          (slot) => this.createBackendServerSummary(
            server,
            backendEntries.find((candidate) => candidate.accountLabel === slot.accountKey),
            slot.accountKey,
            slot
          )
        );
      }
      // A slot with no stored token reads "needs auth" REGARDLESS of the backend
      // status — a stale "connected" from another slot's entry must never leak
      // onto a signed-out slot.
      createBackendServerSummary(server, backend, accountKey2, slot) {
        const { id, name, config: config3, isTeamServer } = server;
        const rowIdentifier = server.serverIdentifier ?? `mcp-row-${id}`;
        const enabledToolCount = this.countEnabledTools(id, backend?.tools ?? []);
        const disabledToolCount = (backend?.tools.length ?? 0) - enabledToolCount;
        const status = slot != null && !slot.hasToken ? { status: "needsAuth", statusDetail: "Authentication required" } : statusFromBackendListStatus(backend?.status);
        return {
          id,
          name,
          serverIdentifier: slot?.serverIdentifier ?? backend?.serverIdentifier ?? provisionalMcpAccountServerIdentifier(rowIdentifier, accountKey2),
          accountKey: accountKey2,
          rowServerIdentifier: rowIdentifier,
          transport: getTransport(config3),
          command: getCommand(config3),
          url: "url" in config3 ? config3.url : void 0,
          toolCount: enabledToolCount,
          ...disabledToolCount > 0 ? { disabledToolCount } : {},
          customInstructions: this.resolveServerCustomInstruction(server),
          isTeamServer,
          ...pluginAttributionFromDisplayServer(server),
          ...status
        };
      }
      createBoxServerSummary(server, box, boxDiscoveryUnavailable) {
        const { id, name, config: config3, isTeamServer } = server;
        const serverIdentifier = server.serverIdentifier ?? `mcp-row-${id}`;
        let enabledToolCount;
        if (box == null) {
          enabledToolCount = 0;
        } else if (box.tools.length > 0) {
          enabledToolCount = this.countEnabledTools(id, box.tools);
        } else {
          enabledToolCount = box.toolCount;
        }
        const disabledToolCount = box == null || box.tools.length === 0 ? 0 : box.tools.length - enabledToolCount;
        const status = !this.deps.isBoxExecWired() ? {
          status: "disconnected",
          statusDetail: "Runs on Grok Bot's computer"
        } : statusFromBoxListStatus(box?.status, boxDiscoveryUnavailable, box?.statusDetail);
        return {
          id,
          name,
          serverIdentifier,
          // stdio servers have no OAuth, so no account fan-out: one default slot.
          accountKey: DEFAULT_MCP_ACCOUNT_KEY,
          rowServerIdentifier: serverIdentifier,
          transport: getTransport(config3),
          command: getCommand(config3),
          url: void 0,
          // The daemon's listing carries the full tool list, so the enabled count
          // computes from it; the desktop's gateway listing carries only a count
          // (no definitions), already filtered host-side, so it passes through.
          toolCount: enabledToolCount,
          ...disabledToolCount > 0 ? { disabledToolCount } : {},
          customInstructions: this.resolveServerCustomInstruction(server),
          isTeamServer,
          ...pluginAttributionFromDisplayServer(server),
          ...status
        };
      }
      createAdminDisabledServerSummary(server) {
        const { id, name, config: config3, isTeamServer } = server;
        const serverIdentifier = server.serverIdentifier ?? `mcp-row-${id}`;
        return {
          id,
          name,
          serverIdentifier,
          accountKey: DEFAULT_MCP_ACCOUNT_KEY,
          rowServerIdentifier: serverIdentifier,
          transport: getTransport(config3),
          command: getCommand(config3),
          url: "url" in config3 ? config3.url : void 0,
          toolCount: 0,
          customInstructions: this.resolveServerCustomInstruction(server),
          isTeamServer,
          ...pluginAttributionFromDisplayServer(server),
          status: "disabledByTeamAdminPolicy",
          statusDetail: "Disabled by team admin"
        };
      }
      resolveServerCustomInstruction(server) {
        return resolveMcpCustomInstruction(
          server.name,
          this.deps.settingsStore().getRawMcpCustomInstructionByServerId(server.id) ?? this.deps.settingsStore().getRawMcpCustomInstruction(server.name)
        );
      }
    };
  }
});

// src/shared/node/mcp/mcp-manager.ts
var mcp_manager_exports = {};
__export(mcp_manager_exports, {
  SandMcpManager: () => SandMcpManager
});
var EMPTY_MCP_SETTINGS, SandMcpManager;
var init_mcp_manager = __esm({
  "src/shared/node/mcp/mcp-manager.ts"() {
    "use strict";
    init_dist();
    init_dist13();
    init_account_display_cache();
    init_mcp_account_slot_lifecycle();
    init_mcp_auth_watch_lifecycle();
    init_mcp_auth_watch();
    init_mcp_catalog_flow();
    init_mcp_config_error();
    init_mcp_definition_source();
    init_mcp_diagnostics();
    init_mcp_display_runtime();
    init_mcp_instructions_and_toggles();
    init_mcp_listing_summaries();
    init_mcp_validation();
    init_mcp6();
    init_builtin_mcp();
    init_mcp_server_id();
    EMPTY_MCP_SETTINGS = {
      scopeToAccount: () => {
      },
      migrateMcpCustomInstructionToServerId: () => {
      },
      getMcpCustomInstructions: () => ({}),
      getMcpCustomInstructionsByServerId: () => ({}),
      getMcpDisabledToolsByServerId: () => ({}),
      setMcpDisabledToolsByServerId: () => {
      },
      getRawMcpCustomInstruction: () => void 0,
      getRawMcpCustomInstructionByServerId: () => void 0,
      setMcpCustomInstructionByServerId: () => {
      },
      deleteMcpCustomInstructionByServerId: () => {
      }
    };
    SandMcpManager = class {
      ctx = createContext().withName("sandMcp");
      definitionSource;
      settingsStore;
      boxRuntime;
      accountMcpWriter;
      effectivePluginsProvider;
      backendMcpExec;
      accountDisplayConfigProvider;
      accountServersProvider;
      accountServersPromise;
      accountServersGeneration = 0;
      lastAccountDisplayConfig = null;
      lastListedState = null;
      lastAccountCacheScope;
      catalogFlow;
      authWatches;
      summaries;
      instructionsAndToggles;
      accountSlots;
      onDiscoveryFailed;
      onAccountScopeApplied;
      constructor(options) {
        this.settingsStore = options.settingsStore ?? EMPTY_MCP_SETTINGS;
        this.onDiscoveryFailed = options.onDiscoveryFailed;
        this.onAccountScopeApplied = options.onAccountScopeApplied;
        this.accountMcpWriter = options.accountMcpWriter;
        this.effectivePluginsProvider = options.effectivePluginsProvider;
        this.backendMcpExec = options.backendMcpExec;
        this.boxRuntime = options.boxRuntime;
        this.authWatches = new SandMcpAuthWatchLifecycle({
          backendMcpExec: options.backendMcpExec,
          authWatchPollIntervalMs: options.authWatchPollIntervalMs ?? AUTH_WATCH_POLL_INTERVAL_MS,
          authWatchTimeoutMs: options.authWatchTimeoutMs ?? AUTH_WATCH_TIMEOUT_MS,
          authWatchPollTimeoutMs: options.authWatchPollTimeoutMs ?? AUTH_WATCH_POLL_TIMEOUT_MS,
          resolveDisplayServer: (rawServerId, resolveOptions) => this.resolveDisplayServer(rawServerId, resolveOptions),
          reload: () => this.reload(),
          ...options.onConnectorAuth == null ? {} : { onConnectorAuth: options.onConnectorAuth }
        });
        this.summaries = new SandMcpListingSummaries({
          settingsStore: () => this.settingsStore,
          isBoxExecWired: () => this.boxRuntime?.isBoxExecWired() === true
        });
        this.instructionsAndToggles = new SandMcpInstructionsAndToggles({
          settingsStore: () => this.settingsStore,
          resolveDisplayServer: (rawServerId) => this.resolveDisplayServer(rawServerId),
          listServers: () => this.listServers(),
          lastAccountDisplayConfig: () => this.lastAccountDisplayConfig,
          getToolsRaw: async () => await this.boxRuntime?.getToolsRaw() ?? []
        });
        this.catalogFlow = new SandMcpCatalogFlow({
          getMachineId: options.getMachineId,
          listEffectivePlugins: () => this.listEffectivePlugins(),
          requireAccountWriter: () => this.requireAccountWriter(),
          reloadServers: () => this.reloadServers()
        });
        this.accountServersProvider = options.accountServersProvider;
        this.accountDisplayConfigProvider = options.accountServersProvider == null ? options.accountDisplayConfigProvider : () => this.loadAccountServers();
        this.definitionSource = new SandMcpDefinitionSource(
          options.includeBuiltins ?? true,
          options.accountServersProvider == null ? options.accountConfigProvider : async () => runtimeConfigFromDisplay(await this.loadAccountServers())
        );
        this.accountSlots = new SandMcpAccountSlotLifecycle({
          backendMcpExec: options.backendMcpExec,
          definitionSource: this.definitionSource,
          resolveDisplayServer: (rawServerId) => this.resolveDisplayServer(rawServerId),
          reloadServers: () => this.reloadServers(),
          clearPendingAuthWatch: (serverId, accountKey2) => this.authWatches.clearPendingAuthWatchCancelled(serverId, accountKey2),
          notifyWatchCancelled: (watch) => this.authWatches.notifyWatchCancelled(watch),
          lastAccountDisplayConfig: () => this.lastAccountDisplayConfig,
          setLastAccountDisplayConfig: (display) => {
            this.lastAccountDisplayConfig = display;
          },
          lastListedState: () => this.lastListedState,
          setLastListedState: (state) => {
            this.lastListedState = state;
          },
          invalidateToolsCache: () => this.boxRuntime?.invalidateToolsCache(),
          resetPushState: () => this.boxRuntime?.resetPushState()
        });
      }
      loadAccountServers() {
        if (this.accountServersPromise != null) {
          return this.accountServersPromise;
        }
        const generation = ++this.accountServersGeneration;
        const promise2 = (this.accountServersProvider?.() ?? Promise.resolve(null)).then((display) => {
          const cachedForScope = display?.cacheScope !== void 0 && display.cacheScope === this.lastAccountCacheScope ? this.lastAccountDisplayConfig : null;
          if (generation !== this.accountServersGeneration) return cachedForScope;
          if (display == null) {
            this.definitionSource.clearLastKnownAccountConfig();
            return null;
          }
          if (display.cacheScope !== void 0 && display.cacheScope !== this.lastAccountCacheScope) {
            if (this.lastAccountCacheScope !== void 0) {
              this.lastAccountDisplayConfig = null;
              this.lastListedState = null;
              this.authWatches.clearAllPendingAuthWatchesCancelled();
              this.boxRuntime?.invalidateToolsCache();
            }
            this.settingsStore.scopeToAccount(display.cacheScope);
            this.lastAccountCacheScope = display.cacheScope;
            this.onAccountScopeApplied?.();
            this.definitionSource.clearLastKnownAccountConfig();
            this.definitionSource.clearCache();
          }
          if (display.unavailable === true) {
            if (cachedForScope == null) this.accountServersPromise = void 0;
            return cachedForScope;
          }
          const resolvedDisplay = mergeUnresolvedAccountServers(display, cachedForScope);
          this.lastAccountDisplayConfig = resolvedDisplay;
          this.definitionSource.adoptAccountConfig(runtimeConfigFromDisplay(resolvedDisplay));
          this.instructionsAndToggles.migrateCustomInstructions(resolvedDisplay.servers);
          return resolvedDisplay;
        });
        this.accountServersPromise = promise2;
        const clearSettledPromise = () => {
          if (this.accountServersPromise === promise2) {
            this.accountServersPromise = void 0;
          }
        };
        void promise2.then(clearSettledPromise, clearSettledPromise);
        return promise2;
      }
      invalidateAccountServersPromise() {
        this.accountServersGeneration++;
        this.accountServersPromise = void 0;
      }
      setBoxRuntime(runtime) {
        this.boxRuntime = runtime;
      }
      definitionSourceView() {
        return this.definitionSource;
      }
      lastAccountDisplayConfigView() {
        return this.lastAccountDisplayConfig;
      }
      settingsStoreView() {
        return this.settingsStore;
      }
      backendMcpExecView() {
        return this.backendMcpExec;
      }
      onDiscoveryFailedView() {
        return this.onDiscoveryFailed;
      }
      setSettingsStore(settings) {
        this.settingsStore = settings;
      }
      setAuthCompletionObserver(observer) {
        this.authWatches.setAuthCompletionObserver(observer);
      }
      /** Lists backend HTTP/SSE and box stdio status for settings. */
      async listServers() {
        const displayConfig = await this.accountDisplayConfigProvider?.();
        if (displayConfig != null) {
          this.lastAccountDisplayConfig = displayConfig;
        }
        const effectiveDisplayConfig = displayConfig ?? (this.accountServersProvider == null ? this.lastAccountDisplayConfig : null);
        const runtimeServers = await this.definitionSource.getUserServerConfigs();
        const displayServers = effectiveDisplayConfig?.servers ?? (this.accountServersProvider == null ? Object.entries(runtimeServers).map(
          ([serverIdentifier, config3]) => ({
            id: "0",
            name: serverIdentifier,
            serverIdentifier,
            config: config3,
            isTeamServer: false,
            disabledByTeamAdminPolicy: false
          })
        ) : []);
        const visibleServers = displayServers.filter(
          (server) => server.serverIdentifier == null || !BUILTIN_MCP_SERVER_NAMES.has(server.serverIdentifier)
        );
        this.instructionsAndToggles.migrateCustomInstructions(visibleServers);
        const httpServers = visibleServers.filter(
          (server) => server.serverIdentifier != null && !server.disabledByTeamAdminPolicy && "url" in server.config
        );
        const stdioServers = visibleServers.filter(
          (server) => server.serverIdentifier != null && !server.disabledByTeamAdminPolicy && "command" in server.config
        );
        let backendEntries = [];
        if (httpServers.length > 0) {
          backendEntries = await this.backendMcpExec.listTools(
            httpServers.map((server) => server.serverIdentifier)
          );
        }
        const boxByName = /* @__PURE__ */ new Map();
        let boxDiscoveryUnavailable = false;
        if (this.boxRuntime != null && this.boxRuntime.isBoxExecWired()) {
          try {
            const boxServers = await this.boxRuntime.listBoxServers(
              stdioServers.map((server) => server.serverIdentifier)
            );
            for (const server of boxServers) {
              boxByName.set(server.serverIdentifier, server);
            }
            if (stdioServers.length > 0) {
              boxDiscoveryUnavailable = boxByName.size === 0;
            }
          } catch (error6) {
            reportMcpHostEdgeFailure("box-settings-list", error6);
            boxDiscoveryUnavailable = true;
          }
        }
        const servers = [];
        for (const server of visibleServers) {
          if (server.disabledByTeamAdminPolicy) {
            servers.push(this.summaries.createAdminDisabledServerSummary(server));
            continue;
          }
          if (!("url" in server.config)) {
            servers.push(
              this.summaries.createBoxServerSummary(
                server,
                server.serverIdentifier == null ? void 0 : boxByName.get(server.serverIdentifier),
                boxDiscoveryUnavailable
              )
            );
            continue;
          }
          const rowIdentifier = server.serverIdentifier;
          servers.push(
            ...this.summaries.createBackendServerSummaries(
              server,
              rowIdentifier == null ? [] : backendEntries.filter((entry) => backendEntryBelongsToRow(entry, rowIdentifier))
            )
          );
        }
        const state = { servers };
        this.lastListedState = state;
        return state;
      }
      // Adds a server that isn't in the marketplace catalog (raw `{ url, headers? }`
      // or `{ command, args?, env? }` JSON) to the user's account MCP config. The
      // desktop settings UI no longer exposes a manual "add a custom MCP server"
      // affordance (users add servers via the marketplace Browse flow); this now
      // backs only the agent-facing `AddMcpServer` tool, which adds a server on the
      // user's behalf. stdio servers run on the box's exec-daemon.
      async addServer(request3) {
        const name = this.validateInstallableName(request3.name);
        const serverConfig = parseServerConfig(request3.configJson);
        await this.addServersToAccount({ [name]: serverConfig });
        return await this.reloadServers();
      }
      async getCatalog(getAccessToken, options) {
        return await this.catalogFlow.getCatalog(getAccessToken, options);
      }
      async resolvePluginLogo(url3) {
        return await this.catalogFlow.resolvePluginLogo(url3);
      }
      async installEntry(request3, getAccessToken) {
        return await this.catalogFlow.installEntry(request3, getAccessToken);
      }
      async updatePluginInstall(request3, getAccessToken) {
        return await this.catalogFlow.updatePluginInstall(request3, getAccessToken);
      }
      validateInstallableName(name) {
        const validated = validateServerName(name);
        if (BUILTIN_MCP_SERVER_NAMES.has(validated)) {
          throw new SandMcpConfigError(
            `MCP server name "${validated}" is reserved for a built-in Grok Bot server.`
          );
        }
        return validated;
      }
      requireAccountWriter() {
        if (this.accountMcpWriter == null) {
          throw new SandMcpConfigError("Managing MCP servers requires a signed-in Cursor account.");
        }
        return this.accountMcpWriter;
      }
      // Read-modify-write the account MCP config: merge the new servers in, then
      // write the full config back. The backend restores existing servers' secrets
      // from their rows (matched by name via serverIdsByName), so the redacted read
      // never round-trips secrets through the client.
      async addServersToAccount(servers) {
        const writer = this.requireAccountWriter();
        const { config: config3, serverIdsByName } = await writer.getConfigForEdit();
        await writer.setConfig({ mcpServers: { ...config3.mcpServers, ...servers } }, serverIdsByName);
      }
      // Removes a server from the user's account MCP config. Any in-flight OAuth
      // scratch for it is dropped, but the shared (backend) token is left for the
      // user's other surfaces — backend revocation is a deliberate logout, not an
      // uninstall. There is no local token file to clear.
      //
      // Reports the honest outcome (see SandMcpRemoveResult): a connector can silently
      // persist after the write — most commonly a team-shadowed one, where dropping
      // the user's personal copy re-exposes an enabled team server of the same name
      // that isn't removable here — so this VERIFIES against the refreshed listing
      // instead of reporting success on any non-throw. It also does NOT treat the
      async removeServer(rawServerId) {
        const serverId = validateMcpServerId(rawServerId);
        const displayServer = await this.resolveDisplayServer(serverId);
        const displayName = displayServer?.name;
        if (displayServer?.pluginId != null && !displayServer.isTeamServer && displayServer.managedByTeamPluginPolicy !== true && displayServer.isRequired !== true) {
          return await this.uninstallPluginRows(displayServer.pluginId, serverId);
        }
        const writer = this.requireAccountWriter();
        const { config: config3, serverIdsByName } = await writer.getConfigForEdit();
        const name = Object.entries(serverIdsByName).find(([, id]) => id.toString() === serverId)?.[0];
        if (name == null) {
          return this.classifyRemoveOutcome(serverId, await this.listServers());
        }
        if (!(name in config3.mcpServers)) {
          return this.classifyRemoveOutcome(serverId, await this.listServers());
        }
        const nextServers = {};
        const nextIds = {};
        for (const [serverName, serverConfig] of Object.entries(config3.mcpServers)) {
          if (serverName !== name) {
            nextServers[serverName] = serverConfig;
            const id = serverIdsByName[serverName];
            if (id !== void 0) nextIds[serverName] = id;
          }
        }
        await writer.setConfig({ mcpServers: nextServers }, nextIds);
        this.authWatches.clearPendingAuthWatchesForServer(serverId);
        const sameNameRows = this.lastAccountDisplayConfig?.servers.filter((server) => server.name === displayName).length ?? 1;
        this.settingsStore.deleteMcpCustomInstructionByServerId({
          serverId,
          displayName: displayName ?? name,
          deleteLegacyName: displayName != null && sameNameRows <= 1
        });
        this.instructionsAndToggles.deleteDisabledToolsForServer(serverId);
        return this.classifyRemoveOutcome(serverId, await this.reloadServers(serverId));
      }
      // Decides whether a removeServer write actually took effect by checking the
      // refreshed listing: gone ⇒ removed; still present ⇒ not removed, with the
      // reason (an enabled team server that re-merged, vs. any other lingering row).
      classifyRemoveOutcome(serverId, state) {
        const remaining = state.servers.find((server) => server.id === serverId);
        if (remaining == null) {
          return { state, removed: true };
        }
        return {
          state,
          removed: false,
          reason: remaining.isTeamServer ? "team-server" : "still-present"
        };
      }
      // The user's effective plugins — the server-side install records the
      // marketplace's Installed state derives from. Empty when no provider is
      // wired (signed-out surfaces); a provider failure propagates so callers
      // can tell an outage from "nothing installed".
      async listEffectivePlugins() {
        return this.effectivePluginsProvider == null ? [] : await this.effectivePluginsProvider();
      }
      // Uninstalls a marketplace plugin by its STABLE plugin id (the identity
      // marketplace entries and effective plugins share) — the path for the
      // plugin-detail Uninstall, including skill-only plugins that have no
      // server row at all. The backend does all deletion (install record,
      // TEAM_DEFAULT opt-out, the user's plugin-attributed MCP rows); the
      // outcome is VERIFIED BY READ-BACK — the refreshed effective plugins plus
      // the refreshed listing — never assumed from a non-throwing RPC. A
      // team-scoped copy that keeps resolving reports `team-server`.
      async uninstallPlugin(rawPluginId) {
        const pluginId = validateMarketplacePluginId(rawPluginId);
        const state = await this.performPluginUninstall(pluginId);
        let installRecordGone;
        if (this.effectivePluginsProvider == null) {
          installRecordGone = true;
        } else {
          try {
            const effective = await this.effectivePluginsProvider();
            installRecordGone = !effective.some(
              (plugin) => plugin.pluginId === pluginId && isEffectivePluginInstalled(plugin)
            );
          } catch {
            installRecordGone = false;
          }
        }
        const remainingRows = state.servers.filter((server) => server.pluginId === pluginId);
        const userRowRemains = remainingRows.some((server) => !server.isTeamServer);
        if (installRecordGone && remainingRows.length === 0) {
          return { state, removed: true };
        }
        return {
          state,
          removed: false,
          reason: !installRecordGone || userRowRemains ? "still-present" : "team-server"
        };
      }
      // The shared UninstallUserPlugin leg: local cleanup for the rows the
      // backend is about to delete (auth watches, custom instructions), the RPC,
      // then the refreshed listing. Callers classify the outcome themselves.
      //
      // The TEAM_REQUIRED guard lives HERE, on the dispatch path, not only in
      // the callers: the agent tool's check reads the effective plugins, which
      // can degrade to "unknown" provenance during an outage — the listing
      // row's isRequired flag is the independent signal that must still refuse
      // a required plugin's uninstall. Neither signal covers the whole plugin
      // space on its own, so the guard reads both (see below).
      async performPluginUninstall(pluginId) {
        const writer = this.requireAccountWriter();
        let display = this.accountDisplayConfigProvider == null ? this.lastAccountDisplayConfig : null;
        if (display == null && this.accountDisplayConfigProvider != null) {
          try {
            display = await this.accountDisplayConfigProvider();
            if (display != null) this.lastAccountDisplayConfig = display;
          } catch {
            display = this.lastAccountDisplayConfig;
          }
        }
        let effective = null;
        if (this.effectivePluginsProvider != null) {
          try {
            effective = await this.effectivePluginsProvider();
          } catch {
            effective = null;
          }
        }
        if (display == null && effective == null) {
          throw new SandMcpConfigError(
            "Couldn't verify this plugin's team policy right now, so nothing was uninstalled. Try again."
          );
        }
        const pluginRows = (display?.servers ?? []).filter((server) => server.pluginId === pluginId);
        const isTeamRequired = pluginRows.some((server) => server.isRequired === true) || (effective ?? []).some(
          (plugin) => plugin.pluginId === pluginId && plugin.installMode === "team-required"
        );
        if (isTeamRequired) {
          throw new SandMcpConfigError(
            "This plugin is required by the user's team and can't be uninstalled."
          );
        }
        const attributedRows = pluginRows.filter((server) => !server.isTeamServer);
        await writer.uninstallPlugin({ pluginId: BigInt(pluginId) });
        for (const row of attributedRows) {
          this.authWatches.clearPendingAuthWatchesForServer(row.id);
          const sameNameRows = display?.servers.filter((server) => server.name === row.name).length ?? 1;
          this.settingsStore.deleteMcpCustomInstructionByServerId({
            serverId: row.id,
            displayName: row.name,
            deleteLegacyName: sameNameRows <= 1
          });
          this.instructionsAndToggles.deleteDisabledToolsForServer(row.id);
        }
        return await this.reloadServers();
      }
      // removeServer's plugin-attributed leg: uninstall the owning plugin, then
      // classify by the ROW the caller asked to remove (its read-back contract).
      async uninstallPluginRows(pluginId, serverId) {
        const state = await this.performPluginUninstall(pluginId);
        return this.classifyRemoveOutcome(serverId, state);
      }
      async logoutAccount(rawServerId, rawAccountKey) {
        return await this.accountSlots.logoutAccount(rawServerId, rawAccountKey);
      }
      async renameAccount(rawServerId, rawAccountKey, rawNewAccountKey) {
        return await this.accountSlots.renameAccount(rawServerId, rawAccountKey, rawNewAccountKey);
      }
      async removeAccount(rawServerId, rawAccountKey) {
        return await this.accountSlots.removeAccount(rawServerId, rawAccountKey);
      }
      async setServerCustomInstructions(args) {
        return await this.instructionsAndToggles.setServerCustomInstructions(args);
      }
      async listServerTools(rawServerId) {
        return await this.instructionsAndToggles.listServerTools(rawServerId);
      }
      async toggleMcpToolDisabled(args) {
        return await this.instructionsAndToggles.toggleMcpToolDisabled(args);
      }
      getMcpCustomInstructions() {
        return this.instructionsAndToggles.getMcpCustomInstructions();
      }
      async reloadServers(removedServerId) {
        await this.reload();
        if (removedServerId != null && this.lastAccountDisplayConfig != null) {
          this.lastAccountDisplayConfig = {
            ...this.lastAccountDisplayConfig,
            servers: this.lastAccountDisplayConfig.servers.filter(
              (server) => server.id !== removedServerId
            )
          };
        }
        return await this.listServers();
      }
      // Refreshes the cached account MCP config in the background — fire-and-forget,
      // so it NEVER blocks the caller. The brain calls this once per turn: the
      // fetched config swaps into the cache only once it resolves, so this turn's
      // discovery keeps using the config already in hand (no backend round-trip on
      // the send hot path) and a server connected or authenticated since the
      // previous turn becomes visible on a later turn. Cheaper than reloadServers,
      // which additionally tears down / reconnects live clients.
      refreshAccountConfigInBackground() {
        this.invalidateAccountServersPromise();
        this.definitionSource.refreshInBackground();
      }
      async authenticateServer(rawServerId, rawAccountKey, requestingAgentId = null, forceReauth = false, trigger = null) {
        return await this.authWatches.authenticateServer(
          rawServerId,
          rawAccountKey,
          requestingAgentId,
          forceReauth,
          trigger
        );
      }
      // `requireFreshRead` makes "undefined" trustworthy: it throws when a fresh
      // display fetch is unavailable instead of quietly serving a cache (or
      // nothing), so an undefined result really means "absent from the current
      // account listing" — the shape an admin block usually takes — and not a
      // transient outage. Policy decisions must never be made from a cached
      // listing; an unavailable read is a resolve FAILURE the caller treats like
      // any other outage (fall through to notify, never strand a completion).
      async resolveDisplayServer(rawServerId, options) {
        const serverId = validateMcpServerId(rawServerId);
        const requireFreshRead = options?.requireFreshRead === true;
        if (requireFreshRead && this.accountServersProvider != null) {
          const display2 = await this.accountServersProvider();
          if (display2 == null || display2.unavailable === true) {
            throw new SandMcpConfigError("account display config unavailable");
          }
          return display2.servers.find((server) => server.id === serverId);
        }
        if (this.accountDisplayConfigProvider == null) {
          if (requireFreshRead) {
            throw new SandMcpConfigError("no account display config provider");
          }
          return void 0;
        }
        let display = null;
        try {
          display = await this.accountDisplayConfigProvider();
        } catch (error6) {
          if (requireFreshRead) throw error6;
          display = null;
        }
        if (display != null) {
          this.lastAccountDisplayConfig = display;
        } else if (requireFreshRead) {
          throw new SandMcpConfigError("account display config unavailable");
        }
        if (requireFreshRead && display?.unavailable === true) {
          throw new SandMcpConfigError("account display config unavailable");
        }
        const servers = (display ?? (this.accountServersProvider == null ? this.lastAccountDisplayConfig : null))?.servers ?? [];
        return servers.find((server) => server.id === serverId);
      }
      noteAuthCompletedElsewhere(rawServerId, rawAccountKey) {
        return this.authWatches.noteAuthCompletedElsewhere(rawServerId, rawAccountKey);
      }
      async dispose() {
        this.authWatches.clearAllPendingAuthWatches();
      }
      // Invalidate cached state after the account config changed (add/remove/auth).
      // There is no local MCP client to rebuild — discovery re-reads the backend on
      // the next listing — so this just refreshes the account-config cache and
      // invalidates the tool cache.
      async reload() {
        this.invalidateAccountServersPromise();
        this.definitionSource.clearCache();
        this.boxRuntime?.invalidateToolsCache();
        this.boxRuntime?.resetPushState();
      }
    };
  }
});

// src/shared/node/cursor-backend/account-mcp.ts
var account_mcp_exports = {};
__export(account_mcp_exports, {
  backfillUserPluginInstalls: () => backfillUserPluginInstalls,
  createAccountMcpWriter: () => createAccountMcpWriter,
  fetchAccountMcpServers: () => fetchAccountMcpServers,
  fetchEffectiveUserPlugins: () => fetchEffectiveUserPlugins,
  parseAccountMcpConfigJson: () => parseAccountMcpConfigJson
});
function logAccountMcpFetchError(leg, error6) {
  reportMcpHostEdgeFailure(leg, error6);
}
function parseAccountMcpConfigJson(json3) {
  if (json3.trim().length === 0) return null;
  try {
    const parsed2 = mcpConfigSchema2.safeParse(JSON.parse(json3));
    return parsed2.success ? parsed2.data : null;
  } catch {
    return null;
  }
}
function teamServerTransport(type2) {
  return type2?.toLowerCase() === "sse" ? "sse" : "http";
}
function serverIdsByNameFromMetadata(metadataByName) {
  const serverIdsByName = {};
  for (const [name, meta3] of Object.entries(metadataByName)) {
    if (meta3.serverId !== void 0 && meta3.serverId !== BigInt(0)) {
      serverIdsByName[name] = meta3.serverId;
    }
  }
  return serverIdsByName;
}
function httpConfigFromAvailableServer(server) {
  if (server.type.toLowerCase() === "stdio" || server.url == null || server.url.length === 0) {
    return void 0;
  }
  return {
    url: server.url,
    type: teamServerTransport(server.type)
  };
}
function accountSlotsFromAvailableServer(server) {
  const accounts = server.accounts ?? [];
  if (accounts.length === 0) return void 0;
  const slots = [];
  for (const account of accounts) {
    const accountKey2 = normalizeMcpAccountLabel(account.accountKey);
    if (accountKey2.length === 0) continue;
    slots.push({
      accountKey: accountKey2,
      ...account.serverIdentifier.length > 0 ? { serverIdentifier: account.serverIdentifier } : {},
      hasToken: account.userHasAccessToken
    });
  }
  return slots.length > 0 ? slots : void 0;
}
function pluginAttributionFromAvailableServer(server) {
  return {
    ...server.pluginId != null && server.pluginId !== BigInt(0) ? { pluginId: server.pluginId.toString() } : {},
    ...server.isRequired ? { isRequired: true } : {},
    ...server.managedByTeamPluginPolicy ? { managedByTeamPluginPolicy: true } : {}
  };
}
async function fetchAccountMcpServers(deps) {
  let cacheScope;
  try {
    const accessToken = await deps.getAccessToken({
      backendUrl: getSandInferenceBackendUrl()
    });
    cacheScope = accountCacheScope(accessToken);
    const client = createSandCursorBackendClient(DashboardService, {
      getAccessToken: async () => accessToken,
      getMachineId: deps.getMachineId
    });
    const response = await client.getAvailableMcpServers(new GetAvailableMcpServersRequest(), {
      timeoutMs: ACCOUNT_MCP_RPC_TIMEOUT_MS
    });
    const hasUserStdioServer = response.servers.some(
      (server) => server.enabled && !server.isTeamServer && server.type.toLowerCase() === "stdio"
    );
    const teamStdioTeamIds = [
      ...new Set(
        response.servers.flatMap(
          (server) => server.isTeamServer && server.enabled && server.type.toLowerCase() === "stdio" && server.owningTeamId != null ? [server.owningTeamId] : []
        )
      )
    ];
    const fetchStdioRuntimeConfig = (request3) => client.getMcpConfig(request3, { timeoutMs: ACCOUNT_MCP_RPC_TIMEOUT_MS }).catch((error6) => {
      logAccountMcpFetchError("account-config-fetch", error6);
      return null;
    });
    const configResponses = await Promise.all([
      ...hasUserStdioServer ? [
        fetchStdioRuntimeConfig(
          new GetMcpConfigRequest({
            teamScope: false,
            redactSecrets: false
          })
        )
      ] : [],
      ...teamStdioTeamIds.map(
        (teamId) => fetchStdioRuntimeConfig(
          new GetMcpConfigRequest({
            teamScope: true,
            teamId,
            redactSecrets: false
          })
        )
      )
    ]);
    const stdioConfigById = /* @__PURE__ */ new Map();
    for (const configResponse of configResponses) {
      if (configResponse == null) continue;
      const parsedConfig = parseAccountMcpConfigJson(configResponse.configJson);
      if (parsedConfig == null) continue;
      const serverIdsByName = serverIdsByNameFromMetadata(configResponse.serverMetadataByName);
      for (const [name, config3] of Object.entries(parsedConfig.mcpServers)) {
        const serverId = serverIdsByName[name];
        if (serverId != null) {
          stdioConfigById.set(String(serverId), config3);
        }
      }
    }
    const servers = [];
    const unresolvedServerIds = [];
    for (const server of response.servers) {
      const id = String(server.id);
      const isStdio = server.type.toLowerCase() === "stdio";
      if (!server.enabled && server.disabledByTeamAdminPolicy && !server.isTeamServer) {
        let config4 = void 0;
        if (isStdio) {
          if (server.command != null && server.command.length > 0) {
            config4 = {
              command: server.command,
              ...server.args.length > 0 ? { args: [...server.args] } : {}
            };
          }
        } else {
          config4 = httpConfigFromAvailableServer(server);
        }
        if (config4 != null) {
          const accounts2 = accountSlotsFromAvailableServer(server);
          servers.push({
            id,
            name: server.name,
            serverIdentifier: server.serverIdentifier,
            config: config4,
            isTeamServer: false,
            disabledByTeamAdminPolicy: true,
            ...pluginAttributionFromAvailableServer(server),
            ...accounts2 != null ? { accounts: accounts2 } : {}
          });
        }
        continue;
      }
      if (!server.enabled) continue;
      const config3 = isStdio ? stdioConfigById.get(id) : httpConfigFromAvailableServer(server);
      if (config3 == null || isStdio && !("command" in config3) || !isStdio && !("url" in config3)) {
        if (isStdio) {
          unresolvedServerIds.push(id);
        }
        continue;
      }
      const accounts = accountSlotsFromAvailableServer(server);
      servers.push({
        id,
        name: server.name,
        serverIdentifier: server.serverIdentifier,
        config: config3,
        isTeamServer: server.isTeamServer,
        disabledByTeamAdminPolicy: server.disabledByTeamAdminPolicy,
        ...pluginAttributionFromAvailableServer(server),
        ...accounts != null ? { accounts } : {}
      });
    }
    const result = {
      servers,
      cacheScope,
      ...unresolvedServerIds.length > 0 ? { unresolvedServerIds } : {}
    };
    return result;
  } catch {
    return cacheScope == null ? null : {
      servers: [],
      cacheScope,
      unavailable: true
    };
  }
}
function toEffectivePluginInstallMode(mode) {
  switch (mode) {
    case EffectivePluginInstallMode.USER:
      return "user";
    case EffectivePluginInstallMode.TEAM_DEFAULT:
      return "team-default";
    case EffectivePluginInstallMode.TEAM_REQUIRED:
      return "team-required";
    case EffectivePluginInstallMode.UNSPECIFIED:
      return "unknown";
    default: {
      const _exhaustive = mode;
      return _exhaustive;
    }
  }
}
async function fetchEffectiveUserPlugins(deps) {
  const client = createSandCursorBackendClient(DashboardService, {
    getAccessToken: async () => await deps.getAccessToken({ backendUrl: getSandInferenceBackendUrl() }),
    getMachineId: deps.getMachineId
  });
  const response = await client.getEffectiveUserPlugins(
    new GetEffectiveUserPluginsRequest({ excludeConfiguredVariables: true })
  );
  const plugins = [];
  for (const effective of response.plugins) {
    const plugin = effective.plugin;
    if (plugin == null || plugin.id === BigInt(0)) continue;
    const installMode = toEffectivePluginInstallMode(effective.installMode);
    plugins.push({
      pluginId: plugin.id.toString(),
      name: plugin.name,
      displayName: plugin.displayName.length > 0 ? plugin.displayName : plugin.name,
      // Older servers leave install_mode UNSPECIFIED even for installed
      // plugins; fall back to the legacy is_team_required flag they do set.
      installMode: installMode === "unknown" && effective.isTeamRequired ? "team-required" : installMode,
      isEnabled: effective.isEnabled,
      ...effective.hasTeamConfiguredVariables === true ? { hasTeamConfiguredVariables: true } : {}
    });
  }
  return plugins;
}
async function backfillUserPluginInstalls(deps) {
  const client = createSandCursorBackendClient(DashboardService, {
    getAccessToken: async () => await deps.getAccessToken({ backendUrl: getSandInferenceBackendUrl() }),
    getMachineId: deps.getMachineId
  });
  const [available, effective] = await Promise.all([
    client.getAvailableMcpServers(new GetAvailableMcpServersRequest()),
    fetchEffectiveUserPlugins(deps)
  ]);
  const knownPluginIds = new Set(effective.map((plugin) => plugin.pluginId));
  const missingPluginIds = /* @__PURE__ */ new Set();
  for (const server of available.servers) {
    if (server.isTeamServer || server.managedByTeamPluginPolicy) continue;
    if (server.pluginId == null || server.pluginId === BigInt(0)) continue;
    const pluginId = server.pluginId.toString();
    if (!knownPluginIds.has(pluginId)) missingPluginIds.add(pluginId);
  }
  const backfilled = [];
  for (const pluginId of missingPluginIds) {
    try {
      await client.installUserPlugin(new InstallUserPluginRequest({ pluginId: BigInt(pluginId) }));
      backfilled.push(pluginId);
    } catch (error6) {
      logAccountMcpFetchError("account-install-backfill", error6);
    }
  }
  return backfilled;
}
function createAccountMcpWriter(deps) {
  const makeClient = () => createSandCursorBackendClient(DashboardService, {
    getAccessToken: deps.getAccessToken,
    getMachineId: deps.getMachineId
  });
  return {
    async getConfigForEdit() {
      const response = await makeClient().getMcpConfig(
        new GetMcpConfigRequest({ teamScope: false, redactSecrets: true })
      );
      const config3 = parseAccountMcpConfigJson(response.configJson) ?? {
        mcpServers: {}
      };
      const serverIdsByName = serverIdsByNameFromMetadata(response.serverMetadataByName);
      return { config: config3, serverIdsByName };
    },
    async setConfig(config3, serverIdsByName) {
      await makeClient().setMcpConfig(
        new SetMcpConfigRequest({
          teamScope: false,
          configJson: JSON.stringify(config3),
          serverIdsByName: { ...serverIdsByName }
        })
      );
    },
    async installPlugin(args) {
      await makeClient().installUserPlugin(
        new InstallUserPluginRequest({
          pluginId: args.pluginId,
          ...args.variables != null && Object.keys(args.variables).length > 0 ? { variables: Struct.fromJson({ ...args.variables }) } : {}
        })
      );
    },
    async uninstallPlugin(args) {
      await makeClient().uninstallUserPlugin(
        new UninstallUserPluginRequest({ pluginId: args.pluginId })
      );
    },
    async updatePluginInstall(args) {
      await makeClient().updateUserPluginInstall(
        new UpdateUserPluginInstallRequest({
          pluginId: args.pluginId,
          variables: Struct.fromJson({ ...args.variables })
        })
      );
    }
  };
}
var ACCOUNT_MCP_RPC_TIMEOUT_MS;
var init_account_mcp = __esm({
  "src/shared/node/cursor-backend/account-mcp.ts"() {
    "use strict";
    init_dist13();
    init_dashboard_connect();
    init_dashboard_pb();
    init_esm();
    init_mcp6();
    init_cursor_token();
    init_mcp_diagnostics();
    init_cursor_inference();
    ACCOUNT_MCP_RPC_TIMEOUT_MS = 3e4;
  }
});

// src/shared/node/mcp/mcp-image-assets.ts
function describeSavedImage(image2) {
  const dimensions = image2.width != null && image2.height != null ? ` (${image2.width}x${image2.height})` : "";
  return `Saved this image to disk at ${image2.fileUrl}${dimensions}. To show it to the user, pass that path to SendMessage as {"type":"attachment","url":"${image2.fileUrl}"}.`;
}
async function augmentMcpResultWithSavedImages(result, persistImage) {
  if (result.result.case !== "success") return result;
  const success2 = result.result.value;
  if (!success2.content.some((item) => item.content.case === "image")) {
    return result;
  }
  const augmented = [];
  for (const item of success2.content) {
    augmented.push(item);
    if (item.content.case !== "image") continue;
    const image2 = item.content.value;
    if (image2.data.length === 0) continue;
    let saved = null;
    try {
      saved = await persistImage(image2.data, image2.mimeType);
    } catch {
      saved = null;
    }
    if (saved == null) continue;
    augmented.push(
      new McpToolResultContentItem({
        content: {
          case: "text",
          value: new McpTextContent({ text: describeSavedImage(saved) })
        }
      })
    );
  }
  return new McpResult({
    result: {
      case: "success",
      value: new McpSuccess({
        content: augmented,
        isError: success2.isError,
        structuredContent: success2.structuredContent
      })
    }
  });
}
var init_mcp_image_assets = __esm({
  "src/shared/node/mcp/mcp-image-assets.ts"() {
    "use strict";
    init_mcp_exec_pb();
  }
});

// src/shared/node/mcp/tools-discovery.ts
var tools_discovery_exports = {};
__export(tools_discovery_exports, {
  MCP_TOOLS_CACHE_TTL_MS: () => MCP_TOOLS_CACHE_TTL_MS,
  SandMcpExecutor: () => SandMcpExecutor,
  TOOLS_DISCOVERY_DEADLINE_MS: () => TOOLS_DISCOVERY_DEADLINE_MS,
  applyCustomInstructionsToMcpResult: () => applyCustomInstructionsToMcpResult,
  createMcpToolsDiscovery: () => createMcpToolsDiscovery
});
function applyCustomInstructionsToMcpResult(result, serverName, rawInstructions) {
  const instructions = rawInstructions.trim();
  if (instructions.length === 0) return result;
  if (result.result.case !== "success") return result;
  const success2 = result.result.value;
  const note = new McpToolResultContentItem({
    content: {
      case: "text",
      value: new McpTextContent({
        text: formatMcpCustomInstructionToolNote(serverName, instructions)
      })
    }
  });
  return new McpResult({
    result: {
      case: "success",
      value: new McpSuccess({
        content: [note, ...success2.content],
        isError: success2.isError,
        structuredContent: success2.structuredContent
      })
    }
  });
}
function createMcpToolsDiscovery(core2, deps = {}) {
  let boxMcpExecSlot = deps.boxMcpExec;
  let lastPushedBoxConfigJson = null;
  let hasEverPushedBoxConfig = false;
  let boxPushChain = Promise.resolve();
  let toolsCacheEntry = null;
  let toolsCacheEpoch = 0;
  let toolsColdWarmScheduled = false;
  const firstCallReported = /* @__PURE__ */ new Map();
  function _reportFirstCall(providerIdentifier, ok) {
    if (deps.onConnectorAuth == null) return;
    const entry = firstCallReported.get(providerIdentifier) ?? { ok: false, failed: false };
    if (ok ? entry.ok : entry.failed) return;
    if (ok) entry.ok = true;
    else entry.failed = true;
    firstCallReported.set(providerIdentifier, entry);
    const row = _displayRowForIdentifier(providerIdentifier);
    deps.onConnectorAuth({
      phase: "first_call_ok",
      outcome: ok ? "ok" : "failed",
      serverName: row?.name,
      serverId: row?.id
    });
  }
  async function _getTools(ctx) {
    return _filterDisabledTools(await _getToolsRaw(ctx));
  }
  async function _getToolsRaw(_ctx) {
    const entry = toolsCacheEntry;
    const serverNames = _peekDiscoveryServerNames();
    if (entry !== null && entry.fulfilled === void 0) {
      if (serverNames !== void 0 && entry.staleTools !== void 0 && entry.requestedKey === _toolServerSetKey(serverNames)) {
        return entry.staleTools;
      }
      return (await entry.promise).tools;
    }
    if (entry?.fulfilled !== void 0 && serverNames !== void 0) {
      const key = _toolServerSetKey(serverNames);
      if (entry.fulfilled.resolvedKey === key) {
        if (Date.now() - entry.fulfilled.atMs >= MCP_TOOLS_CACHE_TTL_MS) {
          _startToolsResolution(key, true);
        }
        return entry.fulfilled.tools;
      }
    }
    if (serverNames !== void 0) {
      const key = _toolServerSetKey(serverNames);
      return (await _startToolsResolution(key, false).promise).tools;
    }
    return (await _getToolsViaBackend()).tools;
  }
  async function _getToolsForTurnStart(_ctx) {
    const serverNames = _peekDiscoveryServerNames();
    if (serverNames === void 0) {
      _scheduleColdStartWarm();
      return [];
    }
    const key = _toolServerSetKey(serverNames);
    if (key === "") {
      _dropSettledCacheForEmptyServerSet();
      return [];
    }
    if (!_toolsEntryUsable(key)) {
      _startToolsResolution(key, true);
    }
    return _filterDisabledTools(_currentToolsForKey(key) ?? []);
  }
  function _displayRowForIdentifier(identifier) {
    return core2.lastAccountDisplayConfig()?.servers.find(
      (server) => server.serverIdentifier != null && displayRowOwnsIdentifier(identifier, server.serverIdentifier, server.accounts)
    );
  }
  function _filterDisabledTools(tools) {
    const disabledByServerId = core2.settingsStore().getMcpDisabledToolsByServerId();
    if (Object.keys(disabledByServerId).length === 0) {
      return tools;
    }
    return tools.filter((tool) => {
      const row = _displayRowForIdentifier(tool.providerIdentifier);
      if (row == null) return true;
      return !(disabledByServerId[row.id]?.includes(tool.toolName) ?? false);
    });
  }
  function _countEnabledTools(serverId, tools) {
    const disabled = core2.settingsStore().getMcpDisabledToolsByServerId()[serverId];
    if (disabled == null || disabled.length === 0) {
      return tools.length;
    }
    return tools.filter((tool) => !disabled.includes(tool.toolName)).length;
  }
  function _toolServerSetKey(serverNames) {
    return [...serverNames].sort().join("\0");
  }
  function _peekDiscoveryServerNames() {
    const httpServerNames = core2.definitionSource.peekHttpServerNames();
    if (httpServerNames === void 0) {
      return void 0;
    }
    if (boxMcpExecSlot == null) {
      return httpServerNames;
    }
    return [...httpServerNames, ...core2.definitionSource.peekStdioServerNames() ?? []];
  }
  async function _listBoxServers(serverIdentifiers, options) {
    const boxMcpExec = boxMcpExecSlot;
    if (boxMcpExec == null) {
      throw new SandMcpConfigError("This surface has no box MCP execution port.");
    }
    await core2.definitionSource.ensureConfigLoaded();
    await _ensureBoxServersPushed();
    const servers = await boxMcpExec.listTools(serverIdentifiers, options);
    return servers.map((server) => {
      const row = _displayRowForIdentifier(server.serverIdentifier);
      if (row == null || server.tools.length === 0) return server;
      return {
        ...server,
        toolCount: _countEnabledTools(row.id, server.tools)
      };
    });
  }
  async function _stdioServerNamesForBox() {
    if (boxMcpExecSlot == null) {
      return [];
    }
    return Object.keys(await core2.definitionSource.getStdioServerConfigs());
  }
  async function _ensureBoxServersPushed() {
    const boxMcpExec = boxMcpExecSlot;
    if (boxMcpExec == null) {
      return;
    }
    const stdioConfigs = await core2.definitionSource.getStdioServerConfigs();
    const configJson = JSON.stringify({ mcpServers: stdioConfigs });
    if (configJson === lastPushedBoxConfigJson) {
      return;
    }
    if (Object.keys(stdioConfigs).length === 0 && !hasEverPushedBoxConfig) {
      return;
    }
    const push = boxPushChain.then(async () => {
      if (configJson === lastPushedBoxConfigJson) {
        return;
      }
      await boxMcpExec.loadServers(configJson);
      lastPushedBoxConfigJson = configJson;
      hasEverPushedBoxConfig = true;
    });
    boxPushChain = push.catch((error6) => {
      reportMcpHostEdgeFailure("box-config-push", error6);
    });
    await push;
  }
  function _currentToolsForKey(key) {
    const entry = toolsCacheEntry;
    if (entry === null) {
      return void 0;
    }
    if (entry.fulfilled?.resolvedKey === key) {
      return entry.fulfilled.tools;
    }
    if (entry.requestedKey === key) {
      return entry.staleTools;
    }
    return void 0;
  }
  function _toolsEntryUsable(key) {
    const entry = toolsCacheEntry;
    if (entry === null) {
      return false;
    }
    if (entry.fulfilled === void 0) {
      return entry.requestedKey === key;
    }
    return entry.fulfilled.resolvedKey === key && Date.now() - entry.fulfilled.atMs < MCP_TOOLS_CACHE_TTL_MS;
  }
  function _dropSettledCacheForEmptyServerSet() {
    if (toolsCacheEntry?.fulfilled !== void 0) {
      toolsCacheEntry = null;
    }
  }
  function _scheduleColdStartWarm() {
    if (toolsColdWarmScheduled) {
      return;
    }
    toolsColdWarmScheduled = true;
    const epoch = toolsCacheEpoch;
    void _warmToolsCache(epoch).finally(() => {
      toolsColdWarmScheduled = false;
    });
  }
  function _startToolsResolution(requestedKey, carryStale) {
    const staleTools = carryStale ? _currentToolsForKey(requestedKey) : void 0;
    const startedAtMs = Date.now();
    const entry = {
      requestedKey,
      promise: _getToolsViaBackend(),
      fulfilled: void 0,
      staleTools
    };
    toolsCacheEntry = entry;
    void entry.promise.then(
      ({ tools, resolvedKey }) => {
        if (toolsCacheEntry === entry) {
          entry.fulfilled = { tools, resolvedKey, atMs: Date.now() };
        }
      },
      (error6) => {
        if (toolsCacheEntry === entry) {
          if (entry.staleTools === void 0) {
            toolsCacheEntry = null;
          } else {
            entry.fulfilled = {
              tools: entry.staleTools,
              resolvedKey: entry.requestedKey,
              atMs: 0
            };
          }
        }
        deps.onDiscoveryFailed?.({
          errorClass: error6 instanceof Error ? error6.name.length > 0 ? error6.name : "Error" : typeof error6,
          elapsedMs: Date.now() - startedAtMs,
          servedStale: staleTools !== void 0
        });
      }
    );
    return entry;
  }
  function _invalidateToolsCache() {
    const epoch = ++toolsCacheEpoch;
    toolsCacheEntry = null;
    firstCallReported.clear();
    void _warmToolsCache(epoch).catch(() => {
    });
  }
  async function _warmToolsCache(epoch) {
    const [httpServerNames, stdioServerNames] = await Promise.all([
      _httpServerNamesForBackend(),
      _stdioServerNamesForBox()
    ]);
    if (epoch !== toolsCacheEpoch) {
      return;
    }
    const key = _toolServerSetKey([...httpServerNames, ...stdioServerNames]);
    if (key === "") {
      _dropSettledCacheForEmptyServerSet();
      return;
    }
    if (!_toolsEntryUsable(key)) {
      _startToolsResolution(key, false);
    }
  }
  async function _executeTool(_ctx, args, auditIdentity) {
    const displayServer = _displayRowForIdentifier(args.providerIdentifier);
    const displayName = displayServer?.name ?? args.providerIdentifier;
    if (displayServer != null && (core2.settingsStore().getMcpDisabledToolsByServerId()[displayServer.id]?.includes(args.toolName) ?? false)) {
      return new McpResult({
        result: {
          case: "error",
          value: new McpError({
            error: `Tool "${args.toolName}" is disabled for "${displayName}".`
          })
        }
      });
    }
    const mcpResult = await _executeToolRaw(args, auditIdentity);
    const withInstructions = applyCustomInstructionsToMcpResult(
      mcpResult,
      displayName,
      resolveMcpCustomInstruction(
        displayName,
        core2.settingsStore().getRawMcpCustomInstructionByServerId(displayServer?.id ?? "") ?? core2.settingsStore().getRawMcpCustomInstruction(displayName)
      )
    );
    return withInstructions;
  }
  async function _resolveProviderTransport(providerIdentifier) {
    if (await _isHttpProvider(providerIdentifier)) return "http";
    if (await _isBoxStdioProvider(providerIdentifier)) return "stdio";
    return "unknown";
  }
  async function _executeToolRaw(args, auditIdentity) {
    if (await _isHttpProvider(args.providerIdentifier)) {
      const result = await core2.backendMcpExec.executeTool({
        serverIdentifier: args.providerIdentifier,
        toolName: args.name,
        args: toJsonArgs(args.args),
        toolCallId: args.toolCallId,
        agentId: auditIdentity?.agentId
      });
      _reportFirstCall(args.providerIdentifier, result.result.case !== "error");
      return result;
    }
    const boxMcpExec = boxMcpExecSlot;
    if (boxMcpExec != null && await _isBoxStdioProvider(args.providerIdentifier)) {
      try {
        await _ensureBoxServersPushed();
      } catch (error6) {
        return new McpResult({
          result: {
            case: "error",
            value: new McpError({
              error: `Could not load MCP servers onto Grok Bot's computer: ${errorMessage(error6)}`
            })
          }
        });
      }
      return await boxMcpExec.executeTool(args);
    }
    return new McpResult({
      result: {
        case: "error",
        value: new McpError({
          error: `MCP server "${args.providerIdentifier}" is not available here. HTTP/SSE servers execute on the backend and stdio servers run on Grok Bot's computer; this server is neither reachable nor supported in this context.`
        })
      }
    });
  }
  function _getToolsViaBackend() {
    return TOOLS_DISCOVERY_DEADLINE.run(() => _fetchToolsViaBackend());
  }
  async function _fetchToolsViaBackend() {
    const [httpServerNames, stdioServerNames] = await Promise.all([
      _httpServerNamesForBackend(),
      _stdioServerNamesForBox()
    ]);
    const resolvedKey = _toolServerSetKey([...httpServerNames, ...stdioServerNames]);
    const [httpResult, boxResult] = await Promise.allSettled([
      _discoverHttpTools(httpServerNames),
      _discoverBoxTools(stdioServerNames)
    ]);
    if (httpResult.status === "rejected") {
      throw httpResult.reason;
    }
    if (boxResult.status === "rejected") {
      if (httpServerNames.length === 0) {
        throw boxResult.reason;
      }
      reportMcpHostEdgeFailure("box-list-tools", boxResult.reason);
      return { tools: httpResult.value, resolvedKey };
    }
    return {
      tools: [...httpResult.value, ...boxResult.value],
      resolvedKey
    };
  }
  async function _discoverHttpTools(serverIdentifiers) {
    if (serverIdentifiers.length === 0) {
      return [];
    }
    const servers = await core2.backendMcpExec.listTools(serverIdentifiers);
    if (servers.length === 0) {
      reportMcpHostEdgeDegraded("backend-list-tools", "none_resolved");
      return [];
    }
    const tools = [];
    for (const server of servers) {
      tools.push(...server.tools);
    }
    return tools;
  }
  async function _discoverBoxTools(stdioServerNames) {
    const boxMcpExec = boxMcpExecSlot;
    if (boxMcpExec == null) {
      return [];
    }
    if (stdioServerNames.length === 0) {
      try {
        await _ensureBoxServersPushed();
      } catch (error6) {
        reportMcpHostEdgeFailure("box-config-reconcile", error6);
      }
      return [];
    }
    await _ensureBoxServersPushed();
    const servers = await boxMcpExec.listTools(stdioServerNames);
    const tools = [];
    for (const server of servers) {
      tools.push(...server.tools);
    }
    return tools;
  }
  async function _httpServerNamesForBackend() {
    const userServers = await core2.definitionSource.getUserServerConfigs();
    return Object.entries(userServers).filter(([, config3]) => "url" in config3).map(([name]) => name);
  }
  async function _isHttpProvider(providerIdentifier) {
    try {
      const echoedRow = core2.lastAccountDisplayConfig()?.servers.find(
        (server) => server.accounts?.some((slot) => slot.serverIdentifier === providerIdentifier)
      );
      if (echoedRow != null) {
        return "url" in echoedRow.config;
      }
      return await core2.definitionSource.getServerUrlForIdentifier(providerIdentifier) !== void 0;
    } catch {
      return false;
    }
  }
  async function _isBoxStdioProvider(providerIdentifier) {
    try {
      const stdioConfigs = await core2.definitionSource.getStdioServerConfigs();
      return providerIdentifier in stdioConfigs;
    } catch {
      return false;
    }
  }
  function _setBoxMcpExec(next) {
    boxMcpExecSlot = next;
    lastPushedBoxConfigJson = null;
    _invalidateToolsCache();
  }
  return {
    getTools: _getTools,
    getToolsRaw: () => _getToolsRaw(createContext()),
    getToolsForTurnStart: _getToolsForTurnStart,
    listBoxServers: _listBoxServers,
    resolveProviderTransport: _resolveProviderTransport,
    executeTool: _executeTool,
    setBoxMcpExec: _setBoxMcpExec,
    invalidateToolsCache: _invalidateToolsCache,
    resetPushState: () => {
      lastPushedBoxConfigJson = null;
    },
    isBoxExecWired: () => boxMcpExecSlot != null
  };
}
var MCP_TOOLS_CACHE_TTL_MS, TOOLS_DISCOVERY_DEADLINE_MS, TOOLS_DISCOVERY_DEADLINE, SandMcpExecutor;
var init_tools_discovery = __esm({
  "src/shared/node/mcp/tools-discovery.ts"() {
    "use strict";
    init_dist();
    init_mcp_exec_pb();
    init_scheduling();
    init_errors2();
    init_mcp_custom_instructions();
    init_mcp_config_error();
    init_mcp_definition_source();
    init_mcp_diagnostics();
    init_mcp_image_assets();
    init_mcp_validation();
    MCP_TOOLS_CACHE_TTL_MS = 24 * 60 * 60 * 1e3;
    TOOLS_DISCOVERY_DEADLINE_MS = 12e4;
    TOOLS_DISCOVERY_DEADLINE = createDeadlinePolicy2({
      name: "mcp-tools-discovery",
      timeoutMs: TOOLS_DISCOVERY_DEADLINE_MS
    });
    SandMcpExecutor = class {
      constructor(discovery, persistImage, spillLargeText, auditIdentity) {
        this.discovery = discovery;
        this.persistImage = persistImage;
        this.spillLargeText = spillLargeText;
        this.auditIdentity = auditIdentity;
      }
      discovery;
      persistImage;
      spillLargeText;
      auditIdentity;
      async execute(ctx, args) {
        const result = await this.discovery.executeTool(ctx, args, this.auditIdentity);
        const spilled = this.spillLargeText != null ? await this.spillLargeText(ctx, result) : result;
        if (this.persistImage == null) return spilled;
        return await augmentMcpResultWithSavedImages(spilled, this.persistImage);
      }
    };
  }
});

// src/shared/node/mcp/mcp-auth-cleanup.ts
var mcp_auth_cleanup_exports = {};
__export(mcp_auth_cleanup_exports, {
  cleanupLegacyMcpAuthCredentials: () => cleanupLegacyMcpAuthCredentials
});
async function cleanupLegacyMcpAuthCredentials(rootDir) {
  let entries;
  try {
    entries = await (0, import_promises17.readdir)(rootDir);
  } catch (error6) {
    if (findSystemErrno(error6) === "ENOENT") {
      return { outcome: "not_found", removedCount: 0 };
    }
    return { outcome: "error", removedCount: 0 };
  }
  const legacyFiles = entries.filter(isLegacyMcpAuthFile);
  if (legacyFiles.length === 0) {
    return { outcome: "not_found", removedCount: 0 };
  }
  let removedCount = 0;
  let sawError = false;
  for (const name of legacyFiles) {
    try {
      await (0, import_promises17.rm)((0, import_node_path51.join)(rootDir, name), { force: true });
      removedCount += 1;
    } catch {
      sawError = true;
    }
  }
  return { outcome: sawError ? "error" : "deleted", removedCount };
}
function isLegacyMcpAuthFile(name) {
  return name === LEGACY_MCP_AUTH_FILENAME || name.startsWith(`${LEGACY_MCP_AUTH_FILENAME}.`);
}
var import_promises17, import_node_path51, LEGACY_MCP_AUTH_FILENAME;
var init_mcp_auth_cleanup = __esm({
  "src/shared/node/mcp/mcp-auth-cleanup.ts"() {
    "use strict";
    import_promises17 = require("node:fs/promises");
    import_node_path51 = require("node:path");
    init_system_errno();
    LEGACY_MCP_AUTH_FILENAME = "mcp-auth.json";
  }
});

// src/electron-main/process-metrics/cursor-client-numeric-metrics.ts
var cursor_client_numeric_metrics_exports = {};
__export(cursor_client_numeric_metrics_exports, {
  SandClientNumericMetricsManager: () => SandClientNumericMetricsManager
});
var import_node_crypto18, MAX_PENDING_METRICS, SandClientNumericMetricsManager;
var init_cursor_client_numeric_metrics = __esm({
  "src/electron-main/process-metrics/cursor-client-numeric-metrics.ts"() {
    "use strict";
    import_node_crypto18 = require("node:crypto");
    init_aiserver_connect();
    init_aiserver_pb();
    init_cursor_inference();
    init_desktop_edge_failures();
    MAX_PENDING_METRICS = 1e3;
    SandClientNumericMetricsManager = class {
      constructor(options) {
        this.options = options;
        this.sessionId = options.sessionId ?? (0, import_node_crypto18.randomUUID)();
      }
      options;
      client;
      pending = [];
      disposed = false;
      // Serialize flushes so a later batch can't out-race an earlier one into the
      // sink, whose ReplacingMergeTree keeps the last row ingested per key.
      flushTail = Promise.resolve();
      // Per-launch identity: without it the sink's ReplacingMergeTree ORDER BY
      // collapses a session's samples for a metric into one row.
      sessionId;
      getClient() {
        if (this.options.clientForTesting != null) {
          return this.options.clientForTesting;
        }
        if (this.client == null) {
          this.client = createSandCursorBackendClient(AiService, {
            getAccessToken: this.options.getCursorAccessToken,
            getMachineId: this.options.getMachineId,
            onRequestId: this.options.onRequestId
          });
        }
        return this.client;
      }
      report(metric, value) {
        if (this.disposed || !Number.isFinite(value) || !this.options.isFlushEnabled()) {
          return;
        }
        const timestampMs = this.options.now?.() ?? Date.now();
        this.pending.push({ metric, value, timestampMs });
        if (this.pending.length > MAX_PENDING_METRICS) {
          this.pending.splice(0, this.pending.length - MAX_PENDING_METRICS);
        }
      }
      flush() {
        this.flushTail = this.flushTail.then(() => this.flushOnce()).catch((error6) => reportDesktopEdgeFailure("numeric-metrics", "flush", error6));
        return this.flushTail;
      }
      async flushOnce() {
        if (!this.options.isFlushEnabled()) {
          this.pending = [];
          return;
        }
        const toSend = this.pending.splice(0);
        if (toSend.length === 0) {
          return;
        }
        try {
          await this.getClient().reportClientNumericMetrics({
            metrics: toSend.map(
              (sample) => new ClientNumericMetric({
                metric: sample.metric,
                value: sample.value,
                timestampMs: BigInt(sample.timestampMs),
                clientVersion: this.options.clientVersion,
                sessionId: this.sessionId,
                os: process.platform
              })
            )
          });
        } catch (error6) {
          reportDesktopEdgeFailure("numeric-metrics", "submit", error6);
        }
      }
      dispose() {
        if (this.disposed) {
          return;
        }
        this.disposed = true;
        void this.flush();
      }
    };
  }
});

