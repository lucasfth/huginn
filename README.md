```

                    ⣀⣤⣶⣤⣄⣀
                  ⢀⣼⣿⣿⣿⣿⣿⠿⠛⠛⠂
                ⢀⣴⣿⣿⣿⣿⣿⣿⠁
              ⢀⣴⣿⣿⣿⣿⣿⣿⣿⣯
            ⢀⣴⣿⣿⣿⣿⣿⣿⣿⣿⣿⡏         █ █ █ █ █▀▀ ▀█▀ █▀█ █▀█
           ⣴⣿⣿⣿⣿⣿⣿⣿⣿⣿⡿⣹⠃         █▀█ █ █ █ ▄  █  █ █ █ █
        ⢀⠴⣻⣿⣿⣿⣿⣿⣿⣿⣿⣿⡿⠁⠁          █ █ ▀▀▀ ▀▀▀ ▄█▄ █ █ █ █
       ⣠⣴⠿⣛⣵⣾⣿⣿⣿⣿⣿⡿⠋
     ⠴⢚⣩⣴⣿⣿⣿⠿⠿⣿⡿⣿⡏
   ⢀⠤⢖⣫⣵⣿⠟⠉   ⠹⣇⠹⣄
  ⢀⡴⢺⠟⠹⠿⠃      ⠈⠦⠈⠶⠄
  ⠁⠔⠁
```

> **Huginn** — a personal fork of [Pi](https://github.com/earendil-works/pi): the same minimal, extensible agent harness, trimmed and branded. Upstream package names are kept so Pi extensions and packages stay compatible; this fork tracks upstream `main` and strips telemetry/analytics.
>
> The name: Huginn (Old Norse *thought*) is one of Odin's two ravens — they fly across the world and return with news. Fitting for an agent that watches your codebase and reports back.

# Huginn (Pi fork)

Pi is a minimal, extensible agent harness that you can make your own.

Adapt Pi to your workflows, not the other way around. Customize Pi with [extensions](packages/coding-agent/docs/extensions.md), [skills](packages/coding-agent/docs/skills.md), [prompt templates](packages/coding-agent/docs/prompt-templates.md), and [themes](packages/coding-agent/docs/themes.md). Bundle them as [Pi packages](packages/coding-agent/docs/packages.md) and share via npm or git.

Pi ships with powerful defaults but skips features like sub-agents and plan mode. Ask Pi to build what you want, or install a package that does it your way.

Use Pi [interactively](packages/coding-agent/docs/usage.md), automate it in [print or JSON mode](packages/coding-agent/docs/cli.md), control it over [RPC](packages/coding-agent/docs/rpc.md), or build apps with the [Pi TypeScript SDK](packages/coding-agent/docs/sdk.md). See [OpenClaw](https://github.com/OpenClaw/OpenClaw) for a real-world integration.

## Getting started

Install the command-line interface from source:

```bash
git clone https://github.com/lucasfth/huginn
cd huginn
npm install --ignore-scripts
npm run build
cd packages/coding-agent && npm link
```

`npm link` puts both `pi` and `hugi` on your PATH — `hugi` is the Old Norse short form, identical CLI. Huginn requires Node.js 22.19 or newer and does not require dependency lifecycle scripts for a normal npm installation.

Start it in the directory where you want it to work:

```bash
cd /path/to/project
pi
```

For a built-in AI provider, run `/login` inside Pi to connect a subscription or API key. Then give it a task. Upstream Pi documentation and demos remain at [pi.dev](https://pi.dev).

## Run with Nix

```bash
nix run github:lucasfth/huginn/stable
```

`stable` points at the latest release. Install it with `nix profile add github:lucasfth/huginn/stable` and update with `nix profile upgrade pi`. Use a release tag such as `github:lucasfth/huginn/v1.0.0` to pin a version, or `github:lucasfth/huginn` for unreleased changes on `main`. Nix builds Huginn from source.

Supports ARM64 and x86-64 on Linux and macOS. Use `nix build .` or `nix run .` to build or run your checkout.

Nix builds are offline, so the bundled model data comes from a pi.dev model catalog revision pinned in `nix/model-catalog.json`. At runtime, Pi still overlays newer catalog data from pi.dev as usual. The Nix workflow replaces the pin on `main` when it no longer matches the checkout, for example after a provider is added or gains a new model type. To refresh it by hand:

```bash
npm run update:model-catalog-pin
```

## Packages

This monorepo contains the Pi CLI and its supporting libraries.

| Package | Description |
|---------|-------------|
| **[@earendil-works/pi-ai](packages/ai)** | Unified multi-provider LLM API (OpenAI, Anthropic, Google, etc.) |
| **[@earendil-works/pi-agent-core](packages/agent)** | Agent runtime with tool calling and state management |
| **[@earendil-works/pi-coding-agent](packages/coding-agent)** | Interactive coding agent CLI |
| **[@earendil-works/pi-tui](packages/tui)** | Terminal UI library with differential rendering |

For Slack/chat automation and workflows see [earendil-works/pi-chat](https://github.com/earendil-works/pi-chat).

## Permissions & Containerization

Pi does not include a built-in permission system for restricting filesystem, process, network, or credential access. By default, it runs with the permissions of the user and process that launched it.

If you need stronger boundaries, containerize or sandbox Pi. See [packages/coding-agent/docs/containerization.md](packages/coding-agent/docs/containerization.md) for three patterns:

- **Gondolin extension**: keep `pi` and provider auth on the host while routing built-in tools and `!` commands into a local Linux micro-VM.
- **Plain Docker**: run the whole `pi` process in a local container for simple isolation.
- **OpenShell**: run the whole `pi` process in a policy-controlled sandbox.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for contribution guidelines and [AGENTS.md](AGENTS.md) for project-specific rules (for both humans and agents).  Longer term plans for Pi can also be found in [RFCs](https://rfc.earendil.com/keyword/pi).

## Development

```bash
npm install --ignore-scripts  # Install all dependencies without running lifecycle scripts
npm run build         # Refresh model data, then build all packages
npm run build:offline # Rebuild using existing model data without network access
npm run check         # Lint, format, and type check
./test.sh            # Run the package tests (see Running tests)
./pi-test.sh         # Run pi from sources (can be run from any directory)
```

### Running tests

```bash
# All package tests (packages/*, not Pi Roam); needs rg and fd on PATH
./test.sh

# One part of them: coding-agent, durable, chord or other
./test.sh scripts/test-suite.sh chord

# One test file, from its package's folder
cd packages/ai
node ../../node_modules/vitest/dist/cli.js --run test/<file>.test.ts

# One pi-tui test file (it uses node:test, not vitest)
cd packages/tui
node --test test/<file>.test.ts

# Pi Roam's test files (Node 26); PI_ROAM_BROWSER_TESTS=1 also runs the full-page browser tests
cd apps/roam
npm test -- plugins/chrome/test/theme.test.ts
```

Use `./test.sh` rather than `npm test` at the root: it runs without your API keys and settings, while `npm test` also runs tests against real providers when it finds keys. Run `npm run build` first: the full Chord and Durable suites need it.

Pi Roam's tests are described in [apps/roam/docs/testing.md](apps/roam/docs/testing.md). CI runs everything, Pi Roam's whole suite included, on every push to `main` and every release tag; pull requests run everything but that suite. `gh workflow run pi-roam-tests.yml --ref <branch>` runs it for a branch.

### Using local packages outside the monorepo

Build every public package into one coherent local artifact set:

```bash
npm run pack:packages -- --out .artifacts/pi-packages
```

This refreshes model data before building `pi-ai`. To avoid network access when
model data is already hydrated, pass `--offline-model-data`.

Then configure an external project to consume one package and resolve all of
its Pi dependencies from the same artifact set. npm is the default:

```bash
node scripts/use-local-packages.mjs \
  --manifest .artifacts/pi-packages/manifest.json \
  --consumer ../my-project \
  --package @earendil-works/pi-coding-agent \
  --package @earendil-works/pi-agent-core
cd ../my-project
npm install --ignore-scripts
```

For a pnpm project, point `--consumer` at the workspace root:

```bash
node scripts/use-local-packages.mjs \
  --manifest .artifacts/pi-packages/manifest.json \
  --consumer ../my-project \
  --package @earendil-works/pi-agent-core \
  --package-manager pnpm
cd ../my-project
pnpm install --ignore-scripts
```

Repeat `--package` for each direct dependency. The command updates the
consumer's `package.json` with content-addressed local `file:` references. It
writes transitive overrides to `package.json` for npm or `pnpm-workspace.yaml`
for pnpm. Keep the artifact directory available while installing or updating
the consumer. Re-run both commands after changing Pi source.

## Building standalone binaries from release source

GitHub releases include a versioned source archive covered by the release's `SHA256SUMS` file. Extract it and run the same build script used for the official standalone binaries:

```bash
VERSION="<release-version>"
tar -xzf "pi-${VERSION}-source.tar.gz"
cd "pi-${VERSION}"
./scripts/build-binaries.sh --offline-model-data --platform linux-x64 --out "$PWD/out"
```

The archive includes release model data and native prebuilds. `--offline-model-data` uses that model data without refreshing provider catalogs. The script installs dependencies and builds the executable with its runtime assets; pass `--skip-install` if dependencies are already provided.

### Opt-in bytecode build

From a Huginn checkout, use stock Bun 1.4.5 or newer:

```bash
./scripts/build-binaries.sh --bytecode --platform darwin-arm64 --out "$PWD/out-bytecode"
./out-bytecode/darwin-arm64/pi --version
```

This ports the [Pi-Bolt 1.6.0](https://github.com/opensec-git/Pi-Bolt/releases/tag/pi-bolt-v1.6.0) stock-Bun build technique: precompiled JavaScript bytecode and split modules. It does not include Pi-Bolt’s patched AOT runtime, installers, or telemetry. The npm and Nix launch paths are unchanged.

## Supply-chain hardening

We treat npm dependency changes as reviewed code changes.

- Direct external dependencies are pinned to exact versions. Internal workspace packages remain version-ranged.
- `.npmrc` sets `save-exact=true` and `min-release-age=2` to avoid same-day dependency releases during npm resolution.
- `package-lock.json` is the dependency ground truth. Pre-commit blocks accidental lockfile commits unless `PI_ALLOW_LOCKFILE_CHANGE=1` is set.
- `npm run check` verifies pinned direct deps, native TypeScript import compatibility, and the generated coding-agent install lock.
- The pi.dev installer installs from `packages/coding-agent/install-lock/`, generated from the root lockfile, to pin transitive deps. The npm package does not pin transitive deps.
- Local release smoke tests and npm publication use the same tarball packer; npm publishes the validated tarballs rather than repacking workspace directories.
- Local release installs, documented npm installs, and `pi update --self` use `--ignore-scripts` where supported.
- CI installs with `npm ci --ignore-scripts`, and a scheduled GitHub workflow runs `npm audit --omit=dev` plus `npm audit signatures --omit=dev`.
- Install lock generation has an explicit allowlist for dependency lifecycle scripts; new lifecycle-script deps fail checks until reviewed.

## Share your OSS coding agent sessions

If you use Pi or other coding agents for open source work, please share your sessions.

Public OSS session data helps improve coding agents with real-world tasks, tool use, failures, and fixes instead of toy benchmarks.

For the full explanation, see [this post on X](https://x.com/badlogicgames/status/2037811643774652911).

To publish sessions, use [`badlogic/pi-share-hf`](https://github.com/badlogic/pi-share-hf). Read its README.md for setup instructions. All you need is a Hugging Face account, the Hugging Face CLI, and `pi-share-hf`.

You can also watch [this video](https://x.com/badlogicgames/status/2041151967695634619), where I show how I publish my `pi-mono` sessions.

I regularly publish my own `pi-mono` work sessions here:

- [badlogicgames/pi-mono on Hugging Face](https://huggingface.co/datasets/badlogicgames/pi-mono)

## License

MIT

### Forks and the Google AI Ultra plan sign-in

pi's Google AI Ultra plan sign-in uses a Google OAuth client that Google approved for pi only (`PI_GOOGLE_AI_ULTRA_CLIENT` in [`packages/coding-agent/src/core/client-identity.ts`](packages/coding-agent/src/core/client-identity.ts)). Forks and other apps built on pi's packages must register their own Google OAuth client and replace pi's. `@earendil-works/pi-ai` ships no client; see "OAuth Providers" in [`packages/ai/README.md`](packages/ai/README.md#oauth-providers).

<p align="center">
  <a href="https://pi.dev">pi.dev</a> domain graciously donated by
  <br /><br />
  <a href="https://exe.dev"><img src="packages/coding-agent/docs/images/exy.png" alt="Exy mascot" width="48" /><br />exe.dev</a>
</p>
