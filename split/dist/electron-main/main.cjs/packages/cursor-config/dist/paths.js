// ../packages/cursor-config/dist/paths.js
var HASH_LENGTH, MAX_SOCKET_PATH_LENGTH, WINDOWS_SOCK_LENGTH, MAX_PREFIX_LENGTH_BEFORE_HASH, MAX_FULL_PATH_LENGTH;
var init_paths2 = __esm({
  "../packages/cursor-config/dist/paths.js"() {
    "use strict";
    HASH_LENGTH = 7;
    MAX_SOCKET_PATH_LENGTH = 104;
    WINDOWS_SOCK_LENGTH = "worker.sock".length;
    MAX_PREFIX_LENGTH_BEFORE_HASH = MAX_SOCKET_PATH_LENGTH - 1 - HASH_LENGTH - 1 - WINDOWS_SOCK_LENGTH;
    MAX_FULL_PATH_LENGTH = MAX_SOCKET_PATH_LENGTH - WINDOWS_SOCK_LENGTH - 1;
  }
});

