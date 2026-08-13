// ../packages/agent-exec/dist/readonly-resource-accessor.js
function createReadonlyShellPermissionDenied(errorMessage3, args) {
  var _a21, _b2;
  return new ShellPermissionDenied({
    command: (_a21 = args.command) !== null && _a21 !== void 0 ? _a21 : "",
    workingDirectory: (_b2 = args.workingDirectory) !== null && _b2 !== void 0 ? _b2 : "",
    error: errorMessage3,
    isReadonly: true
  });
}
function createReadonlyShellExecutor(errorMessage3) {
  return {
    execute(_ctx, args) {
      return __awaiter24(this, void 0, void 0, function* () {
        return new ShellResult({
          result: {
            case: "permissionDenied",
            value: createReadonlyShellPermissionDenied(errorMessage3, args)
          }
        });
      });
    }
  };
}
function createReadonlyShellStreamExecutor(errorMessage3) {
  return {
    execute(_ctx, args) {
      return __asyncGenerator12(this, arguments, function* execute_1() {
        yield yield __await12(new ShellStream({
          event: {
            case: "permissionDenied",
            value: createReadonlyShellPermissionDenied(errorMessage3, args)
          }
        }));
      });
    }
  };
}
function createReadonlyBackgroundShellExecutor(errorMessage3) {
  return {
    execute(_ctx, args) {
      return __awaiter24(this, void 0, void 0, function* () {
        return new BackgroundShellSpawnResult({
          result: {
            case: "permissionDenied",
            value: createReadonlyShellPermissionDenied(errorMessage3, args)
          }
        });
      });
    }
  };
}
function createReadonlyWriteExecutor(errorMessage3) {
  return {
    execute(_ctx, args) {
      return __awaiter24(this, void 0, void 0, function* () {
        return new WriteResult({
          result: {
            case: "permissionDenied",
            value: new WritePermissionDenied({
              path: args.path,
              error: errorMessage3,
              isReadonly: true
            })
          }
        });
      });
    }
  };
}
function createReadonlyDeleteExecutor(errorMessage3) {
  return {
    execute(_ctx, args) {
      return __awaiter24(this, void 0, void 0, function* () {
        return new DeleteResult({
          result: {
            case: "permissionDenied",
            value: new DeletePermissionDenied({
              path: args.path,
              clientVisibleError: errorMessage3,
              isReadonly: true
            })
          }
        });
      });
    }
  };
}
function createReadonlyMcpExecutor(errorMessage3) {
  return {
    execute(_ctx, args) {
      return __awaiter24(this, void 0, void 0, function* () {
        return new McpResult({
          result: {
            case: "permissionDenied",
            value: new McpPermissionDenied({
              error: `${errorMessage3} Tool: ${args.name}`,
              isReadonly: true
            })
          }
        });
      });
    }
  };
}
function createReadonlyWriteBackgroundShellStdinExecutor(errorMessage3) {
  return {
    execute(_ctx, _args) {
      return __awaiter24(this, void 0, void 0, function* () {
        return new WriteShellStdinResult({
          result: {
            case: "error",
            value: new WriteShellStdinError({
              error: errorMessage3
            })
          }
        });
      });
    }
  };
}
function buildReadonlyResourceEntries(args) {
  const localEntries = [
    [
      writeExecutorResource,
      createReadonlyWriteExecutor(args.errorMessage)
    ],
    [
      deleteExecutorResource,
      createReadonlyDeleteExecutor(args.errorMessage)
    ],
    [
      mcpExecutorResource,
      createReadonlyMcpExecutor(args.errorMessage)
    ]
  ];
  if (args.wrapShell) {
    localEntries.push([
      shellExecutorResource,
      createReadonlyShellExecutor(args.errorMessage)
    ], [
      shellStreamExecutorResource,
      createReadonlyShellStreamExecutor(args.errorMessage)
    ], [
      backgroundShellExecutorResource,
      createReadonlyBackgroundShellExecutor(args.errorMessage)
    ]);
  }
  if (args.includeWriteBackgroundShellStdin) {
    localEntries.push([
      writeBackgroundShellInputExecutorResource,
      createReadonlyWriteBackgroundShellStdinExecutor(args.errorMessage)
    ]);
  }
  return localEntries;
}
function createReadonlyResourceAccessor(baseAccessor, wrapShell) {
  return new CombinedResourceAccessor(baseAccessor, buildReadonlyResourceEntries({
    errorMessage: READONLY_WRITE_ERROR_MESSAGE,
    wrapShell,
    includeWriteBackgroundShellStdin: false
  }));
}
var __awaiter24, __await12, __asyncGenerator12, READONLY_WRITE_ERROR_MESSAGE;
var init_readonly_resource_accessor = __esm({
  "../packages/agent-exec/dist/readonly-resource-accessor.js"() {
    "use strict";
    init_background_shell_exec_pb();
    init_delete_exec_pb();
    init_mcp_exec_pb();
    init_shell_exec_pb();
    init_write_exec_pb();
    init_background_shell();
    init_delete();
    init_mcp2();
    init_resource_provider();
    init_shell();
    init_shell_stream();
    init_write();
    __awaiter24 = function(thisArg, _arguments, P2, generator) {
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
    __await12 = function(v2) {
      return this instanceof __await12 ? (this.v = v2, this) : new __await12(v2);
    };
    __asyncGenerator12 = function(thisArg, _arguments, generator) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var g2 = generator.apply(thisArg, _arguments || []), i, q2 = [];
      return i = Object.create((typeof AsyncIterator === "function" ? AsyncIterator : Object).prototype), verb("next"), verb("throw"), verb("return", awaitReturn), i[Symbol.asyncIterator] = function() {
        return this;
      }, i;
      function awaitReturn(f2) {
        return function(v2) {
          return Promise.resolve(v2).then(f2, reject2);
        };
      }
      function verb(n, f2) {
        if (g2[n]) {
          i[n] = function(v2) {
            return new Promise(function(a, b2) {
              q2.push([n, v2, a, b2]) > 1 || resume(n, v2);
            });
          };
          if (f2) i[n] = f2(i[n]);
        }
      }
      function resume(n, v2) {
        try {
          step(g2[n](v2));
        } catch (e) {
          settle(q2[0][3], e);
        }
      }
      function step(r) {
        r.value instanceof __await12 ? Promise.resolve(r.value.v).then(fulfill, reject2) : settle(q2[0][2], r);
      }
      function fulfill(value) {
        resume("next", value);
      }
      function reject2(value) {
        resume("throw", value);
      }
      function settle(f2, v2) {
        if (f2(v2), q2.shift(), q2.length) resume(q2[0][0], q2[0][1]);
      }
    };
    READONLY_WRITE_ERROR_MESSAGE = "This operation is not allowed in readonly mode. The subagent was launched with readonly: true, which restricts write operations.";
  }
});

