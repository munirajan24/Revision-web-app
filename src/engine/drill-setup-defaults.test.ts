import { describe, expect, it } from 'vitest';
import {
  DEFAULT_DRILL_SETUP_DEFAULTS,
  DRILL_SETUP_DEFAULTS_STORAGE_KEY,
  loadDrillSetupDefaults,
  saveDrillSetupDefaults,
} from './drill-setup-defaults';

function createStorage() {
  const entries = new Map<string, string>();
  return {
    getItem: (key: string) => entries.get(key) ?? null,
    setItem: (key: string, value: string) => entries.set(key, value),
  };
}

describe('drill setup defaults', () => {
  it('loads defaults when storage is empty and persists settings per drill', () => {
    const storage = createStorage();
    expect(loadDrillSetupDefaults(storage)).toEqual(DEFAULT_DRILL_SETUP_DEFAULTS);

    const defaults = loadDrillSetupDefaults(storage);
    defaults.syntax = { questionCount: '20', timerEnabled: true, timerSeconds: 60 };
    saveDrillSetupDefaults(storage, defaults);

    expect(storage.getItem(DRILL_SETUP_DEFAULTS_STORAGE_KEY)).toContain('"questionCount":"20"');
    expect(loadDrillSetupDefaults(storage)).toEqual({
      ...DEFAULT_DRILL_SETUP_DEFAULTS,
      syntax: { questionCount: '20', timerEnabled: true, timerSeconds: 60 },
    });
  });

  it('falls back to built-in defaults for invalid stored values', () => {
    const storage = createStorage();
    storage.setItem(DRILL_SETUP_DEFAULTS_STORAGE_KEY, JSON.stringify({
      version: 1,
      defaults: { syntax: { questionCount: '5' } },
    }));

    expect(loadDrillSetupDefaults(storage)).toEqual(DEFAULT_DRILL_SETUP_DEFAULTS);
  });
});
