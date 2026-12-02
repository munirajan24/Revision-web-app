import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import type { MobileBankQuestion } from './mobile-interview-bank';
import { buildSyntaxAnswerCard } from './syntax-quiz-answer-card';
import { getAndroidSyntaxSampleBank } from './android-syntax-samples';
import { coverageSyntaxQuestions } from './syntax-quiz-coverage-authored';
import {
  buildSyntaxQuizRound,
  filterSyntaxQuizQuestions,
  getSyntaxQuestionById,
  getSyntaxQuizBank,
  getSyntaxQuestionsForReferenceRow,
  getSyntaxStageSize,
  validateSyntaxQuestionBank,
  authoredSyntaxQuestions,
} from './syntax-quiz-bank';
import { syntaxReference } from './syntax-reference';
import type { SyntaxMcq } from './syntax-quiz-types';

const allSyntaxConceptIds = syntaxReference.flatMap((section) => section.concepts.map((concept) => concept.id));

const translation: SyntaxMcq = {
  id: 'syntax:data-access:length-and-size:java:01',
  type: 'translate',
  conceptId: 'length-and-size',
  topicId: 'data-access',
  asked: 'java',
  difficulty: 'easy',
  importance: 3,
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
  it('validates authored questions for every Syntax reference concept and row', () => {
    expect(authoredSyntaxQuestions).toHaveLength(234);
    expect(validateSyntaxQuestionBank(authoredSyntaxQuestions, allSyntaxConceptIds)).toEqual([]);
    expect(new Set(authoredSyntaxQuestions.map((question) => question.conceptId))).toEqual(new Set(allSyntaxConceptIds));
    const uncoveredRows: string[] = [];
    syntaxReference.forEach((section) => section.concepts.forEach((concept) => {
      (['kotlin', 'java'] as const).forEach((language) => {
        concept.rows[language].forEach((_, rowIndex) => {
          if (getSyntaxQuestionsForReferenceRow(section.id, concept.id, language, rowIndex).length === 0) {
            uncoveredRows.push(`${section.id}/${concept.id}/${language}/${rowIndex}`);
          }
        });
      });
    }));
    expect(uncoveredRows).toEqual([]);
    expect(authoredSyntaxQuestions.reduce<Record<string, number>>((counts, question) => {
      counts[question.asked] = (counts[question.asked] ?? 0) + 1;
      return counts;
    }, {})).toEqual({ kotlin: 115, java: 119 });
    expect(authoredSyntaxQuestions.reduce<Record<string, number>>((counts, question) => {
      counts[question.type] = (counts[question.type] ?? 0) + 1;
      return counts;
    }, {})).toMatchObject({
      predict: expect.any(Number),
      chooseTool: expect.any(Number),
      spotBug: expect.any(Number),
      translate: expect.any(Number),
    });

    expect(authoredSyntaxQuestions.every((question) => question.options.length === 4)).toBe(true);
    expect(getSyntaxQuizBank().every((question) => question.kind === 'mcq')).toBe(true);
    expect(authoredSyntaxQuestions.filter((question) => question.trap).length).toBeGreaterThanOrEqual(25);
    expect(authoredSyntaxQuestions.filter((question) => question.trap).length).toBeLessThanOrEqual(35);
  });

  it('maps every standard drill question to its referenced syntax rows', () => {
    const mappedQuestionIds = new Set<string>();
    const uncoveredRows: string[] = [];

    syntaxReference.forEach((section) => section.concepts.forEach((concept) => {
      (['kotlin', 'java'] as const).forEach((language) => {
        concept.rows[language].forEach((_, rowIndex) => {
          if (getSyntaxQuestionsForReferenceRow(section.id, concept.id, language, rowIndex).length === 0) {
            uncoveredRows.push(`${section.id}/${concept.id}/${language}/${rowIndex}`);
          }
        });
      });
    }));

    authoredSyntaxQuestions.forEach((question) => {
      expect(question.referenceRows.length, question.id).toBeGreaterThan(0);
      const languageRows = question.referenceRows.filter((row) => (
        question.asked === 'both' || row.language === question.asked
      ));
      expect(languageRows.length, question.id).toBeGreaterThan(0);
      languageRows.forEach((row) => {
        const mappedQuestions = getSyntaxQuestionsForReferenceRow(
          question.topicId,
          question.conceptId,
          row.language,
          row.rowIndex,
        );
        if (mappedQuestions.some((mappedQuestion) => mappedQuestion.id === question.id)) {
          expect(mappedQuestions.every((mappedQuestion) => mappedQuestion.asked === row.language)).toBe(true);
          mappedQuestionIds.add(question.id);
        }
      });
      expect(mappedQuestionIds.has(question.id), question.id).toBe(true);
    });

    expect(mappedQuestionIds).toEqual(new Set(authoredSyntaxQuestions.map((question) => question.id)));
    expect(getSyntaxQuestionsForReferenceRow('collections', 'transform-collections', 'kotlin', 0)
      .some((question) => question.id === 'syntax:collections:transform-collections:kotlin:03')).toBe(true);
    expect(getSyntaxQuestionsForReferenceRow('collections', 'transform-collections', 'kotlin', 1)
      .some((question) => question.id === 'syntax:collections:transform-collections:kotlin:03')).toBe(false);
    expect(getSyntaxQuestionsForReferenceRow('collections', 'transform-collections', 'kotlin', 2)
      .some((question) => question.id === 'syntax:collections:transform-collections:kotlin:03')).toBe(false);
    expect(getSyntaxQuestionsForReferenceRow('collections', 'transform-collections', 'kotlin', 2)
      .some((question) => question.id === 'syntax:collections:transform-collections:kotlin:01')).toBe(true);
    expect(getSyntaxQuestionsForReferenceRow('collections', 'transform-collections', 'java', 2)
      .some((question) => question.id === 'syntax:collections:transform-collections:java:04')).toBe(true);
    const auditDocument = readFileSync(new URL('../../Files/SYNTAX_DRILL_MAPPING_AUDIT.md', import.meta.url), 'utf8');
    expect(auditDocument).toContain('| **Total** | **115** | **119** | **234** |');
    expect(auditDocument).toContain('| **Total** | **96 / 96** | **96 / 96** | **0 / 0** |');
    expect(auditDocument).toContain('Unmapped Kotlin/Java syntax questions: **0**');
    expect(auditDocument).toContain('Kotlin/Java syntax reference rows without a Q&A-supported drill question: **0**');
    expect(auditDocument).toContain('Every Kotlin and Java syntax reference row has at least one Q&A-backed Syntax Drill question.');
    expect(auditDocument).toContain('| Kotlin | 115 | 115 |');
    expect(auditDocument).toContain('| Java | 119 | 119 |');
    expect(auditDocument).not.toContain('android-syntax:');
    const documentedQuestionCount = syntaxReference.reduce((total, section) => {
      const sectionCount = authoredSyntaxQuestions.filter((question) => question.topicId === section.id).length;
      const kotlinQuestionCount = authoredSyntaxQuestions.filter((question) => (
        question.topicId === section.id && question.asked === 'kotlin'
      )).length;
      const javaQuestionCount = authoredSyntaxQuestions.filter((question) => (
        question.topicId === section.id && question.asked === 'java'
      )).length;
      const kotlinRowCount = section.concepts.reduce((count, concept) => count + concept.rows.kotlin.length, 0);
      const javaRowCount = section.concepts.reduce((count, concept) => count + concept.rows.java.length, 0);
      const uncoveredKotlinRowCount = uncoveredRows.filter((rowKey) => (
        rowKey.startsWith(`${section.id}/`) && rowKey.includes('/kotlin/')
      )).length;
      const uncoveredJavaRowCount = uncoveredRows.filter((rowKey) => (
        rowKey.startsWith(`${section.id}/`) && rowKey.includes('/java/')
      )).length;
      expect(auditDocument).toContain(
        `| ${section.title} | ${kotlinQuestionCount} | ${javaQuestionCount} | ${sectionCount} |`,
      );
      expect(auditDocument).toContain(
        `| ${section.title} | ${kotlinRowCount - uncoveredKotlinRowCount} / ${kotlinRowCount} | ${javaRowCount - uncoveredJavaRowCount} / ${javaRowCount} | ${uncoveredKotlinRowCount} / ${uncoveredJavaRowCount} |`,
      );
      return total + sectionCount;
    }, 0);
    expect(documentedQuestionCount).toBe(authoredSyntaxQuestions.length);
  });

  it('assigns valid interview-importance levels across Syntax and Android questions', () => {
    const allImportance = [
      ...authoredSyntaxQuestions.map(({ importance }) => importance),
      ...getAndroidSyntaxSampleBank().map(({ syntaxPractice }) => syntaxPractice?.importance),
    ];
    const counts = [1, 2, 3].map((level) => allImportance.filter((importance) => importance === level).length);
    expect(allImportance).toHaveLength(246);
    expect(allImportance.every((importance) => importance === 1 || importance === 2 || importance === 3)).toBe(true);
    expect(counts[0] / allImportance.length).toBeGreaterThanOrEqual(0.1);
    expect(counts[0] / allImportance.length).toBeLessThanOrEqual(0.35);
    expect(counts[1] / allImportance.length).toBeGreaterThanOrEqual(0.35);
    expect(counts[1] / allImportance.length).toBeLessThanOrEqual(0.65);
    expect(counts[2] / allImportance.length).toBeGreaterThanOrEqual(0.15);
    expect(counts[2] / allImportance.length).toBeLessThanOrEqual(0.4);
    expect(authoredSyntaxQuestions.filter(({ importance }) => importance === 2)).toHaveLength(144);
    expect(counts).toEqual([48, 150, 48]);
    expect(getAndroidSyntaxSampleBank().every((question) => (
      question.syntaxPractice?.conceptId === `android:${question.id.replace('android-syntax:', '')}`
      && question.syntaxPractice?.topicId === 'android'
      && [1, 2, 3].includes(question.syntaxPractice?.importance ?? 0)
    ))).toBe(true);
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
        const concept = syntaxReference
          .find((section) => section.id === question.topicId)?.concepts
          .find((candidate) => candidate.id === question.conceptId);
        const identicalRows = kotlinRows.length > 0 && kotlinRows.every((row) => (
          concept?.rows.kotlin[row.rowIndex].syntax === concept?.rows.java[row.rowIndex].syntax
        ));
        expect(identicalRows ? hasSemanticTrap : hasTwin, question.id).toBe(true);
      });
  });

  it('keeps coverage answer cards scoped to the question language', () => {
    coverageSyntaxQuestions.forEach((question) => {
      expect(question.referenceRows).toEqual([
        { language: question.asked, rowIndex: question.referenceRows[0].rowIndex },
      ]);
      expect(buildSyntaxAnswerCard(question).referenceRows.map((row) => row.language)).toEqual([
        question.asked,
      ]);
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
    const mixedStage = buildSyntaxQuizRound(bank, 5);
    expect(new Set(mixedStage.map((question) => question.syntaxPractice?.conceptId)).size).toBe(5);
    expect(new Set(mixedStage.map((question) => getSyntaxQuestionById(question.id)?.type)).size).toBeGreaterThanOrEqual(3);
    const traps = filterSyntaxQuizQuestions(bank, {
      language: 'both',
      topicIds: ['data-access', 'collections'],
      includeAndroidSamples: false,
      onlyTraps: true,
      onlyMistakes: false,
      questionStats: {},
    });
    expect(traps.length).toBeGreaterThanOrEqual(25);
    expect(traps.length).toBeLessThanOrEqual(35);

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
