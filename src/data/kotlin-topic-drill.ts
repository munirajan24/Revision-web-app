import { interviewQuestions, type InterviewQuestion } from './interview-question-bank';
import type { MobileInterviewPrompt, MobileInterviewSession } from '../engine/mobile-interview';
import { KOTLIN_TOPIC_DRILL_MCQS, type KotlinTopicMcq } from './kotlin-topic-drill-questions';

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

export interface KotlinTopicDrillMapping {
  sourceQuestion: InterviewQuestion;
  sourceQuestionId: string;
  sourceDisplayId: string;
  drillQuestionId: string;
  topicId: string;
  topicTitle: string;
  mcq: KotlinTopicMcq;
}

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

export const kotlinTopicDrillMappings: KotlinTopicDrillMapping[] = KOTLIN_TOPIC_DRILL_TOPICS.flatMap((topic) => {
  const sourceQuestions = sourceQuestionsByTopic.get(topic.id) ?? [];
  const mcqs = mcqsByTopic.get(topic.id) ?? [];
  const mcqOrder = mcqOrderByTopic[topic.id];
  if (sourceQuestions.length !== mcqs.length || sourceQuestions.length !== mcqOrder?.length) {
    throw new Error(
      `Kotlin topic drill ${topic.id} has ${sourceQuestions.length} source questions, ${mcqs.length} MCQs, and ${mcqOrder?.length ?? 0} source mappings.`,
    );
  }
  if (new Set(mcqOrder).size !== mcqOrder.length || mcqOrder.some((index) => !mcqs[index])) {
    throw new Error(`Kotlin topic drill ${topic.id} has invalid or duplicate MCQ ordering.`);
  }
  return sourceQuestions.map((sourceQuestion, index) => ({
    sourceQuestion,
    sourceQuestionId: sourceQuestion.id,
    sourceDisplayId: sourceQuestion.displayId ?? sourceQuestion.id,
    drillQuestionId: `kotlin-topic-drill:${sourceQuestion.id}`,
    topicId: topic.id,
    topicTitle: topic.title,
    mcq: mcqs[mcqOrder[index]],
  }));
});

if (kotlinTopicDrillMappings.length === 0) {
  throw new Error('Kotlin topic drill has no source questions.');
}

export function buildKotlinTopicDrillPrompts(topicIds: readonly string[] = KOTLIN_TOPIC_DRILL_TOPICS.map(({ id }) => id)): MobileInterviewPrompt[] {
  const selectedTopicIds = new Set(topicIds);
  return kotlinTopicDrillMappings
    .filter((mapping) => selectedTopicIds.has(mapping.topicId))
    .map((mapping) => ({
      id: mapping.drillQuestionId,
      checklistId: `kotlin-topic-drill:${mapping.topicId}`,
      checklistTitle: KOTLIN_TOPIC_DRILL_TITLE,
      sectionId: `kotlin-topic-drill:${mapping.topicId}`,
      sectionTitle: mapping.topicTitle,
      text: mapping.mcq.stem,
      referenceItems: [],
      answered: false,
      skipped: false,
      important: mapping.mcq.important,
      referenceRevealed: false,
      note: '',
      kind: 'mcq',
      options: mapping.mcq.options,
      correctOptionId: mapping.mcq.correctOptionId,
    }));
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
      && savedPrompt.text === currentPrompt.text
      && savedPrompt.correctOptionId === currentPrompt.correctOptionId
      && savedPrompt.explanation === currentPrompt.explanation
      && JSON.stringify(savedPrompt.options) === JSON.stringify(currentPrompt.options);
    return {
      ...currentPrompt,
      important: hasCurrentMcqContent ? savedPrompt.important : currentPrompt.important,
      note: savedPrompt.note || savedPrompt.answerText || '',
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
  }
  const isCurrentMcqSession = session.prompts.every((savedPrompt, index) => {
    const currentPrompt = prompts[index];
    return savedPrompt.kind === 'mcq'
      && savedPrompt.text === currentPrompt.text
      && savedPrompt.correctOptionId === currentPrompt.correctOptionId
      && savedPrompt.explanation === currentPrompt.explanation
      && JSON.stringify(savedPrompt.options) === JSON.stringify(currentPrompt.options);
  }) && session.prompts.length === prompts.length;
  if (isCurrentMcqSession) return session;

  return {
    ...session,
    status: 'paused',
    activeIndex: 0,
    untimed: true,
    prompts,
  };
}
