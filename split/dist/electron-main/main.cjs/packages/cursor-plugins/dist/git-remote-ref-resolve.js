// ../packages/cursor-plugins/dist/git-remote-ref-resolve.js
function parseResolvedCommitSha(stdout) {
  var _a4;
  var _b2;
  if (stdout === void 0 || stdout === "") {
    return void 0;
  }
  const shaLines = stdout.split(/\r?\n/).map((line) => {
    const [sha, refName] = line.split("	");
    if (!sha || !refName || !/^[0-9a-f]{40}$/i.test(sha)) {
      return void 0;
    }
    return { sha, refName };
  }).filter((line) => line !== void 0);
  if (shaLines.length === 0) {
    return void 0;
  }
  return (_b2 = (_a4 = shaLines.find((line) => line.refName.endsWith("^{}"))) === null || _a4 === void 0 ? void 0 : _a4.sha) !== null && _b2 !== void 0 ? _b2 : shaLines[0].sha;
}
function resolveExactRemoteNamedHexRef(gitUrl, ref, options) {
  return __awaiter15(this, void 0, void 0, function* () {
    var _a4;
    const { stdout } = yield execGitNonInteractive([
      "ls-remote",
      gitUrl,
      `refs/heads/${ref}`,
      `refs/tags/${ref}`,
      `refs/tags/${ref}^{}`
    ], {
      sshBatchMode: options === null || options === void 0 ? void 0 : options.sshBatchMode,
      extraGitConfig: options === null || options === void 0 ? void 0 : options.extraGitConfig,
      timeoutMs: options === null || options === void 0 ? void 0 : options.timeoutMs
    });
    return (_a4 = parseResolvedCommitSha(stdout)) === null || _a4 === void 0 ? void 0 : _a4.toLowerCase();
  });
}
function resolveGitRemoteRef(gitUrl, ref, options) {
  return __awaiter15(this, void 0, void 0, function* () {
    const r = ref.trim();
    if (FULL_SHA_REGEX.test(r)) {
      return { fullSha: r.toLowerCase() };
    }
    if (SHA_REF_REGEX.test(r)) {
      try {
        const namedRefSha = yield resolveExactRemoteNamedHexRef(gitUrl, r, options);
        if (namedRefSha) {
          return { fullSha: namedRefSha };
        }
      } catch (_a4) {
      }
      return { fullSha: r.toLowerCase() };
    }
    let stdout;
    try {
      if (r.toUpperCase() === "HEAD") {
        const result2 = yield execGitNonInteractive(["ls-remote", "--symref", gitUrl, "HEAD"], {
          sshBatchMode: options === null || options === void 0 ? void 0 : options.sshBatchMode,
          extraGitConfig: options === null || options === void 0 ? void 0 : options.extraGitConfig,
          timeoutMs: options === null || options === void 0 ? void 0 : options.timeoutMs
        });
        const commitSha2 = parseResolvedCommitSha(result2.stdout);
        if (!commitSha2) {
          throw new Error(`git ls-remote did not return a resolvable commit for HEAD (${gitUrl})`);
        }
        return {
          fullSha: commitSha2.toLowerCase(),
          headSymrefStdout: result2.stdout
        };
      }
      const result = yield execGitNonInteractive(["ls-remote", gitUrl, r], {
        sshBatchMode: options === null || options === void 0 ? void 0 : options.sshBatchMode,
        extraGitConfig: options === null || options === void 0 ? void 0 : options.extraGitConfig,
        timeoutMs: options === null || options === void 0 ? void 0 : options.timeoutMs
      });
      stdout = result.stdout;
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      const wrappedError = new Error(`Failed to resolve git ref "${r}" for ${gitUrl}: ${message}`);
      wrappedError.cause = err;
      throw wrappedError;
    }
    const commitSha = parseResolvedCommitSha(stdout);
    if (!commitSha) {
      throw new Error(`git ls-remote did not return a resolvable commit for ref "${r}" (${gitUrl})`);
    }
    return { fullSha: commitSha.toLowerCase() };
  });
}
var __awaiter15, SHA_REF_REGEX, FULL_SHA_REGEX;
var init_git_remote_ref_resolve = __esm({
  "../packages/cursor-plugins/dist/git-remote-ref-resolve.js"() {
    "use strict";
    init_git_subprocess_env();
    __awaiter15 = function(thisArg, _arguments, P2, generator) {
      function adopt(value) {
        return value instanceof P2 ? value : new P2(function(resolve14) {
          resolve14(value);
        });
      }
      return new (P2 || (P2 = Promise))(function(resolve14, reject3) {
        function fulfilled(value) {
          try {
            step(generator.next(value));
          } catch (e) {
            reject3(e);
          }
        }
        function rejected(value) {
          try {
            step(generator["throw"](value));
          } catch (e) {
            reject3(e);
          }
        }
        function step(result) {
          result.done ? resolve14(result.value) : adopt(result.value).then(fulfilled, rejected);
        }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
      });
    };
    SHA_REF_REGEX = /^[0-9a-f]{7,40}$/i;
    FULL_SHA_REGEX = /^[0-9a-f]{40}$/i;
  }
});

