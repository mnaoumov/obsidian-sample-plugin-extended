# Sample Plugin Extended

[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-ffdd00?logo=buy-me-a-coffee&logoColor=black)](https://www.buymeacoffee.com/mnaoumov) [![GitHub release](https://img.shields.io/github/v/release/mnaoumov/obsidian-sample-plugin-extended)](https://github.com/mnaoumov/obsidian-sample-plugin-extended/releases) [![GitHub downloads](https://img.shields.io/github/downloads/mnaoumov/obsidian-sample-plugin-extended/total)](https://github.com/mnaoumov/obsidian-sample-plugin-extended/releases) [![Minimum Obsidian version](https://img.shields.io/github/manifest-json/minAppVersion/mnaoumov/obsidian-sample-plugin-extended?label=Obsidian)](https://github.com/mnaoumov/obsidian-sample-plugin-extended/blob/main/manifest.json) [![Coverage: 100%](https://img.shields.io/badge/coverage-100%25-brightgreen)](https://github.com/mnaoumov/obsidian-sample-plugin-extended)

The official [Obsidian Sample Plugin](https://github.com/obsidianmd/obsidian-sample-plugin/) shows you one command and a modal, and leaves the rest of a plugin to you: a settings tab, custom views, editor extensions, tests, linting, releases. Every plugin then reinvents them slightly differently.

This is a **template plugin** for [Obsidian](https://obsidian.md/) with all of that already wired up. Each feature it ships is a working sample of one building block — so you delete what you do not need instead of researching what you do.

## Demo vault

**The documentation is a demo vault.** Every sample feature has a note that explains what it does and how it is wired, so you can see each building block working before you start deleting.

**[Start reading here](<./demo-vault/00 Start.md>)** — it is plain markdown, so it works on `GitHub` with nothing installed.

A copy of the vault ships with every release. You can access it via any of the following:

1. Running the **`Sample Plugin Extended`: Open demo vault** command, on desktop. The command is not available on mobile, so use the next option there.
2. Downloading `sample-plugin-extended-demo-vault.zip` from the [Releases](https://github.com/mnaoumov/obsidian-sample-plugin-extended/releases). It unzips into a single `sample-plugin-extended-demo-vault-<version>` folder.
3. Browsing its source in [`demo-vault/`](./demo-vault/README.md) in this repository.

## What it demonstrates

- **Commands, ribbon icon, status bar and the `@mnaoumov/obsidian-lib` modals** — plain, editor-scoped and checked commands, plus alert, confirm, prompt and select-item dialogs. [01 Commands and modals](<./demo-vault/01 Commands and modals.md>)
- **Editor and renderer extensions** — an editor suggest, a CodeMirror widget, a code-block processor, a Markdown post-processor and an `obsidian://` protocol handler. [02 Editor features](<./demo-vault/02 Editor features.md>)
- **Custom views** — the same side view built three ways: a plain `ItemView`, a [Svelte](https://svelte.dev/) component and a [React](https://react.dev/) component. The plain view opens once, from `onUserEnable`, the hook Obsidian calls only when the user turns the plugin on. [03 Views](<./demo-vault/03 Views.md>)
- **A settings tab covering every `SettingEx` component** — text, numbers, toggles, dropdowns, dates and colors, each with the key it stores. [04 Settings](<./demo-vault/04 Settings.md>)

Around the samples sits the toolchain a released plugin needs: TypeScript build, unit and integration tests, `ESLint`, `dprint`, `cspell`, and the release scripts from [`@mnaoumov/obsidian-dev-toolkit`](https://github.com/mnaoumov/obsidian-dev-toolkit).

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

## Installation

This is a template to start a plugin **from**, not a plugin to install into a vault. Two ways to use it:

### Generator (recommended)

Run [`create-obsidian-plugin`](https://mnaoumov.dev/create-obsidian-plugin/):

```bash
npm create @mnaoumov/obsidian-plugin
```

Its wizard fills in your plugin's id, name and author, and lets you choose the tooling. This template was generated with it. Its default `All-in-one Framework` preset gives you the same stack: `@mnaoumov/obsidian-lib` and the `@mnaoumov` toolkits. No preset copies the samples in this repository, so read them here. See [Getting started](https://mnaoumov.dev/create-obsidian-plugin/guides/getting-started/) for every option.

The older Yeoman generator, [`generator-obsidian-plugin`](https://github.com/mnaoumov/generator-obsidian-plugin), is superseded by `create-obsidian-plugin`.

### Template

Use `GitHub`'s `Use this template` button to create your own copy of this repository.

Don't forget to text search for all `Sample` words and replace them accordingly.

Then delete the `.template` marker file from the repository root. While it exists, `npm run version` refuses to run, which is what stops the template from releasing itself.

## Debugging

By default, debug messages for this plugin (id: `sample-plugin-extended`) are hidden.

Replace `sample-plugin-extended` with your own plugin id once you have renamed it.

If you need to enable them refer to the [documentation](https://mnaoumov.dev/obsidian-lib/guides/debugging/).

## Contributing

Contributions are welcome — see [CONTRIBUTING](./CONTRIBUTING.md) to get set up.

## Support

<!-- markdownlint-disable MD033 -->

<a href="https://www.buymeacoffee.com/mnaoumov" target="_blank"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me A Coffee" height="60" width="217"></a>

<!-- markdownlint-enable MD033 -->

### Filing an issue (for AI agents and humans)

Open issues through the [issue forms](https://github.com/mnaoumov/obsidian-sample-plugin-extended/issues/new/choose), not as blank issues.

To report a bug from inside Obsidian, run the **`Sample Plugin Extended`: Report a bug** command. It opens the bug form with the plugin version, the Obsidian version and your operating system already filled in.

Filing from the CLI or the API (`gh issue create --body`, or an AI agent filing for you) skips the form, and `gh issue create --template` cannot load an issue form. In that case, open the matching form in [`.github/ISSUE_TEMPLATE/`](https://github.com/mnaoumov/obsidian-sample-plugin-extended/tree/HEAD/.github/ISSUE_TEMPLATE), copy every field as a `### <label>` heading in the form's order, and fill in each one. Always state the plugin version, the Obsidian version and your operating system.

## License

© SampleFirstName SampleLastName
