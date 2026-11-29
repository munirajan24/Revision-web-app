import type { Lang, SyntaxImportance, SyntaxQuestion } from '../data/syntax-quiz-types';
import {
  calculateCoverage,
  calculateSlotCounts,
  classifyRevisionPool,
  defaultRevisionQuestion,
  emptySmartRevisionData,
  getRevisionScore,
  weightedSample,
  type RevisionPickReason,
  type RevisionPool,
  type RevisionPriority,
  type RevisionQuestionRecord,
  type SmartRevisionData,
  SMART_REVISION_CONFIG,
} from './smart-revision';

export const SYNTAX_DRILL_CONFIG = {
  ...SMART_REVISION_CONFIG,
  wImportance: 1.5,
  importanceGuarantee: 0.2,
  cooldownSessions: 2,
  weakWindowMs: 14 * 24 * 60 * 60 * 1000,
} as const;

export type SyntaxDrillBucket = RevisionPool;
export type SyntaxDrillPickReason = RevisionPickReason | 'important' | 'refresh';
export type SyntaxSelectorQuestionType = SyntaxQuestion['type'] | 'android-code';

/** The normalized metadata required to select either Syntax or Android prompts. */
export interface SyntaxSelectorQuestion {
  id: string;
  conceptId: string;
  topicId: string;
  type: SyntaxSelectorQuestionType;
  asked: Lang | 'both';
  difficulty: 'easy' | 'medium' | 'tricky';
  importance: SyntaxImportance;
  trap?: boolean;
}

export interface SyntaxQuestionStats {
  attended: number;
  correct: number;
  wrong: number;
  skipped: number;
}

export interface SyntaxSelectorFilters {
  topicIds: string[];
  languages: Lang[];
  trapOnly: boolean;
  mistakesOnly: boolean;
  includeAndroid: boolean;
}

export interface SyntaxSelectorOptions extends SyntaxSelectorFilters {
  size: number;
  isAll: boolean;
  fixedOrder: boolean;
  mix: { due: number; weak: number; new: number };
  importanceGuarantee: number;
  cooldownSessions: number;
}

export interface SyntaxSelectorInput<TQuestion extends SyntaxSelectorQuestion = SyntaxSelectorQuestion> {
  pool: readonly TQuestion[];
  memory: Record<string, RevisionQuestionRecord>;
  cycle: Pick<SmartRevisionData, 'currentCycle'>;
  questionStats?: Record<string, SyntaxQuestionStats>;
  recentSessions: { questionIds: string[] }[];
  cycleAppearanceCounts: Record<string, number>;
  userPriority: Record<string, number>;
  options: SyntaxSelectorOptions;
  now: number;
  random: () => number;
}

export interface SyntaxCoverageInput {
  pool: readonly SyntaxSelectorQuestion[];
  memory: Record<string, RevisionQuestionRecord>;
  cycle: Pick<SmartRevisionData, 'currentCycle'>;
  questionStats?: Record<string, SyntaxQuestionStats>;
  filters: SyntaxSelectorFilters;
  now: number;
}

export interface SyntaxHistorySession {
  questionIds: string[];
}

export interface SyntaxCoverage {
  poolSize: number;
  eligibleSize: number;
  counts: Record<SyntaxDrillBucket, number>;
  seen: number;
  total: number;
  conceptsSeen: number;
  conceptsTotal: number;
  cycleNumber: number;
  percentage: number;
}

export interface SelectedSyntaxQuestion<TQuestion extends SyntaxSelectorQuestion = SyntaxSelectorQuestion> {
  question: TQuestion;
  reason: SyntaxDrillPickReason;
  weight: number;
  bucket: SyntaxDrillBucket;
}

export interface SyntaxSelectorResult<TQuestion extends SyntaxSelectorQuestion = SyntaxSelectorQuestion> {
  picks: SelectedSyntaxQuestion<TQuestion>[];
  diagnostics: {
    poolSize: number;
    eligibleSize: number;
    counts: Record<SyntaxDrillBucket, number>;
    coverage: Pick<SyntaxCoverage, 'seen' | 'total' | 'conceptsSeen' | 'conceptsTotal' | 'cycleNumber'>;
    relaxations: string[];
    underfilled: boolean;
  };
}

export function getSyntaxPriorityFromStars(rating: number | undefined): RevisionPriority {
  return rating !== undefined && Number.isInteger(rating) && rating >= 1 && rating <= 5 ? 2 : 0;
}

/** Counts appearances in the unfinished scope cycle from oldest-to-newest history. */
export function getSyntaxCycleAppearanceCounts(
  sessions: readonly SyntaxHistorySession[],
  eligibleQuestionIds: readonly string[],
): Record<string, number> {
  if (eligibleQuestionIds.length === 0) return {};
  const eligible = new Set(eligibleQuestionIds);
  const seen = new Set<string>();
  let counts: Record<string, number> = {};
  for (const session of sessions) {
    for (const questionId of session.questionIds) {
      if (!eligible.has(questionId)) continue;
      counts[questionId] = (counts[questionId] ?? 0) + 1;
      seen.add(questionId);
    }
    if (seen.size === eligible.size) {
      seen.clear();
      counts = {};
    }
  }
  return counts;
}

interface ClassifiedQuestion {
  question: SyntaxSelectorQuestion;
  record: RevisionQuestionRecord;
  stats: SyntaxQuestionStats | undefined;
  bucket: SyntaxDrillBucket;
  unseenInCycle: boolean;
  conceptSeenCount: number;
  weight: number;
  cooldownRelaxed: boolean;
}

const bucketOrder: SyntaxDrillBucket[] = ['due', 'weak', 'new', 'rest'];
const relaxationOrder = ['difficulty cap', 'type spread', 'topic maximum', 'topic minimum', 'cooldown'];

function isAndroidQuestion(question: SyntaxSelectorQuestion): boolean {
  return question.topicId === 'android' || question.type === 'android-code';
}

function filterEligible(
  pool: readonly SyntaxSelectorQuestion[],
  filters: SyntaxSelectorFilters,
): SyntaxSelectorQuestion[] {
  return pool.filter((question) => {
    if (!filters.topicIds.includes(question.topicId)) return false;
    if (isAndroidQuestion(question)) {
      if (!filters.includeAndroid || !filters.languages.includes('kotlin') || filters.trapOnly) return false;
    } else {
      if (question.asked === 'both') {
        if (!filters.languages.includes('kotlin') || !filters.languages.includes('java')) return false;
      } else if (!filters.languages.includes(question.asked)) {
        return false;
      }
    }
    if (filters.trapOnly && question.trap !== true) return false;
    return true;
  });
}

function getRevisionData(
  memory: Record<string, RevisionQuestionRecord>,
  cycle: Pick<SmartRevisionData, 'currentCycle'>,
): SmartRevisionData {
  return {
    ...emptySmartRevisionData(),
    currentCycle: cycle.currentCycle,
    questions: memory,
  };
}

function getStats(
  question: SyntaxSelectorQuestion,
  questionStats: Record<string, SyntaxQuestionStats> | undefined,
): SyntaxQuestionStats | undefined {
  return questionStats?.[question.id];
}

function isMistake(
  question: SyntaxSelectorQuestion,
  memory: Record<string, RevisionQuestionRecord>,
  stats: SyntaxQuestionStats | undefined,
): boolean {
  const latestResult = memory[question.id]?.lastResult;
  if (latestResult !== undefined) return latestResult === 'incorrect' || latestResult === 'skipped';
  return (stats?.wrong ?? 0) > 0 || (stats?.skipped ?? 0) > 0;
}

function filterMistakes(
  questions: readonly SyntaxSelectorQuestion[],
  memory: Record<string, RevisionQuestionRecord>,
  questionStats: Record<string, SyntaxQuestionStats> | undefined,
): SyntaxSelectorQuestion[] {
  return questions.filter((question) => isMistake(question, memory, getStats(question, questionStats)));
}

function getLastSeenAt(record: RevisionQuestionRecord): number | null {
  return record.lastSeenAt;
}

function getBucket(
  record: RevisionQuestionRecord,
  stats: SyntaxQuestionStats | undefined,
  now: number,
  currentCycle: number,
  hasMemory: boolean,
): SyntaxDrillBucket {
  const schedulerBucket = classifyRevisionPool(record, stats, now, currentCycle);
  if (schedulerBucket === 'due') return 'due';

  const recentWrongOrSkip = (record.lastResult === 'incorrect' || record.lastResult === 'skipped')
    && (record.lastSeenAt === null || now - record.lastSeenAt <= SYNTAX_DRILL_CONFIG.weakWindowMs);
  if (recentWrongOrSkip || ((stats?.wrong ?? 0) >= 2 && record.box <= 2)) return 'weak';

  if (!hasMemory || stats?.attended === 0 || record.lastSeenAt === null || record.cycle < currentCycle) return 'new';
  return 'rest';
}

function normalizedPriority(value: number | undefined): RevisionPriority {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(2, Math.round(value ?? 0))) as RevisionPriority;
}

function getWeight(
  question: SyntaxSelectorQuestion,
  record: RevisionQuestionRecord,
  stats: SyntaxQuestionStats | undefined,
  userPriority: number | undefined,
  now: number,
): number {
  const priority = Math.max(record.priority, normalizedPriority(userPriority)) as RevisionPriority;
  const score = getRevisionScore({
    id: question.id,
    sectionId: question.topicId,
    stats,
    record: { ...record, priority },
  }, now);
  const importanceScore = (question.importance - 1) / 2;
  return Math.max(0.05, score + SYNTAX_DRILL_CONFIG.wImportance * importanceScore);
}

function buildCoverage(
  input: SyntaxCoverageInput,
): { coverage: SyntaxCoverage; eligible: SyntaxSelectorQuestion[]; activeCycle: number } {
  const filtered = filterEligible(input.pool, input.filters);
  const eligible = input.filters.mistakesOnly
    ? filterMistakes(filtered, input.memory, input.questionStats)
    : filtered;
  const revisionData = getRevisionData(input.memory, input.cycle);
  const revisionInputs = eligible.map((question) => ({
    id: question.id,
    sectionId: question.topicId,
    stats: getStats(question, input.questionStats),
  }));
  const percentage = calculateCoverage(revisionInputs, revisionData);
  const seen = eligible.filter((question) => (
    (input.memory[question.id]?.cycle ?? 0) >= input.cycle.currentCycle
  )).length;
  const conceptsSeen = new Set(eligible
    .filter((question) => (input.memory[question.id]?.cycle ?? 0) >= input.cycle.currentCycle)
    .map((question) => question.conceptId)).size;
  const conceptsTotal = new Set(eligible.map((question) => question.conceptId)).size;
  const complete = eligible.length > 0 && seen === eligible.length;
  const activeCycle = input.cycle.currentCycle + (complete ? 1 : 0);
  const counts: Record<SyntaxDrillBucket, number> = { due: 0, weak: 0, new: 0, rest: 0 };
  eligible.forEach((question) => {
    const record = input.memory[question.id] ?? defaultRevisionQuestion();
    const bucket = getBucket(
      record,
      getStats(question, input.questionStats),
      input.now,
      activeCycle,
      input.memory[question.id] !== undefined,
    );
    counts[bucket] += 1;
  });
  return {
    coverage: {
      poolSize: input.pool.length,
      eligibleSize: eligible.length,
      counts,
      seen,
      total: eligible.length,
      conceptsSeen,
      conceptsTotal,
      cycleNumber: activeCycle,
      percentage,
    },
    eligible,
    activeCycle,
  };
}

export function getSyntaxCoverage(input: SyntaxCoverageInput): SyntaxCoverage {
  return buildCoverage(input).coverage;
}

export function getSyntaxEligibleQuestions<TQuestion extends SyntaxSelectorQuestion>(
  input: Omit<SyntaxCoverageInput, 'pool'> & { pool: readonly TQuestion[] },
): TQuestion[] {
  const eligibleIds = new Set(buildCoverage(input).eligible.map((question) => question.id));
  return input.pool.filter((question) => eligibleIds.has(question.id));
}

function getLastAskedTypeByConcept(
  questions: readonly SyntaxSelectorQuestion[],
  recentSessions: SyntaxSelectorInput['recentSessions'],
): Map<string, SyntaxSelectorQuestionType> {
  const questionById = new Map(questions.map((question) => [question.id, question]));
  const lastType = new Map<string, SyntaxSelectorQuestionType>();
  for (const session of recentSessions) {
    for (let index = session.questionIds.length - 1; index >= 0; index -= 1) {
      const question = questionById.get(session.questionIds[index]);
      if (question && !lastType.has(question.conceptId)) lastType.set(question.conceptId, question.type);
    }
  }
  return lastType;
}

function randomTie<T>(items: readonly T[], random: () => number): T {
  if (items.length <= 1) return items[0];
  return items
    .map((item) => ({ item, key: random() }))
    .sort((first, second) => second.key - first.key)[0].item;
}

function chooseConceptRepresentative(
  questions: readonly ClassifiedQuestion[],
  lastType: SyntaxSelectorQuestionType | undefined,
  cooldownRelaxed: boolean,
  random: () => number,
): ClassifiedQuestion {
  const highestBucket = Math.min(...questions.map(({ bucket }) => bucketOrder.indexOf(bucket)));
  const sameBucket = questions.filter(({ bucket }) => bucketOrder.indexOf(bucket) === highestBucket);
  const unseen = sameBucket.filter((candidate) => candidate.unseenInCycle);
  const pool = unseen.length > 0 ? unseen : sameBucket;
  const differentType = cooldownRelaxed || lastType === undefined
    ? []
    : pool.filter(({ question }) => question.type !== lastType);
  const typePool = differentType.length > 0 ? differentType : pool;
  const oldest = Math.min(...typePool.map(({ record }) => getLastSeenAt(record) ?? Number.NEGATIVE_INFINITY));
  const leastRecentlySeen = typePool.filter(({ record }) => (
    (getLastSeenAt(record) ?? Number.NEGATIVE_INFINITY) === oldest
  ));
  return randomTie(leastRecentlySeen, random);
}

function buildCandidates(
  input: SyntaxSelectorInput,
  coverage: SyntaxCoverage,
  eligible: readonly SyntaxSelectorQuestion[],
  activeCycle: number,
): { representatives: ClassifiedQuestion[]; all: ClassifiedQuestion[] } {
  const recentIds = new Set(input.recentSessions
    .slice(0, Math.max(0, input.options.cooldownSessions))
    .flatMap(({ questionIds }) => questionIds));
  const lastTypeByConcept = getLastAskedTypeByConcept(input.pool, input.recentSessions);
  const seenCountByConcept = new Map<string, number>();
  if (coverage.seen < coverage.total) {
    eligible.forEach((question) => {
      if ((input.memory[question.id]?.cycle ?? 0) >= input.cycle.currentCycle) {
        seenCountByConcept.set(question.conceptId, (seenCountByConcept.get(question.conceptId) ?? 0) + 1);
      }
    });
  }
  const all = eligible.map((question): ClassifiedQuestion => {
    const hasMemory = input.memory[question.id] !== undefined;
    const record = input.memory[question.id] ?? defaultRevisionQuestion();
    const stats = getStats(question, input.questionStats);
    const bucket = getBucket(record, stats, input.now, activeCycle, hasMemory);
    return {
      question,
      record,
      stats,
      bucket,
      unseenInCycle: record.cycle < activeCycle,
      conceptSeenCount: seenCountByConcept.get(question.conceptId) ?? 0,
      weight: getWeight(question, record, stats, input.userPriority[question.id], input.now),
      cooldownRelaxed: false,
    };
  });
  const byConcept = new Map<string, ClassifiedQuestion[]>();
  const underAppearanceCap = all.filter((candidate) => (
    (input.cycleAppearanceCounts[candidate.question.id] ?? 0) < 3
  ));
  underAppearanceCap.forEach((candidate) => {
    const group = byConcept.get(candidate.question.conceptId) ?? [];
    group.push(candidate);
    byConcept.set(candidate.question.conceptId, group);
  });
  const representatives = [...byConcept.entries()].map(([conceptId, candidates]) => {
    const outsideCooldown = candidates.filter((candidate) => (
      !recentIds.has(candidate.question.id) || candidate.bucket === 'due' || candidate.bucket === 'weak'
    ));
    const candidatesForConcept = outsideCooldown.length > 0 ? outsideCooldown : candidates;
    const chosen = chooseConceptRepresentative(
      candidatesForConcept,
      lastTypeByConcept.get(conceptId),
      outsideCooldown.length === 0,
      input.random,
    );
    if (outsideCooldown.length === 0) {
      chosen.cooldownRelaxed = true;
    }
    return chosen;
  });
  const unseenAvailable = all.some(({ unseenInCycle }) => unseenInCycle);
  return {
    representatives: representatives.filter((candidate) => (
      !unseenAvailable || candidate.bucket === 'due' || candidate.bucket === 'weak' || candidate.unseenInCycle
    )),
    all,
  };
}

function orderByWeight(
  candidates: readonly ClassifiedQuestion[],
  random: () => number,
): ClassifiedQuestion[] {
  // Weighted ordering dominates the large-pool cost and remains O(n log n).
  const weightedOrder = weightedSample([...candidates], candidates.length, ({ weight }) => weight, random);
  const ranks = new Map(weightedOrder.map((candidate, index) => [candidate.question.id, index]));
  return [...weightedOrder].sort((first, second) => (
    first.conceptSeenCount - second.conceptSeenCount
    || (ranks.get(first.question.id) ?? 0) - (ranks.get(second.question.id) ?? 0)
  ));
}

function allocateBucketQuotas(
  size: number,
  mix: SyntaxSelectorOptions['mix'],
  candidates: readonly ClassifiedQuestion[],
): Record<SyntaxDrillBucket, number> {
  const requested = calculateSlotCounts(size, mix);
  const available: Record<SyntaxDrillBucket, number> = { due: 0, weak: 0, new: 0, rest: 0 };
  candidates.forEach(({ bucket }) => { available[bucket] += 1; });
  const quotas: Record<SyntaxDrillBucket, number> = { due: 0, weak: 0, new: 0, rest: 0 };
  let carry = 0;
  for (const bucket of bucketOrder) {
    const desired = requested[bucket] + carry;
    quotas[bucket] = Math.min(desired, available[bucket]);
    carry = desired - quotas[bucket];
  }
  quotas.rest += carry;
  return quotas;
}

interface SelectionConstraints {
  difficulty: boolean;
  type: boolean;
  topic: boolean;
}

function topicLimit(topicId: string, size: number): number {
  const standardLimit = Math.ceil(size * 0.4);
  return topicId === 'android' ? Math.min(2, standardLimit) : standardLimit;
}

function canSelect(
  candidate: ClassifiedQuestion,
  selected: readonly ClassifiedQuestion[],
  remaining: readonly ClassifiedQuestion[],
  size: number,
  constraints: SelectionConstraints,
): boolean {
  if (constraints.difficulty && candidate.question.difficulty === 'tricky') {
    const trickyLimit = Math.ceil(size * 0.3);
    if (selected.filter(({ question }) => question.difficulty === 'tricky').length >= trickyLimit) return false;
  }
  if (constraints.type) {
    const typeLimit = Math.ceil(size * 0.4);
    if (selected.filter(({ question }) => question.type === candidate.question.type).length >= typeLimit) return false;
  }
  if (constraints.topic) {
    const maxForTopic = topicLimit(candidate.question.topicId, size);
    const topicCount = selected.filter(({ question }) => question.topicId === candidate.question.topicId).length;
    const otherTopicsRemain = remaining.some(({ question }) => (
      question.topicId !== candidate.question.topicId
      && !selected.some((picked) => picked.question.id === question.id)
    ));
    if (topicCount >= maxForTopic && (otherTopicsRemain || candidate.question.topicId === 'android')) return false;
  }
  return true;
}

function relaxToFind(
  candidates: readonly ClassifiedQuestion[],
  selected: readonly ClassifiedQuestion[],
  allCandidates: readonly ClassifiedQuestion[],
  size: number,
  constraints: SelectionConstraints,
  relaxations: Set<string>,
): ClassifiedQuestion | undefined {
  const active = [...candidates];
  const tryFind = () => active.find((candidate) => (
    !selected.some((picked) => picked.question.id === candidate.question.id)
    && canSelect(candidate, selected, allCandidates, size, constraints)
  ));
  let found = tryFind();
  if (found) return found;
  if (constraints.difficulty) {
    constraints.difficulty = false;
    relaxations.add('difficulty cap');
    found = tryFind();
  }
  if (found) return found;
  if (constraints.type) {
    constraints.type = false;
    relaxations.add('type spread');
    found = tryFind();
  }
  if (found) return found;
  if (constraints.topic) {
    constraints.topic = false;
    relaxations.add('topic maximum');
    found = tryFind();
  }
  return found;
}

function selectByTopicMinimum(
  ordered: Record<SyntaxDrillBucket, ClassifiedQuestion[]>,
  quotas: Record<SyntaxDrillBucket, number>,
  selected: ClassifiedQuestion[],
  size: number,
  options: SyntaxSelectorOptions,
  constraints: SelectionConstraints,
  relaxations: Set<string>,
): void {
  const topics = options.topicIds.filter((topicId) => (
    ordered[bucketOrder[0]].concat(ordered.weak, ordered.new, ordered.rest)
      .some(({ question }) => question.topicId === topicId)
  ));
  const candidateCountByTopic = new Map(topics.map((topicId) => [
    topicId,
    bucketOrder.reduce((count, bucket) => count + ordered[bucket].filter(({ question }) => question.topicId === topicId).length, 0),
  ]));
  const applyMinimum = topics.length <= size;
  const minimumPerTopic = applyMinimum && size >= topics.length * 2 ? 2 : 1;
  const goals = topics.map((topicId) => ({
    topicId,
    count: Math.min(minimumPerTopic, candidateCountByTopic.get(topicId) ?? 0),
    bestBucket: bucketOrder.find((bucket) => ordered[bucket].some(({ question }) => question.topicId === topicId)) ?? 'rest',
  })).sort((first, second) => (
    bucketOrder.indexOf(first.bestBucket) - bucketOrder.indexOf(second.bestBucket)
    || first.topicId.localeCompare(second.topicId)
  ));
  if (!applyMinimum) {
    if (topics.length > size) relaxations.add('topic minimum');
    return;
  }
  for (const goal of goals) {
    while (selected.filter(({ question }) => question.topicId === goal.topicId).length < goal.count
      && selected.length < size) {
      const topicCandidates = bucketOrder.flatMap((bucket) => ordered[bucket].filter(({ question }) => (
        question.topicId === goal.topicId
        && !selected.some((picked) => picked.question.id === question.id)
      )));
      const candidate = topicCandidates.find(({ bucket }) => quotas[bucket] > 0);
      if (!candidate) {
        const borrowCandidate = topicCandidates[0];
        const donor = [...bucketOrder].reverse().find((bucket) => bucket !== borrowCandidate?.bucket && quotas[bucket] > 0);
        if (!borrowCandidate || !donor) {
          relaxations.add('topic minimum');
          break;
        }
        quotas[donor] -= 1;
        quotas[borrowCandidate.bucket] += 1;
      }
      const allowed = relaxToFind(
        topicCandidates,
        selected,
        bucketOrder.flatMap((bucket) => ordered[bucket]),
        size,
        constraints,
        relaxations,
      );
      if (!allowed) {
        relaxations.add('topic minimum');
        break;
      }
      quotas[allowed.bucket] -= 1;
      selected.push(allowed);
    }
  }
}

function takeFromBuckets(
  ordered: Record<SyntaxDrillBucket, ClassifiedQuestion[]>,
  quotas: Record<SyntaxDrillBucket, number>,
  selected: ClassifiedQuestion[],
  size: number,
  constraints: SelectionConstraints,
  relaxations: Set<string>,
): void {
  for (let bucketIndex = 0; bucketIndex < bucketOrder.length && selected.length < size; bucketIndex += 1) {
    const bucket = bucketOrder[bucketIndex];
    while (quotas[bucket] > 0 && selected.length < size) {
      const candidates = ordered[bucket].filter(({ question }) => (
        !selected.some((picked) => picked.question.id === question.id)
      ));
      if (candidates.length === 0) {
        const carry = quotas[bucket];
        quotas[bucket] = 0;
        const nextBucket = bucketOrder.slice(bucketIndex + 1).find((next) => (
          ordered[next].some(({ question }) => !selected.some((picked) => picked.question.id === question.id))
        ));
        if (nextBucket) quotas[nextBucket] += carry;
        else quotas.rest += carry;
        break;
      }
      const candidate = relaxToFind(
        candidates,
        selected,
        bucketOrder.flatMap((current) => ordered[current]),
        size,
        constraints,
        relaxations,
      );
      if (!candidate) {
        const carry = quotas[bucket];
        quotas[bucket] = 0;
        const nextBucket = bucketOrder.slice(bucketIndex + 1).find((next) => (
          ordered[next].some(({ question }) => !selected.some((picked) => picked.question.id === question.id))
        ));
        if (nextBucket) quotas[nextBucket] += carry;
        else quotas.rest += carry;
        break;
      }
      quotas[bucket] -= 1;
      selected.push(candidate);
    }
  }
  if (selected.length >= size) return;
  const remaining = bucketOrder.flatMap((bucket) => ordered[bucket]);
  while (selected.length < size) {
    const candidate = relaxToFind(remaining, selected, remaining, size, constraints, relaxations);
    if (!candidate) break;
    selected.push(candidate);
  }
}

function enforceImportanceGuarantee(
  selected: ClassifiedQuestion[],
  all: readonly ClassifiedQuestion[],
  input: SyntaxSelectorInput,
): ClassifiedQuestion[] {
  const target = Math.ceil(input.options.size * input.options.importanceGuarantee);
  let count = selected.filter(({ question }) => question.importance === 3).length;
  if (count >= target || target <= 0) return selected;
  const recentIds = new Set(input.recentSessions
    .slice(0, Math.max(0, input.options.cooldownSessions))
    .flatMap(({ questionIds }) => questionIds));
  const importanceCandidates = weightedSample(
    all.filter((candidate) => (
      candidate.question.importance === 3
      && !selected.some((picked) => picked.question.id === candidate.question.id)
      && (input.cycleAppearanceCounts[candidate.question.id] ?? 0) < 3
      && (candidate.unseenInCycle || candidate.bucket === 'due' || candidate.bucket === 'weak')
      && (!recentIds.has(candidate.question.id) || candidate.bucket === 'due' || candidate.bucket === 'weak')
    )),
    all.length,
    ({ weight }) => weight,
    input.random,
  );
  const result = [...selected];
  for (const important of importanceCandidates) {
    if (count >= target) break;
    const sameConceptIndex = result.findIndex((picked) => (
      picked.question.conceptId === important.question.conceptId
      && picked.bucket !== 'due'
      && picked.bucket !== 'weak'
      && picked.question.importance !== 3
    ));
    const replaceIndex = sameConceptIndex >= 0 ? sameConceptIndex : result
      .map((candidate, index) => ({ candidate, index }))
      .filter(({ candidate }) => (
        candidate.bucket !== 'due'
        && candidate.bucket !== 'weak'
        && candidate.question.importance !== 3
      ))
      .sort((first, second) => first.candidate.weight - second.candidate.weight)[0]?.index;
    if (replaceIndex === undefined) continue;
    result[replaceIndex] = { ...important, cooldownRelaxed: important.cooldownRelaxed };
    count += 1;
  }
  return result;
}

function interleaveBuckets(candidates: readonly ClassifiedQuestion[]): ClassifiedQuestion[] {
  const groups = new Map(bucketOrder.map((bucket) => [
    bucket,
    candidates.filter((candidate) => candidate.bucket === bucket),
  ]));
  const result: ClassifiedQuestion[] = [];
  while ([...groups.values()].some((group) => group.length > 0)) {
    bucketOrder.forEach((bucket) => {
      const candidate = groups.get(bucket)?.shift();
      if (candidate) result.push(candidate);
    });
  }
  return result;
}

function spacePresentation(
  candidates: readonly ClassifiedQuestion[],
  allMode: boolean,
): ClassifiedQuestion[] {
  const remaining = [...(allMode ? candidates : interleaveBuckets(candidates))];
  const result: ClassifiedQuestion[] = [];
  while (remaining.length > 0) {
    const last = result[result.length - 1];
    const typeRun = result.length >= 2 && result.slice(-2).every(({ question }) => question.type === last.question.type);
    const topicRun = result.length >= 2 && result.slice(-2).every(({ question }) => question.topicId === last.question.topicId);
    const withoutConceptRepeat = remaining.filter(({ question }) => (
      allMode
        ? !result.slice(-4).some((picked) => picked.question.conceptId === question.conceptId)
        : !result.some((picked) => picked.question.conceptId === question.conceptId)
    ));
    const withoutRuns = withoutConceptRepeat.filter(({ question }) => (
      !(typeRun && question.type === last?.question.type)
      && !(topicRun && question.topicId === last?.question.topicId)
    ));
    const candidatesWithoutRepeat = withoutRuns.length > 0 ? withoutRuns : withoutConceptRepeat;
    const nonTrickyFirst = result.length === 0
      ? candidatesWithoutRepeat.filter(({ question }) => question.difficulty !== 'tricky')
      : candidatesWithoutRepeat;
    const preferred = nonTrickyFirst.length > 0 ? nonTrickyFirst : candidatesWithoutRepeat;
    const index = preferred.length > 0 ? remaining.indexOf(preferred[0]) : 0;
    result.push(remaining.splice(index, 1)[0]);
  }
  return result;
}

function toReason(bucket: SyntaxDrillBucket): SyntaxDrillPickReason {
  return bucket === 'rest' ? 'refresh' : bucket;
}

function fixedOrderResult(input: SyntaxSelectorInput, coverage: SyntaxCoverage): SyntaxSelectorResult {
  const eligible = filterEligible(input.pool, input.options);
  const filtered = input.options.mistakesOnly
    ? filterMistakes(eligible, input.memory, input.questionStats)
    : eligible;
  const target = input.options.isAll ? filtered.length : Math.max(0, input.options.size);
  const picks = filtered.slice(0, target).map((question): SelectedSyntaxQuestion => ({
    question,
    reason: 'new',
    weight: 1,
    bucket: 'new',
  }));
  return {
    picks,
    diagnostics: {
      poolSize: input.pool.length,
      eligibleSize: filtered.length,
      counts: {
        due: 0,
        weak: 0,
        new: picks.length,
        rest: 0,
      },
      coverage: {
        seen: coverage.seen,
        total: coverage.total,
        conceptsSeen: coverage.conceptsSeen,
        conceptsTotal: coverage.conceptsTotal,
        cycleNumber: coverage.cycleNumber,
      },
      relaxations: [],
      underfilled: !input.options.isAll && picks.length < input.options.size,
    },
  };
}

function restoreQuestionObjects<TQuestion extends SyntaxSelectorQuestion>(
  result: SyntaxSelectorResult,
  pool: readonly TQuestion[],
): SyntaxSelectorResult<TQuestion> {
  const originalQuestions = new Map(pool.map((question) => [question.id, question]));
  return {
    ...result,
    picks: result.picks.map((pick) => {
      const question = originalQuestions.get(pick.question.id);
      if (!question) throw new Error(`Selected Syntax Drill question ${pick.question.id} is missing from the input pool.`);
      return { ...pick, question };
    }),
  };
}

export function selectSyntaxDrillQuestions<TQuestion extends SyntaxSelectorQuestion>(
  input: SyntaxSelectorInput<TQuestion>,
): SyntaxSelectorResult<TQuestion> {
  const coverageInput: SyntaxCoverageInput = {
    pool: input.pool,
    memory: input.memory,
    cycle: input.cycle,
    questionStats: input.questionStats,
    filters: input.options,
    now: input.now,
  };
  const { coverage, eligible, activeCycle } = buildCoverage(coverageInput);
  if (input.options.fixedOrder) return restoreQuestionObjects(fixedOrderResult(input, coverage), input.pool);

  const targetSize = input.options.isAll
    ? eligible.length
    : Math.max(0, input.options.size);
  const { representatives, all } = buildCandidates(input, coverage, eligible, activeCycle);
  if (input.options.isAll) {
    const picks = spacePresentation(
      weightedSample(all, all.length, ({ weight }) => weight, input.random),
      true,
    ).map(({ question, weight, bucket }) => ({
      question,
      reason: toReason(bucket),
      weight,
      bucket,
    }));
    return restoreQuestionObjects({
      picks,
      diagnostics: {
        poolSize: input.pool.length,
        eligibleSize: eligible.length,
        counts: picks.reduce((counts, pick) => {
          counts[pick.bucket] += 1;
          return counts;
        }, { due: 0, weak: 0, new: 0, rest: 0 }),
        coverage: {
          seen: coverage.seen,
          total: coverage.total,
          conceptsSeen: coverage.conceptsSeen,
          conceptsTotal: coverage.conceptsTotal,
          cycleNumber: coverage.cycleNumber,
        },
        relaxations: [],
        underfilled: false,
      },
    }, input.pool);
  }

  const effectiveSize = Math.min(targetSize, representatives.length);
  const ordered = bucketOrder.reduce((groups, bucket) => {
    groups[bucket] = orderByWeight(representatives.filter((candidate) => candidate.bucket === bucket), input.random);
    return groups;
  }, { due: [], weak: [], new: [], rest: [] } as Record<SyntaxDrillBucket, ClassifiedQuestion[]>);
  const quotas = allocateBucketQuotas(effectiveSize, input.options.mix, representatives);
  const selected: ClassifiedQuestion[] = [];
  const relaxations = new Set<string>();
  const constraints: SelectionConstraints = { difficulty: true, type: true, topic: true };
  selectByTopicMinimum(ordered, quotas, selected, effectiveSize, input.options, constraints, relaxations);
  takeFromBuckets(ordered, quotas, selected, effectiveSize, constraints, relaxations);
  const guaranteed = enforceImportanceGuarantee(selected, all, input);
  const presentation = spacePresentation(guaranteed, false);
  if (presentation.some(({ cooldownRelaxed }) => cooldownRelaxed)) relaxations.add('cooldown');
  const counts = presentation.reduce((result, candidate) => {
    result[candidate.bucket] += 1;
    return result;
  }, { due: 0, weak: 0, new: 0, rest: 0 });
  const unmetTopicMinimum = input.options.topicIds.some((topicId) => (
    ordered.due.concat(ordered.weak, ordered.new, ordered.rest).some(({ question }) => question.topicId === topicId)
    && !presentation.some(({ question }) => question.topicId === topicId)
  ));
  if (unmetTopicMinimum) relaxations.add('topic minimum');
  const orderedRelaxations = relaxationOrder.filter((relaxation) => relaxations.has(relaxation));
  return restoreQuestionObjects({
    picks: presentation.map(({ question, weight, bucket }) => ({
      question,
      reason: guaranteed.some((candidate) => candidate.question.id === question.id
        && candidate.question.importance === 3
        && !selected.some((original) => original.question.id === question.id))
        ? 'important'
        : toReason(bucket),
      weight,
      bucket,
    })),
    diagnostics: {
      poolSize: input.pool.length,
      eligibleSize: eligible.length,
      counts,
      coverage: {
        seen: coverage.seen,
        total: coverage.total,
        conceptsSeen: coverage.conceptsSeen,
        conceptsTotal: coverage.conceptsTotal,
        cycleNumber: coverage.cycleNumber,
      },
      relaxations: orderedRelaxations,
      underfilled: presentation.length < input.options.size,
    },
  }, input.pool);
}
