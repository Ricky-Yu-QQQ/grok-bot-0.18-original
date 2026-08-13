# What the reconstructed repo adds over this archive

Reference: [b-nnett/grok-bot-0.18-reconstructed](https://github.com/b-nnett/grok-bot-0.18-reconstructed), published 2026-08-23.

That repo is a reorganized reconstruction with added features, not the original source code. This file separates what Anysphere shipped (this archive) from what b-nnett created (his repo).

## Level 1: The repository structure itself is his work

The official package ships only compiled bundles (see `bundles-verbatim/`). Everything below exists only in b-nnett's repo, with no official counterpart:

- `source/` — a TypeScript tree he derived by re-splitting, renaming, and rearranging the official bundles. The original monorepo's actual structure is `packages/<name>/…` (see this archive's `split/` tree and manifest); he reorganized it into `source/electron-main/`, `source/host/extensions/`, and other structures of his own design. The logic is broadly faithful to official behavior, but the file layout and naming are his judgment
- `frontend/` — a partial frontend rebuild workspace (the official renderer is minified without maps and was never recoverable)
- `scripts/`, `tests/`, `patches/`, `manifests/`, `docs/` — his build and verification toolchain
- The packaged output uses his own bundle id + ad-hoc signing, and disables the official Sentry/Statsig telemetry by default

## Level 2: New features inside the `source/` tree

None of these exist in official 0.18.0. He added them as demonstration features (identified via tree-wide keyword scan, not an exhaustive audit):

**Inference Router** — the entire `source/host/extensions/inference/` directory (`inference-service.ts`, `provider-session.ts`, `codex-direct-responses.ts`, etc.), `source/shared/inference-router.ts`, `source/node-agent-coordinator/inference-router.ts`, plus wiring scattered through:
`source/electron-main/main-edge.ts`, `source/electron-preload/preload.ts`, `source/host/extensions/settings/settings-service.ts`, `source/host/extensions/telemetry/desktop-health-forwarder.ts`, `source/host/transcript-mirror/transcript-mirror.ts`, `source/node-agent-coordinator/main.ts`, `source/shared/rpc/main.ts`, `source/shared/node/settings/sand-settings-store.ts`, `source/box-exec-daemon/server.ts`, `source/host/box/loopback-sand-box.ts`, `source/host/box/production.ts`, `source/host/box/box-windows.ts`

**Local Docker sandbox** — `source/electron-main/box/local-docker-host-connector.ts`, `source/electron-main/main-production-services.ts`, `source/electron-main/adapters/coordinator-gateway.ts`, the `source/electron-main/dev/` directory, and others

**Local usage tracking** — `source/shared/usage.ts` and the usage logic inside the inference directory

**Renderer patch** — `scripts/lib/router-renderer-patch.mjs`: a narrow patch injecting a Router settings page into the official minified frontend

## His own words

His README states: "This is a hacking and research project, not Anysphere's original monorepo and not an official Grok Bot release. Names and module boundaries inferred from a compiled application may differ from the original source." His X post (2026-08-23) also notes the router and local VM are his demo additions, and expects the repo "will be made an archive in due course, if not taken down."

## Tweet claim vs byte-level fact

His tweet says the app "shipped … with runtime source maps left enabled." Byte-level verification (see [VERIFICATION.md](VERIFICATION.md)) finds **no** source map files or references in the shipped package; the actual reason the code is readable is that the runtime bundles were not minified. The conclusion points the same way (source is recoverable); the stated mechanism is wrong.
