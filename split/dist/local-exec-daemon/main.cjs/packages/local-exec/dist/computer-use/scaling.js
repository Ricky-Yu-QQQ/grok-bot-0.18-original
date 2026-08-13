// ../packages/local-exec/dist/computer-use/scaling.js
var CoordinateScaler = class {
  constructor(config5) {
    this.config = config5;
    const displayRatio = config5.display.width / config5.display.height;
    const apiRatio = config5.api.width / config5.api.height;
    const ratioDiff = Math.abs(displayRatio - apiRatio);
    if (ratioDiff > 0.02) {
      throw new Error(`Aspect ratio mismatch: display=${displayRatio.toFixed(3)}, api=${apiRatio.toFixed(3)}`);
    }
    this.xScaleUp = config5.display.width / config5.api.width;
    this.yScaleUp = config5.display.height / config5.api.height;
    this.xScaleDown = config5.api.width / config5.display.width;
    this.yScaleDown = config5.api.height / config5.display.height;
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

