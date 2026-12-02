export type DrillSetupMode = 'syntax' | 'kotlin-topic-drill' | 'android-topic-drill';
export type DrillQuestionCount = '10' | '20' | 'all';
export type DrillTimerSeconds = 30 | 60 | 120;

export interface DrillSetupPreference {
  questionCount: DrillQuestionCount;
  timerEnabled: boolean;
  timerSeconds: DrillTimerSeconds;
}

export type DrillSetupDefaults = Record<DrillSetupMode, DrillSetupPreference>;

export const DRILL_SETUP_DEFAULTS_STORAGE_KEY = 'kotlin-interview-trainer-drill-setup-defaults-v1';

export const DEFAULT_DRILL_SETUP_DEFAULTS: DrillSetupDefaults = {
  syntax: { questionCount: '10', timerEnabled: true, timerSeconds: 30 },
  'kotlin-topic-drill': { questionCount: '10', timerEnabled: true, timerSeconds: 30 },
  'android-topic-drill': { questionCount: '10', timerEnabled: true, timerSeconds: 30 },
};

export function loadDrillSetupDefaults(storage: Pick<Storage, 'getItem'>): DrillSetupDefaults {
  const stored = storage.getItem(DRILL_SETUP_DEFAULTS_STORAGE_KEY);
  if (!stored) return cloneDefaults();

  try {
    const parsed: unknown = JSON.parse(stored);
    if (!isRecord(parsed) || parsed.version !== 1 || !isRecord(parsed.defaults)) return cloneDefaults();
    const defaults = {} as DrillSetupDefaults;
    for (const mode of Object.keys(DEFAULT_DRILL_SETUP_DEFAULTS) as DrillSetupMode[]) {
      const preference = parsed.defaults[mode];
      if (!isPreference(preference)) return cloneDefaults();
      defaults[mode] = { ...preference };
    }
    return defaults;
  } catch {
    return cloneDefaults();
  }
}

export function saveDrillSetupDefaults(
  storage: Pick<Storage, 'setItem'>,
  defaults: DrillSetupDefaults,
): void {
  storage.setItem(DRILL_SETUP_DEFAULTS_STORAGE_KEY, JSON.stringify({ version: 1, defaults }));
}

function isPreference(value: unknown): value is DrillSetupPreference {
  return isRecord(value)
    && (value.questionCount === '10' || value.questionCount === '20' || value.questionCount === 'all')
    && typeof value.timerEnabled === 'boolean'
    && (value.timerSeconds === 30 || value.timerSeconds === 60 || value.timerSeconds === 120);
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function cloneDefaults(): DrillSetupDefaults {
  return {
    syntax: { ...DEFAULT_DRILL_SETUP_DEFAULTS.syntax },
    'kotlin-topic-drill': { ...DEFAULT_DRILL_SETUP_DEFAULTS['kotlin-topic-drill'] },
    'android-topic-drill': { ...DEFAULT_DRILL_SETUP_DEFAULTS['android-topic-drill'] },
  };
}
