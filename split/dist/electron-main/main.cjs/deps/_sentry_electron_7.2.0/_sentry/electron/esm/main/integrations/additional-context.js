// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+electron@7.2.0/node_modules/@sentry/electron/esm/main/integrations/additional-context.js
function getWindowsDeviceModelManufacturer() {
  return new Promise((resolve14) => {
    try {
      (0, import_node_child_process9.exec)('powershell -NoProfile "Get-CimInstance -ClassName Win32_ComputerSystem | ConvertTo-Json"', (error6, stdout) => {
        if (error6) {
          resolve14({});
        }
        try {
          const details = JSON.parse(stdout);
          if (details.Manufacturer || details.Model) {
            resolve14({
              manufacturer: details.Manufacturer,
              model: details.Model
            });
            return;
          }
        } catch (_2) {
        }
        resolve14({});
      });
    } catch (_2) {
      resolve14({});
    }
  });
}
function getMacOSDeviceModelManufacturer() {
  return new Promise((resolve14) => {
    try {
      (0, import_node_child_process9.exec)("system_profiler SPHardwareDataType -json", (error6, stdout) => {
        if (error6) {
          resolve14({});
        }
        try {
          const details = JSON.parse(stdout.trim());
          if (details.SPHardwareDataType?.[0]?.machine_model) {
            resolve14({
              manufacturer: "Apple",
              model: details.SPHardwareDataType[0].machine_model
            });
            return;
          }
        } catch (_2) {
        }
        resolve14({});
      });
    } catch (_2) {
      resolve14({});
    }
  });
}
function getDeviceModelManufacturer() {
  if (process.platform === "win32") {
    return getWindowsDeviceModelManufacturer();
  } else if (process.platform === "darwin") {
    return getMacOSDeviceModelManufacturer();
  }
  return Promise.resolve({});
}
var import_node_child_process9, import_electron13, DEFAULT_OPTIONS2, additionalContextIntegration;
var init_additional_context = __esm({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+electron@7.2.0/node_modules/@sentry/electron/esm/main/integrations/additional-context.js"() {
    import_node_child_process9 = require("node:child_process");
    init_esm22();
    import_electron13 = require("electron");
    init_merge2();
    DEFAULT_OPTIONS2 = {
      screen: true,
      deviceModelManufacturer: false
    };
    additionalContextIntegration = defineIntegration((userOptions = {}) => {
      const _lazyDeviceContext = {};
      let captureDeviceModelManufacturer = userOptions.deviceModelManufacturer;
      const options = {
        ...DEFAULT_OPTIONS2,
        ...userOptions
      };
      function setPrimaryDisplayInfo() {
        const display = import_electron13.screen.getPrimaryDisplay();
        const width = Math.floor(display.size.width * display.scaleFactor);
        const height = Math.floor(display.size.height * display.scaleFactor);
        _lazyDeviceContext.screen_density = display.scaleFactor;
        _lazyDeviceContext.screen_resolution = `${width}x${height}`;
      }
      async function setDeviceModelManufacturer() {
        const { manufacturer, model } = await getDeviceModelManufacturer();
        if (manufacturer || model) {
          _lazyDeviceContext.manufacturer = manufacturer;
          _lazyDeviceContext.model = model;
        }
      }
      return {
        name: "AdditionalContext",
        setup() {
          if (!options.screen) {
            return;
          }
          import_electron13.app.whenReady().then(() => {
            setPrimaryDisplayInfo();
            import_electron13.screen.on("display-metrics-changed", () => {
              setPrimaryDisplayInfo();
            });
          }, () => {
          });
        },
        processEvent: async (event) => {
          if (captureDeviceModelManufacturer) {
            captureDeviceModelManufacturer = false;
            await setDeviceModelManufacturer();
          }
          return mergeEvents(event, { contexts: { device: _lazyDeviceContext } });
        }
      };
    });
  }
});

