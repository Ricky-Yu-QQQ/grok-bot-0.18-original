// ../packages/agent-exec/dist/agent-store-conflict-notice.js
var __awaiter7, RemoteAgentStoreConflictNoticeStub, agentStoreConflictNoticeExecutorResource;
var init_agent_store_conflict_notice = __esm({
  "../packages/agent-exec/dist/agent-store-conflict-notice.js"() {
    "use strict";
    init_resource_provider();
    __awaiter7 = function(thisArg, _arguments, P2, generator) {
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
    RemoteAgentStoreConflictNoticeStub = class {
      execute(_ctx, args) {
        return __awaiter7(this, void 0, void 0, function* () {
          if (args.op === "ack") {
            return { kind: "acked", count: 0 };
          }
          if (args.op === "release") {
            return { kind: "released", count: 0 };
          }
          if (args.op === "noteDeferredEagerWrittenPaths") {
            return { kind: "noted", count: 0 };
          }
          return { kind: "not-applicable" };
        });
      }
    };
    agentStoreConflictNoticeExecutorResource = createResource((_remote) => new RemoteAgentStoreConflictNoticeStub(), (_implementation, _controlled) => {
    });
  }
});

