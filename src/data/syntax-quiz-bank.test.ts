import { describe, expect, it } from 'vitest';
import type { MobileBankQuestion } from './mobile-interview-bank';
import { buildSyntaxAnswerCard } from './syntax-quiz-answer-card';
import { getAndroidSyntaxSampleBank } from './android-syntax-samples';
import {
  buildSyntaxQuizRound,
  filterSyntaxQuizQuestions,
  getSyntaxQuizBank,
  getSyntaxStageSize,
  validateSyntaxQuestionBank,
} from './syntax-quiz-bank';
import { authoredSyntaxQuestions } from './syntax-quiz-authored';
import { syntaxReference } from './syntax-reference';
import type { SyntaxMcq } from './syntax-quiz-types';

const coreAndCollectionConceptIds = syntaxReference
  .filter((section) => section.id === 'data-access' || section.id === 'collections')
  .flatMap((section) => section.concepts.map((concept) => concept.id));

const translation: SyntaxMcq = {
  id: 'syntax:data-access:length-and-size:java:01',
  type: 'translate',
  conceptId: 'length-and-size',
  topicId: 'data-access',
  asked: 'java',
  difficulty: 'easy',
  stem: 'Translate the Kotlin String length expression to Java.',
  snippet: { language: 'kotlin', code: 'val count = input.length' },
  remember: 'Kotlin reads String length as a property; Java calls length().',
  referenceRows: [
    { language: 'kotlin', rowIndex: 0 },
    { language: 'java', rowIndex: 0 },
  ],
  options: [
    { id: 'a', text: 'input.length', isCode: true, role: 'otherLanguageTwin', validIn: ['kotlin'], why: 'This is Kotlin property syntax.' },
    { id: 'b', text: 'input.length()', isCode: true, role: 'correct', validIn: ['java'], why: 'Java String length is a method.' },
    { id: 'c', text: 'input.size()', isCode: true, role: 'wrongReceiver', validIn: [], why: 'String has no size method.' },
    { id: 'd', text: 'input.getLength()', isCode: true, role: 'nearMiss', validIn: [], why: 'String does not define getLength().' },
  ],
  correctOptionId: 'b',
};

function mobileQuestion(
  id: string,
  conceptId: string,
): MobileBankQuestion {
  return {
    id,
    setId: 'syntax-drill',
    setTitle: 'Syntax Drill',
    sectionId: 'syntax:data-access',
    sectionTitle: 'Core data access',
    source: 'Complete Revision',
    text: id,
    answer: '',
    kind: 'mcq',
    syntaxPractice: { type: 'mcq', language: 'kotlin', conceptId },
  };
}

describe('Syntax Drill question infrastructure', () => {
  it('validates the hand-authored Core data access and Collections bank', () => {
    expect(authoredSyntaxQuestions).toHaveLength(88);
    expect(validateSyntaxQuestionBank(authoredSyntaxQuestions, coreAndCollectionConceptIds)).toEqual([]);
    expect(authoredSyntaxQuestions.reduce<Record<string, number>>((counts, question) => {
      counts[question.type] = (counts[question.type] ?? 0) + 1;
      return counts;
    }, {})).toEqual({
      predict: 22,
      chooseTool: 35,
      spotBug: 13,
      translate: 18,
    });

    expect(authoredSyntaxQuestions.every((question) => question.options.length === 4)).toBe(true);
    expect(getSyntaxQuizBank().every((question) => question.kind === 'mcq')).toBe(true);
    expect(authoredSyntaxQuestions.filter((question) => question.trap)).toHaveLength(35);
    expect(authoredSyntaxQuestions.filter((question) => question.difficulty === 'easy')).toHaveLength(31);
    expect(authoredSyntaxQuestions.filter((question) => question.difficulty === 'medium')).toHaveLength(40);
    expect(authoredSyntaxQuestions.filter((question) => question.difficulty === 'tricky')).toHaveLength(17);
  });

  it('keeps every Android sample as a four-option MCQ with its full reference answer', () => {
    const androidQuestions = getAndroidSyntaxSampleBank();
    expect(androidQuestions).toHaveLength(12);
    androidQuestions.forEach((question) => {
      expect(question.kind).toBe('mcq');
      expect(question.options).toHaveLength(4);
      expect(new Set(question.options?.map((option) => option.id)).size).toBe(4);
      expect(new Set(question.options?.map((option) => option.text)).size).toBe(4);
      expect(question.options?.some((option) => option.id === question.correctOptionId)).toBe(true);
      expect(question.syntaxPractice?.type).toBe('android-code');
      expect(question.syntaxPractice?.example).toBeTruthy();
      expect(question.syntaxPractice?.keyParts?.length).toBeGreaterThan(0);
    });
  });

  it('gives Kotlin MCQs a real Java twin or a semantic trap for identical rows', () => {
    authoredSyntaxQuestions
      .filter((question) => question.asked === 'kotlin')
      .forEach((question) => {
        const hasTwin = question.options.some((option) => option.role === 'otherLanguageTwin');
        const hasSemanticTrap = question.options.some((option) => option.role === 'semanticTrap');
        const kotlinRows = question.referenceRows.filter((row) => row.language === 'kotlin');
        const javaRows = question.referenceRows.filter((row) => row.language === 'java');
        const identicalRows = kotlinRows.length > 0 && kotlinRows.every((row) => (
          javaRows.find((candidate) => candidate.rowIndex === row.rowIndex)
            && syntaxReference
              .find((section) => section.id === question.topicId)?.concepts
              .find((concept) => concept.id === question.conceptId)
              ?.rows.kotlin[row.rowIndex].syntax
            === syntaxReference
              .find((section) => section.id === question.topicId)?.concepts
              .find((concept) => concept.id === question.conceptId)
              ?.rows.java[row.rowIndex].syntax
        ));
        expect(identicalRows ? hasSemanticTrap : hasTwin, question.id).toBe(true);
      });
  });

  it('builds every answer-card language side from the matching reference row', () => {
    authoredSyntaxQuestions.forEach((question) => {
      const card = buildSyntaxAnswerCard(question);
      card.referenceRows.forEach((row) => {
        const referenceConcept = syntaxReference
          .find((section) => section.id === question.topicId)?.concepts
          .find((concept) => concept.id === question.conceptId);
        expect(referenceConcept?.rows[row.language][row.rowIndex]).toMatchObject({
          syntax: row.syntax,
          example: row.example,
          useCase: row.useCase,
        });
      });
    });
  });

  it('keeps Trap Round selection trap-only and stages concept-diverse questions', () => {
    const bank = getSyntaxQuizBank();
    const traps = filterSyntaxQuizQuestions(bank, {
      language: 'both',
      topicIds: ['data-access', 'collections'],
      includeAndroidSamples: false,
      onlyTraps: true,
      onlyMistakes: false,
      questionStats: {},
    });
    expect(traps).toHaveLength(35);

    let remaining = traps;
    while (remaining.length > 0) {
      const stage = buildSyntaxQuizRound(remaining, getSyntaxStageSize(remaining));
      expect(stage.length).toBeGreaterThan(0);
      expect(new Set(stage.map((question) => question.syntaxPractice?.conceptId)).size).toBe(stage.length);
      remaining = remaining.filter((question) => !stage.some((selected) => selected.id === question.id));
    }
    expect(getSyntaxStageSize(traps)).toBe(5);
  });

  it('validates authored questions and flags an invalid correct answer mapping', () => {
    expect(validateSyntaxQuestionBank([translation])).toEqual([]);
    const invalid = {
      ...translation,
      correctOptionId: 'a' as const,
    };
    expect(validateSyntaxQuestionBank([invalid])).toContain(
      `${translation.id}: the only valid syntax option must be the correct option.`,
    );
  });

  it('builds language answer sides from reference rows instead of question orientation', () => {
    const card = buildSyntaxAnswerCard(translation);
    expect(card.correctAnswer.text).toBe('input.length()');
    expect(card.referenceRows.map(({ language, syntax }) => [language, syntax])).toEqual([
      ['kotlin', '.length'],
      ['java', '.length()'],
    ]);
  });

  it('keeps a concept from repeating inside each stage and prioritizes missed questions', () => {
    const questions = [
      mobileQuestion('first-a', 'concept-a'),
      mobileQuestion('second-a', 'concept-a'),
      mobileQuestion('first-b', 'concept-b'),
      mobileQuestion('second-b', 'concept-b'),
      mobileQuestion('first-c', 'concept-c'),
      mobileQuestion('second-c', 'concept-c'),
    ];
    expect(getSyntaxStageSize(questions)).toBe(3);

    const round = buildSyntaxQuizRound(questions, 6, {
      questionStats: { 'first-b': { attended: 1, correct: 0, wrong: 1, skipped: 0 } },
    });
    expect(round).toHaveLength(6);
    expect(round[0].id).toBe('first-b');
    expect(round.slice(0, 3).map((question) => question.syntaxPractice?.conceptId)).toEqual([
      'concept-b',
      'concept-a',
      'concept-c',
    ]);
    expect(round.slice(3, 6).map((question) => question.syntaxPractice?.conceptId)).toEqual([
      'concept-a',
      'concept-b',
      'concept-c',
    ]);
  });
});
