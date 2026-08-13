// ../packages/agent-core/dist/conversation-actions/remote.js
var __awaiter42, logger27, NoopConversationActionReceiver;
var init_remote2 = __esm({
  "../packages/agent-core/dist/conversation-actions/remote.js"() {
    "use strict";
    init_dist6();
    __awaiter42 = function(thisArg, _arguments, P2, generator) {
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
    logger27 = createLogger("RemoteConversationActionManager");
    NoopConversationActionReceiver = class {
      pop(_ctx) {
        return __awaiter42(this, void 0, void 0, function* () {
          return void 0;
        });
      }
      peek(_ctx) {
        return __awaiter42(this, void 0, void 0, function* () {
          return void 0;
        });
      }
    };
  }
});

