# Verification chain

Everything in this repo reproduces byte-for-byte from the official installers. Hash chain:

| Layer | Artifact | SHA-256 |
|---|---|---|
| Official installer (macOS arm64) | `Grok_Bot_0.18.0.dmg` | `a253ccd8aab01e083f9812a0264354c5034d8ba7f0610bbb557e82ae77d203eb` |
| Official installer (Windows x64) | `Grok_Bot_0.18.0_Setup.exe` | `464079a15ef5fa8b61ccea8fffcc78f63cfcf6df65fb0ad5e725d8b95f7e437e` |
| app.asar (from macOS DMG) | `app.asar` | `6665408168466f9cacc6087e917890c17f59d2e2e9c2404a5c4a59ad79c1de58` |
| app.asar (from Windows installer) | `app.asar` | `38e85c0e5042c0257db7925e1e55709d6d155d90d92fe26ad654127d509766e0` |

Official download URLs (hashes cross-checked against the reconstructed repo's `PROVENANCE.md`; its `research-archives/` holds LFS copies):

- `https://downloads.cursor.com/grokbot/stable/darwin-arm64/0.18.0/Grok_Bot_0.18.0.dmg`
- `https://downloads.cursor.com/grokbot/stable/win32-x64/0.18.0/Grok_Bot_0.18.0_Setup.exe`

## Runtime bundle inventory (macOS arm64 baseline)

13 bundles, 6561 module slices total. Same-named Windows bundles all differ at the byte level from their macOS counterparts (platform builds; e.g. `preload.cjs` in the Windows version begins with two extra bytes `);`). This repo archives the macOS baseline.

| bundle | size | modules | sha256 (first 16 hex; full values in split-manifest.json) |
|---|---|---|---|
| `dist/electron-dev-controls/main.cjs` | 0.18 MB | 16 | `8785f970af40a8e6…` |
| `dist/electron-main/main.cjs` | 17.71 MB | 2082 | `03d6bdc4609e4dfe…` |
| `dist/electron-preload/preload-dev-controls.cjs` | 0.00 MB | 0 | `ebfa9c5a55b8e384…` |
| `dist/electron-preload/preload-vnc.cjs` | 0.03 MB | 0 | `b295c454ded46398…` |
| `dist/electron-preload/preload-webview.cjs` | 0.01 MB | 0 | `d19f9e5cab0234d0…` |
| `dist/electron-preload/preload.cjs` | 0.03 MB | 0 | `057bee5abd4905ed…` |
| `dist/host/agent-isolation/agent-store-worker.cjs` | 1.36 MB | 121 | `e4e3172f313b53bc…` |
| `dist/host/agent-isolation/transcript-mirror-worker.cjs` | 1.38 MB | 149 | `7084055b58d0433e…` |
| `dist/host/extensions/box-store-sync/box-store-vacuum-worker.cjs` | 0.00 MB | 0 | `4ef70c96e26e5939…` |
| `dist/host/extensions/content-search/search-index-worker.cjs` | 0.02 MB | 0 | `c4d386bc5d5a5bd9…` |
| `dist/host/host-main.cjs` | 23.85 MB | 2556 | `2226ad80d24eccce…` |
| `dist/local-exec-daemon/main.cjs` | 8.56 MB | 1636 | `75dc14790bf8994b…` |
| `dist/node-agent-coordinator/main.cjs` | 0.14 MB | 1 | `3995122005c0c6a0…` |

Note: preloads and some workers carry no module-path annotations (built differently / already compacted), so they split into 0 segments; their verbatim bytes live in `bundles-verbatim/`. `dist/renderer/` (minified frontend), `dist/deps/` (native/third-party modules not bundled), and `dist/native/` (binaries) are out of scope.

## Losslessness of the split

`tools/split-bundles.mjs` only slices bytes: it cuts at esbuild module-path annotation lines (of the form `// ../packages/foo/dist/bar.js`) into consecutive segments. Before writing any file, the tool asserts that concatenating all segments in order equals the original bundle byte-for-byte. `split-manifest.json` records each segment's declared path (`declaredPath`, unmodified), byte offset, and length for independent review.

The tree layout applies two pure-cosmetic normalizations (no file content affected): stripping the CI build-machine path prefix (`/private/tmp/buildkite-job-…/sand-release-build-…/`) and abbreviating `pnpm-virtual-store/<pkg>/node_modules/…` to `deps/<pkg>/…`. Original forms are preserved verbatim in the manifest.

## Reproduction steps

```sh
# 1. Extract the asar (both the macOS DMG and Windows NSIS installer open with 7-Zip)
7z x Grok_Bot_0.18.0.dmg -omac "Grok Bot.app/Contents/Resources/app.asar"
7z x Grok_Bot_0.18.0_Setup.exe -owin '$PLUGINSDIR/app-64.7z'
7z x win/'$PLUGINSDIR'/app-64.7z -oapp "resources/app.asar"

# 2. Verify hashes (must match the table above)
sha256sum Grok_Bot_0.18.0.dmg mac/"Grok Bot.app/Contents/Resources/app.asar"

# 3. Generate the split tree (requires Node.js)
node tools/split-bundles.mjs mac/"Grok Bot.app/Contents/Resources/app.asar" app/resources/app.asar .

# 4. Losslessness is self-asserted by the tool; alternatively re-concatenate via manifest offsets and compare
```

Windows checkout note: some `deps/` paths from the pnpm virtual store exceed 260 characters. Run `git config core.longpaths true` before cloning (this repo ships `.gitattributes` with `* -text` to disable line-ending conversion and keep bytes exact).

## Source map check

Checks run against both platform `app.asar` archives and all extracted artifacts:

- Files ending in `.map`: **0**
- `sourceMappingURL` occurrences in all runtime bundles and renderer chunks: **0**
- All `sourceMap` strings inside bundles are OpenTelemetry/protobuf field names
