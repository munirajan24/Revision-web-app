import { useCallback, useEffect, useId, useMemo, useRef, useState, type ReactNode } from 'react';
import type { KeyboardEvent as ReactKeyboardEvent, MouseEvent as ReactMouseEvent, PointerEvent as ReactPointerEvent } from 'react';
import { createPortal } from 'react-dom';
import CodingInterviewExperience, { CodingInterviewErrorBoundary } from './CodingInterviewExperience';
import { MobileInterviewMatching, MobileInterviewMatchingAnswer } from './MobileInterviewMatching';
import { useAppDialog } from './AppDialogProvider';
import LearnQA from './LearnQA';
import { getMobileCodingQuestionBank, getMobileQuestionBank, getMobileQuestionSets, type MobileBankQuestion } from '../data/mobile-interview-bank';
import { getAndroidSyntaxSampleBank } from '../data/android-syntax-samples';
import {
  buildKotlinTopicDrillPrompts,
  KOTLIN_TOPIC_DRILL_TITLE,
  KOTLIN_TOPIC_DRILL_TOPICS,
  migrateKotlinTopicDrillSession,
  kotlinTopicDrillMappings,
} from '../data/kotlin-topic-drill';
import {
  ANDROID_TOPIC_DRILL_TITLE,
  ANDROID_TOPIC_DRILL_TOPICS,
  androidTopicDrillMappings,
  buildAndroidTopicDrillPrompts,
  migrateAndroidTopicDrillSession,
} from '../data/android-topic-drill';
import { buildSyntaxAnswerCard } from '../data/syntax-quiz-answer-card';
import {
  buildSyntaxQuizRound,
  filterSyntaxQuizQuestions,
  getSyntaxQuestionById,
  getSyntaxQuizBank,
  syntaxGroupMnemonics,
} from '../data/syntax-quiz-bank';
import { syntaxReference } from '../data/syntax-reference';
import {
  getSyntaxCycleAppearanceCounts,
  getSyntaxEligibleQuestions,
  getSyntaxPriorityFromStars,
  selectSyntaxDrillQuestions,
  SYNTAX_DRILL_CONFIG,
  type SyntaxSelectorFilters,
  type SyntaxSelectorQuestion,
} from '../engine/syntax-drill-selector';
import {
  loadDrillSetupDefaults,
  saveDrillSetupDefaults,
  type DrillQuestionCount,
  type DrillSetupDefaults,
  type DrillSetupMode,
  type DrillSetupPreference,
  type DrillTimerSeconds,
} from '../engine/drill-setup-defaults';
import { formatAppDate, formatAppDateKey, formatAppDateTime, formatAppFileDateTime } from '../utils/date-format';
import {
  abortMobileInterviewSession,
  areMobileInterviewMatchingPairsComplete,
  createMobileInterviewSession,
  clearMobileInterviewQuestionStats,
  expireMobileInterviewPrompt,
  finishMobileInterviewSession,
  formatMobileInterviewQaText,
  getMobileInterviewRemainingSeconds,
  getMobileInterviewMatchingScore,
  isProgramInterviewPrompt,
  loadMobileInterviewHistory,
  loadMobileInterviewQuestionStats,
  loadMobileInterviewSchedules,
  loadMobileInterviewSession,
  moveMobileInterviewToPrompt,
  pauseMobileInterviewSession,
  resumeMobileInterviewSession,
  retryCodingInterviewPromptWithExtraTime,
  recordMobileInterviewQuestionAnswerResult,
  recordMobileInterviewQuestionAttendance,
  recordMobileInterviewQuestionSkipped,
  setMobileInterviewQuestionImportanceRating,
  saveMobileInterviewHistory,
  saveMobileInterviewSchedules,
  saveMobileInterviewSession,
  shuffleMobileInterviewMatchingRightOrder,
  type MobileInterviewSchedule,
  type MobileInterviewPrompt,
  type MobileInterviewQuestionStats,
  type MobileInterviewSession,
  type MobileInterviewPickReason,
  type MobileInterviewTrack,
  shouldAutoAdvanceAfterFeedback,
} from '../engine/mobile-interview';
import {
  applyRevisionAssessment,
  autoPromoteQuestion,
  buildRevisionSelection,
  calculateCoverage,
  DAY_MS,
  getRevisionRecord,
  getRevisionSummary,
  loadSmartRevisionData,
  saveSmartRevisionData,
  setRevisionPriority,
  SMART_REVISION_CONFIG,
  type RevisionPriority,
  type RevisionResult,
  type SmartRevisionData,
} from '../engine/smart-revision';
import {
  getLearnStages,
  loadLearnProgress,
  recordLearnQuizSummary,
  saveLearnProgress,
  type LearnProgress,
  type LearnStage,
  type LearnTrackProgress,
} from '../engine/learn-track';

type MobileInterviewScreen = 'home' | 'practice' | 'sets' | 'history' | 'revision' | 'syntax' | 'kotlin-topic-drill' | 'android-topic-drill' | 'session' | 'recap';
type SyntaxLanguageSelection = 'kotlin' | 'java' | 'both';
type SyntaxRoundSize = DrillQuestionCount;

interface SyntaxSelectableBankQuestion extends SyntaxSelectorQuestion {
  bankQuestion: MobileBankQuestion;
}

interface KotlinTopicDrillSelectableQuestion extends SyntaxSelectorQuestion {
  prompt: MobileInterviewPrompt;
}

type SessionActionDialog = 'pause' | 'abort' | null;

const QUESTION_TIME_OPTIONS = [30, ...Array.from({ length: 30 }, (_, index) => (index + 1) * 60)];
const QUESTION_TIME_OPTION_ROW_HEIGHT = 48;
const kotlinTopicDrillMappingsByDrillId = new Map(
  kotlinTopicDrillMappings.map((mapping) => [mapping.drillQuestionId, mapping]),
);
const androidTopicDrillMappingsByDrillId = new Map(
  androidTopicDrillMappings.map((mapping) => [mapping.drillQuestionId, mapping]),
);

function isTopicDrillMode(mode?: MobileInterviewSession['mode']): boolean {
  return mode === 'topic-drill' || mode === 'android-topic-drill';
}

function getTopicDrillTitle(mode?: MobileInterviewSession['mode']): string {
  return mode === 'android-topic-drill' ? ANDROID_TOPIC_DRILL_TITLE : KOTLIN_TOPIC_DRILL_TITLE;
}

function getDrillModeLabel(mode: DrillSetupMode): string {
  if (mode === 'syntax') return 'Syntax Drill';
  return mode === 'android-topic-drill' ? ANDROID_TOPIC_DRILL_TITLE : KOTLIN_TOPIC_DRILL_TITLE;
}

function getMobileInterviewScreenFromHistoryState(state: unknown): MobileInterviewScreen | null {
  if (!state || typeof state !== 'object') return null;
  const screen = (state as Record<string, unknown>).mobileInterviewScreen;
  switch (screen) {
    case 'home':
    case 'practice':
    case 'sets':
    case 'history':
    case 'revision':
    case 'syntax':
    case 'kotlin-topic-drill':
    case 'android-topic-drill':
    case 'session':
    case 'recap':
      return screen;
    default:
      return null;
  }
}

function withMobileInterviewScreen(state: unknown, screen: MobileInterviewScreen): Record<string, unknown> {
  const stateObject = state && typeof state === 'object'
    ? state as Record<string, unknown>
    : {};
  return { ...stateObject, mobileInterviewScreen: screen };
}

function getMobileInterviewFlowName(mode?: MobileInterviewSession['mode']): string {
  if (mode === 'revision') return 'revision';
  if (mode === 'syntax') return 'Syntax Drill';
  if (isTopicDrillMode(mode)) return getTopicDrillTitle(mode);
  return 'interview';
}

function getMobileInterviewSetupScreen(mode?: MobileInterviewSession['mode'], fallback: MobileInterviewScreen = 'home'): MobileInterviewScreen {
  if (mode === 'revision') return 'revision';
  if (mode === 'syntax') return 'syntax';
  if (mode === 'topic-drill') return 'kotlin-topic-drill';
  if (mode === 'android-topic-drill') return 'android-topic-drill';
  return fallback;
}

function getMobileInterviewModeQuery(mode?: MobileInterviewSession['mode']): string | null {
  if (mode === 'revision') return 'revision';
  if (mode === 'syntax') return 'syntax';
  if (mode === 'topic-drill') return 'topic-drill';
  if (mode === 'android-topic-drill') return 'android-topic-drill';
  return null;
}

function getMobileInterviewHistoryTitle(session: Pick<MobileInterviewSession, 'mode' | 'title' | 'stageId' | 'track'>): string {
  if (session.mode === 'learn') return `Learn · ${getLearnStageLabel(session.stageId)}`;
  if (session.mode === 'revision') return `Revision · ${session.title ?? 'Smart Revision'}`;
  if (session.mode === 'syntax') return session.title ?? 'Syntax Drill';
  if (isTopicDrillMode(session.mode)) return session.title ?? getTopicDrillTitle(session.mode);
  return session.title ?? `${trackLabel(session.track)} interview`;
}

export default function MobileInterview() {
  const { confirm: confirmDialog, alert: showAlert } = useAppDialog();
  const [session, setSession] = useState<MobileInterviewSession | null>(() => {
    const savedSession = loadMobileInterviewSession(localStorage);
    return savedSession
      ? migrateAndroidTopicDrillSession(migrateKotlinTopicDrillSession(savedSession))
      : null;
  });
  const [screen, setScreen] = useState<MobileInterviewScreen>(() => {
    const historyScreen = getMobileInterviewScreenFromHistoryState(window.history.state);
    if (historyScreen) return historyScreen;
    const mode = new URLSearchParams(window.location.search).get('mode');
    return mode === 'revision'
      ? 'revision'
      : mode === 'syntax'
        ? 'syntax'
        : mode === 'topic-drill'
          ? 'kotlin-topic-drill'
          : mode === 'android-topic-drill'
            ? 'android-topic-drill'
          : 'home';
  });
  const [learnMode, setLearnMode] = useState(() => new URLSearchParams(window.location.search).get('mode') === 'learn');
  const [learnProgress, setLearnProgress] = useState<LearnProgress>(() => loadLearnProgress(localStorage));
  const [revisionData, setRevisionData] = useState<SmartRevisionData>(() => loadSmartRevisionData(localStorage));
  const [revisionSetupOpen, setRevisionSetupOpen] = useState(false);
  const [revisionSetIds, setRevisionSetIds] = useState<string[]>([]);
  const [revisionSectionIds, setRevisionSectionIds] = useState<string[]>([]);
  const [revisionSessionSize, setRevisionSessionSize] = useState<number>(() => revisionData.settings.sessionSize);
  const [revisionAdvancedOpen, setRevisionAdvancedOpen] = useState(false);
  const [revisionNotice, setRevisionNotice] = useState('');
  const revisionDialogRef = useRef<HTMLElement>(null);
  const revisionCloseButtonRef = useRef<HTMLButtonElement>(null);
  const [learnResumeTrackId, setLearnResumeTrackId] = useState('');
  const [learnResumeStageId, setLearnResumeStageId] = useState('');
  const [historyFilter, setHistoryFilter] = useState<'all' | 'interview' | 'learn' | 'revision' | 'syntax' | 'topic-drill' | 'android-topic-drill'>('all');
  const [sessionActionDialog, setSessionActionDialog] = useState<SessionActionDialog>(null);
  const sessionActionCancelRef = useRef<HTMLButtonElement>(null);
  const [importantOnly, setImportantOnly] = useState(false);
  const [storageError, setStorageError] = useState('');
  const [questionBank] = useState(() => [
    ...getMobileQuestionBank(),
    ...getMobileCodingQuestionBank(),
    ...getSyntaxQuizBank(),
    ...getAndroidSyntaxSampleBank(),
  ]);
  const [questionSets] = useState(() => getMobileQuestionSets(questionBank));
  const [selectedSetIds, setSelectedSetIds] = useState<string[]>([]);
  const [selectedSectionIds, setSelectedSectionIds] = useState<string[]>([]);
  const [randomizeQuestionOrder, setRandomizeQuestionOrder] = useState(false);
  const [history, setHistory] = useState(() => loadMobileInterviewHistory(localStorage));
  const [questionStats, setQuestionStats] = useState<Record<string, MobileInterviewQuestionStats>>(
    () => loadMobileInterviewQuestionStats(localStorage),
  );
  const [schedules, setSchedules] = useState(() => loadMobileInterviewSchedules(localStorage));
  const [selectedDate, setSelectedDate] = useState(() => getLocalDateString(new Date()));
  const [calendarMonth, setCalendarMonth] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });
  const [questionTimeLimitSeconds, setQuestionTimeLimitSeconds] = useState(120);
  const [programQuestionTimeLimitSeconds, setProgramQuestionTimeLimitSeconds] = useState(900);
  const [syntaxLanguage, setSyntaxLanguage] = useState<SyntaxLanguageSelection>('kotlin');
  const [syntaxUseAlgorithm, setSyntaxUseAlgorithm] = useState(true);
  const [syntaxTopicIds, setSyntaxTopicIds] = useState<string[]>(['data-access', 'iteration', 'collections', 'everyday-syntax', 'strings']);
  const [syntaxAndroidSamplesEnabled, setSyntaxAndroidSamplesEnabled] = useState(false);
  const [syntaxTrapRoundOnly, setSyntaxTrapRoundOnly] = useState(false);
  const [syntaxMistakesOnly, setSyntaxMistakesOnly] = useState(false);
  const [kotlinTopicDrillTopicIds, setKotlinTopicDrillTopicIds] = useState<string[]>(
    () => KOTLIN_TOPIC_DRILL_TOPICS.map(({ id }) => id),
  );
  const [kotlinTopicDrillUseAlgorithm, setKotlinTopicDrillUseAlgorithm] = useState(true);
  const [kotlinTopicDrillMistakesOnly, setKotlinTopicDrillMistakesOnly] = useState(false);
  const [androidTopicDrillTopicIds, setAndroidTopicDrillTopicIds] = useState<string[]>(
    () => ANDROID_TOPIC_DRILL_TOPICS.map(({ id }) => id),
  );
  const [androidTopicDrillUseAlgorithm, setAndroidTopicDrillUseAlgorithm] = useState(true);
  const [androidTopicDrillMistakesOnly, setAndroidTopicDrillMistakesOnly] = useState(false);
  const [clockNow, setClockNow] = useState(() => Date.now());
  const [showHistory, setShowHistory] = useState(false);
  const [copyNotice, setCopyNotice] = useState('');
  const [drillDefaultNotice, setDrillDefaultNotice] = useState('');
  const [codingKeyboardOpen, setCodingKeyboardOpen] = useState(false);
  const [drillSetupDefaults, setDrillSetupDefaults] = useState<DrillSetupDefaults>(
    () => loadDrillSetupDefaults(localStorage),
  );
  const [syntaxRoundSize, setSyntaxRoundSize] = useState<SyntaxRoundSize>(() => drillSetupDefaults.syntax.questionCount);
  const [syntaxTimeLimitSeconds, setSyntaxTimeLimitSeconds] = useState<DrillTimerSeconds>(() => drillSetupDefaults.syntax.timerSeconds);
  const [syntaxTimerEnabled, setSyntaxTimerEnabled] = useState(() => drillSetupDefaults.syntax.timerEnabled);
  const [kotlinTopicDrillRoundSize, setKotlinTopicDrillRoundSize] = useState<SyntaxRoundSize>(
    () => drillSetupDefaults['kotlin-topic-drill'].questionCount,
  );
  const [kotlinTopicDrillTimeLimitSeconds, setKotlinTopicDrillTimeLimitSeconds] = useState<DrillTimerSeconds>(
    () => drillSetupDefaults['kotlin-topic-drill'].timerSeconds,
  );
  const [kotlinTopicDrillTimerEnabled, setKotlinTopicDrillTimerEnabled] = useState(
    () => drillSetupDefaults['kotlin-topic-drill'].timerEnabled,
  );
  const [androidTopicDrillRoundSize, setAndroidTopicDrillRoundSize] = useState<SyntaxRoundSize>(
    () => drillSetupDefaults['android-topic-drill'].questionCount,
  );
  const [androidTopicDrillTimeLimitSeconds, setAndroidTopicDrillTimeLimitSeconds] = useState<DrillTimerSeconds>(
    () => drillSetupDefaults['android-topic-drill'].timerSeconds,
  );
  const [androidTopicDrillTimerEnabled, setAndroidTopicDrillTimerEnabled] = useState(
    () => drillSetupDefaults['android-topic-drill'].timerEnabled,
  );
  const longPressTimer = useRef<number | null>(null);
  const longPressOrigin = useRef<{ x: number; y: number } | null>(null);
  const longPressPointerType = useRef('');
  const longPressHandled = useRef(false);
  const settingLongPressTimer = useRef<number | null>(null);
  const settingLongPressHandled = useRef(false);
  const settingLongPressAction = useRef<(() => void) | null>(null);
  const skipSessionPauseOnHistoryBackRef = useRef(false);
  const [feedback, setFeedback] = useState<{ promptId: string; result: 'correct' | 'incorrect' | 'submitted' | 'skipped'; reveal: boolean; answerViewed: boolean } | null>(null);
  const androidCodeTextareaRef = useRef<HTMLTextAreaElement>(null);
  const selectedSets = useMemo(
    () => questionSets.filter((set) => selectedSetIds.includes(set.id)),
    [questionSets, selectedSetIds],
  );
  const availableSections = useMemo(() => {
    const sections = new Map<string, { id: string; title: string; questionCount: number }>();
    selectedSets.forEach((set) => set.sections.forEach((section) => {
      const current = sections.get(section.id);
      sections.set(section.id, { ...section, questionCount: (current?.questionCount ?? 0) + section.questionCount });
    }));
    return [...sections.values()];
  }, [selectedSets]);
  const availablePrompts = useMemo(() => getSectionOrientedPrompts(
    questionBank,
    questionSets,
    selectedSetIds,
    selectedSectionIds,
  ),
  [questionBank, selectedSectionIds, selectedSetIds]);
  const syntaxSelectorPool = useMemo((): SyntaxSelectableBankQuestion[] => questionBank.flatMap((bankQuestion) => {
    const practice = bankQuestion.syntaxPractice;
    if (!practice) return [];
    const authored = getSyntaxQuestionById(bankQuestion.id);
    return [{
      id: bankQuestion.id,
      conceptId: practice.conceptId ?? authored?.conceptId ?? bankQuestion.id,
      topicId: practice.topicId ?? authored?.topicId ?? 'android',
      type: practice.type === 'android-code' ? 'android-code' : authored?.type ?? 'chooseTool',
      asked: authored?.asked ?? practice.language,
      difficulty: authored?.difficulty ?? 'medium',
      importance: practice.importance ?? authored?.importance ?? 2,
      trap: practice.isTrap ?? authored?.trap ?? false,
      bankQuestion,
    }];
  }), [questionBank]);
  const syntaxSelectorFilters = useMemo((): SyntaxSelectorFilters => ({
    topicIds: [...syntaxTopicIds, ...(syntaxAndroidSamplesEnabled ? ['android'] : [])],
    languages: syntaxLanguage === 'both' ? ['kotlin', 'java'] : [syntaxLanguage],
    trapOnly: syntaxTrapRoundOnly,
    mistakesOnly: syntaxMistakesOnly,
    includeAndroid: syntaxAndroidSamplesEnabled,
  }), [syntaxAndroidSamplesEnabled, syntaxLanguage, syntaxMistakesOnly, syntaxTopicIds, syntaxTrapRoundOnly]);
  const syntaxHistorySessions = useMemo(() => history
    .filter((entry) => entry.mode === 'syntax' && entry.status === 'finished' && entry.terminationReason !== 'aborted')
    .sort((first, second) => (first.finishedAt ?? first.startedAt) - (second.finishedAt ?? second.startedAt))
    .map((entry) => ({ questionIds: entry.prompts.map((prompt) => prompt.id) })),
  [history]);
  const syntaxEligibleQuestions = useMemo(() => getSyntaxEligibleQuestions({
    pool: syntaxSelectorPool,
    memory: revisionData.questions,
    cycle: { currentCycle: revisionData.currentCycle },
    questionStats,
    filters: syntaxSelectorFilters,
    now: clockNow,
  }), [clockNow, questionStats, revisionData.currentCycle, revisionData.questions, syntaxSelectorFilters, syntaxSelectorPool]);
  const availableSyntaxQuestions = useMemo(() => syntaxUseAlgorithm
    ? syntaxEligibleQuestions.map(({ bankQuestion }) => bankQuestion)
    : filterSyntaxQuizQuestions(questionBank, {
      language: syntaxLanguage,
      topicIds: syntaxTopicIds,
      includeAndroidSamples: syntaxAndroidSamplesEnabled,
      onlyTraps: syntaxTrapRoundOnly,
      onlyMistakes: syntaxMistakesOnly,
      questionStats,
    }), [
    questionBank,
    questionStats,
    syntaxAndroidSamplesEnabled,
    syntaxEligibleQuestions,
    syntaxLanguage,
    syntaxMistakesOnly,
    syntaxTopicIds,
    syntaxTrapRoundOnly,
    syntaxUseAlgorithm,
  ]);
  const kotlinTopicDrillSelectorPool = useMemo((): KotlinTopicDrillSelectableQuestion[] => (
    buildKotlinTopicDrillPrompts().map((prompt) => {
      const mapping = kotlinTopicDrillMappingsByDrillId.get(prompt.id);
      if (!mapping) throw new Error(`Kotlin topic drill prompt ${prompt.id} has no source mapping.`);
      return {
        id: prompt.id,
        conceptId: prompt.id,
        topicId: mapping.topicId,
        type: 'chooseTool',
        asked: 'kotlin',
        difficulty: 'medium',
        importance: 2,
        prompt,
      };
    })
  ), []);
  const kotlinTopicDrillSelectorFilters = useMemo((): SyntaxSelectorFilters => ({
    topicIds: kotlinTopicDrillTopicIds,
    languages: ['kotlin'],
    trapOnly: false,
    mistakesOnly: kotlinTopicDrillMistakesOnly,
    includeAndroid: false,
  }), [kotlinTopicDrillMistakesOnly, kotlinTopicDrillTopicIds]);
  const kotlinTopicDrillHistorySessions = useMemo(() => history
    .filter((entry) => entry.mode === 'topic-drill' && entry.status === 'finished' && entry.terminationReason !== 'aborted')
    .sort((first, second) => (first.finishedAt ?? first.startedAt) - (second.finishedAt ?? second.startedAt))
    .map((entry) => ({ questionIds: entry.prompts.map((prompt) => prompt.id) })),
  [history]);
  const kotlinTopicDrillEligibleQuestions = useMemo(() => getSyntaxEligibleQuestions({
    pool: kotlinTopicDrillSelectorPool,
    memory: revisionData.questions,
    cycle: { currentCycle: revisionData.currentCycle },
    questionStats,
    filters: kotlinTopicDrillSelectorFilters,
    now: clockNow,
  }), [
    clockNow,
    kotlinTopicDrillSelectorFilters,
    kotlinTopicDrillSelectorPool,
    questionStats,
    revisionData.currentCycle,
    revisionData.questions,
  ]);
  const androidTopicDrillSelectorPool = useMemo(() => (
    buildAndroidTopicDrillPrompts().map((prompt) => {
      const mapping = androidTopicDrillMappingsByDrillId.get(prompt.id);
      if (!mapping) throw new Error(`Android topic drill prompt ${prompt.id} has no source mapping.`);
      return {
        id: prompt.id,
        conceptId: prompt.id,
        topicId: mapping.topicId,
        type: 'chooseTool' as const,
        asked: 'kotlin' as const,
        difficulty: 'medium' as const,
        importance: 2 as const,
        prompt,
      };
    })
  ), []);
  const androidTopicDrillSelectorFilters = useMemo((): SyntaxSelectorFilters => ({
    topicIds: androidTopicDrillTopicIds,
    languages: ['kotlin'],
    trapOnly: false,
    mistakesOnly: androidTopicDrillMistakesOnly,
    includeAndroid: false,
  }), [androidTopicDrillMistakesOnly, androidTopicDrillTopicIds]);
  const androidTopicDrillHistorySessions = useMemo(() => history
    .filter((entry) => entry.mode === 'android-topic-drill' && entry.status === 'finished' && entry.terminationReason !== 'aborted')
    .sort((first, second) => (first.finishedAt ?? first.startedAt) - (second.finishedAt ?? second.startedAt))
    .map((entry) => ({ questionIds: entry.prompts.map((prompt) => prompt.id) })),
  [history]);
  const androidTopicDrillEligibleQuestions = useMemo(() => getSyntaxEligibleQuestions({
    pool: androidTopicDrillSelectorPool,
    memory: revisionData.questions,
    cycle: { currentCycle: revisionData.currentCycle },
    questionStats,
    filters: androidTopicDrillSelectorFilters,
    now: clockNow,
  }), [
    androidTopicDrillSelectorFilters,
    androidTopicDrillSelectorPool,
    clockNow,
    questionStats,
    revisionData.currentCycle,
    revisionData.questions,
  ]);
  const availableAndroidTopicDrillPrompts = useMemo(
    () => androidTopicDrillEligibleQuestions.map(({ prompt }) => prompt),
    [androidTopicDrillEligibleQuestions],
  );
  const availableKotlinTopicDrillPrompts = useMemo(
    () => kotlinTopicDrillEligibleQuestions.map(({ prompt }) => prompt),
    [kotlinTopicDrillEligibleQuestions],
  );
  const syntaxFlashcards = useMemo(() => syntaxReference.flatMap((section) => (
    syntaxTopicIds.includes(section.id)
      ? section.concepts.flatMap((concept) => (syntaxLanguage === 'both'
        ? (['kotlin', 'java'] as const).flatMap((language) => concept.rows[language].map((row) => ({
          section,
          concept,
          language,
          row,
        })))
        : concept.rows[syntaxLanguage].map((row) => ({ section, concept, language: syntaxLanguage, row }))))
      : []
  )).slice(0, 5), [syntaxLanguage, syntaxTopicIds]);
  const hasProgramQuestions = availablePrompts.some(isProgramInterviewPrompt);
  const revisionQuestions = useMemo(() => questionBank.map((question) => ({
    id: question.id,
    sectionId: question.sectionId,
    stats: questionStats[question.id],
  })), [questionBank, questionStats]);
  const revisionSetupInputs = useMemo(() => questionBank
    .filter((question) => revisionSetIds.includes(question.setId) && revisionSectionIds.includes(question.sectionId))
    .map((question) => ({ id: question.id, sectionId: question.sectionId, stats: questionStats[question.id] })),
  [questionBank, questionStats, revisionSectionIds, revisionSetIds]);
  const revisionSetupPreview = useMemo(() => {
    if (!revisionSetupOpen) return null;
    return buildRevisionSelection(revisionData, revisionSetupInputs, {
      now: clockNow,
      random: () => 0.5,
      sessionSize: revisionSessionSize,
    }).picks;
  }, [clockNow, revisionData, revisionSessionSize, revisionSetupInputs, revisionSetupOpen]);
  const revisionSummary = useMemo(() => getRevisionSummary(revisionQuestions, revisionData, clockNow), [revisionData, revisionQuestions, clockNow]);
  const revisionCountdownDays = revisionData.interviewDate === null
    ? null
    : Math.floor((new Date(revisionData.interviewDate).setHours(0, 0, 0, 0) - new Date(clockNow).setHours(0, 0, 0, 0)) / DAY_MS);
  const calendarDays = useMemo(() => getCalendarDays(calendarMonth), [calendarMonth]);

  useEffect(() => {
    window.history.replaceState(
      withMobileInterviewScreen(window.history.state, screen),
      '',
      window.location.href,
    );
  }, []);

  const navigateToScreen = (
    nextScreen: MobileInterviewScreen,
    mode?: string | null,
    replace = false,
  ) => {
    const url = new URL(window.location.href);
    if (mode === null) url.searchParams.delete('mode');
    else if (mode) url.searchParams.set('mode', mode);

    const nextState = withMobileInterviewScreen(window.history.state, nextScreen);
    if (replace) {
      delete nextState.previousMobileInterviewScreen;
    } else {
      nextState.previousMobileInterviewScreen = screen;
    }

    if (url.href !== window.location.href || nextScreen !== screen) {
      window.history[replace ? 'replaceState' : 'pushState'](nextState, '', url);
    }
    setScreen(nextScreen);
  };

  const goBackToScreen = (fallback: MobileInterviewScreen, mode?: string | null) => {
    const state = window.history.state;
    const previousScreen = state && typeof state === 'object'
      ? (state as Record<string, unknown>).previousMobileInterviewScreen
      : null;
    if (getMobileInterviewScreenFromHistoryState({ mobileInterviewScreen: previousScreen })) {
      window.history.back();
      return true;
    } else {
      navigateToScreen(fallback, mode, true);
      return false;
    }
  };

  const enterSessionScreen = () => navigateToScreen('session');

  const updateLearnMode = async (enabled: boolean, addHistoryEntry = true) => {
    if (enabled && session?.status === 'running') {
      if (!await confirmDialog('The current interview question will be paused.', {
        title: 'Enter Learn & Q&A?',
        confirmLabel: 'Pause and continue',
      })) return;
      const paused = pauseMobileInterviewSession(session);
      try {
        saveMobileInterviewSession(localStorage, paused);
        setSession(paused);
      } catch {
        setStorageError('The interview could not be saved. Stay on this screen and try again.');
        return;
      }
    }
    setLearnMode(enabled);
    const url = new URL(window.location.href);
    if (enabled) url.searchParams.set('mode', 'learn');
    else url.searchParams.delete('mode');
    const nextState = withMobileInterviewScreen(window.history.state, screen);
    if (addHistoryEntry) nextState.previousMobileInterviewScreen = screen;
    else delete nextState.previousMobileInterviewScreen;
    window.history[addHistoryEntry ? 'pushState' : 'replaceState'](nextState, '', url);
  };

  const updateRevisionMode = async (enabled: boolean) => {
    if (enabled && session && session.status !== 'finished') {
      if (!await confirmDialog('The current interview will be paused and kept for later.', {
        title: 'Enter Smart Revision?',
        confirmLabel: 'Pause and continue',
      })) return;
      if (session.status === 'running') {
        const paused = pauseMobileInterviewSession(session);
        try {
          saveMobileInterviewSession(localStorage, paused);
          setSession(paused);
        } catch {
          setStorageError('The interview could not be saved. Stay on this screen and try again.');
          return;
        }
      }
    }
    setLearnMode(false);
    if (enabled) navigateToScreen('revision', 'revision');
    else goBackToScreen('home', null);
  };

  const updateSyntaxMode = async (enabled: boolean) => {
    if (enabled && session?.status === 'running') {
      if (!await confirmDialog('The current interview will be paused and kept for later.', {
        title: 'Enter Syntax Drill?',
        confirmLabel: 'Pause and continue',
      })) return;
      const paused = pauseMobileInterviewSession(session);
      try {
        saveMobileInterviewSession(localStorage, paused);
        setSession(paused);
      } catch {
        setStorageError('The interview could not be saved. Stay on this screen and try again.');
        return;
      }
    }
    setLearnMode(false);
    if (enabled) navigateToScreen('syntax', 'syntax');
    else goBackToScreen('home', null);
  };

  const updateKotlinTopicDrillMode = async (enabled: boolean) => {
    if (enabled && session?.status === 'running') {
      if (!await confirmDialog('The current interview will be paused and kept for later.', {
        title: `Enter ${KOTLIN_TOPIC_DRILL_TITLE}?`,
        confirmLabel: 'Pause and continue',
      })) return;
      const paused = pauseMobileInterviewSession(session);
      try {
        saveMobileInterviewSession(localStorage, paused);
        setSession(paused);
      } catch {
        setStorageError('The interview could not be saved. Stay on this screen and try again.');
        return;
      }
    }
    setLearnMode(false);
    if (enabled) navigateToScreen('kotlin-topic-drill', 'topic-drill');
    else goBackToScreen('home', null);
  };

  const updateAndroidTopicDrillMode = async (enabled: boolean) => {
    if (enabled && session?.status === 'running') {
      if (!await confirmDialog('The current interview will be paused and kept for later.', {
        title: `Enter ${ANDROID_TOPIC_DRILL_TITLE}?`,
        confirmLabel: 'Pause and continue',
      })) return;
      const paused = pauseMobileInterviewSession(session);
      try {
        saveMobileInterviewSession(localStorage, paused);
        setSession(paused);
      } catch {
        setStorageError('The interview could not be saved. Stay on this screen and try again.');
        return;
      }
    }
    setLearnMode(false);
    if (enabled) navigateToScreen('android-topic-drill', 'android-topic-drill');
    else goBackToScreen('home', null);
  };

  const setDrillSetupDefault = (mode: DrillSetupMode, change: Partial<DrillSetupPreference>) => {
    const preference = { ...drillSetupDefaults[mode], ...change };
    const updatedDefaults = { ...drillSetupDefaults, [mode]: preference };
    try {
      saveDrillSetupDefaults(localStorage, updatedDefaults);
    } catch {
      setDrillDefaultNotice(`Could not save the ${getDrillModeLabel(mode)} default. Check browser storage and try again.`);
      return;
    }

    setDrillSetupDefaults(updatedDefaults);
    if (mode === 'syntax') {
      if (change.questionCount) setSyntaxRoundSize(change.questionCount);
      if (change.timerSeconds) setSyntaxTimeLimitSeconds(change.timerSeconds);
      if (change.timerEnabled !== undefined) setSyntaxTimerEnabled(change.timerEnabled);
    } else if (mode === 'kotlin-topic-drill') {
      if (change.questionCount) setKotlinTopicDrillRoundSize(change.questionCount);
      if (change.timerSeconds) setKotlinTopicDrillTimeLimitSeconds(change.timerSeconds);
      if (change.timerEnabled !== undefined) setKotlinTopicDrillTimerEnabled(change.timerEnabled);
    } else {
      if (change.questionCount) setAndroidTopicDrillRoundSize(change.questionCount);
      if (change.timerSeconds) setAndroidTopicDrillTimeLimitSeconds(change.timerSeconds);
      if (change.timerEnabled !== undefined) setAndroidTopicDrillTimerEnabled(change.timerEnabled);
    }

    const modeLabel = getDrillModeLabel(mode);
    if (change.questionCount) {
      setDrillDefaultNotice(`Default question count for ${modeLabel} changed to ${change.questionCount === 'all' ? 'All eligible questions' : change.questionCount}.`);
    } else if (change.timerEnabled === false) {
      setDrillDefaultNotice(`Default timer for ${modeLabel} changed to Untimed.`);
    } else if (change.timerSeconds) {
      setDrillDefaultNotice(`Default timer for ${modeLabel} changed to ${change.timerSeconds} seconds.`);
    }
  };

  useEffect(() => {
    const onPopState = (event: PopStateEvent) => {
      const mode = new URLSearchParams(window.location.search).get('mode');
      const nextLearnMode = mode === 'learn';
      const nextScreen = getMobileInterviewScreenFromHistoryState(event.state)
        ?? (mode === 'revision'
          ? 'revision'
          : mode === 'syntax'
            ? 'syntax'
            : mode === 'topic-drill'
              ? 'kotlin-topic-drill'
              : mode === 'android-topic-drill'
                ? 'android-topic-drill'
              : 'home');
      setLearnMode(nextLearnMode);
      const skipPause = skipSessionPauseOnHistoryBackRef.current;
      skipSessionPauseOnHistoryBackRef.current = false;
      if (!skipPause && screen === 'session' && nextScreen !== 'session' && session?.status === 'running') {
        const pausedSession = pauseMobileInterviewSession(session);
        setSession(pausedSession);
        try {
          saveMobileInterviewSession(localStorage, pausedSession);
        } catch {
          setStorageError('The interview could not be saved after leaving the session. Stay on this page and try again.');
        }
      }
      setScreen(nextScreen);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [screen, session]);

  useEffect(() => {
    try {
      saveSmartRevisionData(localStorage, revisionData);
    } catch {
      setStorageError('This browser could not save Smart Revision progress. Keep this tab open and export a backup when possible.');
    }
  }, [revisionData]);

  useEffect(() => {
    try {
      saveLearnProgress(localStorage, learnProgress);
      setStorageError('');
    } catch {
      setStorageError('This browser could not save Learn & Q&A progress. Keep this tab open to avoid losing progress.');
    }
  }, [learnProgress]);

  useEffect(() => {
    if (!session || session.status !== 'finished' || session.mode !== 'learn' || !session.trackId || !session.stageId || !session.finishedAt) return;
    const correct = session.prompts.filter((prompt) => prompt.answerResult === 'correct').length;
    setLearnProgress((current) => recordLearnQuizSummary(current, session.trackId!, session.stageId!, {
      sessionId: session.id,
      correct,
      total: session.prompts.length,
      finishedAt: session.finishedAt!,
    }));
    setLearnResumeTrackId(session.trackId);
  }, [session]);

  useEffect(() => {
    setSession((current) => {
      if (!current) return current;
      let changed = false;
      const prompts = current.prompts.map((prompt) => {
        const codingQuestion = questionBank.find((question) => question.id === prompt.id)?.codingQuestion;
        if (!codingQuestion || prompt.kind === 'coding') return prompt;
        changed = true;
        const shouldResetTimer = !current.untimed && !prompt.answered && !prompt.skipped && !prompt.timeExpired;
        const duration = shouldResetTimer ? 300 : prompt.timeLimitSeconds;
        return {
          ...prompt,
          kind: 'coding' as const,
          codingLanguage: codingQuestion.language,
          sectionTitle: `${codingQuestion.language === 'kotlin' ? 'Kotlin' : 'Java'} Coding`,
          timeLimitSeconds: duration,
          remainingSeconds: shouldResetTimer ? duration : prompt.remainingSeconds,
        };
      });
      if (!changed) return current;
      const activePrompt = prompts[current.activeIndex];
      return {
        ...current,
        prompts,
        durationSeconds: current.untimed ? 0 : prompts.reduce((total, prompt) => total + prompt.timeLimitSeconds, 0),
        remainingSeconds: activePrompt.remainingSeconds,
        endsAt: current.status === 'running' && !current.untimed
          ? Date.now() + activePrompt.remainingSeconds * 1000
          : null,
      };
    });
  }, [questionBank]);

  useEffect(() => {
    try {
      saveMobileInterviewSession(localStorage, session);
      setStorageError('');
    } catch {
      setStorageError('This browser could not save the interview. Keep this tab open to avoid losing progress.');
    }
  }, [session]);

  useEffect(() => {
    if (!session || session.status !== 'finished') return;
    setHistory((current) => current.some((entry) => entry.id === session.id) ? current : [session, ...current]);
    navigateToScreen('recap');
    if (session.scheduleId) {
      setSchedules((current) => current.map((schedule) => schedule.id === session.scheduleId
        ? { ...schedule, status: 'completed', completedAt: session.finishedAt ?? Date.now() }
        : schedule));
    }
  }, [session]);

  useEffect(() => {
    if (screen === 'session' && session?.status === 'running' && !session.untimed) {
      setClockNow(Date.now());
    }
  }, [screen, session?.status, session?.endsAt, session?.activeIndex, session?.untimed]);

  useEffect(() => {
    if (screen !== 'session' || !session || session.status !== 'running' || session.untimed) return undefined;
    const interval = window.setInterval(() => {
      const now = Date.now();
      setClockNow(now);
      setSession((current) => {
        if (!current || current.status !== 'running' || current.untimed) return current;
        return getMobileInterviewRemainingSeconds(current, now) === 0
          ? expireMobileInterviewPrompt(current, now)
          : current;
      });
    }, 250);
    return () => window.clearInterval(interval);
  }, [screen, session?.id, session?.status, session?.activeIndex, session?.endsAt, session?.untimed]);

  useEffect(() => {
    try {
      saveMobileInterviewHistory(localStorage, history);
    } catch {
      setStorageError('This browser could not save interview history. Use Settings > Export Backup to protect your progress.');
    }
  }, [history]);

  useEffect(() => {
    try {
      saveMobileInterviewSchedules(localStorage, schedules);
      setStorageError('');
    } catch {
      setStorageError('This browser could not save the Mobile Interview calendar. Export a backup or keep this tab open.');
    }
  }, [schedules]);

  useEffect(() => () => {
    if (longPressTimer.current !== null) window.clearTimeout(longPressTimer.current);
  }, []);

  useEffect(() => {
    if (!copyNotice) return undefined;
    const timeout = window.setTimeout(() => setCopyNotice(''), 2200);
    return () => window.clearTimeout(timeout);
  }, [copyNotice]);

  useEffect(() => {
    if (!revisionSetupOpen) return undefined;
    const previousBodyOverflow = document.body.style.overflow;
    const previousRootOverflow = document.documentElement.style.overflow;
    const previousActiveElement = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    const focusFrame = window.requestAnimationFrame(() => revisionCloseButtonRef.current?.focus());
    const handleDialogKeyDown = (event: KeyboardEvent) => {
      const dialog = revisionDialogRef.current;
      if (!dialog) return;
      if (event.key === 'Escape') {
        event.preventDefault();
        setRevisionSetupOpen(false);
        return;
      }
      if (event.key !== 'Tab') return;
      const focusable = [...dialog.querySelectorAll<HTMLElement>(
        'button:not([disabled]), input:not([disabled]), summary, [tabindex]:not([tabindex="-1"])',
      )].filter((element) => element.getClientRects().length > 0 && getComputedStyle(element).visibility !== 'hidden');
      if (focusable.length === 0) {
        event.preventDefault();
        return;
      }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!dialog.contains(document.activeElement)) {
        event.preventDefault();
        first.focus();
      } else if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', handleDialogKeyDown);
    return () => {
      window.cancelAnimationFrame(focusFrame);
      document.removeEventListener('keydown', handleDialogKeyDown);
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousRootOverflow;
      if (previousActiveElement?.isConnected) previousActiveElement.focus({ preventScroll: true });
    };
  }, [revisionSetupOpen]);

  useEffect(() => {
    if (screen !== 'revision') return undefined;
    const timer = window.setInterval(() => setClockNow(Date.now()), 60_000);
    return () => window.clearInterval(timer);
  }, [screen]);

  const currentPrompt = session?.prompts[session.activeIndex];
  const currentBankQuestion = currentPrompt
    ? questionBank.find((question) => question.id === currentPrompt.id)
    : undefined;
  const currentSyntaxQuestion = currentPrompt ? getSyntaxQuestionById(currentPrompt.id) : undefined;
  const currentPromptIsMcq = currentPrompt?.kind === 'mcq' || currentBankQuestion?.kind === 'mcq';
  const currentPromptIsMatching = currentPrompt?.kind === 'matching';
  const currentPromptText = currentBankQuestion?.kind === 'mcq'
    ? currentBankQuestion?.text ?? currentPrompt?.text ?? ''
    : currentPrompt?.text ?? '';
  const currentPromptOptions = currentPrompt?.options
    ?? currentBankQuestion?.options
    ?? currentSyntaxQuestion?.options.map(({ id, text }) => ({ id, text }));
  const currentSyntaxAnswerCard = currentSyntaxQuestion ? buildSyntaxAnswerCard(currentSyntaxQuestion) : undefined;
  const currentSyntaxReferenceGroups = currentSyntaxAnswerCard
    ? groupSyntaxReferenceRows(currentSyntaxAnswerCard.referenceRows)
    : [];
  const recordQuestionStat = useCallback((
    sessionId: string,
    promptId: string,
    record: typeof recordMobileInterviewQuestionAttendance,
    description: string,
  ) => {
    try {
      setQuestionStats(record(localStorage, sessionId, promptId));
      setStorageError('');
    } catch {
      setStorageError(`This browser could not save ${description}.`);
    }
  }, []);
  const rateQuestionImportance = (promptId: string, rating: number) => {
    try {
      setQuestionStats(setMobileInterviewQuestionImportanceRating(localStorage, promptId, rating));
      setStorageError('');
    } catch {
      setStorageError('This browser could not save the question importance rating.');
    }
  };
  const recordRevisionAssessment = useCallback((sessionId: string, promptId: string, result: RevisionResult) => {
    if (result === 'unavailable') return;
    setRevisionData((current) => {
      let updated = applyRevisionAssessment(current, promptId, sessionId, result, Date.now());
      if (result === 'incorrect') {
        const stats = loadMobileInterviewQuestionStats(localStorage);
        updated = autoPromoteQuestion(updated, promptId, stats[promptId]?.wrong ?? 0, Date.now());
      }
      try {
        saveSmartRevisionData(localStorage, updated);
        setStorageError('');
      } catch {
        setStorageError('This browser could not save Smart Revision progress. Keep this tab open and export a backup when possible.');
      }
      return updated;
    });
  }, []);

  const changeRevisionPriority = useCallback((questionId: string, priority: RevisionPriority) => {
    setRevisionData((current) => {
      const updated = setRevisionPriority(current, questionId, priority, Date.now());
      try {
        saveSmartRevisionData(localStorage, updated);
        setStorageError('');
      } catch {
        setStorageError('This browser could not save Smart Revision priorities.');
      }
      return updated;
    });
  }, []);

  const answeredCount = session?.prompts.filter((prompt) => prompt.answered).length ?? 0;
  const skippedCount = session?.prompts.filter((prompt) => prompt.skipped).length ?? 0;
  const importantCount = session?.prompts.filter((prompt) => prompt.important).length ?? 0;
  const revealedCount = session?.prompts.filter((prompt) => prompt.referenceRevealed).length ?? 0;
  const progressSessions = session && !history.some((entry) => entry.id === session.id) ? [session, ...history] : history;
  const latestLearnResultsByTrack = progressSessions
    .filter((entry) => entry.mode === 'learn' && entry.trackId)
    .slice()
    .sort((first, second) => (second.finishedAt ?? second.startedAt) - (first.finishedAt ?? first.startedAt))
    .reduce<Record<string, Record<string, 'correct' | 'incorrect' | 'skipped'>>>((byTrack, entry) => {
      const results = byTrack[entry.trackId!] ?? {};
      entry.prompts.forEach((prompt) => {
        if (results[prompt.id]) return;
        if (prompt.answerResult === 'correct' || prompt.answerResult === 'incorrect') results[prompt.id] = prompt.answerResult;
        else if (prompt.skipped) results[prompt.id] = 'skipped';
      });
      byTrack[entry.trackId!] = results;
      return byTrack;
    }, {});
  const completedQuestionCount = progressSessions.reduce((total, entry) => total + entry.prompts.filter((prompt) => prompt.answered).length, 0);
  const revealedAnswerCount = progressSessions.reduce((total, entry) => total + entry.prompts.filter((prompt) => prompt.referenceRevealed).length, 0);
  const skippedQuestionCount = progressSessions.reduce((total, entry) => total + entry.prompts.filter((prompt) => prompt.skipped).length, 0);

  const clearQuestionStats = async () => {
    if (!await confirmDialog('This permanently clears all question statistics and importance ratings.', {
      title: 'Clear question statistics?',
      confirmLabel: 'Clear statistics',
      destructive: true,
    })) return;
    try {
      clearMobileInterviewQuestionStats(localStorage);
      setQuestionStats({});
      setStorageError('');
    } catch {
      setStorageError('This browser could not clear question statistics.');
    }
  };

  const beginSession = async (schedule?: MobileInterviewSchedule) => {
    if (session && session.status !== 'finished'
      && !await confirmDialog('Starting another interview will replace the saved interview in progress.', {
        title: 'Replace the current interview?',
        confirmLabel: 'Replace and start',
        destructive: true,
      })) return;
    const setIds = schedule?.setIds ?? selectedSetIds;
    const sectionIds = schedule
      ? schedule.sectionIds.length > 0
        ? schedule.sectionIds
        : questionSets.filter((set) => setIds.includes(set.id)).flatMap((set) => set.sections.map((section) => section.id))
      : selectedSectionIds;
    const prompts = getSectionOrientedPrompts(questionBank, questionSets, setIds, sectionIds);
    if (prompts.length === 0) {
      if (schedule) await showAlert('This calendar interview uses categories from an older question bank. Remove it and create a new interview with the current categories.', {
        title: 'Interview categories unavailable',
      });
      return;
    }
    const selectedSetsForSession = questionSets.filter((set) => setIds.includes(set.id));
    const title = schedule?.title ?? (selectedSetsForSession.length === 1
      ? selectedSetsForSession[0].title
      : `${selectedSetsForSession.length} categories`);
    const shouldRandomize = schedule?.randomizeQuestions ?? randomizeQuestionOrder;
    const orderedPrompts = shouldRandomize ? shufflePrompts(prompts) : prompts;
    const timeLimit = schedule?.questionTimeLimitSeconds ?? questionTimeLimitSeconds;
    const programTimeLimit = schedule?.programQuestionTimeLimitSeconds ?? programQuestionTimeLimitSeconds;
    setSession(createMobileInterviewSession(orderedPrompts, selectedSetsForSession.length > 1 ? 'mixed' : inferTrack(selectedSetsForSession[0]?.title), 0, Date.now(), {
      title,
      setIds,
      questionTimeLimitSeconds: timeLimit,
      programQuestionTimeLimitSeconds: programTimeLimit,
      mode: 'interview',
      ...(schedule ? { scheduleId: schedule.id } : {}),
    }));
    setImportantOnly(false);
    setFeedback(null);
    enterSessionScreen();
  };

  const openRevisionSetup = () => {
    setRevisionSetIds(questionSets.map((set) => set.id));
    setRevisionSectionIds(questionSets.flatMap((set) => set.sections.map((section) => section.id)));
    setRevisionSessionSize(revisionData.settings.sessionSize);
    setRevisionNotice('');
    setRevisionSetupOpen(true);
  };

  const beginRevisionSession = async (mustKnowOnly = false, everything = false) => {
    if (session && session.status !== 'finished'
      && !await confirmDialog('Starting Smart Revision will replace the saved session in progress.', {
        title: 'Replace the current session?',
        confirmLabel: 'Replace and start',
        destructive: true,
      })) return;
    const setIds = everything ? questionSets.map((set) => set.id) : revisionSetIds.length ? revisionSetIds : revisionSetupOpen ? [] : questionSets.map((set) => set.id);
    const sectionIds = everything ? questionSets.flatMap((set) => set.sections.map((section) => section.id)) : revisionSectionIds.length ? revisionSectionIds : revisionSetupOpen ? [] : questionSets
      .filter((set) => setIds.includes(set.id))
      .flatMap((set) => set.sections.map((section) => section.id));
    const scopedQuestions = questionBank.filter((question) => setIds.includes(question.setId) && sectionIds.includes(question.sectionId));
    const inputs = scopedQuestions.map((question) => ({
      id: question.id,
      sectionId: question.sectionId,
      stats: questionStats[question.id],
    }));
    const selection = buildRevisionSelection(revisionData, inputs, {
      now: Date.now(),
      random: Math.random,
      sessionSize: revisionSessionSize,
      mustKnowOnly,
    });
    if (selection.picks.length === 0) {
      setRevisionNotice(mustKnowOnly ? 'No must-know questions are available in this scope yet.' : 'No questions are available in this scope.');
      return;
    }
    const prompts = selection.picks.flatMap((pick) => {
      const question = scopedQuestions.find((item) => item.id === pick.questionId);
      return question ? [{ ...toMobilePrompt(question), pickReason: pick.reason }] : [];
    });
    const selectedSetsForSession = questionSets.filter((set) => setIds.includes(set.id));
    setRevisionData(selection.data);
    setRevisionNotice('');
    setRevisionSetupOpen(false);
    setSession(createMobileInterviewSession(
      prompts,
      selectedSetsForSession.length > 1 ? 'mixed' : inferTrack(selectedSetsForSession[0]?.title),
      0,
      Date.now(),
      {
        title: mustKnowOnly ? 'Smart Revision · Must-know' : 'Smart Revision',
        setIds,
        questionTimeLimitSeconds: questionTimeLimitSeconds || 120,
        programQuestionTimeLimitSeconds: programQuestionTimeLimitSeconds || 900,
        mode: 'revision',
      },
    ));
    setImportantOnly(false);
    setFeedback(null);
    enterSessionScreen();
  };

  const changeRevisionSlots = (key: 'due' | 'weak' | 'new', delta: number) => {
    setRevisionData((current) => {
      const slots = { ...current.settings.slots };
      const next = slots[key] + delta;
      if (next < 0 || next > 100) return current;
      let remaining = delta;
      const otherKeys = (['due', 'weak', 'new'] as const).filter((entry) => entry !== key);
      for (const other of otherKeys) {
        if (remaining > 0) {
          const change = Math.min(remaining, slots[other]);
          slots[other] -= change;
          remaining -= change;
        } else if (remaining < 0) {
          const change = Math.min(-remaining, 100 - slots[other]);
          slots[other] += change;
          remaining += change;
        }
      }
      if (remaining !== 0) return current;
      slots[key] = next;
      const updated = { ...current, settings: { ...current.settings, slots }, modifiedAt: Date.now() };
      try {
        saveSmartRevisionData(localStorage, updated);
        setStorageError('');
      } catch {
        setStorageError('This browser could not save Smart Revision settings.');
      }
      return updated;
    });
  };

  const beginLearnQuiz = async (
    track: LearnTrackProgress,
    stage: LearnStage,
    prompts: MobileInterviewPrompt[],
    options: { questionTimeSeconds: number; programTimeSeconds: number },
  ) => {
    if (session && session.status !== 'finished'
      && !await confirmDialog('Starting a Learn quiz will replace the saved interview in progress.', {
        title: 'Replace the current session?',
        confirmLabel: 'Replace and start',
        destructive: true,
      })) return;
    const sets = questionSets.filter((set) => track.setIds.includes(set.id));
    setSession(createMobileInterviewSession(
      prompts,
      sets.length > 1 ? 'mixed' : inferTrack(sets[0]?.title),
      0,
      Date.now(),
      {
        title: `Learn · ${stage.mistakes ? 'Mistakes' : `Stage ${stage.ordinal}`}`,
        setIds: track.setIds,
        questionTimeLimitSeconds: options.questionTimeSeconds,
        programQuestionTimeLimitSeconds: options.programTimeSeconds,
        mode: 'learn',
        stageId: stage.id,
        trackId: track.id,
      },
    ));
    setLearnResumeTrackId(track.id);
    setLearnResumeStageId('');
    setImportantOnly(false);
    setFeedback(null);
    enterSessionScreen();
  };

  const beginSyntaxSession = async () => {
    if (session && session.status !== 'finished'
      && !await confirmDialog('Starting a Syntax Drill will replace the saved session in progress.', {
        title: 'Replace the current session?',
        confirmLabel: 'Replace and start',
        destructive: true,
      })) return;
    const now = Date.now();
    let roundPrompts: MobileInterviewPrompt[];
    let selectedCycle: number | undefined;
    if (syntaxUseAlgorithm) {
      const selection = selectSyntaxDrillQuestions({
        pool: syntaxSelectorPool,
        memory: revisionData.questions,
        cycle: { currentCycle: revisionData.currentCycle },
        questionStats,
        recentSessions: [...syntaxHistorySessions].reverse(),
        cycleAppearanceCounts: getSyntaxCycleAppearanceCounts(
          syntaxHistorySessions,
          syntaxEligibleQuestions.map((question) => question.id),
        ),
        userPriority: Object.fromEntries(syntaxSelectorPool.map((question) => [
          question.id,
          getSyntaxPriorityFromStars(questionStats[question.id]?.importanceRating),
        ])),
        options: {
          ...syntaxSelectorFilters,
          size: syntaxRoundSize === 'all' ? syntaxEligibleQuestions.length : Number(syntaxRoundSize),
          isAll: syntaxRoundSize === 'all',
          fixedOrder: false,
          mix: SMART_REVISION_CONFIG.defaultSlots,
          importanceGuarantee: SYNTAX_DRILL_CONFIG.importanceGuarantee,
          cooldownSessions: SYNTAX_DRILL_CONFIG.cooldownSessions,
        },
        now,
        random: Math.random,
      });
      selectedCycle = selection.diagnostics.coverage.cycleNumber;
      roundPrompts = selection.picks.map(({ question, reason }) => ({
        ...toMobilePrompt(question.bankQuestion),
        pickReason: reason,
      }));
    } else {
      const roundQuestions = buildSyntaxQuizRound(
        availableSyntaxQuestions,
        syntaxRoundSize === 'all' ? availableSyntaxQuestions.length : Number(syntaxRoundSize),
      );
      roundPrompts = roundQuestions.map(toMobilePrompt);
    }
    if (roundPrompts.length === 0) {
      setStorageError(syntaxMistakesOnly
        ? 'No Syntax Drill mistakes match these filters yet. Turn off Mistakes only or try another topic.'
        : 'No questions match these Syntax Drill choices. Select another topic or include Android samples.');
      return;
    }
    if (selectedCycle !== undefined && selectedCycle > revisionData.currentCycle) {
      setRevisionData({ ...revisionData, currentCycle: selectedCycle, modifiedAt: now });
    }
    const title = `Syntax Drill · ${syntaxLanguage === 'both' ? 'Kotlin + Java' : syntaxLanguage === 'kotlin' ? 'Kotlin' : 'Java'}`;
    setStorageError('');
    setSession(createMobileInterviewSession(
      roundPrompts,
      syntaxLanguage === 'kotlin' ? 'kotlin' : 'mixed',
      0,
      now,
      {
        title,
        setIds: [...new Set(roundPrompts.map((prompt) => prompt.checklistId))],
        mode: 'syntax',
        ...(syntaxTimerEnabled
          ? {
              questionTimeLimitSeconds: syntaxTimeLimitSeconds,
              programQuestionTimeLimitSeconds: programQuestionTimeLimitSeconds || 900,
            }
          : { untimed: true }),
      },
    ));
    setImportantOnly(false);
    setFeedback(null);
    enterSessionScreen();
  };

  const beginKotlinTopicDrillSession = async () => {
    if (session && session.status !== 'finished'
      && !await confirmDialog(`Starting ${KOTLIN_TOPIC_DRILL_TITLE} will replace the saved session in progress.`, {
        title: 'Replace the current session?',
        confirmLabel: 'Replace and start',
        destructive: true,
      })) return;
    if (availableKotlinTopicDrillPrompts.length === 0) {
      setStorageError(kotlinTopicDrillMistakesOnly
        ? 'No Kotlin Topic Drill mistakes match these filters yet. Turn off Mistakes only or select another topic.'
        : 'Select at least one Kotlin topic to start the drill.');
      return;
    }
    const now = Date.now();
    const roundSize = kotlinTopicDrillRoundSize === 'all'
      ? availableKotlinTopicDrillPrompts.length
      : Number(kotlinTopicDrillRoundSize);
    let prompts: MobileInterviewPrompt[];
    let selectedCycle: number | undefined;
    if (kotlinTopicDrillUseAlgorithm) {
      const eligibleQuestionIds = kotlinTopicDrillEligibleQuestions.map(({ id }) => id);
      const selection = selectSyntaxDrillQuestions({
        pool: kotlinTopicDrillSelectorPool,
        memory: revisionData.questions,
        cycle: { currentCycle: revisionData.currentCycle },
        questionStats,
        recentSessions: [...kotlinTopicDrillHistorySessions].reverse(),
        cycleAppearanceCounts: getSyntaxCycleAppearanceCounts(
          kotlinTopicDrillHistorySessions,
          eligibleQuestionIds,
        ),
        userPriority: Object.fromEntries(kotlinTopicDrillSelectorPool.map((question) => [
          question.id,
          getSyntaxPriorityFromStars(questionStats[question.id]?.importanceRating),
        ])),
        options: {
          ...kotlinTopicDrillSelectorFilters,
          size: roundSize,
          isAll: kotlinTopicDrillRoundSize === 'all',
          fixedOrder: false,
          mix: SMART_REVISION_CONFIG.defaultSlots,
          importanceGuarantee: SYNTAX_DRILL_CONFIG.importanceGuarantee,
          cooldownSessions: SYNTAX_DRILL_CONFIG.cooldownSessions,
        },
        now,
        random: Math.random,
      });
      selectedCycle = selection.diagnostics.coverage.cycleNumber;
      prompts = selection.picks.map(({ question }) => question.prompt);
    } else {
      prompts = availableKotlinTopicDrillPrompts.slice(0, roundSize);
    }
    const matchingPrompt = availableKotlinTopicDrillPrompts.find((prompt) => prompt.kind === 'matching');
    if (matchingPrompt) {
      prompts = [
        matchingPrompt,
        ...prompts.filter((prompt) => prompt.id !== matchingPrompt.id),
      ].slice(0, roundSize);
    }
    prompts = prompts.map((prompt) => prompt.kind === 'matching'
      ? { ...prompt, matchingRightOrder: shuffleMobileInterviewMatchingRightOrder(prompt) }
      : prompt);
    if (prompts.length === 0) {
      setStorageError('No Kotlin Topic Drill questions match these choices.');
      return;
    }
    if (selectedCycle !== undefined && selectedCycle > revisionData.currentCycle) {
      setRevisionData({ ...revisionData, currentCycle: selectedCycle, modifiedAt: now });
    }
    setStorageError('');
    setSession(createMobileInterviewSession(
      prompts,
      'kotlin',
      0,
      now,
      {
        title: KOTLIN_TOPIC_DRILL_TITLE,
        setIds: [...new Set(prompts.map((prompt) => prompt.checklistId))],
        mode: 'topic-drill',
        ...(kotlinTopicDrillTimerEnabled
          ? { questionTimeLimitSeconds: kotlinTopicDrillTimeLimitSeconds }
          : { untimed: true }),
      },
    ));
    setImportantOnly(false);
    setFeedback(null);
    enterSessionScreen();
  };

  const beginAndroidTopicDrillSession = async () => {
    if (session && session.status !== 'finished'
      && !await confirmDialog(`Starting ${ANDROID_TOPIC_DRILL_TITLE} will replace the saved session in progress.`, {
        title: 'Replace the current session?',
        confirmLabel: 'Replace and start',
        destructive: true,
      })) return;
    if (availableAndroidTopicDrillPrompts.length === 0) {
      setStorageError(androidTopicDrillMistakesOnly
        ? 'No Android Topic Drill mistakes match these filters yet. Turn off Mistakes only or select another topic.'
        : 'Select at least one Android topic to start the drill.');
      return;
    }
    const now = Date.now();
    const roundSize = androidTopicDrillRoundSize === 'all'
      ? availableAndroidTopicDrillPrompts.length
      : Number(androidTopicDrillRoundSize);
    let prompts: MobileInterviewPrompt[];
    let selectedCycle: number | undefined;
    if (androidTopicDrillUseAlgorithm) {
      const eligibleQuestionIds = androidTopicDrillEligibleQuestions.map(({ id }) => id);
      const selection = selectSyntaxDrillQuestions({
        pool: androidTopicDrillSelectorPool,
        memory: revisionData.questions,
        cycle: { currentCycle: revisionData.currentCycle },
        questionStats,
        recentSessions: [...androidTopicDrillHistorySessions].reverse(),
        cycleAppearanceCounts: getSyntaxCycleAppearanceCounts(
          androidTopicDrillHistorySessions,
          eligibleQuestionIds,
        ),
        userPriority: Object.fromEntries(androidTopicDrillSelectorPool.map((question) => [
          question.id,
          getSyntaxPriorityFromStars(questionStats[question.id]?.importanceRating),
        ])),
        options: {
          ...androidTopicDrillSelectorFilters,
          size: roundSize,
          isAll: androidTopicDrillRoundSize === 'all',
          fixedOrder: false,
          mix: SMART_REVISION_CONFIG.defaultSlots,
          importanceGuarantee: SYNTAX_DRILL_CONFIG.importanceGuarantee,
          cooldownSessions: SYNTAX_DRILL_CONFIG.cooldownSessions,
        },
        now,
        random: Math.random,
      });
      selectedCycle = selection.diagnostics.coverage.cycleNumber;
      prompts = selection.picks.map(({ question }) => question.prompt);
    } else {
      prompts = availableAndroidTopicDrillPrompts.slice(0, roundSize);
    }
    if (prompts.length === 0) {
      setStorageError('No Android Topic Drill questions match these choices.');
      return;
    }
    if (selectedCycle !== undefined && selectedCycle > revisionData.currentCycle) {
      setRevisionData({ ...revisionData, currentCycle: selectedCycle, modifiedAt: now });
    }
    setStorageError('');
    setSession(createMobileInterviewSession(
      prompts,
      'kotlin',
      0,
      now,
      {
        title: ANDROID_TOPIC_DRILL_TITLE,
        setIds: [...new Set(prompts.map((prompt) => prompt.checklistId))],
        mode: 'android-topic-drill',
        ...(androidTopicDrillTimerEnabled
          ? { questionTimeLimitSeconds: androidTopicDrillTimeLimitSeconds }
          : { untimed: true }),
      },
    ));
    setImportantOnly(false);
    setFeedback(null);
    enterSessionScreen();
  };

  const updatePrompt = useCallback((promptId: string, update: Partial<MobileInterviewPrompt>) => {
    setSession((current) => current && ({
      ...current,
      prompts: current.prompts.map((prompt) => prompt.id === promptId ? { ...prompt, ...update } : prompt),
    }));
  }, []);

  const insertAndroidSymbol = (symbol: string) => {
    const textarea = androidCodeTextareaRef.current;
    if (!currentPrompt || !textarea) return;
    const value = currentPrompt.answerText ?? '';
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const nextValue = `${value.slice(0, start)}${symbol}${value.slice(end)}`;
    updatePrompt(currentPrompt.id, { answerText: nextValue });
    requestAnimationFrame(() => {
      textarea.focus();
      textarea.setSelectionRange(start + symbol.length, start + symbol.length);
    });
  };

  const submitAnswer = () => {
    const canSubmitExpiredMatching = currentPrompt?.kind === 'matching'
      && currentPrompt.timeExpired
      && areMobileInterviewMatchingPairsComplete(currentPrompt);
    if (!session || !currentPrompt || (session.status !== 'running' && !canSubmitExpiredMatching)) return;
    const now = Date.now();
    const pausePromptAsSkipped = (remainingSeconds: number) => {
      recordQuestionStat(session.id, currentPrompt.id, recordMobileInterviewQuestionSkipped, 'skipped-question statistics');
      recordRevisionAssessment(session.id, currentPrompt.id, 'skipped');
      const skippedSession = {
        ...session,
        remainingSeconds,
        prompts: session.prompts.map((prompt, index) => index === session.activeIndex
          ? { ...prompt, answered: false, skipped: true, remainingSeconds }
          : prompt),
      };
      setSession(pauseMobileInterviewSession(skippedSession, now));
    };
    if (currentPrompt.kind === 'coding') {
      const remainingSeconds = session.untimed
        ? currentPrompt.remainingSeconds
        : getMobileInterviewRemainingSeconds(session, now);
      if (!session.untimed && remainingSeconds === 0) {
        setSession(expireMobileInterviewPrompt(session, now));
        setFeedback(null);
        return;
      }
      const code = currentPrompt.codingAnswers?.[currentPrompt.codingLanguage ?? 'kotlin'] ?? '';
      if (!code.trim()) {
        if (session.mode === 'learn') {
          pausePromptAsSkipped(remainingSeconds);
          setFeedback(null);
          return;
        }
        recordQuestionStat(session.id, currentPrompt.id, recordMobileInterviewQuestionSkipped, 'skipped-question statistics');
        recordRevisionAssessment(session.id, currentPrompt.id, 'skipped');
        setSession({
          ...session,
          status: 'paused',
          remainingSeconds,
          endsAt: null,
          prompts: session.prompts.map((prompt, index) => index === session.activeIndex
            ? {
                ...prompt,
                answered: false,
                skipped: true,
                remainingSeconds,
              }
            : prompt),
        });
        setFeedback(null);
        return;
      }
      recordQuestionStat(session.id, currentPrompt.id, recordMobileInterviewQuestionAttendance, 'question attendance statistics');
      setSession({
        ...session,
        status: 'paused',
        remainingSeconds,
        endsAt: null,
        prompts: session.prompts.map((prompt, index) => index === session.activeIndex
          ? {
              ...prompt,
              answered: true,
              skipped: false,
              remainingSeconds,
              timeExpired: prompt.timeExpired,
            }
          : prompt),
      });
      setFeedback(null);
      return;
    }
    if (currentPrompt.kind === 'matching') {
      if (!areMobileInterviewMatchingPairsComplete(currentPrompt)) return;
      const score = getMobileInterviewMatchingScore(currentPrompt);
      const result: 'correct' | 'incorrect' = score === currentPrompt.matchingQuestion?.leftItems.length
        ? 'correct'
        : 'incorrect';
      recordQuestionStat(session.id, currentPrompt.id, recordMobileInterviewQuestionAttendance, 'question attendance statistics');
      recordQuestionStat(
        session.id,
        currentPrompt.id,
        (storage, sessionId, promptId) => recordMobileInterviewQuestionAnswerResult(storage, sessionId, promptId, result),
        'answer-result statistics',
      );
      recordRevisionAssessment(session.id, currentPrompt.id, result);
      const answeredSession = {
        ...session,
        prompts: session.prompts.map((prompt, index) => index === session.activeIndex
          ? {
              ...prompt,
              answered: true,
              skipped: false,
              answerResult: result,
              matchingSubmitted: true,
              matchingScore: score,
            }
          : prompt),
      };
      setSession(pauseMobileInterviewSession(answeredSession, now));
      setFeedback({
        promptId: currentPrompt.id,
        result,
        reveal: true,
        answerViewed: false,
      });
      return;
    }
    const submittedAnswer = currentPrompt.answerText ?? currentPrompt.note;
    if ((session.mode === 'learn' || session.mode === 'revision' || session.mode === 'syntax')
      && !currentPromptIsMcq && !submittedAnswer.trim()) {
      const remainingSeconds = session.untimed
        ? currentPrompt.remainingSeconds
        : getMobileInterviewRemainingSeconds(session, now);
      pausePromptAsSkipped(remainingSeconds);
      setFeedback({
        promptId: currentPrompt.id,
        result: 'skipped',
        reveal: false,
        answerViewed: true,
      });
      return;
    }
    const correctOptionId = currentPrompt.correctOptionId
      ?? currentBankQuestion?.correctOptionId
      ?? currentSyntaxQuestion?.correctOptionId;
    const result: 'correct' | 'incorrect' | 'submitted' = currentPromptIsMcq
      ? currentPrompt.selectedOptionId === correctOptionId ? 'correct' : 'incorrect'
      : 'submitted';
    recordQuestionStat(session.id, currentPrompt.id, recordMobileInterviewQuestionAttendance, 'question attendance statistics');
    if (result !== 'submitted') {
      recordQuestionStat(
        session.id,
        currentPrompt.id,
        (storage, sessionId, promptId) => recordMobileInterviewQuestionAnswerResult(storage, sessionId, promptId, result),
        'answer-result statistics',
      );
      recordRevisionAssessment(session.id, currentPrompt.id, result === 'correct' ? 'correct' : 'incorrect');
    }
    const answeredSession = {
      ...session,
      prompts: session.prompts.map((prompt, index) => index === session.activeIndex
        ? {
            ...prompt,
            answered: true,
            skipped: false,
            answerResult: result === 'submitted' ? undefined : result,
            ...(session.mode === 'syntax' && result !== 'submitted' ? { referenceRevealed: true } : {}),
          }
        : prompt),
    };
    setSession(pauseMobileInterviewSession(answeredSession, now));
    setFeedback({
      promptId: currentPrompt.id,
      result,
      reveal: session.mode === 'syntax' && result !== 'submitted',
      answerViewed: session.mode === 'syntax' && result !== 'submitted'
        || (session.mode === 'learn' || session.mode === 'revision') && result === 'submitted',
    });
  };

  const revealDrillAnswer = () => {
    if (!session || (session.mode !== 'syntax' && !isTopicDrillMode(session.mode))
      || !currentPrompt || currentPrompt.kind === 'matching'
      || (session.status !== 'running' && !currentPrompt.timeExpired)) return;
    recordQuestionStat(session.id, currentPrompt.id, recordMobileInterviewQuestionSkipped, 'skipped-question statistics');
    recordRevisionAssessment(session.id, currentPrompt.id, 'skipped');
    const revealedSession = {
      ...session,
      prompts: session.prompts.map((prompt, index) => index === session.activeIndex
        ? { ...prompt, answered: false, skipped: true, referenceRevealed: true }
        : prompt),
    };
    setSession(pauseMobileInterviewSession(revealedSession));
    setFeedback({
      promptId: currentPrompt.id,
      result: 'submitted',
      reveal: true,
      answerViewed: true,
    });
  };

  const assessShortAnswer = (result: 'correct' | 'incorrect') => {
    if (!feedback || !session) return;
    updatePrompt(feedback.promptId, { answerResult: result });
    recordQuestionStat(
      session.id,
      feedback.promptId,
      (storage, sessionId, promptId) => recordMobileInterviewQuestionAnswerResult(storage, sessionId, promptId, result),
      'answer-result statistics',
    );
    recordRevisionAssessment(session.id, feedback.promptId, result === 'correct' ? 'correct' : 'incorrect');
    setFeedback((current) => current?.promptId === feedback.promptId
      ? { ...current, result, reveal: session.mode !== 'learn', answerViewed: true }
      : current);
  };

  const advanceAfterFeedback = useCallback((promptId: string) => {
    setFeedback((current) => current?.promptId === promptId ? null : current);
    setSession((current) => {
      if (!current || current.status !== 'paused' || current.prompts[current.activeIndex].id !== promptId) return current;
      const next = moveMobileInterviewToPrompt(current, current.activeIndex + 1);
      return next.status === 'paused' ? resumeMobileInterviewSession(next) : next;
    });
  }, []);

  const continueAfterFeedback = () => {
    if (!feedback) return;
    if (session?.mode === 'revision' && feedback.result === 'submitted') {
      recordQuestionStat(session.id, feedback.promptId, recordMobileInterviewQuestionSkipped, 'skipped-question statistics');
      recordRevisionAssessment(session.id, feedback.promptId, 'skipped');
      updatePrompt(feedback.promptId, { answered: false, skipped: true, answerResult: undefined });
    } else if (session?.mode === 'syntax' && feedback.result === 'submitted'
      && currentPrompt?.syntaxPractice?.type === 'android-code') {
      recordQuestionStat(session.id, feedback.promptId, recordMobileInterviewQuestionSkipped, 'skipped-question statistics');
      recordRevisionAssessment(session.id, feedback.promptId, 'skipped');
      updatePrompt(feedback.promptId, { answered: false, skipped: true, answerResult: undefined });
    }
    advanceAfterFeedback(feedback.promptId);
  };

  const hideCodingAnswer = () => {
    setFeedback(null);
  };

  const viewCodingAnswer = () => {
    if (!currentPrompt) return;
    setFeedback({
      promptId: currentPrompt.id,
      result: currentPrompt.answerResult ?? 'submitted',
      reveal: false,
      answerViewed: true,
    });
  };

  const toggleFeedbackAnswer = () => {
    if (!feedback) return;
    const promptId = feedback.promptId;
    const reveal = !feedback.reveal;
    if (reveal) updatePrompt(promptId, { referenceRevealed: true });
    setFeedback((current) => current?.promptId === promptId
      ? { ...current, reveal, answerViewed: true }
      : current);
  };

  const tryCodingSolution = (code: string) => {
    if (!currentPrompt) return;
    const language = currentPrompt.codingLanguage ?? 'kotlin';
    updatePrompt(currentPrompt.id, {
      codingAnswers: { ...currentPrompt.codingAnswers, [language]: code },
      codingVerification: undefined,
      answerResult: undefined,
    });
    hideCodingAnswer();
  };

  const onCodingKeyboardVisibilityChange = useCallback((visible: boolean) => {
    setCodingKeyboardOpen(visible);
  }, []);

  const onCodingVerificationResult = useCallback((result: 'correct' | 'incorrect') => {
    if (!currentPrompt) return;
    if (session) {
      recordQuestionStat(session.id, currentPrompt.id, recordMobileInterviewQuestionAttendance, 'question attendance statistics');
      recordQuestionStat(
        session.id,
        currentPrompt.id,
        (storage, sessionId, promptId) => recordMobileInterviewQuestionAnswerResult(storage, sessionId, promptId, result),
        'answer-result statistics',
      );
      recordRevisionAssessment(session.id, currentPrompt.id, result === 'correct' ? 'correct' : 'incorrect');
    }
    updatePrompt(currentPrompt.id, { answered: true, skipped: false, answerResult: result });
  }, [currentPrompt, recordQuestionStat, recordRevisionAssessment, session, updatePrompt]);

  const retryCodingPromptWithExtraTime = useCallback(() => {
    setFeedback(null);
    setSession((current) => current && retryCodingInterviewPromptWithExtraTime(current));
  }, []);

  useEffect(() => {
    if (!feedback || feedback.answerViewed
      || !shouldAutoAdvanceAfterFeedback(session?.mode, currentPrompt?.kind)) return undefined;
    const timeout = window.setTimeout(() => advanceAfterFeedback(feedback.promptId), 3000);
    return () => window.clearTimeout(timeout);
  }, [feedback?.promptId, feedback?.answerViewed, currentPrompt?.kind, session?.mode, advanceAfterFeedback]);

  const moveTo = (index: number) => {
    if (!session) return;
    let movingSession = session;
    if (index > session.activeIndex && currentPrompt && !currentPrompt.answered && !currentPrompt.skipped) {
      recordQuestionStat(session.id, currentPrompt.id, recordMobileInterviewQuestionSkipped, 'skipped-question statistics');
      recordRevisionAssessment(session.id, currentPrompt.id, 'skipped');
      movingSession = {
        ...session,
        prompts: session.prompts.map((prompt, promptIndex) => promptIndex === session.activeIndex
          ? { ...prompt, skipped: true }
          : prompt),
      };
    }
    setSession(moveMobileInterviewToPrompt(movingSession, index));
  };

  const pauseSession = () => {
    setSession((current) => current && pauseMobileInterviewSession(current));
  };

  const resumeSession = () => {
    setSession((current) => current && resumeMobileInterviewSession(current));
  };

  const completeExitSession = () => {
    if (session?.status === 'running') {
      const paused = pauseMobileInterviewSession(session);
      try {
        saveMobileInterviewSession(localStorage, paused);
      } catch {
        setStorageError('This browser could not save the paused interview. Keep this tab open or resume before leaving.');
        return;
      }
      setSession(paused);
      skipSessionPauseOnHistoryBackRef.current = true;
    }
    setSessionActionDialog(null);
    setFeedback(null);
    if (session?.mode === 'learn') setLearnResumeTrackId('');
    const navigatedBack = goBackToScreen(
      getMobileInterviewSetupScreen(session?.mode),
      getMobileInterviewModeQuery(session?.mode),
    );
    if (!navigatedBack) skipSessionPauseOnHistoryBackRef.current = false;
  };

  const exitSession = () => {
    if (session?.status === 'running') {
      setSessionActionDialog('pause');
      return;
    }
    completeExitSession();
  };

  const completeAbortSession = () => {
    if (!session) return;
    const abortedSession = abortMobileInterviewSession(session);
    const nextHistory = [abortedSession, ...history.filter((entry) => entry.id !== abortedSession.id)];
    try {
      saveMobileInterviewHistory(localStorage, nextHistory);
      saveMobileInterviewSession(localStorage, null);
    } catch {
      setStorageError('This browser could not save the aborted attempt. Check browser storage and try again.');
      return;
    }
    setHistory(nextHistory);
    setSession(null);
    setSessionActionDialog(null);
    skipSessionPauseOnHistoryBackRef.current = true;
    if (session.mode === 'learn') setLearnResumeTrackId('');
    setFeedback(null);
    setImportantOnly(false);
    const navigatedBack = goBackToScreen(
      getMobileInterviewSetupScreen(session.mode),
      getMobileInterviewModeQuery(session.mode),
    );
    if (!navigatedBack) skipSessionPauseOnHistoryBackRef.current = false;
  };

  const abortSession = () => {
    if (session) setSessionActionDialog('abort');
  };

  useEffect(() => {
    if (!sessionActionDialog) return undefined;
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    sessionActionCancelRef.current?.focus();
    return () => previousFocus?.focus();
  }, [sessionActionDialog]);

  const discardSession = async () => {
    if (!await confirmDialog('This completed attempt will remain in History.', {
      title: 'Start a new round?',
      confirmLabel: 'Start another round',
    })) return;
    setSession(null);
    setFeedback(null);
    setImportantOnly(false);
    const targetScreen = getMobileInterviewSetupScreen(session?.mode, 'practice');
    navigateToScreen(targetScreen, getMobileInterviewModeQuery(session?.mode), true);
  };

  const finishSessionEarly = async () => {
    const flowName = getMobileInterviewFlowName(session?.mode);
    if (!session || !await confirmDialog(`This will finish the current session and open its recap.`, {
      title: `End this ${flowName} now?`,
      confirmLabel: 'Finish and review',
    })) return;
    let sessionToFinish = session;
    const prompt = session.prompts[session.activeIndex];
    if ((session.mode === 'revision' || session.mode === 'syntax' || isTopicDrillMode(session.mode))
      && prompt && !prompt.skipped && !prompt.answerResult) {
      recordQuestionStat(session.id, prompt.id, recordMobileInterviewQuestionSkipped, 'skipped-question statistics');
      recordRevisionAssessment(session.id, prompt.id, 'skipped');
      sessionToFinish = {
        ...session,
        prompts: session.prompts.map((entry, index) => index === session.activeIndex
          ? { ...entry, answered: false, skipped: true }
          : entry),
      };
    }
    setSession(finishMobileInterviewSession(sessionToFinish));
    navigateToScreen('recap');
  };

  const returnToHome = () => {
    const finishedLearnTrackId = session?.mode === 'learn' ? session.trackId : undefined;
    const finishedMode = session?.mode;
    if (session?.status === 'finished') setSession(null);
    if (finishedLearnTrackId) setLearnResumeTrackId(finishedLearnTrackId);
    setLearnResumeStageId('');
    const targetScreen = getMobileInterviewSetupScreen(finishedMode);
    navigateToScreen(
      targetScreen,
      finishedMode === 'learn' ? 'learn' : getMobileInterviewModeQuery(finishedMode),
      true,
    );
  };

  const removeSchedule = (scheduleId: string) => {
    setSchedules((current) => current.filter((schedule) => schedule.id !== scheduleId));
  };

  const cancelQuestionLongPress = () => {
    if (longPressTimer.current !== null) window.clearTimeout(longPressTimer.current);
    longPressTimer.current = null;
    longPressOrigin.current = null;
  };

  const copyQuestion = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopyNotice('Question copied');
    } catch {
      setCopyNotice('Could not copy. Check clipboard permissions and try again.');
    }
  };

  const copyAllQa = async () => {
    if (!session) return;
    try {
      await navigator.clipboard.writeText(formatMobileInterviewQaText(session));
      setCopyNotice('All Q&A copied');
    } catch {
      setCopyNotice('Could not copy all Q&A. Check clipboard permissions and try again.');
    }
  };

  const downloadAllQa = () => {
    if (!session) return;
    try {
      const blob = new Blob([formatMobileInterviewQaText(session)], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      const safeTitle = (session.title ?? trackLabel(session.track))
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '') || 'interview';
      const completedAt = new Date(session.finishedAt ?? session.startedAt);
      anchor.href = url;
      anchor.download = `${safeTitle}-qa ${formatAppFileDateTime(completedAt)}.txt`;
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      setCopyNotice('Q&A downloaded as a text file');
    } catch {
      setCopyNotice('Could not download Q&A. Please try again.');
    }
  };

  const startQuestionLongPress = (event: ReactPointerEvent<HTMLHeadingElement>, text: string) => {
    if (event.button !== 0) return;
    cancelQuestionLongPress();
    longPressOrigin.current = { x: event.clientX, y: event.clientY };
    longPressPointerType.current = event.pointerType;
    longPressHandled.current = false;
    longPressTimer.current = window.setTimeout(() => {
      longPressHandled.current = true;
      longPressTimer.current = null;
      longPressOrigin.current = null;
      void copyQuestion(text);
    }, 550);
  };

  const moveQuestionLongPress = (event: ReactPointerEvent<HTMLHeadingElement>) => {
    if (!longPressOrigin.current) return;
    const distance = Math.hypot(
      event.clientX - longPressOrigin.current.x,
      event.clientY - longPressOrigin.current.y,
    );
    if (distance > 12) cancelQuestionLongPress();
  };

  const handleQuestionContextMenu = (event: ReactMouseEvent<HTMLHeadingElement>, text: string) => {
    if (longPressPointerType.current !== 'touch' && longPressPointerType.current !== 'pen') return;
    event.preventDefault();
    if (!longPressHandled.current) {
      longPressHandled.current = true;
      cancelQuestionLongPress();
      void copyQuestion(text);
    }
  };

  const allHistory = progressSessions;
  const visibleHistory = allHistory.filter((entry) => historyFilter === 'all'
    || (historyFilter === 'revision'
      ? entry.mode === 'revision'
      : historyFilter === 'syntax'
        ? entry.mode === 'syntax'
        : historyFilter === 'android-topic-drill'
          ? entry.mode === 'android-topic-drill'
          : historyFilter === 'topic-drill'
            ? entry.mode === 'topic-drill'
            : historyFilter === 'learn'
              ? entry.mode === 'learn'
              : entry.mode !== 'learn' && entry.mode !== 'revision' && entry.mode !== 'syntax' && !isTopicDrillMode(entry.mode)));
  const toggleCategory = (categoryId: string, checked: boolean) => {
    const nextCategoryIds = checked
      ? [...new Set([...selectedSetIds, categoryId])]
      : selectedSetIds.filter((id) => id !== categoryId);
    setSelectedSetIds(nextCategoryIds);
    setSelectedSectionIds(questionSets
      .filter((set) => nextCategoryIds.includes(set.id))
      .flatMap((set) => set.sections.map((section) => section.id)));
  };

  const selectAllCategories = () => {
    setSelectedSetIds(questionSets.map((set) => set.id));
    setSelectedSectionIds(questionSets.flatMap((set) => set.sections.map((section) => section.id)));
  };

  const unselectAllCategories = () => {
    setSelectedSetIds([]);
    setSelectedSectionIds([]);
  };

  const renderCategorySelectionToolbar = () => (
    <div className="mobile-interview-selection-toolbar">
      <div className="mobile-interview-selection-summary">
        <strong>Categories</strong>
        <span>{selectedSetIds.length} of {questionSets.length} selected</span>
      </div>
      <div className="mobile-interview-selection-actions" role="group" aria-label="Category selection">
        <button type="button" className="secondary-button" onClick={selectAllCategories}>Select all</button>
        <button type="button" className="secondary-button" onClick={unselectAllCategories}>Clear</button>
      </div>
    </div>
  );

  const renderSectionSelectionToolbar = () => (
    <div className="mobile-interview-selection-toolbar">
      <div className="mobile-interview-selection-actions" role="group" aria-label="Section selection">
        <button type="button" className="secondary-button" onClick={() => setSelectedSectionIds(availableSections.map((section) => section.id))}>Select all</button>
        <button type="button" className="secondary-button" onClick={() => setSelectedSectionIds([])}>Clear</button>
      </div>
    </div>
  );

  const renderQuestionTimeSelector = () => (
    <>
      <TimeWheelPicker label="Time per question" value={questionTimeLimitSeconds} onChange={setQuestionTimeLimitSeconds} />
      {hasProgramQuestions && (
        <TimeWheelPicker label="Time per program question" value={programQuestionTimeLimitSeconds} onChange={setProgramQuestionTimeLimitSeconds} />
      )}
    </>
  );

  const renderCalendar = () => {
    const monthLabel = calendarMonth.toLocaleDateString(undefined, { month: 'long', year: 'numeric' });
    const selectedSchedules = schedules.filter((schedule) => schedule.date === selectedDate);
    const sessionScheduleIds = new Set(progressSessions.flatMap((entry) => entry.scheduleId ? [entry.scheduleId] : []));
    const sessionCountsByDate = new Map<string, number>();
    progressSessions.forEach((entry) => {
      const dateKey = getLocalDateString(new Date(entry.startedAt));
      sessionCountsByDate.set(dateKey, (sessionCountsByDate.get(dateKey) ?? 0) + 1);
    });

    return (
      <>
        <div className="mobile-interview-calendar-card">
          <div className="mobile-interview-calendar-heading">
            <button type="button" className="secondary-button" aria-label="Previous month" onClick={() => setCalendarMonth((month) => new Date(month.getFullYear(), month.getMonth() - 1, 1))}>‹</button>
            <h3>{monthLabel}</h3>
            <button type="button" className="secondary-button" aria-label="Next month" onClick={() => setCalendarMonth((month) => new Date(month.getFullYear(), month.getMonth() + 1, 1))}>›</button>
          </div>
          <div className="mobile-interview-calendar-grid" role="grid" aria-label={monthLabel}>
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => <span key={day} className="weekday">{day}</span>)}
            {calendarDays.map((date) => {
              const dateKey = getLocalDateString(date);
              const unstartedSchedules = schedules.filter((schedule) => schedule.date === dateKey && !sessionScheduleIds.has(schedule.id));
              const count = (sessionCountsByDate.get(dateKey) ?? 0) + unstartedSchedules.length;
              const classes = [
                'mobile-interview-calendar-day',
                date.getMonth() !== calendarMonth.getMonth() ? 'outside-month' : '',
                dateKey === selectedDate ? 'selected' : '',
                dateKey === getLocalDateString(new Date()) ? 'today' : '',
              ].filter(Boolean).join(' ');
              return <button key={dateKey} type="button" className={classes} aria-pressed={dateKey === selectedDate} aria-label={`${formatAppDate(date)}${count ? `, ${count} interviews` : ''}`} onClick={() => {
                setSelectedDate(dateKey);
                if (date.getMonth() !== calendarMonth.getMonth() || date.getFullYear() !== calendarMonth.getFullYear()) {
                  setCalendarMonth(new Date(date.getFullYear(), date.getMonth(), 1));
                }
              }}>
                <span>{date.getDate()}</span>{count > 0 && <i aria-hidden="true">{count}</i>}
              </button>;
            })}
          </div>
        </div>
        {selectedSchedules.length > 0 && (
          <section className="mobile-interview-selected-date">
            <ul className="mobile-interview-schedule-list">{selectedSchedules.map((schedule) => (
              <li key={schedule.id}>
                <div><strong>{schedule.title}</strong><span>{schedule.setIds.map((id) => questionSets.find((set) => set.id === id)?.title).filter(Boolean).join(' · ') || 'Categories from an earlier question bank'}</span>
                  <small>{schedule.status === 'completed' ? 'Completed' : 'Planned'}</small></div>
                <div className="mobile-interview-schedule-actions"><button type="button" className="primary-button" onClick={() => beginSession(schedule)}>{schedule.status === 'completed' ? 'Start again' : 'Start interview'}</button>
                  <button type="button" className="mobile-interview-text-button" onClick={() => removeSchedule(schedule.id)}>Remove</button></div>
              </li>
            ))}</ul>
          </section>
        )}
      </>
    );
  };

  const renderSessionActionDialog = () => {
    if (!sessionActionDialog || !session) return null;
    const isAbort = sessionActionDialog === 'abort';
    const flowName = getMobileInterviewFlowName(session.mode);
    return createPortal(
      <div
        className="mobile-session-action-overlay"
        onMouseDown={(event) => {
          if (event.target === event.currentTarget) setSessionActionDialog(null);
        }}
      >
        <section
          className="mobile-session-action-dialog"
          role={isAbort ? 'alertdialog' : 'dialog'}
          aria-modal="true"
          aria-labelledby="mobile-session-action-title"
          aria-describedby="mobile-session-action-description"
          onKeyDown={(event) => {
            if (event.key === 'Escape') {
              event.preventDefault();
              setSessionActionDialog(null);
              return;
            }
            if (event.key !== 'Tab') return;
            const buttons = [...event.currentTarget.querySelectorAll<HTMLButtonElement>('button:not(:disabled)')];
            const first = buttons[0];
            const last = buttons[buttons.length - 1];
            if (event.shiftKey && document.activeElement === first) {
              event.preventDefault();
              last?.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
              event.preventDefault();
              first?.focus();
            }
          }}
        >
          <header>
            <div>
              <span className="mobile-interview-kicker">{isAbort ? 'End attempt' : 'Leave session'}</span>
              <h2 id="mobile-session-action-title">{isAbort ? `Abort ${flowName}?` : `Pause ${flowName}?`}</h2>
            </div>
            <button
              type="button"
              className="mobile-session-action-close"
              aria-label="Close dialog"
              onClick={() => setSessionActionDialog(null)}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg>
            </button>
          </header>
          <p id="mobile-session-action-description">
            {isAbort
              ? 'This attempt and any answers saved so far will be kept in History with an Aborted status, so you can review it later.'
              : `Your progress will be saved. You can continue this ${flowName} later from its setup page.`}
          </p>
          <footer>
            <button
              ref={sessionActionCancelRef}
              type="button"
              className="secondary-button"
              autoFocus
              onClick={() => setSessionActionDialog(null)}
            >
              {isAbort ? 'Keep attempt' : 'Continue practicing'}
            </button>
            <button
              type="button"
              className={isAbort ? 'mobile-session-action-danger' : 'primary-button'}
              onClick={isAbort ? completeAbortSession : completeExitSession}
            >
              {isAbort ? 'Abort and save to History' : 'Pause and return'}
            </button>
          </footer>
        </section>
      </div>,
      document.body,
    );
  };

  if (learnMode && screen !== 'session' && !(session?.status === 'finished' && screen === 'recap')) {
    return (
      <>
        <LearnQA
          questionBank={questionBank}
          questionSets={questionSets}
          questionStats={questionStats}
          revisionData={revisionData}
          onRevisionPriorityChange={changeRevisionPriority}
          latestResultsByTrack={latestLearnResultsByTrack}
          progress={learnProgress}
          onProgressChange={setLearnProgress}
          initialTrackId={learnResumeTrackId}
          initialStageId={learnResumeStageId}
          interviewToResume={session && session.status !== 'finished' ? session : null}
          onResumeInterview={() => {
            if (session?.status === 'paused') setSession(resumeMobileInterviewSession(session));
            enterSessionScreen();
          }}
          onAbortInterview={abortSession}
          onStartQuiz={(track, stage, prompts, options) => beginLearnQuiz(track, stage, prompts, options)}
          onBackToInterview={() => {
            setLearnMode(false);
            setLearnResumeTrackId('');
            setLearnResumeStageId('');
            goBackToScreen('home', null);
          }}
          storageError={storageError}
        />
        {renderSessionActionDialog()}
      </>
    );
  }

  if (screen === 'revision') {
    const revisionSets = questionSets.filter((set) => revisionSetIds.includes(set.id));
    const scopedSections = revisionSets.flatMap((set) => set.sections.filter((section) => revisionSectionIds.includes(section.id)));
    const setupCoverage = getRevisionSummary(revisionSetupInputs, revisionData, clockNow).coverage;
    const interviewDateText = revisionData.interviewDate === null ? '' : toLocalDateInput(revisionData.interviewDate);
    const setInterviewDate = (date: string) => {
      setRevisionData((current) => {
        const updated = { ...current, interviewDate: date ? new Date(`${date}T00:00:00`).getTime() : null, modifiedAt: Date.now() };
        try {
          saveSmartRevisionData(localStorage, updated);
          setStorageError('');
        } catch {
          setStorageError('This browser could not save the Smart Revision interview date.');
        }
        return updated;
      });
    };
    const toggleRevisionSet = (setId: string, checked: boolean) => {
      const nextSets = checked ? [...new Set([...revisionSetIds, setId])] : revisionSetIds.filter((id) => id !== setId);
      setRevisionSetIds(nextSets);
      const allSections = questionSets.filter((set) => nextSets.includes(set.id)).flatMap((set) => set.sections.map((section) => section.id));
      const newSections = questionSets.find((set) => set.id === setId)?.sections.map((section) => section.id) ?? [];
      setRevisionSectionIds((current) => checked
        ? [...new Set([...current, ...newSections])]
        : current.filter((id) => allSections.includes(id)));
    };
    const toggleRevisionSection = (sectionId: string, checked: boolean) => {
      const nextSections = checked ? [...new Set([...revisionSectionIds, sectionId])] : revisionSectionIds.filter((id) => id !== sectionId);
      setRevisionSectionIds(nextSections);
      const owningSets = questionSets.filter((set) => set.sections.some((section) => nextSections.includes(section.id))).map((set) => set.id);
      setRevisionSetIds(owningSets);
    };
    return (
      <section className="mobile-interview mobile-revision">
        <header className="mobile-interview-top mobile-interview-page-heading">
          <button className="mobile-interview-back mobile-interview-recap-back" type="button" onClick={() => updateRevisionMode(false)} aria-label="Back to Mobile Interview home">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5m7 7-7-7 7-7" /></svg>
          </button>
          <div><span className="mobile-interview-kicker">Spaced practice</span><h2>Smart Revision</h2></div>
        </header>
        {session && session.status !== 'finished' && (
          <section className="mobile-interview-resume-card mobile-revision-resume">
            <div><span className="mobile-interview-kicker">{session.status === 'paused' ? 'Revision paused' : 'Revision in progress'}</span>
              <h3>{session.title ?? 'Smart Revision'}</h3>
              <p>Question {session.activeIndex + 1} of {session.prompts.length}</p>
            </div>
            <button type="button" className="primary-button" onClick={() => {
              if (session.status === 'paused') setSession(resumeMobileInterviewSession(session));
              enterSessionScreen();
            }}>Continue revision</button>
          </section>
        )}
        <section className="mobile-revision-summary">
          <div className="mobile-revision-cycle"><strong>Cycle {revisionData.currentCycle}</strong><span>{revisionSummary.coverage}% covered</span></div>
          <div className="mobile-revision-metrics">
            <div><strong>{revisionSummary.dueNow}</strong><span>Due now</span></div>
            <div><strong>{revisionSummary.dueThisWeek}</strong><span>Due this week</span></div>
            <div><strong>{revisionSummary.weak}</strong><span>Weak</span></div>
            <div><strong>{revisionSummary.mustKnow}</strong><span>Must-know</span></div>
          </div>
          {revisionSummary.dueNow === 0 && <p className="mobile-revision-countdown">Nothing due right now — session time will focus on coverage.</p>}
          {revisionCountdownDays !== null && <p className="mobile-revision-countdown">{revisionCountdownDays < 0 ? 'Interview date has passed' : revisionCountdownDays === 0 ? 'Interview today' : `${revisionCountdownDays} days left until your interview`}</p>}
        </section>
        <div className="mobile-revision-actions">
          <button type="button" className="primary-button mobile-interview-primary" onClick={openRevisionSetup}>Start revision</button>
          <button type="button" className="secondary-button" onClick={() => {
            beginRevisionSession(true, true);
          }}>Must-know only</button>
        </div>
        <section className="mobile-revision-progress">
          <header><h3>Memory levels</h3><span>{questionBank.length} questions</span></header>
          {revisionSummary.boxes.map((count, index) => (
            <div className="mobile-revision-box-row" key={index}>
              <span>Box {index + 1} · {SMART_REVISION_CONFIG.boxGapDays[index]}d</span><div role="progressbar" aria-label={`Box ${index + 1}, ${SMART_REVISION_CONFIG.boxGapDays[index]} day interval`} aria-valuenow={count} aria-valuemin={0} aria-valuemax={questionBank.length}><i style={{ width: `${questionBank.length ? count / questionBank.length * 100 : 0}%` }} /></div><strong>{count}</strong>
            </div>
          ))}
        </section>
        {revisionNotice && <p className="mobile-interview-empty" role="status">{revisionNotice}</p>}
        {storageError && <p className="mobile-interview-storage-error" role="alert">{storageError}</p>}
        {revisionSetupOpen && createPortal(
          <div className="mobile-interview-history-overlay mobile-revision-overlay" onMouseDown={(event) => {
            if (event.target === event.currentTarget) setRevisionSetupOpen(false);
          }}>
            <section ref={revisionDialogRef} className="mobile-revision-sheet" role="dialog" aria-modal="true" aria-labelledby="mobile-revision-setup-title">
              <header><div><span className="mobile-interview-kicker">Build your session</span><h2 id="mobile-revision-setup-title">Revision setup</h2></div>
                <button ref={revisionCloseButtonRef} type="button" className="mobile-interview-back" aria-label="Close revision setup" onClick={() => setRevisionSetupOpen(false)}>×</button></header>
              <div className="mobile-revision-form">
                <div className="mobile-revision-scope">
                  <h3>Scope · Cycle {revisionData.currentCycle} · {setupCoverage}% covered</h3>
                  <p className="mobile-revision-scope-count" aria-live="polite">{revisionSetupInputs.length} questions selected</p>
                  <div className="mobile-revision-selection-actions">
                    <button type="button" className="secondary-button" onClick={() => {
                      setRevisionSetIds(questionSets.map((set) => set.id));
                      setRevisionSectionIds(questionSets.flatMap((set) => set.sections.map((section) => section.id)));
                    }}>Everything</button>
                    <button type="button" className="mobile-interview-text-button" onClick={() => { setRevisionSetIds([]); setRevisionSectionIds([]); }}>Clear</button>
                  </div>
                  {questionSets.map((set) => (
                    <details key={set.id} className="mobile-revision-scope-set">
                      <summary><label><input
                        type="checkbox"
                        checked={set.sections.length > 0 && set.sections.every((section) => revisionSectionIds.includes(section.id))}
                        aria-checked={set.sections.some((section) => revisionSectionIds.includes(section.id))
                          ? set.sections.every((section) => revisionSectionIds.includes(section.id)) ? true : 'mixed'
                          : false}
                        ref={(element) => {
                          if (element) {
                            const selectedCount = set.sections.filter((section) => revisionSectionIds.includes(section.id)).length;
                            element.indeterminate = selectedCount > 0 && selectedCount < set.sections.length;
                          }
                        }}
                        onChange={(event) => toggleRevisionSet(set.id, event.target.checked)}
                      /><span>{set.title}</span></label></summary>
                      <div>{set.sections.map((section) => <label key={section.id}>
                        <input type="checkbox" checked={revisionSectionIds.includes(section.id)} onChange={(event) => toggleRevisionSection(section.id, event.target.checked)} />
                        <span>{section.title}</span><small>{section.questionCount}</small>
                      </label>)}</div>
                    </details>
                  ))}
                  {scopedSections.length === 0 && <p className="mobile-interview-empty">Select one or more question sections.</p>}
                </div>
                <fieldset className="mobile-revision-size">
                  <legend>Questions per session</legend>
                  <div>{SMART_REVISION_CONFIG.allowedSessionSizes.map((size) => <button key={size} type="button" className={revisionSessionSize === size ? 'active' : ''} aria-pressed={revisionSessionSize === size} onClick={() => {
                    setRevisionSessionSize(size);
                    setRevisionData((current) => ({ ...current, settings: { ...current.settings, sessionSize: size }, modifiedAt: Date.now() }));
                  }}>{size}</button>)}</div>
                </fieldset>
                <div className="mobile-revision-date">
                  <label htmlFor="mobile-revision-interview-date">Interview date (optional)</label>
                  <div><input id="mobile-revision-interview-date" type="date" value={interviewDateText} onChange={(event) => setInterviewDate(event.target.value)} />
                    {interviewDateText && <button type="button" className="mobile-interview-text-button" onClick={() => setInterviewDate('')}>Clear</button>}</div>
                  {revisionCountdownDays !== null && <small>{revisionCountdownDays < 0 ? 'Date passed; standard mix is active.' : `${revisionCountdownDays} days left`}</small>}
                </div>
                <details className="mobile-revision-advanced" open={revisionAdvancedOpen} onToggle={(event) => setRevisionAdvancedOpen(event.currentTarget.open)}>
                  <summary>Advanced mix · Due {revisionData.settings.slots.due}% · Weak {revisionData.settings.slots.weak}% · New {revisionData.settings.slots.new}%</summary>
                  {(['due', 'weak', 'new'] as const).map((key) => <div key={key}>
                    <span>{key.toUpperCase()}</span><button type="button" aria-label={`Decrease ${key}`} onClick={() => changeRevisionSlots(key, -5)}>−</button><strong>{revisionData.settings.slots[key]}%</strong><button type="button" aria-label={`Increase ${key}`} onClick={() => changeRevisionSlots(key, 5)}>+</button>
                  </div>)}
                  <button type="button" className="mobile-interview-text-button" onClick={() => setRevisionData((current) => ({ ...current, settings: { ...current.settings, slots: { ...SMART_REVISION_CONFIG.defaultSlots } }, modifiedAt: Date.now() }))}>Reset to defaults</button>
                </details>
              </div>
              <div className="mobile-revision-footer">
                <p className="mobile-revision-preview" aria-live="polite">{revisionSetupPreview?.length
                  ? `Preview · ${revisionSetupPreview.length} questions · ${(['due', 'weak', 'new', 'priority', 'filler'] as const)
                    .map((reason) => {
                      const count = revisionSetupPreview.filter((pick) => pick.reason === reason).length;
                      return count > 0 ? `${count} ${reason === 'filler' ? 'review' : reason}` : '';
                    })
                    .filter(Boolean)
                    .join(' · ')}`
                  : 'No questions are available in this scope.'}</p>
                {revisionNotice && <p className="mobile-interview-empty" role="status">{revisionNotice}</p>}
                <button type="button" className="primary-button mobile-interview-primary" onClick={() => beginRevisionSession()} disabled={revisionSetupInputs.length === 0}>Start revision</button>
              </div>
            </section>
          </div>,
          document.body,
        )}
      </section>
    );
  }

  if (screen === 'syntax') {
    return (
      <section className="mobile-interview mobile-interview-setup mobile-syntax-setup">
        <header className="mobile-interview-top mobile-interview-page-heading">
          <button className="mobile-interview-back" type="button" onClick={() => updateSyntaxMode(false)} aria-label="Return to Mobile Interview home">‹</button>
          <div><span className="mobile-interview-kicker">Coding-round recall</span><h2>Syntax Drill</h2></div>
        </header>
        {session?.mode === 'syntax' && session.status !== 'finished' && (
          <section className="mobile-interview-resume-card">
            <div><span className="mobile-interview-kicker">{session.status === 'paused' ? 'Syntax Drill paused' : 'Syntax Drill in progress'}</span>
              <p>Question {session.activeIndex + 1} of {session.prompts.length}</p></div>
            <button type="button" className="primary-button" onClick={() => {
              if (session.status === 'paused') setSession(resumeMobileInterviewSession(session));
              enterSessionScreen();
            }}>Continue Syntax Drill</button>
          </section>
        )}
        <div className="mobile-interview-setup-card">
          <fieldset className="mobile-syntax-choice-group">
            <legend>Language</legend>
            {(['kotlin', 'java', 'both'] as const).map((language) => (
              <label key={language} className={syntaxLanguage === language ? 'selected' : ''}>
                <input type="radio" name="syntax-language" checked={syntaxLanguage === language} onChange={() => setSyntaxLanguage(language)} />
                <span>{language === 'both' ? 'Kotlin + Java' : language === 'kotlin' ? 'Kotlin' : 'Java'}</span>
              </label>
            ))}
          </fieldset>
          <fieldset className="mobile-syntax-choice-group mobile-syntax-topic-group">
            <legend>Syntax topics</legend>
            {syntaxReference.map((section) => (
              <label key={section.id} className="mobile-syntax-topic-option">
                <input type="checkbox" checked={syntaxTopicIds.includes(section.id)} onChange={(event) => setSyntaxTopicIds((current) => event.target.checked
                  ? [...new Set([...current, section.id])]
                  : current.filter((id) => id !== section.id))} />
                <span>{section.title}</span>
              </label>
            ))}
          </fieldset>
          <section className="mobile-syntax-mnemonics" aria-label="Syntax memory cues">
            <h3>Memory cues</h3>
            {syntaxReference.filter((section) => syntaxTopicIds.includes(section.id)).map((section) => (
              <p key={section.id}><strong>{section.title}:</strong> {syntaxLanguage === 'both'
                ? `Kotlin — ${syntaxGroupMnemonics[section.id]?.kotlin ?? ''} Java — ${syntaxGroupMnemonics[section.id]?.java ?? ''}`
                : syntaxGroupMnemonics[section.id]?.[syntaxLanguage]}</p>
            ))}
          </section>
          <fieldset className="mobile-syntax-choice-group">
            <legend>Questions</legend>
            {([
              ['10', '10'],
              ['20', '20'],
              ['all', 'All'],
            ] as const).map(([count, label]) => (
              <LongPressDefaultOption
                key={count}
                className={syntaxRoundSize === count ? 'selected' : ''}
                title="Long-press to make this question count the Syntax Drill default"
                onMakeDefault={() => setDrillSetupDefault('syntax', { questionCount: count })}
              >
                <input type="radio" name="syntax-round-size" checked={syntaxRoundSize === count} onChange={() => setSyntaxRoundSize(count)} />
                <span>{label}</span>
              </LongPressDefaultOption>
            ))}
          </fieldset>
          <p className="mobile-syntax-timer-note" role="status" aria-live="polite">
            {drillDefaultNotice || 'Long-press a question count or timer choice to make it the default for Syntax Drill.'}
          </p>
          <label className="mobile-interview-random-toggle">
            <input type="checkbox" checked={syntaxUseAlgorithm} onChange={(event) => setSyntaxUseAlgorithm(event.target.checked)} />
            <span><strong>Use selection algorithm (recommended)</strong><small>Prioritizes due, weak, unseen, and important questions while spacing out recent repeats. Turn it off to use bank order, which can repeat questions in a new drill.</small></span>
          </label>
          <fieldset className="mobile-syntax-choice-group">
            <legend>Timer</legend>
            <LongPressDefaultOption
              className={!syntaxTimerEnabled ? 'selected' : ''}
              title="Long-press to make Untimed the Syntax Drill default"
              onMakeDefault={() => setDrillSetupDefault('syntax', { timerEnabled: false })}
            >
              <input type="radio" name="syntax-timer" checked={!syntaxTimerEnabled} onChange={() => setSyntaxTimerEnabled(false)} />
              <span>Untimed</span>
            </LongPressDefaultOption>
            {([30, 60, 120] as const).map((seconds) => (
              <LongPressDefaultOption
                key={seconds}
                className={syntaxTimerEnabled && syntaxTimeLimitSeconds === seconds ? 'selected' : ''}
                title={`Long-press to make ${seconds} seconds the Syntax Drill default`}
                onMakeDefault={() => setDrillSetupDefault('syntax', {
                  timerEnabled: true,
                  timerSeconds: seconds,
                })}
              >
                <input type="radio" name="syntax-timer" checked={syntaxTimerEnabled && syntaxTimeLimitSeconds === seconds} onChange={() => {
                  setSyntaxTimeLimitSeconds(seconds);
                  setSyntaxTimerEnabled(true);
                }} />
                <span>{seconds} sec</span>
              </LongPressDefaultOption>
            ))}
          </fieldset>
          <p className="mobile-syntax-timer-note">All Syntax Drill questions, including Android topics, are multiple choice and use the selected timer.</p>
          <label className="mobile-interview-random-toggle">
            <input type="checkbox" checked={syntaxTrapRoundOnly} onChange={(event) => setSyntaxTrapRoundOnly(event.target.checked)} />
            <span><strong>Trap round only</strong><small>Practice commonly confused syntax such as String length and collection size.</small></span>
          </label>
          <label className="mobile-interview-random-toggle">
            <input type="checkbox" checked={syntaxMistakesOnly} onChange={(event) => setSyntaxMistakesOnly(event.target.checked)} />
            <span><strong>Mistakes only</strong><small>Bring back syntax you have previously marked wrong.</small></span>
          </label>
          <label className="mobile-interview-random-toggle">
            <input type="checkbox" checked={syntaxAndroidSamplesEnabled} onChange={(event) => setSyntaxAndroidSamplesEnabled(event.target.checked)} />
            <span><strong>Android code samples</strong><small>Kotlin MCQs with full reference samples and key parts to remember.</small></span>
          </label>
          <details className="mobile-syntax-flashcards">
            <summary>Quick review · first five syntax cards</summary>
            {syntaxFlashcards.map(({ section, concept, language, row }, index) => (
              <details key={`${section.id}-${concept.id}-${language}-${index}`}>
                <summary>{language === 'kotlin' ? 'Kotlin' : 'Java'} · {concept.title} · {row.useCase}</summary>
                <pre><code>{row.syntax}{'\n'}{row.example}</code></pre>
                {concept.note?.[language] && <p>{concept.note[language]}</p>}
              </details>
            ))}
            {syntaxFlashcards.length === 0 && <p>Select at least one syntax topic to preview cards.</p>}
          </details>
          <div className="mobile-interview-available">
            <strong>{availableSyntaxQuestions.length}</strong>
            <span>{availableSyntaxQuestions.length === 1 ? 'question available' : 'questions available'} · all syntax questions are multiple choice</span>
          </div>
          {storageError && <p className="mobile-interview-storage-error" role="alert">{storageError}</p>}
          <button className="primary-button mobile-interview-primary" type="button" onClick={beginSyntaxSession} disabled={availableSyntaxQuestions.length === 0}>
            Start Syntax Drill
          </button>
          {availableSyntaxQuestions.length === 0 && <p className="mobile-interview-empty">Choose at least one topic, or turn off a filter that leaves no questions.</p>}
        </div>
      </section>
    );
  }

  if (screen === 'kotlin-topic-drill' || screen === 'android-topic-drill') {
    const isAndroidTopicDrill = screen === 'android-topic-drill';
    const drillMode: DrillSetupMode = isAndroidTopicDrill ? 'android-topic-drill' : 'kotlin-topic-drill';
    const drillTitle = isAndroidTopicDrill ? ANDROID_TOPIC_DRILL_TITLE : KOTLIN_TOPIC_DRILL_TITLE;
    const drillTopics = isAndroidTopicDrill ? ANDROID_TOPIC_DRILL_TOPICS : KOTLIN_TOPIC_DRILL_TOPICS;
    const drillMappings = isAndroidTopicDrill ? androidTopicDrillMappings : kotlinTopicDrillMappings;
    const allTopicIds = drillTopics.map(({ id }) => id);
    const selectedTopicIds = isAndroidTopicDrill ? androidTopicDrillTopicIds : kotlinTopicDrillTopicIds;
    const setSelectedTopicIds = isAndroidTopicDrill ? setAndroidTopicDrillTopicIds : setKotlinTopicDrillTopicIds;
    const roundSize = isAndroidTopicDrill ? androidTopicDrillRoundSize : kotlinTopicDrillRoundSize;
    const setRoundSize = isAndroidTopicDrill ? setAndroidTopicDrillRoundSize : setKotlinTopicDrillRoundSize;
    const useAlgorithm = isAndroidTopicDrill ? androidTopicDrillUseAlgorithm : kotlinTopicDrillUseAlgorithm;
    const setUseAlgorithm = isAndroidTopicDrill ? setAndroidTopicDrillUseAlgorithm : setKotlinTopicDrillUseAlgorithm;
    const mistakesOnly = isAndroidTopicDrill ? androidTopicDrillMistakesOnly : kotlinTopicDrillMistakesOnly;
    const setMistakesOnly = isAndroidTopicDrill ? setAndroidTopicDrillMistakesOnly : setKotlinTopicDrillMistakesOnly;
    const timeLimitSeconds = isAndroidTopicDrill ? androidTopicDrillTimeLimitSeconds : kotlinTopicDrillTimeLimitSeconds;
    const setTimeLimitSeconds = isAndroidTopicDrill ? setAndroidTopicDrillTimeLimitSeconds : setKotlinTopicDrillTimeLimitSeconds;
    const timerEnabled = isAndroidTopicDrill ? androidTopicDrillTimerEnabled : kotlinTopicDrillTimerEnabled;
    const setTimerEnabled = isAndroidTopicDrill ? setAndroidTopicDrillTimerEnabled : setKotlinTopicDrillTimerEnabled;
    const availablePrompts = isAndroidTopicDrill ? availableAndroidTopicDrillPrompts : availableKotlinTopicDrillPrompts;
    const allTopicsSelected = allTopicIds.every((id) => selectedTopicIds.includes(id));
    const startSession = isAndroidTopicDrill ? beginAndroidTopicDrillSession : beginKotlinTopicDrillSession;
    const setMode = isAndroidTopicDrill ? updateAndroidTopicDrillMode : updateKotlinTopicDrillMode;
    const hasCurrentSession = isAndroidTopicDrill
      ? session?.mode === 'android-topic-drill'
      : session?.mode === 'topic-drill';
    return (
      <section className="mobile-interview mobile-interview-setup mobile-syntax-setup">
        <header className="mobile-interview-top mobile-interview-page-heading">
          <button className="mobile-interview-back" type="button" onClick={() => setMode(false)} aria-label="Return to Mobile Interview home">‹</button>
          <div><span className="mobile-interview-kicker">New {isAndroidTopicDrill ? 'Android multiple-choice' : 'Kotlin'} practice</span><h2>{drillTitle}</h2></div>
        </header>
        {hasCurrentSession && session && session.status !== 'finished' && (
          <section className="mobile-interview-resume-card">
            <div><span className="mobile-interview-kicker">{session.status === 'paused' ? `${drillTitle} paused` : `${drillTitle} in progress`}</span>
              <p>Question {session.activeIndex + 1} of {session.prompts.length}</p></div>
            <button type="button" className="primary-button" onClick={() => {
              if (session.status === 'paused') setSession(resumeMobileInterviewSession(session));
              enterSessionScreen();
            }}>Continue {drillTitle}</button>
          </section>
        )}
        <div className="mobile-interview-setup-card">
          <p>{isAndroidTopicDrill
            ? `Practice new MCQs across the Android source topics. Every question has one correct answer and an explanation for every option. All ${drillMappings.length} source questions are mapped.`
            : `Practice mapped questions across the Kotlin source topics. MCQs have one correct answer and an explanation for every option; rounds that include SOLID begin with interactive matching. All ${drillMappings.length} Kotlin Topic Drill questions are mapped.`}</p>
          <fieldset className="mobile-syntax-choice-group mobile-syntax-topic-group">
            <legend>{isAndroidTopicDrill ? 'Android' : 'Kotlin'} topics</legend>
            <div className="mobile-interview-topic-actions">
              <button type="button" className="mobile-interview-text-button" onClick={() => setSelectedTopicIds(allTopicIds)}>Select all</button>
              <button type="button" className="mobile-interview-text-button" onClick={() => setSelectedTopicIds([])}>Clear selection</button>
            </div>
            {drillTopics.map((topic) => {
              const count = drillMappings.filter((mapping) => mapping.topicId === topic.id).length;
              return (
                <label key={topic.id} className="mobile-syntax-topic-option">
                  <input
                    type="checkbox"
                    checked={selectedTopicIds.includes(topic.id)}
                    onChange={(event) => setSelectedTopicIds((current) => event.target.checked
                      ? [...new Set([...current, topic.id])]
                      : current.filter((id) => id !== topic.id))}
                  />
                  <span>{topic.title}</span><small>{count} {count === 1 ? 'question' : 'questions'}</small>
                </label>
              );
            })}
          </fieldset>
          <fieldset className="mobile-syntax-choice-group">
            <legend>Questions</legend>
            {([
              ['10', '10'],
              ['20', '20'],
              ['all', 'All'],
            ] as const).map(([count, label]) => (
              <LongPressDefaultOption
                key={count}
                className={roundSize === count ? 'selected' : ''}
                title={`Long-press to make this question count the ${drillTitle} default`}
                onMakeDefault={() => setDrillSetupDefault(drillMode, { questionCount: count })}
              >
                <input
                  type="radio"
                  name={`${isAndroidTopicDrill ? 'android' : 'kotlin'}-topic-drill-round-size`}
                  checked={roundSize === count}
                  onChange={() => setRoundSize(count)}
                />
                <span>{label}</span>
              </LongPressDefaultOption>
            ))}
          </fieldset>
          <p className="mobile-syntax-timer-note" role="status" aria-live="polite">
            {drillDefaultNotice || `Long-press a question count or timer choice to make it the default for ${drillTitle}.`}
          </p>
          <label className="mobile-interview-random-toggle">
            <input
              type="checkbox"
              checked={useAlgorithm}
              onChange={(event) => setUseAlgorithm(event.target.checked)}
            />
            <span><strong>Use selection algorithm (recommended)</strong><small>Prioritizes due, weak, unseen, and important questions while spacing out recent repeats. Turn it off to use topic order.</small></span>
          </label>
          <fieldset className="mobile-syntax-choice-group">
            <legend>Timer</legend>
            <LongPressDefaultOption
              className={!timerEnabled ? 'selected' : ''}
              title={`Long-press to make Untimed the ${drillTitle} default`}
              onMakeDefault={() => setDrillSetupDefault(drillMode, { timerEnabled: false })}
            >
              <input
                type="radio"
                name={`${isAndroidTopicDrill ? 'android' : 'kotlin'}-topic-drill-timer`}
                checked={!timerEnabled}
                onChange={() => setTimerEnabled(false)}
              />
              <span>Untimed</span>
            </LongPressDefaultOption>
            {([30, 60, 120] as const).map((seconds) => (
              <LongPressDefaultOption
                key={seconds}
                className={timerEnabled && timeLimitSeconds === seconds ? 'selected' : ''}
                title={`Long-press to make ${seconds} seconds the ${drillTitle} default`}
                onMakeDefault={() => setDrillSetupDefault(drillMode, { timerEnabled: true, timerSeconds: seconds })}
              >
                <input
                  type="radio"
                  name={`${isAndroidTopicDrill ? 'android' : 'kotlin'}-topic-drill-timer`}
                  checked={timerEnabled && timeLimitSeconds === seconds}
                  onChange={() => {
                    setTimeLimitSeconds(seconds);
                    setTimerEnabled(true);
                  }}
                />
                <span>{seconds} sec</span>
              </LongPressDefaultOption>
            ))}
          </fieldset>
          <p className="mobile-syntax-timer-note">Every {drillTitle} {isAndroidTopicDrill ? 'MCQ' : 'question'} uses the selected timer. All {drillMappings.length} questions remain mapped; topic and mistake filters only affect round eligibility.</p>
          <label className="mobile-interview-random-toggle">
            <input
              type="checkbox"
              checked={mistakesOnly}
              onChange={(event) => setMistakesOnly(event.target.checked)}
            />
            <span><strong>Mistakes only</strong><small>Practice {isAndroidTopicDrill ? 'Android' : 'Kotlin'} Topic Drill questions you have previously answered incorrectly or skipped.</small></span>
          </label>
          <div className="mobile-interview-available" aria-live="polite">
            <strong>{availablePrompts.length}</strong>
            <span>eligible {isAndroidTopicDrill ? 'MCQs' : 'questions'} · {allTopicsSelected ? `all ${isAndroidTopicDrill ? 'Android' : 'Kotlin'} topics` : 'selected topics'} · {roundSize === 'all' ? 'all eligible questions' : `up to ${roundSize}`}</span>
          </div>
          {storageError && <p className="mobile-interview-storage-error" role="alert">{storageError}</p>}
          <button
            className="primary-button mobile-interview-primary"
            type="button"
            onClick={startSession}
            disabled={availablePrompts.length === 0}
          >
            Start {drillTitle}
          </button>
          {availablePrompts.length === 0 && <p className="mobile-interview-empty">{mistakesOnly
            ? 'No questions match Mistakes only yet. Turn off the filter or answer questions in a regular drill first.'
            : 'Select at least one topic to start.'}</p>}
        </div>
      </section>
    );
  }

  if (screen === 'home') {
    return (
      <section className="mobile-interview mobile-interview-landing">
        {session && session.status !== 'finished' && (
          <section className="mobile-interview-resume-card">
            <div><span className="mobile-interview-kicker">{session.mode === 'learn'
              ? session.status === 'paused' ? 'Learn quiz paused' : 'Learn quiz in progress'
              : `${getMobileInterviewFlowName(session.mode)} ${session.status === 'paused' ? 'paused' : 'in progress'}`}</span><h3>{session.title ?? `${trackLabel(session.track)} interview`}</h3>
              <p>Section {getSessionSections(session).indexOf(session.prompts[session.activeIndex].sectionId) + 1} of {getSessionSections(session).length} · Question {session.activeIndex + 1} of {session.prompts.length}</p>
            </div>
            <div className="mobile-interview-resume-actions">
              <button type="button" className="primary-button" onClick={() => {
                const activePrompt = session.prompts[session.activeIndex];
                if (activePrompt.kind === 'coding' && activePrompt.timeExpired) {
                  advanceAfterFeedback(activePrompt.id);
                } else if (session.status === 'paused') {
                  setSession(resumeMobileInterviewSession(session));
                }
                enterSessionScreen();
              }}>{session.mode === 'learn' ? 'Continue Learn quiz' : session.mode === 'revision' ? 'Continue Smart Revision' : session.mode === 'interview' || !session.mode ? 'Continue last interview' : `Continue ${getMobileInterviewFlowName(session.mode)}`}</button>
              <button type="button" className="mobile-interview-abort" onClick={abortSession}>Abort {getMobileInterviewFlowName(session.mode)}</button>
            </div>
          </section>
        )}
        <div className="mobile-interview-home-actions">
          <button type="button" className="mobile-interview-home-action" onClick={() => {
            setLearnResumeTrackId('');
            setLearnResumeStageId('');
            updateLearnMode(true);
          }}>
            <span className="mobile-interview-home-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21z" /><path d="M4 5.5v13A2.5 2.5 0 0 1 6.5 16H20M8 7h8m-8 4h6" /></svg></span><strong>Learn &amp; Q&amp;A</strong>
          </button>
          <button type="button" className="mobile-interview-home-action" onClick={() => updateRevisionMode(true)}>
            <span className="mobile-interview-home-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M20 7v5h-5M4 17v-5h5" /><path d="M5.5 9A7 7 0 0 1 18 6l2 2M4 16l2 2a7 7 0 0 0 12.5-3" /></svg></span>
            <strong>Smart Revision{revisionSummary.dueNow > 0 && <small>{revisionSummary.dueNow}</small>}</strong>
          </button>
          <button type="button" className="mobile-interview-home-action" onClick={() => updateSyntaxMode(true)}>
            <span className="mobile-interview-home-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" /></svg></span>
            <strong>Syntax Drill</strong>
          </button>
          <button type="button" className="mobile-interview-home-action" onClick={() => updateKotlinTopicDrillMode(true)}>
            <span className="mobile-interview-home-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 4.5A2.5 2.5 0 0 1 7.5 2H20v17H7.5A2.5 2.5 0 0 0 5 21.5z" /><path d="M5 4.5v13A2.5 2.5 0 0 1 7.5 15H20M9 6h7M9 9h5" /></svg></span>
            <strong>Kotlin Topic Drill<small>{kotlinTopicDrillMappings.length}</small></strong>
          </button>
          <button type="button" className="mobile-interview-home-action" onClick={() => updateAndroidTopicDrillMode(true)}>
            <span className="mobile-interview-home-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 4.5A2.5 2.5 0 0 1 7.5 2H20v17H7.5A2.5 2.5 0 0 0 5 21.5z" /><path d="M5 4.5v13A2.5 2.5 0 0 1 7.5 15H20M9 6h7M9 9h5" /></svg></span>
            <strong>Android Topic Drill<small>{androidTopicDrillMappings.length}</small></strong>
          </button>
          <button type="button" className="mobile-interview-home-action" onClick={() => navigateToScreen('practice')}>
            <span className="mobile-interview-home-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" /></svg></span><strong>New interview</strong>
          </button>
          <button type="button" className="mobile-interview-home-action" onClick={() => navigateToScreen('sets')}>
            <span className="mobile-interview-home-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="4" y="4" width="6" height="6" rx="1" /><rect x="14" y="4" width="6" height="6" rx="1" /><rect x="4" y="14" width="6" height="6" rx="1" /><rect x="14" y="14" width="6" height="6" rx="1" /></svg></span><strong>Categories</strong>
          </button>
          <button type="button" className="mobile-interview-home-action" onClick={() => navigateToScreen('history')}>
            <span className="mobile-interview-home-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M3 12a9 9 0 1 0 2.64-6.36L3 8" /><path d="M3 3v5h5m4-1v5l3 2" /></svg></span><strong>History <small>{history.length}</small></strong>
          </button>
        </div>
        <section className="mobile-interview-home-calendar">
          <header><h2>Calendar</h2><span aria-live="polite">{formatScheduleDate(selectedDate)}</span></header>
          {renderCalendar()}
        </section>
        {storageError && <p className="mobile-interview-storage-error" role="alert">{storageError}</p>}
        {renderSessionActionDialog()}
      </section>
    );
  }

  if (screen === 'sets') {
    return (
      <section className="mobile-interview mobile-interview-library">
        <header className="mobile-interview-top mobile-interview-page-heading">
          <button className="mobile-interview-back" type="button" onClick={() => goBackToScreen('home', null)} aria-label="Back to interviews">‹</button>
          <div><h2>Categories</h2></div>
        </header>
        <div className="mobile-interview-library-list">{questionSets.map((set) => (
          <article key={set.id}>
            <header><div><h3>{set.title}</h3><span>{set.sections.reduce((total, section) => total + section.questionCount, 0)} questions</span></div>
              <button type="button" className="secondary-button" onClick={() => {
                setSelectedSetIds([set.id]);
                setSelectedSectionIds(set.sections.map((section) => section.id));
                navigateToScreen('practice');
              }}>Select</button></header>
            <ul>{set.sections.map((section) => <li key={section.id}><span>{section.title}</span><strong>{section.questionCount}</strong></li>)}</ul>
          </article>
        ))}</div>
      </section>
    );
  }

  if (screen === 'history') {
    return (
      <section className="mobile-interview mobile-interview-history-page">
        <header className="mobile-interview-top mobile-interview-page-heading">
          <button className="mobile-interview-back" type="button" onClick={() => goBackToScreen('home', null)} aria-label="Back to interviews">‹</button>
          <div><h2>History</h2></div>
        </header>
        <div className="mobile-interview-stats">
          <div><strong>{allHistory.length}</strong><span>attempts</span></div>
          <div><strong>{completedQuestionCount}</strong><span>answered questions</span></div>
          <div><strong>{revealedAnswerCount}</strong><span>references viewed</span></div>
          <div><strong>{skippedQuestionCount}</strong><span>questions skipped</span></div>
        </div>
        <HistoryModeFilter value={historyFilter} onChange={setHistoryFilter} />
        {visibleHistory.length === 0
          ? <p className="mobile-interview-empty">No attempts in this view yet.</p>
          : <ol className="mobile-interview-history-list">{visibleHistory.map((entry) => {
            const answered = entry.prompts.filter((prompt) => prompt.answered).length;
            const skipped = entry.prompts.filter((prompt) => prompt.skipped).length;
            return <li key={entry.id}><details>
              <summary><span><strong>{getMobileInterviewHistoryTitle(entry)}{entry.terminationReason === 'aborted' ? ' · Aborted' : ''}</strong><small>{formatAppDateTime(new Date(entry.finishedAt ?? entry.startedAt))} · {entry.prompts.length} questions</small></span><b>{answered} answered · {skipped} skipped</b></summary>
              <ol>{entry.prompts.map((prompt) => <li key={prompt.id}><strong>{prompt.text.split('\n')[0]}</strong>
                <span>{prompt.answerResult === 'correct' ? 'Correct' : prompt.answerResult === 'incorrect' ? 'Review' : prompt.timeExpired ? 'Timed out' : prompt.skipped ? 'Skipped' : prompt.answered ? 'Submitted' : 'Not answered'}</span>
                {getSubmittedPromptAnswer(prompt) && <p>Your answer: {getSubmittedPromptAnswer(prompt)}</p>}</li>)}</ol>
            </details></li>;
          })}</ol>}
        {storageError && <p className="mobile-interview-storage-error" role="alert">{storageError}</p>}
      </section>
    );
  }

  const renderHistoryDialog = () => showHistory ? (
    <div className="mobile-interview-history-overlay" onMouseDown={(event) => {
      if (event.target === event.currentTarget) setShowHistory(false);
    }}>
      <section className="mobile-interview-history-dialog" role="dialog" aria-modal="true" aria-labelledby="mobile-history-title">
        <header><div><h2 id="mobile-history-title">History</h2></div>
          <button type="button" className="mobile-interview-back" aria-label="Close history" onClick={() => setShowHistory(false)}>×</button>
        </header>
        <div className="mobile-interview-stats">
          <div><strong>{allHistory.length}</strong><span>attempts</span></div>
          <div><strong>{completedQuestionCount}</strong><span>answered</span></div>
          <div><strong>{revealedAnswerCount}</strong><span>references viewed</span></div>
          <div><strong>{skippedQuestionCount}</strong><span>questions skipped</span></div>
        </div>
        <HistoryModeFilter value={historyFilter} onChange={setHistoryFilter} />
        {visibleHistory.length === 0
          ? <p className="mobile-interview-empty">No attempts in this view yet.</p>
          : <ol className="mobile-interview-history-list">{visibleHistory.map((entry) => {
            const answered = entry.prompts.filter((prompt) => prompt.answered).length;
            const skipped = entry.prompts.filter((prompt) => prompt.skipped).length;
            return (
              <li key={entry.id}>
                <details>
                  <summary><span><strong>{getMobileInterviewHistoryTitle(entry)}{entry.terminationReason === 'aborted' ? ' · Aborted' : ''}</strong><small>{entry.terminationReason === 'aborted' ? 'Aborted · ' : entry.status !== 'finished' ? 'In progress · ' : ''}{formatAppDateTime(new Date(entry.finishedAt ?? entry.startedAt))} · {entry.prompts.length} questions</small></span><b>{answered} answered · {skipped} skipped</b></summary>
                  <ol>{entry.prompts.map((prompt) => (
                    <li key={prompt.id}>
                      <strong>{prompt.text.split('\n')[0]}</strong>
                      <span>{prompt.answerResult === 'correct' ? 'Correct' : prompt.answerResult === 'incorrect' ? 'Review' : prompt.timeExpired ? 'Timed out' : prompt.skipped ? 'Skipped' : prompt.answered ? 'Submitted' : 'Not answered'}</span>
                      {getSubmittedPromptAnswer(prompt) && <p>Your answer: {getSubmittedPromptAnswer(prompt)}</p>}
                    </li>
                  ))}</ol>
                </details>
              </li>
            );
          })}</ol>}
        <button type="button" className="primary-button mobile-interview-primary" onClick={() => setShowHistory(false)}>Close</button>
      </section>
    </div>
  ) : null;

  if (session?.status === 'finished' && screen === 'recap') {
    const prompts = importantOnly ? session.prompts.filter((prompt) => prompt.important) : session.prompts;
    const revisionChanges = session.mode === 'revision' ? session.prompts.map((prompt) => {
      const event = revisionData.assessmentEvents[JSON.stringify([session.id, prompt.id])];
      const current = revisionData.questions[prompt.id];
      return event && current ? { prompt, before: event.before, current } : undefined;
    }).filter((change): change is NonNullable<typeof change> => Boolean(change)) : [];
    const boxesMovedUp = revisionChanges.filter(({ before, current }) => current.box > before.box).length;
    const boxesMovedDown = revisionChanges.filter(({ before, current }) => current.box < before.box).length;
    const promotedToMustKnow = revisionChanges.filter(({ before, current }) => before.priority < 2 && current.priority === 2).length;
    const isBlankLearnAnswer = (prompt: MobileInterviewPrompt) => session.mode === 'learn'
      && prompt.kind !== 'mcq'
      && prompt.kind !== 'coding'
      && prompt.answered
      && !prompt.answerResult
      && !(prompt.answerText ?? prompt.note).trim();
    const learnAnsweredCount = session.mode === 'learn'
      ? session.prompts.filter((prompt) => prompt.answered && !prompt.skipped && !isBlankLearnAnswer(prompt)).length
      : answeredCount;
    const learnSkippedCount = session.mode === 'learn'
      ? session.prompts.filter((prompt) => prompt.skipped || isBlankLearnAnswer(prompt)).length
      : skippedCount;
    const learnTrack = session.mode === 'learn'
      ? learnProgress.tracks.find((track) => track.id === session.trackId)
      : undefined;
    const learnStages = learnTrack
      ? getLearnStages(learnTrack, questionBank.filter((question) => learnTrack.setIds.includes(question.setId)
        && learnTrack.sectionIds.includes(question.sectionId)).map((question) => question.id))
      : [];
    const currentLearnStageIndex = learnStages.findIndex((stage) => stage.id === session.stageId);
    const nextLearnStage = currentLearnStageIndex >= 0 ? learnStages[currentLearnStageIndex + 1] : undefined;
    const continueToNextLearnStage = () => {
      if (!session.trackId || !nextLearnStage) {
        returnToHome();
        return;
      }
      setLearnResumeTrackId(session.trackId);
      setLearnResumeStageId(nextLearnStage.id);
      setSession(null);
      setFeedback(null);
      setImportantOnly(false);
      navigateToScreen('home', 'learn', true);
    };
    return (
      <section className={`mobile-interview mobile-interview-recap${session.mode === 'learn' ? ' mobile-interview-learn-recap' : ''}`}>
        <header className="mobile-interview-top">
          <button className="mobile-interview-back mobile-interview-recap-back" type="button" onClick={returnToHome} aria-label={session.mode === 'learn' ? 'Back to Learn stages' : session.mode === 'revision' ? 'Back to Smart Revision' : isTopicDrillMode(session.mode) ? `Back to ${getTopicDrillTitle(session.mode)}` : 'Return to Mobile Interview home'}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5m7 7-7-7 7-7" /></svg>
          </button>
          <div><span className="mobile-interview-kicker">{session.mode === 'learn' ? 'Learn quiz complete' : session.mode === 'revision' ? 'Revision complete' : session.mode === 'syntax' ? 'Syntax Drill complete' : isTopicDrillMode(session.mode) ? `${getTopicDrillTitle(session.mode)} complete` : 'Interview complete'}</span><h2>{session.mode === 'learn' ? 'Quiz recap' : session.mode === 'revision' ? 'Revision recap' : session.mode === 'syntax' ? 'Syntax Drill recap' : isTopicDrillMode(session.mode) ? `${getTopicDrillTitle(session.mode)} recap` : session.title ?? `${trackLabel(session.track)} interview`}</h2></div>
          {session.mode !== 'learn' && <button className="mobile-interview-text-button" type="button" onClick={() => setShowHistory(true)}>History</button>}
        </header>
        <section className="mobile-interview-recap-card">
          <p className="mobile-interview-kicker">{session.finishedAt ? formatAppDateTime(new Date(session.finishedAt)) : 'Completed'}</p>
          <h3>{session.mode === 'learn' ? `${getLearnStageLabel(session.stageId)} recap` : session.mode === 'revision' ? 'Revision recap' : session.mode === 'syntax' ? 'Syntax Drill recap' : isTopicDrillMode(session.mode) ? `${getTopicDrillTitle(session.mode)} recap` : 'Interview recap'}</h3>
          <div className="mobile-interview-stats">
            <div><strong>{session.mode === 'learn' ? 1 : getSessionSections(session).length}</strong><span>{session.mode === 'learn' ? 'stage' : 'sections'}</span></div>
            <div><strong>{learnAnsweredCount}</strong><span>answered</span></div>
            <div><strong>{learnSkippedCount}</strong><span>skipped</span></div>
            <div><strong>{revealedCount}</strong><span>references</span></div>
          </div>
          <p>{session.prompts.length} questions · {importantCount} marked important</p>
          <div className="mobile-interview-qa-actions">
            <button type="button" className="secondary-button" onClick={() => void copyAllQa()}>Copy all Q&amp;A</button>
            <button type="button" className="secondary-button" onClick={downloadAllQa}>Download .txt</button>
          </div>
          <p className="mobile-interview-qa-notice" role="status" aria-live="polite">{copyNotice}</p>
        </section>
        {session.mode === 'revision' && <section className="mobile-revision-recap">
          <h3>Revision progress</h3>
          <p>{boxesMovedUp} memory level{boxesMovedUp === 1 ? '' : 's'} moved up · {boxesMovedDown} moved down · {promotedToMustKnow} promoted to must-know</p>
          {revisionChanges.filter(({ current }) => current.dueAt !== null).slice(0, 3).map(({ prompt, current }) => (
            <small key={prompt.id}>{prompt.sectionTitle}: next due {formatAppDate(new Date(current.dueAt!))}</small>
          ))}
        </section>}
        {session.mode === 'learn' && <button type="button" className="mobile-learn-next-stage" onClick={continueToNextLearnStage}>
          <span>{nextLearnStage ? `Continue to Stage ${nextLearnStage.ordinal}` : 'Back to stages'}</span><b aria-hidden="true">→</b>
        </button>}
        <div className="mobile-interview-recap-heading">
          <div><span className="mobile-interview-kicker">Review</span><h3>{importantOnly ? 'Important questions' : session.mode === 'learn' ? 'Quiz questions' : session.mode === 'revision' ? 'Revision questions' : isTopicDrillMode(session.mode) ? `${getTopicDrillTitle(session.mode)} questions` : 'Interview questions'}</h3></div>
          {importantCount > 0 && (
            <button type="button" className="mobile-interview-text-button" onClick={() => setImportantOnly((value) => !value)}>
              {importantOnly ? 'Show all' : 'Important only'}
            </button>
          )}
        </div>
        <ol className="mobile-interview-recap-list">
          {prompts.map((prompt) => (
            <li key={prompt.id} className="mobile-interview-recap-item">
              <div className="mobile-interview-recap-item-head">
                <span>{prompt.sectionTitle}</span>
                <strong className={prompt.answerResult === 'incorrect' ? 'is-wrong' : prompt.answerResult === 'correct' ? 'is-correct' : prompt.skipped || isBlankLearnAnswer(prompt) ? 'is-skipped' : ''}>{prompt.answerResult === 'incorrect'
                  ? 'Wrong'
                  : prompt.answerResult === 'correct'
                    ? 'Correct'
                    : prompt.skipped || isBlankLearnAnswer(prompt)
                      ? 'Skipped'
                      : prompt.answered ? 'Answered' : 'Unanswered'}</strong>
              </div>
              <p>{prompt.text}</p>
              {(prompt.answerText || prompt.note) ? <blockquote>{prompt.answerText || prompt.note}</blockquote>
                : session.mode === 'learn' && (prompt.skipped || isBlankLearnAnswer(prompt)) && <p className="mobile-interview-recap-empty-answer">No answer submitted.</p>}
              {prompt.selectedOptionId && prompt.options?.find((option) => option.id === prompt.selectedOptionId)
                && <blockquote>{prompt.options.find((option) => option.id === prompt.selectedOptionId)?.text}</blockquote>}
              {session.mode === 'learn' && (prompt.answerResult === 'incorrect' || prompt.skipped || isBlankLearnAnswer(prompt))
                && <div className="mobile-interview-recap-reference"><strong>Reference answer</strong><p>{getReferenceAnswer(prompt)}</p></div>}
              {session.mode === 'syntax' && <details className="mobile-syntax-recap-answer"><summary>Show reference answer</summary><pre>{getReferenceAnswer(prompt)}</pre></details>}
              {isTopicDrillMode(session.mode) && prompt.kind === 'matching' && (
                prompt.matchingSubmitted
                  ? <details className="mobile-syntax-recap-answer">
                      <summary>Show matching answers and score</summary>
                      <MobileInterviewMatchingAnswer prompt={prompt} />
                    </details>
                  : <p className="mobile-interview-recap-empty-answer">Matching was not submitted; the answer key is withheld.</p>
              )}
              {isTopicDrillMode(session.mode) && prompt.kind === 'mcq' && prompt.options && (
                <details className="mobile-syntax-recap-answer">
                  <summary>Show answer and option explanations</summary>
                  <ul className="mobile-syntax-option-review">
                    {prompt.options.map((option) => {
                      const isCorrect = option.id === prompt.correctOptionId;
                      const wasSelected = option.id === prompt.selectedOptionId;
                      return (
                        <li key={option.id} className={`${isCorrect ? 'is-correct' : 'is-incorrect'}${wasSelected ? ' was-selected' : ''}`}>
                          <span className="mobile-syntax-option-mark" aria-label={isCorrect ? 'Correct answer' : 'Incorrect option'}>
                            {isCorrect ? '✓' : '×'}
                          </span>
                          <div>
                            <span>{option.text}</span>
                            {option.explanation && <p>{option.explanation}</p>}
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </details>
              )}
              {prompt.referenceRevealed && <small>Reference answer viewed.</small>}
            </li>
          ))}
          {prompts.length === 0 && <li className="mobile-interview-empty">No questions were marked important.</li>}
        </ol>
        {session.mode !== 'learn' && <div className="mobile-interview-recap-actions">
          <button className="primary-button mobile-interview-primary" type="button" onClick={discardSession}>{session.mode === 'revision' ? 'Start another revision' : session.mode === 'syntax' ? 'Start another Syntax Drill' : isTopicDrillMode(session.mode) ? `Start another ${getTopicDrillTitle(session.mode)}` : 'Start another interview'}</button>
          <button className="secondary-button" type="button" onClick={returnToHome}>{session.mode === 'revision' ? 'Smart Revision' : session.mode === 'syntax' ? 'Syntax Drill' : isTopicDrillMode(session.mode) ? getTopicDrillTitle(session.mode) : 'Mobile Interview home'}</button>
        </div>}
        {session.mode !== 'learn' && renderHistoryDialog()}
      </section>
    );
  }

  if (session && currentPrompt && screen === 'session') {
    const flowName = getMobileInterviewFlowName(session.mode);
    const sectionIds = getSessionSections(session);
    const currentSectionIndex = sectionIds.indexOf(currentPrompt.sectionId);
    const bankQuestion = questionBank.find((question) => question.id === currentPrompt.id);
    const revisionRecord = getRevisionRecord(revisionData, currentPrompt.id);
    const toggleImportant = () => {
      const important = !currentPrompt.important;
      updatePrompt(currentPrompt.id, { important });
      if (important && revisionRecord.priority < 1) changeRevisionPriority(currentPrompt.id, 1);
    };
    const codingActive = currentPrompt.kind === 'coding'
      && (currentPrompt.codingProblemId !== undefined || bankQuestion?.codingQuestion !== undefined);
    const codingPrompt = codingActive && bankQuestion?.codingQuestion
      ? {
          ...currentPrompt,
          kind: 'coding' as const,
          codingLanguage: currentPrompt.codingLanguage ?? bankQuestion.codingQuestion.language,
          sectionTitle: `${bankQuestion.codingQuestion.language === 'kotlin' ? 'Kotlin' : 'Java'} Coding`,
        }
      : currentPrompt;
    const stickyDrillTimer = session.mode === 'syntax' || isTopicDrillMode(session.mode);
    const questionTimer = session.untimed ? null : (() => {
      const remainingSeconds = getMobileInterviewRemainingSeconds(session, clockNow);
      const timePercent = Math.max(0, Math.min(100, remainingSeconds / currentPrompt.timeLimitSeconds * 100));
      return (
        <div className={`mobile-interview-question-timer${stickyDrillTimer ? ' is-sticky' : ''}${remainingSeconds <= 10 ? ' is-low' : ''}`} aria-label="Time remaining">
          <div>
            {stickyDrillTimer && <span>Time remaining</span>}
            <strong>{formatTimer(remainingSeconds)}</strong>
          </div>
          <div className="mobile-interview-question-timer-track" role="progressbar" aria-label="Question time remaining" aria-valuenow={remainingSeconds} aria-valuemin={0} aria-valuemax={currentPrompt.timeLimitSeconds}>
            <span style={{ width: `${timePercent}%` }} />
          </div>
        </div>
      );
    })();
    return (
      <section className={`mobile-interview mobile-interview-active${session.mode === 'syntax' ? ' mobile-interview-syntax-active' : ''}${codingActive ? ' mobile-interview-coding-active' : ''}${codingActive && codingKeyboardOpen ? ' coding-keyboard-open' : ''}`}>
        <header className="mobile-interview-top">
          <button className="mobile-interview-back mobile-interview-recap-back" type="button" onClick={exitSession} aria-label={`Pause and return to ${session.mode === 'revision' ? 'Smart Revision' : isTopicDrillMode(session.mode) ? getTopicDrillTitle(session.mode) : session.mode === 'syntax' ? 'Syntax Drill' : 'Mobile Interview home'}`}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5m7 7-7-7 7-7" /></svg>
          </button>
          <div><span className="mobile-interview-kicker">{session.title ?? `${trackLabel(session.track)} interview`}</span><h2>{currentPrompt.sectionTitle}</h2></div>
          {session.mode !== 'syntax' && (
            <button className="mobile-interview-icon-button" type="button" onClick={toggleImportant} aria-pressed={currentPrompt.important} aria-label={currentPrompt.important ? 'Remove important mark' : 'Mark important'}>
              {currentPrompt.important ? '★' : '☆'}
            </button>
          )}
        </header>
        <div className="mobile-revision-question-control">
          {(session.mode === 'revision' || session.mode === 'syntax') && currentPrompt.pickReason && <span className={`mobile-revision-reason is-${currentPrompt.pickReason}`}>{revisionReasonLabel(currentPrompt.pickReason)}</span>}
          <button type="button" className="mobile-revision-priority-button" onClick={() => changeRevisionPriority(currentPrompt.id, ((revisionRecord.priority + 1) % 3) as RevisionPriority)}>
            Priority · {revisionPriorityLabel(revisionRecord.priority)}
          </button>
          {revisionRecord.autoPromoted && <small className="mobile-revision-auto-label">Auto-promoted after repeated mistakes</small>}
        </div>
        <div className="mobile-interview-section-progress">
          <strong>{session.mode === 'syntax'
            ? `Stage ${Math.floor(session.activeIndex / 5) + 1} · Question ${session.activeIndex % 5 + 1} of ${Math.min(5, session.prompts.length - Math.floor(session.activeIndex / 5) * 5)}`
            : `Section ${currentSectionIndex + 1} of ${sectionIds.length}`}</strong>
          <span>{currentPrompt.sectionTitle}</span>
          <small>Question {session.activeIndex + 1} of {session.prompts.length}</small>
        </div>
        <div
          className="mobile-interview-round-progress"
          role="progressbar"
          aria-label={session.mode === 'revision' ? 'Revision progress' : session.mode === 'syntax' ? 'Syntax Drill progress' : isTopicDrillMode(session.mode) ? `${getTopicDrillTitle(session.mode)} progress` : 'Interview round progress'}
          aria-valuenow={session.activeIndex + 1}
          aria-valuemin={0}
          aria-valuemax={session.prompts.length}
          aria-valuetext={`Question ${session.activeIndex + 1} of ${session.prompts.length}`}
        >
          {session.prompts.map((prompt, index) => (
            <span
              key={prompt.id}
              className={index < session.activeIndex ? 'is-complete' : index === session.activeIndex ? 'is-current' : ''}
            />
          ))}
        </div>
        <aside className="mobile-interview-question-stats" aria-label="Question statistics">
          <div>
            <span>Attended <strong>{questionStats[currentPrompt.id]?.attended ?? 0}</strong></span>
            <span>Correct <strong>{questionStats[currentPrompt.id]?.correct ?? 0}</strong></span>
            <span>Wrong <strong>{questionStats[currentPrompt.id]?.wrong ?? 0}</strong></span>
            <span>Skipped <strong>{questionStats[currentPrompt.id]?.skipped ?? 0}</strong></span>
            {(session.mode === 'syntax' || isTopicDrillMode(session.mode)) && (
              <span className="mobile-syntax-importance-rating">
                Importance
                <span role="group" aria-label="Rate question importance">
                  {[1, 2, 3, 4, 5].map((rating) => {
                    const currentRating = questionStats[currentPrompt.id]?.importanceRating ?? 0;
                    const clearsRating = currentRating === rating;
                    return (
                      <button
                        key={rating}
                        type="button"
                        aria-label={clearsRating ? 'Clear importance rating' : `Set importance to ${rating} star${rating === 1 ? '' : 's'}`}
                        aria-pressed={currentRating >= rating}
                        title={clearsRating ? 'Clear rating' : `${rating} out of 5 stars`}
                        onClick={() => rateQuestionImportance(currentPrompt.id, clearsRating ? 0 : rating)}
                      >
                        {currentRating >= rating ? '★' : '☆'}
                      </button>
                    );
                  })}
                </span>
              </span>
            )}
          </div>
          <button type="button" className="mobile-interview-text-button" onClick={clearQuestionStats}>Clear stats</button>
        </aside>
        {!stickyDrillTimer && questionTimer}
        {session.status === 'paused' && (
          <div className="mobile-interview-paused" role="status">
            {currentPrompt.timeExpired && stickyDrillTimer ? (
              <>
                <strong>Time is up</strong>
                {currentPromptIsMatching
                  ? <span>{areMobileInterviewMatchingPairsComplete(currentPrompt) ? 'Check your completed matches to see the score.' : 'Unmatched questions will be skipped when you continue.'}</span>
                  : <button className="primary-button" type="button" onClick={revealDrillAnswer}>View answer</button>}
              </>
            ) : currentPrompt.timeExpired && codingActive ? (
              <>
                <strong>
                  Time is up
                  {currentPrompt.answerResult ? ` · ${currentPrompt.answerResult === 'correct' ? 'Correct' : 'Incorrect'}` : ''}
                </strong>
                {currentPrompt.codingVerification?.status === 'unavailable' && (
                  <span>{currentPrompt.codingVerification.message || 'The answer could not be verified.'}</span>
                )}
                <button className="primary-button" type="button" onClick={() => advanceAfterFeedback(currentPrompt.id)}>
                  Continue {flowName}
                </button>
              </>
            ) : (
              <>
                <strong>{feedback ? 'Answer saved' : 'Paused'}</strong>
                <button className="primary-button" type="button" onClick={resumeSession}>Resume {flowName}</button>
              </>
            )}
          </div>
        )}
        {codingActive ? (
          <CodingInterviewErrorBoundary>
            <CodingInterviewExperience
              prompt={codingPrompt}
              codingQuestion={bankQuestion?.codingQuestion}
              paused={session.status === 'paused'}
              answerOpen={feedback?.promptId === currentPrompt.id}
              onPromptChange={(update) => updatePrompt(currentPrompt.id, update)}
              onSubmit={submitAnswer}
              onVerificationResult={onCodingVerificationResult}
              onRetryWithExtraTime={retryCodingPromptWithExtraTime}
              onViewAnswer={viewCodingAnswer}
              onHideAnswer={hideCodingAnswer}
              onNext={() => advanceAfterFeedback(currentPrompt.id)}
              onTrySolution={tryCodingSolution}
              onKeyboardVisibilityChange={onCodingKeyboardVisibilityChange}
            />
          </CodingInterviewErrorBoundary>
        ) : (
          <article className="mobile-interview-prompt">
            {(session.mode === 'syntax' || isTopicDrillMode(session.mode)) && (
              <p className="mobile-syntax-question-id">{isTopicDrillMode(session.mode)
                ? `Source ID · ${kotlinTopicDrillMappingsByDrillId.get(currentPrompt.id)?.sourceDisplayId ?? androidTopicDrillMappingsByDrillId.get(currentPrompt.id)?.sourceDisplayId ?? '—'} · Drill ID`
                : 'Question ID'} · <code>{currentPrompt.id}</code></p>
            )}
            {currentPrompt.priority === 'high' && <div className="mobile-interview-prompt-meta"><strong>High priority</strong></div>}
            <h3
              onPointerDown={(event) => startQuestionLongPress(event, currentPromptText)}
              onPointerUp={cancelQuestionLongPress}
              onPointerCancel={cancelQuestionLongPress}
              onPointerLeave={cancelQuestionLongPress}
              onPointerMove={moveQuestionLongPress}
              onContextMenu={(event) => handleQuestionContextMenu(event, currentPromptText)}
            >
              {currentPromptText.split('\n').map((line, index) => <span key={index}>{line}{index < currentPromptText.split('\n').length - 1 && <br />}</span>)}
            </h3>
            <span className="mobile-interview-sr-only" aria-live="polite">
              {copyNotice}
            </span>
            {currentPrompt.starterCode && <pre className="mobile-interview-code"><code>{currentPrompt.starterCode}</code></pre>}
            {currentPromptIsMcq && (
              <fieldset className="mobile-interview-options" disabled={session.status === 'paused'}>
                <legend>Choose one answer</legend>
                {currentPromptOptions?.map((option) => (
                  <label key={option.id} className={currentPrompt.selectedOptionId === option.id ? 'selected' : ''}>
                    <input type="radio" name={`answer-${currentPrompt.id}`} value={option.id} checked={currentPrompt.selectedOptionId === option.id} onChange={() => updatePrompt(currentPrompt.id, { selectedOptionId: option.id })} />
                    <span className={currentSyntaxQuestion?.options.find((authoredOption) => authoredOption.id === option.id)?.isCode
                      ? 'mobile-syntax-option-code'
                      : undefined}
                    >{option.text}</span>
                  </label>
                ))}
              </fieldset>
            )}
            {currentPromptIsMatching && (
              <MobileInterviewMatching
                prompt={currentPrompt}
                disabled={session.status === 'paused'}
                onUpdate={(update) => updatePrompt(currentPrompt.id, update)}
                onShuffleReset={() => updatePrompt(currentPrompt.id, {
                  matchingRightOrder: shuffleMobileInterviewMatchingRightOrder(currentPrompt),
                  matchingSelections: {},
                  matchingActiveLeftId: null,
                  matchingSubmitted: false,
                  matchingScore: undefined,
                  answerResult: undefined,
                })}
              />
            )}
            {!currentPromptIsMcq && !currentPromptIsMatching && (
              <>
                <label className="mobile-interview-note">
                  <span className="mobile-interview-sr-only">{currentPrompt.kind === 'coding' ? 'Your code answer' : 'Your answer'}</span>
                  <textarea
                    ref={currentPrompt.kind === 'syntax-code' ? androidCodeTextareaRef : undefined}
                    rows={currentPrompt.kind === 'syntax-code' ? 14 : 5}
                    value={currentPrompt.answerText ?? currentPrompt.note}
                    onChange={(event) => updatePrompt(currentPrompt.id, { answerText: event.target.value })}
                    placeholder={currentPrompt.kind === 'coding' ? 'Write your solution…' : currentPrompt.kind === 'syntax-code' ? 'Write the Android code sample…' : currentPrompt.syntaxPractice?.type === 'fill-blank' ? 'Type the missing syntax…' : 'Answer in your own words (or aloud)…'}
                    className={currentPrompt.kind === 'syntax-code' ? 'mobile-syntax-code-editor' : undefined}
                    disabled={session.status === 'paused'}
                  />
                </label>
                {currentPrompt.kind === 'syntax-code' && (
                  <div className="mobile-syntax-symbol-bar" role="group" aria-label="Code symbols">
                    {['{', '}', '(', ')', '[', ']', '.', ':', '->', '=>', ';'].map((symbol) => (
                      <button type="button" key={symbol} onClick={() => insertAndroidSymbol(symbol)} disabled={session.status === 'paused'}>{symbol}</button>
                    ))}
                  </div>
                )}
              </>
            )}
            <div className="mobile-interview-prompt-tools">
              <button
                className="primary-button mobile-interview-submit"
                type="button"
                disabled={(session.status === 'paused' && !currentPrompt.timeExpired)
                  || (currentPromptIsMcq && !currentPrompt.selectedOptionId)
                  || (currentPromptIsMatching && (
                    currentPrompt.matchingSubmitted === true || !areMobileInterviewMatchingPairsComplete(currentPrompt)
                  ))}
                onClick={submitAnswer}
              >
                {currentPromptIsMatching ? 'Check Answers' : 'Submit'}
              </button>
              {(session.mode === 'syntax' || isTopicDrillMode(session.mode)) && !currentPromptIsMatching && (
                <button className="secondary-button" type="button" onClick={revealDrillAnswer} disabled={session.status !== 'running' && !currentPrompt.timeExpired}>
                  Show answer
                </button>
              )}
            </div>
          </article>
        )}
        <footer className="mobile-interview-controls">
          {stickyDrillTimer && questionTimer}
          <div className={`mobile-interview-control-row${codingActive && session.status === 'paused' ? ' is-coding-paused' : ''}`} role="group" aria-label={session.mode === 'revision' ? 'Revision controls' : session.mode === 'syntax' ? 'Syntax Drill controls' : isTopicDrillMode(session.mode) ? `${getTopicDrillTitle(session.mode)} controls` : 'Interview controls'}>
            <button className="secondary-button" type="button" aria-label="Previous question" title="Previous question" disabled={session.activeIndex === 0 || session.status === 'paused'} onClick={() => moveTo(session.activeIndex - 1)}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14.5 5-7 7 7 7" /></svg>
            </button>
            {!(codingActive && session.status === 'paused') && (
              <button className="secondary-button" type="button" aria-label={`${session.status === 'running' ? 'Pause' : 'Resume'} ${flowName}`} title={`${session.status === 'running' ? 'Pause' : 'Resume'} ${flowName}`} onClick={session.status === 'running' ? pauseSession : resumeSession}>
                {session.status === 'running'
                  ? <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5v14M15 5v14" /></svg>
                  : <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m8 5 12 7-12 7z" /></svg>}
              </button>
            )}
            <button className="secondary-button" type="button" aria-label={session.activeIndex === session.prompts.length - 1 ? `Finish ${flowName}` : 'Next question'} title={session.activeIndex === session.prompts.length - 1 ? `Finish ${flowName}` : 'Next question'} onClick={() => moveTo(session.activeIndex + 1)}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9.5 5 7 7-7 7" /></svg>
            </button>
            <button className="mobile-interview-end-icon" type="button" aria-label={`End ${flowName} and view recap`} title={`End ${flowName} and view recap`} onClick={finishSessionEarly}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2" /></svg>
            </button>
          </div>
        </footer>
        {feedback && !codingActive && (
          <div className={`mobile-interview-feedback-overlay ${feedback.result}`} role="dialog" aria-modal="true" aria-labelledby="mobile-feedback-title">
            <section className="mobile-interview-feedback-card">
              <div className="mobile-interview-feedback-content">
              <span className="mobile-interview-feedback-icon" aria-hidden="true">{feedback.result === 'correct' ? '✓' : feedback.result === 'incorrect' ? '↻' : feedback.result === 'skipped' ? '↷' : '✓'}</span>
              <p className="mobile-interview-kicker">{feedback.result === 'skipped' ? 'Skipped · no answer entered' : feedback.result === 'submitted' && (session.mode === 'syntax' || isTopicDrillMode(session.mode)) && currentPrompt.skipped ? 'Answer revealed · marked for review' : feedback.result === 'submitted' ? 'Response saved' : 'Answer checked'}</p>
              <h2 id="mobile-feedback-title">{feedback.result === 'correct' ? 'Correct!' : feedback.result === 'incorrect' ? 'Keep practicing' : feedback.result === 'skipped' ? 'Question skipped' : (session.mode === 'syntax' || isTopicDrillMode(session.mode)) && currentPrompt.skipped ? 'Answer revealed' : 'Answer submitted'}</h2>
              {(currentBankQuestion?.explanation ?? currentPrompt.explanation) && <p>{currentBankQuestion?.explanation ?? currentPrompt.explanation}</p>}
              {feedback.reveal && (
                <div className="mobile-interview-feedback-source">
                  <section className="mobile-interview-feedback-question">
                    <h3>Question</h3>
                    <p>{currentPromptText}</p>
                    {currentPrompt.starterCode && (
                      <pre className="mobile-interview-code"><code>{currentPrompt.starterCode}</code></pre>
                    )}
                  </section>
                  <section className="mobile-interview-feedback-reference">
                    <h3>Answer</h3>
                    {currentPrompt.kind === 'matching' ? (
                      <MobileInterviewMatchingAnswer prompt={currentPrompt} />
                    ) : currentSyntaxQuestion && currentSyntaxAnswerCard ? (
                      <div className="mobile-syntax-answer-card">
                        <div className={`mobile-syntax-answer-status ${feedback.result === 'correct' ? 'is-correct' : feedback.result === 'incorrect' ? 'is-not-yet' : ''}`}>
                          {feedback.result === 'correct'
                            ? 'Correct'
                            : feedback.result === 'incorrect'
                              ? 'Not yet'
                              : feedback.result === 'skipped'
                                ? 'Answer revealed'
                                : 'Compare with reference'}
                        </div>
                        {currentPrompt.syntaxPractice?.conceptTitle && <strong>{currentPrompt.syntaxPractice.conceptTitle}</strong>}
                        <div>
                          <small>{currentSyntaxQuestion.type === 'predict' ? 'Correct outcome' : 'Correct syntax'}</small>
                          <pre className="mobile-syntax-correct-answer"><code>{currentSyntaxAnswerCard.correctAnswer.text}</code></pre>
                        </div>
                        <div>
                          <small>Choices and explanations</small>
                          <ul className="mobile-syntax-option-review">
                            {currentSyntaxQuestion.options.map((option) => {
                              const isCorrect = option.id === currentSyntaxQuestion.correctOptionId;
                              const wasSelected = option.id === currentPrompt.selectedOptionId;
                              return (
                                <li
                                  key={option.id}
                                  className={`${isCorrect ? 'is-correct' : 'is-incorrect'}${wasSelected ? ' was-selected' : ''}`}
                                >
                                  <span className="mobile-syntax-option-mark" aria-label={isCorrect ? 'Correct answer' : 'Incorrect option'}>
                                    {isCorrect ? '✓' : '×'}
                                  </span>
                                  <div>
                                    {option.isCode ? <code>{option.text}</code> : <span>{option.text}</span>}
                                    <p>{option.why}</p>
                                  </div>
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                        {currentSyntaxReferenceGroups.length > 0 && (
                          <div>
                            <small>Kotlin vs Java</small>
                            <div className="mobile-syntax-reference-groups">
                              {currentSyntaxReferenceGroups.map((group) => (
                                <div key={group.rowIndex} className="mobile-syntax-reference-pair">
                                  {group.rows.map((row) => (
                                    <article key={row.language}>
                                      <strong>{row.language === 'kotlin' ? 'Kotlin' : 'Java'} · {row.useCase}</strong>
                                      <pre><code>{row.syntax}</code></pre>
                                      <small>Example</small>
                                      <pre><code>{row.example}</code></pre>
                                      {row.returnType !== 'Not specified' && <p><small>Returns</small> {row.returnType}</p>}
                                      <a href={`?tab=syntax#syntax-row-${row.topicId}-${row.conceptId}-${row.language}-${row.rowIndex}`}>
                                        Open in Syntax tab
                                      </a>
                                    </article>
                                  ))}
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                        <p className="mobile-syntax-memory-tip"><strong>Remember:</strong> {currentSyntaxAnswerCard.remember}</p>
                      </div>
                    ) : currentPrompt.syntaxPractice ? (
                      <div className="mobile-syntax-answer-card">
                        {currentPrompt.syntaxPractice.conceptTitle && <strong>{currentPrompt.syntaxPractice.conceptTitle}</strong>}
                        {currentPrompt.syntaxPractice.useCase && <p>{currentPrompt.syntaxPractice.useCase}</p>}
                        {currentPrompt.syntaxPractice.syntax && <div><small>Syntax</small><pre><code>{currentPrompt.syntaxPractice.syntax}</code></pre></div>}
                        {currentPrompt.syntaxPractice.returnType && <p><small>Return type</small> <code>{currentPrompt.syntaxPractice.returnType}</code></p>}
                        {currentPrompt.syntaxPractice.pairedSyntax && <div className="mobile-syntax-answer-comparison">
                          <p><strong>Kotlin</strong><code>{currentPrompt.syntaxPractice.language === 'kotlin' || currentPrompt.syntaxPractice.language === 'both' && currentPrompt.syntaxPractice.pairedLanguage === 'java' ? currentPrompt.syntaxPractice.syntax : currentPrompt.syntaxPractice.pairedSyntax}</code></p>
                          <p><strong>Java</strong><code>{currentPrompt.syntaxPractice.language === 'java' || currentPrompt.syntaxPractice.language === 'both' && currentPrompt.syntaxPractice.pairedLanguage === 'kotlin' ? currentPrompt.syntaxPractice.syntax : currentPrompt.syntaxPractice.pairedSyntax}</code></p>
                        </div>}
                        {currentPrompt.syntaxPractice.example && (
                          <div><small>{currentPrompt.syntaxPractice.type === 'android-code' ? 'Reference sample' : 'Example'}</small>
                            <pre><code>{currentPrompt.syntaxPractice.example}</code></pre></div>
                        )}
                        {currentPrompt.syntaxPractice.type === 'android-code' && currentPrompt.syntaxPractice.keyParts?.length
                          && <p><small>Key parts to remember</small> {currentPrompt.syntaxPractice.keyParts.join(' · ')}</p>}
                        {currentPrompt.syntaxPractice.type === 'android-code' && (
                          <div>
                            <small>Choices</small>
                            <ul className="mobile-syntax-option-review">
                              {(currentPrompt.options ?? currentBankQuestion?.options ?? []).map((option) => {
                                const isCorrect = option.id === (currentPrompt.correctOptionId ?? currentBankQuestion?.correctOptionId);
                                const wasSelected = option.id === currentPrompt.selectedOptionId;
                                return (
                                  <li
                                    key={option.id}
                                    className={`${isCorrect ? 'is-correct' : 'is-incorrect'}${wasSelected ? ' was-selected' : ''}`}
                                  >
                                    <span className="mobile-syntax-option-mark" aria-label={isCorrect ? 'Correct answer' : 'Incorrect option'}>
                                      {isCorrect ? '✓' : '×'}
                                    </span>
                                    <div>{option.text}</div>
                                  </li>
                                );
                              })}
                            </ul>
                          </div>
                        )}
                        {currentPrompt.syntaxPractice.pairedExample && <div className="mobile-syntax-answer-comparison">
                          <p><strong>Kotlin example</strong><code>{currentPrompt.syntaxPractice.language === 'kotlin' || currentPrompt.syntaxPractice.language === 'both' && currentPrompt.syntaxPractice.pairedLanguage === 'java' ? currentPrompt.syntaxPractice.example : currentPrompt.syntaxPractice.pairedExample}</code></p>
                          <p><strong>Java example</strong><code>{currentPrompt.syntaxPractice.language === 'java' || currentPrompt.syntaxPractice.language === 'both' && currentPrompt.syntaxPractice.pairedLanguage === 'kotlin' ? currentPrompt.syntaxPractice.example : currentPrompt.syntaxPractice.pairedExample}</code></p>
                        </div>}
                        {currentPrompt.syntaxPractice.memoryTip && <p className="mobile-syntax-memory-tip"><strong>Remember:</strong> {currentPrompt.syntaxPractice.memoryTip}</p>}
                        {currentPrompt.syntaxPractice.sectionId && currentPrompt.syntaxPractice.conceptId
                          && currentPrompt.syntaxPractice.rowIndex !== undefined && (
                          currentPrompt.syntaxPractice.language === 'both'
                            ? <div className="mobile-syntax-answer-comparison">
                                {(['kotlin', 'java'] as const).map((language) => <a
                                  key={language}
                                  href={`?tab=syntax#syntax-row-${currentPrompt.syntaxPractice?.sectionId}-${currentPrompt.syntaxPractice?.conceptId}-${language}-${currentPrompt.syntaxPractice?.rowIndex}`}
                                >Open {language === 'kotlin' ? 'Kotlin' : 'Java'} row in the Syntax tab</a>)}
                              </div>
                            : <a href={`?tab=syntax#syntax-row-${currentPrompt.syntaxPractice.sectionId}-${currentPrompt.syntaxPractice.conceptId}-${currentPrompt.syntaxPractice.language}-${currentPrompt.syntaxPractice.rowIndex}`}>
                                Open this row in the Syntax tab
                              </a>
                        )}
                      </div>
                    ) : isTopicDrillMode(session.mode) && currentPrompt.kind === 'mcq' ? (
                      <div className="mobile-syntax-answer-card">
                        <div className={`mobile-syntax-answer-status ${feedback.result === 'correct' ? 'is-correct' : feedback.result === 'incorrect' ? 'is-not-yet' : ''}`}>
                          {feedback.result === 'correct' ? 'Correct answer' : feedback.result === 'incorrect' ? 'Review the correct choice' : 'Answer and explanations'}
                        </div>
                        <div>
                          <small>Choices and explanations</small>
                          <ul className="mobile-syntax-option-review">
                            {(currentPrompt.options ?? []).map((option) => {
                              const isCorrect = option.id === currentPrompt.correctOptionId;
                              const wasSelected = option.id === currentPrompt.selectedOptionId;
                              return (
                                <li
                                  key={option.id}
                                  className={`${isCorrect ? 'is-correct' : 'is-incorrect'}${wasSelected ? ' was-selected' : ''}`}
                                >
                                  <span className="mobile-syntax-option-mark" aria-label={isCorrect ? 'Correct answer' : 'Incorrect option'}>
                                    {isCorrect ? '✓' : '×'}
                                  </span>
                                  <div>
                                    <span>{option.text}</span>
                                    {option.explanation && <p>{option.explanation}</p>}
                                  </div>
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      </div>
                    ) : <pre className="mobile-interview-feedback-answer">{getReferenceAnswer(currentPrompt)}</pre>}
                  </section>
                </div>
              )}
              </div>
              <div className="mobile-interview-feedback-actions">
              <button className="secondary-button" type="button" onClick={toggleFeedbackAnswer}>
                {feedback.reveal ? 'Hide answer' : 'View answer'}
              </button>
              {(feedback.result !== 'skipped' && (
                feedback.reveal && session.mode !== 'syntax'
                || ((session.mode === 'learn' || session.mode === 'revision') && feedback.result === 'submitted')
                || (session.mode === 'syntax' && currentPrompt.syntaxPractice?.type === 'android-code' && feedback.result === 'submitted')
              ))
                && !currentPromptIsMcq && currentPrompt.kind !== 'coding' && currentPrompt.kind !== 'matching' && (
                <div className="mobile-interview-self-assessment" role="group" aria-label="Assess your answer">
                  <span>{feedback.result === 'submitted' ? 'How did you do?' : 'Your assessment'}</span>
                  <button type="button" className={feedback.result === 'correct' ? 'is-selected' : ''} aria-pressed={feedback.result === 'correct'} onClick={() => assessShortAnswer('correct')}>
                    Correct
                  </button>
                  <button type="button" className={feedback.result === 'incorrect' ? 'is-selected' : ''} aria-pressed={feedback.result === 'incorrect'} onClick={() => assessShortAnswer('incorrect')}>{session.mode === 'revision' ? 'Needs review' : 'Not yet'}</button>
                </div>
              )}
              <button className="primary-button mobile-interview-primary" type="button" onClick={continueAfterFeedback}>
                {session.mode === 'revision' && feedback.result === 'submitted'
                  ? session.activeIndex === session.prompts.length - 1 ? 'Skip rating & finish revision' : 'Skip rating & continue'
                  : session.mode === 'syntax' && feedback.result === 'submitted'
                    ? session.activeIndex === session.prompts.length - 1 ? 'Skip self-rating & finish' : 'Skip self-rating & continue'
                  : session.activeIndex === session.prompts.length - 1 ? `Finish ${flowName}` : 'Next question'}
              </button>
              </div>
            </section>
          </div>
        )}
        {storageError && <p className="mobile-interview-storage-error" role="alert">{storageError}</p>}
        {renderHistoryDialog()}
        {renderSessionActionDialog()}
      </section>
    );
  }

  return (
    <section className="mobile-interview mobile-interview-setup">
      <header className="mobile-interview-top mobile-interview-page-heading">
        <button className="mobile-interview-back" type="button" onClick={() => goBackToScreen('home', null)} aria-label="Return to Mobile Interview home">‹</button>
        <div><span className="mobile-interview-kicker">Interview</span><h2>New interview</h2></div>
      </header>
      <div className="mobile-interview-setup-card">
        {renderCategorySelectionToolbar()}
        {[...new Set(questionSets.map((set) => set.source))].map((source) => (
          <details className="mobile-interview-set-group" key={source} open>
            <summary>Question bank<span>{questionSets.filter((set) => set.source === source && selectedSetIds.includes(set.id)).length} selected</span></summary>
            <div>{questionSets.filter((set) => set.source === source).map((set) => (
              <label key={set.id} className="mobile-interview-set-option">
                <input type="checkbox" checked={selectedSetIds.includes(set.id)} onChange={(event) => toggleCategory(set.id, event.target.checked)} />
                <span>{set.title}</span><small>{set.sections.reduce((total, section) => total + section.questionCount, 0)}</small>
              </label>
            ))}</div>
          </details>
        ))}
        <details className="mobile-interview-set-group mobile-interview-section-selector">
          <summary>Sections <span>{selectedSectionIds.length} selected</span></summary>
          {renderSectionSelectionToolbar()}
          {availableSections.map((section) => (
            <label key={section.id} className="mobile-interview-set-option">
              <input type="checkbox" checked={selectedSectionIds.includes(section.id)} onChange={(event) => setSelectedSectionIds((current) => event.target.checked
                ? [...new Set([...current, section.id])]
                : current.filter((id) => id !== section.id))} />
              <span>{section.title}</span><small>{section.questionCount}</small>
            </label>
          ))}
        </details>
        <div className="mobile-interview-available"><strong>{availablePrompts.length}</strong><span>{availablePrompts.length === 1 ? 'question available' : 'questions available'}</span></div>
        <label className="mobile-interview-random-toggle">
          <input type="checkbox" checked={randomizeQuestionOrder} onChange={(event) => setRandomizeQuestionOrder(event.target.checked)} />
          <span><strong>Randomize questions</strong></span>
        </label>
        {renderQuestionTimeSelector()}
        <button className="primary-button mobile-interview-primary" type="button" onClick={() => beginSession()} disabled={availablePrompts.length === 0}>Start interview</button>
        {availablePrompts.length === 0 && <p className="mobile-interview-empty">Choose a category to start.</p>}
      </div>
      {storageError && <p className="mobile-interview-storage-error" role="alert">{storageError}</p>}
      {renderHistoryDialog()}
    </section>
  );
}

function LongPressDefaultOption({
  className,
  title,
  onMakeDefault,
  children,
}: {
  className: string;
  title: string;
  onMakeDefault: () => void;
  children: ReactNode;
}) {
  const timer = useRef<number | null>(null);
  const handled = useRef(false);
  const pointerType = useRef('');
  const cancel = () => {
    if (timer.current !== null) window.clearTimeout(timer.current);
    timer.current = null;
  };
  return <label
    className={className}
    title={title}
    onPointerDown={(event) => {
      if (event.button !== 0) return;
      cancel();
      handled.current = false;
      pointerType.current = event.pointerType;
      timer.current = window.setTimeout(() => {
        handled.current = true;
        timer.current = null;
        onMakeDefault();
      }, 650);
    }}
    onPointerUp={cancel}
    onPointerCancel={cancel}
    onPointerLeave={cancel}
    onContextMenu={(event) => {
      if (pointerType.current !== 'touch' && pointerType.current !== 'pen') return;
      event.preventDefault();
      if (!handled.current && timer.current !== null) {
        cancel();
        handled.current = true;
        onMakeDefault();
      }
    }}
  >
    {children}
  </label>;
}

function HistoryModeFilter({
  value,
  onChange,
}: {
  value: 'all' | 'interview' | 'learn' | 'revision' | 'syntax' | 'topic-drill' | 'android-topic-drill';
  onChange: (value: 'all' | 'interview' | 'learn' | 'revision' | 'syntax' | 'topic-drill' | 'android-topic-drill') => void;
}) {
  return <div className="mobile-interview-mode-filter" role="group" aria-label="Filter history">
    {(['all', 'interview', 'learn', 'revision', 'syntax', 'topic-drill', 'android-topic-drill'] as const).map((filter) => <button
      type="button"
      key={filter}
      className={value === filter ? 'active' : ''}
      aria-pressed={value === filter}
      onClick={() => onChange(filter)}
    >{filter === 'all' ? 'All' : filter === 'learn' ? 'Learn' : filter === 'revision' ? 'Revision' : filter === 'syntax' ? 'Syntax' : filter === 'topic-drill' ? 'Kotlin Topic' : filter === 'android-topic-drill' ? 'Android Topic' : 'Interview'}</button>)}
  </div>;
}

function getLearnStageLabel(stageId?: string): string {
  if (!stageId) return 'Quiz';
  if (stageId.includes(':mistakes:')) return 'Mistakes';
  return `Stage ${stageId.split(':stage-').pop() ?? ''}`;
}

function revisionPriorityLabel(priority: RevisionPriority): string {
  return priority === 2 ? 'Must-know' : priority === 1 ? 'Important' : 'Normal';
}

function revisionReasonLabel(reason: MobileInterviewPickReason): string {
  return reason === 'filler' || reason === 'rest' ? 'REST' : reason.toUpperCase();
}

function toLocalDateInput(timestamp: number): string {
  const date = new Date(timestamp);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

function TimeWheelPicker({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (seconds: number) => void;
}) {
  const titleId = useId();
  const wheelRef = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [draftSeconds, setDraftSeconds] = useState(value);
  const selectedIndex = getClosestTimeOptionIndex(draftSeconds);

  useEffect(() => {
    if (!isOpen) return undefined;
    setDraftSeconds(value);
    const frame = window.requestAnimationFrame(() => {
      if (!wheelRef.current) return;
      wheelRef.current.scrollTop = getClosestTimeOptionIndex(value) * QUESTION_TIME_OPTION_ROW_HEIGHT;
      wheelRef.current.focus();
    });
    return () => window.cancelAnimationFrame(frame);
  }, [isOpen, value]);

  const moveWheel = (index: number) => {
    const nextIndex = Math.max(0, Math.min(QUESTION_TIME_OPTIONS.length - 1, index));
    setDraftSeconds(QUESTION_TIME_OPTIONS[nextIndex]);
    wheelRef.current?.scrollTo({ top: nextIndex * QUESTION_TIME_OPTION_ROW_HEIGHT, behavior: 'smooth' });
  };

  const handleWheelKeyDown = (event: ReactKeyboardEvent<HTMLElement>) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      moveWheel(selectedIndex + (event.key === 'ArrowDown' ? 1 : -1));
    } else if (event.key === 'Home' || event.key === 'End') {
      event.preventDefault();
      moveWheel(event.key === 'Home' ? 0 : QUESTION_TIME_OPTIONS.length - 1);
    } else if (event.key === 'Enter') {
      event.preventDefault();
      onChange(draftSeconds);
      setIsOpen(false);
    }
  };

  return (
    <div className="mobile-interview-schedule-field">
      <span>{label}</span>
      <button
        type="button"
        className="mobile-interview-time-picker-trigger"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(true)}
      >
        <strong>{formatQuestionTime(value)}</strong>
        <span aria-hidden="true">⌄</span>
      </button>
      {isOpen && (
        <div className="mobile-interview-time-picker-backdrop" onClick={(event) => {
          if (event.target === event.currentTarget) setIsOpen(false);
        }}>
          <section
            className="mobile-interview-time-picker-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            onKeyDown={(event) => {
              if (event.key === 'Escape') setIsOpen(false);
              else if (event.target === wheelRef.current) handleWheelKeyDown(event);
            }}
          >
            <header><strong id={titleId}>{label}</strong></header>
            <div className="mobile-interview-time-picker-wheel-wrap">
              <div className="mobile-interview-time-picker-selection" aria-hidden="true" />
              <div
                ref={wheelRef}
                className="mobile-interview-time-picker-wheel"
                role="listbox"
                aria-label={label}
                aria-activedescendant={`${titleId}-option-${selectedIndex}`}
                tabIndex={0}
                onScroll={(event) => {
                  const index = Math.max(0, Math.min(
                    QUESTION_TIME_OPTIONS.length - 1,
                    Math.round(event.currentTarget.scrollTop / QUESTION_TIME_OPTION_ROW_HEIGHT),
                  ));
                  setDraftSeconds(QUESTION_TIME_OPTIONS[index]);
                }}
              >
                <div className="mobile-interview-time-picker-spacer" aria-hidden="true" />
                {QUESTION_TIME_OPTIONS.map((seconds, index) => (
                  <div
                    key={seconds}
                    id={`${titleId}-option-${index}`}
                    className={`mobile-interview-time-picker-option${selectedIndex === index ? ' selected' : ''}`}
                    role="option"
                    aria-selected={selectedIndex === index}
                    onClick={() => moveWheel(index)}
                  >
                    {formatQuestionTime(seconds)}
                  </div>
                ))}
                <div className="mobile-interview-time-picker-spacer" aria-hidden="true" />
              </div>
            </div>
            <footer>
              <button type="button" className="secondary-button" onClick={() => setIsOpen(false)}>Cancel</button>
              <button type="button" className="primary-button" onClick={() => {
                onChange(draftSeconds);
                setIsOpen(false);
              }}>Done</button>
            </footer>
          </section>
        </div>
      )}
    </div>
  );
}

function getClosestTimeOptionIndex(seconds: number): number {
  return QUESTION_TIME_OPTIONS.reduce((closestIndex, option, index) => (
    Math.abs(option - seconds) < Math.abs(QUESTION_TIME_OPTIONS[closestIndex] - seconds) ? index : closestIndex
  ), 0);
}

function trackLabel(track: MobileInterviewTrack): string {
  return track === 'kotlin' ? 'Kotlin' : track === 'spring-boot' ? 'Spring Boot' : 'Mixed';
}

function formatTimer(seconds: number): string {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(remainingSeconds).padStart(2, '0')}`;
}

function formatQuestionTime(seconds: number): string {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  if (minutes === 0) return `${remainingSeconds} sec`;
  if (remainingSeconds === 0) return `${minutes} min`;
  return `${minutes} min ${remainingSeconds} sec`;
}

function getSectionOrientedPrompts(
  questions: MobileBankQuestion[],
  sets: ReturnType<typeof getMobileQuestionSets>,
  selectedSetIds: string[],
  selectedSectionIds: string[],
): MobileInterviewPrompt[] {
  const selectedSections = new Set(selectedSectionIds);
  return sets
    .filter((set) => selectedSetIds.includes(set.id))
    .flatMap((set) => set.sections
      .filter((section) => selectedSections.has(section.id))
      .flatMap((section) => questions
        .filter((question) => question.setId === set.id && question.sectionId === section.id)
        .map(toMobilePrompt)));
}

function getSessionSections(session: MobileInterviewSession): string[] {
  return [...new Set(session.prompts.map((prompt) => prompt.sectionId))];
}

function shufflePrompts(prompts: MobileInterviewPrompt[]): MobileInterviewPrompt[] {
  const shuffled = [...prompts];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }
  return shuffled;
}

function toMobilePrompt(question: MobileBankQuestion): MobileInterviewPrompt {
  const isCoding = question.codingProblemId !== undefined || question.codingQuestion !== undefined;
  const options = question.options?.map((option) => ({ ...option }));
  if ((question.syntaxPractice?.type === 'mcq' || question.syntaxPractice?.type === 'android-code') && options) {
    for (let index = options.length - 1; index > 0; index -= 1) {
      const swapIndex = Math.floor(Math.random() * (index + 1));
      [options[index], options[swapIndex]] = [options[swapIndex], options[index]];
    }
  }
  return {
    id: question.id,
    checklistId: question.setId,
    checklistTitle: question.setTitle,
    sectionId: question.sectionId,
    sectionTitle: question.codingQuestion
      ? `${question.codingQuestion.language === 'kotlin' ? 'Kotlin' : 'Java'} Coding`
      : question.sectionTitle,
    text: question.text,
    referenceItems: [],
    answered: false,
    skipped: false,
    important: false,
    referenceRevealed: false,
    note: '',
    referenceAnswer: question.answer,
    ...(question.kind ? { kind: question.kind } : {}),
    ...(question.starterCode ? { starterCode: question.starterCode } : {}),
    ...(options ? { options } : {}),
    ...(question.correctOptionId ? { correctOptionId: question.correctOptionId } : {}),
    ...(question.explanation ? { explanation: question.explanation } : {}),
    ...(question.syntaxPractice ? { syntaxPractice: question.syntaxPractice } : {}),
    ...(isCoding ? {
      kind: 'coding' as const,
      codingProblemId: question.codingProblemId,
      codingLanguage: question.codingLanguage,
    } : {}),
  };
}

function inferTrack(title = ''): MobileInterviewTrack {
  if (/kotlin|android/i.test(title)) return 'kotlin';
  return 'mixed';
}

function getLocalDateString(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function getCalendarDays(month: Date): Date[] {
  const firstDay = new Date(month.getFullYear(), month.getMonth(), 1);
  const mondayOffset = (firstDay.getDay() + 6) % 7;
  const start = new Date(month.getFullYear(), month.getMonth(), 1 - mondayOffset);
  return Array.from({ length: 42 }, (_, index) => new Date(start.getFullYear(), start.getMonth(), start.getDate() + index));
}

function formatScheduleDate(date: string): string {
  return formatAppDateKey(date);
}

function renderPrompt(item: Pick<MobileInterviewPrompt, 'text' | 'codeTerms'>) {
  if (!item.codeTerms?.length) return item.text;
  const escapedTerms = [...item.codeTerms].sort((first, second) => second.length - first.length).map((term) => term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const parts = item.text.split(new RegExp(`(${escapedTerms.join('|')})`, 'g'));
  return parts.map((part, index) => item.codeTerms?.includes(part) ? <code key={`${part}-${index}`}>{part}</code> : part);
}

function getReferenceAnswer(prompt: MobileInterviewPrompt): string {
  if (prompt.referenceAnswer) return prompt.referenceAnswer;
  if (prompt.kind === 'matching' && prompt.matchingQuestion) {
    return prompt.matchingQuestion.leftItems.map((item) => {
      const match = prompt.matchingQuestion?.rightItems.find(
        ({ id }) => id === prompt.matchingQuestion?.correctMatches[item.id],
      );
      return `${item.label}: ${match?.label ?? 'No correct match is available.'}`;
    }).join('\n');
  }
  if (prompt.referenceItems.length > 0) return prompt.referenceItems.map((item) => `• ${item.text}`).join('\n');
  return 'No reference answer is available for this question.';
}

function groupSyntaxReferenceRows(
  rows: ReturnType<typeof buildSyntaxAnswerCard>['referenceRows'],
): Array<{ rowIndex: number; rows: typeof rows }> {
  return [...new Set(rows.map((row) => row.rowIndex))].map((rowIndex) => ({
    rowIndex,
    rows: (['kotlin', 'java'] as const).flatMap((language) => {
      const row = rows.find((candidate) => candidate.rowIndex === rowIndex && candidate.language === language);
      return row ? [row] : [];
    }),
  }));
}

function getSubmittedPromptAnswer(prompt: MobileInterviewPrompt): string {
  if (prompt.kind === 'matching' && prompt.matchingQuestion) {
    const selections = prompt.matchingSelections ?? {};
    const matches = prompt.matchingQuestion.leftItems.map((item) => {
      const selectedMatch = prompt.matchingQuestion?.rightItems.find(({ id }) => id === selections[item.id]);
      return `${item.label}: ${selectedMatch?.label ?? 'No match'}`;
    });
    return `${matches.join('; ')} (${prompt.matchingScore ?? getMobileInterviewMatchingScore(prompt)}/${prompt.matchingQuestion.leftItems.length})`;
  }
  return prompt.answerText?.trim()
    || prompt.note.trim()
    || prompt.options?.find((option) => option.id === prompt.selectedOptionId)?.text
    || '';
}
