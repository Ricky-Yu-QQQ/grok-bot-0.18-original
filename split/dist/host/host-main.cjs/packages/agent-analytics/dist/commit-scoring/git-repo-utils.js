// ../packages/agent-analytics/dist/commit-scoring/git-repo-utils.js
function parseGitUrl2(urlString) {
  try {
    let normalizedUrl = urlString;
    if (urlString.includes("@") && !urlString.startsWith("http")) {
      if (!urlString.startsWith("ssh://")) {
        normalizedUrl = urlString.replace(/^([^@]+)@([^:]+):(.*)/, "ssh://$1@$2/$3");
      }
    }
    return new URL(normalizedUrl);
  } catch (_a21) {
    return null;
  }
}
function extractRepoNameFromGitUrl(upstreamURL) {
  if (!upstreamURL) {
    return void 0;
  }
  const normalizedUpstreamURL = upstreamURL.replace("https///", "https://").replace("http///", "http://");
  if (normalizedUpstreamURL.startsWith("gitlab-remote://")) {
    try {
      const url4 = new URL(normalizedUpstreamURL);
      const projectId = url4.searchParams.get("project");
      if (projectId) {
        if (projectId.includes("/")) {
          return projectId;
        }
        return void 0;
      }
    } catch (_a21) {
    }
  }
  const url3 = parseGitUrl2(normalizedUpstreamURL);
  if (!url3) {
    return void 0;
  }
  const hostname5 = url3.hostname.toLowerCase();
  const pathParts = url3.pathname.split("/").filter((p2) => p2.length > 0);
  if (pathParts.length > 0 && pathParts[pathParts.length - 1].endsWith(".git")) {
    pathParts[pathParts.length - 1] = pathParts[pathParts.length - 1].slice(0, -4);
  }
  const isAzureDevOpsHost = hostname5 === "dev.azure.com" || hostname5 === "ssh.dev.azure.com" || hostname5.endsWith(".visualstudio.com");
  if (isAzureDevOpsHost) {
    const azurePathParts = [...pathParts];
    if (hostname5 === "ssh.dev.azure.com" && azurePathParts.length > 0 && azurePathParts[0].toLowerCase() === "v3") {
      azurePathParts.shift();
    }
    const filteredAzurePathParts = azurePathParts.filter((part) => part.toLowerCase() !== "_git");
    return filteredAzurePathParts.length >= 1 ? filteredAzurePathParts.join("/") : void 0;
  }
  if (hostname5.includes("github") || hostname5.endsWith(".ghe.com")) {
    return pathParts.length >= 2 ? pathParts.slice(0, 2).join("/") : void 0;
  }
  if (hostname5.includes("gitlab")) {
    return pathParts.length >= 1 ? pathParts.join("/") : void 0;
  }
  if (hostname5.includes("bitbucket") || hostname5.includes("stash")) {
    if (pathParts.length >= 3 && pathParts[0].toLowerCase() === "scm") {
      return pathParts.slice(1, 3).join("/");
    }
    if (pathParts.length >= 2) {
      return pathParts.slice(0, 2).join("/");
    }
    return void 0;
  }
  const isGerritHost = hostname5.includes("gerrit");
  const hasGerritPath = pathParts.length > 0 && pathParts[0].toLowerCase() === "gerrit";
  if (isGerritHost || hasGerritPath) {
    const gerritPathParts = [...pathParts];
    if (hasGerritPath) {
      gerritPathParts.shift();
    }
    if (gerritPathParts.length > 0 && gerritPathParts[0].toLowerCase() === "a") {
      gerritPathParts.shift();
    }
    return gerritPathParts.length >= 1 ? gerritPathParts.join("/") : void 0;
  }
  if (pathParts.length >= 2) {
    return pathParts.slice(0, 2).join("/");
  }
  return void 0;
}

