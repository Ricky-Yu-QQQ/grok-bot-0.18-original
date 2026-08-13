// ../packages/local-exec/dist/computer-use/x11-executor.js
var BUTTON_MAP, SCROLL_BUTTON;
var init_x11_executor = __esm({
  "../packages/local-exec/dist/computer-use/x11-executor.js"() {
    "use strict";
    init_computer_use_tool_pb();
    init_scaling();
    init_shell2();
    init_types7();
    BUTTON_MAP = {
      [MouseButton.UNSPECIFIED]: "1",
      // default to left
      [MouseButton.LEFT]: "1",
      [MouseButton.MIDDLE]: "2",
      [MouseButton.RIGHT]: "3",
      [MouseButton.BACK]: "8",
      [MouseButton.FORWARD]: "9"
    };
    SCROLL_BUTTON = {
      [ScrollDirection.UNSPECIFIED]: 5,
      // default to down
      [ScrollDirection.UP]: 4,
      [ScrollDirection.DOWN]: 5,
      [ScrollDirection.LEFT]: 6,
      [ScrollDirection.RIGHT]: 7
    };
  }
});

