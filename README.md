# Sample Plugin Extended

[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-ffdd00?logo=buy-me-a-coffee&logoColor=black)](https://www.buymeacoffee.com/mnaoumov) [![GitHub release](https://img.shields.io/github/v/release/mnaoumov/obsidian-sample-plugin-extended)](https://github.com/mnaoumov/obsidian-sample-plugin-extended/releases) [![GitHub downloads](https://img.shields.io/github/downloads/mnaoumov/obsidian-sample-plugin-extended/total)](https://github.com/mnaoumov/obsidian-sample-plugin-extended/releases) [![Minimum Obsidian version](https://img.shields.io/github/manifest-json/minAppVersion/mnaoumov/obsidian-sample-plugin-extended?label=Obsidian)](https://github.com/mnaoumov/obsidian-sample-plugin-extended/blob/main/manifest.json) [![Coverage: 100%](https://img.shields.io/badge/coverage-100%25-brightgreen)](https://github.com/mnaoumov/obsidian-sample-plugin-extended)

Starts a plugin with every common building block already wired up as a working sample, so you delete what you do not need instead of researching what you do.

<!-- markdownlint-disable MD033 -->

<a href="https://github.com/mnaoumov/obsidian-sample-plugin-extended/blob/HEAD/images/films/modals.mp4"><picture><source media="(prefers-reduced-motion: reduce)" srcset="https://raw.githubusercontent.com/mnaoumov/obsidian-sample-plugin-extended/HEAD/images/films/modals.png"><img src="images/films/modals.gif" alt="Show confirm modal opens a dialog whose OK reports true in a notice, then Show select item modal is narrowed to Item 3 by typing and Enter picks it" width="600"></picture></a>

<!-- markdownlint-enable MD033 -->

- Commands, a ribbon icon, a status bar item and ready-made modals, each a working sample.
- Editor extensions: an editor suggest, a CodeMirror widget, a code-block processor and a Markdown post-processor.
- The same side view built three ways: plain, `Svelte` and `React`.
- A settings tab covering every `SettingEx` component.
- The toolchain a released plugin needs: build, unit and integration tests, `ESLint`, `dprint`, `cspell` and releases.

## Quick start

1. Start your plugin from this template: run `npm create @mnaoumov/obsidian-plugin`, whose wizard fills in your plugin's id, name and author, or use `GitHub`'s `Use this template` button to copy this repository.
2. In a copy made with the button, text search for all `Sample` words and replace them, then delete the `.template` marker file from the repository root, which stops `npm run release` releasing the template itself.
3. Read the sample of each building block your plugin needs, and delete the rest.

The documentation is an interactive demo vault, with a note per building block and buttons that run its samples. You can open it by:

1. [Reading its notes on GitHub](https://github.com/mnaoumov/obsidian-sample-plugin-extended/blob/HEAD/demo-vault/00%20Start.md), with nothing installed.
2. Running the `Sample Plugin Extended: Open demo vault` command, on desktop.
3. Downloading `sample-plugin-extended-demo-vault.zip` from the [Releases](https://github.com/mnaoumov/obsidian-sample-plugin-extended/releases).

## Feature tour

### Commands and modals

Plain, editor-scoped and checked commands, a ribbon icon and a status bar item, each showing a notice so you can see it fired. The `@mnaoumov/obsidian-lib` modals cover alert, confirm, prompt with validation, and select item.

More: [Commands and modals](https://github.com/mnaoumov/obsidian-sample-plugin-extended/blob/HEAD/demo-vault/01%20Commands%20and%20modals.md)

### Editor features

An editor suggest, a CodeMirror view plugin and state field, a code-block processor, a Markdown post-processor and an `obsidian://` protocol handler.

More: [Editor features](https://github.com/mnaoumov/obsidian-sample-plugin-extended/blob/HEAD/demo-vault/02%20Editor%20features.md)

### Views

The same side view is built three ways: a plain `ItemView`, a [Svelte](https://svelte.dev/) component and a [React](https://react.dev/) component. The plain view opens once, from `onUserEnable`, the hook Obsidian calls only when the user turns the plugin on.

More: [Views](https://github.com/mnaoumov/obsidian-sample-plugin-extended/blob/HEAD/demo-vault/03%20Views.md)

### Settings

A settings tab covering every `SettingEx` component: text, numbers, toggles, dropdowns, dates and colors, each with the key it stores.

More: [Settings](https://github.com/mnaoumov/obsidian-sample-plugin-extended/blob/HEAD/demo-vault/04%20Settings.md)

## Documentation

- [Demo vault](https://github.com/mnaoumov/obsidian-sample-plugin-extended/blob/HEAD/demo-vault/00%20Start.md): the documentation, one note per building block.
- [Commands and modals](https://github.com/mnaoumov/obsidian-sample-plugin-extended/blob/HEAD/demo-vault/01%20Commands%20and%20modals.md), [Editor features](https://github.com/mnaoumov/obsidian-sample-plugin-extended/blob/HEAD/demo-vault/02%20Editor%20features.md), [Views](https://github.com/mnaoumov/obsidian-sample-plugin-extended/blob/HEAD/demo-vault/03%20Views.md) and [Settings](https://github.com/mnaoumov/obsidian-sample-plugin-extended/blob/HEAD/demo-vault/04%20Settings.md): the samples.
- [Getting started with `create-obsidian-plugin`](https://mnaoumov.dev/create-obsidian-plugin/guides/getting-started/): every option of the generator. Its default `All-in-one Framework` preset gives the same stack, `@mnaoumov/obsidian-lib` and the `@mnaoumov` toolkits, but no preset copies the samples in this repository.
- [Debugging](https://mnaoumov.dev/obsidian-lib/guides/debugging/): debug messages for this plugin (id: `sample-plugin-extended`) are hidden by default. Replace `sample-plugin-extended` with your own plugin id once you have renamed it.
- [Contributing](https://github.com/mnaoumov/obsidian-sample-plugin-extended/blob/HEAD/CONTRIBUTING.md)

## See also

[My other Obsidian resources](https://mnaoumov.dev/obsidian/)

| Plugin | Features | How `Sample Plugin Extended` differs |
| --- | --- | --- |
| [`Abyssmith`](https://github.com/flowing-abyss/abyssmith) | Template repository for agent-driven development; agent skills, instructions and hooks; loads the plugin in a real Obsidian on desktop and Android in CI; `pnpm` | Same goal; adds: working samples of views, editor extensions and every settings component; a demo vault; leaves out: the agent skills and hooks |
| [`Create Obsidian Plugin`](https://github.com/mnaoumov/create-obsidian-plugin) (my tool) | `npm create` wizard; presets; a choice of bundler, UI framework, linter, formatter and test runner; updates a generated project in place | Generated with it; a ready repository of working samples to read and delete from, rather than a wizard |
| [`Gelaende51/obsidian-plugin-template`](https://github.com/Gelaende51/obsidian-plugin-template) | Template repository with an `init` script; `eslint-plugin-obsidianmd`; live-app tests on the oldest and newest Obsidian; localization with a coverage gate; a release workflow that runs the Community directory scans | Same goal; adds: working samples of views, editor extensions and every settings component; a demo vault; leaves out: the `init` script and localization |
| [`Obsidian React Starter`](https://github.com/community-archive/obsidian-react-starter) | Archived template; a `React` view; `Babel` and `Rollup` | Covers it: a `React` view is one of three view samples; adds: a plain and a `Svelte` view, editor extensions, settings, tests and release tooling |
| [`Obsidian Sample Plugin`](https://github.com/obsidianmd/obsidian-sample-plugin) | Official minimal template; command, modal and settings tab; no dependencies | Extends `Obsidian Sample Plugin`; adds views, editor extensions, settings components and test/lint/release tooling |
| [`obsidian-svelte-plugin`](https://github.com/emilio-toledo/obsidian-svelte-plugin) | Template with a `Svelte` example view; `UnoCSS` (Tailwind-style classes); `bun`; hot reload | Covers its `Svelte` view; adds: a plain and a `React` view, editor extensions, settings, tests and release tooling; leaves out: utility-class CSS |
| [`Obsidian Vite Sample Plugin`](https://github.com/tbhb/obsidian-vite-sample-plugin) | Template with samples of commands, a ribbon icon, a status bar item, settings, a modal, a view opened from `onUserEnable` and a protocol handler; `vite`, `tailwindcss`, `vitest` with Testing Library, `biome`, `pnpm` | Same goal; adds: editor extensions, `Svelte` and `React` views, every `SettingEx` component, a demo vault, desktop and Android integration tests; leaves out: `tailwindcss` |
| [`Obsidian Vue Starter`](https://github.com/guopenghui/obsidian-vue-starter) | Template with a `Vue` 3 view; `vite`, `oxlint` | Same goal for a UI view; shows `Svelte` and `React` instead of `Vue`; adds: editor extensions, settings, tests and release tooling |

Last searched for similar plugins on 2026-11-27.

## Support

<!-- markdownlint-disable MD033 -->

<a href="https://www.buymeacoffee.com/mnaoumov" target="_blank"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me A Coffee" height="60" width="217"></a>

<!-- markdownlint-enable MD033 -->

### Filing an issue (for AI agents and humans)

Open issues through the [issue forms](https://github.com/mnaoumov/obsidian-sample-plugin-extended/issues/new/choose), not as blank issues.

To report a bug from inside Obsidian, run the `Sample Plugin Extended: Report a bug` command. It opens the bug form with the plugin version, the Obsidian version and your operating system already filled in. `Sample Plugin Extended: Request a feature` opens the feature request form with the plugin version filled in, and `Sample Plugin Extended: Start a discussion` opens a new question in the repository's Discussions.

Filing from the CLI or the API (`gh issue create --body`, or an AI agent filing for you) skips the form, and `gh issue create --template` cannot load an issue form. In that case, open the matching form in [`.github/ISSUE_TEMPLATE/`](https://github.com/mnaoumov/obsidian-sample-plugin-extended/tree/HEAD/.github/ISSUE_TEMPLATE), copy every field as a `### <label>` heading in the form's order, and fill in each one. Always state the plugin version, the Obsidian version and your operating system.

## License

© SampleFirstName SampleLastName
