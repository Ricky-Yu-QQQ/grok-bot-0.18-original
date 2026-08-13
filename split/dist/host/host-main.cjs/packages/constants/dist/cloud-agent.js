// ../packages/constants/dist/cloud-agent.js
var ENV_SETUP_SKILL_ID, ENV_SETUP_MANAGED_SKILL_DIRECTORY, ENV_SETUP_MANAGED_SKILL_PATH, CLOUD_AGENT_SINGLE_REPO_WORKSPACE_ROOT, CLOUD_AGENT_ARTIFACTS_DIR;
var init_cloud_agent = __esm({
  "../packages/constants/dist/cloud-agent.js"() {
    "use strict";
    ENV_SETUP_SKILL_ID = "env-setup";
    ENV_SETUP_MANAGED_SKILL_DIRECTORY = `/.cursor/skills-cursor/${ENV_SETUP_SKILL_ID}/`;
    ENV_SETUP_MANAGED_SKILL_PATH = `${ENV_SETUP_MANAGED_SKILL_DIRECTORY}SKILL.md`;
    CLOUD_AGENT_SINGLE_REPO_WORKSPACE_ROOT = "/workspace";
    CLOUD_AGENT_ARTIFACTS_DIR = "/opt/cursor/artifacts/";
  }
});

