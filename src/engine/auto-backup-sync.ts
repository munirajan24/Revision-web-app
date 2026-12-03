export const AUTO_BACKUP_INTERVALS = [15, 30, 60] as const;

export type AutoBackupIntervalMinutes = typeof AUTO_BACKUP_INTERVALS[number];

export interface AutoBackupPreferences {
  enabled: boolean;
  intervalMinutes: AutoBackupIntervalMinutes;
  initializedAccountEmail: string | null;
  lastSuccessfulAt: string | null;
}

const STORAGE_KEY = 'revisionAppAutoBackupPreferences';

const defaultPreferences: AutoBackupPreferences = {
  enabled: true,
  intervalMinutes: 15,
  initializedAccountEmail: null,
  lastSuccessfulAt: null,
};

export function loadAutoBackupPreferences(storage: Pick<Storage, 'getItem'>): AutoBackupPreferences {
  const serialized = storage.getItem(STORAGE_KEY);
  if (!serialized) return { ...defaultPreferences };

  let value: unknown;
  try {
    value = JSON.parse(serialized);
  } catch {
    return { ...defaultPreferences };
  }
  if (!isRecord(value)) return { ...defaultPreferences };

  const intervalMinutes = AUTO_BACKUP_INTERVALS.find((interval) => interval === value.intervalMinutes)
    ?? defaultPreferences.intervalMinutes;
  const lastSuccessfulAt = typeof value.lastSuccessfulAt === 'string' &&
    Number.isFinite(Date.parse(value.lastSuccessfulAt))
    ? value.lastSuccessfulAt
    : null;

  return {
    enabled: typeof value.enabled === 'boolean' ? value.enabled : defaultPreferences.enabled,
    intervalMinutes,
    initializedAccountEmail: normalizeEmail(value.initializedAccountEmail),
    lastSuccessfulAt,
  };
}

export function saveAutoBackupPreferences(
  storage: Pick<Storage, 'setItem'>,
  preferences: AutoBackupPreferences,
): void {
  storage.setItem(STORAGE_KEY, JSON.stringify(preferences));
}

export function markAutoBackupInitialized(
  preferences: AutoBackupPreferences,
  accountEmail: string,
  successfulAt = new Date().toISOString(),
): AutoBackupPreferences {
  const normalizedEmail = normalizeEmail(accountEmail);
  if (!normalizedEmail) return preferences;

  return {
    ...preferences,
    initializedAccountEmail: normalizedEmail,
    lastSuccessfulAt: successfulAt,
  };
}

export function recordAutoBackupSuccess(
  preferences: AutoBackupPreferences,
  accountEmail: string,
  successfulAt = new Date().toISOString(),
): AutoBackupPreferences {
  if (!isAutoBackupInitialized(preferences, accountEmail)) return preferences;
  return { ...preferences, lastSuccessfulAt: successfulAt };
}

export function isAutoBackupInitialized(preferences: AutoBackupPreferences, accountEmail: string | null | undefined): boolean {
  const normalizedEmail = normalizeEmail(accountEmail);
  return Boolean(normalizedEmail && preferences.initializedAccountEmail === normalizedEmail);
}

export function isAutoBackupDue(
  preferences: AutoBackupPreferences,
  accountEmail: string | null | undefined,
  now = Date.now(),
): boolean {
  if (!preferences.enabled || !isAutoBackupInitialized(preferences, accountEmail)) {
    return false;
  }

  if (!preferences.lastSuccessfulAt) return true;
  const lastSuccessfulAt = Date.parse(preferences.lastSuccessfulAt);
  if (!Number.isFinite(lastSuccessfulAt)) return true;
  return now - lastSuccessfulAt >= preferences.intervalMinutes * 60_000;
}

function normalizeEmail(value: unknown): string | null {
  return typeof value === 'string' && value.trim() ? value.trim().toLowerCase() : null;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}
