# Views

`Sample Plugin Extended` registers three custom side views, each built with a different UI approach, to show how a plugin can render its own panes.

## Where to find them

The views live in the **right sidebar**. The `Svelte` and `React` views open there every time the plugin finishes loading, without taking focus. The plain view opens only once, when you turn the plugin on, and comes to the front. If you close them, you can reopen each from the Command Palette by searching for its name:

- **Sample view**
  - a plain `ItemView` that renders a heading. It is opened from `onUserEnable`, the hook Obsidian calls only when the user turns the plugin on, so closing it keeps it closed on the next start.
- **Sample `Svelte` view**
  - the same idea implemented with a [Svelte](https://svelte.dev/) component.
- **Sample `React` view**
  - implemented with a [React](https://react.dev/) component.

On first load you will also see a `This is executed after all plugins are loaded` notice - that is the plugin's *layout ready* hook firing once Obsidian has finished starting up.

## First-enable setup

To see the `onUserEnable` hook fire, open **Settings → Community plugins**, turn `Sample Plugin Extended` off and back on. You get a `Thanks for enabling the plugin. Opening the sample view once.` notice, and the plain **Sample view** opens and takes focus. Restarting Obsidian does neither, because the hook does not run on an ordinary load. Use it for one-time setup, such as opening your plugin's view, rather than `onload`, which runs on every start.

## Hover links

The plugin registers itself as a hover-link source, so its view type participates in Obsidian's link-preview system - another integration point a real plugin often needs.
