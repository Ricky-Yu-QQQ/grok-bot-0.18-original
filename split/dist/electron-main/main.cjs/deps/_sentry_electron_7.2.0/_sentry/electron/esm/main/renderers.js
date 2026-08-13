// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+electron@7.2.0/node_modules/@sentry/electron/esm/main/renderers.js
function trackRendererProperties() {
  if (RENDERERS) {
    return;
  }
  const renderers = RENDERERS = /* @__PURE__ */ new Map();
  function updateUrl(id, url3) {
    const state = renderers.get(id) || { id };
    state.url = normalizeUrlToBase(url3, import_electron.app.getAppPath());
    renderers.set(id, state);
  }
  function updateTitle(id, title) {
    const state = renderers.get(id) || { id };
    state.title = title;
    renderers.set(id, state);
  }
  import_electron.app.on("web-contents-created", (_2, contents) => {
    const id = contents.id;
    contents.on("did-navigate", (_3, url3) => updateUrl(id, url3));
    contents.on("did-navigate-in-page", (_3, url3) => updateUrl(id, url3));
    contents.on("page-title-updated", (_3, title) => updateTitle(id, title));
    contents.on("destroyed", () => {
      setTimeout(() => {
        renderers.delete(id);
      }, 5e3);
    });
  });
}
function getRendererProperties(id) {
  return RENDERERS?.get(id);
}
var import_electron, RENDERERS;
var init_renderers = __esm({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+electron@7.2.0/node_modules/@sentry/electron/esm/main/renderers.js"() {
    init_esm22();
    import_electron = require("electron");
  }
});

