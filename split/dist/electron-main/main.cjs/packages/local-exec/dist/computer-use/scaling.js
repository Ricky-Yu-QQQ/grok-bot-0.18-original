// ../packages/local-exec/dist/computer-use/scaling.js
var CoordinateScaler;
var init_scaling = __esm({
  "../packages/local-exec/dist/computer-use/scaling.js"() {
    "use strict";
    CoordinateScaler = class {
      constructor(config3) {
        this.config = config3;
        const displayRatio = config3.display.width / config3.display.height;
        const apiRatio = config3.api.width / config3.api.height;
        const ratioDiff = Math.abs(displayRatio - apiRatio);
        if (ratioDiff > 0.02) {
          throw new Error(`Aspect ratio mismatch: display=${displayRatio.toFixed(3)}, api=${apiRatio.toFixed(3)}`);
        }
        this.xScaleUp = config3.display.width / config3.api.width;
        this.yScaleUp = config3.display.height / config3.api.height;
        this.xScaleDown = config3.api.width / config3.display.width;
        this.yScaleDown = config3.api.height / config3.display.height;
      }
      /**
       * Scale from API coordinates to display coordinates.
       * Used when executing mouse actions.
       */
      apiToDisplay(x, y) {
        return {
          x: Math.round(x * this.xScaleUp),
          y: Math.round(y * this.yScaleUp)
        };
      }
      /**
       * Scale from display coordinates to API coordinates.
       * Used when reporting cursor position.
       */
      displayToApi(x, y) {
        return {
          x: Math.round(x * this.xScaleDown),
          y: Math.round(y * this.yScaleDown)
        };
      }
      get apiWidth() {
        return this.config.api.width;
      }
      get apiHeight() {
        return this.config.api.height;
      }
      get displayWidth() {
        return this.config.display.width;
      }
      get displayHeight() {
        return this.config.display.height;
      }
    };
  }
});

