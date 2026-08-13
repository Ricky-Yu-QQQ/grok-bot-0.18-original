// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+electron@7.2.0/node_modules/@sentry/electron/esm/main/merge.js
function removePrivateProperties(event) {
  delete event.sdkProcessingMetadata?.capturedSpanScope;
  delete event.sdkProcessingMetadata?.capturedSpanIsolationScope;
  for (const span of event.spans || []) {
    delete span.spanRecorder;
  }
}
function mergeEvents(defaults2, event) {
  removePrivateProperties(event);
  const newEvent = {
    ...defaults2,
    ...event,
    contexts: {
      ...defaults2.contexts,
      ...event.contexts,
      app: {
        ...defaults2.contexts?.app,
        ...event.contexts?.app
      },
      device: {
        ...defaults2.contexts?.device,
        ...event.contexts?.device
      }
    },
    tags: {
      ...defaults2.tags,
      ...event.tags
    },
    sdk: {
      ...defaults2.sdk,
      ...event.sdk
    }
  };
  if (defaults2.extra || event.extra) {
    newEvent.extra = {
      ...defaults2.extra,
      ...event.extra
    };
  }
  return newEvent;
}
var init_merge2 = __esm({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+electron@7.2.0/node_modules/@sentry/electron/esm/main/merge.js"() {
  }
});

