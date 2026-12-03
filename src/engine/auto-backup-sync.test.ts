import { describe, expect, it } from 'vitest';
import {
  isAutoBackupDue,
  isAutoBackupInitialized,
  loadAutoBackupPreferences,
  markAutoBackupInitialized,
  recordAutoBackupSuccess,
  saveAutoBackupPreferences,
  type AutoBackupPreferences,
} from './auto-backup-sync';

class MemoryStorage {
  private readonly values = new Map<string, string>();

  getItem(key: string): string | null {
    return this.values.get(key) ?? null;
  }

  setItem(key: string, value: string): void {
    this.values.set(key, value);
  }
}

describe('automatic backup preferences', () => {
  it('defaults to enabled with a 15-minute interval, but requires a successful backup first', () => {
    const preferences = loadAutoBackupPreferences(new MemoryStorage());

    expect(preferences).toEqual({
      enabled: true,
      intervalMinutes: 15,
      initializedAccountEmail: null,
      lastSuccessfulAt: null,
    });
    expect(isAutoBackupDue(preferences, 'user@example.com', Date.now() + 60 * 60_000)).toBe(false);
  });

  it('persists preferences and normalizes account emails for readiness checks', () => {
    const storage = new MemoryStorage();
    const preferences = markAutoBackupInitialized(loadAutoBackupPreferences(storage), ' User@Example.com ', '2026-01-01T00:00:00.000Z');

    saveAutoBackupPreferences(storage, preferences);

    expect(loadAutoBackupPreferences(storage)).toEqual(preferences);
    expect(isAutoBackupInitialized(preferences, 'user@example.com')).toBe(true);
    expect(isAutoBackupInitialized(preferences, 'another@example.com')).toBe(false);
  });

  it('runs only after the selected interval has passed and records successful syncs', () => {
    const preferences = markAutoBackupInitialized(loadAutoBackupPreferences(new MemoryStorage()), 'user@example.com', '2026-01-01T00:00:00.000Z');
    const thirtyMinutePreference: AutoBackupPreferences = { ...preferences, intervalMinutes: 30 };

    expect(isAutoBackupDue(preferences, 'user@example.com', Date.parse('2026-01-01T00:14:59.999Z'))).toBe(false);
    expect(isAutoBackupDue(preferences, 'user@example.com', Date.parse('2026-01-01T00:15:00.000Z'))).toBe(true);
    expect(isAutoBackupDue(thirtyMinutePreference, 'user@example.com', Date.parse('2026-01-01T00:29:59.999Z'))).toBe(false);
    expect(isAutoBackupDue({ ...preferences, enabled: false }, 'user@example.com', Date.parse('2026-01-01T00:30:00.000Z'))).toBe(false);
    expect(recordAutoBackupSuccess(preferences, 'other@example.com', '2026-01-01T01:00:00.000Z')).toBe(preferences);
    expect(recordAutoBackupSuccess(preferences, 'user@example.com', '2026-01-01T01:00:00.000Z').lastSuccessfulAt)
      .toBe('2026-01-01T01:00:00.000Z');
  });

  it('backs up immediately when an initialized account has no usable success timestamp', () => {
    const preferences = {
      ...markAutoBackupInitialized(loadAutoBackupPreferences(new MemoryStorage()), 'user@example.com'),
      lastSuccessfulAt: null,
    };

    expect(isAutoBackupDue(preferences, 'user@example.com')).toBe(true);
  });

  it('uses safe defaults for malformed stored preferences', () => {
    const storage = new MemoryStorage();
    storage.setItem('revisionAppAutoBackupPreferences', '{"enabled":"yes","intervalMinutes":3}');

    expect(loadAutoBackupPreferences(storage)).toEqual({
      enabled: true,
      intervalMinutes: 15,
      initializedAccountEmail: null,
      lastSuccessfulAt: null,
    });
  });
});
