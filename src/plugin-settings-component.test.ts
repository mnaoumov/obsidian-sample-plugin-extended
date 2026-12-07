import type { PluginNoticeComponent } from '@mnaoumov/obsidian-lib/components/plugin-notice-component';
import type { PluginSettingsState } from '@mnaoumov/obsidian-lib/components/plugin-settings-component';
import type { DataHandler } from '@mnaoumov/obsidian-lib/data-handler';
import type { PluginEventSource } from '@mnaoumov/obsidian-lib/plugin/plugin-event-source';
import type { MaybeReturn } from '@mnaoumov/typescript-lib/type';

import { PluginSettingsComponentBase } from '@mnaoumov/obsidian-lib/components/plugin-settings-component';
import { castTo } from '@mnaoumov/typescript-lib/object-utils';
import { strictProxy } from '@mnaoumov/typescript-test-toolkit/strict-proxy';
import {
  describe,
  expect,
  it,
  vi
} from 'vitest';

import { PluginSettingsComponent } from './plugin-settings-component.ts';
import {
  PluginSettings,
  TypedItem
} from './plugin-settings.ts';

interface ProtectedBase {
  readonly onLoadRecord: (record: unknown) => Promise<void>;
  readonly onLoadSettings: (loadedState: unknown, isInitialLoad: boolean) => Promise<void>;
  readonly onSaveSettings: (params: unknown) => Promise<void>;
  readonly onSavingRecord: (record: unknown) => Promise<void>;
  readonly registerValidator: (key: string, validator: unknown) => void;
  readonly registerValidators: () => void;
}

interface RegisteredValidator {
  readonly key: string;
  readonly validator: (value: string) => MaybeReturn<string>;
}

const protectedBasePrototype = castTo<ProtectedBase>(PluginSettingsComponentBase.prototype);

describe('PluginSettingsComponent', () => {
  let showNoticeMock: PluginNoticeComponent['showNotice'];

  function createComponent(): PluginSettingsComponent {
    showNoticeMock = vi.fn<PluginNoticeComponent['showNotice']>();
    return new PluginSettingsComponent({
      dataHandler: strictProxy<DataHandler>({}),
      pluginEventSource: strictProxy<PluginEventSource>({}),
      pluginNoticeComponent: strictProxy<PluginNoticeComponent>({ showNotice: showNoticeMock })
    });
  }

  it('should create an instance', () => {
    const component = createComponent();
    expect(component).toBeInstanceOf(PluginSettingsComponent);
  });

  it('should create default PluginSettings as defaultSettings', () => {
    const component = createComponent();
    expect(component.defaultSettings).toBeInstanceOf(PluginSettings);
  });

  describe('onLoadRecord', () => {
    it('should deserialize typedDropdownSetting from string', async () => {
      const component = createComponent();
      const record: Record<string, unknown> = {
        typedDropdownSetting: 'Bar'
      };
      await component['onLoadRecord'](record);
      expect(record['typedDropdownSetting']).toBe(TypedItem.Bar);
    });

    it('should deserialize typedMultipleDropdownSetting from string array', async () => {
      const component = createComponent();
      const record: Record<string, unknown> = {
        typedMultipleDropdownSetting: ['Foo', 'Baz']
      };
      await component['onLoadRecord'](record);
      const result = record['typedMultipleDropdownSetting'] as TypedItem[];
      expect(result).toEqual([TypedItem.Foo, TypedItem.Baz]);
    });

    it('should call super.onLoadRecord', async () => {
      const component = createComponent();
      const superSpy = vi.spyOn(protectedBasePrototype, 'onLoadRecord');
      const record: Record<string, unknown> = {};
      await component['onLoadRecord'](record);
      expect(superSpy).toHaveBeenCalledWith(record);
    });

    it('should not deserialize when typedDropdownSetting is absent', async () => {
      const component = createComponent();
      const record: Record<string, unknown> = {};
      await component['onLoadRecord'](record);
      expect(record['typedDropdownSetting']).toBeUndefined();
    });

    it('should not deserialize when typedMultipleDropdownSetting is absent', async () => {
      const component = createComponent();
      const record: Record<string, unknown> = {};
      await component['onLoadRecord'](record);
      expect(record['typedMultipleDropdownSetting']).toBeUndefined();
    });
  });

  describe('onLoadSettings', () => {
    it('should show notice when textSetting is bar', async () => {
      const component = createComponent();
      const state = castTo<PluginSettingsState<PluginSettings>>({ effectiveValues: { textSetting: 'bar' } });
      await component['onLoadSettings'](state, false);
      expect(showNoticeMock).toHaveBeenCalledWith('Sample text setting is bar');
    });

    it('should not show notice when textSetting is not bar', async () => {
      const component = createComponent();
      const state = castTo<PluginSettingsState<PluginSettings>>({ effectiveValues: { textSetting: 'other' } });
      await component['onLoadSettings'](state, false);
      expect(showNoticeMock).not.toHaveBeenCalled();
    });

    it('should call super.onLoadSettings', async () => {
      const component = createComponent();
      const superSpy = vi.spyOn(protectedBasePrototype, 'onLoadSettings');
      const state = castTo<PluginSettingsState<PluginSettings>>({ effectiveValues: { textSetting: 'other' } });
      await component['onLoadSettings'](state, true);
      expect(superSpy).toHaveBeenCalledWith(state, true);
    });
  });

  describe('onSaveSettings', () => {
    it('should show notice when changed from bar to baz', async () => {
      const component = createComponent();
      const newState = castTo<PluginSettingsState<PluginSettings>>({ effectiveValues: { textSetting: 'baz' } });
      const oldState = castTo<PluginSettingsState<PluginSettings>>({ effectiveValues: { textSetting: 'bar' } });
      await component['onSaveSettings']({ context: undefined, newState, oldState });
      expect(showNoticeMock).toHaveBeenCalledWith('Sample text setting is changed from bar to baz');
    });

    it('should not show notice when changed from something else to baz', async () => {
      const component = createComponent();
      const newState = castTo<PluginSettingsState<PluginSettings>>({ effectiveValues: { textSetting: 'baz' } });
      const oldState = castTo<PluginSettingsState<PluginSettings>>({ effectiveValues: { textSetting: 'other' } });
      await component['onSaveSettings']({ context: undefined, newState, oldState });
      expect(showNoticeMock).not.toHaveBeenCalled();
    });

    it('should not show notice when baz to bar', async () => {
      const component = createComponent();
      const newState = castTo<PluginSettingsState<PluginSettings>>({ effectiveValues: { textSetting: 'bar' } });
      const oldState = castTo<PluginSettingsState<PluginSettings>>({ effectiveValues: { textSetting: 'baz' } });
      await component['onSaveSettings']({ context: undefined, newState, oldState });
      expect(showNoticeMock).not.toHaveBeenCalled();
    });

    it('should call super.onSaveSettings', async () => {
      const component = createComponent();
      const superSpy = vi.spyOn(protectedBasePrototype, 'onSaveSettings');
      const newState = castTo<PluginSettingsState<PluginSettings>>({ effectiveValues: { textSetting: 'other' } });
      const oldState = castTo<PluginSettingsState<PluginSettings>>({ effectiveValues: { textSetting: 'other' } });
      await component['onSaveSettings']({ context: undefined, newState, oldState });
      expect(superSpy).toHaveBeenCalledWith({ context: undefined, newState, oldState });
    });
  });

  describe('onSavingRecord', () => {
    it('should serialize typedDropdownSetting to string', async () => {
      const component = createComponent();
      const record: Record<string, unknown> = {
        typedDropdownSetting: TypedItem.Bar
      };
      await component['onSavingRecord'](record);
      expect(record['typedDropdownSetting']).toBe('Bar');
    });

    it('should serialize typedMultipleDropdownSetting to string array', async () => {
      const component = createComponent();
      const record: Record<string, unknown> = {
        typedMultipleDropdownSetting: [TypedItem.Foo, TypedItem.Baz]
      };
      await component['onSavingRecord'](record);
      expect(record['typedMultipleDropdownSetting']).toEqual(['Foo', 'Baz']);
    });

    it('should call super.onSavingRecord', async () => {
      const component = createComponent();
      const superSpy = vi.spyOn(protectedBasePrototype, 'onSavingRecord');
      const record: Record<string, unknown> = {};
      await component['onSavingRecord'](record);
      expect(superSpy).toHaveBeenCalledWith(record);
    });

    it('should not serialize when typedDropdownSetting is absent', async () => {
      const component = createComponent();
      const record: Record<string, unknown> = {};
      await component['onSavingRecord'](record);
      expect(record['typedDropdownSetting']).toBeUndefined();
    });

    it('should not serialize when typedMultipleDropdownSetting is absent', async () => {
      const component = createComponent();
      const record: Record<string, unknown> = {};
      await component['onSavingRecord'](record);
      expect(record['typedMultipleDropdownSetting']).toBeUndefined();
    });
  });

  describe('registerValidators', () => {
    function captureRegisteredValidators(): RegisteredValidator[] {
      const registeredValidators: RegisteredValidator[] = [];
      vi.spyOn(protectedBasePrototype, 'registerValidator').mockImplementation(
        (key, validator) => {
          registeredValidators.push({ key, validator: castTo<(value: string) => string | undefined>(validator) });
        }
      );
      return registeredValidators;
    }

    it('should register textSetting validator that rejects foo', () => {
      const component = createComponent();
      const registeredValidators = captureRegisteredValidators();
      component['registerValidators']();
      const textValidator = registeredValidators.find((v) => v.key === 'textSetting');
      expect(textValidator).toBeDefined();
      expect(textValidator?.validator('foo')).toBe('Foo is not allowed');
    });

    it('should register textSetting validator that allows other values', () => {
      const component = createComponent();
      const registeredValidators = captureRegisteredValidators();
      component['registerValidators']();
      const textValidator = registeredValidators.find((v) => v.key === 'textSetting');
      expect(textValidator?.validator('bar')).toBeUndefined();
    });

    it('should call super.registerValidators', () => {
      const component = createComponent();
      const superSpy = vi.spyOn(protectedBasePrototype, 'registerValidators');
      component['registerValidators']();
      expect(superSpy).toHaveBeenCalled();
    });
  });
});
