// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+electron@7.2.0/node_modules/@sentry/electron/esm/main/integrations/gpu-context.js
function gpuDeviceToGpuContext(device) {
  return {
    name: device.deviceString || "GPU",
    active: device.active,
    id: `0x${device.deviceId.toString(16).padStart(4, "0")}`,
    vendor_id: `0x${device.vendorId.toString(16).padStart(4, "0")}`,
    vendor_name: device.vendorString,
    driver_version: device.driverVersion
  };
}
var import_electron20, gpuContextIntegration;
var init_gpu_context = __esm({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+electron@7.2.0/node_modules/@sentry/electron/esm/main/integrations/gpu-context.js"() {
    init_esm22();
    import_electron20 = require("electron");
    gpuContextIntegration = defineIntegration((options = { infoLevel: "basic" }) => {
      let gpuContexts;
      return {
        name: "GpuContext",
        processEvent: async (event) => {
          if (gpuContexts === void 0) {
            const result = await import_electron20.app.getGPUInfo(options.infoLevel);
            gpuContexts = result.gpuDevice.map(gpuDeviceToGpuContext);
          }
          if (gpuContexts.length === 1) {
            event.contexts = { ...event.contexts, gpu: gpuContexts[0] };
          } else if (gpuContexts.length > 1) {
            event.contexts = { ...event.contexts };
            for (let i = 0; i < gpuContexts.length; i++) {
              const gpuContext = gpuContexts[i];
              gpuContext.type = "gpu";
              event.contexts[`gpu_${i + 1}`] = gpuContext;
            }
          }
          return event;
        }
      };
    });
  }
});

