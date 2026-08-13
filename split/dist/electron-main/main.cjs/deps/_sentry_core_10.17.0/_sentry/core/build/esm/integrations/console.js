// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+core@10.17.0/node_modules/@sentry/core/build/esm/integrations/console.js
function addConsoleBreadcrumb(level, args) {
  const breadcrumb = {
    category: "console",
    data: {
      arguments: args,
      logger: "console"
    },
    level: severityLevelFromString(level),
    message: formatConsoleArgs(args)
  };
  if (level === "assert") {
    if (args[0] === false) {
      const assertionArgs = args.slice(1);
      breadcrumb.message = assertionArgs.length > 0 ? `Assertion failed: ${formatConsoleArgs(assertionArgs)}` : "Assertion failed";
      breadcrumb.data.arguments = assertionArgs;
    } else {
      return;
    }
  }
  addBreadcrumb(breadcrumb, {
    input: args,
    level
  });
}
function formatConsoleArgs(values) {
  return "util" in GLOBAL_OBJ && typeof GLOBAL_OBJ.util.format === "function" ? GLOBAL_OBJ.util.format(...values) : safeJoin(values, " ");
}
var INTEGRATION_NAME5, consoleIntegration;
var init_console2 = __esm({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+core@10.17.0/node_modules/@sentry/core/build/esm/integrations/console.js"() {
    init_breadcrumbs();
    init_currentScopes();
    init_console();
    init_integration();
    init_debug_logger();
    init_severity();
    init_string2();
    init_worldwide();
    INTEGRATION_NAME5 = "Console";
    consoleIntegration = defineIntegration((options = {}) => {
      const levels = new Set(options.levels || CONSOLE_LEVELS);
      return {
        name: INTEGRATION_NAME5,
        setup(client) {
          addConsoleInstrumentationHandler(({ args, level }) => {
            if (getClient() !== client || !levels.has(level)) {
              return;
            }
            addConsoleBreadcrumb(level, args);
          });
        }
      };
    });
  }
});

