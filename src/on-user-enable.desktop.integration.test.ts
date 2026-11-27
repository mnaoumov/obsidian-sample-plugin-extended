import { evalInObsidian } from 'obsidian-integration-testing';
import {
  describe,
  expect,
  it
} from 'vitest';

describe('onUserEnable', () => {
  it('should open the plain sample view when the user turns the plugin on', async () => {
    const result = await evalInObsidian({
      async callback({ app, lib: { waitUntil }, pluginId, viewType }) {
        app.workspace.detachLeavesOfType(viewType);
        // The same calls the Community plugins toggle makes: `enablePluginAndSave` is what runs `onUserEnable`.
        await app.plugins.disablePluginAndSave(pluginId);
        const leafCountWhileDisabled = app.workspace.getLeavesOfType(viewType).length;
        await app.plugins.enablePluginAndSave(pluginId);
        function isSampleViewShownAndActive(): boolean {
          const leaf = app.workspace.getLeavesOfType(viewType)[0];
          return !!leaf && leaf.view.containerEl.isShown() && app.workspace.getMostRecentLeaf(app.workspace.rightSplit) === leaf;
        }

        await waitUntil({
          message: 'the sample view to open, shown and active, after the plugin was turned on',
          predicate: isSampleViewShownAndActive
        });
        return {
          isSampleViewShownAndActive: isSampleViewShownAndActive(),
          leafCount: app.workspace.getLeavesOfType(viewType).length,
          leafCountWhileDisabled
        };
      },
      input: {
        pluginId: 'sample-plugin-extended',
        viewType: 'SamplePluginExtended-SampleView'
      }
    });

    expect(result).toEqual({
      isSampleViewShownAndActive: true,
      leafCount: 1,
      leafCountWhileDisabled: 0
    });
  });
});
