// ../packages/local-exec/dist/services/extensibility/builtin-skills-sync-service.js
var logger24, INVENTORY_EMIT_INTERVAL_MS, SKILL_SYNC_GRACE_MS;
var init_builtin_skills_sync_service = __esm({
  "../packages/local-exec/dist/services/extensibility/builtin-skills-sync-service.js"() {
    "use strict";
    init_dist6();
    init_dist15();
    init_skill_discovery();
    init_skill_sync_manifest();
    logger24 = createLogger("builtin-skills-sync");
    INVENTORY_EMIT_INTERVAL_MS = 24 * 60 * 60 * 1e3;
    SKILL_SYNC_GRACE_MS = 3 * 24 * 60 * 60 * 1e3;
  }
});

