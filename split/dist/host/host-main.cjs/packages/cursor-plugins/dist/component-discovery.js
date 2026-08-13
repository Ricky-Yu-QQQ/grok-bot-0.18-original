// ../packages/cursor-plugins/dist/component-discovery.js
function toKebabCase(str3) {
  return str3.trim().toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9.-]/g, "");
}
function parseNameAndDescription(content) {
  var _a21, _b2;
  const frontmatterMatch = content.match(FRONTMATTER_REGEX);
  if (!frontmatterMatch) {
    return {};
  }
  try {
    const parsed = js_yaml_default.load(frontmatterMatch[1], {
      schema: js_yaml_default.JSON_SCHEMA
    });
    if (!parsed || typeof parsed !== "object") {
      return {};
    }
    const metadata = parsed.metadata !== null && typeof parsed.metadata === "object" ? parsed.metadata : void 0;
    const environments = normalizeEnvironmentList((_a21 = parsed.environments) !== null && _a21 !== void 0 ? _a21 : metadata === null || metadata === void 0 ? void 0 : metadata.environments);
    const disabledEnvironments = normalizeEnvironmentList((_b2 = parsed["disabled-environments"]) !== null && _b2 !== void 0 ? _b2 : metadata === null || metadata === void 0 ? void 0 : metadata.disabledEnvironments);
    return {
      disabledEnvironments,
      environments,
      name: typeof parsed.name === "string" ? parsed.name : void 0,
      description: typeof parsed.description === "string" ? parsed.description : void 0
    };
  } catch (_c2) {
    const raw = frontmatterMatch[1];
    const nameMatch = raw.match(/^name:\s*(.+)$/m);
    const descMatch = raw.match(/^description:\s*(.+)$/m);
    if (nameMatch || descMatch) {
      return {
        name: nameMatch ? nameMatch[1].trim() : void 0,
        description: descMatch ? descMatch[1].trim() : void 0
      };
    }
    return {};
  }
}
function normalizeEnvironmentList(value) {
  if (Array.isArray(value)) {
    const normalized = value.filter((entry) => typeof entry === "string" && entry.length > 0);
    return normalized.length === 0 ? void 0 : normalized;
  }
  if (typeof value === "string") {
    const normalized = value.split(",").map((entry) => entry.trim()).filter((entry) => entry.length > 0);
    return normalized.length === 0 ? void 0 : normalized;
  }
  return void 0;
}
function deriveNameFromPath(filePath) {
  const fileName = (0, import_node_path21.basename)(filePath);
  const baseName = fileName.replace(/\.(md|mdc|markdown|txt)$/i, "");
  return toKebabCase(baseName);
}
function deduplicateByName(components) {
  const seen = /* @__PURE__ */ new Set();
  const result = [];
  for (const component of components) {
    if (!seen.has(component.name)) {
      seen.add(component.name);
      result.push(component);
    }
  }
  return result;
}
var import_node_path21, __awaiter35, MARKDOWN_EXTENSIONS, COMMAND_EXTRA_EXTENSIONS, COMMAND_EXTENSIONS, FRONTMATTER_REGEX, EMPTY_METADATA_DESCRIPTION, PluginComponentDiscovery;
var init_component_discovery = __esm({
  "../packages/cursor-plugins/dist/component-discovery.js"() {
    "use strict";
    import_node_path21 = require("node:path");
    init_js_yaml();
    init_manifest_parser();
    init_mcp_parser();
    init_mcp_placeholder_variables();
    __awaiter35 = function(thisArg, _arguments, P2, generator) {
      function adopt(value) {
        return value instanceof P2 ? value : new P2(function(resolve30) {
          resolve30(value);
        });
      }
      return new (P2 || (P2 = Promise))(function(resolve30, reject2) {
        function fulfilled(value) {
          try {
            step(generator.next(value));
          } catch (e) {
            reject2(e);
          }
        }
        function rejected(value) {
          try {
            step(generator["throw"](value));
          } catch (e) {
            reject2(e);
          }
        }
        function step(result) {
          result.done ? resolve30(result.value) : adopt(result.value).then(fulfilled, rejected);
        }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
      });
    };
    MARKDOWN_EXTENSIONS = [".md", ".mdc", ".markdown"];
    COMMAND_EXTRA_EXTENSIONS = [".txt"];
    COMMAND_EXTENSIONS = [
      ...MARKDOWN_EXTENSIONS,
      ...COMMAND_EXTRA_EXTENSIONS
    ];
    FRONTMATTER_REGEX = /^---\s*\n([\s\S]*?)\n---/;
    EMPTY_METADATA_DESCRIPTION = "";
    PluginComponentDiscovery = class {
      constructor(fetcher) {
        this.fetcher = fetcher;
      }
      discoverComponents() {
        return __awaiter35(this, arguments, void 0, function* (options2 = {}) {
          var _a21, _b2;
          const basePath = (_a21 = options2.basePath) !== null && _a21 !== void 0 ? _a21 : "";
          const basePrefix = basePath ? `${basePath}/` : "";
          const metadataOnly = (_b2 = options2.metadataOnly) !== null && _b2 !== void 0 ? _b2 : false;
          const manifest = options2.manifest;
          let rootContents;
          try {
            rootContents = yield this.fetcher.listDirectory(basePath);
          } catch (_c2) {
            rootContents = [];
          }
          const folderNames = new Set(rootContents.filter((item) => item.type === "dir").map((item) => item.name.toLowerCase()));
          const presentMcpConfigFiles = PLUGIN_MCP_CONFIG_FILE_NAMES.filter((name17) => rootContents.some((item) => item.type === "file" && item.name === name17));
          const hasRootSkillMd = rootContents.some((item) => item.type === "file" && item.name === "SKILL.md");
          const [rootSkill, skillsFromManifestOrFolder, agents, hooks, commands, rules, mcpServers] = yield Promise.all([
            // Root-level SKILL.md (only if no manifest.skills defined)
            hasRootSkillMd && (manifest === null || manifest === void 0 ? void 0 : manifest.skills) === void 0 ? this.discoverRootSkill(basePrefix, metadataOnly) : Promise.resolve(null),
            // Skills: manifest paths or folder discovery
            (manifest === null || manifest === void 0 ? void 0 : manifest.skills) !== void 0 ? this.discoverFromManifestPaths(basePrefix, manifest.skills, true, MARKDOWN_EXTENSIONS, metadataOnly) : folderNames.has("skills") ? this.discoverSkills(`${basePrefix}skills`, metadataOnly) : Promise.resolve([]),
            // Agents: manifest paths or folder discovery
            (manifest === null || manifest === void 0 ? void 0 : manifest.agents) !== void 0 ? this.discoverFromManifestPaths(basePrefix, manifest.agents, false, MARKDOWN_EXTENSIONS, metadataOnly) : folderNames.has("agents") ? this.discoverMarkdownComponents(`${basePrefix}agents`, MARKDOWN_EXTENSIONS, metadataOnly) : Promise.resolve([]),
            // Hooks: manifest or folder discovery
            (manifest === null || manifest === void 0 ? void 0 : manifest.hooks) !== void 0 ? this.discoverHooksFromManifest(basePrefix, manifest.hooks, metadataOnly) : folderNames.has("hooks") ? this.discoverHooksFromJson(`${basePrefix}hooks/hooks.json`, metadataOnly) : Promise.resolve([]),
            // Commands: manifest paths or folder discovery (also accepts .txt files)
            (manifest === null || manifest === void 0 ? void 0 : manifest.commands) !== void 0 ? this.discoverFromManifestPaths(basePrefix, manifest.commands, false, COMMAND_EXTENSIONS, metadataOnly) : folderNames.has("commands") ? this.discoverMarkdownComponents(`${basePrefix}commands`, COMMAND_EXTENSIONS, metadataOnly) : Promise.resolve([]),
            // Rules: manifest paths or folder discovery
            (manifest === null || manifest === void 0 ? void 0 : manifest.rules) !== void 0 ? this.discoverFromManifestPaths(basePrefix, manifest.rules, false, MARKDOWN_EXTENSIONS, metadataOnly) : folderNames.has("rules") ? this.discoverMarkdownComponents(`${basePrefix}rules`, MARKDOWN_EXTENSIONS, metadataOnly) : Promise.resolve([]),
            // MCP servers: default config files present in the plugin root plus the
            // manifest's declared `mcpServers` location, via the shared resolver.
            this.discoverMcpServers(basePrefix, manifest === null || manifest === void 0 ? void 0 : manifest.mcpServers, presentMcpConfigFiles)
          ]);
          const combinedSkills = rootSkill ? [rootSkill, ...skillsFromManifestOrFolder] : skillsFromManifestOrFolder;
          return {
            skills: deduplicateByName(combinedSkills),
            agents: deduplicateByName(agents),
            hooks,
            commands: deduplicateByName(commands),
            rules: deduplicateByName(rules),
            mcpServers: mcpServers.servers,
            mcpVariables: mcpServers.variables
          };
        });
      }
      discoverHooksFromJson(hooksJsonPath_1) {
        return __awaiter35(this, arguments, void 0, function* (hooksJsonPath, metadataOnly = false) {
          try {
            const exists = yield this.fetcher.fileExists(hooksJsonPath);
            if (!exists) {
              return [];
            }
            const { content } = yield this.fetcher.fetchFile(hooksJsonPath);
            const config3 = JSON.parse(content);
            if (!config3.hooks || typeof config3.hooks !== "object" || Array.isArray(config3.hooks)) {
              return [];
            }
            const hookNames = Object.keys(config3.hooks);
            return hookNames.map((name17) => ({
              name: toKebabCase(name17),
              path: hooksJsonPath,
              description: metadataOnly ? EMPTY_METADATA_DESCRIPTION : `Hook: ${name17}`
            }));
          } catch (_a21) {
            return [];
          }
        });
      }
      /**
       * Discover hooks from manifest definition (can be string path or inline object)
       */
      discoverHooksFromManifest(basePrefix_1, hooksConfig_1) {
        return __awaiter35(this, arguments, void 0, function* (basePrefix, hooksConfig, metadataOnly = false) {
          var _a21;
          if (typeof hooksConfig === "string") {
            if (!isPathSafe(hooksConfig)) {
              return [];
            }
            const fullPath = `${basePrefix}${hooksConfig.replace(/^\.\//, "")}`;
            if (fullPath.endsWith(".json")) {
              return this.discoverHooksFromJson(fullPath, metadataOnly);
            }
            return this.discoverHooksFromJson(`${fullPath}/hooks.json`, metadataOnly);
          }
          const hooks = (_a21 = hooksConfig.hooks) !== null && _a21 !== void 0 ? _a21 : hooksConfig;
          if (!hooks || typeof hooks !== "object" || Array.isArray(hooks)) {
            return [];
          }
          const hookNames = Object.keys(hooks);
          return hookNames.map((name17) => ({
            name: toKebabCase(name17),
            path: "manifest",
            description: metadataOnly ? EMPTY_METADATA_DESCRIPTION : `Hook: ${name17}`
          }));
        });
      }
      /**
       * Discover components from manifest-defined paths.
       * - If paths is a string, treat as directory and discover all matching files
       * - If paths is an array, treat as explicit paths (directories for skills, files for others)
       * - For skills (isSkillDir=true), look for SKILL.md in each directory
       * - `extensions` controls which file extensions are accepted (defaults to MARKDOWN_EXTENSIONS)
       */
      discoverFromManifestPaths(basePrefix_1, paths_1) {
        return __awaiter35(this, arguments, void 0, function* (basePrefix, paths, isSkillDir = false, extensions = MARKDOWN_EXTENSIONS, metadataOnly = false) {
          var _a21, _b2;
          if (typeof paths === "string") {
            if (!isPathSafe(paths)) {
              return [];
            }
            const dirPath = `${basePrefix}${paths.replace(/^\.\//, "")}`.replace(/\/$/, "");
            if (isSkillDir) {
              return this.discoverSkills(dirPath, metadataOnly);
            }
            return this.discoverMarkdownComponents(dirPath, extensions, metadataOnly);
          }
          const results = [];
          for (const itemPath of paths) {
            try {
              if (!isPathSafe(itemPath)) {
                continue;
              }
              const fullPath = `${basePrefix}${itemPath.replace(/^\.\//, "")}`;
              if (isSkillDir) {
                const skillMdPath = fullPath.endsWith("SKILL.md") ? fullPath : `${fullPath.replace(/\/$/, "")}/SKILL.md`;
                const exists = yield this.fetcher.fileExists(skillMdPath);
                if (!exists) {
                  const dirPath2 = fullPath.replace(/\/$/, "");
                  const discovered = yield this.discoverSkills(dirPath2, metadataOnly);
                  results.push(...discovered);
                  continue;
                }
                const dirPath = fullPath.endsWith("SKILL.md") ? fullPath.slice(0, -"SKILL.md".length).replace(/\/$/, "") : fullPath;
                let finalName = deriveNameFromPath(dirPath);
                let description3 = metadataOnly ? EMPTY_METADATA_DESCRIPTION : void 0;
                if (!metadataOnly) {
                  const { content } = yield this.fetcher.fetchFile(skillMdPath);
                  const parsed = parseNameAndDescription(content);
                  finalName = (_a21 = parsed.name) !== null && _a21 !== void 0 ? _a21 : finalName;
                  description3 = parsed.description;
                  if (finalName) {
                    const component = {
                      disabledEnvironments: parsed.disabledEnvironments,
                      environments: parsed.environments,
                      name: toKebabCase(finalName),
                      path: skillMdPath
                    };
                    if (description3 !== void 0) {
                      component.description = description3;
                    }
                    results.push(component);
                  }
                  continue;
                }
                if (finalName) {
                  const component = {
                    name: toKebabCase(finalName),
                    path: skillMdPath
                  };
                  if (description3 !== void 0) {
                    component.description = description3;
                  }
                  results.push(component);
                }
              } else {
                const exists = yield this.fetcher.fileExists(fullPath);
                if (!exists) {
                  continue;
                }
                let finalName = deriveNameFromPath(fullPath);
                let description3 = metadataOnly ? EMPTY_METADATA_DESCRIPTION : void 0;
                if (!metadataOnly) {
                  const { content } = yield this.fetcher.fetchFile(fullPath);
                  const parsed = parseNameAndDescription(content);
                  finalName = (_b2 = parsed.name) !== null && _b2 !== void 0 ? _b2 : finalName;
                  description3 = parsed.description;
                }
                if (finalName) {
                  const component = {
                    name: toKebabCase(finalName),
                    path: fullPath
                  };
                  if (description3 !== void 0) {
                    component.description = description3;
                  }
                  results.push(component);
                }
              }
            } catch (_c2) {
            }
          }
          return results;
        });
      }
      discoverMarkdownComponents(folderPath_1) {
        return __awaiter35(this, arguments, void 0, function* (folderPath, extensions = MARKDOWN_EXTENSIONS, metadataOnly = false, visitedRealDirPaths = /* @__PURE__ */ new Set()) {
          let contents;
          try {
            contents = yield this.fetcher.listDirectory(folderPath, visitedRealDirPaths);
          } catch (_a21) {
            return [];
          }
          const matchingFiles = contents.filter((item) => item.type === "file" && extensions.some((ext2) => item.name.endsWith(ext2)));
          const subdirs = contents.filter((item) => item.type === "dir");
          const [fileResults, subdirResults] = yield Promise.all([
            Promise.all(matchingFiles.map((file2) => __awaiter35(this, void 0, void 0, function* () {
              try {
                let finalName = deriveNameFromPath(file2.name);
                let description3 = metadataOnly ? EMPTY_METADATA_DESCRIPTION : void 0;
                if (!metadataOnly) {
                  const { content } = yield this.fetcher.fetchFile(file2.path);
                  const parsed = parseNameAndDescription(content);
                  finalName = parsed.name ? toKebabCase(parsed.name) : finalName;
                  description3 = parsed.description;
                }
                if (!finalName) {
                  return null;
                }
                const component = {
                  name: finalName,
                  path: file2.path
                };
                if (description3 !== void 0) {
                  component.description = description3;
                }
                return component;
              } catch (_a21) {
                return null;
              }
            }))),
            // Recurse into subdirectories to find nested files
            Promise.all(subdirs.map((dir) => this.discoverMarkdownComponents(dir.path, extensions, metadataOnly, visitedRealDirPaths)))
          ]);
          return [
            ...fileResults.filter((r) => r !== null),
            ...subdirResults.flat()
          ];
        });
      }
      /**
       * Discover a root-level SKILL.md file (when the plugin itself is a skill)
       */
      discoverRootSkill(basePrefix_1) {
        return __awaiter35(this, arguments, void 0, function* (basePrefix, metadataOnly = false) {
          try {
            const skillMdPath = `${basePrefix}SKILL.md`;
            const dirName = (0, import_node_path21.basename)(basePrefix.replace(/[\\/]+$/, ""));
            let finalName = metadataOnly ? toKebabCase(dirName || deriveNameFromPath(skillMdPath)) : toKebabCase(dirName);
            let description3 = metadataOnly ? EMPTY_METADATA_DESCRIPTION : void 0;
            if (!metadataOnly) {
              const { content } = yield this.fetcher.fetchFile(skillMdPath);
              const parsed = parseNameAndDescription(content);
              finalName = parsed.name ? toKebabCase(parsed.name) : finalName;
              description3 = parsed.description;
              if (!finalName) {
                return null;
              }
              const component = {
                disabledEnvironments: parsed.disabledEnvironments,
                environments: parsed.environments,
                name: finalName,
                path: skillMdPath
              };
              if (description3 !== void 0) {
                component.description = description3;
              }
              return component;
            }
            if (!finalName) {
              return null;
            }
            return Object.assign({ name: finalName, path: skillMdPath }, description3 !== void 0 ? { description: description3 } : {});
          } catch (_a21) {
            return null;
          }
        });
      }
      discoverSkills(skillsPath_1) {
        return __awaiter35(this, arguments, void 0, function* (skillsPath, metadataOnly = false) {
          let contents;
          try {
            contents = yield this.fetcher.listDirectory(skillsPath);
          } catch (_a21) {
            return [];
          }
          const skillDirs = contents.filter((item) => item.type === "dir");
          const results = yield Promise.all(skillDirs.map((dir) => __awaiter35(this, void 0, void 0, function* () {
            try {
              const skillMdPath = `${dir.path}/SKILL.md`;
              const exists = yield this.fetcher.fileExists(skillMdPath);
              if (!exists) {
                return null;
              }
              if (metadataOnly) {
                const finalName2 = toKebabCase(dir.name);
                if (!finalName2) {
                  return null;
                }
                return {
                  name: finalName2,
                  path: skillMdPath,
                  description: EMPTY_METADATA_DESCRIPTION
                };
              }
              const { content } = yield this.fetcher.fetchFile(skillMdPath);
              const parsed = parseNameAndDescription(content);
              const finalName = parsed.name ? toKebabCase(parsed.name) : toKebabCase(dir.name);
              if (!finalName) {
                return null;
              }
              const component = {
                disabledEnvironments: parsed.disabledEnvironments,
                environments: parsed.environments,
                name: finalName,
                path: skillMdPath
              };
              if (parsed.description !== void 0) {
                component.description = parsed.description;
              }
              return component;
            } catch (_a21) {
              return null;
            }
          })));
          return results.filter((r) => r !== null);
        });
      }
      /**
       * Discover MCP servers from the default config files (.mcp.json / mcp.json)
       * and the manifest's declared `mcpServers` location, via the shared resolver.
       * Returns one descriptor per server (name + defining source path), plus the
       * `${VAR}` placeholders the config leaves unresolved. Default config files
       * take precedence over the manifest on name conflicts, matching legacy
       * indexing behavior.
       */
      discoverMcpServers(basePrefix, manifestMcpServers, presentMcpConfigFiles) {
        return __awaiter35(this, void 0, void 0, function* () {
          const fetched = /* @__PURE__ */ new Map();
          const readFileContent = (relativePath) => __awaiter35(this, void 0, void 0, function* () {
            const cached3 = fetched.get(relativePath);
            if (cached3 !== void 0) {
              return cached3;
            }
            const pending = this.fetcher.fetchFile(`${basePrefix}${relativePath}`).then(({ content }) => content).catch(() => null);
            fetched.set(relativePath, pending);
            return pending;
          });
          const resolveWith = (manifestPrecedence) => __awaiter35(this, void 0, void 0, function* () {
            return resolvePluginMcpConfigFromReader(readFileContent, manifestMcpServers, manifestMcpServers !== void 0 ? "manifest" : void 0, {
              // Only probe default config files known to exist (from the directory
              // listing) to avoid speculative reads of absent files.
              fallbackFileNames: presentMcpConfigFiles,
              manifestPrecedence,
              toSourcePath: (relativePath) => `${basePrefix}${relativePath}`,
              // Discovery only needs server names; never expand placeholders
              // against the server's process.env or an empty plugin root during
              // indexing.
              parserOptions: { skipExpansion: true }
            });
          });
          const resolved = yield resolveWith("fill");
          if ((resolved === null || resolved === void 0 ? void 0 : resolved.mcpServers) === void 0) {
            return { servers: [], variables: void 0 };
          }
          const runtimeResolved = manifestMcpServers === void 0 ? resolved : yield resolveWith("override");
          return {
            servers: Object.keys(resolved.mcpServers).map((name17) => {
              var _a21;
              var _b2;
              return {
                name: toKebabCase(name17),
                path: (_b2 = (_a21 = resolved.mcpServerSourcePaths) === null || _a21 === void 0 ? void 0 : _a21[name17]) !== null && _b2 !== void 0 ? _b2 : "manifest"
              };
            }),
            // `skipExpansion` above keeps `${VAR}` intact, so the config still shows
            // which values it expects the installer to supply.
            variables: inferMcpPlaceholderVariables(runtimeResolved !== null && runtimeResolved !== void 0 ? runtimeResolved : resolved)
          };
        });
      }
    };
  }
});

