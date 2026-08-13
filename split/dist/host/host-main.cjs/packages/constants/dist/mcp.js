// ../packages/constants/dist/mcp.js
var GOOGLE_WORKSPACE_POLICY_BASE, MCP_OAUTH_PROVIDER_POLICIES, GOOGLE_WORKSPACE_MCP_HOSTS, MCP_OAUTH_EXTENSION_ID, MCP_OAUTH_RETURN_PATH, MCP_OAUTH_DESKTOP_RETURN_URL, MCP_OAUTH_LOOPBACK_CALLBACK_URL;
var init_mcp = __esm({
  "../packages/constants/dist/mcp.js"() {
    "use strict";
    GOOGLE_WORKSPACE_POLICY_BASE = {
      provider: "google-workspace",
      clientRegistration: "static",
      unauthenticatedConnect: true,
      rejectsCustomSchemeRedirects: true,
      authorizationParams: {
        access_type: "offline",
        prompt: "consent"
      }
    };
    MCP_OAUTH_PROVIDER_POLICIES = /* @__PURE__ */ new Map([
      [
        "gmailmcp.googleapis.com",
        Object.assign(Object.assign({}, GOOGLE_WORKSPACE_POLICY_BASE), { scopes: [
          "https://www.googleapis.com/auth/gmail.readonly",
          "https://www.googleapis.com/auth/gmail.compose",
          "https://www.googleapis.com/auth/gmail.modify"
        ] })
      ],
      [
        "drivemcp.googleapis.com",
        Object.assign(Object.assign({}, GOOGLE_WORKSPACE_POLICY_BASE), { scopes: [
          "https://www.googleapis.com/auth/drive.readonly",
          "https://www.googleapis.com/auth/drive.file"
        ] })
      ],
      [
        "calendarmcp.googleapis.com",
        Object.assign(Object.assign({}, GOOGLE_WORKSPACE_POLICY_BASE), { scopes: [
          "https://www.googleapis.com/auth/calendar.events",
          "https://www.googleapis.com/auth/calendar.calendarlist.readonly",
          "https://www.googleapis.com/auth/calendar.events.readonly",
          "https://www.googleapis.com/auth/calendar.events.freebusy"
        ] })
      ],
      [
        "docsmcp.googleapis.com",
        Object.assign(Object.assign({}, GOOGLE_WORKSPACE_POLICY_BASE), { scopes: ["https://www.googleapis.com/auth/documents"] })
      ],
      [
        "sheetsmcp.googleapis.com",
        Object.assign(Object.assign({}, GOOGLE_WORKSPACE_POLICY_BASE), { scopes: ["https://www.googleapis.com/auth/spreadsheets"] })
      ],
      [
        "slidesmcp.googleapis.com",
        Object.assign(Object.assign({}, GOOGLE_WORKSPACE_POLICY_BASE), { scopes: ["https://www.googleapis.com/auth/presentations"] })
      ]
    ]);
    GOOGLE_WORKSPACE_MCP_HOSTS = new Set([...MCP_OAUTH_PROVIDER_POLICIES].filter(([, policy]) => policy.provider === "google-workspace").map(([hostname5]) => hostname5));
    MCP_OAUTH_EXTENSION_ID = "anysphere.cursor-mcp";
    MCP_OAUTH_RETURN_PATH = "/oauth/return";
    MCP_OAUTH_DESKTOP_RETURN_URL = `cursor://${MCP_OAUTH_EXTENSION_ID}${MCP_OAUTH_RETURN_PATH}`;
    MCP_OAUTH_LOOPBACK_CALLBACK_URL = "http://localhost:8787/callback";
  }
});

