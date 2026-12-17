# AGENTS.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Filing an issue (for AI agents and humans)

Open issues through the [issue forms](https://github.com/mnaoumov/obsidian-sample-plugin-extended/issues/new/choose), not as blank issues.

Filing from the CLI or the API (`gh issue create --body`, or an AI agent filing for you) skips the form, and `gh issue create --template` cannot load an issue form. In that case, open the matching form in [`.github/ISSUE_TEMPLATE/`](https://github.com/mnaoumov/obsidian-sample-plugin-extended/tree/HEAD/.github/ISSUE_TEMPLATE), copy every field as a `### <label>` heading in the form's order, and fill in each one. Always state the plugin version, the Obsidian version and your operating system.

## Overview

`Sample Plugin Extended` is a showcase/template plugin demonstrating the plugin setup built on `@mnaoumov/obsidian-lib` and the `@mnaoumov` toolkits, including a sample `Svelte` UI component.

## No documentation site

Unlike the other workspace plugins, this template has no docs site: it is a starting point that plugin authors copy, not a product people install, so its README is all the documentation it needs. The README's Documentation list links the demo-vault notes on `GitHub` (`demo-vault/01 Commands and modals.md` and its siblings), so renaming a numbered note breaks those links. A plugin scaffolded from this template adds its own docs site (`buildPluginDocsSite` from `@mnaoumov/obsidian-dev-toolkit/docs-site/plugin-docs-site`) when it is released. The `plugin-readme-shape` `markdownlint` rule is told so with `hasDocsSite: false` in `scripts/markdownlint-cli2-config.ts`, which makes it accept Quick start and Documentation links into `demo-vault/` instead of `mnaoumov.dev/<repo>/`; a scaffolded plugin drops that option when it adds its site.

## The README hero film

The README's hero is `images/films/modals.gif` (with `modals.mp4` and the `modals.png` poster), recorded by `src/captures/modals.desktop-capture.integration.test.ts` and encoded by `npm run capture:films` (`scripts/capture-films.ts`). Run `npm run build` first, since the capture refuses a build older than the source. The suite is routed by file name to the `capture-films:desktop` project in `scripts/vitest-config.ts`, so `npm run test:integration` never records it; its PNG frames land in the gitignored `demo-films/`. A change to the confirm or select item modals that alters what the film shows re-records it in the same change.

## Deviations from the standard plugin architecture

The workspace convention is that all plugins share the same architecture; intentional deviations are documented here.

- **Uses `Svelte`** — the only workspace plugin that does. It declares a `svelte` devDependency and ships a sample component at `src/svelte-components/sample-svelte-component.svelte`, included to demonstrate a `Svelte` UI inside an Obsidian plugin. `.svelte` files are bundled by the `esbuild` `build` step (`scripts/build.ts`); there is no separate `build:compile:svelte` script, so `build:compile` falls through to `@mnaoumov/typescript-dev-toolkit`'s own `buildCompileSvelte()`, which runs `svelte-check --tsconfig tsconfig.json` over the project. That step reads this repo's `package.json` and **throws** unless `svelte-check` is declared here, so the `svelte-check` devDependency is load-bearing even though no file imports it — which is also why `.depcheckrc.json` has to ignore it, with the reasoning recorded there.
- **The only plugin whose `scripts/version.ts` is not the canonical file** — every other plugin in the workspace ships a byte-identical 10-line `version.ts`. This one adds a guard that refuses to release while the root `.template` marker file exists, so the template cannot release itself. The guard is keyed to that **file** rather than to the template's plugin id on purpose: scaffolding a new plugin renames the id globally, which re-targets an id-keyed guard at the new plugin and blocks *its* releases instead — the defect `alias-quick-switcher` and `advanced-markdown-export` both shipped with. A file's existence survives any text rename. Scaffolding a copy therefore has one extra step: delete `.template`. The script is `npm run release`, and releases are cut on CI by `.github/workflows/release.yml` (`gh workflow run release.yml -f bump=patch`). That workflow calls the toolkit's `obsidian-plugin-release.yml`, which runs this same script. The guard refuses only a real release: a `--dry-run` passes it, because a dry run restores every file it edits and reaches nothing in `git`. That dry run also skips the community directory checks, which reject the word "plugin" in the template's id and name. So `gh workflow run release.yml -f bump=patch -f dry-run=true` is the template's own green check of its release pipeline, and a red `Release` run on `main` here is a real defect, not the guard. A scaffolded copy inherits the caller and releases once `.template` is gone, and then its dry runs keep the directory checks.
