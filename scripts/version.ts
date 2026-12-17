import {
  parseVersionArguments,
  updateVersion
} from '@mnaoumov/obsidian-dev-toolkit/version';
import { wrapCliTask } from '@mnaoumov/typescript-dev-toolkit/cli-utils';
import { existsSync } from 'node:fs';
import process from 'node:process';

/*
 * This repo is the template that plugins are scaffolded from, and it must not release itself.
 * The guard below is keyed to a marker FILE, deliberately not to the template's own plugin id.
 * Scaffolding renames that id globally, which would re-target an id-keyed guard at the new plugin.
 * A file's existence survives any text rename, so the trap cannot be reproduced.
 * A dry run passes the guard: it restores every file it edits and reaches nothing in `git`,
 * so the template's release pipeline can still be checked end to end.
 * That dry run skips the community directory checks, which reject the word "plugin" in the
 * template's id and name, both of which scaffolding replaces.
 * Delete `.template` in your own copy to enable releases.
 */
const TEMPLATE_MARKER_FILE = '.template';

await wrapCliTask(() => {
  const [, , ...$arguments] = process.argv;
  const { options, versionUpdateType } = parseVersionArguments($arguments);

  if (!existsSync(TEMPLATE_MARKER_FILE)) {
    return updateVersion(versionUpdateType, options);
  }

  if (!options.shouldDryRun) {
    throw new Error(
      `Releasing is disabled while the ${TEMPLATE_MARKER_FILE} marker file exists. `
        + `Delete ${TEMPLATE_MARKER_FILE} to enable releases for your plugin.`
    );
  }

  return updateVersion(versionUpdateType, { ...options, shouldRunReleaseChecks: false });
});
