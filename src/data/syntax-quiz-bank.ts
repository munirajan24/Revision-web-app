import { buildSyntaxAnswerCard } from './syntax-quiz-answer-card';
import { coreSyntaxQuestions } from './syntax-quiz-authored';
import { additionalSyntaxQuestions } from './syntax-quiz-additional-authored';
import { normalizeSyntaxAnswer } from './syntax-quiz-normalize';
import { getSyntaxReturnType, syntaxReference, type SyntaxReferenceLanguage } from './syntax-reference';
import type { MobileBankQuestion } from './mobile-interview-bank';
import type { MobileInterviewQuestionStats } from '../engine/mobile-interview';
import type { Lang, SyntaxQuestion, SyntaxQuestionType } from './syntax-quiz-types';

const syntaxSetId = 'syntax-drill';
const syntaxSetTitle = 'Syntax Drill';

export const authoredSyntaxQuestions: SyntaxQuestion[] = [
  ...coreSyntaxQuestions,
  ...additionalSyntaxQuestions,
];

export const syntaxGroupMnemonics: Record<string, Record<SyntaxReferenceLanguage, string>> = {
  'data-access': {
    kotlin: 'Kotlin String and collection sizes are properties; Java String and collection sizes are methods, but Java array length is a field.',
    java: 'Remember the Java split: String.length(), collection.size(), array.length.',
  },
  iteration: {
    kotlin: 'Kotlin uses `in`; `0..last` includes the end, while `0 until size` excludes it.',
    java: 'Enhanced for visits values; use an indexed loop when you need positions.',
  },
  collections: {
    kotlin: 'Kotlin collection transforms read like verbs: filter, map, sorted.',
    java: 'Java stream chains start with stream(), then filter/map, then a terminal operation.',
  },
  'everyday-syntax': {
    kotlin: '`val` stays assigned; `var` can be reassigned. Function types look like `(Inputs) -> Output`.',
    java: 'Java declares the type; use functional interfaces such as IntBinaryOperator for lambda parameters.',
  },
  strings: {
    kotlin: 'Kotlin `==` compares String contents; `length` is a property.',
    java: 'Java uses `equals()` for String contents; `length()` is a method.',
  },
};

export interface SyntaxQuizFilterOptions {
  language: Lang | 'both';
  topicIds: string[];
  includeAndroidSamples: boolean;
  onlyTraps: boolean;
  onlyMistakes: boolean;
  questionStats: Record<string, MobileInterviewQuestionStats>;
}

export interface SyntaxQuizStageOptions {
  questionStats?: Record<string, MobileInterviewQuestionStats>;
}

const syntaxQuestionsById = new Map(authoredSyntaxQuestions.map((question) => [question.id, question]));

export function getSyntaxQuestionById(id: string): SyntaxQuestion | undefined {
  return syntaxQuestionsById.get(id);
}

export function getSyntaxQuizBank(): MobileBankQuestion[] {
  return authoredSyntaxQuestions.map(toMobileBankQuestion);
}

export function filterSyntaxQuizQuestions(
  questions: MobileBankQuestion[],
  filters: SyntaxQuizFilterOptions,
): MobileBankQuestion[] {
  return questions.filter((question) => {
    const syntax = question.syntaxPractice;
    if (!syntax) return false;
    const authored = getSyntaxQuestionById(question.id);
    if (syntax.type === 'android-code') {
      if (!filters.includeAndroidSamples || filters.language === 'java' || filters.onlyTraps) return false;
    } else {
      if (!authored || !filters.topicIds.includes(authored.topicId)) return false;
      if (authored.asked === 'both' ? filters.language !== 'both' : filters.language !== 'both' && authored.asked !== filters.language) {
        return false;
      }
      if (filters.onlyTraps && !authored.trap) return false;
    }
    if (filters.onlyMistakes) {
      const stats = filters.questionStats[question.id];
      if (!stats || stats.wrong === 0 || stats.wrong < stats.correct) return false;
    }
    return true;
  });
}

export function getSyntaxStageSize(
  questions: readonly {
    id: string;
    syntaxPractice?: { type?: string; conceptId?: string };
  }[],
): number {
  const concepts = new Set(questions.map(getConceptKey));
  return Math.max(1, Math.min(5, concepts.size));
}

export function buildSyntaxQuizRound(
  questions: MobileBankQuestion[],
  count: number,
  options: SyntaxQuizStageOptions = {},
): MobileBankQuestion[] {
  const pending = questions.map((question, index) => ({
    question,
    index,
    priority: getQuestionPriority(question, options.questionStats),
    conceptKey: getConceptKey(question),
    type: getQuestionType(question),
  }));
  const stageSize = getSyntaxStageSize(questions);
  const result: MobileBankQuestion[] = [];

  while (pending.length > 0 && result.length < count) {
    const stage: typeof pending = [];
    const concepts = new Set<string>();
    const types = new Set<SyntaxQuestionType | 'android-code'>();

    while (stage.length < stageSize && result.length + stage.length < count) {
      const eligible = pending.filter((candidate) => !concepts.has(candidate.conceptKey));
      if (eligible.length === 0) break;
      const unseenTypes = eligible.filter((candidate) => !types.has(candidate.type));
      const candidates = unseenTypes.length > 0 ? unseenTypes : eligible;
      candidates.sort((first, second) => first.priority - second.priority || first.index - second.index);
      const [next] = candidates;
      pending.splice(pending.indexOf(next), 1);
      stage.push(next);
      concepts.add(next.conceptKey);
      types.add(next.type);
    }

    if (stage.length === 0) break;
    result.push(...stage.map(({ question }) => question));
  }

  return result;
}

export function validateSyntaxQuestionBank(
  questions: readonly SyntaxQuestion[],
  requiredConceptIds: readonly string[] = [],
): string[] {
  const issues: string[] = [];
  const ids = new Set<string>();
  const questionsByConcept = new Map<string, SyntaxQuestion[]>();
  const concepts = new Map(syntaxReference.flatMap((section) => section.concepts.map((concept) => [
    concept.id,
    { topicId: section.id, concept },
  ])));

  for (const question of questions) {
    if (ids.has(question.id)) issues.push(`${question.id}: duplicate question ID.`);
    ids.add(question.id);
    if (![1, 2, 3].includes(question.importance)) {
      issues.push(`${question.id}: importance must be 1, 2, or 3.`);
    }
    const idPattern = new RegExp(`^syntax:${escapeRegExp(question.topicId)}:${escapeRegExp(question.conceptId)}:(kotlin|java|both):\\d{2}$`);
    if (!idPattern.test(question.id)) issues.push(`${question.id}: ID does not match the stable syntax-question format.`);
    if (question.stem.length > 160) issues.push(`${question.id}: stem exceeds 160 characters.`);
    if (!question.remember.trim()) issues.push(`${question.id}: remember tip is empty.`);
    if (question.snippet && question.snippet.code.split(/\r?\n/).length > 8) {
      issues.push(`${question.id}: snippet exceeds eight lines.`);
    }
    if (question.asked === 'both' && question.type !== 'translate') {
      issues.push(`${question.id}: asked=both is only allowed for translate questions.`);
    }
    const referenceConcept = concepts.get(question.conceptId);
    if (!referenceConcept || referenceConcept.topicId !== question.topicId) {
      issues.push(`${question.id}: topic/concept does not exist in syntax-reference.ts.`);
    } else {
      if (question.referenceRows.length === 0) issues.push(`${question.id}: at least one reference row is required.`);
      const seenReferences = new Set<string>();
      for (const reference of question.referenceRows) {
        const key = `${reference.language}:${reference.rowIndex}`;
        if (seenReferences.has(key)) issues.push(`${question.id}: duplicate reference row ${key}.`);
        seenReferences.add(key);
        if (!referenceConcept.concept.rows[reference.language][reference.rowIndex]) {
          issues.push(`${question.id}: missing ${reference.language} reference row ${reference.rowIndex}.`);
        }
      }
    }

    const conceptQuestions = questionsByConcept.get(question.conceptId) ?? [];
    conceptQuestions.push(question);
    questionsByConcept.set(question.conceptId, conceptQuestions);

    validateMcq(question, issues);
  }

  for (const conceptId of requiredConceptIds) {
    const conceptQuestions = questionsByConcept.get(conceptId) ?? [];
    if (conceptQuestions.length < 4) {
      issues.push(`${conceptId}: expected at least four questions, found ${conceptQuestions.length}.`);
    }
    if (new Set(conceptQuestions.map((question) => question.type)).size < 2) {
      issues.push(`${conceptId}: expected at least two distinct question types.`);
    }
  }

  return issues;
}

function validateMcq(question: SyntaxQuestion, issues: string[]): void {
  if (question.options.length !== 4) issues.push(`${question.id}: MCQ must have exactly four options.`);
  const optionIds = question.options.map((option) => option.id);
  const optionTexts = question.options.map((option) => normalizeSyntaxAnswer(option.text));
  if (new Set(optionIds).size !== optionIds.length) issues.push(`${question.id}: option IDs must be unique.`);
  if (new Set(optionTexts).size !== optionTexts.length) issues.push(`${question.id}: option texts must be unique.`);
  if (question.options.filter((option) => option.id === question.correctOptionId).length !== 1) {
    issues.push(`${question.id}: correctOptionId must identify exactly one option.`);
  }
  const correctRoleOptions = question.options.filter((option) => option.role === 'correct');
  if (correctRoleOptions.length !== 1 || correctRoleOptions[0]?.id !== question.correctOptionId) {
    issues.push(`${question.id}: exactly the correctOptionId must have the correct role.`);
  }
  for (const [index, text] of question.options.map((option) => option.text.trim()).entries()) {
    if (text.length < 4) continue;
    const standaloneAnswer = new RegExp(`(?:^|\\s)${escapeRegExp(text)}(?:$|\\s)`);
    if (question.options.some((option, otherIndex) => (
      otherIndex !== index && standaloneAnswer.test(option.text.trim())
    ))) {
      issues.push(`${question.id}: an option contains another option's full answer text.`);
      break;
    }
  }
  question.options.forEach((option) => {
    if (!option.why.trim() || option.why.includes('\n')) issues.push(`${question.id}/${option.id}: option why must be a non-empty single line.`);
    if (option.text.length > 60) issues.push(`${question.id}/${option.id}: option text exceeds 60 characters.`);
    if ((question.type === 'chooseTool' || question.type === 'spotBug' || question.type === 'translate')
      && option.validIn === undefined) {
      issues.push(`${question.id}/${option.id}: syntax-choice option must define validIn.`);
    }
  });

  if (question.type === 'chooseTool' || question.type === 'translate') {
    const targetLanguage = question.asked === 'both'
      ? question.snippet?.language === 'kotlin' ? 'java' : 'kotlin'
      : question.asked;
    const validOptions = question.options.filter((option) => option.validIn?.includes(targetLanguage));
    if (question.style === 'idiomatic' && !/idiomatic/i.test(question.stem)) {
      issues.push(`${question.id}: idiomatic style must be stated in the stem.`);
    }
    if ((question.style === 'idiomatic' && validOptions.length < 2)
      || (question.style !== 'idiomatic' && validOptions.length !== 1)) {
      issues.push(`${question.id}: exactly one option must be valid in the asked language.`);
    }
    if (question.style === 'idiomatic'
      ? !validOptions.some((option) => option.id === question.correctOptionId)
      : validOptions[0]?.id !== question.correctOptionId) {
      issues.push(`${question.id}: the only valid syntax option must be the correct option.`);
    }
  }
  if (question.type === 'spotBug') {
    const targetLanguage = question.asked === 'both'
      ? question.snippet?.language === 'kotlin' ? 'java' : 'kotlin'
      : question.asked;
    const invalidOptions = question.options.filter((option) => !option.validIn?.includes(targetLanguage));
    if (invalidOptions.length !== 1 || invalidOptions[0]?.id !== question.correctOptionId) {
      issues.push(`${question.id}: spotBug must have exactly one option invalid in the asked language.`);
    }
  }
  if (question.type === 'translate') {
    const requiredLanguages = question.asked === 'both'
      ? ['kotlin', 'java']
      : [question.asked];
    if (!requiredLanguages.every((language) => question.referenceRows.some((row) => row.language === language))) {
      issues.push(`${question.id}: translation answer must reference its target language row.`);
    }
  }
}

function toMobileBankQuestion(question: SyntaxQuestion): MobileBankQuestion {
  const card = buildSyntaxAnswerCard(question);
  const section = syntaxReference.find((candidate) => candidate.id === question.topicId);
  const concept = section?.concepts.find((candidate) => candidate.id === question.conceptId);
  if (!section || !concept) {
    throw new Error(`Syntax question ${question.id} refers to an unknown topic or concept.`);
  }
  const preferredLanguage = question.asked === 'both' ? 'kotlin' : question.asked;
  const preferredRow = card.referenceRows.find((row) => row.language === preferredLanguage) ?? card.referenceRows[0];
  const answer = [
    `Answer: ${card.correctAnswer.text}`,
    ...card.referenceRows.map((row) => (
      `${row.language === 'kotlin' ? 'Kotlin' : 'Java'} · ${row.useCase}: ${row.syntax}\nExample: ${row.example}`
    )),
    `Remember: ${card.remember}`,
  ].join('\n\n');

  return {
    id: question.id,
    setId: syntaxSetId,
    setTitle: syntaxSetTitle,
    sectionId: `syntax:${section.id}`,
    sectionTitle: section.title,
    source: 'Complete Revision',
    text: question.stem,
    answer,
    kind: 'mcq',
    ...(question.snippet ? { starterCode: question.snippet.code } : {}),
    options: question.options.map(({ id, text }) => ({ id, text })),
    correctOptionId: question.correctOptionId,
    explanation: question.remember,
    syntaxPractice: {
      type: 'mcq',
      language: question.type === 'translate' ? 'both' : question.asked,
      sectionId: section.id,
      conceptId: concept.id,
      conceptTitle: concept.title,
      ...(preferredRow ? {
        rowIndex: preferredRow.rowIndex,
        useCase: preferredRow.useCase,
        syntax: preferredRow.syntax,
        example: preferredRow.example,
        ...(preferredRow.returnType !== 'Not specified' ? { returnType: preferredRow.returnType } : {}),
      } : {}),
      memoryTip: question.remember,
      isTrap: question.trap ?? false,
    },
  };
}

function getConceptKey(question: { id: string; syntaxPractice?: { type?: string; conceptId?: string } }): string {
  const syntax = question.syntaxPractice;
  if (syntax?.conceptId) return syntax.conceptId;
  if (syntax?.type === 'android-code') return `android:${question.id}`;
  return getSyntaxQuestionById(question.id)?.conceptId ?? question.id;
}

function getQuestionType(question: MobileBankQuestion): SyntaxQuestionType | 'android-code' {
  if (question.syntaxPractice?.type === 'android-code') return 'android-code';
  return getSyntaxQuestionById(question.id)?.type ?? 'chooseTool';
}

function getQuestionPriority(
  question: MobileBankQuestion,
  stats: Record<string, MobileInterviewQuestionStats> | undefined,
): number {
  const questionStats = stats?.[question.id];
  if (questionStats && questionStats.wrong > 0 && questionStats.wrong >= questionStats.correct) return 0;
  if (!questionStats || questionStats.attended === 0) return 1;
  return 2;
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
