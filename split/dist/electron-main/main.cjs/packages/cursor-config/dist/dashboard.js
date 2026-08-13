// ../packages/cursor-config/dist/dashboard.js
var isDev, ONE_HOUR_MS;
var init_dashboard = __esm({
  "../packages/cursor-config/dist/dashboard.js"() {
    "use strict";
    init_esm16();
    init_auth();
    init_request();
    isDev = process.env.NODE_ENV === "development";
    ONE_HOUR_MS = 60 * 60 * 1e3;
  }
});

