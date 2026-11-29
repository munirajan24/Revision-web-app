import { describe, expect, it } from 'vitest';
import type { RevisionQuestionRecord, SmartRevisionData } from './smart-revision';
import { applyRevisionAssessment, emptySmartRevisionData } from './smart-revision';
import {
  getSyntaxCycleAppearanceCounts,
  getSyntaxCoverage,
  getSyntaxEligibleQuestions,
  getSyntaxPriorityFromStars,
  selectSyntaxDrillQuestions,
  type SyntaxSelectorInput,
  type SyntaxSelectorOptions,
  type SyntaxSelectorQuestion,
  type SyntaxQuestionStats,
} from './syntax-drill-selector';

const now = 1_700_000_000_000;
const topics = ['data-access', 'iteration', 'collections', 'everyday-syntax', 'strings'];
const defaultOptions: SyntaxSelectorOptions = {
  size: 10,
  isAll: false,
  topicIds: topics,
  languages: ['kotlin', 'java'],
  trapOnly: false,
  mistakesOnly: false,
  includeAndroid: false,
  fixedOrder: false,
  mix: { due: 30, weak: 20, new: 50 },
  importanceGuarantee: 0.2,
  cooldownSessions: 2,
};

function seededRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state * 1_664_525 + 1_013_904_223) >>> 0;
    return state / 0x1_0000_0000;
  };
}

function makePool(concepts = 20, questionsPerConcept = 3): SyntaxSelectorQuestion[] {
  const types = ['predict', 'spotBug', 'chooseTool', 'translate'] as const;
  const difficulties = ['easy', 'medium', 'tricky'] as const;
  return Array.from({ length: concepts * questionsPerConcept }, (_, index) => {
    const conceptIndex = Math.floor(index / questionsPerConcept);
    const variant = index % questionsPerConcept;
    return {
      id: `syntax:${index}`,
      conceptId: `concept-${conceptIndex}`,
      topicId: topics[conceptIndex % topics.length],
      type: types[index % types.length],
      asked: index % 2 === 0 ? 'kotlin' : 'java',
      difficulty: difficulties[index % difficulties.length],
      importance: ([3, 2, 1][conceptIndex % 3]) as 1 | 2 | 3,
      trap: index % 4 === 0,
    };
  });
}

function makeInput(
  pool = makePool(),
  options: Partial<SyntaxSelectorOptions> = {},
  overrides: Partial<SyntaxSelectorInput> = {},
  seed = 42,
): SyntaxSelectorInput {
  return {
    pool,
    memory: {},
    cycle: { currentCycle: 1 },
    questionStats: {},
    recentSessions: [],
    cycleAppearanceCounts: {},
    userPriority: {},
    options: { ...defaultOptions, ...options },
    now,
    random: seededRandom(seed),
    ...overrides,
  };
}

function record(
  overrides: Partial<RevisionQuestionRecord> = {},
): RevisionQuestionRecord {
  return {
    priority: 0,
    box: 1,
    dueAt: null,
    lastSeenAt: null,
    cycle: 0,
    recentSessions: [],
    autoPromoted: false,
    ...overrides,
  };
}

function deepFreeze<T>(value: T): T {
  if (value && typeof value === 'object' && !Object.isFrozen(value)) {
    Object.freeze(value);
    Object.values(value).forEach((child) => deepFreeze(child));
  }
  return value;
}

function updateResults(
  data: SmartRevisionData,
  stats: Record<string, SyntaxQuestionStats>,
  questionIds: string[],
  sessionId: string,
  resultFor: (questionId: string) => 'correct' | 'incorrect' | 'skipped' = () => 'correct',
  at = now,
): { data: SmartRevisionData; stats: Record<string, SyntaxQuestionStats> } {
  let nextData = data;
  const nextStats = { ...stats };
  questionIds.forEach((questionId) => {
    const result = resultFor(questionId);
    nextData = applyRevisionAssessment(nextData, questionId, sessionId, result, at);
    const previous = nextStats[questionId] ?? { attended: 0, correct: 0, wrong: 0, skipped: 0 };
    nextStats[questionId] = {
      attended: previous.attended + 1,
      correct: previous.correct + (result === 'correct' ? 1 : 0),
      wrong: previous.wrong + (result === 'incorrect' ? 1 : 0),
      skipped: previous.skipped + (result === 'skipped' ? 1 : 0),
    };
  });
  return { data: nextData, stats: nextStats };
}

function selectAndRecord(
  pool: SyntaxSelectorQuestion[],
  data: SmartRevisionData,
  stats: Record<string, SyntaxQuestionStats>,
  recentSessions: { questionIds: string[] }[],
  sessionNumber: number,
  random: () => number,
  at = now,
  cycleAppearanceCounts: Record<string, number> = {},
) {
  const selection = selectSyntaxDrillQuestions({
    ...makeInput(pool, {}, {
      memory: data.questions,
      cycle: { currentCycle: data.currentCycle },
      questionStats: stats,
      recentSessions,
      cycleAppearanceCounts,
      random,
      now: at,
    }),
  });
  const activeData = selection.diagnostics.coverage.cycleNumber > data.currentCycle
    ? { ...data, currentCycle: selection.diagnostics.coverage.cycleNumber }
    : data;
  const activeAppearances = activeData.currentCycle > data.currentCycle ? {} : { ...cycleAppearanceCounts };
  selection.picks.forEach(({ question }) => {
    activeAppearances[question.id] = (activeAppearances[question.id] ?? 0) + 1;
  });
  const updated = updateResults(
    activeData,
    stats,
    selection.picks.map(({ question }) => question.id),
    `session-${sessionNumber}`,
    undefined,
    at,
  );
  const sessions = [
    { questionIds: selection.picks.map(({ question }) => question.id) },
    ...recentSessions,
  ].slice(0, 3);
  return {
    selection,
    data: updated.data,
    stats: updated.stats,
    recentSessions: sessions,
    cycleAppearanceCounts: activeAppearances,
  };
}

describe('Syntax Drill question selector', () => {
  it('covers every question once before a new cycle begins', () => {
    const pool = makePool();
    let data = emptySmartRevisionData();
    let stats: Record<string, SyntaxQuestionStats> = {};
    let recentSessions: { questionIds: string[] }[] = [];
    let cycleAppearanceCounts: Record<string, number> = {};
    const firstCycleSeen = new Set<string>();
    const firstCyclePicks: string[] = [];
    let newCycleDetected = false;
    const random = seededRandom(12);
    let finalSelection: ReturnType<typeof selectSyntaxDrillQuestions> | undefined;

    for (let session = 1; session <= 15; session += 1) {
      const result = selectAndRecord(pool, data, stats, recentSessions, session, random, now, cycleAppearanceCounts);
      if (firstCycleSeen.size === 60 && !newCycleDetected) {
        expect(result.selection.diagnostics.coverage.cycleNumber).toBe(2);
        newCycleDetected = true;
      } else if (firstCycleSeen.size < 60) {
        result.selection.picks.forEach(({ question }) => {
          expect(firstCycleSeen.has(question.id)).toBe(false);
          firstCycleSeen.add(question.id);
          firstCyclePicks.push(question.id);
        });
      }
      data = result.data;
      stats = result.stats;
      recentSessions = result.recentSessions;
      cycleAppearanceCounts = result.cycleAppearanceCounts;
      finalSelection = result.selection;
    }
    expect(firstCycleSeen.size).toBe(60);
    expect(firstCyclePicks).toHaveLength(60);
    expect(newCycleDetected).toBe(true);
    expect(finalSelection?.picks).toHaveLength(10);
  });

  it('covers all concepts within the minimum number of first-pass sessions', () => {
    const pool = makePool();
    let data = emptySmartRevisionData();
    let stats: Record<string, SyntaxQuestionStats> = {};
    let recentSessions: { questionIds: string[] }[] = [];
    const random = seededRandom(5);
    for (let session = 1; session <= 2; session += 1) {
      const result = selectAndRecord(pool, data, stats, recentSessions, session, random);
      data = result.data;
      stats = result.stats;
      recentSessions = result.recentSessions;
    }
    expect(new Set(Object.keys(stats).map((id) => pool.find((question) => question.id === id)?.conceptId)).size).toBe(20);
  });

  it('selects no duplicate concepts in a non-All session', () => {
    const result = selectSyntaxDrillQuestions(makeInput());
    expect(new Set(result.picks.map(({ question }) => question.conceptId)).size).toBe(result.picks.length);
  });

  it('chooses a different unseen question when a concept returns', () => {
    const pool = makePool(1, 3);
    const previous = record({ cycle: 1, lastSeenAt: now - 60_000 });
    const result = selectSyntaxDrillQuestions(makeInput(pool, {
      size: 1,
      topicIds: [pool[0].topicId],
      mix: { due: 0, weak: 0, new: 100 },
    }, {
      memory: { [pool[0].id]: previous },
      questionStats: { [pool[0].id]: { attended: 1, correct: 1, wrong: 0, skipped: 0 } },
      recentSessions: [{ questionIds: [pool[0].id] }],
    }));
    expect(result.picks).toHaveLength(1);
    expect(result.picks[0].question.id).not.toBe(pool[0].id);
  });

  it('observes the two-session cooldown unless a question is due or weak', () => {
    const pool = makePool();
    const recent = [{ questionIds: ['syntax:0'] }];
    const result = selectSyntaxDrillQuestions(makeInput(pool, {}, { recentSessions: recent }));
    expect(result.picks.map(({ question }) => question.id)).not.toContain('syntax:0');

    const due = record({ dueAt: now, cycle: 1, lastSeenAt: now - 1000 });
    const dueResult = selectSyntaxDrillQuestions(makeInput(pool, {}, {
      memory: { 'syntax:0': due },
      questionStats: { 'syntax:0': { attended: 1, correct: 0, wrong: 1, skipped: 0 } },
      recentSessions: recent,
    }));
    expect(dueResult.picks.some(({ question, bucket }) => question.id === 'syntax:0' && bucket === 'due')).toBe(true);
  });

  it('brings a wrong answer back as due and does not immediately repeat a correct answer', () => {
    const pool = makePool();
    const first = pool[0];
    let data = emptySmartRevisionData();
    data = applyRevisionAssessment(data, first.id, 'wrong-session', 'incorrect', now);
    let result = selectSyntaxDrillQuestions(makeInput(pool, {}, {
      memory: data.questions,
      recentSessions: [{ questionIds: [first.id] }],
    }));
    expect(result.picks.some(({ question, bucket }) => question.id === first.id && bucket === 'due')).toBe(true);

    data = emptySmartRevisionData();
    data = applyRevisionAssessment(data, first.id, 'correct-session', 'correct', now);
    result = selectSyntaxDrillQuestions(makeInput(pool, {}, {
      memory: data.questions,
      questionStats: { [first.id]: { attended: 1, correct: 1, wrong: 0, skipped: 0 } },
      recentSessions: [{ questionIds: [first.id] }],
    }));
    expect(result.picks.some(({ question }) => question.id === first.id)).toBe(false);
  });

  it('weights importance three more often while still covering importance one during the cycle', () => {
    const pool = makePool();
    let recentSessions: { questionIds: string[] }[] = [];
    const random = seededRandom(601);
    let importanceThree = 0;
    let importanceOne = 0;
    for (let session = 1; session <= 200; session += 1) {
      const result = selectSyntaxDrillQuestions(makeInput(pool, {}, { recentSessions, random }));
      result.picks.forEach(({ question }) => {
        if (question.importance === 3) importanceThree += 1;
        if (question.importance === 1) importanceOne += 1;
      });
      recentSessions = [{ questionIds: result.picks.map(({ question }) => question.id) }, ...recentSessions].slice(0, 3);
    }
    expect(importanceThree / importanceOne).toBeGreaterThanOrEqual(1.4);

    let data = emptySmartRevisionData();
    let stats: Record<string, SyntaxQuestionStats> = {};
    recentSessions = [];
    for (let session = 1; session <= 15; session += 1) {
      const result = selectAndRecord(pool, data, stats, recentSessions, session, seededRandom(session));
      data = result.data;
      stats = result.stats;
      recentSessions = result.recentSessions;
      if (Object.keys(stats).length === pool.length) break;
    }
    expect(pool.filter(({ importance }) => importance === 1).every(({ id }) => stats[id]?.attended)).toBe(true);
  });

  it('guarantees important picks without evicting due or weak selections', () => {
    const pool = makePool();
    const memory = Object.fromEntries(pool.slice(0, 5).map((question) => [
      question.id,
      record({ dueAt: now, cycle: 1, lastSeenAt: now - 1000, lastResult: 'incorrect' }),
    ]));
    const input = makeInput(pool, { importanceGuarantee: 0 }, {
      memory,
      questionStats: Object.fromEntries(pool.slice(0, 5).map((question) => [
        question.id,
        { attended: 1, correct: 0, wrong: 1, skipped: 0 },
      ])),
    }, 77);
    const baseline = selectSyntaxDrillQuestions(input);
    const guaranteed = selectSyntaxDrillQuestions({
      ...input,
      options: { ...input.options, importanceGuarantee: 0.2 },
      random: seededRandom(77),
    });
    expect(guaranteed.picks.filter(({ question }) => question.importance === 3).length).toBeGreaterThanOrEqual(2);
    const baselineDue = baseline.picks.filter(({ bucket }) => bucket === 'due').map(({ question }) => question.id);
    expect(guaranteed.picks.map(({ question }) => question.id)).toEqual(expect.arrayContaining(baselineDue));
  });

  it('lets a starred priority outrank authored importance in the weight', () => {
    const pool = makePool(2, 1).map((question, index) => ({
      ...question,
      importance: index === 0 ? 1 as const : 3 as const,
      conceptId: `priority-${index}`,
      topicId: topics[index],
    }));
    const result = selectSyntaxDrillQuestions(makeInput(pool, {
      size: 2,
      topicIds: [topics[0], topics[1]],
      mix: { due: 0, weak: 0, new: 100 },
      importanceGuarantee: 0,
    }, { userPriority: { [pool[0].id]: getSyntaxPriorityFromStars(1) } }));
    const starred = result.picks.find(({ question }) => question.id === pool[0].id);
    const authoredImportant = result.picks.find(({ question }) => question.id === pool[1].id);
    expect(starred?.weight).toBeGreaterThan(authoredImportant?.weight ?? Infinity);
  });

  it('balances five selected topics without exceeding four picks per topic', () => {
    const result = selectSyntaxDrillQuestions(makeInput());
    const counts = new Map<string, number>();
    result.picks.forEach(({ question }) => counts.set(question.topicId, (counts.get(question.topicId) ?? 0) + 1));
    expect([...counts.keys()].sort()).toEqual([...topics].sort());
    expect([...counts.values()].every((count) => count <= 4)).toBe(true);
  });

  it('observes type and difficulty caps or reports their relaxation', () => {
    const result = selectSyntaxDrillQuestions(makeInput());
    const typeCounts = new Map<string, number>();
    result.picks.forEach(({ question }) => typeCounts.set(question.type, (typeCounts.get(question.type) ?? 0) + 1));
    const trickyCount = result.picks.filter(({ question }) => question.difficulty === 'tricky').length;
    if (trickyCount > 3) expect(result.diagnostics.relaxations).toContain('difficulty cap');
    if ([...typeCounts.values()].some((count) => count > 4)) {
      expect(result.diagnostics.relaxations).toContain('type spread');
    }
  });

  it('spaces the presentation order and never starts with a tricky question when possible', () => {
    const result = selectSyntaxDrillQuestions(makeInput());
    expect(result.picks[0].question.difficulty).not.toBe('tricky');
    result.picks.forEach((pick, index) => {
      expect(pick.question.conceptId).not.toBe(result.picks[index - 1]?.question.conceptId);
    });
    for (let index = 2; index < result.picks.length; index += 1) {
      const lastTwo = result.picks.slice(index - 2, index);
      expect(lastTwo.every(({ question }) => question.type === result.picks[index].question.type)).toBe(false);
      expect(lastTwo.every(({ question }) => question.topicId === result.picks[index].question.topicId)).toBe(false);
    }
  });

  it('returns every eligible question once in All mode and spaces repeated concepts', () => {
    const pool = makePool();
    const result = selectSyntaxDrillQuestions(makeInput(pool, { isAll: true, size: pool.length }));
    expect(result.picks.map(({ question }) => question.id).sort()).toEqual(pool.map(({ id }) => id).sort());
    for (let index = 0; index < result.picks.length; index += 1) {
      const previousFour = result.picks.slice(Math.max(0, index - 4), index);
      if (previousFour.some(({ question }) => question.conceptId === result.picks[index].question.conceptId)) {
        const previousConcepts = new Set(previousFour.map(({ question }) => question.conceptId));
        expect(result.picks.slice(index + 1).some(({ question }) => !previousConcepts.has(question.conceptId))).toBe(false);
      }
    }
  });

  it('returns bank order in fixed-order mode', () => {
    const pool = makePool();
    const result = selectSyntaxDrillQuestions(makeInput(pool, { fixedOrder: true, size: 10 }));
    expect(result.picks.map(({ question }) => question.id)).toEqual(pool.slice(0, 10).map(({ id }) => id));
    expect(result.picks[0].question).toBe(pool[0]);
  });

  it('handles empty, undersized, cooldown, completed-cycle, and single-question scopes', () => {
    const firstEver = selectSyntaxDrillQuestions(makeInput(makePool(), {}, {}, 321));
    expect(firstEver.picks.every(({ bucket }) => bucket === 'new')).toBe(true);
    expect(firstEver.picks.map(({ question }) => question.id)).not.toEqual(makePool().slice(0, 10).map(({ id }) => id));

    const empty = selectSyntaxDrillQuestions(makeInput([], { mistakesOnly: true }));
    expect(empty.picks).toEqual([]);
    expect(empty.diagnostics.underfilled).toBe(true);

    const smallPool = makePool(2, 1);
    const small = selectSyntaxDrillQuestions(makeInput(smallPool, { size: 10, topicIds: topics.slice(0, 2) }));
    expect(small.picks).toHaveLength(2);
    expect(small.diagnostics.underfilled).toBe(true);

    const oneConcept = makePool(1, 1);
    const cooled = selectSyntaxDrillQuestions(makeInput(oneConcept, {
      size: 1,
      topicIds: [oneConcept[0].topicId],
    }, { recentSessions: [{ questionIds: [oneConcept[0].id] }] }));
    expect(cooled.diagnostics.relaxations).toContain('cooldown');
    expect(cooled.picks).toHaveLength(1);

    const pool = makePool(1, 3);
    const completeMemory = Object.fromEntries(pool.map((question) => [question.id, record({ cycle: 1, lastSeenAt: now })]));
    const complete = selectSyntaxDrillQuestions(makeInput(pool, {
      size: 1,
      topicIds: [pool[0].topicId],
    }, { memory: completeMemory }));
    expect(complete.diagnostics.coverage.cycleNumber).toBe(2);
    expect(complete.diagnostics.coverage.seen).toBe(3);

    const single = selectSyntaxDrillQuestions(makeInput(oneConcept, {
      size: 1,
      topicIds: [oneConcept[0].topicId],
    }));
    expect(single.picks).toHaveLength(1);
  });

  it('filters languages and ignores removed ids in revision memory', () => {
    const pool = [
      ...makePool(),
      {
        ...makePool(1, 1)[0],
        id: 'translated-question',
        conceptId: 'translated',
        asked: 'both' as const,
      },
    ];
    const memory = {
      'removed-id': record({ cycle: 1, lastSeenAt: now }),
    };
    const kotlinOnly = selectSyntaxDrillQuestions(makeInput(pool, {
      size: 10,
      languages: ['kotlin'],
    }, { memory }));
    expect(kotlinOnly.picks.every(({ question }) => question.asked === 'kotlin')).toBe(true);
    expect(kotlinOnly.diagnostics.eligibleSize).toBeGreaterThan(0);
    expect(kotlinOnly.diagnostics.coverage.total).toBe(kotlinOnly.diagnostics.eligibleSize);
    const both = selectSyntaxDrillQuestions(makeInput(pool, {
      size: 30,
      languages: ['kotlin', 'java'],
    }, { memory }));
    expect(both.diagnostics.eligibleSize).toBe(pool.length);
  });

  it('uses the latest recorded result for Mistakes-only filtering', () => {
    const pool = makePool(3, 1);
    const memory = {
      [pool[0].id]: record({ lastSeenAt: now, cycle: 1, lastResult: 'incorrect' }),
      [pool[1].id]: record({ lastSeenAt: now, cycle: 1, lastResult: 'correct' }),
      [pool[2].id]: record({ lastSeenAt: now, cycle: 1, lastResult: 'skipped' }),
    };
    const result = selectSyntaxDrillQuestions(makeInput(pool, {
      size: 10,
      topicIds: pool.map(({ topicId }) => topicId),
      mistakesOnly: true,
    }, { memory }));
    expect(result.diagnostics.eligibleSize).toBe(2);
    expect(result.picks.map(({ question }) => question.id).sort()).toEqual([pool[0].id, pool[2].id].sort());
  });

  it('limits Android prompts to two and treats far-future due dates as not due', () => {
    const androidPool = Array.from({ length: 12 }, (_, index): SyntaxSelectorQuestion => ({
      id: `android:${index}`,
      conceptId: `android:concept-${index}`,
      topicId: 'android',
      type: 'android-code',
      asked: 'kotlin',
      difficulty: 'medium',
      importance: 2,
    }));
    const pool = [...makePool(), ...androidPool];
    const result = selectSyntaxDrillQuestions(makeInput(pool, {
      topicIds: [...topics, 'android'],
      includeAndroid: true,
    }));
    expect(result.picks.filter(({ question }) => question.topicId === 'android').length).toBeLessThanOrEqual(2);
    expect(result.picks.some(({ question }) => question.topicId === 'android')).toBe(true);

    const scope = makePool(2, 1);
    const futureMemory = {
      [scope[0].id]: record({
        dueAt: now + 100 * 365 * 24 * 60 * 60 * 1000,
        lastSeenAt: now,
        cycle: 1,
        box: 2,
        lastResult: 'correct',
      }),
    };
    const coverage = getSyntaxCoverage({
      pool: scope,
      memory: futureMemory,
      cycle: { currentCycle: 1 },
      questionStats: { [scope[0].id]: { attended: 1, correct: 1, wrong: 0, skipped: 0 } },
      filters: { ...defaultOptions, topicIds: [scope[0].topicId, scope[1].topicId] },
      now,
    });
    expect(coverage.counts.due).toBe(0);
    expect(coverage.counts.rest).toBe(1);
  });

  it('produces identical seeded output and changes the order for another seed', () => {
    const pool = makePool();
    const first = selectSyntaxDrillQuestions(makeInput(pool, {}, {}, 100));
    const repeated = selectSyntaxDrillQuestions(makeInput(pool, {}, {}, 100));
    const different = selectSyntaxDrillQuestions(makeInput(pool, {}, {}, 101));
    expect(first.picks.map(({ question }) => question.id)).toEqual(repeated.picks.map(({ question }) => question.id));
    expect(first.picks.map(({ question }) => question.id)).not.toEqual(different.picks.map(({ question }) => question.id));
  });

  it('selects from a 1,000-question pool in under 50 ms', () => {
    const pool = makePool(334, 3);
    const start = performance.now();
    const result = selectSyntaxDrillQuestions(makeInput(pool, { size: 30 }, {}, 1001));
    expect(result.picks).toHaveLength(30);
    expect(performance.now() - start).toBeLessThan(50);
  });

  it('derives cycle appearance counts from existing session history without storing them', () => {
    expect(getSyntaxCycleAppearanceCounts([
      { questionIds: ['a', 'a', 'removed'] },
      { questionIds: ['b', 'a'] },
      { questionIds: ['b'] },
    ], ['a', 'b'])).toEqual({ b: 1 });
    expect(getSyntaxCycleAppearanceCounts([], [])).toEqual({});
    expect(getSyntaxPriorityFromStars(0)).toBe(0);
    expect(getSyntaxPriorityFromStars(5)).toBe(2);
    expect(getSyntaxPriorityFromStars(8)).toBe(0);
  });

  it('returns the exact eligible scope for selection without losing question metadata', () => {
    const pool = makePool(3, 1).map((question) => ({ ...question, bankQuestionId: question.id }));
    const eligible = getSyntaxEligibleQuestions({
      pool,
      memory: {},
      cycle: { currentCycle: 1 },
      questionStats: {},
      filters: {
        ...defaultOptions,
        topicIds: [pool[0].topicId],
        languages: [pool[0].asked === 'both' ? 'kotlin' : pool[0].asked],
      },
      now,
    });

    expect(eligible.length).toBeGreaterThan(0);
    eligible.forEach((question) => expect(question.bankQuestionId).toBe(question.id));
    expect(eligible.every((question) => question.topicId === pool[0].topicId)).toBe(true);
  });

  it('does not mutate deeply frozen inputs and reports the same coverage in dry-run and selection', () => {
    const pool = makePool();
    const memory = deepFreeze(Object.fromEntries(pool.slice(0, 3).map((question) => [
      question.id,
      record({ cycle: 1, lastSeenAt: now }),
    ])));
    const stats = deepFreeze(Object.fromEntries(pool.slice(0, 3).map((question) => [
      question.id,
      { attended: 1, correct: 1, wrong: 0, skipped: 0 },
    ])));
    const input = deepFreeze(makeInput(pool, {}, { memory, questionStats: stats }));
    const before = JSON.stringify({ memory, stats });
    const summary = getSyntaxCoverage({
      pool,
      memory,
      cycle: input.cycle,
      questionStats: stats,
      filters: input.options,
      now,
    });
    const result = selectSyntaxDrillQuestions(input);
    expect(result.diagnostics.coverage).toEqual({
      seen: summary.seen,
      total: summary.total,
      conceptsSeen: summary.conceptsSeen,
      conceptsTotal: summary.conceptsTotal,
      cycleNumber: summary.cycleNumber,
    });
    expect(JSON.stringify({ memory, stats })).toBe(before);
  });

  it('simulates 300 sessions through the real scheduler and reports coverage and spacing metrics', () => {
    const pool = makePool();
    let data = emptySmartRevisionData();
    let stats: Record<string, SyntaxQuestionStats> = {};
    let recentSessions: { questionIds: string[] }[] = [];
    const chooseRandom = seededRandom(2025);
    const learnerRandom = seededRandom(2026);
    const history: { questionIds: string[] }[] = [];
    const appearanceSessions = new Map<string, number[]>();
    const appearancesPerCycle = new Map<number, Map<string, number>>();
    const coverageAt = new Map<number, number>();
    let activeCycle = 1;
    let importanceThreePicks = 0;
    let dueWeakPicks = 0;

    for (let session = 1; session <= 300; session += 1) {
      const selection = selectSyntaxDrillQuestions(makeInput(pool, {}, {
        memory: data.questions,
        cycle: { currentCycle: data.currentCycle },
        questionStats: stats,
        recentSessions,
        cycleAppearanceCounts: getSyntaxCycleAppearanceCounts(history, pool.map(({ id }) => id)),
        random: chooseRandom,
        now: now + session * 24 * 60 * 60 * 1000,
      }));
      if (selection.diagnostics.coverage.cycleNumber > data.currentCycle) {
        data = { ...data, currentCycle: selection.diagnostics.coverage.cycleNumber };
      }
      activeCycle = data.currentCycle;
      const cycleAppearances = appearancesPerCycle.get(activeCycle) ?? new Map<string, number>();
      const questionIds = selection.picks.map(({ question }) => question.id);
      selection.picks.forEach(({ question, bucket }) => {
        const history = appearanceSessions.get(question.id) ?? [];
        history.push(session);
        appearanceSessions.set(question.id, history);
        cycleAppearances.set(question.id, (cycleAppearances.get(question.id) ?? 0) + 1);
        if (question.importance === 3) importanceThreePicks += 1;
        if (bucket === 'due' || bucket === 'weak') dueWeakPicks += 1;
      });
      appearancesPerCycle.set(activeCycle, cycleAppearances);
      const updated = updateResults(
        data,
        stats,
        questionIds,
        `simulation-${session}`,
        (questionId) => {
          const question = pool.find((candidate) => candidate.id === questionId)!;
          return learnerRandom() < (question.importance === 3 ? 0.6 : 0.8) ? 'correct' : 'incorrect';
        },
        now + session * 24 * 60 * 60 * 1000,
      );
      data = updated.data;
      stats = updated.stats;
      recentSessions = [{ questionIds }, ...recentSessions].slice(0, 3);
      history.push({ questionIds });
      if ([10, 30, 60].includes(session)) {
        const allTimeSeen = [...appearanceSessions.values()].filter((sessions) => sessions.length > 0).length;
        coverageAt.set(session, allTimeSeen);
      }
    }

    const maxGap = Math.max(...[...appearanceSessions.values()].map((sessions) => (
      sessions.slice(1).reduce((max, session, index) => Math.max(max, session - sessions[index]), 0)
    )));
    const maxPerCycle = Math.max(...[...appearancesPerCycle.values()].flatMap((cycle) => [...cycle.values()]));
    const dueWeakShare = dueWeakPicks / (300 * 10);
    const importanceThreeShare = importanceThreePicks / (300 * 10);
    console.info('Syntax selector simulation', {
      maxGap,
      coverageAfter10: coverageAt.get(10),
      coverageAfter30: coverageAt.get(30),
      coverageAfter60: coverageAt.get(60),
      importanceThreeShare,
      dueWeakShare,
      maxPerCycle,
    });
    expect(new Set([...appearanceSessions.keys()]).size).toBe(60);
    expect(maxPerCycle).toBeLessThanOrEqual(3);
    expect(coverageAt.get(30)).toBe(60);
  });
});
