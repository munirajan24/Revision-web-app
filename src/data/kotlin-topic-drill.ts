import { interviewQuestions, type InterviewQuestion } from './interview-question-bank';
import type { MobileInterviewPrompt, MobileInterviewSession } from '../engine/mobile-interview';
import {
  KOTLIN_TOPIC_DRILL_MATCHING_QUESTIONS,
  KOTLIN_TOPIC_DRILL_MCQS,
  type KotlinTopicMatchingDefinition,
  type KotlinTopicMcq,
} from './kotlin-topic-drill-questions';
import type { MobileInterviewMatchingQuestion } from '../engine/mobile-interview';

export const KOTLIN_TOPIC_DRILL_TITLE = 'Kotlin Topic Drill';

export interface KotlinTopicDrillTopic {
  id: string;
  title: string;
}

export const KOTLIN_TOPIC_DRILL_TOPICS: KotlinTopicDrillTopic[] = [
  { id: 'kotlin-basics', title: 'Kotlin - Basics' },
  { id: 'coroutines', title: 'Coroutines' },
  { id: 'kotlin-advanced', title: 'Kotlin - Advanced' },
  { id: 'kotlin-collections', title: 'Kotlin - Collections' },
  { id: 'generics-questions', title: 'Generics Questions' },
  { id: 'solid-principles', title: 'Kotlin - SOLID Principles' },
];

interface KotlinTopicDrillMappingBase {
  sourceQuestion: InterviewQuestion;
  sourceQuestionId: string;
  sourceDisplayId: string;
  drillQuestionId: string;
  topicId: string;
  topicTitle: string;
}

export type KotlinTopicDrillMapping = KotlinTopicDrillMappingBase & (
  | { kind: 'mcq'; mcq: KotlinTopicMcq; matchingQuestion?: never }
  | { kind: 'matching'; mcq?: never; matchingQuestion: MobileInterviewMatchingQuestion }
);

const topicByTitle = new Map(KOTLIN_TOPIC_DRILL_TOPICS.map((topic) => [topic.title.toLowerCase(), topic]));
const topicIds = new Set(KOTLIN_TOPIC_DRILL_TOPICS.map((topic) => topic.id));
const mcqOrderByTopic: Record<string, number[]> = {
  'kotlin-basics': [
     0, 3, 4, 2, 54, 5, 6, 7, 8, 1, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 9, 24, 25, 26,
    27, 28, 29, 30, 31, 32, 33, 34, 35, 55, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51,
    52, 53,
  ],
  coroutines: Array.from({ length: 28 }, (_, index) => index),
  'kotlin-advanced': Array.from({ length: 8 }, (_, index) => index),
  'kotlin-collections': Array.from({ length: 22 }, (_, index) => index),
  'generics-questions': [0],
  'solid-principles': Array.from({ length: 16 }, (_, index) => index),
};
const sourceQuestionsByTopic = new Map<string, InterviewQuestion[]>();
const mcqsByTopic = new Map<string, KotlinTopicMcq[]>();
const supplementalSolidQuestionIds = new Set([
  'kotlin-topic-drill:kotlin-solid-match-s',
  'kotlin-topic-drill:kotlin-solid-match-o',
  'kotlin-topic-drill:kotlin-solid-match-l',
  'kotlin-topic-drill:kotlin-solid-match-i',
  'kotlin-topic-drill:kotlin-solid-match-d',
  'kotlin-topic-drill:kotlin-solid-principles-match',
]);
const supplementalSolidQuestions: InterviewQuestion[] = [
  {
    id: 'kotlin-solid-match-s',
    displayId: 'K127',
    categoryId: 'kotlin',
    category: 'Kotlin',
    section: 'Kotlin / Kotlin - SOLID Principles',
    prompt: 'Remember the S in SOLID.',
    answerMarkdown: 'Separate responsibilities — One reason to change.',
    hasAnswer: true,
    hasAddedAnswer: false,
    hasAdditionalNotes: false,
  },
  {
    id: 'kotlin-solid-match-o',
    displayId: 'K128',
    categoryId: 'kotlin',
    category: 'Kotlin',
    section: 'Kotlin / Kotlin - SOLID Principles',
    prompt: 'Remember the O in SOLID.',
    answerMarkdown: "Extend, don't modify — Add functionality safely.",
    hasAnswer: true,
    hasAddedAnswer: false,
    hasAdditionalNotes: false,
  },
  {
    id: 'kotlin-solid-match-l',
    displayId: 'K129',
    categoryId: 'kotlin',
    category: 'Kotlin',
    section: 'Kotlin / Kotlin - SOLID Principles',
    prompt: 'Remember the L in SOLID.',
    answerMarkdown: "Replace, don't break — Respect the parent contract.",
    hasAnswer: true,
    hasAddedAnswer: false,
    hasAdditionalNotes: false,
  },
  {
    id: 'kotlin-solid-match-i',
    displayId: 'K130',
    categoryId: 'kotlin',
    category: 'Kotlin',
    section: 'Kotlin / Kotlin - SOLID Principles',
    prompt: 'Remember the I in SOLID.',
    answerMarkdown: 'Keep interfaces small — Only depend on what you need.',
    hasAnswer: true,
    hasAddedAnswer: false,
    hasAdditionalNotes: false,
  },
  {
    id: 'kotlin-solid-match-d',
    displayId: 'K131',
    categoryId: 'kotlin',
    category: 'Kotlin',
    section: 'Kotlin / Kotlin - SOLID Principles',
    prompt: 'Remember the D in SOLID.',
    answerMarkdown: 'Depend on abstractions — Interface instead of implementation.',
    hasAnswer: true,
    hasAddedAnswer: false,
    hasAdditionalNotes: false,
  },
  {
    id: 'kotlin-solid-principles-match',
    displayId: 'K132',
    categoryId: 'kotlin',
    category: 'Kotlin',
    section: 'Kotlin / Kotlin - SOLID Principles',
    prompt: 'Match each SOLID principle with its correct meaning.',
    answerMarkdown: 'S — Separate responsibilities; O — Extend, don’t modify; L — Replace, don’t break; I — Keep interfaces small; D — Depend on abstractions.',
    hasAnswer: true,
    hasAddedAnswer: false,
    hasAdditionalNotes: false,
  },
];

for (const sourceQuestion of interviewQuestions.filter((question) => question.categoryId === 'kotlin')) {
  const topicTitle = sourceQuestion.section?.split(' / ').slice(1).join(' / ').trim() ?? '';
  const topic = topicByTitle.get(topicTitle.toLowerCase());
  if (!topic) {
    throw new Error(`Kotlin topic drill has no topic mapping for source question ${sourceQuestion.id}.`);
  }
  if (!sourceQuestion.hasAnswer) {
    throw new Error(`Kotlin topic drill source question ${sourceQuestion.id} has no answer.`);
  }
  sourceQuestionsByTopic.set(topic.id, [...(sourceQuestionsByTopic.get(topic.id) ?? []), sourceQuestion]);
}

sourceQuestionsByTopic.set('solid-principles', [
  ...(sourceQuestionsByTopic.get('solid-principles') ?? []),
  ...supplementalSolidQuestions,
]);

for (const mcq of KOTLIN_TOPIC_DRILL_MCQS) {
  if (!topicIds.has(mcq.topicId)) {
    throw new Error(`Kotlin topic drill MCQ has an unknown topic: ${mcq.topicId}.`);
  }
  mcqsByTopic.set(mcq.topicId, [...(mcqsByTopic.get(mcq.topicId) ?? []), mcq]);
}

const matchingQuestionsByTopic = new Map<string, KotlinTopicMatchingDefinition[]>();
for (const matchingQuestion of KOTLIN_TOPIC_DRILL_MATCHING_QUESTIONS) {
  if (!topicIds.has(matchingQuestion.topicId)) {
    throw new Error(`Kotlin topic drill matching question has an unknown topic: ${matchingQuestion.topicId}.`);
  }
  matchingQuestionsByTopic.set(matchingQuestion.topicId, [
    ...(matchingQuestionsByTopic.get(matchingQuestion.topicId) ?? []),
    matchingQuestion,
  ]);
}

export const kotlinTopicDrillMappings: KotlinTopicDrillMapping[] = KOTLIN_TOPIC_DRILL_TOPICS.flatMap((topic) => {
  const sourceQuestions = sourceQuestionsByTopic.get(topic.id) ?? [];
  const mcqs = mcqsByTopic.get(topic.id) ?? [];
  const matchingQuestions = matchingQuestionsByTopic.get(topic.id) ?? [];
  const matchingSourceIds = new Set(matchingQuestions.map(({ sourceQuestionId }) => sourceQuestionId));
  const mcqSourceQuestions = sourceQuestions.filter((question) => !matchingSourceIds.has(question.id));
  const mcqOrder = mcqOrderByTopic[topic.id];
  if (mcqSourceQuestions.length !== mcqs.length || mcqSourceQuestions.length !== mcqOrder?.length
    || sourceQuestions.length !== mcqSourceQuestions.length + matchingQuestions.length) {
    throw new Error(
      `Kotlin topic drill ${topic.id} has ${sourceQuestions.length} source questions, ${mcqs.length} MCQs, ${matchingQuestions.length} matching questions, and ${mcqOrder?.length ?? 0} MCQ mappings.`,
    );
  }
  if (new Set(mcqOrder).size !== mcqOrder.length || mcqOrder.some((index) => !mcqs[index])) {
    throw new Error(`Kotlin topic drill ${topic.id} has invalid or duplicate MCQ ordering.`);
  }
  const mcqMappings = mcqSourceQuestions.map((sourceQuestion, index) => ({
    kind: 'mcq' as const,
    sourceQuestion,
    sourceQuestionId: sourceQuestion.id,
    sourceDisplayId: sourceQuestion.displayId ?? sourceQuestion.id,
    drillQuestionId: `kotlin-topic-drill:${sourceQuestion.id}`,
    topicId: topic.id,
    topicTitle: topic.title,
    mcq: mcqs[mcqOrder[index]],
  }));
  const matchingMappings = matchingQuestions.map((definition) => {
    const sourceQuestion = sourceQuestions.find(({ id }) => id === definition.sourceQuestionId);
    if (!sourceQuestion) {
      throw new Error(`Kotlin matching question ${definition.sourceQuestionId} has no source record.`);
    }
    return {
      kind: 'matching' as const,
      sourceQuestion,
      sourceQuestionId: sourceQuestion.id,
      sourceDisplayId: sourceQuestion.displayId ?? sourceQuestion.id,
      drillQuestionId: `kotlin-topic-drill:${sourceQuestion.id}`,
      topicId: topic.id,
      topicTitle: topic.title,
      matchingQuestion: definition.matchingQuestion,
    };
  });
  return [...mcqMappings, ...matchingMappings];
});

if (kotlinTopicDrillMappings.length === 0) {
  throw new Error('Kotlin topic drill has no source questions.');
}

export function buildKotlinTopicDrillPrompts(topicIds: readonly string[] = KOTLIN_TOPIC_DRILL_TOPICS.map(({ id }) => id)): MobileInterviewPrompt[] {
  const selectedTopicIds = new Set(topicIds);
  const prompts = kotlinTopicDrillMappings
    .filter((mapping) => selectedTopicIds.has(mapping.topicId))
    .map((mapping): MobileInterviewPrompt => ({
      id: mapping.drillQuestionId,
      checklistId: `kotlin-topic-drill:${mapping.topicId}`,
      checklistTitle: KOTLIN_TOPIC_DRILL_TITLE,
      sectionId: `kotlin-topic-drill:${mapping.topicId}`,
      sectionTitle: mapping.topicTitle,
      text: mapping.kind === 'matching' ? mapping.sourceQuestion.prompt : mapping.mcq.stem,
      referenceItems: [],
      answered: false,
      skipped: false,
      important: mapping.kind === 'matching' ? true : mapping.mcq.important,
      referenceRevealed: false,
      note: '',
      kind: mapping.kind,
      ...(mapping.kind === 'matching'
        ? {
            matchingQuestion: {
              leftItems: mapping.matchingQuestion.leftItems.map((item) => ({ ...item })),
              rightItems: mapping.matchingQuestion.rightItems.map((item) => ({ ...item })),
              correctMatches: { ...mapping.matchingQuestion.correctMatches },
            },
            matchingRightOrder: mapping.matchingQuestion.rightItems.map(({ id }) => id),
            matchingSelections: {},
            matchingSubmitted: false,
          }
        : {
            options: mapping.mcq.options,
            correctOptionId: mapping.mcq.correctOptionId,
          }),
    }));
  const matchingIndex = prompts.findIndex((prompt) => prompt.kind === 'matching');
  if (!selectedTopicIds.has('solid-principles') || matchingIndex <= 0) return prompts;
  return [prompts[matchingIndex], ...prompts.slice(0, matchingIndex), ...prompts.slice(matchingIndex + 1)];
}

export function migrateKotlinTopicDrillSession(session: MobileInterviewSession): MobileInterviewSession {
  if (session.mode !== 'topic-drill') return session;

  const currentPrompts = new Map(buildKotlinTopicDrillPrompts().map((prompt) => [prompt.id, prompt]));
  const savedPromptIds = new Set(session.prompts.map((prompt) => prompt.id));
  const solidBasePromptIds = [...currentPrompts.values()]
    .filter((prompt) => prompt.checklistId === 'kotlin-topic-drill:solid-principles')
    .filter((prompt) => !supplementalSolidQuestionIds.has(prompt.id))
    .map((prompt) => prompt.id);
  const includesAllOriginalSolidQuestions = solidBasePromptIds.every((id) => savedPromptIds.has(id));
  const prompts = session.prompts.map((savedPrompt) => {
    const currentPrompt = currentPrompts.get(savedPrompt.id);
    if (!currentPrompt) {
      throw new Error(`Saved Kotlin topic drill prompt ${savedPrompt.id} has no current MCQ mapping.`);
    }
    const hasCurrentMcqContent = savedPrompt.kind === 'mcq'
      && currentPrompt.kind === 'mcq'
      && savedPrompt.text === currentPrompt.text
      && savedPrompt.correctOptionId === currentPrompt.correctOptionId
      && savedPrompt.explanation === currentPrompt.explanation
      && JSON.stringify(savedPrompt.options) === JSON.stringify(currentPrompt.options);
    const hasCurrentMatchingContent = savedPrompt.kind === 'matching'
      && currentPrompt.kind === 'matching'
      && savedPrompt.text === currentPrompt.text
      && JSON.stringify(savedPrompt.matchingQuestion) === JSON.stringify(currentPrompt.matchingQuestion);
    return {
      ...currentPrompt,
      important: hasCurrentMcqContent || hasCurrentMatchingContent ? savedPrompt.important : currentPrompt.important,
      note: savedPrompt.note || savedPrompt.answerText || '',
      ...(hasCurrentMatchingContent ? {
        answered: savedPrompt.answered,
        skipped: savedPrompt.skipped,
        answerResult: savedPrompt.answerResult,
        matchingRightOrder: savedPrompt.matchingRightOrder ?? currentPrompt.matchingRightOrder,
        matchingSelections: savedPrompt.matchingSelections ?? {},
        matchingActiveLeftId: savedPrompt.matchingActiveLeftId,
        matchingSubmitted: savedPrompt.matchingSubmitted ?? false,
        matchingScore: savedPrompt.matchingScore,
      } : {}),
      timeLimitSeconds: 0,
      remainingSeconds: 0,
      timeExpired: false,
    };
  });
  if (includesAllOriginalSolidQuestions) {
    [...currentPrompts.values()].forEach((prompt) => {
      if (supplementalSolidQuestionIds.has(prompt.id) && !savedPromptIds.has(prompt.id)) {
        prompts.push({
          ...prompt,
          timeLimitSeconds: 0,
          remainingSeconds: 0,
          timeExpired: false,
        });
      }
    });
    const matchingIndex = prompts.findIndex((prompt) => prompt.kind === 'matching');
    if (matchingIndex > 0) {
      prompts.unshift(...prompts.splice(matchingIndex, 1));
    }
  }
  const isCurrentDrillSession = session.prompts.every((savedPrompt, index) => {
    const currentPrompt = prompts[index];
    return savedPrompt.kind === currentPrompt.kind
      && savedPrompt.text === currentPrompt.text
      && (savedPrompt.kind === 'mcq' && currentPrompt.kind === 'mcq'
        ? savedPrompt.correctOptionId === currentPrompt.correctOptionId
          && savedPrompt.explanation === currentPrompt.explanation
          && JSON.stringify(savedPrompt.options) === JSON.stringify(currentPrompt.options)
        : savedPrompt.kind === 'matching' && currentPrompt.kind === 'matching'
          && JSON.stringify(savedPrompt.matchingQuestion) === JSON.stringify(currentPrompt.matchingQuestion));
  }) && session.prompts.length === prompts.length;
  if (isCurrentDrillSession) return session;

  return {
    ...session,
    status: 'paused',
    activeIndex: 0,
    untimed: true,
    prompts,
  };
}
