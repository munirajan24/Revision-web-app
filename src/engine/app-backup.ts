import { parseCompleteRevisionProgress, type CompleteRevisionProgress } from './complete-revision-progress';
import { isCalendarDate, type ChecklistItem, type ChecklistSection, type InterviewChecklist, type InterviewRecord, type InterviewStore, type SkillChecklist } from './interviews';
import { isJobApplicationStore, JOB_APPLICATION_PLATFORMS, type JobApplicationDay, type JobApplicationStore } from './job-applications';
import { createProgressBackup, mergeProgressRecords, parseProgressBackup, replaceProgressRecords, type ImportedProgressBackup, type ProgressBackupState } from './progress-transfer';
import { mergeMobileInterviewBackups, parseMobileInterviewBackup, type MobileInterviewBackup } from './mobile-interview';
import { emptySmartRevisionData } from './smart-revision';

export interface AppBackupState {
  coding: ProgressBackupState;
  completeRevisionProgress: CompleteRevisionProgress;
  interviews: InterviewStore;
  jobApplications: JobApplicationStore;
  mobileInterview: MobileInterviewBackup;
}

export interface AppBackup extends AppBackupState {
  version: 3;
  exportedAt: string;
}

export type AppBackupSection = 'coding' | 'completeRevision' | 'interviews' | 'jobApplications' | 'mobileInterview';

export interface ParsedAppBackup {
  version: 1 | 2 | 3;
  exportedAt?: string;
  sections: AppBackupSection[];
  coding?: ImportedProgressBackup;
  completeRevisionProgress?: CompleteRevisionProgress;
  interviews?: InterviewStore;
  jobApplications?: JobApplicationStore;
  mobileInterview?: MobileInterviewBackup;
}

export function createAppBackup(state: AppBackupState, exportedAt = new Date().toISOString()): AppBackup {
  const codingBackup = createProgressBackup(state.coding, exportedAt);
  const { version: _version, exportedAt: _codingExportedAt, ...coding } = codingBackup;

  return {
    version: 3,
    exportedAt,
    coding,
    completeRevisionProgress: state.completeRevisionProgress,
    interviews: state.interviews,
    jobApplications: state.jobApplications,
    mobileInterview: {
      ...state.mobileInterview,
      revision: state.mobileInterview.revision ?? emptySmartRevisionData(Date.parse(exportedAt)),
    },
  };
}

export function hasMeaningfulAppProgress(state: AppBackupState): boolean {
  const hasCodingProgress = Object.values(state.coding.progress).some((record) => (
    record.status !== undefined && record.status !== 'not_started'
    || ['attempts', 'successfulAttempts', 'failedAttempts', 'hintsUsed', 'totalTimeSeconds'].some((field) => (
      typeof record[field] === 'number' && record[field] > 0
    ))
    || record.solutionViewed === true
    || record.bookmarked === true
    || record.important === true
    || record.importance !== undefined && record.importance !== null
    || typeof record.notes === 'string' && record.notes.trim().length > 0
    || typeof record.lastAttemptedAt === 'string'
    || typeof record.nextReviewAt === 'string'
  ));
  const hasDrafts = Object.values(state.coding.drafts).some((draft) => draft.trim().length > 0);
  const hasCompleteRevisionProgress = Object.values(state.completeRevisionProgress).some((entry) => (
    entry.status === 'learning' || entry.status === 'mastered' || entry.bookmarked === true
  ));
  const hasInterviewProgress = state.interviews.interviews.length > 0;
  const hasJobApplicationProgress = Object.values(state.jobApplications.completionByDate).some((day) => (
    day.android.length > 0 || day.springBoot.length > 0
  ));
  const mobile = state.mobileInterview;
  const hasMobileInterviewProgress = mobile.activeSession !== null
    || mobile.history.length > 0
    || mobile.schedules.length > 0
    || Object.keys(mobile.questionStats.questions).length > 0
    || mobile.questionStats.attendanceEvents.length > 0
    || mobile.questionStats.skippedEvents.length > 0
    || Object.keys(mobile.questionStats.answerEvents).length > 0
    || mobile.learnProgress.tracks.length > 0
    || Object.keys(mobile.revision?.questions ?? {}).length > 0
    || Object.keys(mobile.revision?.assessmentEvents ?? {}).length > 0
    || mobile.revision?.interviewDate !== null && mobile.revision?.interviewDate !== undefined;

  return hasCodingProgress
    || hasDrafts
    || hasCompleteRevisionProgress
    || hasInterviewProgress
    || hasJobApplicationProgress
    || hasMobileInterviewProgress;
}

export function parseAppBackup(serialized: string, problemIds: readonly number[]): ParsedAppBackup | undefined {
  let parsed: unknown;
  try {
    parsed = JSON.parse(serialized);
  } catch {
    return undefined;
  }

  if (!isRecord(parsed) || parsed.version !== 1 && parsed.version !== 2 && parsed.version !== 3) return undefined;
  if (parsed.exportedAt !== undefined && !isValidDate(parsed.exportedAt)) return undefined;

  if (parsed.version === 2 || parsed.version === 3) {
    if (!isValidDate(parsed.exportedAt)) return undefined;

    const coding = parseFullCodingBackup(parsed.coding, parsed.exportedAt, problemIds);
    const completeRevisionProgress = parseCompleteRevisionProgress(parsed.completeRevisionProgress);
    const interviews = isValidInterviewStore(parsed.interviews) ? parsed.interviews : undefined;
    const jobApplications = isJobApplicationStore(parsed.jobApplications) ? parsed.jobApplications : undefined;
    const mobileInterview = parsed.version === 3 ? parseMobileInterviewBackup(parsed.mobileInterview) : undefined;
    if (!coding || !completeRevisionProgress || !interviews || !jobApplications || (parsed.version === 3 && !mobileInterview)) return undefined;
    const sections: AppBackupSection[] = ['coding', 'completeRevision', 'interviews', 'jobApplications'];
    if (mobileInterview) sections.push('mobileInterview');

    return {
      version: parsed.version,
      exportedAt: parsed.exportedAt,
      sections,
      coding,
      completeRevisionProgress,
      interviews,
      jobApplications,
      ...(mobileInterview ? { mobileInterview } : {}),
    };
  }

  if (isRecord(parsed.progress)) {
    const coding = parseProgressBackup(serialized, problemIds);
    if (!coding) return undefined;
    return { version: 1, exportedAt: coding.exportedAt, sections: ['coding'], coding };
  }

  const interviews = { version: 1, catalog: parsed.catalog, interviews: parsed.interviews };
  if (!isValidInterviewStore(interviews)) return undefined;

  if (parsed.jobApplications !== undefined && !isJobApplicationStore(parsed.jobApplications)) return undefined;

  const sections: AppBackupSection[] = ['interviews'];
  if (parsed.jobApplications !== undefined) sections.push('jobApplications');

  return {
    version: 1,
    exportedAt: parsed.exportedAt as string | undefined,
    sections,
    interviews,
    jobApplications: parsed.jobApplications as JobApplicationStore | undefined,
  };
}

export function mergeInterviewStores(current: InterviewStore, incoming: InterviewStore): InterviewStore {
  return {
    version: 1,
    catalog: mergeById(current.catalog, incoming.catalog),
    interviews: mergeById(current.interviews, incoming.interviews),
  };
}

export function mergeJobApplicationStores(current: JobApplicationStore, incoming: JobApplicationStore): JobApplicationStore {
  const completionByDate = { ...current.completionByDate };

  Object.entries(incoming.completionByDate).forEach(([date, incomingDay]) => {
    const currentDay = completionByDate[date] ?? { android: [], springBoot: [] };
    completionByDate[date] = mergeJobApplicationDay(currentDay, incomingDay);
  });

  return { ...current, completionByDate };
}

export { mergeProgressRecords, replaceProgressRecords };

function parseFullCodingBackup(value: unknown, exportedAt: string, problemIds: readonly number[]): ImportedProgressBackup | undefined {
  if (!isRecord(value)) return undefined;
  const serialized = JSON.stringify({ version: 1, exportedAt, ...value });
  const backup = parseProgressBackup(serialized, problemIds);

  if (!backup || backup.theme === undefined || backup.language === undefined || backup.mode === undefined || backup.selectedProblemId === undefined) return undefined;
  return backup;
}

function mergeJobApplicationDay(current: JobApplicationDay, incoming: JobApplicationDay): JobApplicationDay {
  const mergePlatforms = (first: string[], second: string[]) => (
    JOB_APPLICATION_PLATFORMS.filter((platform) => first.includes(platform) || second.includes(platform))
  );

  return {
    android: mergePlatforms(current.android, incoming.android),
    springBoot: mergePlatforms(current.springBoot, incoming.springBoot),
  };
}

function mergeById<T extends { id: string }>(current: T[], incoming: T[]): T[] {
  const merged = new Map(current.map((item) => [item.id, item]));
  incoming.forEach((item) => merged.set(item.id, item));
  return [...merged.values()];
}

function isValidInterviewStore(value: unknown): value is InterviewStore {
  if (!isRecord(value) || value.version !== 1 || !Array.isArray(value.catalog) || !Array.isArray(value.interviews)) return false;

  const catalog = value.catalog as unknown[];
  const interviews = value.interviews as unknown[];
  return hasUniqueIds(catalog, isSkillChecklist)
    && hasUniqueIds(interviews, isInterviewRecord);
}

function hasUniqueIds<T extends { id: string }>(items: unknown[], isValid: (item: unknown) => item is T): boolean {
  if (!items.every(isValid)) return false;
  const ids = items.map((item) => (item as T).id);
  return new Set(ids).size === ids.length;
}

function isSkillChecklist(value: unknown): value is SkillChecklist {
  return isRecord(value)
    && isNonEmptyString(value.id)
    && typeof value.title === 'string'
    && Array.isArray(value.sections)
    && value.sections.every(isChecklistSection);
}

function isChecklistSection(value: unknown): value is ChecklistSection {
  return isRecord(value)
    && isNonEmptyString(value.id)
    && typeof value.title === 'string'
    && Array.isArray(value.items)
    && value.items.every(isChecklistItem);
}

function isChecklistItem(value: unknown): value is ChecklistItem {
  return isRecord(value)
    && isNonEmptyString(value.id)
    && typeof value.text === 'string'
    && (value.codeTerms === undefined || (Array.isArray(value.codeTerms) && value.codeTerms.every((term) => typeof term === 'string')))
    && (value.priority === undefined || value.priority === 'high' || value.priority === 'low');
}

function isInterviewChecklist(value: unknown): value is InterviewChecklist {
  return isRecord(value)
    && isNonEmptyString(value.checklistId)
    && typeof value.checklistTitle === 'string'
    && Array.isArray(value.sections)
    && value.sections.every(isChecklistSection)
    && Array.isArray(value.completedItemIds)
    && value.completedItemIds.every((id) => typeof id === 'string');
}

function isInterviewRecord(value: unknown): value is InterviewRecord {
  return isRecord(value)
    && isNonEmptyString(value.id)
    && isCalendarDate(value.date as string)
    && typeof value.title === 'string'
    && typeof value.company === 'string'
    && typeof value.notes === 'string'
    && ['scheduled', 'attended', 'not_attended'].includes(value.attendance as string)
    && Array.isArray(value.checklists)
    && value.checklists.every(isInterviewChecklist)
    && isValidDate(value.createdAt);
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.length > 0;
}

function isValidDate(value: unknown): value is string {
  return typeof value === 'string' && value.length > 0 && Number.isFinite(Date.parse(value));
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}