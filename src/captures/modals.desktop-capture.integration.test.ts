/**
 * @file
 *
 * Records the README's hero film: two of the template's sample modals, run from their commands. The confirm
 * modal is answered with `OK` and its result shows as a notice; the select item modal is narrowed by typing
 * and picked with `Enter`.
 *
 * It writes PNG frames and a manifest into `demo-films/modals/` through `startFilm()`, and
 * `npm run capture:films` then encodes them into `images/films/` with `encode-demo-films`. The frames are
 * ignored by git; the GIF, the MP4 and the poster are committed.
 *
 * **The film ends on the frame it began with**, so the GIF does not jump when it repeats: the last step
 * closes every modal and notice, puts the note back and shoots again. `encode-demo-films --loop=fail`
 * refuses the film otherwise.
 *
 * **Every key and click is trusted input** (`pressKey`, `clickElement`), which is what makes this suite
 * desktop-only: the film shows the modals reacting to the user, not a state assigned from a script.
 *
 * Excluded from `npm run test:integration` by its file name, and routed by file to the
 * `capture-films:desktop` project in `scripts/vitest-config.ts`.
 */

import { startFilm } from '@mnaoumov/obsidian-dev-toolkit/demo-films/film-recorder';
import { join } from 'node:path';
import process from 'node:process';
import {
  applyObsidianTheme,
  captureObsidianScreenshot,
  evalInObsidian,
  pollInObsidian,
  readPngDimensions
} from 'obsidian-integration-testing';
import { getTemporaryVault } from 'obsidian-integration-testing/vitest-global-setup-plugin';
import {
  beforeAll,
  describe,
  expect,
  it
} from 'vitest';

const PLUGIN_ID = 'sample-plugin-extended';

/**
 * The README film shape: 1200x720 CSS pixels, shown at width 600.
 */
const WIDTH_IN_PIXELS = 1200;
const HEIGHT_IN_PIXELS = 720;

const FILMS_DIRECTORY = join(process.cwd(), 'demo-films');
const FILM_NAME = 'modals';

const NOTE_PATH = 'My plugin.md';
/**
 * The inline title is the note's heading, so the text carries none of its own.
 */
const NOTE_CONTENT = 'Every sample in this template is a working building block.\n\n'
  + 'Keep the ones your plugin needs, and delete the rest.\n';

const CONFIRM_MODAL_SELECTOR = '.confirm-modal';
const OK_BUTTON_SELECTOR = '.confirm-modal .ok-button';
const SELECT_ITEM_MODAL_SELECTOR = '.select-item-modal';
const SELECTED_ROW_SELECTOR = '.select-item-modal .suggestion-item.is-selected';
const MODAL_SELECTOR = '.modal-container';
const NOTICE_SELECTOR = '.notice';
const CONFIRM_RESULT_NOTICE_TEXT = 'Sample confirm result: true';

/**
 * A render settle: a poll can say the state behind a frame has arrived, never that its pixels have.
 */
const SETTLE_DELAY_IN_MILLISECONDS = 900;

const WAIT_TIMEOUT_IN_MILLISECONDS = 60_000;

beforeAll(async () => {
  const vault = getTemporaryVault();

  vault.populate({
    [NOTE_PATH]: NOTE_CONTENT
  });
  await vault.syncToDevice();

  await applyObsidianTheme({ theme: 'dark', vaultPath: vaultPath() });

  await pollInObsidian({
    input: { notePath: NOTE_PATH },
    poll({ app, notePath }): boolean {
      return app.vault.getFileByPath(notePath) !== null;
    },
    start({ app }): void {
      // The note and the modals are the subject, so both sidebars give the frame to them.
      app.workspace.leftSplit.collapse();
      app.workspace.rightSplit.collapse();
    },
    timeoutInMilliseconds: WAIT_TIMEOUT_IN_MILLISECONDS,
    timeoutMessage: 'the staged vault never became readable',
    until: (isPresent: boolean): boolean => isPresent,
    vaultPath: vaultPath()
  });
});

describe('desktop demo film', () => {
  it('modals - run the sample confirm and select item modals', async () => {
    await resetState();

    const film = await startFilm({ filmsFolder: FILMS_DIRECTORY, name: FILM_NAME, theme: 'dark' });

    await film.shot(await shoot(), { caption: 'A note, with the template plugin on', hold: 1.5 });

    await runCommandAndWaitFor('show-confirm-modal', CONFIRM_MODAL_SELECTOR);
    await film.shot(await shoot(), { caption: 'Run Show confirm modal', hold: 1.5 });

    await clickOkAndWaitForNotice();
    await film.shot(await shoot(), { caption: 'OK reports its answer in a notice', hold: 1.5 });

    await dismissNotices();
    await runCommandAndWaitFor('show-select-item-modal', SELECT_ITEM_MODAL_SELECTOR);
    await film.shot(await shoot(), { caption: 'Run Show select item modal', hold: 1.2 });

    await typeQuery('3', 'Item 3');
    await film.shot(await shoot(), { caption: 'Type to narrow the items', hold: 1.2 });

    await pressEnterAndWaitForClose();
    await film.shot(await shoot(), { caption: 'Enter picks the item', hold: 1 });

    await resetState();
    await film.shot(await shoot(), { caption: 'A note, with the template plugin on', hold: 0.5 });

    const manifest = await film.finish();
    expect(manifest.frames).toHaveLength(7);
  });
});

/**
 * Clicks the confirm modal's `OK` button, and waits until the modal is gone and its result notice is up.
 */
async function clickOkAndWaitForNotice(): Promise<void> {
  await evalInObsidian({
    async callback({ lib: { clickElement }, okButtonSelector }): Promise<void> {
      const button = document.querySelector<HTMLElement>(okButtonSelector);
      if (!button) {
        throw new Error('The confirm modal has no OK button.');
      }

      await clickElement({ element: button });
    },
    input: { okButtonSelector: OK_BUTTON_SELECTOR },
    vaultPath: vaultPath()
  });

  await pollInObsidian({
    input: { confirmModalSelector: CONFIRM_MODAL_SELECTOR, noticeSelector: NOTICE_SELECTOR },
    poll({ confirmModalSelector, noticeSelector }): string {
      return document.querySelector(confirmModalSelector)
        ? ''
        : [...document.querySelectorAll(noticeSelector)].map((el) => el.textContent).join('\n');
    },
    timeoutInMilliseconds: WAIT_TIMEOUT_IN_MILLISECONDS,
    timeoutMessage: 'the confirm result notice never appeared',
    until: (text: string): boolean => text.includes(CONFIRM_RESULT_NOTICE_TEXT),
    vaultPath: vaultPath()
  });
  await settle();
}

/**
 * Closes every open modal with `Escape`, one at a time, and waits until none is left.
 */
async function closeAnyOpenModal(): Promise<void> {
  await pollInObsidian({
    input: { modalSelector: MODAL_SELECTOR },
    poll({ modalSelector }): boolean {
      return document.querySelector(modalSelector) === null;
    },
    async start({ lib: { pressKey }, modalSelector }): Promise<void> {
      // Sequential on purpose: each Escape closes the topmost modal only.
      while (document.querySelector(modalSelector)) {
        await pressKey({ key: 'Escape' });
        await sleep(100);
      }
    },
    timeoutInMilliseconds: WAIT_TIMEOUT_IN_MILLISECONDS,
    timeoutMessage: 'the open modals never closed',
    until: (isClosed: boolean): boolean => isClosed,
    vaultPath: vaultPath()
  });
}

/**
 * Removes every notice on screen: the plugin's own start-up notice and its once-a-minute tick would
 * otherwise drift into frames that are not about them.
 */
async function dismissNotices(): Promise<void> {
  await pollInObsidian({
    input: { noticeSelector: NOTICE_SELECTOR },
    poll({ noticeSelector }): boolean {
      return document.querySelector(noticeSelector) === null;
    },
    start({ noticeSelector }): void {
      for (const el of document.querySelectorAll(noticeSelector)) {
        el.remove();
      }
    },
    timeoutInMilliseconds: WAIT_TIMEOUT_IN_MILLISECONDS,
    timeoutMessage: 'the notices never went away',
    until: (isGone: boolean): boolean => isGone,
    vaultPath: vaultPath()
  });
}

/**
 * Presses `Enter` on the highlighted item, and waits until the select item modal is closed.
 */
async function pressEnterAndWaitForClose(): Promise<void> {
  await pollInObsidian({
    input: { selectItemModalSelector: SELECT_ITEM_MODAL_SELECTOR },
    poll({ selectItemModalSelector }): boolean {
      return document.querySelector(selectItemModalSelector) === null;
    },
    async start({ lib: { pressKey } }): Promise<void> {
      await pressKey({ key: 'Enter' });
    },
    timeoutInMilliseconds: WAIT_TIMEOUT_IN_MILLISECONDS,
    timeoutMessage: 'the select item modal never closed',
    until: (isClosed: boolean): boolean => isClosed,
    vaultPath: vaultPath()
  });
  await settle();
}

/**
 * Closes every modal and notice, opens the staged note in a fresh tab with its text put back, and parks the
 * caret at its end.
 */
async function resetState(): Promise<void> {
  await closeAnyOpenModal();
  await dismissNotices();

  await pollInObsidian({
    input: { noteContent: NOTE_CONTENT, notePath: NOTE_PATH },
    poll({ app }): string {
      return app.workspace.activeEditor?.editor?.getValue() ?? '';
    },
    async start({ app, noteContent, notePath }): Promise<void> {
      const note = app.vault.getFileByPath(notePath);
      if (!note) {
        throw new Error('The staged note is missing.');
      }

      const leaf = app.workspace.getLeaf(false);
      await leaf.openFile(note, { active: true, state: { mode: 'source' } });
      const editor = app.workspace.activeEditor?.editor;
      if (!editor) {
        throw new Error('The staged note has no editor.');
      }

      editor.setValue(noteContent);
      const lastLine = editor.lastLine();
      editor.setCursor({ ch: editor.getLine(lastLine).length, line: lastLine });
      editor.focus();
    },
    timeoutInMilliseconds: WAIT_TIMEOUT_IN_MILLISECONDS,
    timeoutMessage: 'the staged note never showed its text',
    until: (value: string): boolean => value === NOTE_CONTENT,
    vaultPath: vaultPath()
  });

  await settle();
}

/**
 * Runs one of the plugin's commands, and waits until the modal it opens is on screen.
 *
 * @param commandId - The command id, without the plugin id prefix.
 * @param modalSelector - The selector of the modal the command opens.
 */
async function runCommandAndWaitFor(commandId: string, modalSelector: string): Promise<void> {
  await pollInObsidian({
    input: { commandId, modalSelector, pluginId: PLUGIN_ID },
    poll({ modalSelector: selector }): boolean {
      return document.querySelector(selector) !== null;
    },
    start({ app, commandId: id, pluginId }): void {
      app.commands.executeCommandById(`${pluginId}:${id}`);
    },
    timeoutInMilliseconds: WAIT_TIMEOUT_IN_MILLISECONDS,
    timeoutMessage: `the ${commandId} command never opened its modal`,
    until: (isOpen: boolean): boolean => isOpen,
    vaultPath: vaultPath()
  });
  await settle();
}

async function settle(): Promise<void> {
  await evalInObsidian({
    async callback({ settleDelayInMilliseconds }): Promise<void> {
      await sleep(settleDelayInMilliseconds);
    },
    input: { settleDelayInMilliseconds: SETTLE_DELAY_IN_MILLISECONDS },
    vaultPath: vaultPath()
  });
}

async function shoot(): Promise<Uint8Array> {
  const bytes = await captureObsidianScreenshot({
    heightInPixels: HEIGHT_IN_PIXELS,
    vaultPath: vaultPath(),
    widthInPixels: WIDTH_IN_PIXELS
  });

  expect(readPngDimensions(bytes)).toStrictEqual({
    heightInPixels: HEIGHT_IN_PIXELS,
    widthInPixels: WIDTH_IN_PIXELS
  });

  return bytes;
}

/**
 * Presses the query into the modal's field, one trusted key at a time, and waits until the highlighted
 * item is the expected one.
 *
 * @param text - What to type.
 * @param expectedSelectedRow - The text the highlighted item must then carry.
 */
async function typeQuery(text: string, expectedSelectedRow: string): Promise<void> {
  await evalInObsidian({
    async callback({ lib: { pressKey }, text: query }): Promise<void> {
      // Sequential on purpose: keystrokes are ordered, and pressing them in parallel would race the field.
      for (const character of query) {
        await pressKey({ key: character });
      }
    },
    input: { text },
    vaultPath: vaultPath()
  });

  await pollInObsidian({
    input: { selectedRowSelector: SELECTED_ROW_SELECTOR },
    poll({ selectedRowSelector }): string {
      return document.querySelector(selectedRowSelector)?.textContent ?? '';
    },
    timeoutInMilliseconds: WAIT_TIMEOUT_IN_MILLISECONDS,
    timeoutMessage: `the modal never highlighted ${expectedSelectedRow}`,
    until: (row: string): boolean => row.includes(expectedSelectedRow),
    vaultPath: vaultPath()
  });
  await settle();
}

function vaultPath(): string {
  return getTemporaryVault().path;
}
